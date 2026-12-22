# dotln-angular — repository profile

| Fact | Value |
| --- | --- |
| Repository class | `angular-nx-monorepo` |
| Base branch | `main` |
| Application | `apps/dotln`, with its browser tests in `apps/dotln-e2e` |
| Evidence root | `docs/dotln/` in the target |
| Workstream | [WS-001](../workstreams/WS-001-dotln-angular.md), which holds the outcome, the house rules and the component taxonomy; [WS-003](../workstreams/WS-003-scene-toolbox.md) holds what the scene gains next |
| Last reviewed target source | `b8e6fd0498476229bbd2f842d52ea960c77b04dd`, WO-040's merge (#25), 2026-12-15 |
| Latest target release | `DotLn Angular v0.17.1`, published 2026-12-15 from that merge |

A session on an order whose `**Repository:**` line names `dotln-angular` reads this
profile. The profile is the repo-native convention authority for sessions acting in
`DylanBWood/DotLn-Angular`, and the launchpad that registers the repository owns
it. Authority comes from the registration in
[dotln.config.json](../../dotln.config.json) and the operator grant in
[grants.json](../../packages/skeleton/loadouts/grants.json); nothing written here
widens either.

Facts about the target are as of the last reviewed source above, except the rules
on `main`, which carry their own date. At a later commit the target's own files
win: a role that finds a difference follows the target and says so in its handoff,
so the next pass can bring this profile up to date.

## What this repository is for

DotLn-Angular does two jobs at once. It is the workspace a colleague should
recognize as the way the operator builds Angular, and it carries the operator's
sandbox, one app with sub-apps behind a menu. Every new idea lands there first as
a toy the operator plays with, and what works is promoted as a GitHub issue on the
platform's repository.

The menu has three groups today. **Scene** is the soldier scene at the root
route. **Machinery** holds the actor board at `/board` and a placeholder page at
`/machinery`. **Tools** links the catalog at `/tools/catalog`, six works read as a
shelf, contents and a reading at `/tools/catalog/<tool id>`, 120 of its concepts with an
authored study; `/tools` is a home page above it.

The app owns its data and its API. The board keeps the `uifa-board-v1` response
shape as its own contract; the platform's resident and its token are not a data
source, and a copied, versioned contract does not make the launchpad a runtime
dependency. Until the mining store exists, committed data files are the stopgap
(rule 23).

WS-001 owns the delivery state. Read its rules 22 to 26 before changing a page or
a tool: sub-apps, the sandbox's data boundary, acceptance by use, how the operator
chooses the look through rendered comparisons, and what a tool script must earn.
Member orders keep the target's `docs/dev-reference/` and `docs/ai-reference/`
current. A green gate is required and is not acceptance: a page is accepted by use
(rule 24).

Guards belong to WO-008, the current machinery view to WO-046, the
historical replay to WO-016, the twin model to WO-017 and the toy shelf to WO-018. None of them
exists at the reviewed source, so read those orders and WS-001 before assuming
otherwise.

## Run the app and its checks

Before building, an executor brings its two worktrees, the target's and the
launchpad's, up to date. A target worktree created on a provisional base
fast-forwards to the target's `main` before it builds on the predecessor's merge
(WO-014-D001). After a starter update merges, this launchpad's `main` is integrated
into the order's launchpad worktree and its harness re-emitted (WO-019-D022, D023).

To run the app, in the target worktree:

```sh
npm ci
npx nx serve dotln
```

`npm start` is the same command. Open the address Nx prints. The root redirects
to `/scene`, which shows **The soldier scene**; `/board` shows **The actor board**
through the app's mocked HTTP API. No environment file, external API or account
is required: MSW 3 answers the app's own API in development and in the optimized
`mocked` configuration, serving the unchanged `uifa-board-v1` fixture.

`.env.example`, `npm run env:prime` and the `local` serve configuration carry
public local settings for whoever wants them. Production excludes the mock worker
and the fixtures and reports HTTP unavailability when its configured API is
absent.

An order's check in the target worktree is a command the worktree's guard admits.
Under Claude the guard refuses a program written inline (`node -e`, or
`node --input-type=module -e`): the kit's own test of the target guard expects
that refusal (`scripts/test-target-harness.mjs`). A check that needs a program is
therefore a case in the tooling suite (`npm run test:tooling`), or a `git`, `npm`
or `npx nx` command whose output is read.

The dependency check, which an order that adds no runtime package cites: in the
target worktree `git diff <base> -- package.json` shows no line added or removed
inside `dependencies`, where `<base>` is the commit the order's comparisons name.
An order that adds no package at all may show it with
`git diff --stat <base> -- package.json package-lock.json`, which then prints
nothing.

### Registered gate

Run `node scripts/target-gate.mjs WO-NNN` from the launchpad root for the plain
selection, and add `--review` for the review selection. It runs these commands in
the order's target worktree. The registration prefixes each with
`env NX_DAEMON=false NX_ISOLATE_PLUGINS=false`, which keeps plugin workers in
process, and binds it to the non-ignored bytes before and after, so a command that
changes a tracked file fails the gate. It runs every command of the selection
whatever failed before it and takes no other argument, so the run after a failed
run is the same command: the `--keep-going` that the executor's root names since
starter v1.0.0 belongs to the launchpad's own `npm test` and `npm run test:docs`,
and this gate refuses it with its usage line.

| Check | Command | Selection | Notes |
| --- | --- | --- | --- |
| Install | `npm ci` | plain and review | Node version from `.node-version`; the operator uses fnm |
| Lint | `npx nx run-many -t lint` | plain and review | also runs the workspace checks below |
| E2e types | `npm run typecheck:e2e` | plain and review | `tsc` over the Playwright sources |
| Unit tests | `npx nx run-many -t test` | plain and review | Vitest, no watch |
| Format | `npx nx format:check` | plain and review | |
| Build | `npx nx run-many -t build` | review | |
| Browser tests | `npx nx run-many -t e2e` | review | Chromium; optimized mocked app, Storybook behavior and axe checks |
| Visual tests | `npx nx e2e-visual dotln-e2e` | review | tracked macOS pixel baselines |

The package scripts `lint`, `test`, `format:check`, `build` and `e2e` mirror those
Nx commands. Playwright starts its own server at `http://127.0.0.1:4200`, refuses
to reuse an existing process, and checks the heading, document title and absence
of page errors. The e2e target builds the local Storybook as a dependency.
Baselines under the e2e source tree are tracked inputs, not disposable output.
Orders running side by side on one host share those ports: Playwright serves the
app on 4200 and Storybook on 6006 and reuses no server, so a browser run waits for
a sibling order's to end and is run again when a port was taken.

The `workspace-tools` project's uncached `lint` target runs, in this order,
`check:templates`, `check:tokens`, `check:kits`, `i18n:check`,
`typecheck:foundations`, `test:tooling`, `lint:components`, `check:shared-types`,
`check:fixtures` (the board and scene fixtures, `catalog:check`, then `studies:check`),
`lint:hygiene` and `check:scripts`, so the registered gate exercises them through
its lint command.

Every tool script states its purpose and whether it runs in a gate, as a helper
or as a module in the target's `docs/dev-reference/workspace/scripts.md`, and
`check:scripts` requires a table row for every npm script and every `.mjs` file
directly under `tools/scripts`, and refuses rows naming nonexistent scripts or
direct modules (rule 26). These helpers run outside the gate:

| Helper | What it is for |
| --- | --- |
| `npm run check:bundle` | builds production, asserts route placement and reports package attribution; CI runs it |
| `npm run perf:sample` | records controlled local journeys; the target's performance guide separates these from field Core Web Vitals and leaves ordinary calibration to the implementing session |
| `npm run boards` | counts leading `BOARDED:` comment markers in tracked script, Sass, HTML and YAML files outside `docs/` and `node_modules`, including tools and workflows; CI prints the count |
| `npm run lint:fixtures` | proves a forbidden dependency or role is rejected, when lint policy changes |
| `npm run studies:report`, `npm run studies:links` | prints each work's studied, checked and total rows; opens every address the studies cite, which no gate does |
| `npm run env:prime`, `npm run build:configured` | validate public settings and build the `configured` profile |

