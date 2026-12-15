# WO-040 implementation handoff

The second set of twenty movement studies now describes runs and frames by
name. Both movement batches and the shared flow and marble builders are
within four positional parameters. The three formation presentations share
one point calculation. The chart stylesheet supplies the sizes for label
placement in both standalone drawings and catalog pages.

The visible change is the wording of nineteen flow states. At step 9 of
Control bus the reading says “Work queue: holds 1 record”. Step 10 changes
that to “Work queue: holds 2 records”. All other captured text and every
captured drawing coordinate matched the integrated base, including the
inline transforms on marble cursors.

**Criterion 1 remains for the verifier.** The verifier selects three
second-batch presentations at random, records the selection and reads
each in full. The VER walkthrough also requires the verifier’s own
description and dated frames for Control bus and a second-batch study at
both sizes. The [executor walkthrough](walkthrough.md) shows the controls,
readings and eight images from a separate run.

## Evidence for criteria 2 through 8

- The [source audit and judgments](README.md) cover the original 104
  second-batch functions over four parameters, the four builders and
  all 28 remaining long movement functions. The original eleven first-batch
  time names are gone.
- The [frame comparison](dom-diff.json) covers 80 studies, 131 views and
  7,523 frames at a width of 1440. It found only the
  [listed state edits](states.json). Each isolated change to unrelated text,
  a coordinate or a cursor failed its control comparison as intended.
- [Horizontal measurements](label-sweep.json) and the
  [four-edge measurements](label-edges.json) agreed across 17,375 frames.
  These are Chromium checks of label boxes at five viewport sizes. They
  use the overlap and edge tolerances in the report.
- The baseline was target `764d205b37d362028e8ee0c27d3f0c6df5e2923d`,
  including WO-049. The reviewed target tree was
  `74ac5f0200a0bfb7382560b77cc0cc0fa7d838c8`. No visual baseline,
  dependency, lockfile or release version changed.

## Validation

The [decisions](decisions.md) describe the preflight and the controls.
The first standalone browser command exited unsuccessfully without a
diagnostic in its summary. The streamed rerun passed. The same plain
browser command passed on the corrected implementation. The final test
fixture change left the production browser build byte-identical.

| Check | Result |
| --- | --- |
| Target preflight | Format, 38 lint and test tasks, translations, 120 studies, 107 tooling tests and bundle check passed |
| Focused checks | 1,369 Tools tests, 4 translation-copy tests and browser types passed |
| Launchpad documents | All 15 tasks passed on fresh runs. The terms check flagged zero lines, so zero context lines required reading. |
| Registered plain selection | All 5 commands passed |
| Registered review selection | All 8 commands passed, including build, browser and visual checks |

Both target selections retained the same HEAD and tracked bytes. The
preflight preceded the full gates. The launchpad selection required
the document run only. No launchpad release was assigned.

## Review and scope

The registered `default` worker was used seven times across three rounds.
The six first-round observations covered five distinct issues. The fixes
capture inline cursor positions, read the label size on the motion SVG,
reuse the firing frame’s samples, clarify the enterprise catalog guidance
and describe which edges the inherited measurement checks. The three
rechecks confirmed the changes. A scratch control exposed a blind spot in
the original standalone test. The last combined review covered the three
corrected test lines and found no further issue. Its checkout lacked installed
dependencies. The executor ran the component suite with the locked packages.

The [host record](host-qualification.md) describes the execution environment.
The dispatch counter includes cached input. It provides no independent
breakdown for the reviewers. The seven worker uses are counted manually
and no separate worker totals were added. The [phase record](handoff-1.json)
contains the executor attestation and the entry and handoff readings.
Verification, publication and final review remain separate. No commit,
push, pull request or release was made during execution.
