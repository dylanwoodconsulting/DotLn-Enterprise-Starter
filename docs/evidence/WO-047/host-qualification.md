# WO-047 host qualification

The executor used the registered launchpad and Angular order worktrees on macOS arm64 with Node 26.9.0. Their physical working directories matched their Git roots. Canonical status named WO-047 and its two satisfied dependencies. Dispatch reserved the writer. The Angular fetch and fast-forward check put the worktree at `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5`, the target's integrated main.

The production walkthrough and performance samples used fresh Chromium contexts launched by the project's Playwright installation, served from the optimized Angular output on loopback. The visual suite used the project's macOS screenshot configuration and its tracked Darwin baseline directory. [Walkthrough](walkthrough.md) · [Frame timings](perf.md)

The host's draft-publication check belongs to the verified phase. This executor dispatch exercised local builds, playback, storage, tests and gates. The verifier and final reviewer retain their separate publication evidence obligations.

## Draft publication at verification

On 2026-11-30, after `verification-result pass` was recorded for VER-001 at 22:59:55 UTC, the verifying Claude Code session (2.1.332) ran this command from the launchpad root, with no pipe, redirect or prefix:

```sh
node scripts/worktree.mjs publish WO-047 --target-worktree --draft --branch feat/scene-damage-numbers --title "feat: add health, critical hits and floating damage numbers to the soldier scene, with a shelf of demo scenes" --body-file docs/evidence/WO-047/draft-body.md
```

The project's hooks returned no denial and no advisory. The host admitted the command, which the project's settings allow-list names (`node scripts/worktree.mjs publish *`). The helper pushed `feat/scene-damage-numbers` at `a97c9953dbd3b267cf75b90be85b1d86efa9d1b2` and opened draft pull request #22. That commit's tree is the verified candidate tree `6215ca37036817c6924bbe22f8441b3ddd6fe620` on parent `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5`. The target worktree's HEAD and index were unchanged. A read-back with `gh pr view 22 --repo DylanBWood/DotLn-Angular` showed the pull request open, in draft, against `main`, with the published title. [Preview record](preview-pr.json)
