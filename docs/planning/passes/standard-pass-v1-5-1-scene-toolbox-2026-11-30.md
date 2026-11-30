# standard pass v1 5 1 scene toolbox — 2026-11-30

## Dispatch and capture

The operator asked on 2026-11-30 for a standard planning pass, the latest starter and one very large order at the head of the queue for a day of Codex capacity that runs out, combining queued orders or generating new work where needed, with the pass itself kept economical. While the pass ran they gave four more directions, which decided the order's subject, and confirmed the update's merge. Each message is in ignored intake under `docs/intake/notes/`:

| Capture | SHA-256 | Journal row | What it asks |
| --- | --- | --- | --- |
| `planning-2026-11-30-upstream-and-codex-queue-order.md` | `432cff55974ea5c33a649c75667cb91fc9c2862395967442c545d76164c81d04` | 2026-11-30T15:28:29Z | the pass, the starter and the large order |
| `planning-2026-11-30-scene-cool-stuff.md` | `c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764` | 2026-11-30T15:34:41Z | beside the research-style Codex orders, an order that adds depth to the scene along six routes |
| `planning-2026-11-30-tech-demos-toolbox.md` | `7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5` | 2026-11-30T15:35:45Z | the app as tech demos whose toolbox keeps growing until a game is made |
| `planning-2026-11-30-scrolling-combat-text.md` | `40164a1a276669c75e25624c3abceb9e9cfe5a70f5fb8f331ec0620ed8a84d79` | 2026-11-30T15:36:41Z | the example: damage numbers that scroll, crowd and grow for a critical hit |
| `planning-2026-11-30-human-style-interactions.md` | `e60b13853744ef0dae16a46b76e73629d7244a86663cdbc4fabf7169385f8d4a` | 2026-11-30T15:37:15Z | actors that chat and deal with one another as people do |
| `planning-2026-11-30-update-merged.md` | `21e012275527412f87733e7c7541151b9dc5a1ccdf510defde22aff3b48c4538` | 2026-11-30T15:37:50Z | the update's pull request is merged |

The instance began on clean `main` at `0fb8250` with WO-024 closed and no order active. No order was activated by the pass.

## Readings

### The starter update (D1)

