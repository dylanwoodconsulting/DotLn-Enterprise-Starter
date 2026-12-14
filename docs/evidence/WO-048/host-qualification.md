# Host qualification for WO-048

## Execution · 2026-12-13

The registered launchpad and target worktrees are both on `wo-048`. The target started at `0f03947b3b13466f3b5a12e8113eb0bc810e411a` on macOS arm64 with Node 26.9.0. `git merge-base --is-ancestor 0f03947b3b13466f3b5a12e8113eb0bc810e411a HEAD` succeeded. The starter recognises the draft route. The target received a clean install with `npm ci`. The Codex executor used repository commands, a dedicated Playwright browser and separate Chromium test contexts. The personal desktop and existing browser sessions were outside this run.

## Later publication

No publish invocation ran in execution. No hook or host decision about publishing has been observed. The verifier's later draft route, after a passing verification and with publication authority, is the following from the launchpad root.

```sh
node scripts/worktree.mjs publish WO-048 --target-worktree --draft --branch feat/scene-lives-of-their-own --title ":sparkles: Give the soldier scene's pieces needs, errands and props, with a Camp demo" --body-file docs/evidence/WO-048/draft-body.md
```

The publishing role records the exact invocation it actually ran, the hook decision and the host outcome. A draft, workflow results, release notes and merge are outside this implementation handoff.

## Final review · 2026-12-14

The final review ran from 03:38 UTC under Claude Code 2.1.346, model `claude-fable-5-2` at selected effort `max`, on the same macOS arm64 host with Node 26.9.0, in the order's two registered worktrees on `wo-048`. It launched no subagent.

The reviewer built the target for production with `env NX_DAEMON=false NX_ISOLATE_PLUGINS=false npx nx build dotln --configuration=production --skip-nx-cache`, which produced `main-BQ3JZSCF.js`. A copy of the output was served from session scratch on a loopback port, and Chromium was launched by the project's Playwright installation in fresh contexts at 2080 by 1460 and 3840 by 1620 with normal motion. No Playwright MCP was attached. Desktop control and the operator's own browser were not used. The session ran from 03:50 to 04:23 UTC and its captures and two logs are under [walkthrough/](walkthrough/) with names beginning `fin1-`.

One host refusal occurred. A shell redirect into the scratchpad the host prints for the session was refused by the project's outside-write stop, which builds the granted path in an older form. The reviewer used the session scratch the role dispatch prints, which the grant admits. `FOR-CORE.md` already holds this from the 2026-12-13 planning pass.

The registered review gate ran once, from 04:23 to 04:28 UTC, and passed all eight commands at tree `121ef386a9da98ce04278c48aed86bb61d9fe9ba` with no tracked-byte change (`target-gate:825ade3f-7a15-4035-ae67-eda8d45c8cfe`). Its unit, build and browser commands each returned in about a second, which the reviewer takes to be the workspace's computation cache answering for unchanged inputs; the row does not say. Install, lint and the visual tests ran in full. The reviewer made no edit in the target and committed that tree as five commits ending at `976b8c85f307e6f8354daed92ef689f02f970943` before `final-review-result pass`.

## Ready publication · 2026-12-14

`final-review-result pass` was recorded at 04:49 UTC. The reviewer committed the instance records at `bbd6907d78d3103cf94d8f0dfeed7b43fb6148b3` and ran `target-records` at 04:54 UTC, which added the records commit `68e56b8259b13e4fddf3ec7406aae53b427ada6d` on the reviewed commit in the target. The removal of the moved records was committed at `dfe41d63`, and the launchpad's document gate passed again on that tree at 04:57 UTC.

The reviewer then ran the profile's ready form plainly from the launchpad order worktree, with no prefix, pipe or redirect:

```sh
node scripts/worktree.mjs publish WO-048 --target-worktree --branch feat/scene-lives-of-their-own --title ":sparkles: Give the soldier scene's pieces needs, errands and props, with a Camp demo" --body-file docs/final-reviews/WO-048/TARGET-PR.md
```

The project's hooks returned no denial and no advisory, and the host ran it without a prompt. The helper pushed `feat/scene-lives-of-their-own` at `68e56b8` over the draft head `564eb69` under its lease and marked pull request #23 ready at 04:58 UTC. It asked for no terms confirmation.

On that head CI run 49215969531 passed its `visual` job (04:58 to 05:01 UTC) and its `checks` job (04:58 to 05:13 UTC). No run of the title workflow started for this publish: its newest run is the draft's, which passed, and the published title is the draft's title unchanged. `checks` is the one status the target's `main` requires. Read back at 05:14 UTC, the pull request was open, no longer a draft, carried the reviewed title, was mergeable and clean, and had no review, comment or thread. No session merged, pushed `main` or published a release.
