// VER-001: measure whether the words inside a flow diagram still fit, in two production builds.
// Usage: node flow-fit.mjs <base tree> <candidate tree> <results.json>
// WO-028's label sweep covers the movement drawings only. This order's nineteen new sentences stand in
// the flow drawings, inside boxes whose height the sentences decide, so this visits every messaging
// study's flow view at the five sizes and, on each step, measures the drawing the reader sees:
//   outside   a word cut by the drawing's edge
//   overbox   a state line wider than the box that holds it
//   over      two words printed over each other, or a word over a held message
// The glyph trim and tolerances are the label sweep's: 22% of the line box top and bottom, 2px of
// overlap on both axes, 1px at an edge. A planted control shows that each measure can fail.
import { createRequire } from "node:module";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { serve } from "./serve.mjs";

const [baseTree, candidateTree, output] = process.argv.slice(2);
if (!output)
  throw new Error("usage: flow-fit.mjs <base> <candidate> <results.json>");
const { chromium } = createRequire(
  join(resolve(candidateTree), "package.json"),
)("@playwright/test");
const folder = join(
  resolve(candidateTree),
  "libs/shared/catalog/src/studies/eip",
);
const records = readdirSync(folder)
  .filter((name) => name.endsWith(".json"))
  .sort()
  .map((name) => JSON.parse(readFileSync(join(folder, name), "utf8")));
const changed = new Set(
  JSON.parse(
    readFileSync(new URL("../states.json", import.meta.url), "utf8"),
  ).map(({ slug }) => slug),
);
const sizes = [
  [360, 900],
  [768, 900],
  [1440, 900],
  [2080, 1460],
  [3840, 1620],
];

// Runs in the page: step through the flow and measure the visible drawing at each step.
async function measure(plant) {
  const paint = () => new Promise((ready) => requestAnimationFrame(ready));
  await document.fonts.ready;
  const flow = document.querySelector("tools-study-flow");
  const slider = flow.querySelector('input[type="range"]');
  const last = Number(slider.max);
  const faults = { outside: [], overbox: [], over: [] };
  const words = new Set();
  let states = 0;
  for (let step = 0; step <= last; step += 1) {
    slider.value = String(step);
    slider.dispatchEvent(new Event("input", { bubbles: true }));
    await paint();
    await paint();
    const svg = [...flow.querySelectorAll("svg")].find(
      (drawing) => drawing.getBoundingClientRect().width > 0,
    );
    const frame = svg.getBoundingClientRect();
    if (plant && step === 0) {
      const state =
        svg.querySelector("text.state") ?? svg.querySelector("text.name");
      const copy = state.cloneNode(true);
      copy.textContent =
        "a planted sentence far too long for any box in this drawing at all";
      copy.setAttribute("class", "state");
      state.parentNode.append(copy);
    }
    const trim = (node) => {
      const box = node.getBoundingClientRect();
      const inset = box.height * 0.22;
      return {
        text: node.textContent.trim(),
        kind: node.getAttribute("class") ?? "key",
        left: box.left,
        right: box.right,
        top: box.top + inset,
        bottom: box.bottom - inset,
      };
    };
    const texts = [...svg.querySelectorAll(".labels text")]
      .filter((node) => node.textContent.trim())
      .map(trim);
    const tokens = [
      ...svg.querySelectorAll('.token[data-state="held"] :is(rect, circle)'),
    ].map((node) => {
      const box = node.getBoundingClientRect();
      return {
        text: "(held message)",
        left: box.left,
        right: box.right,
        top: box.top,
        bottom: box.bottom,
      };
    });
    const boxes = [...svg.querySelectorAll("rect.node")].map((node) =>
      node.getBoundingClientRect(),
    );
    const overlap = (a, b) =>
      Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
      Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
    for (const [index, text] of texts.entries()) {
      words.add(text.text);
      if (
        text.left < frame.left - 1 ||
        text.right > frame.right + 1 ||
        text.top < frame.top - 1 ||
        text.bottom > frame.bottom + 1
      )
        faults.outside.push(`${step}: ${text.text}`);
      if (text.kind === "state") {
        states += 1;
        const middle = {
          x: (text.left + text.right) / 2,
          y: (text.top + text.bottom) / 2,
        };
        const box = boxes.find(
          ({ left, right, top, bottom }) =>
            middle.x > left &&
            middle.x < right &&
            middle.y > top &&
            middle.y < bottom,
        );
        if (!box || text.left < box.left - 1 || text.right > box.right + 1)
          faults.overbox.push(`${step}: ${text.text}`);
      }
      for (const other of [...texts.slice(index + 1), ...tokens])
        if (overlap(text, other))
          faults.over.push(`${step}: ${text.text} / ${other.text}`);
    }
    if (plant && step === 0)
      svg.querySelector(".labels > text:last-child").remove();
  }
  return { steps: last + 1, states, words: words.size, faults };
}

