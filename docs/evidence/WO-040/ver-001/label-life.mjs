// VER-001: follow the motion drawing's labels through a page's life in two production builds.
// Usage: node label-life.mjs <base tree> <candidate tree> <results.json> [load]
//   With "load" only the first question is asked, which is how the planted control is run.
// The base chose the label size in the component's constructor. The candidate reads it from the page
// after the drawing has rendered, so this asks three things a capture of settled frames cannot show:
//   load    does a name move while a study opens? Two detectors answer. One reads the names at every
//           animation frame. The other reads them after every task that changed the drawing, so a
//           second placement in a later task counts even if no frame was seen between the two.
//   resize  do the names stand where the base puts them after the window crosses 600px both ways?
//   leave   does the page keep a media-query listener for a drawing that has gone?
import { createRequire } from "node:module";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { serve } from "./serve.mjs";

const [baseTree, candidateTree, output, only] = process.argv.slice(2);
if (!output)
  throw new Error("usage: label-life.mjs <base> <candidate> <results.json>");
const { chromium } = createRequire(
  join(resolve(candidateTree), "package.json"),
)("@playwright/test");
const studies = join(
  resolve(candidateTree),
  "libs/shared/catalog/src/studies/aifg",
);
const records = readdirSync(studies)
  .filter((name) => name.endsWith(".json"))
  .sort()
  .map((name) => JSON.parse(readFileSync(join(studies, name), "utf8")));
const trees = { base: baseTree, candidate: candidateTree };
const browser = await chromium.launch();
const pageErrors = [];
const results = {};

// Runs before the app. Each animation frame records what is about to be painted.
function observe() {
  window.__painted = [];
  window.__narrow = 0;
  const { addEventListener, removeEventListener } = EventTarget.prototype;
  const narrow = (target) =>
    target instanceof MediaQueryList && target.media.includes("600px");
  EventTarget.prototype.addEventListener = function (...args) {
    if (narrow(this)) window.__narrow += 1;
    return addEventListener.apply(this, args);
  };
  EventTarget.prototype.removeEventListener = function (...args) {
    if (narrow(this)) window.__narrow -= 1;
    return removeEventListener.apply(this, args);
  };
  const read = () => {
    const svg = document.querySelector("tools-study-motion svg");
    return (
      svg && {
        step: svg.getAttribute("data-step"),
        labels: [...svg.querySelectorAll("text.label")]
          .map(
            (text) =>
              `${text.textContent.trim()}@${text.getAttribute("x")},${text.getAttribute("y")}`,
          )
          .join(" "),
      }
    );
  };
  const look = () => {
    const now = read();
    if (now) window.__painted.push(now);
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
  window.__placed = [];
  new MutationObserver(() => {
    const now = read();
    if (now?.labels) window.__placed.push(now);
  }).observe(document, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["x", "y", "data-step"],
  });
}
const labels = (page) =>
  page.evaluate(async () => {
    await new Promise((ready) =>
      requestAnimationFrame(() => requestAnimationFrame(ready)),
    );
    const svg = document.querySelector("tools-study-motion svg");
    return [...svg.querySelectorAll("text.label")]
      .map((text) =>
        [
          text.textContent.trim(),
          text.getAttribute("x"),
          text.getAttribute("y"),
          getComputedStyle(text).fontSize,
        ].join("|"),
      )
      .join("\n");
  });

