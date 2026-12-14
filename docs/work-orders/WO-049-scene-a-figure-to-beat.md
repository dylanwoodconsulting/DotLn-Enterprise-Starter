# WO-049 — A figure to beat: courses with a figure and marks, a deck of knobs that answers while it is dragged, the whole attempt drawn on the field, a best to race and courses rolled from a seed

**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes). The order is written for the
operator's Codex capacity (WS-003 rule 9): the executor and its workers on
the instance's `default` worker for Codex, which `npm run worker -- list`
prints. The attended phrases on either host and `drive: WO-049 --host codex`
are admitted.
**Effort:** executor xhigh; verifier xhigh; reviewer xhigh.
**Track:** delivery
**Release classification:** none; a target order records no launchpad release.
**Repository:** dotln-angular
**Target release classification:** minor
**Target release notes:** reviewed
**Review ladder:** paired
**Recommended placement:** the head of the sequence, beside WO-040, which
works in the studies and shares no file with it. The order holds twelve
criteria, where product 14 names about ten as the most. One verification
can hold them because the order is one design with one outcome on one
page: three of the twelve are the house's fixed criteria (the use session,
the rounds and the gates), each of the other nine is one behaviour with
its command, its rows and a control, two of them settled by unit tests
alone, and WO-048, an order with twelve on the same feature, passed its
first verification with twelve of twelve.
**Cost:** adds to `libs/shared/scene-engine` three modules with their specs
(`attempt.ts`, `course.ts` and `roll.ts`) and their exports in
`public_api.ts`, and changes no other file of the engine; adds to
`libs/features/scene-data-access` a store for bests with its stored shape
and its spec; adds to the scene feature a course page (a container, a
layout, five composites, a facade, a mapper, a painter for the paths, a
runner port with a worker and an inline runner, and a ladder of six course
files under a new schema) and changes its routes, its provider, its tokens,
the canvas wrapper, the renderer where it calls the new painter, and the
lines of `scene.facade.ts` that keep The Twenty's address; changes
`apps/dotln/project.json` and adds a TypeScript configuration for the
worker; changes `tools/scripts/check-scene-fixtures.mjs` and
`tools/scene-fixtures.test.mjs`; adds messages to
`apps/dotln/public/i18n/en.json` and the testing copy `scene-en.json`; adds
one e2e spec, changes the opening address in three, and adds a story with
its line in `storybook.spec.ts` and about seven baselines; the documents `scene.md` and `scene-rules.md`; about
75 source files, an estimate. Adds no runtime dependency, no tool script,
no rail tool and no kind. Removes the unpicked design candidate.
Wall-clock: about 5 h 0 min to 9 h 0 min of executor work plus the design
rounds and the fixed cycle, the planner's estimate from WO-048's 2 h 29 min
and WO-047's 3 h 9 min of implementation for about forty files each and no
measure; unknown until run. Recurring work added to the target's gate:
three engine spec files and the ladder's spec, which together run about
700 attempts (the planner measured 38 milliseconds an attempt of twenty
pieces in one thread on its own host, outside any test runner), the course
facade's, the runner's and the composites' cases, about fourteen e2e cases
and about seven baselines; the gate's time before is 0 h 2 min for the
plain selection and 0 h 2 min for the review selection as WO-048-D014
recorded them with a warm task cache, and after is unknown until run: the
executor records both selections' times from the gate's rows in the
decisions. Context bytes: 182,716 bytes of engine TypeScript and 259,084
bytes of scene TypeScript, templates and Sass in the feature and its data
access at `220a248` (excluding specs and stories), `scene.md` (41,299),
`scene-rules.md` (9,857), WS-003, WS-001's rules and design rules, this
order; about 600 KB for the executor, an estimate. Commands added in the
target: none. Tokens: unknown until run. Steps: 25. Re-mints: none.
Refutations paid: this pass's receipt.
**Nomination provenance:** the operator's two directions of 2026-12-14,
given while the pass that files this order was running. The first: as the
scenes stand the operator cannot picture more than 30 to 60 seconds with
their knobs, the number they want is five to six hours, and the questions
they kept running behind WO-048's work are to be applied to the scene's
updates, of which they judge about a tenth was taken (ignored capture
`docs/intake/notes/planning-2026-12-14-hours-of-play.md`, SHA-256
`c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a`). The
second: World of Warcraft is the example, a core that is engaging by itself
first and features layered on top of it afterwards (ignored capture
`docs/intake/notes/planning-2026-12-14-engaging-core-first.md`, SHA-256
`308a7d851b68005ec377d9f10b11227932ab1aef16270ea52bc741cb214316b1`). The
questions are in the ignored captures
`docs/intake/notes/wo048-execution-muse.md`, SHA-256
`a38cf4196085faa7b55f13fdc416c5d2e235246f131ab3425dce8fb1ed6bcf82`, and
`wo048-execution-code.md`, SHA-256
`45d68ec8687c6d9f0d77b9df6991bc6b79dc2d3b47267dad453c1712782a4a61`. Earlier
the same day the pass had filed a repair of Camp under this identifier; the
directions came before any review had judged it and before any session had
activated it, and the pass rewrote the order as the core. Camp's repair is
kept as a planned item of WS-003 with its design and its measurements in
the pass document, and the three follow-ups it answered
(`FUP-d9c69dd65c9317f9`, `FUP-17945f66c947846f` and `FUP-91e32608646ce891`)
are deferred to it. Planner-synthesized by the
[2026-12-14 pass](../planning/passes/standard-pass-v1-14-0-a-camp-that-holds-2026-12-14.md),
which read the engine's fight and knobs, the page's play loop and what
makes a core hold in three research reports, measured the loop on the
released engine with ten read-only probe scripts, and chose this core
among five; the operator reverses the choice by naming another. Opaque
identifier, not a priority.
**Depends on:** WO-048 merged (hard: the scene as `DotLn Angular v0.16.0`
released it, which this order builds beside and leaves as it is: the
engine's run and frames, the renderer and its layers, the ghost painter,
the shelf and its four scenes).
**Workstream:** WS-003

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-048",
    "relation": "hard",
    "reason": "the scene as released in DotLn Angular v0.16.0: the engine's run and frames, the renderer and its layers, the ghost painter, and the shelf with its four scenes, which this order builds beside and leaves unchanged"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-003-scene-toolbox.md`
(the rules and §Layout); `docs/workstreams/WS-001-dotln-angular.md` (house
rules 1, 5, 8, 9, 10, 11, 12, 14, 15, 18, 21, 24, 25, 26, 28, 29 and 30;
§The app and its sub-apps: the design rules G1 to G6, the operating rules I1
to I3, §Design direction); `docs/repositories/dotln-angular.md` (§Run the
app and its checks, §Registered gate, §The soldier scene, §Publish a
change); `docs/operator/README.md` (§The app and its subject, and the
standing preference The draft at verification); the target's
`docs/dev-reference/architecture/scene.md` and
`docs/ai-reference/scene-rules.md`; the Angular documentation's guide to
web workers and the application builder's `webWorkerTsConfig` option.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
the app at about 2080 by 1460. It lands on the scene's first course, **Open
ground**: twenty pieces scattered over the field, a point in the middle,
and a figure to beat. The attempt plays once. The pieces gather on the
point, and the path each took stays drawn on the field with a mark
wherever two of them touched. Beside the field is the deck: four cards, A\*,
Arrive, Separation and Collision avoidance, each with its knobs. The figure
says what it is made of: the seconds the group took, a second for each
touch and five for each piece down, as a mean over five starts.

The operator drags Separation's weight down. While the knob moves, the
figure moves with it, the paths on the field redraw, and under the knob a
curve shows the figure across the knob's whole range with a dot where the
knob stands. Low on the range the curve climbs and then breaks off, where
the group no longer arrives. They hold the playhead at four seconds and
turn the knob again: the pieces stand where they would be at four seconds
under each setting. They let go on a figure under the house's. The first
mark lights, the figure becomes their best, and the next play races it as a
ghost.

They go on. On **The door** they add Path smoothing from the hand, take it
out again and undo that. On **Two needles** the house has no figure, and
the page says on which starts the group did not arrive. They add Two-level
formation steering, choose the column and get one. They add A\* a second
time and move its start along. Released before the column is through the
first needle, the group never arrives; released just after, the figure
falls by about a quarter, and the curve under that card's start shows both.

On **Under fire** numbers float off the hits, and a set-up that crosses in
a line loses one piece where the house loses eight. They reload the page
and find their marks and bests. They roll a course nobody drew, with the
house's figure to beat, and roll again. They open free play from the
course page: The Twenty stands as it did, and the three demos open and
play as before.

What the operator learns is whether the loop holds them. What they decide
is which layer goes on it next: more kinds of rolled course, a second side
to fight, or a camp course.

**Observed gap (checked 2026-12-14 at `220a248`, `DotLn Angular v0.16.0`):**
the scene has knobs and nothing to turn them for.

- **Arrival.** The app's root redirects to `/scene`
  (`apps/dotln/src/app/app.routes.ts`), which opens The Twenty standing
  still. Nothing calls `play()` on load. Something moves only after the
  operator has selected units, chosen a tool and applied it. In the 1440 by
  900 baseline `scene-1440.png` the drawn field is about a fifth of the
  screen, by eye.
- **A knob.** A slider's drag reaches only the pending parameters
  (`setParam` in `scene.facade.ts`). The run hears a change on release
  (`commitParam`), as a new step appended at the current tick. Steps only
  append, and nothing undoes one. A restart, a change of selection or an
  opened demo ends live tuning, and the knobs open at the catalog's defaults
  again.
- **Time.** The clock runs at real time with at most four steps a frame
  (`mostStepsPerFrame` in `scene-clock.ts`). There is no speed, no scrub
  and no step back. A comparison of two branches runs on the page's thread
  (`compare` in `scene.facade.ts`, `runTrial` in `trial.ts`), and a search
  of the app's and the libraries' TypeScript for `new Worker` finds
  nothing.
- **Stakes.** The strip holds twelve instruments. None has a target, a
  best or a result, and nothing says how a run went.

The engine underneath already has a landscape worth searching, which the
page hides. The pass ran the released engine alone, with ten read-only
probe scripts, through the runtime's type stripping and outside any test
runner. An attempt was twenty pieces run from tick 0 until the engine's
stopwatch for the group stopped or 2,400 ticks had passed. Its figure was
the seconds to arrival, plus one for each touch between two pieces, plus
five for each piece down, and none where the group never arrived. A
set-up's figure was the mean over five starts, each scattered by up to one
field unit by a generator local to the probe, so the executor's figures
will differ a little from these.

- An attempt took 38 milliseconds in one thread (12,635 in 474.8 seconds).
- On one start a figure jumps by about a second as a knob moves a step. As
  a mean over several starts it is smooth enough to read.
- On open ground, the first course, every knob of the house's cards moves
  the figure, where the house has 12.69. Separation's weight has no figure
  below about 0.9 and is lowest, 8.65, at 2.5. Arrive's weight has none at
  0 and none from about 1.6 up, with 11.62 at 0.63. Collision avoidance's
  weight gives 49.08 at 0, with 44 touches, 10.99 at 1.25 and 16.75 at 5.
  Arrive's slow radius has none up to about 7 and is lowest, 7.29, near
  35.
- On a course with one door eight units wide, the figure across each knob
  of the house's own cards has a cliff and a valley. Separation's weight
  has no figure below about 0.9 and falls from 19.34 there to 11.05 at 2.5.
  Collision avoidance's weight gives 46.20 at 0, 13.91 at 1.25 and 21.15 at
  5. Arrive's slow radius has no figure up to about 7 and is lowest, 12.83,
  near 25. Its time to target has no figure below about 0.2, is lowest,
  14.04, near 0.4, and reaches 30.63 at 2.
- A seeded random search of 120 set-ups for each family of tools found
  these figures, each the best of its family:

  | Course | The house | Its own cards, tuned | With the path tools | A formation |
  | --- | --- | --- | --- | --- |
  | Open ground | 12.69 | 7.59 | 5.10 | 7.90 |
  | The door, 8 wide | 17.74 | 10.15 | 8.24 | 30.71 |
  | Two doors | 17.48 | 12.12 | 8.62 | none arrives |
  | The slalom | 23.72 | 14.55 | 11.82 | none arrives |
  | A needle, 3 wide | none arrives | none arrives | none arrives | 29.11 |

- The best set-up differs by course. The tuned set-up found for open
  ground gives 12.60 on the door, where the door's own gives 10.15, and the
  best found for the slalom with a path tool gives 9.66 on two doors, where
  two doors' own gives 8.62.
- When a card starts is a knob with a landscape of its own. On a course
  with two needles the house has no figure, and neither has the house with
  a wedge. With a column, its other knobs at the catalog's defaults, the
  figure is 41.66. With A\* given again from ten seconds, which takes the
  pieces out of the column once it is through the first needle, it is
  31.65; from eight seconds or earlier the group never arrives; from
  eighteen it is 52.44, worse than no release.
- Under fire a set-up decides who is left. With six launchers at a damage
  of 24 and two shots a second, as means over six starts, the house loses
  7.8 of twelve runners for a figure of 52.16, a blend with path smoothing
  loses 2.5 for 21.43, and a line formation at a spacing of 2 loses 1.3 for
  15.52. At a damage of 12, or at one shot a second, the house loses fewer
  than two.
- Forty courses rolled from seeds, each one to three walls with one or two
  doors four to ten units wide, all leave the house able to finish. A tuned
  set-up beats the house on all forty, at a median 55% of its figure, and
  which of two tuned set-ups is the better changes from roll to roll.
- Of sixteen movement tools added to the house's set-up on the door, every
  one changes the attempt at some value of a knob but Dijkstra's algorithm,
  which finds A\*'s route. Cost functions changes it only with a travel
  weight below 1.
- The engine's stopwatch starts again when a later step first sends a
  piece to the point. On the door, with Arrive and A\* given from five
  seconds and nothing driving a piece before, it reads 12.1 seconds on a
  start that took 17.1 from tick 0. In the release on two needles above it
  does not start again, and the gain is real: the group is there at 13.8
  seconds against 19.5 with the column alone.

**Design:**

- **One design: the loop.** The outcome is a core that is engaging by
  itself: a course, a set-up, an attempt and a figure to beat, with the
  answer arriving while the knob is still in the hand. Everything here
  serves that loop and nothing is a part with criteria of its own. The
  steps run in the order a build needs: the attempt and its figure, the
  courses, the runner, the deck, time and the paths, bests, the page. A
  later order of WS-003 adds a layer to this loop (WS-003 rule 10): courses
  that use it, knobs on the deck and, where it has one, a part of the
  figure.
- **Words.** A **course** is a scene of its own with the steps that belong
  to it, which a player cannot change: its walls, its point and, on one
  course, its launchers. **Runners** are the course's pieces a set-up acts
  on. A **set-up** is the player's cards in order. A **card** is one rail
  tool given to every runner, with its knobs and the second it starts from.
  An **attempt** is one run of a course and a set-up on one seed. The
  **figure** is what an attempt costs, and lower is better. The **house**
  is the set-up a course opens with, and its figure is the first to beat. A
  **mark** is a figure a course asks for: the first is the house's own, and
  two more are set in the course's file. A **best** is the lowest figure a
  player has kept on a course, with its set-up. The **hand** is the tools a
  course lets a set-up hold.
- **A course is a file (WS-001 rule I3).** `scene-course-v1.schema.json` in
  `libs/features/scene/src/testing/fixtures`, beside the scene schemas,
  states the shape: an `id`; a `scene` under `scene-v1` with the course's
  own roster and field; the `runners` by id; the course's own `steps`; a
  `limit` in ticks; its `seeds`; a `scatter` in field units; the figure's
  two costs, `touch` and `down`; the `hand` as rail tool ids; the `house` as
  cards; and its two set `marks`, each a figure with the set-up that proves
  it. The first mark is the house's own figure and is not in the file. A
  card is a tool id, its parameters as numbers and the tick it starts at.

  The six courses of the ladder are six files beside the schema, and the
  fixture checker judges each by the schema and holds it to its id, to
  runners its scene has and to a hand of rail tools the catalog types. A
  course's title and its two lines, what to watch and what to try (WS-003
  rule 3), are messages keyed by its id. A course added later is a file and
  its messages, and the page lists it.
- **An attempt, and the figure.** `course.ts` in the engine library gives
  the scene an attempt starts from: the course's scene with each runner
  moved by up to the scatter, drawn from the attempt's seed by the engine's
  own generator (`nextRandom` in `random.ts`), and the seed set on the
  scene. It also gives the attempt's steps: the course's own, then each card
  as a step at its tick, applied to the runners.

  `attempt.ts` runs them with the engine as it is (`startRun`, `visibleRun`,
  `advanceRun`) until the stopwatch for the group stops
  (`objective.arrivedAt`, the instrument Time to objective reads), the limit
  passes or every runner is down. The result carries the seconds from the
  attempt's first tick to the tick the stopwatch stopped. The stopwatch's
  own reading is not used: it starts again when a later step first sends a
  piece to the point (`restartForNewDrivers` in `interpreter.ts`), which
  would let a card that starts late shorten the count. The result also
  carries the touches, each time two pieces of which at least one is a
  runner come into contact (`touchingPairs` in `queries.ts`), counted once
  until they part, and the runners down.

  The figure is the seconds, plus the course's cost for each touch, plus its
  cost for each piece down. It is none when the group did not arrive. A
  set-up's figure on a course is the mean of its attempts over the course's
  seeds, and none when any attempt has none; the judgment names those seeds.
  A step the engine refuses is a result that carries the refusal, never an
  exception.

  The scatter is no step: it shapes the scene before a run exists, so a run
  stays a seed and its steps (WS-003 rule 6), and an attempt is rebuilt
  whole from the course, the seed and the set-up.
- **The engine's own files do not change.** The three new modules use the
  run as it stands. No file a run passes through changes, so every
  composition and every pin `DotLn Angular v0.16.0` shipped replays as it
  did. A defect of the engine this order finds is boarded under WS-001 rule
  21, with its failing case, and is not repaired here.
- **The runner, off the page's thread.** The page asks a runner three
  things: a set-up's judgment on a course, each seed's result as it
  finishes, the shown seed first and with its paths; the frames of a seed's
  attempt under a set-up, one tick's or the whole attempt's; and a knob's
  curve, one sample at a time. A question replaces an unanswered one of its
  kind, and a judgment is served before a curve.

  The runner is a port, a token of the feature beside the clock's driver and
  the renderer's factory. The app's provider gives one that runs a worker or
  more, set up as the Angular guide to web workers describes. Specs and
  stories give an inline one that answers on a microtask, and a browser
  without workers falls back to it. Both call the same two functions of
  `attempt.ts`, so one path computes a figure wherever it is asked for: the
  page, the specs, a mark's proof and a rolled course's house. The course
  page simulates nothing itself: it shows frames and figures the runner
  hands it.
- **The deck.** The set-up is drawn as its cards, in order. A card carries
  the tool's title as the rail gives it, its knobs, a knob for the second it
  starts from (0 to the course's limit, in steps of half a second), a way to
  move it earlier or later among the cards and a way to remove it. Cards act
  in their order, each from its start, and the order matters between cards
  that start together: a formation given after a route tool takes the pieces
  off their routes, and a route tool given after a formation takes them out
  of it.

  A knob is the control the inspector draws for that parameter, through the
  same mapper (`tool-mapper.ts`): a slider with the catalog's range, step
  and default, or the named choices. The deck draws from the catalog the
  rail loads: while it loads the deck says so, and a failed load shows the
  failure with a retry.

  The hand offers the course's tools, and a tool already in the set-up can
  be added again, which is how one tool starts at two times. A new card
  takes the catalog's defaults and starts at second 0, last among the cards.

  A knob's `input` event asks for the set-up's judgment with the knob at
  that value, and its `change` event commits the edit: one entry of a
  history that undo and redo walk, and the moment a figure can become the
  best. The set-up is edited in place: its steps are its cards, however
  often a knob has moved. Replies reach the page's view model at most once
  in an animation frame (`scene-rules.md`, one signal write a frame).
- **The curve under a knob.** When a knob takes focus the page asks for its
  curve: the set-up's figure at seventeen values across the knob's range,
  or at each step where the knob has fewer, the other knobs as they stand.
  The samples arrive ends and middle first, so the shape shows at once and
  sharpens. The dot marks the knob's value and the lowest sample is marked.
  A value without a figure is a gap, and the text beside the curve counts
  the gaps. A curve whose samples are all equal says the knob has no effect
  here. A change to another knob or card clears the curve and asks again;
  the knob's own drag keeps it. A course's hand holds no tool whose every
  curve is flat on it (criterion 4).
- **Time, the paths and the ghost.** The playhead is a slider over the shown
  attempt's ticks. The field shows the frame at the playhead, which the
  runner hands over, so holding time and turning a knob shows one instant
  under each setting, and a scrub in either direction is a slider's drag.
  Play moves the playhead at the clock's rate and stops at the end. On
  arrival the attempt plays once. After a change, an attempt that stood at
  its end plays again, and a playhead the player holds elsewhere stays where
  it is. Under reduced motion nothing plays until asked (G2).

  The paths of the shown seed's runners are drawn for the whole attempt
  whatever the playhead's tick, with a mark where each touch began and where
  each runner went down.

  The ghost is the best's attempt on the same seed, or the house's where
  there is no best. The runner hands its frames over once, and the canvas
  draws the one at the playhead's tick through its `ghostFrames` input,
  which Compare's ghost uses and which stands a ghost where it finished once
  its frames run out. A Race switch shows or hides the ghost.

  A chip for each seed shows that seed's figure, and choosing one shows its
  attempt. The layer switches of free play apply, from the same stored
  preference.
- **Bests, marks and addresses (WS-001 rule I1).** A figure under the
  course's best becomes the best when its edit is committed, with its
  set-up. A store in `scene-data-access` keeps bests through the
  persisted-state feature under a key of its own,
  `dotln-angular.scene.courses`, with a version; an unknown version or a
  malformed value is left unread. The store also keeps the set-up last on
  each course's deck, so a course opens as it was left, or with the house's
  set-up on a first visit, and the deck can be set to the house's set-up or
  the best's. A stored best is judged again when its course opens: where its
  figure has changed, the page shows the figure it earns now and says the
  record was set under an earlier version.

  The first mark is earned by a best under the house's figure, or by any
  best where the house has none, and a set mark by a best at or under its
  figure. The ladder shows each course's three marks and its best. Every
  course is open from the first visit: the ladder suggests an order and
  locks nothing.

  `/scene` with neither `scene` nor `tool` in its address opens the first
  course whose first mark is not earned, or the last course when every first
  mark is; `?course=<id>` opens that course, and an id the ladder lacks
  opens the first with a notice, as an unknown scene does in free play;
  `?roll=<seed>` opens a rolled course. The address `/scene` stays as it is
  when it opens a course, and choosing a course from the ladder puts
  `?course=<id>` in it.
- **The ladder.** Six courses, each on a field of 120 by 80. The figures
  are the pass's, from the Observed gap, and are where the executor starts.

  | Course | What stands on it | The hand adds | The pass's figures |
  | --- | --- | --- | --- |
  | Open ground | twenty runners scattered over the field, the point at the centre | the house's four cards: A\*, Arrive, Separation, Collision avoidance | house 12.69; its cards tuned 7.59 |
  | The door | twenty in a block at the west, a wall at x 60 with a door eight wide, the point at (100, 40) | Path following, Predictive path following, Path smoothing | house 17.74; tuned 10.15; with a path tool 8.24 |
  | Two doors | the same block and wall with two doors eight wide, at y 14 to 22 and 58 to 66 | Obstacle and wall avoidance, Priority steering, Weighted blending | house 17.48; tuned 12.12; with a path tool 8.62 |
  | The slalom | a wall at x 40 from the north edge to y 52 and one at x 72 from y 28 to the south edge, the point at (104, 40) | Seek, Wander, Velocity matching, Flocking | house 23.72; tuned 14.55; with a path tool 11.82 |
  | Two needles | walls at x 44 and x 80, each with a door three wide at y 38.5 to 41.5, the point at (108, 40), a limit of 3,000 ticks | Two-level formation steering, Fixed formations | house none; the house's cards with a column 41.66; the same with A\* again from ten seconds 31.65 |
  | Under fire | twelve runners in a block three wide from (8, 30) at a spacing of 4; six launchers of the course's own at x 36, 60 and 84, on y 6 and on y 74; two screens, walls from (40, 22) to (64, 22) and from (56, 58) to (80, 58); the point at (104, 40) | nothing new: every tool above | house 52.16 with 7.8 down; a line at a spacing of 2, 15.52 with 1.3 down |

  A hand holds the tools of the courses before it and its own, and the
  executor takes out of a hand a tool that criterion 4's row finds dead on
  that course, and records it. The house is the same four cards at the
  catalog's defaults on every course.

  Each course has three marks. The first is to beat the house's figure, or
  to get any figure at all where the house has none. The second is proved by
  a set-up that changes only knobs of the house's own cards, and the third
  by one that uses the hand. On Two needles, where the house's cards cannot
  arrive, the second is proved by the house's cards with a column, and the
  third by that set-up with one more card, a route tool that starts later.
  On Under fire both are proved within the hand: the second by a set-up that
  loses fewer runners than the house, and the third by one that loses at
  most two.

  The executor finds the proofs by its own search with the engine as built,
  sets each of the two marks a little above its proof's figure, and records
  the search's method and what it found in the decisions; the search itself
  is scratch work and no script is committed (WS-001 rule 26). A proof is
  the planner's or the executor's best find and is not shown on the page: a
  player who beats a third mark has beaten it.

  The launchers of Under fire are pieces of the course that are not runners;
  each fires at one runner by the course's own steps, and a shot hits
  whichever piece it meets. Aiming and shooting's parameters are set inside
  the catalog's ranges; the pass's were runners 1, 3, 5, 7, 9 and 11 as the
  six targets, a bullet speed of 54, a range of 110, a hit radius of 0.4, a
  critical chance of 15 and a multiplier of 2. The executor sets the damage
  between 17 and 24 at two shots a second so that criterion 4's row for that
  course holds. On any course the executor may move a wall, a door or the
  point to hold criterion 4's rows, and records what moved and why: the
  table says what each course is for, and its coordinates are where the
  executor starts.
- **Courses rolled from a seed.** `roll.ts` in the engine library is a pure
  function from a seed to a course of the same shape: one to three walls
  across the field, each with one or two doors four to ten units wide,
  twenty runners in a block at the west, a point in the east, the house's
  four cards, the widest hand of the ladder and no set marks. Its chance
  comes from the engine's generator and the seed alone. Those ranges are the
  pass's, on which the house finished all forty courses it rolled; the
  executor may narrow them where its generator needs it to hold criterion
  9's rows, and records it.

  The page offers Roll, which takes a seed from the feature's seed source
  and puts it in the address; the figure to beat is the house's. Bests of
  the twenty most recent rolls are kept. A rolled course is the same kind of
  thing as a drawn one, so everything else on the page treats it alike.
- **Free play is left as it is.** The Twenty and the three demos keep their
  page. The Twenty's address becomes `/scene?scene=the-twenty`, which the
  page already honours, and the shelf's entry for it keeps that address
  where today it clears the query. `?tool=<id>` opens free play as before.
  The course page offers free play as a list of the shelf's four scenes
  with their lines to watch, and the app menu's Scene link, which leads to
  `/scene`, is the way back to the courses. The course page keeps the
  sub-app's level-one heading, as the scene page has it, with the course's
  title under it, so the cases outside the scene's specs that land on
  `/scene` hold as written (`sub-apps.spec.ts` and `catalog.spec.ts`).
  Nothing a baseline of free play shows changes. Compare stays as it is.
- **The standing questions, each answered here (WS-003 rule 12).**

  | The question | What answers it in this order | Where it is held |
  | --- | --- | --- |
  | Is it cool? | the paths of twenty pieces redrawn while a knob turns, one instant held under each setting, a race against the ghost of the best | criterion 1 under WS-001 rule 28; the design rounds |
  | Can it be added to or updated later? | a course is a file, a knob is the catalog's row, the figure's costs are a course's numbers, the runner is a port | criterion 6: a seventh course placed beside the six plays with no other change, and the page's code names no tool and no course |
  | What unplanned interactions could occur? | a blend or a route step takes a piece out of its formation (`applyBlend` and `applyPath` in `interpreter.ts`), so a card's start time recombines every pair of tools; a later card of the same weight replaces the earlier one's | criterion 3's row on a timed card; criterion 4's row on Two needles |
  | Can procedural generation apply? | each seed's scattered start; courses rolled from a seed; later, the catalog's procedural rows as generators | criterion 3; criterion 9 |
  | What emergent behaviour is possible? | cliffs where a crowd jams, valleys between crowding and waiting, a column that passes where a crowd cannot, a line that survives fire | the curve and the paths make it visible; criterion 4's rows on the valley and on Two needles |
  | How does it integrate with future and past updates? | free play, the demos and the engine's files untouched; the ghost painter, the layers, the numbers and bars reused; each planned layer of WS-003 named with the seam it uses | criterion 2; New meets old below |
  | Is it cool and not hollow, worth the time? | something to find on every course, no one set-up best everywhere, no dead card in a hand | criterion 4 |
  | Is it antifragile on more than one level? | a figure is a mean over scattered starts, so a set-up that only suits one start loses; a rolled course tests a set-up on ground it never saw; a best is judged again on load and says so when the engine has moved; every course file and every hand tool is enrolled in the ladder's spec by being added; a refusal is a result | criteria 3, 4, 8 and 9 |
  | Is the code beautiful? | one path for an attempt; the page's code free of tool and course names; the engine's files untouched | criteria 2, 5 and 6; the final review reads the code |

- **Design brief and the first pair** (WS-001 rule 25, at the operator's
  sizes, rule 29): the field is the subject and the figure is what is
  watched. At about 2080 by 1460 and at 3840 by 1620 the field, the figure
  and the card in use are in view together, because the eye goes from the
  knob to the field and back many times a minute. The figure reads as an
  instrument: a large numeral, its difference from the best and the next
  mark not yet earned beside it, its parts and its sample size in small type
  (G6), and a sparkline of the figures kept this session. Chrome recedes:
  the ladder is a strip, and free play is a link.

  A: the deck in a column at the right of the field, the figure over the
  field's top edge, the playhead under the field. B: the field at the page's
  full width with the figure in its corner, and under it a console with the
  playhead across its top and the cards side by side. One variable, where
  the deck sits; both rendered at about 2080 by 1460 and at 360, read at
  3840 by 1620; A then B with the round named.

  Each candidate is a layout of its own, named for it, so the one removed
  can be named. The rounds continue until the operator says the process is
  done, and the rejected implementation leaves the code when its round is
  decided.

  If the operator delays the rounds, declines a round, ends them without a
  pick or leaves a pair unanswered by handoff, the order ships the last
  candidate picked, or A where none was, removes the other implementation
  with its screenshots and record kept, and carries the rounds as this
  order's own follow-up (rule 25; WS-003 rule 8). The rule of cool (rule
  28) applies in both directions.
- **New meets old (WS-003 rule 4).** A course is walls and a point from
  WO-036, and its runners route, replan and stall as they do in free play.
  The launchers of Under fire are WO-037's, and the numbers, critical hits
  and health bars over its runners are WO-047's, switched by the same
  layers. Formation slots, routes, searches, rays and trails draw on a
  course as they do in free play. The best is drawn by the ghost painter
  Compare uses. A card's knobs are the inspector's. The feature's seed
  source (`SceneSeedSourceToken`), which gives a restart its new seed in
  free play, gives Roll its seed. The shelf's four scenes open
  from the course page. WO-048's minds and props are on no course yet: a
  camp course is a planned layer.
- **Controls.** Every criterion names its control. Each from 2 to 10 names
  a planted fault: the executor runs it when the behaviour is built, the
  clean arm first, and records both exit codes in
  `docs/evidence/WO-049/controls.json` with the one-line change that
  planted it. The three criteria the house fixes take the control their
  form allows. The use session's is the base, as the Observed gap records
  it. The rounds' is the removed candidate's own layout, listed before the
  removal. The gates' is each planted fault of criteria 2 to 10, which
  fails a command the gate declares, and a line planted inside
  `dependencies`.
- **Names.** The files this order adds carry the names the execution plan
  gives them, since criteria name them.

Rejected: a contest of two sides as the core (axis: the engine has no
sides, no target a piece chooses, no reaction to being shot, no end to a
fight and no result, so its landscape is unknown, where a course's is
measured; it is the first large layer, and reuses the attempt, the figure
over seeds, the curve and the ghost); one unit under the operator's direct
control (axis: it moves play from the knobs to the pointer, and the knobs
are what the operator named); Camp's repair first (axis: it deepens actors
on a page whose loop holds for under a minute; kept as a planned layer);
knobs that answer while dragged on the free-play page, with no courses
(axis: without a figure a faster answer has nothing to be about); a step
kind for the scatter (axis: it would change the interpreter and every hash
for a thing that happens before a run exists); attempts on the page's
thread (axis: five starts at 38 milliseconds each inside a drag would hold
the frame for a fifth of a second); every tool in every hand (axis: the
rail's thirty-seven names at once are what a first visit meets today; a
hand grows by a few tools a course, and Under fire and a rolled course
hold all sixteen of the ladder's); a card for part of the group (axis: a selection inside the
deck is a second design, and a planned layer); marks without proofs (axis:
a mark nobody has reached is a guess); a best kept in the address (axis: a
set-up shared as a code is the planned layer on rolled courses); free play
moved or restyled (axis: its rounds are WO-047's own follow-ups, and its
baselines are this order's control); a speed control (axis: a scrub covers
it on a course, and free play's clock is a planned item).

Live-run surfaces at the base: the scene at `/scene` with its rail, field
tools, geometry list, unit list, layer switches, shelf, compare,
`?scene=<id>` and `?tool=<id>`, each exercised in WO-048's verification.
Created by this order: the course page at `/scene`, `?course=<id>` and
`?roll=<seed>` (step 16). Changed by it: where `/scene` and the root land,
and The Twenty's address (step 16).

**Deliverables:** the three engine modules and their specs; the course
schema, the six course files and the checker's change; the ladder and its
spec; the runner port, the worker, the inline runner and their cases; the
store for bests; the course facade, the mapper, the five composites, the
painter, the container and the layout; the routes and the provider; the
messages; the story; the e2e spec and the baselines;
`docs/evidence/WO-049/` with `README.md`, `controls.json`, `design/`,
`perf.md`, `walkthrough.md` and its screenshots; the documents.

**Execution plan:**

1. Base guard and base controls, for WO-049: the order is written against the
   target's `main` at `220a2487acb6271741aee7bc47a426885d3bb6de`; in the
   target worktree
   `git merge-base --is-ancestor 220a2487acb6271741aee7bc47a426885d3bb6de HEAD`
   exits 0 (a start that does not contain it stops for a planning pass), and
   the started commit is the order's base, written `<base>` below: the
   baseline of every later comparison, until an integration of the target's
   `main` replaces it with the integrated commit; then the route guard and
   activation as WO-005 step 1.

   Before any source changes, run what can run at the base:
   `npx nx test scene-engine`, `npx nx test scene`,
   `npx nx test scene-data-access` and `npm run check:fixtures` pass;
   `grep -rn "new Worker" apps libs --include='*.ts'` prints nothing; in
   `libs/features/scene/src/testing/fixtures`, `ls` lists no file whose name
   begins `course-`; and the case of `apps/dotln-e2e/src/scene.spec.ts`
   named for the root expects twenty units at `/scene` (criterion 1's
   control). A base that already does what a criterion promises, or a base
   command that fails, is recorded with its output and stops the order for
   a planning pass (product 14 §2).

   State once the bound the order needs, in working time and in worker uses,
   and record the operator's acceptance with
   `npm run resume -- accept-overrun` where they give one. Check: the
   decisions carry the started commit, each base result, the bound and the
   acceptance or its absence.
2. A course and its start: `libs/shared/scene-engine/src/lib/course.ts`
   (the course's and the card's types; `startOf`, the scene an attempt
   starts from; `stepsOf`, the course's steps and the cards as steps) and
   its spec `course.spec.ts`, with their exports in the library's
   `src/public_api.ts`. Check: in `course.spec.ts` the case in which two
   seeds give different starts, each runner within the scatter of its
   place, run alone.
3. An attempt: `libs/shared/scene-engine/src/lib/attempt.ts` (`runAttempt`:
   the run to the stopwatch, the limit or the last runner down; the
   seconds, the touches and the runners down; the figure) and its spec
   `attempt.spec.ts`. Check: the case in which two pieces sent through each
   other give one touch and a figure of their seconds plus the touch's
   cost, run alone.
4. The judgment: `attempt.ts` (`judgeSetup`: the mean over the course's
   seeds, the seeds without a figure, a refusal as a result) and the cases
   of criterion 3's third, fifth, sixth and seventh rows. Check: the case
   in which one seed without a figure leaves the set-up with none and
   names that seed, run alone.
5. The course's shape and the ladder's files, with the pass's starting
   values: `scene-course-v1.schema.json` and the six `course-*.json` in
   `libs/features/scene/src/testing/fixtures`,
   `tools/scripts/check-scene-fixtures.mjs` and
   `tools/scene-fixtures.test.mjs` (each course judged by the schema and
   held to its id, its runners and a hand the catalog types). Check:
   `npm run check:fixtures` prints a passing line for each course file.
6. The marks and their proofs: the executor's own search of each course
   with `judgeSetup`, kept in scratch; each set mark and its proof written
   into the course's file; `libs/features/scene/src/lib/courses/ladder.ts` (the
   bundled courses in order) and `courses/ladder.spec.ts` (criterion 4's
   rows); Under fire's damage set inside the Design's limits. The decisions
   record how the search ran, the figures it found on each course and each
   mark it set. Check: `npx nx test scene` passes the ladder's cases.
7. A rolled course: `libs/shared/scene-engine/src/lib/roll.ts`
   (`rolledCourse`) and its spec `roll.spec.ts`, with its export. Check:
   the case in which each of the first forty seeds gives a course valid
   under the schema's rules, run alone.
8. The runner port and the inline runner:
   `libs/features/scene/src/lib/models/attempt-runner.ts` (the three
   questions and their replies), `models/scene-tokens.ts` (the runner's and
   the courses' tokens), `workers/inline-attempt-runner.ts` and
   `workers/attempt-runner.spec.ts` (the contract both runners meet).
   Check: the case in which, of three judgments asked while one runs, the
   newest is the one answered next, run alone.
9. The worker: `workers/attempt.worker.ts` and
   `workers/worker-attempt-runner.ts`; `apps/dotln/project.json`
   (`webWorkerTsConfig`) and `apps/dotln/tsconfig.worker.json`;
   `providers/provide-scene-feature.ts` (the worker's runner, and the
   inline one where the browser has no worker). Check: `npx nx build dotln`
   exits 0 and its output lists a worker's file, and `npm run check:bundle`
   passes.
10. The store for bests and for the set-up last on each deck:
    `libs/features/scene-data-access/src/lib/`
    `course-store.ts`, `stored-course.ts` and `course-store.spec.ts`, with
    their exports. Check: the case in which a stored value of an unknown
    version is left unread and the store opens empty, run alone.
11. The course facade: `libs/features/scene/src/lib/facades/course.facade.ts`
    and `course.facade.spec.ts`: the course, the set-up and its history,
    the judgment asked on a knob's input, replies folded into one write a
    frame, the playhead, the shown seed, the best. Check: the case in which
    a judgment is asked on `input` before any `change`, run alone.
12. The deck: `mappers/course-mapper.ts` (the cards, their knobs through
    `tool-mapper.ts`, the hand) and `composites/knob-deck/` (the cards, the
    start knob, add, remove, earlier and later, back to the default, undo
    and redo), with their cases in `mappers/mappers.spec.ts` and
    `composites/composites.spec.ts`. Check: the mapper's case in which the
    deck's controls equal the inspector's for every tool of every hand, run
    alone.
13. The curve: the facade's request and its clearing, and the deck's
    drawing of it with its text. Check: the case of a curve with two gaps,
    a marked lowest sample and the count of gaps in its text, run alone.
14. The figure, the ladder and the transport: `composites/figure-board/`,
    `composites/course-ladder/` and `composites/attempt-transport/`, with
    their cases. Check: the case in which the board reads the figure, its
    three parts, its sample size and each seed's figure, run alone.
15. The paths, the ghost and the runners' list:
    `wrappers/scene-canvas/paths-painter.ts`, `canvas-scene-renderer.ts`
    where it calls it, `scene-canvas.ts` (the paths as an input) and
    `composites/runner-list/`, with the cases in
    `canvas-scene-renderer.spec.ts` and `composites.spec.ts`. Check: the
    renderer's case in which the paths of a whole attempt are drawn with
    the frame at tick 0, run alone.
16. The page: `containers/course-page/` with its story,
    `layouts/course-layout/` (candidates A and B, each a layout of its
    own), `scene.routes.ts` (the course page where the address holds
    neither `scene` nor `tool`), `facades/scene.facade.ts` (The Twenty's
    address kept) and the provider. Check: the route's case in which
    `/scene` opens the course page and `/scene?scene=the-twenty` the scene
    page, run alone.
17. Messages: `apps/dotln/public/i18n/en.json` and
    `libs/features/scene/testing/src/lib/scene-en.json` for every string
    the course page shows, each course's title and two lines among them.
    Check: `npm run i18n:check` and `node --test tools/i18n-copies.test.mjs`
    pass.
18. The design brief and the first pair, as the Design states them:
    `docs/evidence/WO-049/design/brief.md` and `comparisons.md` with both
    candidates at about 2080 by 1460 and at 360, A then B; the pair put to
    the operator; each pick, and how the rounds stood, recorded in the
    decisions; the unpicked candidate's layout removed when its round is
    decided or at handoff, with the `ls` and `grep` of criterion 11 run
    before and after. Check: `comparisons.md` shows both candidates at both
    sizes.
19. Browser cases: the new `apps/dotln-e2e/src/scene-courses.spec.ts` (the
    rows criteria 5 to 10 give the browser), and the opening address
    changed to `/scene?scene=the-twenty` in `scene.spec.ts`,
    `scene-demos.spec.ts` and `scene.visual.spec.ts` where a case means The
    Twenty, with the root's case restated for the first course, the case
    that visits another page returning through the course page's link to
    The Twenty, and the course page's story listed in `storybook.spec.ts`.
    Check: `npx nx e2e dotln-e2e` exits 0.
20. Baselines: the course page's new images generated on macOS with
    `npx nx e2e-visual dotln-e2e -- --update-snapshots=missing`, each read
    at reading size before it is accepted and listed in
    `docs/evidence/WO-049/README.md` with what it shows; the base's twelve
    `scene-*.png` left as they are. Check: `npx nx e2e-visual dotln-e2e`
    exits 0 and criterion 2's third row prints nothing.
21. The performance record, in the served production build at about 2080
    by 1460, from the browser's performance timeline, into
    `docs/evidence/WO-049/perf.md` with how each was taken: on The door,
    the time from a knob's input event to the figure's change over thirty
    events of one drag; the time a curve's samples take to arrive; how many
    workers ran; and one sample of frame time while an attempt plays with
    its ghost. Check: the file names the build, the size, the course, the
    units and each sample's length, and its frame time beside WO-047's two
    and WO-048's one.
22. The walkthrough as WO-020 step 11, under `docs/evidence/WO-049/`, with
    screenshots at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620, a
    knob in mid-drag with its curve and a held playhead among them. Check:
    the files exist.
23. Documents: `docs/dev-reference/architecture/scene.md` (a course and its
    file, an attempt and the figure, the runner and its three questions,
    the deck and its history, the curve, the playhead, the paths and the
    ghost, bests and marks, the addresses, rolled courses, and how a later
    layer adds a course, a knob and a part of the figure) and
    `docs/ai-reference/scene-rules.md` (the course page simulates nothing
    and asks the runner; one function computes a figure; the page's code
    names no tool and no course; a course is a file under its schema and a
    mark carries its proof; a figure is a mean over a course's seeds; a
    stored best is judged again on load; the engine's files change only by
    an order that says so). Check:
    `grep -ci "the runner" docs/ai-reference/scene-rules.md` is at least 1.
24. The dependency check as the profile states it (§Run the app and its
    checks), run once with a line planted inside `dependencies` and once
    clean, both outputs kept in `controls.json` (criterion 12's control);
    `npm run check:bundle`; the Preflight line; gate plain and review.
25. The launchpad write-back (the profile's §The soldier scene map;
    WS-003's delivery state and §What exists; WS-001's table row) and the
    publish, review and records steps as the profile's route states them
    (§Publish a change), with the branch `feat/scene-a-figure-to-beat`, the
    title `:sparkles: Open the scene on courses with a figure to beat, a
    deck of knobs that answers while it is dragged, a best to race and
    courses rolled from a seed`, `docs/evidence/WO-049/` and
    `docs/final-reviews/WO-049/`; the final reviewer commits the order's
    records on the order branch before `npm run resume -- target-records`
    (the profile's publish route, step 3). Check: passing gate rows with no
    tracked-byte mutation, and `npm run test:docs` in the launchpad order
    worktree.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run typecheck:e2e`,
