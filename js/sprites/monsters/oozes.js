export const oozes = {
  slime(ctx, m, { col, t }) {
    const r = m.w / 2;
    // balanço gelatinoso sutil
    const j = Math.sin(t * 4) * 1.2;
    const sq = Math.sin(t * 2.5) * 0.5;
    // sombra no chão
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.95, r * 0.7, r * 0.12, 0, 0, 6.283);
    ctx.fill();
    // corpo arredondado simples (sem boca)
    ctx.fillStyle = col;
    ctx.beginPath();
    // Forma arredondada convexa - quase círculo achatado embaixo
    ctx.ellipse(0, r * 0.15, r * 0.95, r * 0.75 + j, 0, 0, 6.283);
    ctx.fill();
    // Sombreamento interno (mais escuro embaixo)
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.35, r * 0.55, r * 0.25, 0, 0, Math.PI);
    ctx.fill();
    // Reflexo/barriga
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.1, r * 0.35, r * 0.18, 0, 0, 6.283);
    ctx.fill();
    // Brilho no topo
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.2, -r * 0.35, r * 0.18, r * 0.1, -0.5, 0, 6.283);
    ctx.fill();
    // Olhos amarelos brilhantes (sem boca)
    const eyeY = -r * 0.05;
    const eyeX = r * 0.22;
    // Olho esquerdo
    ctx.fillStyle = '#ffeb3b';
    ctx.beginPath(); ctx.arc(-eyeX + m.facing * 0.8, eyeY, r * 0.16, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-eyeX + m.facing * 1.2, eyeY - 1, r * 0.05, 0, 6.283); ctx.fill();
    // Olho direito
    ctx.fillStyle = '#ffeb3b';
    ctx.beginPath(); ctx.arc(eyeX + m.facing * 0.8, eyeY, r * 0.16, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(eyeX + m.facing * 1.2, eyeY - 1, r * 0.05, 0, 6.283); ctx.fill();
    // Bolinha pequena no topo da cabeça
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(0, -r * 0.65, r * 0.18, 0, 6.283); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.arc(-r * 0.05, -r * 0.7, r * 0.06, 0, 6.283); ctx.fill();
    // Gotinha caindo ocasional
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.6;
    const drip = Math.sin(t * 2 + 1) > 0.6 ? Math.sin(t * 6) : 0;
    if (drip > 0) {
      ctx.beginPath();
      ctx.arc(0, r * 0.4 + drip * 8, 2, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  },

  lodo_corrupto(ctx, m, { col, t }) {
    const r = m.w / 2;
    // poça rastejante
    ctx.fillStyle = '#3a5a2f';
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.55, r * 0.9, r * 0.35, 0, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
    // corpo gosmento
    const wob = Math.sin(t * 5) * r * 0.12;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-r, r * 0.3);
    ctx.bezierCurveTo(-r, r * 0.8, r, r * 0.8, r, r * 0.3);
    ctx.bezierCurveTo(r * 0.7, -r * 0.4 + wob * 0.4, -r * 0.7, -r * 0.4 - wob * 0.4, -r, r * 0.3);
    ctx.fill();
    // brilho tóxico
    ctx.fillStyle = '#7aff6a';
    ctx.globalAlpha = 0.5 + Math.sin(t * 6) * 0.3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(-8 + i * 8, -6 + (i % 2) * 5, 2.5, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // olhos amarelos injetados
    ctx.fillStyle = '#d8ff70';
    ctx.beginPath(); ctx.arc(-3, -2, 2.2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -2, 2.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-3, -2, 1, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -2, 1, 0, 6.283); ctx.fill();
    // gotas escorrendo
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6 + wob, r * 0.5); ctx.lineTo(-6 + wob, r * 0.75);
    ctx.moveTo(5 - wob, r * 0.5); ctx.lineTo(5 - wob, r * 0.8);
    ctx.stroke();
  },

  fogo_fatuo(ctx, m, { t }) {
    const ph = t * 4 + m.x * 0.01;
    ctx.globalAlpha = 0.8 + Math.sin(ph) * 0.2;
    // halo espectral
    ctx.strokeStyle = 'rgba(200,255,140,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 13 + Math.sin(ph) * 2, 0, 6.283);
    ctx.stroke();
    // corpo flutuante
    ctx.fillStyle = '#a8d860';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.quadraticCurveTo(-9, -4, -7, 6);
    ctx.quadraticCurveTo(-3, 12, 0, 8);
    ctx.quadraticCurveTo(3, 12, 7, 6);
    ctx.quadraticCurveTo(9, -4, 0, -12);
    ctx.fill();
    ctx.fillStyle = '#d8ffa0';
    ctx.beginPath();
    ctx.arc(0, -2, 4, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-2, -4, 1.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -4, 1.4, 0, 6.283); ctx.fill();
    // cauda de faíscas
    ctx.fillStyle = 'rgba(216,255,160,0.5)';
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.arc(-6 - i * 4, 6 + i * 4 + Math.sin(ph + i) * 2, 1.6, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  },

  bomber(ctx, m, { col, dark, t }) {
    const blink = Math.floor(t * 8) % 2 === 0;
    // corpo de bomba
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(0, 1, 12, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, 0, 10.5, 0, 6.283);
    ctx.fill();
    // tampo metálico
    ctx.fillStyle = dark;
    ctx.fillRect(-6, -5, 12, 10);
    // pavio com faísca piscando
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.quadraticCurveTo(4, -15, 2, -17);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = blink ? '#fff' : '#ffb020';
    ctx.beginPath();
    ctx.arc(2, -18, 3, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.arc(2, -18, 1.4, 0, 6.283);
    ctx.fill();
    // olhos em parafuso
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-3, -3, 2.2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -3, 2.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(-3.6, -3.4, 1.2, 1.2);
    ctx.fillRect(2.4, -3.4, 1.2, 1.2);
    // rebites
    ctx.fillStyle = dark;
    ctx.fillRect(-9, 5, 2, 2);
    ctx.fillRect(7, 5, 2, 2);
  },

  homunculo(ctx, m, { col, dark, t }) {
    // corpo de frasco redondo
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 2, 11, 9, 0, 0, 6.283);
    ctx.fill();
    // líquido interior
    ctx.fillStyle = '#7ae0a0';
    ctx.globalAlpha = 0.4;
    ctx.beginPath();
    ctx.ellipse(0, 3, 9, 6, 0, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
    // tampão de cortiça
    ctx.fillStyle = '#a8723a';
    ctx.fillRect(-4, -6, 8, 4);
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-3, -7, 6, 2);
    // olhos grandes de experimento
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-3, -8, 2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -8, 2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#4b3a2a';
    ctx.beginPath(); ctx.arc(-3, -8, 1, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -8, 1, 0, 6.283); ctx.fill();
    // bolhas subindo
    ctx.strokeStyle = 'rgba(122,224,160,0.6)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 2; i++) {
      const by = 6 - ((t * 2 + i * 6) % 12);
      ctx.beginPath();
      ctx.arc(-3 + i * 6, by, 1.4, 0, 6.283);
      ctx.stroke();
    }
    // membros
    ctx.fillStyle = dark;
    ctx.fillRect(-2, 8, 4, 3);
    ctx.fillRect(-4, 10, 3, 2);
    ctx.fillRect(1, 10, 3, 2);
  },
};
