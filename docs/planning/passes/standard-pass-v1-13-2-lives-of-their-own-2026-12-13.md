# standard pass v1 13 2 lives of their own — 2026-12-13

## Dispatch and capture

The operator asked on 2026-12-12 for a standard planning pass and the latest starter, and on 2026-12-13 said the update was merged. Both messages are in ignored intake under `docs/intake/notes/`:

| Capture | SHA-256 | Received | What it says |
| --- | --- | --- | --- |
| `planning-2026-12-12-upstream.md` | `ff9c3db3880e2ab9f4b07b5e909ee48e28a94fe5d1a33f5ed14ce9a836242098` | 2026-12-12T22:36:08Z, the dispatch's journal row | a standard planning pass, and the latest upstream release taken first |
| `planning-2026-12-13-update-merged.md` | `e26503a3fa1e36c2f4dfd9a03739eccbaf7dfd970a8d677cfbc999743b8ba62d` | 2026-12-13T03:55:14Z | the starter update is merged |

The instance began on clean `main` at `4bbb037` with WO-047 closed and no order active. No order was activated by the pass.

## Readings

### The starter update (D1)

The starter's `main` carried v1.13.2, thirteen releases past this instance's v1.5.1. The preview planned 141 replacements, 17 additions, 0 removals and 0 refusals. The merge had no conflict; the emit wrote 37 surfaces, the kit verified 1,131 files, and the document gate passed 15 of 15 tasks in 0 h 1 min on the update branch. The operator merged the update as #85 at `99a22a9b` on 2026-12-13 at 03:55 UTC. The session finished it on `main` with the operator's request named, the emit wrote the 37 surfaces again and the harness check passed, and the planning branch was opened from that commit.

| Release | Consequence for this instance |
| --- | --- |
| v1.6.0 | The third failed judgment of one activation holds an order, verification and final review sharing the count. This instance is advised at the third; a drive stops there. No order here has failed two. |
| v1.7.0 | A target order may name the repository alone and start from its base branch's tip. WO-048 is the first order here filed so (D3). An order filed with a commit keeps its pin. Target worktrees are created with the clone's Git hooks off. |
| v1.8.0, v1.8.1, v1.10.0, v1.13.0 | How a session behaves in a turn: it takes the route it recommends and ends a turn only for a pause, a block the operator must clear or a task of its own; a message that arrived while it worked is marked; it answers the operator first and once. `continue-unfinished-turn`, which continues an unfinished dispatch once, is off until the operator elects it in `dotln.config.json`. |
| v1.9.0 | The launchpad's emit also refreshes the guards of registered target worktrees. None is registered today. |
| v1.9.1 | The follow-ups command's usage names the fields of a request, which answers this instance's entry of 2026-12-01. A refused `update --finish` lists the paths in its way. |
| v1.9.2, v1.13.2 | Prompts and the status command read a long gate record in bounded pieces. Nothing printed changes. |
| v1.11.0 | A review worker's result is one validated record with a typed row for each item, which answers the entry of 2026-11-14 on a refused Items table. The earlier in-session recorder is retired. |
| v1.12.0 | At a second failed judgment a fresh planner and refuter re-cut what came back, and a final review that finds a blocking defect returns it to repair, which answers the entry of 2026-11-19. |
| v1.13.1 | A reviewer is told to publish in the spelling the emitted rule admits. |

The update also brought [how work runs](../../product/14-how-work-runs.md), which says what a criterion is, what a planner runs before it files, what an order's first step runs, and the four standings an open order can have. The pass read it and the changed planning section of product 07 after taking the update and before drafting, and wrote WO-048 and the amendments under them.

No release's Read before upgrading asks anything of this instance. Three of the nine open entries of `FOR-CORE.md` are answered and marked; six stand. The pass adds two entries of its own there: the host's scratchpad, which the planner's grant no longer matches under the host version this session ran, and the kit's page on how work runs, which asks of every open order a line in the marked list and a standing that an instance with a second workstream has no way to give.

### The closed order

