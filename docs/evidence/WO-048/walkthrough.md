# Camp through the page

On 2026-12-13 I ran the production build from [the timing sample](perf.md) under Chromium. I used the shelf, lists, field, rail and transport. Reduced motion and repeated presses of Step held the same moments for reading. The evidence below comes from the controls and the rendered rows. The verifier repeats the session independently.

## What happened

**The queue changed while someone ate.** I opened Camp, took one step, edited Cookfire 2 to one place, then stepped to 215. Unit-01 started with food at 42 and reached 63, third of four waiting. Unit-08 was eating. I placed a second cookfire near the line. On the next tick unit-08 kept its place, unit-11 was first and alone in the old line, two had already started at the new fire and another was heading there. Food on unit-01 fell to 6 by frame 396. Company rose to 48 in the meantime. While all this was happening I removed Bunk 4. Unit-09 changed from walking to Bunk 4 to walking to Bunk 3.

**The rules made different bets.** I reopened Camp, selected all twelve, applied Simple selection from Minds, forked at the opening frame, applied Overall utility and pressed Compare. I repeated that sequence from a fresh Camp with Timing. Discontentment came first in both comparisons. The two branches used the same seed and 600 ticks.

| Rule after the fork | First different frame | Simple | After |
| --- | ---: | ---: | ---: |
| Overall utility | 137 | 1.0314 | 1.0199 |
| Timing | 21 | 1.0314 | 1.0729 |

The early change under Timing did not buy the lowest final reading. Overall utility left slightly less unmet need in this run. One opening window cannot rank the rules for a different layout or seed.

**A call home held through a change of plans.** I opened Camp again, advanced to 215, selected the first six and sent them south. The six dropped their errands. After arrival the first traveller went for food. Later it stopped at Bench 5 for company. At 2080 I saw the return from the bench at frame 1310. The unit read arrived with no errand at 1383. Only on the next tick did it leave for Bunk 4. I toggled both layers off and on. The readings stayed available. A field click is subject to the resolution of the canvas, so I followed the text of the trip at each width. The phone run chose Bunk 3 after coming back.

**The Twenty stayed mixed.** I placed a cookfire with the field tool, selected the first eight and applied Goal-oriented behavior. At frame 900 all eight had needs, four had active trips and the other twelve had the same idle positions and activities in the list. Their default display was arrows.

## Screenshots by step and viewport

Each link gives the frame shown. The two comparison steps show the fork frame alongside the computed result. The first six captures include one edit to the fire before selection. Portrait captures are 900 pixels high. The two wide captures are 1460 and 1620 pixels high respectively.

