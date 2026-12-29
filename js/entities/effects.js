export class Particle {
  constructor(o) {
    this.x = o.x;
    this.y = o.y;
    this.vx = o.vx || 0;
    this.vy = o.vy || 0;
    this.life = o.life || 0.5;
    this.max = this.life;
    this.color = o.color;
    this.size = o.size || 4;
    this.grav = o.grav !== undefined ? o.grav : 0;
    this.shape = o.shape || 'circle';
  }

  update(dt) {
    this.vy += this.grav * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vx *= 0.98;
    this.life -= dt;
  }
}

export class FloatText {
  constructor(x, y, str, color, size) {
    this.x = x;
    this.y = y;
    this.str = str;
    this.color = color;
    this.size = size || 14;
    this.life = 0.9;
    this.max = 0.9;
  }

  update(dt) {
    this.y -= 40 * dt;
    this.life -= dt;
  }
}

export class Ring {
  constructor(x, y, r, life, color, width) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.life = life;
    this.max = life;
    this.color = color;
    this.width = width || 4;
  }

  update(dt) {
    this.life -= dt;
  }
}