const browser = await chromium.launch();
const rows = [];
const errors = [];
const controls = [];
try {
  for (const [side, tree] of [
    ["base", baseTree],
    ["candidate", candidateTree],
  ]) {
    const server = await serve(join(resolve(tree), "dist/apps/dotln/browser"));
    for (const [width, height] of sizes) {
      const context = await browser.newContext({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      page.on("pageerror", (error) => errors.push(`${side}: ${error}`));
      for (const { id, slug } of records) {
        await page.goto(`${server.url}/tools/catalog/${id}`);
        await page
          .locator("tools-study-flow svg")
          .first()
          .waitFor({ state: "attached" });
        rows.push({
          side,
          viewport: `${width}x${height}`,
          slug,
          changed: changed.has(slug),
          ...(await page.evaluate(measure, false)),
        });
        if (side === "candidate" && slug === "control-bus") {
          const { faults } = await page.evaluate(measure, true);
          controls.push({
            viewport: `${width}x${height}`,
            overbox: faults.overbox.filter((line) => line.includes("planted"))
              .length,
            over: faults.over.filter((line) => line.includes("planted")).length,
            outside: faults.outside.filter((line) => line.includes("planted"))
              .length,
          });
        }
      }
      await context.close();
    }
    server.close();
  }
} finally {
  await browser.close();
}
const summary = ["base", "candidate"].flatMap((side) =>
  sizes.map(([width, height]) => {
    const viewport = `${width}x${height}`;
    const found = rows.filter(
      (row) => row.side === side && row.viewport === viewport,
    );
    const count = (name, only) =>
      found
        .filter((row) => !only || row.changed)
        .reduce((sum, { faults }) => sum + faults[name].length, 0);
    return {
      side,
      viewport,
      studies: found.length,
      frames: found.reduce((sum, { steps }) => sum + steps, 0),
      stateLines: found.reduce((sum, { states }) => sum + states, 0),
      outside: count("outside"),
      overbox: count("overbox"),
      over: count("over"),
      inTheSevenChangedStudies: {
        outside: count("outside", true),
        overbox: count("overbox", true),
        over: count("over", true),
      },
    };
  }),
);
const key = ({ viewport, slug }) => `${viewport}/${slug}`;
const base = new Map(
  rows.filter(({ side }) => side === "base").map((row) => [key(row), row]),
);
const onlyInCandidate = rows
  .filter(({ side }) => side === "candidate")
  .flatMap((row) =>
    Object.entries(row.faults).flatMap(([name, list]) =>
      list
        .filter((line) => !base.get(key(row)).faults[name].includes(line))
        .map((line) => `${key(row)} ${name} ${line}`),
    ),
  );
writeFileSync(
  output,
  `${JSON.stringify({ at: new Date().toISOString(), changedStudies: [...changed], summary, onlyInCandidate, controls, errors, faults: rows.filter(({ faults }) => Object.values(faults).some((list) => list.length)).map(({ side, viewport, slug, faults }) => ({ side, viewport, slug, ...faults })) }, null, 1)}\n`,
);
console.log(
  JSON.stringify(
    {
      summary,
      onlyInCandidate: onlyInCandidate.slice(0, 20),
      controls,
      errors,
    },
    null,
    1,
  ),
);
