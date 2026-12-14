# standard pass v1 14 0 a camp that holds — 2026-12-14

## Dispatch and capture

The operator asked on 2026-12-14 for a standard planning pass and the latest starter, and pasted a message a core session had written; later that day they said the update branch was merged. Both messages are in ignored intake under `docs/intake/notes/`:

| Capture | SHA-256 | Received | What it says |
| --- | --- | --- | --- |
| `planning-2026-12-14-upstream-core-message.md` | `c09fe958554d81b757d3344b9b8ba208322ae6ca4ecd6a54c6cf2063aff68b2d` | 2026-12-14T05:40:02Z, the dispatch's start in the session's readback | a standard planning pass, the latest upstream release taken first, and a message from core |
| `planning-2026-12-14-update-merged.md` | `b5adbb1d5c908b3976ac4d1da40418e428336d4df6684af3b6e49fd6f6b020cd` | 2026-12-14T06:43:16Z | the update branch is merged |

The block the core session wrote is kept whole in the ignored local planning lane as `docs/control/local/plan/core-message-2026-12-14.md`, SHA-256 `3fcec4800f5c20573ec808a863ca82fe746bc7bff1db30370fe7a8c946f1a928`. It is a core session's text and no direction of the operator's, and this document paraphrases it.

The instance began on clean `main` at `16c8775c` with WO-048 closed and no order active. No order was activated by the pass.

## Readings

### The starter update (D1)

**D1.** The pass took starter v1.14.0 before it opened its branch, on the operator's request in the dispatch. The update went up as pull request #88 from `chore/starter-v1-14-0` (the merge of the starter's `be4ca9dd` and one commit of regenerated surfaces), the operator merged it at 2026-12-14T06:43:14Z as `c58b0322`, and the session finished it on `main` with `update --finish` under the dispatch's capture. The preview had replaced 78 kit files, added 3, removed none and refused none. Kit verification reads 1,134 files at core's `cc3c6fe4`, and the harness check 37 generated surfaces. Reversal: none is needed; a later release replaces it the same way.

The release carries core's WO-301. Each phase now ends with a `PhaseResult` record beside its Markdown report: `handoff-<n>.json`, `VER-NNN.json` and `FINAL-NNN.json`. The record refuses a `class` field on an unmet criterion, so the class is named in the entry's `evidence` (product 07, the handoff record; `scripts/lib/phase-result.mjs`). The target filing copies the two judgment records byte for byte beside the reports, with no footer (`scripts/lib/target-records.mjs`). A blocking finding without a ground or a reproduction meets a new stop, `finding-ground`, which an exported instance answers with one advisory. Three texts of this instance named the older forms and are changed: the profile's publish route (its third step), WO-045's seventh step, and WO-049's carry-ins, which state the rule for a new order.

### Core's message

Core's planning pass of 2026-12-13 read this instance's `FOR-CORE.md` and answered by entry, counted by position. It filed three as one core order, WO-348: the rerun flag the target gate refuses (the third entry), a review recorded without naming the target (the tenth) and the host scratchpad grant's path (the thirteenth). It answered two by a sentence it changed in its own guide on 2026-12-13: how work runs on a separate track's members (the fourteenth), and where a criterion's text ends (the sixteenth), whose advisory it declined. It read six and filed none: the fifth, sixth, seventh, ninth, fifteenth and seventeenth. It says nothing below blocks this instance's next order.

The pass read each answer against the kit it had just taken. v1.14.0 predates all of them: the executor's root still names the flag, a target order's review still binds the launchpad where no target is named, the scratchpad grant still builds the older path (five workers of this pass were refused a write there and wrote to the session scratch), and the two sentences are not in the guide this instance holds. So no entry's `answered` changes: the field takes the version of a taken release that answered the entry, and none has. The entries core declined keep `null` for the same reason. The two entries WO-048's final review added, on the wrapped draft publish and on the final-review briefing, were written after core's pass and are unanswered. This document holds no block for core, and the pass appends no entry of its own: nothing the kit did in this pass went wrong that the file does not already hold.

