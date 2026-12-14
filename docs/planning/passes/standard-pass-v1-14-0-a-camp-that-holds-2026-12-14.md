# standard pass v1 14 0 a camp that holds — 2026-12-14

## Dispatch and capture

The operator asked on 2026-12-14 for a standard planning pass and the latest starter, and pasted a message a core session had written; later that day they said the update branch was merged. The pass then filed a repair of Camp as the scene's next order and committed it. While its reviews were starting, the operator gave two directions that moved the pass's subject: the scene is to hold hours of play at its knobs, and it is to start from a core that is engaging by itself, with features layered on it. The pass stopped the reviews and did the work again in the same pass: it re-cut the scene's workstream around a core and rewrote the order as that core. This document keeps the name its branch gave it, since the kit derives the path from the branch; its subject is the core, and the Camp repair it first filed is kept below as a planned item's design.

The four messages are in ignored intake under `docs/intake/notes/`:

| Capture | SHA-256 | Received | What it says |
| --- | --- | --- | --- |
| `planning-2026-12-14-upstream-core-message.md` | `c09fe958554d81b757d3344b9b8ba208322ae6ca4ecd6a54c6cf2063aff68b2d` | 2026-12-14T05:40:02Z, the dispatch's start in the session's readback | a standard planning pass, the latest upstream release taken first, and a message from core |
| `planning-2026-12-14-update-merged.md` | `b5adbb1d5c908b3976ac4d1da40418e428336d4df6684af3b6e49fd6f6b020cd` | 2026-12-14T06:43:16Z | the update branch is merged |
| `planning-2026-12-14-hours-of-play.md` | `c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a` | 2026-12-14T07:32:27Z | read the operator's messages from WO-048's run, those sent as thoughts running behind the work, and apply them to these updates too; by the operator's judgment that order took about a tenth of the advice; as the scenes stand the operator cannot picture more than 30 to 60 seconds with their knobs, and the number they want is five to six hours |
| `planning-2026-12-14-engaging-core-first.md` | `308a7d851b68005ec377d9f10b11227932ab1aef16270ea52bc741cb214316b1` | 2026-12-14T07:33:14Z | take World of Warcraft as the example: start from a core, a foundation, that is engaging by itself, and then layer features on top of it |

The last two captures hold the messages' bytes, so each file's SHA-256 is the digest the session journal records for its row. The messages they point to are two captures from WO-048's run, read again by this pass: `wo048-execution-muse.md`, SHA-256 `a38cf4196085faa7b55f13fdc416c5d2e235246f131ab3425dce8fb1ed6bcf82`, and `wo048-execution-code.md`, SHA-256 `45d68ec8687c6d9f0d77b9df6991bc6b79dc2d3b47267dad453c1712782a4a61`.

The block the core session wrote is kept whole in the ignored local planning lane as `docs/control/local/plan/core-message-2026-12-14.md`, SHA-256 `3fcec4800f5c20573ec808a863ca82fe746bc7bff1db30370fe7a8c946f1a928`. It is a core session's text and no direction of the operator's, and this document paraphrases it.

The instance began on clean `main` at `16c8775c` with WO-048 closed and no order active. No order was activated by the pass.

## Readings

### The starter update (D1)

**D1.** The pass took starter v1.14.0 before it opened its branch, on the operator's request in the dispatch. The update went up as pull request #88 from `chore/starter-v1-14-0` (the merge of the starter's `be4ca9dd` and one commit of regenerated surfaces), the operator merged it at 2026-12-14T06:43:14Z as `c58b0322`, and the session finished it on `main` with `update --finish` under the dispatch's capture. The preview had replaced 78 kit files, added 3, removed none and refused none. Kit verification reads 1,134 files at core's `cc3c6fe4`, and the harness check 37 generated surfaces. Reversal: none is needed; a later release replaces it the same way.

The release carries core's WO-301. Each phase now ends with a `PhaseResult` record beside its Markdown report: `handoff-<n>.json`, `VER-NNN.json` and `FINAL-NNN.json`. The record refuses a `class` field on an unmet criterion, so the class is named in the entry's `evidence` (product 07, the handoff record; `scripts/lib/phase-result.mjs`). The target filing copies the two judgment records byte for byte beside the reports, with no footer (`scripts/lib/target-records.mjs`). A blocking finding without a ground or a reproduction meets a new stop, `finding-ground`, which an exported instance answers with one advisory. Three texts of this instance named the older forms and are changed: the profile's publish route (its third step), WO-045's seventh step, and WO-049's carry-ins, which state the rule for a new order.

### Core's message

Core's planning pass of 2026-12-13 read this instance's `FOR-CORE.md` and answered by entry, counted by position. It filed three as one core order, WO-348: the rerun flag the target gate refuses (the third entry), a review recorded without naming the target (the tenth) and the host scratchpad grant's path (the thirteenth). It answered two by a sentence it changed in its own guide on 2026-12-13: how work runs on a separate track's members (the fourteenth), and where a criterion's text ends (the sixteenth), whose advisory it declined. It read six and filed none: the fifth, sixth, seventh, ninth, fifteenth and seventeenth. It says nothing below blocks this instance's next order.

