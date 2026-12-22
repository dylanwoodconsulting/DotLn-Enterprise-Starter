# WO-035 — Every string on screen through the message system: the catalog's mined text, 3,463 rows' titles, definitions, places, provenance notes, hook clauses, untyped reasons and typed faces, registered with the translator from the loaded rows under one scope per work, the catalog's own words for works, scenes, row types, kinds and statuses, the Tools home, the shelf, the contents, the reading, the search and the scene's rail, inspector, log and saved list rendering through the translator, a missing message failing closed, and the checks that refuse the next exception

**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer xhigh.
**Track:** delivery
**Release classification:** none; a target order records no launchpad release.
**Repository:** dotln-angular @ 6eef542987ab2183817baba329a64373cb61b157
**Target release classification:** minor
**Target release notes:** reviewed
**Cost:** adds a pure derivation of a work's on-screen messages from its
rows, `libs/shared/catalog/src/lib/catalog-messages.ts`, with its spec over
every bundled row; a run-time registration of a scope's messages and a
translator that fails closed in `MessageCatalog`
(`libs/shared/i18n/src/lib/message-catalog.ts`); the translating read path
in `ToolsFacade`, `ToolsHomeFacade` and `SceneFacade` (the scene's route
gains `provideMessageCatalog()`); the reading mapper, the composites
`concept-reading`, `contents-list`, `work-shelf`, `catalog-search` and
`reading-history`, the catalog page and the Tools home, and the scene's
rail, inspector and log mappers, with the course page's mapper and
facade that WO-049 added (`course-mapper.ts` for the deck,
`course.facade.ts` for the hand), rendering translated view models; the
catalog's own words (work titles, scene labels, row types, kinds and
statuses) as messages in `apps/dotln/public/i18n/en.json`; specs under a
prefixed test language; two e2e cases for WO-028-D054; the crawl helper and
its records under `docs/evidence/WO-035/`; and the documents (`catalog.md`
§Data and provenance, §Loading and state and §Reading and studying,
`catalog-rules.md`, conventions §9); about 30 source files; adds no runtime
dependency, no npm script, no committed message catalog, no page, no family
and no round. Removes the `titles` maps from the study catalogs
(`studyAifg`, `studyEip`, `studyPoeaa`, `studyRxjs`, and the `studyGeb`
and `studyTt` that WO-024 landed) with their
requirement in `tools/scripts/catalog/check-study-messages.mjs`, the
English work titles from `libs/shared/catalog/src/lib/reading.ts`, and the
persisted English title as the source of the Tools home's last-reading
link. Wall-clock: about 6 h 0 min to 8 h 0 min of executor work plus the
fixed cycle (the planner's estimate); unknown until run. Registration time
and memory per work in the served build: unknown until run, measured in
step 12. Context bytes: the loader, the store, `reading.ts`, the three
facades, the reading mapper, the composites, `MessageCatalog` and the
scene's mappers and templates (102 KB measured at the base), `catalog.md`
and `catalog-rules.md` (58 KB), the i18n conventions, WS-001 rules 9 and 21
and G3, WO-028-D042, D044 and D054, this order; about 300 KB for the
executor. Commands added in the target: none. Tokens: unknown until run.
Steps: 16. Re-mints: none. Refutations paid: this pass's receipt.
**Nomination provenance:** the operator's direction of 2026-11-04 at
WO-028's first final review (ignored capture
`docs/intake/notes/wo028-final-review-translations-2026-11-04.md`, SHA-256
`f4f42e5c934cb06ed012351256de90a78b6f8f04ca5b5fff0de93955774f18c6`;
WO-028-D039 to D041): there is a hard rule that all of the text is in
translations, and a string the operator can see on screen is user-facing;
WO-028-D044 and register row `FUP-277d3741530b7979`, which asked the next
planning pass to settle translation ownership for the mined catalog
definitions; WO-028-D054 and `FUP-86db793258214c51`, the missing message
that renders its key; the operator's rule 23 (the works' material enters
committed files as data), which this order keeps. Planner-synthesized by
the [2026-11-05 pass](../planning/passes/standard-pass-v0-117-0-scene-reminders-2026-11-05.md)
(D4). Opaque identifier, not a priority. Amended by the 2026-11-09 pass
([planning document](../planning/passes/standard-pass-v0-122-1-open-orders-rejudged-2026-11-09.md) D7):
the base moves to `eb9d227`; the committed generated catalogs give way to
registering each work's on-screen text with the translator from its loaded
rows, with a second language as a `catalog<Work>/<lang>.json` file; the
field list is corrected against the templates (hook clauses, untyped
reasons, the typed rows' faces, the persisted last-read title, the work
titles and the catalog's other own words added; `analog.clause`, which no
template renders, removed), and the criterion tests the same list; the
studies' `titles` maps give way to the one resolver; failing closed moves
to the translator the facades use; search is placed in `reading.ts`, the
attack script is cited in the launchpad, a criterion that passed at the
base gains a control, `studyPoeaa` and the counts are corrected; the order
is sequenced after WO-024 and WO-044. Amended by the 2026-12-13 pass
([planning document](../planning/passes/standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md)):
the counts and line references are read again at `0f03947`, the combat
rows' board words stay messages in their tables, criterion 4 states that a
missing message is a visible failure (WS-001 rule 9), the testing copies,
WO-024's merge and the order's place after WO-044 are named, step 9's
check covers every scene fixture, criterion 8's memory observation has a
fallback, the title is in the operator's form, and the draft at verified
is a named step of the verification (WO-024-D031). The pass's reviews then
added: a missing row message fails its own work and no other, a title the
Tools home cannot read is a visible failure with its retry, the prefix
criterion opens the scene's two request notices, the check for a `titles`
map is a tooling case the target's guard admits, and the publish steps and
the dependency check are cited from the profile. A second round then added:
the studied page fails one work's group and keeps the others, a link to a
concept whose title cannot be read stays a link without a name, and criterion
4 reads both, and a search that spans two works, through their retry. The
third round then added: criterion 4's two retries change only the scope's next
response, so Try again has to ask for the scope again, and its later
paragraphs are rows of its first block, the text the lifecycle binds.
**Depends on:** WO-028 merged (hard: the `MessageCatalog` route, the
`StudyTranslate` boundary and the work-level study catalogs this order
extends to the mined rows). WO-023 merged (reference-only: it removed the
`tool-v0` reader from `catalog-loader.ts` and added the `studyPoeaa`
scope). WO-024 merged (reference-only: it added the `studyGeb` and
`studyTt` scopes with their `titles` maps and edited `catalog-loader.ts`'s
study chunks; DotLn-Angular #21, released as `DotLn Angular v0.14.0`).
WO-044 (hard: it lands `/tools/studied` and its `StudiedFacade`, which
steps 5 and 10 route through the translator, with the links from the Tools
home into each work, the studied counts on chapter rows and the marks on
nearby links). WO-049 (hard, merged as DotLn-Angular #24: it landed the
scene's course page with its facade and `course-mapper.ts`, and the
feature's one source of tools, `scene-tools.ts`, which steps 2, 9 and 10
and criteria 1, 2 and 4 use).
**Workstream:** WS-001

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-028",
    "relation": "hard",
    "reason": "the MessageCatalog route, the StudyTranslate boundary and the work-level message catalogs this order extends from the authored studies to the mined rows"
  },
  {
    "workOrderId": "WO-023",
    "relation": "reference-only",
    "reason": "merged: it removed the tool-v0 reader from catalog-loader.ts and added the studyPoeaa scope whose titles map this order removes"
  },
  {
    "workOrderId": "WO-024",
    "relation": "reference-only",
    "reason": "merged: it added the studyGeb and studyTt scopes with their titles maps and edited catalog-loader.ts's study chunks"
  },
  {
    "workOrderId": "WO-044",
    "relation": "hard",
    "reason": "it lands the studied page and its StudiedFacade, which steps 5 and 10 route through the translator, and changes the Tools home, the contents and the study's nearby links"
  },
  {
    "workOrderId": "WO-049",
    "relation": "hard",
    "reason": "it lands the scene's course page with its facade and course-mapper.ts, and the feature's one source of tools, which steps 2, 9 and 10 and criteria 1, 2 and 4 use"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-001-dotln-angular.md`
(house rules 9, 15, 21, 23, 24, 25, 26, 29 and 30; §The app and its
sub-apps, G3); `docs/operator/README.md` (§What the operator wants: every
string on screen in the message system); `docs/repositories/dotln-angular.md`
(§Run the app and its checks, §Registered gate, §Publish a change); the target's
`docs/dev-reference/architecture/catalog.md` (§Data and provenance, §Loading
and state, §Reading and studying, §The record),
`docs/ai-reference/catalog-rules.md`,
`docs/dev-reference/workspace/conventions.md` §9 and §23, and
`eslint.config.mjs`'s `depConstraints`; WO-028-D042, D044 and D054 in the
target's `docs/dotln/evidence/WO-028/decisions.md`; the launchpad's
`docs/evidence/WO-028/ver-003/message-attack.mjs` and
`message-attack.json`.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
Tools and sees their last reading named; they open the catalog and read the
shelf, a contents page and readings exactly as before: the same titles,
definitions, places and provenance notes, the same suggested connections,
the same reason an untyped concept has no experiment yet, the same faces
sentence and starting values; they search for a word in a definition and
find the row; they follow a study's nearby link; they open the scene's free
play at `/scene?scene=the-twenty`, choose
a tool on the rail and read its definition and parameters in the
inspector, and see the log and a saved composition named. Nothing on screen
has changed, and that is the point: every one of those strings now arrives
through the message system, so that a second language is one file per work
away and a missing message is a visible failure with Try again rather than
a key on the page. What the operator learns is that the hard rule now
covers the last text that was outside it; what they decide is when a second
language is worth adding.

**Observed gap (checked 2026-11-19 at `6eef542`; read again on 2026-12-22
at `b8e6fd0`, `DotLn Angular v0.17.1`):** the eight bundled
`libs/shared/catalog/src/data/tools-*.json` files hold 3,463 rows. At
`220a248`, 145 have typed transforms, 1,891 have an untyped transform and
1,427 are background rows, and the fields this order registers contain
1,483,834 UTF-8 bytes, counting each field occurrence. Definitions
contribute 549,464 bytes, place fields 340,793, provenance notes 165,476,
untyped reasons 155,617, hook clauses 117,229, titles 104,018, titles of
unlinked relations 30,018 and the typed rows' observables, metric names,
parameter names and units 21,219. WO-048, merged as DotLn-Angular #23,
typed four of those rows (`aifg-a:346`, `349`, `350` and `351`) and added
the rail group `mind`, two layer switches and the Camp demo to the scene.
WO-049, merged as DotLn-Angular #24, added messages to the scene and no
catalog row, and this order's executor measures the figures again at the
integrated base.

In Tools, the reading, contents, search, history and catalog page bind the
mined fields. The scene's rail and inspector bind definitions and derive
labels in their mappers. The log, notifications and saved compositions
also use row titles. The rail's Ways group from WO-036 and its `fight`
group from WO-037 exercise the same translation boundary. For the five
`combat.*` rows (`aifg-a:161`, `162`, `163`, `166` and `167`) the reading
and the inspector already name the faces and parameters through board-word
tables of messages, `tools.boardWords.*` in `reading-mapper.ts` (lines 73
to 101, applied at lines 181 to 183) and `scene.boardWords.*` and
`scene.inspector.*` in `scene-labels.ts`'s `faceWords` and `paramWords`,
falling back to `readable()` for a word a table lacks; for those rows the
inspector shows an authored definition in place of the row's
(`scene.facade.ts` lines 328 to 335); and `study-messages.spec.ts` lines 5
to 25 hold the words. The inspector's two tables name the four `mind.*`
rows' faces and parameters as well (`scene-labels.ts` lines 15 to 18 and 39
to 49, applied at `scene.facade.ts` lines 353 to 358), while the reading's
table is applied to the combat rows alone. The catalog's own words are app literals or raw values:
the work titles (`reading.ts` lines 18 to 27), the shelf's scene label
(`work-shelf.ts` lines 37 to 39), the row type in the place line
(`concept-reading.html` line 3) and the kind and status facet options
(`tools.facade.ts` lines 113 to 117). The Tools home names the last reading
from an English title persisted in browser storage (`catalog-store.ts`
lines 37, 62 to 70 and 120; `tools-home.ts` line 33). `analog.clause`
(116 KB) is rendered by no template. The study catalogs (`studyAifg`,
`studyEip`, `studyPoeaa`, `studyRxjs`, `studyGeb`, `studyTt` and
`studyCommon`) carry the 120 authored studies' text since WO-028, WO-023 and
WO-024, and at `0f03947` the six work catalogs repeat 346 mined titles in a
`titles` map keyed by row id (89, 66, 47, 89, 26 and 29 in that order), each
equal to its row's title, read by one resolver (`tools.facade.ts` line 99)
and required by `check-study-messages.mjs` lines 151 to 153. The catalog
page loads every work when it opens (`catalog-store.ts` line 146, `load()`
with no work), so no work's text is lazy on that page. A message missing
from a loaded catalog renders its key: the `t` pipe's handler and
`MessageCatalog`'s translator both answer with the key in production
(`missing-translation-handler.ts` line 14; `message-catalog.ts` line 27),
and WO-028's VER-003 recorded 19 raw keys on an empty study catalog and 14
on one without the study (D054). `i18n:check` reads templates;
`catalog.md` §Reading and studying says a record field is not an exemption
while the mined rows still are one.

**Design:**

- **Data stays data** (rule 23). `tools-*.json` remain the mined record
  with its provenance and the one place the English lives. No message
  catalog is generated from them and none is committed.
- **The list.** These are the strings this order routes through the
  translator; the derivation, the specs and criteria 2 and 3 use this list.
  A row's text, per row, in its work's scope: `title`; `definition`;
  `place.part`, `place.chapter`, `place.section` and `place.subsection`;
  `verified.note`; each `hooks[].clause`; an untyped row's
  `faces.transform.reason`; the `title` of a `related` entry whose `id` is
  null (one with an id reads the other row's title message); and a typed
  row's `faces.observable` entries, `faces.toyMetric` entries and each
  parameter's `name` and `unit`, whose English is today's `readable()` form
  so nothing on screen changes. A parameter that names its values in its
  `unit`, as Separation's falloff does (`1 linear; 2 inverse square`), has
  each value's name as a message of its own, keyed by the value. The
  numbers stay data and `paramChoices` in `tool-mapper.ts` still reads them
  from the row, so a translated unit can never lose a choice, and a name
  the scene's own table of choices lacks shows in the reader's language on
  the inspector (at `b8e6fd0` it is the row's English word, `#choiceLabel`
  in `scene.facade.ts`).

  Where the reading or the inspector names a
  face or a parameter through a board-word table of messages, as both do
  for the five `combat.*` rows, and the inspector for the four `mind.*`
  rows, at `220a248` (`tools.boardWords.*` in `reading-mapper.ts`;
  `scene.boardWords.*` and `scene.inspector.*` in `scene-labels.ts`), those
  words stay messages in their tables and are what
  shows, the row's registered message shows only for a word the table
  lacks, and the inspector keeps its authored definitions for those rows, so
  nothing on screen changes there either (criterion 6). A course's deck
  names a parameter through `knobLabels()` (`scene.courses.knobs.*` in
  `scene-labels.ts`) and a choice through its own table in `knob-deck.ts`
  (the scene's choices with `scene.courses.linear` and
  `scene.courses.inverseSquare`); both tables stay messages as the
  board-word tables do, and only a name a table lacks falls back to the
  row's word, through its registered message. The catalog's own
  words, in `apps/dotln/public/i18n/en.json`: the work titles, the scene
  type labels (the shelf's and the faces'), the row types, and the kind and
  status facet options. Where they show: the Tools home's last reading, the
  shelf, the contents, the reading, the search results, the history, the
  studied list, the study's nearby and next links, the facets, the
  scene's rail, inspector, log, request notices and saved list, and the
  deck and hand of a course, which name a tool by its title.
  `analog.clause` is not on the list: no template renders it, and it stays
  data until an order shows it. Text the operator types (a composition's
  note) is theirs and stays as typed.
