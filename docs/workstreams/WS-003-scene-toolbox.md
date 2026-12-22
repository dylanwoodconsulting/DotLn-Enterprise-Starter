# WS-003 — scene-toolbox: living soldiers, first one the operator cannot leave alone, then a squad they command, then a base it holds

**Outcome:** the soldier scene is DotLn-Angular's killer app. Marks that stood on a field are alive: a soldier has a body, a face, a temper and a memory. The operator meets one up close, changes how it behaves, commands several, and watches them hold a base against a swarm, sometimes as a team nobody scripted. The operator judges it by playing, against the five to six hours they want it to hold them, and ends the workstream when it is a game or when they say it is deep enough.
**Acceptance contract:** each member order is accepted by use under WS-001 rule 24 (the verifier performs the order's session in the served production build), under the rule of cool (WS-001 rule 28) and at the operator's sizes (WS-001 rule 29), and passes the repository's declared gate in its target worktree (`node scripts/target-gate.mjs WO-NNN --review`).
**Delivery state:** active

## Rules

Each rule as it stands, with the record that set it. WS-001's house rules bind every member, because every member is a DotLn-Angular order; the rules below add what a scene order of this workstream owes on top of them.

1. **A member is a scene-type order.** WS-001 rules 9, 24, 25, 28 and 29 apply to it as they apply to WO-015, WO-036 and WO-037: every string on screen is a message, the order is accepted by use, its look is briefed and judged, the rule of cool applies in both directions, and a UI issue at 3840 by 1620 or about 2080 by 1460 fails it. ([The 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)
2. **Depth along six routes.** A member deepens the scene along the routes the operator named: a larger toolbox, more to set on each tool, more variants of what a tool does, more of a run made visible, richer ways of acting on the field and actors with more to them. Its Objective says which routes it takes and what the operator can do afterwards that they could not do before. (The operator's direction of 2026-11-30, ignored capture `docs/intake/notes/planning-2026-11-30-scene-cool-stuff.md`, SHA-256 `c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764`.)
3. **A capability arrives as a demo.** The app is largely a set of tech demos, and its capabilities should grow steadily. Each capability a member adds can be opened as a demo: a scene, a course or a situation around a soldier that the operator opens and plays, with one line that says what to watch and one that says what to try. (The operator's direction of 2026-11-30, ignored capture `docs/intake/notes/planning-2026-11-30-tech-demos-toolbox.md`, SHA-256 `7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5`.)
4. **New work meets old work, in one world.** A toolbox grows by widening how its pieces work together. A member's Design names, for each capability it adds, the capabilities already in the scene that it works with, and a criterion row shows each meeting. A new view shows the same soldiers in the same engine and is never a separate toy. (The same direction and capture as rule 3; the second sentence is [the 2026-12-22 pass](../planning/passes/standard-pass-v1-18-1-a-living-soldier-2026-12-22.md#orders)'s reading of it.)
5. **Tools come from the catalog; the field's own things do not.** A rail tool is a catalog row typed with a kind the engine interprets, applied to the units the operator selected; a behaviour never follows from a unit's label. What stands on the field (a wall, an obstacle, a prop) and what the operator orders directly (an objective, a command) is a field step and has no rail entry. (WO-015's Design and its Rejected list; WO-036's field steps; [the 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)
6. **A run stays a seed and its steps.** Whatever changes a run is a step recorded at its tick, a step's parameters are numbers, chance comes from the run's seed, and a composition saved before a member lands still opens and replays to the same frames. A member that changes a stored shape adds a version and leaves the shipped one valid. A soldier's body is drawn from the run: its limbs, face and springs feed nothing back and enter no frame hash, and a decision that does change the run is a step or a draw from the seed. (WS-001 operating rule I3; WO-036-D010's older-trial rule; WO-037's Design; WO-048-D005 for the drawing.)
7. **The Twenty stays twenty.** The first scene keeps its roster and its schema. Another scene declares its own roster and seed under the scene schema's next version. (WO-037's Rejected list; [the 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)
8. **The design rounds are recorded whatever the operator does.** WS-001 rule 25 governs the rounds. A member's rounds criterion is met by the record of what happened: every pick the operator made, and how the rounds stood at handoff, whether the operator ended them, delayed them, declined a round, ended them without a pick or left a pair unanswered, with the pair concerned and, for an unanswered pair, the times it was presented. The candidate that ships is the last one picked, or the first-named where none was. Rounds that are owed stay that member's own follow-up. (WO-024-D027, which recorded a rounds criterion defective because it named no outcome for a declined round; WS-001 rule 25.)
9. **One design an order, on the Codex route.** A member is one design with one outcome and one set of criteria, each criterion one behaviour with its command, its rows and a control; it is never filed in parts (product 07 §The queue form, retired). It is written to run on a Codex executor with the operator's attention limited to the lifecycle steps and, where they choose, the design rounds. The executor states the bound the order needs once, at its start, and a routine question is settled under the executor's authority and recorded in the decisions. ([The 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)
10. **The base comes first, and features are layered on it.** The base is what passes between the operator and one soldier. It has to be engaging by itself, the way one basic spell in World of Warcraft is worth casting for hours, for the reasons the operator gave: its animation, its immediate response and its feedback. A member either deepens that base or adds a layer to it, and its Design says which. The next layer is the one the operator's play picks. (The operator's directions of 2026-12-22, ignored capture `docs/intake/notes/planning-2026-12-22-soldier-scene-vision.md`, SHA-256 `6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae`, and of 2026-12-14, `docs/intake/notes/planning-2026-12-14-engaging-core-first.md`, SHA-256 `308a7d851b68005ec377d9f10b11227932ab1aef16270ea52bc741cb214316b1`; the reasons are in core's capture of 2026-09-01, SHA-256 `839ce00a7fe410c9ac94769b0e22dc88844ffcc61d01e404bd87f26cb79ab126`.)
11. **Hours of play is the measure.** The operator wants the scene to hold them for five to six hours where it held them for under a minute. What a member adds is judged by play that nobody scripted: the operator's own, and the minutes a verifier spends without a list, reported as what they kept trying and when they stopped. A count of pieces, answers or knobs shows that something exists and never that it holds anyone. (The operator's direction of 2026-12-14, ignored capture `docs/intake/notes/planning-2026-12-14-hours-of-play.md`, SHA-256 `c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a`; how a member is judged by it is the 2026-12-22 pass's.)
12. **The standing questions are design requirements.** The questions the operator keeps running behind the work are answered in every member's Design, each with the mechanism that answers it and, where the answer claims a behaviour, a criterion row: whether it is cool; whether it can be added to or updated later; what unplanned interactions could occur; whether procedural generation can apply; what emergent behaviour is possible; how it integrates with future and past updates; whether it is cool and not hollow and worth the time spent with it; whether it is antifragile on more than one level; and whether the code is beautiful. They are not left to an executor's closing note. (The same direction and capture as rule 11; the questions are in the ignored captures `docs/intake/notes/wo048-execution-muse.md`, SHA-256 `a38cf4196085faa7b55f13fdc416c5d2e235246f131ab3425dce8fb1ed6bcf82`, and `wo048-execution-code.md`, SHA-256 `45d68ec8687c6d9f0d77b9df6991bc6b79dc2d3b47267dad453c1712782a4a61`.)

13. **The operator makes the behaviour.** The scene is where the operator hand-makes how soldiers behave, out of a toolbox, and sees the change at once. A member that adds something a soldier can do also lets the operator change, reorder or replace it. Watching answers that somebody else wrote is half of a member. (The operator's statements of 2026-10-22 and 2026-10-24, core's capture `out/process/toolbox-toy-scene-capture.md` of the 2026-10-22 run and the ignored capture `docs/intake/notes/planning-2026-10-24.md`, SHA-256 `63b25fa11cbd648d224067c98d712b23e79734f35979cc8c9922566cc85e044c`, entry 9.)
14. **Pieces are made by hand and join; motion over them may be computed.** What a soldier does is put together from authored pieces for separate parts of the body and the face, which follow one another and run side by side like lego blocks. Computed motion (the give of a struck shoulder, a head that turns to look, a step that finds the ground) lies over the pieces and never stands in for them. (The same direction of 2026-12-22 as rule 10.)
15. **What looks usable answers.** Whatever part of a soldier or of the ground looks as if it could be touched, moved or used either does something of its own or is visibly out of reach. Things count as well as people: a crate or a lamp may be given a behaviour like anyone else. (The operator's ideation of 2026-09-02 and 2026-09-03, core's captures SHA-256 `f6957f79179e707a1cbf9aa2843e7e548d941540727d36e678bff6f0ceede06a` and `dd2327dae1ca29b4ee1f2b63deb34d88a44ec81a3084598a5ebc8dbb2f7435ac`.)

## Layout

### What exists

The scene as `DotLn Angular v0.17.0` released it and `v0.17.1` left it ([scene map](../repositories/dotln-angular.md#the-soldier-scene), [implementation decisions](https://github.com/DylanBWood/DotLn-Angular/blob/d28aa0bb296c31a7b7750c5e0b36be5a5195d547/docs/dotln/evidence/WO-049/decisions.md)).

- **A good engine for where soldiers go.** Pure TypeScript at sixty steps a second, replayed from a seed and its steps: steering, flocking, formations, walls and obstacles, routes that are found again when the ground changes, avoidance, twenty bodies that settle, shooting with walls that stop a shot, health and critical hits, and four needs that send a piece to a prop and into a queue. Thirty-seven tools from the catalog run on it.
- **No soldier.** A unit is a disc with a heading. It is drawn as an arrow, or as a figure about 18 pixels tall with one stride. It has no parts, no face, no temper and no memory of anyone, a hit has no place on it, and nobody can do anything to one of them but select it, send it or give it a tool.
- **Two flat pages.** `/scene` opens a ladder of six courses: a set-up of tools, a figure to beat, sliders that answer during a drag, a playhead, a ghost to race and courses rolled from a seed. Free play is at `/scene?scene=the-twenty`, with a shelf of three more scenes (Numbers, Gauntlet, Camp), the tool rail, selection as in a real-time-strategy game, walls and props to place, and two runs compared from one seed.
- **A seam for another painter.** `SceneRenderer` takes a frame and draws it, and the scene's architecture has said since October that a Babylon.js painter would come through it.
- **What the free-play tools cannot do yet.** Four of the five cost tools change no route, because the ground they weigh is uniform. Eight influence rows and five event rows are typed with kinds the engine refuses. Camp left alone gathers at the windbreak's ends with its needs near their ceiling.

### What the initiative asks

The operator has pictured this for twenty years: what stands still is made to live. The base is what passes between a person and one soldier, with close to endless interactions out of body parts, expressions, animations and sequences that join. On it come command as in a real-time-strategy game, and a base held against a swarm whose bodies pile up, by soldiers who think for themselves and sometimes work as a team nobody scripted (rule 10's captures).

Their earlier words fill the picture in. They want to make the behaviour themselves and see the change at once (rule 13). They want to say something to a soldier in plain, even rude words and see it change what that soldier does later, and in time to talk tactics with a commander who offers options they can take or riff on (core's capture of 2026-09-03, SHA-256 `dd2327da…`). They want actors who chat and deal with one another like people (2026-11-30, SHA-256 `e60b1385…`), more and finer places to be hit, glancing blows, injuries, personality, improvisation and humour, and one day two armies (WO-049-D007). They want to set things up and catch a reaction so rare that they wonder whether anyone put it there (core's capture of 2026-09-02, SHA-256 `f6957f79…`).

### How a soldier works

Every member of this path uses one design, so that what is made for one soldier serves a squad and a siege.

1. **An act** is anything done to a soldier: which part, from where, how hard, when and by whom. The operator is one doer. Another soldier, an enemy or a falling crate is another, and nothing else about the act changes.
2. **The body gives.** The touched part moves at once, and one footing rule says whether the feet still hold.
3. **The soldier takes it in.** They saw it coming or they did not. It is what they expected or it is not. It moves what they feel.
4. **They answer** with authored pieces for the face, the arms, the body, the feet and the voice, which join, run side by side and can be cut short by the next act.
5. **They remember**, and the next answer is different for it.
6. **The operator can open any answer** and make it otherwise, and can give a soldier an idea that changes how they choose.

What changes where a unit stands or what it decides belongs to the engine and replays. What only shows (a face, a spring, a glance) is drawn from it (rule 6).

### The way there

| Layer | What the operator can do in it | Show someone | Stands on |
| ----- | ------------------------------ | ------------ | --------- |
| 1. One soldier (WO-050, filed) | touch, shove, fool and send one soldier, up close, in 3D; rebuild how they answer and give them an idea to live by | "Give that soldier a shove. Now do it again." | the released engine |
| 2. Who they are | type to a soldier and have it matter later; meet several with tempers, names and voices of their own; be interrupted by one who wants something; give a thing on the ground a behaviour too | say the same sentence to two of them | 1 |
| 3. The field comes alive | open the Twenty, Camp and the rest with these bodies: draw a box round some, send them, drop "flock" on them, and zoom from above into one face | the first example the operator gave, in 3D | 1 |
| 4. Between two | soldiers who talk, shove, spar and help one another up; the first enemy, one against one; a hit that has a place, a glancing blow, a wound that changes how they move; bodies that stay | watch two of them sort it out | 1, 3 |
| 5. A squad that thinks | give an order and see each carry it out in their own way: cover, carry, refuse, improvise; a commander who offers options to take or riff on | an order nobody spelled out | 2, 4 |
| 6. Hold the base | walls, posts and waves; a swarm whose dead block a lane, give cover and at last make a ramp over the wall | the pile reaches the parapet | 4, 5 |
| 7. Two armies | sides, doctrines of the operator's own, a battle to fight or only to watch, and any one soldier in it to zoom into | find the soldier you taught | 5, 6 |

A pass files the next layer as one design when the one before it is released and the operator has played it, and what they kept trying decides which it is. Layers 2 and 3 stand side by side on the first and may trade places. Layers 4 to 7 are cut again by the pass that files them.

What earlier layouts planned has a place on this path or beside it. On it: talk and care (2, 4), orders and a unit card (3, 5), individual reactions in battle (4), minds as state machines and behaviour trees, cover, tactics and a commander (5), targets and threats, sides and bouts, ground that matters (4 to 7), formations that route and squads with an objective of their own (3, 5). Beside it, kept for whoever wants them and on nobody's way: courses without end, the landscape of two knobs at once, a camp that holds, scent, and time controls in free play ([the design kept for Camp](../planning/passes/standard-pass-v1-14-0-a-camp-that-holds-2026-12-14.md#design-kept-a-camp-that-holds), [the designs kept on 2026-12-13](../planning/passes/standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md#design-kept-for-the-planned-items)).

### What is unknown

- **Whether one soldier holds the operator, and for how long.** The bet is on a skill to learn against somebody who is learning too, on finding things and on making answers. Only their play settles it, and WO-050 puts the first three seconds in their hands before the rest is built.
- **Whether words should have come first.** The first version is physical. If the operator's first wish is to talk to the soldier, layer 2 comes forward.
- **How the soldier should look.** The free body with a working face is realistic and some years old. WO-050's first pair sets its own cloth against flat painted tones.
- **How typed words will be read.** By rules, by a model, or by both. It decides cost, privacy and whether the scene works offline, and layer 2 settles it with the operator.
- **How a fall by physics can be had.** Babylon's stock ragdoll moved this body in neither of two tries. Layer 6 needs bodies that pile, so the pass that files layer 4 or 6 tries again with bodies built for it.
- **Which enemy.** Freely licensed creatures with walk, attack, hurt and death movements exist; none has been opened and tried.
- **How many fit.** 160 full-detail soldiers walked at 60 frames a second on the operator's machine at 2080 by 1460, using 11 ms of processor time a frame, with one movement each. Faces, footing and choice for many are not measured.
- **How many sides there are, and whether friendly fire exists.** The operator decides it before layer 7 is filed.
- **The operator's further subject.** They keep it for a planning session of its own. Nothing here guesses at it or stands in its way.

## Member orders

| Order  | Repository    | Base                                       | Role in the outcome |
| ------ | ------------- | ------------------------------------------ | ------------------- |
| WO-047 | dotln-angular | `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5` (WO-024's merge, the target's `main` at filing; step 1 integrated the target's `main`) | the field: damage you can read, opened from a shelf of demo scenes |
| WO-048 | dotln-angular | the tip of the target's `main` at its start; written against `0f03947b3b13466f3b5a12e8113eb0bc810e411a` (WO-047's merge), which its first step requires the start to contain | the field: pieces that look after their own needs, opened as Camp |
| WO-049 | dotln-angular | the tip of the target's `main` at its start; written against `220a2487acb6271741aee7bc47a426885d3bb6de` (WO-048's merge), which its first step requires the start to contain | courses with a figure to beat, a deck that answers while a knob is dragged, a best to race and courses rolled from a seed |
| WO-050 | dotln-angular | the tip of the target's `main` at its start; written against `b8e6fd0498476229bbd2f842d52ea960c77b04dd` (WO-040's merge), which its first step requires the start to contain | the base: one living soldier in 3D, touched, fooled, sent and taught |

## Dependency and compatibility plan

WO-047 depended on WO-036 and WO-037, WO-048 on WO-047 and WO-036, and WO-049 on WO-048; all are released. WO-050 depends on WO-049, merged. It adds a folder of modules and one kind of field step to the engine and a page to the feature, so every composition, course and pin that release shipped replays as it did.

One member of WS-001 waits for a member of this workstream: WO-035, on WO-049, which is released. That edge lives in WO-035's own block and in WS-001's table of typed edges: the kit admits a workstream edge only from a member, WS-001's block runs each edge from the order waited on, and WO-049 is no member of it. No member of WS-002 waits for one.

WO-050 changes what `/` and the bare `/scene` open, from the course last open to the soldier. The courses answer at `/scene?course=…` and `/scene?roll=…`, where their links already point, and The Twenty at `/scene?scene=the-twenty`, the demos and `?tool=` keep their addresses.

Three filed orders of WS-001 edit files of the scene, and each runs after WO-050 in [the sequence](../planning/sequence.md): WO-045 adds the inspector's study link, two engine exports and the search's trace, WO-035 routes the scene's rail, inspector and log text and a course's deck through the translator, and WO-018 lists The Twenty as a built toy whose link leads to `/scene`. Where WO-050 touches a file one of them names, its lines are additions. Each integrates the target's `main` by its own first step. The research batches of WS-002 touch nothing in the scene and run beside WO-050.

The edges in the block below run from the member to the orders it depends on.

## Delivery states

| Member | State | Evidence |
| ------ | ----- | -------- |
| WO-047 | released in `DotLn Angular v0.15.0` (DotLn-Angular #22, merged 2026-12-01) | [evidence](../evidence/WO-047/README.md) |
| WO-048 | released in `DotLn Angular v0.16.0` (DotLn-Angular #23, merged 2026-12-14) | [evidence](../evidence/WO-048/README.md) |
| WO-049 | released in `DotLn Angular v0.17.0` (DotLn-Angular #24, merged 2026-12-15) | [order](../work-orders/WO-049-scene-a-figure-to-beat.md) · [evidence](../evidence/WO-049/README.md) |
| WO-050 | filed | [order](../work-orders/WO-050-scene-one-living-soldier.md) |

<!-- dotln-workstream:start -->
{ "id": "WS-003", "members": [{ "workOrderId": "WO-047", "repositoryId": "dotln-angular" }, { "workOrderId": "WO-048", "repositoryId": "dotln-angular" }, { "workOrderId": "WO-049", "repositoryId": "dotln-angular" }, { "workOrderId": "WO-050", "repositoryId": "dotln-angular" }], "edges": [{ "from": "WO-047", "to": "WO-036", "relation": "hard" }, { "from": "WO-047", "to": "WO-037", "relation": "hard" }, { "from": "WO-048", "to": "WO-047", "relation": "hard" }, { "from": "WO-048", "to": "WO-036", "relation": "hard" }, { "from": "WO-049", "to": "WO-048", "relation": "hard" }, { "from": "WO-050", "to": "WO-049", "relation": "hard" }] }
<!-- dotln-workstream:end -->
