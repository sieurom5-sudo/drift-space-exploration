export class Input {
  constructor() {
    this.keys = {};
    this.mouseX = 0;
    this.mouseY = 0;
    this.mouseDown = false;

    const onKey = (e, down) => {
      const k = e.key.toLowerCase();
      this.keys[k] = down;
      // prevent arrow key scrolling
      if (['arrowup','arrowdown','arrowleft','arrowright','space'].includes(k)) e.preventDefault();
    };
    window.addEventListener('keydown', (e) => onKey(e, true));
    window.addEventListener('keyup', (e) => onKey(e, false));

    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    window.addEventListener('mousedown', () => { this.mouseDown = true; });
    window.addEventListener('mouseup', () => { this.mouseDown = false; });
  }

  get up() { return this.keys['arrowup'] || this.keys['w']; }
  get down() { return this.keys['arrowdown'] || this.keys['s']; }
  get left() { return this.keys['arrowleft'] || this.keys['a']; }
  get right() { return this.keys['arrowright'] || this.keys['d']; }
}