### The closed order

WO-048 closed on 2026-12-14: DotLn-Angular #23 merged at `220a2487` and `DotLn Angular v0.16.0` was published from it. It passed its first verification with twelve of twelve criteria and its first final review. Its implementation took 2 h 29 min against the 3 to 6 hours estimated. `plan failures` since the last pass shows no failed judgment, one correction (WO-048-D017, the verifier's stop to ask approval for the draft), one escape and one finding of new scope at final review, fourteen interventions, one host denial and two long phases. `plan conditions` reads no numeric reopening condition as holding.

The escape is the pass's subject. The final review judged the use criterion met on its own session and then left Camp playing: inside a minute it settles into a standing clump at the windbreak's ends with its needs at the ceiling (WO-048-D019). The same review found that a ten-second comparison of two rules can end level (D020), and the verification that the page does not say how the compared figure is formed (D015).

### The scene as it stands

Two workers read the engine and the scene feature at `220a248`, and the pass then ran the engine alone, outside any test runner, with six read-only probes kept in session scratch. The run reproduces the 61 hashes of Camp's pin, so it is the run the page makes.

The released Camp was left for 18,000 ticks under Simple selection, the rule it opens with. Over those five minutes none of its 290 uses begins inside the reach the page draws: the median distance at which a use begins is 9.5 field units at the cookfire against a drawn reach of 4, 14.9 at a bunk against 2.5, 8.5 at the bench against 3 and 7.3 at the dartboard against 3. Pieces waiting for a bunk stand a median 16 units from it. From the second minute the four needs have mean levels of 90, 88, 99 and 90 of 100 and spend 66%, 53%, 95% and 60% of piece-time at the ceiling, the bench begins between one and three uses a minute, and standing pieces spend 22,634 piece-ticks within six units of the windbreak's ends. No two pieces touch in the engine's count at any tick, so what the final review saw as overlap is the drawn figures.

The cause is in four places of `mind.ts` and `simulation.ts`. An arrival is admitted inside the kind's reach widened by the square root of the crowd bound for the prop, and twice that for a piece held up. An arrived piece is given no steering and stands where it stopped. A use starts for the first waiting pieces wherever they stand. An errand ends where its use ended unless an objective drives the piece. The camp's rates then ask each piece to be using a prop for about 105% of its time before it has walked anywhere (a need at rate r under a relief R is held level by use during r/R of the time, and the four shares with the bunk's and the dartboard's costs sum to 1.05), and two one-place bunks relieve at most half the rest twelve pieces build up.

With the rates lowered to 3, 1.5, 2 and 2 points a second and nothing else changed, the same engine under Simple selection gives mean levels of 57 to 71, between 0% and 17% of piece-time at the ceiling and 17 to 25 uses of each kind a minute, and the three rules leave mean discontentment of 1.95, 1.88 and 1.22. Lower still, at 2.5, 1.2, 1.6 and 1.6, the rules no longer differ: 0.82, 0.82 and 0.84. So the rules stay apart only while something in the camp is short, and the standing is a separate fault that no rate repairs: at the lowered rates every one of 421 uses still begins outside the drawn reach, and pieces wait for a bunk a median 14 units from it.

A third reading decided Camp's starting values. At 3, 1.5, 2 and 2 with the press level at 45 a piece is on no errand for 0.2% of its time and no such spell lasts two seconds: some need always presses. A grid of ten settings showed the trade: the more time pieces have to themselves, the less the rules differ. At 2, 1.7, 1.2 and 1.2 with the press level at 70 the released engine gives mean levels of 55 to 61, at most 3% of piece-time at the ceiling, 12 to 21 uses of each kind a minute, 8% of piece-time on no errand in spells of which 25 last four seconds or more, among all twelve pieces, and Timing 22% below Simple selection in mean discontentment; over twenty forks Timing's sixty-second mean is lower in all twenty, by 0.20 at the least. At 1.5, 1.6, 1 and 1 with the press at 70 the spells are longer and Timing's lead falls to 10%.

