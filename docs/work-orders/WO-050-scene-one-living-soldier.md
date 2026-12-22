# WO-050 — The scene opens on one living soldier who has somewhere to be, comes to expect the operator, and can be taught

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
facade, a mapper, about five composites and a 3D stage to the scene feature;
one helper script; about 10 MB of bodies, textures, movements and sounds; and
two runtime packages, Babylon.js's core and loaders, whose test build in the
pass was 0.73 MB compressed, loaded with this page alone. About 80 files.
Removes nothing. Wall-clock: 5 to 8 hours of executor work, from WO-048's
2 h 29 min and WO-049's 2 h 56 min for less than half the surface.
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
first (WS-003 rule 10) and the order brings design rounds. It has eleven
criteria. One verification holds them, since the eleventh is the record of
the rounds, settled by reading two files and running the commands they name.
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

**Objective:** (WS-001 rule 24) the operator opens the app on one soldier
walking a beat, close enough to read their face. They shove, lean, let go and
feint, and the soldier braces, walks on, stumbles, is fooled and remembers.
They teach the soldier when to brace, run the same approach again beside its
ghost, and try to beat their own lesson. After the first minute they are
still at it, because every lesson has a hole in it.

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

- **One soldier, with somewhere to be.** `/` and the bare `/scene` open on
  ground, light and one soldier who fills the view's height, face lit, walking
  between two marks, and the view stays with them. One line says what to
  watch and one what to try. The operator moves the marks, draws a wall,
  turns the camera by dragging the ground and wheels from the eyes to
  overhead. The pointer is where the operator is: no hand is drawn, and there
  is no story and no set. The courses answer at `/scene?course=…` and `/scene?roll=…`,
  where their links already point, and free play stays.
- **What the operator does.** They press any of twenty-three parts: helmet,
  goggles, face, neck, chest, belly, back, pouches and knife, and on each side
  shoulder, upper arm, forearm, hand, thigh, shin and boot. A tap pokes it, a
  held press leans on it, a quick drag shoves. A press is the soldier's from
  its start to its release, wherever the pointer goes, and the keyboard makes
  the same acts. Coming near is an act too,
  recorded as it happens with its path and speed, so that a shove and a feint
  that begin alike cannot be told apart until they part.
- **What a push does.** The body gives where it is touched on the next tick,
  along the push, by a damped spring over whatever is playing, and a glancing
  push gives less. One footing rule, where the weight is against where the
  feet are, decides whether they hold, lean, step, stumble or go down. It
  keeps the weight and the two feet as its own state and reads a decision and
  a stance, never a drawn limb. A step
  or a fall moves the unit through the engine's own stop at walls. It follows
  from the recorded acts each time they are replayed and is not recorded
  itself.
- **What the soldier decides.** Seeing the operator come, or feeling a touch,
  they walk on, brace, turn into it, step aside or stop and face it. Each pays
  and costs by the footing rule: a brace holds a shove and loses a stride,
  walking on beats a feint and risks a stumble. The choice rests on what they
  expect, from what they remember of approaches like this one, and on trust,
  alarm, anger and amusement, which move with what happens and settle.
- **What the soldier wants.** To reach the next mark, and sometimes something
  from the operator. After a stumble they may hold out a hand. Pressed and
  held, it steadies them; left, they manage alone; let go halfway, they go
  down. What was done with it moves their trust, and trust moves what they
  expect next. Left alone they find something to do, and sooner or later
  start something themselves.
- **How it shows.** A piece is a stretch of a recorded movement, a face or a
  short line of text, with the parts of the body it uses, the stance it needs
  and leaves, where it may be cut and the moment that makes its point. Pieces
  follow one another and run side by side. A decision is played by those that
  fit the body and the feeling, and the run's seed picks among equals. A few
  need rare circumstances, and the page does not announce them.
