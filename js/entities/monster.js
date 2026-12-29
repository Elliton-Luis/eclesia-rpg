import { TYPE_MULT, MONSTER_SPEED } from '../data/constants.js';
import { rand } from '../data/utils.js';

export class Monster {
  constructor(def, x, y, game, isBoss) {
    this.def = def;
    this.game = game;
    this.x = x;
    this.y = y;
    this.home = { x, y };
    this.w = def.size;
    this.h = def.size;
    this.maxHp = def.hp;
    this.hp = def.hp;
    this.vx = 0;
    this.vy = 0;
    this.facing = -1;
    this.aggro = 0;
    this.t = rand(0.3, 1.5);
    this.touchCd = 0;
    this.hitT = 0;
    this.dying = false;
    this.dead = false;
    this.dieT = 0;
    this.shootT = rand(1.5, 3);
    this.wander = { x, y };
    this.speedJit = def.speed * rand(0.9, 1.1) * (def.boss ? 1 : MONSTER_SPEED);
    this.isBoss = !!isBoss;
    this.bossInfo = null;
    this.bossPhase = 0;
    this.bossPattern = rand(0, 999);
    this.bossCd = 0;
    this.stunned = 0;
    this.frozenT = 0;
    this.contactCd = 0;
    this.shield = 0;
    this.shieldT = 0;
  }

  box() { return { x: this.x - this.w / 2, y: this.y - this.h / 2, w: this.w, h: this.h }; }

  // Área que os golpes acertam. O chefe é mais alto do que a parte dele que bate no chão.
  hurtBox() {
    const tall = this.def.tall || 0;
    return { x: this.x - this.w / 2, y: this.y - this.h / 2 - tall, w: this.w, h: this.h + tall };
  }

  multiplier(type) {
    if (this.def.weak.includes(type)) return TYPE_MULT.WEAK;
    if (this.def.resist.includes(type)) return this.isBoss ? TYPE_MULT.BOSS_RESIST : TYPE_MULT.RESIST;
    return 1;
  }

  weakMult(type) {
    if (this.frozenT > 0) return 1.5;
    if (this.stunned > 0) return 1.5;
    return this.multiplier(type);
  }

  update(dt, g) {
    const p = g.player;
    const d = this.def;
    this.touchCd -= dt;
    this.hitT -= dt;
    this.contactCd -= dt;
    this.shieldT -= dt;
    if (this.shieldT <= 0) this.shield = 0;
    this.stunned = Math.max(0, this.stunned - dt);
    this.frozenT = Math.max(0, this.frozenT - dt);

    if (this.dying) {
      this.dieT -= dt;
      if (this.dieT <= 0) this.dead = true;
      return;
    }

    const dx = p.x - this.x, dy = p.y - this.y;
    const d2 = Math.hypot(dx, dy);
    const aggroRange = d.aggro || 380;
    if (d.behavior === 'boss') this.aggro = g.bossSees(this, d2) ? 1 : 0;
    else if (this.hunter || d2 < aggroRange) this.aggro = Math.min(this.aggro + dt * 3, 1);
    else this.aggro = Math.max(this.aggro - dt * 1.5, 0);

    if (this.aggro <= 0 && d2 > 700 && !this.isBoss) {
      this.x = this.home.x;
      this.y = this.home.y;
      this.hp = this.maxHp;
      this.vx = 0;
      this.vy = 0;
    }

    // Congelado (Batismo): imobilizado, sem mover, atacar ou perseguir.
    if (this.frozenT > 0) {
      this.vx = 0;
      this.vy = 0;
      return;
    }

    this.t -= dt;
    if (Math.abs(dx) > 6) this.facing = dx > 0 ? 1 : -1;

    const way = d.behavior === 'boss' ? p : g.routeTo(this, dt);
    const toward = (target, speed, k, wobble) => {
      if (this.stunned > 0) return;
      const lx = target.x - this.x, ly = target.y - this.y;
      const l = Math.hypot(lx, ly) || 1;
      let tx = (lx / l) * speed, ty = (ly / l) * speed;
      if (wobble) {
        const w = Math.sin(this.t * 7) * wobble;
        tx += (-ly / l) * w;
        ty += (lx / l) * w;
      }
      this.vx += (tx - this.vx) * Math.min(1, dt * k);
      this.vy += (ty - this.vy) * Math.min(1, dt * k);
    };

    const b = d.behavior;
    if (b === 'hop') {
      if (this.aggro > 0) toward(way, this.speedJit, 4, 26);
      else {
        if (this.t <= 0) {
          this.wander.x = this.home.x + rand(-1, 1) * 70;
          this.wander.y = this.home.y + rand(-1, 1) * 70;
          this.t = 1.5 + Math.random() * 1.5;
        }
        toward(this.wander, this.speedJit * 0.55, 3, 0);
      }
    } else if (b === 'swoop') {
      toward(way, this.speedJit * 1.25, 4, way === p ? 55 : 0);
    } else if (b === 'chase') {
      if (this.aggro > 0) toward(way, this.speedJit * 1.15, 6, 0);
      else {
        if (this.t <= 0) {
          this.wander.x = this.home.x + rand(-1, 1) * 90;
          this.wander.y = this.home.y + rand(-1, 1) * 90;
          this.t = 1.5 + Math.random() * 2;
        }
        toward(this.wander, this.speedJit * 0.4, 5, 0);
      }
      if (d.explodeOnDeath && this.aggro > 0 && d2 < 50) {
        g.selfDestruct(this);
      }
    } else if (b === 'range') {
      const want = 240;
      if (this.aggro > 0) {
        const dir = (d2 < want) ? -1 : (d2 > want + 40 ? 1 : 0);
        if (way !== p) toward(way, this.speedJit * 0.8, 4, 0);
        else toward(p, dir * this.speedJit * 0.8, 4, 0);
      }
      this.shootT -= dt;
      if (this.shootT <= 0 && this.aggro > 0) {
        this.shootT = 2.2 + Math.random() * 1.2;
        const nsh = d.shots || 1;
        for (let i = 0; i < nsh; i++) {
          const off = (i - (nsh - 1) / 2) * 0.2;
          g.shootEnemy(this, dx, dy, { off });
        }
      }
    } else if (b === 'slowChase') {
      toward(way, this.speedJit, 3, 0);
    } else if (b === 'wraith') {
      if (this.aggro > 0 && this.t <= 0 && d.invokes) {
        this.t = 7 + Math.random() * 4;
        g.summonMinion(this.x, this.y);
        this.hp = Math.min(this.maxHp, this.hp + this.maxHp * 0.15);
        g.ring(this.x, this.y, 70, 0.6, '#9ad0e0', 3);
        g.text(this.x, this.y - 28, 'INVOCA', '#9ad0e0', 13);
        g.sfx.skill();
      }
      toward(way, this.speedJit * 0.85, 5, way === p ? 40 : 0);
    } else if (b === 'boss') {
      g.updateBoss(this, dt, dx, dy, d2);
    }

    g.world.move(this, this.vx * dt, this.vy * dt);

    if (d2 < this.w / 2 + p.w / 2 + 6 && this.touchCd <= 0 && p.hp > 0 && !this.isBoss) {
      g.damagePlayer(d.dmg);
      this.touchCd = 0.8;
      if (d.venom) { p.status.venom = 3; p.status.venomCd = 1; }
    }
    if (this.isBoss && d2 < this.w / 2 + p.w / 2 + 4 && this.touchCd <= 0 && p.hp > 0) {
      g.damagePlayer(Math.round(d.dmg * 0.7));
      this.touchCd = 1;
    }
  }
}
