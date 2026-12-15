# WO-040 — VER-001's probes

The verifier's own scripts and results, dated 2026-12-15.
[VER-001](../../../verifications/WO-040/VER-001.md) says what they showed. Each
script's first lines give its arguments. Run them from the launchpad root, one
at a time, under `node scripts/harness.mjs bounded --timeout-seconds 1800 --`.

`<base>` and `<candidate>` are two copies of the target with their dependencies
installed and a production build in `dist/apps/dotln/browser`: one at
`764d205b37d362028e8ee0c27d3f0c6df5e2923d`, one at target tree
`74ac5f0200a0bfb7382560b77cc0cc0fa7d838c8`. The scripts that plant a defect
change a third copy and put its files back.

| Script | Question it answers | Results |
| --- | --- | --- |
| [pick-modules.mjs](pick-modules.mjs) | Which three modules of the second batch does the verifier read? | [pick-modules.json](pick-modules.json) |
| [walkthrough.mjs](walkthrough.mjs) | What does a reader see when they search for a study and step through it? | [walk.json](walk.json), [frames](../walkthrough/ver-001/) |
| [model-compare.mjs](model-compare.mjs) | Does every study model give the same output on both sides, for sampled inputs too? | [model-compare.json](model-compare.json) |
| [mutate-models.mjs](mutate-models.mjs) | Does that comparison notice a planted error? | [mutate-models.json](mutate-models.json) |
| [rendered-compare.mjs](rendered-compare.mjs) | Does the page draw the same markup, label styles and label positions? | [movement](rendered-movement.json), [other works](rendered-others.json) |
| [explain-streams.mjs](explain-streams.mjs) | Is every difference in the marble and flow drawings one of the nineteen sentences? | [explain-streams.json](explain-streams.json), [with planted differences](planted-explain.json) |
| [probe-controls.mjs](probe-controls.mjs) | Does the page comparison notice a planted error in the label size? | [probe-controls.json](probe-controls.json) |
| [label-life.mjs](label-life.mjs) | Do names jump while a page loads, follow a resize and leave no listener behind? | [label-life.json](label-life.json) |
| [flow-fit.mjs](flow-fit.mjs) | Do the new sentences fit their boxes? | [flow-fit.json](flow-fit.json) |
| [tight-spots.mjs](tight-spots.mjs) | Did this order move two tight spots seen in the frames? | [tight-spots.json](tight-spots.json) |
| [mutate-label-size.mjs](mutate-label-size.mjs) | Do the candidate's own tests notice a broken label size? | [mutate-label-size.json](mutate-label-size.json) |
| [signature-audit.mjs](signature-audit.mjs) | Does a second parser agree with the shape audit, and does it see tuples, arrays and other numbered names? | [base](signature-base.json), [candidate](signature-cand.json) |

[serve.mjs](serve.mjs) is the static server the browser scripts share.
`explain-streams.mjs` reads the output of `rendered-compare.mjs` for the
messaging and RxJS studies, which is not filed because it repeats the same
nineteen sentences 258 times.
