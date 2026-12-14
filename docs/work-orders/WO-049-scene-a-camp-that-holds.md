# WO-049 — A camp that holds: props with a ground, spots and a line, pieces that walk up when called and come away to their own places, Camp pinned over five minutes and a comparison that says what a rule did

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
works in the studies and shares no file with it. The order holds eleven
criteria, where product 14 names about ten as the most. One verification
can hold them because the order is one design with one outcome on one
page: three of the eleven are the house's fixed criteria (the use session,
the rounds and the gates), each of the other eight is one behaviour with
its command, its rows and a control, four of them settled by the engine's
unit tests alone, and WO-048, an order of the same shape on the same page
with twelve, passed its first verification with twelve of twelve.
**Cost:** adds to `libs/shared/scene-engine` one module for where a piece
stands at a prop, with its spec, and one spec for Camp's five minutes, and
extends `types.ts`, `props.ts`, `mind.ts`, `simulation.ts`,
`path-following.ts`, `interpreter.ts`, `hash.ts`, `known-outcome.spec.ts`
and `public_api.ts`; changes in the scene feature the field mapper, the
frame mapper, the metric mapper, the facade, the labels, the geometry list,
the unit list, the comparison's composite, the prop and errand painters and
the page's story; keeps the released Camp composition and its outcome under
new names, re-authors the bundled one and regenerates its outcome; changes
`tools/scripts/check-scene-fixtures.mjs` and `tools/scene-fixtures.test.mjs`;
adds messages to `apps/dotln/public/i18n/en.json` and the testing copy
`scene-en.json`; e2e cases and one regenerated baseline; the documents
`scene.md` and `scene-rules.md`; about 40 source files, an estimate. Adds no
runtime dependency, no tool script, no rail tool, no kind, no layer switch
and no instrument on the strip. Removes the unpicked design candidate.
Wall-clock: about 2 h 30 min to 5 h 0 min of executor work plus the design
rounds and the fixed cycle, the planner's estimate from WO-048's 2 h 29 min
and WO-047's 3 h 9 min of implementation and no measure; unknown until run.
Recurring work added to the target's gate: two engine spec files, of which
one runs Camp for 18,000 ticks under each of three rules and the released
Camp under the same three (the planner's own run of 18,000 ticks of the
released Camp by the engine alone took under a second for a rule, outside
any test runner), about eight e2e cases and no new baseline; the gate's
time before is 0 h 2 min for the plain selection and 0 h 2 min for the
review selection as WO-048-D014 recorded them with a warm task cache, and
after is unknown until run: the executor records both selections' times
from the gate's rows in the decisions. Context bytes: 182,716 bytes of
engine TypeScript and 259,084 bytes of scene TypeScript, templates and Sass
in the feature and its data access at `220a248` (excluding specs and
stories), `scene.md` (41,299), `scene-rules.md` (9,857), WS-003, WS-001's
rules and design rules, this order; about 590 KB for the executor, an
estimate. Commands added in the target: none. Tokens: unknown until run.
Steps: 21. Re-mints: none. Refutations paid: this pass's receipt.
**Nomination provenance:** WO-048's final review, which judged that order's
use criterion met and sent to a follow-up what it found past the first
half-minute: left playing, Camp settles into a standing clump at the
windbreak's ends with its needs at the ceiling (WO-048-D019,
`FUP-d9c69dd65c9317f9`), a ten-second comparison of two rules can end level
(WO-048-D020, `FUP-17945f66c947846f`), and the page does not say how the
compared figure is formed (WO-048-D015, `FUP-91e32608646ce891`). Behind
them stand the operator's directions of 2026-11-30, actors that behave like
people and deal with the things around them (ignored capture
`docs/intake/notes/planning-2026-11-30-human-style-interactions.md`, SHA-256
`e60b13853744ef0dae16a46b76e73629d7244a86663cdbc4fabf7169385f8d4a`), and the
operator's remark during WO-048's run that the pieces did not always keep
clear of, or seem aware of, one another (`wo048-execution-contact.md`,
SHA-256 `a8e0aacf372e777d27e33b6607d433ac79c44a438afc9ac220cfdfa110fb4727`).
WS-003's layout names the next item as the one a pass files when WO-048 is
released, and `DotLn Angular v0.16.0` released it on 2026-12-14. The
dispatch of 2026-12-14 asked for a standard planning pass
(`docs/intake/notes/planning-2026-12-14-upstream-core-message.md`, SHA-256
`c09fe958554d81b757d3344b9b8ba208322ae6ca4ecd6a54c6cf2063aff68b2d`).
Planner-synthesized by the
[2026-12-14 pass](../planning/passes/standard-pass-v1-14-0-a-camp-that-holds-2026-12-14.md),
which placed it ahead of the three planned items because each of them
stands on where a piece waits at a prop, and which the operator reverses by
naming another item. Opaque identifier, not a priority.
**Depends on:** WO-048 merged (hard: the props, the minds, the errand and
its stages, the line a prop keeps, Camp and its pin, and the compared
discontentment series this order changes).
**Workstream:** WS-003

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-048",
    "relation": "hard",
    "reason": "the props, minds, errands and stages, Camp with its composition and pin, and the compared discontentment series this order changes"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-003-scene-toolbox.md`
(the rules and §Layout); `docs/workstreams/WS-001-dotln-angular.md` (house
rules 1, 5, 9, 12, 14, 15, 18, 21, 24, 25, 26, 28, 29 and 30; §The app and
its sub-apps: the design rules G1 to G6, the operating rules I1 to I3,
§Design direction); `docs/repositories/dotln-angular.md` (§Run the app and
its checks, §Registered gate, §The soldier scene, §Publish a change);
`docs/operator/README.md` (the standing preference The draft at
verification); the target's `docs/dev-reference/architecture/scene.md` and
`docs/ai-reference/scene-rules.md`; WO-048's Design in this launchpad and
its decisions D004, D015, D019 and D020 in the target's
`docs/dotln/evidence/WO-048/decisions.md`.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
**Camp** from the shelf at about 2080 by 1460 and leaves it playing for
five minutes. Each prop has a ground drawn round it, and where pieces wait
they stand in a line that runs out from it. A piece whose need presses
walks to the prop that relieves it.
Where a place is free it walks straight onto a spot inside the ground and
the use begins when it stands there. Where the places are taken it joins
the back of the line, the line moves up as places free, and the piece at
its head walks up when it is called. When the use ends the piece walks back
to the place in the camp it set out from, unless another need presses on
the way. Through the five minutes the need marks rise and fall, every kind
of prop stays in use, pieces are seen to come home and stand at their
places until a need presses, nobody stands on another piece, and the way
round the windbreak's ends stays clear. The text layer says of each piece
where it stands in line, that it is stepping up, or that it is heading back
to its place.

Then the operator plays with it. They turn the cookfire's line in the list
and the line forms again along the new heading; they give the cookfire one
place and the line grows; they place a second cookfire, which comes with a
line of its own, and the first line splits. They fork the run, give the
pieces Timing from the rail's Minds group and compare, as the shelf's line
says to try: the two branches play the next sixty seconds from one seed,
and the comparison shows discontentment as its mean over those seconds,
lower after than before, and says how the figure is formed, which pieces
it covers and that a rule changes only the choices made after it is given.
They send six pieces to a point: once there each goes off to tend a need
and comes back to where it stood at the point. In The Twenty they place a
cookfire and give eight pieces Goal-oriented behavior: the eight line up,
use it and go back to where they stood, and the other twelve stand as they
did. They import the Camp composition `DotLn Angular v0.16.0` shipped, which
the repository keeps, and it plays as it did there, its pieces stopping
where the crowd lets them. What the operator learns is whether Camp now
holds a watcher; what they decide is which planned item of WS-003 comes
next: an order given to a piece, scent, or talk.

**Observed gap (checked 2026-12-14 at `220a248`, `DotLn Angular v0.16.0`):**
a piece waits for a prop and uses it from wherever the crowd first lets it
stop. `withinReach` in `mind.ts` admits an arrival inside `crowdReach`: the
kind's reach widened by 0.8 times the separation threshold times the square
root of the number of pieces bound for the prop, and twice that for a piece
held up for 30 frames. `arriveAtProp` zeroes the piece's velocity where it
stands, `steeringOf` in `simulation.ts` gives an arrived piece no steering,
`behindQueue` stops a piece behind another customer, and `startUses` starts
the use of the first waiting pieces wherever they stopped. `tickNeeds` ends
an errand where its use ended unless an objective drives the piece, and a
driven piece's return ends inside the same widened reach, counted over every
piece the objective drives.

The planner ran Camp's bundled composition for 18,000 ticks at `220a248`
with the engine alone; the run reproduces the 61 hashes of
`camp-known-outcome.json`. Under Simple selection, the rule Camp opens
with, every use of every kind begins outside the reach the page draws: a
median 9.5 field units from the cookfire against a drawn reach of 4, 14.9
from a bunk against 2.5, 8.5 from the bench against 3 and 7.3 from the
dartboard against 3. Pieces waiting for a bunk stand a median 16 units from
it, 3.2 of them at a time on average. From the second minute each need's
mean level is between 88 and 99 of 100 and between 53% and 95% of
piece-time is spent at the ceiling. The bench begins between 1 and 3 uses
in each minute after the first, though company stands at its ceiling.
Standing pieces gather at about (84 to 88, 14 to 18) and (82 to 91, 51 to
59), the two ends of the windbreak, which runs from (81, 17) to (81, 57):
from the second minute they spend 22,634 piece-ticks within six units of
an end. No two pieces touch in the engine's own count over the run.
The rates the composition sets, 6, 4, 3 and 3 points a second, ask for
relief during about 105% of a piece's time before any walk or wait, and the
twelve pieces' rest rises 48 points a second against the 24 that two
one-place bunks relieve.

The page compares 600 frames (`trialFrames` in `scene.facade.ts`, line
131) and `mapTrial` in `metric-mapper.ts` reads each series' last sample as
its figure (lines 157 and 158). With Overall utility given to all twelve at
each of twenty ticks between 600 and 14,400 and compared as the page
compares, the after figure is lower in 9 of the twenty over 600 frames, in
19 over 1,800 and in all twenty over 3,600; Timing's is lower in all twenty
at every window. The shelf's line for Camp says to try Overall utility and
compare (`campTry` in `en.json`, line 108). The comparison's words name
neither how the figure is formed nor which pieces it covers (`scene.trial`
in `en.json`, lines 363 to 375).

**Design:**

- **One design.** The outcome is a camp that holds when it is left playing:
  a piece stands in a place that means something, at a prop and away from
  it. Everything here serves that and nothing is a part with criteria of its
  own. The steps run in the order a build needs: the released Camp kept,
  where a piece stands, the walk up, the walk back, the page's readings, the
  comparison, Camp.
- **A prop step asks for the new manners (WS-003 rule 6).** `field.prop`
  reads one more parameter, `line`: the heading of the prop's line in
  degrees, 0 along the field's x and 90 along its y, read modulo 360 and
  turned into a direction by the engine's own `sine` and `cosine`. A prop
  whose step carries `line` is a **lined** prop and everything below applies
  to it. A prop whose step carries none, which is every prop step saved
  before this order, behaves as it does at the base in every respect:
  arrival inside the crowd's reach, standing where it stopped, the use begun
  there, the errand ended where the use ended. Both manners live in one
  field, each prop by its own step.

  Every field this order adds to a prop, an errand, a mind or the frame has a
  default under which the engine does what it does at the base, so a
  composition saved before this order replays to the same frames and pauses
  on the same tick. `hashFrame` folds in what this order adds only where it
  is present: a prop's `line` after its five released words where it has
  one, an errand's spot where it has one, a mind's place where it has one,
  and the new stage by an index after the four released ones, which keep
  theirs. `isSafeStep` already admits any finite number under a name it does
  not bound, so a composition that carries `line` opens in the released page
  too, and plays there by the released manners.
- **Ground, spots and line.** Where a piece stands at a lined prop is a
  function of the prop, the field's walls and edges, the other props and the
  largest radius on the roster, written `r` below. It lives in one module of
  the engine, and the page draws from that function and holds no number of
  its own.

  The **ground** is a disc about the prop. Its radius is the kind's `reach`
  in `uses`, the disc the page draws at the base, or more where the prop's
  places need the room.

  The **spots** are where a use happens, one for each of the prop's places.
  They sit on a ring inside the ground, the first on the line's heading and
  the rest evenly round it. The ring's radius is the kind's own: the
  planner's starting values are 2.5 for a cookfire, 1.5 for a bench and a
  dartboard, and none for a bunk, whose one piece rests on the bunk itself.
  Where the places are many the ring widens until neighbours stand at least
  `2r + 0.5` apart, and the ground with it until it holds the ring and a
  piece on it. A spot the prop's centre has no clear straight move to is not
  offered.

  The **line** is where a piece waits. Its slots run out from the ground
  along the heading, the first with one unit between the ground's edge and
  the piece, each later one `2r + 1` further out. A slot is standable while
  it is inside the field, a straight move to it from the slot before, or
  from the prop's centre for the first, is clear of walls and obstacles, and
  it is clear of every other prop's ground. The line ends before the first
  slot that is not standable and has no more slots than the roster has
  pieces.
- **Room.** A lined prop is a choice for a piece only while the pieces
  already bound for it number fewer than its spots and its slots together.
  The line is as long as its standing room, which in an open field is the
  whole roster, so the three rules keep what tells them apart: Simple
  selection joins a long line and Timing counts it. Pieces that choose on
  one tick choose in the roster's order, as at the base, so no two take the
  last room. Where a wall or another prop's ground cuts a line short under
  the pieces in it, those past its room are released from the back of the
  line.
- **Arriving.** A piece bound for a lined prop is routed as at the base. It
  heads for where it will stand: the lowest free spot while a spot is free
  and nobody waits, and otherwise the slot behind the last piece in line.
  Once the straight move there is clear it walks straight to it. It has
  arrived, and takes its place in the line's order, on the tick it comes
  within a unit and a half of that point with a clear move, or within three
  units where it has been held up for the 30 frames the base's rule counts.
  The line's order is the order of arrival, the roster's on a tie, as
  `lineAt` gives it at the base. `crowdReach` and `behindQueue` are not read
  for a lined prop, and `crowdReach` itself is unchanged, since the
  objective's settling and the walls pin read it.
- **Waiting.** A waiting piece's standing point is the slot of its place in
  line. It walks there by the arrive steering a formation slot uses and
  stands, and when the line shortens it walks up. A piece standing on its
  slot, its spot or its place is where it means to be, and the engine does
  not count it as held up.
- **The call and the use.** A free spot goes to the head of the line, the
  lowest spot first. The errand records the spot and the tick of the call,
  and until the use begins its stage is a fifth one, stepping up, between
  waiting and using. The piece walks to its spot. The use begins, and its
  seconds count, on the tick the piece stands within half a unit of the
  spot. A called piece held up for 30 frames begins where it stands, so a
  spot no piece can reach never holds a prop for good; Camp's five minutes
  have no such use (criterion 6). A piece that arrives at a free spot is
  called on the tick it arrives.
- **Contact.** Every errand piece that is moving is a walker under the
  base's contact rule: going, moving up a line, stepping up and coming
  away. A standing piece is never pushed, as at the base.
- **A place of its own, and coming away.** A mind holds a **place**: where
  its piece stood when it last set out from rest for a lined prop. A piece
  on no errand that chooses a lined prop records where it stands, unless
  that is within half a unit of the place it has, which it then keeps
  exactly. A piece that chooses again while it is going, waiting, stepping
  up or walking back keeps the place it has. So a piece that rests at its
  place keeps it, a chain of errands ends where the first began, a piece
  that leaves one line for another keeps its home, and a piece sent to a new
  point takes the spot it stands on there.

  An errand at a lined prop ends at the place. When the use ends, or the
  errand is cut short by an edit of the prop, a cleared prop or lost room,
  the errand goes on as a walk back. It ends on the tick the piece stands
  within half a unit of the place, or within a unit and a half where it has
  been held up for 30 frames, or where the piece stands if no route leads
  there, as a blocked return does at the base. A piece nothing drives to an
  objective chooses again on the way as it would at rest, when a need
  presses; so in a busy camp a piece goes from prop to prop and comes home
  when nothing presses. A piece an objective drives is back where it stood
  at the point and chooses only then, as at the base. What ends an errand
  outright at the base still does: a knock-out, a formation, a new send, a
  blocked piece. One function still ends an errand.
- **The frame.** The frame gives the page what it draws and says: for an
  errand its spot and whether it was called, for a unit its place, and for a
  prop its `line`. The frame mapper adds the new stage, and the place a
  piece is heading back to.
- **The page.** `placeProp` and `addProp` record a `line` on every prop they
  place: the compass heading, of the eight, whose line has the most slots,
  and on a tie the first met going clockwise from the one nearest the
  direction of the field's centre, or from east where the prop stands on the
  centre. The geometry list shows a lined prop's `line` with its x, y,
  places and seconds and steps it by 15; `shapeParams` carries it through
  every edit, so an edited prop keeps its manners. The prop painter draws
  the ground the engine stands by and, by the candidate picked, the spots
  and the line. The errand painter ends a returning piece's line at where it
  heads. The text layer's unit list says in messages that a piece is
  stepping up or heading back to its place, and its place in line as at the
  base.
- **The comparison.** A comparison in which either branch holds a
  `mind.goals` or `mind.select` step runs 3,600 frames, and its ghost run
  covers them; every other comparison runs the 600 it runs at the base. The
  discontentment series is summarised by its mean over the window and says
  so; every other series keeps its last sample. Beside the series the page
  says how the figure is formed (for each piece it covers, the sum over its
  four needs of the square of the level as a fraction of 100, then the mean
  over those pieces), which pieces it covers (those the compared step was
  given to that have a mind, and their number), and that a rule changes
  only the choices made after it is given.
- **Camp.** The scene definition `scene-camp.json` stays byte for byte: the
  twelve pieces, where they start, the seed. The bundled composition is
  re-authored. Its windbreak step stays as it is; every prop step carries a
  `line`; there is at least one prop of each kind and the bunks stay behind
  the windbreak; the rule it opens with stays Simple selection. Within that
  the executor sets the props' positions, places, seconds and headings, the
  four rates and the press level, so that criterion 6's rows hold and no
  ground or line lies on a piece's starting position.

  The planner's starting values for the rates and the press level are 2,
  1.7, 1.2 and 1.2 points a second and 70. With them and nothing else
  changed, the released engine under Simple selection gives, from the
  second minute, mean levels of 55 to 61, at most 3% of piece-time at the
  ceiling, between 12 and 21 uses of each kind a minute, and 25 spells of
  four seconds or more in which a piece is on no errand, among all twelve
  pieces; Timing leaves mean discontentment 22% lower. A walk home from
  where those spells begin is a median 35 units, a little over three
  seconds at the pieces' speed.

  The two pull against each other: the more time pieces have to
  themselves, the less the rules differ. At 3, 1.5, 2 and 2 with the press
  level at 45 the needs also move and Timing leads by 37%, but no spell on
  no errand lasts two seconds: a piece always has a need pressing, and
  nobody would be seen to come home.

  Camp's pin is regenerated under the outcome form it has. The shelf's two
  lines are rewritten: what to watch names the line and the walk up, and
  what to try names one place at the cookfire, a second fire, and Timing
  compared.
- **The released Camp is kept.** The composition and the outcome
  `DotLn Angular v0.16.0` shipped are kept byte for byte under the names
  `scene-camp-released.composition.json` and
  `camp-released-known-outcome.json`, and the engine's spec and the page's
  import path replay them. The fixture checker learns the pair: it judges
  the outcome by the schema it declares and holds both files to Camp.
- **Design brief and the first pair** (WS-001 rule 25, at the operator's
  sizes, rule 29): the field stays the subject, and among twelve to twenty
  pieces a watcher must see at a glance who is being served, who is next and
  where the line runs. A: the ground with a small ring at each spot and a
  number over each waiting piece, its place in line; an empty slot draws
  nothing. B: the ground with a tick on its rim at each spot and a lane
  drawn from the ground along the heading with a tick at each slot; no
  numbers. One variable, how a prop's spots and line are drawn; both
  rendered at about 2080 by 1460 and at 360, read at 3840 by 1620; A then B
  with the round named.

  Each candidate is drawn by a function of its own, named for it, in
  `prop-painter.ts` or a file of its own, so the one removed can be named.
  The rounds continue until the operator says the process is done, and the
  rejected implementation leaves the code when its round is decided.

  If the operator delays the rounds, declines a round, ends them without a
  pick or leaves a pair unanswered by handoff, the order ships the last
  candidate picked, or A where none was, removes the other implementation
  with its screenshots and record kept, and carries the rounds as this
  order's own follow-up (rule 25; WS-003 rule 8). The rule of cool (rule 28)
  applies in both directions.
- **New meets old (WS-003 rule 4).** A lined prop works with what the scene
  has. A prop without a line in the same field keeps the released manners.
  A piece knocked out in a line leaves it and those behind move up; one
  knocked out on a spot frees it at once. A second lined prop placed during
  play makes those going and waiting choose again, and those who stay close
  up. An edit of a lined prop, its heading included, releases the pieces
  bound for it, as an edit of any prop does at the base, and those whose
  need still presses form the line again. Clearing a lined prop releases
  everyone bound for it. A wall drawn across a line cuts it short. A formed
  piece holds its slot in the formation and joins no line. A sent piece
  drops its errand and goes, as at the base.
- **Controls.** Every criterion names its control. Each from 2 to 9 names a
  planted fault: the executor runs it when the behaviour is built, the clean
  arm first, and records both exit codes in
  `docs/evidence/WO-049/controls.json` with the one-line change that planted
  it. Criterion 6 has a second control that stays in the tree: the released
  Camp, measured as the new one is. The three criteria the house fixes take
  the control their form allows. The use session's is the base, as WO-048's
  final review recorded it. The rounds' is the removed candidate's own
  function, listed before the removal. The gates' is each planted fault of
  criteria 2 to 9, which fails a command the gate declares, and a line
  planted inside `dependencies`.
- **One addition.** Before the walkthrough the executor asks the questions
  the operator keeps running behind the work: whether this is cool and not
  hollow, what unplanned interactions and emergent behaviour it allows,
  whether it can be added to later and how it meets past and future work,
  whether a procedure could generate some of it, whether it gains from
  disorder on more than one level, and whether the code is beautiful
  (ignored captures `docs/intake/notes/wo048-execution-muse.md`, SHA-256
  `a38cf4196085faa7b55f13fdc416c5d2e235246f131ab3425dce8fb1ed6bcf82`, and
  `wo048-execution-code.md`, SHA-256
  `45d68ec8687c6d9f0d77b9df6991bc6b79dc2d3b47267dad453c1712782a4a61`). It
  records its answers as a decision and may make one addition inside this
  order's own files with its case and its messages. It adds no dependency,
  page, rail tool or kind.

Rejected: the new manners for every prop, released steps included (axis: a
composition saved from `DotLn Angular v0.16.0` would stop replaying to its
frames, which WS-003 rule 6 forbids); a second kind of step, or a setting on
the scene, in place of a parameter (axis: a prop is one step that an edit
rebuilds, and a parameter the released reader already tolerates changes no
stored shape); a line that holds a fixed few, the rest turned away (axis:
Simple selection would be kept out of the long line that tells it from
Timing); pieces that end an errand where the use ended and stand there
(axis: that is the clump); a camp generated from a seed (axis: a second
design, and a planned item of its own); the released Camp replaced (axis:
rule 6, and a saved run is the control for criterion 6); a mean for every
compared series (axis: the strip's instruments are read at an instant and
their specs pin the last sample); a window the operator sets (axis: a
control on a page whose rounds on where controls sit are open); a third
outcome form for the five-minute pin (axis: the engine's spec holds its
figures, and a stored shape is added only where a file needs one); Camp's
pieces moved to make room (axis: the released composition replays against
the same definition).

Live-run surfaces at the base: the scene at `/scene` with its rail, field
tools, geometry list, unit list, layer switches, shelf, compare,
`?scene=<id>` and `?tool=<id>`, each exercised in WO-048's verification.
Created by this order: none; it changes the prop tools and the geometry
list (step 10), the painters and the unit list (step 11), the compare
(step 13) and Camp (step 14).

**Deliverables:** the standing module and its spec; the engine's changes
and their cases; the five-minute spec; the released Camp's two files and
the checker's change; the page's readings, the list's `line`, the two
painters' changes and the comparison's window, mean and words; Camp's
re-authored composition and regenerated outcome with its story; the
regenerated baseline; `docs/evidence/WO-049/` with `README.md`,
`controls.json`, `design/`, `perf.md`, `walkthrough.md` and its screenshots;
the documents.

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
   `npx nx test scene-data-access` and `npm run check:fixtures` pass; in
   `libs/features/scene/src/testing/fixtures`, `shasum -a 256` gives
   `166b8f7b438ba64b4564e932dfc4753d0a1482561dc86226ad93ba9e4f269659` for
   `scene-camp.composition.json`,
   `3a1656c0fcbc48041757dceb43aebd7256624fc856f01d07e9ee2e2afa2ee21d` for
   `camp-known-outcome.json` and
   `19fdf598bcb95411edebb99b227c47a079067c30949247d2a420432eaf89db06` for
   `scene-camp.json`; `grep -c '"line"'` on the composition prints 0 and
   `propFrom` in `props.ts` reads no `line`, so no prop at the base has the
   new manners (criterion 1's control). A base that already does what a
   criterion promises, or a base command that fails, is recorded with its
   output and stops the order for a planning pass (product 14 §2).

   State once the bound the order needs, in working time and in worker uses,
   and record the operator's acceptance with
   `npm run resume -- accept-overrun` where they give one. Check: the
   decisions carry the started commit, each base result, the bound and the
   acceptance or its absence.
2. The released Camp kept, before any engine source changes: in
   `libs/features/scene/src/testing/fixtures`, `scene-camp.composition.json`
   copied byte for byte to `scene-camp-released.composition.json` and
   `camp-known-outcome.json` to `camp-released-known-outcome.json`;
   `tools/scripts/check-scene-fixtures.mjs` and `tools/scene-fixtures.test.mjs`
   (the released pair judged by the schema its outcome declares and held to
   Camp, beside the three demos' triplets); in
   `libs/shared/scene-engine/src/lib/known-outcome.spec.ts` the released
   pair's replay: its 61 hashes, the six frame hashes of criterion 2's
   second row, and the two Camp cases the file holds at the base run against
   the released pair with their assertions as they were. Check: the replay
   case, run alone, passes at this step with no engine source changed.
3. Where a piece stands: `libs/shared/scene-engine/src/lib/types.ts`
   (`line` on `Prop`), `props.ts` (`propFrom` reads `line`; each kind's
   ring), the new `standing.ts` (the ground, the spots, the slots and which
   of them are standable, as one function of the prop, the geometry, the
   props and `r`) and its spec `standing.spec.ts`, `hash.ts` (a prop's
   `line` folded in where it has one) and the library's
   `src/public_api.ts`. Check: in
   `standing.spec.ts` the case that gives a three-place cookfire's ground,
   spots and first two slots on an open field, run alone.
4. The errand's and the mind's new state: `types.ts` (the spot and the call
   on `Errand`, the place on `Mind`, and what the frame carries of them),
   `mind.ts` (`stageOf` gives the fifth stage), `hash.ts` (the spot, the
   place and the new stage's index, each only where present) and
   `simulation.ts` (`createSimulation`, `frameOf`). Check: the case in which
   two runs that differ only in a line's heading have different frame hashes
   from the tick of the step, run alone.
5. Room and arriving: `mind.ts` (`choose` passes over a lined prop without
   room; a lined prop's arrival at the standing point, in `arriveAtProp` and
   beside `withinReach`, which stays as it is for a prop without a line),
   `path-following.ts` (`destinationOf` gives a lined prop's standing point)
   and `simulation.ts` (the straight walk once the move is clear). Check: in
   `mind.spec.ts` the case in which three pieces sent toward a one-place
   lined prop arrive in an order, run alone.
6. Waiting and contact: `simulation.ts` (`steeringOf` steers a waiting piece
   at a lined prop to its slot; `integrate` keeps the queue stop for a prop
   without a line; `passNeighbours` counts every moving errand piece).
   Check: the case in which a line moves up one slot when a use ends and no
   two pieces touch, run alone.
7. The call and the use: `mind.ts` (`startUses` gives a free spot to the head
   of the line; `began` on the tick the piece stands on its spot; the
   held-up rule). Check: the case in which a use's seconds count from the
   tick the piece stands on its spot and not from the call, run alone.
8. The place and coming away: `mind.ts` (the place recorded when a piece
   on no errand sets out; `tickNeeds` keeps the errand for the walk back;
   `decide` lets a free piece choose on the way and ends the errand at the
   place; an errand cut short becomes a walk back) and `path-following.ts`
   (`destinationOf` for a piece walking back). Check: the case in which two chained errands end
   where the first began, run alone.
9. New meets old: the cases of criterion 5 in `mind.spec.ts` and
   `simulation.spec.ts`, and in `mind.ts` what they need: those past a
   line's room released from its back when a wall or another prop's ground
   cuts it short. Check: the case of
   a wall drawn across a line, run alone.
10. The page's plumbing: `libs/features/scene/src/lib/mappers/field-mapper.ts`
    (`line` in `ShapeValueName`, in `mapGeometryRows` for a lined prop and in
    `shapeParams`), `facades/scene.facade.ts` (`placeProp` and `addProp`
    record the heading the Design names), `facades/scene-labels.ts` and
    `composites/geometry-list/geometry-list.html` (the label and the step of
    15), `mappers/frame-mapper.ts` (the new stage and the place a piece heads
    back to), with messages in `apps/dotln/public/i18n/en.json` and
    `libs/features/scene/testing/src/lib/scene-en.json`. Check: in
    `mappers/mappers.spec.ts` the case in which an edit of a lined prop's
    places keeps its `line`, run alone.
11. The painters and the text:
    `libs/features/scene/src/lib/wrappers/scene-canvas/prop-painter.ts` (the
    ground from the engine's function; candidates A and B, each a function
    of its own), `errand-painter.ts` (a returning piece's line ends at where
    it heads), `canvas-scene-renderer.ts` where it calls them, and
    `composites/unit-list/unit-list.html` (stepping up; heading back to its
    place), with their messages and the cases in
    `canvas-scene-renderer.spec.ts`. Check: the renderer's case in which the
    ground drawn for a twelve-place cookfire has the radius the engine
    gives, run alone.
12. The design brief and the first pair, as the Design states them:
    `docs/evidence/WO-049/design/brief.md` and `comparisons.md` with both
    candidates at about 2080 by 1460 and at 360, A then B; the pair put to
    the operator; each pick, and how the rounds stood, recorded in the
    decisions; the unpicked candidate's function removed when its round is
    decided or at handoff, with the `grep` of criterion 10 run before and
    after. Check: `comparisons.md` shows both candidates at both sizes.
13. The comparison: `facades/scene.facade.ts` (the window by the branches'
    steps), `mappers/metric-mapper.ts` (the mean for discontentment),
    `composites/trial-compare/trial-compare.html` and `trial-compare.ts`
    (the three things the page says), messages, and the cases in
    `facades/scene.facade.spec.ts` and `mappers/mappers.spec.ts`. Check: the
    facade's case in which a comparison with a mind step holds 3,601 ghost
    frames, run alone, and the base's ten-second case passing as it stands.
14. Camp: `scene-camp.composition.json` re-authored inside the Design's
    limits and `camp-known-outcome.json` regenerated for it; the new
    `libs/shared/scene-engine/src/lib/camp-soak.spec.ts` (criterion 6's ten
    rows over the new Camp and the control over the released pair); in
    `known-outcome.spec.ts` the new Camp's replay and criterion 8's fourth
    row; `campWatch` and `campTry` in `en.json` and `scene-en.json`; the
    page's story where it names Camp's frames. The decisions record each
    value the executor set in the composition and the reading that led to
    it. Check: `npx nx test scene-engine` passes with both of
    `camp-soak.spec.ts`'s arms: the new Camp holds and the released one does
    not.
15. Browser cases in `apps/dotln-e2e/src/scene-demos.spec.ts`: Camp's cases
    brought to the new composition; a line seen at a one-place cookfire and
    seen to split at a second; the line's heading changed in the list; the
    comparison of criterion 8's fifth row; The Twenty's lined cookfire; the
    released composition imported and replayed. Check:
    `npx nx e2e dotln-e2e` exits 0.
16. The scene baselines the order changed regenerated on macOS with
    `npx nx e2e-visual dotln-e2e -- --update-snapshots=all`, each image
    read at reading size before it is accepted and listed in
    `docs/evidence/WO-049/README.md` with what changed in it. Check:
    `npx nx e2e-visual dotln-e2e` exits 0.
17. One sample of frame time in the served production build at about 2080
    by 1460, from the browser's performance timeline, into
    `docs/evidence/WO-049/perf.md` with how it was taken: Camp in its fifth
    minute with every layer on, and beside it how long a sixty-second
    comparison takes to appear. Check: the file names the build, the size,
    the units, the layers, the minute and the sample's length, and its
    reading beside WO-047's two and WO-048's one.
18. The walkthrough as WO-020 step 11, under `docs/evidence/WO-049/`, with
    screenshots at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620,
    Camp at one, three and five minutes among them. Check: the files exist.
19. Documents: `docs/dev-reference/architecture/scene.md` (the two manners
    and what asks for the new one, the ground, the spots, the line and its
    room, arriving, the call, the place and coming away, the comparison's
    window and mean, Camp, the released Camp and the five-minute spec) and
    `docs/ai-reference/scene-rules.md` (a prop without a `line` keeps the
    released manners; where a piece stands comes from one function and the
    page draws from it; a heading goes through the engine's own `sine` and
    `cosine`; a piece on no errand that sets out records its place, and a
    piece that chooses again on an errand keeps it; an errand at a lined
    prop ends at the place; one function still ends an errand; a
    comparison's window follows its steps). Check: `grep -ci "lined prop" docs/ai-reference/scene-rules.md`
    is at least 1.
20. The dependency check as the profile states it (§Run the app and its
    checks), run once with a line planted inside `dependencies` and once
    clean, both outputs kept in `controls.json` (criterion 11's control);
    `npm run check:bundle`; the Preflight line; gate plain and review.
21. The launchpad write-back (the profile's §The soldier scene map;
    WS-003's delivery state and §What exists; WS-001's table row) and the
    publish, review and records steps as the profile's route states them
    (§Publish a change), with the branch `feat/scene-a-camp-that-holds`, the
    title `:sparkles: Give props a line and spots, bring pieces back to
    their places and make Camp hold when left playing`,
    `docs/evidence/WO-049/` and `docs/final-reviews/WO-049/`; the final
    reviewer commits the order's records on the order branch before
    `npm run resume -- target-records` (the profile's publish route, step
    3). Check: passing gate rows with no tracked-byte mutation, and
    `npm run test:docs` in the launchpad order worktree.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run typecheck:e2e`,