The comparison was run as the page builds it. With Overall utility given to all twelve at each of twenty ticks between 600 and 14,400, the after figure is lower in 9 of the twenty over the page's 600 frames, in 19 over 1,800 and in all twenty over 3,600. Timing's is lower in all twenty at every window. At rates of 3, 1.5, 2 and 2 the last sample favours Overall utility in 9 of twenty over 3,600 frames while the mean over the window favours it in 19, which is why the compared figure becomes the mean. The shelf's line for Camp tells the operator to try Overall utility and compare.

### The open orders against the released scene

Three workers read the ten sequenced orders and the four research orders against the target at `220a248` and against the kit as updated. No step of any order collides with what WO-048 changed: where an order edits a file WO-048 touched, WO-048 added to it. What they found stale is in the table of amendments below. WO-017 and the research orders WO-029, WO-030 and WO-032 needed nothing.

## Orders filed and amended

### WO-049, a camp that holds (D2 to D5)

**D2. The next scene order is the repair, ahead of orders, scent and talk.** WS-003's layout says a pass files the next item when WO-048 is released, the one the operator's play picks, and its list of unknowns left to that play whether the clump and the level comparison come first. WO-048 is released and no pick was given. The pass files the repair first, for three reasons. Each of the three planned items stands on where a piece waits and where it goes afterwards: a command is given to a piece that has a place to return to, scent leads a piece to a line, and talk needs pieces that stand near one another on purpose. The clump is what Camp shows a watcher after its first minute, under the rule of cool. And the operator remarked during WO-048's run that the pieces did not always keep clear of one another (ignored capture `wo048-execution-contact.md`, SHA-256 `a8e0aacf372e777d27e33b6607d433ac79c44a438afc9ac220cfdfa110fb4727`). The filing condition that occurred is WO-048's release. Reversal: the operator names another item; a pass files it ahead of WO-049, which activates only on the operator's phrase.

**D3. A prop step asks for the new manners.** A composition saved from v0.16.0 must replay to its frames (WS-003 rule 6), so the released manners stay in the engine and a prop keeps them unless its step carries a `line`. The released reader already admits an unknown numeric parameter (`isSafeStep` in `interpreter.ts`, `isNumberRecord` in `stored-scene.ts`), so no stored shape changes. The released Camp's composition and outcome are kept under new names and replayed, and they serve as the control for the five-minute rows. Reversal: none while rule 6 stands.

**D4. Where a piece stands, and where it goes.** A lined prop has a ground, spots on a ring inside it and a line of slots along its heading; a piece arrives at the back of the line, is called to a spot, and its use begins when it stands there. A mind holds a place, and an errand at a lined prop ends there: a use must leave its spot free, and a piece with nothing pressing needs somewhere to stand that is not the spot. The line is as long as its standing room and is not capped, because a cap would keep Simple selection out of the long line that tells it from Timing.

The pass walked each step of the Objective's session through these rules and the engine's `decide`, `tickNeeds` and `afterStep` before the reviews, and the walk changed four things. An edit of a prop replaces the prop at the base and releases every piece bound for it, so a turned line forms again in the order its pieces reach it, not the order they held. A piece whose use an edit cut short would have stood on a spot with no errand, so a cut errand goes on as a walk back. A place recorded at every setting out would have made the middle of a line a piece's home when a second prop drew it away, and one recorded once would have tied a sent piece to its old post; so only a piece on no errand records it, and a piece that chooses again on an errand keeps the one it has. And at the first starting values nobody would have been seen to come home, which the third reading above measured; the starting values moved and criterion 6 gained a row. Reversal: the design rounds, and the operator's play.

