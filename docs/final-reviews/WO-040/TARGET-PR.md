# One pattern for all forty movement studies

Open a movement study and you can trace its drawing, numbers and explanation back to one named frame. In Projectile trajectory, for example, `motionOf` now takes the translator and the run that describes the flight. Its caller used to supply eight arguments.

The intended visible changes are nineteen state messages across seven messaging studies. In Control bus, advance to step 9. The verifier is paused and Work queue says “holds 1 record”. Advance one step and it says “holds 2 records” as the next item arrives. The pause still applies to the verifier alone.

## What to review

- The second batch had 104 functions with more than four parameters. Both batches now have zero. The stream builders also take named inputs, including the time offset and bounds that decide which events appear.
- The movement drawing reads the font size and breakpoint from its own stylesheet. The browser test checks that the same label moves when the viewport widens and returns when it narrows.
- The app and its test catalog use the renamed time, coordinate and display keys. The catalog guide explains when to review a shared builder and when to read individual presentations.

## Evidence and limits

The target review passed all eight checks, including browser and visual tests. A comparison of 7,523 frames from 80 studies found no changes to the drawing coordinates. All text and accessible name differences came from the nineteen messages. Two checks of label placement found no clipping or overlap beyond their tolerances across 17,375 frames at five sizes.

Browser coverage was limited to Chromium. Some count messages still rely on their surrounding note to identify the item. The narrow gap around “findings” and the slider focus ring touching its label also occur on the base branch. No dependency, saved reading or visual baseline changed.
