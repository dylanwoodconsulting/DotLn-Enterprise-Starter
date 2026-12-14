# Camp frame timing

The 2026-12-13 run used macOS arm64, Node 26.9.0, headless Chromium 156.0.8078.4 and the production output of `npm run check:bundle` served from `dist/apps/dotln/browser`. The Performance resource list identified `main-BQ3JZSCF.js`. The viewport was 2080 × 1460 CSS pixels at device scale 1. The page used normal motion and all four switches were checked in Layers. Camp opens with characters.

I waited for fonts, opened the shelf, pressed Camp, discarded the initial interval and marked each successive animation frame in the browser's Performance timeline. Measures between successive marks gave 120 intervals. The frame readings below came from the transport. The median averages the two middle values, and the 95th percentile is observation 114 in the sorted sample.

| Scene | Units | Frames | Intervals | Elapsed ms | Median ms | 95th percentile ms | Longest ms | Over 25 ms |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Numbers | 8 | 0 to 119 | 120 | 1998.9 | 16.7 | 18.3 | 18.6 | 0 |
| Gauntlet | 20 | 0 to 119 | 120 | 1999.6 | 16.9 | 18.2 | 18.4 | 0 |
| Camp | 12 | 0 to 119 | 120 | 1996.8 | 16.9 | 17.6 | 22.0 | 0 |

Compared with [the two earlier samples](../WO-047/perf.md), Camp matched Gauntlet's median to a tenth of a millisecond. It had the lowest 95th percentile and the longest single interval. No interval exceeded 25 ms. This measures browser cadence during opening play on this machine. It cannot establish the cost of one painter or the cost of a busy queue later in the run.
