// VER-001: show that the two rendered probes can fail. Each control plants one defect in a full scratch
// copy of the candidate, builds it for production, runs the probe against the clean candidate and puts
// the file back.
// Usage: node probe-controls.mjs <clean candidate copy> <copy to change> <results.json>
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [clean, scratch, output] = process.argv
  .slice(2)
  .map((path) => resolve(path));
if (!output)
  throw new Error(
    "usage: probe-controls.mjs <clean copy> <copy to change> <results.json>",
  );
const here = dirname(fileURLToPath(import.meta.url));
const directive = "libs/features/tools/src/lib/wrappers/chart-label-size.ts";
const visuals = "libs/features/tools/src/lib/composites/study-visuals";
const controls = [
  {
    name: "the size is read in a later task, so names are placed twice",
    path: directive,
    from: "      readSize();\n",
    to: "      setTimeout(readSize, 50);\n",
    probe: "label-life.mjs",
    args: ["load"],
    read: ({ summary }) => summary.load.candidate,
  },
  {
    name: "the drawing ignores the measured size",
    path: `${visuals}/motion/motion.ts`,
    from: "motionDrawing(this.model(), this.step(), this.labels()?.size()),",
    to: "motionDrawing(this.model(), this.step()),",
    probe: "rendered-compare.mjs",
    args: ["aifg", "1440x900"],
    read: ({ differingFrames, differences }) => ({
      differingFrames,
      studies: new Set(differences.map(({ slug }) => slug)).size,
    }),
  },
  {
    name: "the stylesheet paints a size it does not declare",
    path: `${visuals}/_tones.scss`,
    from: "font: var(--chart-label-size) var(--dotln-font);",
    to: "font: 15px var(--dotln-font);",
    probe: "rendered-compare.mjs",
    args: ["aifg", "360x900"],
    read: ({ differingFrames, differences }) => ({
      differingFrames,
      studies: new Set(differences.map(({ slug }) => slug)).size,
    }),
  },
];
const rows = [];
for (const { name, path, from, to, probe, args, read } of controls) {
  const text = readFileSync(join(clean, path), "utf8");
  if (text.split(from).length !== 2)
    throw new Error(`${name}: expected the text once`);
  writeFileSync(join(scratch, path), text.replace(from, to));
  const build = spawnSync(
    "npx",
    ["nx", "build", "dotln", "--configuration=production", "--skip-nx-cache"],
    {
      cwd: scratch,
      encoding: "utf8",
      env: { ...process.env, NX_DAEMON: "false" },
    },
  );
  if (build.status !== 0)
    throw new Error(`${name}: ${build.stdout}\n${build.stderr}`);
  const result = `${output}.part`;
  execFileSync(
    process.execPath,
    [join(here, probe), clean, scratch, result, ...args],
    {
      stdio: "ignore",
    },
  );
  copyFileSync(join(clean, path), join(scratch, path));
  rows.push({
    control: name,
    probe: `${probe} ${args.join(" ")}`,
    found: read(JSON.parse(readFileSync(result, "utf8"))),
  });
  rmSync(result);
  console.log(JSON.stringify(rows.at(-1)));
}
writeFileSync(
  output,
  `${JSON.stringify({ at: new Date().toISOString(), rows }, null, 1)}\n`,
);
