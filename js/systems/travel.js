import { TILE } from '../data/constants.js';
import { DUNGEONS } from '../data/dungeons.js';
import { terrainReady } from '../sprites/terrain/index.js';

const FADE = 0.35;      // segundos para escurecer e para clarear
const MAX_WAIT = 3;     // depois disto a tela abre mesmo sem o cenário pronto

// Portais de entrada e de saída. O segundo portal de saída só aparece quando o chefe cai.
export function dungeonGates() {
  return DUNGEONS.flatMap(d => {
    const look = { kind: 'gate', color: d.color, accent: d.accent, dungeon: d.id };
    const outside = { x: d.gate.x, y: d.gate.y + 2 };
    return [
      { ...look, id: d.seal, name: d.name, action: `Atravessar a falha: ${d.name}`, need: d.need, msg: d.msg, ...d.gate, to: { x: d.entry.x, y: d.entry.y } },
      { ...look, id: `saida_${d.id}`, name: 'Saída', action: 'Voltar à superfície', ...d.exit, to: outside },
      { ...look, id: `fenda_${d.id}`, name: 'Fenda', action: 'Voltar à superfície', x: d.bossAt.x, y: d.bossAt.y, to: outside, afterBoss: d.boss }
    ].map(gate => ({ ...gate, px: gate.x * TILE, py: gate.y * TILE, bobT: 0 }));
  });
}

export const travel = {
  isGateLocked(gate) { return gate.need !== undefined && this.progressLevel < gate.need; },
  isGateHidden(npc) { return !!npc.afterBoss && !this.isCrystalClosed(npc.afterBoss); },

  useGate(gate) {
    if (this.isGateLocked(gate)) {
      this.banner(gate.msg, '#ffd23f', 3.2);
      this.sfx.boss();
      return;
    }
    if (gate.need !== undefined) this.sealsBroken[gate.id] = true;
    this.sfx.upgrade();
    this.state = 'travel';
    this.trip = { phase: 'out', start: this.time, to: gate.to };
  },

  // Escurece, muda de lugar, espera o cenário e clareia.
  travelTick() {
    const trip = this.trip;
    if (!trip) return;
    const elapsed = this.time - trip.start;
    if (trip.phase === 'out' && elapsed >= FADE) {
      this.arrive(trip.to);
      Object.assign(trip, { phase: 'wait', start: this.time });
    } else if (trip.phase === 'wait' && elapsed > 0.05 && (terrainReady(this.world, this.cam) || elapsed > MAX_WAIT)) {
      Object.assign(trip, { phase: 'in', start: this.time });
      this.state = 'play';
    } else if (trip.phase === 'in' && elapsed >= FADE) {
      this.trip = null;
    }
  },

  // Quem foge deixa a luta para trás: os monstros somem e o chefe recupera a vida.
  arrive({ x, y }) {
    const p = this.player;
    Object.assign(this, { monsters: [], bossesActive: [], boss: null, bossAggroed: false });
    this.world.resetSpawns();
    Object.assign(p, { x: (x + 0.5) * TILE, y: (y + 0.5) * TILE, vx: 0, vy: 0, dashT: 0, dodgeT: 0 });
    p.invuln = Math.max(p.invuln, 1.5);
    this.projectiles = [];
    this.delayed = [];
    this.marks = [];
    this.field = null;
    this.keys = {};
    this.attackHeld = false;
    this.cam.x = p.x - this.cw / 2;
    this.cam.y = p.y - this.ch / 2;
    this.updateAim();
    this.world.updateChunks(this.cam, p);
  },

  // Escuridão da viagem, de 0 (nada) a 1 (tela preta).
  travelShade() {
    if (!this.trip) return 0;
    const k = Math.min(1, (this.time - this.trip.start) / FADE);
    return { out: k, wait: 1, in: 1 - k }[this.trip.phase];
  }
};
