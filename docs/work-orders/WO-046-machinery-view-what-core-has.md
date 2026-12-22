# WO-046 — The machinery view of what DotLn core has: its mechanisms, roles, hosts and installed surfaces at a pinned core commit, read by level, followed by relation, with the gaps core's own data shows

**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer xhigh.
**Track:** delivery
**Release classification:** none; a target order records no launchpad release.
**Repository:** dotln-angular @ 6eef542987ab2183817baba329a64373cb61b157
**Target release classification:** minor
**Target release notes:** reviewed
**Cost:** adds `libs/features/machinery-data-access`, `core-snapshot.ts` in
`libs/shared/models`, the page replacing WO-013's arriving page, the miner
`tools/scripts/core-snapshot.mjs` with its tooling test and `scripts.md`
row, `apps/dotln-e2e/src/machinery.spec.ts` and two documents; no runtime
dependency; removes the arriving page, its story and its deep-link test;
regenerates the `machinery-*.png` baselines. The miner's inputs sum to
1,109,768 bytes across 44 files at the pin (the pass records the
`git ls-tree` inputs, including one copy of the seven role skills). Source files, wall-clock, context bytes and
tokens: unknown until run. Commands added: none. Steps: 16. Re-mints: none.
Refutations paid: the 2026-11-09 and 2026-11-14 passes' receipts.
**Nomination provenance:** the operator's direction to the 2026-11-09 pass
(journal row 2026-11-10T02:23:06Z, digest `db38861f…`), paraphrased: the
machinery view looks into what DotLn core has now, so the operator can
improve core and find its gaps: what exists, in what capacity, in what
organization and with what relations, no more and no less.
Planner-synthesized by that pass
([planning document](../planning/passes/standard-pass-v0-122-1-open-orders-rejudged-2026-11-09.md)
D12). Opaque identifier, not a priority. Amended by the 2026-11-14 pass
([planning document](../planning/passes/standard-pass-v1-0-0-2026-11-14.md)
D7): the pin moved from core's v0.122.1 to its v1.0.0, and every fact the
Observed gap, the Design and the criteria state about core was read again
there; the reading rule and criterion 4's named capacities are unchanged.
The [v1.4.0 planning pass](../planning/passes/standard-pass-v1-4-0-2026-11-19.md#the-machinery-view) records the input inventory and capacity checks at the pin.
Amended by the 2026-12-13 pass
([planning document](../planning/passes/standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md)):
the design rounds take the record-based criterion (WO-024-D027), the draft
at verified is a named step of the verification (WO-024-D031), and a
carry-in dates the order's facts about the starter and core to starter
v1.4.0 and stops an executor until a pass re-pins them. The pass's reviews
then added: WO-035 as a typed dependency, with a statement shown as data
no longer an alternative and a case that reads one through the translator;
the rounds criterion naming what was removed; and the publish steps and the
dependency check cited from the profile. A second round then added: the rounds
criterion admits a removed setting or declaration where the candidates shared
a symbol. The third round then added: what a round removed from a shared
symbol is shown from the working tree before and after the removal, in a row
of the criterion's first block, the text the lifecycle binds.
**Depends on:** WO-013 merged (hard: the `/machinery` route and the
Machinery menu group; DotLn-Angular #6, in the base). WO-035 (hard: it
lands the registration that puts mined text through the message system,
and core's statements reach this order's page through it and no other
way).
**Workstream:** WS-001

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-013",
    "relation": "hard",
    "reason": "the machinery route and menu group whose arriving page this order replaces; merged, and the base contains it"
  },
  {
    "workOrderId": "WO-035",
    "relation": "hard",
    "reason": "the registration that puts mined text through the message system: core's statements reach this order's page through it and no other way (WS-001 rule 9)"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-001-dotln-angular.md`
(rules 9, 15, 18, 19, 22 to 26, 29; §The app and its sub-apps; G3, G6;
§Design direction; I1; the component taxonomy); `docs/repositories/dotln-angular.md`
(§Run the app and its checks, §Publish a change); the target's
`libs/shared/catalog/src/lib/catalog-loader.ts`, `eslint.config.mjs`,
`docs/dotln/evidence/WO-026/decisions.md` (D012); core
(`DylanBWood/DotLn`) at `bc761ad9ce1008c72c647e9b0de63b09117ba822`, the
paths the Observed gap names.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
Machinery and reads core as it stands at the named commit: its loadout,
three host profiles, seven roles, its mechanisms and installed surfaces. They
open a role and read what it is for and the mechanisms it carries, each with
core's own one-line statement; follow a mechanism to the surfaces that
implement it and read, host by host, whether a hook enforces it, a hook only
advises, or only role text carries it, on which event and at which rung; and
from a surface read which mechanisms share it. They ask for the gaps and read
three lists: enforced on one host and text-only on another, enforced on no
host, and core's residue with its reasons. They learn what core has and
where it is thin, and decide what to improve in core. No label-value list.

**Observed gap (checked 2026-11-19 at `6eef542`):** `/machinery` renders
WO-013's arriving page; the target holds no copy of core's harness data. Core
at `bc761ad9ce1008c72c647e9b0de63b09117ba822` (tag `v1.4.0`), read
at the release commit, publishes:
`.claude/harness-manifest.json` (SHA-256 `ae59ca211f37c8d5163949fbb50f14c6fc5f22f41b5067db47dd4a9f92173e6a`)
with `profiles` (per host `profile.profileId`, `harness`, `observedVersion`,
`events` with `available` and `evidence`, `loadout`, `grants`,
`outsideWriteGrants` per role, `files`), `installed` (36 surfaces: `path`,
`rung`, `origin.ids`) and `residue` (ten items: `originId`, `reason`,
`missingCapabilities`); `.claude/settings.json` and `.codex/hooks.json`,
which register hook files on host events; the hooks that call `runHarnessHook`, whose JSON configuration carries `event`, `kind` and, for feedback hooks,
`policy.mechanisms` (`unitId`, `handler`, `kind`, `rung`, `enforcement`);
seven role skills with a `description`, an Origin stamp of ids, an `id:
statement` line per feedback unit and supports as `Name: statement` lines;
agent definitions in `.claude/agents/` (five at the pin, the four lifecycle
roles and `dotln-worker`) and, at the commits that have it, `.codex/agents/`
(the pin has none); `CLAUDE.md`'s
`dotln-harness` block (core's configured stop levels and its residue lines per host);
`packages/skeleton/src/loadouts/*.ts`, the only place pairing a support's
name with its id and declaring kinds (`promptSupport`, `supportFacetId`,
`activeMechanicId`); `packages/*/package.json` versions. Claude Code 2.1.263
and Copilot CLI 1.0.86 report `PreToolUse`, `PostToolUse`, `Stop` and
`UserPromptSubmit` available; Codex CLI 0.153.4 none. Applying the Design's rule to the v1.4.0 hook configurations gives
four mechanisms enforced (`contributor.permissions`
among them) and three advised on Claude and Copilot, all text-only on Codex,
and the router served by neither the permission, writer, attribution nor
suppression hook and holding no outside-write grant. In the target, production
excludes the mocks and fixtures, and a `type:data-access` library imports
only `layer:shared-data-access`, events, models, core and util.

**Design:**

- **Snapshot** (`libs/features/machinery-data-access/src/data/core-snapshot.json`,
  schema `core-snapshot-v0`, `additionalProperties: false`): the fields above
  as `source` (repository, commit, the tag where one is given, inputs with
  SHA-256), `versions`,
  `loadout`, `hosts`, `roles`, `mechanisms` (kind as core declares it, else
  `undeclared`; statement from the `id:` line, the paired `Name:` line or
  the role's `description`, else none), `surfaces` (a hook's event, `kind`,
  `policy.mechanisms`), `residue` and `stops`. A stop carries the
  source statement and the level the mined core block gives it
  (`refuse`, `advise` or `off`). A stop governed by a separate election
  has a null level. Older blocks that enumerate refusals map those
  entries to `refuse`. The host-capacity calculation uses hook evidence
  independently. The snapshot excludes runtime hashes and code. Loaded as a lazy chunk by `import()`, as the catalog is.
- **Miner** (`tools/scripts/core-snapshot.mjs`, a helper): `--core <git dir>
  --commit <sha> [--tag <name>] [--out <file>]` reads by `git show`, never
  checking out, and reads an input directory the commit lacks as empty
  (`.codex/agents/` is absent at the pin and at WO-016's two older commits); prints input digests and PASS or FAIL without values;
  refuses an absolute path or an e-mail shape; formats with the workspace's
  Prettier so a rerun reproduces the bytes. `--check`, in `check:fixtures`,
  validates the schema and that every id a role or surface names exists.
- **Reading** (`core-reading.ts`, pure): a mechanism's *capacity* on a host
  is `enforced` or `advised` when a hook in that host's `files` names it in
  `policy.mechanisms` below rung 7 with `hard` or `advisory`, or is the
  commit-message hook or a `permission`-kind hook naming it in its origin, on
  an event the profile reports available; otherwise `text` when a rung-7 or
  rung-8 surface among that host's `files` names it, whatever lower-rung
  surface also lists it in its origin (a registration file lists every unit
  and implements none, and a hook may carry a unit it does not enforce);
  else `absent`; the host's residue item beside it. Role
  ids are roles, served by the hooks whose origins name them. *Relations*:
  a role carries the non-role ids in its skill’s origin. A surface lists the
  roles and mechanisms in its origin. Show its implementation separately,
  using the handler entries and the commit-message and permission hook rules
  above. A registration surface has no implemented mechanisms. A skill or a
  prose entry carries its instructions as text. These relations also show
  which mechanisms share a surface. *Gaps*: text-only on a host while enforced or advised on
  another; enforced on no host; each residue item.
- **Store and page:** `CoreSnapshotStore` holds the snapshot with WO-007's
  call state and persists the selection under `dotln-angular.machinery.core`
  (I1). In `libs/features/machinery` the container reads one `vm` from
  `MachineryFacade`, which composes store and reading; composites for the
  levels, a role, a mechanism, a surface, the relation trail, the host
  comparison and the gaps; no injection below the container (R1). Roles and
  mechanisms read as prose with lists of names; the host comparison is a
  table (G6). Every string the app adds is a message under `machinery.*`
  in the translation files and none is hard-coded in the TypeScript;
  core's ids, paths and events are data shown as written; core's
  statements are mined text, registered with the translator from the
  loaded snapshot as WO-035 does for the catalog's.
- **Brief** (rule 25): reading measure, names as lists, the comparison as a
  table, nothing animated at rest. First pair, one variable, the primary
  organization: A by role, B by mechanism; rendered at about 2080 by 1460
  and 360, read at 3840 by 1620; A then B with the round named; the
  operator's preference makes the next pair until they end it, and the
  rejected implementation leaves the code when its round is decided; rounds
  and the rejected implementation's record under
  `docs/evidence/WO-046/design/`. If the operator delays the rounds,
  declines a round, ends them without a pick or leaves a pair unanswered by
  handoff, the order ships the last candidate picked, or A where none was,
  removes the other implementation with its screenshots and record kept,
  and carries the rounds as this order's own follow-up (WS-001 rule 25;
  WO-024-D027).
- **Documents:** `docs/dev-reference/architecture/machinery.md` and
  `docs/ai-reference/machinery-rules.md`, linked from both READMEs; the
  WO-026-D012 places: `README.md`'s menu table, the developer README's first
  paragraph, `sub-apps.md`'s opening, table and smallest-form sentence,
  `storybook.md`'s visual list, `libs/features/machinery/README.md`.

Rejected: reading core live (axis: the app is not wired to core; a pinned
snapshot is reproducible); MSW (axis: production excludes it); capacity
computed by the miner (axis: the snapshot keeps core's fields; the judgment
lives in tested code); mining the launchpad's emitted copy (axis: the subject
is core, not a fork's emission).

Live-run surfaces at the base: WO-006's production build and Storybook,
WO-013's menu and arriving page; core at the pin, beside the launchpad and
on GitHub.

**Deliverables:** snapshot, schema, miner, reading, store, page, e2e and
visual changes, documents, `docs/evidence/WO-046/`.

**Execution plan:**

1. Base guard as WO-044 step 1 with this pin. Check: the decisions carry the
   integrated commit.
2. Generate `libs/features/machinery-data-access` (`scope:dotln,type:data-access`,
   testing entry), logged in `generator-log.md`, listed in
   `tools/scripts/check-foundation-types.mjs`. Check: `npm run
   typecheck:foundations`.
3. `libs/shared/models/src/lib/core-snapshot.ts`, the schema. Check: `npm
   run check:shared-types`.
4. The miner and `tools/core-snapshot.test.mjs` over a synthetic core in a
   temporary Git repository. Check: `npm run test:tooling`.
5. Mine from the core clone beside the launchpad if it holds the pin (`git
   cat-file -e <pin>^{commit}`), else a `--filter=blob:none` clone of
   `https://github.com/DylanBWood/DotLn` in the session scratch, else stop
   and record the blocker; record path, command, digests. Check: the
   manifest digest equals the Observed gap's; PASS.
6. `check:fixtures` runs `--check`; `scripts.md` row (rule 26). Check: `npm
   run check:fixtures`, `npm run check:scripts`.
7. `core-reading.ts`, the store, its events and kit. Check: `npx nx test
   machinery-data-access`, `npm run lint:hygiene`, `npm run check:kits`.
8. The page, messages, stories; the arriving page removed; core's
   statements registered with the translator from the loaded snapshot by
   WO-035's registration, with a spec in which one statement's message in
   the registered scope carries a distinct value and the role's page shows
   that value and not the snapshot's string. Check: `npx nx test
   machinery`, `npm run lint:components`, `npm run i18n:check`, `npm run
   check:templates`.
9. The first pair and the rounds, and how they stood at handoff; criterion
   9's `grep` is run before the removal where the two shared a symbol.
   Check: criterion 9's records.
10. e2e: `machinery.spec.ts`; `sub-apps.spec.ts`'s `machinery` deep-link test
    removed, its axe and viewport tests moved, its keyboard test reading the
    new heading; `sub-apps.visual.spec.ts` and baselines; `storybook.spec.ts`'s
    arriving story replaced. Check: `npx nx e2e dotln-e2e`, `npx nx
    e2e-visual dotln-e2e`, `npm run typecheck:e2e`.
11. Production build. Check: criterion 7's commands.
12. Walkthrough in the served production build at the five sizes under
    `docs/evidence/WO-046/walkthrough/`. Check: files and `walkthrough.md`.
13. Documents, D012 places, library READMEs (rule 19). Check: criterion 8.
14. The dependency check as the profile states it (§Run the app and its
    checks). Check: no line inside `dependencies` is added or removed.
15. Gate plain and review. Check: passing rows, no tracked-byte mutation.
16. Launchpad write-back: the profile's §Find the implementation; WS-001's
    delivery states by the final review. Check: `npm run test:docs`. Then
    the publish, review and records steps as the profile's route states
    them (§Publish a change), branch `feat/machinery-view-what-core-has`,
    title `:sparkles: Show what DotLn core has in the machinery view`.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run lint:components`,
`npm run lint:hygiene`, `npm run check:fixtures`, `npm run check:scripts`,
`npm run test:tooling`, `npm run i18n:check`, `npm run typecheck:e2e`,
`npm run check:bundle`, `npx nx e2e dotln-e2e`, `npx nx e2e-visual
dotln-e2e`; in the launchpad order worktree `npm run test:docs`; then the
target gate plain and review once each.

**Acceptance criteria (all required)**

1. **Use (rule 24).** The verifier performs the Objective's session in the
   served production build: the loadout and hosts; the verifier role;
   `verify-app-before-done` followed to `finish.mjs` and its capacity per
   host; the mechanisms sharing `finish.mjs`; the three gap lists; a
   mechanism text-only on Codex with core's residue reason. The verifier files
   the dated steps and the names of the screenshots at 360, 768, 1440, about
   2080 by 1460 and 3840 by 1620 under `docs/evidence/WO-046/walkthrough/` in
   `docs/evidence/WO-046/walkthrough.md` under a `## Walkthrough` heading
   after the executor's record, names that file in the verification's row for
   this criterion, and says there in the verifier's words what core has and one gap they would
   improve, read from the page alone. Met only when every step completed and
   that statement is present; a UI issue at the two largest sizes fails it,
   elsewhere it is a boarded follow-up (rule 29).
2. `npm run check:fixtures` exits 0 with the snapshot check; `npm run
   test:tooling` exits 0 with tests that the miner reads by `git show`,
   refuses an absolute path and an e-mail shape, reads an absent input
   directory as empty, reads a legacy refusal and the current block’s
   configurable stops and separately elected desktop control through the
   same schema. Removing the required manifest from a synthetic current-pin
   input fails before a snapshot can be presented as complete. The pinned
   historical optional directory can be absent. The miner prints no value
   on failure and rejects a dangling id in
   `--check`.
3. `node tools/scripts/core-snapshot.mjs --core <path> --commit
   bc761ad9ce1008c72c647e9b0de63b09117ba822 --tag v1.4.0 --out <scratch>`
   prints PASS and `cmp` exits 0 against the committed snapshot, run from the
   clone beside the launchpad or a fresh GitHub clone; where neither is
   reachable the verifier records it untested with the reason and judges
   from the executor's recorded run.
4. `npx nx test machinery-data-access` exits 0 with specs on the committed
   snapshot, each capacity read by the rule the Design's Reading states:
   `concurrent-work-requires-worktrees` enforced on Claude and
   Copilot by its `PreToolUse` hook and text-only on Codex with core's
   residue reason; `verify-app-before-done` advised at `Stop`;
   `process-cost` `text` on every host and enforced on none, its rung-2
   registration notwithstanding. The `anti-oscillation` entry in `finish.mjs`
   is a rung-7 prose rule. Its capacity is `text` separately on Claude,
   Copilot and Codex. Every residue item appears among the gaps. The hook
   stays related to the units its configuration names. The rung-2
   `.claude/settings.json` registration lists `process-cost` in its
   origin and has zero implemented mechanisms. The verifier role carries
   its skill’s origin ids after the role ids are removed. An invalid
   stored selection opens the first level.
5. `grep -rnE "dotln-key-value-list|<dl" libs/features/machinery/src` prints
   nothing; `npm run i18n:check` and `npm run check:templates` exit 0; a
   spec asserts that a role's page renders a statement of core's through
   the translator from the scope registered for the snapshot, showing the
   distinct value that scope gives it and not the snapshot's string
   (`npx nx test machinery`);
   `grep -rlE "from 'node:|from \"node:|require\(" libs/features/machinery/src
   libs/features/machinery-data-access/src --include='*.ts' | grep -v spec`
   prints nothing.
6. `npx nx e2e dotln-e2e` exits 0 with: every level reachable by keyboard; a
   role followed to a mechanism and a surface; the three gap lists; the
   Machinery menu link unchanged; axe at the board spec's threshold; no
   horizontal overflow at the five sizes; and `npx nx e2e-visual dotln-e2e`
   exits 0 with the regenerated baselines named in the pull request.
7. `npx nx build dotln --configuration=production` exits 0; `grep -rl
   "core-snapshot-v0" dist/apps/dotln/browser` then prints a file; `npm run
   check:bundle` passes; `package.json`'s `dependencies` keys equal the
   integrated base's.
8. Both documents exist and are linked from both READMEs; `grep -n -i
   placeholder` over the five WO-026-D012 files prints nothing.
9. **The design rounds, whatever the operator did (WS-001 rule 25;
   WO-024-D027).** `docs/evidence/WO-046/design/comparisons.md` records the
   first pair (A by role, B by mechanism) at about 2080 by 1460 and 360 and
   every later pair, and the decisions file keeps every pick the operator
   made, round one's included, and how the rounds stood at handoff, which is
   one of these: the operator's word that ended them; the operator's word that
   delayed them; the round the operator declined, or the word that ended them
   without a pick, with that round's pair; or, where a pair went unanswered by
   handoff, the first or a later one, that pair and the times it was
   presented.
   - In each case the decisions name the candidate that shipped, the last one
     picked or A where none was, and what was removed: each file only the
     removed implementation used, where it had one, on which `ls` prints
     nothing; and the removed implementation's own component, function or
     class by its name, where it had one, for which
     `grep -rn "<name>" libs apps` prints nothing.
   - Where the two candidates shared a symbol and differed in a setting, a
     branch, markup or style declarations, the decisions name what was removed
     of those by its text and its file, for which `grep -cF "<text>" <file>`
     prints 0 after the removal and printed at least 1 before it: no commit
     holds the rejected text, so the executor runs that command in the working
     tree before it removes anything and keeps both outputs in `removal.txt`
     beside `comparisons.md`.
10. `node scripts/target-gate.mjs WO-046 --review` records a passing row for
    every declared command with no tracked-byte mutation, and
    `npm run test:docs` passes in the launchpad order worktree; the
    Preflight line ran before the first full gate.

**Evidence gate:** the gate rows, `docs/evidence/WO-046/README.md`,
`design/`, `walkthrough.md` and its screenshots, `host-qualification.md`.

**Known issues and carry-ins:** WO-016, sequenced after this order, adds
the replay of a recorded order as a second route of this feature,
`/machinery/replay`, with its own container, facade and store beside this
order's. It extends `machinery-data-access`, the two documents and the
Machinery menu group, adds its own e2e spec, and runs this order's miner at
the commits of the recorded orders, which is why the miner takes any commit
and an optional tag. This order's storage key, `machinery.core`, stays
clear of WO-016's `machinery.replay`. Under rule 9 this order makes every string it adds a message
and puts core's mined statements through the message system by WO-035's
registration, which is why WO-035 is a typed dependency: an activation
before WO-035 has merged is refused, and a statement shown as data is no
alternative. The snapshot is
core at one commit; a later core needs a new run. A support the miner cannot
pair through core's loadout source shows no statement. WO-026-D012's
carry-in is step 13. The order's facts about the starter and core's records
(the pin and tag, the manifest digest, the miner inputs' bytes, the counts
of surfaces, residue items, roles and agent definitions, the host versions
and events, the stop levels and forms criterion 2 names, and the
capacities criteria 1 and 4 name) are as of starter v1.4.0; this launchpad
now carries starter v1.18.1 (`UPSTREAM.md`). The planning pass that brings
this order within two orders of the head of the sequence re-reads those
places against the starter then installed and re-pins them, and an
executor that starts this order before that pass, while its Observed gap
still names tag `v1.4.0` and `UPSTREAM.md` a later tag, stops at step 1
for a planning pass. This order activates only on a launchpad whose
starter carries core WO-221's `--draft` form. Verification's named step
(WO-024-D031): once `verification-result pass` is recorded, the verifier's
session writes the draft's body from the Objective, with no launchpad
identifier in it, which the publish helper refuses in a target's pull
request, to `docs/evidence/WO-046/draft-body.md`, which opens with the
level-one heading
`# :sparkles: Show what DotLn core has in the machinery view`, the pull
request's title, and holds the pull request form's first five parts
(`docs/product/15-what-each-document-says.md`, Pull request), opens the
draft from the launchpad root with
`node scripts/worktree.mjs publish WO-046`, whose branch,
`feat/machinery-view-what-core-has`, follows from that heading's gitmoji
and this order's file name, and files
`docs/evidence/WO-046/preview-pr.json` before it ends; the kit admits the
draft form only in that phase. The draft and its workflow runs are a
final-review obligation and never a criterion. The target release headers
follow WO-012's policy.

**Non-goals:** a replay of an order; agents in slots; ideas or changes
dropped on anything; simulation; an idea sink; a live connection to core;
core's feature elections or documents; editing core. The replay is WO-016's;
the rest is nobody's.

**Operator-review assumptions:** the operator accepts a committed snapshot of
core at a named commit as the page's source, judges the first pair and
ends, delays or declines the rounds in their own words, or says nothing and
finds A shipped with the rounds carried, and reads the one draft pull
request before final review.
