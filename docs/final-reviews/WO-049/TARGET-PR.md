# Open the scene on courses with a figure to beat

Until now the app opened on The Twenty standing still, and a slider changed nothing until it was let go. The scene now opens on a ladder of six courses, each with a figure to beat. A deck of cards with knobs answers while a knob is dragged, a best is kept and raced as a ghost, and a course can be rolled from a seed. Free play is as it was and one link away.

## What a player can do

- **Open the app and play a course.** `/` and `/scene` open the course last open, or Open ground on a first visit. Twenty runners cross the field to a point. The attempt plays once, and each runner's path stays drawn for the whole attempt, with a mark where two of them touched and where one went down. The figure is what the attempt cost, and lower wins: the seconds the group took, a cost for each touch and a cost for each runner down, as a mean over five scattered starts.
- **Turn a knob and watch it answer.** While a knob is dragged, the figure, its parts, each start's figure, the paths and the frame at the playhead follow it before the pointer is released. A curve under the focused knob samples seventeen of its values, marks the lowest and counts the values that give no figure. With the playhead held at a tick, the field shows each setting at that tick.
- **Edit the deck in place.** Add a card from the course's hand, remove it, move it earlier or later, give it another start, or set a knob back to its default. Each change is one entry of a history that undo and redo walk, and a drag is one entry however many values it passed through.
- **Beat the house and race the best.** Letting a knob go on a figure under the course's best keeps it as the new best and lights each mark it earns, and the next play races that best as a ghost. Each course has three marks: the house's own figure and two set ones. Bests, marks and each course's last deck survive a reload, and a stored best counts only once the visit has judged it again.
- **Read why there is no figure.** A set-up that leaves a start unfinished has no figure, and the board says which starts failed and what their runners were doing. Two needles opens that way: the house's own set-up is blocked on every start, and any figure earns the first mark.
- **Roll a course.** Roll opens a new ground at `/scene?roll=<seed>` once the house's own set-up has a figure on all five starts, and the same address gives the same course.
- **Free play as before.** The course page links to free play. The Twenty opens at `/scene?scene=the-twenty`, each demo at its own address, and `/scene?tool=<id>` opens free play with that tool chosen.

The six courses are Open ground, The door, Two doors, The slalom, Two needles and Under fire. Their hands grow from four tools to sixteen, and Under fire's twelve runners cross under fire, so its figure counts who is left.

## How it works

- The scene engine gains three pure modules: `course.ts` (the scattered starts and the steps a deck adds), `attempt.ts` (one attempt, its parts and its figure) and `roll.ts` (a ground drawn from a seed). The engine's public API exports them, and no other file of the engine changes.
- Attempts run in a pool of up to six web workers. When a worker cannot start or fails, the pool ends for the visit and its work is answered inline, with the same figures.
- A ledger for each visit keeps results, drawings and recordings under separate bounds. Its three lanes (the shown attempt, committed set-ups and the knob's curve) take turns for the workers, and every reply carries the key of the request it answers, so a late reply for an earlier set-up changes nothing shown.
- The courses live in `scene-courses.json` under a schema the fixture checker enforces. Every figure the file records is the engine's, each mark has a proof deck that earns it, and a seventh course works by being added to the file with its three messages.
- The course store keeps each course's last deck and best in local storage under its own key, `dotln-angular.scene.courses`, with a version. A stored set-up is checked against the course's tools before it is read, and an unknown version or a malformed value is left untouched.
- The course page's code names no tool and no course, and simulates nothing itself: it asks the runner.

## Compatibility

- `/` and `/scene` open a course where they opened The Twenty. A bookmark that should still open The Twenty needs `?scene=the-twenty`. The demo addresses and `?tool=` are unchanged.
- The engine's exports only grow. The Twenty, the three demos, their compositions and their known outcomes are byte for byte as they were, and a saved composition opens and replays as before.
- The course store's key is new, and no existing key changes. The shared persisted-state feature gains an option, off unless a store asks for it, that declines a write when another tab has changed the key since this one last read it.
- `package.json` and the lockfile are unchanged. The app's build gains a TypeScript configuration for the worker and no flag.

## Expected data

- `scene-courses.json` and `scene-courses-v1.schema.json` are new, with a seventh-course sample the tests add to a copy. No existing fixture changes.
- Five macOS baselines are new: Open ground at 360, 768 and 1440, The door at 1440 with a curve shown, and Under fire at 1440. Two of them were regenerated in review for the repair described under Review: Under fire at 1440, whose case focuses the playhead, and Open ground at 360, where the transport's rows stand 3 px further apart.
- The twelve scene baselines that were there before keep their bytes.

## Validation

- The registered review gate (install, lint with the workspace checks, e2e type check, unit tests, format, build, browser tests and visual tests) passed on the reviewed tree with no tracked-byte change.
- Independent verification ran the suites uncached: 329 engine cases passed with 2 skipped in files this change does not touch, 428 scene cases, 44 store cases, 233 browser cases and both tooling tests. The review added five browser cases, so the browser suite holds 238.
- Thirty planted faults across the engine, the ladder file, the page, the runner, the store, the layout and the dependency list each made a named check fail, and each check passed without its fault.
- The session this change is for was performed in the served production build three times: by the author at five widths, by independent verification at 2080 by 1460 with its opening steps again at 3840 by 1620 and the first course at 360, 768 and 1440, and by the final review at 2080 by 1460 with its first four steps again at 3840 by 1620. In review Open ground's 12.89 fell to 8.31, a dragged knob changed the figure in a median 34 ms, a hundred key repeats in a fifth of a second came to rest on the last value, and six workers answered.
- With the worker's script blocked, answering 404 or throwing, and with the `Worker` constructor throwing, the page still showed the house's figure and paths and a knob still answered, with no page error.
- CI's checks, visual and title runs passed on the draft of this pull request. The reviewed tree differs from that draft by the review's repair.

## Known limits

- **The field shifts by a few pixels at the edge of a figure.** While the board shows its line of failed starts the field is drawn about one percent smaller, and it returns when the line leaves.
- **A stored value the page cannot read stays.** The course opens on the house's set-up and says progress is for this visit only, and the page has no control to start over; clearing the site's storage does it. A tab whose stored value another tab has changed stops saving for the rest of its visit and says so.
- **The line of failed starts reads its counts together** for a screen reader, where the screen spaces them.
- **The two highest whole-number seeds roll the same course.** Every seed below them has its own.
- **Arrows on a first visit.** Runners are drawn as arrows until the player chooses characters from Layers. Which a first visit shows is an open design question.
- **At 3840 by 1620 the field keeps its proportion**, so about a quarter of the canvas's width stands empty on either side.
- Four course stylesheets repeat one block of base rules, and the ladder's entries are buttons where links would fit.
- Browser checks ran in Chromium only.

## Review

The final review read the whole change, performed the session itself, and planted malformed and forged stored records, a second tab, bad addresses and failing workers. It made one repair: with keyboard focus on the playhead, the focus ring ran through the tops of the end label's letters at every size. The ring now frames the whole rail, a browser case at five sizes fails without that, and the two baselines above follow it. It also put two comments back above the properties they describe. The change is committed as five commits: the engine with the ladder file its specs read, the course store, the scene feature, the browser tests and the documents. The draft of this pull request had no review, comment or thread.