`npm run lint:fixtures`, `npm run lint:components`, `npm run check:fixtures`,
`npm run i18n:check`, `npm run test:tooling`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad
order worktree `npm run test:docs`; then the target gate plain and review
once each.

**Acceptance criteria (all required)**

1. **Use (WS-001 rule 24).** The verifier performs the Objective's session
   in the served production build: Camp from the shelf left playing for
   five minutes at about 2080 by 1460 and watched again at 3840 by 1620;
   one piece followed from a pressing need into a line, up to its spot and
   through its use, and one followed from the end of its use back to its
   place, where it stands until a need presses; the cookfire's line turned
   in the list; the cookfire given one place and a second cookfire placed; the run
   forked, Timing given and the two branches compared; six pieces sent to a
   point and one of them seen to go off and come back to where it stood; in
   The Twenty a cookfire placed and eight pieces given Goal-oriented
   behavior; and
   `libs/features/scene/src/testing/fixtures/scene-camp-released.composition.json`
   imported and seen to play by the released manners. The VER report
   carries a `## Walkthrough` section with the dated steps and screenshots
   at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620 under
   `docs/evidence/WO-049/walkthrough/`, Camp at one, three and five minutes
   among them, and states in the verifier's own words how the camp stood in
   its fifth minute, what one piece did from a pressing need to the end of
   its use, where a piece that came home stood, and what the comparison
   said, as read from the page alone. Met
   only when every step completed and that statement is present. Rule 28
   applies: a sloppy or uncool scene fails here, and the verifier says so
   in their words; pieces drawn over one another in a line, a standing
   clump or marks that never move fail here, and so does a UI issue at
   about 2080 by 1460 or 3840 by 1620 (rule 29).

   Control: the base, where the session's first step fails: WO-048's final
   review recorded Camp at 80 seconds as a standing clump at the
   windbreak's ends (WO-048-D019), and step 1 records that no prop at the
   base has a line.
