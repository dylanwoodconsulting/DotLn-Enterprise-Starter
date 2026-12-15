# Host qualification for WO-049

## Execution · 14 December 2026

The registered order and target worktrees both use `wo-049`. The target started at `220a2487acb6271741aee7bc47a426885d3bb6de` on macOS arm64 with Node 26.9.0. The scene build emitted the worker in the library. The production walkthrough used isolated Chromium contexts and a static server for the application output. The visual runner generated the five new Darwin baselines. The executor used the project’s tests and the session’s own browser processes. No operator browser profile or desktop session was used.

## Final review · 14 December 2026

The final review ran in Claude Code 2.1.347 on the same macOS arm64 host with Node 26.9.0, from 22:53 UTC on 14 December into 15 December. Dates and times below are UTC.

**Browser.** The review used no desktop control and no browser of the operator's. Its session and probes ran in a headless Chromium that scripts in session scratch launched through the target's own Playwright 1.64.1, one process at a time. A small server in session scratch served the target's ignored production output, `dist/apps/dotln/browser`, on a loopback port the system chose. The verified tree's build emitted `main-JXJ75PCN.js` and the reviewed tree's `main-OB4RF222.js` with `styles-6GRQM4LP.css`; both run `worker-L6GLRRI6.js`.

**Scratch.** A write to the scratchpad the host printed for the session was refused by the outside-write hook, as `FOR-CORE.md` already records. The DotLn session scratch the dispatch printed took every script, log and capture, and what the review keeps is copied under `walkthrough/fin-001/`.

**Task logs.** Without a terminal, `npx nx e2e dotln-e2e` prints the runner's summary and no test's line. With `NX_TUI=false` and `--output-style=static` it prints them, which is how the review read its red and green runs of the focus-ring case. The target gate's kept output is the summary alone, so the count of 238 browser cases in nine files comes from `npx playwright test --config=apps/dotln-e2e/playwright.config.mts --list` at the reviewed tree.

**One output directory, two builds.** The browser suites' web server builds the mocked configuration into the same `dist/apps/dotln/browser`, which held `main-U65KUG7S.js` after the gate. The review restored the production build from the task cache (`npx nx build dotln --configuration=production`, one task, replayed) before its last two probes.

**A daemon stopped.** The review's first production build left a task-runner daemon for the target worktree. The review stopped it by its process id before starting the gate. After the gate no daemon was running and nothing listened on ports 4200 or 6006.

**The gate.** `node scripts/target-gate.mjs WO-049 --review` ran in the background from 00:02 to 00:16 on 15 December at tree `e09475168b3cad7e4fbd120f97e9ce982229412b` over commit `220a2487acb6271741aee7bc47a426885d3bb6de`, and recorded `target-gate:b43debf2-bda0-4b98-aa65-7df1ceca7eed` at 2026-12-15T00:16:23Z. All eight commands passed with no change to a tracked byte.

| Command | Time | What ran |
| --- | ---: | --- |
| install | 0 h 4 min | a clean install, 955 packages |
| lint | 0 h 1 min | 20 tasks, 13 replayed |
| typecheck | under a minute | |
| test | 0 h 3 min | 18 tasks, 10 replayed |
| format | under a minute | |
| build | under a minute | replayed |
| e2e | 0 h 5 min | run in full, with the Storybook build replayed |
| visual | 0 h 1 min | run in full, with the Storybook build replayed |

The eight commands took 0 h 14 min together. The gate row holds each command's time in milliseconds.

While it ran the review wrote only under this directory and `docs/final-reviews/WO-049/`, and started no agent. The executor's two stops at exit 137 did not recur.

**Expected data.** The two regenerated baselines were written on this host by the target's visual command with `--update-snapshots=changed`; [D020](decisions.md#wo-049-d020) holds the command and each image's hash before and after.

## Publication

Execution ran no publish invocation. The hook and host therefore have no publication decision to report. The draft form belongs to verification after a passing result, subject to publication authority. The specified invocation from the order worktree is recorded here for that role.

```sh
node scripts/worktree.mjs publish WO-049 --target-worktree --draft --branch feat/scene-a-figure-to-beat --title ":sparkles: Open the scene on courses with a figure to beat, a deck of knobs that answers while it is dragged, a best to race and courses rolled from a seed" --body-file docs/evidence/WO-049/draft-body.md
```

The publishing role records the actual command and both decisions. Verification, the draft, hosted workflow outcomes, final review, records commits and release remain separate from this implementation.

**Ready · 15 December 2026.** The reviewing session ran the ready form once, from the launchpad root, in the helper's spelling with no directory change, pipe or redirect. It followed `final-review-result pass`, recorded at 00:45 UTC, the instance records commit `eaf13b7` and `target-records`, which filed the records commit `d28aa0b` over the reviewed commit `e53eebb`. Neither the hook nor the host declined it.

```sh
node scripts/worktree.mjs publish WO-049 --target-worktree --branch feat/scene-a-figure-to-beat --title ":sparkles: Open the soldier scene on courses with a figure to beat and a deck that answers while it is dragged" --body-file docs/final-reviews/WO-049/TARGET-PR.md
```

It printed `Pushed feat/scene-a-figure-to-beat at d28aa0bb296c31a7b7750c5e0b36be5a5195d547 over draft 8072f0c5ac9ea10137bf07ac0b939161b06bea61 and marked pull request #24 on github.com/DylanBWood/DotLn-Angular ready.` Before it ran, the kit's outward lint passed the title, the stored body, the release notes and the five commit messages with no finding and no review item, so no terms confirmation was asked for. The published body is the stored body followed by the helper's table of 102 changed paths and its target checks section, which names the reviewed commit and the eight passing commands.

Read back at 01:13 UTC, pull request 24 was open and no longer a draft, at head `d28aa0b` with six commits, the five reviewed and the records commit, and carried the new title. The title changed, so the title workflow ran on the published head and passed (run 49432785698). CI ran there too (run 49432782553, 00:50 to 01:13 UTC, 0 h 23 min): `checks` and `visual` both passed, and the run's one annotation is the host's notice that its macOS arm64 runners may queue longer. With those in, the pull request read mergeable and clean, with no review, comment or thread.
