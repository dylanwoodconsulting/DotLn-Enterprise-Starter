# Camp · WO-048 implementation evidence

Open `/scene`, choose **Scenes → Camp**, then select one traveller. Press Step first if motion is reduced. Watch the strongest pressing need above the traveller, the line to their current destination and all four levels in the selection reading. The need can change while the trip continues. Layers also lets you switch the characters back to arrows.

## Where to look

| Question | Evidence |
| --- | --- |
| What can I change during a run? | [The production walkthrough](walkthrough.md) follows one traveller, edits a queue, removes a destination, compares rules and sends six to a point. Each action has a capture at five widths. |
| Which need marks were tried? | [Round 1](design/comparisons.md) holds the paired captures. The single icon is provisional. Further rounds are deferred under `FUP-190f42fc6cee0a9e`. |
| How did neighbours affect the result? | [Contact decision](decisions.md#wo-048-d004) compares four blends and a contact check. The engine test follows all twelve through 3600 ticks and checks every frame for overlaps. |
| Does the choice of presentation change the run? | [Display decision](decisions.md#wo-048-d005) and [the comparison decision](decisions.md#wo-048-d006). The display record remains separate from the seed and the steps. |
| Do the tests detect a broken rule? | [Clean and perturbed runs](controls.json) include the exact edits, command, exits and observed failures. The width probe measures 662 pixels on a 360-pixel viewport. |
| What changed in frame cadence? | [Performance timeline](perf.md) compares Camp with Numbers and Gauntlet. |
| What was run on this host? | [Host qualification](host-qualification.md) separates execution from later publication. [Decisions](decisions.md) name the base and pin provenance. |

## Replay and compatibility

The target started at `0f03947b3b13466f3b5a12e8113eb0bc810e411a`. The trial, walls and range outcomes each have one additional null series. Removing that key for a parsed comparison leaves the three documents equal to the base, including every hash and the original fifteen series. The Twenty, its schema, the definitions and compositions of Numbers and Gauntlet and both of their outcomes compare byte-for-byte. The study directory, manifest and lockfile have no diff.

The Camp writer reads the definition and bundled composition. At seed 15 its first 600 ticks include 23 errands and six waits. The first wait is at 126 and the first detour at 137. Two writes under `WRITE_SCENE_FIXTURES=1` with the target formatter produced the same digest. Tests start the scene through both the shelf and the query. The store tests cover earlier trials and the facade exercises the legacy volley, layer migration, replay after transfer and wake-up by a field edit.

## Reviewed macOS baselines

The images live in `apps/dotln-e2e/src/visual-baselines/darwin/` in the target. The update was confined to the scene spec using `npx nx e2e-visual dotln-e2e -- --update-snapshots=all scene.visual.spec.ts`. I read the following images at their rendered sizes. The existing damage labels in Gauntlet can still obscure a piece. That separate placement issue stays with the earlier label work.

| Image | Reading |
| --- | --- |
| `scene-360.png` | Place prop fits beside the drawing controls. Clear field wraps before the tile setting. The field keeps its twenty arrows. |
| `scene-768.png` | The chooser joins the field tools on one line, ahead of Clear field. The grid control remains beside it. |
| `scene-1440.png` | The wider transport includes Place prop. The instruments wrap below it and the right rail scrolls. |
| `scene-flocking-360.png` | The sticky field remains over the scrolled rail. The new Minds group starts below Fight. Flocking remains highlighted. |
| `scene-flocking-768.png` | All four Minds tools fit together below Fight, above the Flocking inspector. |
| `scene-flocking-1440.png` | The wider field controls sit beside the selection inspector. The chosen tool and its sliders remain separate from the field. |
| `scene-volley-360.png` | The prop chooser and wrapped clear control sit under the same frame-55 contact and above the shot readings. |
| `scene-volley-1440.png` | The field tools gain the chooser and the readings below still show nine shots and three hits. |
| `scene-knockout-row-360.png` | The re-rendered row retains its down state and all three contacts. There is no need or errand text on this piece. |
| `scene-numbers-1440.png` | The chooser is available on the Numbers transport. Hits and the gold critical labels remain visible. |
| `scene-gauntlet-1440.png` | The same control appears beside Clear field. Walls, contacts and the active objective remain in the field. |
| `scene-camp-1440.png` | New frame 215 with characters, a cooking queue, a visitor at the dartboard, two bunk trips and the windbreak. |

The production bundle check reported 407149 initial bytes, no lazy code in the initial files and a menu available with Tools. Runtime dependencies are unchanged.
