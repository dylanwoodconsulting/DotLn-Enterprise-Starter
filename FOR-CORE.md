# For core

What this instance has learned that DotLn core should hear: what the kit
itself got wrong or made hard here. Each order's final review appends an entry
when it found anything during that order; each planning pass reads this file
at entry, appends its own entries and sets `answered` on those a release this
instance has taken answered. Nothing here leaves the instance on its own: the
operator paraphrases the entries they choose to a core planning pass, or sends
them.

An entry is appended, never rewritten; only its `answered` field changes, once.
Write it in generic words that name no private host, gateway, account,
repository or internal service: the local-terms and private-path screens judge
this file as they judge every document, and `node scripts/docs-check.mjs`
judges each entry's fields.

Every second-level heading below this text is an entry: the date, the order or
planning pass it came from, and one line. Directly under it is a `json` block
of three fields, then plain prose: what the kit did, what was expected, the
command and the message it printed, and the route used meanwhile.

- `kit`: the kit version the instance ran, `"vX.Y.Z"` as `UPSTREAM.md` names
  it.
- `stopsNextOrder`: `true` when it stops this instance's next order and no
  working route exists here, otherwise `false`.
- `answered`: `null`, or the version `"vX.Y.Z"` of the taken release that
  answered it.

For example:

````markdown
## 2026-11-09 — WO-002 — the update preview refused a path the kit had written

```json
{ "kit": "v0.123.0", "stopsNextOrder": false, "answered": null }
```

What the kit did, what was expected, the command and its message, and the
route used meanwhile.
````

## 2026-11-14 — planning pass standard-pass-v1-0-0 — an update's merge that takes the starter's harness manifest leaves the emit refusing the instance's Codex surfaces

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": "v1.0.1" }
```

On the update branch for v1.0.0 Git stopped on a conflict in
`.claude/harness-manifest.json`, which the starter and this instance had
both written. The preview had planned that file as `re-emitted`, and the
kit guide's update section says such a file is replaced and the closing
emit writes it again, so the conflict was resolved to the starter's side.
`node scripts/harness.mjs emit` then refused with `unowned Codex output
refuses replacement: .codex/config.toml`. The starter's manifest is a
Claude-only bundle's and lists no Codex surface as installed; this
instance has Codex on, by its own attestations, and the Codex surfaces
were still in the tree because the merge base holds none for the merge to
remove. Expected: the update steps say which side a Git merge keeps for
the generated manifest when the instance has a host the starter lacks, or
the emit on an update branch reads ownership from the manifest `main`
holds. Route used: `git checkout main -- .claude/harness-manifest.json`
before the emit, which then wrote 37 surfaces; `harness check` and
`launchpad verify` pass.

## 2026-11-14 — planning pass standard-pass-v1-0-0 — the new Markdown reader gives four register rows a new key and leaves their dispositions on rows that read missing

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": "v1.2.0" }
```

After the update `npm run sync` collected the follow-up register's
candidates again through v1.0.0's Markdown reader. Four candidate rows
whose bold title holds an asterisk (a starred name, a glob pattern, a bold
field name inside a code span) were read with a longer title than the
earlier line reader gave them, and a row's key is derived from that text.
The four existing rows, each settled or allocated by an earlier pass,
turned `needs-review` with their source missing, and four new rows with
the same text appeared untriaged; `npm run plan -- start` reported them as
`needs-review: 4` and `untriaged: 4` and printed no other message.
Expected: a release that changes the text a key is derived from carries
each row's dispositions to its new key, or says in its Read before
upgrading that rows may need carrying. Route used: the pass disposed each
old row as a duplicate of the row that now holds its text and wrote the
earlier disposition onto the new one by hand.

## 2026-11-14 — planning pass standard-pass-v1-0-0 — the executor's root names a flag for the run after a failed run that the target gate refuses

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": null }
```

Read in the kit's text and code by this pass; no order here has met it yet,
and every order this instance has queued is a target order. The executor's
root and product 07 say that after a failed complete run the executor
starts a fresh one with `--keep-going`, so that one run names every suite
that still fails. A target order's complete run is `node
scripts/target-gate.mjs WO-NNN --review`, and that command admits `--review`
and nothing else: any other argument prints `usage: target-gate WO-NNN
[--review]` and exits 1. The target gate already runs every declared
command whatever failed before it, so the flag has nothing to add there.
Expected: the role text says the flag belongs to the kit's own runner, or
the target gate takes it and ignores it. Route used: this instance's
repository profile now says that the target gate takes no other argument
and that the run after a failed run is the same command.

## 2026-11-14 — planning pass standard-pass-v1-0-0 — the review helper refuses a criteria report whose Items table follows one sentence, as a report with no Items table

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": "v1.11.0" }
```

