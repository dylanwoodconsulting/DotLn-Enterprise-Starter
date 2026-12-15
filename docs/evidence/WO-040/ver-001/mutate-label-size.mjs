// VER-001: plant one defect at a time in the code that reads the drawing's label size, in a full
// scratch copy of the candidate, and report which of the candidate's own regressions notice.
// Usage: node mutate-label-size.mjs <clean candidate copy> <copy to change> <results.json>
// Each defect runs the component spec and the browser spec that this order added to. The source file
// is put back from the clean copy after each run.
import { spawnSync } from "node:child_process";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [clean, scratch, output] = process.argv
  .slice(2)
  .map((path) => resolve(path));
if (!output)
  throw new Error(
    "usage: mutate-label-size.mjs <clean copy> <copy to change> <results.json>",
  );
const visuals = "libs/features/tools/src/lib/composites/study-visuals";
const directive = "libs/features/tools/src/lib/wrappers/chart-label-size.ts";
const defects = [
  { name: "none: the candidate as it stands" },
  {
    name: "the drawing ignores the measured size",
    path: `${visuals}/motion/motion.ts`,
    from: "motionDrawing(this.model(), this.step(), this.labels()?.size()),",
    to: "motionDrawing(this.model(), this.step()),",
  },
  {
    name: "the size is never read again after a resize",
    path: directive,
    from: "      narrow?.addEventListener('change', readSize);\n",
    to: "",
  },
  {
    name: "the stylesheet paints a size it does not declare",
    path: `${visuals}/_tones.scss`,
    from: "font: var(--chart-label-size) var(--dotln-font);",
    to: "font: 15px var(--dotln-font);",
  },
  {
    name: "the resize listener is never removed",
    path: directive,
    from: "      destroyRef.onDestroy(() => narrow?.removeEventListener('change', readSize));\n",
    to: "",
  },
];
const run = (command, args) => {
  const started = Date.now();
  const result = spawnSync(command, args, {
    cwd: scratch,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, NX_DAEMON: "false", CI: "1", FORCE_COLOR: "0" },
  });
  return {
    exitCode: result.status,
    seconds: Math.round((Date.now() - started) / 1000),
    text: `${result.stdout}\n${result.stderr}`,
  };
};
const named = (text, pattern) => [
  ...new Set([...text.matchAll(pattern)].map(([, name]) => name.trim())),
];
const rows = [];
for (const { name, path, from, to } of defects) {
  if (path) {
    const text = readFileSync(join(clean, path), "utf8");
    if (text.split(from).length !== 2)
      throw new Error(`${name}: expected the text once`);
    writeFileSync(join(scratch, path), text.replace(from, to));
  }
  const spec = run("npx", [
    "nx",
    "test",
    "tools",
    "--skip-nx-cache",
    "--output-style=stream",
    "--",
    "motion.spec",
  ]);
  const browser = run("npx", [
    "nx",
    "e2e",
    "dotln-e2e",
    "--skip-nx-cache",
    "--output-style=stream",
    "--",
    "movement-labels",
  ]);
  if (path) copyFileSync(join(clean, path), join(scratch, path));
  rows.push({
    name,
    componentSpec: {
      exitCode: spec.exitCode,
      seconds: spec.seconds,
      failed: named(spec.text, /^.*?FAIL\s+(.*)$/gm).slice(0, 6),
      tests: spec.text.match(/Tests\s+.*$/m)?.[0] ?? null,
    },
    browserSpec: {
      exitCode: browser.exitCode,
      seconds: browser.seconds,
      failed: named(
        browser.text,
        /^(?:\S+:)?\s*\d+\) \[chromium\] › (.*?)\s*─*$/gm,
      ).slice(0, 8),
      passed: browser.text.match(/(\d+) passed/)?.[0] ?? null,
    },
  });
  console.log(JSON.stringify(rows.at(-1)));
  if (
    !rows.at(-1).componentSpec.tests ||
    (!rows.at(-1).browserSpec.passed && !rows.at(-1).browserSpec.failed.length)
  )
    writeFileSync(
      `${output}.${rows.length}.log`,
      `${spec.text}\n=====\n${browser.text}`,
    );
}
writeFileSync(
  output,
  `${JSON.stringify({ at: new Date().toISOString(), rows }, null, 1)}\n`,
);
