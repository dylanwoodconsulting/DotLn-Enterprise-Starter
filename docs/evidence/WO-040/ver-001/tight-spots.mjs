// VER-001: measure two tight spots the walkthrough frames showed, in two production builds, to say
// whether this order moved them.
// Usage: node tight-spots.mjs <base tree> <candidate tree> <results.json>
//   channel names   a channel's name stands between two boxes, which flow-fit.mjs does not measure.
//                   "room" is the distance from the name to the nearest box beside it.
//   focus rings     the ring round a focused input slider and the label line above it. "covered" is
//                   how much of that line's height lies under the ring.
// A negative room, or anything covered, is an overlap.
import { createRequire } from "node:module";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { serve } from "./serve.mjs";

const [baseTree, candidateTree, output] = process.argv.slice(2);
if (!output)
  throw new Error("usage: tight-spots.mjs <base> <candidate> <results.json>");
const { chromium } = createRequire(
  join(resolve(candidateTree), "package.json"),
)("@playwright/test");
const studies = join(resolve(candidateTree), "libs/shared/catalog/src/studies");
const recordsOf = (work) =>
  readdirSync(join(studies, work))
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => JSON.parse(readFileSync(join(studies, work, name), "utf8")));
const sizes = [
  [360, 900],
  [768, 900],
  [1440, 900],
  [2080, 1460],
  [3840, 1620],
];
const tenth = (value) => Math.round(value * 10) / 10;

// Runs in the page: each visible channel name with its distance to the boxes beside it.
async function channels() {
  await document.fonts.ready;
  const svg = [...document.querySelectorAll("tools-study-flow svg")].find(
    (drawing) => drawing.getBoundingClientRect().width > 0,
  );
  const boxes = [...svg.querySelectorAll("rect.node")].map((node) =>
    node.getBoundingClientRect(),
  );
  return [...svg.querySelectorAll("text.channel")].map((node) => {
    const name = node.getBoundingClientRect();
    const inset = name.height * 0.22;
    const room = boxes
      .filter(
        ({ top, bottom }) =>
          Math.min(bottom, name.bottom - inset) -
            Math.max(top, name.top + inset) >
          2,
      )
      .map((box) =>
        (box.left + box.right) / 2 < (name.left + name.right) / 2
          ? name.left - box.right
          : box.left - name.right,
      );
    return {
      name: node.textContent.trim(),
      width: name.width,
      room: room.length ? Math.min(...room) : null,
    };
  });
}

// Runs in the page, with the first input slider focused from the keyboard.
function ring() {
  const input = document.activeElement;
  const style = getComputedStyle(input);
  const line = input
    .closest("label")
    .querySelector("span")
    .getBoundingClientRect();
  const top =
    input.getBoundingClientRect().top -
    Number.parseFloat(style.outlineOffset) -
    Number.parseFloat(style.outlineWidth);
  return {
    outline: style.outlineStyle,
    line: line.height,
    covered: Math.max(0, line.bottom - top),
  };
}

const browser = await chromium.launch();
const found = {};
try {
  for (const [side, tree] of [
    ["base", baseTree],
    ["candidate", candidateTree],
  ]) {
    const server = await serve(join(resolve(tree), "dist/apps/dotln/browser"));
    const names = [];
    const rings = [];
    for (const [width, height] of sizes) {
      const size = `${width}x${height}`;
      const page = await browser.newPage({ viewport: { width, height } });
      for (const { id, slug } of recordsOf("eip")) {
        await page.goto(`${server.url}/tools/catalog/${id}`);
        await page
          .locator("tools-study-flow svg")
          .first()
          .waitFor({ state: "attached" });
        for (const { name, width: wide, room } of await page.evaluate(channels))
          names.push({
            size,
            slug,
            name,
            width: tenth(wide),
            room: room === null ? null : tenth(room),
          });
      }
      for (const { id, slug } of recordsOf("aifg")) {
        await page.goto(`${server.url}/tools/catalog/${id}`);
        const inputs = page.locator("tools-study-inputs").first();
        await page.locator("tools-study-motion svg").first().waitFor();
        if (!(await inputs.count())) continue;
        await inputs.locator("summary").focus();
        await page.keyboard.press("Enter");
        await inputs.locator("input").first().waitFor();
        await page.keyboard.press("Tab");
        const { outline, line, covered } = await page.evaluate(ring);
        rings.push({
          size,
          slug,
          outline,
          line: tenth(line),
          covered: tenth(covered),
        });
      }
      await page.close();
    }
    server.close();
    found[side] = { names, rings };
  }
} finally {
  await browser.close();
}
const { names, rings } = found.candidate;
const summary = {
  sameInBothBuilds:
    JSON.stringify(found.base) === JSON.stringify(found.candidate),
  channelNames: names.length,
  underTwoPixels: names.filter(({ room }) => room !== null && room < 2),
  focusRings: rings.length,
  ringsOverTheirLabel: rings.filter(({ covered }) => covered > 0).length,
  covered: [...new Set(rings.map(({ covered }) => covered))],
  lineHeights: [...new Set(rings.map(({ line }) => line))],
};
writeFileSync(
  output,
  `${JSON.stringify({ at: new Date().toISOString(), ...summary, rows: found }, null, 1)}\n`,
);
console.log(JSON.stringify(summary, null, 1));
