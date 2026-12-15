// Step two studies in a fresh production browser at both operator viewports.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFileSync, statSync, mkdirSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";

const [target, dist, output] = process.argv.slice(2);
if (!target || !dist || !output)
  throw new Error(
    "usage: walkthrough.mjs <target> <production-browser-dir> <png-dir>",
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
const browser = await chromium.launch();
const errors = [];
try {
  mkdirSync(output, { recursive: true });
  for (const [width, height] of [
    [2080, 1460],
    [3840, 1620],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => errors.push(String(error)));
    for (const [slug, start] of [
      ["control-bus", 9],
      ["kinematic-arrive", 6],
    ]) {
      const { id, views } = inventory.find((row) => row.slug === slug);
      await page.goto(base + "/tools/catalog/" + id);
      const study = page.locator("tools-study");
      const drawing = study.locator("tools-study-" + views[0]);
      const slider = drawing.getByRole("slider");
      await slider.fill(String(start));
      const details = drawing.locator("details.numbers:not([open]) > summary");
      if (await details.count()) await details.click();
      await page.evaluate(() => document.fonts.ready);
      const picture = study
        .locator("figure")
        .filter({ has: page.locator("tools-study-" + views[0]) });
      const readings = [];
      for (const step of [start, start + 1]) {
        if (step !== start)
          await drawing
            .getByRole("button", { name: "Step forward", exact: true })
            .click();
        await page.waitForFunction(
          ({ element, value }) => element.value === value,
          { element: await slider.elementHandle(), value: String(step) },
        );
        assert.equal(await slider.inputValue(), String(step));
        const reading = await drawing
          .locator("svg")
          .first()
          .getAttribute("aria-label");
        assert(reading);
        readings.push(reading);
        if (slug === "control-bus")
          assert(
            reading.includes(
              step === 9
                ? "Work queue: holds 1 record"
                : "Work queue: holds 2 records",
            ),
          );
        const file = slug + "-" + width + "x" + height + "-" + step + ".png";
        await picture.screenshot({
          path: join(output, file),
          animations: "disabled",
        });
        console.log(file, reading);
      }
      assert.notEqual(...readings);
    }
    await context.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.close();
}
