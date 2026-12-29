import { HOTBAR_SLOTS, T } from '../data/constants.js';
import { EXTRA_SKILLS } from '../data/skills.js';
import { giftFor } from '../data/chests.js';
import { MAX_CHARMS, RARITIES, TREASURES } from '../data/treasures.js';
import { RELICS, MAX_RELICS } from '../data/relics.js';
import { SUBCLASSES, CASTAS } from '../data/classes.js';
import { byId, COIN } from '../dom.js';
import { iconSvg } from './icons/index.js';

const KEY_LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

// Dica contextual reutilizável: qualquer elemento com [data-tip] mostra o texto.
// Delegado via document para sobreviver ao rebuild do painel e ao HUD.
const tooltip = document.createElement('div');
tooltip.id = 'tooltip';
tooltip.className = 'hidden';
document.body.appendChild(tooltip);
document.addEventListener('mouseover', e => {
  const t = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
  if (!t) { tooltip.classList.add('hidden'); return; }
  tooltip.textContent = t.getAttribute('data-tip');
  tooltip.classList.remove('hidden');
});
document.addEventListener('mousemove', e => {
  if (tooltip.classList.contains('hidden')) return;
  tooltip.style.left = Math.min(e.clientX + 14, window.innerWidth - 300) + 'px';
  tooltip.style.top = (e.clientY + 18) + 'px';
});
document.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));

