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

No release's Read before upgrading asks anything of an instance. None of the seven open entries of `FOR-CORE.md` is answered by these releases: the two whose code could be read directly still stand (`tableUnder` in the review helper, the executor's `--keep-going` sentence). The pass adds no entry.

### The closed orders

WO-037 merged as DotLn-Angular #20 and was released as `DotLn Angular v0.13.0` on 2026-11-19. WO-024 merged as #21 at `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5` and was released as `DotLn Angular v0.14.0` on 2026-11-21. The target's issue and pull-request lists and this launchpad's were empty. `plan failures` held four items since the last pass: two orders made ready, one amendment and one recorded criterion defect, WO-024's criterion 8, whose two branches both depended on the operator's picks (WO-024-D027). No verification or final review failed, and the numeric conditions held none.

Rule 31 asks each pass to read the code landed since the last one. WO-024's hand-written code holds no residue: `relationsModel` runs 67 lines, and no function of `relations.ts`, `relations-layout.ts` or the four simulations takes more than four positional parameters. The scene's code after WO-037 holds none either: its longest members are `vm` (67 lines) and `#definition` (57) in `scene.facade.ts` and `#paintUnits` (55) in the canvas painter. Size is the fact to plan around, a facade of 1,002 lines that is the page's only state holder, and WO-047's part A answers it with seams instead of a standards pass.

### The scene as it stands

