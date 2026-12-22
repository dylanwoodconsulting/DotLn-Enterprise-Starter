# standard pass v1 18 1 a living soldier — 2026-12-22

## Answer

- The operator asked for a killer app and named it: the soldier scene, starting from one soldier. A first pass of the day misread them, and they had it planned again from their own words.
- Starter v1.18.1 was taken earlier the same day (pull request #92, merged at 2026-12-22T15:31:03Z).
- The scene is still far from the picture for three reasons. No order ever gave a soldier a body. 3D was ruled out in six orders running. And no pass record here names what the operator had said about it in core in September.
- What they mean by their references had been on record since 2026-09-02: a reference passes on the shape of an experience. The rule stood in a section that a planning session is not told to read.
- It can be done now. A test in a browser on the operator's machine drew a free soldier with 175 face shapes, moved body halves apart and held 60 frames a second with 160 of them.
- WO-050 is filed at the head. The app opens on one living soldier who has somewhere to be, feels every touch, comes to expect the operator, can be fooled, and can be taught what to do about it.
- WS-003 is written again as six layers, from one soldier to battles, each with what the operator does in it. Their play picks the next one.
- The thirteen other open orders are brought to the new kit and the released app, and none moves ahead of WO-050.
- The merge puts the plan in force, and with it Babylon.js as a dependency of the soldier's page. The operator's further subject stays for its own session.

## Readings

### The messages

| Capture | SHA-256 | Received | What it says |
| --- | --- | --- | --- |
| `planning-2026-12-22-upstream-killer-app-or-demos.md` | `3d5ba4d7592532499f801a9e26ce0991c35092b279731b17076e36c657f98bcb` | 2026-12-22T15:21:01Z | A standard pass, the latest upstream release, and a killer app or killer demos |
| `planning-2026-12-22-soldier-scene-vision.md` | `6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae` | 2026-12-22T15:24:38Z | The killer app is the soldier scene; the picture of twenty years; one soldier as the base to perfect; the question why it is so far off |
| `planning-2026-12-22-further-subject-own-pass.md` | `481f2e88f3062edec01e33ce1738b31776dd04cfd659ba428e1130ac3b31d4de` | 2026-12-22T15:30:12Z | A further subject is kept for a planning session of its own |
| `planning-2026-12-22-reference-is-a-notion.md` | `2bf35e291e08f74107c18c868b003c9d27232bf21d058762d811a8aeee797696` | 2026-12-22T17:08:24Z | The reference meant still things made to move and act |
| `planning-2026-12-22-meta-critic.md` | `9f03b8902cc46a8a025fc0ea0191b98a6a49449f687f735c0827416e34f179b0` | 2026-12-22T17:11:04Z | A critic on GPT 6.3 Astra at max over the first pass, which had gone past their wishes |
| `planning-2026-12-22-redo-the-pass.md` | `51eb8095edac3f2f7bbe6cbab240eee32426ce08e7cb130f2db54423389aed8b` | 2026-12-22T17:13:14Z | Plan it again, keep nothing for its own sake, use Astra where it helps, and read their chats and the earlier passes |

The first pass's four commits were never pushed. This pass opened a new branch from `main` and took from the old one only the corrections to the other orders, the profile and the entry for core.

### What the operator had already said

Read in the prompt histories of both hosts, 9,113 messages from 2026-08-30 on, by search and then in full where they touch the scene. Core's captures hold the older ones.

| When, and where it is kept | The shape it passes on | Where it stands now |
| --- | --- | --- |
| 2026-09-01, core `839ce00a…` | One basic action can be worth hours, for its animation, its immediate response and its feedback | WS-003 rule 10; WO-050 criteria 2 and 5 |
| 2026-09-02, core `f6957f79…` | What looks usable in a world should really work; reactions that differ, and some so rare that one wonders who put them there | WS-003 rule 15; WO-050's rare pieces |
| 2026-09-02, the same capture | A reference passes on a shape; start from the experience and work back to the technology | The operator record |
| 2026-09-03, core `dd2327da…` | Say something to someone in plain words and see it matter later; a commander who offers options; things that behave too | WS-003 layers 2 and 5, rule 15 |
| 2026-10-22, core's run of that day | Twenty soldiers in a 3D scene, chosen as in a strategy game and given "flock"; making game AI by hand is the goal itself | WS-003 rule 13 and layer 3 |
| 2026-10-30, WO-015's captures | Someone who expects slop is won over in five minutes; play early, say what is wrong, go round again | WO-050 step 6 and criterion 1 |
| 2026-11-30, `c0dc265f…`, `e60b1385…` | Hollow on a second look; actors who deal with one another like people | WS-003 layers 2 and 4 |
| 2026-12-14, `c258c096…`, `308a7d85…` | Five to six hours, and a base that holds before anything is laid on it | WS-003 rules 10 and 11 |
| 2026-12-14, WO-049-D007 | Finer places to be hit, glancing blows, wounds, personality, improvisation, humour; two armies | WO-050; WS-003 layers 4 and 6 |

### Why it was still far

| What was found | Over what | How to see it again |
| --- | --- | --- |
| Six scene orders each improved where marks go; none gave a soldier a body, a face or a memory of anyone | WO-015, 036, 037, 047, 048 and 049 | Each order's Objective; `types.ts:9-23` in the target |
| WO-015 rejected Babylon.js for its own time and the five after it list it under non-goals, while WS-001 kept it waiting for the operator to ask | The same orders; WS-001's table of candidates | `grep -n Babylon docs/work-orders/WO-0*.md` |
| The 2026-12-14 pass read the operator's example as being about the order of work, called that an assumption, and made scores at the knobs the core | That pass's D4 and its declines | [That pass](standard-pass-v1-14-0-a-camp-that-holds-2026-12-14.md#orders-filed-and-amended) |
| None of the four planning sessions since 2026-11-30 whose transcripts remain opened core's captures of 2026-09-01 to 2026-09-03 or core's page on them, and no pass document or workstream here names either | The transcripts of those sessions; `docs/planning/passes` and `docs/workstreams` at `5e803e0d` | Search them for `11-protino` and for the captures' names: two hits, both a list of documents the kit does not carry |
| The first pass of 2026-12-22 turned the reference into the page: its title, address, opening and required test | Its order, on the branch it left | The meta critic's report, below |

### The test in a browser

Throwaway pages outside both repositories, on the operator's M3 Max, in the headless Chromium that Playwright 1.64.1 drives, with Babylon.js 9.40.0 (Apache-2.0, 2026-12-14).

| What was tried | Result | What it means for WO-050 |
| --- | --- | --- |
| Load `Military_Male_01_facial.fbx` from Microsoft Rocketbox (MIT, commit `0943055d`, SHA-256 `18e1beb5…`) with Babylon's own FBX loader | 81 bones, 15,387 triangles, 175 face shapes, five materials: body, head, helmet, equipment and knife; 0.3 seconds | A body and a face with no purchase, login or converter. The library holds 8 soldiers |
| Play its recorded movements on it by bone name | 82 tracks of the first one matched; the library holds 471 files, 229 of them the male set, with moods, gestures, laughter, shrugs, crouching in and out, starts, stops and turns | Pieces that already come with ways in and out |
| Set six faces from its muscle shapes | Neutral, angry, surprised, laughing, disgusted and a sideways look all read at a glance | Expressions are data |
| Two movements at once, legs from one and upper body from another | Works; crouched legs tilt the standing upper body back at the waist | A known issue for step 3 |
| Click the picture | Names the bone and the material: helmet on the head, vest on the spine | Parts to touch |
| A damped spring over a playing movement | The head and arm give and recover | How a touch is felt |
| Fit eight movements from Quaternius's Universal Animation Libraries 1 and 2 (CC0) | Falling, lying and getting up land on this body at once. Punch, aim, a hit to the chest and folded arms do too, once the scene is right-handed and the source's arms are turned to the soldier's resting directions first | Hits, falls, getting up, and the way to fit them |
| Babylon's stock ragdoll with Havok 1.3.14, twice | The body did not move | No physics engine in WO-050 |
| Soldiers walking at once at 2080 by 1460 with shadows | 12, 40, 100 and 160 each held a median of 16.6 or 16.7 ms a frame; processor time 2.2, 3.6, 7.5 and 11.1 ms | Room for a squad and a swarm |
| One frame at 1440 by 900 without a graphics processor | 115 ms, against 17 ms with one | The browser suites step by tick |
| Size of the page's code and textures | 0.73 MB compressed; one soldier's textures 1.0 MB at 1024 pixels and 4.5 MB at 2048, from 91 MB | WO-050's Cost |

### Three readers on GPT 6.3 Astra

Each was launched read-only as `gpt-6.3-astra` at effort max. The host printed no setting it had used, so what ran is what was asked for and not confirmed.

| Reader | Given | What it returned |
| --- | --- | --- |
| The meta critic the operator asked for, 9 minutes | Their dated words, the first pass's transcript and its commits | The plan went off course in substance as well as theme: it made the operator a spectator of answers somebody else wrote and took the line that says they author the behaviour out of the purpose. The reading was fixed at the first summary and handed to the researchers as settled; three reviews found 58 things and none questioned it. Worth keeping: the diagnosis of today's soldier, the rule that forbade life at rest, pieces with joins, body and choice kept apart |
| An independent reading, 17 minutes | Their dated words and the application, and nothing of either plan | Babylon.js in 3D now, one soldier filling the view, courses kept aside, the operator as designer of behaviour, a playable three seconds in their hands first. The best sign of a mind is a reasonable mistake: a soldier who expects the push and can be fooled |
| A critic of this pass's own draft, 9 minutes | Their dated words, the draft of WO-050 and WS-003 and the pictures of the test | Faithful with changes. The draft let the operator direct a performance more than teach a decision, nothing the soldier did cost them anything, a feint could be told from a shove too early, a test of variety could be passed by a loop, and one idea of the operator's had become a fixed destination |

The pass took all eight changes the critic asked for. The soldier has somewhere to be, so that a decision costs something. The operator teaches decisions as lessons and runs an approach again from before it began, beside its ghost. Several pieces can be saved as one. The soldier holds out a hand, and what is done with it matters. The variety test is gone, and the first playable holds the whole exchange. A battle for a base is one of two that layer 6 names. From the second reader the pass took anticipation and the feint, and left out a visible hand for the operator, since the pointer already says where they are.

### What the reviews found

Three reviews read the changed documents on Codex before the refutation: criteria on `gpt-6.3-astra`, design and consistency on `gpt-6.2-sol`, each launched at effort max. The thirteen other orders had three such reviews earlier the same day, whose findings their texts already carry, so these three read what changed since. They returned 44 findings, 28 of them distinct. All are fixed. F, D and K are the criteria, design and consistency reports.

| Finding | Keys | What was done |
| --- | --- | --- |
| The list of shipped files had to hold its own digest | F1, D1, K5 | It covers every file but itself, and the check works each digest out again |
| A saved movement could be offered where only its first piece fits | F2, D2 | It is judged whole; a case where a later piece does not fit |
| A lesson's while could be ignored | F3 | A row and a control of its own |
| Footing read the drawn pose, against WS-003 rule 6 | F4, D5 | Footing keeps the weight and the feet as its own state; a replay with springs, gaze and a gesture changed keeps its hash |
| The design rounds had lost their own criterion | F5, K6, D11 | Criterion 11, and a place for the pair in step 6 |
| Pressing a drawn part could count as another | F6 | Each of the 23 parts pressed where it is drawn |
| Work could vanish on a reload, or come back after Forget | F7 | Both are judged over the same browser storage with everything else made anew |
| A shove and a feint could be told apart before they part | F8 | The two runs are the same frame for frame up to that tick |
| Two pieces side by side could be played one after the other | F9 | Rows before and after saving, with a control |
| Again could start from the memory of now | F10, D6 | It opens with the approach, the seed and the memory of the exchange it repeats; the ghost keeps the lessons it ran with; a push follows from the acts and is not recorded |
| Links, reduced motion after an exchange, a released composition | F11, F12, F13 | A row each |
| The courses and free play could load Babylon.js too | F14, K4 | The bundle check covers the files they load |
| An untracked fixture passed | F15, K3 | The second command is back, with its control |
| No line to watch and none to try | F16 | In the Design and criterion 9 |
| WO-008 named an address nobody makes | F17, D4, K7 | It names the bare `/scene` |
| The planning cost table was the last pass's | F18, D3, K1 | Written again over this subject |
| The gate's timing and the validation table were missing here | F19, D10, K8 | Below |
| Settings of the readers stated as fact | F20, D12 | Stated as what was asked for |
| A stage still loading or failed; a press that ends outside the window; a write refused | D7, D9, D8 | A row each |
| A table broken by a blank line | D13 | Joined |
| Two gate commands stood where the lifecycle does not read | K2 | In criterion 10's first paragraph |
| The visual cases, a port and an output of its own, the exact sources | K9, K10, K11 | Steps 6 and 9, criterion 10 and the known issues |

### The line since the last pass

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Failed verifications and final reviews | Since receipt 033 of 2026-12-14 | 0 and 0; WO-049 and WO-040 each passed at the first verification and the first final review | `npm run plan -- failures` |
| Entries of `FOR-CORE.md` the five releases answered | 15 unanswered entries at v1.18.1 | 1, by v1.15.0; two more in part | The kit paths the entries name |
| Open orders read against the target at `b8e6fd0` and the kit at v1.18.1 | 13 orders | 113 corrections, carried over from the first pass and read again here, and three more for the page the app opens on | `git diff main -- docs/work-orders` |
| The target gate's time | WO-049's review gate at its reviewed tree | 842,970 ms of command time, 613,160 ms without the install; the browser suite in full 289,563 ms for 238 cases, the visual suite in full 41,313 ms; lint, test and build partly replayed from a cache | WO-049-D025 in the target's records; [which tasks replayed](../../evidence/WO-049/host-qualification.md) |
| Pending register rows | 61 at entry | 9 disposed: 5 from WO-040's close, 3 whose condition occurred, and the one on Babylon.js, given to WO-050 | `npm run plan -- followups` |

## Earlier fixes

| Fix | What it changed | Whether it held |
| --- | --- | --- |
| WO-015, the soldier scene (v0.6.0) | Twenty units, selection and a rail of tools | Held as a field, and met the operator's five-minute bar. It also fixed a soldier as a labelled disc |
| WO-036 and WO-037, walls and shooting | Routes, avoidance, shots | Held; the engine a soldier in 3D now walks on |
| WO-047, damage you can read | Floating numbers, health, a shelf of scenes | Held, 12 of 12 |
| WO-048, lives of their own | Needs, props, Camp | Held its criteria and broke on watching: Camp clumps within a minute |
| WO-049, the 2026-12-14 pass's core | Courses, a figure, a live deck | Held as built, 12 of 12. As the base it answered another question than the operator's |
| The 2026-12-14 decline of one piece in the operator's hand | Kept play at the knobs | Broke: the operator has now named one soldier as the base |
| WS-003 rule 11, hours at the knobs | The measure of a member | Broke on its wording: the operator measured time spent, and the knobs were what there was |
| Three reviews before the refutation | Findings in the text | Held for text. They cannot see a misreading they are not shown, so this pass put the operator's words to a critic first |
| The critical-path sentence that puts the study batches first, left to this pass by the last one | Nothing yet | Not done. The pass missed it until the refuter named it again, and a change now would void the receipt; the follow-up below carries it |

### Follow-ups

- **The critical-path declaration still puts the study batches first.** The third paragraph of `docs/planning/passes/critical-path-2026-09-08.md` places them at the front, while the sequence keeps them on a track of their own. The passes of 2026-12-13 and 2026-12-14 each left the sentence to the next one, and receipt 034 binds it again. Reopens when the next planning pass opens, which corrects it before its own refutation.
- **WO-018's Design, step 10 and known issues still send The Twenty's link to the scene's front page.** Its criterion 5 holds over them. Reopens when a pass next amends WO-018, or when the order is activated.

## Orders

| Order | What it does and what changed | Why it stands where it does |
| --- | --- | --- |
| WO-050 | Filed, first. The app opens on one living soldier in 3D with somewhere to be: shoved, fooled, steadied and taught | The operator lacks the base they named; it displaces WO-008 |
| WO-008 | Second. Sign-in and permissions. Brought to the kit and the released app | The last member of the purpose's critical path; WO-017 waits on it |
| WO-045 | Third. A* stepped cell by cell, and the study link | It edits scene files after WO-050 |
| WO-044 | Fourth. Every studied concept on one page | WO-035 waits on it |
| WO-035 | Fifth. The catalog's text through messages | The operator's rule on every string |
| WO-046 | Sixth. What core has at a named commit | It waits on WO-035 |
| WO-017 | Seventh. The twin beside the operator's own interventions | It waits on WO-008 |
| WO-016 | Eighth. The replay of a recorded order | It waits on WO-046 |
| WO-018 | Ninth. The toy shelf | It waits on WO-035 |
| WO-043 | Tenth. The Art of War map | It waits on WO-018 |
| WO-029, WO-030, WO-031, WO-032 | The research track, beside the road on spare Codex capacity | WS-002 |
| WO-049, WO-040 | Closed and released as `DotLn Angular v0.17.0` and `v0.17.1`; both leave the sequence | The index's history holds them |

## Declined

| What | Evidence | What reopens it |
| --- | --- | --- |
| Anything of the first pass's soldier: its page, its name, its six acts, its flat figure | It turned a reference into furniture and left the operator watching | Nothing |
| A second scene order filed now | The next layer stands on files WO-050 makes, and the operator's play picks it | WO-050 is released and played |
| Typed words in the first version | How they are read, by rules or by a model, is a choice of its own with a cost and a privacy side | The operator wants words first, or layer 2 is filed |
| A test that counts how varied the answers are | A loop of seven passes any count the draft had, and a soldier who repeats a guard that works would fail it | Play finds the soldier repeating themselves |
| A visible hand for the operator | They asked for none, and the pointer already says where they are | Play shows the soldier's answers need something to hold |
| A physics engine for falls | Two tries moved nothing | The layer where bodies pile |
| Withdrawing a road order to clear the way | Each is the operator's own and none blocks WO-050 | The operator withdraws one |

## Red tags

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/standard-pass-v1-14-0-a-camp-that-holds-2026-12-14.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## Rules recorded

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "A reference carries a shape: a film, book, game or scene the operator names passes on the shape of an experience; its setting, names, props and story are not asked for, and its mechanics, scale and order are proposals to weigh.",
    "document": "docs/operator/README.md",
    "section": "How the operator directs a session",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T17:08:24.380Z"
    },
    "captureDigest": "sha256:2bf35e291e08f74107c18c868b003c9d27232bf21d058762d811a8aeee797696"
  },
  {
    "rule": "The killer app: the soldier scene, where what stands still is made to live and soldiers think for themselves and take command as in a real-time-strategy game; a base held against a swarm is an idea the operator gave with it.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  },
  {
    "rule": "One soldier first: the base to perfect is what passes between a person and one soldier, with close to endless interactions out of body parts, expressions, animations and sequences that join and are not only generated.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  },
  {
    "rule": "Hours of play: the measure is how long the scene holds the operator, whatever they do in it.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:32:27.528Z"
    },
    "captureDigest": "sha256:c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a"
  },
  {
    "rule": "An engaging core first: World of Warcraft is the example for its animation, its immediate response and its feedback.",
    "document": "docs/operator/README.md",
    "section": "The app and its subject",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:33:14.636Z"
    },
    "captureDigest": "sha256:308a7d851b68005ec377d9f10b11227932ab1aef16270ea52bc741cb214316b1"
  },
  {
    "rule": "The purpose names the soldier scene as the app's killer app and keeps the operator as the author of its game AI.",
    "document": "docs/product/purpose.md",
    "section": "Purpose",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  },
  {
    "rule": "WS-003's outcome: living soldiers, first one the operator teaches and tries to beat, then a squad they command, then battles to set up and watch.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Outcome",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  },
  {
    "rule": "WS-003 rules 3, 4 and 6: a situation around a soldier is a demo too; a new view shows the same soldiers in the same engine; a body is drawn from the run and feeds nothing back.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  },
  {
    "rule": "WS-003 rule 10: the base is what passes between the operator and one soldier, engaging by itself, and the operator's play picks the next layer.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  },
  {
    "rule": "WS-003 rule 11: hours of play is the measure, judged by play that nobody scripted.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "a728d9f2a71e158d266ecede10d260ef7401d295470dea27b43a59e95446e440",
      "recordedAt": "2026-12-14T07:32:27.528Z"
    },
    "captureDigest": "sha256:c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a"
  },
  {
    "rule": "WS-003 rule 13: the operator makes the behaviour, so a member that adds something a soldier can do also lets the operator change it.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "797d4b82f800752ff8df5cb2bc7baaadeb71667ff5b32346eb100ec4a1c55832",
      "recordedAt": "2026-12-22T17:13:14.397Z"
    },
    "captureDigest": "sha256:51eb8095edac3f2f7bbe6cbab240eee32426ce08e7cb130f2db54423389aed8b"
  },
  {
    "rule": "WS-003 rule 14: pieces are made by hand and join, and computed motion lies over them and never stands in for them.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  },
  {
    "rule": "WS-003 rule 15: what looks usable answers, things as well as people.",
    "document": "docs/workstreams/WS-003-scene-toolbox.md",
    "section": "Rules",
    "message": {
      "sessionKey": "797d4b82f800752ff8df5cb2bc7baaadeb71667ff5b32346eb100ec4a1c55832",
      "recordedAt": "2026-12-22T17:13:14.397Z"
    },
    "captureDigest": "sha256:51eb8095edac3f2f7bbe6cbab240eee32426ce08e7cb130f2db54423389aed8b"
  },
  {
    "rule": "WS-001 design rule G2: in the scene's 3D view a soldier lives when nothing is asked of them, and under reduced motion nothing starts by itself.",
    "document": "docs/workstreams/WS-001-dotln-angular.md",
    "section": "The app and its sub-apps",
    "message": {
      "sessionKey": "38337beb19cc75b42ae1c9217e8238922ee67715d0fc51756b43ff00430ae9db",
      "recordedAt": "2026-12-22T15:24:38.449Z"
    },
    "captureDigest": "sha256:6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae"
  }
]
```

<!-- dotln-rules-recorded:end -->

The first five are the operator's directions as their record holds them. The rest are this pass's statements of what those directions change. The two that name the message of 17:13 rest on earlier words, which that message sent this pass to read: WS-003 rules 13 and 15 name their captures.

## Validation and cost

| Check | Result |
| --- | --- |
| The starter update, `chore/starter-v1-18-1` at `509a91a5` | Verified and merged as pull request #92 before either pass of the day |
| The paths WO-050 names | Each existing path was found at `b8e6fd0`, and each new one lies in a directory that exists or that an earlier step makes |
| WO-050's first control, at the target's `b8e6fd0` | Read in the released baseline of the front page, which shows a score, and in `scene.routes.ts`. The other controls plant faults in what the order builds |
| Eleven criteria | One more than ten; the order's placement says why one verification holds them |
| The three reviews | self-review: found 44; fixed 44; recorded 0. Criteria 20 in 0 h 7 min and 5,931,338 tokens, design 13 in 0 h 10 min and 2,015,596, consistency 11 in 0 h 16 min and 7,877,281 |
| The criteria review's reading of three messages | All three acted on |
| Private terms, in the branch's changed files | 0 lines to refuse and 0 to read |
| Words shared with the operator's captures | 0 runs of twelve |
| The refutation | aligned-with-findings, no hold, 37 known issues: 2 repaired, 35 answered below. 0 h 16 min and 235,694 tokens as the host counted them |
| Workers | Seven: three readers and three reviews on Codex, and the refuter. The kit's counter shows four, since the readers were launched outside it |
| This session, to 2026-12-22T18:35:15Z | 95,824,960 tokens, 94,423,180 of them read from cache; `node scripts/harness.mjs usage`, from the transcript |
| The document gate | Run on the final tree before the publish |

### Independent refutation

[Receipt 034](../refutations/2026-12-22-planning-675ceb29ec81768c-034.md) judged the fourteen open orders and the sequence at `cde181c5`. One fresh `dotln-worker` read the canonical prompt and nothing else. The prompt carries an order's objective, Cost line, criteria and non-goals, so the pass read each known issue against the whole order.

Two were plain faults. Each is repaired in its criterion and bound to the receipt with a disposition. A first repair of the link also changed the order's Design and steps, which the plan check refused, so those lines went back to the judged text; the record of dispositions keeps both. No reviewer has read the two repairs.

| Order | Known issue | Repair |
| --- | --- | --- |
| WO-018, criterion 5 | The Twenty's link on the toy shelf would open the soldier, since WO-050 gives the soldier the bare `/scene` | The link carries its scene as the query and opens The Twenty itself, and the browser case follows it there. The criterion says that it holds over the Design, which the receipt keeps as it was judged |
| WO-018, criterion 6 | Nothing said what the Tools home shows when the toys fail to load | Its other lines stay as they are, and the Toys line keeps its link and says that the counts did not load |

The other 35:

| Order | Known issue | What the pass found |
| --- | --- | --- |
| WO-050, criterion 1 | The verifier's wish to go on playing stands in for the operator's | Stands. Step 6 puts the exchange in the operator's hands before the rest is built |
| WO-050, Cost | The hours are scaled from two orders without saying what those hours held | Stands. It is an estimate and nothing is judged by it |
| WO-008, criterion 1 | A search for browser storage may find another order's file | Answered by a run: it finds nothing at `b8e6fd0`, and WO-050 writes in the scene's libraries, which it does not search |
| WO-008, criterion 5 | A hosted provider may name its claims in its own way | Stands. The operator chooses the provider, and none is chosen |
| WO-008, criterion 9 | Every receipt judges the order again | Stands. This pass changed one address in it |
| WO-008, criterion 4, and WO-029, criterion 8 | The critical-path declaration and the sequence disagree on their places | The declaration names the sequence as the record that is kept. Its sentence on the study batches is the follow-up above |
| WO-045, criterion 4, and WO-043, criterion 4 | A schema version for one new value | Stand, as the two passes before found |
| WO-045, criterion 9, and WO-029 to WO-032, criterion 5 | The Cost lines leave out images of a page that WO-044 will add | Stand as estimates. That page does not exist yet, and each order records every image it regenerates |
| WO-044, criterion 2 | The search's studied filter lists nothing until something is typed | Stands, in the register as FUP-0fb531a975308a81 |
| WO-044, criterion 1 | The files its executor reads are large and grow | Stands with its observation |
| WO-035, criteria 1, 4 and 8 | Nothing changes on screen; a missing message is a visible failure; the cost of registering is unknown | Stand. WO-018 and WO-043 are written on the text route it builds, the failure is rule 9's, and its step 12 records the cost |
| WO-046, criterion 3, twice | It reads the platform at v1.4.0; a verifier without a clone rests on the executor's run | The first is answered in the order: it stops at step 1 until a pass has moved the pin to the starter then installed. The second stands |
| WO-017, criterion 5, and WO-016, criterion 6 | Four orders treat a stored value they cannot read in four ways | Stand with their observations |
| WO-017, criteria 2 and 3 | It reads the operator's own journals; its list of variants only grows | Stand. No real record is committed or served |
| WO-016, criterion 2 | A second model of one recorded order's events | Stands with its observation |
| WO-018, criterion 3 | A verifier without the run's file rests on the executor's record | Stands, as the last pass found |
| WO-043, criteria 7 and 8 | Its reading of the app will age; seven works are entered in tables kept by hand | Stand, as the last pass found |
| WO-029 to WO-032, criterion 5 | Four batches, one after another, each with a full run of checks | Stand. They hold nothing else up, and what the first one costs says whether to join the rest |
| WO-031, criterion 7 | A page on architecture takes a paragraph from the readings | Stands with its observation |
| WO-032, criterion 5 | A browser check that its Objective does not name | Answered in the order: its step 5 carries it from WO-024's decisions |