2. **What was saved before this order plays as it did.** Shown by
   `npx nx test scene-engine`, `npx nx test scene`,
   `npx nx test scene-data-access`, `npx nx test tools`,
   `npm run check:fixtures` and the `git diff` commands of its rows.
   - With `F` for `libs/features/scene/src/testing/fixtures`,
     `shasum -a 256 F/scene-camp-released.composition.json` prints
     `166b8f7b438ba64b4564e932dfc4753d0a1482561dc86226ad93ba9e4f269659` and
     `shasum -a 256 F/camp-released-known-outcome.json` prints
     `3a1656c0fcbc48041757dceb43aebd7256624fc856f01d07e9ee2e2afa2ee21d`,
     the digests of the two files `DotLn Angular v0.16.0` shipped.
   - The released pair replays in the engine's spec to its 61 pinned
     hashes. Run on, counted as the pin counts its samples, its frame
     hashes at ticks 3,600 and 18,000 are `a6f91c9e7d72a0f8` and
     `f95ad2976373df9d`; with a `mind.select` step at tick 0 appended that
     gives all twelve Overall utility (`utility-power` 2) they are
     `95c40f8756017039` and `094ff691f11ce92f`; with one that gives them
     Timing (`time-weight` 1) they are `813611bd933ecd43` and
     `23214343c6d63c5d`.
   - The two Camp cases `known-outcome.spec.ts` holds at the base, a turn
     for every traveller over 3,600 ticks and a parting inside ten seconds
     between Simple selection and Overall utility, pass against the
     released pair with their assertions as they were.
   - The released composition, imported through the page's import path,
     replays to its 61 pinned hashes, as the legacy volley's case in
     `scene.facade.spec.ts` does for an export saved before health existed.
   - `git diff --exit-code <base> -- F/scene-camp.json F/scene-twenty.json
     F/scene-v0.schema.json F/scene-v1.schema.json F/scene-numbers.json
     F/scene-gauntlet.json F/scene-numbers.composition.json
     F/scene-gauntlet.composition.json F/numbers-known-outcome.json
     F/gauntlet-known-outcome.json F/trial-known-outcome.json
     F/walls-known-outcome.json F/range-known-outcome.json` exits 0, with
     `F` written out.
   - `git diff --stat <base> -- libs/features/tools/src/lib/studies`
     prints nothing and `npx nx test tools` passes.
   - `check:fixtures` judges the released outcome by the schema it
     declares and refuses the released pair's files standing at another
     demo's paths.

   Control: with `propFrom` made to give every prop a line at heading 0,
   the second row's case fails.