- **Registration.** `catalog-messages.ts` derives a work's messages from its
  rows, keyed `catalog<Work>.<row id>.<field path>` with the row id as the
  study catalogs' `titles` keys already write it
  (`catalogAifg.aifg-a:111.definition`). `@dotln-angular/catalog` is
  `type:data-access` and may not import `type:i18n` (rule 15;
  `eslint.config.mjs` `depConstraints`), so the derivation is the catalog
  library's and the registration the features': when a facade has a work's
  rows (`ToolsFacade` from the store, `SceneFacade` from its load), it
  registers that work's messages for the default language through a new
  `MessageCatalog` method built on the installed Transloco's own API for
  setting a scope's translation at run time (`@jsverse/transloco` 8.4.0,
  `TranslocoService.setTranslation` with the scoped language
  `catalog<Work>/en`; verify at step 1, with whether a registered scope is
  then fetched). A registered scope is never fetched in the default
  language. The catalog page registers every work, since it loads them all;
  the scene registers AI for Games, and every work when it loads the whole
  catalog to name a request notice.
- **A second language** is `apps/dotln/public/i18n/catalog<Work>/<lang>.json`,
  loaded through the `MessageCatalog` route the study scopes use; it
  supplies that work's text in that language in place of the registered
  English, and a key it lacks is a missing message. No such file is added
  here.