**D5. The five-minute rows and their figures.** Criterion 6 holds Camp to ten rows over 18,000 ticks. Four of them the released Camp fails as measured above, and the spec keeps that as a control in the tree. The figures are the planner's reading of a camp that holds: a mean level between 45 and 85 for each need, less than 30% of piece-time at the ceiling, at least 5% below the press level, at least six uses of each kind a minute, no piece held up beyond 120 frames, Timing at least 15% below Simple selection in mean discontentment, and at least twelve errands that end at their piece's place, among at least six pieces. The released engine at the starting values sits inside each band with room (55 to 61, at most 3%, at least 66%, at least 12 uses, a longest hold of 30 frames under each rule, 22%, and 25 spells long enough to walk home in among twelve pieces). The last is a reading of time on no errand, since the released engine has no walk home. The new manners add walking, which no probe could measure without building them, so the executor sets Camp's rates, press level, places and headings to meet the rows; that freedom is what keeps a correct candidate from failing them. Reversal: the operator's play judges the camp, and a pass moves a figure the play shows wrong.

The order has eleven criteria. Three are the house's fixed ones. Each of the other eight was asked the two questions product 14 sets.

| Criterion | Can a correct candidate fail it? | What ends the order if it comes back twice |
| --- | --- | --- |
| 2, what was saved before plays as it did | Only by changing a released file or the released manners; the six long hashes were computed twice at `220a248` and agree | the diff the row names shows the changed byte, and the released branch is restored |
| 3, where a piece stands | The geometry is a function of the prop; the tolerances (half a unit at a spot, 0.2 at a slot) are wider than the arrive steering's own 0.15 | the failing row names its case, and the case is small |
| 4, coming away | No: each row is one piece and one prop | the same |
| 5, new meets old | The row on a turned line was first written to keep the pieces' order, which the base's edit rule cannot give; it now states what the base does | the row's case |
| 6, Camp holds | Yes, if no setting of Camp met every row: time at home and a lead for Timing pull against each other. The executor's freedom over rates, press level, places and headings is the answer, and the bands were measured at a setting that holds both | a row no setting meets is recorded with the settings tried and returns to a planning pass, which moves the figure or the design |
| 7, reading it | No | the row's case |
| 8, the comparison | The fourth row needs Timing to beat Simple selection by 0.05 at five ticks; the smallest gap measured over twenty forks at the starting values is 0.20 | Camp's settings, as for criterion 6 |
| 9, the page at every size | Only by a baseline taken on another system, which the carry-in covers | the visual diff |

`work-orders index --check` printed two criteria advisories for the order and both were read. Criterion 2 named `HEAD` in a comparison of two blobs; the row now gives the two files' digests and names no revision. Criterion 6's percentages are shares of the run the spec computes, not a count or cost of the order's work, and they stand.

### Amendments

Each sentence below was read against the target at `220a248` or the kit at v1.14.0 before it was written.

| Order | What changed |
| --- | --- |
| WO-040 | Its pair is WO-049; WO-048's merge is named as having changed none of its files. The two orders' named files were intersected and share none. |
| WO-045 | 21 of 37 rail tools have studies, at `220a248`; the four of the `mind` group have none. WO-048 is named as merged, with the two e2e specs it also extended. An unmet criterion's class goes in the handoff record's `evidence` (D1). |
| WO-035 | The catalog's figures at `220a248`: 145 typed, 1,891 untyped, 1,427 background, 1,483,834 registered bytes. The reading mapper's and the facade's line numbers. The inspector's tables also name the four `mind.*` rows. |
| WO-008 | The head pair's name, twice. Its nineteenth step now records the pass and commits the order's records before `target-records`, as the profile's route says. |
| WO-044 | Its context bytes at `220a248` (306,501); WO-048 as merged. |
| WO-018 | The shelf lists four scenes; `scene.facade.ts` line 493; WO-048 among the merged; the sequence named without a date; `catalog.md` at 47 KB. |
| WO-043 | Three line numbers of `check-catalog.mjs`, two of the schema and one of `toolbox.ts`; WO-048 among the merged; `catalog.md` at 47 KB. |
| WO-046 | The starter it names is v1.14.0, and the inventory it cites is the one at its pin. Its re-pin waits, as below. |
| WO-016 | The re-reading is dated at `220a248`: 28 whole-page baselines, and no cited code file changed. |

