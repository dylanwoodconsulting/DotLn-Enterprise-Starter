// VER-001: the session the order's Objective describes, as a reader would do it in the production
// build: find each study by searching the catalog, step it with its own buttons, read what it says,
// change an input and put it back. Then read the other reworded states the same way.
// Usage: node walkthrough.mjs <target tree> <production browser dir> <frames dir> <log.json>
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { serve } from "./serve.mjs";

const [target, dist, frames, output] = process.argv.slice(2);
if (!output)
  throw new Error(
    "usage: walkthrough.mjs <target> <browser dir> <frames dir> <log.json>",
  );
const { chromium } = createRequire(join(resolve(target), "package.json"))(
  "@playwright/test",
);
mkdirSync(frames, { recursive: true });
const server = await serve(resolve(dist));
const browser = await chromium.launch();
const log = [];
const problems = [];
const mechanism = "Follow the mechanism";
const sizes = [
  [2080, 1460],
  [3840, 1620],
  [1440, 900],
  [768, 1024],
  [360, 780],
];
// The other six studies with a reworded state, and the steps worth a picture.
const others = [
  ["Command Message", "eip:78", [7, 8]],
  ["Content-Based Router", "eip:99", [0, 7]],
  ["Correlation Identifier", "eip:87", [0, 2]],
  ["Message Expiration", "eip:91", [0]],
  ["Message Store", "eip:192", [2, 6]],
  ["Recipient List", "eip:105", [3, 8]],
];
const nodes =
  /(?:Event store|Verifier|Work queue|Kernel|Operator|Control log|Close record): [^.]*\./g;

async function visit(width, height) {
  const size = `${width}x${height}`;
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  page.on("pageerror", (error) =>
    problems.push(`${size} page error: ${error}`),
  );
  page.on("console", (message) => {
    if (message.type() === "error")
      problems.push(`${size} console: ${message.text()}`);
  });
  page.on("requestfailed", (request) =>
    problems.push(`${size} failed: ${request.url()}`),
  );
  const study = page.locator("tools-study");
  const figure = study.locator("figure").first();
  const say = (title, what, detail) =>
    log.push({
      at: new Date().toISOString(),
      size,
      study: title,
      what,
      ...detail,
    });
  // The tokens and the cursor take about half a second to settle after a step.
  const settle = () => page.waitForTimeout(700);
  const shoot = async (name, scope) => {
    await settle();
    const file = `${name}-${size}.png`;
    await (scope ?? page).screenshot({ path: join(frames, file) });
    return file;
  };
  const open = async (title, id) => {
    await page.goto(`${server.url}/tools/catalog`);
    const search = page.getByRole("searchbox", { name: "Find a concept" });
    await search.pressSequentially(title);
    await page.locator(`[data-result-id="${id}"]`).click();
    await study.waitFor();
    const heading = await page
      .getByRole("region", { name: "Concept reading", exact: true })
      .getByRole("heading", { level: 2 })
      .innerText();
    if (heading.toLowerCase() !== title.toLowerCase())
      throw new Error(`${size}: ${title} opened ${heading}`);
    await page.evaluate(() => document.fonts.ready);
    say(title, "searched by name and opened", {
      path: new URL(page.url()).pathname,
      overflow: await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    });
  };
  const slider = study.locator("tools-study-scrubber").getByRole("slider");
  const toStart = async () => {
    await slider.focus();
    await slider.press("Home");
    return Number(await slider.getAttribute("max"));
  };
  const forward = study.getByRole("button", {
    name: "Step forward",
    exact: true,
  });
  const read = async () => {
    const closed = study.locator("details.numbers:not([open]) > summary");
    if (await closed.count()) await closed.click();
    return {
      slider: Number(await slider.inputValue()),
      counter: (
        await study.locator("tools-study-scrubber label").innerText()
      ).trim(),
      reading: (await study.getByTestId("study-reading").innerText()).trim(),
      note: (await study.locator("p.note").first().innerText()).trim(),
    };
  };
  const steps = async (title, pictured, name, after) => {
    const last = await toStart();
    for (let step = 0; step <= last; step += 1) {
      if (step) await forward.click();
      await page.waitForTimeout(40);
      const detail = await read();
      if (detail.slider !== step)
        throw new Error(
          `${size}: ${title} is at ${detail.slider}, not ${step}`,
        );
      const drawn = study.locator("tools-study-flow svg:visible text.state");
      if (await drawn.count())
        detail.drawn = (await drawn.allTextContents()).map((text) =>
          text.trim(),
        );
      if (pictured.includes(step)) {
        await figure.scrollIntoViewIfNeeded();
        detail.frame = await shoot(`${name}-step-${step}`);
        detail.figure = await shoot(`${name}-figure-step-${step}`, figure);
        if (after) Object.assign(detail, await after());
      }
      say(title, `step ${step} of ${last}`, detail);
    }
  };
  return {
    close: () => context.close(),
    figure,
    open,
    page,
    read,
    say,
    settle,
    shoot,
    slider,
    steps,
    study,
  };
}

