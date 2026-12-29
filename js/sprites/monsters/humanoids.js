export const humanoids = {
  goblin(ctx, m, { col, dark }) {
    // orelhas pontudas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.lineTo(-11, -18);
    ctx.lineTo(-3, -9);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(6, -8);
    ctx.lineTo(11, -18);
    ctx.lineTo(3, -9);
    ctx.closePath();
    ctx.fill();
    // corpo/trapos
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-9, -4); ctx.lineTo(-6, 14); ctx.lineTo(-2, 10); ctx.lineTo(2, 14); ctx.lineTo(9, -4); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.fillRect(-6, -10, 12, 16);
    ctx.fillStyle = dark;
    ctx.fillRect(-6, 2, 3, 10);
    // braços
    ctx.fillStyle = col;
    ctx.fillRect(-10, -6, 3, 8);
    ctx.fillRect(7, -6, 3, 8);
    // cabeça
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -13, 7.5, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.fillRect(-7.5, -15, 15, 2);
    // olhos
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(-2.6, -14, 1.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2.6, -14, 1.6, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-2.6, -14, 0.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2.6, -14, 0.8, 0, 6.283); ctx.fill();
    // dentes
    ctx.fillStyle = '#fff';
    ctx.fillRect(-2, -10, 1.2, 2);
    ctx.fillRect(1, -10, 1.2, 2);
    // faca
    ctx.strokeStyle = '#c8c8c8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(8, -5); ctx.lineTo(12, -10);
    ctx.stroke();
  },

  archer(ctx, m, { col, dark }) {
    // capuz de goblin arqueiro
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-11, -6); ctx.lineTo(-15, -15); ctx.lineTo(-4, -9); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(11, -6); ctx.lineTo(15, -15); ctx.lineTo(4, -9); ctx.closePath();
    ctx.fill();
    // cabeça
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -2, 9, 0, 6.283);
    ctx.fill();
    // capuz puxado
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(0, -5, 9.5, Math.PI * 0.95, Math.PI * 2.05);
    ctx.fill();
    ctx.fillRect(-9.5, -5, 19, 3);
    // olhos
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-3, -4, 1.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -4, 1.4, 0, 6.283); ctx.fill();
    // arco
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, -2, 12, -1.1, 1.1);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(5, -11); ctx.lineTo(9, 2);
    ctx.stroke();
    // gibão + aljava
    ctx.fillStyle = dark;
    ctx.fillRect(-8, 6, 5, 10);
    ctx.fillRect(3, 6, 5, 10);
    ctx.fillStyle = col;
    ctx.fillRect(-8, 6, 5, 8);
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-11, 4, 3, 9);
  },

  shaman(ctx, m, { col, dark }) {
    // manto ritual
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-10, -4); ctx.lineTo(-13, 14); ctx.lineTo(13, 14); ctx.lineTo(10, -4); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-8, -4); ctx.lineTo(-10, 13); ctx.lineTo(10, 13); ctx.lineTo(8, -4); ctx.closePath();
    ctx.fill();
    // dorso
    ctx.fillStyle = dark;
    ctx.fillRect(-2, -4, 4, 16);
    // cabeça
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -10, 6.5, 0, 6.283);
    ctx.fill();
    // penacho tribal
    ctx.fillStyle = '#e8d8b0';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 3, -16); ctx.lineTo(i * 4, -23); ctx.lineTo(i * 1.5, -17);
      ctx.closePath();
      ctx.fill();
    }
    // olhos de magia
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(-2, -11, 1.5, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -11, 1.5, 0, 6.283); ctx.fill();
    // colar de ossos
    ctx.fillStyle = '#fff';
    for (let i = -2; i <= 2; i++) ctx.fillRect(i * 2.4 - 0.6, -4, 1.2, 1.6);
    // cajado com crânio
    ctx.strokeStyle = '#6b4a2b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, 14); ctx.lineTo(12, -12);
    ctx.stroke();
    ctx.fillStyle = '#d9d0c0';
    ctx.beginPath();
    ctx.arc(12, -14, 3, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(11, -15, 0.9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(13, -15, 0.9, 0, 6.283); ctx.fill();
    // penduricalhos
    ctx.fillStyle = '#c76bd8';
    ctx.fillRect(9, 4, 2, 2);
    ctx.fillRect(9, 9, 2, 2);
  },

  soldado_leal(ctx, m, { col }) {
    // capacete com crista
    ctx.fillStyle = '#8a8a96';
    ctx.beginPath();
    ctx.arc(0, -9, 10, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -8, 8, 0, 6.283);
    ctx.fill();
    // viseira
    ctx.fillStyle = '#2a2a35';
    ctx.beginPath();
    ctx.ellipse(0, -7, 6.5, 3.4, 0, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(-2, -7, 1, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -7, 1, 0, 6.283); ctx.fill();
    // crista vermelha
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(0, -17); ctx.quadraticCurveTo(4, -22, 1, -24); ctx.quadraticCurveTo(0, -20, -4, -22); ctx.quadraticCurveTo(-2, -17, 0, -16);
    ctx.fill();
    // peitoral
    ctx.fillStyle = '#4a4a55';
    ctx.fillRect(-11, 0, 22, 12);
    ctx.beginPath();
    ctx.moveTo(-11, 0); ctx.lineTo(-13, -4); ctx.lineTo(13, -4); ctx.lineTo(11, 0); ctx.closePath();
    ctx.fill();
    // brasão
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(0, 4); ctx.lineTo(-3, 8); ctx.lineTo(3, 8); ctx.closePath();
    ctx.fill();
    // espada longa
    ctx.fillStyle = '#b5651d';
    ctx.fillRect(8, -12, 3, 20);
    ctx.fillStyle = '#d0d0dc';
    ctx.fillRect(9, -18, 1.6, 12);
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(7, -16, 5, 2);
  },

  guarda_arquebus(ctx, m, { col, dark, t }) {
    // morrião + capa
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -8, 8, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.fillRect(-7, -3, 14, 10);
    // morrião de aço
    ctx.fillStyle = '#6a6a76';
    ctx.beginPath();
    ctx.arc(0, -10, 8.5, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-8.5, -10, 17, 2);
    ctx.fillStyle = '#4a4a55';
    ctx.fillRect(-9, -13, 18, 3);
    ctx.fillRect(-6, -16, 12, 3);
    // viseira
    ctx.fillStyle = '#2a2a35';
    ctx.fillRect(-5, -8, 10, 2);
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-2, -9, 1.2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -9, 1.2, 0, 6.283); ctx.fill();
    // arquebus
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(7, -2, 14, 4);
    ctx.fillStyle = '#222';
    ctx.fillRect(7, 2, 14, 3);
    ctx.fillStyle = '#6a6a76';
    ctx.fillRect(19, -4, 3, 8);
    // faísca na mecha
    ctx.fillStyle = '#ffb020';
    ctx.globalAlpha = 0.5 + Math.sin(t * 10) * 0.3;
    ctx.beginPath(); ctx.arc(12, -3, 1.6, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    // coldre
    ctx.fillStyle = '#5a3a2a';
    ctx.fillRect(-10, 6, 4, 8);
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(-10, 4, 4, 2);
  },

  demoninho(ctx, m, { col, dark, t }) {
    // asinhas de morcego
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-5, -4); ctx.lineTo(-12, -8 + Math.sin(t * 8) * 2); ctx.lineTo(-6, 0); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(5, -4); ctx.lineTo(12, -8 + Math.cos(t * 8) * 2); ctx.lineTo(6, 0); ctx.closePath();
    ctx.fill();
    // corpo
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-10, 8); ctx.lineTo(-7, -4); ctx.lineTo(0, -10); ctx.lineTo(7, -4); ctx.lineTo(10, 8); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -2, 8, 0, 6.283);
    ctx.fill();
    // chifrinhos
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.moveTo(-5, -9); ctx.lineTo(-3, -16); ctx.lineTo(1, -9); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(5, -9); ctx.lineTo(3, -16); ctx.lineTo(-1, -9); ctx.closePath();
    ctx.fill();
    // olhos brilhantes
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-2, -4, 1.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -4, 1.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(-2, -4, 0.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -4, 0.8, 0, 6.283); ctx.fill();
    // presas
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-1.6, -1); ctx.lineTo(-2.4, 2); ctx.lineTo(-0.4, 0.4); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1.6, -1); ctx.lineTo(2.4, 2); ctx.lineTo(0.4, 0.4); ctx.closePath();
    ctx.fill();
    // cauda com ponta
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 5); ctx.quadraticCurveTo(2, 8, 0, 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.quadraticCurveTo(-3, 9, 0, 11); ctx.stroke();
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(0, 12, 1.6, 0, 6.283); ctx.fill();
  },
};
