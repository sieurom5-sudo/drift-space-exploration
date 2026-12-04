export class UI {
  constructor() {
    this.fuelEl = document.getElementById('hud-fuel');
    this.distEl = document.getElementById('hud-dist');
    this.discEl = document.getElementById('hud-disc');
    this.logEl = document.getElementById('log');
  }

  update(fuel, distance, discoveries) {
    this.fuelEl.textContent = Math.round(fuel);
    this.distEl.textContent = (distance / 1000).toFixed(1);
    this.discEl.textContent = discoveries;
  }

  log(entry) {
    const div = document.createElement('div');
    div.className = 'log-entry';
    div.innerHTML = `<span class="log-title" style="color:${entry.color}">${entry.name}</span> &mdash; ${entry.desc}`;
    this.logEl.insertBefore(div, this.logEl.firstChild);
    while (this.logEl.children.length > 8) this.logEl.removeChild(this.logEl.lastChild);
  }
}