The pass read each answer against the kit it had just taken. v1.14.0 predates all of them: the executor's root still names the flag, a target order's review still binds the launchpad where no target is named, the scratchpad grant still builds the older path (five workers of this pass were refused a write there and wrote to the session scratch, and the pass's own session was refused one later), and the two sentences are not in the guide this instance holds. So no entry's `answered` changes: the field takes the version of a taken release that answered the entry, and none has. The entries core declined keep `null` for the same reason. The two entries WO-048's final review added, on the wrapped draft publish and on the final-review briefing, were written after core's pass and are unanswered. This document holds no block for core, and the pass appends no entry of its own: nothing the kit did in this pass went wrong that the file does not already hold.

### The closed order

WO-048 closed on 2026-12-14: DotLn-Angular #23 merged at `220a2487` and `DotLn Angular v0.16.0` was published from it. It passed its first verification with twelve of twelve criteria and its first final review. Its implementation took 2 h 29 min against the 3 to 6 hours estimated. `plan failures` since the last pass shows no failed judgment, one correction (WO-048-D017, the verifier's stop to ask approval for the draft), one escape and one finding of new scope at final review, fourteen interventions, one host denial and two long phases. `plan conditions` reads no numeric reopening condition as holding.

The escape was the pass's first subject. The final review judged the use criterion met on its own session and then left Camp playing: inside a minute it settles into a standing clump at the windbreak's ends with its needs at the ceiling (WO-048-D019). The same review found that a ten-second comparison of two rules can end level (D020), and the verification that the page does not say how the compared figure is formed (D015).

### The scene as it stands

Two workers read the engine and the scene feature at `220a248`, and the pass then ran the engine alone, outside any test runner, with eight read-only probes kept in session scratch. The run reproduces the 61 hashes of Camp's pin, so it is the run the page makes.

The released Camp was left for 18,000 ticks under Simple selection, the rule it opens with. Over those five minutes none of its 290 uses begins inside the reach the page draws: the median distance at which a use begins is 9.5 field units at the cookfire against a drawn reach of 4, 14.9 at a bunk against 2.5, 8.5 at the bench against 3 and 7.3 at the dartboard against 3. Pieces waiting for a bunk stand a median 16 units from it. From the second minute the four needs have mean levels of 90, 88, 99 and 90 of 100 and spend 66%, 53%, 95% and 60% of piece-time at the ceiling, the bench begins between one and three uses a minute, and standing pieces spend 22,634 piece-ticks within six units of the windbreak's ends. No two pieces touch in the engine's count at any tick, so what the final review saw as overlap is the drawn figures.

The cause is in four places of `mind.ts` and `simulation.ts`. An arrival is admitted inside the kind's reach widened by the square root of the crowd bound for the prop, and twice that for a piece held up. An arrived piece is given no steering and stands where it stopped. A use starts for the first waiting pieces wherever they stand. An errand ends where its use ended unless an objective drives the piece. The camp's rates then ask each piece to be using a prop for about 105% of its time before it has walked anywhere (a need at rate r under a relief R is held level by use during r/R of the time, and the four shares with the bunk's and the dartboard's costs sum to 1.05), and two one-place bunks relieve at most half the rest twelve pieces build up.

With the rates lowered to 3, 1.5, 2 and 2 points a second and nothing else changed, the same engine under Simple selection gives mean levels of 57 to 71, between 0% and 17% of piece-time at the ceiling and 17 to 25 uses of each kind a minute, and the three rules leave mean discontentment of 1.95, 1.88 and 1.22. Lower still, at 2.5, 1.2, 1.6 and 1.6, the rules no longer differ: 0.82, 0.82 and 0.84. So the rules stay apart only while something in the camp is short, and the standing is a separate fault that no rate repairs: at the lowered rates every one of 421 uses still begins outside the drawn reach, and pieces wait for a bunk a median 14 units from it.

A third reading decided Camp's starting values. At 3, 1.5, 2 and 2 with the press level at 45 a piece is on no errand for 0.2% of its time and no such spell lasts two seconds: some need always presses. A grid of ten settings showed the trade: the more time pieces have to themselves, the less the rules differ. At 2, 1.7, 1.2 and 1.2 with the press level at 70 the released engine gives mean levels of 55 to 61, at most 3% of piece-time at the ceiling, 12 to 21 uses of each kind a minute, 8% of piece-time on no errand in spells of which 25 last four seconds or more, among all twelve pieces, and Timing 22% below Simple selection in mean discontentment; over twenty forks Timing's sixty-second mean is lower in all twenty, by 0.20 at the least. At 1.5, 1.6, 1 and 1 with the press at 70 the spells are longer and Timing's lead falls to 10%.

The comparison was run as the page builds it. With Overall utility given to all twelve at each of twenty ticks between 600 and 14,400, the after figure is lower in 9 of the twenty over the page's 600 frames, in 19 over 1,800 and in all twenty over 3,600. Timing's is lower in all twenty at every window. At rates of 3, 1.5, 2 and 2 the last sample favours Overall utility in 9 of twenty over 3,600 frames while the mean over the window favours it in 19, which is why the planned item's compared figure is the mean. The shelf's line for Camp tells the operator to try Overall utility and compare.

### The open orders against the released scene

Three workers read the ten sequenced orders and the four research orders against the target at `220a248` and against the kit as updated. No step of any order collides with what WO-048 changed: where an order edits a file WO-048 touched, WO-048 added to it. What they found stale is in the table of amendments below. WO-017 and the research orders WO-029, WO-030 and WO-032 needed nothing.

### The operator's directions, and what was read for them

The two directions are in the table above. The pass read them as three things. The measure of the scene is hours at its knobs, where it holds for under a minute. The order of work is a core first and layers after it. And the questions the operator ran behind WO-048's work are requirements of a design, to be answered in it. The first reading rests on the operator's own figures, the second on their example, and the third on their judgment that an order which answered the questions once, at its end, took about a tenth of them.

The questions are nine. Is it cool? Can it be added to or updated later? What unplanned interactions could occur? Can procedural generation apply? What emergent behaviour is possible? How does it integrate with future and past updates? Is it cool and not hollow, and worth the time spent with it? Is it antifragile on more than one level? Is the code beautiful? WO-048 gave them to its executor as one addition to make before the walkthrough, and so did the order this pass first filed. Both put the questions after the design; the operator's direction puts them in it.

Three more workers then read for the core. One read the engine's fight and every knob on the rail. It found that the fight is wired by hand and nothing reacts to it: there is no side, no target a piece chooses, no retargeting, no behaviour that reads health or fire, no end and no result. It also found which knobs are inert or duplicates: Moving targets and The firing solution, two of the path cost tools wholly and three in their layer parameters, Dijkstra's algorithm and A\* in the route they return, and Scalable formations and Formation pattern interface. One read the page's play loop: a knob acts on release as a step that can never be undone, time runs only at real time, no instrument states an aim, and The Twenty opens standing still in about a fifth of the screen. One read what is written about play that holds, from primary sources where it could reach them, and set out why a toy of knobs stops holding inside a minute: no goal and so no sign of getting better; a knob's effect buried in the noise of one slow run; nothing a run produced counting later; knobs with no trade-off; a pattern learned at once with nothing after it; and the interesting part hidden in state the player cannot see. It named five candidate cores and ranked a contest of two doctrines first and puzzles with a goal and several metrics second, each answered over paired seeds with overlaid trails and never by one run in real time.

### The loop on the released engine

The pass then measured a loop before it chose one. Read-only probe scripts, ten before the order was written and twenty-six by the pass's end, ran the released engine alone at `220a248`, each under the bounded wrapper through the runtime's type stripping. An attempt is twenty pieces run from tick 0 until the group is there or a limit of 2,400 ticks passes. Its figure is the seconds, plus one for each touch between two pieces, plus five for each piece down, and none where the group is never there. A set-up's figure is the mean over five starts, each scattered by up to one field unit by a generator local to the probes. The house is A\*, Arrive, Separation and Collision avoidance at the catalog's defaults.

The pass first took the group to be there when the engine's stopwatch for it stops. The consistency review showed that reading wrong on one course (D12), and the pass measured again under a second one: the stopwatch has stopped and every runner still standing is `arrived` or `formed` in the engine's own frame. Every figure below is under the second reading. A piece the stopwatch times reads `arrived` on the tick it stops, so the two readings part only where a runner is blocked or follows a formation, and the formation figures below were judged again and agree to the tick. Two needles is the exception, and its paragraph is written from the second measurement.

**Speed.** 12,635 attempts took 474.8 seconds in one thread, 38 milliseconds an attempt.

**One start is noise, and a few are a reading.** On one layout the figure across Separation's weight jumps by a second or more from one step of the knob to the next (17.30, 14.32, 13.90, 13.15, 11.37, 11.62). As a mean of eight scattered layouts it falls smoothly (15.88, 13.63, 13.14, 12.30, 12.05, 11.62), with a spread of 0.4 to 2.5 across the layouts.

**Every knob of the house's cards has a cliff or a valley.** On open ground, twenty scattered pieces sent to the centre, the house's figure is 12.69. Across seventeen values of each knob, the other cards as the house has them:

| Knob | What the figure does across its range |
| --- | --- |
| Separation, weight 0 to 5 | none below about 0.9; 14.00 at 0.94; lowest, 8.65, at 2.5; 10.55 at 5 |
| Separation, threshold 0.5 to 10 | none up to about 2.3; 18.02 at 2.9; between 8.3 and 9.2 from 5.8 up |
| Collision avoidance, weight 0 to 5 | 49.08 at 0, with 44 touches; lowest, 10.99, at 1.25; 16.75 at 5 |
| Arrive, weight 0 to 5 | none at 0; 11.62 at 0.63; none from about 1.6 up |
| Arrive, slow radius 1 to 50 | none up to about 7; 13.72 at 10; lowest, 7.29, near 35 |
| Arrive, target radius 0 to 10 | none at 0; 15.47 at 0.63; lowest, 7.62, at 7.5 |
| Arrive, time to target 0.05 to 2 | none below about 0.2; lowest, 10.38, at 0.29; 23.21 at 2 |

On a course with a door eight units wide the same knobs have the same kinds of shape with other numbers: Separation's weight has no figure below about 0.9 and is lowest, 11.05, at 2.5; Collision avoidance's weight gives 46.20 at 0, 13.91 at 1.25 and 21.15 at 5.

**There is room to find, and the tools matter.** A seeded random search of 120 set-ups for each family of tools found these, each the best of its family:

| Course | The house | Its own cards, tuned | With a path tool | A formation |
| --- | --- | --- | --- | --- |
| open ground | 12.69 | 7.59 | 5.10 | 7.90 |
| a door 8 wide | 17.74 | 10.15 | 8.24 | 30.71 |
| a door 5 wide | 27.04 | 12.90 | 10.63 | 30.71 |
| a needle 3 wide | none arrives | none arrives | none arrives | 29.11, a column |
| a slalom of two walls | 23.72 | 14.55 | 11.82 | none arrives |
| two doors | 17.48 | 12.12 | 8.62 | none arrives |
| a dog-leg | 21.05 | 15.39 | 12.57 | none arrives |

**No set-up is best everywhere.** The four tuned set-ups, each judged on all four courses, are each the best on their own course, but for two doors' own, which the door's beats there (11.81 against 12.12). With a path tool the search's bests are not optima: the one found for open ground beats the door's own on the door (8.11 against 8.24) and two doors' own there (8.41 against 8.62), and is 15% behind the slalom's on the slalom (13.65 against 11.82).

**The route tool is what stops the house on two needles, and when a card starts is a knob.** Two needles is two walls, each with a door three wide. A\* plans over tiles 2.5 wide and crosses a wall only along a row of tile centres that a piece's body clears (`tileGraph` in `graph.ts`). A door three wide at y 38.5 to 41.5 holds no such row, so with A\* in the set-up every runner's route is blocked, whatever the other cards are set to and with any path tool added; doors of five and more leave the house a figure. As the pass re-drew the course, with walls at x 40 and x 72, the point at (98, 40) and a limit of 3,000 ticks, the house's other three cards arrive without A\* at 36.62, and at 27.54 tuned. A column given after A\* takes the pieces off their routes and arrives at 35.21, and at 32.45 tuned. A wedge and a line do not arrive, and a fixed formation did not in anything tried.

With the house's cards and a column, Seek as one more card gives 153.48 started at second 0, 54.06 at second 4, 33.75 at second 8 and 38.55 at second 14. At the seventeen starts a curve under that knob samples across the course's fifty seconds, it gives 153.48 at once, 42.36 at second 3, 33.77 at 6.5, 34.14 at 9.5, 36.55 at 12.5, 36.53 at 15.5 and the column's own 35.21 from second 19 on; second 8 is not among them. A\* as that card leaves no figure when it starts before second 15, for it blocks every runner still short of a needle, and from second 15 to 17.5 it leaves one between 43.71 and 51.01. From second 18 either card changes nothing, since the group is there by then. An earlier sentence of this pass put that edge at second 16, from samples two seconds apart. The best found is a line let go by Seek at second 7 with the house's knobs tuned, at 23.25.

**Under fire a set-up decides who is left.** Twelve runners cross between six launchers, three north of the way and three south, past two walls that screen part of it; each launcher fires at one runner, and a shot hits whichever piece it meets. These figures are means over six starts. At a damage of 24 and two shots a second the house loses 7.8 of the twelve, for 52.16; with a wander it loses 4.0, with path smoothing 2.5, in a column 4.3 and in a line at a spacing of 2 it loses 1.3, for 15.52. A fixed formation with the route tool taken out loses 3.2, for 30.66, and with it in gives 75.54. At a damage of 12, or at one shot a second, the house loses fewer than two and the best set-ups nobody, which leaves little to decide; at a damage of 34 the house does not arrive on one start of the six.

**Ground nobody drew still leaves room.** Forty courses rolled from seeds, one to three walls with one or two doors four to ten wide, all leave the house a figure over five starts. A tuned set-up beats it on all forty, at a median 52% of its figure, and which of two tuned set-ups is the better changes from roll to roll: one on eighteen of the forty, the other on twenty-two. A door under four and a half units wide can miss the route tool's rows by where it stands, so a roll can leave the house no figure, though none of the forty did.

**Dead cards, and dead knobs.** Of sixteen movement tools added to the house's set-up on the door, every one changes the attempt at some value of a knob but Dijkstra's algorithm. Cost functions changes it only with a travel weight below 1.

The pass then probed every card and knob of the sixteen tools the hands hold, as a judgment over every start. Each of the forty-one parameters the catalog types for them was set to five values across its range, or to each value where it has fewer, with its tool in the house's set-up on the course that brings it in, a formation's own knobs with its pattern a column. Forty change the judgment there, a change between a figure and none counted and a change no figure shows not. The last, Priority steering's separation priority, orders three groups and moves nothing while the other two stand at their defaults; on two doors it moves the figure from 11.83 to 13.23 once the card's avoidance priority is 2. Each of the sixteen tools is alive by the order's own method, thirteen at the catalog's defaults and three at one end of one knob, and Dijkstra's algorithm, tried the same way, is not. An earlier count in this pass, forty-one of forty-one on one start, had counted changes that no figure showed.

The final reviews then asked what the workstream's rule asks, whether a card or a knob is without effect on a course that offers it, and the pass measured that too. A hand holds its course's tools and those of the courses before it, so the six hands offer sixty-six cards and 167 knobs. Each was judged over every start of its own course, in set-ups made of that course's hand at values the deck can give. All are alive. Sixty-two cards and 153 knobs showed it with one knob moved at a time, fifty of the cards at the catalog's defaults. The other four cards and fourteen knobs need a second thing moved. Priority steering's separation priority needs the card's avoidance or seek priority off its default, on each of the four courses that offer it. On under fire three knobs of Obstacle and wall avoidance need its look-ahead raised, and its avoid distance a whisker angle of 60 as well. On two needles A\* and the three path tools have a figure only as late cards, after the house's other three cards and a column: A\* from second 15 gives 46.84 against the column's 35.21, its heuristic moves that, and each path tool beside it moves it again. On the first twelve courses rolled, fourteen of the sixteen tools change the house's judgment at the catalog's defaults on every one, and Arrive and Path following wait on a knob there as on the ladder.

**The stopwatch can start again, and can stop with runners left behind.** The engine restarts its stopwatch when a later step first sends a piece to the point (`restartForNewDrivers` in `interpreter.ts`). With Arrive and A\* given from five seconds and nothing driving a piece before, it reads 12.1 seconds on a start that took 17.1 from tick 0. An attempt's seconds are therefore counted from its first tick.

The stopwatch times only the pieces heading for the point. A piece whose route is blocked and the followers of a fixed formation are left out (`objectiveDrivers` in `path-following.ts`). On two needles as the pass first drew them, with walls at x 44 and x 80 and the point at (108, 40), a column given A\* again at second 10 stopped it with two runners at the point and eighteen blocked short of the second needle, for 31.65 where the column alone read 41.66. That column's own stop left four runners short of slots which, by the column's length, lay past the field's edge. On one wall with a door three wide the same card from second 8 stops it with seven runners arrived and thirteen blocked. On open ground the house with a fixed formation stops it with sixteen followers still on their way, at 131.79 against 141.98 once they are formed.

**A recording is heavy to hand over whole.** A whole attempt's frames, put through the runtime's own serializer as a message between threads would be, weigh 4.6 to 15.4 megabytes and take 19 to 84 milliseconds to read back in one piece. One frame weighs 5 to 390 kilobytes.

## Orders filed and amended

### The first filing, and what became of it (D2)

**D2.** The pass first filed WO-049 as a repair of Camp, committed as `b920a07c`: props with a ground, spots and a line, pieces that walk up when called and come away to their own places, Camp held to rows over five minutes, and a comparison that says what a rule did. WS-003's layout left the next item to the operator's play, no pick had been given, and the pass chose the repair because the next planned items stood on where a piece waits and returns. The operator's directions arrived before any review had reported and before any session had activated the order. They are a pick, and they pick something else: the repair deepens actors on a page whose loop holds for under a minute. So the pass rewrote the order under the same identifier, which no record outside this branch names, and kept the repair as a planned layer with its design and measurements ([Design kept](#design-kept-a-camp-that-holds)). Reversal: the operator names Camp's repair ahead of the layers, and a pass files it from the kept design.

### WS-003 re-cut around a core (D3)

**D3.** The workstream's outcome is now hours at the knobs, by the operator's measure. Three rules are added. Rule 10: the core comes first, and a later member deepens its loop or adds a layer that arrives with a course, its knobs and, where it has one, a part of the figure. Rule 11: a member's Objective says what the operator is still doing with the knobs after the first minute, and its criteria hold what it adds to rows that show there is something to find. Rule 12: the nine questions are answered in every member's Design, each with its mechanism and, where a behaviour is claimed, a criterion row. The first sentence of each rule is the operator's direction; what a layer arrives with, and the rows, are the pass's method for holding an order to it.

The layout is re-cut into a base (WO-047 and WO-048, released), the core (WO-049), layers on the loop, actor depth and a game. The layers are courses without end, the landscape of two knobs, sides and bouts, a camp that holds as a camp course, and squads on a course. The items the 2026-12-13 pass kept (orders, scent, talk and care, targets and threats, ground that matters, minds, cover and tactics, formations) are actor depth, and each now arrives as courses. Reversal: the operator's word on the order of work.

### WO-049, a figure to beat (D4 to D10)

**D4. The core is a course with a figure to beat, answered while the knob turns.** Five candidates were weighed: a laboratory of what-ifs with no goal, a contest of two doctrines, a colony whose story is watched, one unit under direct control, and courses with a goal and several costs. The research ranked the contest first and the courses second. The pass chose the courses, with the laboratory's instant answer as how every figure is read and rolled courses as their supply, for three reasons. Their landscape could be measured on the released engine, and it was found rich in the ways the reading says matter: a goal, trade-offs inside every knob, different winners on different ground, and a second kind of decision in when a card starts. A contest needs sides, a chosen target, a reaction to fire, an end and a result, none of which the engine has, so its landscape is unknown and its first order would be machinery with the play arriving later. And a contest reuses everything the courses build: the attempt, the figure over seeds, the curve, the paths and the ghost. It is the first large layer in the layout.

The research also said that if the operator's example is meant literally, a core that is the moment-to-moment act of playing one character, then direct control is the faithful candidate. The pass read the example as about the order of work, since the operator's measure the minute before was time at the knobs. That reading is an assumption. Reversal: the operator names another core, the contest or direct control, and a pass files it; reopen also when the operator plays the core and finds the knobs are not where they want to play.

**D5. The engine's files do not change, and attempts run off the page's thread.** An attempt, a course's start and a rolled course are three new modules over the run as it stands, so every released composition and pin replays as it did and the row that shows it is a diff. The scatter of a start is applied to the scene before a run exists, not as a step, so no interpreter and no hash changes. A figure over five starts costs about a fifth of a second in one thread, so the page asks a runner behind a port: workers in the app, an inline one in specs and stories. The page simulates nothing of a course, which also makes time a slider: play, a hold and a scrub in either direction are each the frame at a tick. Reversal: a measured figure time in the browser that a worker does not help, which the order's performance record states.

**D6. The figure.** Seconds from the attempt's first tick, plus one for each touch, plus five for each piece down, as a mean over a course's five scattered starts, and none unless the group is there on every start: the stopwatch stopped and every standing runner arrived or formed (D12). One number so that there is one thing to beat; three parts so that speed, crowding and losses trade against each other, and the board always shows them; a mean over starts because one start is noise; none on a miss because a set-up that fails one start in five should not look good. The costs are a course's own numbers. Reversal: the operator's play finds the costs unfair or the number opaque, and a pass moves them.

**D7. The ladder, the hands and the marks.** Six courses, each a lesson the engine can teach: open ground (the knobs of four cards), the door (a jam), two doors (a choice of way), the slalom (turns), two needles (a route tool that fails, a formation, and when to let it go), under fire (who is left). A hand grows by a few tools a course and holds sixteen on the last, since thirty-seven names at once are what a first visit meets today. Each course has three marks: to beat the house, and two set in the ladder's file with the set-up that proves each. The executor finds the proofs with the engine as built and sets the marks from them, inside relations the ladder's criterion holds; the pass's own figures are where it starts. Every course is open from the first visit. Reversal: the operator's play shows a hand reads as a fence, and a pass opens the hands.

**D8. Rolled courses belong in the core.** A ladder of six is finite. A course rolled from a seed, with the house's figure to beat, is the pass's answer to the question on procedure and the cheapest supply of new ground: forty rolls all left room under the house. It is one pure function and a button, and it uses nothing the ladder does not build. Reversal: none expected; more generators are a layer.

**D9. Where the app lands, and free play.** The root and `/scene` open the ladder's course last open, the first on a first visit, because the core should be what the app opens on. As first written they opened the next course not yet beaten, which rested on stored marks (D12). The Twenty and the three demos keep their page untouched and are one link away; The Twenty's address becomes `/scene?scene=the-twenty`, which the page already honours. The free-play page gains nothing, so its twelve baselines are this order's control, and the app menu's Scene link is the way back to the courses. Reversal: the operator wants free play first, and the landing moves by one route.

**D10. The design walk, and what it changed.** Before the reviews the pass walked each step of the Objective's session through the Design's rules and the target's code, as the last pass's cost account asked. It changed nine things.

1. An attempt's seconds are counted from its first tick, since the engine's stopwatch can restart (measured above).
2. A new card starts at second 0. Starting at the playhead's second, as first written, a card added after watching an attempt would start after the group had arrived and change nothing.
3. The first mark is to beat the house. As first written a best equal to the house's figure earned it, so an edit that changed nothing would have.
4. Under fire's second mark is proved within its hand. The house's own cards re-tuned gave 47.54 against 52.16 in the one such set-up measured, too little to hold a mark to.
5. Two needles' session and its row were measured as a player would do it, with the house's cards, a column and A\* given again, and the row's figures came from that. The consistency review showed that measurement wrong, and D12 replaced the course's drawing, its session and its rows.
6. The first course's first drag was measured, so that what the Objective says of the curve under Separation's weight is what the page will show.
7. `/scene` keeps its address and the course page keeps the sub-app's heading: two cases outside the scene's specs land on `/scene` (`sub-apps.spec.ts` and `catalog.spec.ts`) and hold as written, and the order's row says which three things change in the scene's own specs.
8. The set-up last on each course's deck is kept, so a course survives a visit to another page as free play does.
9. The ghost's frames are handed over once: the canvas indexes its ghost by frame number and stands it where it finished.

**D11. What the first review round changed.** The design and criteria reviews read the order as D4 to D10 left it, and the consistency review read the whole subject ([Validation](#validation)). Each finding was read against the target's code or the kit before anything changed. They come to ten changes of the order's design. D12 changed four of them again: the fourth, the fifth, the seventh and the tenth's worker row.

1. *One file for the ladder.* `scene-courses.json` holds the six courses in their order and the roll's template, under one schema. The checker validates it, the provider bundles it and the page lists it. As first written a course was a file, with the checker's list and the provider's imports beside the files: three things to keep in step, as the released checker and provider already keep the demos' list twice.
2. *A card is a step without its selection.* It carries the kind the catalog gives its tool, so the engine's new modules run a card with no catalog at hand. The workspace's dependency rule keeps the catalog from the engine's library (WS-001 rule 15), and `rolledCourse` takes its template as an argument for the same reason.
3. *A goal is an entry of a table.* It says when an attempt is over and what its figure is made of, and this order has one, to reach the point. As first written the attempt owned both, so a camp held for a window or a bout fought to an end would have rewritten the attempt. Each is now one more entry, and a row runs a goal the spec gives.
4. *The runner's work is an attempt, and its order is fixed.* Every reply says which course, set-up, seed and tick it answers. The shown seed's attempt is always answered and a newer preview replaces only a waiting one. A committed edit's judgment runs to its last seed once begun, no preview replaces it while it waits, and only a newer commit does, so a held key leaves one running and one waiting. A curve or a frame question gets every second attempt. As first written a newer question replaced an older one whole, so a steady drag on one worker could leave the page with no answer and the curve with none.
5. *Only a committed edit's own judgment becomes a best.* As first written the figure on the page could be kept, which under a drag is a preview for another value.
6. *The playhead is a tick on the course's clock.* It keeps its tick when a new attempt ends sooner: the field shows that attempt's last frame and the transport marks where it ended. As first written a held playhead could ask for a frame a shorter attempt never had.
7. *A best carries its course's stamp.* One with another stamp counts for nothing until its course is opened, and every stored best is judged again on opening before anything is compared with it. The ladder's file records each figure and its spec holds each to the engine's, so the file pins the engine on its courses. As first written the landing and the marks read stored figures that a changed course or engine could have made untrue.
8. *One source loads the rail's tools.* The scene facade's load moves to a source both pages read, and the facade's spec keeps every case, since it builds the facade through the test kit's providers (read at `220a248`). WO-035 then registers the catalog's text in one place. It takes WO-049 as a hard dependency, checks at its start that the course page is in its base, and gains a row for a first visit to a course with a title missing.
9. *A rolled course says so when its house has no figure.* Its title names its seed from a message, and the store keeps the twenty most recent rolls, each roll's deck and best in one record.
10. *Rows for what could have passed wrongly.* A proof is held to its course's hand and to values its control can be set to. Each proof earns its own mark, and the second's does not earn the third. No knob is dead, which the pass then measured (above). Each diff of a directory has a listing of untracked files beside it. The worker row reads the runner's name from the page, and not only the browser's list of workers. A rolled house is judged over every start, and two rolls differ in their walls and doors, not merely as text.

One finding was answered without the change it asked for. The criteria review asked that each control stand in its criterion's first block, since the kit binds a criterion's text up to its first blank line. The pass kept the form. The kit's reader says a later paragraph is commentary and not the criterion, product 14 puts a control's output in the handoff, and WO-047 and WO-048 were verified in this form. What it added is a clause in the gates' criterion: `controls.json` holds both arms of the control of each of criteria 2 to 10, so the bound text now asks for them. Reversal: a verifier that judges a criterion without its control, which a pass answers by moving the controls up in every open order at once.

**D12. What the second review round and the consistency review changed.** The second round's design and criteria reviews read the order as D11 left it. The consistency review's first report was read in full only after D11's commit, which cost a round: its first finding would have changed the design the second round then read. Each finding was read against the target's code, and what a finding or its repair claimed of the engine was measured before the order said it. They come to twelve changes.

1. *The group is there when every standing runner is.* An attempt ended when the engine's stopwatch stopped. The stopwatch leaves out a blocked piece and a fixed formation's followers, so it stopped with runners left behind, and a figure rewarded leaving them (measured above). An attempt is now over on the first tick on which the stopwatch has stopped and every standing runner is `arrived` or `formed` in the engine's frame, and its result counts the runners by what each was doing, so a start without a figure says why. Reversal: the engine gains an instrument that times every runner, and the goal reads that.
2. *Two needles is re-drawn, and its lesson is larger.* Its showpiece figure was the stranded run. Measured again, the course has more to find than it had: the house's own route tool is what fails, taking it out gives a figure, a column gives a better one, and a card's start has a landscape with a cliff at one end. The point moved west so that a column can close up on it inside the field.
3. *Fixed formations comes in on Under fire.* It has no figure on two needles in anything tried, and on Under fire it loses 3.2 where the house loses 7.8. A tool comes into the hands on the first course where it has a figure.
4. *A result is a fact under its key.* An attempt is a function of its course, its set-up and its seed. The page keeps each reply in a ledger under that key and shows, for each thing on it, the fact under the key it wants now; three lanes ask for what is lacking and take turns. D11's rules about which reply is out of date and which request replaces which are gone. The second round found five places where one of them dropped a reply or showed the wrong one, and each rule was a case to get right, where a keyed result is right whenever it arrives.
5. *Every committed set-up is judged, in the order committed.* D11 let a newer commit replace a waiting one, so a set-up the player let go of could go unjudged and could never be the best.
6. *No stamp on a stored best.* What is stored is a claim. A stored set-up is read as a proof is, a best is judged again in every visit before it earns a mark or is compared with anything, and the page says so when its figure has moved. The stamp was a second claim to keep true. `/scene` opens the ladder's course last open, which rests on an id and nothing else.
7. *A knob's value is one the deck can give.* It is the catalog's default or a step of its control, and a default need not be a step: Arrive's slow radius runs from 1 in steps of 0.49, so its default of 10 lies between 9.82 and 10.31 (`stepSize` in `tool-mapper.ts`). A knob shows its number, the curve samples the knob's own values, and its text claims no more than the samples show.
8. *The worker is proved by holding its replies.* The page no longer says which runner it has. The browser case holds every worker's replies inside the worker and shows the figure wait for them, so an inline computation fails it.
9. *Roll offers a course with a figure to beat.* It takes another seed, up to eight, where the house has none. An address may still name any seed, and the page says so where the house has no figure.
10. *The rows read what they claim.* The engine's whole project is inventoried, with a listing of untracked files. No card and no knob is dead as a judgment over every start, by a method the pass ran: sixteen of sixteen tools, and the control fails on Dijkstra's algorithm. The ladder's rows stand in two spec files whose cases each take a timeout, since the scene project's cases have five seconds and the rows run about a thousand attempts.
11. *A seventh course is shown through the route.* The ladder's document reaches the page through a token whose default is the shipped file, and the page's spec gives the route a document of seven entries with the seventh's messages.
12. *Two texts outside the order.* WO-035 routes each named value of a parameter through the translator as a message of its own, with the numbers left as data so a translated unit can never lose a choice, and its fourth criterion gains a served visit that opens a course first. The profile's publish route says that every report the order filed is committed before the filing, a failed verification's with the rest, since the filing reads every one (`targetRecordSources` in `scripts/lib/target-worktrees.mjs`).

**D13. What the final review round changed.** The third design and criteria reviews, and the consistency review's recheck, read the order as D12 left it. The pass acted on their thirty-eight findings and asked for no fourth round. Each round's repairs had drawn new findings of one kind, a wrong candidate that a row would still pass, and the pass judged that a fourth would buy fewer than it cost. What changed after the round is counted in the self-review line below, and the refutation reads the subject it stands in. Each finding was read against the target's code or the kit's first, and two of the changes rest on measurements taken for them. They come to nine changes.

1. *A result is not a drawing.* The memo held a set-up's results and the one frame on the field, and the order promised that an answered set-up was never asked for again. So a set-up whose results a curve had left in the memo, or whose frame a later preview had replaced, had a figure and nothing for the field to draw. A request now says what it wants of an attempt: its result, its result with its drawing, which is the paths and the frame at one tick, or its recording. The memo bounds each on its own and never drops what the page is showing, and the board and the field move to a set-up together.
2. *Play reads the recording, and an edit stops it.* A set-up the deck only shows has one frame, at the tick the playhead had when it was asked for. Under a running clock that frame was out of date when it came, so a knob turned during play showed nothing. An edit made while the attempt plays now stops the play at its tick, as a hand on the playhead does, and play starts and waits by the recording's parts.
3. *What a closed page gives up.* The store writes a course's deck at its commit and a best when its judgment answers, and opening a course commits the stored deck again. A page closed in between gives up only a set-up committed before the last one whose judgment had not answered, which it never showed a whole figure for. The reviews asked for a stored list of waiting commits. It is rejected in the order with its reason: a held arrow key would write it at every step, to guard a window one judgment long. Reopening condition: a best reported lost at a reload, or a course whose judgment takes long enough for a player to meet the window.
4. *The walkthrough reads what the page gives.* A start's curve samples seventeen of its values, and on a course fifty seconds long second 8 is not one of them. The pass measured the curve at its own samples, and the session reads the board at once and at eight seconds, and the curve for its shape.
5. *No card and no knob is dead where it is offered.* The rows had held a card on the course that brings it in and a knob on any one course, where the workstream's rule 11 says where it is offered. Measured on every course that offers each, all sixty-six cards and 167 knobs are alive, eighteen of them only in set-ups a fixed search would be slow to reach. The rows now hold every course, and the spec's table names those set-ups. A rolled course offers the widest hand, and no row holds each card to an effect on a course nobody drew; the order says so. Reopening condition: a card found without effect on a rolled course a player meets.
6. *The worker's row reads the worker's number, and the builds are bound.* The case lets the held replies go with their seconds raised by a known amount and reads them on the board, so a figure computed on the page's thread fails it even where a worker sends the drawing. The reviews asked for the same case against the production build. That needs a second browser configuration, and the registered gate's commands are set outside what a planning pass may write. The order shows instead that the builds cannot differ here: the app gives no runner of its own, and the feature's provider and its runners read no flag of a build. The two builds differ by one replaced environment file and one flag, which the app's `main.ts` and `app.config.ts` alone read, and one asset (`apps/dotln/project.json` at `220a248`); a third command shows that the order changes none of the three in that file. Reopening condition: a file of the course page that must read a build's flag.
7. *A seventh course goes through the feature's own provider.* The page's case stands a copy of the ladder's file in the place of the file the provider imports and gives the route no ladder, so a provider that cut the file short would fail it. The scene's specs already replace modules in this way (`canvas-scene-renderer.spec.ts`). The reviews' fuller form, a seventh course added to the inputs of a scratch build, is not taken: the standing case runs the provider's own code at every gate, the ladder's spec holds every shipped course to its three messages, and the checker's case passes the same copy.
8. *Rows a wrong candidate could still pass.* The board is read at the first miss, with two starts still held. A frame that comes after the one wanted is let go last as well as first, with room in the memo for one drawing. Roll's runner answers one attempt at a time, so a roll whose first start finishes and whose second does not is passed over. The ghost of a best is asked for on a seed chosen under another deck. Two rolls are the same ground by their segments, in whatever order and under whatever shape numbers, and the sweep of forty reads the shipped template. The base's twelve images are held against change, removal and rename, whatever is added beside them; a scratch repository confirmed that the filtered command exits 0 on an addition and 1 on a change or a removal. Criterion 12's control says how a listing fails, which is by what it prints.
9. *Three texts outside the order.* WO-035's cold visit under the test language provides the feature as its route does, with no stand-in for the source of tools or the message catalog, and a second case withholds the default language's registration to show that a card's title comes through the translator there too. A served visit under the test language is not possible: the served build ships one language, and the test language lives in the specs. WS-003 no longer says that no member of WS-001 waits for one of its own, since WO-035 does, on WO-049. WS-001's block is left as it is. Each of its forty-six edges runs from the order waited on to the member that waits, which the pass checked against the orders' typed blocks; the kit admits an edge only from a member (`scripts/lib/work-order-workstream.mjs`); and WO-049 is no member of WS-001. So the edge lives in WO-035's typed block and in WS-001's table, as WO-040's on WO-028 has since the 2026-11-08 pass.

One recheck is recorded and not changed. A stored best whose cards no longer fit its course's hand is forgotten with a notice and is not kept out of use, since nothing would read it again.

The two notes on the kept Camp design are recorded with it below, for the pass that files the layer.

The order has twelve criteria. Three are the house's fixed ones. Each of the other nine was asked the two questions product 14 sets, and asked again after D11 and after D13.

| Criterion | Can a correct candidate fail it? | What ends the order if it comes back twice |
| --- | --- | --- |
| 2, what was there before plays as it did | Only by changing a released file. The scene's own specs change in three named ways, three specs outside them are held to no change, and the scene facade's spec keeps every case while its load of tools moves, since its test kit provides what the facade reads. The row on the base's twelve images counts a change, a removal or a rename and no image added beside them. | The diff the row names shows the changed byte, and it is restored. |
| 3, an attempt and its figure | The rows on a blocked runner and on a fixed formation were measured: on one wall with a door three wide the stopwatch stops with seven runners arrived and thirteen blocked, and on open ground with sixteen followers on their way. The row on a late card rests on the engine's restart rule, read at `220a248` and measured (12.1 against 17.1 seconds). The fuzz row needs every refusal to be a result. The row on a goal given in the spec needs the two functions to take the table of goals, which the Design says. | The failing row's case is small. A place where the engine throws is boarded under WS-001 rule 21 with its case. |
| 4, the ladder holds what it promises | Yes, if no marks met the relations. The executor is free over the marks, the proofs, a wall, a door or a point, the fire's damage and a dead tool in a hand, and each relation was measured with room: a third mark at 30% to 50% of the house's figure against three quarters; on two needles a third proof at 66% of the column's against 85%, and Seek from second 0 at four and a half times its figure from second 8 against twice; the valley's ends 52% and 232% above its floor against a fifth. A proof must be made of values a control can be set to, so the executor's search draws from those. The rows on cards and knobs hold every course that offers them and were measured so: sixty-six of sixty-six cards and 167 of 167 knobs alive, eighteen of them in set-ups the spec's table names, and Dijkstra's algorithm not. | A row no setting meets is recorded with the settings tried and returns to a planning pass, which moves the relation or the course. |
| 5, the deck answers while dragged | The worker row needs the builder to bundle a worker; the order names the fallback, an entry in the app. Holding a worker's replies needs its posts to pass through a function the case can wrap, which is the executor's own code. The same wrap lets the case raise a held reply's seconds and read them on the board. The rows on the lanes, on replies in either order and on a drawing asked for beside a result the memo holds run against a runner the case steps by hand, so none rests on timing. The two `grep` rows on the runner pass on the base's provider file, which reads no flag of a build. | The executor records which was built. A browser build with no worker at all returns to a planning pass. |
| 6, edited in place, and no tool named | Only if the test runner could not stand a copy in the place of an imported file. It can: the scene's own specs replace modules already, and Vitest's module mock takes a factory that gives the default export. The case gives the route no ladder, so the provider's own line is what it runs. | The row's case. |
| 7, time, the paths and the ghost | No. The rows on a seed chosen mid-reply, on a frame that comes after the one wanted and on play waiting for a recording's parts run with replies their cases hold. | The row's case. |
| 8, bests, marks and addresses | No. The rows on a stored best, on three commits and on a page closed before a judgment answers run against a stepped runner and a store their cases fill, and the landing reads one stored id. | The row's case. |
| 9, rolled courses | The house must have a figure on thirty of the first forty rolls. The pass's ranges gave forty of forty over five starts, and the executor may narrow them. The row on Roll runs against a runner that answers one attempt at a time as the case tells it, and two rolls are compared by their segments. | The generator's ranges. |
| 10, the page at every size and by keyboard | Only by a baseline taken on another system, which the carry-in covers. The row on the field, the figure and the card in view together binds both layout candidates. | The visual diff, or the layout. |

**D14. What the refutation changed.** Receipt 033 records no hold and thirty-two known issues, twenty-three of them on the seven orders it judged afresh. The refuter's subject carries an order's objective, Cost line, criteria and non-goals, and neither its Design nor its plan, so the pass read each of the twenty-three against the whole order. Eight named a plain fault and were repaired; the tables under Validation list all twenty-three. Five of the eight are one fault met in five orders: a worker, a load or a request that can fail, with no row saying what the page then shows. That is the eighth of the operator's nine questions, whether the thing holds up at more than one level, asked of orders this pass had amended and had not designed. Three decisions came with the repairs.

1. *Each repair is in a criterion or a Cost line, bound by a disposition.* A receipt binds every byte of a judged order outside a criterion or a Cost line that a disposition names. So nothing else in a judged order changed after the receipt, and no second judgment was bought: it would have cost another use and a quarter of an hour, and brought a fresh list to answer. One consequence is in WO-049. Its criterion 5 now says what a failed worker does, where that lives and that a slow worker is waited for. Its Design says only that a browser without workers falls back to the inline runner. The two do not disagree, and the row governs. Reopening condition: an executor or a reviewer finds the row and the Design at odds, and a pass then writes the Design's paragraph.
2. *The planning cost table stays as committed.* The guide has a pass refresh the table for its subject after the subject revision (`npm run meta -- --plan-cost`). This pass did not: it missed the step, and nothing that `plan refute` prints names it. The refuter read the table of 2026-12-13, which its prompt labeled stale, with WO-048's row and none for WO-049. Once the receipt was filed the pass ran the refresh, to see what the refuter had lacked. WO-049 gains a row with no measure, as every order's row has none, and the window of the five trap signals moves on by one closed order, WO-048. The plan check then refused the receipt, because changed observations are new evidence and want a new judgment, so the refreshed table was discarded. The pass judges that a row with no measure and a window moved by one order would not have changed a verdict; that judgment is its own and no refuter's. Reopening condition: the next pass, which refreshes the table at its subject revision, or the operator wanting it current before WO-049 is dispatched. The trap is recorded for core (`FOR-CORE.md`).
3. *A Clean Room flag on WO-043, which is the owner's to settle.* The order has the 1910 translation of The Art of War read once from Project Gutenberg and committed unchanged, so that one digest pins what was read. The refuter observed that a file from that site carries the site's own header, licence and trademark lines around the translation. The translation is in the public domain. Whether the repository publishes the site's file whole, under the licence the file carries, or the translation's text alone is a judgment on a source's provenance, and that judgment is the owner's. The pass flags it and changes nothing: the Design and a step both say the file is committed unchanged, the receipt binds both, and the order stands eleventh in the sequence. The planner recommends the text alone, cut at the site's own start and end lines, with the digest of the file as read kept in the evidence. Reopening condition: the owner's word either way, or the pass that next amends WO-043, which settles it before the order is dispatched.

### Design kept: a camp that holds

The design the pass first filed is kept here for the pass that files the planned item. It was written against the released engine and walked through `decide`, `tickNeeds` and `afterStep`; it has had no review. As a layer it needs one thing more than it had: a camp course, with a figure formed from the camp's mean discontentment.

- **A prop step asks for the new manners.** A composition saved from v0.16.0 must replay to its frames (WS-003 rule 6), so the released manners stay and a prop keeps them unless its step carries a `line`, the heading of its line in degrees. The released reader already admits an unknown numeric parameter (`isSafeStep` in `interpreter.ts`, `isNumberRecord` in `stored-scene.ts`), so no stored shape changes. `hashFrame` folds in what is added only where it is present.
- **Ground, spots and line.** A lined prop has a ground, a disc of the kind's reach or more where its places need the room; spots on a ring inside it, one for each place, the first on the heading; and a line of slots out along the heading, each `2r + 1` beyond the last, for as long as a slot is inside the field, reachable by a clear straight move and clear of every other prop's ground. The geometry is one function of the engine, and the page draws from it.
- **Arriving, waiting, the call and the use.** A piece heads for the lowest free spot, or the slot behind the last piece in line, and has arrived within a unit and a half of it. A waiting piece stands on its slot and walks up as the line shortens. A free spot goes to the head of the line; the piece steps up, and its use begins, and its seconds count, when it stands within half a unit of the spot. A piece held up for 30 frames begins where it stands. The line is as long as its standing room and is not capped, because a cap would keep Simple selection out of the long line that tells it from Timing.
- **A place of its own, and coming away.** A mind holds a place: where its piece stood when it last set out from rest for a lined prop. An errand at a lined prop ends there, as a walk back, and a piece nothing drives chooses again on the way when a need presses. Only a piece on no errand records a place, so a chain of errands ends where the first began.
- **Edits.** An edit of a prop replaces it and releases every piece bound for it, so a turned line forms again in the order its pieces reach it. A cut errand goes on as a walk back.
- **The comparison.** A comparison in which either branch holds a mind step runs 3,600 frames; the discontentment series is summarised by its mean over the window and says so, and beside it the page says how the figure is formed and which pieces it covers.
- **Camp.** The scene definition stays byte for byte and the bundled composition is re-authored with a `line` on every prop. The starting rates and press level are 2, 1.7, 1.2 and 1.2 points a second and 70, measured above. The released pair is kept under new names and replayed, as the control.
- **The five-minute rows.** Over 18,000 ticks under each of the three rules: every use begins inside the drawn ground with its piece at its spot; every waiting piece is within three units of its line; no two pieces touch; no piece is held up beyond 120 frames; nobody standing is within six units of the windbreak's ends after the first minute; each need has a mean level between 45 and 85, is at the ceiling for less than 30% of piece-time and below the press level for at least 5%; each kind of prop begins at least six uses in each later minute; Timing leaves mean discontentment at least 15% below Simple selection; at least twelve errands end at their piece's place, among at least six pieces. The released Camp fails four of them as measured, which is the control.
- **What no probe could measure.** The new manners add walking, so the executor sets Camp's rates, press level, places and headings to meet the rows. Time at home and a lead for Timing pull against each other, and the bands were measured at a setting that holds both.

Two open points, from the first review round's notes, for the pass that files the layer. A piece held up for 30 frames begins its use where it stands, which sets aside this design's own row that every use begins at its spot: that pass has a stalled piece give up its place or plan again, and admits a use only at the spot. And a numeric `line` is a parameter a composition saved from v0.16.0 could already carry, since the released reader admits unknown numbers, though no released editor writes one: that pass picks a mark no released composition can hold and replays one such composition on both readers.

Rejected then, and still: Camp's rates lowered and nothing else (every use still begins outside the drawn reach); every errand a round trip, with a piece choosing only at its place (it doubles every walk and sends a hungry, tired piece home between the fire and the bunk); the new manners for every prop, released steps included (a saved composition would replay to other frames).

### Amendments

Each sentence below was read against the target at `220a248` or the kit at v1.14.0 before it was written.

| Order | What changed |
| --- | --- |
| WO-040 | Its pair is WO-049, which works in the scene, its engine and the app's build settings; WO-048's merge is named as having changed none of its files. The two orders' named files were intersected and share none. |
| WO-045 | 21 of 37 rail tools have studies, at `220a248`; the four of the `mind` group have none. WO-048 is named as merged, with the two e2e specs it also extended. After WO-049 the rail and the inspector are in free play at `/scene?scene=the-twenty`, the files its steps edit gain WO-049's exports and address change, and the course page's deck shows no study line, which stays the inspector's. An unmet criterion's class goes in the handoff record's `evidence` (D1). |
| WO-035 | The catalog's figures at `220a248`: 145 typed, 1,891 untyped, 1,427 background, 1,483,834 registered bytes. The reading mapper's and the facade's line numbers. The inspector's tables also name the four `mind.*` rows. A course's deck and hand name a tool by its mined title, so they join the surfaces the order routes: its list of where the text shows, its crawl, the mapper its ninth step names, the spec its tenth adds, and the first two criteria. After D11 it names WO-049 as a hard dependency, its first step checks that the course page and the source of tools are in its base, its ninth step registers a work's scope in that one source, and its fourth criterion opens a course first, with a title missing. After D12 a parameter's named values are messages of their own, and that criterion gains a served visit whose first address is a course. After D13 the course's case under the test language provides the feature as its route does, and a second case shows a card's title coming through the translator in the default language. |
| WO-008 | The head pair's name, twice. Its nineteenth step now records the pass and commits the order's records before `target-records`, as the profile's route says. The root still redirects to `/scene`. |
| WO-044 | Its context bytes at `220a248` (306,501); WO-048 as merged. |
| WO-018 | The shelf lists four scenes; `scene.facade.ts` line 493; WO-048 among the merged; the sequence named without a date; `catalog.md` at 47 KB. After WO-049 `/scene` is the scene's course page; The Twenty's toy keeps the route `BasePaths.Scene`, since the toy became the scene as a whole, and its link leads to the scene's front page. |
| WO-043 | Three line numbers of `check-catalog.mjs`, two of the schema and one of `toolbox.ts`; WO-048 among the merged; `catalog.md` at 47 KB. |
| WO-046 | The starter it names is v1.14.0, and the inventory it cites is the one at its pin. Its re-pin waits, as below. |
| WO-016 | The re-reading is dated at `220a248`: 28 whole-page baselines, and no cited code file changed. |

After the receipt eight repairs went into criteria of six of these orders and into WO-049's Cost line, each bound by a disposition; the table under Validation's refutation lists them.

Five open orders say that the launchpad commit named in the filed records' footer holds them. The sentence is still true of the Markdown records, which carry the footer, and the profile now says what is filed without one, so the orders are left as they read.

## Register

The register held four rows without a disposition, all from WO-048's close. The pass disposed them twice: first with the Camp repair filed, and again when the order became the core.

| Source | Disposition | Evidence and reopening |
| --- | --- | --- |
| WO-048-D019, Camp left playing | Defer to the planned item a camp that holds | The design kept above. Reopen when a pass files that item or a camp course, when the operator names Camp's repair ahead of the layers, or when the operator watches the released Camp and judges the clump acceptable. |
| WO-048-D020, a comparison of rules that ends level | Defer to the same item | Its comparison runs sixty seconds where a branch has a mind step and reads the mean. Reopen when a pass files the item, when an order changes Compare's window, or when the operator finds ten seconds enough. |
| WO-048-D015, how the compared figure is formed | Defer to the same item | Its comparison says how the figure is formed and which pieces it covers. Reopen when a pass files the item, when an order changes Compare's words, or when the operator judges the figure clear as it reads. |
| WO-048-D018, the kit carrying the rule on the draft at verification | Defer | The rule stands where an instance can put it: the operator record, the profile's publish route from this pass, and WO-049's carry-in. The kit's half is core's, `FOR-CORE.md` carries it, and v1.14.0 does not answer it. Reopen when a taken release states the rule in the verifier's root or stops a wrapped publish helper, or a verifying session again stops to ask. |

The first batch was applied against register revision `3823d1f1` and allocated the first three rows to WO-049. The second was applied against `1607ca75` and deferred them, and the register stands at `62586beb`. It holds 253 rows: 137 settled, 44 allocated, 47 deferred, 15 declined and 10 duplicates, and none without a disposition.

All pending rows' reopening conditions were read at the first batch. Those that open with an order's merge name WO-046, WO-017 or WO-016, none of which has merged, or WO-015 together with the operator's word, which was not given. The row on the three reviews as a kit step waits on a core order the v1.14.0 guide still names as carrying it. `followups --touching`, run over WO-048, WO-047 and the scene's files, matched ten rows: the four above and six deferred ones, each left as it is. Four are design rounds the operator resumes (WO-037's hit markers, WO-047's two and WO-048's need marks), all on the free-play page, which the core leaves as it is. The row on a crowd under priority steering reopens on the operator's play. The row on a number's box hiding a piece reopens when an order changes the label painter or its mapper, and WO-049 changes neither.

## Red tags

The census reads 88 standing documents, 784 records and 13 generated documents. Twenty-two standing documents were read by no observed session in its window, in which 46 of 105 sessions are unobserved. The kit tagged none of them, since a tag also needs that no entry point, link or program reaches the document. Neither this pass nor the one before it tagged a document.

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## NoOps

| Candidate (kind) | Reason and evidence | Reevaluate when | Useful when |
| --- | --- | --- | --- |
| A contest of two doctrines as the core (NoOp) | D4. The engine has no side, chosen target, reaction, end or result, so its first order would be machinery; the courses' landscape is measured. It is the first large layer. | The operator names it as the core, or WO-049 is released and the operator's play asks for an opponent. | The loop, the figure over seeds and the ghost exist for it to reuse. |
| One unit under the operator's direct control as the core (NoOp) | D4. It moves play from the knobs to the pointer, and the operator's measure was time at the knobs. The reading is an assumption. | The operator says the core should be played by hand, or plays WO-049 and finds the knobs are not where they want to play. | A course exists for a hand-played unit to run. |
| A colony whose story is watched as the core (NoOp) | It is Camp's direction: the released camp holds a watcher for under a minute, and its repair is a planned layer. Watching is the least active of the five candidates. | A camp course is released and holds the operator. | Lines, places and a camp course exist. |
| Camp's repair first, as first filed (NoOp) | D2. It deepens actors on a page whose loop does not hold. Its design and measurements are kept. | The operator names it ahead of the layers. | The core is released and a camp course can carry it. |
| Knobs that answer while dragged on the free-play page, with no courses (NoOp) | Without a figure a faster answer has nothing to be about; the reading's first cause of a toy that stops holding is no goal. | The operator asks for it in free play. | The runner exists, which the free-play page could ask. |
| Rolled courses as an order of their own after the core (NoOp) | D8. One function and a button, using nothing the ladder does not build; a ladder of six alone is finite. | The executor's bound shows the order too large, and a pass splits it. | Never before the core. |
| Every tool in every hand (NoOp) | D7. | The operator's play shows a hand reads as a fence. | The ladder has been played. |
| A step kind for a start's scatter, or any change to a file a run passes through (NoOp) | D5. It would change the interpreter and every released hash for something that happens before a run exists. | A layer needs chance inside a run that the seed does not give. | A layer's design names it. |
| Orders, scent, or talk and care filed now (NoOp) | D3. They are actor depth, they change the scene's files and run one at a time, and each now arrives as courses on the core. | The operator names one, or the core is released. | The core is released. |
| WO-046 re-pinned to starter v1.14.0 (NoOp) | Six orders stand ahead of it, and the starter released again since the last pass. Its text says its facts are as of v1.4.0 and that the pass before its turn re-pins them. | WO-046 is within two orders of the head, or the operator moves it. | The pin can be set at the pass before activation. |
| The ten road orders' pins removed, or their criteria cut again to product 14's form (NoOp) | As the 2026-12-13 pass recorded: a pinned start works, and no order has returned from a judgment since. `plan failures` shows no failed judgment in this instance since that pass. | An order returns from a judgment on a criterion that holds several behaviours, an order within two of the head is amended for another reason, or the operator asks. | A re-cut order's controls can be run at the base it will start from. |
| A standards pass over the scene's code (NoOp) | The engine grew from 154,841 to 182,716 bytes with WO-048, in two new modules; no reading found a function in the hundreds of lines. WO-049 adds three modules and changes none, and its Design answers whether the code is beautiful with rows. | A reading finds a function in the hundreds of lines that is not a table, or a model file carrying presentation. | WO-049 lands and its additions are read. |
| A refill of the research track (NoOp) | Four orders are queued and none has started; WS-002 rule 6 refills below two. | The queue drops below two. | Capacity is free again. |
| An entry for core from this pass (NoOp) | Nothing the kit did here went wrong that `FOR-CORE.md` does not hold: the one refusal met, the scratchpad grant, is its thirteenth entry and core has filed it. | A later step of this pass meets a kit fault. | The operator next carries entries to core. |
| A second document for the pass, named for its subject (NoOp) | The kit derives the document's path from the branch and checks it at the publish, and one pass has one document. Its first paragraph says why the name and the subject differ. | Never for this pass. | A pass whose subject moves before its branch is opened. |

## Sequence

WO-049 leads beside WO-040. The two share no file: one works in the scene, its engine and the app's build settings, the other in the studies and their messages. WO-008 follows by itself, then WO-045, WO-044, WO-035, WO-046, WO-017, WO-016, WO-018 and WO-043 one at a time. WO-048 left the list on its close. The research track's four orders, WO-029 to WO-032, keep their place in WS-002, a separate track, and run apart on spare Codex capacity, each in its own worktree. The eleven road orders stand in the sequence, and no open order is on a trigger, held or parked. [Current sequence](../sequence.md)

What the operator sees after each sequenced order lands (WS-001 rule 24):

| Order | On screen afterwards |
| --- | --- |
| WO-049 | the app opening on a course with a figure to beat; a deck of cards whose knobs move the figure and redraw the whole attempt's paths while they are dragged, with a curve under the knob in hand; a playhead that holds or scrubs time; a best raced as a ghost; six courses with marks, and courses rolled from a seed; The Twenty and the demos one link away |
| WO-040 | nineteen flow state sentences that read as English; nothing else changes |
| WO-008 | sign-in through the mocked provider, an account page in prose, a denied page naming the missing permission |
| WO-045 | A* stepped cell by cell; the inspector's link from a tool to its study |
| WO-044 | every studied concept on one page by work and chapter |
| WO-035 | nothing changed; a missing message becomes a visible failure |
| WO-046 | what core has at a named commit, a relation followed from role to mechanism to surface, and the gaps |
| WO-017 | a recorded stage with the operator's interventions and the twin's beside them |
| WO-016 | a recorded order's beats and agents, with an idea dropped on one |
| WO-018 | nineteen toys read in full on a shelf |
| WO-043 | The Art of War in the catalog and six new toys |

## Write-backs

WS-003 has a new outcome, rules 10 to 12, and a layout re-cut around the core: what exists gains how the page is played today and what the engine already gives a loop, the way there is a base, a core, layers, actor depth and a game, and its unknowns now open with whether the loop holds the operator. Its member table, dependency plan, delivery states and marked block carry WO-049 as the core, and the dependency plan names the one member of WS-001 that waits on a member of it, WO-035. The operator record gains three items under the app and its subject: hours with the knobs, the questions applied in full, and an engaging core first. WS-001 says both scene orders are released and WO-049, the core, leads beside WO-040, and its table of what each order puts on screen has WO-049's row. The profile's facts moved to the target's `main` of 2026-12-14: the reviewed source, the release, one release row and the scene map's opening sentence. Its publish route says in its first step that the verifying session opens the draft itself in the helper's exact spelling, and in its third that every verification and final-review report the order filed is committed with its record before the filing, a failed verification's with the rest. The sequence's marked list has WO-049 in WO-048's place. The idea ledger registers the pass. The generated index and the lineage index are regenerated. `FOR-CORE.md` is unchanged.

## Rules recorded

The dispatch set no rule. The two directions set three, each recorded in the operator record and as a rule of WS-003.

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "Hours with the knobs: as the scenes stand the operator cannot picture more than 30 to 60 seconds with their knobs, and the number they want is five to six hours.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:32:27.528Z"
    },
    "captureDigest": "sha256:c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a"
  },
  {
    "rule": "The questions behind the work apply in full: the questions the operator kept running behind WO-048's work are to be applied to the scene's updates as well.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:32:27.528Z"
    },
    "captureDigest": "sha256:c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a"
  },
  {
    "rule": "An engaging core first: the scene starts from a core that is engaging by itself, and features are layered on top of it afterwards.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:33:14.636Z"
    },
    "captureDigest": "sha256:308a7d851b68005ec377d9f10b11227932ab1aef16270ea52bc741cb214316b1"
  },
  {
    "rule": "WS-003 rule 10, the core comes first and features are layered on it: a later member deepens the core's loop or adds a layer to it.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:33:14.636Z"
    },
    "captureDigest": "sha256:308a7d851b68005ec377d9f10b11227932ab1aef16270ea52bc741cb214316b1"
  },
  {
    "rule": "WS-003 rule 11, hours with the knobs is the measure: a member's Objective says what the operator is still doing with the knobs after the first minute.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:32:27.528Z"
    },
    "captureDigest": "sha256:c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a"
  },
  {
    "rule": "WS-003 rule 12, the standing questions are design requirements: each is answered in every member's Design.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:32:27.528Z"
    },
    "captureDigest": "sha256:c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a"
  }
]
```

<!-- dotln-rules-recorded:end -->

## Process cost

Eight workers on the instance's `default` worker for Claude served the pass before it was reviewed. Two read the engine and the scene feature and three read the fourteen open orders against the released target and the updated kit, before the first filing. Three more read for the core after the directions: the engine's fight and its knobs, the page's play loop, and what is written about play that holds. Each wrote its report to session scratch. The parent was the sole repository writer, and it wrote nothing in the target, which it read at `220a248`.

The pass's own measurements were thirty-seven read-only probes in session scratch, eight of Camp, three of a fight and twenty-six of the loop, each run under the bounded wrapper with the target's engine loaded through the runtime's type stripping. The loop's probes ran about 30,000 attempts; the largest, the search that found the table of marks, took 0 h 8 min, and each of the others under two minutes.

The costliest gap was the pass's own, and the operator named it. The first filing took the route a standard pass gives, the repair of what the last final review found, and it carried the operator's nine questions as WO-048 had: one addition the executor answers before its walkthrough. The questions were in two captures the pass had read, and it read them as an executor's exercise and not as what the design owed. From the dispatch to the directions was 1 h 52 min, which the starter update, the readings, that filing, its design walk and its three starting reviews shared. Its measurements and its design are kept as the planned item's, and its reading of the open orders stands; the order's text and the three review launches, stopped with no report, were spent.

A second gap would have been the first one again. The research ranked a contest of two sides first, and a pass that filed it would have filed machinery: sides, targets, reactions, an end and a result, with the play arriving an order later. Measuring before choosing is what showed that a loop worth playing was already inside the released engine, and what the order's rows are held to.

The reviews were eight reports in three rounds on the instance's `default` Codex worker, from fourteen launches. Five were against the first filing: two, launched with a capture, ended at once with exit 1 and were launched again without it, and three were stopped with no report when the directions came. One launch of the first round's consistency review ended with no report and was made again. The other eight gave the eight reports. With the eight Claude workers and one use the readback could not attribute, the dispatch stood at twenty-three uses of its forty before the refutation. Design took 0 h 18 min, 0 h 18 min and 0 h 16 min; criteria 0 h 23 min, 0 h 25 min and 0 h 22 min; consistency 0 h 35 min and 0 h 36 min. The reports give 87,482,356 tokens between them. They found 137 things, and three of them changed what the order is: a figure that left runners behind, rules about which reply was out of date, and a figure with nothing for the field to draw. One round was lost to the pass's own order of work. The consistency review's first report was read in full only after the first round's fixes were committed, so its first finding, the stranded runners, reached the design a round late.

The refutation was the dispatch's twenty-fourth use of forty: one worker, 0 h 12 min from its launch to its report, and 203,462 tokens as the host counted the worker's. Reading its twenty-three new known issues against the whole orders, repairing eight and binding them took the pass longer than the judgment had. Two steps of the pass's own were missed before it, and both are small and both recorded: the refresh of the planning cost table (D14) and a sentence of the critical-path declaration that the pass before had left for this one (Validation). Each costs a text one pass out of date, and neither bought a second judgment.

## Validation

The starter update passed kit verification, the harness check and all 15 document tasks before its merge, and kit verification and the harness check again on `main` once the session had finished it.

### The reviews

The three reviewer kinds ran on the `default` Codex worker against the subject as the pass rewrote it after the operator's directions. Three launches against the first filing were stopped with no report when the directions arrived, and no fourth round followed the third. The reports are in this branch's ignored review lane.

| Round | Subject | Report | Findings |
| --- | --- | --- | --- |
| 1 | the subject as rewritten, tree `b819a1f6` against the merge base `c58b0322` | `round-1-design.md` | 21: 1 blocking, 17 should-fix and 3 notes |
| 1 | the same | `round-1-criteria.md`, whose Items list places each of the operator's messages | 25: 20 blocking, 4 should-fix and 1 note |
| 1 | the same | `round-1-consistency.md`, from a second launch; the first ended with no report | 22: 14 blocking and 8 should-fix |
| 2 | the first round's fixes, tree `7a56fbd6` against the merge base | `round-2-design.md` | 10: 8 blocking and 2 should-fix; of the 21 rechecked, 15 held and 6 had not |
| 2 | the same | `round-2-criteria.md` | 21, all blocking; of the 25 rechecked, 20 held and 5 had not |
| 3 | the second round's fixes, tree `796a6db2` against the merge base | `round-3-design.md` | 6, all blocking; of the 10 rechecked, 9 held and 1 had not |
| 3 | the same | `round-3-criteria.md` | 18, all blocking; of the 21 rechecked, 11 held and 10 had not |
| 3 | the same | `round-2-consistency.md`, that kind's second report | 14: 12 blocking and 2 should-fix; of the 22 rechecked, 11 held and 11 had not |

`self-review: found 137; fixed 133; recorded 4; rounds 3; unreviewed 585 lines (the final round's fixes; the pass read each, and the refutation reads the subject they stand in)`

The line's last field counts the lines added and removed in the orders and the workstream's document since the tree the final round read. No reviewer read them, by the ladder's rule; the pass read each against the kit or the target, and then as a whole. The four recorded are the first round's finding on a control after a blank line and its three on the kept Camp design. Where a finding's fuller form was not taken, the tables below say so and D11 to D13 give the reason. No fourth round was asked for, and D13 says why.

The pass read what each finding said of the target or the kit before it acted, in the clone at `220a248` and the kit at v1.14.0, and measured what a finding or its repair claimed of the engine. Two premises of the pass's own were corrected in the first two rounds. Its count of forty-one live knobs had counted changes that no figure showed; counted as the page shows them, forty were alive where their tool is first tried and the last in a set-up the row names. And its showpiece figure on two needles was a run that left eighteen runners behind, which the consistency review's first finding described in general and a probe then showed on the pass's own course.

The first round, read against the subject as rewritten:

| Subject | Findings | What was done |
| --- | --- | --- |
| A drag that could leave the page with no answer | design b1.F1, b2.F2 | D11, its fourth change: the runner's work is one attempt and its order is fixed. D12 then replaced the order with keyed results and three lanes. |
| A card the engine runs with no catalog at hand | design b1.F2, b2.F6 | D11, its second change. `rolledCourse` takes its template as an argument for the same reason. |
| A course's shape and a rolled course's | design b1.F3; criteria b2.F5; consistency b2.F9 | The schema admits two set marks on a course of the ladder and none on a rolled one, the checker holds each to its count, and a rolled course's title and lines are messages that take its seed. |
| Stored bests, the marks and where `/scene` lands | design b1.F4, b2.F4; criteria b1.F8 | D11, its seventh change, a stamp on each best. D12 removed the stamp: a stored best is judged again in every visit before it counts. |
| The store's bound on rolls | design b1.F5 | The twenty most recent rolls, each roll's deck and best in one record, with a row that rolls twenty-one. |
| A goal that a later layer can add | design b1.F6, b2.F8 | D11, its third change: a goal is an entry of a table, and a row runs a goal the spec gives. |
| WO-035 run before the course page exists | design b1.F7, b2.F9; criteria b1.F3, b2.F9; consistency b1.F4, b2.F1 | WO-035 names WO-049 as a hard dependency in its typed block, and its first step checks that the course page and the source of tools are in its base. |
| Where the catalog's text is registered | design b1.F8, b2.F10; criteria b1.F7, b2.F12; consistency b2.F2 | D11, its eighth change: one source loads the rail's tools for both pages, WO-035's ninth step registers a work's scope there, and its fourth criterion opens a course first with a title missing. |
| Where The Twenty's toy leads | design b1.F9, b2.F11; criteria b1.F12; consistency b1.F9, b2.F10 | WO-018 keeps the route `BasePaths.Scene`, and WO-049's carry-in and WS-003 say the toy's link leads to the scene's front page. |
| The kept Camp design | design b1.F10; criteria b1.F13; consistency b1.F7 | Recorded with the design as two open points for the pass that files the layer: a stalled piece's use, and a mark no released composition can hold. |
| A held playhead and a shorter attempt | design b2.F1; criteria b1.F2, b2.F2 | D11, its sixth change: the playhead is a tick on the course's clock, the field shows the attempt's last frame and the transport marks where it ended. |
| A best taken from a figure the deck only passed | design b2.F3; criteria b1.F1, b2.F10 | D11, its fifth change: only a committed set-up's own judgment becomes a best. |
| A curve that is flat and a curve with no figure | design b2.F5 | The text beside the curve tells them apart, and D12 limits what each says to what the samples show. |
| The ladder kept in step with its files | design b2.F7; criteria b2.F4; consistency b1.F3, b2.F4 | D11, its first change: one file is validated, bundled and listed. D12 shows a seventh course through the route. |
| A mark's proof inside its course's hand | criteria b1.F4, b2.F3; consistency b2.F5 | The checker holds every card of a proof to the hand, each proof earns its own mark, and the second's does not earn the third. |
| A rolled house over every start, and rolls that differ | criteria b1.F5, b1.F6, b2.F6, b2.F7; consistency b1.F2, b2.F7, b2.F8 | The house is judged over every start, and two rolls differ in their walls and doors. |
| A seed chosen while replies are on their way | criteria b1.F9 | Criterion 7's row with delayed replies. |
| A knob with no effect | criteria b1.F10, b2.F11; consistency b1.F5, b2.F6 | A row for every knob, measured, then both rows judged over every start by a method the pass ran (D12). |
| A worker that is built and not used | criteria b1.F11; consistency b1.F8 | A name on the page's root, which D12 replaced with held replies, and the verifier's session in the production build reads the browser's list of workers. |
| A control after a blank line | criteria b2.F1 | Recorded, not changed: D11's last paragraph. |
| Files Git does not track | criteria b2.F8; consistency b1.F6, b2.F3 | Each inventory has a listing of untracked files beside its diff, and D12 widened the engine's to its whole project. |
| A figure with runners left behind | consistency b1.F1 | D12, its first three changes. |
| The ladder's spec inside a test's time | consistency b1.F10 | Two spec files, a case for each tool, and a timeout on each case. |
| The target's own README | consistency b1.F11 | The order's documents step changes the Scene row, with a check. |
| What the publish route commits | consistency b2.F11 | The profile's third step names every report the order filed. |

The second round rechecked every first-round finding of its kind and read the whole subject again. The eleven fixes that had not held were repaired with its findings, which number their batches afresh:

| Subject | Findings, round 2 | What was done |
| --- | --- | --- |
| A stored best under rules that have moved | design b1.F1, b2.F2; criteria b1.F1, b2.F3 | D12, its sixth change. No mark and no landing rests on a figure the visit has not computed. |
| A stored best whose cards its hand no longer holds | design b1.F2; criteria b1.F7 | A stored set-up is read as a proof is, and one that fails is forgotten with a notice. |
| A released setting that is never judged | design b1.F3 | D12, its fifth change, with a row that commits three while one runs. |
| The curve's share of the runner | design b1.F4, b2.F1 | Three lanes take turns, and a frame is part of the shown lane's own request. |
| Judgments that must reach their last start | design b1.F5, b2.F3 | The kept lane is never let go: a rolled course's house, a stored best and every committed set-up. |
| The ghost with another set-up on the deck | design b2.F4; criteria b2.F8 | The ghost's recording is a kept request under the best's own key, and a row drags a knob under it. |
| What the curve's text claims | design b2.F5 | It says that none of the values sampled has a figure, or that the values sampled all give one. |
| A worker that is started and not asked | criteria b1.F2, b2.F4 | D12, its eighth change. |
| Roll, and a house without a figure | criteria b1.F3, b2.F1 | D12, its ninth change. |
| A seventh course past the checker, the provider and the route | criteria b1.F4, b2.F5 | D12, its eleventh change. |
| A default that is no step of its slider | criteria b1.F5 | D12, its seventh change, read in `stepSize` and in the inspector's template. |
| A frame for a tick the playhead has left | criteria b1.F6, b2.F6 | The field draws the frame at the playhead's tick and no other, with a row that lets three replies go out of order. |
| A course opened first, in English (WO-035) | criteria b1.F8, b2.F2 | D12, its twelfth change. |
| The names of a parameter's values (WO-035) | criteria b1.F9 | D12, its twelfth change, read in `paramChoices` and `#choiceLabel`. |
| A figure shown over a missed start | criteria b1.F10 | One function makes every judgment from results, and a row answers five starts with one of them missing. |
| The engine's inventory beyond `src/lib` | criteria b1.F11 | D12, its tenth change. |
| Samples for another knob after the focus moves | criteria b2.F7 | A sample is a fact under its set-up's key, and a row moves the focus while samples are on their way. |
| A curve sample the deck cannot make | criteria b2.F9 | Every sample is one of the knob's own values. |
| A control that may not fail | criteria b2.F10 | `Math.random` is replaced by a function that throws, so one draw taken from it fails. |

The final round rechecked every finding of the round before and read the whole subject again; the consistency review, which had run once, rechecked its first report. The fixes that had not held were repaired with its findings, which number their batches afresh:

| Subject | Findings, final round | What was done |
| --- | --- | --- |
| A figure with nothing for the field to draw | design b1.F1, b2.F1; criteria b1.F6, b2.F7 | D13, its first change. |
| A walkthrough the curve's samples cannot show | design b1.F2; criteria b2.F6 | D13, its fourth change, measured at the curve's own seventeen starts. |
| Commits still waiting when the page closes | design b1.F3, b2.F2; criteria b1.F8, b2.F8 | D13, its third change. The stored list of waiting commits the findings proposed is rejected in the order, with its reason. |
| A knob turned while the attempt plays | design b2.F3 | D13, its second change. |
| A frame that comes after the one wanted | criteria b1.F1, b2.F5 | D13, its eighth change: the row lets the late reply go last as well as first, with room for one drawing. |
| Roll answered one attempt at a time, and the sweep's template | criteria b1.F2, b2.F4; consistency b1.F2, b2.F2 | D13, its eighth change. |
| WO-035's first visit to a course | criteria b1.F3, b2.F1; consistency b1.F6 | D13, its ninth change. A served visit under the test language is not possible, and the case provides the feature as the route does. |
| A seventh course through the feature's own provider | criteria b1.F4, b2.F3; consistency b1.F1, b2.F1 | D13, its seventh change. A scratch build of changed inputs is not taken, with its reason. |
| A ghost, another deck and a chosen seed together | criteria b1.F5 | D13, its eighth change. |
| The board at the first missed start | criteria b1.F7 | D13, its eighth change. |
| The worker's row and the production build | criteria b1.F9, b2.F2; consistency b1.F4, b2.F4 | D13, its sixth change: the row reads a number only a worker's reply can hold, and three commands bind the builds. A second browser configuration is not taken, with its reason. |
| Criterion 12's control and what a listing prints | criteria b2.F9; consistency b1.F5, b2.F5 | D13, its eighth change. |
| Two rolls that are the same ground | consistency b1.F3, b2.F3 | D13, its eighth change. |
| The base's images beside new ones | consistency b1.F7 | D13, its eighth change, with the command tried in a scratch repository. |
| A card or knob without effect on a later course | consistency b1.F8 | D13, its fifth change, measured on every course that offers each. |
| WO-035's edge on WO-049 in WS-001's block | consistency b2.F6 | WS-003's sentence is corrected. The block is left as it is: D13, its ninth change. |

Each claim was read or measured before it was acted on: the app's build configurations and the build its static server takes, the two Playwright configurations, the feature's provider and the module replacement the scene's specs already use, the slider's step, the kit's rule for a workstream edge and the direction of every edge in the three workstream blocks, and two commands tried in a scratch repository. Six probes ran for the round: the curve's seventeen starts on two needles and the route tool as a late card there by the half second, every card and knob on every course that offers it in three probes, and twelve rolled courses. Three premises of the pass's own were corrected. Its rows on dead cards and knobs held less than the workstream's rule asks. Its walkthrough read a start the curve does not sample. And its sentence on the route tool as a late card put the first figure at second 16 where it is at second 15. One recheck that had not held is recorded and not changed: D13's last paragraph.

### The checks

`npm run work-orders -- index --check` passes with no criteria advisory line, and `node scripts/lineage.mjs index --check` passes over 31 sections. `npm run plan -- check` holds receipt 033 and prints no criteria advisory and no preflight advisory. It prints four advisories on paths, which the pass read: WO-030, WO-035 and WO-040 each name in a plan a file whose path carries an order's or a verification's identifier, one in WO-030, one in WO-035 and two in WO-040. Three are under the launchpad's evidence and WO-030's is under the target's. Each file exists and is read by its order, and none is written. `npm run plan -- conditions` reports no hold and nothing unknown, and says what it does not evaluate: 643 decision conditions and 253 register rows.

`node scripts/docs-check.mjs` passes with no failure, and its verbatim screen found no run shared with a capture, over 21 changed files and 169 captures. It lists 72 paragraphs over 120 words that the branch writes. Thirty are in WO-049: its header, thirteen in its Design with the single `Rejected:` list among them, six in its criteria, four steps and six others. Thirteen are in WO-035 and five in WS-003. The other twenty-four are in eleven documents the pass amended: five order headers, seven known-issues fields, three observed gaps, three criteria the repairs after the receipt changed and six others. The pass read each paragraph it wrote or changed, and after the final round split six that held two subjects. A criterion stays whole with its rows beneath it, and the `Rejected:` list is one list by the order's form.

`npm run publication:check` reports no edition declared, and `npm run reader -- check` no profile and no score row, so neither judged a document of this pass.

### Independent refutation

[Receipt 033](../refutations/2026-12-14-planning-b632d2abc45ffbff-033.md) records **aligned-with-findings** and no hold. One fresh `dotln-worker`, launched as the instance's `default` worker prints it, read the canonical pass-scope prompt for the subject at `b57579e6` and judged seven orders and the sequence: WO-049, WO-008, WO-045, WO-044, WO-035, WO-018 and WO-043. Eight orders carry their verdicts by hash: WO-040, WO-046, WO-017, WO-016 and WO-029 to WO-032. The worker returned 0 h 12 min after its launch, and the receipt records 0 h 14 min from dispatch to filing. Its definition pins Opus 5.5 at xhigh effort. The worker said its host names Opus 5.5 and gives its effort as a number with no named level, and the receipt records the model and the effort as unknown. The prompt marked the vision, the roles and the capability table unavailable, so fit to the five roles was not judged, and it labeled the cost table stale, which D14 answers. WO-040, WO-029, WO-030 and WO-031 are aligned. The other eleven are aligned with findings: thirty-two known issues, each with the observation that would reopen it.

Nine of the thirty-two came with the carried verdicts, on WO-046, WO-017, WO-016 and WO-032, and stand as [the 2026-12-13 pass](standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md#independent-refutation) answered them. That pass left one of the nine to this one: a sentence of the critical-path declaration still puts the study batches at the front, and it was to be corrected before a refutation bound the text again. This pass did not correct it. The receipt binds the sentence once more, and the next pass corrects it before it refutes.

Eight of the twenty-three new known issues named a plain fault. The pass repaired each in the criterion its known issue names, or in the Cost line, and bound the repair to the receipt with a disposition, which the kit admits for a known issue without a second judgment (product 07 §Operator-opened planning pass):

| Order | Known issue | Repair |
| --- | --- | --- |
| WO-049, criterion 5 | The attempt runner had no failure path. Every build takes the worker, and no row said what the page does when a worker cannot load or reports an error, on the page the root now opens. | A row and a control arm. A worker that cannot be started, or sends an error, ends the pool for the visit: the requests it held are asked again of the inline runner and later ones go there, so every request is answered and no error leaves the runner. A worker that is only slow is waited for. The unit cases give the pool a worker whose construction throws and one that sends an error while it holds requests, and a case in the served build replaces `Worker` before the app starts with a constructor that throws and reads the house's figure at `/scene`. The fallback follows what happens as the page runs and reads no flag of a build, so the row on every build still holds. |
| WO-049, criterion 12 | The Cost line gave the recurring gate work as about 1,000 attempts and forty seconds, with no word on its growth. | The Cost line; the criterion's text is unchanged. The figure was the pass's own and out of date. The rows on dead cards and knobs, which the final review round added, run some 2,300 attempts of about 3,000, a minute or two in one thread at the rates the probes ran. The line now says so, and says what a course added later adds: its hand's cards and knobs, at most 570 attempts. A ceiling on gate time is not made a criterion, a duration as a criterion's subject being the bookkeeping class, and the executor records both selections' times. |
| WO-035, criterion 4 | The translator raises on a missing key. The criterion tested the catch on the readings, the home, the studied list, the search and a course's deck, and not in free play. | A row. Under the test language, with a rail tool's title and then its definition removed from the scope, free play shows the rail's failed state with its retry and neither a raw key nor the row's English, and the retry brings the tool back. The Design already said a missing message reaches that state, and the base's rail has it (`scene.facade.ts` and the rail's template at `220a248`). A message missing from the app's own file is another guard's, the target's i18n check at build, which the order runs. |
| WO-045, criterion 1 | The verifier's session chose A\* in the scene, which after WO-049 opens a course whose card has no study line. | The criterion names the place: the rail of free play at `/scene?scene=the-twenty`, where the order's text already put the rail and the inspector. A study line on a course's card stays outside the order. |
| WO-044, criterion 2 | No row said what `/tools/studied` shows when its load fails. | A row. With the catalog's load failing the page shows its failure with Try again and no group, and Try again loads it. The Design and the plan gave the page that state and its retry, and no criterion tested it. |
| WO-044, criterion 4 | A `work` query left in the address would be applied again at a reload, over a work chosen on the shelf since. | A clause. The case asserts that the address the link leaves carries no `work` parameter, and that a work chosen on the shelf afterwards is still chosen after a reload. The Design already replaces the address once the query is applied. |
| WO-018, criterion 6 | No row said what the toy shelf or a toy's page shows when the toys chunk or the toys scope fails to load. | A row. With each failing in turn, the toy shelf and The Twenty's page show their failure with its retry, no toy's text and no raw key, and the retry loads again. The Design gives the store its call state and the pages a retry. |
| WO-008, criterion 3 | The failure matrix had no row for the provider's discovery document failing or timing out. | A row beyond the Design's matrix, handled as the exchange's timeout is and with the same failure shown: the session ends anonymous, no redirect has started, and a second sign-in asks for the document again. |

The eight repairs add 54 lines and remove 11 in six orders. No reviewer and no refuter read them. The pass read each against its order's Design and, where it names the target, against the clone at `220a248`. The self-review line above counts the final round's fixes and not these.

The other fifteen stand in the receipt. What the pass found for each:

| Order | Known issue | What the pass found |
| --- | --- | --- |
| WO-049, criterion 1 | The records hold no cost of doing nothing: the cost table is stale with no row for the order, and the subject carries no observed gap. | The order's Observed gap holds it, as measured: the root opens The Twenty standing still, a knob acts on release, and the rest of what the probes read. The refuter's subject does not carry that field. The table is D14's: a refresh gives the order a row with no measure. |
| WO-008, criterion 9 | The order's planning cost recurs: every receipt names it, and it is still undispatched. | Stands. A judged order whose text changes is judged again. This pass changed a sentence on its place behind a head pair that had changed and a step the kit's update reworded, and then the row above. It runs third by the operator's order of work, the scene first. |
| WO-008, criterion 1 | The check infers that a file its `grep` names is the order's from a run at a dated base, and two orders merge before it starts. | Answered by a run and by the two orders. The pass ran the `grep` over the app and `libs/dotln` at `220a248`, and it prints nothing. WO-049 keeps its stored bests in `libs/features/scene-data-access` and writes no TypeScript file under either root, and WO-040's text names no file under them. |
| WO-045, criterion 4 | Schema versions accrete: a second study version for one family, and WO-043's second tool version. | Stands, as the 2026-12-13 pass found. The target's rule for a study record is a new version for a change of shape after it has shipped. No document states the tools' rule, and the next pass that plans a change to either schema states it. |
| WO-045, criterion 7 | The order edits files WO-040 edits first, and WO-040 is not in the subject. | Answered in the order. WO-040 is a typed dependency, step 1 holds the order until WO-040's merge is an ancestor of its base, and the order is written against the studies as WO-040 leaves them. |
| WO-044, criterion 13 | The recurring cost of the e2e cases is not stated, and it grows with the studies. | Stands. A gate time as a criterion's subject is the bookkeeping class. The target gate's rows record each selection's time when the order runs it. |
| WO-035, criterion 4 | In the default language a failed registration shows a failure where the row's own English would be right. | By design under rule 9, as the 2026-12-13 pass found: a missing message is a visible failure in every language. A registration fault that showed English would stay hidden until a second language shipped, and the row this pass added for the default language is there to show it. |
| WO-035, criterion 8 | The cost of registering a work's text is recorded and not bounded. | Stands, as before. A time or a size as a criterion's subject is the bookkeeping class, and step 12 records the figures. |
| WO-018, criterion 3 | Where the verifier's host has no copy of the run's file, the executor's recorded command and output stand. | Stands with its observation. The run's files are outside the repository and named by digest, and the tooling test still proves that a dropped toy or a changed value fails. |
| WO-018, criterion 9 | Nineteen more bundled records, while the store and the API the purpose names stay a candidate. | Stands, as the candidate the orders' non-goals name. |
| WO-043, criterion 8 | A spec holds the hand-kept tables of works equal, where deriving them would remove them. | Stands, as the 2026-12-13 pass found. Deriving them is WO-014-D014's follow-up, which reopens when a work is added, and until then the spec makes a missed table fail. |
| WO-043, criterion 7 | The order needs WO-035's mechanism for a field WO-035's Design does not list, and its Cost line does not say so. | Answered in the order. WO-035 is a typed dependency, and the Observed gap says that what a new visible field takes of that mechanism is unknown until it merges. The Design sends the rows and the maxim through the mechanism as WO-035 leaves it. |
| WO-043, criterion 4 | A work's chunk failing and a work's messages failing would be two mechanisms for one alert. | Stands with its observation, which the receipt names. WO-035 merges first, and this order's row joins what is then there. |
| WO-043, criterion 3 | Clean Room: the order commits the file read from Project Gutenberg unchanged, and such a file carries that site's licence and trademark text. | Flagged for the owner, and nothing changed: D14, its third decision. |
| WO-043, criterion 6 | Two fan-outs run in parallel with no budget stated in the order. | Stands. The instance's cap on uses and its dispatch bounds hold every order's fan-out, and the order records its totals. A use count as a criterion's subject is the bookkeeping class. |

The terms screen listed no line on the branch, so none was read in context. The plan check holds receipt 033 against the committed subject with the eight bound repairs, and prints the four path advisories read above. The index check, the lineage check and the document check pass on the final tree, and the document gate is run on that tree before the publish.
