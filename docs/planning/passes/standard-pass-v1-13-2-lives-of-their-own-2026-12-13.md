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

No release's Read before upgrading asks anything of this instance. Three of the nine open entries of `FOR-CORE.md` are answered and marked; six stand. The pass adds five entries of its own there: the host's scratchpad, which the planner's grant no longer matches under the host version this session ran; the kit's page on how work runs, which asks of every open order a line in the marked list and a standing that an instance with a second workstream has no way to give; the document check's list of long paragraphs, which counts an order's header fields and a workstream's marked block as paragraphs; the end of a criterion's text at its first blank line, which nothing a planner reads states (D18); and the refuter's subject, which lists a separate track's orders after the sequence with nothing to tell them apart.

### The closed order

WO-047 merged as DotLn-Angular #22 at `0f03947b3b13466f3b5a12e8113eb0bc810e411a` and was released as `DotLn Angular v0.15.0` on 2026-12-01. Its implementation took 3 h 9 min against the 10 to 16 hours the last pass estimated, its verification 0 h 44 min and its final review 0 h 33 min, and its first verification passed twelve criteria of twelve. `plan failures` held no failed judgment since the last pass, one correction (WO-047-D011), one finding its final review classed as an escape and repaired before the merge (WO-047-D017), and thirteen operator messages in WO-047's phases; the numeric conditions held none. Neither repository has an open issue. No open order has started: every control log is closed and the only worktree is the main checkout.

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

Five choices in it are the pass's, and the operator can strike any of them at the merge; the order's assumptions list them. An order to go comes before a mind: a piece that is sent drops its errand, and each errand it takes after its group has arrived ends back at the point it was sent to. A piece with a mind finds its way round walls wherever it heads, whether or not it carries a path tool. A piece reads the line at a prop when it chooses, and chooses again when a prop is placed, replaced or cleared, which is what lets a queue split. A camp plays until the operator pauses it, since a mind always has work. Props are drawn as marks from the field skin and not as emoji. The second and third came from the pass's reviews, which found that a queue could not split and that a sent piece had no way back; the base plans a route only for a piece with a path tool, and leaving a mind's piece to walk into a wall was the alternative. Reopen any of the five on the operator's word.

**D3. WO-048 names the repository alone.** It starts from the tip of the target's `main` (v1.7.0) and its first step requires that tip to contain `0f03947`, the commit it was written against. The fourteen orders filed before it keep the pins they were filed with: each is written round its pin and integrates the target's `main` by its own first step.

**D4. Twelve criteria, each with a control, and what the pass ran.** Product 14 asks for about ten criteria at most. WO-048 holds twelve: nine behaviours, and the three every scene order here carries, which are its use, its design rounds and its gates. WO-047 held twelve in the same forms and passed all of them at its first verification; WO-048's placement line says why one verification can hold these. Each of criteria 2 to 10 names a planted fault, and the three the house fixes take the control their form allows: the use session's is the base, where the order's first step records that the session cannot begin; the rounds' is the removed candidate's own files and function, listed before the removal; the gates' is each planted fault of criteria 2 to 10 failing a command the gate declares, and a line planted inside `dependencies`. Two parts of those three have no control an order can run, and the order's control lines say so: no program reads the entries of the rounds' record, which the verifier reads against the criterion's list, and that the gate's row holds every declared command is the launchpad's own check (`targetGateEvidence`), which its suite tests. No fault can be planted before the behaviour exists, so the pass ran none, and the executor runs each when its part is built, the clean arm first (product 14 §2). What the pass read at the base, at `0f03947`:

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
| 3, a need looked after | Only by a fixture laid out so that pieces cannot arrive. The Design counts a piece as arrived when it is held up within twice the prop's widened reach with a straight move to the prop clear for its body, so twelve at one cookfire are served. | The case's fixture is read against the Design's rule of arrival first. A Design that cannot serve the twelve is amended; the row is not narrowed. |
| 4, the rules differ | No. Each row is a fixture built so that two rules part, and a tie has a stated order. | A fixture that cannot part two rules is rebuilt from the scores the rules give; the rules' definitions are the catalog rows' and stay. |
| 5, an errand ends or is chosen again | No. One case for each cause, and one function ends an errand. | The case names the cause that kept its errand, or the prop step after which a waiting piece did not choose again, and that path is repaired. |
| 6, a prop is a field step | No. | The failing row names the step, the store or the import path at fault. |
| 7, the rail's four tools | No. The Design's table is frozen at filing and the order writes the four rows from it. | The rows are corrected to the table. A change to the table is an amendment. |
| 8, a mind can be read | No. The browser rows run in Camp, whose pinned run fixes when an errand and a wait occur. | The message or the painter call the row names is repaired. |
| 9, Camp is pinned | Yes, where Camp's steps give no wait at a full prop, or two rules that do not part in the ten seconds the page's comparison runs. The steps are the order's own, and its Design says they are built to do both. | Camp's steps are changed until the run holds the three events and the comparison parts, and the outcome is pinned again. If no layout of five props does so, the Design is amended. |
| 10, the page holds | Yes, on a host other than the one the baselines were made on: they are macOS renders (the profile). | A visual run that cannot use the baselines neither passes nor returns (product 14 §3). An overflow or an axe finding names its node and is repaired. |
| 11, the rounds | No. Each thing the operator can do, an unanswered pair included, has a record that meets it, and a removal is read by file and by the removed function's name. | The missing record is written from the session's captures. The operator is asked nothing. |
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

