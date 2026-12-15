// VER-001: open every executable study of two production builds side by side and compare what each
// one renders at each step: the study's whole markup, the computed font, size and fill of every label
// in a drawing, and the box each label paints. Nothing is predicted or excused: every distinct
// difference is written out for a reader to judge.
// Usage: node rendered-compare.mjs <base tree> <candidate tree> <results.json> <groups> <WIDTHxHEIGHT ...>
//   groups: a comma list of works (aifg, eip, rxjs, geb, poeaa, tt) or "all"
// The executor's crawl compares text, accessible names and a list of SVG attributes at 1440 only. The
// drawing now reads its label size and breakpoint from the rendered page, so this runs on both sides
// of that breakpoint.
import { createRequire } from "node:module";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { serve } from "./serve.mjs";

const [baseTree, candidateTree, output, groupArgument, ...sizeArguments] =
  process.argv.slice(2);
if (!sizeArguments.length)
  throw new Error(
    "usage: rendered-compare.mjs <base> <candidate> <results.json> <groups> <WIDTHxHEIGHT ...>",
  );
const { chromium } = createRequire(
  join(resolve(candidateTree), "package.json"),
)("@playwright/test");
const studiesRoot = join(
  resolve(candidateTree),
  "libs/shared/catalog/src/studies",
);
const works =
  groupArgument === "all"
    ? ["aifg", "eip", "rxjs", "geb", "poeaa", "tt"]
    : groupArgument.split(",");
const records = works.flatMap((work) =>
  readdirSync(join(studiesRoot, work))
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => ({
      work,
      ...JSON.parse(readFileSync(join(studiesRoot, work, name), "utf8")),
    })),
);
const sizes = sizeArguments.map((size) => size.split("x").map(Number));
const sides = {
  base: await serve(join(resolve(baseTree), "dist/apps/dotln/browser")),
  candidate: await serve(
    join(resolve(candidateTree), "dist/apps/dotln/browser"),
  ),
};
const browser = await chromium.launch();
const pageErrors = [];

async function openDetails(page) {
  for (let round = 0; round < 60; round += 1) {
    const opened = await page.evaluate(async () => {
      const closed = document.querySelector(
        "tools-study details:not([open]) > summary",
      );
      if (!closed) return false;
      closed.click();
      await new Promise((ready) =>
        requestAnimationFrame(() => requestAnimationFrame(ready)),
      );
      return true;
    });
    if (!opened) {
      await page.waitForLoadState("networkidle");
      const left = await page
        .locator("tools-study details:not([open])")
        .count();
      if (left === 0) return;
    }
  }
  throw new Error("The study's disclosures did not settle.");
}

// Runs in the page. Frames stay there; only a digest of each crosses, and the text of a frame is
// fetched when the digests differ.
async function captureView(viewName) {
  const hash = (text) => {
    let a = 0xdeadbeef;
    let b = 0x41c6ce57;
    for (let i = 0; i < text.length; i += 1) {
      const code = text.charCodeAt(i);
      a = Math.imul(a ^ code, 2654435761);
      b = Math.imul(b ^ code, 1597334677);
    }
    a =
      Math.imul(a ^ (a >>> 16), 2246822507) ^
      Math.imul(b ^ (b >>> 13), 3266489909);
    b =
      Math.imul(b ^ (b >>> 16), 2246822507) ^
      Math.imul(a ^ (a >>> 13), 3266489909);
    return `${(b >>> 0).toString(16)}-${(a >>> 0).toString(16)}-${text.length}`;
  };
  const paint = () => new Promise((ready) => requestAnimationFrame(ready));
  await document.fonts.ready;
  const study = document.querySelector("tools-study");
  const slider = study.querySelector(
    'tools-study-scrubber input[type="range"]',
  );
  const last = slider ? Number(slider.max) : 0;
  window.__frames ??= {};
  const frames = (window.__frames[viewName] = []);
  const digests = [];
  for (let step = 0; step <= last; step += 1) {
    if (slider) {
      slider.value = String(step);
      slider.dispatchEvent(new Event("input", { bubbles: true }));
      await paint();
      await paint();
      if (slider.valueAsNumber !== step) throw new Error(`slider at ${step}`);
    }
    const markup = study.outerHTML
      .replace(/ _ng(?:content|host)-[\w-]+(?:="")?/g, "")
      // The candidate's one new attribute: the directive that reads the drawing's label size.
      .replace(/ toolsChartLabelSize=""/gi, "")
      .replace(/<!--.*?-->/gs, "");
    const styles = [];
    const boxes = [];
    for (const svg of study.querySelectorAll("svg")) {
      const origin = svg.getBoundingClientRect();
      for (const text of svg.querySelectorAll("text")) {
        const style = getComputedStyle(text);
        styles.push(
          [
            text.textContent.trim(),
            style.fontSize,
            style.fontFamily,
            style.fontWeight,
            style.fontStyle,
            style.lineHeight,
            style.fill,
            style.display,
          ].join("|"),
        );
        const box = text.getBoundingClientRect();
        boxes.push(
          [
            text.textContent.trim(),
            ...[
              box.left - origin.left,
              box.top - origin.top,
              box.width,
              box.height,
            ].map((value) => value.toFixed(2)),
          ].join("|"),
        );
      }
    }
    const frame = {
      markup,
      styles: styles.join("\n"),
      boxes: boxes.join("\n"),
    };
    frames.push(frame);
    digests.push({
      markup: hash(frame.markup),
      styles: hash(frame.styles),
      boxes: hash(frame.boxes),
      labels: styles.length,
    });
  }
  return digests;
}

