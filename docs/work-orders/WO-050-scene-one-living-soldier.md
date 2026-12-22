# WO-050 — The scene opens on one living soldier who feels every touch, learns what is coming and can be taught a new answer

**Repository:** dotln-angular
**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes). The order is written for the
operator's Codex capacity (WS-003 rule 9). The attended phrases on either host
and `drive: WO-050 --host codex` are admitted.
**Effort:** executor xhigh; verifier xhigh; reviewer xhigh.
**Track:** delivery
**Review ladder:** paired
**Release classification:** none; a target order records no launchpad release.
**Target release classification:** minor
**Target release notes:** reviewed
**Judged base:** `b8e6fd0498476229bbd2f842d52ea960c77b04dd`, the target's
`main` on 2026-12-22 (`DotLn Angular v0.17.1`). Every line number below was
read there.
**Cost:** adds a `soldier/` folder to `libs/shared/scene-engine`; a page, a
facade, a mapper, about four composites and a 3D stage to the scene feature;
one helper script; about 10 MB of bodies, textures, movements and sounds; and
two runtime packages, Babylon.js's core and loaders, whose test build
in the pass was 0.73 MB compressed, loaded with this page alone. About 75
files. Removes nothing. Wall-clock: 4 to 7 hours of executor work, from
WO-048's 2 h 29 min and WO-049's 2 h 56 min for about half the surface.
**Nomination provenance:** the operator's directions of 2026-12-22: the
soldier scene is the killer app and what passes between a person and one
soldier is the base to perfect (ignored capture, SHA-256
`6f05d8a487abcbc6a611472131af08820db084d6daf4ed44cb750756554afcae`), and what
they meant by the reference they gave is still things made to move and act
(`2bf35e291e08f74107c18c868b003c9d27232bf21d058762d811a8aeee797696`).
**Depends on:** WO-049 merged (hard): the scene as released, which this order
builds beside and leaves as it is.
**Workstream:** WS-003

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-049",
    "relation": "hard",
    "reason": "the scene as released in DotLn Angular v0.17.0: the engine, the course page and free play this order links to and leaves unchanged"
  }
]
<!-- dotln-dependencies:end -->

