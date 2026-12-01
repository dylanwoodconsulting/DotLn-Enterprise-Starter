# WO-047 VER-001 reproductions

The verifier found three defects that break no acceptance criterion and no behavior the integrated `main` had. Each is recorded as a follow-up in [the decisions](decisions.md#wo-047-d013), and [VER-001](../../verifications/WO-047/VER-001.md) lists them in its findings block. Every step below uses the served production build of candidate tree `6215ca37036817c6924bbe22f8441b3ddd6fe620` (`main-ADGVYVSF.js`) in a fresh Chromium context, with the scene's controls only.

## F1: an amount's box hides the pieces under it

1. Open Gauntlet from the Scenes shelf at 2080 × 1460 with the default layer settings (Mixed, size 2.5, stay 48). Let it play to about frame 150, then pause.
2. Look at the lower half of either firing line. Each amount is painted on a box filled with the field's ground colour. A rising column of 4s and 8s stands over the pieces just above the struck one, and their glyphs and role names are cut off ("refuter" on the left, "executor" on the right). [Crops at 1:1](walkthrough/ver-001-f1-label-masking-2080.png)
3. In Numbers, set Number size to 4 and Stay to 120, restart and hold frame 175. Under Mixed or Push the column fills the room above the contact, continues below it and covers the three targets. Overlap leaves them visible. [Placements](walkthrough/ver-001-placements-2080.png)

Each mask lasts one label's stay, about a second at the defaults, and the text layer names every piece throughout. Criterion 4 judges boxes against boxes, and no criterion judges a box against a piece.

**Repair rule:** an amount never hides a standing piece's glyph or role name for its whole stay. Paint the amount with an outline or a translucent ground, or let the placement pass treat pieces as blockers. Keep the box geometry the mapper exports, which the Push and Mixed rules are judged on.

## F2: "1 pieces have reached this threshold"

1. Open The Twenty. In Export or import, import WO-037's three-shooter volley: units unit-03, unit-08 and unit-13 firing at roster entry 9, with no damage settings.
2. Step to frame 60. Select unit-03 and choose Aiming and shooting.
3. Move Hits to knock out to 1. Only unit-09 has been hit. The sentence reads: "Earlier hits count toward a knockout. 1 pieces have reached this threshold. Choose Apply to use a changed threshold." [Crop](walkthrough/ver-001-f2-count-one.png)

The app's messages have no plural support. The house's other count messages avoid agreement, for example "Hits taken {{count}}". Criterion 6's second row holds: the view says that earlier hits count, and gives the number of pieces at or past the threshold.

**Repair rule:** the `scene.inspector.knockoutCount` message reads correctly for every count without plural support, in `apps/dotln/public/i18n/en.json` and the testing copy `scene-en.json`.

## F3: opening both disclosures shrinks the field and leaves empty chrome

1. At 3840 × 1620, open Numbers or Gauntlet and open both Scenes and Layers. The field's canvas drops from 1,230 to 833 CSS px tall. The band below the field grows to the height of the open controls, and the area under the instrument strip beside them stays empty. [Both open](walkthrough/ver-001-controls-open-3840.png)
2. At 2080 × 1460 the same step takes the field from 1,070 to 678 px.
3. Choosing a scene closes the shelf. With only Layers open, the field keeps 1,077 px at 3840 × 1620 and 917 px at 2080 × 1460.
4. At 1440 × 900, the two closed disclosures move The Twenty's second instrument row below the fold. This is visible in the updated `scene-1440.png` baseline.

No size overflows horizontally, and the browser suite's field-height floor holds. Where the shelf and the switches live is the question the operator's delayed design rounds own ([WO-047-D005](decisions.md#wo-047-d005)). Candidate A is the order's fallback while they wait.

**Repair rule:** carried into the delayed rounds. Wherever the two controls end up, opening them leaves no empty chrome while the field gives up height.
