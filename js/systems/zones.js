import { TILE } from '../data/constants.js';
import { REGIONS } from '../data/regions.js';
import { LORE_ZONE } from '../data/lore.js';
import { byId } from '../dom.js';

export const zones = {
  churchAura() {
    const p = this.player;
    if (!p) return;
    // Centro fixo da cidade: levemente deslocado para baixo e direita da posição original
    // Original: gx 117, gy 118 -> Novo: gx 118, gy 120 (um tile para baixo e um para a direita)
    const CITY_CENTER_GX = 118;
    const CITY_CENTER_GY = 120;
    const gx = Math.floor(p.x / TILE);
    const gy = Math.floor(p.y / TILE);
    // Aura da Igreja Central: barreira fixa ao redor da cidade
    // O jogador pode entrar e sair livremente; monstros que entrarem são purificados
    // Raio de 20 tiles (640px) - área de proteção da igreja
    const inCity = gx >= 90 && gx <= 160 && gy >= 80 && gy <= 160;
    // Círculo estático único (desenhado no render) marcando o domínio da igreja.
    // Antes era criado um anel animado por frame, gerando dezenas de círculos
    // sobrepostos e travando o jogo. O funcionamento (proteção) é o mesmo.
    this.churchRing = inCity;
    if (inCity) {
      const cx = CITY_CENTER_GX * TILE;  // posição FIXA do centro da cidade (3776 pixels)
      const cy = CITY_CENTER_GY * TILE;
      // Monstros dentro da barreira (20 tiles = 640px) morrem silenciosamente, sem drop
      for (const m of this.monsters) {
        if (m.dead) continue;
        const d = Math.hypot(m.x - cx, m.y - cy);
        if (d <= 640) {
          m.hp = 0;
          m.dying = true;
          m.dieT = 0.1;
          m.dead = true;
          this.stats.churchProtected = (this.stats.churchProtected || 0) + 1;
        }
      }
      this.monsters = this.monsters.filter(m => !m.dead);
    }
  },

  checkZone() {
    const p = this.player;
    let name = '';
    for (const z of this.zones) {
      if (p.x >= z.x && p.x <= z.x + z.w && p.y >= z.y && p.y <= z.y + z.h) name = z.name;
    }
    if (name !== this.zoneTitle) {
      this.zoneTitle = name;
      this.zoneT = 2.2;
      if (name && !this.visited[name]) { this.visited[name] = true; this.stats.exploration++; }
      // Autosave ao entrar numa região nova (ou ao trocar de região).
      if (this.saveSlot && !this._loading) this.saveGame(this.saveSlot, true);
      // Mensagem ao entrar na área de proteção da igreja
      if (name === 'Cidade') {
        const msgEl = document.createElement('div');
        msgEl.id = 'church-protection-msg';
        msgEl.textContent = 'VOCÊ ENTROU NA AREA DE PROTEÇÃO DA IGREJA';
        msgEl.style.position = 'absolute';
        msgEl.style.top = '20px';
        msgEl.style.left = '50%';
        msgEl.style.transform = 'translateX(-50%)';
        msgEl.style.color = '#ffff00';
        msgEl.style.fontWeight = '800';
        msgEl.style.letterSpacing = '4px';
        msgEl.style.textShadow = '0 0 12px rgba(0, 0, 0, 0.9), 0 2px 4px rgba(0, 0, 0, 0.7)';
        msgEl.style.transition = 'opacity 2s, top 0.5s';
        msgEl.style.opacity = '1';
        const existing = document.getElementById('church-protection-msg');
        if (existing) existing.remove();
        document.body.appendChild(msgEl);
        setTimeout(() => {
          msgEl.style.top = '0px';
          msgEl.style.opacity = '0';
        }, 100);
        setTimeout(() => msgEl.remove(), 2200);
      }
      const el = byId('zonetitle');
      el.textContent = name;
      el.classList.remove('show');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
      this.unlockZoneLore(name);
    }
    if (this.zoneT > 0) {
      this.zoneT -= 1 / 60;
      if (this.zoneT <= 0) byId('zonetitle').classList.remove('show');
    }
  },

  unlockZoneLore(zoneName) {
    const casta = this.player ? this.player.sub.casta : null;
    if (!casta) return;
    const zones = LORE_ZONE[casta];
    if (!zones) return;
    for (const [zid, loreId] of zones) {
      const r = REGIONS.find(reg => reg.id === zid);
      if (r && r.name === zoneName) this.discoverLore(casta, loreId);
    }
  },
};