**Recommended placement:** the head of the sequence, alone: the base comes
first (WS-003 rule 10) and the order brings design rounds.
**Architecture:** [how a soldier works](../workstreams/WS-003-scene-toolbox.md#how-a-soldier-works)
and rules 4, 6 and 10 to 15 of [WS-003](../workstreams/WS-003-scene-toolbox.md#rules);
design rule G2 of [WS-001](../workstreams/WS-001-dotln-angular.md).
**Cites (read these sections):** `docs/workstreams/WS-003-scene-toolbox.md`
(whole); `docs/workstreams/WS-001-dotln-angular.md` (house rules 9, 24, 25,
28, 29, 30 and 31; design rules G1 to G6; operating rules I1 to I3);
`docs/repositories/dotln-angular.md` (§Run the app and its checks,
§Registered gate, §The soldier scene, §Publish a change);
`docs/operator/README.md` (§How the operator directs a session, §The app and
its subject); the target's `docs/dev-reference/architecture/scene.md`,
`docs/ai-reference/scene-rules.md` and `docs/ai-reference/component-rules.md`.

**Objective:** (WS-001 rule 24) the operator opens the app on one soldier,
close enough to see their eyes move. They press a shoulder, let go, shove,
stop short, and watch the soldier give, lean, step, guard too early, lose
patience, laugh. They swap a piece of the last answer, or give the soldier an
idea to live by, and do it again to see the difference. After the first
minute they are still trying things, because this soldier remembers.

**Observed gap (checked 2026-12-22 at `b8e6fd0`, `DotLn Angular v0.17.1`):**

1. A soldier has no body. A `Unit` is an id, labels, a position, a velocity,
   a heading, two speeds and a radius
   (`libs/shared/scene-engine/src/lib/types.ts:9-23`). A hit is a circle met
   (`firstContact` in `projectiles.ts`) and a number taken off
   (`healthAfterHit` in `vitals.ts`).
2. Nobody can be told apart. A character is about 18 pixels tall at 1440 by
   900, and its one motion is a sine stride
   (`libs/features/scene/src/lib/wrappers/scene-canvas/canvas-scene-renderer.ts:129`
   and `:583`).
3. The first thing on screen is a score. `/` leads to the course page, whose
   field takes no pointer at all while it shows paths
   (`…/scene-canvas/scene-canvas.ts:88-89`).
4. Being alive at rest is ruled out: "Nothing animates at rest"
   (`docs/ai-reference/scene-rules.md:126`) and "Do not animate idle
   activity" (`docs/ai-reference/component-rules.md:20`).
5. 3D never came. The operator settled on 2D first and Babylon.js later on
   2026-10-24, and `docs/dev-reference/architecture/scene.md:425-426` keeps a
   seam for it. WO-015 rejected it for its own time, and each of the five
   scene orders since lists it under its non-goals.
6. It can be done now. In a browser on the operator's machine Babylon.js
   9.40.0 drew a freely licensed soldier with 81 bones and 175 face shapes,
   ran different movements on two halves of the body, named the bone and the
   gear under the pointer, and held 60 frames a second with 160 of them
   ([readings](../planning/passes/standard-pass-v1-18-1-a-living-soldier-2026-12-22.md#readings)).

**Design:**

- **One soldier, the whole view.** `/` and the bare `/scene` open on ground,
  light, shadow and one soldier about two thirds of the view's height. The
  pointer is where the operator is. No hand is drawn, and the page has no
  story and no set. Dragging the ground turns the camera, and the wheel goes
  from the eyes to overhead. The courses answer at `/scene?course=…` and
  `/scene?roll=…`, where their links already point, and free play stays.
- **What the operator does.** They press any of twenty-three parts: helmet,
  goggles, face, neck, chest, belly, back, pouches and knife, and on each side
  shoulder, upper arm, forearm, hand, thigh, shin and boot. A tap pokes it. A held press leans on it,
  harder the further it is dragged. A quick drag shoves. An approach stopped
  short is a feint. A right-click on the ground sends the soldier there. Each
  is an act with a part, a direction, a strength, who did it and its tick.
- **What the soldier feels.** The touched part gives on the next tick, along
  the push, by a damped spring over whatever is playing, and a glancing push
  gives less. One footing rule, where the weight is against where the feet
  are, decides whether they lean, step, stumble or go down, so letting go of
  a leaning soldier tips them forward. A step or a fall moves the unit by a
  new recorded step, `unit.push`, and walls stop it.
- **What the soldier knows.** They see what is in front of them and feel what
  is not. They remember recent acts by part and approach and come to expect
  the next: after a few alike they guard early, a feint makes them guard
  against nothing, and being fooled teaches them. Alarm, anger and amusement
  move with what happens and settle with time. Left alone they find
  something to do, and sooner or later start something with the operator.
- **What an answer is made of.** A piece is a stretch of a recorded movement,
  a face or a short line of text, with the parts of the body it uses, the
  stance it needs and leaves, where it may be cut and the moment that makes
  its point. Pieces follow one another and run side by side. What fits the
  body, what is expected, what is felt and what was not used lately choose
  the answer, then the run's seed. A few answers need rare circumstances, and
  the page does not announce them.
- **The operator makes what they do.** The last answer lies open in rows:
  face, arms, body, feet, words. The operator swaps, moves, adds or removes a
  piece from those that fit, and Again plays the same touch from the moment
  before it. Keep makes that this soldier's answer to that kind of touch.
- **The operator makes how they decide.** Five ideas lie beside the soldier,
  each a change to what the choice prefers: stand your ground, guard your
  left, give as good as you get, laugh it off, don't be fooled twice. The
  operator picks one for the soldier and does the same things again, and
  Again can run their last ten acts with it and without. An idea is one entry
  of data that may name a catalog row, so that lessons from the shelf can
  join it. Ideas and kept answers are saved in the browser, listed on the
  page and taken back by Forget.
- **Where it comes from and where it lives.** The body is Microsoft
  Rocketbox's `Military_Male_01` with its face rig (MIT, commit `0943055d`),
  its army patches painted over. Movements are Rocketbox's male set and, for
  hits, falls and getting up, Quaternius's two Universal Animation Libraries
  (CC0). Sounds are Kenney's Impact Sounds (CC0): a helmet, a vest and a
  sleeve sound different, with a switch. Footing, senses, choice and pose are
  pure TypeScript in `scene-engine/src/lib/soldier/`; Babylon.js only draws.
- **What it meets, and the first pair.** The soldier is a unit of the
  released engine on a field of its own: they walk by its routes, stop at its
  walls and replay from a seed and steps (WS-003 rules 4 and 6). An act names
  who did it, so that a later soldier or enemy can be the one. The first
  design pair is the look: A the body's own cloth and skin in low sun, B the
  same body painted in a few flat tones.
- **The standing questions (WS-003 rule 12).** Cool and not hollow: weight, a
  face and being fooled, judged in criterion 1. Added to later: a part, a
  piece or an answer is one entry of data. Unplanned: any act can land in the
  middle of any other, a laugh cut by a stumble into a wall. Procedural: the
  footing, the springs and the gaze, over recorded movement. Emergent: the
  habits a soldier forms about this operator. Antifragile: criterion 6 throws
  acts at random moments. Beautiful: five small modules, one idea each.
- **Alternatives not taken.**
  - _Stay flat and draw an articulated soldier._ It differs on what can be
    touched, and from where, now and in every later layer. Reopen: the 3D
    view cannot be read at the operator's sizes.
  - _A physics engine for the body._ It differs on who decides a fall.
    Babylon's stock ragdoll on Havok moved this body in neither of the pass's
    two tries, and one footing rule replays the same everywhere. Reopen: the
    layer in which bodies pile up.
  - _A stylised free body._ It differs on the face: none was found with
    controls for one. Reopen: the operator picks the painted look and wants
    another body under it.
  - _Babylon's own animation player for the pieces._ It differs on who owns
    the pose: the footing must read it and the joins must be held in a test
    without a browser. Reopen: the pose costs more than a frame allows.
- The grounds for returning this order and the scope of re-verification are
  in [how work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Start. Integrate the target's `main`, check that the start contains
   `b8e6fd0498476229bbd2f842d52ea960c77b04dd` and record the start commit in
   the first decision. Keep the output of `npx nx test scene-engine` and what
   `/` shows in the served build: the controls at the base.
2. The files. `tools/scripts/prepare-soldier.mjs` (new, a helper with its row
   in `docs/dev-reference/workspace/scripts.md`) reads the pinned sources and
   writes the body, the textures and one compact file of movements to
   `apps/dotln/public/scene/soldier/` with `origins.json`, which
   `tools/scripts/check-scene-fixtures.mjs` learns to hold; the licences of
   both packages and the three sources enter `THIRD-PARTY-NOTICES.md`.
   Check: criterion 10, row 5.
3. `libs/shared/scene-engine/src/lib/soldier/pose.ts` and `pieces.ts` (new):
   sample a movement, mix pieces by body part, blend a join, lay the springs,
   the gaze and planted feet over it. Check: criterion 6, rows 4 and 5.
4. `…/soldier/footing.ts` (new), and `unit.push` in `interpreter.ts` beside
   the field steps. Check: criteria 2 and 3.
5. The first playable. `libs/features/scene/src/lib/wrappers/soldier-stage/`
   and `containers/soldier-page/` (new), and in `scene.routes.ts` the bare path
   for it, with the course page matched by its own two parameters: one shoulder that can be pressed, held, let go and
   shoved. Tune those three seconds until they feel good, open them in a
   visible browser that stays open for the rest of the order, tell the
   operator in one line that they can play, and go on without waiting. What
   they say while playing is direction for this order.
6. `…/soldier/senses.ts` and `answers.ts` (new): what is seen, remembered,
   expected and felt, and the choice. Check: criteria 4 and 5.
7. The pieces and the answers as data under schemas in
   `libs/features/scene/src/lib/soldier/`, with their sounds and lines, until
   criteria 4 to 6 hold and the executor would play it unasked.
8. `facades/soldier.facade.ts`, `mappers/soldier-mapper.ts` and the
   composites (new): the last answer open in rows, the ideas, Again, Keep and
   Forget. Check: criterion 7.
9. Words, keyboard, reduced motion, no 3D and the two links;
   `apps/dotln-e2e/src/scene-soldier.spec.ts` (new) and its baselines, each
   image read before it is kept; the released cases that open the bare address
   (`scene.spec.ts:96`, and those of `scene-courses.spec.ts` through its
   `open`), which now name a course; the stage in `tools/scripts/check-bundle.mjs`. Check:
   criterion 9.
10. Write-backs: `scene.md` gains a section, The soldier; `scene-rules.md`
    changes the rule that opens "Nothing animates at rest" and
    `component-rules.md` its G2, both to say that a soldier in the 3D view
    lives at rest and under reduced motion waits; the scene rule on where a
    `<canvas>` may stand admits the soldier's stage; the root `README.md`
    changes its Scene row. Then the Evidence gate and the handoff.

**Acceptance criteria (all required)**

1. The operator's session can be performed as the Objective states (WS-001
   rule 24). Supported input: the served production build at about 2080 by
   1460 and at 3840 by 1620, every row at both, in a browser with a graphics
   processor. Command: the verifier's own session, whose dated steps and
   screenshots' names, at 360, 768, 1440 and the two full sizes, it files in
   `docs/evidence/WO-050/walkthrough.md` under a `## Walkthrough` heading
   after the executor's record, and names in the verification's row for this
   criterion.

   | Given (one step) | Then (what is seen) |
   | --- | --- |
   | the app's address opened | one soldier fills the view and looks at the pointer |
   | nothing done for two minutes | they do several different things, and at some point start something with whoever is there |
   | a tap on the helmet, the vest, a shoulder, a hand and a boot | each gives where it was touched, sounds like what it is and is answered |
   | a shoulder pressed, held, then let go | they lean into it, and tip forward when it goes |
   | the same shove four times, then an approach stopped short | they get ready sooner, and guard against nothing |
   | a hard shove | they go down and get up by themselves |
   | a piece of the last answer swapped, then Again | the same touch is answered the new way |
   | that answer kept, the page loaded again, the touch made by hand | it is still answered the new way |
   | an idea picked for the soldier, then the same shoves | they behave differently, in the way the idea says |
   | a right-click on the ground beyond a wall | they walk round the wall to it |

   Then the verifier plays for ten minutes with no list. Met only when every
   row was seen at both sizes and the walkthrough says in the verifier's own
   words what they kept trying, what surprised them and when they would have
   stopped. Rule 28 applies: a soldier who reads as a puppet with buttons,
   floats, slides or answers late fails here, and so does a UI issue at
   either size (rule 29).

   Control: the base, where row 1 fails: `/` opens on a score.

2. A touch moves what was touched, at once, the way it was pushed. Supported
   input: an act on each of the twenty-three parts of the shipped soldier,
   standing and calm. Command: `npx nx test scene-engine -t "soldier touch"`.

   | Given (one act) | Then (one observable) |
   | --- | --- |
   | a tap on a part | on the next tick its bone has moved, further than any bone outside its chain |
   | the same tap from the other side | it moves the other way |
   | the same tap at a glancing angle | it moves less |
   | the same tap, stronger | it moves more |

   Control: with the springs' push set to nothing, row 1 fails for every part.

3. One footing rule decides how a push ends. Supported input: acts on the
   shipped soldier, standing, at the strengths the spec names. Command:
   `npx nx test scene-engine -t "soldier footing"`.

   | Given (one act or two) | Then (one observable) |
   | --- | --- |
   | a light press held on a shoulder | the weight leans into it and neither foot moves |
   | that press let go once they lean | a foot steps toward where the press came from |
   | a shove the feet cannot hold | a foot steps the way they were pushed |
   | a second shove before that foot is down | they stumble: more than one step before standing |
   | a hard shove | they go down, lie, and stand again |
   | a hard shove toward a wall close behind | the unit stops at the wall |

   Control: with the rule made to answer that the feet always hold, rows 2 to
   5 fail.

4. The soldier learns what is coming and can be fooled. Supported input: the
   shipped answers, and approaches seen from the front except where a row
   says otherwise. Command: `npx nx test scene-engine -t "soldier expects"`.

   | Given (what went before; the approach) | Then (one observable) |
   | --- | --- |
   | nothing; to a shoulder | no guard before the touch |
   | three pushes on it, each after such an approach; the same again | a guard begins before the touch |
   | the same three; one that stops short | a guard begins, and the piece after it is one marked as fooled |
   | three that stopped short; the same again | no guard before the touch |
   | three pushes on it; one from behind | no guard before the touch, and a stronger start than from the front |
   | three pushes, then the long quiet the spec names; the same again | no guard before the touch |

   Control: with the memory emptied after every act, rows 2 and 3 fail.

5. The same act keeps being answered differently. Supported input: the
   shipped pieces and answers, and one shove to the chest made twenty-four
   times, each once they stand again, under each of the three seeds the spec
   names. What is compared is the movement and the face, never a piece's
   name. Command: `npx nx test scene-engine -t "soldier variety"`.

   | Given (the answers of one seed) | Then (one observable) |
   | --- | --- |
   | each two in a row | they differ |
   | all twenty-four in order | they repeat with no period of six or fewer |
   | the first six beside the last six | the pieces used most are not the same |

   Control: with the chest's answers cut to three used in turn, row 2 fails.

6. Whatever is done, whenever it is done, is answered, and nothing breaks.
   Supported input: for rows 1 to 3, acts drawn from the three seeds the spec
   names over ten thousand ticks each, while standing, walking, falling and
   lying; for rows 4 and 5, every piece of the shipped library. Command:
   `npx nx test scene-engine -t "soldier unbroken"`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | any act | the touched part answers on the next tick |
   | any two ticks in a row | no bone turns further than the bound the spec takes from the fastest turn inside the shipped movements |
   | the last act, then quiet | the soldier stands |
   | any piece, then any that fits it | row 2 holds across the join |
   | any piece | it can be reached from standing and leads back to it |

   Control: with the length of every blend set to nothing, row 4 fails; and
   with one piece's stance on leaving misnamed, row 5 or row 4 fails and names
   it.

7. What the operator makes is the soldier's from then on. Supported input:
   the page's facade over the shipped library and a store of its own, and for
   the last five rows the ten acts the spec names, under one seed.
   Command: `npx nx test scene -t "soldier taught"`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a piece of the last answer swapped, then Again | the same touch, from the moment before it, plays the new piece |
   | a place in a row opened | only pieces that fit there are offered |
   | Keep, then the same kind of touch | the kept answer plays |
   | the page made anew over the same store | the kept answer plays |
   | Forget, then the same kind of touch | the soldier chooses as before |
   | a stored answer that names a piece the library lacks | it is passed over, reported and left in the store |
   | stand your ground, then the ten acts | fewer steps than the same ten without it |
   | guard your left, then the ten acts | more early guards on the left than without it |
   | give as good as you get, then the ten acts | more pieces marked as a return than without it |
   | laugh it off, then the ten acts | more pieces marked as amused than without it |
   | don't be fooled twice, then the ten acts | the first early guard comes after fewer like acts than without it |

   Control: with Keep made to store nothing, rows 3 and 4 fail; with an
   idea's change to the choice set to nothing, its row fails.

8. The soldier is a unit of the same engine, and a session replays. Supported
   input: one recorded session of acts, sends and a wall, with its seed.
   Command: `npx nx test scene-engine -t "soldier world"`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a send to the far side of a wall | the unit follows the route the engine finds, and stops there |
   | the session replayed from its seed and steps | the same hash at every sampled tick and the same pieces in order |
   | the session replayed with the drawing left out | the same hash at every sampled tick |

   Control: with one act moved by one tick, row 2 fails.

9. The page holds at every size, by keyboard and in words. Supported input:
   the served build at the browser suites' sizes. Command:
   `npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e` and
   `npm run i18n:check`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `/`, then the bare `/scene` | each opens the soldier's page, with a link to the course last open and one to free play |
   | the page at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620 | no sideways scroll, and the whole soldier in view on arrival |
   | the keyboard alone | every act on every part, a send, the rows of the last answer, the ideas, Again, Keep and Forget are reached and worked |
   | an act and its answer | the page says in words what was done, where, what the soldier did and what they seem to feel |
   | reduced motion | nothing moves until something is done, and an answer plays to its end |
   | a browser with no 3D | the page says so and leads to free play |
   | the page with an answer open | axe finds nothing at the board spec's threshold |

   Control: with the stage given a fixed width wider than 360 pixels, row 2
   fails at 360.

10. The gates pass, what was released is as it was, and the records are there.
    Supported input: the candidate tree. Command: the ones the rows name, with
    `F` for `libs/features/scene/src/testing/fixtures`.

    | Given (one command or file) | Then (one observable) |
    | --- | --- |
    | `node scripts/target-gate.mjs WO-050 --review` | a passing row for every declared command, with no tracked byte changed |
    | `git diff <base> -- package.json` | inside `dependencies`, `@babylonjs/core` and `@babylonjs/loaders` are the only lines added, and none is removed |
    | `npm run check:bundle` | the soldier's stage and Babylon.js are outside the initial bundle, by a case this order adds to it |
    | `git diff --exit-code <base> -- F` | prints nothing |
    | `npm run check:fixtures` | every file under `apps/dotln/public/scene/soldier/` has its source, version, licence and digest in `origins.json`, and each piece and answer names only what exists |
    | `docs/evidence/WO-050/design/comparisons.md` | the first pair and every later one, with what the operator picked, or how the rounds stood at handoff (WS-003 rule 8) |

    Control: with a file added to the soldier's folder and left out of
    `origins.json`, row 5 fails and names it; with the stage imported by the
    shell, row 3 fails.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run typecheck:e2e`,
`npm run lint:fixtures`, `npm run lint:components`, `npm run check:fixtures`,
`npm run i18n:check`, `npm run test:tooling`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad order
worktree `npm run test:docs`; then the target gate plain and review once each.

**Evidence gate:** the gate rows; `docs/evidence/WO-050/README.md`;
`walkthrough.md` and its screenshots; `controls.json`, with both arms of each
control; the design rounds' record under `design/`; and `perf.md`, one
production frame sample at about 2080 by 1460 while the soldier is shoved.

**Write-back duty:** in the target, the documents of step 10. In the
launchpad, at final review: WS-003's What exists, member table and delivery
states; the profile's scene map and area table; and WS-001's table of what
each order puts on screen.

**Known issues and carry-ins:**

- Criterion 1 is the verifier's: the executor records it unmet for the
  verifier in its handoff record, with the reason in the entry's `evidence`.
- The verifier opens the draft itself, by the profile's route: it writes
  `docs/evidence/WO-050/draft-body.md`, whose opening heading is
  `# :sparkles: Open the scene on a living soldier`, and runs
  `node scripts/worktree.mjs publish WO-050`.
- Seen in the pass's test. The Quaternius movements fit this body once the
  scene is right-handed, so that neither skeleton is mirrored, and the
  source's collarbones, upper arms and forearms are turned to the soldier's
  resting directions before the fit (step 2). Crouched legs under another
  movement's upper body tilt it back at the waist unless the spine takes its
  lean from the hips' movement (step 3).
- The browser suites draw 3D without a graphics processor: 115 ms a frame at
  1440 by 900 against 17 ms with one. Specs step by tick, never by the clock,
  and the suites use the stage's lowest setting.
- It takes the register's row on a Babylon.js painter (FUP-b7e52566cc93f953)
  for this page. Free play in 3D is the workstream's next use of it.

**Operator-review assumptions:**

- The app opens on the soldier, and the courses and free play are one link
  away. Reopens when the operator wants another front page.
- What passes between the operator and the soldier is physical first: touch,
  shove, feint, send. Talking to them in typed words is the layer after it.
  Reopens when the operator wants words in the first version.

**Non-goals:** each is a planned item of WS-003. Typed words, a voice, names
and other temperaments; a second soldier; weapons, enemies and wounds that
last; free play, courses, the Twenty or Camp in 3D, all of which draw as they
did; bodies that fall by a physics engine; a general animation editor. Also
left alone: any released pin, schema or stored shape; the catalog's rows and
the rail; the operator's further subject, which they keep for a planning
session of its own.