`npm run lint:fixtures`, `npm run lint:components`, `npm run check:fixtures`,
`npm run i18n:check`, `npm run test:tooling`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad
order worktree `npm run test:docs`; then the target gate plain and review
once each.

**Acceptance criteria (all required)**

1. **Use (WS-001 rule 24).** The verifier performs the Objective's session
   in the served production build at about 2080 by 1460, and its first
   three steps again at 3840 by 1620: the root address opened and the
   first course seen to play once; Separation's weight dragged, with the
   figure, the paths and the curve seen to follow the drag before the
   pointer is released; the playhead held and the knob turned again; a
   figure under the house's kept and raced as a ghost; on The door a tool
   added from the hand, removed, and the removal undone; on Two needles a
   figure got where the house has none, and a card's start moved; on Under
   fire an attempt watched with its numbers; the page reloaded and the
   marks and bests found; a course rolled, and its address opened afresh
   to the same course; free play opened from the course page, with The
   Twenty and one demo seen as before. The VER report carries a
   `## Walkthrough` section with the dated steps and screenshots at 360,
   768, 1440, about 2080 by 1460 and 3840 by 1620 under
   `docs/evidence/WO-049/walkthrough/`, and states in the verifier's own
   words the first figure it beat and by which change, what the curve
   under one knob showed, which marks it earned on which courses, and what
   it still wanted to try when the session ended, as read from the page
   alone. Met only when every step completed and that statement is
   present. Rule 28 applies: a sloppy or uncool page fails here, and the
   verifier says so in their words; a figure that trails the drag so that
   the knob feels dead, a field that stands unchanged while a knob turns
   or a deck that pushes the field out of view fails here, and so does a
   UI issue at about 2080 by 1460 or 3840 by 1620 (rule 29).

   Control: the base, where the session's first step fails: the root opens
   The Twenty standing still, and a dragged slider changes nothing until
   it is released (the Observed gap; step 1 records it).