The starter's `main` was at `aacbfa9`, the export of core `e0a7049f` (v1.5.1), three releases past this instance's v1.4.0. The preview planned 71 replacements, 1 addition, 0 removals and 0 refusals, with no instance file changed on both sides. The merge had no conflict; the emit wrote 37 surfaces, the kit verified 1,114 files, and the document gate passed 15 of 15 tasks in 0 h 1 min on the update branch. The operator merged [update #82](https://github.com/dylanwoodconsulting/DotLn-Enterprise-Starter/pull/82) at `bffd8d8`, and the finish fast-forwarded and bootstrapped `main` before the planning branch opened.

| Release | Consequence for this instance |
| --- | --- |
| v1.4.1 | A reached daily figure no longer tells a session to end its turn. This instance declares no daily figure, so a long Codex run is not stopped by one, and a figure can now be set without stopping sessions. |
| v1.5.0 | A drive and `resume: status` stop as `awaiting-publish` when a reviewed branch was never published, and print the publish command. The contributor sign-off is a stop its owner sets: this instance is advised and its publish goes on. |
| v1.5.1 | `drive: WO-NNN` starts while the primary checkout is on a planning branch, and reads its sandbox, worker table and budget stop from the checkout on `main`. |

The releases also changed how a pass files an order, in product 07's planning section. An order is no longer filed in parts: what the operator combines is planned from its end as one design. A criterion states one behaviour and the command that shows it. A pass counts an order's criteria, and an order of more than ten says why one verification can hold it. Every order a pass files or changes is read by the criteria review before the refutation. The pass read this section before it took the update and met the changes only when its consistency review named them; D3 records what that cost and changed.

No release's Read before upgrading asks anything of an instance. None of the seven open entries of `FOR-CORE.md` is answered by these releases. One of them recurred in this pass: the review helper refused the criteria reviewer's report because one sentence stands between its `## Items` heading and its table (the entry of 2026-11-14). The refused text was kept, as that entry describes, and its nine findings are used below. The pass adds no entry.

### The closed orders

WO-037 merged as DotLn-Angular #20 and was released as `DotLn Angular v0.13.0` on 2026-11-19. WO-024 merged as #21 at `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5` and was released as `DotLn Angular v0.14.0` on 2026-11-21. The target's issue and pull-request lists and this launchpad's were empty. `plan failures` held four items since the last pass: two orders made ready, one amendment and one recorded criterion defect, WO-024's criterion 8, whose two branches both depended on the operator's picks (WO-024-D027). No verification or final review failed, and the numeric conditions held none.

Rule 31 asks each pass to read the code landed since the last one. WO-024's hand-written code holds no residue: `relationsModel` runs 67 lines, and no function of `relations.ts`, `relations-layout.ts` or the four simulations takes more than four positional parameters. The scene's code after WO-037 holds none either: its longest members are `vm` (67 lines) and `#definition` (57) in `scene.facade.ts` and `#paintUnits` (55) in the canvas painter. Size is the fact to plan around, a facade of 1,002 lines that is the page's only state holder, and WO-047 answers it by keeping each new capability's state in its own injectable.

### The scene as it stands

Five research workers read the fourteen open orders, the scene's code and the scene's records. What the scene holds today is in [WS-003's layout](../../workstreams/WS-003-scene-toolbox.md#what-exists). The readings that shaped the plan:

- A hit carries no amount and a unit no health, so nothing exists to hang a damage number on; the frame carries marks that last fourteen frames and no events.
- A unit has no destination of its own: one objective serves the field. Needs, props and talk all require one.
- Every rail tool is a catalog row whose kind the engine interprets. The catalog already holds the rows the operator's directions map to: goal-oriented behaviour (`aifg-a:346` to `aifg-a:356`, where needs rise and objects advertise what they relieve) and inter-agent communication (`aifg-b:265`) with five typed event rows the engine refuses today (`aifg-b:261` to `aifg-b:264` and `aifg-b:277`). Those five share the kind `channel.policy` with about a hundred rows of the other works, so the scene-tool test must come to read a row's scene face before the scene interprets them. Floating numbers have no row and are a layer over a damage model.
- Earlier decisions a larger scene meets: twenty units stay The Twenty's contract; a behaviour never follows from a label; a run is a seed and its steps; randomness comes from the seed.
- WO-037's three boarded readings name a later order that owns the fire view or the instruments. WO-047 is that order.

## Orders filed and amended

**D2. The scene's growth is a workstream, WS-003.** The operator described an initiative: capabilities that keep accumulating until a game exists. [WS-003](../../workstreams/WS-003-scene-toolbox.md) holds its rules and its layout in four phases. Its members are sequenced road orders, since they change the files other road orders change; it is not a separate track.

**D3. The first order is one design, WO-047, and the pass does not file the very large order the dispatch asked for.** The pass first drafted phase 1 as one order in five parts with twenty compound criteria, and three reviewers read that draft. The consistency review then named product 07's change: the form is retired, on the record of its three trials in core, which took three, seven and more than fifteen verifications, because one verdict over several parts returns all of them for a fault in one. The pass recut the draft. [WO-047](../../work-orders/WO-047-scene-damage-you-can-read.md) is the first item of phase 1 as one design with one outcome: damage the operator can read, opened from a shelf of demo scenes, in twelve criteria, each one behaviour with its command, its rows and a control. The second and third items, lives of their own and talk, stay planned items with their design kept below; each is designed against the feed, the layers, the labels and the shelf WO-047 builds, and a pass files it as one design when the item before it is released.

What the dispatch wanted from a very large order was a day's Codex capacity used. One scene order occupies the scene's lane all day at either size: WO-047 is estimated at 10 to 16 hours of executor work. The capacity is used by running orders side by side, which is what the sequence and the corrections below make possible: WO-047, WO-040 and the four research orders share no file that is not reconciled by their own integration steps, so six can run at once. On one host they do share two ports for their browser checks, 4200 and 6006, which reuse no server: the six overlap in their building, authoring and unit tests and take turns at the browser, and the profile now says so. The five-part draft is commit `236d9be` of this branch; the operator restores it by saying so, with their authorization recorded for the retired form.

**D4. A rounds criterion records whatever the operator does.** WO-024-D027 asked this pass to rewrite the pattern. WS-003 rule 8 states it and WO-047's criterion 11 applies it: every pick kept, and how the rounds stood at handoff, whether ended, delayed, declined, ended without a pick or left unanswered, with the candidate that shipped, the last one picked or the first-named where none was. WS-001 rule 25 gains one sentence to the same effect, marked as the pass's reading: the first-named candidate ships only where no pick has been made.

**D5. The draft at verified is a named step.** WO-024-D031 asked for it in each open DotLn-Angular order. The six orders written to run today carry it in their own text: WO-047, WO-040 and WO-029 to WO-032. For every other order the profile's publish route now says the step belongs to its verification whether or not its text names it, since WO-008, WO-044, WO-046 and WO-018 are dependency-ready and the sequence grants no activation authority.

| Order | What changed |
| --- | --- |
| WO-047 | filed |
| WO-040 | runs beside WO-047 in place of WO-008; the count of studies and the rule sentence's lines at the target's `main`; the unchanged-output crawl widened to the drawings' coordinates, with a control of its own; the draft step |
| WO-029, WO-030 | the counts of studies and families; the membership assertion's rewrite named; the registry case run after the summary is regenerated; the draft step |
| WO-031 | the membership assertion's rewrite named and the first batch's checks scoped to its ids; the registry case run after the summary; the draft step |
| WO-032 | the base set to WO-024's merge and its waits removed; the residue reading recorded; the studied count read from the summary; the first batch's checks scoped to its ids; WO-024-D029 carried into step 5 and criterion 5 with controls for the duration and for the two counts; the registry case run after the summary; the draft step |

**D6. The nine later road orders are read again after WO-047 merges, not today.** The digests found stale statements in WO-008, WO-044, WO-045, WO-035, WO-046, WO-016, WO-017, WO-018 and WO-043: counts, line references, lane partners, and WO-046's pin at core v1.4.0. WO-047 changes the scene files, message catalogs and baselines that five of them name, so a correction made today would be stale at its merge. Four of the nine are dependency-ready and could be activated sooner on the operator's word; D5's step holds for them through the profile, and D4's pattern reaches their rounds criteria in that pass, or in the order's own amendment if one is activated first.

### Design kept for the next two orders

The pass that files the second and third items of WS-003's first phase starts from this design. It was written as parts of the first draft, read by the three reviewers, and corrected by their findings; it is kept here because an order is written against released code and neither item's seams are released.

**Lives of their own.**

- **The errand.** `UnitState.errand` is a unit's own destination: a point, a unit by its roster number or a prop by its shape number, with an action code and whether a command or the unit's own mind set it. One function answers where a unit is heading, and `towardObjective`, `weightsOf`, `goalOf` and `planUnit` ask it. A unit with an errand heads there instead of the objective, arrives as Arrive does, and plans a route with its own path settings, or the defaults when the field has shapes. An errand ends in one place in the code: when it is done, when a command or a newer choice replaces it, when its prop is cleared, or when its unit or its target unit goes down; ending it frees the place it held at a prop. A command's errand comes before a mind's. The step `errand.go` sets one from the page and joins the transform enum and the scene's kind lists as `objective.set` did, with its handler in the same step.
- **Props.** A prop is a thing on the field with a kind, a place and a shape number, placed by `field.prop` and cleared by `field.clear`; it blocks nothing and no route is planned again for it. The kinds are data: a cookfire (food), a bunk (rest), a bench (company), a dartboard (fun) and an aid post (care, which restores health), each with the relief it gives each second, how long a use takes, how many it holds and how near a unit must come. A glyph is a native emoji with a text equivalent.
- **Needs and the goal tools.** `mind.goals` (`aifg-a:346`) gives the selected units four needs whose insistence rises at the step's rates; care is read from the health a unit has lost. `mind.select` chooses when a unit is free: with no parameter the most insistent need and the prop that relieves it most (`aifg-a:349`); with `utility-power` the action whose predicted discontentment is lowest (`aifg-a:350`); with `time-weight` as well, the same with travel and use time counted (`aifg-a:351`). `mind.scent` (`aifg-a:356`) plans nothing: each prop's signal spreads through the tile graph, weakening by `signal-decay` a cell and stopped by walls, and the unit's errand is local, the centre of the neighbouring cell with the strongest signal, read again as it moves, with no route planned. A full prop makes a unit wait or choose again. A kind joins `interpretedKinds` and both `sceneTransformKinds` only in the step that writes its handler.
- **The run keeps going while work is pending.** `SceneFacade` pauses once its steps are spent and `isAtRest` sees no motion on this tick and the next. A still unit whose need crosses its threshold later would never set off. A mind, a queued delivery and a conversation each make a run not at rest, and a case on the live clock shows a delayed need acted on.
- **The trial compare needs its own list of series.** `mapTrial` in `metric-mapper.ts` reads only the instruments' ids, so a `discontentment` series would be computed and never shown. The comparison takes a list of its own and the Camp case asserts both branches' series and the divergence marker.
- **The card, the command and the layers.** With one unit selected a card reads it: its health and needs as instruments, a sentence on what it is doing and why. With units selected, a right-click on a prop or a unit opens a menu on the house menu wrapper, the choice is an `errand.go` step, and the text layer offers the same commands as buttons. The first pair is the card docked in the right column against the card floating beside the unit. Layers: need bars, errand lines and the scent of one need as heat, whose text equivalent is the strength the card states.
- **Camp**, twelve people round a cookfire, two bunks, a bench and a dartboard, is pinned from the files it ships.
- **What it meets:** walls and routes (a walled-off prop is reached by a planned route), the trial compare (two policies from one seed), saved compositions (an exported `mind.scent` or `errand.go` step replays), selection (the card and the command read it) and the health of WO-047 (a heal at the aid post is one of its labels).

**Talk.**

- **Voices and conversations.** `channel.talk` (`aifg-b:265`) gives the selected units a voice: a pace, a reach and a number of turns. Two voiced units that are free and within reach stop, face each other, alternate lines and part after the turns, or sooner when a need presses or a command arrives. Talking relieves company, and the nearest voiced unit is an action a mind can choose. A conversation raises the tie between its two units, and a unit choosing a partner prefers the higher tie.
- **A line is two codes.** Its topic follows what happened to the speaker, read from the speaker's own state and never from the feed, over a closed list a criterion gives as a table: a hit, someone going down, a pressing need, the prop it is at, a shout it heard, or small talk. Its variant is drawn from the seed. The feature maps each pair to a message under `scene.talk` with the partner's label as a named placeholder, and a spec holds the messages to the table the engine exports.
- **Casting.** The five typed `channel.policy` rows that name the soldier scene are interpreted for units, and only those: `isSceneTool` in `libs/shared/models/src/lib/toolbox.ts` and its copy in `check-catalog.mjs` come to ask that a row's `faces.scene` holds `units-on-terrain`. All thirty-three tools the scene offers today already do. A voiced unit that is hit, or within reach of a unit going down, shouts, and the shout is posted to one dispatcher. `aifg-b:261` and `aifg-b:262` set the queue's capacity and how many deliveries leave it each tick, and a shout that finds the queue full is dropped and counted. `aifg-b:263` sets the ticks a delivery is held and the most that drain in a tick, the lower drain setting holding. A delivery falls due after its hold and leaves on the first tick from then that the drain allows, in the order the shouts were posted and then by roster number. `aifg-b:264` sets how far the shout carries and how many hear it, nearest first. `aifg-b:277` sets how many ticks after its delivery a unit hears it. A unit that hears a shout turns toward it, and its next line is about it.
- **What is drawn and read.** Speech is drawn by WO-047's floating labels with the push placement, ties as lines whose weight follows the tie, a shout as a ring out to its reach, and the text layer gains the chatter: who said what to whom, in the order said.
- **Night watch**, a firing line beside a camp, is pinned from the files it ships: a hit, a shout, its hearers, their next lines, and the wounded one mended at the aid post.
- **What it meets:** the fire tools (a unit that is hit says a line and shouts), restart and replay (the same shouts reach the same hearers on the same ticks), the text layer, and the needs of the item before it (a hungry unit leaves a conversation for the cookfire).

## Register

The register held eight rows without a disposition, all from the two closes.

| Source | Disposition | Evidence and reopening |
| --- | --- | --- |
| WO-037-D004, the hit-marker rounds | Defer | The delayed rounds are WO-037's own and are combined with nothing (rule 25). WO-047 leaves the spark and the recipient's count unchanged. Reopen when the operator returns to that comparison. |
| WO-037-D011, D012 and D013 | Allocate to WO-047 | It owns the fire view and the readings; criterion 6 holds each with a control. Reopen if WO-047 is withdrawn or verified without one. |
| WO-024-D029, the results step's assertion | Allocate to WO-032 | Its step 5 edits the browser spec that holds the check. Reopen if WO-032 is withdrawn. |
| WO-024-D028, the crossing arrows | Defer | No other relations drawing shows the crowding and the comparisons are not resumed. WO-032 adds twenty such drawings, read at the operator's sizes. Reopen as the row states. |
| WO-024-D027, the rounds criterion's pattern | Defer, part done | D4. Seven filed orders still carry the older pattern. Reopen at the pass after WO-047's merge, or when one of the seven is moved ahead of it. |
| WO-024-D031, the draft as a named step | Defer, part done | D5. Nine filed orders do not name it in their own text; the profile's route holds for them meanwhile. The same reopening. |

No untriaged row remains. The rows that reopen on the operator's play (crowd lateness, first-arrival credit, a routed formation) did not fire: the operator asked for depth and named none of them, and a routed formation is a planned item of WS-003's phase 3.

## Red tags

The census read 84 standing documents, 743 records and 13 generated documents. Neither this pass nor the one before it tagged a document.

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/standard-pass-v1-4-0-2026-11-19.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## NoOps

| Candidate (kind) | Reason and evidence | Reevaluate when | Useful when |
| --- | --- | --- | --- |
| Phase 1 as one order in five parts (NoOp) | D3. Product 07 retired the form; its three trials in core took three, seven and more than fifteen verifications. The draft is commit `236d9be`. | The operator asks for it and authorizes the retired form. | One merge matters more than a verdict a part. |
| The road's queue as one combined order (NoOp) | Six of the criteria of WO-008, WO-040, WO-045 and WO-044 are written against the integrated base and cannot hold once another design touches the same files; three carry rounds the operator attends; WO-035 rewrites a reader four later orders use. | The operator asks for one release over several road orders. | The orders are planned again from their end as one design. |
| The four research orders as one order (NoOp) | Four worktrees side by side spend a day's Codex capacity faster than one; one release would let a weak batch fail all four. | The operator wants one merge for the track or runs the four one after another anyway. | Capacity is no longer the constraint. |
| The second and third items of phase 1 filed now (NoOp) | Each is designed against seams WO-047 has not released, and neither can start before WO-047 merges, so filing today adds no work a Codex session could take up today. The design is kept above. | WO-047 is released, or the operator asks for them filed on that trigger. | The scene they are written against exists. |
| A standards pass over the scene's or WO-024's code (NoOp) | Measured above: no member over 67 lines, no signature past four positional parameters in WO-024's code. | A reading finds a function in the hundreds of lines or a model file carrying presentation. | WO-047 lands and its additions are read. |
| WO-046 repinned to core v1.5.1 (NoOp) | Core released three times in two days, and five orders stand ahead of WO-046; a pin set today is stale before its turn. | WO-046 is within two orders of the head, or the operator moves it. | The pin can be set at the pass before activation. |
| The nine later road orders corrected today (NoOp) | D6. | The pass after WO-047's merge, or an earlier move. | Their scene statements can be read against the scene as built. |
| A refill of the research track (NoOp) | Four orders are queued; rule 6 refills below two. | The queue drops below two. | Capacity is free again. |

## Sequence

WO-047 leads beside WO-040. The two share no file: one works in the scene, the other in the studies and their catalogs. WO-008 follows by itself, since WO-040 moved up, then WO-045, WO-044, WO-035, WO-046, WO-017, WO-016, WO-018 and WO-043 one at a time. The research track's four orders run apart on spare Codex capacity, each in its own worktree. [Current sequence](../sequence.md)

What the operator sees after each sequenced order lands (WS-001 rule 24):

| Order | On screen afterwards |
| --- | --- |
| WO-047 | numbers lifting off a hit, larger for a critical one, in three placements; health bars; layers that switch; a shelf with two demo scenes beside The Twenty; a fire view that opens on what the pieces are doing |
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

WS-003 is new. WS-001 says what merged, points to WS-003 for the scene's growth and names the new pair; the two closed orders' rows left its table of open edges. WS-002 gives WO-032 its base and says all four orders can run. The profile's facts moved to the target's `main` of 2026-11-21: the reviewed source, the release, 120 studied concepts, two release rows and two area rows; its publish route says the draft is a step of every order's verification, and its gate section says that orders side by side share the browser's two ports. WS-001 rule 25 says which candidate ships after a pick. The operator record gained three items under The app and its subject.

## Rules recorded

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "The scene's depth: the base is good and much of what stands on it is thin on closer inspection; beside the research-style Codex orders the operator wants orders that deepen the scene along the six routes they named.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "ef05993314835ec7550a39be545e20c660657b0b9a2258e771cf6b9381a4113b",
      "recordedAt": "2026-11-30T15:34:41.742Z"
    },
    "captureDigest": "sha256:c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764"
  },
  {
    "rule": "Tech demos that accumulate: the app's capabilities grow steadily, each addition widening how the existing pieces work together, until the pieces amount to a game.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "ef05993314835ec7550a39be545e20c660657b0b9a2258e771cf6b9381a4113b",
      "recordedAt": "2026-11-30T15:35:45.396Z"
    },
    "captureDigest": "sha256:7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5"
  },
  {
    "rule": "The example of a demo: floating damage numbers that sometimes overlap and sometimes shove one another aside, a critical hit drawn bigger and kept longer.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "ef05993314835ec7550a39be545e20c660657b0b9a2258e771cf6b9381a4113b",
      "recordedAt": "2026-11-30T15:36:41.449Z"
    },
    "captureDigest": "sha256:40164a1a276669c75e25624c3abceb9e9cfe5a70f5fb8f331ec0620ed8a84d79"
  },
  {
    "rule": "Human-style actors: the scene's actors come to behave like people, chatting and dealing with one another as the characters of The Sims do.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "ef05993314835ec7550a39be545e20c660657b0b9a2258e771cf6b9381a4113b",
      "recordedAt": "2026-11-30T15:37:15.214Z"
    },
    "captureDigest": "sha256:e60b13853744ef0dae16a46b76e73629d7244a86663cdbc4fabf7169385f8d4a"
  },
  {
    "rule": "WS-003 rule 2, depth along six routes: a member deepens the scene along the routes the operator named and says which it takes.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "ef05993314835ec7550a39be545e20c660657b0b9a2258e771cf6b9381a4113b",
      "recordedAt": "2026-11-30T15:34:41.742Z"
    },
    "captureDigest": "sha256:c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764"
  },
  {
    "rule": "WS-003 rule 3, a capability arrives as a demo the operator can open.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "ef05993314835ec7550a39be545e20c660657b0b9a2258e771cf6b9381a4113b",
      "recordedAt": "2026-11-30T15:35:45.396Z"
    },
    "captureDigest": "sha256:7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5"
  },
  {
    "rule": "WS-003 rule 4, new work meets old work: a member names the existing capabilities each addition works with, and a criterion row shows each meeting.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "ef05993314835ec7550a39be545e20c660657b0b9a2258e771cf6b9381a4113b",
      "recordedAt": "2026-11-30T15:35:45.396Z"
    },
    "captureDigest": "sha256:7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5"
  }
]
```

<!-- dotln-rules-recorded:end -->

The other rules of WS-003 are this pass's own or restate earlier decisions, and each names its record; none is attributed to the operator. How rule 4 is measured, a named meeting shown by a criterion row, is the pass's reading of the direction, which the operator can strike or change.

## Process cost

Five research workers on the instance's `default` worker for Claude read the open orders, the scene's code and the scene's records. Six review launches on the `default` worker for Codex read the plan in two rounds, and a fresh `default` refuter judged it. A first refuter was stopped after 0 h 1 min, when the parent's own proofread changed the criteria, and its successor read the final text. Three more review launches were refused at once by the helper for a missing flag and started no worker, though the session's count includes them: sixteen uses against the cap of 40. The parent was the sole repository writer.

The review receipts report 20,368,391 tokens across five of the six Codex sessions (2,095,356 and 4,609,809 in the first round's design and consistency reviews; 5,715,657, 1,582,713 and 6,364,856 in the second round's criteria, design and consistency); the first round's criteria session returned a report the helper refused and its count was not recorded. The reports print no host readback of the model. The parent session's readback gave 102,379,285 tokens at 17:32 UTC, nearly all cached input, from the transcript's message usage; its cost in money is unknown.

The update's document gate took 0 h 1 min. The planning branch's first document gate waited 0 h 10 min behind another checkout's review gate on the same host and was stopped; the document check, the format check and the terms screen were run directly until the host's queue was free.

The largest cost was the pass's own error. It read product 07's planning section before it took the update that changed that section, drafted the scene order in a form the update had retired, and paid a review round on that draft before the consistency reviewer named the change. The recut and a second round followed. A pass that takes an update reads the changed planning text again before it drafts.

## Validation

The starter update passed kit verification, the harness check, the lineage check and all 15 document tasks before its merge.

### The reviews

Two rounds on the `default` Codex worker, one batch a role. The reports are in this branch's ignored review lane.

| Round | Subject | Report | Findings |
| --- | --- | --- | --- |
| 1 | the five-part draft, tree `032b9de5` against the merge base | `round-1-design.md` | 10, none blocking |
| 1 | the same | `round-1-criteria.refused.md` | 9; the helper refused the report for the sentence above its Items table and recorded none for the round |
| 1 | the same | `round-1-consistency.md` | 14, of them 11 blocking |
| 2 | the recut, tree `360c726c` against the merge base | `round-1-criteria.md`, a fresh review whose Items table places all six of the operator's messages | 12, of them 10 blocking |
| 2 | the recut against the first round's tree | `round-2-design.md` | 1 blocking; of the 10 rechecked, 8 held and 2 had not |
| 2 | the same | `round-2-consistency.md` | 4 blocking; of the 14 rechecked, 13 held and 1 had not |

`self-review: found 50; fixed 42; recorded 8`

The three fixes that had not held were repaired with the second round's findings. The eight recorded findings concern the two planned items and are written into the design kept for them.

| Subject | Findings | What was done |
| --- | --- | --- |
| The order's form | consistency 1.13; design 1.2 | Recut as one design in twelve criteria (D3); the later items' dependencies are in WS-003's layout. |
| Baselines before a gate | design 1.1; criteria 1.8; consistency 1.2 | WO-047 regenerates its baselines in step 19, before the Preflight line and the gates of step 23. |
| The feed and what a run reads | design 1.3 and its recheck; consistency 2.4 | The feed is for drawing; `isAtRest` does not read it; the page holds its pause only for a visible label; a hit with no damage raises none, with a live-clock row in criterion 2. |
| Health and the frame hash | design 1.4 | Health is folded in only once a unit has lost some. |
| Label placement | design 1.8; criteria 1.2; criteria 2.5 | One pass over every visible label with the painter's boxes; the feed outlasts the longest stay; rows for both. |
| Reading what is drawn | criteria 2.6; criteria 2.7 | One entry a hit; a renderer spec shows a switched-off layer is not painted. |
| The carry-ins | criteria 2.3; criteria 2.4 | A change to one setting is a step for each group of pieces that differ; the Down units case has two shooters and an overlapping selection. |
| Scenes and saved runs | criteria 2.1; criteria 2.2 | The store keeps every scene's compositions; an older export replays through the import path with no default filled in. |
| The demos | consistency 1.6; consistency 1.14; consistency 2.2; consistency 2.3; criteria 2.8 | Pinned from the files and the seed the provider opens; formatted as the existing outcomes are; the story's id added to the storybook spec. |
| The rounds | criteria 1.4; consistency 1.12; design 2.1 | WS-003 rule 8, WO-047's criterion 11 and one sentence in WS-001 rule 25 agree: the last pick ships, or the first-named where none was made. |
| New meets old | criteria 1.3; consistency 1.11 | WS-003 rule 4 restated; WO-047's Design names each meeting and the criterion that shows it. |
| The operator's words | criteria 1.6 | The six routes are paraphrased in the operator record and WS-003. |
| An assumption's wording | criteria 1.9 | Ten ordinary hits, and sooner where one is critical. |
| The draft step in orders not touched | design 1.6 | The profile's publish route makes it a step of every order's verification. |
| The two planned items | design 1.5; design 1.9; criteria 1.1; criteria 1.7; consistency 1.1; consistency 1.3; consistency 1.4; consistency 1.5; the recheck of design 1.2 | Recorded in the design kept for them: one end for an errand, scent as a local errand, the dispatcher's order, the scene-tool test, a kind with its handler, the comparison's own series, rest with work pending; WO-047 names the same filing trigger as the layout. |
| The frame sample | design 1.10 | Two samples, one of twenty units with both layers on. |
| The research orders | design 1.7; criteria 1.5; consistency 1.7 to 1.10 and the recheck of 1.7; criteria 2.9; criteria 2.12; consistency 2.1 | The summary is written before any spec that loads a record; the first batch's checks are scoped to its ids; the studied count is read from the summary; WO-024-D029 has controls that tell a wrong binding from a right one; a step's check is one case. |
| WO-040 | criteria 2.10 | The unchanged-output crawl records the drawings' coordinates and has a control of its own. |
| Orders side by side | criteria 2.11 | The profile and D3 say they share two ports for their browser checks. |

### Independent refutation

[Receipt 031](../refutations/2026-11-30-planning-7bc4eec6da09b5cb-031.md) records **aligned-with-findings** and zero holds. The fresh worker read the canonical pass-scope prompt for the subject at `599d309` and judged eleven orders and the sequence. It returned 0 h 13 min after its dispatch (822,874 ms as the host reported). The prompt marked the vision, the roles and the capability table unavailable, so the judgment rests on the standards and observations present in this instance, and it found the cost of doing nothing unknown for every order, since no cost row holds a measure.

WO-047, WO-040, WO-018 and WO-032 are aligned. The seven known issues all stand on later road orders this pass did not change, the ones D6 has read again after WO-047 merges. The receipt records each with the observation that reopens it.

| Order and criterion | The issue | What this pass decides |
| --- | --- | --- |
| WO-008 §6 | The provider swap by configuration alone is asserted in a document and exercised by no test. | The order's own known issues already say so. Carried as recorded. |
| WO-045 §3 | The criterion holds the displayed cost, estimate and total to the engine's search trace, whose steps record only the cells expanded and opened, and the Cost line names no engine change. | A defect in the order's text. The pass after WO-047's merge amends its Cost line and non-goal when it reads the order again; WO-045 cannot activate before WO-040 merges. |
| WO-035 §4 | A missing message fails closed where mined text used to render from its row. | The operator's direction under rule 9: a missing message is a visible failure. Carried as recorded. |
| WO-046 §3 | The snapshot is pinned at core v1.4.0 while the kit is at v1.5.1. | The NoOp above: repinned at the pass before its activation. |
| WO-017 §9 | With no pick and no delay the executor does not hand off. | D4's pattern reaches its rounds criterion when the order is read again; WO-017 waits on WO-008. |
| WO-016 §5 | A local HTTP sink stands beside WO-017's exporter and file picker for the same flow from browser to file. | A design question for the pass that reads both orders again. |
| WO-043 §5 and §6 | For four sources still in copyright the only guard on passages is the workers' own confirmation, and one label covers published and public-domain works alike. | Read again with the order; rule 23 leaves a verbatim passage to the order's own decision. |

The terms screen found no line that needed reading in context. The plan check holds receipt 031 against the committed subject, and the document check, the format check and the index check pass on the final tree. The document gate is run on that tree before the publish.
