# Plan refutation — 2026-12-14-planning-b632d2abc45ffbff-033

Subject: `sha256:56abe55be6545ef4d5cdd8b70fb5804f188a5645273ec56057f8d393c2141643` at committed revision `b57579e6956564220b6d5062560ff8a3be466851`.

Pass: `planning-b632d2abc45ffbff` (planning). Verdict: **aligned-with-findings**.

Review source: direct harness session. Harness version, model and effort: unknown; settings verification: unverified. No CLI launch or transport acceptance is claimed.

Worker type: `dotln-worker` (parent-attested launch type; effective model and effort remain unknown).

Judgment frozen: 2026-12-14T11:58:41.424Z. Frozen result hash: `sha256:4ee16b29c4bd3d3ec328876059f58374dd98745a5c8a14532643e44d181772db`. Local-terms list: **present**.

Judgment basis: canonical subject and plan-goal-review-v1 protocol. Independence is session-attested; context isolation was not enforced and model tools were available. Session statement: Session statement (plan refuter; identity Entropy Reducer, mask Contra-Auguste, lens architecture-and-semantics): I read one input, the canonical prompt file scratch/refute-prompt.json, completely and key by key through short Python prints. That covered identity, mask, lens, role, workOrder, outputInstructions, resultSchema and workerInstructions; subject.standard (theses, exclusions, roles and capabilities all empty, with docs/product/00-vision.md, docs/product/13-uifa-roles.md and docs/planning/capability-table.md marked unavailable, so no vision passage ids were supplied); subject.scope (pass) and subject.deferrals (empty); subject.goalReview in full (platformStandard, goalStandard, criticalPath, evidenceHash, the three observations seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor and drift-to-low-performance, and costEvidenceStatus stale); all 15 subject.sequence entries; all seven subject.orders entries whole, meaning title, objective, cost, every criterion and nonGoals for WO-049 (12 criteria), WO-008 (9), WO-045 (12), WO-044 (13), WO-035 (9), WO-018 (11) and WO-043 (12); and subject.costTable in full (metadata, acceptances, 15 rows with null metrics, five traps including rule-beating and policy-resistance, and firstVerifications). Once, at the start, I listed the scratch directory. That showed the names of other files there, and I opened none of them. I read no repository file, nothing under docs/control/local/ or docs/intake/, no planner narrative and no prior receipt. I ran no Git command, test, gate or npm script, used no web source and spawned no agent. My only writes were scratch/refute-result.json and this statement. I checked the result against resultSchema by hand, since jsonschema was not installed. Outcome: planVerdict aligned-with-findings, with every one of the seven orders aligned-with-findings, 23 known-issue findings and 0 hold reasons. No trap observation records worsening or a reopen candidate, and no vision passage id was supplied, so nothing met the hold standard. Model: Opus 5.5 (claude-opus-5-5), as the host system prompt states. Effort: the host gives a reasoning-effort setting of 40 but no named effort level, so the named effort is unknown.

This verdict evaluates a planning horizon; it does not verify implementation or confer operator decision authority.

Scope: pass; dispatch-to-file 814708 ms. Judged 7 orders and the sequence; carried 8 unchanged verdicts by order and receipt hash.

## Validated result

