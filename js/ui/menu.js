import { CASTAS, SUBCLASSES, SUB_ORDER, CASTA_ORDER } from '../data/classes.js';
import { drawFigurePortrait } from '../sprites/player/figure.js';
import { byId } from '../dom.js';
import { icon } from './icons/index.js';

const skillList = sub => sub.skills.map(x => `<span class="skl">${icon(x.id, 'mini')}<b>${x.name}</b></span>`).join('');

export const menu = {
  // Retrato da classe gerado no canvas reaproveitando o sprite procedural do
  // jogador (corpo + rosto), mantendo visual idêntico ao personagem in-game.
  classSprite(subId, skin = this.collection.worn[subId] || null) {
    if (!this._sprites) this._sprites = {};
    const key = `${subId}-${skin || ''}`;
    if (this._sprites[key]) return this._sprites[key];
    const cv = document.createElement('canvas');
    cv.width = 96;
    cv.height = 96;
    const ctx = cv.getContext('2d');
    drawFigurePortrait(ctx, subId, skin);
    this._sprites[key] = cv.toDataURL();
    return this._sprites[key];
  },

  buildMenu() {
    const grid = byId('menuGrid');
    grid.innerHTML = '';
    const rec = this.loadRecords() || {};
    // O Papa não é um card próprio: é a variante/skin do Bispo, desbloqueada por
    // 20.000 moedas na aparição rara. A variante aparece dentro do card do Bispo
    // (indicador ● + sprite do Papa + alternância Bispo/Papa) uma vez comprada.
    const popeUnlocked = !!rec.popeUnlocked || !!this.cheats.libera_tudo;
    if (this._popeVar !== 'bispo' && this._popeVar !== 'papa') {
      // Após o desbloqueio a variante é apresentada por padrão (Papa); sem o
      // desbloqueio o card permanece o Bispo normal.
      this._popeVar = popeUnlocked ? 'papa' : 'bispo';
    }
    for (const castaId of CASTA_ORDER) {
      const casta = CASTAS[castaId];
      for (const subId of SUB_ORDER) {
        if (SUBCLASSES[subId].casta !== castaId) continue;
        const s = SUBCLASSES[subId];
        if (subId === 'bispo' && popeUnlocked) this.buildBispoCard(grid, casta, s);
        else this.buildClassCard(grid, casta, s);
      }
    }
  },

  // Card comum de classe (sem variantes).
  buildClassCard(grid, casta, s) {
    const unlocked = this.isClassUnlocked(s.id);
    const img = this.classSprite(s.id);
    const div = document.createElement('div');
    div.className = 'card' + (unlocked ? '' : ' locked');
    div.dataset.theme = s.id;
    div.style.setProperty('--c', s.accent);
    div.innerHTML = `
      <div class="cswatch" style="--c:${s.color};background-image:url('${img}')"></div>
      <div class="ct">${casta.name.toUpperCase()}</div>
      <div class="cn">${s.name}</div>
      <div class="cd">${s.desc}</div>
      ${unlocked
        ? `<div class="csk">Vida ${s.hp} · Vel ${s.speed}<br>Força ${s.str} · Int ${s.int}${skillList(s)}</div>`
        : `<div class="csk"><b>🔒 Para liberar, jogue com ${casta.name}:</b>${this.unlockSteps(s.id).map(({ label, have, need }) => `<div class="step${have >= need ? ' ok' : ''}"><span>${label}</span><b>${have}/${need}</b></div>`).join('')}</div>`}`;
    div.onclick = () => {
      if (unlocked) this.startGame(s.id);
      else this.banner(`Classe bloqueada: ${this.unlockHint(s.id)}.`, '#ffd23f', 3);
    };
    grid.appendChild(div);
  },

  // Card do Bispo com a variante Papa desbloqueada: mesmo slot/classe do Bispo,
  // mas apresentando o sprite, os atributos e as habilidades do Papa, com um
  // indicador ● de variante e a alternância entre Bispo e Papa.
  buildBispoCard(grid, casta, bispo) {
    const papa = SUBCLASSES.papa;
    const sel = this._popeVar === 'bispo' ? 'bispo' : 'papa';
    const disp = sel === 'papa' ? papa : bispo;
    const img = this.classSprite(disp.id);
    const div = document.createElement('div');
    div.className = 'card pope-variant';
    div.dataset.theme = disp.id;
    div.style.setProperty('--c', disp.accent);
    div.innerHTML = `
      <div class="vdot" title="Variante do Bispo desbloqueada"></div>
      <div class="cswatch" style="--c:${disp.color};background-image:url('${img}')"></div>
      <div class="ct">${casta.name.toUpperCase()}</div>
      <div class="cn">${disp.name}</div>
      <div class="cd">${disp.desc}</div>
      <div class="csk">Vida ${disp.hp} · Vel ${disp.speed}<br>Força ${disp.str} · Int ${disp.int}${skillList(disp)}</div>
      <div class="vtoggle"><button class="vtbtn" type="button" title="Alternar entre Bispo e Papa">Alternar: <b>${disp.name}</b> ⇄ ${disp.name === 'Papa' ? 'Bispo' : 'Papa'}</button></div>
    `;
    // Clique no corpo do card: inicia com a variante atualmente selecionada.
    div.onclick = () => this.startGame(sel);
    // Botão de alternância: troca Bispo ⇄ Papa sem abrir jogo novo.
    div.querySelector('.vtbtn').onclick = e => {
      e.stopPropagation();
      this._popeVar = sel === 'papa' ? 'bispo' : 'papa';
      this.buildMenu();
    };
    grid.appendChild(div);
  },

};