- **The operator teaches the decision.** The last exchange lies open and says
  what the soldier saw, expected and chose, and why. A lesson is when, while
  and do: when I come fast from the left, while walking, step aside. Lessons
  stand in an order and the first that applies decides. Again runs the same
  approach from before it began, with the same memory, beside a faint ghost
  of the run before, so that the place where the two part can be seen. The
  ghost keeps the lessons and pieces it ran with, and a change reaches the
  new run alone. A set of lessons can be named and given again.
- **The operator makes the performance.** Under it the answer lies in rows:
  face, arms, body, feet, words. Pieces are swapped, moved in time, added or
  removed, from those that fit. Several can be saved under one name, and are
  from then on one piece like any other, to be joined to other endings.
  Lessons, sets and saved pieces are kept in the browser, listed, and taken
  back by Forget.
- **Where it comes from and where it lives.** The body is Microsoft
  Rocketbox's `Military_Male_01` with its face rig (MIT, commit `0943055d`),
  its army patches painted over. Movements are Rocketbox's male set and, for
  hits, falls and getting up, Quaternius's two Universal Animation Libraries
  (CC0). Sounds are Kenney's Impact Sounds (CC0): a helmet, a vest and a
  sleeve sound different, with a switch. Footing, senses, choice and pose are
  pure TypeScript in `scene-engine/src/lib/soldier/`; Babylon.js only draws.
- **What it meets, and the first pair.** The soldier is a unit of the
  released engine on a field of its own: they walk by its routes, stop at its
  walls, replay from a seed and steps, and Again draws two futures from one
  start as free play's comparison does (WS-003 rules 4 and 6). Of rule 2's
  routes it takes richer ways of acting, actors with more to them and more of
  a run made visible. An act names who did it, so that a later soldier or enemy can be the one. The first
  design pair is the look, judged in one shove and one feint: A the body's
  own cloth and skin in low sun, B the same body in a few flat tones.
- **The standing questions (WS-003 rule 12).** Cool and not hollow: weight, a
  face, being fooled, and a lesson to beat, judged in criterion 1. Added to
  later: a part, a piece, a decision or a lesson is one entry of data.
  Unplanned: any act can land in the middle of any other, near a wall or on
  one foot. Procedural: footing, springs and gaze, over recorded movement.
  Emergent: habits a soldier forms, and what a lesson does where nobody meant
  it to. Antifragile: criterion 5 throws acts at random moments. Beautiful:
  small modules, one idea each.
- **Alternatives not taken.**
  - _A soldier who only reacts._ It differs on what a decision costs. With
    nowhere to be, no answer is better than another, and there is nothing to
    teach but gestures. Reopen: play shows the walk gets in the way.
  - _Stay flat and draw an articulated soldier._ It differs on what can be
    touched, and from where, now and in every later layer. Reopen: the 3D
    view cannot be read at the operator's sizes.
  - _A physics engine for the body._ It differs on who decides a fall.
    Babylon's stock ragdoll on Havok moved this body in neither of the pass's
    two tries, and one footing rule replays the same everywhere. Reopen: the
    layer in which bodies pile up.
  - _Babylon's own animation player for the pieces._ It differs on who owns
    the pose: planted feet and the joins must be held in a test without a
    browser. Reopen: the pose costs more than a frame allows.
