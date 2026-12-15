## Release overview

The scene now gives you something to win. The app opens on a course: twenty runners cross a field to a point, the attempt plays once, and a board shows its figure, which is what the attempt cost. Lower wins. Beside the field is a deck of cards, one for each tool the runners were given, and every card has knobs. Drag a knob and the figure, its parts, the paths on the field and a curve under the knob follow before you let go. Let go on a figure under the course's best and it becomes the best, lights the marks it earns and races your next attempt as a ghost. Six courses make a ladder, from open ground to a crossing under fire, and Roll draws new ground from a seed whenever you want another. Free play, The Twenty and the three demos are as they were, one link away.

## Read before upgrading

`/` and `/scene` now open the course last open, or the first course on a first visit, where they opened The Twenty. The Twenty is at `/scene?scene=the-twenty`, and a bookmark meant for it needs that address. The demo addresses and `/scene?tool=<id>` are unchanged.

Nothing needs migrating, and no dependency, Node or Angular version changes. Compositions saved in free play open and replay as before. Courses keep their decks and bests in local storage under a new key, `dotln-angular.scene.courses`, with a version, and no existing key changes.

Two limits are worth knowing first. A stored value the page cannot read is left as it is: the course opens on the house's set-up, says that progress is for this visit only, and offers no control to start over, so clearing the site's storage is the way back. And with the app open in two tabs, the tab that did not write last stops saving for the rest of its visit and says so.

## Substantive changes

**Courses and the figure.** A course is a ground, its runners, five scattered starts, a hand of tools and three marks. An attempt runs the deck's cards from one start, and its figure is the seconds the group took, plus a cost for each touch and a cost for each runner down. A set-up's figure is the mean over the five starts. Every runner still standing must arrive or take its place in a formation, so a set-up that leaves one start unfinished has no figure, and the board says which starts failed and what their runners were doing. The six courses are Open ground, The door, Two doors, The slalom, Two needles and Under fire. Two needles opens with a house set-up that is blocked on every start, and Under fire counts who is left.

**A deck that answers.** While a knob is dragged, the board's figure, its parts and each start's figure follow, the field redraws the whole attempt's paths, and the frame at the playhead changes with them. A curve under the knob in hand shows the figure at seventeen of its values, marks the lowest and counts the values that give none. Cards are added from the course's hand, removed, moved earlier or later and given a start in seconds, and a knob can be set back to its default. Each of those is one entry of a history that undo and redo walk, and a drag is one entry however many values it passed through.

**Time, paths and the ghost.** The playhead holds or scrubs a recorded attempt, and a knob turned while it is held shows each setting at that tick. Each runner's path is drawn for the whole attempt, with a mark where a touch began and where a runner went down, and a list gives each runner's touches and whether it arrived. A chip for each start shows that start's figure and opens its attempt. With a best kept, its attempt on the same start is drawn as a ghost, and Race best switches it off.

**Bests and marks.** The first mark is earned by beating the house's figure, and the other two by reaching set figures, each of which a recorded deck proves can be reached. Bests, marks and each course's last deck survive a reload. A stored best is shown as one to confirm until the visit has judged it again, and the page says so when a best was kept under an earlier version.

**Rolled courses.** Roll takes a seed, draws one to three walls with doors across the field and opens the course at `/scene?roll=<seed>` once the house's own set-up has a figure on all five starts. The same address gives the same course. The last twenty rolls keep their decks and bests.

**Off the page's thread.** Attempts run in a pool of up to six web workers, shared by the shown attempt, the set-ups you commit and the curve. When a worker cannot start or fails, the page answers the same requests itself with the same figures.

**The engine.** `course.ts`, `attempt.ts` and `roll.ts` are new pure modules of the scene engine, exported from its public API. No other file of the engine changes.

## Progressive polish

Every step on a course can be done by keyboard: a knob answers an arrow key as it answers a drag, and cards, the playhead, the starts, the ladder and Roll are reached and worked without a pointer. What the canvas shows has text on the page, a curve's samples as a table among it. The playhead's focus ring frames its track and end label together. Every new word on the page is a message. The fixture check holds the ladder file to its schema, each card to its catalog tool and each recorded figure to the engine's, and a seventh course works by being added to the file with its three messages. The scene's architecture and rules documents describe courses, attempts, the runner and the course store, and the repository's front page describes the new addresses.

## Evidence and compatibility

Built on `v0.16.0` (`220a248`). The registered review gate (install, lint with the workspace checks, e2e type check, unit tests, format, build, browser and visual tests) passed on the released tree. In independent verification the engine's suite passed 329 cases with 2 skipped, the scene's 428, the store's 44 and the browser suite 233, and the final review added five browser cases. Thirty planted faults each made a named check fail. The session this release is for was performed in the served production build at 2080 by 1460, with its opening steps again at 3840 by 1620 and the first course at 360, 768 and 1440, and again in final review at the two largest sizes, where a dragged knob changed the figure in a median 34 ms with six workers answering. Blocking the worker's script, or making its constructor throw, left the page working with the same figures.

The engine's exports only grow. The Twenty, the demos, their compositions and their known outcomes keep their bytes, and so do the twelve scene visual baselines that were there before. Five baselines are new for the course page.

Known limits. While the board shows its line of failed starts the field is drawn about one percent smaller, so it shifts by a few pixels at the edge of a figure. That line reads its counts together for a screen reader. The two highest whole-number seeds roll the same course. Runners are arrows on a first visit until characters are chosen from Layers, and which a first visit shows is still open. At 3840 by 1620 the field keeps its proportion and leaves about a quarter of the canvas's width empty on either side. Browser checks ran in Chromium only.