const split = {
  markup: (text) =>
    text
      .split(/(?=<)/)
      .map((part) => part.trim())
      .filter(Boolean),
  styles: (text) => text.split("\n"),
  boxes: (text) => text.split("\n"),
};
const distinct = new Map();
const tally = { views: 0, frames: 0, labels: 0 };
const differingFrames = { markup: 0, styles: 0, boxes: 0 };
const perSize = {};

async function comparePair(pages, record, size) {
  await Promise.all(
    Object.entries(pages).map(async ([side, page]) => {
      await page.goto(`${sides[side].url}/tools/catalog/${record.id}`);
      await page.locator("tools-study").waitFor();
      await openDetails(page);
    }),
  );
  const buttons = await pages.base.locator(".view-choice button").count();
  const other = await pages.candidate.locator(".view-choice button").count();
  if (buttons !== other) throw new Error(`${record.slug}: views differ`);
  for (let view = 0; view < Math.max(1, buttons); view += 1) {
    if (buttons)
      await Promise.all(
        Object.values(pages).map(async (page) => {
          await page.locator(".view-choice button").nth(view).click();
          await page.waitForFunction(
            (index) =>
              document
                .querySelectorAll(".view-choice button")
                [index].getAttribute("aria-pressed") === "true",
            view,
          );
          await openDetails(page);
        }),
      );
    const [base, candidate] = await Promise.all([
      pages.base.evaluate(captureView, String(view)),
      pages.candidate.evaluate(captureView, String(view)),
    ]);
    if (base.length !== candidate.length)
      throw new Error(
        `${record.slug}: ${base.length} and ${candidate.length} steps`,
      );
    tally.views += 1;
    tally.frames += base.length;
    perSize[size] ??= { views: 0, frames: 0, labels: 0, differing: 0 };
    perSize[size].views += 1;
    perSize[size].frames += base.length;
    for (let step = 0; step < base.length; step += 1) {
      tally.labels += base[step].labels;
      perSize[size].labels += base[step].labels;
      let differs = false;
      for (const field of ["markup", "styles", "boxes"]) {
        if (base[step][field] === candidate[step][field]) continue;
        differs = true;
        differingFrames[field] += 1;
        const read = ([name, index, part]) =>
          window.__frames[name][index][part];
        const [a, b] = await Promise.all([
          pages.base.evaluate(read, [String(view), step, field]),
          pages.candidate.evaluate(read, [String(view), step, field]),
        ]);
        const left = split[field](a);
        const right = split[field](b);
        // Pair by position when the two lists are the same length; otherwise report what each side has alone.
        const pairs =
          left.length === right.length
            ? left.flatMap((value, index) =>
                value === right[index] ? [] : [[value, right[index]]],
              )
            : [
                [
                  left.filter((value) => !right.includes(value)).join(" ⏎ "),
                  right.filter((value) => !left.includes(value)).join(" ⏎ "),
                ],
              ];
        for (const [before, after] of pairs) {
          const key = JSON.stringify([field, record.slug, before, after]);
          const entry = distinct.get(key) ?? { count: 0, at: [] };
          entry.count += 1;
          if (entry.at.length < 4)
            entry.at.push(`${size}/view ${view}/step ${step}`);
          distinct.set(key, entry);
        }
      }
      if (differs) perSize[size].differing += 1;
    }
  }
}

try {
  for (const [width, height] of sizes) {
    const size = `${width}x${height}`;
    const queue = [...records];
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        const contexts = {};
        const pages = {};
        for (const side of Object.keys(sides)) {
          contexts[side] = await browser.newContext({
            viewport: { width, height },
            reducedMotion: "reduce",
          });
          pages[side] = await contexts[side].newPage();
          pages[side].on("pageerror", (error) =>
            pageErrors.push(`${side}: ${error}`),
          );
        }
        while (queue.length) await comparePair(pages, queue.shift(), size);
        await Promise.all(
          Object.values(contexts).map((context) => context.close()),
        );
      }),
    );
    console.log(size, JSON.stringify(perSize[size]));
  }
} finally {
  await browser.close();
  for (const side of Object.values(sides)) side.close();
}
const differences = [...distinct].map(([key, { count, at }]) => {
  const [field, slug, base, candidate] = JSON.parse(key);
  return { field, slug, base, candidate, count, at };
});
writeFileSync(
  output,
  `${JSON.stringify({ comparedAt: new Date().toISOString(), studies: records.length, sizes: sizeArguments, tally, perSize, differingFrames, pageErrors, differences }, null, 1)}\n`,
);
console.log(
  JSON.stringify({
    studies: records.length,
    tally,
    differingFrames,
    pageErrors: pageErrors.length,
    distinctDifferences: differences.length,
  }),
);
