# WO-048 executor handoff

Open **Scenes → Camp**. Select one traveller, give a busy cookfire one place, then place another beside the line. The person eating keeps their turn. Each waiter compares the number of turns ahead at the two fires. In the [production session](walkthrough.md), three travellers changed plans and one kept their place.

Camp starts in character view. **Layers → Characters** switches between characters and arrows. Older scenes start with arrows unless the operator has chosen a view. A single icon marks the most pressing need. Selecting one agent shows all four values beside the field or just below it on a phone. The choice of need marks remains provisional.

## Acceptance criteria

**Criterion 1:** unmet. WS-001 rule 24 requires the verifier's independent use session and their own walkthrough in the verification report. The [executor walkthrough](walkthrough.md) completed all 17 steps at all five sizes. Food on unit-01 went from 42 to 63 to 6. With the same opening conditions Overall utility left less discontentment than Simple selection at frame 600. Timing changed course sooner and finished higher. Watching a line split while the original diner kept eating made the effect of placing a second fire easy to see. Independent acceptance remains with the verifier.

**Criterion 2:** met. The older trial, range and walls outcomes each gained one all-null series. Parsed comparison with the base after removing that key gives equal hashes and all fifteen original series. Git found no changes to the eight protected files or to the study tree. The scene, engine, storage and tools checks cover the saved volley, the older layer choices and the earlier trial display. [Compatibility checks](README.md#replay-and-compatibility)

**Criterion 3:** met. The engine cases cover seeded initial levels, growth and limits, unchanged motion below threshold, body clearance around walls, a twelve-customer queue with one place, the return to a point and rest. Page tests cover settled formations with rising needs and waking at a field edit. Unit-01 arrived back from Bench 5 at 1383 and left for a bunk at 1384 in the 2080-wide run.

**Criterion 4:** met. The engine tests distinguish relief, side effects, travel, waiting, ties and unreachable props. The new tie case opens a nearer fire on tick 61. The ordinary and near-equal prop edits mark the edit frame in Compare. The page showed Simple at 1.0314, Overall utility at 1.0199 and Timing at 1.0729, with first differences at 137 and 21. One seed and one window cannot rank the rules in general.

**Criterion 5:** met. The interruption cases cover finished uses, knockout, removal, replacement, losing a route, new orders and formations. A return trip survives a change to the used prop. In the browser the new fire drew waiters, and clearing Bunk 4 redirected unit-09 to Bunk 3. [Queue and return captures](walkthrough.md#screenshots-by-step-and-viewport)

**Criterion 6:** met. Props are editable numbered steps and leave the ground and unrelated routes alone. Engine, editor and persistence tests exercise safe values, placement, removal, page transfer, a wall drawn before the first prop and a rewind that removes a wall before an implicitly numbered shape. The last case now reopens with wall 3 and fire 1. [Final regressions](decisions.md#wo-048-d011)

**Criterion 7:** met. The catalog changes four rows in `tools-aifg-a.json`, 346, 349, 350 and 351. The schema, model and interpreter agree on the two new transforms. The rail test checks the four tools under Minds and their parameters on twelve units. Catalog and fixture checks passed for 3463 tools and 120 studies.

**Criterion 8:** met. The roster reads levels, destination, reason, line position and the used prop on return. The field list reports use and queue counts. The renderer tests isolate the two layers, while the browser checks keyboard changes and restoration. [Selected agent on a phone](walkthrough/360-02-hunger.png) · [Two fires on desktop](walkthrough/2080-04-split.png)

**Criterion 9:** met. The engine and page tests read the same Camp through its definition, composition, shelf and query. The repeatable seed-15 outcome includes 23 starts, six waits and a detour at 137. The checker rejects an unknown schema and swapped demo outcomes. [Replay checks](decisions.md#wo-048-d010)

**Criterion 10:** met. Browser and visual checks passed for the four scenes, including width, height and the scheduled accessibility checks. The [baseline readings](README.md#reviewed-macos-baselines) cover eleven updated scene images and one new Camp image. All 85 [walkthrough captures](walkthrough.md) passed the width check and the five sessions had no page or response errors.

**Criterion 11:** met. The operator deferred a final pick and favoured the single icon with all four levels on selection. The [first pair](design/comparisons.md) and [decision](decisions.md#wo-048-d006) record provisional B and the deferred round under `FUP-190f42fc6cee0a9e`. Both drawings shared a file. The removal check found `fourBars` before removal and no match afterward.

**Criterion 12:** met. All eleven target Preflight commands and the launchpad document check ran before the plain and review gates. Both selections passed every declared command with no tracked-byte mutation. The dependency keys equal the base. The [controls](controls.json) include the base, thirteen faults detected by failing commands, the visual candidate removal and the dependency diff. The last diff exits zero in both arms and shows the planted line only in the changed arm.

## Execution review

self-review: found 37; fixed 34; recorded 3; rounds 3; unreviewed 188 lines (140 additions and 48 removals after the final combined review, covering the shape reader and editor, replay sampling, the distance tie, their tests, the scene guide and the preflight correction to two translated templates and their messages)

The counts group reports of the same issue within a round. The reviewed trees include new files. The local review reports for WO-048 are named below.

| Round | Observations | Distinct | Fixed | Recorded | Reports |
| --- | ---: | ---: | ---: | ---: | --- |
| [1](decisions.md#wo-048-d007) | 33 | 20 | 20 | 0 | `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md`, `round-1-combined.md` |
| [2](decisions.md#wo-048-d009) | 18 | 14 | 11 | 3 | `round-2-criteria.md`, `round-2-design.md`, `round-2-consistency.md`, `round-2-combined.md` |
| [3](decisions.md#wo-048-d011) | 3 | 3 | 3 | 0 | `round-3-combined.md` |

The reviewed target trees were `43763964e9afa57da9bee9ebbb59af96378f3728`, `941ae91b77eb5ba465dd401f54029103a56d8347` and `f02980a083ba0f5485853307898eb9e9b5c19bdb` in order. The three second-round observations on file concerned redundant width coverage, route searches for alternatives and English assertions for values and explanations. The occupancy and width checks already cover the field. A new option needs a route to be scored. Removing the asserted words would let a missing reason pass. The three final regressions failed first and passed after repair. I checked the remaining delta, including the two new files outside the index that changed in that round. [Final checks](decisions.md#wo-048-d012)

## What the play session established

The risk was making a busy-looking camp whose choices ignored the player's edits. The starting scene had no minds or Camp. The finished run derives the queue from live errands, so it responds to a changed place count or a new destination. A seeded stream for each mind keeps earlier movement reproducible. The renderer and the roster read the same state. The [design choice](design/comparisons.md) leaves arrows available and keeps a phone's field clear of four permanent bars per agent.

Three 18000-tick runs with seeds 15 through 17 had 290, 293 and 308 starts, with at least 19 per traveller and zero overlapping pairs at measured ticks. Travellers on errands check relative motion and yield. Camp also uses predictive avoidance. Other motion, already intersecting starts and deliberately colliding studies have no general separation guarantee. The older Gauntlet damage labels can still obscure a piece. The [timing sample](perf.md) covers opening play in a single production build. It leaves peak load unmeasured.

## Checks and handoff

The [gate record](decisions.md#wo-048-d014) covers target tree `121ef386a9da98ce04278c48aed86bb61d9fe9ba` on `0f03947b3b13466f3b5a12e8113eb0bc810e411a`. Both main refs stayed at the starting commits. The plain selection passed five commands in 0 h 2 min and the review selection passed eight in 0 h 2 min. Preflight had already run the full browser suite and the visual comparisons. The latter reused a Storybook build. The gate durations include task reuse. The combined command passed all 39 tasks. The standalone tooling suite passed 104 tests. The [preflight repair](decisions.md#wo-048-d013) records the interrupted attempts, the isolated tools run and the translation check that failed on the first completed attempt.

Launchpad publication checking and the fifteen-check document run passed. The branch scan found no refuse or context matches. I read zero context lines. No dependency, command registration, version, target release note, pull request or remote branch was changed. The [host record](host-qualification.md) describes the later draft route. The target release classification is minor with reviewed notes. The order assigns no launchpad release.

The dedicated Playwright window and the development server on port 4318 remain available at the operator's request. The install interrupted the original server. A local build served the same URL during the checks and the development server now answers again. The publication path, other browsers and general collision handling outside errands remain untested here.

## Attestation and process cost

Codex CLI 0.177.4 reported `gpt-6.3-astra` with selected effort `max` from `codex-session-readback`. The nine Codex review workers used the configured `gpt-6.2-sol` at selected `max` effort. Effective worker effort is unknown.

At 2026-12-13T20:15:12.495Z, the dispatch-scoped `codex-transcript-counter` reported 107,643,235 total tokens, including 107,482,789 input (106,675,200 cached) and 160,446 output. Monetary cost was unavailable. Elapsed time including waits was 2 h 26 min of the 8 h 0 min bound at that reading, below the planning estimate of 3 h 0 min to 6 h 0 min. The operator deferred further design rounds. Independent verification, public review and release remain outside this measurement.
