import assert from "node:assert/strict";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [target] = process.argv.slice(2);
const root = "libs/features/tools/src/lib/studies";
const inventory = [];
for (const work of ["aifg", "eip", "rxjs"]) {
  const group = work === "aifg" ? "movement" : work;
  const folder = join(root, group);
  const directory = join(target, "libs/shared/catalog/src/studies", work);
  const modules = readdirSync(join(target, folder)).filter((file) =>
    group === "movement"
      ? file.endsWith(".model.ts")
      : file.endsWith(".ts") &&
        !file.endsWith(".spec.ts") &&
        !["marbles.ts", "marble-testing.ts"].includes(file),
  );
  const paths = modules.map((file) => join(folder, file)).sort();
  const records = readdirSync(directory)
    .filter((file) => file.endsWith(".json"))
    .sort()
    .map((file) => JSON.parse(readFileSync(join(directory, file), "utf8")));
  assert.deepEqual(records.map((record) => record.visual.model).sort(), paths);
  for (const { id, slug, visual, pseudocode } of records) {
    const views =
      group === "movement"
        ? ["motion", "timeline"]
        : work === "eip" && pseudocode.executable
          ? ["flow", "marbles"]
          : [visual.family];
    inventory.push({ id, slug, group, module: visual.model, views });
  }
  console.log(group, paths.length);
}
assert.equal(new Set(inventory.map((row) => row.id)).size, inventory.length);
writeFileSync(
  new URL("inventory.json", import.meta.url),
  JSON.stringify(inventory, null, 2) + "\n",
);