Five open orders say that the launchpad commit named in the filed records' footer holds them. The sentence is still true of the Markdown records, which carry the footer, and the profile now says what is filed without one, so the orders are left as they read.

## Register

The register held four rows without a disposition, all from WO-048's close.

| Source | Disposition | Evidence and reopening |
| --- | --- | --- |
| WO-048-D019, Camp left playing | Allocate to WO-049 | D2 to D5. Reopen if WO-049 is withdrawn or closes with its criterion 6 unmet or waived, or the operator judges the clump acceptable. |
| WO-048-D020, a comparison of rules that ends level | Allocate to WO-049 | Its criterion 8: sixty seconds where a branch has a mind step, and the mean as the figure. Reopen as above for criterion 8, or when the operator finds ten seconds enough. |
| WO-048-D015, how the compared figure is formed | Allocate to WO-049 | The third row of its criterion 8. Reopen as above, or when the operator judges the figure clear as it reads. |
| WO-048-D018, the kit carrying the rule on the draft at verification | Defer | The rule stands where an instance can put it: the operator record, the profile's publish route from this pass, and WO-049's carry-in. The kit's half is core's, `FOR-CORE.md` carries it, and v1.14.0 does not answer it. Reopen when a taken release states the rule in the verifier's root or stops a wrapped publish helper, or a verifying session again stops to ask. |

The four were applied as one batch against register revision `3823d1f1`. The register holds 253 rows: 137 settled, 47 allocated, 44 deferred, 15 declined and 10 duplicates, and none without a disposition.

All 47 pending rows' reopening conditions were read. Those that open with an order's merge name WO-046, WO-017 or WO-016, none of which has merged, or WO-015 together with the operator's word, which was not given. The row on the three reviews as a kit step waits on a core order the v1.14.0 guide still names as carrying it. `followups --touching`, run over WO-048, WO-047 and eighteen files WO-049 changes, matched ten rows: the four above and six deferred ones, each left as it is. Four are design rounds the operator resumes (WO-037's hit markers, WO-047's two and WO-048's need marks, which WO-049 leaves alone by a non-goal). The row on a crowd under priority steering reopens on the operator's play. The row on a number's box hiding a piece reopens when an order changes the label painter or its mapper, and WO-049 changes neither.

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
| Orders, scent, or talk and care filed now, ahead of or beside WO-049 (NoOp) | D2. All three change the scene's files, so they run one at a time, and each is designed against a piece that waits and returns somewhere. The operator gave no pick. | The operator names one, or WO-049 is released. | The operator has played a camp that holds. |
| The clump deferred and the comparison's two rows filed alone (NoOp) | The comparison's pin needs a Camp in which the rules stay apart, which is the re-authored one; and the shelf's line to try is rewritten with Camp either way. Split, the second order would re-pin the first's Camp. | The operator asks for the comparison without the standing. | The standing is declined as a design. |
| Camp's rates lowered and nothing else (NoOp) | Measured: at lowered rates the needs move and every use still begins outside the drawn reach, with pieces waiting a median 14 units from a bunk. | The operator judges the standing acceptable once needs move. | A release is wanted before WO-049 can run. |
| Every errand a round trip, with a piece choosing only at its place (NoOp) | It would show homes in any camp and needs no tuning, and it doubles every walk and has a hungry, tired piece go home between the fire and the bunk. The chain is the more lifelike, and criterion 6's row on coming home holds Camp to showing both. | The operator's play finds pieces turning back and forth between home and props, or no setting of Camp meets the row on coming home. | Camp has been played with the chain. |
| A camp generated from a seed, as a planned item (NoOp) | The executor's standing question on procedure is asked in WO-049's one addition; a generator is a second design and no direction names it. | The operator asks for generated scenes, or an executor's answer to that question proposes one. | Lines and places exist for a generator to lay out. |
| WO-046 re-pinned to starter v1.14.0 (NoOp) | Six orders stand ahead of it, and the starter released again since the last pass. Its text says its facts are as of v1.4.0 and that the pass before its turn re-pins them. | WO-046 is within two orders of the head, or the operator moves it. | The pin can be set at the pass before activation. |
| The ten road orders' pins removed, or their criteria cut again to product 14's form (NoOp) | As the 2026-12-13 pass recorded: a pinned start works, and no order has returned from a judgment since. `plan failures` shows no failed judgment in this instance since that pass. | An order returns from a judgment on a criterion that holds several behaviours, an order within two of the head is amended for another reason, or the operator asks. | A re-cut order's controls can be run at the base it will start from. |
| A standards pass over the scene's code (NoOp) | The engine grew from 154,841 to 182,716 bytes with WO-048, in two new modules; no reading found a function in the hundreds of lines. WO-049 extends `mind.ts`, and its one addition asks whether the code is beautiful. | A reading finds a function in the hundreds of lines that is not a table, or a model file carrying presentation. | WO-049 lands and its additions are read. |
| A refill of the research track (NoOp) | Four orders are queued and none has started; WS-002 rule 6 refills below two. | The queue drops below two. | Capacity is free again. |
| An entry for core from this pass (NoOp) | Nothing the kit did here went wrong that `FOR-CORE.md` does not hold: the one refusal met, the scratchpad grant, is its thirteenth entry and core has filed it. | A later step of this pass meets a kit fault. | The operator next carries entries to core. |