- The grounds for returning this order and the scope of re-verification are
  in [how work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Start. Integrate the target's `main`, check that the start contains
   `b8e6fd0498476229bbd2f842d52ea960c77b04dd` and record the start commit in
   the first decision. Keep the output of `npx nx test scene-engine` and what
   `/` shows in the served build: the controls at the base. Keep one
   composition saved by the released free play with its sampled hashes.
2. The files. `tools/scripts/prepare-soldier.mjs` (new, a helper with its row
   in `docs/dev-reference/workspace/scripts.md`) reads the pinned sources and
   writes the body, the textures and one compact file of movements to
   `apps/dotln/public/scene/soldier/` with `origins.json`, which
   `tools/scripts/check-scene-fixtures.mjs` learns to hold; the licences of
   both packages and the three sources enter `THIRD-PARTY-NOTICES.md`. Check:
   criterion 10, row 6.
3. `libs/shared/scene-engine/src/lib/soldier/pose.ts` and `pieces.ts` (new):
   sample a movement, mix pieces by body part, blend a join, lay the springs,
   the gaze and planted feet over it. Check: criterion 5, rows 4 and 5.
4. `…/soldier/footing.ts` (new), and in `simulation.ts` one new function that
   moves a unit by a push through the stop at geometry. Check: criterion 2.
5. `…/soldier/senses.ts`, `decisions.ts` and `session.ts` (new): the approach
   as it happens, a session as a stored shape of its own with a version (the
   seed, the acts at their ticks, the lessons and pieces in force), memory,
   expectation, the five decisions and lessons, for one shoulder first. Check:
   criterion 3, and criterion 6, rows 1 to 5.
6. The first playable. `libs/features/scene/src/lib/wrappers/soldier-stage/`
   and `containers/soldier-page/` (new), and in `scene.routes.ts` the bare
   path for it, loaded with its stage only when it opens, with the course page
   matched by its own two parameters: the walk, one shoulder to shove or feint
   at, brace or walk on, one lesson, and Again with its ghost. Tune that
   exchange until it feels good. Open it, on a port and from an output
   directory of its own, in a visible browser that stays open for the rest of
   the order, tell the operator in one line that they can play, and go on
   without waiting: what they say while playing is direction for this order.
   The executor plays ten minutes too and records the first experiment it made
   up. If neither finds one, it changes the exchange before it goes on to step
   7. The second look is built on the same light and camera, and the pair is
   put to the operator with this exchange; WS-003 rule 8 says which ships and
   rule 25 of WS-001 when the other leaves the code.
7. The breadth: every part, the decisions' pieces, the faces, the hand held
   out, the sounds and the lines, as data under schemas in
   `libs/features/scene/src/lib/soldier/`. Check: criteria 4 and 5.
8. `facades/soldier.facade.ts`, `mappers/soldier-mapper.ts` and the composites
   (new): the last exchange open, its lessons and its pieces, Again, sets,
   saved pieces and Forget, kept through the house's `withPersistedState`
   under a versioned key of their own. Check: criteria 6 and 7.
9. Words, keyboard, reduced motion, no 3D, a stage still loading or failed,
   and the two links, which stand before the stage is asked for;
   `apps/dotln-e2e/src/scene-soldier.spec.ts` (new), its cases in
   `scene.visual.spec.ts` with images named `scene-soldier-*`, each read
   before it is kept; the released cases that open the bare address
   (`scene.spec.ts:96`, those of `scene-courses.spec.ts` through its `open`,
   and any visual case that does), which now name a course; the stage in
   `tools/scripts/check-bundle.mjs`. Check: criterion 9.
10. Write-backs: `scene.md` gains a section, The soldier; `scene-rules.md`
    changes the rule that opens "Nothing animates at rest" and
    `component-rules.md` its G2, both to say that a soldier in the 3D view
    lives when nothing is asked of them and under reduced motion waits; the
    scene rule on where a `<canvas>` may stand admits the soldier's stage; the
    root `README.md` changes its Scene row. Then the Evidence gate and the
    handoff.

**Acceptance criteria (all required)**

1. The operator's session can be performed as the Objective states (WS-001
   rule 24). Supported input: the served production build at about 2080 by
   1460 and at 3840 by 1620, every row at both, in a browser with a graphics
   processor. Command: the verifier's own session, which opens with ten
   minutes of play and no list and then takes the rows. It files the dated
   steps and the screenshots' names, at 360, 768, 1440 and the two full
   sizes, in `docs/evidence/WO-050/walkthrough.md` under a `## Walkthrough`
   heading after the executor's record, and names that file in the
   verification's row for this criterion.

   | Given (one step) | Then (what is seen) |
   | --- | --- |
   | the app's address opened | one soldier fills the view, walking between two marks, and looks at the pointer when it comes near |
   | a shoulder shoved as they walk, harder each time | they give, step, stumble, and at last go down and get up |
   | a standing soldier's shoulder pressed, held, then let go | they lean into it, and tip forward when it goes |
   | the same fast approach, three times with a shove and once stopped short | on the fourth they brace before anything lands, against nothing, and lose a stride |
   | five exchanges with the page's words hidden | what was touched, whether they saw it coming and when they knew they were fooled can be told from the body and the face, and the words then agree |
   | the hand they hold out after a stumble: held, left, and let go halfway | they steady, manage alone, and go down, and the next approach is met accordingly |
   | a lesson on when to brace, then Again | the run parts from its ghost at the decision, and the walk goes otherwise |
   | an approach of the verifier's own that beats that lesson | it is found |
   | three pieces saved as one and joined to another answer | they play there as one movement |
   | two minutes left alone | they do several different things, and at some point start something |

   Met only when every row was seen at both sizes and the walkthrough says in
   the verifier's own words which experiment they made up first, whether they
   wanted another go and when they would have stopped. Rule 28 applies: a
   soldier who reads as a puppet with buttons, floats, slides or answers late
   fails here, and so does a UI issue at either size (rule 29).

   Control: the base, where row 1 fails: `/` opens on a score.