The pass's three reviews then changed all fourteen once more, and each order's sentence says how. Thirteen cite the profile for their publish steps and their dependency check (D13). Nine take changes of their own: WO-008 (D8), WO-045 (D9), WO-016 (D10), WO-046 (D14), WO-017 (D15) and WO-035 (D16), and three criteria that a wrong candidate could pass. WO-018's first criterion opens three toys and reads an unresolved tool's label on whichever toy names it. WO-044's fourth holds each work's link to its own work and follows a second work's. WO-032's third lets one of its seven studies with a mechanism keep no drawing, with its reason. The seven orders with a rounds criterion show a removal by the removed function's name as well as by file. The record of every finding is under Validation.

The second round changed eleven of them again, and the profile. In WO-048 arrival is one test for both legs of an errand, the rest rule reads every piece with a mind, the fingerprint holds each prop's numbers, and a prop cleared behind a piece coming back ends nothing. WO-008 (D8), WO-016 (D10, D13), WO-017 (D15), WO-035 (D16) and WO-043 (D17) take the changes those decisions state. WO-045 names the third place its record check reads a version: `studyProblems` reads a record's messages for v1 alone at the base, so a v2 record's keys would have been compared with its mechanism's steps, and a tooling case now shows the check reading a v2 record's text. WO-044's fourth criterion applies the query of a work that has no study, since all six shipped works have one and a handler that read the studied works would have passed. WO-032's third keeps the reasons for no model and for no drawing in two lists. The rounds criterion of seven orders admits a removed setting or declaration where the two candidates shared a symbol, since two layouts of one component leave no component, function or class to name.

The third round was one combined review of the second round's fixes, the last the ladder has, and it changed ten of the orders and the profile. In WO-048 a need is still rising only while it is below 100 at a rate above zero, so a need given a rate of zero no longer keeps a run awake; criterion 4 varies a prop's kind and its shape number as well as its numbers; the text layer keeps naming a used cookfire after a bunk takes its shape number; and criterion 8's control names the row the renderer's case stands in, which a row added in the second round had moved. The rounds criterion of seven orders reads a removal inside a shared symbol from the working tree before and after it, because the commit its second-round form named is one no step makes: an executor commits nothing before the verified draft. WO-044's case for a work with no study opens the routed page, where the query is bound. The rest are D8, D10, D13, D15, D16 and D17, and D18 is the round's own.

**D8. WO-008 gives the production build its provider setting.** The order promised a provider swap that changes configuration and nothing in the Angular code. At `0f03947` only the development `local` build takes `auth` from `DOTLN_AUTH`: the production `configured` profile replaces the environment with one whose `auth` is `null`, and the generated public settings carry the API's address and the flags alone. The pass kept the promise and added the setting, in the priming script, the public settings and the production environment, with one tooling case; narrowing the Objective to development builds was the alternative. The order's gap has recorded since it was filed that the operator's later provider is to drop in through configuration. The reviews added two things. The priming script is where an operator's JSON becomes the app's configuration, so it checks the value's shape, `null` or the five public fields, and names a field at fault without printing a value. And criterion 5 builds the `configured` profile itself, once with a synthetic provider whose issuer is then found in the artifact and once with none, because the tooling case alone passed a build that still ignored the generated setting. The second round found that the artifact's bytes cannot show sign-in using the setting either: the app compiles its whole environment in, so the issuer is in the bundle whether or not the provider reads it. Criterion 5 therefore also serves each `configured` build in a browser, reads the sign-in it offers against a provider the case stubs, and reads the unavailable state without one; a target of the browser suite carries the two cases. It sends the bearer under the API's path alone on the app's own origin, where the criterion had tried only another origin, and it sets aside the priming's third file, the development proxy's, with the other two. The third round held the bearer to whole path segments, with a sibling path that shares the prefix, and followed the configured arm one step further: the case returns a code to the redirect path and reads the page's token request at the configured provider's endpoint. It stops there. A session needs tokens signed by a key the case would have to publish, and what follows the token response is the mocked matrix's to show through the same adapter. Reopen if a provider's settings are to reach the client another way, such as a document the app fetches when it starts.

**D9. The A* study reads every number from the engine's trace.** Candidate A prints the cost so far and the estimate in each cell the search has touched, and the trace kept neither: both were locals of the search. The trace's step gains the expanded cell's cost so far, estimate and priority, and each pushed cell's cost so far and estimate, its two existing fields unchanged. The engine's cases hold two identities, the start cell, which the search puts on the frontier before any expansion so that no step records a push for it, and one expansion's numbers against values the spec writes out. The numbers are written only where a search's options ask for them, which the study's builder does and a scene search does not, so a unit's stored route holds what it holds at the base. The study computing its own numbers was the alternative, and the catalog's rule is to call the engine where it has the behaviour. If the rounds remove A, what only A read leaves the drawing and the builder, and the trace keeps its fields. The frame hash reads no route's trace, so the new fields move no pinned outcome. Reopen if the scene comes to show a search's numbers, which would have its own searches ask for them.