2. **What was there before plays as it did.** Shown by
   `npx nx test scene-engine`, `npx nx test scene`,
   `npx nx test scene-data-access`, `npm run check:fixtures`,
   `npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e` and the `git diff`
   commands of its rows.
   - With `E` for `libs/shared/scene-engine/src/lib`,
     `git diff --exit-code <base> -- E ':(exclude)E/attempt.ts'
     ':(exclude)E/attempt.spec.ts' ':(exclude)E/course.ts'
     ':(exclude)E/course.spec.ts' ':(exclude)E/roll.ts'
     ':(exclude)E/roll.spec.ts'` prints nothing: the engine's directory
     differs from the base by the three new modules and their specs alone.
   - With `F` for `libs/features/scene/src/testing/fixtures`,
     `git diff --exit-code <base> -- F ':(exclude)F/course-*.json'
     ':(exclude)F/scene-course-v1.schema.json'` prints nothing.
   - `git diff --exit-code <base> --
     'apps/dotln-e2e/src/visual-baselines/darwin/scene-*.png'` prints
     nothing, and the visual suite passes against those twelve images.
   - `/scene?scene=the-twenty` opens The Twenty with twenty units standing;
     the shelf's entry for The Twenty leads to that address; each demo
     opens at its address and plays as its cases hold; and
     `/scene?tool=aifg-a:145` opens free play with Flocking chosen.
   - Every case `scene.spec.ts`, `scene-demos.spec.ts` and
     `scene.visual.spec.ts` hold at the base is still in its file and
     passes. `git diff <base>` over the three files shows an opening
     address changed to `/scene?scene=the-twenty`, the root's case
     restated for the first course, the return of the case that visits
     another page made through the course page's link to The Twenty, where
     at the base it is the menu's Scene link, and cases added.
   - `git diff --exit-code <base> -- apps/dotln-e2e/src/sub-apps.spec.ts
     apps/dotln-e2e/src/catalog.spec.ts
     apps/dotln-e2e/src/study-messages.spec.ts` prints nothing, and their
     cases that land on `/scene` or open it with `?tool=` pass.

   Control: with the default of one steering constant changed in
   `steering.ts`, the first row's command prints the change and
   `npx nx test scene-engine` fails a known-outcome case.