- **Rendering.** Every screen renders the list's text through the facades'
  translator: the facades build view models whose strings are translated,
  and the composites render those strings. No template binds a row field,
  and no row key goes through the `t` pipe, whose handler answers with the
  key in production. The place line's and the faces' joins use messages
  (`tools.reading.separator` exists) rather than the literal separators of
  `reading-mapper.ts` lines 24, 30, 35 and 36. Resolved row text keeps
  `translate="no"`, as `catalog.md` §The record already has resolved study
  content keep it, so a browser does not translate it again.
- **Search.** `searchReadings` (`reading.ts` lines 104 to 118) matches the
  translated title and definition its caller supplies, so a search finds
  the active language's text; it covers every work because the page has
  loaded them all.
- **The Tools home** names the last reading through the translator: it
  loads that reading's work through the loader, which caches it, registers
  it and reads its title; the untitled link shows while it loads and when
  the load fails. Where the work loads and its scope lacks the title, the
  home says beside the untitled link that the reading's name could not be
  read, with Try again, which reads the scope again and names the reading
  once the title is there; it shows neither a key nor the row's English.
  The persisted `lastTitle` is no longer what the home shows.
- **The scene's saved list** names a composition from its steps' titles
  through the translator; the `title` stored in the composition stays in
  the record as written.