try {
  for (const [side, tree] of Object.entries(trees)) {
    const server = await serve(join(resolve(tree), "dist/apps/dotln/browser"));
    const row = (results[side] = { load: {}, resize: {}, leave: null });
    for (const width of [2080, 360]) {
      const context = await browser.newContext({
        viewport: { width, height: 1460 },
        reducedMotion: "reduce",
      });
      await context.addInitScript(observe);
      const page = await context.newPage();
      page.on("pageerror", (error) => pageErrors.push(`${side}: ${error}`));
      const moved = [];
      const replaced = [];
      let painted = 0;
      let labelled = 0;
      for (const { id, slug } of records) {
        await page.goto(`${server.url}/tools/catalog/${id}`);
        await page.locator("tools-study-motion svg").waitFor();
        await page.waitForTimeout(250);
        const frames = await page.evaluate(() => window.__painted);
        painted += frames.length;
        if (frames.at(-1).labels) labelled += 1;
        const first = frames[0];
        const change = frames.findIndex(
          ({ step, labels: text }) =>
            step === first.step && text !== first.labels,
        );
        if (change > 0)
          moved.push({
            slug,
            frame: change,
            from: first.labels,
            to: frames[change].labels,
          });
        const tasks = await page.evaluate(() => window.__placed);
        const again = tasks.find(
          ({ step, labels: text }) =>
            step === tasks[0].step && text !== tasks[0].labels,
        );
        if (again)
          replaced.push({ slug, from: tasks[0].labels, to: again.labels });
      }
      row.load[width] = {
        studies: records.length,
        labelled,
        painted,
        moved,
        replaced,
      };
      await context.close();
    }
    if (only === "load") {
      server.close();
      continue;
    }
    const context = await browser.newContext({
      viewport: { width: 2080, height: 1460 },
      reducedMotion: "reduce",
    });
    await context.addInitScript(observe);
    const page = await context.newPage();
    page.on("pageerror", (error) => pageErrors.push(`${side}: ${error}`));
    for (const { id, slug } of records) {
      await page.setViewportSize({ width: 2080, height: 1460 });
      await page.goto(`${server.url}/tools/catalog/${id}`);
      await page.locator("tools-study-motion svg").waitFor();
      const walk = [];
      for (const width of [2080, 360, 601, 600, 2080, 480, 1440]) {
        await page.setViewportSize({ width, height: 1460 });
        walk.push(`${width}\n${await labels(page)}`);
      }
      row.resize[slug] = walk;
    }
    // Swap the drawing for its chart and back, then open other studies without reloading the page.
    await page.goto(`${server.url}/tools/catalog/${records[0].id}`);
    await page.locator("tools-study-motion svg").waitFor();
    await page.waitForTimeout(100);
    const counts = [await page.evaluate(() => window.__narrow)];
    for (let round = 0; round < 6; round += 1) {
      await page.locator(".view-choice button").nth(1).click();
      await page.locator("tools-study-timeline svg").waitFor();
      await page.waitForTimeout(40);
      counts.push(await page.evaluate(() => window.__narrow));
      await page.locator(".view-choice button").nth(0).click();
      await page.locator("tools-study-motion svg").waitFor();
      await page.waitForTimeout(40);
      counts.push(await page.evaluate(() => window.__narrow));
    }
    for (const { id } of records.slice(1, 9)) {
      await page.evaluate((path) => {
        history.pushState(null, "", path);
        dispatchEvent(new PopStateEvent("popstate", { state: null }));
      }, `/tools/catalog/${id}`);
      await page
        .locator(
          `[data-concept-id="${id}"] tools-study-motion svg, tools-study-motion svg`,
        )
        .first()
        .waitFor();
      await page.waitForTimeout(150);
      counts.push(await page.evaluate(() => window.__narrow));
    }
    row.leave = counts;
    await context.close();
    server.close();
  }
} finally {
  await browser.close();
}
const resized = Object.keys(results.base.resize).map((slug) => ({
  slug,
  sizesCompared: results.base.resize[slug].length,
  equal:
    JSON.stringify(results.base.resize[slug]) ===
    JSON.stringify(results.candidate.resize[slug]),
  returns:
    results.candidate.resize[slug][0] === results.candidate.resize[slug][4],
  narrowDiffers:
    results.candidate.resize[slug][0].split("\n").slice(1).join() !==
    results.candidate.resize[slug][1].split("\n").slice(1).join(),
}));
const summary = {
  load: Object.fromEntries(
    Object.entries(results).map(([side, { load }]) => [
      side,
      Object.fromEntries(
        Object.entries(load).map(([width, value]) => [
          width,
          {
            ...value,
            moved: value.moved.length,
            replaced: value.replaced.length,
          },
        ]),
      ),
    ]),
  ),
  resize: {
    studies: resized.length,
    equalToBase: resized.filter(({ equal }) => equal).length,
    returnToTheirPlace: resized.filter(({ returns }) => returns).length,
    studiesWhoseLabelsChangeWhenNarrow: resized.filter(
      ({ narrowDiffers }) => narrowDiffers,
    ).length,
  },
  narrowListeners: Object.fromEntries(
    Object.entries(results).map(([side, { leave }]) => [side, leave]),
  ),
  pageErrors,
};
writeFileSync(
  output,
  `${JSON.stringify({ at: new Date().toISOString(), summary, moved: Object.fromEntries(Object.entries(results).map(([side, { load }]) => [side, Object.fromEntries(Object.entries(load).map(([width, value]) => [width, { moved: value.moved, replaced: value.replaced.slice(0, 5) }]))])), resizeDifferences: resized.filter(({ equal, returns }) => !equal || !returns) }, null, 1)}\n`,
);
console.log(JSON.stringify(summary, null, 1));