async function walk(width, height) {
  const at = await visit(width, height);
  await at.open("Control bus", "eip:184");
  await at.steps("Control bus", [3, 9, 10], "control-bus");

  await at.open("Projectile trajectory", "aifg-a:162");
  at.say("Projectile trajectory", "as it opened", await at.read());
  const end = Number(await at.slider.getAttribute("max"));
  await at.steps(
    "Projectile trajectory",
    [0, 10, end],
    "projectile",
    async () => {
      const worked = at.study.locator("section.worked-step");
      if (!(await worked.count()))
        await at.study
          .locator("details > summary", { hasText: mechanism })
          .click();
      return { worked: (await worked.innerText()).trim() };
    },
  );
  if (width >= 2080) {
    const inputs = at.study.locator("tools-study-inputs");
    const summary = inputs.locator("details:not([open]) > summary");
    if (await summary.count()) await summary.click();
    const plane = inputs.getByRole("slider");
    await plane.focus();
    await plane.press("End");
    await at.settle();
    at.say("Projectile trajectory", "selected height raised to its maximum", {
      input: (await inputs.locator("label").innerText()).trim(),
      steps: Number(await at.slider.getAttribute("max")),
      ...(await at.read()),
      frame: await at.shoot("projectile-raised-plane"),
    });
    await inputs
      .getByRole("button", { name: "Back to the example", exact: true })
      .click();
    await at.settle();
    at.say("Projectile trajectory", "back to the example", {
      input: (await inputs.locator("label").innerText()).trim(),
      steps: Number(await at.slider.getAttribute("max")),
      ...(await at.read()),
    });
    await at.study.getByRole("button", { name: "Chart", exact: true }).click();
    at.say("Projectile trajectory", "chart view", {
      frame: await at.shoot("projectile-chart"),
    });
  }
  await at.close();
}

async function readTheOthers(width, height) {
  const at = await visit(width, height);
  for (const [title, id, pictured] of others) {
    await at.open(title, id);
    await at.steps(
      title,
      pictured,
      title.toLowerCase().replaceAll(/[^a-z]+/g, "-"),
    );
  }
  await at.close();
}

try {
  for (const [width, height] of sizes) await walk(width, height);
  await readTheOthers(2080, 1460);
} finally {
  await browser.close();
  server.close();
}
writeFileSync(output, `${JSON.stringify({ problems, log }, null, 1)}\n`);
console.log(JSON.stringify({ entries: log.length, problems }, null, 1));
for (const row of log.filter(({ size }) => size === "2080x1460"))
  console.log(
    row.at.slice(11, 19),
    row.study,
    "|",
    row.what,
    "|",
    (row.reading?.match(nodes) ?? []).join(" ") || (row.path ?? ""),
  );