Five research workers read the fourteen open orders, the scene's code and the scene's records. What the scene holds today is in [WS-003's layout](../../workstreams/WS-003-scene-toolbox.md#what-exists). The readings that shaped the order:

- A hit carries no amount and a unit no health, so nothing exists to hang a damage number on; the frame carries marks that last fourteen frames and no events.
- A unit has no destination of its own: one objective serves the field. Needs, props and talk all require one, so the errand is a seam and comes first.
- Every rail tool is a catalog row whose kind the engine interprets. The catalog already holds the rows the operator's directions map to: goal-oriented behaviour (`aifg-a:346` to `aifg-a:356`, where needs rise and objects advertise what they relieve) and inter-agent communication (`aifg-b:265`) with five typed event rows the engine refuses today (`aifg-b:261` to `aifg-b:264` and `aifg-b:277`). Those five share the kind `channel.policy` with about a hundred rows of the other works, so the scene-tool test comes to read a row's scene face before the scene interprets them. Floating numbers have no row and are a layer over a damage model.
- Earlier decisions a larger scene meets, each answered in WO-047's Design: twenty units stay The Twenty's contract; a behaviour never follows from a label; a run is a seed and its steps; randomness comes from the seed.
- WO-037's three boarded readings name a later order that owns the fire view or the instruments. WO-047 is that order.

## Orders filed and amended

**D2. The scene's growth is a workstream, WS-003.** The operator described an initiative: capabilities that keep accumulating until a game exists. [WS-003](../../workstreams/WS-003-scene-toolbox.md) holds its rules and its layout in four phases. Its members are sequenced road orders, since they change the files other road orders change; it is not a separate track.

**D3. Phase 1 is one order in five parts, WO-047.** [WO-047](../../work-orders/WO-047-scene-toolbox-first-wave.md) files the seams, damage you can read, lives of their own, talk and the demo shelf under one activation. The five share the engine's state, the frame, the painter and three message files, so five orders would run one after another and pay five cycles. Phase 2 (targets, sides and sight, ground that matters, minds, time and layers) stays planned items: its designs depend on seams that do not exist until part A lands, and the operator's play after phase 1 decides its order. The planner's estimate is 30 to 46 hours of executor work.

**D4. A rounds criterion records whatever the operator does.** WO-024-D027 asked this pass to rewrite the pattern. WS-003 rule 8 states it and WO-047's criterion 18 applies it: picks and an ending word, a delay, a declined round or an ending without a pick, or no word by handoff, each with the candidate that shipped.

**D5. The draft at verified is a named step.** WO-024-D031 asked for it in each open DotLn-Angular order. The six orders written to run today carry it in their own text: WO-047, WO-040 and WO-029 to WO-032. For every other order the profile's publish route now says the step belongs to its verification whether or not its text names it, since WO-008, WO-044, WO-046 and WO-018 are dependency-ready and the sequence grants no activation authority.

| Order | What changed |
| --- | --- |
| WO-047 | filed |
| WO-040 | runs beside WO-047 in place of WO-008; the count of studies and the rule sentence's lines at the target's `main`; the draft step |
| WO-029, WO-030 | the counts of studies and families; the membership assertion's rewrite named; the draft step |
| WO-031 | the membership assertion's rewrite named; the draft step |
| WO-032 | the base set to WO-024's merge and its waits removed; the residue reading recorded; the browser spec's pin named; WO-024-D029 carried in; the draft step |

**D6. The nine later road orders are read again after WO-047 merges, not today.** The digests found stale statements in WO-008, WO-044, WO-045, WO-035, WO-046, WO-016, WO-017, WO-018 and WO-043: counts, line references, lane partners, and WO-046's pin at core v1.4.0. WO-047 changes the scene files, message catalogs and baselines that five of them name, so a correction made today would be stale at its merge. Four of the nine are dependency-ready and could be activated sooner on the operator's word; D5's step holds for them through the profile, and D4's pattern reaches their rounds criteria in that pass, or in the order's own amendment if one is activated first.

## Register

The register held eight rows without a disposition, all from the two closes.

| Source | Disposition | Evidence and reopening |
| --- | --- | --- |
| WO-037-D004, the hit-marker rounds | Defer | The delayed rounds are WO-037's own and are combined with nothing (rule 25). WO-047 leaves the spark and the recipient's count unchanged. Reopen when the operator returns to that comparison. |
| WO-037-D011, D012 and D013 | Allocate to WO-047 | Part B owns the fire view and the readings; criterion 6 holds each with a control. Reopen if WO-047 is withdrawn or verified without one. |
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
| The road's queue as one order in parts (NoOp) | Six of the criteria of WO-008, WO-040, WO-045 and WO-044 are written against the integrated base and cannot hold once another part touches the same files; three carry rounds the operator attends; WO-035 rewrites a reader four later orders use and would have to go alone. | The operator asks for one release over several road orders. | The orders are rewritten around part checkpoints. |
| The four research orders as one order (NoOp) | Four worktrees side by side spend a day's Codex capacity faster than four parts in one; one release would let a weak batch fail all four; the fan-out is 48 worker uses against a cap of 40. | The operator wants one merge for the track or runs the four one after another anyway. | Capacity is no longer the constraint. |
| A standards pass over the scene's or WO-024's code (NoOp) | Measured above: no member over 67 lines, no signature past four positional parameters in WO-024's code. | A reading finds a function in the hundreds of lines or a model file carrying presentation. | WO-047's part A lands and its seams are read. |
| WO-046 repinned to core v1.5.1 (NoOp) | Core released three times in two days, and five orders stand ahead of WO-046; a pin set today is stale before its turn. | WO-046 is within two orders of the head, or the operator moves it. | The pin can be set at the pass before activation. |
| The nine later road orders corrected today (NoOp) | D6. | The pass after WO-047's merge, or an earlier move. | Their scene statements can be read against the scene as built. |
| A refill of the research track (NoOp) | Four orders are queued; rule 6 refills below two. | The queue drops below two. | Capacity is free again. |
| Phase 2 of WS-003 filed now (NoOp) | D3. | WO-047 merges, or the operator names a phase 2 item. | The seams exist to design against. |

## Sequence

WO-047 leads beside WO-040. The two share no file: one works in the scene and types catalog rows, the other in the studies and their catalogs. WO-008 follows by itself, since WO-040 moved up, then WO-045, WO-044, WO-035, WO-046, WO-017, WO-016, WO-018 and WO-043 one at a time. The research track's four orders run apart on spare Codex capacity, each in its own worktree. [Current sequence](../sequence.md)

What the operator sees after each sequenced order lands (WS-001 rule 24):

| Order | On screen afterwards |
| --- | --- |
| WO-047 | numbers lifting off a hit, larger for a critical one; health bars; people with needs who eat, rest, play, wait and talk; a card that reads one of them; a command given to one; scent as heat; a shelf of four demo scenes |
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

WS-003 is new. WS-001 says what merged, points to WS-003 for the scene's growth and names the new pair; the two closed orders' rows left its table of open edges. WS-002 gives WO-032 its base and says all four orders can run. The profile's facts moved to the target's `main` of 2026-11-21: the reviewed source, the release, 120 studied concepts, two release rows and two area rows. The operator record gained three items under The app and its subject.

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
    "rule": "WS-003 rule 4, new work meets old work: each capability names two existing ones it works with, and a test shows each meeting.",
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

The other rules of WS-003 are this pass's own or restate earlier decisions, and each names its record; none is attributed to the operator. "Each names at least two" in rule 4 is the pass's measure of the direction, which the operator can strike or change.

## Process cost

Pending the reviews and the refutation.

## Validation

Pending the reviews and the refutation.
