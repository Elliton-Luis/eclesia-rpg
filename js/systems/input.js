import { ZOOM } from '../data/constants.js';
import { DEV } from '../dev.js';
import { byId } from '../dom.js';

export const input = {
  bindInput() {
    window.addEventListener('keydown', e => this.keydown(e));
    window.addEventListener('keyup', e => { this.keys[e.code] = false; if (e.code === 'Digit1' || e.code === 'KeyX') this.attackHeld = false; });
    this.canvas.addEventListener('mousemove', e => this.mousemove(e));
    this.canvas.addEventListener('mousedown', e => this.mousedown(e));
    // Rodinha do mouse: seleciona os slots da Hotbar ciclicamente. Scroll para
    // CIMA volta para o slot anterior; para BAIXO avança (ex.: 1←2←… e 1→2→…).
    this.canvas.addEventListener('wheel', e => { if (this.state === 'play') { e.preventDefault(); this.scrollHot(e.deltaY < 0 ? -1 : 1); } });
    // O scroll também funciona quando o cursor está sobre a própria Hotbar.
    byId('skillbar').addEventListener('wheel', e => { if (this.state === 'play') { e.preventDefault(); this.scrollHot(e.deltaY < 0 ? -1 : 1); } });
    window.addEventListener('mouseup', () => { this.attackHeld = false; });

    const cheatInput = byId('cheatInput');
    cheatInput.addEventListener('keydown', e => {
      if (e.code === 'Enter') {
        this.runCheat(cheatInput.value);
        cheatInput.value = '';
        this.toggleCheatBar(false);
      } else if (e.code === 'Escape') {
        this.toggleCheatBar(false);
      }
    });
  },

  keydown(e) {
    const typing = document.activeElement === byId('cheatInput');
    if (DEV && e.code === 'F3') { e.preventDefault(); this.toggleCheatBar(); return; }
    if (typing) return;
    if (DEV && e.code === 'F2') { e.preventDefault(); this.toggleCheatMenu(); return; }

    // Em estados de overlay (diálogo/loja/forja/etc.), bloqueamos as teclas de
    // jogo para não dispararem combate/movimento, mas deixamos Escape/Enter livres.
    const inOverlay = this.state === 'talk' || this.state === 'building' ||
      this.state === 'shop' || this.state === 'forge' || this.state === 'skills' ||
      this.state === 'guide' || this.state === 'bossintro' || this.state === 'cheats' ||
      this.state === 'inventory' || this.state === 'map';

    if (inOverlay) {
      if (e.code === 'Escape' && !byId('cheatmenu').classList.contains('hidden')) { e.preventDefault(); this.closeCheatMenu(); return; }
      if (e.code === 'Escape') { e.preventDefault(); this.closeOverlay(); return; }
      if (e.code === 'KeyI' && this.state === 'inventory') { e.preventDefault(); this.closeOverlay(); return; }
      if (e.code === 'KeyM' && this.state === 'map') { e.preventDefault(); this.closeOverlay(); return; }
      if (e.code === 'Enter' && this.state === 'bossintro') { e.preventDefault();
        byId('bossintro').classList.add('hidden'); this.state = 'play'; return; }
      return; // ignore qualquer outra tecla de jogo durante overlays
    }

    this.keys[e.code] = true;
    this.sfx.unlock();

    if (this.state === 'play') {
      if (e.code === 'Space') { e.preventDefault(); this.startDodge(); }
      if (e.code === 'Digit1') { this.attackHeld = true; this.useSlot(0); }
      if (e.code === 'KeyX') { this.attackHeld = true; this.doAttack(); }
      if (e.code === 'KeyE') this.tryInteract();
      if (e.code === 'KeyF') this.useFulmen();
      if (e.code === 'KeyI') this.openInventory();
      if (e.code === 'KeyP') this.pause(true);
      if (e.code === 'KeyM') this.openMap();
      if (e.code === 'KeyG') this.openGraces();
      if (e.code === 'KeyN') this.toggleMute();
      if (e.code === 'KeyH') this.useSupremeKey();
      // F5 abre o menu de salvamento (escolher o slot) e F9 continua o slot atual.
      if (e.code === 'F5') { e.preventDefault(); this.openSaveMenu(); return; }
      if (e.code === 'F9') { e.preventDefault(); this.loadGame(this.saveSlot || 1); return; }
      // O também abre o menu de salvamento dentro do jogo.
      if (e.code === 'KeyO') { e.preventDefault(); this.openSaveMenu(); return; }
      // Teclas 2–9 e 0 selecionam o slot; tecla "1" (Digit1) ativa o ataque principal.
      if (e.code.indexOf('Digit') === 0) {
        if (e.code === 'Digit1') {
          this.useSlot(0);
        } else {
          const n = e.code === 'Digit0' ? 10 : parseInt(e.code.slice(5), 10);
          if (n >= 2 && n <= this.HOTBAR_SLOTS) this.selectHot(n - 1);
        }
      }
    } else if (this.state === 'paused') {
      if (e.code === 'KeyP' || e.code === 'Escape') this.pause(false);
      if (e.code === 'KeyO') { e.preventDefault(); this.openSaveMenu(); }
    } else if (this.state === 'death') {
      if (e.code === 'Enter' || e.code === 'Escape') this.respawn();
    } else if (this.state === 'win') {
      if (e.code === 'Enter' || e.code === 'Escape') this.toMenu();
    }
  },

  mousemove(e) {
    this.trackMouse(e);
  },

  trackMouse(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = (e.clientX - rect.left) / ZOOM;
    this.mouse.y = (e.clientY - rect.top) / ZOOM;
    this.mouseActive = true;
    this.mouseMoved = true;
    this.updateAim();
  },

  // A mira segue o cursor na tela, mesmo quando só a câmera se move.
  updateAim() {
    if (!this.mouseMoved) return;
    this.aim.x = this.mouse.x + this.cam.x;
    this.aim.y = this.mouse.y + this.cam.y;
  },

  mousedown(e) {
    this.trackMouse(e);
    this.sfx.unlock();
    // Botão esquerdo do mouse = ativar o slot atualmente selecionado na Hotbar
    // (seleção feita pelo scroll). Slot 0 (tecla "1") = ataque principal.
    if (this.state === 'play') this.useSlot(this.hotSel);
  },
};
