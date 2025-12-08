import { Input } from './Input.js';
import { Mode7 } from './Mode7.js';
import { Player } from './Player.js';
import { Track } from './Track.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d', { alpha: false }); // Optimize for no transparency on main canvas
const debugEl = document.getElementById('debug-info');

// SNES resolution 256x224, but we doubled it in HTML to 512x448.
// We'll render at internal low res and let CSS/Canvas scale it, OR render high res.
// For Mode 7 performance, let's render to a smaller offscreen buffer or just render directly.
// Let's render directly to 512x448 for sharpness, but keep logic scaled.

// Virtual resolution
const GAME_WIDTH = 640;
const GAME_HEIGHT = 360;

const input = new Input();
const track = new Track();
const player = new Player(1000, 1000); // Start somewhere on the big map
const mode7 = new Mode7(GAME_WIDTH, GAME_HEIGHT);

// Scaling logic
function resize() {
  const scaleX = window.innerWidth / GAME_WIDTH;
  const scaleY = window.innerHeight / GAME_HEIGHT;
  const scale = Math.floor(Math.min(scaleX, scaleY));

  // Ensure at least 1x scale
  const finalScale = Math.max(1, scale);

  canvas.style.width = `${GAME_WIDTH * finalScale}px`;
  canvas.style.height = `${GAME_HEIGHT * finalScale}px`;
}

window.addEventListener('resize', resize);
resize(); // Initial call

let lastTime = 0;

function gameLoop(timestamp) {
  const dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  update(dt);
  draw();

  requestAnimationFrame(gameLoop);
}

function update(dt) {
  player.update(input, dt);

  // Debug info
  debugEl.innerText = `Pos: ${Math.floor(player.x)}, ${Math.floor(player.y)} | Speed: ${Math.floor(player.speed)}`;
}

function draw() {
  // 1. Draw Sky (simple gradient or solid color)
  ctx.fillStyle = '#4aa'; // SNES-ish sky blue
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT / 2); // Horizon is usually halfway or lower

  // 2. Draw Ground (Mode 7)
  // We pass the camera details. Camera follows player.
  // In F-Zero, the camera is behind the car.
  // So we need to project from a point slightly behind and up from the player.

  // Horizon line. For basic Mode 7, this is vertical screen coordinate.
  const horizonLine = GAME_HEIGHT / 2;

  // Camera height affects the "scale" of the ground near the camera.
  const cameraHeight = 100; // Arbitrary unit

  mode7.render(ctx, track.texture, player.x, player.y, player.angle, cameraHeight, horizonLine);

  // 3. Draw Player Car (Sprite)
  // The car is always centered horizontally, and near the bottom vertically.
  player.draw(ctx, GAME_WIDTH / 2, GAME_HEIGHT - 60);
}

// Start
requestAnimationFrame(gameLoop);
