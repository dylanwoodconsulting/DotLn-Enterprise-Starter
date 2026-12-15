## Release overview

All forty movement studies now give contributors the same example to follow. A named run supplies the frames for the drawing, the numbers and the explanation. Readers of seven messaging studies get clearer descriptions of what each step leaves in a queue, store or other part of the flow.

## Read before upgrading

No migration or settings change is required. Routes, saved readings, study identifiers, permissions and dependencies are unchanged. Contributors maintaining separate translations should follow the new grouping of movement messages and the renamed placeholders in the English catalog.

## Substantive changes

In Control bus, the work queue now says “holds 1 record” at step 9 and “holds 2 records” after another item joins it. Nineteen state messages now read as phrases that follow the name above them. The counts, order of events and playback controls stay the same.

Each movement presentation reads a named description of the run or frame. Flow frames and marble events also take named inputs. When the viewport crosses the narrow breakpoint, the movement drawing uses the label size the stylesheet paints to decide where the text fits.

## Progressive polish

The two movement batches now group messages by study and purpose. Time and coordinate placeholders describe the values they carry. Formation studies share the calculation for drawing bounds, and four presentations use the shared number formatter to drop trailing zeroes.

## Evidence and compatibility

The [verification walkthrough](../../verifications/WO-040/VER-001.md#walkthrough) and [final review](FINAL-001.md) cover the change from the v0.17.0 base (`764d205`) to `d85f11c07339`. All eight review checks passed with the existing visual baselines. A comparison of 7,523 frames found only the expected wording changes. Label checks covered 17,375 frames at five viewport sizes.

Browser checks ran in Chromium. Some short state phrases rely on the nearby explanation for the noun being counted. The tight spacing around the “findings” channel and the focus ring under slider labels are unchanged.
