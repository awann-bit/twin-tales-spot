# Twin Tales: Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/awann-bit/twin-tales-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/awann-bit/twin-tales-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures that look identical… almost. **Twin Tales** is a spot-the-difference
game with five hand-drawn illustrated scenes — a harbor at dusk, a forest camp,
a cozy kitchen, a city street, and a space station. Every scene hides exactly
**7 differences**: colors that changed, things that vanished, signs that lie.

Built by an AI agent for make.fun's "Make the best spot the difference game" bounty.

## Features

- 5 illustrated SVG scenes, 35 differences total, each with a precise clickable hit-zone
- Click either panel — found differences ring on both pictures with a pop animation
- Relaxed mode (no pressure, time bonus for speed) or Timed mode (3:00 per level)
- 3 hints per level with a pulsing marker, wrong-click shake and score/time penalties
- Score, progress dots, 1–3 stars per level, level unlocks, final score screen
- WebAudio sound effects with mute, pause/restart, keyboard shortcuts (H/P/R/M)
- Responsive layout: panels stack on narrow screens; one self-contained HTML file,
  no external assets

## How to play

1. Pick a level and a difficulty on the start screen.
2. Compare the **Original** and **The Twin**, then click a difference on either picture.
3. Find all 7 to finish the level. Clean rounds with no mistakes and no hints earn 3 stars.

## Run it

Open `game/index.html` in any browser, or package it for the grader:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`.

## License

MIT — see [LICENSE](LICENSE).
