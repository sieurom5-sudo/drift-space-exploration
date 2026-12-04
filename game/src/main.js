import { CANVAS_W, CANVAS_H, FUEL_MAX, FUEL_START } from './config.js';
import { World } from './world.js';
import { Ship } from './ship.js';
import { Input } from './input.js';
import { Renderer } from './render.js';
import { DiscoveryLog } from './log.js';
import { UI } from './ui.js';

const canvas = document.getElementById('game');
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('start-btn');

const input = new Input();
const renderer = new Renderer(canvas);
renderer.resize(CANVAS_W, CANVAS_H);

const world = new World();
const ship = new Ship();
ship.fuel = FUEL_START;
const log = new DiscoveryLog();
const ui = new UI();

let state = 'title'; // 'title' | 'playing' | 'gameover'
let lastTime = 0;
let shotMode = null;

// Screenshot modes: 'start' (title), 'play' (in flight), 'discover' (near planet)
const params = new URLSearchParams(location.search);
shotMode = params.get('shot');

startBtn.addEventListener('click', () => {
  state = 'playing';
  overlay.style.display = 'none';
});

function autoStart() {
  if (shotMode === 'play' || shotMode === 'discover') {
    state = 'playing';
    overlay.style.display = 'none';
    if (shotMode === 'discover') {
      // Place ship near the first planet
      const p = world.planets[0];
      ship.x = p.x - 200;
      ship.y = p.y;
      ship.vx = 60;
      ship.vy = 0;
      ship.angle = 0;
    }
  }
}

function logDiscovery(planet) {
  log.add(planet);
  ui.log(planet);
}

function gameOver() {
  state = 'gameover';
  overlay.querySelector('h1').textContent = 'DRIFT';
  overlay.querySelector('p').innerHTML = `Mission complete.<br>Distance traveled: <b>${(ship.distance / 1000).toFixed(1)} ly</b><br>Planets discovered: <b>${log.entries.length}</b><br>Fuel remaining: <b>${Math.round(ship.fuel)}</b>`;
  startBtn.textContent = 'Fly Again';
  startBtn.onclick = () => {
    ship.x = 0; ship.y = 0; ship.vx = 0; ship.vy = 0;
    ship.fuel = FUEL_START; ship.distance = 0; ship.dead = false;
    world.discovered.clear(); world.visited.clear();
    for (const p of world.planets) { p.discovered = false; p.visited = false; }
    log.entries = [];
    state = 'playing';
    overlay.style.display = 'none';
  };
  overlay.style.display = 'flex';
}

function update(dt) {
  world.update(dt);

  if (shotMode === 'play') {
    // Auto-fly toward the nearest planet for screenshots
    const nearest = world.nearestPlanet(ship.x, ship.y);
    if (nearest) {
      const dx = nearest.x - ship.x;
      const dy = nearest.y - ship.y;
      const d = Math.hypot(dx, dy);
      if (d > 0) {
        ship.angle = Math.atan2(dy, dx);
        ship.vx += Math.cos(ship.angle) * 300 * dt;
        ship.vy += Math.sin(ship.angle) * 300 * dt;
        ship.thrusting = true;
        ship.fuel -= 12 * dt;
        if (ship.fuel < 0) ship.fuel = 0;
      }
    }
  } else if (state === 'playing') {
    ship.update(dt, input);
  } else {
    ship.update(dt, input);
  }

  // Camera follows ship with smoothing
  const camX = ship.x - CANVAS_W / 2;
  const camY = ship.y - CANVAS_H / 2;

  // Discover planets
  const justDiscovered = world.discover(ship.x, ship.y);
  if (justDiscovered && state === 'playing') {
    for (const p of world.planets) {
      if (p.discovered && !log.entries.some((e) => e.id === p.id)) {
        logDiscovery(p);
        break;
      }
    }
  }

  // Refuel at planets
  const refueled = world.refuel(ship.x, ship.y);
  if (refueled && state === 'playing') {
    ship.fuel = Math.min(FUEL_MAX, ship.fuel + 300);
  }

  // Fuel out
  if (ship.dead && state === 'playing') gameOver();

  // Render
  renderer.clear();
  renderer.drawStarField(camX, camY);
  renderer.drawWorld(world, camX, camY);
  renderer.drawShip(ship, camX, camY);
  renderer.drawCrosshair(camX, camY, ship.x, ship.y);

  // HUD (only in playing mode)
  if (state === 'playing' || shotMode) {
    ui.update(ship.fuel, ship.distance, log.entries.length);
    log.render(renderer.ctx, CANVAS_W - 270, CANVAS_H - 120);
  }

  // Fuel warning
  if (ship.fuel < 150 && Math.floor(Date.now() / 300) % 2 === 0) {
    renderer.ctx.fillStyle = 'rgba(255, 80, 80, 0.5)';
    renderer.ctx.font = 'bold 20px ui-monospace, monospace';
    renderer.ctx.textAlign = 'center';
    renderer.ctx.fillText('LOW FUEL', CANVAS_W / 2, CANVAS_H / 2 + 140);
    renderer.ctx.textAlign = 'start';
  }

  requestAnimationFrame((t) => {
    const dt = Math.min((t - lastTime) / 1000, 0.05);
    lastTime = t;
    update(dt);
  });
}

autoStart();
requestAnimationFrame((t) => { lastTime = t; update(0); });