3. **An attempt and its figure.** Shown by `npx nx test scene-engine`,
   with the cases in `attempt.spec.ts` and `course.spec.ts`.
   - One attempt runs the course's steps and the set-up's cards, each card
     a step at its tick for every runner, from the start its seed
     scatters. It stops on the tick the engine's stopwatch for the group
     stops, at the course's limit, or when every runner is down.
   - Its result carries the seconds from the attempt's first tick to the
     tick the stopwatch stopped, the touches and the runners down. With
     nothing driving a runner before tick 300, and Arrive and A\* given
     from there, the seconds are counted from tick 0, five more than the
     stopwatch's own reading. A touch is counted once from the tick two pieces, of
     which at least one is a runner, come into contact until they part.
     The figure is the seconds, plus the course's cost for each touch,
     plus its cost for each piece down, and it is none when the group did
     not arrive.
   - The same course, seed and set-up, run twice, give the same result and
     the same frame hash at every sixtieth tick.
   - Two seeds of a course whose scatter is above zero start each runner
     from a different position within the scatter of its place in the
     file. With a scatter of zero every seed starts from the file's
     positions.
   - A set-up's figure on a course is the mean of its attempts over the
     course's seeds. Where any attempt has no figure it is none, and the
     judgment names those seeds.
   - A card that starts after tick 0 takes effect at its tick: with a
     column formed at the start and a route step from tick 360, each
     runner is in the formation at tick 359 and out of it at tick 361.
   - A set-up with a step the engine refuses, for one a card whose kind
     it does not run, gives a result that carries the run's refusal, and
     no exception. Forty set-ups drawn by a seeded generator across
     the whole range of every knob of a course's hand, each run for 600
     ticks, all end with a result.

   Control: with a touch counted on every tick a pair stays in contact,
   the second row's case on two pieces fails; and with the seconds read
   from the stopwatch's own start, its case on a late card fails.