## Sequence

WO-049 leads beside WO-040. The two share no file: one works in the scene and its engine, the other in the studies and their messages. WO-008 follows by itself, then WO-045, WO-044, WO-035, WO-046, WO-017, WO-016, WO-018 and WO-043 one at a time. WO-048 left the list on its close. The research track's four orders, WO-029 to WO-032, keep their place in WS-002, a separate track, and run apart on spare Codex capacity, each in its own worktree. The eleven road orders stand in the sequence, and no open order is on a trigger, held or parked. [Current sequence](../sequence.md)

What the operator sees after each sequenced order lands (WS-001 rule 24):

| Order | On screen afterwards |
| --- | --- |
| WO-049 | a ground at every prop and a line where pieces wait; a piece that walks up when called and goes back to its own place; Camp left playing with its needs rising and falling; a comparison of minds over sixty seconds that says what its figure is |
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

WS-003's layout reads the scene at the released commit, names WO-048 as released and WO-049 as its third member with the reason it comes first, gains one unknown (whether a line of standing pieces gets in a walker's way) and rewrites the one on Camp, and its member table, dependency plan, delivery states and marked block gain WO-049. WS-001 says both scene orders are released and WO-049 leads beside WO-040, and its table of what each order puts on screen gains WO-049's row. The profile's facts moved to the target's `main` of 2026-12-14: the reviewed source, the release, one release row and the scene map's opening sentence. Its publish route says in its first step that the verifying session opens the draft itself in the helper's exact spelling, and in its third that the two judgment records are committed and filed with the reports. The sequence's marked list has WO-049 in WO-048's place. The idea ledger registers the pass. The generated index and the lineage index are regenerated. `FOR-CORE.md` is unchanged.

## Rules recorded

The dispatch set no rule. WS-003's rules are unchanged.

<!-- dotln-rules-recorded:start -->

```json
[]
```

<!-- dotln-rules-recorded:end -->

## Process cost

Five workers on the instance's `default` worker for Claude served the pass before it was reviewed: two read the engine and the scene feature, and three read the fourteen open orders against the released target and the updated kit. Each wrote its report to session scratch. The parent was the sole repository writer, and it wrote nothing in the target, which it read at `220a248`.

The pass's own measurements were six read-only probes in session scratch, each run under the bounded wrapper with the target's engine loaded through the runtime's type stripping; 18,000 ticks of Camp take under a second, so every figure in this document was cheap to take twice. The design walk of D4 was done before the reviews, as the last pass's cost account asked, and changed three rules.

## Validation

The starter update passed kit verification, the harness check and all 15 document tasks before its merge, and kit verification and the harness check again on `main` once the session had finished it.
