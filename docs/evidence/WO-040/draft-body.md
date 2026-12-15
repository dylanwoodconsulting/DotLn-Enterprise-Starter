The second movement batch's twenty presentation modules now read like the first batch's, so a colleague can open any movement study and copy what they find. On screen, only nineteen short sentences in the messaging studies change. Every other word, number and drawing is as it was.

## What a reader sees

- **Nineteen state labels read as English.** In Control bus, the box under "Work queue" said "Records: 1" and now says "holds 1 record", so the text reading says "Work queue: holds 1 record" where it said "Work queue: Records: 1". Six more messaging studies change the same way: Command Message, Content-Based Router, Correlation Identifier, Message Expiration, Message Store and Recipient List.
- **Nothing else moves.** The forty movement studies draw the same frames with the same labels in the same places at every width checked.

## What changed in the code

- **The twenty presentations.** Functions take a frame or a description of the study's run, with the translator, instead of a list of loose numbers. `motionOf` in `projectile-trajectory.presentation.ts` took eight values and now takes two. The batch had 104 functions with more than four parameters and now has none.
- **The shared builders.** In `flow.ts`, `frameOf` took nine parameters and `studyOf` and `marbleFrames` five each; in `rxjs/marbles.ts`, `eventsOf` took five. Each now takes three or fewer.
- **The messages.** Twenty-one flat keys of the second batch are nested by study and part, and its two numbered placeholders, such as `{{value2}}`, say what they hold. Eleven placeholders of the first batch that carried seconds are named for it, and nine name keys are keyed by id.
- **The motion drawing's label size.** The narrow breakpoint and both label sizes are declared once, in `_tones.scss`. A small `ChartLabelSize` wrapper reads them from the drawing itself and follows a resize, so the code no longer repeats the stylesheet's numbers or reaches for the global `matchMedia`.
- **What the first batch left.** Three formation presentations share the `motionPoints` projection, and four hand-written number trims use the shared formatter.
- **The documents.** `catalog.md` says that both movement batches and the enterprise batch follow this shape, and `catalog-rules.md` says when a standards pass is worth filing.

## Checks

- `npm ci`, `npx nx run-many -t lint`, `npm run typecheck:e2e`, `npx nx run-many -t test`, `npx nx format:check`, `npx nx run-many -t build`, `npx nx run-many -t e2e` and `npx nx e2e-visual dotln-e2e` pass at this head. The visual baselines are unchanged.
- Every study model gives the same output as on `main` apart from the nineteen sentences, over 190,722 movement frames computed from sampled inputs.
- The forty movement studies render the same markup, label styles and label positions as on `main` in 48,650 frames at seven widths from 360 to 3840.
- A sweep of 17,375 movement frames at five sizes finds no label cut or overprinted.
- A new component test and a new browser test check that the drawing places its labels by the declared size, and both fail when it ignores that size.

## Left for later

- Fifteen placeholders in seven studies of the second batch still end in a 2, such as `velocity2`.
- Three of the new sentences could name what they count, such as "has 2 for command 7".
- A few first-batch presentations still collect their drawing's points by hand.
- No test covers the new wrapper removing its resize listener when the drawing goes. It does remove it.
- Two tight spots stay as they are on `main`. In Content-Based Router the channel's name, "findings", touches the boxes on both sides of it. And the focus ring of a "Try another value" slider covers the bottom of its label.
- Browser checks ran in Chromium only.