3. **Where a piece stands at a lined prop.** Shown by
   `npx nx test scene-engine`.
   - For a cookfire, a bunk, a bench and a dartboard, each at its kind's
     own places on an open field: every spot lies inside the ground,
     neighbouring spots stand at least `2r + 0.5` apart, the first slot
     stands one unit clear of the ground on the heading and each later
     slot `2r + 1` further out.
   - A cookfire given twelve places has twelve spots at least `2r + 0.5`
     apart inside a ground wider than its kind's reach.
   - A line stops before the field's edge, before a wall drawn across it
     and before another prop's ground, each in a case of its own, and a
     spot behind a wall is not offered.
   - Three pieces sent toward a one-place lined prop take an order, the
     roster's on a tie. The first is called, and its use begins on the
     tick it stands within half a unit of the spot and not before. The
     other two come to rest within 0.2 of the first and second slots.
     When the use ends the second is called and the third moves up to the
     first slot.
   - A lined prop whose spots and slots are all spoken for is not chosen:
     at a one-place prop whose line a wall cuts to one slot, a third piece
     whose need presses chooses another prop of the kind, or none.
   - No two pieces touch at any tick of the fourth row's case.
   - Two runs that differ only in a line's heading have different frame
     hashes from the tick of the step that placed the prop.

   Control: with `began` stamped on the tick of the call, the fourth row's
   case fails.