**D10. WO-016's copy of a stored value it cannot read belongs to the shared feature.** The order keeps a stored list of ideas it cannot read under a second key and drops nothing. The persisted-state feature tells its user that a value was unreadable, hands over no bytes and keeps none, so the order had no way to do that without reading the browser's storage beside the feature. The feature gains an optional setting that keeps the unparsed string under the key with `.unreadable`; its four users are unchanged. The reviews found two ways the copy could lose the value it exists to keep: a browser that refuses the second write, and an earlier copy under the same key. The copy now comes first. An earlier and different copy is left and the next free key taken. Where the browser refuses the copy, the feature writes nothing under the store's key for the rest of the session and the shelf says that nothing is being saved, so the stored value stays the only copy until the operator acts. The second round added a case the Design covered and no criterion seeded: a value that parses and the restorer rejects is kept as an unparsed one is. The third round added the reload the numbered keys allow: the value's own copy already under a later key is found, and nothing more is written. Reopen if a store needs the unread bytes for more than keeping them. WO-016 and WO-008 both change the shell, and that makes no typed edge (product 14 §4): WO-016 says which text stands.

**D11. WO-018 depends on WO-035.** The toy page names each resolved tool by its row's title. WO-035, which runs ahead of it, registers the mined rows' text with the translator and gives one resolver for a title, so a title rendered as data after that would be a new string outside the message system. The edge is typed in the order and in WS-001, because the toy page cannot be built to rule 9 without what WO-035 delivers. Reopen if WO-035 is withdrawn or moved behind WO-018.

**D12. WO-043 runs no design pair, and says so.** It lands rows and six designed toys and no page. Rule 25 asks a pair of every order that lands a page; the order now states that it lands none, that the maxim takes the reading's own type and measure and each new work's colour follows the six works' pattern, and its assumptions for the operator's review name both. Reopen if the order comes to land a page.