- **One resolver for a row's title.** The study's nearby and next titles
  (`tools.facade.ts` line 99, the only reader of a `study<Work>.titles.<id>`
  key at the base) read the row's `title` message in its catalog scope; the
  `titles` maps leave the study catalogs, and `check-study-messages.mjs`
  stops requiring them and refuses one that remains.
- **Fail closed** (D054). `MessageCatalog`'s translator raises on a key that
  its language's loaded messages lack, under the production configuration as
  under development, apart from the global missing handler; the facades'
  failure paths catch it. A study message missing reaches the study's failure
  state with Try again (`tools.study.failed`).

  A row message missing fails the work whose scope lacks it and no other: the
  catalog page keeps its shelf and shows that work's failure alert with Try
  again where its contents and reading would be, the lists that span works
  (the search results, the history and the studied list) leave that work's
  rows out and say so, the studied page, which lists the studies by work,
  shows that work's group as its failure line with Try again and keeps the
  other groups, Try again reads that scope again, and another work and the
  scene render from their own scopes.

  A title read from another work's scope fails where it is shown and no
  further: a study's nearby or next link to a concept of a work whose scope
  lacks the title stays a link and says, in a message of the page's own, that
  the concept's name could not be read; the study it stands in is otherwise
  whole, and the failure and its retry stay with the work whose scope lacks
  the title.

  In the scene a missing message reaches the rail's failed state with its
  retry. The reader never sees a key, nor a row's English in place of its
  message: a missing message is a visible failure (WS-001 rule 9). D054's two
  cases, an empty study catalog and one without the opened study, each
  answered 200, become e2e cases; the launchpad's
  `docs/evidence/WO-028/ver-003/message-attack.mjs` reproduces them at the
  base.
- **Checks.** The derivation's spec runs over every row of every bundled
  work and asserts that every listed field present on a row has its key. A
  prefix spec renders the catalog page, the Tools home and the scene page
  under a test language in which every message of the root, study and
  catalog scopes carries a visible prefix, and asserts that every visible
  text node of the listed surfaces carries the prefix, apart from numerals,
  punctuation and text the operator typed. Interpolated row fields have
  distinct translated values so an outer message cannot hide raw values.
  The integrated base renders those fields in English and fails the check. The test language lives in the specs and
  ships nowhere. `npm run i18n:check` keeps covering the templates and the
  root and study catalogs.
- **Documents.** `catalog.md` §Data and provenance states that the data
  files are the one source of the English and the registered scopes their
  messages; §Loading and state and §Reading and studying describe the
  registration, the fail-closed rule, the search and the Tools home's last
  reading; `catalog-rules.md` and conventions §9 state that every string on
  screen, mined or authored, is a message, with no exemption.

Rejected: committed message catalogs generated per work from the data
(axis: where the English lives and what it costs; about 1.7 MB compact to
2.1 MB indented of tracked generated JSON by this pass's measurement over
the old field list, the English shipped twice, and a staleness check that
fails on every data edit; reopens if the operator says the mined text must
live in translation files); hand-authored catalogs (axis: 3,463 rows change
by mining); rewriting the data files into message form (axis: rule 23, the
mined record keeps its provenance as data); a recorded exemption for mined
text (axis: the operator's rule, if they can see it on screen it is
user-facing); the Tools home keeping the title persisted when the reading
was opened (axis: a stored string shown later outside the translator, in
the language it was stored in); adding a second language here (axis: the
architecture is the deliverable; a language is a later order the operator
asks for).

