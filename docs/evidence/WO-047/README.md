# WO-047 scene evidence

The shelf opens The Twenty, Numbers and Gauntlet. Numbers supplies the crowded damage example. Gauntlet supplies simultaneous route and wall contacts with twenty firing units.

- [Executor handoff and criterion judgments](handoff.md)
- [Production walkthrough and screenshots](walkthrough.md)
- [Two frame-time samples](perf.md)
- [Round-one design comparison](design/comparisons.md)
- [Clean and planted-fault results](controls.json)
- [Implementation decisions](decisions.md)
- [Host qualification](host-qualification.md)

## macOS visual baselines

The source images live in the Angular target's `apps/dotln-e2e/src/visual-baselines/darwin/`. The executor ran the scene visual spec with snapshot updates on macOS and inspected all eleven scene images at reading size. Ten changed or were added. Each row names the baseline and the visible change.

| Baseline | What the image shows |
| --- | --- |
| `scene-360.png` | The Twenty's new Scenes and Layers disclosures fit between playback and field tools on the phone. |
| `scene-768.png` | The disclosures sit below the field and above the tablet's field tools and instruments. |
| `scene-1440.png` | The disclosures occupy the left transport panel. The idle field, rail and inspector fit beside it. |
| `scene-flocking-768.png` | The scrolled tablet view keeps the field pinned above the Flocking rail selection and inspector. The transport's added height changes their framing. |
| `scene-flocking-1440.png` | Flocking is selected at right and the new disclosures appear beside playback at left. |
| `scene-volley-360.png` | A legacy volley still shows streaks and a contact spark at frame 55. The phone transport now names the scene and exposes Layers. |
| `scene-volley-1440.png` | The same legacy volley and nine-shot, three-hit readout share the desktop with the shelf and layer controls. |
| `scene-knockout-row-360.png` | The retired row shows three counted hits and their tick-by-tick amounts. This legacy volley did zero health damage. |
| `scene-numbers-1440.png` | New. Frame 83 shows three streams aimed into one cluster, larger gold critical amounts, small ordinary amounts, health bars and the Numbers shelf label. |
| `scene-gauntlet-1440.png` | New. Frame 116 shows twenty units, active streaks, two walls, contact marks, damage amounts and path-length history. |

`scene-flocking-360.png` was also read. Its scrolled field, Flocking rail selection and inspector matched the original image byte for byte. The snapshot update was restricted to this scene spec.
