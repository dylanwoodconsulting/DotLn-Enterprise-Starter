# WO-040 implementation evidence

The second twenty movement studies now describe a run and a frame by name.
For example, `kinematic-arrive.presentation.ts` keeps the sampled runs, selected
step and first accepted step in `KinematicArriveRun`. The worked calculation,
numeric readout and drawing consume the same sample. In
`projectile-trajectory.presentation.ts`, `motionOf` takes a translator and
a `ProjectileRun`. In the blending simulation each caller selects a policy and
supplies the named state, instant, example and optional weight together.

The comparison base is target `764d205b37d362028e8ee0c27d3f0c6df5e2923d`,
including WO-049. See the [decisions](decisions.md), [host record](host-qualification.md)
and [production walkthrough](walkthrough.md).

## What changed in the source

The [base audit](shape-audit-before.json) and [candidate audit](shape-audit-after.json)
use the same TypeScript syntax walk. Nonblank lines other than comment lines count
toward length. A destructured parameter counts once. The shared list contains all
functions from files at the root of `studies/` and the marble builder. Tests and
test-only helpers are excluded.

| Measurement | Integrated base | Candidate |
| --- | ---: | ---: |
| First movement batch over four parameters | 0 | 0 |
| Second movement batch over four parameters | 104 | 0 |
| Second batch with six or more | 39 | 0 |
| Second batch with eight or more | 1 | 0 |
| Second batch at 70 or more counted lines | 11 | 6 |
| Flat movement model keys | 21 | 0 |
| Numbered movement placeholders | 2 | 0 |
| Step names carrying times in the first batch | 11 | 0 |
| Shared functions and marble builder over four | 4 | 0 |

Of the 104 functions, 65 took five arguments, 22 took six, 16 took seven
and one took eight. The presentations held 103 of them. The simulation's
`calculateCombinationStep` now takes one `CombinationStepInput`. Its model
spec passes named inputs to every original assertion. The other forty
study modules in the inventory are unchanged. The shared `flow.ts` functions
`frameOf`, `studyOf` and `marbleFrames` moved from 9, 5 and 5 to 3, 2 and 3.
In `rxjs/marbles.ts`, `eventsOf` moved from 5 to 3. The audit's candidate
`builders` array lists 289 shared functions and 53 marble-builder functions.

The [original time report](time-placeholders-before.json) covers nine first-batch
presentations. Turn times became `turnSeconds` and `fastTurnSeconds`, totals
became `duration`, and elapsed values became `seconds`. The [repeat](time-placeholders-after.json)
is empty. In the second batch, the volume message now names its three coordinates.
Another 18 placeholder sites distinguish elapsed, next, crossing and disagreement
times from a step size, or name the duration, stride and remaining error factor.
The catalog and its testing copy changed together. Both batches now have only
nested model messages, 1,251 in the first and 977 in the second.

The three formation projections in `formation-pattern-interface`, `group-movement`
and `two-level-formation-steering` all use `motionPoints`. The last also takes
the extents of its circles from `zonePoints`. The four presentations named
below use the shared formatter's trailing-zero option. The nine keyed names
are lookout, port and starboard in the pattern interface, front, flank and
rear in slot assignment, and lantern, port and starboard in two-level
steering. The marked-translation test now selects the new name path and
still demands each of the three marked display names.

## Reading the longer functions