Live-run surfaces at the base: the Tools home, the catalog's shelf,
contents, reading, search and history, and the scene's rail, inspector, log
and saved list; each exists at the base and is exercised by `npx nx e2e
dotln-e2e` (`catalog.spec.ts`, `scene.spec.ts`). The course page's deck
and hand exist at the integrated base, which holds WO-049, with the
scene's rail, inspector, log and saved list in free play at
`/scene?scene=the-twenty`.

**Deliverables:** the derivation and its spec; the registration and the
fail-closed translator; the translating read path in the three facades, the
mappers and the composites; the catalog's own words as messages; the one
title resolver; the prefix specs and the e2e cases; `docs/evidence/WO-035/`
with `crawl.mjs`, `crawl-before.json`, `crawl-after.json`,
`controls.json`, the transfer and registration measurements,
`walkthrough.md` and its screenshots; the documents.

**Execution plan:**

1. Base guard read with WO-014-D001, for WO-035: in the target clone, after
   `git fetch origin`, `git merge-base --is-ancestor
   6eef542987ab2183817baba329a64373cb61b157 origin/main` exits 0 (a `main`
   that does not contain the pin stops for a planning pass); the target
   worktree then fast-forwards to the target's `main`, and that integrated
   commit is the baseline of every later comparison; then the route guard
   and activation as WO-005 step 1. At the integrated commit
   `ls libs/features/scene/src/lib/mappers/course-mapper.ts
   libs/features/scene/src/lib/facades/scene-tools.ts` lists both files; a
   base without them stops for a planning pass, since a hard edge can be
   met at a final review before the target has merged. Read the installed
   Transloco's API for
   setting a scope's translation at run time and whether a registered scope
   is then fetched. Check: the decisions carry the integrated commit and
   the API as read.
2. `docs/evidence/WO-035/crawl.mjs` (new): over the served production build
   of the integrated base, the Tools home with a stored last reading, the
   shelf, every work's contents, ten readings per work chosen by a recorded
   seed, a search by a definition word, the scene's rail, its inspector with
   a tool outside the `fight` group chosen (for the five combat rows the
   inspector shows an authored definition), its log and a composition
   saved in The Twenty, and a course's deck with its hand open, writing each surface's
   visible text to `crawl-before.json`; and D054's two cases run at the base
   using the response fixtures documented in the launchpad’s
   `docs/evidence/WO-028/ver-003/message-attack.mjs`. The original probe
   records observations. Run the same criterion-4 assertions on both
   served builds. For each response, record whether the retry state
   rendered, whether a raw message key appeared, and the assertion’s exit
   code in `controls.json`. Check: both evidence files name the integrated
   commit.
3. `libs/shared/catalog/src/lib/catalog-messages.ts` (new, exported through
   `public_api.ts`): the derivation over the Design's list and the scope
   name of each work; its spec over every row of every bundled work. Check:
   `npx nx test catalog` exits 0.
4. `libs/shared/i18n/src/lib/message-catalog.ts`, `MessageCatalog`: the
   registration of a scope for the default language, never fetched in that
   language, and the translator that raises on a missing key under the
   production configuration as under development; `message-catalog.spec.ts`
   covers both. Check: `npx nx test i18n` exits 0.
5. `libs/features/tools/src/lib/facades/tools.facade.ts`, `ToolsFacade`:
   registers each loaded work through a registration and title resolver it
   shares with `StudiedFacade` (`facades/studied.facade.ts`, the facade of
   the `/tools/studied` page that WO-044 creates before this order runs,
   which registers the works it loads
   and builds its list from translated titles, so a direct visit renders no
   raw row text, and a work whose scope lacks a title shows there as its
   own group's failure line with Try again while the other works' groups
   stay); builds the shelf, contents, reading, search
   results, history, studied list and facets from translated strings; the
   study's nearby and next titles read the row's title message, one whose
   work's scope lacks it rendering as the Design's unnamed link with the
   study otherwise whole; a missing
   row message fails its own work and no other, as the Design states, and a
   missing study message reaches the study's failure state with Try again.
   Check: `npx nx test tools` exits 0.
6. The reading mapper and the composites (`reading-mapper.ts`,
   `concept-reading.html`, `contents-list.html`, `work-shelf.ts`,
   `catalog-search.ts`, `reading-history.ts`, `catalog-page.html`) render the
   translated view, the board-word table keeping its words (Design);
   `apps/dotln/public/i18n/en.json` gains the work titles, scene labels, row
   types, kinds and statuses, and the testing copies that
   `tools/i18n-copies.test.mjs` holds equal to its blocks
   (`libs/features/tools/testing/src/lib/tools-en.json` and
   `libs/features/scene/testing/src/lib/scene-en.json`) follow; `reading.ts`
   keeps each work's scene type and no title, and `searchReadings` matches
   the text its caller supplies. Check: `npx nx test tools`, `npx nx test
   catalog` and `npm run i18n:check` exit 0, and `node --test
   tools/i18n-copies.test.mjs` exits 0.
7. `libs/features/tools/src/lib/facades/tools-home.facade.ts`,
   `ToolsHomeFacade`: names the last reading through the translator after
   loading its work, with the untitled link meanwhile and on a failed
   load, and with the Design's failure line and Try again where the loaded
   scope lacks the title; `tools-home.facade.spec.ts` covers the four.
   Check: `npx nx test tools` exits 0.
