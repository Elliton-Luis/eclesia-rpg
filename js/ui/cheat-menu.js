import { TILE } from '../data/constants.js';
import { BLESSINGS } from '../data/blessings.js';
import { BOSS_GIFTS } from '../data/boss-gifts.js';
import { CHESTS, CHEST_TIERS, GIFTS, giftFor } from '../data/chests.js';
import { SUBCLASSES } from '../data/classes.js';
import { MAP_CHESTS, MAP_PLACES, MAP_REGIONS } from '../data/map.js';
import { CRYSTAL_SITES, DUNGEONS } from '../data/dungeons.js';
import { MONSTERS } from '../data/monsters.js';
import { REGIONS } from '../data/regions.js';
import { RELICS } from '../data/relics.js';
import { SKINS } from '../data/skins.js';
import { TREASURES } from '../data/treasures.js';
import { EXTRA_SKILLS } from '../data/skills.js';
import { byId } from '../dom.js';
import { freeSpot } from '../systems/cheat-console.js';
import { hasIcon, icon } from './icons/index.js';

const LEVELS = [0, 1, 2, 3, 4, 5];
const SEARCH = 24; // tiles em volta do destino onde o menu procura chão livre
const cheat = (name, ...args) => () => window.cheats[name](...args);
const regionName = id => id.startsWith('ermo_') ? `Ermo ${id.slice(5)}` : regionOf(id.replace('_2', ''));
const regionOf = id => (REGIONS.find(r => r.id === id) || { name: { estrada: 'Estrada do sul', krol: 'Krol' }[id] || id }).name;

// Cada opção: { label, run, icon?, on?, tip?, leave? }. `leave` fecha o menu depois da ação.
const go = (game, x, y) => () => {
  const spot = freeSpot(game.world, { x: x - SEARCH / 2, y: y - SEARCH / 2, w: SEARCH, h: SEARCH });
  if (!spot) return 'Não há chão livre nesse lugar.';
  game.arrive({ x: spot.x / TILE - 0.5, y: spot.y / TILE - 0.5 });
  return '';
};

function killBoss(game, id) {
  if (game.isCrystalClosed(id)) return `${MONSTERS[id].name} já caiu. Abra o cristal para ele voltar.`;
  const alive = game.monsters.find(m => m.def.id === id && !m.dying && !m.dead);
  if (alive) game.hitkill(alive);
  else game.bossDefeated({ def: game.bossDef(MONSTERS[id]), x: game.player.x, y: game.player.y });
  return `${MONSTERS[id].name} caiu. O baú dele está livre.`;
}

const TABS = {
  Geral: game => {
    const toggle = (label, name, key) => ({ label, on: !!game.cheats[key], run: cheat(name) });
    const give = (label, run) => ({ label, run: () => { run(game.player); return label; } });
    return [
      ['Ligar e desligar', [toggle('Vida infinita', 'vidaInfinita', 'hp'), toggle('Ouro infinito', 'ouroInfinito', 'gold'), toggle('Fantasma', 'fantasma', 'ghost'), toggle('Todas as classes', 'liberaTudo', 'libera_tudo')]],
      ['Herói', [
        give('Encher a vida', p => { p.hp = p.maxHp; }), give('Zerar recargas', p => { for (const id in p.cd) p.cd[id] = 0; p.dodgeCd = 0; }),
        { label: 'Revelar o mapa', run: () => { game.learnMap([...MAP_REGIONS, ...MAP_PLACES, ...MAP_CHESTS].map(m => m.id)); return 'O mapa está completo.'; } },
        give('+1.000 de ouro', p => { p.gold += 1000; }), give('+100 de vida máxima', p => { p.maxHp += 100; p.hp += 100; }),
        give('+10 de força', p => { p.str += 10; }), give('+10 de inteligência', p => { p.int += 10; }), give('Tirar 30% da vida', p => { p.hp = Math.max(1, p.hp - p.maxHp * 0.3); })
      ]],
      ['Nível de Batalha (abre os portais)', LEVELS.map(n => ({ label: `Nível ${n}`, on: game.progressLevel === n, run: cheat('nivel', n) }))]
    ];
  },
  Classes: game => [['Recomeça a jornada com a classe', Object.values(SUBCLASSES).map(s => ({ label: s.name, icon: s.id, on: game.player?.sub.id === s.id, leave: true, run: cheat('classe', s.id) }))]],
  Baús: game => {
    const casta = game.player?.sub.casta || 'templarios';
    const gift = id => { const g = giftFor(id, casta); return { label: g.name, icon: id, tip: [g.text, g.price].filter(Boolean).join('. '), on: !!game.player?.gifts.includes(id), run: cheat('dom', id) }; };
    const ids = Object.keys(GIFTS), boss = ids.filter(id => BOSS_GIFTS[id]);
    return [
      ['Itens dos chefes (efeito da sua casta)', boss.map(gift)],
      ['Outros dons', ids.filter(id => !BOSS_GIFTS[id]).map(gift)],
      ['Poderes que o clero ganha ao queimar', boss.map(id => BOSS_GIFTS[id].power).map(w => ({ label: w.name, icon: w.id, tip: w.desc, on: !!game.player?.learnedSkill(w.id), run: () => { game.learnPower(w); return `${w.name} aprendido.`; } }))],
      ['Ir até um baú', CHESTS.map(c => ({ label: `${CHEST_TIERS[c.tier].name}: ${regionName(c.id.slice(4))}`, leave: true, run: go(game, c.x, c.y + 1) }))]
    ];
  },
  Coleção: game => [
    ['Tesouros (ficam salvos na conta)', Object.entries(TREASURES).map(([id, t]) => ({ label: `${t.name} (${game.collection.items[id] || 0})`, icon: id, tip: t.text, run: () => { game.gainTreasure(id); return `${t.name}: agora são ${game.collection.items[id]}.`; } }))],
    ['Skins (ficam salvas na conta)', [
      ...Object.entries(SKINS).map(([id, s]) => ({ label: s.name, on: game.player?.skin === id, run: () => {
        if (!game.collection.skins.includes(id)) game.collection.skins.push(id);
        game.wearSkin(id);
        return `Skin ${s.name} em uso.`;
      } })),
      { label: 'Original', on: !game.player?.skin, run: () => { game.wearSkin(null); return 'Visual original.'; } }
    ]],
    ['Lugar', [{ label: 'Ir até a Alfaiate Inês', leave: true, run: go(game, 110, 127) }]]
  ],
  Chefes: game => CRYSTAL_SITES.map(({ boss }) => {
    const chest = CHESTS.find(c => c.boss === boss), lair = DUNGEONS.find(d => d.boss === boss);
    const at = lair ? { x: lair.bossAt.x, y: lair.bossAt.y + 5 } : { x: chest.x - 5, y: chest.y + 5 };
    return [MONSTERS[boss].name, [
      { label: 'Ir à arena', leave: true, run: go(game, at.x, at.y) },
      { label: 'Derrotar agora', on: game.isCrystalClosed(boss), run: () => killBoss(game, boss) },
      { label: 'Abrir o cristal de novo', leave: true, run: () => (game.isCrystalClosed(boss) ? game.openCrystal(boss) : 'O chefe ainda não caiu.') },
      { label: 'Ir ao baú', leave: true, run: go(game, chest.x, chest.y + 1) }
    ]];
  }),
  Lugares: game => [['Ir até a região', REGIONS.map(r => ({ label: r.name, leave: true, run: go(game, r.x + (r.w >> 1), r.y + (r.h >> 1)) }))]],
  Itens: () => {
    const list = table => Object.entries(table).map(([id, v]) => ({ label: v.name, icon: id, tip: v.desc, run: cheat('dar', id) }));
    return [['Bênçãos', list(BLESSINGS)], ['Habilidades', EXTRA_SKILLS.map(s => ({ label: s.name, icon: s.id, tip: s.desc, run: cheat('dar', s.id) }))], ['Relíquias (equipe no inventário)', list(RELICS)]];
  },
  Monstros: () => [
    ['Limpar', [{ label: 'Matar todos', run: cheat('matar') }]],
    ['Criar perto de você', Object.values(MONSTERS).map(m => ({ label: m.name, run: cheat('monstro', m.id) }))]
  ]
};

