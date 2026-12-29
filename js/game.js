import { TILE, SURFACE_H } from './data/constants.js';
import { clamp, lerp, rand } from './data/utils.js';
import { SUBCLASSES, castaLine } from './data/classes.js';
import { REGIONS } from './data/regions.js';
import { NPC_DEFS } from './data/npcs.js';
import { Player } from './entities/player.js';
import { Pickup } from './entities/pickup.js';
import { World } from './world/world.js';
import { byId } from './dom.js';
import { menu } from './ui/menu.js';
import { cheatMenu } from './ui/cheat-menu.js';
import { tailor } from './ui/tailor.js';
import { keepPanelsOnScreen } from './ui/fit.js';
import { hud } from './ui/hud.js';
import { theme } from './ui/theme.js';
import { dialog } from './ui/dialog.js';
import { buildings } from './ui/buildings.js';
import { shops } from './ui/shops.js';
import { records } from './ui/records.js';
import { inventory } from './ui/inventory.js';
import { cheats } from './systems/cheats.js';
import { interactions } from './systems/interactions.js';
import { DODGE_DAMAGE } from './data/dodge.js';
import { dodge } from './systems/dodge.js';
import { chests, chestNpcs } from './systems/chests.js';
import { collectionSystem } from './systems/collection.js';
import { mageTricks } from './systems/mage-tricks.js';
import { travel, dungeonGates } from './systems/travel.js';
import { INTRO } from './data/lore.js';
import { combat } from './systems/combat/index.js';
import { input } from './systems/input.js';
import { zones } from './systems/zones.js';
import { effects } from './systems/effects.js';
import { render } from './systems/render.js';
import { quality } from './systems/quality.js';
import { playerDamage } from './systems/player-damage.js';
import { enemyCombat } from './systems/enemy-combat.js';
import { bosses } from './systems/bosses.js';
import { progression } from './systems/progression.js';
import { saves } from './systems/saves.js';
import { charity } from './systems/charity.js';
import { sfx } from './systems/audio.js';

const MAX_STEP = 1 / 30;
const MAX_FRAME = 0.1;
const HUD_INTERVAL = 0.1;
const MINION_LEASH = 2400; // distância em que um invocado abandonado some