8. The study catalogs under `apps/dotln/public/i18n/study*/en.json` lose
   their `titles` maps; `tools/scripts/catalog/check-study-messages.mjs`,
   `checkStudyMessages`, stops requiring them and refuses a study catalog
   that still carries a top-level `titles` map, with a case in
   `tools/study-messages.test.mjs` that shows the refusal on a planted
   catalog and the six shipped catalogs passing; the tools test kit's copy of
   the study catalogs, `libs/features/tools/testing/src/lib/study-en.json`,
   which `tools/i18n-copies.test.mjs` holds equal to them, and its fixtures
   follow. Check: `node --test tools/i18n-copies.test.mjs` exits 0,
   `npm run i18n:check` exits 0 and `npm run test:tooling` exits 0 with
   that case. A program written inline is no check here: the target
   worktree's guard refuses one (the profile, §Run the app and its
   checks).
9. The scene: `provide-scene-feature.ts` provides `MessageCatalog`; the
   feature's source of tools, `scene-tools.ts`, which WO-049 added and both
   the scene's and the course's facades read, registers the works it loads,
   and its retry asks for their scopes again, so a first visit to a course
   registers what its deck names as a first visit to free play does;
   `scene.facade.ts`, `SceneFacade`, names log steps, request notices and
   saved compositions through the translator; `rail-mapper.ts`,
   `inspector-mapper.ts`, `log-mapper.ts`, `course-mapper.ts`, which
   WO-049 added for a course's deck, and `course.facade.ts`, `CourseFacade`,
   which builds a course's hand, take translated text, `scene-labels.ts`'s
   board-word tables, the deck's `knobLabels()` and choice table and
   authored definitions keeping their words (Design); a missing message
   reaches the rail's failed state in free play and the deck's on a course.
   Check: `npx nx test scene` exits 0 and `git diff --exit-code
   <integrated base> -- libs/features/scene/src/testing/fixtures` exits 0,
   so no scene definition, composition, schema or known outcome changed.
10. The prefix specs: `catalog-page.spec.ts`, `studied-page.spec.ts`
    beside the studied page WO-044 creates (new where WO-044 left none), a
    new `tools-home.spec.ts` beside `tools-home.ts`, `scene-page.spec.ts`
    and `course-page.spec.ts` beside the course page WO-049 added gain the
    test language
    of the Design, built in the spec from `en.json`, the study catalogs and
    the derived catalog messages. Give each translated field a value distinct
    from the surrounding message and the other fields. Check the rendered
    substitutions in criterion 2 as well as the row message and fallback
    cases in criteria 4 and 5. The scene page's case opens both request
    notices, at `?tool=geb1:13`, a typed row the rail does not offer, and
    at `?tool=tt1:240`, an untyped row. Check: `npx nx test tools` and `npx nx test scene` exit
    0, and the same cases run at the integrated base fail, both arms' exit
    codes written to `controls.json`.
11. `apps/dotln-e2e/src/study-messages.spec.ts` gains D054's two cases.
    Check: `npx nx e2e dotln-e2e` exits 0, the candidate arm written to
    `controls.json`.
12. `crawl.mjs` at the candidate writes `crawl-after.json` and compares it
    with `crawl-before.json`; the initial bundle's bytes, the transfer of
    the Tools home with a last reading, the first shelf and the first
    reading of each work, gzipped, before and after, and the registration
    time and memory per work in the served build, into
    `docs/evidence/WO-035/README.md`. Check: the
    comparison exits 0, `npm run check:bundle` passes, and `npx nx
    e2e-visual dotln-e2e` passes with no baseline changed.
13. Documents: `catalog.md` §Data and provenance, §Loading and state and
    §Reading and studying, `catalog-rules.md` and conventions §9 as the
    Design says. Check: `grep -n "catalogAifg" docs/dev-reference/architecture/catalog.md`
    prints the line that names the scope form, and `npx nx format:check`
    exits 0.
14. The walkthrough as WO-020 step 11, under
    `docs/evidence/WO-035/walkthrough/`, with screenshots at 360, 768, 1440,
    about 2080 by 1460 and 3840 by 1620. Check: the files exist.
15. The dependency check as the profile states it (§Run the app and its
    checks); gate plain and review. Check:
    passing rows, no tracked-byte mutation.
16. Launchpad write-back (WS-001 rule 9's last sentence retired; the
    profile's §Catalog and concept studies gains the derivation and the
    registration), then the publish, review and records steps as the profile's route states them
    (§Publish a change), with the branch `feat/catalog-text-through-messages`,
    the title `:sparkles: Serve the catalog's mined text through the message system`,
    `docs/evidence/WO-035/` and `docs/final-reviews/WO-035/`; the final
    reviewer commits the order's records on the order branch before
    `npm run resume -- target-records` (the profile's publish route, step
    3). Check: `npm run test:docs` in the launchpad order worktree.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test`, `npm run typecheck:e2e`,
`npm run i18n:check`, `npm run check:fixtures`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad
order worktree `npm run test:docs`; then the target gate plain and review
once each.

**Acceptance criteria (all required)**

1. **Use (WS-001 rule 24).** The verifier performs the Objective's session
   in the served production build: the Tools home with a last reading, the
   shelf, a contents page, a typed row's reading with its faces, an untyped
   row's reading with its reason, a reading with hook clauses and an
   unlinked relation, a search by a definition word, a study's nearby link,
   and the scene's rail, its inspector with a tool outside the `fight`
   group chosen, its log and a composition saved in The Twenty, and a
   course's deck with a card added from its hand; then the
   reading of a study with `studyAifg/en.json` intercepted empty. The
   verifier files the dated steps and the names of the screenshots at 360,
   768, 1440 and the operator's sizes (rule 29) under
   `docs/evidence/WO-035/walkthrough/` in `docs/evidence/WO-035/walkthrough.md`
   under a `## Walkthrough` heading after the executor's record, names that
   file in the verification's row for this criterion, and states there in the
   verifier's own words whether any of those strings read differently from the integrated
   base and what the reader saw with the empty catalog. A UI issue at about
   2080 by 1460 or 3840 by 1620 fails the order; one at another size is a
   boarded follow-up the report names. Met only when every step completed
   and that statement is present.