CI is `.github/workflows/ci.yml`. Its `checks` job runs `nx format:check`, the
workspace checks once (`nx run workspace-tools:lint`), `typecheck:e2e`, `boards`,
`check:bundle` and the affected projects' lint, test, build and e2e. Its `visual`
job runs the visual suite on macOS.

The gate runs `typecheck:e2e` because ESLint does not type-check and Playwright
strips types, so a type error in an e2e spec would otherwise pass every other command
and fail only in CI, as it did on WO-015's pull request (the target's
`docs/dotln/evidence/WO-015/decisions.md`, D022). `check:bundle` and `boards` stay
CI's. The target's `docs/dev-reference/workspace/scripts.md` lists the same gate; the
registration lives in the launchpad, so a change to one is written back to the other.

### Why Angular's additional disk cache is disabled

Installed Angular 22.2.3's `node_modules/@angular/build/src/utils/normalize-cache.js`
resolves a relative CLI cache path through a linked worktree's common Git
directory to the clone's base checkout, so a worktree would share the base
checkout's cache. The target's `nx.json` therefore disables that cache
(WO-005-D013). Nx caching stays in `.nx/cache`, and Vite uses Angular's separate
local path inside the worktree.

`@angular/build` enables the dev server's dependency prebundling only while that
cache is enabled, so `nx serve` reports prebundling disabled and e2e serves the
optimized `mocked` build instead. An absolute cache path would keep both at the cost
of machine-specific configuration. Reopen this choice when Angular supports a
portable worktree-local cache setting or when dev-server rebuild time becomes a
concern.

### Run content workers

WO-023 and WO-024 reuse WO-020's authoring and critic procedure. WO-043 applies
the same admission and accounting rules to its map and toy-design fan-outs.
Before the first worker starts, record the token stop in the activation
decisions and `fan-out.md`:
use WO-014's order total, which `npm run meta -- --usage` prints since starter
v1.0.0, when available; otherwise use the recorded 117,733,609 from WO-020-D004,
which is the figure that report prints today. WO-020-D012 lifted it for WO-020 alone;
that exception does not travel to another order. The
[2026-11-03 planning pass](../planning/passes/entropy-reducer-2026-11-03.md) records this
clarification from WO-022-D023/D028 and its [fan-out evidence](../evidence/WO-022/fan-out.md#tokens-against-the-stop-figure).

Before every launch or re-task, read the current session's harness usage and
update the rollup with each worker's latest cumulative reading, including the
independent reviewers. Count each worker once at its latest reading; distinguish
parent cached input, other parent tokens and worker tokens, name their source
and cutoff, and disclose unavailable or overlapping counters. A known subtotal
already above the stop is enough to stop further worker launches. Preserve
returned work and allow already-running workers to return; record the stop and
seek a scoped operator extension only if more workers are needed. An unavailable
counter is unknown, not zero or an automatic extension. Before the next launch,
try the session/worker receipts for missing readings and reconcile overlapping
scopes; do not sum a counter twice. When uncertainty remains, record the known
non-overlapping subtotal if one exists and identify the unknown portions.
Provided no observed subtotal exceeds the stop, continue within the separately
tracked use cap, without claiming proven token-limit compliance. Missing
counters alone require no operator extension and do not block completion; a
measured overrun still stops new workers under the rule above. No spend is
represented as money without a money counter.

The subagent cap is separate: every launch, continuation message, resumed
worker and kit launch consumes a use under the current kit. The declared initial
fan-out consumes twelve uses in each of WO-043, WO-023 and WO-024; reserve the
execution's independent review ladder before allocating author re-tasks. The parent can apply a
critic's bounded corrections itself and records who changed what; mark a record
reviewed only after its order's required critic judgments cover its current
contents. Keep a manual total for launches the host cannot observe,
including descendants; do not interpret a smaller observed counter as spare
capacity. Workers start no test-runner gate.

For target code, the review helper's target mode (since starter v0.118.0,
core WO-255) is
`npm run worker -- review --kind criteria --host codex --order WO-NNN --target dotln-angular`,
launched once for each reviewer of the round the order's ladder asks for:
`--kind` is `criteria`, `design`, `consistency` or `combined`, and `--host`
is `codex` or `claude`. It binds the order's base and the target worktree's
tree, keeps the reviewer read-only in that worktree, counts the use and files
the report in the launchpad's reviews lane; the Codex route runs under a
read-only sandbox, and a launcher written for the occasion is not that
qualification. Without `--target` the helper binds its diff and tree to the
launchpad checkout: use that form for launchpad changes; it is not evidence
of a target-code review. Since starter v1.0.0 a launch that names no worker
runs the instance's `default`, and `--model <name>` names another worker or
model of its table (`npm run worker -- list`). A reviewer launched through
the host's own worker route in a Claude session is recorded in the same lane
with `npm run worker -- record`. For a target-code review, render the review
brief with `--order WO-NNN --target dotln-angular --dry-run`. Give the worker
that brief and its `reviewedTree`. The report opens with `Reviewed tree: <tree>`.
Record it with `--order WO-NNN --target dotln-angular --tree <tree>`, using
the tree the worker actually read, including if the target advanced meanwhile.

## Find the implementation

