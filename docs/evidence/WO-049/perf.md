# WO-049 performance · 2026-12-14

The production build (`nx build dotln --verbose`, `main-BRG2SKYQ.js`) ran in Chromium 156.0.8078.4 at 2080 × 1460 on macOS arm64. A local static server served `dist/apps/dotln/browser` with navigation falling back to the index. A fresh browser context opened The door with motion enabled. Playwright listed six dedicated workers, each running `worker-DFUWM7PN.js`. The browser reported 16 logical processors. The run reported zero page errors.

## Input to figure

I paused at the start, focused Collision avoidance’s weight and waited for the curve. The browser marked focus and a mutation observer measured the time until the sample count reached 17. The one curve took **490.7 ms**.

One continuous pointer drag started at weight 2. For each of 30 input events the browser marked the event and measured until the first changed numeric figure for that position appeared in the board. A mutation observer excluded the earlier value shown while waiting. Each movement waited for all five starts before the next movement. The number can first change on a partial judgment. This measures the first answer the player sees during a paced drag. Faster events can coalesce.

| Inputs | Minimum ms | Median ms | 95th percentile ms | Longest ms |
| ---: | ---: | ---: | ---: | ---: |
| 30 | 33.6 | 42.8 | 67.9 | 83.6 |

| Weight | Prior figure | First figure | Latency ms |
| ---: | ---: | ---: | ---: |
| 2.1 | 16.64 | 17.93 | 33.7 |
| 2.15 | 17.83 | 14.08 | 34.6 |
| 2.25 | 15.34 | 19.70 | 67.9 |
| 2.35 | 19.70 | 19.41 | 50.6 |
| 2.45 | 19.41 | 17.57 | 34.7 |
| 2.5 | 17.84 | 13.54 | 34.9 |
| 2.6 | 13.54 | 16.97 | 50.8 |
| 2.7 | 16.97 | 15.57 | 51.1 |
| 2.8 | 15.57 | 17.15 | 33.8 |
| 2.85 | 17.15 | 14.02 | 34.5 |
| 2.95 | 14.02 | 14.44 | 33.6 |
| 3.05 | 20.65 | 18.43 | 33.8 |
| 3.15 | 23.19 | 16.27 | 50.8 |
| 3.2 | 16.27 | 18.77 | 50.8 |
| 3.3 | 18.77 | 18.68 | 50.8 |
| 3.4 | 18.68 | 17.04 | 50.7 |
| 3.5 | 17.04 | 17.38 | 34.6 |
| 3.55 | 18.74 | 14.18 | 33.7 |
| 3.65 | 17.60 | 15.15 | 33.8 |
| 3.75 | 17.75 | 17.31 | 33.7 |
| 3.85 | 17.31 | 16.92 | 51.1 |
| 3.9 | 16.92 | 16.17 | 33.6 |
| 4 | 20.95 | 17.23 | 50.9 |
| 4.1 | 17.23 | 13.54 | 33.8 |
| 4.2 | 20.09 | 15.92 | 50.7 |
| 4.25 | 19.59 | 15.72 | 50.8 |
| 4.35 | 15.72 | 19.18 | 66.9 |
| 4.45 | 19.18 | 21.96 | 83.6 |
| 4.55 | 21.96 | 15.48 | 34.7 |
| 4.6 | 16.34 | 18.82 | 50.8 |

## Other waits

- **Recording.** After committing that drag I selected start 2. The timeline window opened on the click and closed three animation frames after the canvas named the new start and the kept queue reached zero. One window lasted 146.8 ms. Chromium tracing identified 91 top-level `RunTask` events overlapping those marks on the thread and process that emitted them. The longest took **7.9 ms**. The browser long-task observer reported zero entries.
- **Roll.** One click to the first display of the rolled title and house figure took **297.7 ms** for Roll 1908691771, house 38.91. A mutation observer ended the measure. The ground and number of rejected candidates can change this wait.
- **Held key.** With a fresh deck on The door, I set avoidance weight to zero and waited for its curve. A single hold sent 100 ArrowRight keydowns, two animation frames apart, and a single keyup at 5. Over 3566.7 ms, the browser reported 100 inputs and 100 changes. The pending count peaked at 5. At keyup it was 4. The mutation that returned it to zero followed **77.0 ms** later. This sample uses a controlled repeat rate.

## Playback

On The door, start 2, I scrubbed to tick 60 and played with Race best enabled. After four callbacks I marked successive animation frames in the Performance timeline and measured 120 intervals between marks. The transport advanced from tick 64 to 184. Medians average the central pair and the 95th percentile uses the nearest rank. The earlier samples come from [Numbers and Gauntlet](../WO-047/perf.md) and [Camp](../WO-048/perf.md).

| Scene | Units | Ticks | Intervals | Elapsed ms | Median ms | 95th percentile ms | Longest ms | Over 25 ms |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Numbers | 8 | 0 to 119 | 120 | 1998.9 | 16.7 | 18.3 | 18.6 | 0 |
| Gauntlet | 20 | 0 to 119 | 120 | 1999.6 | 16.9 | 18.2 | 18.4 | 0 |
| Camp | 12 | 0 to 119 | 120 | 1996.8 | 16.9 | 17.6 | 22.0 | 0 |
| The door with ghost | 20 | 64 to 184 | 120 | 2000.0 | 16.9 | 17.2 | 17.4 | 0 |

This sample kept pace with the clock. It includes browser scheduling and painting and gives no bound on slower hosts, failed workers or heavier scenes.