```json
{
  "schemaVersion": "plan-goal-review-v1",
  "orders": [
    {
      "workOrderId": "WO-049",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Gate: none on the declared foundation path. The criticalPath record lists WO-003 to WO-013 as closed, names WO-008 as the only open foundation outcome, and says the foundation does not gate the scene examples. The D11 order puts those examples before authentication, which is why WO-049 comes first in the sequence. Inside this horizon it is a prerequisite for WO-035: WO-035's Cost line and its criteria 1, 2 and 4 name the course page's mapper, the deck and hand, and /scene?course=open-ground. Its own stated outcome is the operator's choice of the next layer for the loop (more rolled-course kinds, a second side, or a camp course). NoOp cost in the records: not recorded. goalReview.costEvidenceStatus is stale (cost table observed 2026-12-13 at revision b4680e3). The cost table has no WO-049 row at all, while it still lists WO-048, which has merged. The supplied objective has no Observed gap paragraph either. Only criterion 1's control describes the base: the root opens The Twenty standing still, and a dragged slider changes nothing until it is released. Inaction therefore leaves the scene as free play with no figure, goal or drag-time feedback. That is a described state, not a measured cost.",
      "systemTraps": "Policy resistance: criterion 2 freezes the engine to three new modules plus export lines and keeps the base's twelve scene baselines, and criterion 5 forbids choosing a runner by build flag. These guards agree with each other. The engine-trace and barrel changes in WO-045 come later, so they do not collide at this gate. Tragedy of the commons: this order adds the horizon's largest shared recurring cost: about 1,000 attempts, roughly forty seconds in one thread, on top of a 0 h 2 min gate in both selections. That figure is the planner's estimate from a 38 ms per-attempt measure on its own host, outside any test runner. Add about fourteen e2e cases and seven baselines. The liveness rows of criterion 4 multiply courses by tools by parameters by starts, and criterion 6 invites more courses by addition, so the recurring cost grows with the ladder. The executor's read is about 600 KB, and the order text alone is about 47 KB. Drift to low performance: no ceiling is set on gate time (after is 'unknown until run', and it is only recorded). The drift observation also shows every role's cold-start bytes rising 706 to 1,601 bytes since v1.5.1, with a ceiling only for the router. Escalation: 12 criteria, each with a planted control, both arms kept in controls.json, design rounds and 25 steps. firstVerifications shows 2 of the last 8 orders failing first verification, one of them WO-036, an engine order. A surface this large invites repair cycles. Success to the successful: Babylon.js is named as a nonGoal and the in-house engine is reused. That is acceptable, because the worker and inline runners keep it testable. Shifting the burden: the design rounds settle 'whatever the operator did', so nothing depends on an operator rescue. The operator-directions series reads 0, 2, 0, 0, 0 for the last five orders. Rule beating: strong. The held-replies and raised-seconds case proves that the figure comes from the worker, and every row has a planted fault. Criterion 1's rule-28 judgment is the verifier's taste by design. Seeking the wrong goal: the order aims directly at operator flow on the selected sandbox outcome. machineryShare for the last five orders is 0.23, 0.08, 0.27, 0.04 and 0.29, so the fixed cycle stays near a quarter of elapsed time on recent orders. Shared observations: the three supplied trap observations (seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor, drift-to-low-performance) and the cost table's other two traps all record worsening [] and reopenCandidate false, and the cost table is stale with null metrics for every judged order.",
      "removalBalance": "No. The Cost line removes only the unpicked design candidate. It adds about 77 source files, three engine modules with specs, a course schema and data file, a bests store, a worker runner plus an inline runner, a new e2e spec, about seven baselines and about forty seconds of recurring gate time. Free play is kept whole at a new address, so the scene feature carries two pages over one engine. The order does contain its growth: one tool mapper feeds both the deck and the inspector, the renderer gains one painter, and criterion 6 bans course and tool ids from the page's code, so a seventh course is data. The net is still a large addition with no removal of comparable size.",
      "failureBehavior": "Mostly it degrades to the old behaviour. Stored state that is malformed, of an unknown version or invalid against the hand falls back to the house set-up with a notice, and nothing throws (criterion 8). An unknown course id opens the first course with a notice. An address carrying scene or tool opens free play, and The Twenty and the demos stay as they were at /scene?scene=the-twenty (criterion 2). An engine refusal becomes a result that carries the refusal, not an exception (criterion 3). A tools-load failure shows a failure with retry and drops nothing stored. One exception: the worker runner has no stated failure path. Criterion 5 makes every build take it and forbids picking a runner by build flag. No row says what the course page shows if the worker cannot start or posts an error. Because / and /scene now land on that page, a worker failure would turn the app's front door from a working free-play page into a page with no figure. That neither degrades nor visibly refuses.",
      "findings": [
        {
          "criterionId": "criterion:5",
          "kind": "known-issue",
          "reason": "The attempt runner has no failure path. Every build must take the worker (criterion 5 bans environment, isDevMode and build-flag selection), and the inline runner exists only for the specs. No row covers a worker that fails to load, is blocked or posts an error. With the root redirected to the course page (criterion 8), that failure would take the app's landing page from working free play to a page with no figure and no stated failure line.",
          "evidence": null,
          "reopenWhen": "A served-build e2e or walkthrough with the attempt worker's script request aborted, or the worker posting an error, shows at / or /scene neither a figure nor a failure line with a way into free play, or raises an unhandled error."
        },
        {
          "criterionId": "criterion:12",
          "kind": "known-issue",
          "reason": "Recurring gate time is unbounded and grows with the ladder. The Cost line adds about 1,000 attempts (about forty seconds, from a single-host measure outside any test runner) to a gate of 0 h 2 min, records 'after' only, and sets no ceiling. The liveness rows multiply courses by tools by parameters by starts, and criterion 6 makes adding courses the convention, so every later course raises every later gate.",
          "evidence": null,
          "reopenWhen": "The executor's decisions record either gate selection after WO-049 more than forty seconds above its recorded 0 h 2 min, which is the order's own estimate, or a later course-adding order raises the gate again with no ceiling recorded."
        },
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "The records hold no NoOp cost for this order. The cost table is stale and has no WO-049 row; the supplied objective has no Observed gap paragraph; criterion 1's control cites the gap only in passing. The benefit is therefore checked against a described base, not a measured one. This is an unknown cost, not a failure.",
          "evidence": null,
          "reopenWhen": "The cost table regenerated for WO-049's dispatch still has no WO-049 row, or step 1's record of the base does not show the root opening a still Twenty and a slider inert until release."
        }
      ]
    },
    {
      "workOrderId": "WO-040",
      "verdict": "aligned",
      "criticalPathAndNoOp": "It unblocks no critical-path gate. It serves the reference-workspace outcome (a colleague reads both movement batches as one example) and the operator's decision whether to cut the next Movement research batch. It is second in the sequence by recorded choice, ahead of WO-008. NoOp cost in the records: none. The cost-table row for this order has metrics null (observedAt 2026-11-30T17:16:20.116Z, subjectRevision 4c5cb76), so the cost of doing nothing is unknown and this cannot be a structural hold. From the order's text, the NoOp is that 104 functions keep more than four positional parameters, the four shared builders keep their loose lists, and WO-034's boarded residue stays boarded. At b6e47f1 the builder claims check out: frameOf takes nine parameters (flow.ts:185), studyOf five (247), marbleFrames five (356) and eventsOf five (rxjs/marbles.ts:136). All four are module-private, so reshaping them touches none of the forty RxJS and messaging study modules, which agrees with the non-goal. The residue also matches: String(Number( appears once in each of the four named presentations, and the matchMedia call is at motion.ts:31.",
      "systemTraps": "Trap records: seeking-the-wrong-goal (machineryShare 0.234, 0.225, 0.075, 0.269, 0.043 over WO-023 to WO-024), shifting-the-burden (operatorDirections 4, 0, 2, 0, 0; corrections unavailable) and drift-to-low-performance (cold-start bytes down 6 per role, router within its 21,220 ceiling) all show worsening [] and reopenCandidate false; rule-beating and policy-resistance series are all null; tragedy of the commons, escalation and success to the successful have no series. No trap observation shows a failure. Seeking the wrong goal: the measured target is a proxy (positional parameters at four or fewer, no numbered placeholder). A description object could meet the count without reading any better. Criterion 1 mitigates this: the verifier reads three randomly chosen modules and states what each function takes and returns, and the non-goal rules out a lint. Rule beating: criterion 2's judgment that each function of 70 lines or more does one job is the executor's own record, not independent. The counts come from a script whose control must report one more on a scratch copy, and criterion 3's comparator has two controls. Drift: output equality (zero text-node or coordinate differences outside the nineteen sentences) guards against accepting a worse baseline. Tragedy of the commons: the order loads about 1 MB of executor context for a change that adds no surface, the heaviest context in the pass, and tokens are unknown. Policy resistance: it edits studyAifg/en.json before WO-045 and WO-035 edit the same file. They run in sequence and their guards do not conflict. Shifting the burden, escalation and success to the successful do not apply: there is no design round, no new command and no rejected alternative.",
      "removalBalance": "Yes, and it is the only order in the pass whose Cost line says so. It names the removal of 104 positional parameter lists (65 at five, 22 at six, 16 at seven, one at eight), four loose builder lists, two numbered placeholders, 21 flat model keys (nested instead), three inline motionPoints projections and four String(Number()) trims. Against that it adds only description shapes: no new page, family, route, composite, dependency or command. The byte and line balance is unknown until it runs.",
      "failureBehavior": "Yes. Acceptance is output equality. Any changed text node or drawing coordinate outside the nineteen listed state sentences fails criterion 3 and the order does not land, so main keeps the old behavior. The single wording choice (state sentences composed with the node name, or no second label) is recorded once in the decisions file. Nothing new refuses at run time.",
      "findings": []
    },
    {
      "workOrderId": "WO-008",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Gate: the last open gate of the declared foundation path. The criticalPath record names a legitimate client-side authentication and permission model as the only open prerequisite of a workspace where a feature is added by convention. The objective names the downstream outcome: whether this permission model is the one that WO-017's /twin and later gated sub-apps build on. WO-017 is eighth in the sequence and WO-008 third, which matches the D11 placement (examples before auth, auth before the twin). The order also closes WO-007-D019 item (a): RouteId's single literal and NavigationStore building the board route for every payload. NoOp cost in the records: the cost-table row has null metrics and the table is stale. The Observed gap (dated 2026-11-09, re-read 2026-12-12 at 0f03947) records the base: no identity, guards or permission model; EnvironmentConfig.auth typed unknown and null in every committed environment; no auth slot in any production build. Inaction leaves the foundation open and the twin without a permission model. No measured cost of waiting is recorded. The cost the records do show is process cost: the Cost line says planning receipts 001 to 031 all name this order.",
      "systemTraps": "Policy resistance: criterion 4 keeps the base's e2e specs unchanged (only added files may appear) and keeps the sub-app routes public with an empty permission list, so the new guards cannot undo the existing suites. The type:auth lint constraint is respected by placing the pages in the shell rather than loosening the rule. Low risk. Tragedy of the commons: the new e2e-configured target runs once per arm and in neither gate selection, so the configured-build proof adds no recurring gate time. The unit matrix and about six e2e cases are recurring but bounded. Context is about 233 KB plus 19 KB plus library documentation of unknown size. One runtime dependency enters the shared bundle. Drift to low performance: the order raises explicit standards (no token at rest, checked across storage, IndexedDB, Cache Storage and cookies; fail-closed on an invalid ID token) and lowers none. Escalation: this is the subject's clearest escalation signal. Every planning receipt from 001 to 031 names the order, and this pass judges another amendment (the configured build's auth setting) while the order has not yet run. Success to the successful: the OpenID Connect client library is left unnamed, and the supplied text compares no alternative (a hand-rolled PKCE client, or a backend-for-frontend, which is a nonGoal). Acceptable, but unrecorded. Shifting the burden: the in-page mock and the configuration-only provider swap remove a future rescue when the operator's hosted provider arrives. The design rounds settle without the operator's answer. Rule beating: criterion 5 closes the known hole that 'the bytes do not show the setting is used' by serving each arm and checking the discovery, authorize and token requests. That is strong. The residual weak point is criterion 1's grep, whose 'a file it names is this order's' inference is anchored to 0f03947 rather than the started base. Seeking the wrong goal: none; this is the foundation outcome itself. Shared observations: the three supplied trap observations (seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor, drift-to-low-performance) and the cost table's other two traps all record worsening [] and reopenCandidate false, and the cost table is stale with null metrics for every judged order.",
      "removalBalance": "No. The Cost line says 'Removes nothing'. It adds libs/shared/auth with its kit and test handlers, libs/dotln/mock-idp, two event groups and an error event, guards, a directive, four pages, four BasePaths members, about 60 source files, one runtime dependency, one devDependency and one e2e target. It also retires one placeholder behaviour (WO-007-D019 item (a): a NavigationStore that builds the board route for every payload), but that is a correction, not a removal larger than the addition.",
      "failureBehavior": "Everything that existed before degrades to its old behaviour. With auth null the four sub-app routes admit an anonymous visitor and /login renders an unavailable state (criterion 5). The base's e2e specs run unchanged without a session (criterion 4). Anonymous pages and their baselines stay as they are (nonGoals). Within the new surface it refuses by design, which is the right direction for security: refresh failure or an invalid ID token signs out to /login with returnTo, a reload ends the session, and a missing permission routes to /denied. Gap: the failure matrix of criterion 3 has no row for a configured provider's discovery document failing or timing out, so /login's behaviour when the provider is unreachable is unstated.",
      "findings": [
        {
          "criterionId": "criterion:9",
          "kind": "known-issue",
          "reason": "The order's planning cost keeps recurring. Its Cost line counts every planning receipt from 001 to 031 as naming it, and this pass judges a further amendment while the order is still undispatched. The platform standard, paraphrased, asks that a refutation pass earn its cost before a later pass pays it again. Repeatedly re-judging an unexecuted foundation order pays that cost again each time.",
          "evidence": null,
          "reopenWhen": "A planning receipt after this pass names WO-008 again while WO-008 is still undispatched and no observed evidence about it has changed."
        },
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "The grep's provenance inference rests on a dated base. Criterion 1 reasons that the grep prints nothing at 0f03947, so any file it names is this order's. WO-008 starts after WO-049 and WO-040 merge, and WO-040's text is not in this subject. If either adds a matching reference under apps/dotln/src or libs/dotln, the inference blames WO-008 for a file it did not write.",
          "evidence": null,
          "reopenWhen": "The same grep, run at WO-008's started base, prints any file."
        },
        {
          "criterionId": "criterion:3",
          "kind": "known-issue",
          "reason": "The failure-case matrix has no row for the identity provider's discovery document failing or timing out. Criterion 5 has the page request the configured issuer's discovery document at start or on the press, but no row says what /login shows when that request fails. This is a constructible gap in a refusal path, not an observed failure.",
          "evidence": null,
          "reopenWhen": "An e2e-configured or unit case with the discovery request aborted or timed out shows /login with a Sign in that does nothing, no failure text, or an unhandled error."
        }
      ]
    },
    {
      "workOrderId": "WO-045",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Gate: none on the foundation path; this is a sandbox Tools outcome. Its stated downstream is the research track: once a grid family exists, the operator chooses which pathfinding concepts to study next, and Chapter 4's 76 unstudied rows become drawable. Within this horizon its A* record enters studies-summary.json. WO-044's counts and links read that summary alone, as do WO-035's studied-list surfaces, so WO-045 feeds them without gating them. NoOp cost in the records: null metrics and a stale cost table. The Observed gap records what persists without it: no family draws a grid; the wall study keeps its own ray cast (castWallRay) against catalog-rules.md's rule that a study call the engine's function; the Corner trap step describes an absent public helper; WO-034-D013's two gaps stand (moments out of time order, and a 0.2-unit correction under 2% of the chart's height); 21 of the 37 rail tools have studies and the inspector links none of them. No measured cost of waiting is recorded.",
      "systemTraps": "Policy resistance: criterion 4 keeps the v0 and v1 schemas byte-identical while the loader, checker and test kit accept both v1 and v2. The guard and the new version coexist without conflict, but the dual acceptance becomes a permanent branch. Tragedy of the commons: modest recurring additions: grid, a-star, grid-drawing, composite and pathfinding cases, one storybook line, e2e cases, and regenerated scene-flocking and catalog baselines. Process cost covers two critics plus design rounds and about 400 KB of executor context. Drift to low performance: the order raises standards. The studies call the engine, moments list in time order, and the caption may claim no more separation than the recorded runs hold. Escalation: minting a schema version to admit one family sets a precedent, and WO-043 repeats it in the same horizon with tool-v2. Success to the successful: the order reuses the study pipeline and the engine's own search. That is good reuse: criterion 3 holds the drawing's numbers equal to the engine's trace without rounding. Babylon.js (C2) is excluded explicitly. Shifting the burden: the design rounds settle without the operator's answer. Rule beating: criterion 3's equality to the engine trace is strong. Criterion 7's caption clause rests on the verifier's reading by design. Seeking the wrong goal: the order is aimed at the operator's study of A*. Its entry point, though, still opens 'the scene' on the free-play rail, while WO-049, which lands earlier, makes /scene a course page whose A* card has no study link. Shared observations: the three supplied trap observations (seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor, drift-to-low-performance) and the cost table's other two traps all record worsening [] and reopenCandidate false, and the cost table is stale with null metrics for every judged order.",
      "removalBalance": "No. It removes the wall study's own ray cast (castWallRay) and avoidance step, a genuine duplicate of engine behaviour. Against that it adds a family (composite, drawing, spec, stories), a builder, a third live schema version (v2 beside the retained v0 and v1), a new study with record, module, spec and messages, new engine trace fields, the inspector line and about 35 source files. The removal is the right kind, since it collapses two implementations into one, but it is much smaller than the addition.",
      "failureBehavior": "It degrades to the old behaviour. v1 records and their schemas are unchanged and still admitted; only a v1 record that names grid is refused, at check time, which is a contract guard rather than a runtime refusal. The engine's search returns the base's trace when it is asked for no numbers. The inspector shows the study line only for a tool the summary lists, and nothing otherwise. A disconnected grid ends with an accessible no-path message (criterion 6). A study that fails to load falls back to the reader's existing failure state; the order adds no new failure path.",
      "findings": [
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "Schema versions are accreting. A whole concept-study-v2 is minted to admit one family member (grid), while v0 and v1 are kept and the loader, checker and test kit accept two versions. Migrating any v1 record is a nonGoal, and no later order in the sequence retires a version. WO-043 repeats the pattern in the same horizon with tool-v2 beside tool-v1. Each additive change grows a permanent version branch instead of removing one.",
          "evidence": null,
          "reopenWhen": "A later order proposes concept-study-v3 or tool-v3 to admit another single family or field, or a defect is recorded in which one consumer admits or refuses a record differently because of its version."
        },
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "The order's session and e2e assume the scene opens on the free-play rail. WO-049, earlier in the sequence, makes / and /scene open a course page, where A* is a deck card. WO-049 defers the inspector's study link to WO-045, and WO-045's nonGoals allow no scene change beyond the free-play inspector's line. The result: the study link exists only in free play, one step away from where the operator now lands.",
          "evidence": null,
          "reopenWhen": "WO-045's walkthrough or e2e, started from /scene after WO-049 merges, cannot reach A*'s study without first opening free play, or the operator asks for a study link on a course card."
        },
        {
          "criterionId": "criterion:7",
          "kind": "known-issue",
          "reason": "The order edits files that WO-040 edits first: both avoidance studies' presentation modules and model specs, studyAifg/en.json and study-en.json. WO-040's text is not in this subject, so the interaction is unjudged. Criterion 7 pins moment labels, steps and both message copies, all of which WO-040 may reshape.",
          "evidence": null,
          "reopenWhen": "At WO-045's started base, WO-040's changes to those files alter the moment labels, the line references or the messages that criterion 7 pins."
        }
      ]
    },
    {
      "workOrderId": "WO-044",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Gate: none on the foundation path; this is a sandbox Tools outcome (finding the studies). Within this horizon WO-035 depends on it: WO-035's criterion 2 lists the studied list and its criterion 4 opens /tools/studied directly, so WO-044 must land first, and the sequence has it there. NoOp cost in the records: null metrics and a stale cost table. The Observed gap records the base: 120 studies reachable only through the shelf's button, a typed query or an open work's invitation; no address names a work; the counts say nothing of studies; 538 nearby concepts are unmarked, 280 of them without a study. The cost of waiting would grow as WO-029 to WO-032 add 80 more studies, but that is an inference; the records hold no measure of it.",
      "systemTraps": "Policy resistance: criterion 3's grep keeps work slugs out of the new files, and criterion 2 reads works and ids from the summary, so new batches do not fight the page. Good. Tragedy of the commons: the recurring e2e cost grows with the data: one link per study id, a studied count per chapter of every work, and axe plus overflow checks at five sizes on three pages, over an e2e spec of about 72 KB. Unlike WO-049, the Cost line gives no gate time before or after. Context is about 306 KB plus about 180 KB. Drift to low performance: the order raises an explicit standard (any study within two activations of the home). Escalation: low; one page and one query parameter. Success to the successful: it reuses contentsFor and mapStudy rather than adding a parallel index. Fine. Shifting the burden: the design rounds settle without the operator's answer. Rule beating: the expectations are computed from the summary and the data rows, and the case of a Goedel, Escher, Bach work with no study closes the 'only studied works' shortcut. Strong. Seeking the wrong goal: none; the outcome is the operator's next reading choice. Shared observations: the three supplied trap observations (seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor, drift-to-low-performance) and the cost table's other two traps all record worsening [] and reopenCandidate false, and the cost table is stale with null metrics for every judged order.",
      "removalBalance": "No. It removes nothing from the app except the rejected candidate after each round. It adds a page, container, facade, composite, pure function, events group, query parameter, model fields, specs, two stories, e2e cases and baselines: 41 target files, nine of them new. No removal is named.",
      "failureBehavior": "It degrades to the old behaviour. A work slug the catalog lacks changes nothing, whether or not a choice is stored (criterion 4). A work with no studies still opens by the query (the catalog-page unit case). Counts appear only where they are non-zero. Unstated: what /tools/studied shows when the studies summary or a catalog chunk fails to load. WO-035 later adds per-work message failures to that page, but no row of WO-044 covers a load failure.",
      "findings": [
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "The meaning of the work query in the address is ambiguous. The Cost line says the page applies the query once, and the nonGoals exclude 'the work as part of the address', yet the links carry ?work=<slug>. If the query stays in the URL after the shelf changes the work, a reload or a history step applies the stale slug again and overrides the stored choice. Criterion 4 tests Back, an unknown slug and a stored choice, but not a reload after a shelf change.",
          "evidence": null,
          "reopenWhen": "Opening /tools/catalog?work=X, choosing Y on the shelf, then reloading (or Back then Forward) shows X chosen while Y is the stored choice."
        },
        {
          "criterionId": "criterion:13",
          "kind": "known-issue",
          "reason": "Recurring gate cost is unstated and grows with the data. The e2e asserts one link per study id, a studied count for every chapter of every work, and axe plus overflow at five sizes on three pages. WO-029 to WO-032 (80 studies) and WO-043 (seven works) enlarge all of that later. The Cost line states no gate time before or after and no ceiling.",
          "evidence": null,
          "reopenWhen": "The executor's decisions do not record both gate selections' times before and after, or the recorded e2e selection time rises by more than a minute over its recorded before."
        },
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "No failure state is stated for the new page. /tools/studied is built from the studies summary and the catalog, and no row says what it shows if either fails to load.",
          "evidence": null,
          "reopenWhen": "An e2e with the studies summary or a catalog chunk request failing at /tools/studied shows a blank page, a raw key or an unhandled error instead of a failure with Try again."
        }
      ]
    },
    {
      "workOrderId": "WO-035",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Gate: none on the foundation path. The order completes the operator's rule 9 (every on-screen string through the message system) for the last text outside it. Within this horizon it is a prerequisite for two later orders. WO-018's criterion 6 needs a resolved tool's title through the translator. WO-043's criterion 7 runs WO-035's catalog-messages spec over the seven new works and alters text through WO-035's mechanism. It depends in turn on WO-049 (the course page's mapper) and WO-044 (the studied list). NoOp cost in the records: null metrics and a stale cost table. The Observed gap records what persists without it: 3,463 rows and 1,483,834 bytes of field text bound directly; 346 titles duplicated in six study catalogs' titles maps and required by the checker; work titles, scene labels, row types, kinds and statuses held as literals or raw values; the last-reading link built from a persisted English title; and a missing message rendering as its key (WO-028's VER-003 recorded 19 and 14 raw keys).",
      "systemTraps": "Policy resistance: the new fail-closed translator lives in MessageCatalog. The Observed gap says the t pipe's missing-translation handler also answers with the key in production, and the Cost line does not name that handler, so the app would carry two missing-key policies. Tragedy of the commons: runtime cost lands on the user's thread. The catalog page loads every work when it opens, so opening it registers all of the roughly 1.48 MB of derived messages. Time and memory are 'unknown until run', and criterion 8 records them without a bound. Recurring gate cost: a spec over every bundled row, a test-language pass over many surfaces, and e2e cases. Drift to low performance: nothing is lowered. Equality of the before and after crawls, plus unchanged baselines, holds the visible output in place. Escalation: criterion 4 adds failure states with Try again to the Tools home, the studied list, the nearby links, the search, the readings and the course deck. Each is a new visible surface that later orders must keep and test. Success to the successful: the order extends MessageCatalog rather than adding a library, which is reasonable. It keeps the bundled-JSON path, with the mining store and API (candidate C1) a nonGoal. Shifting the burden: no rounds, and no dependence on operator rescue. Rule beating: criterion 2's case must pass at the candidate and fail at the integrated base, with both arms kept. Strong. Criterion 8, by contrast, passes whatever its figures are. Seeking the wrong goal: the visible outcome is, by design, that nothing changes. The benefit is rule coverage, a visible failure instead of raw keys, and an option on a second language that is itself a nonGoal. This is the most proxy-shaped order in the horizon, but the proxy is the operator's own hard rule and it fixes observed raw keys, so it is aligned. Shared observations: the three supplied trap observations (seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor, drift-to-low-performance) and the cost table's other two traps all record worsening [] and reopenCandidate false, and the cost table is stale with null metrics for every judged order.",
      "removalBalance": "No, although it carries the horizon's best removal. It removes the six study catalogs' titles maps (346 duplicated titles) and the checker's requirement for them, the English work titles in reading.ts, and the persisted English title as the source of the last-reading link: a duplicated source of truth and a rule exception. Against that it adds a derivation over every row, run-time scope registration, a fail-closed translator, translating read paths in three facades with their mappers and composites, new messages, specs, a crawl helper and two e2e cases (about 30 source files). The removal is structural, not larger.",
      "failureBehavior": "It refuses by design rather than degrading. A missing message becomes a visible failure for its work, with Try again. In the default language, criterion 4 requires the course deck to show a failure and no tool title when a work's registration drops, even though the row's own English text is in memory. That text is the old behaviour, and in the default language it is identical to the correct message. The blast radius is bounded per work: other works, the search's other rows and the Scene keep rendering (criterion 4's last row). That is the mitigation. Two gaps remain. MessageCatalog's translator raises in production, and no row names a catch on the surfaces criterion 4 does not test (free play's rail, inspector, log, notifications, saved list). The t pipe's key-rendering policy is left as it is.",
      "findings": [
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "On the acceptance question of degrading versus refusing, the mechanism refuses where the old behaviour would be correct. In the default language a derived message equals the row's text. Criterion 4 nevertheless requires a failure state with no title when registration fails, and forbids showing the row's English. A translator or registration defect therefore becomes a text outage for a whole work, where the old behaviour would have shown the right text.",
          "evidence": null,
          "reopenWhen": "A served build, a VER walkthrough or the step-12 crawl shows a failure state in the default language on any surface where the row data loaded and only registration failed."
        },
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "The failure semantics are split and partly unguarded. The order makes MessageCatalog's translator raise on a missing key in production, but its Cost line leaves the t pipe's missing-translation handler, which answers with the key, unchanged. Criterion 4 tests the catches for the readings, the Tools home, the studied list, the nearby links, the search and the course deck, but not for free play's rail, inspector, log, notifications or saved list, all of which the order also routes through the translator.",
          "evidence": null,
          "reopenWhen": "With one work's scope dropped, /scene?scene=the-twenty (rail, inspector, log, saved list) or a notification shows an unhandled error, a blank region or a raw key; or an app message missing from en.json still renders as its key."
        },
        {
          "criterionId": "criterion:8",
          "kind": "known-issue",
          "reason": "The runtime cost is recorded but not bounded. Opening the catalog page loads every work, so it registers about 1.48 MB of field text. Criterion 8 asks only that the figures be recorded, so the row passes whatever they are.",
          "evidence": null,
          "reopenWhen": "Step 12's figures show that opening the catalog page registers messages in a long task the browser reports (over 50 ms), or that the repeated-visit observation shows the registered set or memory growing."
        }
      ]
    },
    {
      "workOrderId": "WO-046",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Unblocks no foundation gate. It is the sub-app the purpose describes as a view of what DotLn core currently has, and the prerequisite of WO-016 (machinery-data-access, core-snapshot-v0, the miner, the two documents, machinery.spec.ts). NoOp in the records: row metrics null. From the subject, NoOp leaves Machinery as WO-013's arriving page and WO-016 unbuildable. Roles unavailable; role fit not judged.",
      "systemTraps": "Policy resistance: the miner refuses an incomplete current-pin input, absolute paths and e-mail shapes and prints no value on failure, consistent with the secrets floor. Tragedy of the commons: the miner reads 1,109,768 bytes across 44 files at the pin, outside context; source files, wall-clock, context bytes and tokens are unknown until run. Drift to low performance: the snapshot is pinned at tag v1.4.0 while the drift observation compares the launchpad's role skills against edition v1.5.1, so the page would show an older core than the one in use (finding). Escalation: criterion 4 pins specific capacity readings (process-cost text on every host, anti-oscillation a rung-7 prose rule) to that commit; a re-pin rewrites them. Success to the successful: a committed miner plus bundled JSON becomes the pattern WO-016, WO-018 and WO-043 repeat, while the purpose's own store and API (candidate C1) recede (finding). Shifting the burden: where no core clone is reachable, verification falls back to the executor's recorded run. Rule beating: reproduction by cmp against the committed snapshot from a fresh clone, and spec readings per capacity. Seeking the wrong goal: ends in the operator's decision about what to improve in core.",
      "removalBalance": "No. Removes WO-013's arriving page, its story and its deep-link test. Adds machinery-data-access, core-snapshot.ts, the page, the miner with its tooling test and scripts.md row, an e2e spec, two documents and regenerated machinery baselines.",
      "failureBehavior": "Degrades: an invalid stored selection opens the first level; an absent historical optional input directory reads as empty; where no core clone is reachable the verifier records the reproduction untested and judges from the executor's run. The miner refuses before presenting an incomplete snapshot and refuses suspect values, which is refusing to publish bad data rather than refusing the old behaviour.",
      "findings": [
        {
          "criterionId": "criterion:3",
          "kind": "known-issue",
          "reason": "The purpose names a view of what core currently has. Criterion 3 pins --commit bc761ad9 with --tag v1.4.0, and criterion 4's capacity readings belong to that pin. The drift observation's cold-start block compares the launchpad's role skills against comparisonEdition v1.5.1, from which I infer that editions later than v1.4.0 exist. Criterion 2 already requires the miner to read 'the current block's configurable stops' and a synthetic current-pin input, so the miner targets the current format while the shipped snapshot is older. Keeping an older pin can be a sound reproducibility choice, but the subject records no reason for keeping v1.4.0, and the operator would decide what to improve in core from a stale picture.",
          "evidence": null,
          "reopenWhen": "At execution the core clone's latest release tag is later than v1.4.0 and the decisions record neither a re-pin nor the reason for keeping v1.4.0, or the walkthrough's statement of what core has names a mechanism core has since changed."
        },
        {
          "criterionId": "criterion:7",
          "kind": "known-issue",
          "reason": "The purpose says the app's data comes from public mining into its own store, served through its own API. This order commits a mined snapshot and bundles it into the build (criterion 7 greps core-snapshot-v0 in dist); WO-016 adds two more snapshots and two record segments, WO-018 toys.json, and WO-043 seven checkpoints and a map, each with its own checker. The other orders name the store and API as candidate C1, so this is an acknowledged interim, not a contradiction; but every order raises C1's migration cost and none records it, and new core data needs a rebuild to show.",
          "evidence": null,
          "reopenWhen": "A planning pass takes up candidate C1, or a core re-pin or a new segment requires rebuilding and redeploying the app to show new data."
        }
      ]
    },
    {
      "workOrderId": "WO-017",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Unblocks no foundation gate. It is the first consumer of the gate WO-008 closes, the first gated sub-app, and so the test of whether WO-008's permission model is the one later gated sub-apps build on; WO-008's Objective names that decision. It depends on WO-008 (mocked provider, the routePermissions coverage spec, /denied), and the sequence follows D11's placement of authentication before the twin. NoOp in the records: row metrics null; the Cost line records five earlier refutations paid on earlier texts. NoOp leaves the purpose's digital twin unbuilt and WO-008's model unexercised by a gated sub-app. Roles unavailable; role fit not judged.",
      "systemTraps": "Policy resistance: twin:read gating on a page whose data is local-only, in an app with no server, adds a sign-in after every reload because the mock's session dies with the page; the guard works against the operator's own use (finding). Tragedy of the commons: about 45 files; criterion 2 builds five configurations with env priming and set-aside and restore of four files, a recurring gate cost the Cost line does not name (finding). Drift to low performance: refusing any figure about when a stage ran avoids a time proxy. Escalation: criterion 1 enumerates the installed writer's row shapes (dispatchOnly marks, Codex openings, PostToolUse timing entries), tying the exporter to the launchpad's journal format, so each harness change asks for exporter changes. Success to the successful: RxJS variants reuse the app's stack, a fair choice for an Angular reference workspace. Shifting the burden: the operator exports stages by hand and signs in again on each reload. Rule beating: strong privacy assertions over storage, cookies, network and build outputs; no real stage enters evidence. Seeking the wrong goal: ends in the operator deciding whether a variant describes them. The exporter's private journal input is filed under criterion 1.",
      "removalBalance": "No. Removes nothing. Adds the shared twin model, two feature libraries, the stage exporter with npm run twin:export, a local file picker, twin:read with the mock's claim, a menu item, messages, a bundle case and two documents, about 45 files.",
      "failureBehavior": "Degrades within the page: an unparseable or unknown stored value yields the first variant with no flips; a stage failing twin-stage-v0 is listed with its reason; an imported file's events are not persisted, so nothing private survives a reload. Access refuses by design: without a session, or as the denied user, /twin redirects (criterion 6), and under the mock every reload needs a new sign-in. The exporter refuses a destination inside a Git working tree before writing, a refusal that protects private records.",
      "findings": [
        {
          "criterionId": "criterion:6",
          "kind": "known-issue",
          "reason": "The twin's data is a local import and a bundled example; with no server, twin:read shapes presentation only (WO-008's own rule). Under WO-008's mock a reload ends the session, so every reload of /twin costs the operator a sign-in before they reach their own selection (the Objective accepts this). That is a recurring burden on the operator for a guard that protects nothing on this page today; its value is exercising WO-008's model.",
          "evidence": null,
          "reopenWhen": "The walkthrough or an operator direction records re-sign-in on reload as friction, or a provider whose session survives a reload lands and the page's gating is reconsidered."
        },
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "The purpose says the app's data comes from public mining. The twin's stages come from the launchpad's private session journals, through a target-repository exporter run on the operator's machine. The order handles the secrets floor carefully: paths, digests, receipts, denial reasons, advisories and message text are stripped (criterion 1), the destination must lie outside every working tree, and no real stage enters evidence (criterion 10). The purpose sentence does not admit this private local channel, so the twin rests on a data source the stated architecture does not name.",
          "evidence": null,
          "reopenWhen": "The operator's vision or a direction states whether private local exports are an admitted data source for the twin, or the exporter is asked to read journals from any path beyond the operator-selected input."
        },
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "Criterion 2 builds the development, mocked, local, production and configured configurations, priming the environment and setting aside and restoring .env and three generated files, to show that only the bundled example ships. The Cost line names no recurring gate work, so the gate's added time is invisible to the next pass.",
          "evidence": null,
          "reopenWhen": "The target gate at WO-017's candidate declares the five builds and the decisions record no gate time before and after."
        }
      ]
    },
    {
      "workOrderId": "WO-016",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Unblocks no foundation gate. It delivers the purpose's later replay of a recorded order showing its agents with their machinery and what a change to that machinery would have changed. It depends on WO-046 (machinery-data-access, the miner, core-snapshot-v0, the documents) and on WO-017's menu rule. NoOp in the records: row metrics null; the Cost line records five refutations on earlier texts plus the 2026-11-09 receipt. NoOp leaves the operator without a view of how one order's agents handed work on with the machinery of the time. Roles unavailable; role fit not judged.",
      "systemTraps": "Policy resistance: docs/intake is both where the sink saves the operator's ideas and, by the launchpad configuration line, part of the class's disposable output (finding). Tragedy of the commons: about 75 files, 8 to 12 h, about 190 KB of context, and every whole-page baseline regenerated because the menu changes. Drift to low performance: criterion 6's unreadable-value handling (.unreadable, .unreadable.2, refused-write cases) is thorough and normalises no worse baseline. Escalation: the persisted-state edge cases and the sink's origin, host, size and ignore checks show process growth across five earlier refutations. Success to the successful: bundled segments and snapshots repeat WO-046's pattern (see WO-046's criterion 7 finding). Shifting the burden: every idea is created by the operator by hand (no generated cards), which is intended. Rule beating: the fold decides nothing and the caption says so when the beats are unchanged, so an applied idea can meet every criterion while showing no consequence in the use case (finding). Seeking the wrong goal: the operator decides which mechanisms to tune next from a presentation that may not show consequences.",
      "removalBalance": "No. Removes nothing. Adds machinery.ts, the records and replay libraries, a reducer and a copy check with tooling tests, two core snapshots, order-machinery.ts, a route and menu item, the idea sink with npm run idea-sink, an optional ideaSinkUrl, a .gitignore line, a launchpad configuration line, an e2e spec and regenerated whole-page baselines, about 75 files, and extends WO-046's surfaces and withPersistedState.",
      "failureBehavior": "Degrades: an unreadable stored value is kept aside, the shelf renders empty with a line saying so and the strip still renders; a refused copy write leaves the seeded value in place; a failed sink post leaves the idea applied and persisted with one httpFailed; ideaSinkUrl is null in production. Refusals guard boundaries: the sink refuses non-loopback hosts, foreign origins, oversized bodies, linked or outside destinations, and directories that are not Git-ignored or lie under docs/control/.",
      "findings": [
        {
          "criterionId": "criterion:5",
          "kind": "known-issue",
          "reason": "The Objective says every dropped idea is also appended to the repository's ignored intake, yet the Cost line adds 'docs/intake in the class's disposable output' to the launchpad configuration. Other orders cite the profile's section on what close deletes, retains or refuses. An idea the sink writes inside a checkout the launchpad closes is therefore classed disposable, and the sink accepts any Git-ignored directory under the root of the checkout it runs from, order worktrees included. Whether operator-authored ideas survive depends on which checkout the sink ran from, which the supplied text leaves open.",
          "evidence": null,
          "reopenWhen": "A close or cleanup removes a docs/intake file the sink wrote with operator ideas, or the profile's close rules apply disposable outputs to a checkout the operator uses for the sink."
        },
        {
          "criterionId": "criterion:10",
          "kind": "known-issue",
          "reason": "The purpose promises a replay showing what a change to the machinery would have changed. The order makes ideas presentation only: the fold decides nothing (criterion 8), cards claim presentation-only (criterion 4), and the caption says so when the beats are unchanged. Nothing in the supplied text says how removing a gem or a support, narrowing knowledge, setting a rung or replacing prose would move a beat; only an added wait plausibly does. Criterion 10 is met when the verifier states what the applied idea changed, which can truthfully be 'nothing'.",
          "evidence": null,
          "reopenWhen": "The VER walkthrough records that the applied idea left the beats unchanged for every idea kind except a wait, or the operator asks the replay to show a consequence the fold cannot compute."
        }
      ]
    },
    {
      "workOrderId": "WO-018",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Gate: none on the foundation path. The order serves the purpose record's sandbox clause that every new idea lives first as a toy the operator plays with, and its outcome is the operator's pick of the next toy. Within this horizon it is a prerequisite for WO-043, which adds six records to toys.json and the toys scope and runs toys:check over them. It depends on WO-035 for its criterion 6. NoOp cost in the records: null metrics and a stale cost table, and the supplied objective has no Observed gap paragraph. The Cost line records five refutations paid before this pass (receipts 008 to 012) and an authorized amendment (WO-018-D001). Inaction keeps the run's nineteen toys outside the app; no measured cost of that is recorded.",
      "systemTraps": "Policy resistance: toys:check holds the scope's keys and the records to each other in both directions, and each non-null tool id to the catalog, while unresolved tools render as the run's text through null entries. The two rules agree. Tragedy of the commons: toys:check joins check:fixtures, so it is recurring but small; e2e runs at five sizes and baselines are refreshed. Context is about 200 KB plus design files of unknown size. Drift to low performance: none lowered. Escalation: five earlier refutations of the text plus this pass, one new script and one new schema. Success to the successful: nineteen records go onto the bundled catalog path, with a committed message scope, while the purpose's own mining store and API (candidate C1) stays a nonGoal. Each bundled addition deepens what C1 must migrate. Shifting the burden: the design rounds settle without the operator's answer, and graduation goes through a GitHub issue, as the purpose record requires. Rule beating: criterion 3's fallback lets the executor's recorded output stand when the verifier lacks the source at the digest. The tooling test and the comparison against the anchor only partly offset that. Seeking the wrong goal: none; the order serves the operator's next-toy decision directly. Shared observations: the three supplied trap observations (seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor, drift-to-low-performance) and the cost table's other two traps all record worsening [] and reopenCandidate false, and the cost table is stale with null metrics for every judged order.",
      "removalBalance": "No. 'Removes nothing'. It adds a model, a schema, nineteen records, a message scope, a loader chunk, a store with two event groups, two child paths, two pages with their facade, composites and stories, a menu link, a new check script with its test, and about 30 source files.",
      "failureBehavior": "Content degrades to plain text. A tool the catalog lacks renders as the run's text marked not in the catalog, with no link. A toy with a null route shows no route link. Nothing existing changes except the menu and the Tools home's counts. Unstated: what the shelf and the toy page show when the toys chunk or the toys message scope fails to load. No row gives a failure state with retry or rules out raw keys, although the horizon elsewhere treats a missing message as a visible failure (WO-035 criterion 4).",
      "findings": [
        {
          "criterionId": "criterion:3",
          "kind": "known-issue",
          "reason": "Rule-beating exposure: the order's central claim, that the toys are carried in full, can pass without an independent re-run. Where the verifier's host has no copy of the run file at the digest, the executor's recorded command and output stand as the evidence.",
          "evidence": null,
          "reopenWhen": "VER for WO-018 records that fallback, and a later read of the run file at that digest finds a dropped toy or a field that differs from its record."
        },
        {
          "criterionId": "criterion:6",
          "kind": "known-issue",
          "reason": "No failure state is stated for the toys scope or chunk. Every toy string goes through a committed toys scope and the toys are loaded from a lazy chunk, but no row says what the shelf or the toy page shows if either fails to load.",
          "evidence": null,
          "reopenWhen": "An e2e with the toys scope or the toys chunk request failing shows a raw key, the run's English, a blank shelf or an unhandled error instead of a failure with Try again."
        },
        {
          "criterionId": "criterion:9",
          "kind": "known-issue",
          "reason": "Success-to-the-successful drift: the purpose record says the app's data comes from public mining into its own store and is served through its own API. This order adds nineteen bundled records and a committed scope to the bundled path while that store and API (candidate C1) stay a nonGoal, which increases the migration C1 will carry. No supplied vision passage id makes this a contradiction.",
          "evidence": null,
          "reopenWhen": "Candidate C1 is planned and its scope must migrate toys.json and the toys scope (or the bundled catalog works) as separate work."
        }
      ]
    },
    {
      "workOrderId": "WO-043",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Gate: none on the foundation path. The order fills seven work slugs that already exist, with no rows, in workSlugs and in the tool-v1 work enum; gives the commander toy's Art of War placeholders real rows; and gives six mined sources one toy each. The operator's outcome is the next toy to build. Nothing later in the supplied sequence depends on it. It depends on WO-035 (criterion 7) and WO-018 (toys.json, the toys scope and toys:check), and touches WO-044's and WO-045's baselines. NoOp cost in the records: null metrics and a stale cost table. The Observed gap records the base: hand-kept work tables in about eight places; a closed tool-v1 schema that cannot hold a maxim or a checkpoint with no map; and a join that reads only a research run's directory. No cost of waiting is recorded.",
      "systemTraps": "Policy resistance: the order guards duplication instead of removing it. Rather than deriving the work tables from one source, criterion 8 adds a spec that holds the loader, the shelf and the summary to one set, each with its tokens and style. Every table still needs a hand edit for each new work. Tragedy of the commons: two fan-outs of workers run in parallel (mappers, six designers, a critic). Tokens are unknown, worker totals are recorded 'outside acceptance', and the order states no cap. Context is about 250 KB plus the public text. Drift to low performance: none lowered. Escalation: tool-v2 beside tool-v1 is the horizon's second schema-version step after WO-045's concept-study-v2. Per-work chunk-failure isolation arrives as a new behaviour beside WO-035's per-work message-failure isolation. Success to the successful: seven works go into bundled checkpoints while the mining store and app API (C1) remain a nonGoal. Art of War tactics are also typed for a commander scene that is itself a nonGoal. Shifting the burden: no rounds; the verifier's sampled read covers rule 27. Rule beating: strong. Criterion 3 checks each maxim verbatim and rejects a wrong-chapter citation, and criterion 5's per-source check fails a valid id from another work. Criterion 6's provenance rests on worker statements plus the harness journal, or 'unobserved'. Seeking the wrong goal: mostly direct, but the typed tactics serve a scene outside the horizon. Shared observations: the three supplied trap observations (seeking-the-wrong-goal, shifting-the-burden-to-the-intervenor, drift-to-low-performance) and the cost table's other two traps all record worsening [] and reopenCandidate false, and the cost table is stale with null metrics for every judged order.",
      "removalBalance": "No. 'Removes nothing'. It adds a map and its public text, seven checkpoints, a tool-v2 schema beside the unchanged v1, seven works in the loader, shelf, summary and tokens, six toy records with messages, the maxim in the reading, a table-agreement spec and sample-research.mjs, and changes three catalog scripts: about 35 source files plus data. The hand-kept tables listed in the Observed gap are kept and extended, not derived from one source.",
      "failureBehavior": "It degrades, and does so better than the base. Criterion 4 makes one work's chunk failure show that work's alert with Try again in its place on the shelf, while a healthy work's contents, reading and search rows still show; at the base, one failing chunk fails the whole page. The contract refusals (a tool-v1 row with a maxim, a public-work checkpoint holding a map row, a repository map that differs from its checkpoint) are check-time guards, not runtime refusals. The maxim's runtime path depends on WO-035's mechanism, which the order says is unknown until WO-035 merges.",
      "findings": [
        {
          "criterionId": "criterion:8",
          "kind": "known-issue",
          "reason": "A guard is added over duplication instead of removing it. The Observed gap lists about eight hand-kept tables of works. The order edits each of them for seven works and adds a spec that holds them equal, and its Cost line removes nothing. Deriving the tables from the loader or the summary would remove the duplication; a guard only makes it fail loudly.",
          "evidence": null,
          "reopenWhen": "The next order that adds a work edits each of those tables by hand again, or a work added later fails the agreement spec because one table was missed."
        },
        {
          "criterionId": "criterion:7",
          "kind": "known-issue",
          "reason": "The order depends on WO-035 in a way its Cost line does not cover. The maxim is a new visible field, absent from the field list in WO-035's Design, yet criterion 7 needs WO-035's mechanism to serve the maxim's altered text, and the Cost line does not name catalog-messages.ts. The Observed gap's reading.ts work-title lines, re-read at 220a248, also go stale once WO-035 moves work titles into en.json messages.",
          "evidence": null,
          "reopenWhen": "At WO-043's started base, WO-035's derived-field list has no maxim and WO-043's plan adds none, or the plan still edits English work titles in reading.ts."
        },
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "There will be two per-work failure mechanisms, and the Cost line names neither. Criterion 4's first row adds per-work chunk-failure isolation: an alert in place on the shelf, a search that keeps healthy rows with a left-out line, and a retry that loads one work. The Cost line names no store, facade or page change for it. WO-035's criterion 4 already adds a closely matching per-work isolation for message scopes. Two isolation paths for one work can disagree.",
          "evidence": null,
          "reopenWhen": "WO-043's diff changes the catalog store, the tools facade or the catalog page for failure isolation that its Cost line does not name, or the chunk-failure and message-failure paths render different alerts or left-out lines for the same work."
        },
        {
          "criterionId": "criterion:3",
          "kind": "known-issue",
          "reason": "Clean Room floor: the order commits the source text art-of-war-giles-1910.txt, retrieved from Project Gutenberg (ebook 132), beside the map. The translation is public domain, but Project Gutenberg's files carry a license header with trademark terms, and the order does not say whether the committed file keeps or strips them.",
          "evidence": null,
          "reopenWhen": "The committed text file carries Project Gutenberg's license header or trademark text without its terms being met, or carries any material that is not public domain."
        },
        {
          "criterionId": "criterion:6",
          "kind": "known-issue",
          "reason": "Shared compute is uncapped. Two fan-outs run in parallel, tokens are 'unknown until run', and worker totals, the stop comparison and the use count are recorded as process controls outside acceptance. The order states no budget to compare them with.",
          "evidence": null,
          "reopenWhen": "fan-out.md records worker or session totals beyond the dispatch's recorded budget, or a stop comparison shows that a fan-out ran past its planned stop."
        }
      ]
    },
    {
      "workOrderId": "WO-029",
      "verdict": "aligned",
      "criticalPathAndNoOp": "It unblocks no foundation gate and no later order. It is the operator's study side work, extending WO-021's RxJS batch with the landed `marbles` family. The critical-path declaration says the concept-batch pass placed study batches at the front, while the sequence now holds WO-029 to WO-032 last. The sequence is the maintained record of delivery order, so this is not a contradiction. NoOp cost in the records: its cost-table row has metrics null, and only this pass's receipt is paid. Doing nothing leaves twenty RxJS studies instead of forty, and the operator chooses which pipeline habit to change without them.",
      "systemTraps": "Policy resistance: none; no new family, page or design round. Commons: about 40 files, about 180 KB, and a parallel author fan-out with totals outside acceptance. Drift: rule 27's quality sample and criterion 4's check that each 'where this app uses it' entry exists at the base raise the bar. Escalation: none; no command. Success to the successful: it reuses the landed family by design. Burden: no recurring rescue and no design round to wait on. Rule beating: every record carries a spec-backed executable unless it is marked illustrative with a recorded reason, so the count cannot pass on prose alone. Wrong goal: the decision is a habit change in the app's own pipelines. The first-verification record shows that WO-021, the first RxJS batch, failed its first verification, which argues for the quality sample, not against the order. Observed traps show no worsening and no reopen candidate. Process cost is unknown, not failed. No vision passage was supplied, so no contradiction can be cited.",
      "removalBalance": "No. The Cost line says 'Removes nothing', against twenty records and twenty executable modules with specs, plus registry, inventory, count and baseline updates. It is a content addition with no process addition, and no removal is owed.",
      "failureBehavior": "It degrades. The records ride the work's lazy chunk and existing studies are untouched. A record that cannot run is marked illustrative with its reason, so the page does not fail. The study check refuses an incomplete record at the gate.",
      "findings": []
    },
    {
      "workOrderId": "WO-030",
      "verdict": "aligned",
      "criticalPathAndNoOp": "It unblocks no foundation gate and no later order. It extends WO-022's Enterprise Integration Patterns batch with the landed `flow` family, as the operator's study side work, and the sequence holds it near the end. NoOp cost in the records: its cost-table row has metrics null, and only this pass's receipt is paid. Doing nothing leaves twenty EIP studies instead of forty, and the next pattern for the machinery view or a toy is chosen without them.",
      "systemTraps": "Policy resistance: none. There is no new family, page or design round, and the flows reuse `flowFromMarbles`. Commons: about 40 files, about 180 KB, and a parallel author fan-out with totals outside acceptance. Drift: rule 27's sample and criterion 4's reading critic raise the bar; the critic must judge that each state message reads with its node name as a sentence, not as a second label. Escalation: none. Success to the successful: it reuses the landed family by design. Burden: no recurring rescue. Rule beating: only the eight records the Design names as stream transformations must carry a marble spec. The Design is not in the subject, so which eight cannot be checked here, but a substitution is held to the same rule and every null carries a reason. Wrong goal: the analogy check keeps platform comparisons stated as analogies, serving the operator's choice of what to show next. Observed traps show no worsening and no reopen candidate. Process cost is unknown, not failed. No vision passage was supplied, so no contradiction can be cited.",
      "removalBalance": "No. The Cost line says 'Removes nothing', against twenty records, flow models and executable modules for the transforming patterns, plus registry, inventory, count and baseline updates. It is a content addition with no process addition, and no removal is owed.",
      "failureBehavior": "It degrades. The records ride a lazy chunk and existing studies are untouched. A record for a pattern that transforms no stream carries `executable: null` with its reason and renders its flow without a pipeline. The study check refuses an incomplete record at the gate.",
      "findings": []
    },
    {
      "workOrderId": "WO-031",
      "verdict": "aligned",
      "criticalPathAndNoOp": "It unblocks no foundation gate and no later order. It extends WO-023's Patterns of Enterprise Application Architecture batch with the landed `states` family, as study side work; WO-023 is closed within the cost table's window. NoOp cost in the records: its cost-table row has metrics null, and only this pass's receipt is paid. Doing nothing leaves twenty PoEAA studies instead of forty, and `events-and-state.md` silent on which further patterns the stores embody.",
      "systemTraps": "Policy resistance: none. WO-023's twenty keep their own exceptions and are not judged again. Commons: about 40 files, about 190 KB, and a parallel fan-out outside acceptance. Drift: criterion 4 raises accuracy, since the critic must confirm each embodiment sentence against a file at the base or record that the app does not embody the pattern. Escalation: none; one paragraph in an existing document. Success to the successful: reuse by design. Burden: no recurring rescue. Rule beating: every record except three named structural ones needs a spec-driven model. Criterion 7 checks the document paragraph only for presence and links, but its content rests on the embodiments criterion 4 confirms. Wrong goal: the decision (which pattern to make explicit or show a colleague) serves the reference-workspace outcome. Observed traps show no worsening and no reopen candidate. Process cost is unknown, not failed. No vision passage was supplied, so no contradiction can be cited.",
      "removalBalance": "No. The Cost line says 'Removes nothing', against twenty records with executable models and specs and one extended paragraph. No removal is owed.",
      "failureBehavior": "It degrades as the other study batches do. The records ride a lazy chunk and existing studies are untouched. The three structural records carry `executable: null` with their reasons. Any refusal belongs to the gate, not the page.",
      "findings": []
    },
    {
      "workOrderId": "WO-032",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Unblocks no foundation gate; research-track side work. NoOp in the records: row metrics null. NoOp leaves 563 Godel, Escher, Bach rows and 627 Team Topologies rows unstudied (counts read 2026-11-30). The critical-path declaration says the concept-batch pass places the operator's study batches at the front as side work, but the supplied sequence lists WO-029 to WO-032 last, after every product order (finding). Roles unavailable; role fit not judged.",
      "systemTraps": "Policy resistance: the order's contract is the study record and rules as main leaves them after WO-024 merges, but WO-040, WO-045 (concept-study-v2) and WO-035 (refuses titles maps) change that contract before it runs (finding). Tragedy of the commons: parallel author and critic fan-outs, 4 to 8 h, about 180 KB for the executor, tokens recorded per worker. Drift to low performance: a rule-27 sample of at least five of twenty read whole, a review record and link checks; no lower standard is normalised. Escalation: low; no page, family, route or round. Success to the successful: uses the landed relations family. Shifting the burden: none. Rule beating: low; analogies stated as analogies, no quotation of either book and no characterisation of the operator, unreachable or unsupported references excluded. Seeking the wrong goal: a count of studies is not the outcome, but the operator's decision (which concept to put on the machinery view or a toy) ties it to use.",
      "removalBalance": "No. Removes nothing. Adds twenty records, the executable models and specs they name, twenty summary rows, registry entries, inventory test and e2e count updates, regenerated catalog baselines, two coverage rows and one e2e case, about 30 files plus twenty records.",
      "failureBehavior": "Degrades: the records ride the works' lazy chunks; a record with executable or visual null states why in the decisions; one substitution per work from the Design's next rows is allowed. Checkers refuse incomplete records, which refuses bad data, not the old behaviour.",
      "findings": [
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "Two supplied planning surfaces disagree about where this batch sits. The critical-path declaration says the concept-batch pass places the operator's study batches at the front as side work; the sequence, which the declaration calls the maintained record of delivery order, lists WO-029, WO-030, WO-031 and WO-032 last, behind eleven orders. Either the declaration's summary is stale or the sequence departed from the recorded placement without saying so; the operator's session in criterion 1 waits on the whole horizon either way.",
          "evidence": null,
          "reopenWhen": "The sequence's record cites no decision moving the study batches from the front, or the operator asks for a study batch before the product orders."
        },
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "The observed gap is dated 2026-11-04 with WO-024's merge read on 2026-11-30, and its context is the study contract as main leaves it after WO-024. Before it runs, WO-040 reshapes study presentations, WO-045 adds concept-study-v2 and dual-version checking, WO-035 removes the titles maps and makes checkStudyMessages refuse one, and WO-043 changes the e2e totals and baselines. Authors working from WO-024's worked examples, which predate the titles removal, would write catalogs the post-WO-035 checker refuses; criterion 2 would catch it, at the cost of rework inside a parallel fan-out.",
          "evidence": null,
          "reopenWhen": "At WO-032's start the study checker refuses a record or catalog built to WO-024's worked example, or the observed gap's row counts differ at the integrated base."
        }
      ]
    }
  ],
  "planVerdict": "aligned-with-findings",
  "holdReasons": []
}
```

## Addressed holds

```json
[]
```

## Dispositions carried from earlier receipts

```json
[]
```

Only evidence-backed misalignment holds. Criterion-text-bound dispositions in the planning control log settle findings without another judgment; known issues name reopening observations. This receipt and all historical receipts remain immutable.

Receipt hash: `sha256:0933836009587a02ca12454199d005e565a78d59350a5f71c6e56787a58cb76b`.