4. **The ladder's courses hold what they promise.** Shown by
   `npx nx test scene`, with the cases in `courses/ladder.spec.ts`, and by
   `npm run check:fixtures` and `npx nx test tools`.
   - The six course files are valid under `scene-course-v1.schema.json`,
     and the checker holds each to its id, to runners its scene has and to
     a hand of rail tools the catalog types.
   - On Open ground, The door, Two doors, The slalom and Under fire the
     house has a figure, the second mark is under it and the third under
     the second, each proof's figure is at or under its mark, and the third
     mark is at most three quarters of the house's figure. On the first four of them the second
     mark's proof holds the house's four cards and no other, with knobs
     changed.
   - On Two needles the house has no figure. The second mark's proof, the
     house's cards with a column, has one. The third mark's proof is the
     second's with one more card, a route tool that starts at a second its
     file names: its figure is at least 15% under the second's, and the
     same set-up with that card starting two seconds earlier has none.
   - On Under fire the house loses at least four of its twelve runners as
     a mean over the seeds, the second mark's proof fewer than the house,
     and the third mark's proof at most two.
   - No one set-up is best everywhere: of the third marks' proofs of Open
     ground, The door, Two doors and The slalom, judged on each of those
     four courses, none earns the third mark on all four.
   - No card is dead: for each course and each tool of its hand, the tool
     at some value of one of its knobs, added to the house's set-up or
     changed in it, changes the result on the course's first seed.
   - There is a valley to find: on The door, with the other cards as the
     house has them, Collision avoidance's weight at seventeen values
     across its range gives its lowest figure strictly inside the range,
     with the figure at each end at least a fifth above it; and
     Separation's weight has no figure at its least value.

   Control: with Dijkstra's algorithm, which finds A\*'s route, added to
   The door's hand, the sixth row's case fails and names it.
