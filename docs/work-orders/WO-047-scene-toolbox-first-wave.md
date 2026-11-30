# WO-047 — The scene's toolbox, first wave: damage numbers that float, crowd and grow for a critical hit over a health model; props, needs and the catalog's goal-oriented tools, so a unit looks after itself; conversations, ties and shouts cast by reach; a unit card, a command on a unit and switchable layers; and a shelf of four demo scenes beside The Twenty, all on seams built first with every existing output unchanged

**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes). The order is written for the
operator's Codex capacity (WS-003 rule 9): the executor and its workers on
the instance's `default` worker for Codex, which `npm run worker -- list`
prints. The attended phrases on either host and `drive: WO-047 --host codex`
are admitted.
**Effort:** executor xhigh; verifier xhigh; reviewer xhigh.
**Track:** delivery
**Release classification:** none; a target order records no launchpad release.
**Repository:** dotln-angular @ b6e47f16bf8a1f7a31bb70282ca72ed615c029d5
**Target release classification:** minor
**Target release notes:** reviewed
**Review ladder:** paired
**Cost:** adds to `libs/shared/scene-engine` the modules `events.ts`,
`errands.ts`, `vitals.ts`, `props.ts`, `needs.ts`, `scent.ts`, `talk.ts` and
`casting.ts` with their specs, and extends `types.ts`, `simulation.ts`,
`interpreter.ts`, `projectiles.ts`, `path-following.ts`, `metrics.ts`,
`queries.ts` and `public_api.ts`; adds to the scene feature the mapper
`floating-labels`, the painters `label-painter.ts`, `vitals-painter.ts`,
`prop-painter.ts`, `signal-painter.ts` and `relation-painter.ts`, the
composites `layer-switches`, `unit-card`, `command-menu`, `chatter` and
`demo-shelf`, the injectable `scene-layers.ts`, a prop field tool, the rail
groups `live` and `talk`, and four scene definitions with their bundled
compositions and three known outcomes under a new `scene-v1.schema.json`;
types six catalog rows (`aifg-a:346`, `aifg-a:349`, `aifg-a:350`,
`aifg-a:351`, `aifg-a:356`, `aifg-b:265`), makes the five typed
`channel.policy` rows that name the soldier scene runnable (`aifg-b:261`,
`aifg-b:262`, `aifg-b:263`, `aifg-b:264`, `aifg-b:277`) and gives
`aifg-a:161` three parameters, so the rail grows from thirty-three tools to
forty-four; grows the transform enum by five kinds (`errand.go`,
`mind.goals`, `mind.select`, `mind.scent`, `channel.talk`) and makes the
scene-tool test in `libs/shared/models/src/lib/toolbox.ts` read a row's
scene face; adds three metrics (`damage`, `health`, `discontentment`)
and regenerates the three existing known outcomes for them with their frame
hashes unchanged; adds messages to `apps/dotln/public/i18n/en.json` and the
testing copies `scene-en.json` and `tools-en.json`; e2e cases, regenerated
scene baselines and four new ones; the documents `scene.md` and
`scene-rules.md`; about 150 source files, an estimate. Adds no runtime
dependency and no tool script. Removes the unpicked design candidate.
Wall-clock: about 30 h 0 min to 46 h 0 min of executor work across the five
parts (A about 5 h to 8 h, B 6 h to 9 h, C 8 h to 12 h, D 6 h to 9 h, E 5 h
to 8 h) plus the design rounds and the fixed cycle, the planner's estimate
from WO-015, WO-036 and WO-037 and no measure; unknown until run. Recurring
work added to the target's gate: new engine and feature specs, about twenty
e2e cases and four baselines; the gate's time before is 0 h 6 min for the
plain selection as WO-037's final review recorded it, and after is unknown
until run: the executor records both selections' times from the gate's rows
in the decisions. Context bytes: 146,929 bytes of engine TypeScript and
199,555 bytes of scene TypeScript, templates and Sass at `b6e47f1`
(excluding specs and stories), `scene.md`, `scene-rules.md`, the catalog
rows named above, WS-003, WS-001's rules and design rules, this order; about
600 KB for the executor, an estimate. Commands added in the target: none.
Tokens: unknown until run. Steps: 45. Re-mints: none. Refutations paid:
this pass's receipt.
**Nomination provenance:** the operator's directions of 2026-11-30 in the
planning session: an order beside the research-style Codex orders that adds
depth to the scene along six routes (ignored capture
`docs/intake/notes/planning-2026-11-30-scene-cool-stuff.md`, SHA-256
`c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764`); the app
as tech demos whose toolbox keeps growing and whose pieces keep meeting
(`planning-2026-11-30-tech-demos-toolbox.md`, SHA-256
`7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5`); damage
numbers that float, crowd and grow for a critical hit
(`planning-2026-11-30-scrolling-combat-text.md`, SHA-256
`40164a1a276669c75e25624c3abceb9e9cfe5a70f5fb8f331ec0620ed8a84d79`); actors
that chat and deal with one another as people do
(`planning-2026-11-30-human-style-interactions.md`, SHA-256
`e60b13853744ef0dae16a46b76e73629d7244a86663cdbc4fabf7169385f8d4a`); and the
dispatch asking for one very large order for a day of Codex capacity
(`planning-2026-11-30-upstream-and-codex-queue-order.md`, SHA-256
`432cff55974ea5c33a649c75667cb91fc9c2862395967442c545d76164c81d04`). The
2026-11-09 pass declined a third scene order until its subject was named;
this is that subject. Register rows `FUP-77ba3fe3d5a6fc0f` (WO-037-D011),
`FUP-3f5051167d23c0bb` (WO-037-D012) and `FUP-7c72e1e00b37587e`
(WO-037-D013) are allocated here. Planner-synthesized by the
[2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md).
Opaque identifier, not a priority.
**Depends on:** WO-036 merged (hard: the field steps, the tile graph and the
routes an errand plans over) and WO-037 merged (hard: the launcher, bullets,
hits and knockout the damage model extends, the text layer's hit rows and
the rail's `fight` group).
**Workstream:** WS-003

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-036",
    "relation": "hard",
    "reason": "the field steps, the tile graph, the route planning and the geometry list this order's props, errands and scent extend"
  },
  {
    "workOrderId": "WO-037",
    "relation": "hard",
    "reason": "the launcher, bullets, hits, knockout and re-forming the damage model extends, with the text layer's hit rows, the inspector's fire view and the rail's fight group"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-003-scene-toolbox.md`
(the rules and §Layout); `docs/workstreams/WS-001-dotln-angular.md` (house
rules 1, 5, 9, 12, 14, 15, 18, 21, 24, 25, 26, 28, 29 and 30; §The app and
its sub-apps: the design rules G1 to G6, the operating rules I1 to I3,
§Design direction); `docs/repositories/dotln-angular.md` (§Run the app and
its checks, §Registered gate, §Run content workers, §The soldier scene,
§Publish a change); the target's
`docs/dev-reference/architecture/scene.md` and
`docs/ai-reference/scene-rules.md`; the catalog rows named in the Cost line
(`libs/shared/catalog/src/data/tools-aifg-a.json` and `tools-aifg-b.json`);
WO-015's, WO-036's and WO-037's Designs in this launchpad;
`docs/product/07-execution-guide.md` §The queue form for the rules a long
order in parts runs by.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
the scene and a shelf offers four scenes beside The Twenty, each with a line
on what to watch and a line on what to try. They open **Numbers**: three
shooters fire across a range and a number lifts off each piece that is hit,
an ordinary hit small and quick, a critical hit larger and slower to fade;
ordinary numbers overlap and a critical one pushes the rest aside; they
switch the placement to push and then to overlap and watch the same volley
stack differently; health bars drain, and a piece at zero goes down with its
squad closing up. They open **Camp**: twelve people round a cookfire, two
bunks, a bench and a dartboard. They select one, and a card says what that
person needs and where they are going. As needs rise people leave to eat,
sleep and play, wait when a bunk is taken, and stop to talk when they meet,
the lines floating over them and listed in the text layer. With someone
selected they right-click the cookfire, choose to eat there, and that person
goes. They give one group Smelly GOB, switch on the scent layer, and watch
the food scent pool behind a wall they draw and the group follow it round.
They run a trial of Simple selection against Overall utility from one seed
and read where discontentment diverges. They open **Night watch**: a firing
line beside a camp. A hit makes its victim shout, a ring shows how far the
shout carries, the people inside it turn and their next lines are about it,
and the wounded one walks to the aid post, green numbers lifting as it
mends. They open **Gauntlet**, the walls, routes and volleys of the earlier
orders as one prepared scene. Back in The Twenty they give six of the twenty
a life with three tools from the rail. What the operator learns is which
piece of the toolbox makes the scene feel alive and what is still thin; what
they decide is which item of WS-003's phase 2 comes next.

**Observed gap (checked 2026-11-30 at `b6e47f1`):** a hit carries no amount:
`scoreHit` in `projectiles.ts` increments `hits`, and a unit has neither
health nor a way to lose it; nothing in the engine draws a critical hit, and
the seed drives only Wander (`wanderSeed` in `createSimulation`). The frame
holds no events: `SceneFrame` carries units, routes, rays, bullets and
`impacts`, marks that last fourteen frames, so a painter has nothing to hang
a number or a line on. A unit has no destination of its own: `goalOf` in
`simulation.ts` reads a formation slot or the one objective of the field,
and `planUnit` plans to that objective. No prop exists: the field steps are
`field.wall`, `field.obstacle`, `field.clear` and `field.grid`. No unit has
a need, a decision or a voice: `steeringOf` reads weights and a priority
order, and `UnitActivity` is idle, moving, arrived, stalled, formed, blocked
or down. Six rows of the catalog's goal-oriented behaviour and one of its
inter-agent communication are untyped, and five typed `channel.policy`
rows that name `units-on-terrain` (`aifg-b:261` to `aifg-b:264` and
`aifg-b:277`) are refused by the engine. `isSceneTool` in
`libs/shared/models/src/lib/toolbox.ts` asks only whether a typed row's
kind is one the scene runs, and about a hundred rows of the messaging,
enterprise, RxJS and Team Topologies works carry `channel.policy` for a
channels scene that does not exist.
One layer can be switched, Show search, by a checkbox in
`unit-inspector.html`; the inspector reads the chosen tool and never a
unit. The page offers one scene: `provide-scene-feature.ts` provides
`scene-twenty.json`, whose `scene-v0.schema.json` fixes twenty units, and no
preset exists. Three boarded readings of WO-037 stand: Down units reads zero
while the shooters are selected (D011), a knockout setting counts every hit
since the run began (D012), and the fire view opens on its defaults and an
Apply then drops the target (D013).

**Design:**

- **The parts and their order.** A, the seams, comes first because every
  other part leans on it, and it changes no output. B, damage you can read,
  stands on A alone. C, lives of their own, stands on A and B: care reads
  the health B adds, a heal is one of B's labels and the need bars are drawn
  by B's painter. D, talk, stands on B and C: its speech is B's labels and
  its topics read C's needs. E, the demo shelf, shows B, C and D together. A part
  ends on its steps' cases, each run alone, with what it regenerates clean
  and its messages in parity; the executor's role text gives each part its
  review ladder, opened with `--since` at the checkpoint the part before
  ended on. Part C's end is the midpoint and has one complete run of the
  target gate, which is that step's evidence. The executor states the bound
  the order needs once, at its start (step 1), and does not ask again part
  by part. A session may end at a part's boundary; the standing file says
  where the work is. A part can be cut on the operator's word, from the end
  backwards, since each part leans on those before it; A and B are the base
  and are not cut apart. A cut of E takes steps 36 to 38, 40 and 41, the
  demo cases of step 39 and criteria 13 and 14, and criterion 1's session is
  then performed in The Twenty with the tools applied by hand. A cut of D
  takes E's Night watch as well, with steps 29 to 35, criteria 10 to 12 and
  the two meetings of criterion 17 that need talk; Camp then ships without
  talk. A cut of C takes D, Camp and Night watch, with steps 18 to 28,
  criteria 7 to 9 and 18 and the rest of criterion 17, and the midpoint's
  complete run moves to part B's end. Steps 42 to 45 stay in every case.
  The cut amends this order and each cut item returns to WS-003's layout as
  a planned item.
- **New state is inert until a step asks for it.** Every field this order
  adds to a unit, the state or the frame has a default under which the
  engine does what it does at the base, so a composition saved before this
  order replays to the same frames and the three existing known outcomes
  keep their `hashes`. New fields are optional or defaulted wherever a study
  under `libs/features/tools/src/lib/studies` builds engine state, so no
  study file changes. `hashFrame` folds in what moves a run only where it
  differs from that default, as it folds in bullets only where there are
  any: a unit's health once it has lost some, an errand once one is set, a
  need once a goal tool has given the unit a mind. A unit at full health
  with no errand and no mind hashes as it did at the base.
- **Part A. Events.** `SceneEvent` is a discriminated union in `types.ts`
  whose members carry the tick, the unit, a position and numbers only: a
  topic, an action or a prop is a code the feature names through messages.
  `SimulationState.events` and `SceneFrame.events` hold the events of a
  fixed window of recent ticks, so one frame is drawable with no history and
  a restart or a replay shows the same labels. The events are a feed for
  drawing and for the text layer, and the engine never reads them back:
  what a later decision needs, such as when a unit was last hit or what
  shout it heard, is kept on the unit as state with its own constant for
  how long it counts, and work still to come, such as a queued delivery, is
  state too. The feed's window is therefore a display constant that changes
  no run and is not hashed. `isAtRest` is false while the feed holds an
  event, so a label is never left hanging; that delays a pause and changes
  no state. `scoreHit` emits a hit and a knockout emits a down.
- **Part A. Errands.** `UnitState.errand` is a unit's own destination: a
  point, a unit by its roster number or a prop by its shape number, with an
  action code and whether a command or the unit's own mind set it. One
  function in `errands.ts` answers where a unit is heading, and
  `towardObjective`, `weightsOf`, `goalOf` and `planUnit` ask it: a unit
  with an errand heads there instead of the objective, arrives as Arrive
  does, and plans a route with its own path settings or the defaults when
  the field has shapes, unless the errand is local as scent's is (part C).
  An errand ends in one place in the code: when it is done, when a command
  or a newer choice replaces it, when its prop is cleared or when its unit
  or its target unit goes down; ending it frees the place it held at a
  prop. A command's errand comes before a mind's, whichever policy the mind
  has. The step `errand.go` sets one from the page, handled
  as `objective.set` is: a step the page makes and no rail tool, in the
  transform enum and the scene's kind lists beside it.
- **Part A. Layers and scenes.** `SceneRendererOptions` gains the set of
  layers to draw and `SceneLayerId` names them; `scene-layers.ts` is the one
  injectable that holds the switches and the label options, persisted with
  the scene's persisted state (I1), with its test kit. `scene-v1.schema.json`
  admits a roster of one to twenty units, props and a unit's `maxHealth`;
  `scene-v0.schema.json` and `scene-twenty.json` stay byte for byte, and
  `check-scene-fixtures.mjs` judges a definition by the version it declares.
  The page opens the scene `?scene=<id>` names, The Twenty by default, and
  an unknown id opens The Twenty with a notice. `scene.facade.ts` gains
  wiring and no new responsibility: each capability's state lives in its own
  injectable or mapper beside it.
- **Part B. Health, damage and critical hits.** A unit has `health` and
  `maxHealth` (100 where its definition names none). A launcher has
  `damage`, `critChance` and `critMultiplier`; a bullet carries its damage
  and whether it is critical, decided when it is fired from a per-unit seed
  drawn as `wanderSeed` is, so a run's critical hits replay. A hit takes the
  bullet's damage from the unit's health and emits the amount; at zero the
  unit goes down by the path a knockout takes, and its formation re-forms. A
  fire step that carries no `damage` deals none and knocks out only by
  `knockout-hits`, as at the base. `aifg-a:161` gains `damage` (default 10),
  `crit-chance` in percent (default 20) and `crit-multiplier` (default 2).
  The metrics `damage` and `health` join the trial's series; the instrument
  strip gains none, since WO-036-D011's crowding at the operator's sizes
  stands.
- **Part B. The three carry-ins.** Down units counts the focus units that
  are down and the units their shots put down, each once (D011). Before
  Apply the fire view says that hits already taken count toward a knockout
  and how many pieces are at or past the count (D012). The fire view opens
  on the values the selected standing pieces share, says mixed where they
  differ as the speed control does, and a change to one setting applies
  without changing the target (D013).
- **Part B. Floating labels.** `floating-labels.ts` is a pure mapper from
  the frame's events, the frame number and the label options to placed
  labels in field units: it holds no state, so a restart or a replay
  draws the same labels. Three placements: `overlap`, each label rises on
  its own path; `push`, one pass over the visible labels in a fixed order,
  by tick and then by roster number, lifts each label until its box meets
  none placed before it, whatever unit it belongs to; and `mixed`, the
  default, in which ordinary labels may overlap and the same pass keeps
  every label clear of a critical label's box. The boxes are the ones the
  painter draws: the mapper exports their dimensions and the painter reads
  them. A critical label is larger and stays longer by the options'
  factors. A heal is a label in its own tone with a plus sign. Under reduced
  motion a label is drawn where it stands for the frame shown and moves
  only when the operator steps. Every label has its row in the text layer:
  the hit rows gain the amount and the word for a critical hit, through
  messages with named placeholders. Health bars are a layer over the units
  that have lost health.
- **Part C. Props.** A prop is a thing on the field with a kind, a place and
  a shape number, placed by the step `field.prop` and cleared by
  `field.clear`; it blocks nothing and no route is planned again for it.
  `props.ts` holds the kinds as data: a cookfire (food), a bunk (rest), a
  bench (company), a dartboard (fun) and an aid post (care, which restores
  health), each with the need it serves, the relief it gives each second,
  how long a use takes, how many it holds at once and how near a unit must
  come. A glyph is a native emoji with a text equivalent (G5).
- **Part C. Needs and the goal tools.** `UnitState.mind` is null until a goal
  tool is applied. `mind.goals` (`aifg-a:346`) gives the selected units four
  needs whose insistence rises at the step's rates; care is read from the
  health a unit has lost. `mind.select` chooses what to do when a unit is
  free: with no parameter the most insistent need and the prop that relieves
  it most (`aifg-a:349`, Simple selection); with `utility-power` the action
  whose predicted discontentment is lowest (`aifg-a:350`); with
  `time-weight` as well, the same with travel and use time counted against
  the needs that keep rising (`aifg-a:351`), the way `combat.aim` and
  `path.follow` read a mode from the parameters a step carries.
  `mind.scent` (`aifg-a:356`) plans nothing: each prop's signal spreads
  through the tile graph, weakening by `signal-decay` a cell and stopped by
  walls, and the unit climbs the signal of its most insistent need. Its
  errand is local: the destination is the centre of the neighbouring cell
  with the strongest signal, read again as the unit moves, with no route
  planned, and it feeds the same steering every other errand feeds. A choice
  sets an errand; a unit at a prop uses it for the prop's time while the
  need falls; a full prop makes a unit wait or choose again. A unit with no
  pressing need does what its other tools say. The activities heading,
  using, waiting and talking join the text layer's words. The metric
  `discontentment` is a trial series, so two policies compare from one seed.
- **Part C. The unit card, the command and the layers.** With one unit
  selected a card reads it: its labels, its health and needs as instruments,
  a sentence on what it is doing and why, and what it last said; with
  several selected it counts. With units selected, a right-click on a prop
  or a unit opens a menu of what they can do there, built on the house menu
  wrapper (rule 14), and the choice is an `errand.go` step; the text layer
  offers the same commands as buttons. The field tools gain the prop tool
  with its kind chooser, and the geometry list lists props with add and
  remove. Layers: need bars, errand lines for the selected units and the
  scent of one need as heat.
- **Part D. Talk.** `channel.talk` (`aifg-b:265`) gives the selected units a
  voice: a pace, a reach and a number of turns. Two voiced units that are
  free and within reach start a conversation: they stop, face each other,
  alternate lines at the pace and part after the turns, or sooner when a
  need presses or a command arrives. For a unit with a mind, talking
  relieves company, and the nearest voiced unit is an action it can choose.
  A line is an event with a topic and a variant, both codes: the topic
  follows what happened to the speaker (a hit, someone going down, a
  pressing need, the prop it is at, a shout it heard, or small talk), read
  from the speaker's own state and never from the feed, and the variant is
  drawn from the seed. The feature maps each code to a message
  under `scene.talk`, with the partner's label as a named placeholder; the
  engine exports the table of topics and variants so a spec holds the
  messages to it. A conversation raises the tie between its two units, and
  a unit choosing a partner prefers the higher tie.
- **Part D. Casting.** The five typed `channel.policy` rows that name the
  soldier scene are interpreted for units, and only those. `isSceneTool` and
  its copy in `check-catalog.mjs` come to ask that a row's `faces.scene`
  holds `units-on-terrain` as well as that its kind is one the scene runs,
  so the `channel.policy` rows of the other works stay what they are and
  every row the test admitted at the base is admitted still. A voiced unit
  that is hit, or within reach of a unit going down, shouts, and the shout
  is posted to one dispatcher. Event manager and Event manager
  implementation (`aifg-b:261`, `aifg-b:262`) set the queue's capacity and
  how many deliveries leave it each tick; a shout that finds the queue full
  is dropped and counted. Deferred delivery and queue draining
  (`aifg-b:263`) sets the ticks a delivery is held and the most that drain
  in a tick, the lower of the two drain settings holding. A delivery falls
  due after its hold and leaves on the first tick from then that the drain
  allows, in the order the shouts were posted and then by roster number.
  Event casting
  (`aifg-b:264`) sets how far the shout carries and how many hear it,
  nearest first. Notification delay (`aifg-b:277`) sets how many ticks
  after its delivery a unit hears it. A unit that hears a shout turns
  toward it, and its next line is about it. Layers:
  speech, drawn by the floating labels with the push placement so no two
  bubbles meet; ties as lines whose weight follows the tie; and a shout's
  ring out to its reach. The text layer gains the chatter: who said what to
  whom, in order.
- **Part E. The demo shelf.** Four definitions under `scene-v1`: Numbers
  (eight units), Camp (twelve), Night watch (sixteen) and Gauntlet (twenty),
  each with a bundled composition in the export form the page already reads.
  The shelf lists them with The Twenty; opening one loads its definition and
  composition and plays, or waits for a step under reduced motion. Saved
  compositions are listed for the open scene only; `parseExport` already
  refuses another scene's. Numbers, Camp and Night watch each have a known
  outcome that pins their frame hashes and holds what the demo is for.
- **New meets old (WS-003 rule 4).** The table after this list names, for
  each capability the order adds, two capabilities already in the scene
  that it works with; each meeting is a case, and the evidence README says
  which. Two meetings among the new capabilities are tested as well: a
  hungry unit leaves a conversation for the cookfire, and a heal at the aid
  post is a label placed by the mapper that places damage.
- **Design brief and the first pair** (WS-001 rule 25, at the operator's
  sizes, rule 29): the field stays the subject and the chrome recedes. A:
  the unit card is docked at the top of the right column above the tool
  inspector; B: the card floats beside the selected unit on the field. One
  variable, where the card sits; both rendered at about 2080 by 1460 and at
  360, read at 3840 by 1620; A then B with the round named. The rounds
  continue until the operator says the process is done, and the rejected
  implementation leaves the code when its round is decided. If the operator
  delays the rounds, declines a round, ends them without a pick or gives no
  word by handoff, the order ships the last candidate picked, or A where
  none was, removes the other implementation with its screenshots and
  record kept, and carries the rounds as this order's own follow-up (rule
  25; WS-003 rule 8). The rule of cool (rule 28) applies in both directions.
- **One addition a part.** At a part's end the executor asks the question
  the operator set in WO-037-D004, whether this is the coolest the part can
  be and whether it can go further, and may make one addition inside the
  part's own files with its case and its messages, recorded as a decision.
  It adds no dependency, page or kind.
- **Workers.** The lines of the nine topics, the four definitions with their
  compositions and the reading of the regenerated baselines are independent
  and may be drafted by workers, each the instance's `default` worker as
  `npm run worker -- show default --provider codex` prints it, writing only
  in its private copy of the target. The executor integrates what they
  return, stays the one writer of both worktrees and keeps the profile's
  accounting (§Run content workers).

| What this order adds | It meets | And it meets |
| --- | --- | --- |
| Health, damage and floating numbers | the fire tools: a volley's hits carry amounts in the text layer's hit rows | knockout and re-forming: a piece at zero health leaves its formation, which closes up |
| Props, needs and the goal tools | walls and routes: a walled-off prop is reached by a planned route | the trial compare: two goal policies from one seed give a `discontentment` series and a first divergence |
| Scent | walls: a sealed region reads no signal | saved compositions: an exported `mind.scent` step imports and replays to the same frames |
| The unit card and the command | selection: the card reads the selected unit and a command applies to the selection | saved compositions: an exported `errand.go` step imports and replays at its tick |
| Talk | the fire tools: a unit that is hit says a line about it | the text layer: every line drawn on the field is listed there in the order said |
| Casting | the fire tools: a hit makes its victim shout | restart and replay: a restarted run delivers the same shouts to the same hearers on the same ticks |
| The demo shelf | saved compositions: each scene lists and keeps its own | the tool request: `?scene=` with `?tool=` opens the demo with that tool armed |

Rejected: one order for each part (axis: the five share the engine's state,
the frame, the painter and three message files, so five orders would run
one after another and pay five cycles for one release's worth of scene);
phases 1 and 2 as one order (axis: sides, sight and ground are designed
against seams that do not exist until part A lands, and one verification
could not hold both); damage numbers as the painter's own state (axis: a
label kept by the painter cannot be replayed, stepped back to or mirrored
by the text layer, where a pure mapper over the frame's events can); a
random critical hit from `Math.random` (axis: a run is its seed and its
steps); needs given by a unit's label or class (axis: WO-015 rejected a
behaviour per label, and a behaviour comes from a tool the operator
applies); props inside `SceneGeometry` (axis: geometry is what blocks and
what routes are planned over, and a prop does neither); lines of talk as
strings in the engine (axis: every string on screen is a message, and the
engine stays free of language); a larger roster for the new scenes (axis:
every roster parameter in the catalog is bounded at twenty, and WO-015-D016
reopens above it); changing The Twenty's roster or schema (axis: twenty
units stay that scene's contract, WS-003 rule 7); new instruments on the
strip (axis: WO-036-D011, the strip already wraps at the operator's centre
window).

Live-run surfaces at the base: the scene at `/scene` with its rail, the
`fight` group's fire tools, the field tools, the text layer and the trial
compare, each exercised in WO-037's verification; `?tool=<id>`. Created by
this order: `?scene=<id>` (step 6), the layer switches (step 16), the prop
tool (step 24), the unit card (step 25), the command menu (step 26), the
chatter (step 33) and the demo shelf (step 37).

**Deliverables:** the engine modules and their specs; the typed rows, the
grown enum, the equal kind lists and the rewritten summary; the mapper, the
painters, the composites, the injectable and its kit; the four definitions,
their compositions and the three known outcomes; the regenerated and new
baselines; `docs/evidence/WO-047/` with `README.md`, `part-a.md`,
`controls.json`, `design/`, `perf.md`, `walkthrough.md` and its
screenshots; the documents.

**Execution plan:**

1. Base guard read with WO-014-D001, for WO-047: in the target clone, after
   `git fetch origin`, `git merge-base --is-ancestor
   b6e47f16bf8a1f7a31bb70282ca72ed615c029d5 origin/main` exits 0 (a `main`
   that does not contain it stops for a planning pass); the target worktree
   then fast-forwards to the target's `main`, and that integrated commit is
   the baseline of every later comparison until a later integration of
   `main` replaces it; then the route guard and activation as WO-005 step 1.
   State once the bound the order needs, in working time and in worker
   uses, and record the operator's acceptance with `npm run resume --
   accept-overrun` where they give one; record the token stop and the worker
   count as the profile's §Run content workers sets out. Check: the
   decisions carry the integrated commit, the bound and the acceptance or
   its absence.

**Part A, the seams (steps 2 to 8).**

2. `libs/shared/scene-engine/src/lib/types.ts` (`SceneEvent`, `events` on
   `SimulationState` and `SceneFrame`), the new `events.ts` (emitting, the
   window, pruning), `simulation.ts` (`advance` prunes, `frameOf` carries
   them, `isAtRest` reads them) and `projectiles.ts` (`scoreHit` emits a hit
   and a down). Check: in `projectiles.spec.ts` the case in which a hit
   emits one event that leaves the frame after the window passes, run alone.
3. `types.ts` (`Errand`, `UnitState.errand`), the new `errands.ts`,
   `simulation.ts` (`towardObjective`, `weightsOf`, `goalOf`),
   `path-following.ts` (`planUnit`) and `interpreter.ts` (the step
   `errand.go`, its least values and its place in `interpretedKinds`), with
   `errand.go` in the enum of
   `libs/shared/catalog/src/schema/tool-v1.schema.json`, in `TransformKind`
   and in both `sceneTransformKinds`, by a recorded decision. Check: in the new `errands.spec.ts`
   the case in which one unit with an errand to a point arrives there while
   its neighbours make for the objective, run alone.
4. `libs/shared/scene-engine/src/public_api.ts` exports the new types and
   functions and removes none. Check: `npx nx test tools` passes with
   `git diff --stat <integrated base> -- libs/features/tools/src/lib/studies`
   printing nothing.
5. The new `libs/features/scene/src/testing/fixtures/scene-v1.schema.json`,
   `types.ts` (`Unit.maxHealth`, `SceneDefinition.props`),
   `tools/scripts/check-scene-fixtures.mjs` (a definition judged by its
   declared version, The Twenty's roster rule kept for that id) and
   `tools/scene-fixtures.test.mjs`. Check: `npm run check:fixtures` exits 0
   and the test's case for a `scene-v1` sample passes.
6. `libs/features/scene/src/lib/models/scene-tokens.ts` (the list of
   scenes), `providers/provide-scene-feature.ts`,
   `facades/scene.facade.ts` (`#honourRequest` reads `?scene=`) and
   `libs/features/scene/testing/src/lib/scene-test-kits.ts`. Check: in
   `scene.facade.spec.ts` the case in which an unknown scene id opens The
   Twenty with a notice, run alone.
7. `renderers/scene-renderer.ts` (`SceneRendererOptions.layers`),
   `models/scene-view-model.ts` (`SceneLayerId`), the new
   `facades/scene-layers.ts` with its kit,
   `wrappers/scene-canvas/scene-canvas.ts` and
   `canvas-scene-renderer.ts` (the draw order reads the set). Check: in
   `scene-canvas.spec.ts` the case in which the null renderer receives the
   layer set, run alone.
8. Part A's end. Run the engine's and the feature's `known-outcome.spec.ts`
   and `npx nx e2e-visual dotln-e2e` on the untouched baselines; write
   `docs/evidence/WO-047/part-a.md` with the SHA-256 of each of the three
   known outcomes and each of the nine scene baselines at the integrated
   base and now. Check: every pair is equal.

**Part B, damage you can read (steps 9 to 17).**

9. The new `vitals.ts`, `types.ts` (`health`, `maxHealth`, the launcher's
   three settings, the bullet's damage and critical flag, the per-unit
   seed), `projectiles.ts` (a shot's critical draw, `scoreHit` taking
   health, down at zero) and `simulation.ts` (`createSimulation`). Check: in
   the new `vitals.spec.ts` the case in which two runs from one seed
   produce the same critical hits, run alone.
10. `interpreter.ts` (`fireParams`, `leastValues`, `applyLauncher`),
    `libs/shared/catalog/src/data/tools-aifg-a.json` (`aifg-a:161`'s three
    parameters), `libs/features/scene/src/lib/facades/scene-labels.ts` and
    the `scene.inspector` messages in `apps/dotln/public/i18n/en.json` and
    `scene-en.json`. Check: in `scene.facade.spec.ts` the
    every-offered-tool-at-its-defaults case, run alone.
11. `metrics.ts` and `types.ts` (`damage`, `health`); the three known
    outcomes regenerated with `WRITE_SCENE_FIXTURES=1 npx nx test
    scene-engine --skip-nx-cache` and formatted; the stored-scene spec's
    case for a trial kept before the new metrics. Check: each fixture's
    `hashes` array equals its array at the integrated base, and
    `npm run check:fixtures` exits 0.
12. D011: `metrics.ts` (`downUnits`), `types.ts` and `projectiles.ts` (the
    shooter credited with a unit it puts down). Check: the new case that
    selects the shooters before reading Down units passes, and fails with
    this step's change to `metrics.ts` reverted; both exit codes go into
    `docs/evidence/WO-047/controls.json`.
13. D012 and D013: `libs/features/scene/src/lib/mappers/inspector-mapper.ts`,
    `composites/unit-inspector/unit-inspector.html`, `scene.facade.ts` (the
    fire view opening on shared values, mixed, one setting applied without
    the target changing; the sentence on hits already taken) and their
    messages. Check: one new case for each passes and fails with that row's
    change reverted; the four exit codes go into `controls.json`.
14. The new `libs/features/scene/src/lib/mappers/floating-labels/floating-labels.ts`
    and its spec. Check: the case in which no two boxes meet under `push`
    on any frame of a volley, run alone.
15. The new `wrappers/scene-canvas/label-painter.ts` and
    `vitals-painter.ts`, `canvas-scene-renderer.ts` (their place in the
    draw order), `libs/shared/ui/src/styles/_field-skin.scss` (their
    tokens), `mappers/frame-mapper.ts` and `renderers/text-scene-renderer.ts`
    (the hit rows' amount and critical word) and the messages. Check: in
    `mappers.spec.ts` the case in which a critical hit's row says so through
    a message, run alone.
16. The new `composites/layer-switches/` (the switches, the placement, size
    and stay of labels), `containers/scene-page/scene-page.html` and the
    messages. Check: in `composites.spec.ts` the case in which a switch is
    reached and changed by keyboard, run alone.
17. Part B's end: `npm run i18n:check` and
    `node --test tools/i18n-copies.test.mjs` exit 0; the scene baselines the
    part changed regenerated on macOS with `npx nx e2e-visual dotln-e2e --
    --update-snapshots=all`, each image read at reading size before it is
    accepted and listed in the evidence README with what changed; the
    part's ladder. Check: `npx nx e2e-visual dotln-e2e` exits 0.

**Part C, lives of their own (steps 18 to 28).**

18. The new `props.ts`, `types.ts` (`Prop`, `SimulationState.props`, the
    frame's props), `interpreter.ts` (`field.prop`, `field.clear` for a
    prop, no route planned again) and `simulation.ts` (`createSimulation`
    reads a definition's props). Check: in the new `props.spec.ts` the case
    in which a prop step leaves every route's `replans` as it was, run
    alone.
19. The new `needs.ts`, `types.ts` (`Mind`, the four activities),
    `interpreter.ts` (`mind.goals`, `mind.select`) and `simulation.ts`
    (minds run inside `advanceMovement` before steering, so a shot's cue
    reads the same future). Check: in the new `needs.spec.ts` the
    constructed case in which Simple selection and Overall utility choose
    different props, run alone.
20. The new `scent.ts`, `interpreter.ts` (`mind.scent`) and the frame's
    signal. Check: in the new `scent.spec.ts` the case in which the cells
    behind a sealed wall read no signal, run alone.
21. `tools-aifg-a.json` (the five rows typed),
    `libs/shared/catalog/src/schema/tool-v1.schema.json` (the three `mind`
    kinds in the enum, by a recorded decision), `TransformKind` and
    `sceneTransformKinds` in `libs/shared/models/src/lib/toolbox.ts`,
    `sceneTransformKinds` in `tools/scripts/catalog/check-catalog.mjs`,
    `interpretedKinds`, and
    `libs/shared/catalog/src/data/catalog-summary.json` (`counts` and AI
    for Games' `sceneTools` as `checkSummary` computes them, `date`
    unchanged), then `npx prettier --write libs/shared/catalog/src/data`.
    Check: `npm run catalog:check` exits 0.
22. `libs/features/tools/src/lib/mappers/reading-mapper/reading-mapper.ts`
    (one `#transforms` entry a kind), `scene-labels.ts`,
    `mappers/tool-mapper.ts` (`railGroupOf`, `railGroupOrder`),
    `RailGroupId` (`live`), and the messages in `en.json`, `scene-en.json`
    and `tools-en.json`. Check: `node --test tools/i18n-copies.test.mjs`
    exits 0.
23. `metrics.ts` (`discontentment`), the known outcomes regenerated as in
    step 11.
    Check: in `needs.spec.ts` the case in which a trial of two policies
    from one seed reports a first divergence, run alone.
24. The prop tool: `models/scene-view-model.ts` (`FieldToolId`),
    `composites/field-tools/`, `scene-canvas.ts` (its press),
    `composites/geometry-list/` (props listed, added and removed),
    the new `wrappers/scene-canvas/prop-painter.ts`, `scene.facade.ts` (the
    step and its log title) and the messages. Check: in
    `scene-canvas.spec.ts` the case in which a click with the prop tool
    makes one `field.prop` step, run alone.
25. The unit card: `libs/shared/scene-engine/src/lib/queries.ts` (one
    unit's reading), the new `composites/unit-card/` in both candidates,
    `mappers/inspector-mapper.ts` or a mapper beside it, `scene.facade.ts`
    (wiring), the need bars in `vitals-painter.ts`, the errand lines, the
    new `signal-painter.ts` and the messages. Check: in `composites.spec.ts`
    the case in which the card states a unit's most pressing need in a
    sentence, run alone.
26. The command: the new `composites/command-menu/` over
    `libs/shared/ui/menu`, `scene-canvas.ts` (`send` on a unit or a prop),
    `scene.facade.ts` (the `errand.go` step and its log title),
    `composites/unit-list/unit-list.html` and the geometry list (the same
    commands as buttons) and the messages. Check: in `scene-page.spec.ts`
    the case in which a command chosen by keyboard makes the step, run
    alone.
27. The first rendered pair (A the docked card, B the floating card) at
    about 2080 by 1460 and 360, read at 3840 by 1620, presented as A then B
    with the round named; the rounds, or the record of what the operator
    did instead, as the Design states; the other implementation removed
    with its record. Check: `docs/evidence/WO-047/design/comparisons.md`
    exists and names the pair.
28. Part C's end, the midpoint: `npm run i18n:check` exits 0; the scene
    baselines the part changed regenerated as in step 17; the Preflight
    line; then one complete run, `node scripts/target-gate.mjs WO-047
    --review`, recorded as this step's evidence; the part's ladder. Check:
    a passing row for every declared command.

**Part D, talk (steps 29 to 35).**

29. The new `talk.ts`, `types.ts` (`Voice`, conversations, ties, the said
    event), `interpreter.ts` (`channel.talk`), `needs.ts` (talking as an
    action that relieves company) and `simulation.ts`. Check: in the new
    `talk.spec.ts` the case in which two voiced units within reach
    alternate lines and part after their turns, run alone.
30. The new `casting.ts`, `interpreter.ts` (`channel.policy` for units) and
    `simulation.ts`. Check: in the new `casting.spec.ts` the case in which a
    shout reaches the nearest units within its reach up to its limit and no
    other, run alone.
31. `libs/shared/catalog/src/data/tools-aifg-b.json` (`aifg-b:265` typed),
    `tool-v1.schema.json` and `TransformKind` (`channel.talk`),
    `isSceneTool` in `toolbox.ts` and its copy in `check-catalog.mjs` (a
    row's scene face read), both `sceneTransformKinds` and
    `interpretedKinds` (`channel.talk` and `channel.policy`),
    `mappers/tool-mapper.ts` (`isRunnable` and a channel selection read as
    its units; the group `talk`), `RailGroupId`, `catalog-summary.json` as
    in step 21, `reading-mapper.ts`, `scene-labels.ts` and the messages in
    the three files. Check: `npm run catalog:check` exits 0.
32. The lines: `scene.talk` in `en.json` and `scene-en.json`, one message
    for each topic and variant the engine's exported table names, and the
    mapper from codes to keys beside `mappers/log-mapper.ts`. Check: in
    `mappers.spec.ts` the case that holds every code of the engine's table
    to a message, run alone.
33. `floating-labels.ts` (speech), `label-painter.ts`, the new
    `wrappers/scene-canvas/relation-painter.ts` (ties and shout rings), the
    switches, the new `composites/chatter/`, the unit card's last lines,
    `frame-mapper.ts` and the messages. Check: in the floating-labels spec
    the case in which no two bubbles meet, run alone.
34. The four meetings of the Design, as cases in `simulation.spec.ts`,
    `needs.spec.ts` and the floating-labels spec. Check: each runs alone
    and passes.
35. Part D's end: `npm run i18n:check` and
    `node --test tools/i18n-copies.test.mjs` exit 0; the scene baselines the
    part changed regenerated as in step 17; the part's ladder.

**Part E, the demo shelf (steps 36 to 45).**

36. Under `libs/features/scene/src/testing/fixtures/`: `scene-numbers.json`,
    `scene-camp.json`, `scene-watch.json` and `scene-gauntlet.json`
    (`scene-v1`), a bundled composition beside each
    (`scene-numbers.composition.json` and its three siblings), their names in
    `fixtureNames` of `check-scene-fixtures.mjs`, and
    `provide-scene-feature.ts` listing them. Check: `npm run check:fixtures`
    exits 0.
37. The new `composites/demo-shelf/`, `scene.facade.ts` (opening a scene
    with its composition), `libs/features/scene-data-access/src/lib/scene-store.ts`
    (saved compositions listed for the open scene), `scene-page.html` and
    the messages (a title, what to watch and what to try for each). Check:
    in `scene.facade.spec.ts` the case in which opening Camp lists none of
    The Twenty's saved compositions, run alone.
38. `numbers-known-outcome.json`, `camp-known-outcome.json` and
    `watch-known-outcome.json` written by the engine's known-outcome spec
    under `WRITE_SCENE_FIXTURES=1`, listed in the feature's
    `known-outcome.spec.ts` and in `fixtureNames`. Check: a second run
    leaves the three files byte-identical.
39. `apps/dotln-e2e/src/scene.spec.ts` and a new
    `apps/dotln-e2e/src/scene-demos.spec.ts`: a critical hit read in the
    text layer; the three placements; a person reaching the cookfire and
    their food falling; a command by pointer and by keyboard; the scent
    behind a wall; a line said and listed; a shout and its hearers; a heal;
    each demo opening from the shelf and from `?scene=`; a saved fire step
    and a saved goal step reloaded; axe; no overflow at 360, 768, 1440,
    about 2080 by 1460 and 3840 by 1620; then the scene baselines the part
    changed regenerated as in step 17, with one new baseline for each demo
    at 1440. Check:
    `npx nx e2e dotln-e2e` and `npx nx e2e-visual dotln-e2e` exit 0.
40. `libs/features/scene/src/lib/containers/scene-page/scene-page.stories.ts`
    gains a story for a demo, which `apps/dotln-e2e/src/storybook.spec.ts`
    renders. Check: that spec's scene cases pass.
41. Two samples of frame time in the served production build at about 2080
    by 1460, from the browser's performance timeline, into
    `docs/evidence/WO-047/perf.md` with how each was taken: Night watch as
    it opens, and Gauntlet's twenty units given a goal tool, a voice and a
    fire step with every layer switched on, the heaviest load a scene of
    this order carries. Check: the file names the build, the size, each
    sample's units, layers and length, and its reading.
42. The walkthrough as WO-020 step 11, under `docs/evidence/WO-047/`, with
    screenshots at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620.
    Check: the files exist.
43. Documents: `docs/dev-reference/architecture/scene.md` (events, errands,
    health and damage, props, needs, scent, talk, casting, layers, scenes
    and the shelf) and `docs/ai-reference/scene-rules.md` (new state is
    inert until a step asks; a label is a mapping of the frame's events;
    the engine names no string; a prop blocks nothing; The Twenty stays
    twenty). Check: `grep -ci errand docs/dev-reference/architecture/scene.md`
    is at least 1.
44. Dependency check as WO-015 step 15; `npm run check:bundle`; gate plain
    and review. Check: passing rows, no tracked-byte mutation.
45. Launchpad write-back (the profile's §The soldier scene map and rail
    count; WS-003's delivery state and §What exists; WS-001's table row),
    then the publish, review and records steps as WO-007 steps 15 to 17,
    with the branch `feat/scene-toolbox-first-wave`, the title `feat: add
    floating damage numbers, needs, talk and a demo shelf to the soldier
    scene`, `docs/evidence/WO-047/` and `docs/final-reviews/WO-047/`; the
    final reviewer commits the order's records on the order branch before
    `npm run resume -- target-records` (the profile's publish route, step
    3). Check: `npm run test:docs` in the launchpad order worktree.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run typecheck:e2e`,
`npm run lint:fixtures`, `npm run lint:components`, `npm run check:fixtures`,
`npm run i18n:check`, `npm run test:tooling`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad
order worktree `npm run test:docs`; then the target gate plain and review
once each.

**Acceptance criteria (all required)**

1. **Use (WS-001 rule 24).** The verifier performs the Objective's session
   in the served production build: Numbers with its three placements and a
   piece going down; Camp with the card, a need met, a wait, a talk, a
   command, the scent behind a wall and the trial of two policies; Night
   watch with a shout, its hearers and a heal; Gauntlet; and three goal or
   talk tools given to six of The Twenty. The VER report carries a
   `## Walkthrough` section with the dated steps and screenshots at 360,
   768, 1440, about 2080 by 1460 and 3840 by 1620 under
   `docs/evidence/WO-047/walkthrough/`, and states in the verifier's own
   words what a critical hit looked like beside an ordinary one, why one
   person left for the cookfire when they did, what the scent did at the
   wall and who heard the shout, as read from the page alone. Met only when
   every step completed and that statement is present. Rule 28 applies: a
   sloppy or uncool scene fails here, and the verifier says so in their
   words; a UI issue at about 2080 by 1460 or 3840 by 1620 fails here (rule
   29).
2. **Part A. Nothing that existed moved.** The `hashes` arrays of
   `trial-known-outcome.json`, `walls-known-outcome.json` and
   `range-known-outcome.json` equal their arrays at the latest integrated
   `main`; `git diff --exit-code <integrated base> --
   libs/features/scene/src/testing/fixtures/scene-twenty.json
   libs/features/scene/src/testing/fixtures/scene-v0.schema.json` exits 0;
   `git diff --stat <integrated base> -- libs/features/tools/src/lib/studies`
   prints nothing and `npx nx test tools` passes; and a stored value and an
   export whose kept trial predates this order's three metrics restore and
   import with them as `null` series.
3. **Part A. The seams.** In the engine's specs, a hit emits one event that
   the frame carries for the window and no longer, the frame hash of a run
   is the same with and without its events, and a run's units after the
   same ticks are equal under two lengths of the feed's window; a unit with an errand to a
   point arrives there while its neighbours make for the objective, and
   plans a route round a wall with the default path settings where it has
   none of its own; an `errand.go` step in an exported composition imports
   and replays at its tick. `npm run check:fixtures` judges The Twenty by
   `scene-v0` and a `scene-v1` definition by `scene-v1`, and refuses a
   `scene-v1` definition of more than twenty units.
4. **Part B. Damage and critical hits.** In `vitals.spec.ts` and a
   simulation spec: a hit takes the bullet's damage from the unit's health
   and a critical hit takes the damage times the multiplier; at
   `crit-chance` 0 no hit is critical and at 100 every hit is; two runs
   from one seed produce the same critical hits at the same ticks; a unit
   whose health reaches zero reads `down` and its two-level formation
   re-forms as WO-037's criterion 3 states; and a fire step that carries no
   `damage` leaves every unit's health at its maximum and knocks out only
   by `knockout-hits`.
5. **Part B. Numbers on the field and in the text layer.** In the
   floating-labels spec, over the frames of one volley at targets standing
   within a label's width of one another: under `push` no two
   labels' boxes meet on any frame; under `overlap` at least one pair
   meets; under `mixed` no label's box meets a critical label's box; a
   critical label's size and its stay exceed an ordinary label's by the
   options' factors; and two calls with the same frame return equal
   placements. A mapper spec asserts that a hit's row in the text layer
   carries its amount and, for a critical hit, a word that is a message
   with named placeholders, and an e2e case reads a critical hit in the
   text layer of Numbers.
6. **Part B. The three carry-ins, each with its control.** One case selects
   the shooters and reads Down units as the units their shots put down
   (D011); one reads, before Apply, the sentence that hits already taken
   count and how many pieces are at or past the count (D012); one opens the
   fire view on pieces that already have a mark, reads their current target
   and settings, reads mixed where they differ and changes one setting
   without the target changing (D013). `docs/evidence/WO-047/controls.json`
   records, for each of the three, the case's exit code with the fix in
   place and with only that row's fix reverted, the first zero and the
   second not.
7. **Part C. Props and needs.** In `props.spec.ts` and `needs.spec.ts`: a
   prop step adds a prop and plans no route again; insistence rises at the
   step's rates; under Simple selection a unit chooses the prop that
   relieves its most insistent need; in one constructed case Overall
   utility chooses a different prop from Simple selection, and in another
   the timed policy chooses a different prop from Overall utility; a use
   lowers the need at the prop's relief for the prop's time; a unit that
   finds a prop full waits or chooses another; a prop cleared while one
   unit is heading to it and another is using it ends both errands and
   leaves no place held; a command given to a unit on an errand of its own
   replaces that errand; a unit whose way to a prop is walled plans a route
   round the wall; care rises as health falls, and
   a use of the aid post restores health and emits a heal; and two runs
   from one seed make the same choices at the same ticks.
8. **Part C. Scent.** In `scent.spec.ts`: a prop's signal is weaker in each
   cell farther from it along the tile graph, the cells of a region sealed
   by walls read none, and a unit under `mind.scent` reaches the prop of
   its most insistent need by moving each time to a cell of stronger
   signal, with no route planned for it, and leaves the scent for a
   command; and an exported composition with a `mind.scent` step imports
   and replays to the same frames. The unit card states the strength of the scent where the
   selected unit stands, as the layer's text equivalent.
9. **Part C. The card and the command.** A composite spec asserts that the
   card states one selected unit's health, its needs, what it is doing and
   why in a sentence, with no `<dl` and no key-value list in its template.
   An e2e case selects a person in Camp, commands them to the cookfire from
   the menu by pointer and, in a second run, from the text layer by
   keyboard, and reads their food need lower afterwards; the composition
   exported after the command imports and replays it at its tick.
10. **Part D. Talk.** In `talk.spec.ts`: two voiced units that are free and
    within reach start a conversation, alternate lines at the step's pace
    and part after its turns; a need that passes the insistence at which a
    unit acts ends a conversation early; a unit hit inside the topic's
    window says a line whose topic is the hit, and a unit with a pressing
    food need says one whose topic is food; the tie between two units is
    higher after their conversation, and a unit choosing between two
    partners in reach chooses the one with the higher tie; each line said
    is a row of the text layer's chatter, in the order said; and two runs
    from one seed say the same lines at the same ticks.
11. **Part D. Casting.** In `casting.spec.ts`: a voiced unit that is hit
    shouts; the shout is heard by the units within the caster's
    `delivery-radius`, nearest first up to its `recipient-limit`, and by no
    other; a delivery falls due `delivery-delay` ticks after its shout and
    is made on the first tick from then on which the drain allows it, in
    the order the shouts were posted and then by the hearer's roster
    number, and its hearer hears it `notification-delay` ticks after it is
    made, so that with `deliveries-per-tick` at 1 two shouts of one tick
    are heard on successive ticks and neither sooner than its two delays
    allow; with `drain-limit` below `deliveries-per-tick` the lower holds;
    a shout posted to a queue at its `queue-capacity` is dropped and
    counted; a restarted run delivers the same shouts to the same hearers
    on the same ticks; and a unit that hears a shout faces it on the frame
    it hears.
12. **Part D. Every line is a message.** A mapper spec enumerates the
    engine's exported table of topics and variants and finds a `scene.talk`
    message for each; `npm run i18n:check` exits 0 and
    `node --test tools/i18n-copies.test.mjs` passes; and
    `npm run check:templates` passes, so no template of this order holds
    literal text.
13. **Part E. Scenes beside The Twenty.** `npm run check:fixtures` validates
    the four definitions under `scene-v1` and The Twenty under `scene-v0`.
    A facade spec asserts that `?scene=camp` opens Camp with its bundled
    composition and, with `?tool=` beside it, with that tool armed, that an
    unknown id opens The Twenty with a notice, that
    the saved compositions listed are the open scene's, and that an export
    from one scene is refused in another by the refusal `parseExport`
    already gives.
14. **Part E. The demos are pinned.** For `numbers-known-outcome.json`,
    `camp-known-outcome.json` and `watch-known-outcome.json`, the
    known-outcome spec reproduces the frame hashes across two runs and
    asserts what each demo is for: in Numbers a critical hit and a unit
    down; in Camp a use completed, a wait and a conversation; in Night
    watch a shout heard and a heal of the unit that was hit.
15. **Part E. The page at every size.** `npx nx e2e dotln-e2e` exits 0 with
    the step 39 cases, axe at the board spec's threshold and no horizontal
    overflow at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620;
    `npx nx e2e-visual dotln-e2e` exits 0, and the evidence README lists
    each regenerated or new baseline with what changed in it, every one a
    `scene-*.png`.
16. **The rail and the catalog agree.** The rail offers exactly the AI for
    Games rows that are typed with a kind in `interpretedKinds` and name
    `units-on-terrain` in their scene face (the facade spec compares the
    offered ids with `sceneTools('aifg')` filtered by `isRunnable`), the
    five goal rows in `live` and the six channel rows in `talk`; a models
    spec asserts that every typed row of the twelve kinds the scene ran at
    the integrated base is still a scene tool and that no row whose scene
    face lacks `units-on-terrain` is one, and `catalog-summary.json` lists
    scene tools for no work but AI for Games; the every-tool-at-defaults
    case passes with every parameter read; `interpretedKinds` equals `sceneTransformKinds` in `models` and in
    `check-catalog.mjs`; `npm run catalog:check` and `npx nx test catalog`
    pass with the typed rows and the rewritten summary; and
    `npx nx lint scene-engine` passes the module-boundary rule with the new
    modules importing nothing outside the engine.
17. **New meets old (WS-003 rule 4).** For each row of the Design's table
    of meetings, `docs/evidence/WO-047/README.md` names the spec file and
    the case for each of the row's two meetings, and each case passes.
    Two meetings among the new capabilities pass as well: a unit in a
    conversation whose food need becomes pressing leaves for the cookfire,
    and a heal at the aid post is placed by the floating-labels mapper as
    a hit's label is.
18. **The design rounds, whatever the operator did (WS-001 rule 25; WS-003
    rule 8).** `docs/evidence/WO-047/design/comparisons.md` records the
    first pair (A the docked card, B the floating card) at about 2080 by
    1460 and at 360 and every later pair, and the decisions file keeps
    every pick the operator made, round one's included, and how the rounds
    stood at handoff, which is one of these: the operator's word that
    ended them; the operator's word that delayed them; the round the
    operator declined, or the word that ended them without a pick, with
    that round's pair; or, where a pair went unanswered by handoff, the
    first or a later one, that pair and the times it was presented. In
    each case the decisions name the candidate that shipped, the last one
    picked or A where none was, and the removed implementation's files,
    and `ls` on each prints nothing.
19. **Build and dependencies.** `npx nx build dotln --configuration=production`
    exits 0 within the declared budgets, `npm run check:bundle` passes, and
    `package.json`'s `dependencies` keys equal the integrated base's.
20. **The gates.** `node scripts/target-gate.mjs WO-047 --review` records a
    passing row for every declared command with no tracked-byte mutation,
    and `npm run test:docs` passes in the launchpad order worktree; the
    Preflight line ran before the first full gate.

**Evidence gate:** the gate rows, `docs/evidence/WO-047/README.md`,
`part-a.md`, `controls.json`, `design/`, `perf.md`, `walkthrough.md` and its
screenshots, and `docs/evidence/WO-047/host-qualification.md`.

**Known issues and carry-ins:**

- **The carry-ins.** WO-037-D011, D012 and D013 are taken in part B, each
  with its control (criterion 6). WO-037-D014 names a later order that owns
  the fire view or the instruments as the one to take them; this order is
  that one.
- **WO-037's hit-marker rounds stay WO-037's** (`FUP-39cae0adf6da4ee2`;
  rule 25): the spark and the recipient's count are unchanged, and nothing
  here picks between that order's two candidates. The health bar is this
  order's layer for the damage model and is switched like any other.
- **Verification's named step (WO-024-D031).** Once `verification-result
  pass` is recorded, the verifier's session writes the draft's body from the
  Objective to `docs/evidence/WO-047/draft-body.md`, opens the draft from
  the launchpad root with `node scripts/worktree.mjs publish WO-047
  --target-worktree --draft --branch feat/scene-toolbox-first-wave --title
  "feat: add floating damage numbers, needs, talk and a demo shelf to the
  soldier scene" --body-file docs/evidence/WO-047/draft-body.md` and files
  `docs/evidence/WO-047/preview-pr.json` before it ends; the kit admits the
  draft form only in that phase. The draft and its workflow runs are a
  final-review obligation and never a criterion.
- **Verification and final review** read with one worker for each part and
  one for what the parts share, within their own caps (product 07 §The
  queue form, rule 9).
- **The orders that follow in the scene's files.** WO-045 (the inspector's
  study link, two engine exports), WO-035 (the rail's, inspector's and
  log's text through the translator) and WO-018 (The Twenty as a built toy)
  are sequenced after this order and integrate the target's `main` by their
  own first steps. WO-040 and the research batches run beside it and touch
  nothing in the scene; after one of them merges, this order integrates the
  target's `main`, keeps both sets of English messages and runs
  `node --test tools/i18n-copies.test.mjs` before it lands.
- **Baselines are macOS pixels.** The scene's baselines are tracked for
  darwin and CI reads them on macOS; a session on another system records
  that it regenerated none and leaves step 39's regeneration to a session
  on macOS before handoff.
- **Outside the gate, the tools project's unit tests run at one worker.**
  The host guard stops a command at its memory budget with exit 1 and no
  output (`FOR-CORE.md`, 2026-11-15); a silent exit 1 is read in the
  incident log before the command is run again.
- **The bound.** This instance's dispatch bound advises and refuses
  nothing. The executor states what the order needs once (step 1); an
  acceptance the operator gives for the run as long as it needs is recorded
  for both metrics, and a worker cap they state is recorded with
  `accept-overrun subagentCap`.
- This order activates only on a launchpad whose starter carries core
  WO-221's `--draft` form. Before `target-records`, the final reviewer
  commits the order's records on the order branch (the profile's publish
  route, step 3). `Target release classification: minor` and `Target
  release notes: reviewed` are set under WO-012's declared policy.

**Non-goals:** sides, teams, friendly fire and a unit choosing its own
target; line of sight, sight cones and alert levels; the influence and frag
rows and the cost tools' layers; state machines and behaviour trees;
Pursue, Evade and Flee; speed, step back or a scrubber; more formation
patterns or a routed formation; a new instrument on the strip; a study for
any tool this order types, and the inspector's link to a study (WO-045);
the catalog's mined text through the translator (WO-035); Babylon.js; any
runtime dependency; any change to The Twenty's roster or schema; a game's
goals or score. Each is a planned item of WS-003's layout or another
order's.

**Operator-review assumptions:** the operator accepts health with a default
of 100 and a default damage of 10, so a default volley now takes a piece
down after ten ordinary hits, and sooner where one is critical; the three placements with `mixed` as the default until
they change it; the five props and four needs as the first set; lines of
talk written by the executor as messages, to be reworded freely; twenty as
the largest roster of a demo scene; judges the first pair and ends, delays
or declines the rounds in their own words, or says nothing and finds A
shipped with the rounds carried; and reads the one draft pull request
before final review, which the final publish reuses.
