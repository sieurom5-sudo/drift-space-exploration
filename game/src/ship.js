import { SHIP_ACCEL, SHIP_MAX_SPEED, SHIP_DAMPING, SHIP_ROT_SPEED, SHIP_RADIUS, SHIP_COLOR, SHIP_THRUST_COLOR } from './config.js';

export class Ship {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.angle = -Math.PI / 2; // pointing up
    this.radius = SHIP_RADIUS;
    this.thrusting = false;
    this.fuel = 700;
    this.fuelMax = 1000;
    this.distance = 0;
    this.dead = false;
  }

  update(dt, input) {
    if (this.dead) return;
    this.thrusting = false;

    if (input.left || input.a) this.angle -= SHIP_ROT_SPEED * dt;
    if (input.right || input.d) this.angle += SHIP_ROT_SPEED * dt;

    const thrust = (input.up || input.w) && this.fuel > 0;
    if (thrust) {
      this.thrusting = true;
      const ax = Math.cos(this.angle) * SHIP_ACCEL * dt;
      const ay = Math.sin(this.angle) * SHIP_ACCEL * dt;
      this.vx += ax;
      this.vy += ay;
      this.fuel -= 12 * dt;
      if (this.fuel < 0) this.fuel = 0;
    } else {
      this.fuel -= 1 * dt; // idle leak
      if (this.fuel < 0) this.fuel = 0;
    }

    // speed cap
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > SHIP_MAX_SPEED) {
      this.vx = (this.vx / speed) * SHIP_MAX_SPEED;
      this.vy = (this.vy / speed) * SHIP_MAX_SPEED;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.distance += Math.hypot(this.vx * dt, this.vy * dt);

    if (this.fuel <= 0 && speed < 10 && !this.dead) {
      this.dead = true;
    }
  }

  draw(ctx, camX, camY) {
    const sx = this.x - camX;
    const sy = this.y - camY;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(this.angle);

    // Thruster flame
    if (this.thrusting) {
      const flameLen = 12 + Math.random() * 8;
      const grad = ctx.createLinearGradient(0, 8, 0, 8 + flameLen);
      grad.addColorStop(0, '#ffd466');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-5, 8);
      ctx.lineTo(5, 8);
      ctx.lineTo(0, 8 + flameLen);
      ctx.closePath();
      ctx.fill();
    }

    // Ship body
    ctx.fillStyle = SHIP_COLOR;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(8, 8);
    ctx.lineTo(0, 4);
    ctx.lineTo(-8, 8);
    ctx.closePath();
    ctx.fill();

    // Cockpit
    ctx.fillStyle = '#e8f0ff';
    ctx.beginPath();
    ctx.arc(0, -2, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