5. **The deck answers a knob while it is dragged.** Shown by
   `npx nx test scene`, with the cases in `facades/course.facade.spec.ts`,
   `workers/attempt-runner.spec.ts` and `composites/composites.spec.ts`,
   by `npx nx e2e dotln-e2e`, with the cases in `scene-courses.spec.ts`,
   and by the `grep` of its last row.
   - A knob's `input` event, with no `change` event sent, asks for the
     set-up's judgment at the knob's new value, and the reply's figure,
     its difference from the best, its three parts, each seed's figure,
     the shown seed's paths and the frame at the playhead's tick are on
     the page.
   - Of the judgments asked while one is running, the newest is run next
     and the others are not run. A reply for a set-up older than the one
     shown is dropped.
   - Three replies inside one animation frame make one write to the page's
     view model.
   - With the playhead held at a tick, a knob turned shows the new
     set-up's frame at that tick, and the playhead's tick is unchanged.
   - A knob that takes focus is given its curve: the figure at seventeen
     values across its range, or at each step where it has fewer, the ends
     and the middle first. The dot stands at the knob's value, the lowest
     sample is marked, a value without a figure is a gap that the text
     beside the curve counts, and a curve whose samples are all equal says
     the knob has no effect here.
   - A change to another knob or card clears a curve and asks for it
     again. The knob's own drag keeps it.
   - In the served build the attempts run in a worker: with a course open,
     Playwright's `page.workers()` lists at least one, and a knob dragged
     with the pointer leaves the figure changed before the pointer is
     released.
   - With `C` for `libs/features/scene/src/lib`,
     `grep -rnE "startRun|advanceRun|runAttempt|judgeSetup" --include='*.ts'
     --exclude='*.spec.ts' --exclude='*.stories.ts' C/facades/course.facade.ts
     C/mappers/course-mapper.ts C/containers/course-page
     C/layouts/course-layout C/composites/knob-deck C/composites/figure-board
     C/composites/course-ladder C/composites/attempt-transport
     C/composites/runner-list` prints nothing: the course page simulates
     nothing, and asks the runner.

   Control: with the judgment asked on `change` in place of `input`, the
   first row's case fails; and with the inline runner provided in the
   app's build, the seventh row's case fails on `page.workers()`.