2. Under step 10's test language, every visible text node of the Tools
   home, the shelf, the contents, a typed row's reading, an untyped row's
   reading, a reading with hook clauses and an unlinked relation, a study's
   nearby and next links, the search results, the history, the studied
   list, the facets, the scene's rail (including a Ways tool), inspector, log and saved list,
   and the deck and hand of a course
   carries the prefix, apart from numerals, punctuation and text the
   operator typed, and so does each of the scene's two request notices,
   opened at `/scene?tool=geb1:13`, a typed row the rail does not offer,
   and at `/scene?tool=tt1:240`, an untyped row, with the row's distinct
   translated title inside the notice; the surfaces between them show every field of the
   Design's list (title, definition, the four place parts, provenance note,
   hook clause, untyped reason, unlinked relation title, a typed row's
   observables, metrics, parameter names and units, the names of a
   parameter's values, shown for Separation's falloff on the inspector, and
   the work titles, scene labels, row types, kinds and statuses); and on the
   Separation card of Open ground's deck both falloff choices read in the
   test language when its picker opens. For values
   interpolated into
   another message, assert each field’s distinct test translation at its
   rendered location. In the reading’s place line this includes the row type
   and every populated breadcrumb. The case passes at the candidate and fails at the integrated base, both arms' exit codes in
   `docs/evidence/WO-035/controls.json`.
3. The spec of `catalog-messages.ts` derives the messages of every row of
   every bundled work and asserts that every field of the Design's list
   present on a row has its key, and `npx nx test catalog` exits 0.
4. **A missing message is a visible failure (WS-001 rule 9).** With
   `studyAifg/en.json` answered 200 empty, and answered 200 without the
   opened study, the reading reaches the study's failure state with Try
   again and no raw key is visible (`npx nx e2e dotln-e2e`).
   - Under the test language with the opened row's definition removed from its
     catalog scope, the reading reaches the catalog page's failure alert with
     Try again, and neither a raw key nor the row's English definition is
     visible (`npx nx test tools`).
   - Under the test language with the last reading's title removed from its
     catalog scope, the Tools home shows the untitled link with its failure
     line and Try again and neither a raw key nor the row's English title, and
     once the scope's next response has the title, the loaded scope left as it
     was, Try again requests that scope again and names the reading
     (`npx nx test tools`).
   - Under the test language with one studied title removed from one work's
     scope, a direct visit to `/tools/studied` lists the other works' groups
     and shows that work's group as its failure line with Try again, a study
     whose nearby concept belongs to that work renders whole with that link
     unnamed in the page's message, and a search whose results span that work
     and another keeps the other's rows and says that work's are left out;
     none of the three shows a raw key or the row's English
     (`npx nx test tools`).
   - For that case's retry the loaded scope is left as it was and only its
     next response is given the title: that work's Try again requests that
     scope again and brings back its group and its rows, and the link then
     names the concept (`npx nx test tools`).
   - Under the test language with one rail tool's title removed from its
     catalog scope, free play at `/scene?scene=the-twenty` shows the rail's
     failed state with its retry, and neither a raw key nor the tool's
     English title; with that tool's definition removed in place of its
     title it shows the same state, and neither a raw key nor the row's
     English definition. Once the scope's next response has the text, the
     loaded scope left as it was, the retry requests that scope again and
     the rail names the tool (`npx nx test scene`).
   - Under the test language with one hand tool's title removed from its
     catalog scope, `/scene?course=open-ground` opened with no other page of
     the app opened before it shows the deck's failure,
     `scene.courses.failed` with its `scene.courses.retry` button, and
     neither a raw key nor the tool's English title; once the scope's next
     response has the title, the loaded scope left as it was, that button
     requests that scope again and the card names the tool. The case
     provides the feature as its route does, with the feature's own source
     of tools and its `MessageCatalog` and no stand-in for either, and
     answers the scope's requests itself, so the loading and the retry it
     shows are the ones the course's route ships (`npx nx test scene`).
   - In the default language a card's title comes through the translator
     too. With a `MessageCatalog` in the case that drops the first
     registration of a work's messages and takes the next,
     `/scene?course=open-ground` shows the deck's failure,
     `scene.courses.failed` with its `scene.courses.retry` button, and no
     tool's title; that button registers the work, and each card and each
     tool of the hand is shown by its title (`npx nx test scene`).
   - In the served build, a browser context that has opened no page of the
     app, with `/scene?course=open-ground` as its first address, shows each
     card of the deck and each tool of the hand by its title, with no raw
     key on the page and no request for a catalog scope in the default
     language (`npx nx e2e dotln-e2e`).
   - `MessageCatalog`'s spec shows the translator raising on a missing key
     under the production configuration. In the same session, navigate from
     the failed work to a healthy work and then to the Scene. Their texts
     render from their own scopes and the affected work still offers retry.
     The two e2e cases fail at the integrated base, both arms in
     `controls.json`.
5. Under the test language, a search for a word that occurs only in one
   row's translated definition returns that row; the same case at the
   integrated base returns nothing; both arms in `controls.json`.
