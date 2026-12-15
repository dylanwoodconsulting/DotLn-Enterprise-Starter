// VER-001: plant one defect at a time in a scratch copy of the candidate and report what
// model-compare.mjs sees, to show that its zeros mean something.
// Usage: node mutate-models.mjs <clean candidate copy> <copy to change> <scratch dir> <results.json>
// The source file is put back from the clean copy after each run. The last edit is not a defect: it
// removes a line that the first run of this probe showed to have no effect (WO-040-D012).
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [clean, changed, scratch, output] = process.argv
  .slice(2)
  .map((path) => resolve(path));
if (!output)
  throw new Error(
    "usage: mutate-models.mjs <clean copy> <copy to change> <scratch> <results.json>",
  );
const compare = join(
  dirname(fileURLToPath(import.meta.url)),
  "model-compare.mjs",
);
const studies = "libs/features/tools/src/lib/studies";
const edits = [
  {
    name: "a marble window closed at its end",
    path: `${studies}/rxjs/marbles.ts`,
    from: "at >= from && at <= until",
    to: "at >= from && at < until",
  },
  {
    name: "zones left out of the escort drawing's bounds",
    path: `${studies}/movement/two-level-formation-steering.presentation.ts`,
    from: "const points = [...motionPoints(rawFrames), ...zonePoints(rawFrames)];",
    to: "const points = [...motionPoints(rawFrames)];",
  },
  {
    name: "upper and lower swapped in the corner run",
    path: `${studies}/movement/corner-trap.presentation.ts`,
    from: "const run: CornerRun = { example, seconds, upper, lower,",
    to: "const run: CornerRun = { example, seconds, upper: lower, lower: upper,",
  },
  {
    name: "a placeholder renamed in the catalog only",
    path: "apps/dotln/public/i18n/studyAifg/en.json",
    from: "{{nextSeconds}}",
    to: "{{secondsTimeStep}}",
  },
  {
    name: "not a defect: arrow starts left out of the steering bounds",
    path: `${studies}/movement/steering-behaviors.presentation.ts`,
    from: "    ...frames.flatMap((frame) => frame.vectors ?? []),\n",
    to: "",
  },
];
const rows = [];
for (const { name, path, from, to } of edits) {
  const text = readFileSync(join(clean, path), "utf8");
  if (!text.includes(from)) throw new Error(`${name}: text not found`);
  writeFileSync(join(changed, path), text.replace(from, to));
  const result = join(scratch, "mutate-models.run.json");
  try {
    execFileSync(
      process.execPath,
      [compare, clean, changed, join(scratch, "mut-models"), result, "60"],
      { stdio: "ignore" },
    );
  } finally {
    copyFileSync(join(clean, path), join(changed, path));
  }
  const { summary, changes } = JSON.parse(readFileSync(result, "utf8"));
  rows.push({
    name,
    studiesWithADifference: summary.studiesWithADifference,
    distinctChanges: summary.distinctChanges,
    first: changes[0] ?? null,
  });
}
writeFileSync(
  output,
  `${JSON.stringify({ at: new Date().toISOString(), rows }, null, 1)}\n`,
);
console.log(JSON.stringify(rows, null, 1));