6. **The set-up is edited in place, and the page's code names no tool.**
   Shown by `npx nx test scene`, with the cases in
   `facades/course.facade.spec.ts`, `mappers/mappers.spec.ts`,
   `composites/composites.spec.ts` and `courses/ladder.spec.ts`, by
   `npx nx e2e dotln-e2e`, and by the `grep` of its sixth row.
   - A card is added from the hand, with the catalog's defaults, a start
     of 0 and the last place among the cards; removed; moved earlier and later
     among the cards; given another start by its start knob; and a knob is
     set back to the catalog's default.
   - Each of those is one entry of a history. Undo restores the set-up
     before it and redo the one after it, across ten entries, and a drag
     is one entry however many values it passed through.
   - The set-up's steps are its cards: after twenty changes of one knob
     the set-up holds as many steps as before the first.
   - The hand offers the course's tools and no other, and a tool already
     in the set-up can be added again. While the catalog loads the deck
     says so, and when its load fails the deck shows the failure with a
     retry that loads it.
   - For every tool of every hand, the deck's controls for its parameters
     (the kind of control, its range, its step, its default and its
     choices) equal the inspector's, both through `tool-mapper.ts`.
   - With `C` as in criterion 5,
     `grep -rnE "aifg-[ab]:[0-9]+|open-ground|the-door|two-doors|the-slalom|two-needles|under-fire"
     --include='*.ts' --include='*.html' --exclude='*.spec.ts'
     --exclude='*.stories.ts'` over the same nine paths prints nothing.
   - A seventh course given to the ladder in a spec is listed after the
     six and plays, with no other change.

   Control: with each `input` event entered in the history, the second
   row's case fails.
7. **Time, the paths and the ghost.** Shown by `npx nx test scene`, with
   the cases in `facades/course.facade.spec.ts`,
   `wrappers/scene-canvas/canvas-scene-renderer.spec.ts` and
   `composites/composites.spec.ts`, and by `npx nx e2e dotln-e2e`.
   - The playhead moved to a tick shows that tick's frame of the shown
     attempt, and the same tick asked for twice shows the same frame.
   - Play moves the playhead at sixty ticks for each second of the clock
     and stops at the attempt's last tick. Under reduced motion nothing
     plays until Play is pressed or the playhead is moved.
   - With motion on, the attempt plays once when a course opens. After a
     set-up changes, an attempt that stood at its last tick plays again,
     and a playhead held at another tick stays there.
   - The paths of the shown seed's runners are drawn for the whole attempt
     whatever the playhead's tick, with a mark where each touch began and
     where each runner went down, and the runners' list gives each
     runner's touches, whether it is down and whether it arrived.
   - With a best kept, its attempt on the shown seed is drawn as the ghost
     at the playhead's tick; with none, the house's is; and the Race
     switch hides it.
   - A chip for each seed shows that seed's figure, and choosing one shows
     that seed's attempt, paths and ghost.
   - A layer switched off in free play is off on a course, and the
     reverse.

   Control: with the paths drawn only as far as the playhead's tick, the
   fourth row's renderer case fails.
8. **Bests, marks and addresses.** Shown by
   `npx nx test scene-data-access`, with the cases in
   `course-store.spec.ts`, by `npx nx test scene` and by
   `npx nx e2e dotln-e2e`.
   - A committed edit whose figure is under the course's best, or the
     first figure a course gets, becomes the best with its set-up, in the
     store's own key `dotln-angular.scene.courses` with a version.
   - After a reload, and after a visit to another page of the app, the
     bests and marks are on the ladder and a course opens with the set-up
     last on its deck, or the house's on a first visit. The deck can be set
     to the house's set-up or the best's, and neither changes the best.
   - A stored best is judged again when its course opens. Where its figure
     differs from the stored one, the page shows the figure it earns now
     and says the record was set under an earlier version.
   - A stored value of an unknown version, or one that is malformed, is
     left unread: the course opens with the house's set-up and nothing
     throws.
   - The first mark is earned by a best under the house's figure, and by
     any best where the house has none; a best equal to the house's figure
     does not earn it. A set mark is earned by a best at or under its
     figure. The ladder shows each course's three marks and its best.
   - `/` and `/scene` open the first course of the ladder whose first mark
     is not earned, or the last course when every first mark is.
     `/scene?course=<id>` opens that course, and an id the ladder lacks
     opens the first course with a notice. An address that holds `scene`
     or `tool` opens free play.

   Control: with the stored version left unchecked on reading, the fourth
   row's case fails.
9. **Courses rolled from a seed.** Shown by `npx nx test scene-engine`,
   with the cases in `roll.spec.ts`, and by `npx nx e2e dotln-e2e`.
   - `rolledCourse` gives the same course for the same seed, equal as
     JSON, and among the first forty seeds no two courses are equal.
   - Each of the first forty seeds gives one to three walls across the
     field, each with one or two doors between four and ten units wide,
     twenty runners in the west, a point in the east, the house's four
     cards and no set marks, in a shape the course schema admits.
   - On each of the first twelve seeds the house has a figure on the
     course's first seed.
   - On the page, Roll opens a rolled course at `/scene?roll=<seed>` with
     the house's figure as the one to beat; Roll again takes another seed
     from the seed source; and the same address opened afresh gives the
     same walls and the same house figure.
   - A rolled course's best is kept as a ladder course's is, for the
     twenty most recent rolls.

   Control: with one draw of the generator taken from `Math.random`, the
   first row's case fails.
10. **The page holds at every size and by keyboard.** Shown by
    `npx nx e2e dotln-e2e` and `npx nx e2e-visual dotln-e2e`.
    - No horizontal overflow at 360, 768, 1440, about 2080 by 1460 and
      3840 by 1620, on each course of the ladder and on a rolled one.
    - At 1440 by 900, about 2080 by 1460 and 3840 by 1620, with the first
      course open and a knob focused, the field, the figure and that
      knob's card lie inside the viewport together.
    - Axe finds nothing at the board spec's threshold on a course page
      with a curve shown.
    - What the canvas shows has text on the page: the figure with its
      parts and its sample size, each seed's figure, each mark, a curve's
      samples as a table a screen reader reaches, and the runners' list.
    - Every step of criterion 1's session on a course can be done by
      keyboard: a knob answers an arrow key as it answers a drag, and
      cards, the playhead, the seeds, the ladder and Roll are reached and
      worked without a pointer.
    - The visual suite passes with the course page's new baselines, among
      them Open ground at 360, 768 and 1440, The door at 1440 with a curve
      shown and Under fire at 1440, and `docs/evidence/WO-049/README.md`
      lists each new image with what it shows.

    Control: with the deck given a fixed width wider than 360 pixels, the
    first row's case fails at 360.
