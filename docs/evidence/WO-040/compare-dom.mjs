// Compare complete DOM sequences, predicting only the named English state edits from the base.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const root = new URL("./", import.meta.url);
const read = (name) => {
  const archived = !existsSync(new URL(name, root));
  const storedName = archived ? `${name}.gz` : name;
  const stored = readFileSync(new URL(storedName, root));
  const bytes = archived ? gunzipSync(stored) : stored;
  return {
    name: storedName,
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    value: JSON.parse(bytes),
  };
};
const before = read("dom-before.json");
const control = process.argv[2];
if (control && !["text", "coordinate", "cursor"].includes(control))
  throw new Error("usage: node compare-dom.mjs [text|coordinate|cursor]");
const after = read(control ? "dom-before.json" : "dom-after.json");
const inventory = read("inventory.json").value;
const states = read("states.json").value;
assert.equal(states.length, 19);
assert.equal(new Set(states.map((d) => d.slug + "/" + d.key)).size, 19);
const key = (slug, view, step) => [slug, view, step].join("/");
const edits = new Map();
for (const state of states) {
  const record = inventory.find((row) => row.slug === state.slug);
  assert.equal(record.group, "eip");
  for (const view of record.views)
    for (const step of state.steps) {
      const id = key(record.slug, view, step);
      assert(!edits.has(id), id);
      edits.set(id, state);
    }
}

const cursor = (frame) =>
  frame.geometry.find(
    ([tag, ...attributes]) =>
      tag === "line" &&
      attributes.some((value) =>
        value.startsWith("style=transform: translate("),
      ),
  );

// Check every expected view and step, including endpoints and the non-visible SVG.
function index(capture) {
  const { frames, studies, frameCount, errors } = capture.value;
  assert.deepEqual(errors, []);
  assert.equal(studies, inventory.length);
  assert.equal(frameCount, frames.length);
  const rows = new Map(frames.map((f) => [key(f.slug, f.view, f.step), f]));
  assert.equal(rows.size, frames.length, "duplicate frame");
  let total = 0;
  for (const row of inventory)
    for (const view of row.views) {
      const last = rows.get(key(row.slug, view, 0))?.last;
      assert(Number.isInteger(last) && last > 0, row.slug + "/" + view);
      for (let step = 0; step <= last; step++) {
        const k = key(row.slug, view, step);
        const f = rows.get(k);
        assert(
          f &&
            f.id === row.id &&
            f.last === last &&
            f.step === step &&
            f.geometry.length > 0,
          k,
        );
        if (view === "marbles")
          assert(cursor(f), k + " missing cursor transform");
        total++;
      }
    }
  assert.equal(total, rows.size, "unexpected frame");
  return rows;
}

function replaceOne(list, was, next) {
  const starts = list.flatMap((v, i) =>
    was.every((word, j) => word === list[i + j]) ? [i] : [],
  );
  assert.equal(
    starts.length,
    1,
    "expected one drawing span for " + was.join(" "),
  );
  list.splice(starts[0], was.length, ...next);
}

function predict(frame, state) {
  const fill = (text) => text.replace(/\{\{\w+\}\}/, String(state.count));
  const from = fill(state.before);
  const to = fill(state.after);
  const label = state.node + ": " + from;
  const replace = (list) =>
    list.map((text) => text.replace(label, state.node + ": " + to));
  const nodes = replace(frame.nodes);
  const labels = replace(frame.labels);
  const flow = frame.view === "flow";
  assert.equal(frame.nodes.filter((t) => t.includes(label)).length, 1);
  assert.equal(
    frame.labels.filter((t) => t.includes(label)).length,
    flow ? 2 : 1,
  );
  if (flow) {
    // Across and down draw the same words. Four longer states wrap only across.
    const lines = state.acrossBefore ?? [from];
    const result = state.acrossAfter ?? [to];
    assert.equal(lines.join(" "), from);
    assert.equal(result.join(" "), to);
    if (lines.length > 1) replaceOne(nodes, lines, result);
    else {
      assert.equal(nodes.filter((t) => t === from).length, 2);
      nodes[nodes.indexOf(from)] = to;
    }
    replaceOne(nodes, [from], [to]);
  }
  return { nodes, labels, geometry: frame.geometry };
}

const base = index(before),
  candidate = index(after);
if (control === "text") after.value.frames[0].nodes[0] += " unrelated edit";
if (control === "coordinate") {
  const point = after.value.frames[0].geometry.find((item) =>
    item.some((a) => a.startsWith("x1=")),
  );
  const position = point.findIndex((a) => a.startsWith("x1="));
  point[position] = "x1=" + (Number(point[position].slice(3)) + 1);
}
if (control === "cursor") {
  const frame = after.value.frames.find((f) => f.view === "marbles");
  const point = cursor(frame);
  const position = point.findIndex((a) => a.startsWith("style="));
  point[position] = point[position].replace(
    /translate\(([-.\d]+)/,
    (_, x) => "translate(" + (Number(x) + 1),
  );
}
const differences = [];
const allowed = [];
const compared = { nodes: 0, labels: 0, geometry: 0 };
const outside = { nodes: 0, labels: 0, geometry: 0 };
const changed = { nodes: 0, labels: 0, geometry: 0 };
for (const [id, frame] of base) {
  const actual = candidate.get(id);
  assert(actual && actual.last === frame.last, id);
  const state = control ? null : edits.get(id);
  const expected = state ? predict(frame, state) : frame;
  if (state) allowed.push({ frame: id, key: state.key, count: state.count });
  for (const field of Object.keys(compared)) {
    const a = frame[field],
      b = actual[field],
      e = expected[field];
    compared[field] += a.length;
    const equal = (v, w) =>
      field === "geometry" ? JSON.stringify(v) === JSON.stringify(w) : v === w;
    for (let i = 0; i < Math.max(e.length, a.length, b.length); i++) {
      if (!equal(a[i], b[i])) changed[field]++;
      if (!equal(e[i], b[i])) {
        outside[field]++;
        if (differences.length < 20)
          differences.push({
            id,
            field,
            index: i,
            expected: e[i],
            actual: b[i],
          });
      }
    }
  }
}
assert.equal(candidate.size, base.size);
if (!control) assert.equal(allowed.length, edits.size);
const result = {
  comparedAt: new Date().toISOString(),
  sources: [before, after].map(({ name, bytes, sha256, value }) => ({
    name,
    bytes,
    sha256,
    capturedAt: value.capturedAt,
    studies: value.studies,
    frames: value.frameCount,
    errors: value.errors,
  })),
  views: inventory.reduce((n, s) => n + s.views.length, 0),
  compared,
  changed,
  outside,
  allowed,
  differences,
};
if (!control)
  writeFileSync(
    new URL("dom-diff.json", root),
    JSON.stringify(result, null, 2) + "\n",
  );
console.log({
  control,
  frames: base.size,
  compared,
  changed,
  outside,
  allowed: allowed.length,
});
if (differences.length) {
  console.error(differences.slice(0, 3));
  process.exitCode = 1;
}
