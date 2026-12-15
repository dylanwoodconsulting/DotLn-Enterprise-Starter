// VER-001: draw three of the second movement batch's twenty presentation modules at random.
// Usage: node pick-modules.mjs <target worktree> [out.json]
// The batch is read from the target's history, not from the executor's list: the commit that
// added each study's entry module separates the twenty of WO-028 from the twenty of WO-020.
import { execFileSync } from "node:child_process";
import { randomInt } from "node:crypto";
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [target, out] = process.argv.slice(2);
if (!target)
  throw new Error("usage: pick-modules.mjs <target worktree> [out.json]");
const folder = "libs/features/tools/src/lib/studies/movement";
const addedIn = (slug) =>
  execFileSync(
    "git",
    [
      "-C",
      target,
      "log",
      "--diff-filter=A",
      "--format=%cs %h",
      "--",
      `${folder}/${slug}.model.ts`,
    ],
    { encoding: "utf8" },
  )
    .trim()
    .split("\n")
    .at(-1);
const studies = readdirSync(join(target, folder))
  .filter((name) => name.endsWith(".model.ts"))
  .map((name) => name.replace(".model.ts", ""))
  .map((slug) => ({ slug, added: addedIn(slug) }));
const commits = [...new Set(studies.map(({ added }) => added))].sort();
if (commits.length !== 2)
  throw new Error(`expected two batches, found ${commits.length}`);
const batch = studies
  .filter(({ added }) => added === commits[1])
  .map(({ slug }) => `${slug}.presentation.ts`)
  .sort();
if (batch.length !== 20)
  throw new Error(`expected 20 modules, found ${batch.length}`);
const pool = [...batch];
const picked = Array.from(
  { length: 3 },
  () => pool.splice(randomInt(pool.length), 1)[0],
);
const result = {
  drawnAt: new Date().toISOString(),
  source: "node:crypto randomInt",
  batchAddedIn: commits[1],
  batch,
  picked,
};
const text = `${JSON.stringify(result, null, 1)}\n`;
if (out) writeFileSync(out, text);
console.log(text);