| Action | 360 | 768 | 1440 | 2080 | 3840 |
| --- | --- | --- | --- | --- | --- |
| Open Camp from the shelf and take one step | [1](walkthrough/360-01-camp.png) | [1](walkthrough/768-01-camp.png) | [1](walkthrough/1440-01-camp.png) | [1](walkthrough/2080-01-camp.png) | [1](walkthrough/3840-01-camp.png) |
| Select the first traveller and inspect the four readings | [215](walkthrough/360-02-hunger.png) | [215](walkthrough/768-02-hunger.png) | [215](walkthrough/1440-02-hunger.png) | [215](walkthrough/2080-02-hunger.png) | [215](walkthrough/3840-02-hunger.png) |
| Set Cookfire 2 to one place and read its queue | [215](walkthrough/360-03-queue.png) | [215](walkthrough/768-03-queue.png) | [215](walkthrough/1440-03-queue.png) | [215](walkthrough/2080-03-queue.png) | [215](walkthrough/3840-03-queue.png) |
| Place Cookfire 7 near (41, 42) and take a step | [216](walkthrough/360-04-split.png) | [216](walkthrough/768-04-split.png) | [216](walkthrough/1440-04-split.png) | [216](walkthrough/2080-04-split.png) | [216](walkthrough/3840-04-split.png) |
| Remove Bunk 4 while unit-09 is walking there | [217](walkthrough/360-05-replan.png) | [217](walkthrough/768-05-replan.png) | [217](walkthrough/1440-05-replan.png) | [217](walkthrough/2080-05-replan.png) | [217](walkthrough/3840-05-replan.png) |
| Watch food fall on unit-01 as the use finishes | [396](walkthrough/360-06-fed.png) | [396](walkthrough/768-06-fed.png) | [396](walkthrough/1440-06-fed.png) | [396](walkthrough/2080-06-fed.png) | [396](walkthrough/3840-06-fed.png) |
| Fork Simple selection and compare Overall utility | [0](walkthrough/360-07-utility.png) | [0](walkthrough/768-07-utility.png) | [0](walkthrough/1440-07-utility.png) | [0](walkthrough/2080-07-utility.png) | [0](walkthrough/3840-07-utility.png) |
| Fork Simple selection again and compare Timing | [0](walkthrough/360-08-timing.png) | [0](walkthrough/768-08-timing.png) | [0](walkthrough/1440-08-timing.png) | [0](walkthrough/2080-08-timing.png) | [0](walkthrough/3840-08-timing.png) |
| Send the first six south near (50, 60) | [315](walkthrough/360-09-send.png) | [315](walkthrough/768-09-send.png) | [315](walkthrough/1440-09-send.png) | [315](walkthrough/2080-09-send.png) | [315](walkthrough/3840-09-send.png) |
| Follow unit-01 leaving the group for food | [555](walkthrough/360-10-errand.png) | [555](walkthrough/768-10-errand.png) | [545](walkthrough/1440-10-errand.png) | [545](walkthrough/2080-10-errand.png) | [545](walkthrough/3840-10-errand.png) |
| Find the same traveller taking a turn at the bench | [1115](walkthrough/360-11-use.png) | [1080](walkthrough/768-11-use.png) | [1070](walkthrough/1440-11-use.png) | [1070](walkthrough/2080-11-use.png) | [1070](walkthrough/3840-11-use.png) |
| Follow the return to the point | [1347](walkthrough/360-12-home.png) | [1312](walkthrough/768-12-home.png) | [1310](walkthrough/1440-12-home.png) | [1310](walkthrough/2080-12-home.png) | [1310](walkthrough/3840-12-home.png) |
| Read arrival before the next choice | [1448](walkthrough/360-13-arrived.png) | [1386](walkthrough/768-13-arrived.png) | [1381](walkthrough/1440-13-arrived.png) | [1383](walkthrough/2080-13-arrived.png) | [1383](walkthrough/3840-13-arrived.png) |
| Switch off need marks and errand lines | [1449](walkthrough/360-14-off.png) | [1387](walkthrough/768-14-off.png) | [1382](walkthrough/1440-14-off.png) | [1384](walkthrough/2080-14-off.png) | [1384](walkthrough/3840-14-off.png) |
| Restore both while the new trip is underway | [1449](walkthrough/360-15-on.png) | [1387](walkthrough/768-15-on.png) | [1382](walkthrough/1440-15-on.png) | [1384](walkthrough/2080-15-on.png) | [1384](walkthrough/3840-15-on.png) |
| Open The Twenty, add a fire at centre and give eight units minds | [900](walkthrough/360-16-twenty.png) | [900](walkthrough/768-16-twenty.png) | [900](walkthrough/1440-16-twenty.png) | [900](walkthrough/2080-16-twenty.png) | [900](walkthrough/3840-16-twenty.png) |
| Check that the other twelve still stand idle | [900](walkthrough/360-17-eight.png) | [900](walkthrough/768-17-eight.png) | [900](walkthrough/1440-17-eight.png) | [900](walkthrough/2080-17-eight.png) | [900](walkthrough/3840-17-eight.png) |

Each of the 85 captures passed the page-width check. The browser reported no page errors or failed HTTP responses in the five sessions. The [design pair](design/comparisons.md) uses the unedited opening run, so its place in line differs from this one-place example.