2. A push does to the body what its place, direction and strength say, and
   what the feet can bear. Supported input: acts on the shipped soldier at
   calm, at the strengths the spec names. Command:
   `npx nx test scene-engine -t "soldier footing"`.

   | Given (one act, or two) | Then (one observable) |
   | --- | --- |
   | a tap on each of the twenty-three parts, standing | on the next tick the body gives there, along the push: the part, or the joint above it where the ground holds the part |
   | the same tap from the other side | it gives the other way |
   | the same tap at a glancing angle | it gives less |
   | a light press held on a standing shoulder | the weight leans into it and neither foot moves |
   | that press let go once they lean | a foot steps toward where the press came from |
   | the shove the spec names, on one who walks on | they step or stumble |
   | the same shove, on one who has braced | both feet hold, and the next mark is reached later than without the brace |
   | a hard shove | they go down, lie, and stand again |
   | a hard shove toward a wall close behind | the unit stops at the wall |

   Control: with the springs' push set to nothing, row 1 fails for every
   part; with the rule made to answer that the feet always hold, rows 5, 6
   and 8 fail.

3. The soldier decides on what they have come to expect, and can be fooled.
   Supported input: one recorded approach to a shoulder of a walking soldier,
   seen from the front except where a row says otherwise, under the shipped
   decisions and no lesson. Command:
   `npx nx test scene-engine -t "soldier expects"`.

   | Given (what went before; the approach) | Then (one observable) |
   | --- | --- |
   | nothing; it ends in a shove | no brace before the touch |
   | three alike that ended in a shove; the same again | a brace begins before the tick at which the approach of the next row parts from this one |
   | the same three; one alike up to that tick, which then stops short | up to that tick, the same frames, face and decision as in the row above |
   | that brace, met by nothing | a stride is lost, and the piece after it is one marked as fooled |
   | three that stopped short; one that ends in a shove | no brace before the touch |
   | three that ended in a shove; one from behind | no brace before the touch, and a stronger start than from the front |
   | three that ended in a shove, then the long quiet the spec names; the same again | no brace before the touch |

   Control: with the memory emptied after every act, rows 2 and 3 fail.