const GAME = {
  canvas: null,
  ctx: null,
  cw: 0,
  ch: 0,
  keys: {},
  mouse: { x: 0, y: 0 },
  mouseActive: false,
  mouseMoved: false,
  aim: { x: 0, y: 0 },
  state: 'menu',
  time: 0,
  last: 0,
  world: null,
  player: null,
  monsters: [],
  projectiles: [],
  particles: [],
  texts: [],
  pickups: [],
  rings: [],
  delayed: [],
  npcs: [],
  zones: [],
  spawnZones: [],
  cam: { x: 0, y: 0, w: 0, h: 0 },
  shake: 0,
  redFlash: 0,
  zoneTitle: '',
  zoneT: 0,
  bannerT: 0,
  boss: null,
  bossAggroed: false,
  skillEls: [],
  shopN: {},
  startPos: { x: 116.5 * TILE, y: 123.5 * TILE },
  cheats: { gold: false, hp: false, ghost: false, libera_tudo: false },
  auraT: 0,
  attackHeld: false,
  flags: {},
  popeHere: false,
  finished: false,
  bossesActive: [],
  crystals: {},
  sealsBroken: {},
  progressionGranted: {},
  progressLevel: 0,
  ending: null,
  loreDiscovered: { clero: [], templarios: [], mago: [] },
  comboStreak: 0,
  comboT: 0,
  visited: {},
  defeatedBosses: {},
  stats: { time: 0, kills: 0, bosses: 0, deaths: 0, dmgDealt: 0, dmgTaken: 0, maxCombo: 0, powerups: 0, exploration: 0, charity: 0, charitySolved: 0, breadDonated: 0 },
  // --- Sistema de salvamento ---
  saveSlot: 1,
  _lastAuto: 0,
  _loading: false,

  init() {
    this.canvas = byId('game');
    this.ctx = this.canvas.getContext('2d', { alpha: false });
    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.loadCollection();
    this.world = new World();

    this.npcs = NPC_DEFS.map(n => Object.assign({}, n, {
      px: n.x * TILE,
      py: n.y * TILE,
      bobT: rand(0, 6),
      eventDone: false,
      confessed: false
    })).concat(dungeonGates(), chestNpcs());
    this.zones = REGIONS.map(z => ({ name: z.name, x: z.x * TILE, y: z.y * TILE, w: z.w * TILE, h: z.h * TILE }));
    this.indoorNames = {};
    REGIONS.forEach(r => { if (r.indoor) this.indoorNames[r.name] = true; });

    // Obras de Caridade: NPCs carregados com o mundo (mesmo pipeline de saves).
    this.spawnCharityNpcs();

    this.bindInput();
    keepPanelsOnScreen();

    byId('btnRespawn').onclick = () => this.respawn();
    byId('btnCheats').onclick = () => this.toggleCheatMenu();
    byId('btnRecords').onclick = () => this.showRecords();
    byId('btnSaves').onclick = () => this.openSaveMenu();
    byId('btnQuickSave').onclick = () => this.openSaveMenu();

    this.buildMenu();
    // atrás do menu, o cenário da vila já fica pronto
    this.cam.x = this.startPos.x - this.cw / 2;
    this.cam.y = this.startPos.y - this.ch / 2;

    requestAnimationFrame(ts => { this.last = ts; this.loop(ts); });
  },

  // Desbloqueio de classes — regra centralizada (fácil de trocar no futuro).
  // Hoje: sequencial estrita dentro de cada casta. A primeira classe da casta é
  // livre; as seguintes exigem uma vitória com a classe ANTERIOR da própria
  // casta (progressão linear, em vez de tudo-ou-nada global entre castas).
  isClassUnlocked(subId) {
    // Cheat de desenvolvimento: libera todas as classes só nesta sessão.
    if (this.cheats.libera_tudo) return true;
    // O Papa é a classe secreta: só é jogável depois de comprado do Papa Leão XI
    // (20.000 moedas na raríssima aparição dele pelo mundo).
    if (subId === 'papa') return !!((this.loadRecords() || {}).popeUnlocked);
    const line = castaLine(SUBCLASSES[subId] && SUBCLASSES[subId].casta);
    const idx = line.indexOf(subId);
    if (idx <= 0) return true;
    const rec = this.loadRecords();
    const prev = rec.byClass && rec.byClass[line[idx - 1]];
    return !!(prev && prev.wins > 0);
  },

  // Classe cuja vitória desbloqueia subId (ou '' se já estiver livre).
  unlockHint(subId) {
    if (subId === 'papa') return 'O Papa (compre-o por 20.000 moedas quando ele aparecer no mundo)';
    const line = castaLine(SUBCLASSES[subId] && SUBCLASSES[subId].casta);
    const idx = line.indexOf(subId);
    if (idx <= 0) return '';
    return SUBCLASSES[line[idx - 1]].name;
  },

  // force=true (usado por cheats de desenvolvimento): inicia a classe ignorando
  // o bloqueio de seleção. Não desbloqueia nada permanentemente — o jogador só
  // joga aquela classe na sessão atual.
  startGame(subId, force) {
    const sub = SUBCLASSES[subId];
    if (!sub) return;
    // Coerência: jamais iniciar uma classe bloqueada, mesmo chamando direto.
    if (!force && !this.isClassUnlocked(subId)) {
      const req = this.unlockHint(subId);
      this.banner(`Classe bloqueada: vença com ${req} para desbloquear.`, '#ffd23f', 2.4);
      return;
    }
    this.setPlayerTheme(subId);
    this.sfx.unlock();
    this.state = 'play';
    this.monsters = [];
    this.projectiles = [];
    this.particles = [];
    this.texts = [];
    this.pickups = [];
    this.rings = [];
    this.churchRing = false;
    this.delayed = [];
    this.shopN = {};
    this.boss = null;
    this.bossAggroed = false;
    this.shake = 0;
    this.redFlash = 0;
    this.zoneTitle = '';
    this.flags = {};
    this.finished = false;
    this.bossesActive = [];
    this.crystals = {};
    this.sealsBroken = {};
    this.progressionGranted = {};
    this.ending = null;
    this.loreDiscovered = { clero: [], templarios: [], mago: [] };
    this.comboStreak = 0;
    this.comboT = 0;
    this.visited = {};
    this.defeatedBosses = {};
    this.progressLevel = 0;
    this.auraT = 0;
    this.stats = { time: 0, kills: 0, bosses: 0, deaths: 0, dmgDealt: 0, dmgTaken: 0, maxCombo: 0, powerups: 0, exploration: 0, killsByType: {}, charity: 0, charitySolved: 0, breadDonated: 0 };
    this.newRecords = [];
    this.zoneId = '';
    this.hotSel = 0;
    this.npcs = this.npcs.filter(n => n.id !== 'papa');
    this.npcs.forEach(n => { n.eventDone = false; n.confessed = false; delete n.talks; delete n.met; delete n.gave; });
    // Eventos raros: o Papa (10%) ou, mais raramente ainda, a visita de um Anjo
    // de Eclésia (7%). No máximo um evento raro por partida — o mapa continua
    // dominado pelos acontecimentos comuns, e cada aparição vira lembrança.
    this.popeHere = Math.random() < 0.1;
    if (this.popeHere) this.spawnPope();
    else if (Math.random() < 0.07) this.spawnAnjo();

    this.player = new Player(sub, this.startPos.x, this.startPos.y, this);
    this.dressPlayer();
    // O mouse é sempre a referência de mira: o alvo inicia na posição do jogador
    // e só se move quando o cursor se move. Andar não altera a direção da mira.
    this.mouseActive = true;
    this.mouseMoved = false;
    this.aim = { x: this.player.x, y: this.player.y };
    this.cam.x = this.startPos.x - this.cw / 2;
    this.cam.y = this.startPos.y - this.ch / 2;

    // Nova partida: o mundo é redefinido — barreiras de selos e árvores
    // destruídas não persistem entre runs.
    if (this.world.destroyedKeys.size) this.world.restoreEdits();
    this.world.resetSpawns();
    this.world.update(0.01, this);
    this.trip = null;

    this.pickups.push(new Pickup(112 * TILE, 119 * TILE, 'coin', 20));
    this.pickups.push(new Pickup(120 * TILE, 130 * TILE, 'heart'));

    byId('menu').classList.add('hidden');
    byId('hud').classList.remove('hidden');
    byId('death').classList.add('hidden');
    byId('pause').classList.add('hidden');
    byId('bossbar').classList.add('hidden');
    byId('results').classList.add('hidden');

    this.buildSkillbar();
    this.hud();
    // Autosave de nova partida: usa o primeiro slot livre para jamais apagar
    // um save de outra sessão sem querer (a escolha manual do slot é feita no
    // menu de salvamento — F5/O/botão). Durante um load o autosave é pulado.
    if (!this._loading) {
      const free = this.firstFreeSlot();
      if (free) this.saveSlot = free;
      this.saveGame(this.saveSlot || 1, true);
    }
    const welcome = () => this.banner('Bem-vindo à Vila de Pedra', '#ffe9b0', 3);
    if (force) {
      welcome();
    } else {
      byId('banner').classList.add('hidden');
      this.state = 'talk';
      this.showDialog(INTRO.title, INTRO.text, '<button class="btn" id="dlgOk">Começar</button>');
      byId('dlgOk').onclick = () => { this.closeDialog(); welcome(); };
    }
  },

  loop(ts) {
    const elapsed = Math.min((ts - this.last) / 1000, MAX_FRAME);
    this.last = ts;
    // Quadro lento vira vários passos curtos: o jogo não entra em câmera lenta.
    for (let left = elapsed; left > 0; left -= MAX_STEP) {
      const dt = Math.min(left, MAX_STEP);
      this.time += dt;
      if (this.state === 'play') this.update(dt);
    }
    this.travelTick();
    if (elapsed > 0) this.render();
    this.watchSpeed(elapsed);
    requestAnimationFrame(n => this.loop(n));
  },

  update(dt) {
    const p = this.player;
    p.update(dt, this);
    this.chargeTick(dt);
    this.dodgeTick(dt);
    this.contactHit();

    if (this.attackHeld && p.mw && p.mw.kind === 'auto' && p.attackCd <= 0) this.doAttack();

    if (this.cheats.gold) p.gold = Math.max(p.gold, 999999);
    if (this.cheats.hp) p.hp = p.maxHp;
    // Modo fantasma: atravessa paredes/obstáculos (world.move) e reaplica o
    // flag a cada frame (cobre nova partida/respawn dentro da sessão).
    p.ghost = this.cheats.ghost;

    this.stats.time += dt;

    // combo timer
    if (this.comboT > 0) {
      this.comboT -= dt;
      if (this.comboT <= 0) this.comboStreak = 0;
    }

    // veneno: dano contínuo que só dispara em intervalos fixos (1 tick por segundo),
    // para nunca aplicar múltiplos golpes em sequência no mesmo frame.
    // Imortalidade (modo fantasma) e a Confissão também blindam contra o veneno.
    if (p.status.venom > 0 && !this.cheats.ghost && p.status.immune <= 0) {
      p.status.venom -= dt;
      p.status.venomCd = (p.status.venomCd || 0) - dt;
      if (p.status.venomCd <= 0) {
        p.status.venomCd = 1;
        const vd = Math.ceil((Math.round(p.maxHp * 0.01) + 1) * (this.isDodging() ? DODGE_DAMAGE : 1));
        p.hp -= vd;
        this.text(p.x, p.y - 20, '-' + vd, '#9a4b8a', 13);
        if (p.hp <= 0) { p.hp = 0; this.death(); }
      }
    }

    // Reduzir fadiga após proclamação da palavra
    if (p.status.fatigue > 0) {
      p.status.fatigue -= dt;
      if (p.status.fatigue <= 0) {
        p.status.fatigue = 0;
        p.int = Math.max(0, p.int - 5); // remover bônus temporário de inteligência
      }
    }

    const au = p.sub.aura;
    if (au && !p.dying) this.tickAura(dt);

    for (const m of this.monsters) m.update(dt, this);
    this.monsters = this.monsters.filter(m => !m.dead && !this.isAbandonedMinion(m));
    this.bossesActive = this.bossesActive.filter(m => !m.dead);

    for (const pr of this.projectiles) pr.update(dt, this);
    this.projectiles = this.projectiles.filter(pr => !pr.dead);

    for (let i = this.delayed.length - 1; i >= 0; i--) {
      const d = this.delayed[i];
      d.t -= dt;
      if (d.t <= 0) { d.fn(); this.delayed.splice(i, 1); }
    }

    this.world.update(dt, this);

    this.pickups = this.pickups.filter(pk => !pk.update(dt, this));

    for (const pa of this.particles) pa.update(dt);
    this.particles = this.particles.filter(pa => pa.life > 0);
    for (const tx of this.texts) tx.update(dt);
    this.texts = this.texts.filter(tx => tx.life > 0);
    for (const r of this.rings) r.update(dt);
    this.rings = this.rings.filter(r => r.life > 0);

    this.npcs.forEach(n => { n.bobT += dt; });

    // Nova lógica: aura da Igreja Central protege a cidade
    this.churchAura();

    // Obras de Caridade: hazard de proximidade e contador de escolta.
    this.charityTick(dt);

    this.checkZone();

    this.shake = Math.max(0, this.shake - dt * 30);
    if (this.shake > 15) this.shake = 15; // limite máximo de tremor para nãoOfuscar a visão
    this.redFlash = Math.max(0, this.redFlash - dt * 0.7);
    if (this.bannerT > 0) { this.bannerT -= dt; if (this.bannerT <= 0) byId('banner').classList.add('hidden'); }

    const sx = lerp(this.cam.x, p.x - this.cw / 2, Math.min(1, dt * 6));
    const sy = lerp(this.cam.y, p.y - this.ch / 2, Math.min(1, dt * 6));
    const ww = this.world.cols * TILE, wh = (p.y < SURFACE_H * TILE ? SURFACE_H : this.world.rows) * TILE;
    this.cam.x = clamp(sx, 0, Math.max(0, ww - this.cw));
    this.cam.y = clamp(sy, 0, Math.max(0, wh - this.ch));
    this.updateAim();

    const npc = this.npcNear();
    const it = byId('interact');
    if (npc !== this.interactNpc) {
      this.interactNpc = npc;
      it.classList.toggle('hidden', !npc);
      if (npc) it.innerHTML = `<kbd>E</kbd> ${npc.action || `Falar com ${npc.name}`}`;
    }

    this.hudT = (this.hudT || 0) - dt;
    if (this.hudT <= 0) { this.hudT = HUD_INTERVAL; this.hud(); }
  },

  // Invocados não têm ponto de nascimento: sem isto, ficariam vivos para sempre.
  isAbandonedMinion(m) {
    return m.summoned && Math.hypot(m.x - this.player.x, m.y - this.player.y) > MINION_LEASH;
  },

  pause(v) {
    this.state = v ? 'paused' : 'play';
    byId('pause').classList.toggle('hidden', !v);
  },

  toggleMute() {
    this.sfx.muted = !this.sfx.muted;
    this.banner(this.sfx.muted ? 'Som desativado (M)' : 'Som ativado (M)', '#fff', 1);
  },

  banner(msg, color, dur) {
    const b = byId('banner');
    b.textContent = msg;
    b.style.color = color || '#fff';
    b.classList.remove('hidden');
    this.bannerT = dur || 2.5;
  },

};

GAME.sfx = sfx;
Object.assign(GAME, menu, hud, theme, dialog, buildings, shops, records, inventory, cheats, cheatMenu, interactions, travel, dodge, mageTricks, chests, collectionSystem, tailor, input, zones, combat, effects, render, quality, playerDamage, enemyCombat, bosses, progression, saves, charity);

export { GAME };
