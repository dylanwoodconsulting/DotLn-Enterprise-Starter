# Round 1 · Deck placement

14 December 2026. Both candidates show Open ground at tick zero, with Separation weight focused on 1. Its 17 samples include three gaps and a low of 9.07 at 3.15. The phone captures follow the same control into view.

## A · Side deck

The figure sits above the field and the clock below it. The cards form a column on the right. The field at 2080 is 929 px tall. On a phone, the score and field stay together above the scrolling deck.

![A at 2080 by 1460](round-1-A-2080.png)

![A at 360 by 900](round-1-A-360.png)

[At 3840 by 1620](round-1-A-3840.png) the paths fill the height of the field, with margins either side. The fourth card and the clock remain visible.

## B · Console

The figure sits inside the upper left corner. The clock spans the console above a horizontal row of cards. The field at 2080 is 653 px tall. On a phone, one card occupies the row and its neighbours are a swipe away.

![B at 2080 by 1460](round-1-B-2080.png)

![B at 360 by 900](round-1-B-360.png)

[At 3840 by 1620](round-1-B-3840.png) the wider controls give more room to read the curve. The field has more unused space on either side and the clock sits further from the figure.

## Presentation

The operator received Round 1, A followed by B, on 14 December 2026 at 16:07:20 UTC. The recommendation was A for the larger field and the short distance between a control and its effect. The operator picked A during review, recorded in [decision D005](../decisions.md#wo-049-d005) with the capture digest. The implementation uses A. Its narrow ladder now puts all six names in view. The captures above preserve the original pair.

## Round 2 · Playhead placement

The side deck stays on the right. Both versions show The door at tick 240 with Avoidance weight focused. The comparison was presented in this order on 2026-12-14 16:54:13 UTC. The recommendation was B for scrubbing while tuning.

### A · Below the field

`SideDeckLayout` puts the transport after the field. At phone width it scrolls away with the cards, leaving more space for editing. [Ultrawide view](round-2-A-3840.png).

![A with the playhead below the field at 2080](round-2-A-2080.png)

![A at 360](round-2-A-360.png)

### B · Below the score

`TopClockLayout` puts the transport under the score in the sticky region. It holds time and the controls in view as cards scroll underneath. The field keeps its desktop height. [Ultrawide view](round-2-B-3840.png).

![B with the playhead beneath the score at 2080](round-2-B-2080.png)

![B at 360](round-2-B-360.png)

The operator chose A. [Decision D009](../decisions.md#wo-049-d009) records the choice and removal of B.

## Round 3 · Following a path

The two views show Open ground at tick 80, with the Separation weight curve open. The side deck and playhead stay where the operator put them. The pair was presented in this order on 2026-12-14 17:01:17 UTC. The recommendation was B to make individual crossings easier to follow. Several runners share a colour, so the numbers still distinguish neighbours.

### A · Shared green

`SideDeckLayout` keeps one colour across all twenty paths. The crossings read as a group. [Ultrawide view](round-3-A-3840.png).

![A in green at 2080](round-3-A-2080.png)

![A at 360](round-3-A-360.png)

### B · Match each runner

`RunnerPathsLayout` uses each runner's colour for its own line. [Ultrawide view](round-3-B-3840.png).

![B in runner colours at 2080](round-3-B-2080.png)

![B at 360](round-3-B-360.png)

The operator chose B. [Decision D010](../decisions.md#wo-049-d010) records the return of the matched paths after the interim build and removal of A.

## Round 4 · How runners look on first visit

Both views show Open ground at tick 50, with matching paths and the Separation weight curve. The controls and playhead stay in place. The pair was presented A then B on 2026-12-14 17:32:08 UTC. B was recommended for following individuals. A saved choice in Layers takes precedence in both versions.

### A · Arrows

`RunnerPathsLayout` opens with directional arrows. [Ultrawide view](round-4-A-3840.png).

![A with arrowheads at 2080](round-4-A-2080.png)

![A at 360](round-4-A-360.png)

### B · Characters

`CharactersLayout` opens with the character layer enabled. The little figures make the group busier on a phone. [Ultrawide view](round-4-B-3840.png).

![B with characters at 2080](round-4-B-2080.png)

![B at 360](round-4-B-360.png)

The pair is open. The last three picks remain in place. [Decision D013](../decisions.md#wo-049-d013) records the interim arrows and removal of the alternate default.
