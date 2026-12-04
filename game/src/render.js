import { CANVAS_W, CANVAS_H, STARFIELD_COLOR, BG_COLOR_TOP, BG_COLOR_BOT } from './config.js';

const starField = [];
for (let i = 0; i < 400; i++) {
  starField.push({
    x: (Math.random() * 2 - 1) * 5000,
    y: (Math.random() * 2 - 1) * 5000,
    size: Math.random() * 1.5 + 0.5,
    alpha: Math.random() * 0.6 + 0.2,
  });
}

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
  }

  resize(w, h) {
    this.canvas.width = w;
    this.canvas.height = h;
  }

  clear() {
    const { ctx, canvas } = this;
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, BG_COLOR_TOP);
    grad.addColorStop(1, BG_COLOR_BOT);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  drawStarField(camX, camY) {
    const { ctx } = this;
    ctx.fillStyle = STARFIELD_COLOR;
    for (const s of starField) {
      const x = ((s.x - camX) % 5000 + 5000) % 5000 - 2500;
      const y = ((s.y - camY) % 5000 + 5000) % 5000 - 2500;
      ctx.globalAlpha = s.alpha;
      ctx.fillRect(x, y, s.size, s.size);
    }
    ctx.globalAlpha = 1;
  }

  drawShip(ship, camX, camY) {
    ship.draw(this.ctx, camX, camY);
  }

  drawWorld(world, camX, camY) {
    world.draw(this.ctx, camX, camY);
  }

  drawCrosshair(camX, camY, shipX, shipY) {
    const { ctx, canvas } = this;
    const sx = shipX - camX;
    const sy = shipY - camY;
    ctx.strokeStyle = 'rgba(126, 203, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx - 14, sy);
    ctx.lineTo(sx + 14, sy);
    ctx.moveTo(sx, sy - 14);
    ctx.lineTo(sx, sy + 14);
    ctx.stroke();
  }

  present() {}
}