4. What was done with the hand they hold out changes what they do next.
   Supported input: a stumble that leaves them off balance, then the hand,
   then one recorded approach and shove, under one seed. Command:
   `npx nx test scene-engine -t "soldier remembers"`.

   | Given (what was done with it; what comes next) | Then (one observable) |
   | --- | --- |
   | nothing yet | a hand is held out, unasked |
   | pressed and held | they stand |
   | left alone | they stand by themselves |
   | let go halfway | they go down |
   | pressed and held; the approach | a brace begins later than after a hand left alone |
   | let go halfway; the approach | a brace begins sooner than after a hand left alone |
   | let go halfway; another stumble | no hand is held out |
   | any of the three, then memory and trust made new; the approach | it is met as if nothing had gone before |

   Control: with trust held still, rows 5 to 7 fail.

5. Whatever is done, whenever it is done, is answered, and nothing breaks.
   Supported input: for rows 1 to 3, acts drawn from the three seeds the spec
   names over ten thousand ticks each, while standing, walking, falling and
   lying; for rows 4 and 5, every piece of the shipped library. Command:
   `npx nx test scene-engine -t "soldier unbroken"`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | any touch | the body answers it on the next tick |
   | any two ticks in a row | no bone turns further than the bound the spec takes from the fastest turn inside the shipped movements |
   | the last act, then quiet | the soldier stands and goes back to the walk |
   | any piece, then any that fits it | row 2 holds across the join |
   | any piece | it can be reached from standing and leads back to it |

   Control: with the length of every blend set to nothing, row 4 fails; with
   one piece's stance on leaving misnamed, row 4 or row 5 fails and names it.

6. A lesson the operator gives decides where it applies and nowhere else.
   Supported input: lessons made of the whens, whiles and dos the library
   lists, on one recorded approach. Command:
   `npx nx test scene-engine -t "soldier lesson"`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a lesson whose when and while hold | the soldier does what it says |
   | the same lesson where its when does not hold | they decide as they would without it |
   | the same lesson where its when holds and its while does not | the next lesson that applies decides, or they do as they would without it |
   | two lessons that both hold | the first in their order decides |
   | one approach, one memory and one seed, with a lesson and without | the two runs are the same, tick for tick, up to the decision and differ after it |
   | a lesson to brace, against an approach that stops short | the next mark is reached later than without the lesson |
   | a lesson to walk on, against one that ends in a shove | a stumble that a brace would have held |
   | a named set given to a soldier with no lessons | its lessons decide |

   Control: with a lesson read only after the soldier has chosen, rows 1, 4
   and 8 fail; with the while of a lesson ignored, row 3 fails.

7. What the operator makes out of pieces is a piece, and stays. Supported
   input: the page's facade over the shipped library and a store of its own over
   a browser storage of its own, with the draw among equals fixed. Command:
   `npx nx test scene -t "soldier made"`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | Again, with nothing changed | the same frames as the exchange it repeats |
   | a lesson added after the exchange, then Again | the run opens with the approach, the seed and the memory that exchange opened with, and parts from its ghost at the decision |
   | a piece of the last answer swapped, then Again | the same approach, from before it began, plays the new piece |
   | a place in a row opened | only pieces that fit there are offered |
   | a glance moved earlier against a gesture | it starts that much earlier, and the gesture starts when it did |
   | a glance and a gesture laid side by side | in one frame each has moved as it does alone |
   | the two saved under one name, with a third after them | in one frame each moves as it did before saving |
   | a saved piece, where its parts are free for its whole length and its first and last stance join | it is offered |
   | a saved piece, where its first member fits and a later one does not | it is not offered |
   | the saved piece joined to each of two endings | it plays the same both times, and each ending follows |
   | the saved piece, with a shove halfway through | the shove is answered on the next tick, and the soldier stands again |
   | the page and its store made anew over the same browser storage | the lessons, the sets and the saved pieces are there, and a saved piece plays |
   | Forget, then both made anew | the soldier is as shipped |
   | a stored entry that names a piece the library lacks, then both made anew | it is passed over, reported and left in the storage |
   | a write the storage refuses | play goes on, and the page says the work is not saved |

   Control: with saving kept in memory alone, row 12 fails; with Again begun
   from the memory of now, rows 1 and 2 fail; with two pieces side by side
   played one after the other, rows 6 and 7 fail.

