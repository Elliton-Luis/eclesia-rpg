export const undead = {
  skeleton(ctx, m, { col, dark, t }) {
    // crânio
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -10, 8, 0, 6.283);
    ctx.fill();
    // mandíbula
    ctx.fillStyle = col;
    ctx.fillRect(-6, -4, 12, 4);
    // órbitas (fogo espectral)
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.ellipse(-2.8, -12, 2, 2.6, 0, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.ellipse(2.8, -12, 2, 2.6, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#7ad0ff';
    ctx.globalAlpha = 0.7 + Math.sin(t * 6) * 0.3;
    ctx.beginPath(); ctx.arc(-2.8, -12, 0.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2.8, -12, 0.8, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    // nariz
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.moveTo(0, -10); ctx.lineTo(-1.4, -7); ctx.lineTo(1.4, -7);
    ctx.closePath();
    ctx.fill();
    // coluna + costelas
    ctx.fillStyle = col;
    ctx.fillRect(-1, -4, 2, 16);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(0, -2 + i * 5, 6, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
    // braços
    ctx.fillStyle = col;
    ctx.fillRect(-8, -4, 3, 14);
    ctx.fillRect(6, -4, 3, 14);
    ctx.fillStyle = dark;
    ctx.fillRect(-8, 8, 3, 4);
    ctx.fillRect(6, 8, 3, 4);
    // pernas
    ctx.fillStyle = col;
    ctx.fillRect(-5, 10, 3, 8);
    ctx.fillRect(3, 10, 3, 8);
    // espada
    ctx.strokeStyle = '#9aa0ac';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(7, 4); ctx.lineTo(7, -8);
    ctx.stroke();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(5.4, 2); ctx.lineTo(8.6, 2);
    ctx.stroke();
  },

  zumbi(ctx, m, { col, dark }) {
    // corpo podre
    ctx.fillStyle = dark;
    ctx.fillRect(-8, 2, 16, 8);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -6, 9, 0, 6.283);
    ctx.fill();
    // ferida exposta
    ctx.fillStyle = '#7a4a3a';
    ctx.beginPath();
    ctx.arc(4, -3, 2, 0, 6.283);
    ctx.fill();
    // olhos amarelados
    ctx.fillStyle = '#e8e07a';
    ctx.beginPath(); ctx.arc(-3, -8, 2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -8, 2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-3, -8, 0.9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -8, 0.9, 0, 6.283); ctx.fill();
    // boca entreaberta
    ctx.fillStyle = '#4b3a2a';
    ctx.fillRect(-4, -3, 8, 2);
    ctx.fillStyle = '#fff';
    ctx.fillRect(-2, -2, 1.2, 1.4);
    ctx.fillRect(1, -2, 1.2, 1.4);
    // cabelo despenteado
    ctx.fillStyle = '#4b5a3a';
    ctx.beginPath();
    ctx.moveTo(-4, -16); ctx.lineTo(0, -22); ctx.lineTo(4, -16); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4b5a3a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-4, -15); ctx.lineTo(-7, -19);
    ctx.moveTo(4, -15); ctx.lineTo(7, -19);
    ctx.stroke();
    // braços esticados (clássico zumbi)
    ctx.fillStyle = col;
    ctx.fillRect(-8, -2, 4, 10);
    ctx.fillRect(5, -2, 4, 10);
    ctx.fillStyle = '#6a5a3a';
    ctx.fillRect(-9, -3, 5, 2);
    ctx.fillRect(5, -3, 5, 2);
    // sangue
    ctx.fillStyle = '#a03a2a';
    ctx.beginPath(); ctx.arc(-6, 8, 1.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(7, 8, 1.3, 0, 6.283); ctx.fill();
  },

  mumia(ctx, m, { dark, t }) {
    // corpo enfaixado
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(0, -6, 8, 0, 6.283);
    ctx.fill();
    ctx.fillRect(-7, 0, 14, 12);
    // bandagens
    ctx.fillStyle = '#e8e0c8';
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(-7, 2 + i * 4, 14, 2);
    }
    ctx.fillStyle = '#c8bda0';
    ctx.fillRect(-8, -2, 4, 6);
    ctx.fillRect(4, -2, 4, 6);
    ctx.fillRect(-7, 12, 5, 2);
    ctx.fillRect(2, 12, 5, 2);
    // bandagem solta na cabeça
    ctx.fillStyle = '#e8e0c8';
    ctx.beginPath();
    ctx.moveTo(5, -12); ctx.lineTo(9, -18); ctx.lineTo(7, -10); ctx.closePath();
    ctx.fill();
    // olhos vazados
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(-2, -7, 1.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -7, 1.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#c76bd8';
    ctx.globalAlpha = 0.6 + Math.sin(t * 4) * 0.3;
    ctx.beginPath(); ctx.arc(-2, -7, 0.9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -7, 0.9, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    // poeira antiga
    ctx.fillStyle = 'rgba(230,220,180,0.5)';
    ctx.beginPath(); ctx.arc(6, 8, 1.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(-6, 9, 1.1, 0, 6.283); ctx.fill();
  },

  morteiro(ctx, m, { col, dark }) {
    // corpo metálico
    ctx.fillStyle = dark;
    ctx.fillRect(-9, 0, 18, 10);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -8, 9, 0, 6.283);
    ctx.fill();
    // boné da boca do canhão
    ctx.fillStyle = '#2b2b33';
    ctx.fillRect(-11, -16, 22, 3);
    ctx.fillRect(-9, -19, 18, 3);
    // olhos de alvo
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-2, -10, 2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -10, 2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-2, -10, 0.9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -10, 0.9, 0, 6.283); ctx.fill();
    // boca do canhão
    ctx.fillStyle = '#1a1a22';
    ctx.beginPath();
    ctx.ellipse(0, -8, 3.4, 2, 0, 0, 6.283);
    ctx.fill();
    // munição flamejante
    ctx.fillStyle = '#ffb020';
    ctx.beginPath();
    ctx.arc(7, -16, 3, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(7, -16, 1.4, 0, 6.283); ctx.fill();
    // pernas de tripé
    ctx.fillStyle = '#c8c0a8';
    ctx.fillRect(6, -12, 3, 20);
    ctx.fillStyle = '#9a8f7a';
    ctx.fillRect(6, 4, 3, 3);
    ctx.fillStyle = '#2b2b33';
    ctx.fillRect(-10, 10, 4, 4);
    ctx.fillRect(6, 10, 4, 4);
    // rebites
    ctx.fillStyle = '#2b2b33';
    ctx.fillRect(-7, -4, 2, 2);
    ctx.fillRect(5, -4, 2, 2);
  },

  necromante(ctx, m, { col, dark, t }) {
    // aura arcanos
    ctx.strokeStyle = 'rgba(199,107,216,' + (0.25 + Math.sin(t * 3) * 0.15).toFixed(2) + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -4, 16, 0, 6.283);
    ctx.stroke();
    // manto pesado
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-11, 12); ctx.lineTo(-8, -6); ctx.lineTo(0, -12); ctx.lineTo(8, -6); ctx.lineTo(11, 12); ctx.closePath();
    ctx.fill();
    // túnica
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-8, 2); ctx.lineTo(-8, -12); ctx.lineTo(8, -12); ctx.lineTo(8, 2); ctx.closePath();
    ctx.fill();
    // capuz
    ctx.fillStyle = '#7a5a6a';
    ctx.beginPath();
    ctx.moveTo(-1, -12); ctx.lineTo(1, -20); ctx.lineTo(3, -12); ctx.closePath();
    ctx.fill();
    // olhos arcanos
    ctx.fillStyle = '#c76bd8';
    ctx.beginPath(); ctx.arc(-2, -8, 1.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -8, 1.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-2, -8, 0.7, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -8, 0.7, 0, 6.283); ctx.fill();
    // orbe flutuante
    const or = Math.sin(t * 4) * 1.5;
    ctx.fillStyle = '#c76bd8';
    ctx.beginPath();
    ctx.arc(6, 6 + or, 3.4, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#f2d2ff';
    ctx.beginPath();
    ctx.arc(6, 5 + or, 1.3, 0, 6.283);
    ctx.fill();
    // ossada no peito
    ctx.fillStyle = '#e8dccb';
    ctx.fillRect(-6, 0, 12, 3);
    ctx.fillStyle = '#fff';
    ctx.fillRect(-4, 3, 2.4, 3);
    ctx.fillRect(1.6, 3, 2.4, 3);
  },

  sacerdote_necro(ctx, m, { col, dark, t }) {
    // manto cerimonial
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-13, 12); ctx.lineTo(-9, -8); ctx.lineTo(0, -14); ctx.lineTo(9, -8); ctx.lineTo(13, 12); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.fillRect(-9, 0, 18, 18);
    // gola alta
    ctx.fillStyle = '#3a2f4b';
    ctx.fillRect(-9, -2, 18, 6);
    // estrela de cinco pontas no capuz
    ctx.fillStyle = '#c76bd8';
    ctx.globalAlpha = 0.5 + Math.sin(t * 3) * 0.3;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / 5;
      const a2 = a + Math.PI / 5;
      ctx.lineTo(Math.cos(a) * 6, -14 + Math.sin(a) * 6);
      ctx.lineTo(Math.cos(a2) * 2.5, -14 + Math.sin(a2) * 2.5);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    // olhos arcanos
    ctx.fillStyle = '#b8a0d8';
    ctx.beginPath(); ctx.arc(-2, -6, 1.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -6, 1.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-2, -6, 0.7, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -6, 0.7, 0, 6.283); ctx.fill();
    // runas no manto
    ctx.strokeStyle = 'rgba(199,107,216,0.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-5, 4); ctx.lineTo(-3, 4); ctx.lineTo(-4, 7);
    ctx.moveTo(5, 4); ctx.lineTo(3, 4); ctx.lineTo(4, 7);
    ctx.stroke();
    // orbe central
    const or2 = Math.sin(t * 4) * 1.5;
    ctx.fillStyle = '#c76bd8';
    ctx.beginPath();
    ctx.arc(0, 14 + or2, 3.4, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#f2d2ff';
    ctx.beginPath();
    ctx.arc(0, 13 + or2, 1.3, 0, 6.283);
    ctx.fill();
  },

  wraith(ctx, m, { col, dark, t }) {
    const ph = t * 3 + m.x * 0.01;
    ctx.globalAlpha = 0.75 + Math.sin(ph) * 0.15;
    // cauda espectral esfarrapada
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(0, 9);
    ctx.quadraticCurveTo(-4 + Math.sin(ph * 2) * 3, 14, -2, 18);
    ctx.quadraticCurveTo(2, 16, 0, 12);
    ctx.quadraticCurveTo(4, 16, 2, 19);
    ctx.quadraticCurveTo(-2, 14, 0, 10);
    ctx.fill();
    ctx.globalAlpha = 0.75 + Math.sin(ph) * 0.15;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.quadraticCurveTo(-12, -6, -10, 6);
    ctx.quadraticCurveTo(-6, 12, 0, 10);
    ctx.quadraticCurveTo(6, 12, 10, 6);
    ctx.quadraticCurveTo(12, -6, 0, -12);
    ctx.fill();
    // capuz vazio
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(-6, 2);
    ctx.quadraticCurveTo(0, 4, 4, 2);
    ctx.lineTo(6, 1);
    ctx.closePath();
    ctx.fill();
    // braços fantasmagóricos
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.4;
    ctx.globalAlpha = 0.5 + Math.sin(ph) * 0.15;
    ctx.beginPath();
    ctx.moveTo(-8, 2); ctx.lineTo(-13, -4 + Math.sin(ph * 1.5) * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8, 2); ctx.lineTo(13, -4 + Math.cos(ph * 1.5) * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.75 + Math.sin(ph) * 0.15;
    // olhos ardentes
    ctx.fillStyle = '#7ad0ff';
    ctx.beginPath(); ctx.arc(-3, -3, 1.5, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -3, 1.5, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-3.3, -3.3, 0.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2.7, -3.3, 0.6, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(154,208,224,0.5)';
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 8, 8);
      ctx.quadraticCurveTo(i * 8 - 3 * i, 12, i * 8, 16);
      ctx.stroke();
    }
  },

  espectro_arcano(ctx, m, { col, t }) {
    const ph = t * 3 + m.x * 0.012;
    ctx.globalAlpha = 0.7 + Math.sin(ph) * 0.2;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.quadraticCurveTo(-13, -5, -10, 7);
    ctx.quadraticCurveTo(-5, 12, 0, 9);
    ctx.quadraticCurveTo(5, 12, 10, 7);
    ctx.quadraticCurveTo(13, -5, 0, -13);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-3, -4, 1.7, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -4, 1.7, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(160,138,216,0.6)';
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 8, 8);
      ctx.quadraticCurveTo(i * 8 - 4 * i, 12, i * 8, 17);
      ctx.stroke();
    }
  },
};
