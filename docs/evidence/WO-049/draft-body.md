The scene now opens on a ladder of courses, each with a figure to beat. A deck of cards with knobs answers while a knob is dragged, a best is kept and raced as a ghost, and a course can be rolled from a seed. Free play is unchanged and one click away.

## What a player can do

- **Open the app and play a course.** `/` and `/scene` open the course last open, or the first course, Open ground, on a first visit. Twenty runners cross the field to a point. The attempt plays once, and each runner's path stays drawn, with a mark where two of them touched. The figure is what the attempt costs, and lower wins: the seconds the group took, a cost for each touch and a cost for each runner down, as a mean over five starts.
- **Turn a knob and watch it answer.** While a knob is dragged, the figure, its parts, each start's figure, the paths and the frame at the playhead follow it before the pointer is released. A curve under the focused knob samples seventeen of its values, marks the lowest and counts the values without a figure. With the playhead held at a tick, the field shows each setting at that tick.
- **Edit the deck in place.** Add a card from the course's hand, remove it, move it earlier or later, give it another start, or set a knob back to its default. Each change is one entry of a history that undo and redo walk, and a drag is one entry however many values it passed through.
- **Beat the house and race the best.** Releasing a knob on a figure under the course's best keeps it as the new best and lights each mark it earns, and the next play races that best as a ghost. Bests, marks and each course's last deck survive a reload.
- **Roll a course.** Roll opens a new ground at `/scene?roll=<seed>` once the house's own set-up has a figure on all five starts, and the same address gives the same course.
- **Free play as before.** The course page links to free play. The Twenty opens at `/scene?scene=the-twenty`, each demo at its address, and `/scene?tool=<id>` opens free play with that tool chosen.

The ladder holds six courses: Open ground, The door, Two doors, The slalom, Two needles and Under fire.

## How it works

- The scene engine gains three pure modules: `course.ts` (the starts and the steps a deck adds), `attempt.ts` (one attempt, its parts and its figure) and `roll.ts` (a ground drawn from a seed). The engine's public API exports them, and nothing else in the engine changes.
- Attempts run in a pool of up to six web workers. When a worker cannot start or fails, the pool stops and its work is answered inline, with the same figures.
- A ledger for each visit keeps results, drawings and recordings under separate bounds, and its three lanes (the shown attempt, committed set-ups and the knob's curve) take turns for the workers.
- The courses live in `scene-courses.json` under a schema that the fixture checker enforces, and a seventh course works by being added to the file.
- The course store keeps each course's last deck and best in local storage under its own key, `dotln-angular.scene.courses`, with a version. A stored set-up is checked against the course's tools before it is read, and a stored best counts only once the visit has judged it again.

## Checks

`npm ci`, `npx nx run-many -t lint`, `npm run typecheck:e2e`, `npx nx run-many -t test`, `npx nx format:check`, `npx nx run-many -t build`, `npx nx run-many -t e2e` and `npx nx e2e-visual dotln-e2e` pass at this head, with new macOS baselines for the course page. `npm run check:bundle` and `npm run lint:fixtures` pass too.
