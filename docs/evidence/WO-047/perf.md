# Production frame timings

Sampled on 2026-11-30 UTC with Node 26.9.0 on macOS arm64, headless Chromium 156.0.8078.4, and the optimized Angular production build loading `main-ADGVYVSF.js`. The viewport was 2080 × 1460 CSS pixels at device scale 1. Both damage numbers and health bars were on. Motion was enabled and each scene opened from the shelf with its bundled seed and composition.

| Scene | Units | Observed frames | Frame intervals | Elapsed ms | Median ms | 95th percentile ms | Longest ms | Over 25 ms |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Numbers | 8 | 0 to 119 | 120 | 1998.9 | 16.7 | 18.3 | 18.6 | 0 |
| Gauntlet | 20, all firing | 0 to 119 | 120 | 1999.6 | 16.9 | 18.2 | 18.4 | 0 |

The browser made a Performance mark at each animation-frame callback and a measure between successive marks. The first interval covered registration and was discarded. The table summarizes the next 120 intervals. Simulation frames come from the page's instrument strip. The median averages the central pair and the 95th percentile uses the nearest rank.

Both runs advanced through active contacts at roughly 60 frames per second on this host. Gauntlet's 95th-percentile interval was 18.2 ms and its longest was 18.4 ms. These measurements include callback scheduling, drawing and other browser work during the sample. They provide the comparison point for later scene layers.