export const cheatMenu = {
  toggleCheatMenu() {
    const open = byId('cheatmenu').classList.contains('hidden');
    if (!open) { this.closeCheatMenu(); return; }
    if (this.state !== 'play' && this.state !== 'menu') return;
    this.cheatFrom = this.state;
    this.state = 'cheats';
    this.cheatTab = this.cheatTab || 'Geral';
    this.buildCheatMenu();
    byId('cheatmenu').classList.remove('hidden');
  },

  closeCheatMenu() {
    byId('cheatmenu').classList.add('hidden');
    if (this.state === 'cheats') this.state = this.cheatFrom;
  },

  buildCheatMenu(message = '') {
    const actions = [], panel = byId('cheatmenuPanel');
    const playing = this.cheatFrom !== 'menu';
    // Fora da jornada, só a aba de classes tem o que fazer.
    const tab = playing ? this.cheatTab : 'Classes';
    const option = o => {
      actions.push(o);
      return `<button class="cheatopt${o.on ? ' on' : ''}" data-do="${actions.length - 1}"${o.tip ? ` data-tip="${o.tip}"` : ''}>${o.icon && hasIcon(o.icon) ? icon(o.icon, 'mini') : ''}${o.label}</button>`;
    };
    panel.innerHTML = `<h2>Cheats</h2>
      <div class="cheattabs">${Object.keys(TABS).map(t => `<button class="cheattab${t === tab ? ' on' : ''}" data-tab="${t}"${playing || t === 'Classes' ? '' : ' disabled'}>${t}</button>`).join('')}</div>
      ${TABS[tab](this).map(([title, options]) => `<div class="cheatsec"><b>${title}</b><div class="cheatopts">${options.map(option).join('')}</div></div>`).join('')}
      <p class="cheatmsg">${message || 'F2 abre e fecha este menu. O jogo fica parado enquanto ele está aberto.'}</p>
      <button class="btn ghost" id="closeCheats">Fechar (Esc)</button>`;
    panel.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { this.cheatTab = b.dataset.tab; this.buildCheatMenu(); }; });
    panel.querySelectorAll('[data-do]').forEach(b => { b.onclick = () => this.runCheatOption(actions[+b.dataset.do]); });
    byId('closeCheats').onclick = () => this.closeCheatMenu();
  },

  runCheatOption(option) {
    // Os cheats antigos esperam o jogo em andamento.
    if (option.leave) this.closeCheatMenu();
    const message = option.run();
    if (option.leave) return;
    if (this.state !== 'cheats') { this.closeCheatMenu(); return; }
    this.hud();
    this.buildCheatMenu(message);
  }
};
