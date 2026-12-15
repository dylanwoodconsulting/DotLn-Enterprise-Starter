// VER-001: decide whether every difference rendered-compare.mjs found in the stream studies is one of
// the nineteen reworded states, and nothing else.
// Usage: node explain-streams.mjs <target tree> <base commit> <rendered results.json> <results.json>
// The nineteen pairs are read from the two catalogs, not from the executor's table. A difference in
// markup is explained when replacing an old sentence by its new one turns the base's text into the
// candidate's, character for character. A label's box may change its left edge and width, since the
// words are centred; its top and height may not.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [target, commit, rendered, output] = process.argv.slice(2);
if (!output)
  throw new Error(
    "usage: explain-streams.mjs <target> <base commit> <rendered.json> <results.json>",
  );
const path = "apps/dotln/public/i18n/studyEip/en.json";
const leaves = (value, prefix = "") =>
  typeof value === "string"
    ? [[prefix, value]]
    : Object.entries(value).flatMap(([key, entry]) =>
        leaves(entry, prefix ? `${prefix}.${key}` : key),
      );
const before = new Map(
  leaves(
    JSON.parse(
      execFileSync(
        "git",
        ["-C", resolve(target), "show", `${commit}:${path}`],
        {
          encoding: "utf8",
          maxBuffer: 32 * 1024 * 1024,
        },
      ),
    ),
  ),
);
const edits = leaves(
  JSON.parse(readFileSync(join(resolve(target), path), "utf8")),
)
  .filter(([key, text]) => before.get(key) !== text)
  .map(([key, text]) => ({
    slug: key.split(".")[0],
    key,
    before: before.get(key),
    after: text,
  }));

// A sentence with a number in it, as a pattern: its words may be spread over drawn lines.
const number = "(\\d+)";
const pattern = (text) =>
  text
    .split(/\{\{\w+\}\}/)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join(number);
const { differences, tally, perSize, pageErrors } = JSON.parse(
  readFileSync(rendered, "utf8"),
);
const unexplained = [];
const explained = {};
const used = new Set();
for (const difference of differences) {
  const { field, slug, base, candidate, count } = difference;
  const own = edits.filter((edit) => edit.slug === slug);
  const whole = (text, edit) =>
    text.replace(new RegExp(pattern(edit.before), "g"), (_match, value) =>
      edit.after.replace(/\{\{\w+\}\}/, value),
    );
  // Either side may hold one line of a wrapped sentence, so compare the sentence's words.
  const words = (text) => text.replace(/<[^>]*>/g, " ").trim();
  // A bare number would fit any sentence, so it explains nothing.
  const partOf = (text, sentence) =>
    !/^\d+$/.test(text) &&
    own.some((edit) => {
      const filled = (value) =>
        edit[sentence].replace(/\{\{\w+\}\}/, String(value));
      return [0, 1, 2, 3, 4, 5].some((value) =>
        ` ${filled(value)} `.includes(` ${text} `),
      );
    });
  let edit = null;
  if (field === "markup") {
    edit = own.find(
      (candidateEdit) => whole(base, candidateEdit) === candidate,
    );
    if (!edit) {
      const tag = (text) => text.match(/^<[^>]*>/)?.[0] ?? "";
      if (
        tag(base) === tag(candidate) &&
        partOf(words(base), "before") &&
        partOf(words(candidate), "after")
      )
        edit = { key: `${slug}: one line of a wrapped state` };
    }
  } else {
    const [baseText, ...baseRest] = base.split("|");
    const [newText, ...newRest] = candidate.split("|");
    const kept =
      field === "styles"
        ? baseRest.join("|") === newRest.join("|")
        : baseRest[1] === newRest[1] && baseRest[3] === newRest[3];
    if (kept && partOf(baseText, "before") && partOf(newText, "after"))
      edit = { key: `${slug}: ${field}` };
  }
  if (!edit) unexplained.push(difference);
  else {
    used.add(edit.key);
    explained[field] = (explained[field] ?? 0) + count;
  }
}
const result = {
  at: new Date().toISOString(),
  editsFoundInTheCatalogs: edits.length,
  studiesWithAnEdit: [...new Set(edits.map(({ slug }) => slug))],
  studiesWithADifference: [
    ...new Set(differences.map(({ slug }) => slug)),
  ].sort(),
  tally,
  perSize,
  pageErrors,
  distinctDifferences: differences.length,
  explained,
  unexplained,
  edits,
};
writeFileSync(output, `${JSON.stringify(result, null, 1)}\n`);
const { edits: _edits, unexplained: left, ...shown } = result;
console.log(
  JSON.stringify(
    { ...shown, unexplained: left.slice(0, 12), unexplainedCount: left.length },
    null,
    1,
  ),
);
