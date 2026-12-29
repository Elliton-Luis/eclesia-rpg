import { giftFor } from '../data/chests.js';
import { SKINS } from '../data/skins.js';
import { byId } from '../dom.js';
import { drawFigure } from '../sprites/player/figure.js';
import { icon } from './icons/index.js';

const VIEW = { w: 340, h: 380, feet: 336, zoom: 2.9 };
const REST = 4, WALK = 3; // segundos parado e andando: a capa só abre em movimento
const WALK_SPEED = 200;

// Cópia do herói só para o desenho: mexer nela não muda a partida.
function modelOf(player, skin, time, side, pixelRatio) {
  const walking = time % (REST + WALK) > REST;
  return Object.assign(Object.create(player), {
    skin, game: { pixelRatio, time }, vx: walking ? WALK_SPEED * side : 0, vy: 0, walkT: time, aimDir: { x: side, y: 0 },
    dodgeT: 0, attackAnim: 0, spinT: 0, dashT: 0, hurtT: 0, charging: false
  });
}

export const wardrobe = {
  wardrobeHtml(p) {
    const { skins } = this.collection;
    const looks = [...new Set(p.gifts)].filter(id => giftFor(id, p.sub.casta).look);
    const allHidden = looks.every(id => p.hiddenLooks.includes(id));
    return `<div class="wardrobe">
      <canvas id="wardrobeView"></canvas>
      <div>
        <div class="inv-sec">SKINS · ${skins.length} de ${Object.keys(SKINS).length}</div>
        <div class="sub">Passe o mouse para ver no herói. Clique para vestir. A Alfaiate Inês, na vila, vende as outras.</div>
        <div class="skins">${this.wardrobeSkin(null, 'Sem skin')}${skins.map(id => this.wardrobeSkin(id, SKINS[id].name)).join('')}</div>
        <div class="inv-sec">PEÇAS DOS BAÚS</div>
        ${looks.length ? `<div class="sub">Esconder uma peça muda só o visual. O efeito dela continua.</div>
        <div class="cheatopts">${looks.map(id => this.wardrobeLook(p, id)).join('')}
          <button class="cheatopt" data-all-looks="${allHidden ? 'show' : 'hide'}">${allHidden ? 'Mostrar todas' : 'Esconder todas'}</button></div>`
    : '<div class="sub">Nenhuma ainda. Os baús de chefe e os amaldiçoados mudam o visual.</div>'}
      </div>
    </div>`;
  },

  wardrobeSkin(id, name) {
    const worn = (this.player.skin || null) === id;
    return `<button class="skin${worn ? ' on' : ''}" data-dress="${id || ''}"><img src="${this.classSprite(this.player.sub.id, id)}" alt=""><b>${name}</b></button>`;
  },

  wardrobeLook(p, id) {
    const hidden = p.hiddenLooks.includes(id);
    return `<button class="cheatopt${hidden ? '' : ' on'}" data-look="${id}">${icon(id, 'mini')}${giftFor(id, p.sub.casta).name}: ${hidden ? 'escondida' : 'visível'}</button>`;
  },

  bindWardrobe(p, el) {
    const canvas = byId('wardrobeView');
    if (!canvas) return;
    const view = { skin: p.skin, side: 1 };
    el.querySelectorAll('[data-dress]').forEach(b => {
      const id = b.dataset.dress || null;
      b.onpointerenter = () => { view.skin = id; };
      b.onpointerleave = () => { view.skin = p.skin; };
      b.onclick = () => { this.wearSkin(id); this.buildInventory(); };
    });
    const all = el.querySelector('[data-all-looks]');
    if (all) all.onclick = () => { p.hiddenLooks = all.dataset.allLooks === 'hide' ? [...new Set(p.gifts)] : []; this.buildInventory(); };
    // O herói olha para o lado do mouse.
    el.onpointermove = e => { const box = canvas.getBoundingClientRect(); view.side = e.clientX < box.left + box.width / 2 ? -1 : 1; };
    this.playWardrobe(canvas, view);
  },

  // Desenha a cada quadro, até a aba fechar.
  playWardrobe(canvas, view) {
    const ratio = Math.min(2, window.devicePixelRatio || 1), scale = VIEW.zoom * ratio;
    canvas.width = VIEW.w * ratio;
    canvas.height = VIEW.h * ratio;
    const ctx = canvas.getContext('2d');
    const frame = () => {
      if (!canvas.isConnected || this.state !== 'inventory') return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, VIEW.w / 2 * ratio, VIEW.feet * ratio);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 1, 17, 5, 0, 0, 6.283);
      ctx.fill();
      drawFigure(ctx, modelOf(this.player, view.skin, this.time, view.side, scale), this.time);
      requestAnimationFrame(frame);
    };
    frame();
  }
};
