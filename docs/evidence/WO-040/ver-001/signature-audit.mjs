// VER-001: count the parameters and the length of every study function with its own reading of the
// syntax, and look for a long list that only changed its spelling.
// Usage: node signature-audit.mjs <target tree> <results.json> [README.md with the long-function table]
// Beyond the count the order asks for, this reports rest parameters, parameters typed or destructured
// as tuples and arguments passed as an array literal, because a five-value tuple would count once.
// The second batch is the studies authored on the newest date in the catalog records, not a list of
// slugs, and the first batch is every earlier one. Constructors and accessors are included. Counted lines leave out blank lines and every line that only
// a comment covers, which is the lint rule's own reading.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative, resolve } from "node:path";

const [target, output, readme] = process.argv.slice(2);
if (!output)
  throw new Error(
    "usage: signature-audit.mjs <target> <results.json> [README.md]",
  );
const ts = createRequire(resolve(target, "package.json"))("typescript");
const root = join(target, "libs/features/tools/src/lib/studies");
const recordsRoot = join(target, "libs/shared/catalog/src/studies/aifg");
const authored = new Map(
  readdirSync(recordsRoot)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(join(recordsRoot, name), "utf8")))
    .map(({ slug, authored: { on } }) => [slug, on]),
);
const newest = [...authored.values()].sort().at(-1);
const batchOf = (slug) => (authored.get(slug) === newest ? 2 : 1);
const files = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? files(join(directory, entry.name))
      : entry.name.endsWith(".ts") &&
          !/\.spec\.ts$|-testing\.ts$/.test(entry.name)
        ? [join(directory, entry.name)]
        : [],
  );

const functions = [];
const tupleArguments = [];
for (const path of files(root)) {
  const text = readFileSync(path, "utf8");
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
  const starts = source.getLineStarts();
  // A line counts when any token, rather than only space or comment, touches it.
  const counted = new Set();
  const touch = (node) => {
    if (node.getChildCount(source) === 0 && node.getWidth(source) > 0) {
      const from = source.getLineAndCharacterOfPosition(
        node.getStart(source),
      ).line;
      const to = source.getLineAndCharacterOfPosition(node.getEnd()).line;
      for (let line = from; line <= to; line += 1)
        if (text.slice(starts[line], starts[line + 1] ?? text.length).trim())
          counted.add(line);
    }
    node.getChildren(source).forEach(touch);
  };
  touch(source);
  const file = relative(root, path);
  const slug = file.startsWith("movement/")
    ? file.split("/")[1].split(".")[0]
    : null;
  const visit = (node) => {
    if (ts.isFunctionLike(node) && node.body) {
      const from = source.getLineAndCharacterOfPosition(
        node.getStart(source),
      ).line;
      const to = source.getLineAndCharacterOfPosition(node.getEnd()).line;
      let lines = 0;
      for (let line = from; line <= to; line += 1)
        if (counted.has(line)) lines += 1;
      const holder = node.parent;
      functions.push({
        file,
        batch: slug ? (authored.has(slug) ? batchOf(slug) : "helpers") : null,
        name:
          node.name?.getText(source) ??
          (holder &&
          (ts.isVariableDeclaration(holder) || ts.isPropertyAssignment(holder))
            ? holder.name.getText(source)
            : "(anonymous)"),
        line: from + 1,
        parameters: node.parameters.length,
        rest: node.parameters.some(({ dotDotDotToken }) => dotDotDotToken),
        tuple: node.parameters.some(
          ({ type, name }) =>
            ts.isArrayBindingPattern(name) ||
            (type &&
              (ts.isTupleTypeNode(type) ||
                (ts.isTypeOperatorNode(type) &&
                  ts.isTupleTypeNode(type.type)))),
        ),
        loose: node.parameters.filter(
          ({ type }) =>
            type &&
            /^(readonly )?(number|string|boolean)(\[\])?$/.test(
              type.getText(source),
            ),
        ).length,
        lines,
      });
    }
    if (ts.isCallExpression(node) && slug && ts.isIdentifier(node.expression))
      for (const argument of node.arguments)
        if (
          ts.isArrayLiteralExpression(argument) &&
          argument.elements.length > 4
        )
          tupleArguments.push(
            `${file}:${source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1} ${node.expression.getText(source)}`,
          );
    ts.forEachChild(node, visit);
  };
  visit(source);
}
const spread = (rows) =>
  Object.fromEntries(
    [...new Set(rows.map(({ parameters }) => parameters))]
      .sort((a, b) => a - b)
      .map((count) => [
        count,
        rows.filter(({ parameters }) => parameters === count).length,
      ]),
  );
const second = functions.filter(({ batch }) => batch === 2);
const first = functions.filter(({ batch }) => batch === 1);
const builders = functions.filter(
  ({ file }) => !file.includes("/") || file === "rxjs/marbles.ts",
);
const named = (file, name) =>
  builders
    .filter((row) => row.file === file && row.name === name)
    .map(({ parameters }) => parameters);
