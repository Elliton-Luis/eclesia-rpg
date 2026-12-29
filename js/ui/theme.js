import { byId } from '../dom.js';
import { npcPortrait } from '../sprites/npcs/index.js';

const NPC_OVERLAYS = ['forge', 'shop', 'skills', 'guide', 'bld', 'dialog'];
const CLERGY_THEME = { capela: 'diacono', padre: 'padre', bispo: 'bispo' };

function npcTheme(npc) {
  if (npc.kind === 'church') return CLERGY_THEME[npc.rank] || 'padre';
  if (npc.kind === 'pope') return 'papa';
  if (npc.kind === 'tailor') return 'skills';
  return npc.kind;
}

export const theme = {
  // A interface veste o material da classe em jogo; sem classe, volta à madeira da taverna.
  setPlayerTheme(subId) {
    if (subId) document.body.dataset.theme = subId;
    else delete document.body.dataset.theme;
  },

  // Os menus de um personagem mostram o retrato e o material dele.
  setNpcTheme(npc) {
    for (const id of NPC_OVERLAYS) {
      const el = byId(id);
      if (npc) {
        el.dataset.theme = npcTheme(npc);
        el.dataset.npc = npc.id;
        el.style.setProperty('--portrait', `url('${npcPortrait(npc)}')`);
      } else {
        delete el.dataset.theme;
        delete el.dataset.npc;
      }
    }
  }
};
