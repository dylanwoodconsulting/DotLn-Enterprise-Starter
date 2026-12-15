// VER-001: run every registered study model at the integrated base and at the candidate and compare
// the complete output, not only what the page draws at its default parameters.
// Usage: node model-compare.mjs <base tree> <candidate tree> <scratch dir> <results.json> [samples]
// Cases per study: the record's parameters; each offered input at its minimum, middle and maximum;
// every input at once at either end; and, for the movement studies, seeded samples that move every
// numeric parameter, including the ones no input offers. Each tree is bundled with its own esbuild
// and read with its own English catalog through a translator that throws on a missing message or a
// missing parameter, so a placeholder renamed on one side only cannot pass as an empty string.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [baseArgument, candidateArgument, scratchArgument, out, sampleArgument] =
  process.argv.slice(2);
if (!out)
  throw new Error(
    "usage: model-compare.mjs <base> <candidate> <scratch> <results.json> [samples]",
  );
const samples = Number(sampleArgument ?? 40);
const scratch = resolve(scratchArgument);
mkdirSync(scratch, { recursive: true });

const studiesRoot = "libs/shared/catalog/src/studies";
function readRecords(root) {
  return readdirSync(join(root, studiesRoot), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name: work }) =>
      readdirSync(join(root, studiesRoot, work))
        .filter((name) => name.endsWith(".json"))
        .sort()
        .map((name) => ({
          work,
          record: JSON.parse(
            readFileSync(join(root, studiesRoot, work, name), "utf8"),
          ),
        })),
    );
}

async function load(name, root) {
  const esbuild = createRequire(join(root, "package.json"))("esbuild");
  const outfile = join(scratch, `${name}-study-models.mjs`);
  await esbuild.build({
    stdin: {
      contents:
        "export { studyModels } from './libs/features/tools/src/lib/studies/study-models.ts';",
      resolveDir: root,
      loader: "ts",
    },
    bundle: true,
    format: "esm",
    platform: "node",
    outfile,
    tsconfig: join(root, "tsconfig.base.json"),
    logLevel: "error",
  });
  const catalogs = {};
  const i18n = join(root, "apps/dotln/public/i18n");
  for (const entry of readdirSync(i18n, { withFileTypes: true }))
    if (entry.isDirectory())
      catalogs[entry.name] = JSON.parse(
        readFileSync(join(i18n, entry.name, "en.json"), "utf8"),
      );
  const translate = (key, parameters = {}) => {
    const value = key
      .split(".")
      .reduce(
        (node, part) =>
          node && typeof node === "object" ? node[part] : undefined,
        catalogs,
      );
    if (typeof value !== "string") throw new Error(`missing message ${key}`);
    return value.replace(/\{\{\s*([\w-]+)\s*\}\}/g, (_, parameter) => {
      if (parameters[parameter] === undefined)
        throw new Error(`missing parameter ${key}.${parameter}`);
      return String(parameters[parameter]);
    });
  };
  const { studyModels } = await import(pathToFileURL(outfile).href);
  const models = {};
  for (const [path, importer] of Object.entries(studyModels))
    models[path] = (await importer()).model;
  return { models, translate };
}

// Functions in a model are compared by what they are, not by identity.
function differences(a, b, path, found) {
  if (Object.is(a, b)) return found;
  if (typeof a === "function" && typeof b === "function") return found;
  if (
    typeof a !== typeof b ||
    a === null ||
    b === null ||
    typeof a !== "object" ||
    Array.isArray(a) !== Array.isArray(b)
  ) {
    found.push({ path, base: a, candidate: b });
    return found;
  }
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)]))
    differences(a[key], b[key], `${path}.${key}`, found);
  return found;
}

const run = (side, path, parameters) => {
  try {
    return { output: side.models[path](parameters, side.translate) };
  } catch (error) {
    return { error: String(error?.message ?? error) };
  }
};

// mulberry32, seeded per study so that a rerun repeats the same samples.
function generator(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}
const seedOf = (text) =>
  [...text].reduce(
    (hash, letter) => Math.imul(hash ^ letter.charCodeAt(0), 16777619),
    2166136261,
  );

