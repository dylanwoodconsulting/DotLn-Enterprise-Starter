# WO-049 implementation handoff

**Ready for independent verification.** The first visit to `/scene` opens Open ground. The ladder has six courses. Each judgment averages five starts. The deck updates the field during a drag, lets the player hold the playhead, and saves committed bests to race. Roll opens a reproducible course. Free play still reaches The Twenty and all three demos.

## Play and scope

[The walkthrough](walkthrough.md) shows 24 steps at each of five widths. At tick 240, setting Separation weight to 3.15 lowered Open ground from 12.89 to 9.07. The changed paths appeared before release, the best changed on release, and the ghost pulled ahead on the next race. On Two needles, Seek from the outset cost 109.62. Waiting until eight seconds cost 37.80, better than any of the seventeen samples under the knob. On Under fire the mean number down went from 5.8 to 0.2. Reload kept the marks.

I repeated the production walkthrough on `main-JXJ75PCN.js` after the final fixes. Five fresh contexts at 360, 768, 1440, 2080 and 3840 pixels each listed six workers and completed all 24 steps without a page error. I checked the repeat captures against the recorded session. The fixed course readings were unchanged. Each new roll reopened with the same house figure. [Timing details](perf.md) give the earlier full run. In a separate repeat on the final build the first figure changed after a median 34.75 ms over 30 paced inputs. The 95th percentile was 67.8 ms. The median of 120 playback intervals was 16.8 ms.

**Criterion 1 remains unmet at this handoff.** The verifier still owes the independent session, qualitative judgment and dated walkthrough in the VER report. Criteria 2 through 12 have implementation evidence in the [criterion record](handoff-1.json). The [evidence index](README.md) lists the five additional visual baselines. All twelve protected images are unchanged.

The [design comparisons](design/comparisons.md) record the operator’s choices of the side deck, the playhead below the field and paths in each runner’s colour. Round 4 is open under FUP-d93b633a3fb693ca. Arrows remain the initial view, and a saved choice in Layers takes precedence. D013 records the removed alternative.

[The scene plan](../../workstreams/WS-003-scene-toolbox.md) and D007 carry the operator’s direction for two armies, glancing contact, finer distinctions in where an individual is hit, lasting effects of injury, personality, improvisation and humour. FUP-a84c28e135431f8e tracks that work. This implementation adds no opposing sides or combat behaviour.

## Checks

The base is `220a2487acb6271741aee7bc47a426885d3bb6de`. The checked target tree is `b0db18397e213377c928d39121da9264101ff111`. Both worktrees were current with their local main refs. The engine and fixture path checks, additive exports, runner and page searches and dependency comparison passed. [Controls](controls.json) records 29 detected faults across criteria 2 to 10, five removal checks and the detected dependency change.

- All eleven preflight commands passed. The combined command passed all 39 tasks, 24 cached. The tooling suite passed 107 tests. The full browser and visual runs each reused only the Storybook build.
- The combined command and the browser command each stopped twice with exit 137 before their successful runs. There was no incident record to establish why. D016 gives the isolated tools run, reduced heap, separate builds and retries. No project configuration changed to obtain a pass.
- The branch term scan found zero refuse and zero context matches. I read zero context lines. Both launchpad document runs passed all fifteen checks, the second after updating the decisions index.
- Plain passed its five commands in 0 h 4 min. Review passed its eight in 0 h 2 min. These times round the respective sums of the command durations. Neither selection changed target bytes or HEAD. The review reused earlier results, so its time does not estimate a cold run.
- Launchpad release preparation assigned no version. The target classification is minor with reviewed notes. [Host qualification](host-qualification.md) records the limits. No desktop session, operator browser, remote draft, hosted workflow or publication was used for this execution.

## Independent review

All nine reviews ran through the Codex worker with gpt-6.2-sol at selected effort max. The first two rounds compared the full target with the base. The final round read the changes after the second review. Each row counts a finding shared by several reviewers once within the round.

| Round | Target tree | Findings by brief | Distinct | Fixed | Recorded |
| --- | --- | --- | ---: | ---: | ---: |
| 1 | `56d5a2a8826d6058f9858bc07ca76f491ddc26c9` | 10 criteria, 12 design, 7 consistency, 13 combined | 28 | 27 | 1 |
| 2 | `85c0eb479b9c426721da50c83845efb09d562773` | 6 criteria, 2 design, 6 consistency, 6 combined | 15 | 12 | 3 |
| 3 | `823ed1d507cf38c1644ce5f46f5ac64e86919bf7` | 5 combined | 5 | 5 | 0 |
| Total | | 67 reports of findings | 48 | 44 | 4 |

The private report references are `docs/control/local/reviews/WO-049/round-1-{criteria,design,consistency,combined}.md`, the corresponding four `round-2` files and `round-3-combined.md`. [Decisions](decisions.md) D008, D012 and D015 give the judgments. The real rolled-course template stayed in the contract test so that the forty seeds exercise the actual course. The three second-round observations are in FUP-78a8bfaaac18264c. Simultaneous writes in two tabs can still race. A seed-chip example depends on the fixture’s numbering, and the data-access overview could link to the store guidance in the architecture guides.

The last round ended the ladder. I checked the remaining delta against the five cases. A scrubbed frame now survives a replacement replay, and a late answer for another tick keeps its original place in the result cache. Cancelling an invalid numeric edit restores the committed deck without a history entry or a new best. The two largest safe integer seeds now give different starts. The browser observed twenty long strokes from distinct positions with the worker pool and again after forcing its constructor to fail. The fields also matched pixel for pixel. The new tests first exposed the disappearing frame, the result eviction and the adjacent seeds. After repair 85 selected scene cases, three course engine cases, two browser cases and the end-to-end type check passed.

The target delta since the combined review is 160 added and 19 deleted lines in ten files. All 179 changed lines were checked by the executor after the last independent round.

## Attestation and cost

Codex CLI 0.177.4 reported `gpt-6.3-astra` at selected effort `max` through `codex-session-readback`. Effective worker effort is unknown.

The `codex-transcript-counter` counter covered the dispatch. It read 50,565 total tokens at 2026-12-14T15:32:01.463Z and 110,409,859 at 2026-12-14T18:27:45.477Z, including 110,184,778 input (109,211,379 cached) and 225,081 output. Monetary cost was unavailable. Elapsed time including waits was 2 h 56 min, within the advisory 8 h 0 min. The nine review workers covered the three rounds. The checks reused task results, while the separate production sessions repeated the player interactions. Independent verification, final review and publication are outside this reading.