6. `crawl-after.json` equals `crawl-before.json` in every surface's visible
   text (the comparison of step 12 exits 0), and `npx nx e2e-visual
   dotln-e2e` passes with every baseline unchanged from the integrated
   base.
7. No study catalog carries a top-level `titles` map: `npm run i18n:check`
   exits 0 with `checkStudyMessages` refusing one, and step 8's case in
   `tools/study-messages.test.mjs` shows that refusal on a planted catalog
   and the six shipped catalogs passing (`npm run test:tooling` exits 0).
8. `ls apps/dotln/public/i18n` lists no `catalog` entry;
   `npm run check:bundle` passes, so no catalog source has entered the
   initial bundle; `package.json`'s `dependencies` keys equal the integrated base's;
   and `docs/evidence/WO-035/README.md` records the initial bundle, transfer
   and registration figures of step 12. Revisit the same two loaded works
   in succession. The registered key set stays fixed on repeated visits.
   Record the repeated-visit memory observation with its measurement
   method, or, where the browser the suite runs in gives no measure, that it
   gave none and why.
9. `node scripts/target-gate.mjs WO-035 --review` records a passing row for
   every declared command with no tracked-byte mutation, and
   `npm run test:docs` passes in the launchpad order worktree; the Preflight
   line ran before the first full gate.

**Evidence gate:** the gate rows, `docs/evidence/WO-035/README.md`,
`crawl.mjs`, `crawl-before.json`, `crawl-after.json`, `controls.json`,
`walkthrough.md` and its screenshots, and
`docs/evidence/WO-035/host-qualification.md`.

**Known issues and carry-ins:** This order settles WO-028-D044
(`FUP-277d3741530b7979`) and D054 (`FUP-86db793258214c51`): the hard rule
reaches the mined text, and until this order lands an order is not judged
on the mined rows (WS-001 rule 9). In the sequence after the 2026-12-22
pass it runs after WO-050, WO-008, WO-045 and WO-044, and before WO-046,
WO-017, WO-016, WO-018 and WO-043.
WO-024 merged in DotLn-Angular #21, and WO-037 (#20), WO-047 (#22) and
WO-048 (#23) changed the scene's facade, the reading and inspector mappers
and the root catalog after this order's base.
WO-049 added the scene's course page, which `/scene` opens; the rail, the
inspector, the log and the saved list are in free play at
`/scene?scene=the-twenty`. A course's deck names each tool by its mined
title through `course-mapper.ts` and its hand through `course.facade.ts`,
so both take translated text with the rail's, and on the course page a
missing title fails in the form that page gives a failed load,
`scene.courses.failed` with its `scene.courses.retry` button. Both pages
read the
rail's tools from one source, `scene-tools.ts`, so the registration of a
work's scope is in that one place and a course opened first registers what
it names.
It takes the screens as they stand at activation: the before-crawl runs at
the integrated base, the list's fields cover what those orders show,
WO-024's `studyGeb` and `studyTt` `titles` maps leave with the others, and
the four rows WO-048 typed register like every typed row. WO-043 adds mined
Art of War rows; their text registers like every work's, and that order
adds its work's title, scene label and any new row type as messages.
`readable()` turns a typed row's observable sentence's full stop and
hyphens into spaces (`reading-mapper.ts` line 11; `inspector-mapper.ts`
line 31); the registered English keeps today's rendering so nothing on
screen changes, the board-word tables keep their words (Design), and the
executor boards the wording with its location (rule 21). The Tools home
loads one work when a last reading exists, where today it loads none; the
transfer is recorded in step 12. Every message this order adds to or
removes from the root and study catalogs reaches the testing copies
`tools-en.json`, `scene-en.json` and `study-en.json` under the two
features' `testing/src/lib/`, which `tools/i18n-copies.test.mjs` holds
equal to the app's catalogs (steps 6 and 8). A second language is a later
order on the operator's word. No page changes, so no paired comparison
runs (rule 25). This order activates only on a launchpad whose starter
carries core WO-221's `--draft` form. Verification's named step
(WO-024-D031): once `verification-result pass` is recorded, the verifier's
session writes the draft's body from the Objective, with no launchpad
identifier in it, which the publish helper refuses in a target's pull
request, to `docs/evidence/WO-035/draft-body.md`, which opens with the
level-one heading
`# :sparkles: Serve the catalog's mined text through the message system`,
the pull request's title, and holds the pull request form's first five
parts (`docs/product/15-what-each-document-says.md`, Pull request), opens
the draft from the launchpad root with
`node scripts/worktree.mjs publish WO-035`, whose branch,
`feat/catalog-text-through-messages`, follows from that heading's gitmoji
and this order's file name, and files
`docs/evidence/WO-035/preview-pr.json` before it ends; the kit admits the
draft form only in that phase. The draft and its workflow runs are a
final-review obligation and never a criterion. Before
`target-records`, the final reviewer commits the order's records on the
order branch so the launchpad commit the filed records' footer names holds
them (the profile's publish route, step 3; since starter v0.122.0 the
filing refuses a source that is uncommitted at the launchpad's `HEAD`).
`Target release classification: minor` and `Target release notes:
reviewed` are set under WO-012's declared policy.

**Non-goals:** a second language or a way to choose one; translating the
data files; rendering `analog.clause`; changing the reading's layout;
the studies' authored messages (WO-028's); rewording the typed
rows' observables; the mining store and the app's API (candidate C1).

**Operator-review assumptions:** the operator accepts the rows as the one
source of the English, registered at run time with no committed catalog;
the work as the unit of registration; the fail-closed rule for a missing
message; the Tools home loading the last reading's work to name it; and
reads the one draft pull request before final review, which the final
publish reuses.
