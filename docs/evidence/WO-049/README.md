# WO-049 · A figure to beat

The [order](../../work-orders/WO-049-scene-a-figure-to-beat.md) opens the scene on six courses. [The production walkthrough](walkthrough.md) follows the first attempt through a better figure, a ghost race, rolls and the four free-play scenes. The [timing record](perf.md) measures input, playback and the queue.

- [Decisions](decisions.md) include the base, scoring, course search, runner, design choice and review judgments.
- The [design brief](design/brief.md) and [comparison](design/comparisons.md) show the deck, clock, path and runner comparisons at phone, desktop and ultrawide sizes. The operator chose a side deck, a playhead below the field and paths that match the runners.
- [Controls](controls.json) covers each planted fault, the dependency check and the before and after of layout removal. Each arm gives the command, exit, relevant output and verdict. The output retains diagnostic excerpts for long test logs. A silent grep exits 1 when nothing matches. A diff or search required to print nothing is judged on stdout. For the removed files the missing-file diagnostics are identified separately.
- [Host qualification](host-qualification.md) separates the local work from the later draft and release.

## New visual baselines

On 14 December 2026 the target’s `npx nx e2e-visual dotln-e2e -- --update-snapshots=missing` ran on macOS. Each new Playwright capture was inspected at reading size. After the keyboard changes the visual project ran again with `scene.visual.spec.ts -g 'course ' --update-snapshots=all`. At that point only the three 1440 captures changed. They now show radio groups for named choices. The operator’s Round 3 pick changed all five course images. The course-only update ran once more and the matched lines were inspected together at all three widths. All five live under `apps/dotln-e2e/src/visual-baselines/darwin/`. The modification, deletion, rename and type-change check against `220a2487acb6271741aee7bc47a426885d3bb6de` printed nothing for the twelve existing scene images.

| Image | Observation |
| --- | --- |
| `scene-course-open-ground-360.png` | Six course names fit in two rows. The 12.89 figure, the three prices, five chips and field are together above the clock. |
| `scene-course-open-ground-768.png` | Roll and Free play sit beside the course strip. All twenty paths converge above the single-row transport. |
| `scene-course-open-ground-1440.png` | The field and figure share the screen with the deck. Arrive shows slow radius 10. Separation and the history controls are in view. |
| `scene-course-the-door-1440.png` | The paths narrow at the gap. Avoidance weight has focus at 2 and its curve labels a low of 12.80 at 0.65 with zero gaps. |
| `scene-course-under-fire-1440.png` | Tick 120 shows moving shots, damage labels, a loss on the approach and more at the point. The board lists 5.8 down at five seconds each. |

## Source checks

The engine and course fixtures differ only at the allowed paths. The engine export list adds the course, attempt and roll APIs and drops no line. The three protected browser specs are unchanged. The course page, its mapper, views and ledger name neither simulation entry points nor individual courses or catalog ids. The runner provider lives in the feature. There is no application override, build-mode branch or new build flag. The package manifest has no dependency change.

## Final review · 14 December 2026

The final review regenerated two of the five images above for its repair of the playhead's focus ring ([D020](decisions.md#wo-049-d020)): `scene-course-under-fire-1440.png`, whose case focuses the playhead, and `scene-course-open-ground-360.png`, where the transport's rows stand 3 px further apart. Each row of the table still describes its image. The other three course images and the twelve earlier scene images kept their bytes.

The review's own session and probes are under `walkthrough/fin-001/`. Each session and probe log is the script's rows in order, with a `problems` list that holds every page error, console error or warning, failed request and response of 400 or above. Each of those lists is empty but one: the log of one tick reached three ways holds the browser's two warnings about that probe's own reading of the canvas. The worker log, where requests are blocked on purpose, records page errors in its rows and holds none.

| File | What it holds |
| --- | --- |
| [session-2080-steps-1-4.json](walkthrough/fin-001/session-2080-steps-1-4.json) and [session-3840-steps-1-4.json](walkthrough/fin-001/session-3840-steps-1-4.json) | The session's first four steps on the production build of the reviewed tree, at both of the operator's sizes: the first course played, Separation's weight dragged with the board and field read at each stop before release, the six workers, the playhead held while the knob turned, a best kept and raced. Captures `2080-01` to `2080-05` and `3840-01` to `3840-03` are from these runs. |
| [session-2080-steps-5-10.json](walkthrough/fin-001/session-2080-steps-5-10.json) | Steps 5 to 10 at 2080 by 1460 on the production build of the verified tree: The door's card added, removed and restored, Two needles' blocked house, the column and Seek's start walked by half seconds, Under fire with its numbers, the reload, two rolls and free play. Captures `2080-06` to `2080-12`. |
| [probes-stored-records-tabs-addresses.json](walkthrough/fin-001/probes-stored-records-tabs-addresses.json) | Malformed, unknown-version and forged stored values, decks the hand does not allow, a second tab, fourteen addresses, history, reduced motion, quick clicks on the ladder, every course's house figure and Escape during a held drag. |
| [probes-commits-held-key-field-box.json](walkthrough/fin-001/probes-commits-held-key-field-box.json) | Twelve commits one at a time and as fast as the keys go, a hundred key repeats, free play left playing, the field's box with and without the line of failed starts ([D022](decisions.md#wo-049-d022)), and the two middle courses. |
| [probes-worker-failing.json](walkthrough/fin-001/probes-worker-failing.json) | The worker's script blocked, answering 404 and throwing, and the `Worker` constructor throwing, on the reviewed tree: the house's figure, the paths and a knob's answer each time. |
| [probes-start-chip-edit-while-playing.json](walkthrough/fin-001/probes-start-chip-edit-while-playing.json) | On the reviewed tree at 2080 by 1460: the second start's chip chosen with the playhead at tick 669, where the field shows that start's last frame, the end mark moves to tick 598 and the playhead's tick stays; the first start chosen again; and a knob pressed while the attempt plays, which stops the play at tick 43 and leaves it there through the release. |
| [probes-one-tick-three-ways.json](walkthrough/fin-001/probes-one-tick-three-ways.json) | The first start's canvas at tick 669 after the opening play, after the playhead went to the start and back, and after another start was chosen and left, compared pixel by pixel: 18 pixels of motion trail after a play, 95 where the target's ring is stroked twice after a change of start, and none when a route is repeated. |
| [ring-after-the-edit.json](walkthrough/fin-001/ring-after-the-edit.json), `ring-before-*.png` and `ring-after-*.png` | The playhead's focus ring before the repair, at 2080 by 1460 and in the committed 1440 image, and after it at 2080 by 1460, 3840 by 1620, 1440 by 900 and 360 by 900, with the ring's, the label's and the neighbours' boxes. |