const catalog = JSON.parse(
  readFileSync(
    join(target, "apps/dotln/public/i18n/studyAifg/en.json"),
    "utf8",
  ),
);
const flat = [];
const numbered = [];
for (const [slug, body] of Object.entries(catalog)) {
  for (const [key, value] of Object.entries(body.model ?? {}))
    if (typeof value === "string") flat.push(`${slug}.model.${key}`);
  const walk = (value, path) => {
    if (typeof value === "string")
      for (const [, name] of value.matchAll(/\{\{\s*([\w-]+)\s*\}\}/g)) {
        if (/\d/.test(name))
          numbered.push({
            at: path,
            name,
            batch: batchOf(path.split(".")[0]),
            valueN: /^value\d+$/.test(name),
          });
      }
    else if (value && typeof value === "object")
      for (const [key, entry] of Object.entries(value))
        walk(entry, `${path}.${key}`);
  };
  walk(body, slug);
}
const long = functions
  .filter(({ batch, lines }) => typeof batch === "number" && lines >= 70)
  .sort((a, b) => b.lines - a.lines || a.file.localeCompare(b.file));
const result = {
  schemaVersion: 1,
  secondBatchAuthoredOn: newest,
  first: {
    studies: [...authored.keys()].filter((slug) => batchOf(slug) === 1).length,
    functions: first.length,
    byParameters: spread(first),
    overFour: first.filter(({ parameters }) => parameters > 4).length,
    seventyOrMore: long.filter(({ batch }) => batch === 1).length,
  },
  second: {
    studies: [...authored.keys()].filter((slug) => batchOf(slug) === 2).length,
    files: new Set(second.map(({ file }) => file)).size,
    functions: second.length,
    byParameters: spread(second),
    overFour: second.filter(({ parameters }) => parameters > 4).length,
    sixOrMore: second.filter(({ parameters }) => parameters > 5).length,
    eightOrMore: second.filter(({ parameters }) => parameters > 7).length,
    seventyOrMore: long.filter(({ batch }) => batch === 2).length,
    threeOrMoreLoose: second
      .filter(({ loose }) => loose > 2)
      .map(({ file, line, name }) => `${file}:${line} ${name}`),
  },
  movementHelpers: {
    functions: functions.filter(({ batch }) => batch === "helpers").length,
    overFour: functions.filter(
      ({ batch, parameters }) => batch === "helpers" && parameters > 4,
    ).length,
  },
  builders: {
    functions: builders.length,
    overFour: builders
      .filter(({ parameters }) => parameters > 4)
      .map(({ file, name, parameters }) => `${file} ${name} ${parameters}`),
    frameOf: named("flow.ts", "frameOf"),
    studyOf: named("flow.ts", "studyOf"),
    marbleFrames: named("flow.ts", "marbleFrames"),
    eventsOf: named("rxjs/marbles.ts", "eventsOf"),
  },
  everyOtherStudyOverFour: functions
    .filter(
      ({ file, parameters }) => !file.startsWith("movement/") && parameters > 4,
    )
    .map(({ file, name, parameters }) => `${file} ${name} ${parameters}`),
  spelledDifferently: {
    restParameters: functions
      .filter(
        ({ rest, batch, file }) =>
          rest && (batch || file === "flow.ts" || file === "rxjs/marbles.ts"),
      )
      .map(({ file, line, name }) => `${file}:${line} ${name}`),
    tupleParameters: functions
      .filter(
        ({ tuple, batch, file }) =>
          tuple && (batch || file === "flow.ts" || file === "rxjs/marbles.ts"),
      )
      .map(
        ({ file, line, name, lines }) =>
          `${file}:${line} ${name} (${lines} lines)`,
      ),
    longArrayArguments: tupleArguments,
  },
  flatModelKeys: flat,
  numberedPlaceholders: numbered,
  long: long.map(({ file, name, lines, batch }) => ({
    study: file.split("/")[1].split(".")[0],
    file,
    name,
    lines,
    batch,
  })),
};
if (readme) {
  const rows = [
    ...readFileSync(readme, "utf8").matchAll(
      /^\| `([\w-]+)` · `(\w+)` \| (\d+) \| (.+) \|$/gm,
    ),
  ].map(([, study, name, lines, why]) => ({
    study,
    name,
    lines: Number(lines),
    why,
  }));
  const key = ({ study, name }) => `${study}/${name}`;
  const judged = new Map(rows.map((row) => [key(row), row]));
  result.judgments = {
    rows: rows.length,
    longWithoutAJudgment: result.long
      .filter((row) => !judged.has(key(row)))
      .map(key),
    judgedButShorter: rows
      .filter((row) => !result.long.some((found) => key(found) === key(row)))
      .map((row) => `${key(row)} ${row.lines}`),
    differentCount: result.long
      .filter(
        (row) =>
          judged.has(key(row)) && judged.get(key(row)).lines !== row.lines,
      )
      .map(
        (row) =>
          `${key(row)}: ${row.lines} here, ${judged.get(key(row)).lines} in the README`,
      ),
  };
}
writeFileSync(output, `${JSON.stringify(result, null, 1)}\n`);
const { long: _long, flatModelKeys, numberedPlaceholders, ...rest } = result;
console.log(
  JSON.stringify(
    {
      ...rest,
      flatModelKeys: flatModelKeys.length,
      numberedPlaceholders: {
        valueN: numberedPlaceholders.filter(({ valueN }) => valueN).length,
        firstBatch: numberedPlaceholders.filter(({ batch }) => batch === 1)
          .length,
        secondBatch: numberedPlaceholders.filter(({ batch }) => batch === 2)
          .length,
      },
    },
    null,
    1,
  ),
);
