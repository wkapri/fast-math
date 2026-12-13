# Times tables game: design

## Intent
Help a Year 1 child memorize multiplication facts. He understands the concept but does not yet recall the facts quickly.

## Goals
- Two-minute flash-card rounds with a score at the end.
- Long-term stats stored on the device.
- Runs on an Android tablet, hosted on GitHub Pages.

## Non-goals
Accounts, cloud sync, multiple players, sounds, rewards, other operations.

## Approaches considered
1. Copy an HTML file to the tablet: no hosting, but local files and saved stats are unreliable on Android.
2. Hosted page with a home-screen icon: reliable, needs internet.
3. Hosted page plus offline support (chosen): internet needed only for the first visit.

The parent will push to a GitHub repo and serve it with GitHub Pages. Offline support is included.

## How it plays
- **Start screen:** Start button, table choices (default ×1, ×2, ×5, ×10), best score, link to progress.
- **Round:** 120 seconds. One question at a time, such as `5 × 3`. The other factor runs from 1 to 10, in either order.
- **Answering:** typed on an on-screen number pad (physical keyboard also works). Submits once the digit count matches the answer. A delete key fixes a first digit.
- **Right:** brief tick, next question.
- **Wrong:** shows the full fact in large text for 3.5 seconds with the clock paused, then moves on. The fact returns about 3 questions later.
- **End:** score, best score, and the facts missed this round.

## Choosing questions
Facts that are new, missed, or slow (over 4 seconds) appear more often. Known facts still appear occasionally. No fact repeats back to back. The 4-second limit is one setting in the code, to adjust after watching him play.

## Stats
Saved in the browser's local storage:
- per fact: attempts, correct answers, recent answer time;
- per round: date, score, tables used.

The progress screen shows recent round scores and a grid of facts coloured as known, learning, or not tried. Clearing browser data erases the stats.

## Files
`index.html` (the game), `sw.js` (offline), `manifest.json` and `icon.svg` (home-screen icon). No libraries or build step. When online, the latest version loads, so updates reach the tablet.

## Check
A small self-test for question choice and scoring, plus one played round in a browser at tablet size.