4. **Coming away.** Shown by `npx nx test scene-engine`.
   - After a use at a lined prop, a piece nothing drives walks back, and
     its errand ends within half a unit of where it stood when it set out.
   - A piece whose second need presses on the way back goes to that
     need's prop, and when that use ends it comes back to where the first
     errand began.
   - A piece an objective drives comes back to within half a unit of
     where it stood at the point, and chooses again only when it is there.
   - After a second send, such a piece comes back to where it stood at
     the new point.
   - A piece whose use is cut short by an edit of its prop, and whose
     needs do not press, walks back to its place.
   - A piece that rests at its place and sets out twenty times comes back
     each time to within half a unit of where it first stood.
   - A run is not at rest while a piece is walking back.
   - At a prop without a line the errand ends where its use ended, as at
     the base.

   Control: with the walk back left out, so that an errand at a lined prop
   ends where its use ended, the first row's case fails.
5. **New meets old (WS-003 rule 4).** Shown by `npx nx test scene-engine`
   and `npx nx test scene`.
   - In one field with a cookfire without a line and one with: a piece at
     the first stops inside the crowd's reach and uses it from there, and
     a piece at the second uses it from a spot.
   - A piece knocked out in a line leaves it and those behind move up one
     slot; a piece knocked out on its spot frees the spot on that tick.
   - A second lined cookfire placed during play makes the pieces going to
     and waiting at the first choose again, those who stay close up to
     the front slots, and a piece that leaves for the second keeps the
     place it had.
   - Clearing a lined prop ends the errand of every piece bound for it,
     and each walks back to its place.
   - A wall drawn across a line of four leaves the slots before it, and
     the pieces past it are released and choose again.
   - A piece in a formation takes no place in a line and keeps its slot
     in the formation.
   - A piece sent while it waits in a line or stands on a spot drops its
     errand and goes.
   - A line's heading changed during play releases the pieces bound for
     the prop, as an edit of any prop does at the base, and those whose
     need still presses come to rest on the new line's slots.
   - In The Twenty, with a lined cookfire placed and eight pieces given
     Goal-oriented behavior, each of the eight begins a use on a spot and
     comes back to where it stood, and the other twelve stand where they
     stood.

   Control: with the choosing again that a prop step raises skipped for a
   lined prop, the third row's case fails.