8. The soldier is a unit of the same engine, and a session replays. Supported
   input: one recorded session of approaches, acts, a moved mark, a wall and
   a lesson, with its seed. Command:
   `npx nx test scene-engine -t "soldier world"`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a mark moved to the far side of a wall | the unit follows the route the engine finds, and reaches it |
   | the session replayed from its seed and steps | the same hash at every sampled tick, and the same decisions and pieces in order |
   | the session replayed with the drawing left out | the same hash at every sampled tick |
   | the session replayed with every spring and gaze left out, and with a gesture swapped for another of its stance | the same hash and the same decisions |
   | the composition step 1 kept from the released free play | it replays to the hashes kept with it |

   Control: with one act moved by one tick, row 2 fails; with the footing made
   to read a drawn arm, row 4 fails.

9. The page holds at every size, by keyboard and in words. Supported input:
   the served build at the browser suites' sizes. Command:
   `npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e` and
   `npm run i18n:check`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `/`, then the bare `/scene` | each opens the soldier's page, with its line to watch, its line to try, a link to the course last open and one to free play |
   | the page at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620 | no sideways scroll, and the whole soldier in view on arrival |
   | each of the twenty-three parts pressed where it is drawn, from the front or, where it is hidden, with the view turned | the page names that part and that side |
   | the courses' link after a course other than the first, then after a rolled one, then in a fresh browser | that course, that ground, and the first course |
   | free play's link, then the menu's Scene | The Twenty, then the soldier, with no reload |
   | the keyboard alone | every act on every part, a feint, the marks, the last exchange with its lessons and pieces, Again, saving and Forget are reached and worked |
   | an exchange | the page says in words what was done and where, what the soldier expected, chose and did, and why |
   | reduced motion | nothing moves until something is done or a step is asked, an exchange plays to its end, and the run stands again after it |
   | a browser with no 3D | the page says so and leads to free play |
   | the stage's files held back, then one of them refused | both links work all the while, and the page says it is loading, then that it failed, with a retry |
   | a shoulder pressed, dragged over the ground and out of the window, and let go there | the lean ends at the release, and the view has not turned |
   | the page with an exchange open | axe finds nothing at the board spec's threshold |

   Control: with the stage given a fixed width wider than 360 pixels, row 2
   fails at 360; with the goggles read as the face, row 3 fails; with the
   clock left running after an exchange, the row on reduced motion fails.

10. The gates pass, what was released is as it was, and every shipped file's
    origin is known. Supported input: the candidate tree, with `F` for
    `libs/features/scene/src/testing/fixtures` and `V` for
    `apps/dotln-e2e/src/visual-baselines/darwin`. Command:
    `node scripts/target-gate.mjs WO-050 --review`, `npm run test:docs` in
    the launchpad order worktree, and the commands of the rows.

    | Given (one command) | Then (one observable) |
    | --- | --- |
    | `node scripts/target-gate.mjs WO-050 --review` | a passing row for every declared command, with no tracked byte changed |
    | `git diff <base> -- package.json` | inside `dependencies`, `@babylonjs/core` and `@babylonjs/loaders` are the only lines added, and none is removed |
    | `npm run check:bundle` | the soldier's stage and Babylon.js are in no file that the shell, the courses or free play load, by a case this order adds to it |
    | `git diff --exit-code <base> -- F`, then `git ls-files --others --exclude-standard -- F` | each prints nothing |
    | `git diff --exit-code <base> -- 'V/scene*.png' ':(exclude)V/scene-soldier-*'` | prints nothing |
    | `npm run check:fixtures` | every file under `apps/dotln/public/scene/soldier/` but `origins.json` itself has its source, version, licence and digest there, the digest is that of the file, and each piece and answer names only what exists |
    | `npm run test:docs` | it passes |

    Control: with a file added to the soldier's folder and left out of
    `origins.json`, and with a listed file changed, row 6 fails and names it;
    with the stage imported by `scene.routes.ts`, row 3 fails; with a file
    added untracked under `F`, row 4 fails.

