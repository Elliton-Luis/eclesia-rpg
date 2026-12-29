import { SURFACE_H, TILE } from '../data/constants.js';
import { DUNGEONS } from '../data/dungeons.js';
import { bossesOnMap, isMapMark, knowledgeOf, MAP_CHESTS, MAP_PLACES, MAP_REGIONS } from '../data/map.js';
import { MONSTERS } from '../data/monsters.js';
import { dungeonAt } from '../systems/hunt.js';
import { byId } from '../dom.js';
import { drawBossMark, drawChestMark, drawHero, drawPaper, drawPlace, drawRegion, drawRegionName, SHEET, writtenAreas } from '../sprites/map-sheet.js';

const REVEAL = 1.4; // segundos para a tinta nova aparecer
const LEGEND = 'Cruz: igreja · Bigorna: ferreiro · Caneca: taverna · Estrela: Círculo dos magos · Arca: baú · Caveira: chefe · Alfinete azul: você, mais ou menos';

export const paperMap = {
  // Anota no mapa e devolve quantos traços são novos.
  learnMap(ids) {
    const fresh = [...new Set(ids)].filter(id => isMapMark(id) && !this.mapSeen.includes(id));
    this.mapSeen.push(...fresh);
    this.mapFresh.push(...fresh);
    return fresh.length;
  },

  learnFrom(npc) { return this.learnMap(knowledgeOf(npc, npc.px / TILE, npc.py / TILE)); },

  hearFrom(npc) {
    if (this.learnFrom(npc)) this.banner('O seu mapa ganhou traços novos (M)', '#ffe9b0', 2.4);
  },

  openMap() {
    this.state = 'map';
    this.setNpcTheme(null);
    byId('mapPanel').innerHTML = `<h2>Mapa</h2><canvas id="mapSheet"></canvas>
      <div class="map-legend">${this.mapSeen.length ? LEGEND : 'O papel está quase em branco. Fale com as pessoas e ouça os boatos: cada uma desenha um pedaço.'}</div>
      <button class="btn" id="closeMap">Guardar</button>`;
    byId('map').classList.remove('hidden');
    byId('closeMap').onclick = () => this.closeOverlay();
    const fresh = new Set(this.mapFresh), start = performance.now();
    this.mapFresh = [];
    const tick = now => {
      if (this.state !== 'map') return;
      const shown = fresh.size ? Math.min(1, (now - start) / 1000 / REVEAL) : 1;
      this.drawMap(fresh, shown);
      if (shown < 1) requestAnimationFrame(tick);
    };
    tick(start);
  },

  drawMap(fresh, shown) {
    const canvas = byId('mapSheet'), ratio = Math.max(1, window.devicePixelRatio || 1), ctx = canvas.getContext('2d');
    canvas.width = SHEET.w * ratio;
    canvas.height = SHEET.h * ratio;
    ctx.scale(ratio, ratio);
    ctx.lineCap = ctx.lineJoin = 'round';
    drawPaper(ctx);
    const known = list => list.filter(m => this.mapSeen.includes(m.id));
    const sketch = (id, draw) => { ctx.globalAlpha = fresh.has(id) ? shown : 1; draw(); ctx.globalAlpha = 1; };
    for (const r of known(MAP_REGIONS)) sketch(r.id, () => drawRegion(ctx, r, MAP_REGIONS));
    for (const p of known(MAP_PLACES)) sketch(p.id, () => drawPlace(ctx, p));
    const written = writtenAreas(known(MAP_REGIONS), bossesOnMap(this));
    for (const c of known(MAP_CHESTS)) sketch(c.id, () => drawChestMark(ctx, c, this.npcs.find(n => n.id === c.id).eventDone, written));
    for (const r of known(MAP_REGIONS)) sketch(r.id, () => drawRegionName(ctx, r));
    for (const b of bossesOnMap(this)) drawBossMark(ctx, b, this.bossNote(b.id));
    const { x, y } = this.heroOnMap();
    drawHero(ctx, x, y);
  },

  bossNote(id) {
    const wins = this.winsOver(id), closed = this.isCrystalClosed(id);
    const note = !wins ? 'próximo chefe' : closed ? `caiu ${wins}×, cristal fechado` : 'o cristal está aberto';
    return { name: MONSTERS[id].name.split(',')[0], note, closed };
  },

  // Dentro da masmorra, o mapa mostra a entrada dela.
  heroOnMap() {
    const x = this.player.x / TILE, y = this.player.y / TILE;
    if (y < SURFACE_H) return { x, y };
    return (dungeonAt(this.player.x, this.player.y) || DUNGEONS[0]).gate;
  }
};
