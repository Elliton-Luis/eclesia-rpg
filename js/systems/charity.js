// --- Obras de Caridade: sistema ---------------------------------------------
// Lógica pura: spawning, diálogo, resolução (doação, cura, exorcismo, quebra,
// escolta, defesa), hazard por proximidade, pontuação e item Pão.
// Integrado ao GAME via Object.assign em game.js.

import { CHARITY_PROBLEMS, PAO } from '../data/charity.js';
import { REGIONS } from '../data/regions.js';
import { WALK_SPAWN } from '../world/tiles.js';
import { TILE } from '../data/constants.js';
import { rand } from '../data/utils.js';
import { byId } from '../dom.js';

const NPC_GAP = 4; // tiles entre dois personagens

export const charity = {
  statsCharity() {
    return this.stats ? (this.stats.charity || 0) : 0;
  },

  // Faixas de Caridade: 0 neutra; 1-9 simpática; 10+ receptiva.
  charityTier() {
    const c = this.statsCharity();
    return c >= 10 ? 2 : c >= 1 ? 1 : 0;
  },

  // Bônus de dano mágico/sagrado da casta Clero: +4% a cada 5 pontos, teto 40%.
  charityBonus() {
    return Math.min(0.4, Math.floor(this.statsCharity() / 5) * 0.04);
  },

  // Comentário cínico quando a Caridade é alta mas conquistada só por confissão
  // (0 pães doados + 0 problemas resolvidos) — 25% de chance por fala.
  charityCynic() {
    const s = this.stats;
    if (!s || (s.charity || 0) < 10) return '';
    if ((s.breadDonated || 0) > 0 || (s.charitySolved || 0) > 0) return '';
    if (Math.random() >= 0.25) return '';
    const arr = [
      '"Caridade de joelhos, e a despensa fechada..."',
      '"Sabes rezar bonito. Os pobres da vila prefeririam pão."',
      '"Só reza bem quem já teve fome de verdade..."'
    ];
    return arr[(Math.random() * arr.length) | 0];
  },

  grantCharity(pts) {
    if (!this.stats) this.stats = {};
    this.stats.charity = this.statsCharity() + (pts || 1);
    this.banner('CARIDADE +' + (pts || 1), '#ffd27f', 1.6);
    if (this.hud) this.hud();
    if (this.saveSlot && !this._loading && this.saveGame) this.saveGame(this.saveSlot, true);
  },

  problemById(id) {
    return CHARITY_PROBLEMS.find(p => p.id === id) || null;
  },

  // --- Spawning no init do mundo -------------------------------------------
  spawnCharityNpcs() {
    if (!this.world) return;
    for (const p of CHARITY_PROBLEMS) {
      if (this.npcs.some(n => n.id === p.id)) continue;
      const reg = REGIONS.find(r => r.id === p.biome);
      if (!reg) continue;
      const cx = Math.floor(reg.x + reg.w / 2);
      const cy = Math.floor(reg.y + reg.h / 2);
      const spot = this.findWalkable(cx, cy, 14);
      if (!spot) continue;
      this.npcs.push({
        id: p.id, name: p.npcName, kind: 'charity', color: '#ffd27f',
        px: spot.tx * TILE + TILE / 2, py: spot.ty * TILE + TILE / 2,
        bobT: rand(0, 6), eventDone: false, confessed: false
      });
    }
  },

  findWalkable(gx, gy, radius) {
    if (this.isWalkTile(gx, gy)) return { tx: gx, ty: gy };
    for (let d = 1; d <= radius; d++) {
      for (let dy = -d; dy <= d; dy++) {
        for (let dx = -d; dx <= d; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== d) continue;
          const tx = gx + dx, ty = gy + dy;
          if (this.isWalkTile(tx, ty)) return { tx, ty };
        }
      }
    }
    return null;
  },

  isWalkTile(gx, gy) {
    if (!this.world || !WALK_SPAWN.has(this.world.charFor(gx, gy))) return false;
    // longe o bastante dos outros, para a tecla E não confundir duas pessoas
    return this.npcs.every(n => Math.hypot(n.px / TILE - gx - 0.5, n.py / TILE - gy - 0.5) >= NPC_GAP);
  },

  // --- Interação -----------------------------------------------------------
  doCharity(npc) {
    const p = this.player;
    const prob = this.problemById(npc.id);
    if (!p || !prob) return;
    this.state = 'talk';
    this.curNpc = npc;

    if (npc.eventDone) {
      this.showDialog(npc.name, `"${prob.onSolve.dialogueAfter}"<div class="confessTag">Obra de caridade já concluída nesta jornada.</div>`, '<button class="btn" id="dlgOk">Amém</button>');
      byId('dlgOk').onclick = () => this.closeDialog();
      return;
    }

    const tier = this.charityTier();
    const flavor = tier >= 1 ? prob.reactionFlavor.high : prob.reactionFlavor.low;
    const tag = `<div class="confessTag" style="cursor:default">🕊 Obra de Caridade</div><div class="confessTag">${flavor}</div>`;

    // Caminho universal: doação de Pão.
    if (prob.solveType === 'universal') {
      const donateBtn = (p.paos || 0) > 0
        ? '<button class="btn" id="charDonate">🍞 Doar 1 Pão</button>'
        : '<button class="btn" id="charDonate">Sem pão em mãos</button>';
      this.showDialog(npc.name, `"${prob.description}"${tag}`, `<div class="dlgbtns">${donateBtn}<button class="btn ghost" id="dlgOk">Deixar</button></div>`);
      byId('charDonate').onclick = () => this.donateBread(npc);
      byId('dlgOk').onclick = () => this.closeDialog();
      return;
    }

    // Caminho por subclasse.
    const r = this.findResolver(prob, p.sub);
    if (!r) {
      this.showDialog(npc.name, `"${prob.description}"${tag}<div class="confessTag">🔒 Só a vocação certa pode resolver esta obra.</div>`, '<button class="btn ghost" id="dlgOk">Deixar</button>');
      byId('dlgOk').onclick = () => this.closeDialog();
      return;
    }

    const warn = this.hazardActive(prob, p.sub.casta, p) && prob.hazard
      ? `<div class="confessTag">⚠ A chaga adoece quem dela se aproxima (${prob.hazard.dmgPerSecond}/s).</div>`
      : '';
    this.showDialog(npc.name, `"${prob.description}"${tag}${warn}`, `<div class="dlgbtns">${this.actionBtn(npc, r)}<button class="btn ghost" id="dlgOk">Deixar</button></div>`);
    byId('dlgOk').onclick = () => this.closeDialog();
    this.wireAction(npc);
  },

  findResolver(prob, sub) {
    if (!prob.resolvers) return null;
    return prob.resolvers.find(r =>
      (r.subs && r.subs.includes(sub.id)) || (r.casta && r.casta === sub.casta)) || null;
  },

  actionBtn(npc, r) {
    const label = {
      cure: npc.id === 'leprosa' ? '💧 Curar a leprosa' : '🙏 Liturgia de cura',
      dispel: npc.id === 'alma_atormentada' ? '✨ Exorcizar a alma' : '🔮 Ritual arcano',
      fight: '⚔ Defender a refugiada',
      break: '🔨 Arrebentar as correntes',
      escort: '🛡 Escoltar a caravana'
    }[r.action] || 'Ajudar';
    return `<button class="btn" id="charAction">${label}</button>`;
  },

  wireAction(npc) {
    const el = byId('charAction');
    if (!el) return;
    const p = this.player;
    const prob = this.problemById(npc.id);
    el.onclick = () => {
      const r = this.findResolver(prob, p.sub);
      if (!r) return;
      this.closeDialog();
      if (r.action === 'cure') {
        this.resolveCharity(npc, 'cura');
      } else if (r.action === 'dispel') {
        if (r.needInt && p.int < r.needInt) {
          this.banner(`Saber arcano insuficiente (INT ${p.int}/${r.needInt}).`, '#ffa94d', 2.6);
          return;
        }
        this.resolveCharity(npc, 'dispersão arcana');
      } else if (r.action === 'break') {
        if (r.needStr && p.str < r.needStr) {
          this.banner(`Força insuficiente (FOR ${p.str}/${r.needStr}).`, '#ffa94d', 2.6);
          return;
        }
        this.burst(npc.px, npc.py, '#b9b9c4', 16, 240);
        this.resolveCharity(npc, 'correntes');
      } else if (r.action === 'fight') {
        npc._charityFight = { need: r.needKills || 5, kills: 0 };
        this.banner(`Defenda a refugiada: abata ${npc._charityFight.need} monstros próximos!`, '#ff9d5c', 3.2);
      } else if (r.action === 'escort') {
        npc._charityEscort = { need: r.escortSeconds || 8, left: r.escortSeconds || 8 };
        this.banner(`Guarde a caravana por ${npc._charityEscort.need}s — fique por perto!`, '#ffd23f', 3.2);
      }
    };
  },

  donateBread(npc) {
    const p = this.player;
    const prob = this.problemById(npc.id);
    if (!prob) return;
    if ((p.paos || 0) <= 0) {
      this.banner('Sem pão em mãos — compre-o com o Vendedor da vila.', '#ffa94d', 2.2);
      return;
    }
    p.paos--;
    this.stats.breadDonated = (this.stats.breadDonated || 0) + 1;
    // O Pão doado cura 30 de vida ao NPC (reconforta o faminto).
    this.burst(npc.px, npc.py, '#7cff8a', 14, 160);
    this.text(npc.px, npc.py - 26, '🍞 +30', '#ffe0b3', 16);
    this.resolveCharity(npc, 'doação de pão');
  },

  resolveCharity(npc, via) {
    const prob = this.problemById(npc.id);
    if (!prob) return;
    npc.eventDone = true;
    delete npc._charityFight;
    delete npc._charityEscort;
    this.stats.charitySolved = (this.stats.charitySolved || 0) + 1;
    this.burst(npc.px, npc.py, '#ffd27f', 18, 260);
    this.ring(npc.px, npc.py, 44, 0.6, '#ffd27f', 4);
    this.sfx.upgrade();
    this.grantCharity(prob.onSolve.charityPoints || 1);
    this.showDialog(npc.name, `"${prob.onSolve.dialogueAfter}"<div class="confessTag">Caridade +${prob.onSolve.charityPoints || 1} · ${via}</div>`, '<button class="btn" id="dlgOk">Amém</button>');
    byId('dlgOk').onclick = () => this.closeDialog();
  },

  // --- Hazard por proximidade e escolta (tick) -----------------------------
  charityTick(dt) {
    const p = this.player;
    if (!p || !this.world) return;
    for (const n of this.npcs) {
      if (n.kind !== 'charity' || n.eventDone) continue;
      const prob = this.problemById(n.id);
      if (!prob) continue;
      const d = Math.hypot(n.px - p.x, n.py - p.y);

      // Hazard: Leprosa (dano por segundo enquanto próxima e vulnerável).
      if (prob.hazard && d <= prob.hazard.radius + 16 && this.hazardActive(prob, p.sub.casta, p)) {
        this._charityHazardAcc = (this._charityHazardAcc || 0) + dt;
        if (this._charityHazardAcc >= 0.5) {
          const dmg = Math.max(1, Math.round(prob.hazard.dmgPerSecond * this._charityHazardAcc));
          p.hp -= dmg;
          this.stats.dmgTaken = (this.stats.dmgTaken || 0) + dmg;
          this.text(p.x, p.y - 20, `-${dmg}`, '#9a7f4f', 13);
          this.sfx.hurt();
          this._charityHazardAcc = 0;
          if (p.hp <= 0) { p.hp = 0; this.death(); return; }
        }
      } else {
        this._charityHazardAcc = 0;
      }

      // Escolta: bastar ficar razoavelmente perto para contar o tempo.
      if (n._charityEscort) {
        if (d <= 300) {
          n._charityEscort.left -= dt;
          if (n._charityEscort.left <= 0) {
            this.resolveCharity(n, 'escolta');
          }
        } else {
          n._charityEscort.left = Math.min(n._charityEscort.need, n._charityEscort.left + dt * 1.5);
        }
      }
    }
  },

  hazardActive(prob, casta, p) {
    const hz = prob && prob.hazard;
    if (!hz) return false;
    if (hz.immuneCastas && hz.immuneCastas.length && hz.immuneCastas.includes(casta)) return false;
    if (hz.immuneSubs && hz.immuneSubs.length && hz.immuneSubs.includes(p.sub.id)) return false;
    if (hz.affectsCastas && hz.affectsCastas.length && !hz.affectsCastas.includes(casta)) return false;
    return true;
  },

  // Morte de monstro próxima conta para a defesa da refugiada.
  onCharityKill(m) {
    for (const n of this.npcs) {
      if (n.kind !== 'charity' || n.eventDone || !n._charityFight) continue;
      if (Math.hypot(n.px - m.x, n.py - m.y) <= 560) {
        n._charityFight.kills++;
        this.burst(m.x, m.y, '#7cff8a', 8, 140);
        if (n._charityFight.kills >= n._charityFight.need) {
          this.resolveCharity(n, 'defesa da refugiada');
        } else {
          this.banner(`Refugiada protegida ${n._charityFight.kills}/${n._charityFight.need}`, '#9aa0ab', 1.4);
        }
      }
    }
  },

  // --- Item Pão (hotbar) ----------------------------------------------------
  usePao() {
    const p = this.player;
    if (!p) return;
    if ((p.paos || 0) <= 0) {
      this.banner('Sem pão em mãos — compre-o com o Vendedor da vila.', '#ffa94d', 2.2);
      return;
    }
    p.paos--;
    p.hp = Math.min(p.maxHp, p.hp + 30);
    this.healEffect(p);
    this.text(p.x, p.y - 26, '+30', '#7cff8a', 16);
    this.sfx.heal();
    this.hud();
  }
};