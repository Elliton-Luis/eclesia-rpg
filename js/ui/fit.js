import { byId } from '../dom.js';

const FITTED = ['shop', 'forge', 'skills', 'guide', 'bld', 'dialog', 'bossintro', 'inventory', 'map', 'cheatmenu'];
const EDGE = 28; // folga, em pixels, entre o painel e as bordas da tela

const MIN_SCALE = 0.3;
const SEARCH_STEPS = 6;

// O painel nunca rola: se for mais alto do que a tela, ele encolhe por inteiro.
// A largura na tela não muda, então a escala menor abre espaço para mais colunas.
function fit(overlay) {
  const panel = overlay.querySelector('.panel');
  if (!panel || overlay.classList.contains('hidden')) return;
  panel.style.zoom = panel.style.width = '';
  const width = panel.offsetWidth, room = window.innerHeight - EDGE;
  if (panel.offsetHeight <= room) return;
  let low = MIN_SCALE, high = 1;
  for (let i = 0; i < SEARCH_STEPS; i++) {
    const scale = (low + high) / 2;
    panel.style.width = `${width / scale}px`;
    if (panel.offsetHeight * scale <= room) low = scale; else high = scale;
  }
  panel.style.width = `${width / low}px`;
  panel.style.zoom = low;
}

export function keepPanelsOnScreen() {
  const overlays = FITTED.map(byId);
  for (const overlay of overlays) {
    const watcher = new MutationObserver(() => fit(overlay));
    watcher.observe(overlay, { attributes: true, attributeFilter: ['class', 'data-npc'] });
    watcher.observe(overlay.querySelector('.panel'), { childList: true });
  }
  window.addEventListener('resize', () => overlays.forEach(fit));
}