export const inventory = {
  invSel: null,   // habilidade selecionada para atribuir a um slot
  drag: null,     // payload do arrastar: { id, source: 'inv' | 'slot' }

  openInventory() {
    if (!this.player) return;
    this.state = 'inventory';
    this.invSel = null;
    this.buildInventory();
    byId('inventory').classList.remove('hidden');
  },

  hotbarCount(p) {
    let n = 0;
    for (const id of p.hotKeys) if (id) n++;
    return n;
  },

  buildInventory() {
    const p = this.player;
    if (!p) return;
    const el = byId('inventoryPanel');
    const equipped = this.hotbarCount(p), chests = this.chestCount();
    const tabs = {
      Habilidades: () => `
        <div class="sub">A barra leva até ${HOTBAR_SLOTS} habilidades. Escolha com o <b>scroll</b> e use com o <b>clique esquerdo</b>.</div>
        <div class="invbar-label">BARRA · ${equipped}/${HOTBAR_SLOTS} · clique para remover · arraste para trocar de lugar</div>
        <div class="inv-hotbar">${this.hotbarHtml(p)}</div>
        ${this.assignBarHtml(p)}
        <div class="inv-sec">HABILIDADES APRENDIDAS</div>
        <div class="invlist">${this.learnedHtml(p)}</div>
        <div class="inv-sec">DISPONÍVEIS PARA APRENDER</div>
        <div class="invlist">${this.availableHtml(p)}</div>`,
      Aparência: () => this.wardrobeHtml(p),
      Tesouros: () => `
        <div class="sub">Os tesouros ficam com você em todas as jornadas. Use até ${MAX_CHARMS} de cada vez, ou troque-os por skins com a Alfaiate Inês, na vila.</div>
        <div class="inv-sec">TESOUROS · ${p.charms.length}/${MAX_CHARMS} em uso</div>
        <div class="invlist">${this.treasuresHtml(p)}</div>`,
      'Relíquias e dons': () => `
        <div class="inv-sec">RELÍQUIAS · ${p.relics.length}/${MAX_RELICS} equipadas</div>
        <div class="invlist">${this.relicsHtml(p)}</div>
        <div class="inv-sec">DONS DOS BAÚS · ${chests.open} de ${chests.total} baús abertos</div>
        <div class="invlist">${this.giftsHtml(p)}</div>`
    };
    const tab = this.invTab || 'Habilidades';
    el.innerHTML = `<h2>INVENTÁRIO</h2>
      <div class="cheattabs">${Object.keys(tabs).map(t => `<button class="cheattab${t === tab ? ' on' : ''}" data-tab="${t}">${t}</button>`).join('')}</div>
      ${tabs[tab]()}
      <button class="btn ghost" id="closeInventory">Fechar (Esc)</button>`;
    el.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { this.invTab = b.dataset.tab; this.buildInventory(); }; });
    this.bindInventory(p, el);
    this.bindWardrobe(p, el);
  },

  hotbarHtml(p) {
    let html = '';
    // Slot 0 é o ataque fixo (tecla "1"); começa em 1 para habilidades equipadas.
    for (let i = 1; i < HOTBAR_SLOTS; i++) {
      const s = p.hotSkill(i);
      const color = s ? s.color : '#4a5468';
      html += `<div class="invslot${s ? '' : ' empty'}" data-slot="${i}" style="--c:${color}"${s ? ' draggable="true"' : ''}>
        <span class="skey">${KEY_LABELS[i]}</span>
        <span class="sicon" style="background:${color}">${s ? iconSvg(s.id) : ''}</span>
        <span class="iname">${s ? s.name : '+'}</span>
        ${s ? '<span class="drem" title="Remover da hotbar">✕</span>' : ''}
      </div>`;
    }
    return html;
  },

  statsHtml(p, s) {
    const parts = [];
    if (s.passive) parts.push(`<span class="stat badge" data-tip="Efeito passivo: vale enquanto o item estiver equipado na hotbar.">PASSIVO</span>`);
    if (s.active) parts.push(`<span class="stat badge" data-tip="Habilidade ativa: disparada ao usar o item pela hotbar.">ATIVO</span>`);
    if (s.type) {
      const tip = s.type === T.PHYS
        ? 'Físico: dano que escala com a Força (atual: ' + p.str + ').'
        : s.type === T.HOLY
          ? 'Sagrado: dano da fé, escala com a Inteligência (atual: ' + p.int + '). Muitas criaturas das trevas são fracas a ele.'
          : 'Mágico: dano arcano, escala com a Inteligência (atual: ' + p.int + ').';
      const label = s.type === T.PHYS ? 'Físico' : s.type === T.HOLY ? 'Sagrado' : 'Mágico';
      parts.push(`<span class="stat badge" data-tip="${tip}">${label}</span>`);
    }
    if (s.dmg != null) {
      const tip = s.type
        ? 'Multiplicador de dano aplicado sobre o dano base (arma + atributo + bônus). Dano atual aproximado: ~' + this.calcStatDmg(s.type, s.dmg) + '.'
        : 'Dano causado pela habilidade.';
      parts.push(`<span class="stat" data-tip="${tip}">Dano ×${s.dmg}</span>`);
    }
    if (s.heal != null) parts.push(`<span class="stat" data-tip="Vida recuperada ao usar a habilidade.">Cura +${Math.round((s.heal || 0) * 100)}%</span>`);
    if (s.shield != null) parts.push(`<span class="stat" data-tip="Dano absorvido enquanto o escudo durar.">Escudo ${s.shield}</span>`);
    if (s.dist != null) parts.push(`<span class="stat" data-tip="Distância percorrida pelo deslocamento/teleporte, em pixels.">Distância ${s.dist}px</span>`);
    if (s.dur != null) parts.push(`<span class="stat" data-tip="Duração do efeito, em segundos.">Duração ${s.dur}s</span>`);
    if (s.freeze != null) parts.push(`<span class="stat" data-tip="Tempo em que os inimigos ficam congelados.">Congela ${s.freeze}s</span>`);
    parts.push(`<span class="stat" data-tip="Cooldown: tempo de espera (em segundos) até poder usar a habilidade novamente.">CD ${s.cd}s</span>`);
    return parts.join('');
  },

  learnedHtml(p) {
    const known = p.allKnownSkills();
    if (!known.length) return '<p class="desc">Nenhuma habilidade aprendida ainda.</p>';
    return known.map(s => {
      const slot = p.findSlot(s.id);
      let tag;
      if (s.bless === 'supreme') {
        tag = slot === -1
          ? `<span class="tag ${p.supremeUses > 0 ? 'free' : 'spent'}">${p.supremeUses > 0 ? 'NÃO EQUIPADA' : 'CONSUMIDA'}</span>`
          : `<span class="tag ${p.supremeUses > 0 ? 'eq' : 'spent'}">${p.supremeUses > 0 ? 'EQUIPADA · slot ' + KEY_LABELS[slot] : 'CONSUMIDA'}</span>`;
      } else {
        tag = slot === -1
          ? '<span class="tag free">NÃO EQUIPADA</span>'
          : `<span class="tag eq">EQUIPADA · slot ${KEY_LABELS[slot]}</span>`;
      }
      return `<div class="invrow${this.invSel === s.id ? ' sel' : ''}" data-id="${s.id}" draggable="true" style="--c:${s.color}">
        <div class="sicon" style="background:${s.color}">${iconSvg(s.id)}</div>
        <div class="meta">
          <b>${s.name}</b>
          <div class="stats">${this.statsHtml(p, s)}${s.id === 'fulmen_ruptor' ? `<span class="stat" data-tip="Unidades de Fulmen Ruptor desta jornada.">Estoque ${p.fulmen}</span>` : ''}${s.id === 'pao' ? `<span class="stat" data-tip="Pães desta jornada: curam 30 de vida ou são doados em obras de caridade.">Estoque ${p.paos || 0}</span>` : ''}</div>
          <div class="desc">${s.desc}</div>
        </div>
        <div class="side">${tag}</div>
      </div>`;
    }).join('');
  },

  availableHtml(p) {
    const rows = EXTRA_SKILLS.filter(sk =>
      !p.extraSkills.some(x => x.id === sk.id) &&
      !(sk.id === 'reza_maior' && p.sub.casta !== 'clero'));
    const list = rows.length
      ? rows.map(s => `<div class="invrow" style="--c:${s.color}">
          <div class="sicon" style="background:${s.color}">${iconSvg(s.id)}</div>
          <div class="meta"><b>${s.name}</b><div class="desc">${s.desc}</div></div>
          <div class="side"><span class="tag lock">MESTRE DAS ARTES · ${s.cost} ${COIN}</span></div>
        </div>`).join('')
      : '<p class="desc">Você já aprendeu todas as habilidades do Mestre das Artes!</p>';
    return list + '<p class="desc">Bênçãos sagradas são ensinadas por Padres e Bispos espalhados pelo mundo.</p>';
  },

  relicsHtml(p) {
    if (!p.ownedRelics.length) return '<p class="desc">Nenhuma relíquia obtida ainda. Personagens que confiam em vós e os eventos raros podem presenteá-lo com elas.</p>';
    return p.ownedRelics.map(id => {
      const r = RELICS[id];
      if (!r) return '';
      const ok = p.relicAllowed(id);
      const equipped = p.relics.includes(id);
      const e = r.effects || {};
      const stats = [];
      if (e.hp) stats.push(`<span class="stat" data-tip="Vida máxima adicional.">Vida +${e.hp}</span>`);
      if (e.str) stats.push(`<span class="stat" data-tip="Força: escala o dano físico.">Força +${e.str}</span>`);
      if (e.int) stats.push(`<span class="stat" data-tip="Inteligência: escala o dano sagrado/mágico. (atual: ${p.int})">Int +${e.int}</span>`);
      if (e.spd) stats.push(`<span class="stat" data-tip="Velocidade de deslocamento.">Vel +${e.spd}</span>`);
      if (e.cdMult) stats.push(`<span class="stat" data-tip="Multiplica o cooldown de todas as habilidades.">CD ×${e.cdMult}</span>`);
      if (e.regen) stats.push(`<span class="stat" data-tip="Regenera (% da vida máxima por segundo), permanentemente.">Regen +${(e.regen * 100).toFixed(0)}/s</span>`);
      const side = equipped
        ? '<button class="btn ghost min" data-relic="' + id + '" data-action="unequip">REMOVER</button>'
        : (ok
            ? '<button class="btn" data-relic="' + id + '" data-action="equip">EQUIPAR</button>'
            : `<span class="tag lock">${this.relicWho(r)}</span>`);
      return `<div class="invrow relic" style="--c:${r.color}">
        <div class="sicon" style="background:${r.color}">${iconSvg(r.id)}</div>
        <div class="meta">
          <b>${r.name}</b>
          <div class="stats">${stats.join('')}${equipped ? '<span class="tag eq">EQUIPADA</span>' : ''}</div>
          <div class="desc">${r.desc}</div>
        </div>
        <div class="side">${side}</div>
      </div>`;
    }).join('');
  },

  treasuresHtml(p) {
    const { items } = this.collection;
    return Object.entries(TREASURES).map(([id, t]) => {
      const count = items[id] || 0, { color, name } = RARITIES[t.rarity];
      if (!count) return `<div class="invrow unknown" style="--c:#555"><div class="sicon">?</div><div class="meta"><b>Tesouro desconhecido</b><div class="desc">${name}</div></div></div>`;
      return `<div class="invrow relic" style="--c:${color}">
        <div class="sicon" style="background:${color}">${iconSvg(id)}</div>
        <div class="meta"><b>${t.name}${count > 1 ? ` ×${count}` : ''}</b><div class="stats"><span style="color:${color}">${name}</span><span>${t.text}</span></div><div class="desc">${t.desc}</div></div>
        <div class="side"><button class="btn${p.charms.includes(id) ? '' : ' ghost'} min" data-charm="${id}">${p.charms.includes(id) ? 'EM USO' : 'USAR'}</button></div>
      </div>`;
    }).join('');
  },

  giftsHtml(p) {
    if (!p.gifts.length) return '<p class="desc">Nenhum baú aberto ainda. Eles estão espalhados pelo mapa, e cada chefe guarda um.</p>';
    return [...new Set(p.gifts)].map(id => {
      const g = giftFor(id, p.sub.casta), times = p.gifts.filter(x => x === id).length, hidden = p.hiddenLooks.includes(id);
      return `<div class="invrow relic" style="--c:${g.color}">
        <div class="sicon" style="background:${g.color}">${iconSvg(id)}</div>
        <div class="meta"><b>${g.name}${times > 1 ? ` ×${times}` : ''}</b><div class="desc">${g.text}${g.price ? `<br>${g.price}` : ''}</div></div>
        <div class="side">${g.look ? `<button class="btn ghost min" data-look="${id}">${hidden ? 'MOSTRAR' : 'ESCONDER'}</button>` : ''}</div>
      </div>`;
    }).join('');
  },

  relicWho(r) {
    if (r.allowed === '*') return 'GENÉRICA';
    const subs = (r.allowed.subs || []).map(id => (SUBCLASSES[id] ? SUBCLASSES[id].name : id)).join(' · ');
    const casta = r.allowed.casta ? (CASTAS[r.allowed.casta] ? 'Casta ' + CASTAS[r.allowed.casta].name : r.allowed.casta) : '';
    return 'SÓ ' + [casta, subs].filter(Boolean).join(' · ');
  },

  assignBarHtml(p) {
    if (!this.invSel) return '';
    const s = p.learnedSkill(this.invSel);
    if (!s) return '';
    const slot = p.findSlot(s.id);
    const btns = KEY_LABELS.slice(1).map((k, i) =>
      `<button class="slotbtn" data-assign="${i + 1}" title="Atribuir ao slot ${k}">${k}</button>`).join('');
    return `<div class="assignbar">
      <span class="lbl">Atribuir «${s.name}» ao slot:</span>${btns}
      ${slot !== -1 ? `<button class="btn ghost min" data-remove="1">Remover (slot ${KEY_LABELS[slot]})</button>` : ''}
      <button class="btn ghost min" data-cancel="1">Cancelar</button>
    </div>`;
  },

  bindInventory(p, el) {
    el.querySelectorAll('.invrow[data-id]').forEach(row => {
      const id = row.dataset.id;
      row.onclick = () => {
        this.invSel = this.invSel === id ? null : id;
        this.buildInventory();
      };
      row.addEventListener('dragstart', e => {
        this.drag = { id, source: 'inv' };
        e.dataTransfer.setData('text/plain', id);
        e.dataTransfer.effectAllowed = 'move';
      });
    });

    el.querySelectorAll('.invslot').forEach(slotEl => {
      const i = +slotEl.dataset.slot;
      slotEl.addEventListener('click', ev => {
        ev.stopPropagation();
        const skill = p.hotSkill(i);
        if (!skill) return;
        p.unequipSlot(i);
        this.invSel = null;
        this.afterEquip();
      });
      slotEl.addEventListener('dragover', ev => {
        ev.preventDefault();
        ev.dataTransfer.dropEffect = 'move';
        slotEl.classList.add('dragover');
      });
      slotEl.addEventListener('dragleave', () => slotEl.classList.remove('dragover'));
      slotEl.addEventListener('drop', ev => {
        ev.preventDefault();
        slotEl.classList.remove('dragover');
        if (this.drag && this.drag.id) p.equipSkill(this.drag.id, i);
        this.drag = null;
        this.invSel = null;
        this.afterEquip();
      });
      const skill = p.hotSkill(i);
      if (skill) {
        slotEl.addEventListener('dragstart', ev => {
          this.drag = { id: skill.id, source: 'slot' };
          ev.dataTransfer.setData('text/plain', skill.id);
          ev.dataTransfer.effectAllowed = 'move';
        });
      }
    });

    el.querySelectorAll('[data-assign]').forEach(b => {
      b.onclick = () => {
        if (!this.invSel) return;
        this.player.equipSkill(this.invSel, +b.dataset.assign);
        this.invSel = null;
        this.afterEquip();
      };
    });
    el.querySelectorAll('[data-remove]').forEach(b => {
      b.onclick = () => {
        if (!this.invSel) return;
        const slot = this.player.findSlot(this.invSel);
        if (slot !== -1) this.player.unequipSlot(slot);
        this.invSel = null;
        this.afterEquip();
      };
    });
    el.querySelectorAll('[data-cancel]').forEach(b => {
      b.onclick = () => { this.invSel = null; this.buildInventory(); };
    });

    el.querySelectorAll('[data-relic]').forEach(b => {
      b.onclick = () => {
        const id = b.dataset.relic;
        if (b.dataset.action === 'equip') {
          if (this.player.equipRelic(id)) {
            this.sfx.upgrade();
            this.banner('Relíquia equipada: ' + this.player.relics.length + '/' + MAX_RELICS, '#ffe9b0', 2);
          } else {
            this.banner('Não é possível equipar esta relíquia para a vossa classe.', '#ff9d5c', 2);
          }
        } else {
          this.player.unequipRelic(id);
          this.banner('Relíquia removida.', '#9aa0ab', 1.5);
        }
        this.afterEquip();
      };
    });

    el.querySelectorAll('[data-charm]').forEach(b => { b.onclick = () => { this.toggleCharm(b.dataset.charm); this.buildInventory(); this.hud(); }; });
    el.querySelectorAll('[data-look]').forEach(b => {
      b.onclick = () => {
        const id = b.dataset.look;
        p.hiddenLooks = p.hiddenLooks.includes(id) ? p.hiddenLooks.filter(x => x !== id) : [...p.hiddenLooks, id];
        this.buildInventory();
      };
    });

    byId('closeInventory').onclick = () => this.closeOverlay();
  },

  afterEquip() {
    this.buildInventory();
    this.buildSkillbar();
    this.hud();
  },

};