6. **Camp holds for five minutes.** Shown by `npx nx test scene-engine`,
   in `camp-soak.spec.ts`: Camp's bundled composition run for 18,000 ticks
   by the engine three times, as it ships, and with a `mind.select` step
   at tick 0 appended that gives all twelve Overall utility
   (`utility-power` 2) or Timing (`time-weight` 1).
   - (a) In each run every use begins inside the drawn ground with its
     piece within half a unit of its spot, and none begins by the held-up
     rule.
   - (b) In each run every waiting piece is, at every tick, within three
     units of its prop's line, taken as the stretch from its first slot to
     its last.
   - (c) In each run no two pieces touch at any tick.
   - (d) In each run no piece is held up, as the engine counts it, for
     more than 120 frames together.
   - (e) In each run, from tick 3,600, no piece that is waiting, using or
     on no errand stands within six units of either end of the windbreak.
   - (f) As it ships, over ticks 3,600 to 18,000, each of food, rest,
     company and fun has a mean level between 45 and 85, stands at 99.5
     or more for less than 30% of piece-time and is below the press level
     for at least 5% of it.
   - (g) As it ships, each of the four kinds of prop begins at least six
     uses in each of the second, third, fourth and fifth minutes.
   - (h) Over ticks 3,600 to 18,000 the twelve's mean discontentment
     under Timing is at least 15% below that under Simple selection.
   - (i) As it ships, from tick 3,600 at least twelve errands end with
     their piece within half a unit of its place, at least six of the
     twelve pieces end one so, and every piece that is on no errand and
     has a place stands within a unit and a half of it.
   - (j) The frame hashes at ticks 3,600 and 18,000 of the three runs
     equal the six the spec pins.

   Control: the released pair measured by the same code, a case the spec
   keeps. As it shipped, none of its 290 uses begins inside the drawn
   reach (a), its standing pieces spend 22,634 piece-ticks within six
   units of the windbreak's ends (e), its four needs have mean levels of
   88 to 99 with 53% to 95% of piece-time at the ceiling (f), and its
   bench begins between 1 and 3 uses a minute (g): the planner's readings
   at `220a248`, which the case asserts as failures of those four rows.