**D13. The profile states an order's publish route and its dependency check, and the open orders cite it.** Thirteen of the earlier orders, and WO-048 as first drafted, took their publish, review and records steps from WO-007's steps 15 to 17 and their dependency check from WO-015's step 15, both steps of closed orders. The first tells a reviewer to run a launchpad review gate and bind it with a correction to the control record, which the records publish of an order branch that changes no launchpad code does not need: the helper states the launchpad's identity itself, and WO-047's log holds no such correction. The second is a program written inline, which the target worktree's guard refuses under Claude; the kit's own test expects `node -e` denied there. The profile's route ([§Publish a change](../../repositories/dotln-angular.md#publish-a-change)) is now the whole of those steps, with the release notes the reviewer of a `reviewed` order writes. [§Run the app and its checks](../../repositories/dotln-angular.md#run-the-app-and-its-checks) states the dependency check as a `git diff` the guard admits and says that a check which needs a program is a case in the tooling suite. WO-035's check for a leftover `titles` map and WO-008's check on `jose` were inline programs too, and are a tooling case and a diff. The second round corrected the route's last step. The launchpad's code identity covers every tracked file but root Markdown, `.claude/`, `.agents/` and `docs/` other than the outward vocabulary, so a branch that changes `dotln.config.json`, as WO-016's does, has another identity, and its records publish needs the reviewer's gate row and its binding. The profile states both cases and WO-016 names the one it takes. The third round completed the binding command, which the kit refuses without its reason and its actor flags, and added that the correction is committed before the publish reads it. Reopen if the guard comes to admit an inline program in a target worktree, or a kit release changes the route's steps.

**D14. WO-046 depends on WO-035.** The machinery view shows statements mined from core, and rule 9 puts every string a page shows through the message system; WO-035 lands the registration that does so for mined text. WO-046 named WO-035 by reference and let an executor show the statements as data where WO-035 had not landed. Rule 9 leaves only the catalog's mined text outside the message system until WO-035 lands, core's statements are no part of that text, and WO-016 replays them through the same registration. The edge is typed in the order and in WS-001, the alternative is gone, and criterion 5 reads a statement through the translator. WO-035 already runs ahead of WO-046, so the sequence does not move. Reopen if WO-035 is withdrawn or moved behind WO-046.

**D15. WO-017's exporter tells a bare dispatch by its place and the journal's own mark, and says when it cannot tell.** The order kept every opening `resume:` row out of a stage's interventions. The kit's prompt writer marks such a row, `dispatchOnly` true for the bare phrase and false where the operator attached direction to it, and the kit's own count of interventions keeps the second. The exporter reads the mark on the stage's first operator message alone: the bare phrase is left out, and an opening that carries direction is an intervention at its place. The writer marks the same phrase typed again later in the phase true as well, and the kit counts that one, so only the first can be the dispatch. Where the journal cannot say, the stage records its opening as unobserved and counts nothing for it: a first row with no mark, which an older journal holds and a Codex prompt hook writes still, and an opening the lifecycle wrote itself under Codex, which is the canonical phrase whatever was typed. The first round's fix read an unmarked row as the bare phrase. The kit tells such a row by a digest of the session's intent, which a journal row does not carry, so that reading was a guess, and the second round's reading of the Codex writers ended it. Reading the message was the alternative, and the export copies no text. The exporter also refuses a destination inside any Git working tree, so a real stage cannot land where a commit could take it. The observation ends at the last row's effective offset, clamped as scheduling clamps it, so a row whose clock ran backwards cannot end the window before an event it holds. The third round read the kit's count once more and found the stage a command begins: it has no opening prompt, so a phase phrase typed after the command is the operator's and is kept, and the header's `opening` gains `none`. Reopen if the kit changes what a prompt row records.

**D16. In WO-035 a missing row message fails its own work.** The order sent a missing row message to one failure alert for the whole page. The Tools facade reads every loaded work and builds lists that span them, so one work's gap would have taken the shelf, the other works and those lists with it, and a retry had nothing to name. Each work's scope now fails alone: the shelf and the other works stay readable, the lists that span works leave that work's rows out and say so, and Try again reads that scope again. The Tools home follows the same rule for the last reading's title: where the scope lacks it, the untitled link stands with a failure line and a retry, and never a key or the row's English. The second round carried the rule to two places the first left out. The studied page, which lists the studies by work, shows one work's group as its failure line and keeps the others. And a study's nearby or next link to a concept of another work whose scope lacks the title stays a link without a name, in a message of the page's own, so a gap in one work does not fail a healthy study in another. The third round has each retry change only the scope's next response, so a Try again that redraws what is already loaded fails its case. Reopen if a list that spans works cannot leave one work's rows out and still read true.

**D17. In WO-043 a work that does not load fails alone.** [The 2026-11-19 pass](standard-pass-v1-4-0-2026-11-19.md) promised that a new work's unavailable chunk leaves a healthy work readable, and criterion 4 tried it through the loader's load of one work. The catalog page asks for every work at once, the loader's answer fails when any chunk does, and the store then empties the page, so the promise held for the scene's toolbox and not for the catalog. With thirteen works the whole-catalog load settles each work by itself, and a work that did not load shows as WO-035 has a work whose scope lacks a message show, with its own retry; criterion 4 reads it through the page, with the base's whole-page failure as its control. Withdrawing the promise was the alternative, and it would leave thirteen works closed by one chunk. The same reading found that the data spec asserts every checkpoint `tool-v1` and compiles that schema alone, so step 4 has it validate each checkpoint under the version it declares. The third round added a search while a work is down and holds Try again to that work's chunk, and the pass's own reading moved the loading case to a new work's chunk at the step that lands one. Reopen if WO-035's failure of one work changes shape before WO-043 runs.

**D18. A criterion's checks stand in its first block.** The lifecycle reads a criterion as its list item up to the first blank line (`declaredCriteria` in `scripts/lib/handoff-ledger.mjs`): a later paragraph is commentary, and the hash a defect record binds covers the first block alone. The pass had split fifteen long criteria of eight orders into paragraphs to shorten the document check's list of long paragraphs, which put required checks outside the text the lifecycle binds, and the third round found it by reading the reader. Each later paragraph is now a row directly under its criterion's first paragraph, as WO-047 and WO-048 write their rows, and a row over 120 words was cut into rows. A control stays after a blank line, where WO-047's stand: it says how a criterion is shown to bite and is no part of what a candidate must meet. No waiver or defect record stands against a criterion of an open order, so no bound hash moved. Reopen when the kit reads a criterion past its first blank line, or states another form for a control.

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

The census reads 88 standing documents, 760 records and 13 generated documents, WO-048 and this document among them. Twenty-two standing documents were read by no observed session in its window, in which 44 of 100 sessions are unobserved. The kit tagged none of them, since a tag also needs that no entry point, link or program reaches the document. Neither this pass nor the one before it tagged a document.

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

WS-003's layout reads the scene as released, carries the recut of its first phase, names WO-048 as its second member and lists what is unknown now. WS-001 says WO-047 is released and WO-048 leads beside WO-040, names `scene-v1` among the app's contracts, and its rule 9 names the check that refuses an untranslated template literal. The profile's facts moved to the target's `main` of 2026-12-01: the reviewed source, the release, one release row, one area row, and in the scene's map the five outcome files, the two scene schemas, the demos' addresses and the stored layers record. `FOR-CORE.md` marks three entries answered and gains five. The profile's publish route says of every order what D6 says of each: a target's title and body carry no launchpad identifier. WS-001's block and its table of typed edges gain WO-035 before WO-018 (D11) and before WO-046 (D14), and WO-008's member row drops a place in the sequence it no longer has. WS-001's account of the side work says what WO-035 changes in the scene. The profile gains three passages for D13: the dependency check and the rule on inline programs, the release notes a reviewer writes, and the records publish, for a branch that changes no launchpad code and for one that does. The generated index and its companion page are regenerated from the sequence and the orders' headers, and the lineage index from the ledger, which gained this pass's section.

## Rules recorded

The dispatch set no rule. WS-003's rules are unchanged.

<!-- dotln-rules-recorded:start -->

```json
[]
```

<!-- dotln-rules-recorded:end -->

## Process cost

Eight workers on the instance's `default` worker for Claude served the pass before it was reviewed: five read the engine, the scene feature and the ten road orders, and three drafted the amendments in scratch. The three reviews ran on the `default` worker for Codex, twice, in two batches each, and one combined review made the third round. The parent was the sole repository writer, and it wrote nothing in the target, which it read at `0f03947`.

The review receipts report 53,301,795 tokens for the first round: 11,201,864 for design in 0 h 19 min, 17,720,855 for criteria in 0 h 29 min and 24,379,076 for consistency in 0 h 35 min. The second round's report 44,833,426: 13,653,846 for design in 0 h 22 min, 14,516,061 for criteria in 0 h 27 min and 16,663,519 for consistency in 0 h 27 min. The third round's one review reports 17,850,348 in 0 h 29 min. Its first launch ran 0 h 21 min and returned nothing: the transport failed with no batch accepted, and its tokens are unknown. A one-word prompt to the host answered, for 9,546 tokens, and the launch was made again. The refuter returned 0 h 14 min after its launch, for 230,413 tokens by the host's count. The reports print no host readback of the model. The update's document gate took 0 h 1 min.

The costliest gap was the pass's own. WO-048's session promised a queue that splits when a second cookfire is placed and a sent piece that comes back to its point, and the Design as first written could do neither: a waiting piece kept the prop it had chosen, and an errand ended where its use did. Walking each step of the session through the Design's rules before the reviews would have found both. The reviews found them, and the errand gained its line, its four ticks and its last stage afterwards.

A second gap ran through fourteen orders. Each took its publish steps or its dependency check from a closed order's step by number, and one of those steps is a command the target's guard refuses. An order that cites a closed order's step inherits whatever that step has since become, so the steps now live in the profile (D13).

A third gap was in the pass's own fixes. Eleven of the first round's 58 did not hold at the recheck. Each had answered the finding's words and not walked the path it named: a search of the built files where the page had to be served and pressed (D8), a rule on the journal's mark where the row's place decided (D15), a rule of arrival for the way out that the way back did not share. The second round's fixes were each read against the target's code or the kit's before they were written.

That gap is why a third round ran. With eleven of 58 fixes not holding, the second round's 33 were owed one read, and the kit's ladder gives it as one combined review of the change since the second round's tree and ends there (product 07 §Verification review and attack). No reviewer read the third round's fixes; the pass read them itself, and the refutation judges the whole.

A fourth gap was a check trusted without reading what it checks. The pass ran the format check over every changed order and took its pass as shown, and this instance's format check leaves Markdown out by the owner's decision, so those runs showed nothing; no statement in this document rested on them. In the same way it split criteria into paragraphs to shorten a list the document check prints, without reading where the lifecycle ends a criterion (D18).

By the pass's own count it made 17 uses against the cap of 40: the eight Claude workers, three review launches in each of the first two rounds, two in the third and the refuter. The session's readback counts 14, nine on Claude and five on Codex, and gives its uncounted remainder as unknown; the pass's own count of Codex launches is eight.

## Validation

The starter update passed kit verification, the harness check and all 15 document tasks before its merge, and the harness check again on `main` once the session had finished it.

### The reviews

The three reviewer kinds ran on the `default` Codex worker against the subject as filed. The reports are in this branch's ignored review lane.

| Round | Subject | Report | Findings |
| --- | --- | --- | --- |
| 1 | the subject as filed, tree `a7f73d1b` against the merge base `99a22a9b` | `round-1-design.md` | 18: 1 blocking, 15 should-fix and 2 notes |
| 1 | the same | `round-1-criteria.md`, whose Items table places both of the operator's messages | 23: 20 blocking and 3 should-fix |
| 1 | the same | `round-1-consistency.md` | 17: 8 blocking and 9 should-fix |
| 2 | the first round's fixes, tree `26876200` against the merge base | `round-2-design.md` | 7, all blocking; of the 18 rechecked, 13 held and 5 had not |
| 2 | the same | `round-2-criteria.md` | 17, all blocking; of the 23 rechecked, 20 held and 3 had not |
| 2 | the same | `round-2-consistency.md` | 9: 7 blocking and 2 should-fix; of the 17 rechecked, 14 held and 3 had not |
| 3 | the second round's fixes, tree `83c89127` against the second round's tree `26876200` | `round-3-combined.md`, one worker carrying the three briefs | 18: 17 blocking and 1 note; 14 distinct, four of them found in both batches |

`self-review: found 109; fixed 107; recorded 2; rounds 3; unreviewed 735 lines (the third round's fixes, which the refutation judged, and the three repairs bound to its receipt; the pass read each)`

The line's last field counts the lines added and removed in the orders and the profile since the tree the third round read, the three repairs that followed the refutation among them. No reviewer read them, by the ladder's rule; the pass read each against the kit or the target, and then as a whole.

The pass checked what each finding said of the target against the clone at `0f03947` before it acted. One premise was corrected: `tt1:240`, named as a typed row the rail refuses, is untyped, so WO-035's criterion opens `geb1:13` for the refused notice and `tt1:240` for the untyped one. Following two findings past the order they named found their class: the inline program in WO-035 led to the same in WO-008 and in the step thirteen orders cited, and the removal shown by file alone in WO-048 stood in seven more rounds criteria.

| Subject | Findings | What was done |
| --- | --- | --- |
| A queue that can split (WO-048) | design b1.F1, b2.F1, b2.F4 | A piece reads the line at a prop when it chooses, pieces going and waiting choose again after a prop step, and an errand keeps four ticks, so places go in order of arrival. |
| The way back (WO-048) | design b1.F2, b2.F5; criteria b2.F4 | A sent piece's errand has a last stage and ends back at its point; the session and a row of criterion 3 show it. |
| What the fingerprint reads (WO-048) | design b1.F3, b2.F9 | `hashFrame` takes needs, an errand's prop and stage, and props, each only where present; walls stay out, as at the base. |
| Arrival and routes (WO-048) | design b2.F2, b2.F3; criteria b1.F1 | Arrival needs a clear straight move to the prop. A prop step rebuilds no tile graph and plans only for a piece whose errand it changed. |
| A prop placed in a camp at rest (WO-048) | criteria b1.F2, b2.F5 | The run sets off without Play pressed; criterion 3 has the engine's row and the page's. |
| No need pressing (WO-048) | criteria b2.F3; consistency b1.F2 | A mind with no need pressing moves nothing and leaves the piece what it carries; the row compares the run tick for tick with one that has no mind step. |
| Discontentment on one scale (WO-048) | criteria b1.F3 | One fixture's value is pinned under two powers. |
| A removal shown by name (WO-048 and seven orders) | criteria b1.F4 | The rounds criterion lists the removed implementation's files and its own function, by `ls` and by `grep`, with the output before the removal as its control. |
| The catalog's reading of the new kinds (WO-048) | criteria b2.F2; consistency b2.F3 | Step 7 names the Tools reading mapper's table, its messages and their testing copy, with a case that opens two of the typed rows. |
| A control for every criterion (WO-048) | consistency b1.F5 | Criteria 1, 11 and 12 name theirs, and D4 says which. |
| The fixture checker (WO-048) | consistency b1.F6 | The rule that a file is its demo's own is kept for all three demos, with a wrong-demo case. |
| Publish steps and the dependency check (every order) | design b1.F4; criteria b2.F1; consistency b1.F12, b2.F5 | D13. |
| WO-008's provider setting | design b1.F6; criteria b1.F5, b2.F6; consistency b1.F1, b2.F4 | D8. |
| WO-016's copy of an unreadable value | design b1.F5, b2.F6; criteria b1.F9, b2.F11; consistency b1.F8 | D10. |
| WO-016's reading of the role skills | consistency b1.F10 | Where no core clone is reachable the verifier records the read untested and judges from the comparison step 5 records at each pin. |
| WO-017's exporter and window | design b1.F8; criteria b1.F8; consistency b1.F9 | D15. |
| WO-017's local environment | criteria b1.F12 | An `.env` and generated files that were there are set aside and put back. |
| WO-045's trace | design b1.F7, b2.F10; criteria b1.F6, b2.F10; consistency b1.F3 | D9. |
| WO-045's baselines | consistency b1.F7 | The catalog page's three baselines are named with the count that changes on them. |
| WO-035's failures | design b2.F7; criteria b1.F7 | D16. |
| WO-035's request notices | criteria b2.F8 | Criterion 2 opens both. |
| WO-046 and WO-035 | design b2.F8; consistency b1.F4 | D14. |
| WO-018's first criterion | criteria b1.F10 | Three toys are opened, and an unresolved tool's label is read on whichever toy names it. |
| WO-044's fourth criterion | criteria b1.F11, b2.F7 | Each work's link is held to its own work and a second work's is followed. |
| WO-032's third criterion | criteria b2.F9 | One of the seven studies with a mechanism may keep no drawing, with its reason. |
| WS-001's account of the side work | consistency b1.F11 | It says what WO-035 changes in the scene. |
| The lineage index | consistency b2.F1 | Regenerated from the ledger. |
| `FOR-CORE.md` | consistency b2.F2 | The two temporary paths are written with a placeholder for the root. |

The second round rechecked every first-round finding and read the whole subject again. The eleven fixes that had not held were repaired with its findings, which number their batches afresh:

| Subject | Findings, round 2 | What was done |
| --- | --- | --- |
| Arrival on both legs (WO-048) | design b1.F1, b2.F2 | One test serves the prop and the point: a straight move clear for the piece's body, and either within reach or held up within twice the reach, the stall counted from the leg's start. |
| A prop cleared behind a piece coming back (WO-048) | design b2.F3; criteria b2.F3 | The errand keeps its prop's kind, so the text layer still names it. A removal ends only a visit whose use is not complete, and a row holds a return in progress to its point. |
| Rest with minds in formation (WO-048) | consistency b1.F3; criteria b2.F2 | The rest rule reads a rising need of any piece with a mind, formed pieces included, and a row through the page shows the clock running while a formation holds. |
| The fingerprint and a prop's numbers (WO-048) | criteria b1.F5 | `hashFrame` holds each prop's shape number, kind, place, places and use time, and a row parts two branches on the tick of a prop step that differs in its numbers alone. |
| Controls of criteria 11 and 12 (WO-048) | consistency b1.F4, b2.F2 | Recorded, not fixed. A control for the rounds' record needs a program that reads it, and one for the gate row's list of commands is a planted fault in the launchpad's own records. The order's control lines and D4 say what each control reaches. |
| WO-008's sign-in as served | consistency b1.F1, b2.F1; criteria b1.F1, b2.F1 | D8. |
| WO-008's bearer | criteria b1.F3 | The spec sends one request under the API's path and one beside it on the app's own origin. |
| The priming's third file (WO-008, WO-017) | consistency b1.F2 | Both criteria set `.nx/dotln/proxy.conf.json` aside with the other two and put it back. |
| The records publish of a changed launchpad (the profile, WO-016) | design b1.F3, b2.F1 | D13. |
| WO-016's value that parses | criteria b1.F8, b2.F8 | D10. |
| WO-017's opening and its destinations | criteria b1.F7, b2.F4, b2.F5 | D15. |
| WO-032's reasons | criteria b1.F2 | The reasons for no model and for no drawing stand in two lists, and Recursion keeps the drawing the session steps. |
| WO-035's studied page, links and lists | design b1.F2, b2.F4; criteria b1.F4, b2.F6 | D16, with a case over a list that spans two works and each retry. |
| WO-043's loading and its data spec | consistency b2.F3, b2.F4 | D17. |
| WO-044's rounds and a work with no study | criteria b1.F6, b2.F7, b2.F9 | The rounds criterion admits a removed setting or declaration where the candidates shared a symbol, in all seven orders that carry it. Criterion 4 applies the query of a work the kit gives no study. |
| WO-045's record check | consistency b2.F5 | The version step names `studyProblems`, with a tooling case in which the check reads a v2 record's text. |

Every claim a second-round finding made of the target or the kit was read there first: the three files the priming writes, the environment the app compiles in, the store's whole-catalog load, the data spec's two assertions, the record check's v1 branch, and the journal writers for a repeated phrase and a Codex opening. All held.

The third round read the change since the second round's tree. Its two batches number their findings apart, and four findings stand in both:

| Subject | Findings, round 3 | What was done |
| --- | --- | --- |
| A criterion's later paragraphs (eight orders) | b2.F1 | D18. |
| A removal inside a shared symbol (seven orders) | b1.F3, b2.F4 | The check reads the working tree before and after the removal, the outputs are kept beside the comparisons, and each rounds step says to run it first. |
| WO-048's layer control | b1.F1, b2.F5 | Criterion 8's control names the sixth row, the renderer's case. |
| WO-048's rest with a rate of zero | b1.F2 | A need is still rising below 100 at a rate above zero; a row of the engine's and the page's row each hold a zero-rate need. |
| WO-048's fingerprint by kind and shape number | b1.F8 | Criterion 4 varies each of a prop's five fields in a case of its own, and parts two branches on a bunk placed where the other places a cookfire. |
| WO-048's text after a replacement | b1.F9 | A piece coming back still names the cookfire once a bunk has its shape number. |
| WO-008's bearer at a path boundary | b1.F6, b2.F3 | D8. |
| WO-008's exchange at the configured provider | b1.F7 | D8. The finding asked for a completed sign-in; the case follows the code to the configured provider's token endpoint, which catches the fault the finding names, and opens no session. |
| WO-016's copy on a reload | b1.F10 | D10. |
| WO-017's stage begun by a command | b1.F4, b2.F2 | D15. |
| WO-035's retry | b1.F12 | D16. |
| WO-043's lists and its retry while a work is down | b1.F11 | D17. |
| WO-044's work with no study | b1.F5 | The case opens the routed page in `catalog-page.spec.ts`, where the query is bound, and step 14 lists it. |
| The profile's binding command | b2.F6 | D13. |

Each claim was read before it was acted on: the criteria reader's rule on a blank line, the kit's count of operator messages and its three kinds of command entry, the correction command's required reason and the reader of a bound gate row, the target's routed catalog page spec and the test kit's work with no study, and WO-048's own range for a rate. All held. The pass's own read of the second round's fixes, made while the review ran, found one thing more: WO-043's step 4 rejected an existing work's chunk where criterion 4 asks for a new work's, and step 6 now moves the case.

### The checks

`npm run work-orders -- index --check` passes with no criteria advisory line, and `node scripts/lineage.mjs index --check` passes over 30 sections. The plan check's advisories, read before the receipt through the kit's own functions, are four path lines and no preflight line: WO-030, WO-035 and WO-040 cite records whose paths carry a launchpad identifier, three files of the launchpad's evidence and one of the target's published records. All four exist, and each order reads its file and writes none, so no draft carries such a path and nothing was renamed.

`node scripts/docs-check.mjs` passes with no failure, and its verbatim screen found no run shared with a capture. It lists 114 paragraphs over 120 words that the branch writes. Sixteen are structure: the headers of fifteen orders, each counted as one paragraph of 465 to 1,312 words, and the marked line of WS-001. The other 98 are prose, and the pass read each: 33 in Design fields, 19 criteria, 17 in execution plans, 11 known-issues fields, nine in Objectives and nine elsewhere. It split the Design paragraphs that held several subjects. A criterion stays whole under D18 with its rows beneath it, and a known-issues field is what earlier passes carried in, amended here by a sentence. The format check reads no Markdown in this instance, so it says nothing of these files.

### Independent refutation

[Receipt 032](../refutations/2026-12-13-planning-6da15fa1a62179e1-032.md) records **aligned-with-findings** and no hold. One fresh `dotln-worker`, launched as the instance's `default` worker prints it, read the canonical pass-scope prompt for the subject at `b6b07f07` and judged eleven orders and the sequence; WO-040, WO-029, WO-030 and WO-031 carry their verdicts by hash. It returned 0 h 14 min after its launch, and the receipt records 0 h 16 min from dispatch to filing. The worker's definition pins Opus 5.5 at xhigh effort; the host reported no model, so the effective one is unknown. The prompt marked the vision, the roles and the capability table unavailable, so fit to the five roles was not judged, and no cost row holds a measure, so the cost of doing nothing is unknown for every order. WO-044 is aligned. The other ten are aligned with findings: nineteen known issues, each with the observation that reopens it, which the verify briefing prints to each order's verifier.

Three known issues named a plain fault. The pass repaired each and bound the repair to the receipt with a disposition, which the kit admits for a known issue without a second judgment (product 07 §Operator-opened planning pass):

| Order | Known issue | Repair |
| --- | --- | --- |
| WO-048, criterion 4 | No criterion held the Objective's promise that the comparison says which rule leaves the camp less discontented. | The criterion's last row has the comparison give each branch's last value in the series' line. The base's compare prints that line for every series it lists (`metric-mapper.ts` and the compare's template at `0f03947`), so the row asks nothing new of the page and a mapper spec holds it. |
| WO-008, criterion 5 | The Cost line said the order adds no command, and step 14 adds a test target. | The Cost line names `npx nx e2e-configured dotln-e2e`, run once for each arm by criterion 5 and by neither selection of the target gate, so it adds no recurring gate time. The criterion's text is unchanged. |
| WO-045, criterion 7 | Nothing read the wall study's caption against its two traces. | The criterion's last sentence names the verifier's reading in criterion 1's session, met only where the walkthrough says the caption claims no more separation than the two recorded runs hold. |

The plan check then refused a matching word the pass had added to WO-048's step 11: a receipt binds every byte of a judged order outside a disposed criterion or Cost line. That word came out, and with it a sentence added to the headers of WO-008 and WO-045, so this document and the three dispositions are where the repairs are recorded.

The other sixteen stand in the receipt. The refuter's subject carries an order's objective, Cost line, criteria and non-goals, and no Design, plan or carry-in, so the pass read each known issue against the whole order:

| Order | Known issue | What the pass found |
| --- | --- | --- |
| WO-008, criterion 4 | How a sign-in survives a mock that restarts on every page load. | Answered in the Design: the code carries what the exchange checks, encoded and not remembered. |
| WO-045 and WO-043, criterion 4 | One horizon adds kinds to `tool-v1` in place and takes a version step for a study family and for a new field. | Stands. The target states the rule for a study record (`catalog.md`: a change of shape after it has shipped is a new version) and has grown `tool-v1`'s kinds in place in two released orders. No document states the tools' rule, and the next pass that plans a schema change states it. |
| WO-035, criterion 4 | A missing message fails where the base showed English. | By design under rule 9, and one scope's failure with its retry (D16). |
| WO-035, criterion 8 | No limit on registration time or memory. | Stands. A time limit as a criterion's subject is the bookkeeping class the planner screens out, and step 12 records the figures. |
| WO-046, criterion 3 | The pin at v1.4.0 is behind the kit in use. | Answered by the order's carry-in, which stops an executor at step 1 until a pass sets the pin again (NoOps). |
| WO-046, criterion 7 | Bundled snapshots raise the cost of the store and API the purpose names. | Stands, as the candidate the orders' non-goals name. |
| WO-017, criterion 6 | A sign-in after every reload of a page whose data is local. | Accepted in the Objective. It is the mock's, and a provider whose session survives a reload reopens it. |
| WO-017, criterion 1 | The twin reads private local exports, which the purpose does not name. | Set by the 2026-11-09 pass from the operator's restatement (the order's provenance). Nothing exported is committed. |
| WO-017, criterion 2 | Five builds with no gate time named. | The builds are criterion 2's own check at verification, and no gate selection gains a command. |
| WO-016, criterion 5 | Ideas are saved to an intake directory the class calls disposable. | Answered in the Design: the class's base policy is judge-only, so ideas in the operator's checkout stay, and only an order worktree's go at its close. |
| WO-016, criterion 10 | An applied idea may change nothing the replay shows. | By design: an idea is presentation only, and the caption says so. |
| WO-018, criterion 5 | Toy statuses are fixed at filing. | Stands with its observation. A demo is no toy (D11), so Camp changes no toy's status. |
| WO-043, criterion 8 | The hand-kept work tables grow from six works to thirteen. | Stands. WO-014-D014's follow-up, to derive them, reopens when a work is added. |
| WO-032, criterion 1 | The study batches stand last in the sequence, where the critical-path text puts them first. | An artefact, and one stale sentence. The four are members of WS-002's separate track, which the subject appends to the sequence unmarked (`FOR-CORE.md`). The critical-path declaration still says the batches lead as side work; the receipt binds its text, so the next pass corrects it. |
| WO-032, criterion 2 | The study contract moves before the order runs. | Stands with its observation. The order's first step takes the target's `main` as its baseline, and its checker refuses a record built to an older form. |

The terms screen listed no line on the branch, so none was read in context. The plan check holds receipt 032 against the committed subject with the three bound repairs, and prints the four path advisories read above. The index check, the lineage check and the document check pass on the final tree, and the document gate is run on that tree before the publish.