WO-047 merged as DotLn-Angular #22 at `0f03947b3b13466f3b5a12e8113eb0bc810e411a` and was released as `DotLn Angular v0.15.0` on 2026-12-01. Its implementation took 3 h 9 min against the 10 to 16 hours the last pass estimated, its verification 0 h 44 min and its final review 0 h 33 min, and its first verification passed twelve criteria of twelve. `plan failures` held no failed judgment since the last pass, one correction (WO-047-D011) and fifteen interventions, and the numeric conditions held none. Neither repository has an open issue. No open order has started: every control log is closed and the only worktree is the main checkout.

Of the six orders the last pass readied to run side by side, WO-047 ran and the other five did not start.

Rule 31 asks each pass to read the code landed since the last one. Over the 38 TypeScript files WO-047 changed, the longest function is the scene's table of words, `sceneLabels`, at 155 lines; the next is 67 lines, in `scene.facade.ts`. Three signatures WO-047 added take five positional parameters (`readFireSettings`, `clearEarlier` and `placeHit`), beside seven older ones in the engine and the reading mapper. The facade is 1,144 lines. None of this is residue an order is owed for; WO-048 holds its own functions to four parameters and keeps its state out of the facade.

### The scene as it stands

Five research workers read the engine, the scene feature with WO-047's records, and the ten open road orders against the target's `main` at `0f03947`. What the scene holds is in [WS-003's layout](../../workstreams/WS-003-scene-toolbox.md#what-exists). The readings that shaped the plan:

- The item the last pass kept as lives of their own holds four designs when read against the code. Needs with props is one. A command on a unit is a second: the house menu opens only from its own trigger, a right-click on the field is the send and two specs hold it, and a unit card needs a place in a column whose rounds are delayed. Scent is a third, a second mechanism over the tile graph with a heat layer. Care is a fourth: restoring health needs a heal in the frame's contact feed and a label for it, which reopens two of WO-047's decisions.
- One objective is the only place a unit heads for. Five places in `simulation.ts` and `path-following.ts` read it for a unit: the seek, arrive and flee terms, the cruise test, priority steering's seek group, the goal a stall is measured against, and the route planner. A route is planned only for a unit that carries a path tool.
- `isAtRest` reads bullets, impacts, reach and motion only, so a still unit whose need pressed later would never set off, and the page pauses a run at rest.
- The compare runs the branch before a fork against the branch after it for ten seconds from one seed, and shows only the strip's instruments.
- The demo plumbing is written for two demos by name: the shelf's type, the fixture checker's choice of validator, the outcome form's required combat facts and the engine spec that pins them. WO-047's final review left that to the next demo's order.
- A system's emoji are not the repository's: the scene's baselines are pixels compared in CI.
- The seven rows of the catalog's section on goal-oriented behaviour that name the soldier scene are untyped. Three are selection rules a prop can serve, two plan over sequences of actions, which one use of one prop does not have, and one is scent.

## Orders filed and amended

**D2. Lives of their own is filed as WO-048, one design cut against the scene as released.** [WO-048](../../work-orders/WO-048-scene-lives-of-their-own.md) is pieces that look after their own needs, opened as Camp: four needs, a unit's own errand to a prop, props as field steps, the three selection rules typed as rail tools, need marks and errand lines that switch, discontentment as a compared series, and a third demo with its own outcome form. The command, the unit card and scent become planned items of their own, and care moves to the item whose demo has wounds; [WS-003's layout](../../workstreams/WS-003-scene-toolbox.md#the-way-there) carries the recut and the design kept for them is below. Which of the three comes next is the operator's to say after playing Camp.

Three choices in it are the pass's and the operator can strike them at the merge. An order to go comes before a mind: a piece that is sent drops its errand, and tends its needs again once its group has arrived. A camp plays until the operator pauses it, since a mind always has work. Props are drawn as marks from the field skin and not as emoji.

**D3. WO-048 names the repository alone.** It starts from the tip of the target's `main` (v1.7.0) and its first step requires that tip to contain `0f03947`, the commit it was written against. The fourteen orders filed before it keep the pins they were filed with: each is written round its pin and integrates the target's `main` by its own first step.

**D4. Twelve criteria, each with a control, and what the pass ran.** Product 14 asks for about ten criteria at most. WO-048 holds twelve: nine behaviours, and the three every scene order here carries, which are its use, its design rounds and its gates. WO-047 held twelve in the same forms and passed all of them at its first verification; WO-048's placement line says why one verification can hold these. Each of criteria 2 to 10 names a planted fault. None can be planted before the behaviour exists, so the pass ran none, and the executor runs each when its part is built (product 14 §2). What the pass read at the base, at `0f03947`:

| Base fact | How it was read | Result |
| --- | --- | --- |
| The four rows WO-048 types are untyped | the rows' `status` and `faces.transform` in `tools-aifg-a.json` | `aifg-a:346`, `349`, `350` and `351` are `untyped`, each with a reason |
| The engine runs neither new kind and no prop step | `interpretedKinds` and `fieldKinds` in `interpreter.ts` | twelve kinds, none of `mind.*`; four field kinds, no `field.prop` |
| The rail has six groups | `railGroupOrder` in `tool-mapper.ts` | `move`, `ways`, `group`, `avoid`, `form`, `fight` |
| The catalog admits a typed row with no parameter | `typedTransform.params` in `tool-v1.schema.json` | `minItems` 0; three rail tools have none today |
| The base's suites pass | the target's CI run 46558194901 on `0f03947` | `checks` and `visual` both succeeded on 2026-12-01 |

The registered clone has no installed dependencies and the pass installs nothing into it, so the suites were not run again; WO-048's first step runs them at its started base before any source changes.

For each criterion the pass also asked what the criteria review is not asked (product 14 §2): whether a correct candidate can fail it, and what ends the order if it comes back twice.

| Criterion | Can a correct candidate fail it | If it comes back twice |
| --- | --- | --- |
| 1, use | Its steps cannot: each is something the served build does or does not do. The judgment rule 28 asks of the verifier can, and that is the operator's rule; a failure names what was seen and at which size. | The named faults are repaired. If two verifiers return on taste and name no fault a repair can reach, the steps stay and the look goes to the rounds, which is a smaller promise and takes the operator's passage in the order. |
| 2, what was saved | No. Each row compares bytes or replays a kept save, and the base its diffs name moves with an integration (step 1). | The diff or the replay names the value that moved. The candidate changed an old save's run, and that is repaired. |
| 3, a need looked after | Only by a fixture laid out so that pieces cannot arrive. The Design counts a piece stopped as near as the crowd lets it come as arrived, so twelve at one cookfire are served. | The case's fixture is read against the Design's rule of arrival first. A Design that cannot serve the twelve is amended; the row is not narrowed. |
| 4, the rules differ | No. Each row is a fixture built so that two rules part, and a tie has a stated order. | A fixture that cannot part two rules is rebuilt from the scores the rules give; the rules' definitions are the catalog rows' and stay. |
| 5, an errand ends | No. One case for each cause, and one function ends an errand. | The case names the cause that kept its errand, and that path is repaired. |
| 6, a prop is a field step | No. | The failing row names the step, the store or the import path at fault. |
| 7, the rail's four tools | No. The Design's table is frozen at filing and the order writes the four rows from it. | The rows are corrected to the table. A change to the table is an amendment. |
| 8, a mind can be read | No. The browser rows run in Camp, whose pinned run fixes when an errand and a wait occur. | The message or the painter call the row names is repaired. |
| 9, Camp is pinned | Yes, where Camp's steps give no wait at a full prop, or two rules that do not part in the ten seconds the page's comparison runs. The steps are the order's own, and its Design says they are built to do both. | Camp's steps are changed until the run holds the three events and the comparison parts, and the outcome is pinned again. If no layout of five props does so, the Design is amended. |
| 10, the page holds | Yes, on a host other than the one the baselines were made on: they are macOS renders (the profile). | A visual run that cannot use the baselines neither passes nor returns (product 14 §3). An overflow or an axe finding names its node and is repaired. |
| 11, the rounds | No. Each thing the operator can do, an unanswered pair included, has a record that meets it. | The missing record is written from the session's captures. The operator is asked nothing. |
| 12, the gates | No. The order adds no dependency, and its base moves with an integration. | The failing command is repaired, alone where it fails alone and under the recorded load where it needs that. |

**D5. The rounds criterion records whatever the operator does, in every open order.** The seven orders the last pass left carry WO-047's form now: WO-008, WO-044, WO-045, WO-046, WO-016, WO-017 and WO-018. Every pick is kept, and how the rounds stood at handoff, with the candidate that shipped, the last one picked or the first-named where none was. This settles WO-024-D027's follow-up.

**D6. The draft at verified is named in every open order's own text, with a title in the operator's form.** Each of the eleven road orders names its branch, its title in the operator's form, the body file and the record, and says that the body carries no launchpad identifier: the publish helper refuses one in a target's pull request, and several Objectives name an order or a workstream. This settles WO-024-D031's follow-up; the profile's route says the same of every order. The four research orders named the step at the last pass and take two changes here: the same sentence on the body, and a title in the operator's form. Theirs were conventional titles, which the target's title workflow decorates and keeps, as its pull requests #11 to #14 show (`:sparkles: feat: …`); the operator's form is a gitmoji and a subject (WS-001 rule 20), as every pull request since #15 has it.

**D7. The ten road orders were read again against the scene as built.** The last pass deferred this to the pass after WO-047's merge. Each was read whole against the target at `0f03947` and against the starter the launchpad now carries. Three workers drafted the changes in scratch, each with a record of what it changed and how it checked it, and the pass read every changed hunk against the target before taking it. Each order's own text carries one sentence naming what this pass changed. Beyond D5 and D6:

| Order | What the reading changed |
| --- | --- |
| WO-040 | It runs beside WO-048, where it ran beside WO-008. The two share no file; 82 of the movement studies' files import the scene engine WO-048 extends, so whichever merges second integrates and repeats the Tools project's specs. |
| WO-008 | D8. The gap re-read: which test setups start a mock server, the browser specs that run without a session, and the build profiles. Its comparisons name the started base, which an integration replaces. The specs' cross-tab channel has a fallback, as its signing already had. The ready publish names the target body the profile's route names. |
| WO-045 | D9. The gap re-read: 120 studies in six works, 21 of the 33 rail tools studied, four families fed by one builder each. Criterion 3 says what equal means, criterion 5 names the corpus test, criterion 6's search with no path is a spec fixture, and a critic the host refuses has a record. It names the files WO-048 edits ahead of it. |
| WO-044 | WO-024 has merged, so the counts are re-read (538 nearby concepts, 280 of them with no study) and its edge says so. Candidate A's columns have a rule for a seventh work. It names the files WO-045 edits ahead of it. |
| WO-035 | The counts re-read: 141 typed rows, 1,895 untyped and 1,427 background, and 346 titles in six work catalogs. The board's word tables keep their words for the five combat rows WO-037 typed. Its inspector step names a tool outside the `fight` group, its fixture comparison covers the scene's fixtures, and the memory observation says what is recorded where the browser gives no measure. |
| WO-046 | A carry-in says its starter and core facts are as of starter v1.4.0 and stops an executor that starts before a pass re-pins them (NoOps). |
| WO-017 | Its check over several projects takes the form the kit admits. Criterion 2 names how the local environment is primed and removed. |
| WO-016 | D10. The gap re-read: 27 whole-page baselines against 23. The machinery messages' testing copy and its check are named, criterion 7 places Replay for a visitor who is not signed in, and criterion 10 says what a reload does. |
| WO-018 | D11. The scene's demo shelf is named apart: Numbers, Gauntlet and Camp are demos and no toy, and the page is the toy shelf throughout. |
| WO-043 | D12. Its line references are re-read and its message steps name WO-035's spec. Which four of its six sources are in copyright is recorded as unknown, with the guard that covers all six. |

**D8. WO-008 gives the production build its provider setting.** The order promised a provider swap that changes configuration and nothing in the Angular code. At `0f03947` only the development `local` build takes `auth` from `DOTLN_AUTH`: the production `configured` profile replaces the environment with one whose `auth` is `null`, and the generated public settings carry the API's address and the flags alone. The pass kept the promise and added the setting, in the priming script, the public settings and the production environment, with one tooling case; narrowing the Objective to development builds was the alternative. The order's gap has recorded since it was filed that the operator's later provider is to drop in through configuration. Reopen if a provider's settings are to reach the client another way, such as a document the app fetches when it starts.

**D9. The A* study reads every number from the engine's trace.** Candidate A prints the cost so far and the estimate in each cell the search has touched, and the trace kept neither: both were locals of the search. The trace's step gains the expanded cell's cost so far, estimate and priority, and each pushed cell's cost so far and estimate, its two existing fields unchanged, with an engine case for two invariants. The study computing its own numbers was the alternative, and the catalog's rule is to call the engine where it has the behaviour. If the rounds remove A, what only A read leaves the drawing and the builder, and the trace keeps its fields. The frame hash reads positions, velocities and health, so the new fields move no pinned outcome. Reopen if a run's stored routes grow enough to matter in the scene's memory reading.

**D10. WO-016's copy of a stored value it cannot read belongs to the shared feature.** The order keeps a stored list of ideas it cannot read under a second key and drops nothing. The persisted-state feature tells its user that a value was unreadable, hands over no bytes and keeps none, so the order had no way to do that without reading the browser's storage beside the feature. The feature gains an optional setting that keeps the unparsed string under the key with `.unreadable`; its four users are unchanged. Reopen if a store needs the unread bytes for more than keeping them. WO-016 and WO-008 both change the shell, and that makes no typed edge (product 14 §4): WO-016 says which text stands.

**D11. WO-018 depends on WO-035.** The toy page names each resolved tool by its row's title. WO-035, which runs ahead of it, registers the mined rows' text with the translator and gives one resolver for a title, so a title rendered as data after that would be a new string outside the message system. The edge is typed in the order and in WS-001, because the toy page cannot be built to rule 9 without what WO-035 delivers. Reopen if WO-035 is withdrawn or moved behind WO-018.

**D12. WO-043 runs no design pair, and says so.** It lands rows and six designed toys and no page. Rule 25 asks a pair of every order that lands a page; the order now states that it lands none, that the maxim takes the reading's own type and measure and each new work's colour follows the six works' pattern, and its assumptions for the operator's review name both. Reopen if the order comes to land a page.

### Design kept for the planned items

The pass that files one of these starts from this design. Each is written against what WO-048 builds and is filed when WO-048 is released, so that it is written against released code.

**Orders.**

- **The errand widens.** An errand's destination becomes a prop, a point or a unit by its roster number, with an action code and whether a command or the unit's own mind set it. A command's errand comes before a mind's, and an order to the objective before both. The step `errand.go` sets one from the page, joins the transform enum and the scene's kind lists as `objective.set` did, and has no rail entry (WS-003 rule 5).
- **The menu and the card.** With units selected, a right-click on a prop or a unit opens a menu of what the selection can be told to do there, and a right-click on empty field stays the send. The house menu wrapper opens only from its own trigger today, so the item adds opening at a point and a hit test for the press, and the two specs that hold the send stay green. The text layer offers the same commands as buttons. With one unit selected a card reads it: its health and needs, and what it is doing and why, which WO-048's row sentence already says. The first pair is the card docked in the right column against the card floating beside the unit; the pass that files it reads where WO-047's delayed rounds then stand, since the card shares that column.
- **What it meets:** selection, WO-048's props and minds (a piece told to use a prop, then left to itself again), walls and routes, formations (a formed piece is told nothing), and saved compositions (an exported `errand.go` step replays).

**Scent.**

- **The signal.** `mind.scent` (`aifg-a:356`) plans nothing. Each prop gives off a signal for the need it relieves; the signal spreads through the tile graph, weakening by `signal-decay` a cell and stopped by walls, and is worked out again when a wall or a prop changes and never each tick. A unit's errand is local: the centre of the neighbouring cell with the strongest signal for its most pressing need, read again as it moves, with no route planned.
- **What is drawn and read.** One need's signal as heat, switched as a layer, whose text equivalent is the strength at the selected unit's cell.
- **What it meets:** walls (the signal goes round them), WO-048's props and rules (scent compared with a planned rule from one seed, by discontentment and by distance walked), and the layer switches. Whether the frame budget holds with a heat layer is one of WS-003's unknowns, and the item measures it.

**Talk and care.**

- **Voices and conversations.** `channel.talk` gives the selected units a voice: a pace, a reach and a number of turns. Its row, `aifg-b:265`, is untyped today and the item types it. Two voiced units that are free and within reach stop, face each other, alternate lines and part after the turns, or sooner when a need presses or a command arrives. Talking relieves company, so the nearest voiced unit is something a mind can choose beside the bench. A conversation raises the tie between its two units, and a unit choosing a partner prefers the higher tie.
- **A line is two codes.** Its topic follows what happened to the speaker, read from the speaker's own state over a closed list a criterion gives as a table. Its variant is drawn from the seed. The feature maps each pair to a message with the partner's label as a named placeholder, and a spec holds the messages to the table the engine exports.
- **Casting.** The five typed `channel.policy` rows that name the soldier scene are interpreted for units, and only those: the scene-tool test comes to ask that a row's scene face names the soldier scene. Those rows select a channel today, so the item decides how a selection of units reaches them. A voiced unit that is hit, or within reach of a unit going down, shouts; the rows set the queue, the hold, the drain, the reach and the delay of what is heard, as the last pass's design states them.
- **What is drawn and read.** Speech is text, and the floating labels draw amounts only, so the item gives the label mapper and painter a second kind of label; it takes WO-047's follow-up on labels that hide a standing piece with it. Ties are lines whose weight follows the tie, a shout a ring out to its reach, and the text layer gains the chatter in the order said.
- **Care.** An aid post is a fifth prop kind. A use restores health, which needs a heal in the frame's contact feed and its label.
- **Night watch**, a firing line beside a camp, is pinned from the files it ships: a hit, a shout, its hearers, their next lines, and the wounded one mended at the aid post.
- **What it meets:** the fire tools, restart and replay, the text layer, and WO-048's needs (a hungry unit leaves a conversation for the cookfire).

## Register

The register held three rows without a disposition, all from WO-047's close, and two the last pass left part done.

| Source | Disposition | Evidence and reopening |
| --- | --- | --- |
| WO-047-D005, the delayed rounds on where the shelf and the layer switches sit | Defer | The rounds are WO-047's own and are combined with nothing (rule 25). WO-048 adds two switches inside the same disclosure and moves neither. Reopen when the operator resumes them. |
| WO-047-D015, the field height two open disclosures take | Defer | It belongs to the same rounds. WO-048's criterion 10 holds the browser spec's field heights with Camp added. Reopen with the rounds, or when the operator reports the controls crowding the field. |
| WO-047-D013, a number's box hiding a standing piece | Defer | WO-048 changes neither the label mapper nor its painter. The talk item changes both and takes it. Reopen as the row states. |
| WO-024-D027, the rounds criterion's pattern | Settle | D5. |
| WO-024-D031, the draft as a named step | Settle | D6. |

`followups --touching`, run over WO-048, WO-047 and the files the amendments newly name, matched eleven pending rows: the five above and six deferred ones, each read and left as it is. WO-037's hit-marker rounds are the operator's to resume. The row on a crowd's lateness under priority steering and the row on the shell's and the board's look reopen on the operator's play or word, and none was given. A routed formation stays a planned item of WS-003's third phase: WO-048 gives a piece in a formation no errand, so nothing in it needs a group to navigate. The Babylon painter waits for the operator to ask for 3D. WO-007-D019 names the persisted-state feature, which WO-016 now changes (D10); its item on writing only on a change has had an option in the feature since the first scene order, and its other items wait for the surfaces they name. Beyond the eleven, the deferred rows whose condition opens with an order's merge name WO-044, WO-046, WO-016, WO-017 or WO-043, none of which has merged, or WO-015 together with the operator's word, which was not given. The row on the three reviews as a kit step waits on a core order that v1.13.2's guide still names as not landed.

The five dispositions were applied as one batch against register revision `2d80c47c`. The register holds 248 rows: 137 settled, 44 allocated, 42 deferred, 15 declined and 10 duplicates, and none without a disposition.

## Red tags

The census read 87 standing documents, 760 records and 13 generated documents. Twenty-two standing documents were read by no observed session in its window, in which 44 of 100 sessions are unobserved. The kit tagged none of them, since a tag also needs that no entry point, link or program reaches the document. Neither this pass nor the one before it tagged a document.

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## NoOps

| Candidate (kind) | Reason and evidence | Reevaluate when | Useful when |
| --- | --- | --- | --- |
| Orders, scent, and talk and care filed now (NoOp) | Each is designed against the errand, the props and the layers WO-048 has not released, all three change the scene's files, and which comes first is the operator's to say after playing Camp. The design is kept above. | WO-048 is released. | The scene they are written against exists and the operator has played it. |
| The kept item filed whole, with the command, the card and scent (NoOp) | D2: four designs in one order. An order is one design, and the form that filed several in one is retired. | The operator asks for one release over several of them. | They are planned again from their end as one design. |
| The fourteen earlier orders' pins removed (NoOp) | D3. Each order's first step and its comparisons are written round its pin, and a pinned start works. | An order is amended for another reason within two orders of the head. | Its base guard is rewritten in the same amendment. |
| WO-046 repinned to starter v1.13.2 (NoOp) | Six orders stand ahead of it, and the starter released thirteen times since the last pass; a pin set today is stale before its turn. Its text now says its facts are as of v1.4.0 and that the pass before its turn re-pins them. | WO-046 is within two orders of the head, or the operator moves it. | The pin can be set at the pass before activation. |
| The ten earlier road orders' criteria cut again to product 14's form, one behaviour and one control each (NoOp) | The kit brings the form with the order template, for orders filed from now, and asks no re-cut of a filed one; WO-048 has it. The ten have stood through as many as 31 refutations with their steps keyed to their criteria, and `plan failures` shows no failed judgment in this instance since the last pass. Seven of the ten have an open order among their typed dependencies, so most of their controls could not be run at today's base. | An order returns from a judgment on a criterion that holds several behaviours, where product 14 §3's second failure cuts it with a fresh planner and refuter; or the operator asks for the re-cut. | A re-cut order's controls can be run at the base it will start from (product 14 §2). |
| A standards pass over the scene's code (NoOp) | Measured above: one function longer than 67 lines, which is a table of words; three five-parameter signatures added by WO-047. | A reading finds a function in the hundreds of lines that is not a table, or a model file carrying presentation. | WO-048 lands and its additions are read. |
| A refill of the research track (NoOp) | Four orders are queued and none has started; WS-002 rule 6 refills below two. | The queue drops below two. | Capacity is free again. |
| `continue-unfinished-turn` elected (NoOp) | A feature's election is the operator's, and no order here has ended a turn unfinished since the releases that say when a turn ends. | The operator asks, or a driven order stops with its dispatch unfinished and nothing to wait for. | Orders run unattended on Codex. |

## Sequence

WO-048 leads beside WO-040. The two share no file: one works in the scene and types four catalog rows, the other in the studies and their messages. The pair is the operator's standing form, a road order beside side work, and takes force by their merge. WO-008 follows by itself, then WO-045, WO-044, WO-035, WO-046, WO-017, WO-016, WO-018 and WO-043 one at a time. The research track's four orders, WO-029 to WO-032, keep their place in WS-002, a separate track, and run apart on spare Codex capacity, each in its own worktree. That they run beside the road is the owner's recorded direction ([the operator record](../../operator/README.md#what-the-operator-wants), Depth in batches, then a research track), which is the word product 14 §4 leaves to the owner; the index reads a separate workstream's members from the grouping, so they take no line of the marked list. The eleven road orders stand in the sequence, and no open order is on a trigger, held or parked. [Current sequence](../sequence.md)

What the operator sees after each sequenced order lands (WS-001 rule 24):

| Order | On screen afterwards |
| --- | --- |
| WO-048 | Camp on the shelf: twelve pieces that walk to a cookfire, bunks, a bench and a dartboard when a need presses, queue, and choose by one of three rules; props placed on the field; need marks and errand lines that switch; two rules compared by discontentment |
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

WS-003's layout reads the scene as released, carries the recut of its first phase, names WO-048 as its second member and lists what is unknown now. WS-001 says WO-047 is released and WO-048 leads beside WO-040, names `scene-v1` among the app's contracts, and its rule 9 names the check that refuses an untranslated template literal. The profile's facts moved to the target's `main` of 2026-12-01: the reviewed source, the release, one release row, one area row, and in the scene's map the five outcome files, the two scene schemas, the demos' addresses and the stored layers record. `FOR-CORE.md` marks three entries answered and gains two. The profile's publish route says of every order what D6 says of each: a target's title and body carry no launchpad identifier. WS-001's block and its table of typed edges gain WO-035 before WO-018 (D11), and WO-008's member row drops a place in the sequence it no longer has. The generated index and its companion page are regenerated from the sequence and the orders' headers.

## Rules recorded

The dispatch set no rule. WS-003's rules are unchanged.

<!-- dotln-rules-recorded:start -->

```json
[]
```

<!-- dotln-rules-recorded:end -->

## Process cost

[[COST]]

## Validation

[[VALIDATION]]