Orders filed before this profile took its present shape call this section
Demonstrated architecture. Paths are relative to the target repository at the last
reviewed source. The taxonomy and its dependency rules live in WS-001. These are the
demonstrated places to read before adding the next one, not an outline to copy into
every feature. Where each area came from is under
[§Releases and where each area came from](#releases-and-where-each-area-came-from).

### App shell and shared foundations

| Responsibility | Source |
| --- | --- |
| Standalone bootstrap | `apps/dotln/src/main.ts` |
| App provider composition | `apps/dotln/src/app/app.config.ts` |
| Projected shell and lazy routes | `apps/dotln/src/app/app.ts`, `apps/dotln/src/app/app.routes.ts` |
| Zoneless, router and fetch HTTP providers | `libs/shared/core/src/lib/providers/provide-dotln-core.ts` |
| Typed environment and token | `libs/shared/core/src/lib/environment/environment-config.ts` |
| Route enums, builder and base-path token | `libs/shared/core/src/lib/paths/routes.ts`, `libs/shared/core/src/lib/paths/app-base-path.ts` |
| Reusable i18n | `libs/shared/i18n/src/lib/provide-i18n.ts` |
| Application i18n adapter | `libs/shared/core/src/lib/i18n/provide-dotln-i18n.ts` |
| House utility declarations | `libs/shared/utils/src/lib/ramda/filter.ts`, `libs/shared/utils/src/lib/ramda-adjunct/is-non-empty-string.ts` |
| Test kits | `libs/shared/core/testing/src/lib/core-test-kits.ts`, `libs/shared/i18n/testing/src/lib/i18n-test-kits.ts` |

Core depends on shared i18n; shared i18n stays independent of core. The test kits
are exported through each library's `testing` secondary entry point. The utility
declarations are backed by upstream-derived runtime examples and separate compiler
assertions, and the house R/RA entry points expose application-used functions only.

### House roles and navigation

| Role or responsibility | Demonstrated source |
| --- | --- |
| Fragment | `libs/shared/ui/src/lib/fragments/badge/badge.ts` |
| Template | `libs/shared/ui/src/lib/templates/button/button.ts` |
| Wrapper over a behavior library | `libs/shared/ui/src/lib/wrappers/tabs/tabs.ts` |
| Wrapper over a drawing API | `libs/features/scene/src/lib/wrappers/scene-canvas/scene-canvas.ts` |
| Composite | `libs/features/board/src/lib/composites/board-row/board-row.ts` |
| Layout | `libs/dotln/shell/src/lib/layouts/app-layout/app-layout.ts` |
| Mapper | `libs/features/board/src/lib/mappers/cell-value-mapper/cell-value-mapper.ts` |
| Container | `libs/features/board/src/lib/containers/board-page/board-page.ts` |
| Facade | `libs/features/board/src/lib/facades/board.facade.ts` |
| Store | `libs/features/board-data-access/src/lib/board-store.ts` |
| UI event group | `libs/shared/events/src/lib/ui/board-page-events.ts` |
| Sub-app menu | `libs/dotln/shell/src/lib/templates/sub-app-menu/sub-app-menu.ts`, `sub-app-menu-group.ts` beside it |
| Lazy sub-app routes | `libs/features/scene/src/lib/scene.routes.ts`, `libs/features/board/src/lib/board.routes.ts`, `libs/features/machinery/src/lib/machinery.routes.ts`, `libs/features/tools/src/lib/tools.routes.ts` |
| Shell notices | `libs/dotln/shell/src/lib/containers/shell-notices/shell-notices.ts` |
| Not-found page | `libs/dotln/shell/src/lib/containers/not-found-page/not-found-page.ts` |

The app projects the menu's groups and router links; the menu owns the navigation
landmark, and the group owns its list fallback. Machinery's placeholder container,
`MachineryArrivingPage`, composes the house empty-state template. The final wildcard renders a translated
not-found page with a link back to the scene. A wrapper may own a browser drawing
API, as the target's `docs/dev-reference/architecture/component-taxonomy.md`
records.

Storybook lives in `.storybook/` and component-local stories, and
`docs/dev-reference/workspace/storybook.md` describes it. `eslint.config.mjs`,
`tools/check-taxonomy-fixtures.mjs`, `tools/scripts/check-component-order.mjs` and
`tools/scripts/check-shared-types.mjs` enforce the roles and conventions, and
`tools/check-lint-fixtures.mjs` runs the isolated dependency fixtures.
`tools/scripts/check-script-reference.mjs` checks table coverage of npm scripts
and direct `tools/scripts/*.mjs` files in the script reference, including stale
rows; `tools/check-script-reference.test.mjs` supplies the missing-row and stale-row
controls in the tooling suite. `tools/board-count.mjs` scans tracked source and
workflow comments, with lexical and scope controls in `tools/board-count.test.mjs`.

### The soldier scene

`docs/dev-reference/architecture/scene.md` holds the scene's rules. The map below
reads the scene as `DotLn Angular v0.17.0` released it from WO-049's merge
(DotLn-Angular #24 at `764d205b`): the free play WO-048's merge released and the
course page beside it ([evidence](../evidence/WO-049/README.md)). The
[course decisions](https://github.com/DylanBWood/DotLn-Angular/blob/d28aa0bb296c31a7b7750c5e0b36be5a5195d547/docs/dotln/evidence/WO-049/decisions.md) describe the scoring and worker
design. WO-040's merge, the last reviewed source, changed no file of the scene.

| Responsibility | Source |
| --- | --- |
| Pure engine, tagged `type:util` so every later scene reuses it | `libs/shared/scene-engine/src/lib/` |
| Courses at `/scene`, ladder addresses and rolls, free play at `/scene?scene=the-twenty`, the demo addresses and `?tool=` | `libs/features/scene/src/lib/scene.routes.ts`, `containers/course-page/`, `layouts/course-layout/` and `facades/scene-tools.ts` for both pages |
| Six courses, the roll template, hands, marks and proof decks | `libs/features/scene/src/testing/fixtures/scene-courses.json` and `scene-courses-v1.schema.json`, `tools/scripts/check-scene-fixtures.mjs`, `libs/features/scene/src/lib/courses/` |
| Scattered starts, ordered cards, goals, attempt and figure, rolled walls and openings | `course.ts`, `attempt.ts` and `roll.ts` in `libs/shared/scene-engine/src/lib/` |
| The live deck, curve, playhead, worker replies and ghost | `facades/course.facade.ts`, `facades/attempt-ledger.ts`, `models/attempt-runner.ts`, `workers/`, `mappers/course-mapper.ts`, `composites/knob-deck/`, `composites/figure-board/` and `wrappers/scene-canvas/paths-painter.ts` under `libs/features/scene/src/lib/` |
| Course decks and rechecked bests, with room for twenty rolls | `libs/features/scene-data-access/src/lib/course-store.ts` and `stored-course.ts` |
| Courses in the browser, including worker failure and five visual baselines | `apps/dotln-e2e/src/scene-courses.spec.ts` and `scene.visual.spec.ts` |
| Reading a catalog tool through its parameter names, with no code per tool | `libs/shared/scene-engine/src/lib/interpreter.ts` |
| A live run and its replay, kept the same | `libs/shared/scene-engine/src/lib/run.ts` |
| Pinned frame hashes for a run | `libs/features/scene/src/testing/fixtures/trial-known-outcome.json`, and for routes round a wall with and without the gap sealed, `walls-known-outcome.json` beside it. With the volley and all three demos there are six outcomes. `WRITE_SCENE_FIXTURES=1 npx nx test scene-engine --skip-nx-cache` rewrites them, followed by the formatter, and only when a change to the simulation is intended |
| Walls and obstacles, the one shape model every clearance question is asked of, the ray cast and the stop at a shape | `libs/shared/scene-engine/src/lib/geometry.ts` |
| Streaks, the two animation cues, knockout and squad re-formation | `libs/shared/scene-engine/src/lib/projectiles.ts`, `aiming.ts`, `formation.ts` and the `range-known-outcome.json` fixture |
| The tile graph, A* with its heuristics and every expansion kept, smoothing, following and planning again | `libs/shared/scene-engine/src/lib/graph.ts`, `pathfinding.ts`, `path-following.ts` |
| Unobstructed props, seeded needs, three ways to choose and one line per prop | `libs/shared/scene-engine/src/lib/props.ts` and `mind.ts`. `path-following.ts` resolves the destination. `simulation.ts` checks the proposed step against neighbours. |
| Field tools in the transport and the list of walls, obstacles and props under the unit list | `libs/features/scene/src/lib/composites/field-tools/field-tools.ts`, `libs/features/scene/src/lib/composites/geometry-list/geometry-list.ts` |
| Public study imports for route search | `libs/shared/scene-engine/src/public_api.ts` exposes the graph and search functions. Wall casting and avoidance remain internal until WO-045. |
| Page, facade and mappers | `libs/features/scene/src/lib/containers/scene-page/scene-page.ts`, `libs/features/scene/src/lib/facades/scene.facade.ts`, `libs/features/scene/src/lib/mappers/` |
| Rail of the thirty-seven tools the engine runs | `libs/features/scene/src/lib/composites/toolbox-rail/toolbox-rail.ts`, `libs/features/scene/src/lib/mappers/rail-mapper.ts`, and the group each tool falls in, `tool-mapper.ts` beside it |
| Health, seeded critical draws and the frame's contact feed | `libs/shared/scene-engine/src/lib/vitals.ts`, `events.ts` and `projectiles.ts` |
| Floating label placement, health bars and text equivalents | `libs/features/scene/src/lib/mappers/floating-labels/`, `wrappers/scene-canvas/label-painter.ts`, `vitals-painter.ts` and `mappers/frame-mapper.ts` |
| Fire settings and marks for the current selection | `libs/features/scene/src/lib/mappers/fire-settings.ts` |
| Four scenes, their compositions and their replay pins | `libs/features/scene/src/lib/providers/provide-scene-feature.ts`, `composites/demo-shelf/` and `libs/features/scene/src/testing/fixtures/`. `?scene=numbers`, `?scene=gauntlet` and `?scene=camp` open the demos, and an unknown id opens The Twenty with a notice |
| The scene schemas: The Twenty under `scene-v0`, the demos under `scene-v1` with their own rosters, and the bundled compositions read by the import reader | `libs/features/scene/src/testing/fixtures/scene-v0.schema.json` and `scene-v1.schema.json`, held by `npm run check:fixtures` through `tools/scripts/check-scene-fixtures.mjs` |
| Four layer switches, a choice of characters or arrows and label settings, stored as a version-two record under `dotln-angular.scene.layers` | `libs/features/scene/src/lib/facades/scene-layers.ts` and `composites/layer-switches/` |
| Browser tests of the three demos and their baselines | `apps/dotln-e2e/src/scene-demos.spec.ts`; `scene-numbers-1440.png`, `scene-gauntlet-1440.png` and `scene-camp-1440.png` under `apps/dotln-e2e/src/visual-baselines/darwin/` |
| Need marks, trips and prop capacity | `needs-painter.ts`, `errand-painter.ts` and `prop-painter.ts` in `libs/features/scene/src/lib/wrappers/scene-canvas/`. The selection reads all four levels from the unit row. |
| Renderer seam, with text and null painters beside it | `libs/features/scene/src/lib/renderers/scene-renderer.ts` |
| Canvas painter behind the drawing wrapper | `libs/features/scene/src/lib/wrappers/scene-canvas/canvas-scene-renderer.ts` |
| Scene store and persisted compositions | `libs/features/scene-data-access/src/lib/scene-store.ts`, `libs/features/scene-data-access/src/lib/stored-scene.ts` |
| Field skin | `libs/shared/ui/src/styles/_field-skin.scss` |

A run records its seed and the tick of each step. Walls, obstacles and props are
field steps. The rail groups 37 catalog tools under move, ways, group, avoid,
form, fight and mind. They comprise ten `steer.blend`, two `steer.priority`, one
`formation.fixed`, five `formation.twoLevel`, two `path.find`, one `path.smooth`,
two `path.follow`, five `path.cost`, one `combat.fire`, one `combat.projectile`,
three `combat.aim`, one `mind.goals` and three `mind.select`.

A mind chooses a reachable prop and holds a place in line by arrival tick.
A piece has arrived once it is within the prop's reach widened for the crowd
bound there (`crowdReach` in `mind.ts`), or has been held up within twice that,
and it stands there through its wait and its use. In a busy camp that is well
short of the prop, which `FUP-d9c69dd65c9317f9` carries. Camp puts twelve
travellers on the field. Compare reads discontentment first when either branch
has minds. The three older pinned outcomes keep their fifteen series and gain a
discontentment series with no values. The
[replay and display decisions](https://github.com/DylanBWood/DotLn-Angular/blob/68e56b8259b13e4fddf3ec7406aae53b427ada6d/docs/dotln/evidence/WO-048/decisions.md) explain the new
Camp outcome, contact handling and the provisional icon.

A later painter changes neither the engine nor the feature. The field skin is a
token layer under
`[data-skin='field']` over the plain skin, reaching the shell around the page
through `html:has()`; `[data-full-bleed]` in the app's styles is the one rule that
is not a token.

[WS-003](../workstreams/WS-003-scene-toolbox.md) holds what the scene gains next: its
layout says what exists, what the operator asked for and the planned items in their
phases.

### Board data and state

The board reads the app's own `GET <apiBaseUrl>/uifa-board-v1` through the API, the
store, the facade and the container. MSW answers it in development and tests.
Production shows unavailable on HTTP failure.

| Responsibility | Source |
| --- | --- |
| Board API | `libs/features/board-data-access/src/lib/board-api.ts` |
| MSW handlers and the fixture | `libs/features/board-data-access/testing/src/lib/board-handlers.ts` |
| Interceptors | `libs/shared/data-access/src/lib/interceptors.ts` |
| Persisted state, and the browser binding beside it | `libs/shared/data-access/src/lib/with-persisted-state.ts`, `libs/shared/data-access/src/lib/storage-token.ts` |
| App stores | `libs/shared/state/src/lib/` |
| Unit and browser checks | `apps/dotln/src/app/app.spec.ts`, `apps/dotln-e2e/src/board.spec.ts`, `apps/dotln-e2e/src/storybook.spec.ts` and the `*.visual.spec.ts` files |

### Catalog and concept studies

The catalog is eight checkpoints supplying 3,463 definitions with source places,
relations, hooks and verification notes, across six works.

| Responsibility | Source |
| --- | --- |
| Contract | `libs/shared/models/src/lib/toolbox.ts`, the closed `tool-v1` schema in `libs/shared/catalog/src/schema/` |
| Data | `libs/shared/catalog/src/data/` |
| Join over the source maps | `tools/scripts/catalog/join-maps.mjs` |
| Loader and provider seam, with the study and summary reads | `libs/shared/catalog/src/lib/catalog-loader.ts`, `libs/shared/catalog/src/lib/catalog-token.ts` |
| Reading state | `libs/shared/catalog/src/lib/catalog-store.ts` |
| Tools routes | `libs/features/tools/src/lib/tools.routes.ts` |
| Page, facades and the addressable reading | `libs/features/tools/src/lib/containers/catalog-page/catalog-page.ts`, `libs/features/tools/src/lib/facades/tools.facade.ts`, `libs/features/tools/src/lib/facades/tools-home.facade.ts`, `ChildPaths.Reading` in `libs/shared/core/src/lib/paths/routes.ts` |
| Reading mapper | `libs/features/tools/src/lib/mappers/reading-mapper/` |
| The study record and its schema | `libs/shared/models/src/lib/concept-study.ts`, `libs/shared/catalog/src/schema/concept-study-v1.schema.json` |
| The studies, one JSON per concept, and the coverage summary | `libs/shared/catalog/src/studies/<work>/`, `libs/shared/catalog/src/studies/studies-summary.json` |
| The study check, with the report and the link check | `tools/scripts/catalog/check-studies.mjs` |
| The study composite and the disclosures it defers | `libs/features/tools/src/lib/composites/study/`, `libs/features/tools/src/lib/composites/study-explanation/` |
| The visual families, `motion`, `timeline`, `marbles`, `flow`, `states` and `relations`, and their controls | `libs/features/tools/src/lib/composites/study-visuals/` |
| The model modules, one per drawn study, and the list of them | `libs/features/tools/src/lib/studies/movement/`, `libs/features/tools/src/lib/studies/eip/`, `libs/features/tools/src/lib/studies/poeaa/`, `libs/features/tools/src/lib/studies/study-models.ts` |
| The `states` builder, which reads a simulation's snapshots into the steps the family draws | `libs/features/tools/src/lib/studies/states.ts` |
| The `relations` builder and its layout, which draw a study's nodes, directed relationships and steps as a stack of levels or a graph in columns | `libs/features/tools/src/lib/studies/relations.ts`, `libs/features/tools/src/lib/studies/relations-layout.ts`; the examples under `libs/features/tools/src/lib/studies/geb/` and `libs/features/tools/src/lib/studies/tt/`, the four that run a mechanism as a `*.simulation.ts` with a `*.model.ts`; the family's composite under `libs/features/tools/src/lib/composites/study-visuals/relations/` |
| The enterprise presentations' lookup tables and the helpers they share: a choice by an operation's kind, an on/off input and list joining | `libs/features/tools/src/lib/studies/match-kind.ts`, `libs/features/tools/src/lib/studies/parameters.ts`, `listOf` in `libs/features/tools/src/lib/studies/states.ts`; each `*.presentation.ts` under `libs/features/tools/src/lib/studies/poeaa/` reads its names and token letters from tables keyed by its own id union |
| Movement presentation descriptions and number formatting | `libs/features/tools/src/lib/studies/movement/presentation.ts`, `libs/features/tools/src/lib/studies/number-format.ts`; each first-batch `*.presentation.ts` describes its own run and frames |
| The flow builders: `flowModel` for a flow written step by step, `flowFromMarbles` for one drawn from a marble example that runs | `libs/features/tools/src/lib/studies/flow.ts` |
| The executable marble examples, their specs, and the contract and spec helper they share | `libs/features/tools/src/lib/studies/rxjs/` and `libs/features/tools/src/lib/studies/eip/`, with `marbles.ts` and `marble-testing.ts` beside the RxJS examples |
| Menu composition | `libs/shared/ui/menu/`, imported as `@dotln-angular/ui/menu` |

`join-maps.mjs` validates all eleven declared source digests before writing and
resolves only unique exact relation titles within a work; schema, inventory and
relation checks cover the generated data. The loader reads `tool-v1` only, behind the
explicit `CatalogToken` provider seam. `/tools`
shows the works and the last reading; `/tools/catalog` composes the shelf, contents,
reading, search facets and history through its event-backed facade, and the address owns the open
reading, so Back and a shared link return to it. The last ten
readings and the chosen location persist; the search query and the back stack do
not. Reading mappers present the full source definition and application faces as
prose.

A study’s authored text is stored in lazy message catalogs under `apps/dotln/public/i18n/study*/en.json`;
its record holds keys. `MessageCatalog` loads the required work and shared narration,
and models receive a translator only for presentation. Simulations and raw stream
payloads remain independent of language. A study is authored separately from the source data, as one checked record per concept that a
regenerated join never touches. Its drawing runs from a pure model of the record's parameters,
calling the scene engine where the engine has the behaviour, and a reader can step it, play it on
command and change its inputs. A stream study's drawing is a marble diagram the `marbles` family
reads from the same module its spec runs under the TestScheduler, so the drawing and the test cannot
disagree. A messaging study's drawing is a `flow`: endpoints are boxes and channels pipes, and its
messages step along the lines between them. `flowModel` builds it from steps written by hand;
where the pattern transforms a stream, `flowFromMarbles` builds it from the marble example the
study's spec runs, and the reader can switch to that run's marble diagram at the same step.
Standalone explanations use Angular `@defer` on first expansion:
closed sections create no explanation view, and visited sections keep theirs on
collapse. An enterprise-pattern study's drawing is a `states` register: the example's records
as rows and their states as columns, each object moving between them step by step, built by
`statesModel` from the snapshots the study's simulation produces, so the drawing and the spec
read the same run. A `relations` study steps through a graph of named ideas. Its shape, highlighted
item and reading come from `relationsModel`. The four executable GEB and Team Topologies examples
also use their simulation's results to build that graph. The
design comparisons and their outcome are in the launchpad's
[`docs/evidence/WO-019/design/`](../evidence/WO-019/design/),
[`docs/evidence/WO-020/design/`](../evidence/WO-020/design/),
[`docs/evidence/WO-021/design/`](../evidence/WO-021/design/),
[`docs/evidence/WO-022/design/`](../evidence/WO-022/design/),
[`docs/evidence/WO-023/design/`](../evidence/WO-023/design/comparisons.md), whose first round
the operator delayed (it stays that order's own criterion, WS-001 rule 25), and
[`docs/evidence/WO-024/design/`](../evidence/WO-024/design/comparisons.md), the `relations`
family's thirteen rounds, which the operator ended after the last. Menu behavior and its
small controlled filter composite stay on the lazy Tools path, with overlay
providers supplied there instead of through the eager UI provider.

`docs/dev-reference/architecture/concept-mapping.md` records the UIFA engineer's
exploration purpose, cross-area metaphors, diagnostic mappings, RxJS modelling and
candidate graduation to platform behavior. A tool's typed status measures its
current toy contract, not its conceptual usefulness.

## Publish a change

Branches are `wo-NNN` while an order runs, which the launchpad creates, and
`<type>/<slug>` for the published change. Pull requests target `main` and merge
with a merge commit whose message is the pull-request title. A session never
pushes to `main` or merges, and repository settings change only where an order the
operator dispatched names the setting (WO-010). The registration permits
`repo.push`, `pr.open`, `pr.thread.resolve` and `release.close` through the
operator grant `operator.dotln-angular.publication`; package publication is
denied.

Commits are conventional and in the present imperative. Under rule 20 a member's
pull-request title is a supported gitmoji and a subject, without a conventional
type. `.github/workflows/pr-title.yml` runs `tools/pr-title.mjs`, which preserves
that form, also decorates a conventional title with its type's gitmoji from
`.github/gitmoji-map.json`, and refuses a bare subject.
[WO-027's decisions](https://github.com/DylanBWood/DotLn-Angular/blob/47f7a2f02f1374f2e635260c4a69d528e3e909e3/docs/dotln/evidence/WO-027/decisions.md#wo-027-d003-align-the-standing-instructions)
record the tool and documentation alignment.

The route, draft at verified, is:

1. Once `verification-result pass` places the order in `verified`, the verifier
   opens the draft from the launchpad root before the final-review dispatch.
   This is a step of every order's verification, whether or not the order's
   text names it: the session that records the pass opens the draft and files
   the order's `preview-pr.json` before it ends, because the kit takes a draft
   at `verified` and in no later phase (WO-024-D031). The session opens the
   draft itself and asks nobody
   ([the operator record](../operator/README.md), The draft at verification).
   It writes the draft's body to `docs/evidence/WO-NNN/draft-body.md`, whose
   opening level-one heading is the pull request's title, and runs the order's
   publish as the kit prints it, with nothing added:

   ```sh
   node scripts/worktree.mjs publish WO-NNN
   ```

   The helper pushes the target's working tree and opens a draft pull request for
   the operator and an automated reviewer. It reuses the branch the order's record
   names or derives one from the heading's gitmoji and the order's file name, so
   `# :sparkles: Add courses` and `WO-999-scene-courses.md` give
   `feat/scene-courses`, and the reviewed change keeps that branch. The title and
   the body carry no launchpad identifier, whether an order's, a workstream's or a
   follow-up's: the helper's lint refuses one in a target's pull request, so a
   body written from an order's Objective says such things in words. The flagged
   form that earlier orders name still runs (starter v1.17.0).
2. Final review collects the pull request's threads into the order's
   `preview-pr.json` and gives each a route. A final review opened on starter
   v1.18.0 or later ends with a version 2 record: the reviewer fills in its
   `publication` part in the forms of
   [what each document says](../product/15-what-each-document-says.md#pull-request)
   and runs `npm run release -- render WO-NNN` before the last document gate. The
   command writes `PR.md`, `RELEASE-NOTES.md` and `TARGET-PR.md` in
   `docs/final-reviews/WO-NNN/`, and nobody writes those three by hand: a refused
   line is corrected in the record and rendered again. Where the order declares
   `Target release notes: reviewed`, the rendered `RELEASE-NOTES.md` holds the five
   sections the kit puts on the target's Release.
3. After `final-review-result pass`, the reviewer records the pass, commits the
   order's records on the order branch (the decisions, the evidence directory
   and every verification and final-review report the order has filed, a failed
   verification's with the rest, each since starter v1.14.0 with the
   `PhaseResult` record beside it, `VER-NNN.json` or `FINAL-NNN.json`), then
   runs `npm run resume -- target-records`, which moves the order's decisions,
   reports and records into the target's `docs/dotln/` as one records-only
   commit: the filing reads every report the order's events record
   (`targetRecordSources` in `scripts/lib/target-worktrees.mjs`), so one left
   uncommitted stops it. Since starter v0.122.0 the filing
   refuses a source, or a file a source links, that is uncommitted at the
   launchpad's `HEAD`, and every filed Markdown record ends with a footer naming
   the launchpad commit at which its relative links resolve, while a
   `PhaseResult` record is filed byte for byte; the records pull request pushes
   that commit's history, so a reader of the two public repositories can follow
   a filed record's links.
   WO-039's records were the first filed with the records committed first: their
   footer names `62c22c9` and every link destination resolves there on GitHub (the
   second 2026-11-08 pass, D6); WO-034-D016 records the earlier footer that named
   a commit without them. The launchpad publish form of the order branch refuses
   until the passing final review is in the committed control record (starter
   v0.122.0). The records body is the rendered `docs/final-reviews/WO-NNN/PR.md`,
   whose judgment table carries any criterion-records block the pass's stored-body
   check reads, and the target body is the rendered `TARGET-PR.md` beside it,
   carrying no launchpad identifier (WO-023-D020). The filing leaves links
   that pointed at the moved records without a destination in the instance.
   After it the reviewer runs `node scripts/docs-check.mjs`, rewrites each
   such link in a standing document to the filed copy at the records commit,
   declares the links the order's evidence keeps in
   `docs/control/doc-baseline.json`, and names filed copies by their address
   in the target in the record's `publication` texts, so that the rendered
   files need no edit by hand.
4. The command of step 1, run again once the pass and the filed records are
   committed, publishes the reviewed change: it reuses the draft's branch and pull
   request and marks it ready. Run once more, it publishes the launchpad's own
   records from the order branch in their own pull request, and a further run
   answers that the pull request is already open.

   That publish compares the launchpad's code identity on the order branch with its
   merge base (`reviewedLaunchpadIdentity` in `scripts/lib/release-records.mjs`).
   The identity leaves out root Markdown, `.claude/`, `.agents/` and everything
   under `docs/` but `docs/control/outward-vocabulary.json`, so an order branch that
   changes only those, as most target orders' do, needs no launchpad gate row: the
   helper states the identity itself, and no control record is corrected to bind
   one.

   An order branch that changes anything else in the launchpad, `dotln.config.json`
   included, has another identity, and the publish then requires a passing reviewer
   row: the review session runs `npm test -- --review` in the launchpad order
   worktree at the integrated identity and binds the row to its review with
   `npm run resume -- correct <ordinal> --set productGate=<evidenceRef> --reason <text> <actor-flags>`
   (the execution guide's row on a passing final review that carries no product
   gate). It then commits that correction on the order branch, because the publish
   reads the bound row from committed history, and only then publishes.

These four steps are the whole of an order's publish, review and records steps.
An order names its evidence directory and its final-review directory and cites
this route for the rest: its title is its body's opening heading, and its branch
follows from that title unless the order's record already names one.

The kit admits only that `node` spelling for a registered target, run from the
launchpad root at the phases that make the draft and the reviewed change legal.
Since starter v1.17.0 a publish that a session wrote with only a redirect, a pipe
to `cat`, `head`, `tail`, `cut` or `echo`, or a `cd` to the launchpad's own root
added is run as the kit wrote it: the hook answers with the bare command and
names what it removed. A publish with other work beside it is left as written,
and the host judges it. Raw `git`, `gh` and `npm` forms, `npm run worktree --
publish` included, receive no registered-target admission.

The admission compares only the registration's publication fields (`baseBranch`,
`authorityProfile`, `release`, the roots) and the grants file with `main`'s
committed bytes, so an order that edits its own gate command still publishes. The
publish describes the change from the merge base of the subject and the target's
`main`, and review lint reads the same range, so an order may activate on a
provisional base and publish right.

Each target order's host-qualification record names the exact publish invocation
it ran, the hook's decision and the host's. A prompt or a denial reopens the
literal-host-rules fallback through a self order.

### Public text and contribution checks

Launchpad identifiers (`WO-NNN`, `WO-NNN-DNNN`, `FUP-<16 hex>`, `VER-NNN`,
`FINAL-NNN`, `REVIEW-NNN`, `WS-NNN`) refuse in the branch, the commits, the title
and the composed body, so an order's commits name their change and not the order.
The launchpad's `docs/control/outward-vocabulary.json` lists `reviewTerms`, empty,
so `launchpad`, `gem` and `mask` are ordinary words here. Since starter v1.0.0
the private local-terms list has two classes: an entry under a `refuse:` line,
or marked `refuse:` itself, refuses the publish, and every other entry is
context (a `review:` marker reads as `context:`). A context entry, like a
review word, holds the publish until the reviewer, having read the listed
lines, confirms the printed digest with `--confirm-terms sha256:<digest>`.

The launchpad's `contributions.operatorAuthor` declares the public author identity
read from `git log --no-merges -1 --format='%an <%ae>' main`. The launchpad's
`worktree publish` helper compares every commit author in `origin/main..HEAD` with
that declaration: the operator's own commits need no sign-off, and every other
author needs a matching `Signed-off-by` trailer. Mutable Git configuration grants
no exemption, and the target publish route itself does not run that rule.

### Rules on `main`

As read back on 2026-10-20, the active ruleset targets the default branch with no
bypass actors. Its `pull_request` rule accepts merge commits only,
`required_status_checks` requires the `checks` run from GitHub Actions (app
15368), `non_fast_forward` refuses force pushes and `deletion` refuses branch
deletion. No approving review is required, and the repository deletes a pull
request's head branch on merge. The [active branch rules](../evidence/WO-010/readback-dotln-angular.json)
and [ruleset and repository-setting readbacks](../evidence/WO-010/README.md) record
the applied policy; neither is a fresh inspection of the account's settings.

## Close a release and handle local files

### Release close

The registration declares `release: { "policy": "declared", "displayName": "DotLn Angular" }`.
A target order's release close creates an annotated tag and a GitHub Release
titled `DotLn Angular <tag>`, whose annotation opens with the same title;
[§Releases and where each area came from](#releases-and-where-each-area-came-from)
lists them. The close is authorized to tag and publish the Release under the
operator's direction of 2026-10-19; merging, repository settings and package
publication remain with the operator.

The close reads the launchpad's merged `main` registration and grant, removes the
worktree and the branch, and keeps its retained record under the launchpad's
ignored control directory. Before removal it retains the order's launchpad and
target session journals in the launchpad's closed-journal lane. This instance's
configured window is 720 h 0 min (`docs/control/budgets.json`,
`retention.closed-journal`); routine retention pruning applies after that
window. The [2026-11-03 pass](../planning/passes/entropy-reducer-2026-11-03.md#d9-integrate-the-independent-reviews-and-repair-the-unpublished-receipt)
settles `FUP-64d1967b092ea18a` against the carrying release.
`**Target release notes:** reviewed` on the order makes the Release body the
order's reviewed `RELEASE-NOTES.md` at the merged revision, linted as a target's
text.

### Check the release classification before activation

Every `dotln-angular` order must carry exactly one
`**Target release classification:**` header naming `patch`, `minor` or `major` on
the same line. Run both counts; each must print 1:

```sh
grep -c '^\*\*Target release classification:\*\*' <order>
grep -cE '^\*\*Target release classification:\*\*[[:space:]]*(patch|minor|major)([^[:alnum:]_]|$)' <order>
```

Counting recognized values alone misses a second header with a malformed value.
Since starter v1.0.0 the kit reads an order's header fields from its leading
header alone, the text before its `**Objective:**`: there it counts every
declaration before it reads the value and refuses a valid header beside a
malformed duplicate, naming both lines (since starter v0.119.0, core
WO-257), and a declaration written below the Objective is not read at all.
The header therefore stands above the Objective, where the two
counts stay as the quick read before activation, and
[WO-012-D008](../evidence/WO-012/decisions.md#wo-012-d008), which boarded the
kit defect, is settled.

### What close deletes, retains or refuses

`baseDisposablePolicy: "judge-only"` keeps the clone's base-checkout output after
the same ignored-material and filesystem judgment. The target worktree's declared
disposable output is still deleted. `loadConfig` composes the class's declaration,
`classes.angular-nx-monorepo.disposable` in `dotln.config.json`, into this sorted
list of thirteen entries:

```json
["**/node_modules",".angular",".nx",".runtime","__screenshots__","coverage","dist","docs/control/local","out-tsc","playwright-report","test-output","test-results","tmp"]
```

Every entry but the first is a literal path relative to each checkout, not a
directory-name glob: `test-output/result.json` is covered, while
`apps/example/test-output/result.json` is not. The scaffold's build and the Nx
Playwright preset use paths under root `dist`; a later generator or configuration
that introduces nested output must identify its exact path before extending the
declaration. Never declare `apps/` or `libs/` as disposable. The preview and the
close receipt name the base policy and the retained output, and keeping
dependencies and caches avoids the base reinstall the default `delete` policy
requires.

`**/node_modules`, which the kit admits since starter v0.112.0, is the one pattern.
It matches a directory named exactly `node_modules` at the root or at any depth,
such as the Vitest caches under each project root that carries a Vite config, so a
new project needs no entry of its own; a source path, or a directory whose name
only begins with `node_modules`, stays unmatched. The order that adopted it records
its probe in the launchpad's
[`docs/evidence/WO-023/cleanup-declaration.md`](../evidence/WO-023/cleanup-declaration.md).
The pattern changes only what matches: selection is still ignored-only, tracked
files and the filesystem judgment still refuse, and journal retention is unchanged.
`.runtime` is what the kit's temporary-root module writes into whichever repository
a session runs in, so the target's `.gitignore` carries `/.runtime/` as well and an
untracked file there cannot fail the close's clean check.

The bounded probe wrapper and the kit's other local diagnostics write under
`docs/control/local/` in the target worktree, among them
`docs/control/local/harness/memory-incidents.jsonl`. Treat that directory as private:
the target ignores it and it stays out of review packets. Before deleting the
remaining declared output, release close retains the kit's target session journals
and change reviews in the launchpad's retained lane for the order. The kit also
recognizes its released writer, verified runtime snapshots and temporary-root
ledger; a held writer or unrecognized material still refuses close. The
[kit guide](../KIT.md#owned-cleanup-and-retention) states the ownership checks.

These stay undeclared, and an undeclared ignored file refuses close in either
checkout:

- `.env` and `.env.*`
- `apps/dotln/src/environments/environment.local.ts`
- `apps/dotln/src/environments/public-config.local.ts`

A target order removes generated local environment files after the checks that
create them and records the removal; local material in the base checkout remains
the operator's responsibility.

`judge-only` also refuses when retained base output collides with a path the
fetched base tracks: `judge-only output collides with fetched tracked paths`. The
base merge uses `--no-overwrite-ignore`. Move the output outside the conflicting
paths before retrying; changing the registration back to `delete` is a separate
reviewed policy change, not an automatic cleanup fallback.

### Keep starter tags separate

The launchpad clone's shared Git configuration sets `remote.upstream.tagOpt` to
`--no-tags`. That setting is local to the clone and no pull request carries it, so
ordinary upstream fetches do not follow the starter's tags. Preview a named
starter release from a non-tag ref:

```sh
git fetch --no-tags upstream refs/tags/vX.Y.Z:refs/upstream-releases/vX.Y.Z
```

Use that ref for the detached preview worktree and `preview --from`; no local tag
is created or deleted. Keep starter and core tags off the fork's `origin`. The
original setting readbacks are in the [WO-011 evidence](../evidence/WO-011/README.md).

## Versions, provenance and recovery context

### Installed versions

Versions were read from the target's `package-lock.json` and `.node-version` at the
last reviewed source; Node's patch level and npm are this host's. They are
observations, not floating recommendations.

| Group | Versions |
| --- | --- |
| Runtime and workspace | Node 26 (`.node-version`; 26.9.0 observed), npm 11.19.1, Nx 23.3.0, TypeScript 6.0.3 |
| Angular | Angular 22.2.3, Angular Aria 22.2.3, CDK 22.2.3 |
| Tests and Storybook | Vitest 5.0.5 with aligned UI and coverage packages, Playwright 1.64.1, Storybook 10.6.3, axe-core for Playwright 4.14.0 |
| Foundations | Transloco 8.4.0, Ramda 0.32.0, Ramda Adjunct 6.1.0, AnalogJS 2.9.1 |
| State and mocks | NgRx Signals 22.0.1, Angular Architects NgRx toolkit 22.0.0, MSW 3.0.3, RxJS 7.8.2 |
| Other | Ajv 8.20.0, Inter variable font 5.3.0, sass-embedded 1.105.2, ESLint 10.13.0, Prettier 3.9.10 |

### Releases and where each area came from

Each order's merges, verifications and reviews live in its records (`docs/dotln/`
in the target; `docs/evidence/`, `docs/verifications/` and `docs/final-reviews/`
here) and in Git. Earlier versions of this profile are in
`git log -p -- docs/repositories/dotln-angular.md`.

| Target release | Order | Pull request | Merge commit | Published |
| --- | --- | --- | --- | --- |
| `DotLn Angular v0.1.0` | WO-006 | #4 | `90fa6e8d879cb499107ff79d1051c200d17c1cbc` | 2026-10-21T21:14:44Z |
| `DotLn Angular v0.2.0` | WO-007 | #5 | `2ab4f28501628cf95dd0102c42440fd7de9f8055` | 2026-10-24T16:26:54Z |
| `DotLn Angular v0.3.0` | WO-013 | #6 | `83184879358a30a60596aea983d587ed5681ea9d` | 2026-10-25T22:42:09Z |
| `DotLn Angular v0.4.0` | WO-014 | #7 | `1c3a4ff24e38d179d0fd1ad910bc6719c2740045` | 2026-10-26T12:34:52Z |
| `DotLn Angular v0.5.0` | WO-019 | #8 | `38f8afd6e1507483c58a662f2df7c3974dfd62b0` | 2026-10-29T00:47:51Z |
| `DotLn Angular v0.6.0` | WO-015 | #9 | `6268de9fc3cae84bf66091c1fbcc30d344411cd2` | 2026-10-30T21:49:17Z |
| `DotLn Angular v0.6.1` | WO-026 | #10 | `eb9eeec80eec0cfacbd973351222cab39fdc7919` | 2026-10-31T19:15:55Z |
| `DotLn Angular v0.7.0` | WO-020 | #11 | `4c21c586634ac8a5ab5dba9852cd7da81c6d6ee9` | 2026-11-01T00:54:57Z |
| `DotLn Angular v0.8.0` | WO-021 | #12 | `c0e5a36008828ec5b742d6e740efff619f3cedbe` | 2026-11-01T09:35:01Z |
| `DotLn Angular v0.9.0` | WO-022 | #13 | `55b59c9133056c1d6471274a9676a7d5649196ac` | 2026-11-01T19:43:12Z |
| `DotLn Angular v0.10.0` | WO-028 | #14 | `48c7f8e6916692bca833c4985e2cf95978ab2c06` | 2026-11-05T15:09:43Z |
| `DotLn Angular v0.10.1` | WO-027 | #15 | `d7d842dc4fdbde03099695933a448d9632fa4335` | 2026-11-06T19:44:24Z |
| `DotLn Angular v0.10.2` | WO-034 | #16 | `9637f73539e387b46f65855db78f3c4b5285e561` | 2026-11-07T05:10:15Z |
| `DotLn Angular v0.11.0` | WO-023 | #17 | `f99580f10803bfaa5abae7cd8b0af3b6eeaf8ed3` | 2026-11-08T00:51:05Z |
| `DotLn Angular v0.11.1` | WO-039 | #18 | `eb9d227483e30164105da077f50673789d1e5c9f` | 2026-11-08T21:12:53Z |
| `DotLn Angular v0.12.0` | WO-036 | #19 | `6eef542987ab2183817baba329a64373cb61b157` | 2026-11-15T23:31:07Z |
| `DotLn Angular v0.13.0` | WO-037 | #20 | `08b4a7f717dedf5e7c971b1e7d700697ba61f44f` | 2026-11-19T14:47:51Z |
| `DotLn Angular v0.14.0` | WO-024 | #21 | `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5` | 2026-11-21T07:10:47Z |
| `DotLn Angular v0.15.0` | WO-047 | #22 | `0f03947b3b13466f3b5a12e8113eb0bc810e411a` | 2026-12-01T02:05:24Z |
| `DotLn Angular v0.16.0` | WO-048 | #23 | `220a2487acb6271741aee7bc47a426885d3bb6de` | 2026-12-14T05:30:42Z |
| `DotLn Angular v0.17.0` | WO-049 | #24 | `764d205b37d362028e8ee0c27d3f0c6df5e2923d` | 2026-12-15T02:35:40Z |
| `DotLn Angular v0.17.1` | WO-040 | #25 | `b8e6fd0498476229bbd2f842d52ea960c77b04dd` | 2026-12-15T19:06:39Z |

| Area | Order |
| --- | --- |
| Workspace, tooling and CI | WO-004 |
| Core, utils, i18n and the test kits | WO-005 |
| The taxonomy, the house `ui` library, the shell layout and the board | WO-006 |
| Events, stores, data access, MSW and persistence | WO-007 |
| The sub-app menu and the arriving routes | WO-013 |
| The catalog pipeline | WO-014 |
| The reading surface over the catalog and the Arrive study | WO-019 |
| The scene engine and soldier scene | WO-015 |
| Field geometry, editable walls and obstacles, route search, following and replay | WO-036 |
| Streaks, the two animation aims, counted hits, knockout and squad re-formation | WO-037 |
| Health, damage and seeded critical hits, the frame's contact feed, floating numbers, health bars, the layer switches, the second scene schema and the shelf of demo scenes | WO-047 |
| Needs, errands to props, the three ways a piece chooses, need marks, errand lines and the Camp demo | WO-048 |
| Courses, the figure, the live deck, the attempt runner and its workers, the ghost and rolled courses | WO-049 |
| The study record, the `motion` and `timeline` families and the movement studies | WO-020 |
| The `marbles` family and the RxJS studies | WO-021 |
| The `flow` family and the messaging studies | WO-022 |
| The shared description-object helpers and number formatter the study presentations share, and the study guards | WO-034 |
| The `states` family, the enterprise pattern studies and their executable models | WO-023 |
| The `relations` family and the Gödel, Escher, Bach and Team Topologies studies | WO-024 |
| The enterprise presentations' compiler-checked lookup tables, the `states` builder's inferred transition, the one model-study loader, the chart axes and the narrow register's heading rule | WO-039 |
| One presentation shape across both movement batches, the flow studies' state sentences and the chart label sizes read from the stylesheet | WO-040 |

### Recovery context

History stays here only where it explains a boundary or a recovery route:

- **The publication range.** WO-013's draft on a provisional base was refused
  because the kit described the activation-base range. Starter v0.96.1 moved the
  publish to the merge base and v0.97.1 moved review lint to the same range, which
  is the route §Publish a change describes. See the
  [WO-013 evidence](../evidence/WO-013/README.md) and the target's
  `docs/dotln/evidence/WO-013/decisions.md` (D008, D010, D015 to D019).
- **Bundle placement.** WO-014's first verification rejected avoidable initial
  bundle growth to 530.37 kB. Moving the menu stack to the lazy Tools path and
  curating the utility exports brought it to 376.91 kB and added `check:bundle`
  and `perf:sample`. See the [WO-014 evidence](../evidence/WO-014/README.md) and
  the target's `docs/dotln/evidence/WO-014/decisions.md` (D011, D016 to D028).
- **Acceptance by use.** Rules 24 and 25 are why a green gate does not accept a page.
  Read [acceptance by use](../planning/passes/acceptance-by-use-2026-10-26.md) and
  [the v0.100.0 pass](../planning/passes/standard-pass-v0-100-0-2026-10-28.md).
- **Target writes under Claude Code.** The kit refused WO-019's first Claude Code
  target write. Starter v0.101.0's executor-only `target-worktree` grant is the
  route. See [the v0.101.0 pass](../planning/passes/standard-pass-v0-101-0-2026-10-28.md)
  and the target's `docs/dotln/evidence/WO-019/decisions.md` (D022, D023).
- **A defect after the final review passes.** The lifecycle has no repair phase
  there, and the closed-phase publish helper refuses a head that differs from the
  records commit. WO-015's CI failure was corrected under `operator override:`,
  pushed with Git over the same pull request and recorded in
  [its control segment](../control/orders/WO-015.jsonl) and the target's
  `docs/dotln/evidence/WO-015/decisions.md` (D022).
- **The dispatch bound.** `node scripts/features.mjs stops` shows the level
  of `dispatch-bound` in this instance. At its current advisory level a
  gate, bounded probe or worker can proceed when the recorded allowance
  is exhausted. An explicit allowance for a dispatch is recorded with
  `npm run resume -- accept-overrun` as WS-001 rule 25 describes.
  [WO-015's control segment](../control/orders/WO-015.jsonl) contains a worked example.

## Upstream and copied-contract references

- `nrwl/nx@23.3.0 astro-docs/src/content/docs/technologies/angular/`: the
  generators every project is created with; the target's generator log records
  each invocation.
- `angular/angular@v22.2.3 adev/src/content/best-practices`: the style guide and
  performance guidance house rule 1 defers to.
- `ngrx/platform@22.0.1` (`@ngrx/signals` with the Events plugin) and
  `angular-architects/ngrx-toolkit@22.0.0` (`withCallState`, `withStorageSync`,
  `withDevtools`), installed by WO-007 (WO-007-D002), with MSW 3.0.3 answering the
  app's own API in development and tests; the versions are read from the installed
  declarations.
- `angular/components@v22.2.3 src/aria` and `src/cdk`: the behavior libraries
  WO-006 wraps (Angular Aria, stable since v22 and MIT; the CDK's overlay, a11y and
  dialog entry points). No vendor component library is installed (planning pass of
  2026-10-21, D2). PrimeNG 22.x ships under the PrimeUI License with a required
  key and its last MIT release peers Angular 21, so it is not a candidate.
- `DylanBWood/DotLn@a54f8d6520ed54d05e5209455c67541562716404`
  `packages/console/uifa-board-v1.schema.json`, `packages/console/README.md` and
  `docs/product/04-interfaces.md` (§Plural UI hosts, one projection contract;
  §Actor board v0; §Later console hosts; §Console parity contract v1): the view
  model the `board` feature renders and the host rules WS-001 restates. The schema's
  SHA-256 is `7d20e785c718b4b601f45a9c351461955666ea16d49f17ae6d8fde0676629cd3`.
  WO-006 pins its commit and digest in its decisions and the generator log; the pin
  is reported stale by `resume: status` and is never a live dependency, and the app
  keeps the shape as its own API's response contract.
- The launchpad carries the same bytes as a kit file,
  [`packages/console/uifa-board-v1.schema.json`](../../packages/console/uifa-board-v1.schema.json),
  beside
  [`packages/console/runtime-status-v1.schema.json`](../../packages/console/runtime-status-v1.schema.json)
  (SHA-256 `600bb73ab38b663a8356f305e6080729689b71f99bdd32665f634d7537b29bed`). The
  target keeps its committed copy, because it never depends on the launchpad.
- `DylanBWood/DotLn@c670e6288ecb221ef2416cef06f920006866bc5d`
  `packages/skeleton/src/console-loopback.ts` (core WO-225, starter v0.93.0): the
  resident's loopback serves `GET /uifa-board-v1` and `GET /runtime-status-v1` to a
  caller on `127.0.0.1` with the bound port in `Host`, a local `Origin` or none,
  and `Authorization: Bearer <token>` from the resident's
  `console-loopback-v1.json` descriptor, with `503` in the console refusal shape
  when a projection is unavailable. WO-007 retains only this response shape for the
  app's own API. Neither the resident nor its token is a data source for this app.
