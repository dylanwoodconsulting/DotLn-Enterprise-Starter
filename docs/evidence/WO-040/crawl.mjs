// Capture each study view from its scrubber, including text equivalents and SVG geometry.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { gzipSync } from "node:zlib";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { openStudyDetails } from "./open-study-details.mjs";

const [target, dist, output, ...slugs] = process.argv.slice(2);
if (!target || !dist || !output)
  throw new Error(
    "usage: crawl.mjs <target> <production-browser-dir> <output.json[.gz]> [slug ...]",
  );
const root = resolve(dist);
const { chromium } = createRequire(join(resolve(target), "package.json"))(
  "@playwright/test",
);
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};
const server = createServer((request, response) => {
  let file = join(
    root,
    normalize(
      decodeURIComponent(new URL(request.url, "http://localhost").pathname),
    ),
  );
  try {
    if (!statSync(file).isFile()) throw new Error("not a file");
  } catch {
    file = join(root, "index.html");
  }
  response.setHeader(
    "content-type",
    mime[extname(file)] ?? "application/octet-stream",
  );
  response.end(readFileSync(file));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const base = `http://127.0.0.1:${server.address().port}`;
const inventory = JSON.parse(
  readFileSync(new URL("inventory.json", import.meta.url)),
);
const records = slugs.length
  ? inventory.filter((record) => slugs.includes(record.slug))
  : inventory;
assert.equal(records.length, slugs.length || inventory.length);

async function captureView(study, { slug, id }, view) {
  const drawing = study.locator(
    "tools-study-" + view + ":has(tools-study-scrubber)",
  );
  await drawing.waitFor();
  return drawing.evaluate(
    async (element, { slug, id, view }) => {
      const study = element.closest("tools-study");
      const slider = element.querySelector(
        'tools-study-scrubber input[type="range"]',
      );
      if (!slider || !slider.max || !(Number(slider.max) > 0))
        throw Error(
          "Missing steps for " + slug + " " + view + " " + slider?.outerHTML,
        );
      const last = Number(slider.max);
      const frames = [];
      // Flow offsets and scale, marble travel and the live cursor translation
      // are inline styles. SVG x1 and x2 alone leave the cursor at zero.
      const attributes = new Set(
        "viewBox x y x1 y1 x2 y2 cx cy r rx ry width height points d transform dx dy text-anchor style".split(
          " ",
        ),
      );
      const paint = () => new Promise((ready) => requestAnimationFrame(ready));
      await document.fonts.ready;
      for (let step = 0; step <= last; step++) {
        slider.value = String(step);
        slider.dispatchEvent(new Event("input", { bubbles: true }));
        await paint();
        await paint();
        const svg = element.querySelector("svg");
        if (
          !element.isConnected ||
          slider.valueAsNumber !== step ||
          !svg ||
          (view === "motion" && Number(svg.getAttribute("data-step")) !== step)
        )
          throw Error("Stale drawing for " + slug + " at " + step);
        const walker = document.createTreeWalker(study, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) {
          const text = walker.currentNode.textContent.trim();
          if (text) nodes.push(text);
        }
        const labels = Array.from(
          study.querySelectorAll("[aria-label]"),
          (node) => node.getAttribute("aria-label"),
        );
        const geometry = Array.from(
          study.querySelectorAll("svg,svg *"),
          (node) => [
            node.localName,
            ...node
              .getAttributeNames()
              .filter((name) => attributes.has(name))
              .sort()
              .map((name) => name + "=" + node.getAttribute(name)),
          ],
        );
        frames.push({ id, slug, view, step, last, nodes, labels, geometry });
      }
      return frames;
    },
    { slug, id, view },
  );
}
const browser = await chromium.launch();
const errors = [];
const captured = new Map();
const queue = [...records];
async function crawl() {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(String(error)));
  while (queue.length) {
    const record = queue.shift();
    await page.goto(base + "/tools/catalog/" + record.id);
    const study = page.locator("tools-study");
    await study.waitFor();
    await openStudyDetails(page, study);
    const buttons = study.locator(".view-choice button");
    assert.equal(
      await buttons.count(),
      record.views.length === 1 ? 0 : record.views.length,
      record.slug,
    );
    const frames = [];
    for (const [index, view] of record.views.entries()) {
      if (record.views.length > 1) {
        await buttons.nth(index).click();
        await study
          .locator("tools-study-" + view + ":has(tools-study-scrubber)")
          .waitFor();
        await openStudyDetails(page, study);
      }
      frames.push(...(await captureView(study, record, view)));
    }
    console.log(record.slug, record.views.join("/"), frames.length);
    captured.set(record.id, frames);
  }
  await context.close();
}
try {
  await Promise.all(Array.from({ length: 4 }, crawl));
  assert.equal(captured.size, records.length);
  const frames = records.flatMap((record) => captured.get(record.id));
  const result = {
    capturedAt: new Date().toISOString(),
    studies: records.length,
    frameCount: frames.length,
    errors,
    frames,
  };
  const bytes = JSON.stringify(result) + "\n";
  writeFileSync(output, output.endsWith(".gz") ? gzipSync(bytes) : bytes);
  console.log(records.length + " studies, " + frames.length + " frames");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.close();
}
