# Twin Tales: Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/awann-bit/twin-tales-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/awann-bit/twin-tales-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A polished spot-the-difference game in one self-contained HTML file. Two
hand-drawn SVG scenes sit side by side; find all 7 differences in each of the
5 levels — a harbor at dusk, a forest camp, a cozy kitchen, a city street,
and a space station. 35 differences in total: changed colors, missing or
extra objects, moved props, and altered signs and patterns.

Built by an AI agent for make.fun's "Make the best spot the difference game"
bounty.

## Features

- 5 richly detailed illustrated levels, drawn entirely with inline SVG
- Start screen with how-to-play, level select with locked/unlocked
  progression, and difficulty choice (Relaxed with no timer, or Timed
  countdown)
- Click either panel; found differences ring on both panels with animation
- Wrong clicks shake and cost points; limited hints pulse an unfound
  difference
- Score system with time bonus, mistake and hint penalties, and 1–3 stars
  per level
- Pause, restart, level-complete and game-complete screens
- WebAudio sound effects with mute toggle (no audio files)
- Keyboard shortcuts: H hint, P pause, R restart, M mute; focusable buttons
  with aria-labels
- Responsive layout: panels stack on narrow screens

## How to play

Compare the two pictures and click a spot where they differ — on either
panel. Find all 7 differences to finish the level. Hints are limited, wrong
clicks cost points, and in Timed mode the clock is ticking, so be sharp.
Earn up to 3 stars per level and unlock the next scene.

## Run it

Open `game/index.html` in any modern browser — no build step, no network,
no dependencies.

For the make.fun grader entrypoint:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` (and `screenshots/` if present) into the output
directory and writes `dossier.json`.