A criteria recheck of the planning subject, launched through `npm run
worker -- review` with the dispatch capture, the second round and the first
round's report to recheck, returned no finding and confirmed both earlier
fixes after 0 h 9 min. Its report holds an Items section whose table answers
both parts of the dispatch, with one sentence between the section's heading
and the table. The helper refused the report as one that has no Items
table and recorded no report for the round. The table reader takes only the
block directly after the heading (`tableUnder` in
`scripts/lib/review-worker.mjs`), so a lead-in sentence reads as no table.
The refused text was kept in the lane, as this release promises, so the
judgment was not lost; the round's record was. Expected: the reader takes
the first table of the section, or the refusal says that text stands
between the heading and the table; and a report refused for its form can be
restated by the worker the helper launched, as a session's own worker can.
Route used: the pass records the round as returned and refused, names the
kept file, and did not pay for the launch again.

## 2026-11-14 — planning pass standard-pass-v1-0-0 — a core-only suite run alone in an instance fails on an assertion and says nowhere that it is core's

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": null }
```

A review worker the helper launched chose `scripts/test-lineage.mjs` for
its one bounded probe of the regenerated lineage index. Its sandbox stopped
the wrapper before the runner started, so the planner ran the same command:
`node scripts/harness.mjs bounded -- node --test --test-name-pattern
'^current index matches independently counted lead statuses and stays
outside the product gate$' scripts/test-lineage.mjs`. It exited 1 with
`ERR_ASSERTION` from a `strictEqual` over the index's line of links, which
the test renders with links to two lineage documents core has and this
instance does not. The test runner lists the file as `core-only: core idea
ledger` and keeps it out of an instance's gates, and the instance's own
check, `node scripts/lineage.mjs index --check`, passes. Nothing in the
file, its failure or a review brief says the suite cannot pass here, so a
worker whose sandbox lets the run start would hold a failing test against
a change that did not cause it. Expected: a core-only suite run in an
instance skips and gives its reason, or the review brief names the suites
an instance's gates run. Route used: the pass read the runner's entry for
the file and records the probe as one that cannot pass in an instance.

## 2026-11-15 — WO-036 — a verdict its verifier withdraws has no ordinary route to a later verification

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": null }
```

A verifier filed a failing report that rested on one reading of a criterion,
then judged the reading wrong at the operator's direction. The correction
rule asks for a later report and never an edit of the filed one, but the
failed verdict had put the order in `needs-fix`, where the verify dispatch is
not legal: the order's decision record says the ordinary command requires
`ready-to-verify`, and it keeps no copy of the message printed. Expected: a
route by which the role that filed a verdict can file a superseding
verification of the same target tree when the judgment was wrong and the
product was not, without a repair completion being invented to reach the
phase. The route used was `operator override:`, with one override record
naming the single check it bypassed and the later report allocated under it.

## 2026-11-15 — WO-036 — the draft form of the target publish is refused once final review is dispatched

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": null }
```

The passing verification above was recorded by a session that published
nothing, so the order reached final review with no draft pull request, and
this instance's orders make the draft's workflow runs and review threads a
final-review duty. `node scripts/worktree.mjs publish WO-036
--target-worktree --draft --branch <type>/<slug> --title <title> --body-file
<path>`, run by the final reviewer before recording a result, printed `error:
target publish refused: the draft form is legal at verified with a passing
verification; WO-036 is final-review`. Expected: the draft form admitted in
`final-review` until the result is recorded, so a reviewer who finds none can
open it, read what it draws and then publish over it. The route used: the
review recorded that no draft existed, judged on its own gates and published
the pull request ready, where the workflows run before the operator merges.

## 2026-11-15 — WO-036 — the document gate's formatting task ran out of its fixed thirty seconds on a busy host

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": "v1.3.0" }
```

A verification's `npm run test:docs` failed twice at its formatting task,
which `scripts/test-runner.mjs` gives `timeoutMs: 30000`, and skipped the
fourteen suites after it, so the order's document-gate criterion was judged
unmet on a tree whose formatting was clean. The session had served a
production build and driven a browser just before. The same check run alone
took 11.9 seconds and passed, and the whole gate passed once nothing else of
the session was running. Expected: a formatting task that times out reports
a timeout under load and how to run it again, or takes its deadline from the
host, and is not read as a failed formatting prerequisite. The route used:
the gate was run again with the host quiet.

## 2026-11-15 — WO-036 — a command the host guard stops at its memory budget ends with exit 1 and prints nothing

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": null }
```

