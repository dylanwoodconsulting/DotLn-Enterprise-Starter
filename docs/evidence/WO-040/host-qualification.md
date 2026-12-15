# WO-040 execution host

On 2026-12-14 in New York the executor used Codex CLI 0.177.4,
`gpt-6.3-astra`, effort `max`, from `codex-session-readback`. Canonical
status selected WO-040 in the active phase. Physical working directories
matched their Git roots in both registered worktrees. The executing session
held the single writer reservation.

The target uses Node 26.9.0 (the repository pins major 26) and npm 11.19.1.
The executor installed the locked packages with `npm ci --no-audit --no-fund`.
Nx preflight used in-process plugins with the daemon off. The launchpad ran
the evidence probes under its bounded wrapper. The registered target check
installs the lockfile again under its own command selection.

Fresh Playwright Chromium contexts used local production assets and reduced
motion. The checks used project tests and a loopback server on an ephemeral
port. The operator's browser and desktop were untouched. The evidence is
limited to those test environments and the sizes listed in the [report](README.md).

The draft route guard found five occurrences of `--draft` in
`scripts/worktree.mjs`. Release preparation recorded no launchpad release
and changed no file. The publication check found no declared editions.
The target has a patch classification with reviewed notes. Verification,
draft publication and final review are separate phases. No publish, pull
request, workflow or release execution is attested here.

## Final review on 2026-12-15

Codex CLI 0.177.4 ran the registered target review from the Angular worktree. All eight commands passed. The reviewed product tree is the draft tree in [the pull request record](preview-pr.json). The final forms below run from the launchpad root after the records are filed.

```sh
node scripts/worktree.mjs publish WO-040 --target-worktree --branch refactor/movement-second-batch-presentations --title ":recycle: Reshape the second movement batch's presentations and clear the first batch's residue" --body-file docs/final-reviews/WO-040/TARGET-PR.md
node scripts/worktree.mjs publish WO-040 --title ":memo: Record the evidence that both movement batches render as before" --body-file docs/final-reviews/WO-040/PR.md
```

Codex shell calls run without the Claude permission hook, so there is no hook decision. The helper and host decide each invocation. The publication handoff records their result, which comes after this file is committed.
