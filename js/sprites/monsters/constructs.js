export const constructs = {
  golem(ctx, m, { col, dark, t }) {
    // blocos de pedra
    ctx.fillStyle = dark;
    ctx.fillRect(-14, -6, 28, 12);
    ctx.fillStyle = col;
    ctx.fillRect(-10, -14, 20, 9);
    // núcleo luminoso
    ctx.fillStyle = '#ffd23f';
    ctx.globalAlpha = 0.75 + Math.sin(t * 5) * 0.25;
    ctx.beginPath();
    ctx.arc(0, -1, 3.4, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
    // rachaduras
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-6, -12); ctx.lineTo(-3, -6); ctx.lineTo(-6, -2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, -13); ctx.lineTo(4, -8); ctx.stroke();
    // cabeça pétrea
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-7, -20);
    ctx.lineTo(-4, -26);
    ctx.lineTo(4, -26);
    ctx.lineTo(7, -20);
    ctx.closePath();
    ctx.fill();
    // olhos de brasa
    ctx.fillStyle = '#ff9d3a';
    ctx.beginPath(); ctx.arc(-2.5, -23, 1.7, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2.5, -23, 1.7, 0, 6.283); ctx.fill();
    // braços
    ctx.fillStyle = col;
    ctx.fillRect(-15, -4, 5, 12);
    ctx.fillRect(10, -4, 5, 12);
    ctx.fillStyle = dark;
    ctx.fillRect(-15, 6, 5, 3);
    ctx.fillRect(10, 6, 5, 3);
    // musgo
    ctx.fillStyle = 'rgba(70,120,70,0.6)';
    ctx.fillRect(-14, 4, 4, 2);
    ctx.fillRect(10, 6, 4, 2);
  },

  gigante_pedra(ctx, m, { col, dark }) {
    // silhueta colossal
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-26, 14); ctx.lineTo(-18, -16); ctx.lineTo(0, -24); ctx.lineTo(18, -16); ctx.lineTo(26, 14); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-16, 8); ctx.lineTo(-10, -12); ctx.lineTo(0, -18); ctx.lineTo(12, -8); ctx.lineTo(16, 8); ctx.closePath();
    ctx.fill();
    // rachaduras de pedra
    ctx.strokeStyle = 'rgba(20,20,30,0.4)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-6, -12); ctx.lineTo(-5, -6); ctx.lineTo(-8, 0);
    ctx.moveTo(6, -11); ctx.lineTo(5, -5); ctx.lineTo(8, 1);
    ctx.moveTo(0, -17); ctx.lineTo(0, -8);
    ctx.stroke();
    // musgo
    ctx.fillStyle = 'rgba(100,160,90,0.5)';
    ctx.beginPath(); ctx.arc(-12, -2, 3, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(14, 2, 2.5, 0, 6.283); ctx.fill();
    // olhos de brasa
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(-5, -10, 3, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(5, -10, 3, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-5, -10, 1.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(5, -10, 1.4, 0, 6.283); ctx.fill();
    // braços de rocha
    ctx.fillStyle = dark;
    ctx.fillRect(-16, 6, 8, 10);
    ctx.fillRect(8, 6, 8, 10);
    ctx.fillStyle = col;
    ctx.fillRect(-15, 7, 6, 6);
    ctx.fillRect(9, 7, 6, 6);
    // tremedeira de terra
    ctx.fillStyle = '#5a3a2a';
    ctx.fillRect(-2, 14, 4, 4);
    ctx.fillStyle = '#6a4a3a';
    ctx.fillRect(-1, 16, 2, 3);
  },

  gargula(ctx, m, { col, dark, t }) {
    const fl = Math.sin(t * 8) * 0.3;
    // asas membranosas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(-18, -10 - fl * 8);
    ctx.lineTo(-6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, -2);
    ctx.lineTo(18, -10 - fl * 8);
    ctx.lineTo(6, 0);
    ctx.closePath();
    ctx.fill();
    // corpo pétreo
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.lineTo(-5, -12);
    ctx.lineTo(5, -12);
    ctx.lineTo(7, 8);
    ctx.closePath();
    ctx.fill();
    // rachaduras na pedra
    ctx.strokeStyle = 'rgba(20,20,30,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, -10); ctx.lineTo(-2, -4); ctx.lineTo(-4, -1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3, -10); ctx.lineTo(2, -5); ctx.lineTo(4, -2);
    ctx.stroke();
    // olhos vermelhos
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-2, -6, 1.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -6, 1.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(-2, -6, 0.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -6, 0.8, 0, 6.283); ctx.fill();
    // chifres de rocha
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-2, -12); ctx.lineTo(-5, -18); ctx.lineTo(0, -14); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, -12); ctx.lineTo(5, -18); ctx.lineTo(0, -14); ctx.closePath();
    ctx.fill();
    // garra
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-4, 8); ctx.lineTo(-6, 14); ctx.lineTo(-3, 11); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, 8); ctx.lineTo(6, 14); ctx.lineTo(3, 11); ctx.closePath();
    ctx.fill();
  },

  espantalho(ctx, m, { t, eyes }) {
    // estaca de madeira
    ctx.strokeStyle = '#5f4020';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 12); ctx.lineTo(0, -18);
    ctx.stroke();
    // traves dos braços
    ctx.strokeStyle = '#6b4a2a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-14, -6); ctx.lineTo(14, -6);
    ctx.stroke();
    // braços de palha esfarrapada
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, -6); ctx.lineTo(-19, -2); ctx.lineTo(-17, 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, -6); ctx.lineTo(19, -2); ctx.lineTo(17, 2);
    ctx.stroke();
    // corpo de saco
    ctx.fillStyle = '#a8723a';
    ctx.beginPath();
    ctx.moveTo(-10, -16); ctx.lineTo(10, -16); ctx.lineTo(10, 12); ctx.lineTo(-10, 12); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a5a2b';
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(-8, -12 + i * 8, 16, 1.5);
    }
    // remendo
    ctx.fillStyle = '#c9a050';
    ctx.fillRect(-6, -8, 5, 5);
    ctx.strokeStyle = '#4b3a2a';
    ctx.lineWidth = 1;
    ctx.strokeRect(-6, -8, 5, 5);
    // chapéu de palha
    ctx.fillStyle = '#c9a050';
    ctx.fillRect(-12, -18, 24, 4);
    ctx.fillStyle = '#a8723a';
    ctx.fillRect(-5, -24, 10, 8);
    // olhos e boca costurados
    ctx.fillStyle = '#4b3a2a';
    eyes(-4, -10);
    eyes(4, -10);
    ctx.fillStyle = '#4b3a2a';
    ctx.fillRect(-3, -4, 6, 1.2);
    ctx.fillRect(-3, -2.8, 6, 1.2);
    // fumaça/poeira de palha
    ctx.fillStyle = 'rgba(200,180,120,0.5)';
    ctx.beginPath(); ctx.arc(11, -12 + Math.sin(t * 5) * 2, 1.5, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(-12, -9 + Math.cos(t * 5) * 2, 1.5, 0, 6.283); ctx.fill();
  },

  minotauro(ctx, m, { col, dark }) {
    // corpo de touro
    ctx.fillStyle = dark;
    ctx.fillRect(-9, -2, 18, 12);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -8, 11, 0, 6.283);
    ctx.fill();
    // pelagem
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath();
    ctx.arc(0, -13, 8, 0, 6.283);
    ctx.fill();
    // focinho bovino
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, -17, 4.5, 3, 0, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#4b3a2a';
    ctx.beginPath(); ctx.arc(-1.4, -17, 0.9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(1.4, -17, 0.9, 0, 6.283); ctx.fill();
    // olhos em fúria
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-3, -10, 2.2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -10, 2.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-3, -10, 1, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -10, 1, 0, 6.283); ctx.fill();
    // narinas bufando
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.arc(-1, -19, 1.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(1, -19, 1.4, 0, 6.283); ctx.fill();
    // chifres grandes
    ctx.fillStyle = '#5f352b';
    ctx.beginPath();
    ctx.moveTo(-8, -11); ctx.lineTo(-6, -22); ctx.lineTo(-1, -12); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(8, -11); ctx.lineTo(6, -22); ctx.lineTo(1, -12); ctx.closePath();
    ctx.fill();
    // anel no nariz
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.arc(0, -15, 2.2, 0, 6.283);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // machado
    ctx.fillStyle = '#8a8a96';
    ctx.fillRect(12, -6, 4, 16);
    ctx.beginPath();
    ctx.moveTo(12, -6); ctx.lineTo(20, -8); ctx.lineTo(12, 2); ctx.closePath();
    ctx.fill();
  },
};
