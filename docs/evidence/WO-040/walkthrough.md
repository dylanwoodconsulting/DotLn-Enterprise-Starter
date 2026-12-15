# Production walkthrough during implementation

On 2026-12-14 in New York I opened the two studies in the production
build with reduced motion, expanded the reading, set the slider and used
**Step forward**. Each image is the study figure cropped from a browser at
the indicated viewport. The readable column stays the same width on both
screens. The script checks the slider, the diagram's accessible name and
the absence of page errors.

| Viewport | Control bus | Kinematic arrive |
| --- | --- | --- |
| 2080 × 1460 | [Step 9](walkthrough/executor/control-bus-2080x1460-9.png) → [10](walkthrough/executor/control-bus-2080x1460-10.png) | [Frame 6](walkthrough/executor/kinematic-arrive-2080x1460-6.png) → [7](walkthrough/executor/kinematic-arrive-2080x1460-7.png) |
| 3840 × 1620 | [Step 9](walkthrough/executor/control-bus-3840x1620-9.png) → [10](walkthrough/executor/control-bus-3840x1620-10.png) | [Frame 6](walkthrough/executor/kinematic-arrive-3840x1620-6.png) → [7](walkthrough/executor/kinematic-arrive-3840x1620-7.png) |

**Control bus.** The pause reaches the verifier at step 9. The queue
contains record 32. The text reads “Work queue: holds 1 record”. At step
10 record 33 arrives while the verifier remains paused. The reading changes
to “Work queue: holds 2 records”. The diagram and text agree on the count
and distinguish the record still with the verifier.

**Kinematic arrive.** At 3.0 seconds the trolley has 0.750 units to go. At
3.5 seconds that gap and the assigned speed have both halved. The trolley
moves closer to the fixed cross while the arrow shortens. The numeric
reading and the velocity-taper note remain visible. Frames 15 and 16
already show a stationary trolley, so I used 6 and 7 to show the change.

Reproduce with [walkthrough.mjs](walkthrough.mjs) as listed in the
[evidence report](README.md). Criterion 1 reserves a fresh random code
reading and a separate walkthrough for the verifier. These are the
executor's observations.
