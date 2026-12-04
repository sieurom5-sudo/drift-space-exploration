export class DiscoveryLog {
  constructor() {
    this.entries = [];
    this.maxEntries = 10;
  }

  add(planet) {
    if (this.entries.some((e) => e.id === planet.id)) return;
    this.entries.unshift({
      id: planet.id,
      name: planet.name,
      desc: planet.desc,
      color: planet.color,
      time: Date.now(),
    });
    if (this.entries.length > this.maxEntries) this.entries.pop();
  }

  render(ctx, x, y) {
    const entries = this.entries.slice(0, 6);
    if (entries.length === 0) return;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(x - 10, y - 10, 260, entries.length * 22 + 20);
    ctx.fillStyle = '#e8f0ff';
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillText('DISCOVERIES', x, y + 10);
    ctx.font = '11px ui-monospace, monospace';
    let yy = y + 30;
    for (const e of entries) {
      ctx.fillStyle = e.color;
      ctx.fillRect(x, yy - 14, 6, 6);
      ctx.fillStyle = '#d8e2ff';
      ctx.fillText(e.name, x + 12, yy);
      yy += 20;
    }
    ctx.restore();
  }
}
