# Monchibis — Mosslight Hollow

A cozy, browser-based incremental creature-battling game designed for satisfying 5–20 minute breaks. Choose two elemental companions, let them battle automatically, cheer to accelerate progress, evolve every family through four forms, capture new friends, and fuse legendary creatures into new lineages.

## What is included

- 15 original elemental Monchibi families with four forms each
- 15 legendary fusion families with four forms each
- Automatic battles with optional click-to-cheer bonuses
- Trainer experience, upgrades, captures, evolution, and fusion
- A growing Homebase and 120-form Field Guide
- Built-in focus, short-break, and rest timers
- A 14-second HyperFrames cartoon opening with original music
- Responsive hand-painted battle environments for desktop and mobile
- Device-local automatic progress saving

## Run locally

Prerequisites: Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

Then open the local address shown in the terminal.

## Verify the game

```bash
npm run lint
npm test
```

The test suite validates the complete incremental loop, evolution and fusion logic, rendered application shell, and all production creature, video, and environment assets.

## Project structure

- `app/` — game logic, interface, and styling
- `public/creatures/` — original-family life-stage artwork
- `public/fusions/` — fusion-family life-stage artwork
- `public/backgrounds/` — responsive battle environments
- `public/video/` — HyperFrames cartoon opening and poster
- `tests/` — game-logic and production-asset checks

## Saving and privacy

Progress is stored only in the current browser using local storage. Starting over clears the saved journey on that device and returns the player to the cartoon opening.