11. The design rounds are recorded, and what ships is what the record says
    (WS-001 rule 25; WS-003 rule 8). Supported input: the rounds as they went.
    Command: the verifier's reading of
    `docs/evidence/WO-050/design/comparisons.md` and the decisions, and the
    commands the last row names.

    | Given (one record) | Then (one observable) |
    | --- | --- |
    | the comparisons file | the first pair (A the body's own cloth, B flat tones) rendered at about 2080 by 1460 and at 360, and every later pair |
    | the decisions | every pick, and how the rounds stood at handoff: ended, delayed, a round declined, ended without a pick, or a pair left unanswered with the times it was presented |
    | the look that ships | the last candidate the decisions say the operator picked, or A where they hold no pick |
    | each file, setting or declaration that only the other candidate used, which the decisions name | the `ls` or `grep -n` the decisions give for it prints nothing |

    Control: run before the removal, the last row's commands print each of
    them, and `controls.json` keeps that output beside the empty one.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run typecheck:e2e`,
`npm run lint:fixtures`, `npm run lint:components`, `npm run check:fixtures`,
`npm run i18n:check`, `npm run test:tooling`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad order
worktree `npm run test:docs`; then the target gate plain and review once each.

**Evidence gate:** the gate rows; `docs/evidence/WO-050/README.md`;
`walkthrough.md` and its screenshots; `controls.json`, with both arms of each
control; the design rounds' record under `design/`; and `perf.md`, one
production frame sample at about 2080 by 1460 while the soldier is shoved,
the size of what the page loads and the time of a first visit.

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
  and the suites use the stage's lowest setting. For a session at full speed
  Chromium started with `--use-angle=metal --enable-gpu` had one here.
- The gate's browser suites take ports 4200 and 6006 and build the mocked app
  into `dist/apps/dotln/browser` over production's. The verifier builds
  production again before criterion 1 and names the build it opened.
- The sources as the pass fetched them: Rocketbox at commit
  `0943055db6ec570bcef9f2c8b41c9e5467c808f9`, whose
  `Military_Male_01_facial.fbx` has SHA-256
  `18e1beb542aa2de13757988523849b3987927f9ae14bb5269d95d4c87c9794a6`; and from
  OpenGameArt `universal_animation_librarystandard.zip`,
  `18ff1a7215f4852b320203e8aaf02a1578b5c8eef9027fbaedfcedc7b85a3ac2`, and
  `universal_animation_library_2standard.zip`,
  `ec0e40d6d78fe9aaad59e322f40865a8675c22f0745e291622e54520391a9217`. Kenney's
  archive was not fetched: the executor records the digest of the one it
  takes. Both Babylon.js packages stay at one version in the lockfile.
- It takes the register's row on a Babylon.js painter (FUP-b7e52566cc93f953)
  for this page. Free play in 3D is the workstream's next use of it.

**Operator-review assumptions:**

- The app opens on the soldier, and the courses and free play are one link
  away. Reopens when the operator wants another front page.
- The first version is physical, around a soldier who walks a beat so that a
  decision costs something. Typed words are the layer after it. Reopens when
  the operator wants words first, or another thing for the soldier to be
  busy with.

**Non-goals:** each is a planned item of WS-003. Typed words, a voice, names
and other temperaments; a second soldier; weapons, enemies and wounds that
last; free play, courses, the Twenty or Camp in 3D, all of which draw as they
did; bodies that fall by a physics engine; a general animation editor. Also
left alone: any released pin, schema or stored shape; the catalog's rows and
the rail; the operator's further subject, which they keep for a planning
session of its own.