7. **Reading it.** Shown by `npx nx test scene`, `npx nx e2e dotln-e2e`,
   `npm run i18n:check` and `node --test tools/i18n-copies.test.mjs`.
   - The prop painter draws a lined prop's ground at the radius the
     engine's function gives, for a three-place cookfire and for one given
     twelve places.
   - The unit list says of a waiting piece its place in line, of a called
     piece that it is stepping up, of a piece walking back that it is
     heading back to its place, and of a driven piece that it is returning
     to the point, each in a message.
   - A returning piece's errand line ends at the place it heads for.
   - The geometry list shows `line` for a lined prop and not for a prop
     without one; a change there forms the line again; and an edit of the
     prop's places or seconds keeps its `line`.
   - A prop placed from the field tools or from the list carries a `line`:
     one placed against the field's east edge has a line that does not run
     east.
   - Every string this order puts on the screen is a message in `en.json`
     with its testing copy.

   Control: with `line` left out of `shapeParams`, the fourth row's case
   fails.
8. **The comparison says what a rule did.** Shown by `npx nx test scene`,
   `npx nx test scene-engine` and `npx nx e2e dotln-e2e`.
   - A comparison in which either branch holds a `mind.goals` or
     `mind.select` step runs 3,600 frames and shows a ghost run of that
     length; the base's case for a comparison without one passes as it
     stands, with its 601 ghost frames.
   - The discontentment series' two figures are its means over the
     window, and its label says so; every other series' figures are its
     last samples, as at the base.
   - Beside the series the page says how the figure is formed, which
     pieces it covers and how many, and that a rule changes only the
     choices made after it is given.
   - From Camp's bundled steps, with Timing given to all twelve at each of
     ticks 600, 1,800, 3,600, 7,200 and 10,800 and the run compared as the
     page compares it, the after figure is lower than the before figure by
     at least 0.05 in each of the five.
   - In the browser, with Camp opened from the shelf, advanced, Timing
     given from the rail and the run compared, the after figure reads
     lower than the before figure and the third row's words are on the
     page.

   Control: with the window left at 600 frames for every comparison, the
   first row's case fails.
