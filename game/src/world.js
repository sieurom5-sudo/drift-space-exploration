import { PLANET_COUNT, SYSTEM_SIZE, PLANET_MIN_R, PLANET_MAX_R, PLANET_TYPES, DISCOVER_DIST, STAR_DIST, STAR_COLOR } from './config.js';

const seeded = (s) => {
  let x = s >>> 0;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
};

export class World {
  constructor(seed = 0x534f4f52) {
    const r = seeded(seed);
    this.planets = [];
    this.discovered = new Set();
    this.visited = new Set();
    this.starX = 0;
    this.starY = 0;
    this.starR = 70;

    const angles = [];
    for (let i = 0; i < PLANET_COUNT; i++) angles.push(i * (Math.PI * 2 / PLANET_COUNT));
    angles.sort(() => r() - 0.5);

    for (let i = 0; i < PLANET_COUNT; i++) {
      const angle = angles[i];
      const dist = 260 + r() * (SYSTEM_SIZE - 260 - 260);
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * dist;
      const radius = PLANET_MIN_R + r() * (PLANET_MAX_R - PLANET_MIN_R);
      const type = PLANET_TYPES[Math.floor(r() * PLANET_TYPES.length)];
      this.planets.push({
        id: i,
        x: px, y: py,
        r: radius,
        color: type.color,
        name: type.name,
        desc: type.desc,
        discovered: false,
        visited: false,
        orbitAngle: angle,
        orbitDist: dist,
        orbitSpeed: 0.15 + r() * 0.25,
      });
    }
  }

  update(dt) {
    for (const p of this.planets) {
      p.orbitAngle += p.orbitSpeed * dt;
      p.x = Math.cos(p.orbitAngle) * p.orbitDist;
      p.y = Math.sin(p.orbitAngle) * p.orbitDist;
    }
  }

  discover(shipX, shipY) {
    let found = false;
    for (const p of this.planets) {
      if (!p.discovered) {
        const dx = shipX - p.x;
        const dy = shipY - p.y;
        const d = Math.hypot(dx, dy);
        if (d < DISCOVER_DIST + p.r) {
          p.discovered = true;
          this.discovered.add(p.id);
          found = true;
        }
      }
    }
    return found;
  }

  refuel(shipX, shipY) {
    for (const p of this.planets) {
      const dx = shipX - p.x;
      const dy = shipY - p.y;
      const d = Math.hypot(dx, dy);
      if (d < p.r + REFUEL_DIST && !p.visited) {
        p.visited = true;
        this.visited.add(p.id);
        return p;
      }
    }
    return null;
  }

  nearestPlanet(shipX, shipY) {
    let nearest = null;
    let best = Infinity;
    for (const p of this.planets) {
      const dx = shipX - p.x;
      const dy = shipY - p.y;
      const d = Math.hypot(dx, dy);
      if (d < best) { best = d; nearest = p; }
    }
    return nearest;
  }

  draw(ctx, camX, camY, showDiscovery = true) {
    // Central star
    const sx = this.starX - camX;
    const sy = this.starY - camY;
    const grad = ctx.createRadialGradient(sx, sy, 4, sx, sy, this.starR);
    grad.addColorStop(0, '#fffdf0');
    grad.addColorStop(0.4, STAR_COLOR);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(sx, sy, this.starR, 0, Math.PI * 2);
    ctx.fill();

    // Orbit lines (faint)
    ctx.strokeStyle = 'rgba(126, 203, 255, 0.08)';
    ctx.lineWidth = 1;
    for (const p of this.planets) {
      ctx.beginPath();
      ctx.arc(-camX, -camY, p.orbitDist, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Planets
    for (const p of this.planets) {
      const px = p.x - camX;
      const py = p.y - camY;
      // Glow
      ctx.fillStyle = p.discovered ? p.color : '#1a2033';
      ctx.beginPath();
      ctx.arc(px, py, p.r + 14, 0, Math.PI * 2);
      ctx.fill();
      // Body
      const bodyGrad = ctx.createRadialGradient(px - p.r * 0.3, py - p.r * 0.3, 0, px, py, p.r);
      bodyGrad.addColorStop(0, p.color);
      bodyGrad.addColorStop(0.55, p.color);
      bodyGrad.addColorStop(1, this.shade(p.color, -0.5));
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
      // Crater detail for discovered planets
      if (p.discovered) {
        ctx.fillStyle = this.shade(p.color, 0.35);
        ctx.beginPath();
        ctx.arc(px - p.r * 0.28, py - p.r * 0.22, p.r * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px + p.r * 0.35, py + p.r * 0.15, p.r * 0.09, 0, Math.PI * 2);
        ctx.fill();
      }
      // Name label
      if (p.discovered || Math.hypot(px, py) < 520) {
        ctx.fillStyle = p.discovered ? '#e8f0ff' : 'rgba(232,240,255,0.45)';
        ctx.font = '11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(p.discovered ? p.name : '???', px, py - p.r - 10);
      }
    }
  }

  shade(color, amount) {
    const c = color.charAt(0) === '#' ? color.substring(1) : color;
    const r = Math.min(255, Math.max(0, parseInt(c.substring(0, 2), 16) + amount * 255));
    const g = Math.min(255, Math.max(0, parseInt(c.substring(2, 4), 16) + amount * 255));
    const b = Math.min(255, Math.max(0, parseInt(c.substring(4, 6), 16) + amount * 255));
    return `rgb(${r},${g},${b})`;
  }
}