**Correction from final review, 2026-12-15.** [WO-040-D013](decisions.md#wo-040-d013) corrects the reasons for four rows of the original table below. The line counts and the judgments that each function does one job stand.

| Function | What holds the calculation together |
| --- | --- |
| `separation.compareRuns` | The two traces compare clearance at different inward starting speeds under the same separation rule. |
| `pursue.comparison` | Each trace measures the forecast error, one with Reed moving steadily and one with Reed reversing. |
| `seek.present` | The study pairs the selected start with a straight start by changing the initial sideways velocity. |
| `two-level-formation-steering.escortWorkedLines` | The worked example starts with the members and their slots, follows Lantern's update and the new mean, then shows how the anchor moves toward that mean within its limits. |

I read each of the 28 movement functions at 70 counted lines or more as
a whole. Each row gives the job that holds it together. The file stem
identifies its `.presentation.ts` under `studies/movement/`. The audit also
sees one enterprise function at 71 lines, outside these two batches.

| Study and function | Lines | Why it reads as one job |
| --- | ---: | --- |
| `align` · `lateBraking` | 79 | The two traces and their findings answer one question about braking too late. |
| `making-the-creatures` · `frameOf` | 78 | The same creature state determines the marks, measures and explanation at this instant. |
| `two-level-formation-steering` · `escortWorkedLines` | 77 | The escort calculation needs its anchor, local slot and world position in that order. |
| `blending-versus-arbitration` · `frameDrawing` | 76 | The parallel lanes, shared guides and arrows make one side-by-side view of the two policies. |
| `face` · `present` | 76 | The selected turn, its controls and the motor comparison assemble one Face study. |
| `formation-pattern-interface` · `frameWorkedLines` | 76 | Following one slot from pattern coordinates to its transformed position makes the rotation checkable. |
| `priority-steering` · `present` | 76 | The initial selection and alternate priority run belong with the controls that produce that study. |
| `separation` · `compareRuns` | 76 | The aligned traces let the reader attribute the clearance difference to the zero-weight run. |
| `align` · `frameOf` | 75 | One angular sample supplies all the drawn directions and the arithmetic that explains them. |
| `face` · `slowMotor` | 75 | The alternative motor settings and observed lag explain the same counterexample. |
| `making-the-creatures` · `describeFrame` | 75 | All projections reuse the same derived quantities for the creature at one instant. |
| `slot-assignment` · `compareRuns` | 75 | The assignments, endpoints and costs together explain which allocation wins. |
| `the-firing-solution` · `workedStep` | 73 | The ordered translated lines and their conclusion explain one selected sample. |
| `wander` · `present` | 75 | The seed, moments and comparison all select the same repeatable walk. |
| `weighted-blending` · `frameWorkedLines` | 75 | Each contribution feeds the sum that the last line limits. |
| `group-movement` · `workedLines` | 74 | The leader and slot calculations are the prerequisites of the member update. |
| `making-the-creatures` · `worked` | 74 | The named intermediate values lead to one worked update in reading order. |
| `pursue` · `present` | 74 | The target run, prediction controls and comparison form one study at the selected instant. |
| `corner-trap` · `frameDrawing` | 73 | The two walls, the rover and the two probes share a coordinate system and explain the same choice. |
| `flocking` · `workedLines` | 73 | The three neighbour rules are the terms of a single combined update. |
| `pursue` · `frameOf` | 73 | The prediction, visual marks and numeric readout all describe the same target sample. |
| `seek` · `present` | 73 | This assembles the chosen seek run and its force-limited alternative with their controls. |
| `the-firing-solution` · `outOfRange` | 73 | The alternative run, chart and finding together explain the missing result. |
| `the-firing-solution` · `frameDrawing` | 71 | The same two projected samples determine which bodies, arrows and stationary markers belong in this frame. |
| `flocking` · `describeFrame` | 71 | One neighbour selection supplies the distances and forces shared by the frame projections. |
| `pursue` · `comparison` | 70 | Both traces share the same target and time axis so their travel difference is interpretable. |
| `steering-behaviors` · `frameWorkedStep` | 70 | The two requests lead to a selection, a limited velocity and a new position in one worked update. |
| `velocity-matching` · `frameOf` | 70 | The drawing and calculation report the velocity difference at one sample. |

## Nineteen English state messages

Each node keeps its name and the flow's usual separator. A verb now
describes what the node holds or still has to do. The Control bus assertion
changed from “Work queue: Records: 1” to “Work queue: holds 1 record”.
It also checks the queue state directly with one and two records. Command
Message checks the final store state with both results for command 7.
No model string in either the EIP or RxJS catalog starts with a placeholder.

The paths below start at each study's `model`. Steps are the displayed
zero-based frame numbers. A state persists until another step changes it.
The four studies with an executable stream repeat the same reading in their
marble view. [The comparison table](states.json) also gives the exact
interpolations, node names and line breaks.

| Study | Key | Steps | Before | After |
| --- | --- | --- | --- | --- |
| `command-message` | `example.steps.6.states.store` | 7 | `For 7: {{results}} result` | `has {{results}} for command 7` |
| `command-message` | `example.steps.7.states.store` | 8 | `For 7: {{results}} results` | `has {{results}} for command 7` |
| `content-based-router` | `flow.states.0.verifier` | 0 | `To file: {{remaining}} findings` | `must file {{remaining}} findings` |
| `content-based-router` | `flow.states.1.verifier` | 1–2 | `To file: {{remaining}}` | `must file {{remaining}}` |
| `content-based-router` | `flow.states.3.verifier` | 3–4 | `To file: {{remaining}}` | `must file {{remaining}}` |
| `content-based-router` | `flow.states.5.verifier` | 5–6 | `To file: {{remaining}}` | `must file {{remaining}}` |
| `content-based-router` | `flow.states.7.verifier` | 7–8 | `To file: {{remaining}}` | `must file {{remaining}}` |
| `control-bus` | `example.steps.0.states.queue` | 1 | `Records: {{count}}` | `holds {{count}} record` |
| `control-bus` | `example.steps.2.states.queue` | 3–9 | `Records: {{count}}` | `holds {{count}} record` |
| `control-bus` | `example.steps.9.states.queue` | 10–12 | `Records: {{count}}` | `holds {{count}} records` |
| `correlation-identifier` | `flow.states.0.kernel` | 0 | `To send: {{pending}}` | `has {{pending}} left` |
| `correlation-identifier` | `flow.states.1.kernel` | 1 | `To send: {{pending}}` | `has {{pending}} left` |
| `correlation-identifier` | `flow.states.2.kernel` | 2 | `To send: {{pending}}` | `has {{pending}} left` |
| `message-expiration` | `flow.states.0.operator` | 0 | `To send: {{requests}} requests` | `has {{requests}} requests left` |
| `message-store` | `example.steps.0.states.log` | 1 | `Entries: {{count}}` | `has {{count}} row` |
| `message-store` | `example.steps.1.states.log` | 2–5 | `Entries: {{count}}` | `has {{count}} rows` |
| `recipient-list` | `flow.states.3.record` | 3–4 | `Entries: {{entries}}` | `has {{entries}} entry` |
| `recipient-list` | `flow.states.5.record` | 5–7 | `Entries: {{entries}}` | `has {{entries}} entries` |
| `recipient-list` | `flow.states.8.record` | 8 | `Entries: {{entries}}` | `has {{entries}} entries` |

## Rendered output

The [inventory](inventory.json) pairs every study record with its module.
Its 40 movement studies each have two views. All 20 RxJS studies expose
marbles, all 20 messaging studies expose flows, and 11 messaging studies
also expose executable marbles. The crawls cover 131 views and 7,523
frames, including 6,950 movement frames. Each visit opens lazy disclosures,
waits for fonts, advances the active slider from zero through its last
step and records the study's nonempty trimmed text nodes, accessible labels
and SVG element sequence with drawing attributes. These include inline
styles for the marble cursor, token offsets, label scaling and travel.
Every marble frame must contain a cursor transform. Capture width is 1440.

The [comparison](dom-diff.json) checks study and step coverage, including
duplicates and endpoints, before applying the nineteen specific replacements
to the base text. It requires the existing node name, count and old words
at each listed step and preserves the words around the state. The across
and down drawings and the repeated text equivalent are checked separately.
No coordinate is exempt.

| Compared sequence | Entries | Changes explained by the state messages | Other changes |
| --- | ---: | ---: | ---: |
| Text nodes | 909,307 | 133 | 0 |
| Accessible labels | 29,368 | 93 | 0 |
| SVG elements with geometry | 357,402 | 0 | 0 |

The changes span 37 flow frames and 19 corresponding marble frames. There
were no page errors. The two complete JSON captures are gzip archives,
[before](dom-before.json.gz) and [after](dom-after.json.gz). They expand to
about 143 MB each. The comparator reads them directly and records a SHA-256
of each expanded capture. The two ten-study checks used the alphabetically
sorted second batch, actuator through kinematic-wander and motor-control
through variable-matching. Their 1,004 and 976 frames matched the base
exactly, including geometry.

## Drawing and checks

The size source is `composites/study-visuals/_tones.scss`. In Chromium the
trolley label at 600 pixels measured 24px at y = 59.38. At 601 pixels it
measured 15px at y = 25.38. The browser regression resizes the same drawing
from 360 to 2080 and back, checking the painted font against the custom
property and checking the label moves and returns. A separate component
test places a labelled body near the top of a directly mounted drawing.
At 6.5 units the body lands at y = 39. The name fits at 23 with the 15px
font. In a scratch copy, omitting the measured size moved the name to 57
and the test failed. Restoring the measurement passed.
The SVG supplies its own size in both hosts. The [label sweep](label-sweep.json)
measures 2,485 first-batch frames and 990 second-batch frames per viewport
at 360 × 900, 768 × 900, 1440 × 900, 2080 × 1460 and 3840 × 1620. All
17,375 frames registered zero horizontal clips and zero overlaps. The
inherited sweep measures left and right edges after a fixed delay. The
additional [four-edge check](label-edges.mjs) waits for the fonts and for
the SVG to identify each requested step before measuring left, right, top
and bottom. Its [results](label-edges.json) match all 200 study and
viewport pairs, with zero clips and zero overlaps. Both probes trim 22% of the line box at the top and bottom
when comparing glyphs. They count overlaps greater than two pixels on
both axes and allow one pixel at an edge.

The target preflight passed formatting, the 38 lint and test tasks, the
translation check, all 120 study records, 107 tooling tests and the
production bundle check. The focused Tools run passed 1,369 tests in 151
files. All four translation-copy checks and the browser type check passed.
The dependency diff and the diff of tracked visual baselines were empty.
The workstream's delivery table and the two catalog documents now describe
the hand-written batches and what triggers another pass.

## Reproduction

The source launchpad revision is `caa2bf6503b91e101b15df3d76e996e2d52c14ca`.
The following paths are relative to that revision. All adaptations live here.
The source copies and pins are unchanged.

| Program | Source or purpose |
| --- | --- |
| [inventory.mjs](inventory.mjs) | New for this pass. Checks paths against the three study directories and the records that load them. |
| [shape-audit.mjs](shape-audit.mjs) | Adapted from `docs/evidence/WO-034/shape-audit.mjs` to enumerate shared functions, the marble builder and every movement function over four, with an optional control file. |
| [time-placeholders.mjs](time-placeholders.mjs) | Copied from `docs/evidence/WO-034/ver-001/time-placeholders.mjs` with the opening comment updated. Its scope is the original first batch. |
| [crawl.mjs](crawl.mjs) | Adapted from `docs/evidence/WO-034/crawl.mjs` for the inventory, both stream views and SVG geometry. |
| [open-study-details.mjs](open-study-details.mjs) | Copied from `docs/evidence/WO-034/open-study-details.mjs`. The crawl opens each disclosure through this helper. |
| [compare-dom.mjs](compare-dom.mjs) | Adapted from `docs/evidence/WO-034/compare-dom.mjs`. [states.json](states.json) maps the catalog edits to frames, including carried states and line breaks. |
| [walkthrough.mjs](walkthrough.mjs) | Uses the same local server as the crawl, with separate checks for stepping and the reading. |
| [label-edges.mjs](label-edges.mjs) | Adapted from `docs/evidence/WO-028/ver-001/label-sweep.mjs` for a second check of all four edges with rendered-frame synchronization. |
| [label-sweep.mjs](../WO-028/ver-001/label-sweep.mjs) | The unchanged `docs/evidence/WO-028/ver-001/label-sweep.mjs` used by WO-034. |

Run the following in the target worktree at the integrated base. Use the
launchpad commands below from its sibling order worktree. Keep the base
capture in place for the comparison.

```sh
npm ci --no-audit --no-fund
npx nx build dotln --configuration=production
```

```sh
T=../DotLn-Angular-wo040
D=docs/evidence/WO-040
B="$T/dist/apps/dotln/browser"
node scripts/harness.mjs bounded -- node "$D/inventory.mjs" "$T"
node scripts/harness.mjs bounded -- node "$D/shape-audit.mjs" "$T" "$D/shape-audit-before.json"
node scripts/harness.mjs bounded -- node "$D/time-placeholders.mjs" "$T" "$D/time-placeholders-before.json"
node scripts/harness.mjs bounded --timeout-seconds 1800 -- node "$D/crawl.mjs" "$T" "$B" "$D/dom-before.json.gz"
```

After review identified the inline styles, I repeated the base capture
from an archive of the same target commit so that the candidate could
stay in place. The following reproduces that run with the final probes.
The archive holds only the tracked build inputs and no Git metadata.

```sh
X="$(node scripts/harness.mjs scratch)"
mkdir -p "$X/base"
git -C "$T" archive 764d205b37d362028e8ee0c27d3f0c6df5e2923d -- apps libs tools nx.json package.json package-lock.json tsconfig.base.json .gitignore .node-version .storybook vitest-network-setup.mjs vitest.config.mts eslint.config.mjs | tar -xf - -C "$X/base"
(cd "$X/base" && npm ci --no-audit --no-fund && npx nx build dotln --configuration=production)
node scripts/harness.mjs bounded --timeout-seconds 1800 -- node "$D/crawl.mjs" "$X/base" "$X/base/dist/apps/dotln/browser" "$D/dom-before.json.gz"
```

On the candidate run the target preflight from the target root. The bundle
check leaves the production build for the browser probes. Run the probes
before the e2e server replaces it with its mocked build.

```sh
npx nx test tools --output-style=stream
node --test tools/i18n-copies.test.mjs
npx nx format:check
npx nx run-many -t lint test
npm run i18n:check
npm run studies:check
npm run test:tooling
npm run typecheck:e2e
npm run check:bundle
git diff --stat 764d205b37d362028e8ee0c27d3f0c6df5e2923d -- package.json package-lock.json '*.png'
```

In the launchpad with the same variables, run the candidate probes.

```sh
node scripts/harness.mjs bounded -- node "$D/shape-audit.mjs" "$T" "$D/shape-audit-after.json"
node scripts/harness.mjs bounded -- node "$D/time-placeholders.mjs" "$T" "$D/time-placeholders-after.json"
node scripts/harness.mjs bounded --timeout-seconds 1800 -- node "$D/crawl.mjs" "$T" "$B" "$D/dom-after.json.gz"
node scripts/harness.mjs bounded -- node "$D/compare-dom.mjs"
node scripts/harness.mjs bounded -- node "$D/walkthrough.mjs" "$T" "$B" "$D/walkthrough/executor"
node scripts/harness.mjs bounded --timeout-seconds 1800 -- node docs/evidence/WO-028/ver-001/label-sweep.mjs "$T" "$D/label-sweep.json"
node scripts/harness.mjs bounded --timeout-seconds 1800 -- node "$D/label-edges.mjs" "$T" "$D/label-edges.json"
```

The final sweeps used a byte-identical copy of the production browser
directory in session scratch, with the target's `libs`, `package.json` and
`node_modules` linked beside it. The mocked server could then use the
target output directory without changing any assets under measurement.
The direct invocations above use the same assets when run first.

### Controls

The shape control reported four parameters in the scratch copy and three
in the candidate. All three comparison controls read the base
twice and mutate one in-memory copy. Each exited 1 and reported exactly
one difference. The first changed one text node in `actuator/motion/0`.
The second changed the first line's x1 there from 50.76 to 51.76. The
third changed the cursor translation in `aggregator/marbles/0` from 28px
to 29px with both x attributes still zero. The controls leave the
candidate comparison in place.

```sh
X="$(node scripts/harness.mjs scratch)"
S="$T/libs/features/tools/src/lib/studies"
sed 's/^function frameOf($/function frameOf(extraControl: number,/' "$S/flow.ts" > "$X/flow-control.ts"
node scripts/harness.mjs bounded -- node "$D/shape-audit.mjs" "$T" "$X/control.json" "$X/flow-control.ts"
node scripts/harness.mjs bounded -- node "$D/compare-dom.mjs" text
node scripts/harness.mjs bounded -- node "$D/compare-dom.mjs" coordinate
node scripts/harness.mjs bounded -- node "$D/compare-dom.mjs" cursor
```

The target's browser command is `npx nx e2e dotln-e2e`. The launchpad
runs `npm run test:docs`, then `node scripts/target-gate.mjs WO-040` and
`node scripts/target-gate.mjs WO-040 --review`. The phase record carries
the final gate results. Verification owns the independent code reading and
acceptance walkthrough.