9. **The page holds at every size.** Shown by `npx nx e2e dotln-e2e` and
   `npx nx e2e-visual dotln-e2e`.
   - No horizontal overflow at 360, 768, 1440, about 2080 by 1460 and
     3840 by 1620, in The Twenty and in each of the three demos, and in
     Camp with a comparison open; the field keeps the heights
     `scene-demos.spec.ts` holds with both disclosures open.
   - Axe finds nothing at the board spec's threshold.
   - The visual suite passes, and `docs/evidence/WO-049/README.md` lists
     each regenerated baseline with what changed in it, every one a
     `scene-*.png`, `scene-camp-1440.png` among them.

   Control: with the comparison's new words given a fixed width wider than
   360 pixels, the first row's case fails at 360.
10. **The design rounds, whatever the operator did (WS-001 rule 25; WS-003
    rule 8).** `docs/evidence/WO-049/design/comparisons.md` records the
    first pair (A rings and numbers, B rim ticks and a lane) at about 2080
    by 1460 and at 360 and every later pair, and the decisions file keeps
    every pick the operator made, round one's included, and how the rounds
    stood at handoff, which is one of these: the operator's word that
    ended them; the operator's word that delayed them; the round the
    operator declined, or the word that ended them without a pick, with
    that round's pair; or, where a pair went unanswered by handoff, the
    first or a later one, that pair and the times it was presented. In
    each case the decisions name the candidate that shipped, the last one
    picked or A where none was, and what was removed: each file only the
    removed candidate used, where it had one, on which `ls` prints
    nothing, and the removed candidate's drawing function by its name,
    for which `grep -rn "<name>" libs/features/scene/src` prints nothing.

    Control: run before the removal, the same `ls` and `grep` print the
    candidate's files and its function; the executor keeps that output in
    `controls.json` beside the empty output after it. No program reads the
    record's own entries: the verifier reads the comparisons and the
    decisions against the list above, so this control reaches the removal
    and nothing else.
11. **The gates.** `node scripts/target-gate.mjs WO-049 --review` records a
    passing row for every declared command with no tracked-byte mutation,
    `package.json`'s `dependencies` keys equal the base's, and
    `npm run test:docs` passes in the launchpad order worktree; the
    Preflight line ran before the first full gate.

    Control: each planted fault of criteria 2 to 9 fails a command the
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

- **What this order takes from WO-048's close, and what it leaves.** The
  three follow-ups the Nomination provenance names are this order's
  subject. The rounds on how a piece's needs are drawn stay WO-048's
  (`FUP-190f42fc6cee0a9e`): this order changes no line of
  `needs-painter.ts`.
- **WO-047's three open follow-ups stay WO-047's.** The delayed rounds on
  where the shelf and the layer switches sit (`FUP-53b1e09874d73d98`), the
  field height the two disclosures take when open
  (`FUP-2e5992b92947a5bf`) and a number's box hiding a standing piece
  (`FUP-e7ae5330e0c32ade`). This order adds no switch and no field tool,
  adds one row to the geometry list for a lined prop, moves nothing, and
  changes neither `label-painter.ts` nor `floating-labels.ts`; the field
  keeps the heights the browser spec holds (criterion 9).
- **Verification's named step (WO-024-D031).** Once `verification-result
  pass` is recorded, the verifier's session writes the draft's body from the
  Objective, with no launchpad identifier in it, which the publish helper
  refuses in a target's pull request, to
  `docs/evidence/WO-049/draft-body.md`, opens the draft from the launchpad
  root with `node scripts/worktree.mjs publish WO-049
  --target-worktree --draft --branch feat/scene-a-camp-that-holds --title
  ":sparkles: Give props a line and spots, bring pieces back to their
  places and make Camp hold when left playing" --body-file
  docs/evidence/WO-049/draft-body.md` and files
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
  as a built toy) are sequenced after this order and integrate the target's
  `main` by their own first steps. WO-040 and the research batches run
  beside it and touch nothing in the scene; after one of them merges, this
  order integrates the target's `main`, keeps both sets of English messages
  and runs `node --test tools/i18n-copies.test.mjs` before it lands.
- **What comes after it in WS-003.** An order given to a piece, scent and
  talk are planned items designed against WO-048's errand, props and layers
  and, from this order, the line a piece waits in and the place it comes
  back to; a pass files the next one when this order is released, the one
  the operator's play picks.
- **Beside other orders on one host.** Playwright serves the app on 4200
  and Storybook on 6006 and reuses no server, so a browser run waits for a
  sibling order's to end and is run again when a port was taken; a failure
  to bind a port is no finding about this order.
- **Baselines are macOS pixels.** The scene's baselines are tracked for
  darwin and CI reads them on macOS; a session on another system records
  that it regenerated none and leaves step 16 to a session on macOS before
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

**Non-goals:** a command on a unit or a prop and the menu that gives it; a
unit card; an errand to a point or to another unit; scent and its heat
layer; talk, voices, ties and shouts; care, an aid post and healing; a camp
generated from a seed, and a tool that lays one out; a line that bends,
winds or is drawn by the operator; a place the operator sets, and dragging
a piece; a new kind of prop; any change to how the three rules score a
choice beyond the room a lined prop has; any change to the released
manners, to `crowdReach` or to `scene-camp.json`; a window the operator
sets, and a mean for any series but discontentment; speed, step back or a
scrubber; an instrument on the strip; a layer switch; any change to
`needs-painter.ts`, `label-painter.ts` or `floating-labels.ts`, or to where
the shelf and the layer switches sit; a study, and the inspector's link to
one (WO-045); the catalog's mined text through the translator (WO-035);
Babylon.js; any runtime dependency; any change to The Twenty's roster or
schema.

**Operator-review assumptions:** the operator

- accepts that a prop placed from now on has a ground, spots and a line,
  and that a composition saved before keeps the manners it was saved
  under, the released Camp among them;
- accepts that a piece goes back, when nothing presses, to where it stood
  when it set out, a sent piece to where it stood at the point, and that in
  a busy camp a piece goes from prop to prop and is home only between
  needs;
- accepts a line as long as its standing room, so that under Simple
  selection a long line can form at one prop;
- accepts a Camp with the same twelve pieces, starts and windbreak and
  with rates, a press level, props and headings the executor sets, judged
  by criterion 6's rows, whose figures are the planner's reading of a camp
  that holds;
- accepts sixty seconds for a comparison of minds, the mean as its
  discontentment figure, and Timing as the rule the shelf says to try;
- judges the first pair and ends, delays or declines the rounds in their
  own words, or says nothing and finds A shipped with the rounds carried;
- reads the one draft pull request before final review, which the final
  publish reuses.
