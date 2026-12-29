import { graceNeed } from '../data/graces.js';
import { clamp } from '../data/utils.js';
import { BLESSINGS } from '../data/blessings.js';
import { CASTAS } from '../data/classes.js';
import { HOTBAR_SLOTS } from '../data/constants.js';
import { byId, setText, setStyle } from '../dom.js';
import { iconSvg } from './icons/index.js';

function showIcon(el, id) {
  if (el.shownIcon === id) return;
  el.shownIcon = id;
  el.innerHTML = iconSvg(id);
}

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
      d.innerHTML = `<span class="skey">${keyLabel}</span><span class="sicon ${iconClass}"></span><span class="sname"${isAttack ? ' id="atkName"' : ''}></span><div class="cdfill"></div><div class="cdnum"></div>`;
      d.onclick = () => { if (this.state === 'play') { this.selectHot(i); if (isAttack) this.doAttack(); } };
      bar.appendChild(d);
      this.skillEls.push(d);
    }
    this.buildDodgeSlot(bar);
    this.hudSlots();
  },

  // Esquiva da casta: fica ao lado da barra e tem tecla própria.
  buildDodgeSlot(bar) {
    const { dodge } = this.player;
    const el = document.createElement('div');
    el.id = 'dodge';
    el.className = 'skill';
    el.innerHTML = `<span class="skey">Espaço</span><span class="sicon" style="background:${dodge.color}">${iconSvg(dodge.id)}</span><span class="sname">${dodge.name}</span><div class="cdfill"></div><div class="cdnum"></div>`;
    el.onclick = () => { if (this.state === 'play') this.startDodge(); };
    bar.appendChild(el);
    this.dodgeEl = { el, fill: el.querySelector('.cdfill'), num: el.querySelector('.cdnum') };
  },

  hudDodge() {
    const p = this.player, { el, fill, num } = this.dodgeEl;
    el.classList.toggle('selected', p.dodgeT > 0);
    setStyle(fill, 'height', Math.round(p.dodgeCd / p.dodgeCdMax * 100) + '%');
    setText(num, p.dodgeCd > 0 ? p.dodgeCd.toFixed(1) : '');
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

  // Fulmen Ruptor (F): explosivo consagrado vendido pelo Vendedor da vila,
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
    const R = BLESSINGS.fulmen_ruptor.radius;
    const before = this.world.destroyedKeys.size;
    this.world.destroyScenery(tx, ty, R);
    if (this.world.destroyedKeys.size === before) {
      this.banner('Nada aqui para arrebentar — aponte para árvores ou rochedos.', '#ffd6a5', 2);
      return;
    }
    p.fulmen--;
    this.burst(tx, ty, '#ffd23f', 44, 640);
    this.burst(tx, ty, '#e67e22', 26, 420);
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
    this.hudDodge();
    for (let i = 0; i < HOTBAR_SLOTS; i++) {
      const el = this.skillEls[i];
      if (!el) continue;
      const s = p.hotSkill(i);
      const isAttack = i === 0;
      const atkSel = (this.hotSel || 0) === 0;
      if (!s && isAttack) {
        const w = p.weapon;
        const col = w.color || '#ffb020';
        setStyle(el, '--c', col);
        const ic = el.querySelector('.sicon');
        const nm = el.querySelector('.sname');
        const cf = el.querySelector('.cdfill');
        if (ic) { setStyle(ic, 'background', col); showIcon(ic, p.sub.id); }
        if (nm) { setText(nm, w.name); nm.title = w.name + ' +' + w.tier + ' (dano ' + w.dmg + ')'; }
        if (cf) setStyle(cf, 'height', '0%');
        el.classList.toggle('selected', atkSel);
        setStyle(el, 'opacity', atkSel ? '1' : '0.55');
        continue;
      }
      if (!s) {
        el.classList.add('empty');
        const cf = el.querySelector('.cdfill');
        const cn = el.querySelector('.cdnum');
        setStyle(cf, 'height', '0%');
        setText(cn, '');
        setStyle(el, 'opacity', '1');
        el.classList.toggle('selected', i === (this.hotSel || 0));
        continue;
      }
      setStyle(el, '--c', s.color);
      const ic = el.querySelector('.sicon');
      const nm = el.querySelector('.sname');
      const cf = el.querySelector('.cdfill');
      const cn = el.querySelector('.cdnum');
      setStyle(ic, 'background', s.color);
      showIcon(ic, s.id);
      setText(nm, s.name);
      nm.title = s.name;
      el.classList.remove('empty');
      const uses = { supreme: p.supremeUses, fulmen: p.fulmen, pao: p.paos }[s.bless];
      setStyle(el, 'opacity', uses === undefined || uses > 0 ? '1' : '0.4');
      el.classList.toggle('selected', i === (this.hotSel || 0));
      const cd = p.cd[s.id] || 0;
      const mx = s.cd || 1;
      const f = clamp(cd / mx, 0, 1);
      setStyle(cf, 'height', Math.round(f * 100) + '%');
      setText(cn, cd > 0 ? cd.toFixed(1) : '');
    }
  },

  hud() {
    const p = this.player;
    if (!p) return;
    setStyle(byId('hpbar'), 'width', (clamp(p.hp / p.maxHp, 0, 1) * 100) + '%');
    setText(byId('hptext'), Math.ceil(p.hp) + '/' + p.maxHp);
    setText(byId('goldval'), p.gold);
    setText(byId('fulmenval'), p.fulmen);
    const chEl = byId('charityval');
    if (chEl) setText(chEl, this.statsCharity());
    setText(byId('st_vida'), p.maxHp);
    setText(byId('st_vel'), p.spd);
    setText(byId('st_for'), p.str);
    setText(byId('st_int'), p.int);
    setText(byId('classname'), CASTAS[p.sub.casta].name + ' — ' + p.sub.name);
    setText(byId('weapon'), p.mw ? p.mw.name + ' (dano ' + p.weapon.dmg + ')' : p.weapon.name + ' +' + p.weapon.tier + ' (dano ' + p.weapon.dmg + ')');
    const lvEl = byId('lvlval');
    if (lvEl) setText(lvEl, this.progressLevel);

    const { level, xp, offers } = this.grace;
    setStyle(byId('gracefill'), 'width', Math.round(xp / graceNeed(level) * 100) + '%');
    setText(byId('graceval'), offers.length ? `G: escolher graça (${offers.length})` : `Graça ${level}`);
    byId('gracebar').classList.toggle('ready', offers.length > 0);

    this.hudSlots();

    const bb = byId('bossbar');
    const b = this.boss || this.bossesActive.find(m => !m.dead);
    if (b && !b.dead && b.aggro > 0) {
      bb.classList.remove('hidden');
      setText(byId('bossname'), b.def.name.toUpperCase());
      setStyle(byId('bosshp'), 'width', (clamp(b.hp / b.maxHp, 0, 1) * 100) + '%');
      byId('bosshp').classList.toggle('final', !!b.def.finalBoss);
    } else {
      bb.classList.add('hidden');
    }
  },

};