import { clamp } from '../data/utils.js';
import { CASTAS } from '../data/classes.js';
import { HOTBAR_SLOTS } from '../data/constants.js';
import { byId } from '../dom.js';

export const hud = {
  HOTBAR_SLOTS,
  // Ataque principal no slot 0 (tecla "1"). Não há mais slot "offhand".
  SKILL_KEYS: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],

  skillKey(i) {
    return this.SKILL_KEYS[i] || '·';
  },

  buildSkillbar() {
    const p = this.player;
    if (!p) return;
    const bar = byId('skillbar');
    bar.innerHTML = '';
    this.skillEls = [];
    if (this.hotSel === undefined) this.hotSel = 0;
    this.hotSel = clamp(this.hotSel, 0, HOTBAR_SLOTS - 1);
    for (let i = 0; i < HOTBAR_SLOTS; i++) {
      const d = document.createElement('div');
      d.className = 'skill hotslot';
      d.dataset.slot = String(i);
      const isAttack = i === 0;
      const keyLabel = isAttack ? 'A' : this.skillKey(i);
      const iconClass = isAttack ? 'atkIcon' : '';
      d.innerHTML = `<span class="skey">${keyLabel}</span><span class="sicon ${iconClass}">${isAttack ? '⚔' : ''}</span><span class="sname"${isAttack ? ' id="atkName"' : ''}></span><div class="cdfill"></div><div class="cdnum"></div>`;
      d.onclick = () => { if (this.state === 'play') { this.selectHot(i); if (isAttack) this.doAttack(); } };
      bar.appendChild(d);
      this.skillEls.push(d);
    }
    this.hudSlots();
  },

  selectHot(i) {
    this.hotSel = clamp(i, 0, HOTBAR_SLOTS - 1);
    this.hudSlots();
  },

  scrollHot(dir) {
    this.selectHot((this.hotSel + dir + HOTBAR_SLOTS) % HOTBAR_SLOTS);
  },

  // Ativa o slot i. Slot 0 = ataque principal (tecla "1").
  useSlot(i) {
    if (i < 0 || i >= HOTBAR_SLOTS) return;
    this.selectHot(i);
    if (this.state !== 'play') return;
    if (i === 0) { this.doAttack(); return; }
    const s = this.player.hotSkill(i);
    if (s) this.castSkillId(s.id);
    else this.banner('Slot vazio — selecione outro com o scroll.', '#9aa0ab', 1.2);
  },

  // Atalho da Bênção Suprema (H): só funciona se ela estiver equipada na hotbar.
  useSupremeKey() {
    const p = this.player;
    if (!p) return;
    const i = p.findSlot('bencao_suprema');
    if (i === -1) {
      this.banner('A Bênção Suprema não está na hotbar. Equipe-a no inventário (tecla I).', '#fff3b0', 2.4);
      return;
    }
    this.useSlot(i);
  },

  // Fulmen Ruptor (E): explosivo consagrado vendido pelo Vendedor da vila,
  // arrebenta árvores e rochedos e abre rotas fechadas pela natureza. Detona no
  // ponto de mira e consome uma unidade de Fulmen da jornada atual.
  useFulmen() {
    const p = this.player;
    if (!p) return;
    if (!p.fulmen) {
      this.banner('Sem Fulmen Ruptor — adquira-o com o Vendedor da vila.', '#ffd6a5', 2.2);
      return;
    }
    const tx = this.aim.x, ty = this.aim.y;
    const R = 80;
    const before = this.world.destroyedKeys.size;
    this.world.destroyScenery(tx, ty, R);
    if (this.world.destroyedKeys.size === before) {
      this.banner('Nada aqui para arrebentar — aponte para árvores ou rochedos.', '#ffd6a5', 2);
      return;
    }
    p.fulmen--;
    this.burst(tx, ty, '#ffd23f', 26, 420);
    this.burst(tx, ty, '#e67e22', 14, 240);
    this.ring(tx, ty, R, 0.55, '#ffd23f', 5);
    this.shake += 9;
    this.sfx.explosion();
    this.banner('FULMEN RUPTOR — o caminho se abre!', '#ffd23f', 2.4);
    this.hud();
  },

  // Atualiza o slot "offhand" do ataque + os slots visíveis da Hotbar a partir
  // do estado real (ícone, nome, cooldown, seleção).
  hudSlots() {
    const p = this.player;
    if (!p) return;
    if (!this.skillEls) return;
    for (let i = 0; i < HOTBAR_SLOTS; i++) {
      const el = this.skillEls[i];
      if (!el) continue;
      const s = p.hotSkill(i);
      const isAttack = i === 0;
      const atkSel = (this.hotSel || 0) === 0;
      if (!s && isAttack) {
        const w = p.weapon;
        const col = w.color || '#ffb020';
        el.style.setProperty('--c', col);
        const ic = el.querySelector('.sicon');
        const nm = el.querySelector('.sname');
        const cf = el.querySelector('.cdfill');
        if (ic) ic.style.background = col;
        if (nm) { nm.textContent = w.name + ' +' + w.tier + ' (dano ' + w.dmg + ')'; nm.style.color = '#fff'; }
        if (cf) cf.style.height = '0%';
        el.classList.toggle('selected', atkSel);
        el.style.opacity = atkSel ? '' : '0.55';
        continue;
      }
      if (!s) {
        el.style.setProperty('--c', '#4a5468');
        const ic = el.querySelector('.sicon');
        const nm = el.querySelector('.sname');
        const cf = el.querySelector('.cdfill');
        const cn = el.querySelector('.cdnum');
        ic.style.background = 'rgba(255,255,255,0.08)';
        nm.textContent = 'vazio';
        cf.style.height = '0%';
        cn.textContent = '';
        el.style.opacity = '';
        el.classList.toggle('selected', i === (this.hotSel || 0));
        continue;
      }
      el.style.setProperty('--c', s.color);
      const ic = el.querySelector('.sicon');
      const nm = el.querySelector('.sname');
      const cf = el.querySelector('.cdfill');
      const cn = el.querySelector('.cdnum');
      ic.style.background = s.color;
      nm.textContent = s.name;
      el.style.opacity = '';
      el.classList.toggle('selected', i === (this.hotSel || 0));
      if (s.bless === 'supreme') el.style.opacity = p.supremeUses > 0 ? '' : '0.4';
      if (s.bless === 'fulmen') el.style.opacity = p.fulmen > 0 ? '' : '0.4';
      if (s.bless === 'pao') el.style.opacity = p.paos > 0 ? '' : '0.4';
      const cd = p.cd[s.id] || 0;
      const mx = s.cd || 1;
      const f = clamp(cd / mx, 0, 1);
      cf.style.height = (f * 100) + '%';
      cn.textContent = cd > 0 ? cd.toFixed(1) : '';
    }
  },

  hud() {
    const p = this.player;
    if (!p) return;
    byId('hpbar').style.width = (clamp(p.hp / p.maxHp, 0, 1) * 100) + '%';
    byId('hptext').textContent = Math.ceil(p.hp) + '/' + p.maxHp;
    byId('goldval').textContent = p.gold;
    byId('fulmenval').textContent = p.fulmen;
    byId('fulmenTips').textContent = p.fulmen;
    const chEl = byId('charityval');
    if (chEl) chEl.textContent = this.statsCharity();
    byId('st_vida').textContent = p.maxHp;
    byId('st_vel').textContent = p.spd;
    byId('st_for').textContent = p.str;
    byId('st_int').textContent = p.int;
    byId('classname').textContent = CASTAS[p.sub.casta].name + ' — ' + p.sub.name;
    byId('weapon').textContent = p.mw ? p.mw.name + ' (dano ' + p.weapon.dmg + ')' : p.weapon.name + ' +' + p.weapon.tier + ' (dano ' + p.weapon.dmg + ')';
    const lvEl = byId('lvlval');
    if (lvEl) lvEl.textContent = this.progressLevel;

    this.hudSlots();

    const bb = byId('bossbar');
    const b = this.boss || this.bossesActive.find(m => !m.dead);
    if (b && !b.dead && b.aggro > 0) {
      bb.classList.remove('hidden');
      byId('bossname').textContent = b.def.name.toUpperCase();
      byId('bosshp').style.width = (clamp(b.hp / b.maxHp, 0, 1) * 100) + '%';
      byId('bosshp').style.background = b.def.finalBoss ? 'linear-gradient(90deg,#ff3c3c,#ffd23f)' : 'linear-gradient(90deg,#ffd23f,#ff6b6b)';
    } else {
      bb.classList.add('hidden');
    }
  },

};