11. **The design rounds, whatever the operator did (WS-001 rule 25; WS-003
    rule 8).** `docs/evidence/WO-049/design/comparisons.md` records the
    first pair (A the deck beside the field, B a console under it) at
    about 2080 by 1460 and at 360 and every later pair, and the decisions
    file keeps every pick the operator made, round one's included, and how
    the rounds stood at handoff, which is one of these: the operator's
    word that ended them; the operator's word that delayed them; the round
    the operator declined, or the word that ended them without a pick,
    with that round's pair; or, where a pair went unanswered by handoff,
    the first or a later one, that pair and the times it was presented. In
    each case the decisions name the candidate that shipped, the last one
    picked or A where none was, and what was removed: each file only the
    removed candidate used, on which `ls` prints nothing, and the removed
    candidate's layout by its name, for which
    `grep -rn "<name>" libs/features/scene/src` prints nothing.

    Control: run before the removal, the same `ls` and `grep` print the
    candidate's files and its name; the executor keeps that output in
    `controls.json` beside the empty output after it. No program reads the
    record's own entries: the verifier reads the comparisons and the
    decisions against the list above, so this control reaches the removal
    and nothing else.
12. **The gates.** `node scripts/target-gate.mjs WO-049 --review` records a
    passing row for every declared command with no tracked-byte mutation,
    `package.json`'s `dependencies` keys equal the base's, and
    `npm run test:docs` passes in the launchpad order worktree; the
    Preflight line ran before the first full gate.

    Control: each planted fault of criteria 2 to 10 fails a command the
    gate declares, as `controls.json` records, and with a line planted
    inside `dependencies` the profile's dependency check shows it. That
    the row holds every declared command is the launchpad's own check: a
    review reading refuses a row that leaves one out (`targetGateEvidence`
    in `scripts/lib/target-gate.mjs`), which the launchpad's suite tests,
    and this order plants no fault in the launchpad's records.

**Evidence gate:** the gate rows, `docs/evidence/WO-049/README.md`,
`controls.json`, `design/`, `perf.md`, `walkthrough.md` and its screenshots,
and `docs/evidence/WO-049/host-qualification.md`.

**Known issues and carry-ins:**

- **What this order does not take from WO-048's close.** Camp's standing
  clump (`FUP-d9c69dd65c9317f9`), a ten-second comparison that can end
  level (`FUP-17945f66c947846f`) and the words on how a compared figure is
  formed (`FUP-91e32608646ce891`) are deferred to the planned item a camp
  that holds. The rounds on how a piece's needs are drawn stay WO-048's
  (`FUP-190f42fc6cee0a9e`). This order changes no line of Camp, of Compare
  or of `needs-painter.ts`.
- **WO-047's three open follow-ups stay WO-047's.** The delayed rounds on
  where the shelf and the layer switches sit (`FUP-53b1e09874d73d98`), the
  field height the two disclosures take when open
  (`FUP-2e5992b92947a5bf`) and a number's box hiding a standing piece
  (`FUP-e7ae5330e0c32ade`). They are about the free-play page, which this
  order leaves as it is; the course page is a layout of its own and its
  rounds are this order's.
- **A worker whose entry lies in a library.** The Angular guide sets a
  worker up in an application. Where the application builder does not
  bundle a worker whose entry lies in the scene's library, the entry moves
  into `apps/dotln/src` and the app's route provides the runner through
  the feature's token. The executor settles which under its own authority
  and records it; criterion 5's seventh row holds either way.
- **Unit tests have no worker.** Vitest's page has none, so every spec
  provides the inline runner, and only the e2e cases meet the worker.
- **The marks are the executor's to set.** The pass's figures were taken
  with a scatter local to its probes and will not be the built engine's to
  the last digit. Criterion 4 holds the marks to relations, not to the
  pass's numbers, and the executor's search sets them.
- **The ladder's spec is slow for a unit test.** Its rows run some hundreds
  of attempts. The executor keeps it inside `npx nx test scene`, records
  the time it adds, and may cut the number of seeds a row judges only
  where the row's words allow it.
- **Verification's named step (WO-024-D031).** Once `verification-result
  pass` is recorded, the verifier's session writes the draft's body from the
  Objective, with no launchpad identifier in it, which the publish helper
  refuses in a target's pull request, to
  `docs/evidence/WO-049/draft-body.md`, opens the draft from the launchpad
  root with `node scripts/worktree.mjs publish WO-049
  --target-worktree --draft --branch feat/scene-a-figure-to-beat --title
  ":sparkles: Open the scene on courses with a figure to beat, a deck of
  knobs that answers while it is dragged, a best to race and courses rolled
  from a seed" --body-file docs/evidence/WO-049/draft-body.md` and files
  `docs/evidence/WO-049/preview-pr.json` before it ends; the kit admits the
  draft form only in that phase. The session opens the draft itself and
  asks nobody, and runs the helper in exactly that spelling, with no `cd`
  before it and no pipe or redirect after it (the operator record's The
  draft at verification). The draft and its workflow runs are a
  final-review obligation and never a criterion.
- **The record a phase ends with.** From starter v1.14.0 each phase files a
  `PhaseResult` record beside its report. A criterion recorded unmet names
  its class in that entry's `evidence`, since the record refuses a `class`
  field.
- **The orders that follow in the scene's files.** WO-045 (the inspector's
  study link, two engine exports and the search trace), WO-035 (the rail's,
  inspector's and log's text through the translator) and WO-018 (The Twenty
  as a built toy, whose page links to The Twenty's address) are sequenced
  after this order and integrate the target's `main` by their own first
  steps. WO-040 and the research batches run beside it and touch nothing in
  the scene; after one of them merges, this order integrates the target's
  `main`, keeps both sets of English messages and runs
  `node --test tools/i18n-copies.test.mjs` before it lands.
- **What comes after it in WS-003.** The layers of the workstream's layout
  each add courses, knobs and, where they have one, a part of the figure:
  more kinds of rolled course, the landscape of two knobs, sides and
  bouts, a camp course, squads on a course. A pass files the next one when
  this order is released, the one the operator's play picks.
- **Beside other orders on one host.** Playwright serves the app on 4200
  and Storybook on 6006 and reuses no server, so a browser run waits for a
  sibling order's to end and is run again when a port was taken; a failure
  to bind a port is no finding about this order.
- **Baselines are macOS pixels.** The scene's baselines are tracked for
  darwin and CI reads them on macOS; a session on another system records
  that it generated none and leaves step 20 to a session on macOS before
  handoff.
- **Outside the gate, the tools project's unit tests run at one worker.**
  The host guard stops a command at its memory budget with exit 1 and no
  output (`FOR-CORE.md`, 2026-11-15); a silent exit 1 is read in the
  incident log before the command is run again.
- **The bound.** This instance's dispatch bound advises and refuses
  nothing. The executor states what the order needs once (step 1); an
  acceptance the operator gives for the run as long as it needs is recorded
  for both metrics.
- This order activates only on a launchpad whose starter carries core
  WO-221's `--draft` form. Before `target-records`, the final reviewer
  commits the order's records on the order branch (the profile's publish
  route, step 3). `Target release classification: minor` and `Target
  release notes: reviewed` are set under WO-012's declared policy.

**Non-goals:** sides, teams, a target a piece chooses, sight, a fight with
an end and a result, and runners that shoot back; a card for part of the
group, and an objective for each squad; minds, props and Camp on a course,
and any change to Camp, to its pin or to how a prop is waited at; any
change to Compare, to its window or to its words; any change to the
free-play page, its rail, its inspector, its strip, its shelf or its
layout; speed, step back or a scrubber in free play; any change to a file
of the engine a run passes through; a new kind of step, a new rail tool or
a typed catalog row; a second generator of rolled courses, a seed of the
day, a set-up shared as a code or carried in the address; a map of two
knobs at once, and a tool that searches a course by itself; a course drawn
by the operator; sound; a tutorial beyond each course's two lines; hotkeys
beyond the platform's own on its controls and undo; a study, and the
inspector's link to one (WO-045); the catalog's mined text through the
translator (WO-035); Babylon.js; any runtime dependency; any change to The
Twenty's roster or schema.

**Operator-review assumptions:** the operator

- accepts that the app's root and `/scene` open on the ladder's next
  course, and that The Twenty and the demos are one link away at their own
  addresses, The Twenty's being `/scene?scene=the-twenty`;
- accepts courses with a figure as the core, ahead of a contest of two
  sides, which is the first large layer planned on it, and ahead of Camp's
  repair;
- accepts the figure as seconds, plus one for each touch, plus five for
  each piece down, lower being better, as a mean over a course's five
  starts, with no figure where the group does not arrive on every start;
- accepts a hand that grows by a few tools a course, with all sixteen of
  the ladder's on Under fire and on a rolled course;
- accepts three marks a course: to beat the house, and two the executor
  sets from its own search inside criterion 4's relations, each with a
  proof that is kept in the file and not shown;
- accepts that this order is the core and six courses with rolled ones
  after them, and that the hours they asked for are the workstream's
  outcome, reached as layers land on this loop;
- judges the first pair and ends, delays or declines the rounds in their
  own words, or says nothing and finds A shipped with the rounds carried;
- reads the one draft pull request before final review, which the final
  publish reuses.
