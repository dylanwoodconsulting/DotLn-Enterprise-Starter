# WO-047 design comparisons

## Round one

Presented A, then B, on 2026-11-30 at 18:47:25 UTC. Both use the same production field, stopped at Numbers frame 83, and the same shelf entries, layer controls and type size. The one variable is where the controls sit.

| Viewport | A beside playback and the field tools | B above the tool rail |
| --- | --- | --- |
| 2080 × 1460 | [A desktop](round-1-a-2080.png) | [B desktop](round-1-b-2080.png) |
| 360 × 900 | [A phone](round-1-a-360.png) | [B phone](round-1-b-360.png) |
| 3840 × 1620 | [A ultrawide](round-1-a-3840.png) | [B ultrawide](round-1-b-3840.png) |

At 2080 and 3840, A puts the choices below the field beside the playback controls and leaves the first rail tool visible at the top right. B makes the shelf visible at the top right and moves the first tool below it. At 360 both fit the viewport. B requires scrolling through the instruments to reach the shelf. The phone screenshots show the open shelf and the neighbouring controls at that scroll position.

On 2026-11-30 the operator selected the option to delay the rounds. Round one ended for this dispatch with no candidate picked. A is the work order's fallback and the implemented candidate. The executor removed B's dedicated wrapper, `libs/features/scene/src/lib/composites/above-rail-controls/above-rail-controls.ts`, and its import and slot in the scene page. A filesystem check produced no file and the scene source search found no remaining references. Decision WO-047-D005 carries the delayed round forward.