Outside the bounded wrapper the host guard gives a session's command three
gibibytes. Twelve of an executor's commands in a target worktree were
stopped there (the incident log's failure kind `memory-budget`), eleven of
them one project's unit tests at their configured worker count, and each
ended with exit 1 and no output, so several were rerun before the incident
log was read. The guard also refuses the bounded wrapper in a target
worktree, so the wrapper's larger budget was not to be had there. Expected:
the stopped command's output names the guard, the budget and the footprint
it measured. The route used: the tests ran at one worker outside the gate
and at their configured count inside the registered target gate, which has
its own budget for each command.

## 2026-11-15 — WO-036 — recording a target order's review without naming the target binds the launchpad as the tree reviewed

```json
{ "kit": "v1.0.0", "stopsNextOrder": false, "answered": null }
```

`npm run worker -- record` for an order whose header names a registered
repository, run without `--target <id>`, filed six review reports whose
receipts name the launchpad's working tree as the tree reviewed, with no
refusal and no advisory. It came to light only when a later round's `--since
<tree>` named a tree the bound checkout did not hold and was refused.
Expected: the recorder takes the order's registered target by default, or
refuses a target order's record that names none. The route used: the later
rounds were recorded with `--target`, and the earlier receipts' identity is
corrected in the order's decisions, the report bytes left as filed.

## 2026-11-19 — WO-037 — the final reviewer's briefing says a defect in the order's surfaces is repaired in the order, where the execution guide says a reviewer never writes a behavioral fix it certifies

```json
{ "kit": "v1.4.0", "stopsNextOrder": false, "answered": "v1.12.0" }
```

At `resume: final review` the briefing told the reviewer that a repairable
defect within the order's declared surfaces is repaired in the order through
Adjacent Repair, and the reviewer role text says to fix a met defect within
the Boy Scout bound or board it. Product 07's §Independent workflows and
integration says a reviewer never writes a behavioral fix and certifies it,
and §Verification review and attack routes a defect that breaks no criterion
to a follow-up. Read together, the briefing reads as a duty the reviewer
cannot discharge without breaking the guide's rule. Expected: the reviewer's
briefing says which rule binds the final reviewer. For example, a follow-up
in the declared surfaces stays boarded unless its fix is non-behavioral
cleanup, and a behavioral repair returns through `resume: fix` with fresh
verification. The route used: the reviewer wrote a small behavioral repair
in the order's surfaces with a regression case and withdrew it before
relying on any gate row. The verified tree stood, and the defect stayed a
follow-up with the repair's approach recorded on its decision.

## 2026-12-01 — WO-047 — the follow-up procedure a reviewer is told to read before recording a disposition is not carried, and the command prints no request shape

```json
{ "kit": "v1.5.1", "stopsNextOrder": false, "answered": "v1.9.1" }
```

The final review repaired a boarded defect and had to settle its register
row. Product 07's §Retained planning follow-ups says to read the follow-up
procedure when recording a choice and links `docs/planning/followups.md`,
which an exported instance does not carry; `UPSTREAM.md` lists the page as
referenced and not carried. `npm run plan -- followups --help` printed the
usage, which names `--apply <request.json or batch.json>` and no field of
the request, and the source's refusal of a wrong shape reads `stale
register revision or request shape`, naming no field either. Expected: the
usage line or the refusal names the seven fields of a request
(`expectedRevision`, `id`, `sourceRevision`, `status`, `reason`,
`reopenWhen`, `targets`), the statuses and the rule that a decision's
`reopens` object adds a source revision the request must name, or the
export carries the procedure page. Route used: the reviewer read the shape
in `scripts/lib/planning-followups.mjs`, wrote the request under the
ignored control directory and applied it, and the row settled on the first
try.

## 2026-12-13 — planning pass standard-pass-v1-13-2-lives-of-their-own — the host scratchpad grant builds a path the host no longer prints

```json
{ "kit": "v1.13.2", "stopsNextOrder": false, "answered": null }
```

The planner's role text grants writes to the scratchpad Claude Code prints
for the session. Under Claude Code 2.1.346 the session printed a scratchpad
of the form `<tmp>/claude-<uid>/s/<number>/scratchpad`, and a shell
redirect into it was refused: `DOTLN_HARNESS_REFUSED: outside-project write
to <the printed scratchpad> lacks an equipped outside-write grant for role
planner (WO-144)`. The kit builds the granted path from the transcript's
location as `<tmp>/claude-<uid>/<project key>/<session id>/scratchpad`
(`claudeHostScratchpad` in the skeleton's `harness-host.js`), which is the
form an earlier host printed. Expected: the grant admits the scratchpad
this host prints, or the role text names the DotLn session scratch alone.
Route used: the DotLn scratch path the role dispatch prints, which the
grant admits; nothing was lost.

## 2026-12-13 — planning pass standard-pass-v1-13-2-lives-of-their-own — how work runs says every open order has a line in the marked list and a standing, and the index and the sequence give an instance no way to say either for a second workstream

```json
{ "kit": "v1.13.2", "stopsNextOrder": false, "answered": "v1.15.0" }
```

`docs/product/14-how-work-runs.md` §4 says the queue is the marked list in
the sequence, that every open order has one line in it and one standing,
and that where another document says otherwise that page stands. This
instance has a second workstream whose four open orders run apart from the
road on the owner's recorded direction. The generated index's own rule,
printed on `docs/work-orders/README.md` by `scripts/work-orders.mjs`, reads
"Separate workstream members have their place in the grouping; other open
orders need a sequence entry", and `npm run work-orders -- index --check`
passes with those four outside the marked list. The sequence's format has
lane pairs and a serial tail and no field for a standing, and no order
header carries one. The page also names thirty-six of core's own orders by
number, one of them with a pointer, in a repository whose own orders are
numbered from one. Expected: the page says which of its rules an instance's passes apply
and how a second workstream's members are placed, or the sequence carries a
standing a program reads. Route used: the pass document states each open
order's standing in prose, keeps the four in their workstream's grouping,
and cites the owner's direction as the word section 4 leaves to the owner.

## 2026-12-13 — planning pass standard-pass-v1-13-2-lives-of-their-own — the long-paragraph list counts an order's header fields and a workstream's marked block as paragraphs

```json
{ "kit": "v1.13.2", "stopsNextOrder": false, "answered": null }
```

`node scripts/docs-check.mjs` lists each paragraph over 120 words that a
branch adds or changes in a standing document, for the stage at hand to
read and to rewrite where it is hard to follow. On this pass's branch it
listed 114 at the pass's end. Fifteen were the header of
a work order: the fields from `**Model:**` down to the Objective stand on
consecutive lines, as the order template writes them, so the parser reads
them as one paragraph of 465 to 1,312 words, and a pass that changes one
field is told the whole header is a long paragraph. One was the line a
workstream keeps between its `dotln-workstream` markers, which is JSON on
one line and was counted as 572 words. Neither can be written shorter: one
is the template's form and the other a program's input. Expected: the list
leaves out a marked block and a run of header fields, or counts each field
as a paragraph of its own, so that every line it prints is prose a writer
can act on. Route used: the pass read the list, split the paragraphs that
held several subjects, and said in its document which of the lines are
structure.

## 2026-12-13 — planning pass standard-pass-v1-13-2-lives-of-their-own — a criterion's text ends at its first blank line, and nothing a planner reads says so

```json
{ "kit": "v1.13.2", "stopsNextOrder": false, "answered": null }
```

The lifecycle reads a criterion as its list item up to the first blank
line: `declaredCriteria` in `scripts/lib/handoff-ledger.mjs` calls a later
paragraph or list under it commentary, and the hash a defect record binds
covers the first block alone. The planning section of the execution guide,
the page on how work runs and the planner's role text do not state it, and
no check reads an order for it. The document check, meanwhile, lists a
criterion over 120 words as a long paragraph to rewrite. This pass answered
that list by splitting fifteen criteria of eight open orders into
paragraphs, which moved required checks out of the text the lifecycle
binds. `npm run work-orders -- index --check` and
`node scripts/docs-check.mjs` passed over the split orders, and a review
worker found it by reading the reader. Expected: the planning text says
where a criterion's text ends and what may follow it, such as a control,
and the index check advises when an open order's criterion holds a later
paragraph. Route used: the pass put each later paragraph back inside its
criterion as a row directly under the first paragraph, with no blank line
between, and kept each control after one.

## 2026-12-13 — planning pass standard-pass-v1-13-2-lives-of-their-own — the refuter's subject lists a separate track's orders after the sequence with nothing to tell them apart

```json
{ "kit": "v1.13.2", "stopsNextOrder": false, "answered": null }
```

The subject `npm run plan -- refute` builds takes the sequence and then the
open members of each workstream whose block says `"track": "separate"`, and
gives all of them in one `sequence` list whose entries hold an order's
identifier, its title and its criterion identifiers. Nothing in an entry or
beside the list says which orders the operator placed in the sequence and
which stand on a separate track; the subject a receipt stores records it
under `separateTrack`, and the prompt the worker reads does not. This
instance's four research orders are such members. The refuter read them
as the last four of fifteen, behind every product order, set that against
the critical-path text and recorded a known issue on one of them for a
placement the instance does not have.
Expected: the subject marks an entry that comes from a separate track, or
gives those members in a list of their own under the workstream's
identifier, and the prompt says the sequence orders only the entries the
operator listed. Route used: the pass document says of that known issue
that the four orders stand on the research workstream's separate track.

## 2026-12-14 — WO-048 — a verifier wrapped the draft publish in a directory change and a pipe, the host refused it without naming the allowed spelling, and the session asked the operator for a push the kit already allows

```json
{ "kit": "v1.13.2", "stopsNextOrder": false, "answered": null }
```

A target order's verification ends with the draft: the session that records
the pass runs `node scripts/worktree.mjs publish <order> --target-worktree
--draft …` from the launchpad root. The emitted Claude settings allow that
command in exactly that spelling, so the host admits it before its auto-mode
check. The verifying session prefixed the command with `cd <launchpad> &&` and
piped it to `tail`. No allow rule matches a wrapped command, the host's
auto-mode check judged it by itself and refused it as an unsanctioned outward
action, and its message named neither the allow rule nor the spelling that
would have passed. The session read the refusal as a missing authorization,
recorded the draft as blocked and asked the operator to approve the push. The
operator called that a critical error. The same command without the prefix and
the pipe ran in under seven seconds. Expected: the verifier's role text and
the draft step of the publish route say that the session opens the draft
without asking and runs the helper exactly as spelled, with no directory
change, pipe or redirect, and a publish helper wrapped that way is stopped by
the kit's own hook with the allowed spelling named, before the host judges
it. Route used: the operator corrected the session, the helper ran in its
spelling, and the instance's operator record now states the rule for every
role, which is the one place an instance can put it, because the role texts
are kit files.

## 2026-12-14 — WO-048 — the final-review briefing offers the waiver and defect routes for a criterion the executor left to the verifier and the verification then met

```json
{ "kit": "v1.13.2", "stopsNextOrder": false, "answered": null }
```

The order's first criterion is met by a use session that the house rules give
to the verifier, so the executor recorded it unmet at handoff, as its role
text says. The verification performed the session and judged the criterion
met, and the status projection reads `1 met by VER-001 (executor: unmet at
handoff, ordinal 2)`. The briefing the hook delivered at `resume: final
review` still opened its criteria paragraph with `The executor recorded
criterion 1 unmet`, listed the defect, waiver, amendment and re-cut routes
with their commands, and ended `Without a route the criterion is judged as it
stands`. `unmetBriefing` in `scripts/resume.mjs` leaves out a criterion the
record waives or records defective and keeps one that a later passing
verification met. Expected: the paragraph is left out for such a criterion,
or says which verification met it, as the status line does. Route used: the
reviewer read the status line and the verification's judgment and judged the
criterion on its own session.

## 2026-12-14 — planning pass standard-pass-v1-14-0-a-camp-that-holds — the refutation prompt is rendered over a stale cost table with no word to the parent, and a refresh after the receipt ends the receipt's standing

```json
{ "kit": "v1.14.0", "stopsNextOrder": false, "answered": null }
```

The execution guide has a planning pass refresh the planning cost table after
its subject revision with `npm run meta -- --plan-cost`. This pass committed
its subject and ran `npm run plan -- refute` without that refresh. The command
rendered the prompt and printed the parent's steps, which name the worker's
launch and the receipt and say nothing of the table. Inside the prompt the
goal review's `costEvidenceStatus` was `stale`, a word only the refuter reads.
The refuter judged against a table one closed order behind, with no row for
the order the pass had filed, and recorded that as a known issue.

The miss cannot be repaired afterwards. With the receipt filed,
`npm run meta -- --plan-cost` followed by `npm run plan -- check` printed
`planning pass needs a receipt matching the current subject: observed evidence
or goal standard changed`, because the refreshed rows are new evidence. A pass
that forgets the refresh therefore chooses between a second judgment and a
stale table on `main`.

Expected: `plan refute`, which already computes the table's status for the
prompt, tells the parent when it is stale and names the refresh command before
the prompt is used; or `plan check`, asked before a receipt exists, names it.
Route used: the refreshed table was discarded, the committed one stands until
the next pass refreshes it, and the pass document records the miss.

## 2026-12-15 — WO-049 — the records step moves an order's records out of the instance and says nothing of the links it leaves pointing at them

```json
{ "kit": "v1.14.0", "stopsNextOrder": false, "answered": null }
```

For a target order whose registration files its records in the target,
`target-records` commits the order's decisions, verification and final review
there and removes them from the instance. Its closing line names the indexes
to refresh and the removals to commit: `Run npm run meta and npm run plan --
followups --sync to refresh moved-decision indexes, then commit the instance's
control segment, indexes and record removals before publishing both branches.`
The generated pages follow from those commands. The hand-written ones do not.
The order's remaining evidence, the standing documents the order changed and
the stored body of the records pull request still linked the removed files,
and `node scripts/docs-check.mjs` then reported each as `missing file` under
the docs-links stop: nineteen lines for this order. The move map in
`docs/control/document-moves.json` resolves a path moved inside the repository
and has no form for one filed in a target, although the decisions index
already prints such a record's place.

Expected: the step's closing line names the links it left, or the document
check resolves a link to a record that the control log says was filed in a
target. Route used: the reviewer ran the document check after the step,
rewrote the links in the standing documents and the pull-request body to the
filed copies at the records commit, and declared the nine links the order's
evidence keeps as historical exceptions in `docs/control/doc-baseline.json`
by hand, as the reviews of two earlier target orders had.

## 2026-12-22 — planning pass standard-pass-v1-18-1-a-living-soldier — plan start writes a pass document whose headings are not the parts the page of forms gives a planning pass

```json
{ "kit": "v1.18.1", "stopsNextOrder": false, "answered": null }
```

`npm run plan -- start <slug>` wrote the pass's document with eleven
headings: Dispatch and capture, Readings, Orders filed and amended, Register,
Red tags, NoOps, Sequence, Write-backs, Rules recorded, Process cost and
Validation (`planningSkeleton` in `scripts/lib/planning-document.mjs`). The
execution guide's paragraph on that command lists the same headings and says
to fill those sections. The page of forms the same release carries,
`docs/product/15-what-each-document-says.md`, gives a planning pass eight
parts in order (Answer, Readings, Earlier fixes, Orders, Declined, Red tags,
Rules recorded, and Validation and cost) and says a writer fills in the parts
and adds none. Three of the form's parts have no heading in the skeleton, and
five of the skeleton's headings are no part of the form. The command printed
nothing about it. A case of `scripts/test-plan-refutation.mjs` pins the
skeleton's eleven headings, and nothing compares them with the form.

Expected: the skeleton writes the form's parts, with the two marked blocks
under Red tags and Rules recorded, and the guide's paragraph names the form.
Route used: the pass replaced the skeleton's headings with the form's eight
parts by hand and kept the two marked blocks.

## 2026-12-22 — planning pass standard-pass-v1-18-1-a-living-soldier — the rule on reading the operator's analogies stands where a planning pass is not told to look

```json
{ "kit": "v1.18.1", "stopsNextOrder": false, "answered": null }
```

The execution guide says that an operator's situations and analogies are read
for the shape of the experience they pass on, and that a reference's
incidental details are not imported. The paragraph stands in
`docs/product/07-execution-guide.md` under Operator-opened ideation mode. The
planner's root names that section only for an `ideation:` entry, and neither
the root's own text nor the section on a planning pass carries the rule.

In this instance a `planning:` session was given a film as an analogy, never
loaded the paragraph (its transcript holds no line of it), and filed an order
whose page, address, opening and required test were the film's furniture. Three
reviews of that draft found fifty-eight things to correct and none questioned
the reading, because their briefs carry the plan and its records and not this
rule.

Expected: the rule is in the text every planning session reads, and the brief
of the review that is given the operator's messages asks whether the plan
answers the experience in them. Route used: the instance's operator record now
carries the rule under how the operator directs a session, and the pass was
planned again from the operator's dated words.
