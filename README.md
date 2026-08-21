# F-Zero-Style Racing Prototype

A browser-based antigravity racing prototype inspired by the speed and presentation of classic F-Zero games. The first milestone focuses on a single playable craft, a pseudo-Mode 7 track, responsive arcade handling, and a compact speed HUD.

The game renders at a fixed virtual resolution of **640 x 360** and uses integer scaling to preserve crisp pixel art at larger browser sizes.

## Milestone 1: Basic Playable Prototype

Milestone 1 is intended to provide the smallest complete test of the racing feel:

- Pseudo-Mode 7 ground rendering beneath a sky layer
- A single player-controlled hovercraft
- Acceleration, braking, friction, and steering
- A predefined track with visually distinct road and off-track areas
- A speedometer and basic position/debug information
- A 60 FPS browser game loop
- Integer-scaled 640 x 360 presentation with letterboxing as needed

AI racers, lap and position logic, damage, boosts, hazards, menus, sound, and music are outside the required scope of this milestone.

## Current Status

The repository contains an early playable implementation with:

- A software-rendered, scanline-based Mode 7 ground plane
- A procedurally generated 1024 x 1024 track texture
- Keyboard-controlled movement and animated steering frames
- A sprite-based speedometer
- Responsive integer canvas scaling

Basic off-track slowdown or collision-mask handling is still planned. Phaser 3 is installed as the target engine, while the current prototype loop and Mode 7 renderer use the browser Canvas 2D API directly.

## Controls

| Action | Keyboard |
| --- | --- |
| Accelerate | `W` or `Up Arrow` |
| Brake | `S` or `Down Arrow` |
| Steer left | `A` or `Left Arrow` |
| Steer right | `D` or `Right Arrow` |
| Sharp-left animation | Hold `Shift` or `Z` while steering left |
| Sharp-right animation | Hold `Shift` or `C` while steering right |

## Tech Stack

- [Phaser 3](https://phaser.io/) as the target game engine
- JavaScript with ES modules
- [Vite](https://vite.dev/) for local development and production builds
- Canvas 2D for the current software Mode 7 renderer

## Getting Started

### Prerequisites

- Node.js 22.12 or later (or another release supported by Vite 7)
- npm

### Install and run

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, then use the keyboard controls above to drive.

Use `npm install` instead of `npm ci` when intentionally changing dependencies.

### Production build

```bash
npm run build
```

To serve the generated build locally:

```bash
npm run preview
```

> **Production asset note:** Runtime images currently live in the root-level `assets/` directory. Vite serves them during development but does not copy them into `dist/`, so a production preview or deployment will not show the craft and speedometer sprites until those files are moved to `public/`, imported from source, or copied during the build.

## Project Structure

```text
.
|-- assets/
|   `-- sprites/          Craft and HUD source/runtime art
|-- mdFiles/
|   `-- 000 Initial development milestone.md
|-- src/
|   |-- Input.js         Keyboard state
|   |-- Mode7.js         Scanline ground-plane renderer
|   |-- Player.js        Craft movement and drawing
|   |-- Track.js         Procedural track texture
|   `-- main.js          Game setup, loop, scaling, and HUD
|-- index.html           Canvas and UI host
|-- style.css            Full-page layout and pixel scaling
`-- package.json         Dependencies and Vite scripts
```

The milestone plan proposes evolving the code toward dedicated boot, preload, and race scenes plus separate resolution, input, physics, and rendering systems as the Phaser implementation grows.

## Rendering Approach

The game treats the race course as a top-down 2D world. For each screen row below the horizon, the renderer calculates its distance from the camera, maps screen pixels to world coordinates using the craft's position and heading, samples the track texture, and writes the result to the canvas. The craft remains near the bottom-center of the screen while movement through the world creates the forward-motion effect.

The visual layers are:

1. Sky/background
2. Pseudo-Mode 7 track plane
3. Player and, later, rival sprites
4. HUD and debug information

## Milestone 1 Completion Checklist

- [x] Render internally at 640 x 360 and integer-scale the canvas
- [x] Display a pseudo-Mode 7 ground plane under a sky layer
- [x] Support acceleration, braking, and left/right steering
- [x] Show forward motion through the rendered track texture
- [x] Display the current speed in the HUD
- [ ] Slow the craft when it leaves the track

## Roadmap

After Milestone 1, possible additions include:

- Multiple tracks
- AI racers
- Laps, race timing, positions, and ranking
- Guard-rail collisions
- Boost pads, hazards, and jump plates
- Damage and energy systems
- Menus and pause support
- Sound, music, and more complete F-Zero-style presentation

See [the initial development milestone](mdFiles/000%20Initial%20development%20milestone.md) for the detailed implementation plan.
