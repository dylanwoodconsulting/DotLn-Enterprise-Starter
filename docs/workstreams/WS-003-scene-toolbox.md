# WS-003 — scene-toolbox: the soldier scene's toolbox grown order by order, each one deepening its tools, what can be seen and done on the field and the actors themselves in ways that work with what is already there, until the pieces make a game

**Outcome:** the scene of DotLn-Angular is deep enough that an hour of play keeps turning up something new: every tool has settings worth changing, every actor has state worth reading, everything that happens on the field can be seen and read, and each new capability arrives as a demo that works with the capabilities before it. The operator judges the outcome by playing, and ends the workstream when the toolbox is a game or when they say it is deep enough.
**Acceptance contract:** each member order is accepted by use under WS-001 rule 24 (the verifier performs the order's session in the served production build), under the rule of cool (WS-001 rule 28) and at the operator's sizes (WS-001 rule 29), and passes the repository's declared gate in its target worktree (`node scripts/target-gate.mjs WO-NNN --review`).
**Delivery state:** active

## Rules

Each rule as it stands, with the record that set it. WS-001's house rules bind every member, because every member is a DotLn-Angular order; the rules below add what a scene order of this workstream owes on top of them.

1. **A member is a scene-type order.** WS-001 rules 9, 24, 25, 28 and 29 apply to it as they apply to WO-015, WO-036 and WO-037: every string on screen is a message, the order is accepted by use, its look is briefed and judged, the rule of cool applies in both directions, and a UI issue at 3840 by 1620 or about 2080 by 1460 fails it. ([The 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)
2. **Depth along six routes.** A member deepens the scene along the routes the operator named: a larger toolbox, more to set on each tool, more variants of what a tool does, more of a run made visible, richer ways of acting on the field and actors with more to them. Its Objective says which routes it takes and what the operator can do afterwards that they could not do before. (The operator's direction of 2026-11-30, ignored capture `docs/intake/notes/planning-2026-11-30-scene-cool-stuff.md`, SHA-256 `c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764`.)
3. **A capability arrives as a demo.** The app is largely a set of tech demos, and its capabilities should grow steadily. Each capability a member adds can be opened as a demo: a scene the operator opens and watches, with one line that says what to watch and one that says what to try. (The operator's direction of 2026-11-30, ignored capture `docs/intake/notes/planning-2026-11-30-tech-demos-toolbox.md`, SHA-256 `7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5`.)
4. **New work meets old work.** A toolbox grows by widening how its pieces work together. A member's Design names, for each capability it adds, the capabilities already in the scene that it works with, and a criterion row shows each meeting. (The same direction and capture as rule 3.)
5. **Tools come from the catalog; the field's own things do not.** A rail tool is a catalog row typed with a kind the engine interprets, applied to the units the operator selected; a behaviour never follows from a unit's label. What stands on the field (a wall, an obstacle, a prop) and what the operator orders directly (an objective, a command) is a field step and has no rail entry. (WO-015's Design and its Rejected list; WO-036's field steps; [the 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)
6. **A run stays a seed and its steps.** Whatever changes a run is a step recorded at its tick, a step's parameters are numbers, chance comes from the run's seed, and a composition saved before a member lands still opens and replays to the same frames. A member that changes a stored shape adds a version and leaves the shipped one valid. (WS-001 operating rule I3; WO-036-D010's older-trial rule; WO-037's Design.)
7. **The Twenty stays twenty.** The first scene keeps its roster and its schema. Another scene declares its own roster and seed under the scene schema's next version. (WO-037's Rejected list; [the 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)
8. **The design rounds are recorded whatever the operator does.** WS-001 rule 25 governs the rounds. A member's rounds criterion is met by the record of what happened: every pick the operator made, and how the rounds stood at handoff, whether the operator ended them, delayed them, declined a round, ended them without a pick or left a pair unanswered, with the pair concerned and, for an unanswered pair, the times it was presented. The candidate that ships is the last one picked, or the first-named where none was. Rounds that are owed stay that member's own follow-up. (WO-024-D027, which recorded a rounds criterion defective because it named no outcome for a declined round; WS-001 rule 25.)
9. **One design an order, on the Codex route.** A member is one design with one outcome and one set of criteria, each criterion one behaviour with its command, its rows and a control; it is never filed in parts (product 07 §The queue form, retired). It is written to run on a Codex executor with the operator's attention limited to the lifecycle steps and, where they choose, the design rounds. The executor states the bound the order needs once, at its start, and a routine question is settled under the executor's authority and recorded in the decisions. ([The 2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md#orders-filed-and-amended).)

## Layout

### What exists

The scene is one page at `/scene` over a pure engine. WO-048's change over the target's `main` at `0f03947` (`DotLn Angular v0.15.0`) is verified and final-reviewed, and DotLn-Angular #23 carries it to the operator's merge. The list below reads the scene as that change leaves it. [Scene map](../repositories/dotln-angular.md#the-soldier-scene).

- **Scenes.** The shelf opens The Twenty under its original twenty-unit schema, Numbers with eight pieces, Gauntlet with twenty and Camp with twelve. Each demo has a bundled composition and a replay pin. Each scene lists its own saved compositions.
- **Actors.** Units carry health, a seeded launcher, a hit count and a down flag, and damage or the hit-count setting retires one. A formation holds its members. One objective still serves the field, and a prop is the only other place a piece heads for.
- **Minds.** A piece can carry a mind with four needs: food, rest, company and fun. When one presses, a free piece chooses a reachable prop, makes the trip, waits for a place and takes its turn. A dispatched piece goes to the point first and comes back between errands. Travellers yield to neighbours and use the same walls and paths as a sent group. A knockout frees a place immediately. A piece waits and uses a prop from where the crowd first lets it arrive, which in a busy camp is well short of the prop (`FUP-d9c69dd65c9317f9`).
- **Tools.** Thirty-seven rail tools, all AI for Games rows, in seven groups: move, ways, group, avoid, form, fight and mind. Of the thirty-three outside the mind group, three have no parameter and seven have one, four of the five cost tools change no route, because the layers they weigh are uniform, and Moving targets behaves as The firing solution does. The mind group holds four rows of Decision Making's section on goal-oriented behaviour: Goal-oriented behavior sets the four rates and the level at which a need presses, and Simple selection, Overall utility and Timing in goal selection set the rule a piece chooses by.
- **Rows the rail leaves out.** Three more rows of the goal-oriented section name the soldier scene and stay untyped (`aifg-a:352`, `354` and `356`). Eight rows are typed with kinds the engine refuses (`ground.influence`, `ground.frag`), and five event rows typed `channel.policy` name the soldier scene and are refused too.
- **Reading the field.** The canvas draws routes, searches, formation slots, avoidance rays, trails, streaks and sparks. Damage numbers, health bars, need marks and errand lines switch independently. Select one character to inspect four levels. The text layer explains each errand and queue. Camp starts with characters and the older scenes with arrows. A stored preference takes precedence. [The design comparison](../evidence/WO-048/design/comparisons.md) remains open under `FUP-190f42fc6cee0a9e`.
- **Interactions.** Select a piece or drag around a group. Click to set an objective or a fire target, right-click to send, drag to draw a wall or obstacle and press to place a chosen prop. The lists offer the same actions by keyboard, and a prop's places and seconds of use are edited there. Play, pause, a one-frame step and restart. A branch is forked and compared with the run before it over ten seconds from one seed, with discontentment listed first when either branch has minds. A second cookfire can split a queue during play. No dragging of units, no command on a unit, no speed or step back.

### What the initiative asks

The operator plays with the scene and finds the base good and what stands on it thin. They asked for depth along six routes (rule 2), for the app's demos to keep accumulating toward a game (rules 3 and 4), for damage numbers that float off a hit, crowd one another and grow for a critical hit, and for actors that behave like people: they chat, they have needs and they deal with one another and with the things around them (ignored captures `docs/intake/notes/planning-2026-11-30-scrolling-combat-text.md`, SHA-256 `40164a1a276669c75e25624c3abceb9e9cfe5a70f5fb8f331ec0620ed8a84d79`, and `docs/intake/notes/planning-2026-11-30-human-style-interactions.md`, SHA-256 `e60b13853744ef0dae16a46b76e73629d7244a86663cdbc4fabf7169385f8d4a`).

### The way there

| Phase | Planned item | Depends on | Side by side with |
| ----- | ------------ | ---------- | ----------------- |
| 1 | Damage you can read (WO-047, released): an event feed in the frame, health, damage and critical hits, floating numbers, health bars, layers that switch, scenes beside The Twenty and a shelf with two demos | nothing | the studies' orders and the research track |
| 1 | Lives of their own (WO-048, final-reviewed): four needs a piece looks after by itself, its own errand to a prop, props placed as field steps, three of the catalog's goal-oriented rules on the rail, need marks and errand lines that switch, discontentment as a compared series, a Camp demo | the first item released | the studies' orders and the research track |
| 1 | Orders: a command on a piece or a prop, given from a menu at the pointer and from the text layer; an errand to a point or to another piece; a unit card that says what a piece is doing and why | lives of their own released | nothing |
| 1 | Scent: the catalog's scent row, a signal each prop gives off that spreads through the tile graph and that a piece follows to what it needs, and a heat layer that shows it | lives of their own released | nothing |
| 1 | Talk and care: voices, conversations, ties, shouts cast by reach through the five event rows, the chatter in the text layer, care for a hurt piece at an aid post, a Night watch demo | lives of their own released | nothing |
| 2 | Targets and threats: Pursue, Evade and Flee with a chosen unit; an objective for each squad; patrol queues | phase 1's errand | sides and sight |
| 2 | Sides and sight: teams, line of sight, sight cones, targets chosen by the unit, alert levels | phase 1's health | targets and threats |
| 2 | Ground that matters: the eight typed influence and frag rows interpreted, the four cost tools given real layers, heat layers | sides and sight | minds |
| 2 | Minds: a state machine and a behaviour tree a unit runs, shown above it | phase 1's errand and needs | ground that matters |
| 2 | Time and layers: speed, step back and a scrubber; a switch for every layer; the catalog's promised observables as readings | phase 1's layers | any item of phase 2 |
| 3 | Cover and tactics: waypoint tactics, cover to cover, coordinated action, a commander | sides and sight; ground that matters | formations |
| 3 | Formations that route, more patterns, emergent formations | targets and threats | cover and tactics |
| 4 | A game: goals, a score, a way to win and lose, a level | the operator's pick from what phases 1 to 3 landed | nothing |

The first item was WO-047, released in `DotLn Angular v0.15.0`. The second is WO-048, final-reviewed and awaiting the operator's merge as DotLn-Angular #23. It was cut against the scene as released: read against the code, the item the 2026-11-30 pass kept held four designs, and an order is one design (rule 9), so the command, the unit card and scent became items of their own and care moved to the item whose demo has wounds ([the 2026-12-13 pass](../planning/passes/standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md#orders-filed-and-amended)).

The three items after WO-048 are designed against its errand, its props and its layers ([design kept](../planning/passes/standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md#design-kept-for-the-planned-items)), and all three change the scene's files, so they run one at a time: a pass files the next as one design when WO-048 is released, the one the operator's play picks. Phase 2's items become orders after phase 1, in the order the operator's play suggests.

WO-047 took 3 h 9 min of implementation against a first estimate of 10 to 16 hours. The planner's estimate for WO-048, and for each of the three items after it, is 3 to 6 hours of executor work, from WO-037 and WO-047 (3 h 8 min and 3 h 9 min of implementation) and no measure; phases 2 to 4 are not estimated.

### What is unknown

- **Whether the frame budget holds** as heat layers or more units are added. WO-047 recorded timings with Numbers open and with twenty Gauntlet units firing, and WO-048 adds one of Camp's opening two seconds with twelve pieces and every layer on. Neither measures a busy queue later in a run. Production frame samples: [WO-047's](../evidence/WO-047/perf.md) and [WO-048's](../evidence/WO-048/perf.md).
- **Whether Camp holds a watcher past its first minute, and which rule reads best.** In WO-048's sessions a queue, its split at a second cookfire and a piece choosing again read clearly, and the three rules leave visibly different camps. Left playing under the rule it opens with, the camp settles into a standing clump at the windbreak's ends with every need near its ceiling (`FUP-d9c69dd65c9317f9`), and a ten-second comparison of two rules can end level (`FUP-17945f66c947846f`). The operator's play with Camp decides whether those come before orders, scent or talk.
- **Whether a menu can open at the pointer.** The house menu opens only from its own trigger, and a right-click on the field is the send, which two specs hold. The pass that files the orders item reads both and settles how a command is given before it writes a criterion.
- **Where the shelf and the layer switches sit.** WO-047 shipped its first-named candidate with its rounds delayed, and the field loses height when both disclosures are open. Both are WO-047's own follow-ups and wait for the operator's judgment of the page.
- **Whether sides are two or many, and whether friendly fire exists.** The operator decides the sides design before that item is filed. WO-047 implements the prior-hit count from WO-037-D012.
- **Whether Face and Align need a turning model** the engine lacks: a unit's heading follows its velocity today. A reading of `steering.ts` and the two studies before the targets item is filed settles it.
- **How the floating numbers should feel.** WO-047 shipped three placements as options; the default is the operator's to change after playing.

## Member orders

| Order  | Repository    | Base                                       | Role in the outcome |
| ------ | ------------- | ------------------------------------------ | ------------------- |
| WO-047 | dotln-angular | `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5` (WO-024's merge, the target's `main` at filing; step 1 integrated the target's `main`) | phase 1's first item: damage you can read, opened from a shelf of demo scenes |
| WO-048 | dotln-angular | the tip of the target's `main` at its start; written against `0f03947b3b13466f3b5a12e8113eb0bc810e411a` (WO-047's merge), which its first step requires the start to contain | phase 1's second item: pieces that look after their own needs, opened as Camp |

## Dependency and compatibility plan

WO-047 depended on WO-036 and WO-037 and is released. WO-048 depends on WO-047 and WO-036, both merged: the layers, the shelf, the scene schema's second version and the demo pins it extends, and the field steps, walls and routes an errand uses. No member of WS-001 or WS-002 waits for a member of this workstream.

Three filed orders of WS-001 edit files WO-048 changes, and each runs after it in [the sequence](../planning/sequence.md): WO-045 adds the inspector's study link, two engine exports and the search's trace, WO-035 routes the scene's rail, inspector and log text through the translator, and WO-018 lists The Twenty as a built toy. Each integrates the target's `main` by its own first step, and each was read against the scene as WO-047 left it by the 2026-12-13 pass. WO-040 and the research batches of WS-002 touch the studies and their catalogs and nothing in the scene, so they run beside WO-048.

The edges in the block below run from the member to the orders it depends on.

## Delivery states

| Member | State | Evidence |
| ------ | ----- | -------- |
| WO-047 | released in `DotLn Angular v0.15.0` (DotLn-Angular #22, merged 2026-12-01) | [evidence](../evidence/WO-047/README.md) |
| WO-048 | final-reviewed; DotLn-Angular #23 awaits the operator's merge | [evidence](../evidence/WO-048/README.md) |

<!-- dotln-workstream:start -->
{ "id": "WS-003", "members": [{ "workOrderId": "WO-047", "repositoryId": "dotln-angular" }, { "workOrderId": "WO-048", "repositoryId": "dotln-angular" }], "edges": [{ "from": "WO-047", "to": "WO-036", "relation": "hard" }, { "from": "WO-047", "to": "WO-037", "relation": "hard" }, { "from": "WO-048", "to": "WO-047", "relation": "hard" }, { "from": "WO-048", "to": "WO-036", "relation": "hard" }] }
<!-- dotln-workstream:end -->