function casesOf(work, slug, defaults, inputs) {
  const cases = [{ name: "default", parameters: defaults }];
  for (const input of inputs) {
    const middle =
      input.min +
      Math.round((input.max - input.min) / 2 / input.step) * input.step;
    for (const [label, value] of [
      ["min", input.min],
      ["mid", middle],
      ["max", input.max],
    ])
      cases.push({
        name: `${input.name}=${label}`,
        parameters: { ...defaults, [input.name]: value },
      });
  }
  if (inputs.length > 1)
    for (const end of ["min", "max"])
      cases.push({
        name: `all=${end}`,
        parameters: {
          ...defaults,
          ...Object.fromEntries(
            inputs.map((input) => [input.name, input[end]]),
          ),
        },
      });
  if (work !== "aifg") return cases;
  const random = generator(seedOf(slug));
  for (let sample = 0; sample < samples; sample += 1) {
    const spread = [0.1, 0.35, 0.8][sample % 3];
    cases.push({
      name: `sample ${sample}`,
      parameters: Object.fromEntries(
        Object.entries(defaults).map(([name, value]) => {
          if (typeof value !== "number") return [name, value];
          const moved = value * (1 + (random() * 2 - 1) * spread);
          return [name, Number.isInteger(value) ? Math.round(moved) : moved];
        }),
      ),
    });
  }
  return cases;
}

const base = await load("base", resolve(baseArgument));
const candidate = await load("candidate", resolve(candidateArgument));
const baseRecords = readRecords(resolve(baseArgument));
const candidateRecords = readRecords(resolve(candidateArgument));
const recordsEqual =
  JSON.stringify(baseRecords) === JSON.stringify(candidateRecords);
const studies = [];
const textChanges = new Map();
for (const { work, record } of candidateRecords) {
  const path = record.visual?.model;
  if (!path) continue;
  const defaults = record.example.parameters;
  const first = run(base, path, defaults);
  if (first.error) throw new Error(`${record.slug} at base: ${first.error}`);
  const results = casesOf(
    work,
    record.slug,
    defaults,
    first.output.inputs ?? [],
  ).map(({ name, parameters }) => {
    const before = run(base, path, parameters);
    const after = run(candidate, path, parameters);
    const found =
      before.error || after.error
        ? before.error === after.error
          ? []
          : [
              {
                path: "(error)",
                base: before.error ?? null,
                candidate: after.error ?? null,
              },
            ]
        : differences(before.output, after.output, "", []);
    for (const entry of found) {
      const field = entry.path.replace(/\.\d+/g, "[]");
      const key = JSON.stringify([
        record.slug,
        field,
        entry.base,
        entry.candidate,
      ]);
      textChanges.set(key, (textChanges.get(key) ?? 0) + 1);
    }
    return {
      name,
      refused: before.error && before.error === after.error,
      frames:
        before.output?.motion?.frames?.length ??
        before.output?.frames?.length ??
        before.output?.flow?.frames?.length ??
        0,
      differing: found.length,
    };
  });
  studies.push({
    work,
    slug: record.slug,
    family: first.output.family,
    cases: results.length,
    refused: results.filter(({ refused }) => refused).length,
    frames: results.reduce((sum, { frames }) => sum + frames, 0),
    differing: results.filter(({ differing }) => differing).length,
  });
}
const changes = [...textChanges].map(([key, count]) => {
  const [slug, field, before, after] = JSON.parse(key);
  return { slug, field, base: before, candidate: after, count };
});
const tally = (rows, name) =>
  rows.reduce(
    (sum, row) => sum + (typeof row[name] === "number" ? row[name] : 0),
    0,
  );
const byWork = Object.fromEntries(
  [...new Set(studies.map(({ work }) => work))].map((work) => {
    const rows = studies.filter((study) => study.work === work);
    return [
      work,
      {
        studies: rows.length,
        cases: tally(rows, "cases"),
        refusedOnBothSides: tally(rows, "refused"),
        frames: tally(rows, "frames"),
        casesWithADifference: tally(rows, "differing"),
      },
    ];
  }),
);
const summary = {
  recordsEqual,
  studies: studies.length,
  byWork,
  studiesWithADifference: studies
    .filter(({ differing }) => differing)
    .map(({ work, slug }) => `${work}/${slug}`),
  distinctChanges: changes.length,
};
writeFileSync(
  out,
  `${JSON.stringify({ schemaVersion: 1, samples, summary, changes, studies }, null, 1)}\n`,
);
console.log(JSON.stringify(summary, null, 1));
