# F-Zero Clone

A browser-based, canvas-rendered F-Zero-inspired driving prototype. It uses Vite for local development and includes generated track rendering, sprite-based vehicle visuals, a speedometer, and keyboard controls.

## Prerequisites

- [Node.js](https://nodejs.org/) 22.12 or later (Vite 7 requirement)
- npm (installed with Node.js)

## Run locally

From the repository root:

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`) in a modern desktop browser. Stop the development server with `Ctrl+C`.

`npm ci` installs the exact dependency versions recorded in `package-lock.json`. If you are intentionally changing dependencies, use `npm install` instead.

## Controls

| Action | Keys |
| --- | --- |
| Accelerate | <kbd>W</kbd> or <kbd>Up Arrow</kbd> |
| Brake / reverse | <kbd>S</kbd> or <kbd>Down Arrow</kbd> |
| Steer left | <kbd>A</kbd> or <kbd>Left Arrow</kbd> |
| Steer right | <kbd>D</kbd> or <kbd>Right Arrow</kbd> |
| Sharper turn sprite | Hold <kbd>Shift</kbd> + left/right, or <kbd>Z</kbd>/<kbd>C</kbd> + left/right |

## Production build

```powershell
npm run build
npm run preview
```

The build command writes the site bundle to `dist/`; `npm run preview` serves that output locally.

> **Current asset caveat:** the game loads images from the root-level `assets/` directory at runtime, but Vite does not currently copy that directory into `dist/`. Development mode can serve those files, while a production preview/deployment will be missing the vehicle and speedometer images until the assets are moved to `public/`, imported from source, or copied as part of the build.

## Project layout

- `index.html` and `style.css` define the game page and display layout.
- `src/main.js` owns the game loop, rendering, scaling, and HUD.
- `src/Input.js`, `Player.js`, `Track.js`, and `Mode7.js` implement input, vehicle movement, procedural track generation, and the Mode 7-style ground renderer.
- `assets/` contains the vehicle and HUD sprite assets used by the game.

Use the repository root for the commands above. The `FZeroClone/` subdirectory is a duplicated project copy, not the active root project described here.

## Verification

The production build was verified with:

```powershell
npm run build
```
