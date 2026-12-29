import { TILE, CHURCH_BARRIER } from '../data/constants.js';
import { drawTerrain, drawCanopies } from '../sprites/terrain/index.js';
import { drawMonster } from '../sprites/monsters/index.js';
import { drawPlayer } from '../sprites/player/index.js';
import { churchItems } from '../sprites/church/index.js';
import { visibleBuildings, buildingFoot, drawBuilding, hasInterior, isOpen } from '../sprites/buildings/index.js';
import { drawNpc, drawNpcName } from '../sprites/npcs/index.js';
import { drawChest } from '../sprites/chests.js';
import { drawGate } from '../sprites/gates.js';
import { drawEvilCrystal } from '../sprites/crystals.js';
import { CRYSTAL_SITES } from '../data/dungeons.js';
import { drawDarkness, drawEliteAura, drawFx, drawMark } from '../sprites/fx.js';
import { drawPickup } from '../sprites/pickups.js';
import { drawParticle, drawFloatText, drawRing, drawProjectile } from '../sprites/effects.js';

const NPC_FOOT = 17;
const CHEST_FOOT = 12;
const TALL_REACH = 250; // portais e cristais
const BOSS_REACH = 180; // o desenho do chefe passa muito da área de colisão

export const render = {
  // Desenha do fundo para a frente: quem tem os pés mais abaixo cobre os outros.
  drawByDepth(ctx, t, vis) {
    const items = [];
    for (const b of visibleBuildings(this.cam)) {
      if (hasInterior(b) && isOpen(b)) items.push(...churchItems(ctx, b, t, this.pixelRatio));
      items.push({ foot: buildingFoot(b), draw: () => drawBuilding(ctx, b, this.player, this.pixelRatio) });
    }
    for (const n of this.npcs) {
      const gate = n.kind === 'gate', chest = n.kind === 'chest';
      if (!vis(n.px, n.py, gate ? TALL_REACH : 38) || n.kind === 'crystal' || this.isGateHidden(n)) continue;
      if (chest) {
        items.push({ foot: n.py + CHEST_FOOT, draw: () => drawChest(ctx, n, this.isChestLocked(n), t, this.pixelRatio) });
        continue;
      }
      items.push({ foot: n.py + NPC_FOOT, draw: () => (gate ? this.drawGateNpc(ctx, n, t) : drawNpc(ctx, n, t, this.player)) });
    }
    for (const site of CRYSTAL_SITES) {
      if (!vis(site.x * TILE, site.y * TILE, TALL_REACH)) continue;
      items.push({ foot: (site.y + 0.8) * TILE, draw: () => drawEvilCrystal(ctx, site, this.isCrystalClosed(site.boss), t, this.pixelRatio) });
    }
    for (const m of this.monsters) if (vis(m.x, m.y, m.isBoss ? BOSS_REACH : m.w * 0.6 + 18)) items.push({ foot: m.y + m.h / 2, draw: () => drawMonster(ctx, m, t) });
    if (this.player) items.push({ foot: this.player.y + this.player.h / 2, draw: () => drawPlayer(ctx, this.player, t) });
    items.sort((a, b) => a.foot - b.foot);
    for (const item of items) item.draw();
  },

  drawGateNpc(ctx, gate, t) {
    drawGate(ctx, gate, this.isGateLocked(gate), t, this.pixelRatio);
    drawNpcName(ctx, gate);
  },

  render() {
    const ctx = this.ctx;
    const t = this.time;
    const cam = this.cam;
    ctx.save();

    if (this.shake > 0.5) {
      ctx.translate((Math.random() * 2 - 1) * this.shake, (Math.random() * 2 - 1) * this.shake);
    }

    ctx.fillStyle = '#1b2333';
    ctx.fillRect(-20, -20, this.cw + 40, this.ch + 40);

    ctx.save();
    // Arredonda em pixels da tela, para o cenário não tremer nem borrar com o zoom.
    const px = this.pixelRatio;
    ctx.translate(-Math.round(cam.x * px) / px, -Math.round(cam.y * px) / px);
    drawTerrain(ctx, this.world, cam, t, this.pixelRatio);

    // Aura da Igreja Central: círculo estático único ao redor da cidade,
    // desenhado uma vez por frame (sem os anéis animados que travavam o jogo).
    // Só desenha quando o círculo está (ao menos em parte) na tela.
    if (this.churchRing) {
      const { x: cx, y: cy, r: cr } = CHURCH_BARRIER;
      if (cx + cr >= cam.x && cx - cr <= cam.x + this.cw && cy + cr >= cam.y && cy - cr <= cam.y + this.ch) {
        // Só um fio de luz no chão: marca o limite sem disputar atenção com o jogo.
        ctx.strokeStyle = 'rgba(255,226,150,0.13)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, 6.283);
        ctx.stroke();
      }
    }

    const inCave = this.indoorNames[this.zoneTitle];
    if (inCave) {
      drawDarkness(ctx, cam, this.player);
    }

    // Culling por viewport: só desenha entidades visíveis (com margem de 64px
    // para evitar pop-in nas bordas). A atualização/lógica continua rodando para
    // todas as entidades — apenas o custo de desenho fora da tela é evitado.
    const vx = cam.x - 64, vy = cam.y - 64, vw = this.cw + 128, vh = this.ch + 128;
    const vis = (x, y, pad) => x + pad >= vx && x - pad <= vx + vw && y + pad >= vy && y - pad <= vy + vh;
    for (const pk of this.pickups) if (vis(pk.x, pk.y, 20)) drawPickup(ctx, pk);
    for (const mark of this.marks) drawMark(ctx, mark);
    for (const m of this.monsters) if (m.elite && !m.dying && vis(m.x, m.y, m.w)) drawEliteAura(ctx, m, t);
    this.drawByDepth(ctx, t, vis);
    const focus = this.monsters.filter(m => m.isBoss);
    if (this.player) focus.push(this.player);
    drawCanopies(ctx, this.world, cam, t, this.pixelRatio, focus);
    for (const pr of this.projectiles) if (vis(pr.x, pr.y, pr.size + 6)) drawProjectile(ctx, pr);
    for (const r of this.rings) if (vis(r.x, r.y, r.r + 10)) (r.kind ? drawFx : drawRing)(ctx, r);
    for (const pa of this.particles) if (vis(pa.x, pa.y, pa.size + 4)) drawParticle(ctx, pa);
    for (const tx of this.texts) if (vis(tx.x, tx.y, 40)) drawFloatText(ctx, tx);

    if (this.mouseActive) {
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(this.aim.x, this.aim.y, 8, 0, 6.283);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(this.aim.x - 12, this.aim.y);
      ctx.lineTo(this.aim.x - 4, this.aim.y);
      ctx.moveTo(this.aim.x + 4, this.aim.y);
      ctx.lineTo(this.aim.x + 12, this.aim.y);
      ctx.moveTo(this.aim.x, this.aim.y - 12);
      ctx.lineTo(this.aim.x, this.aim.y - 4);
      ctx.moveTo(this.aim.x, this.aim.y + 4);
      ctx.lineTo(this.aim.x, this.aim.y + 12);
      ctx.stroke();
    }

    ctx.restore();

    // Vignette cacheado (não recriado por frame).
    let vig = this._vigGrad;
    if (!vig || this._vigW !== this.cw || this._vigH !== this.ch) {
      const vgx = this.cw / 2, vgy = this.ch / 2;
      vig = ctx.createRadialGradient(vgx, vgy, this.ch * 0.45, vgx, vgy, this.ch * 0.95);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.42)');
      this._vigGrad = vig;
      this._vigW = this.cw;
      this._vigH = this.ch;
    }
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, this.cw, this.ch);

    if (this.redFlash > 0) {
      ctx.fillStyle = 'rgba(255,40,40,' + (this.redFlash * 0.35).toFixed(3) + ')';
      ctx.fillRect(0, 0, this.cw, this.ch);
    }

    const shade = this.travelShade();
    if (shade > 0) {
      ctx.fillStyle = `rgba(4,2,8,${shade.toFixed(3)})`;
      ctx.fillRect(-20, -20, this.cw + 40, this.ch + 40);
    }

    ctx.restore();
  },
};
