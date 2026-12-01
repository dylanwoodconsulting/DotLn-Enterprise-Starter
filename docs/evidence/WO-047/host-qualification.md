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

## Final reviewer host and the ready publication

The final review ran from 2026-11-30 23:35 UTC into 2026-12-01 under Claude Code 2.1.333, model `claude-fable-5-2` at selected effort `xhigh`, on the same macOS arm64 host, in the order's two registered worktrees on `wo-047`. No Playwright MCP was attached, and the review launched no browser: it read the verifier's screenshots and ran the project's browser and visual suites through the registered gate. The operator's own browser was not used.

The review made two edits in the target worktree, three files in all. The registered review gate passed at the resulting tree `32b003a824828a2679ccb181467adc801ab5c6b2` (`target-gate:f4d5f275-5e4b-4ea1-a328-b52574a23594`), and that tree was committed as four commits ending at `6ecee82ce3f16a9987d067d5d1da56b25b9dbb29` before `final-review-result pass`. `target-records` then added the records commit `196d57f453158ddff0f8c9ded1b6f61f07eba7b3`.

The reviewer then ran the profile's ready form plainly from the launchpad order worktree:

```sh
node scripts/worktree.mjs publish WO-047 --target-worktree --branch feat/scene-damage-numbers --title ":sparkles: Add health, critical hits and floating damage numbers to the soldier scene, with a shelf of demo scenes" --body-file docs/final-reviews/WO-047/TARGET-PR.md
```

The project's hooks returned no denial and no advisory, and the host ran it. The helper pushed `feat/scene-damage-numbers` at `196d57f` over the draft head `a97c995` under its lease and marked pull request #22 ready. It asked for no terms confirmation. On that head CI run 46543022379 passed its `visual` job (00:10 to 00:14 UTC) and its `checks` job (00:10 to 00:23), and the title run 46543025176 passed and left the reviewed title as written. Read back at 00:23, the pull request was open, no longer a draft, carried the reviewed title, was mergeable and clean, and had no review, comment or thread. No session merged, pushed `main` or published a release.
