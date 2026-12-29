export const beasts = {
  rato(ctx, m, { col, dark, t }) {
    // corpo de rato... quase
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(0, 4, 11, 8, 0, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 3, 10, 7, 0, 0, 6.283);
    ctx.fill();
    // manchas de pele lisa (sem pelo, como lesão)
    ctx.fillStyle = '#e8b4c0';
    ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.arc(-3, 5, 2.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(4, 6, 1.8, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    // costura no dorso
    ctx.strokeStyle = '#6a4b5a';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(-8, 2); ctx.lineTo(6, 4);
    ctx.stroke();
    ctx.setLineDash([]);
    // cabeça desproporcional
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(11, -1, 7, 0, 6.283);
    ctx.fill();
    // nariz estranhamente pontiagudo (agulha) em vez de focinho
    ctx.fillStyle = '#8a3a4a';
    ctx.beginPath();
    ctx.moveTo(15, -2); ctx.lineTo(21, -1); ctx.lineTo(15, 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff5c6a';
    ctx.beginPath();
    ctx.arc(21, -1, 1.3, 0, 6.283);
    ctx.fill();
    // orelhas: uma normal, outra em posição errada e espremida
    ctx.fillStyle = '#e8b4c0';
    ctx.beginPath(); ctx.arc(8, -7, 3.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(13, -7, 1.8, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#c98a9a';
    ctx.beginPath(); ctx.arc(8, -7, 1.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(13, -7, 0.8, 0, 6.283); ctx.fill();
    // olhos bugados e assimétricos: um grande, outro minúsculo
    ctx.fillStyle = '#f2f0ea';
    ctx.beginPath(); ctx.arc(10, -2, 2.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(10.3, -2, 1.1, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#f2f0ea';
    ctx.beginPath(); ctx.arc(14.2, -2.4, 1, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(14.4, -2.4, 0.4, 0, 6.283); ctx.fill();
    // bigodes que ondulam sozinhos (não soprados por vento)
    ctx.strokeStyle = 'rgba(220,220,235,0.8)';
    ctx.lineWidth = 0.8;
    for (let i = -1; i <= 1; i += 2) {
      ctx.beginPath();
      ctx.moveTo(17, i * 0.5);
      ctx.quadraticCurveTo(21, i * 2 + Math.sin(t * 3 + i) * 1.5, 24, Math.sin(t * 3 + i * 2) * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(17, i * 1.5);
      ctx.quadraticCurveTo(21, i * 3 - Math.sin(t * 4 + i) * 1.5, 24, i * 4 + Math.sin(t * 4 + i * 3) * 2);
      ctx.stroke();
    }
    // dentes de roedor supercrescidos
    ctx.fillStyle = '#f5e9c8';
    ctx.fillRect(15.4, 1, 1.4, 5);
    ctx.fillRect(17.4, 1.4, 1.4, 4.2);
    ctx.fillStyle = '#b89a5a';
    ctx.fillRect(15.4, 5.4, 1.4, 0.8);
    ctx.fillRect(17.4, 4.8, 1.4, 0.8);
    // patas demais: muitas e finas, dedos longos
    ctx.strokeStyle = '#d8a0b0';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      const o = ((t * 3 + i * 40) % 80 + 20) / 100;
      ctx.beginPath();
      ctx.moveTo(-7 + i * 3, 8);
      ctx.lineTo(-8 + i * 3, 13 + Math.sin(t * 4 + i) * 1.5);
      ctx.stroke();
    }
    // mãozinha no lugar da pata dianteira (dedos demais)
    ctx.fillStyle = '#d8a0b0';
    ctx.fillRect(6, 8, 2.4, 3);
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(5.6 + i * 0.5, 10.4, 0.7, 2.2);
    }
    // cauda longa demais, com ponta em gancho que se move sozinha
    const tx = Math.sin(t * 5) * 2;
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, 6);
    ctx.quadraticCurveTo(-20, 10, -17, 15 + tx * 0.5);
    ctx.quadraticCurveTo(-14, 19, -18, 20 + tx);
    ctx.stroke();
    // crista estranha de cabelo na nuca
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(4, -7); ctx.lineTo(3, -12); ctx.lineTo(6, -8);
    ctx.moveTo(6, -6); ctx.lineTo(7, -11); ctx.lineTo(9, -7);
    ctx.fill();
    // olhinho extra, meio escondido no corpo
    ctx.fillStyle = '#3a3a4a';
    ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.arc(-2, 0, 1.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#e8b4c0';
    ctx.beginPath(); ctx.arc(-2, 0, 0.5, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
  },

  wolf(ctx, m, { col, dark }) {
    // corpo de quadrúpede
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(0, 2, 14, 9, 0, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 8, 0, 0, 6.283);
    ctx.fill();
    // cabeça + focinho
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(10, -6, 7, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(8, -6); ctx.lineTo(17, -3); ctx.lineTo(8, -2); ctx.closePath();
    ctx.fill();
    // orelhas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(7, -12); ctx.lineTo(8, -18); ctx.lineTo(11, -12); ctx.closePath();
    ctx.fill();
    // olho + nariz
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(12, -7, 1.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(15, -4, 1.2, 0, 6.283); ctx.fill();
    // dentes
    ctx.fillStyle = '#fff';
    ctx.fillRect(13, -2.4, 1, 1.4);
    ctx.fillRect(15, -2.4, 1, 1.4);
    // cauda espessa
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.quadraticCurveTo(-20, -6, -17, -12);
    ctx.quadraticCurveTo(-13, -8, -10, -2);
    ctx.closePath();
    ctx.fill();
    // patas
    ctx.fillStyle = dark;
    ctx.fillRect(-8, 6, 3, 5);
    ctx.fillRect(-3, 7, 3, 5);
    ctx.fillRect(5, 7, 3, 5);
    ctx.fillRect(9, 6, 3, 5);
  },

  javali(ctx, m, { col, dark }) {
    // corpo robusto
    ctx.fillStyle = dark;
    ctx.fillRect(-8, -2, 16, 10);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 10, 0, 0, 6.283);
    ctx.fill();
    // pelagem rala do dorso
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, -6); ctx.lineTo(-9, -9);
    ctx.moveTo(-4, -8); ctx.lineTo(-5, -11);
    ctx.moveTo(2, -9); ctx.lineTo(2, -12);
    ctx.moveTo(7, -8); ctx.lineTo(8, -11);
    ctx.stroke();
    // cabeça
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(11, -3, 8, 0, 6.283);
    ctx.fill();
    // focinho de javali
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(17, 0, 4, 3.4, 0, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#4b3a2a';
    ctx.beginPath(); ctx.arc(16.6, -0.6, 1, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(18.2, -0.6, 1, 0, 6.283); ctx.fill();
    // presas
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(14, 3); ctx.lineTo(13, 8); ctx.lineTo(16, 4); ctx.closePath();
    ctx.fill();
    // orelhas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(6, -10); ctx.lineTo(5, -15); ctx.lineTo(9, -10); ctx.closePath();
    ctx.fill();
    // olho
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(10, -5, 1.6, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(10, -5, 0.8, 0, 6.283); ctx.fill();
    // patas
    ctx.fillStyle = dark;
    ctx.fillRect(-8, 8, 3, 4);
    ctx.fillRect(-3, 9, 3, 4);
    ctx.fillRect(4, 9, 3, 4);
    ctx.fillRect(9, 8, 3, 4);
    // cauda em tufo
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-13, -1); ctx.quadraticCurveTo(-18, -4, -17, -8);
    ctx.stroke();
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.arc(-17, -9, 2, 0, 6.283); ctx.fill();
  },

  aguia(ctx, m, { col, dark, t }) {
    const fl = Math.sin(t * 16) * 0.6;
    // asas abertas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-4, -3);
    ctx.lineTo(-16, -14 + fl * 12);
    ctx.lineTo(-7, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, -3);
    ctx.lineTo(16, -14 + fl * 12);
    ctx.lineTo(7, 0);
    ctx.closePath();
    ctx.fill();
    // penas das pontas das asas
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-15, -12 + fl * 12); ctx.lineTo(-19, -6 + fl * 12); ctx.lineTo(-12, -7 + fl * 12); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(15, -12 + fl * 12); ctx.lineTo(19, -6 + fl * 12); ctx.lineTo(12, -7 + fl * 12); ctx.closePath();
    ctx.fill();
    // corpo + cabeça
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 6, 0, 0, 6.283);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4, -6, 5, 0, 6.283);
    ctx.fill();
    // bico
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.moveTo(8, -6); ctx.lineTo(14, -4); ctx.lineTo(8, -3); ctx.closePath();
    ctx.fill();
    // penacho
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(3, -11); ctx.lineTo(4, -14);
    ctx.moveTo(5, -10); ctx.lineTo(7, -13);
    ctx.moveTo(7, -9); ctx.lineTo(10, -11);
    ctx.stroke();
    // olho afiado
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(6, -7, 1.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(6, -7, 0.8, 0, 6.283); ctx.fill();
    // cauda
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-7, 2); ctx.lineTo(-13, 6); ctx.lineTo(-8, 6); ctx.closePath();
    ctx.fill();
  },

  corvo(ctx, m, { col, dark, t }) {
    const fl = Math.sin(t * 20) * 0.7;
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-3, -2);
    ctx.lineTo(-13, -12 + fl * 9);
    ctx.lineTo(-5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(3, -2);
    ctx.lineTo(13, -12 + fl * 9);
    ctx.lineTo(5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 5, 0, 0, 6.283);
    ctx.fill();
    // penas do pescoço
    ctx.fillStyle = '#3a3a44';
    ctx.beginPath();
    ctx.arc(4, 0, 2.5, -0.8, 0.8);
    ctx.fill();
    // bico curvado
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.moveTo(5, 2); ctx.lineTo(11, 3); ctx.lineTo(5, 4); ctx.closePath();
    ctx.fill();
    // olhos frios
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-1, -1, 1.2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(1, -1, 1.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-1, -1, 0.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(1, -1, 0.6, 0, 6.283); ctx.fill();
    // cauda de penas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-5, 2); ctx.lineTo(-11, 6); ctx.lineTo(-6, 5); ctx.lineTo(-9, 8); ctx.lineTo(-4, 5); ctx.closePath();
    ctx.fill();
  },

  crocodilo(ctx, m, { col, dark }) {
    // corpo alongado
    ctx.fillStyle = dark;
    ctx.fillRect(-12, 0, 24, 8);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 2, 18, 9, 0, 0, 6.283);
    ctx.fill();
    // escamas no dorso
    ctx.fillStyle = '#2f4b2f';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 10 - 3, -7);
      ctx.lineTo(i * 10, -11);
      ctx.lineTo(i * 10 + 3, -7);
      ctx.closePath();
      ctx.fill();
    }
    // focinho com mandíbula
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(13, -4);
    ctx.quadraticCurveTo(24, -3, 26, 2);
    ctx.quadraticCurveTo(24, 7, 12, 6);
    ctx.closePath();
    ctx.fill();
    // dentes
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(15 + i * 3, 2, 1.4, 2);
    }
    // olhos em cúpula
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(10, -4, 2.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(-4, -4, 2.6, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(10, -4, 1.2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(-4, -4, 1.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-4, -4, 0.6, 0, 6.283); ctx.fill();
    // cauda com crista
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-17, 4); ctx.lineTo(-24, 8); ctx.lineTo(-16, 8); ctx.closePath();
    ctx.fill();
    // patas
    ctx.fillStyle = dark;
    ctx.fillRect(-10, 9, 3, 3);
    ctx.fillRect(7, 9, 3, 3);
  },

  bat(ctx, m, { col, dark, t }) {
    const fl = Math.sin(t * 18) * 0.5;
    // asas membranosas com dedos
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-4, -6);
    ctx.lineTo(-16, -14 + fl * 10);
    ctx.lineTo(-13, -4);
    ctx.lineTo(-22, -2 + fl * 8);
    ctx.lineTo(-7, 4);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, -6);
    ctx.lineTo(16, -14 - fl * 10);
    ctx.lineTo(13, -4);
    ctx.lineTo(22, -2 - fl * 8);
    ctx.lineTo(7, 4);
    ctx.closePath();
    ctx.fill();
    // corpo
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 9, 0, 0, 6.283);
    ctx.fill();
    // cabeça
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -9, 4.6, 0, 6.283);
    ctx.fill();
    // orelhas pontudas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-3, -11); ctx.lineTo(-5, -16); ctx.lineTo(-1, -12); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(3, -11); ctx.lineTo(5, -16); ctx.lineTo(1, -12); ctx.closePath();
    ctx.fill();
    // presas
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-2, -1); ctx.lineTo(-2.5, 2); ctx.lineTo(-1, 1); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, -1); ctx.lineTo(2.5, 2); ctx.lineTo(1, 1); ctx.closePath();
    ctx.fill();
    // olhos
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-2, -9, 1.4, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -9, 1.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-2.4, -9.4, 0.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(1.6, -9.4, 0.6, 0, 6.283); ctx.fill();
    // patas
    ctx.fillStyle = dark;
    ctx.fillRect(-3, 7, 2, 3);
    ctx.fillRect(1, 7, 2, 3);
  },

  spider(ctx, m, { col, dark, t }) {
    // 8 patas articuladas
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const l = Math.sin(t * 6 + i) * 3;
      ctx.beginPath();
      ctx.moveTo(-3, -3);
      ctx.lineTo(-14, -10 - l);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(3, -3);
      ctx.lineTo(14, -10 + l);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-4, 3);
      ctx.lineTo(-15, 8 + l);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(4, 3);
      ctx.lineTo(15, 8 - l);
      ctx.stroke();
    }
    // cefalotórax
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 8, 0, 0, 6.283);
    ctx.fill();
    // abdômen bulboso
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(0, 8, 7, 5, 0, 0, 6.283);
    ctx.fill();
    // padrão nas costas
    ctx.fillStyle = '#5f2a55';
    ctx.beginPath();
    ctx.arc(0, 8, 2, 0, 6.283);
    ctx.fill();
    // olhos vermelhos (4)
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-3, -4, 1.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -4, 1.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(-5, -1, 1.1, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(5, -1, 1.1, 0, 6.283); ctx.fill();
    // presas
    ctx.fillStyle = dark;
    ctx.fillRect(-3, 2, 1.6, 3);
    ctx.fillRect(1.4, 2, 1.6, 3);
    // fio de seda
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 6); ctx.lineTo(0, 14); ctx.stroke();
  },

  dragao_bebe(ctx, m, { col, dark, t }) {
    const fl = Math.sin(t * 12) * 0.5;
    // asinhas
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-5, -3);
    ctx.lineTo(-18, -12 + fl * 10);
    ctx.lineTo(-7, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(5, -3);
    ctx.lineTo(18, -12 + fl * 10);
    ctx.lineTo(7, 0);
    ctx.closePath();
    ctx.fill();
    // corpo
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 9, 0, 0, 6.283);
    ctx.fill();
    // barriguinha clara
    ctx.fillStyle = '#e8c8a0';
    ctx.beginPath();
    ctx.ellipse(0, 3, 6, 5, 0, 0, 6.283);
    ctx.fill();
    // olhos arregalados
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(-4, -4, 2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(4, -4, 2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-4, -4, 0.9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(4, -4, 0.9, 0, 6.283); ctx.fill();
    // focinho com narinas
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(9, 0, 5, 3.4, 0.2, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(12, -1, 0.7, 0, 6.283); ctx.fill();
    // dente de leite
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(10, 4); ctx.lineTo(14, 8); ctx.lineTo(9, 7); ctx.closePath();
    ctx.fill();
    // chifrinhos
    ctx.fillStyle = '#8a8a96';
    ctx.beginPath();
    ctx.moveTo(-2, -11); ctx.lineTo(-4, -18); ctx.lineTo(1, -12); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, -11); ctx.lineTo(4, -18); ctx.lineTo(-1, -12); ctx.closePath();
    ctx.fill();
    // fumaça das narinas
    ctx.fillStyle = 'rgba(255,200,140,0.4)';
    ctx.beginPath(); ctx.arc(12, -3 + Math.sin(t * 3) * 1, 1.6, 0, 6.283); ctx.fill();
    // cauda
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-10, 3); ctx.quadraticCurveTo(-15, 6, -14, 10);
    ctx.stroke();
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.arc(-14, 11, 2, 0, 6.283); ctx.fill();
    // patinhas
    ctx.fillStyle = dark;
    ctx.fillRect(-6, 8, 2.4, 3);
    ctx.fillRect(4, 8, 2.4, 3);
  },

  lobisomem(ctx, m, { col, dark }) {
    // corpo coberto de pelos
    ctx.fillStyle = dark;
    ctx.fillRect(-10, -4, 20, 12);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.5;
    for (let i = -8; i <= 8; i += 4) {
      ctx.beginPath();
      ctx.moveTo(i, 4); ctx.lineTo(i + 2, 10);
      ctx.stroke();
    }
    // cabeça
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, -10, 11, 0, 6.283);
    ctx.fill();
    // focinho alongado
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, -6, 7, 5, 0, 0, 6.283);
    ctx.fill();
    // orelhas peludas
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-11, -17); ctx.lineTo(-13, -24); ctx.lineTo(-6, -18); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(11, -17); ctx.lineTo(13, -24); ctx.lineTo(6, -18); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-10, -17); ctx.lineTo(-11, -22); ctx.lineTo(-7, -18); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(10, -17); ctx.lineTo(11, -22); ctx.lineTo(7, -18); ctx.closePath();
    ctx.fill();
    // olhos famintos
    ctx.fillStyle = '#ff5c5c';
    ctx.beginPath(); ctx.arc(-3, -12, 2, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -12, 2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-3.4, -12.4, 0.8, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(2.6, -12.4, 0.8, 0, 6.283); ctx.fill();
    // nariz
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(0, -8, 1.6, 0, 6.283); ctx.fill();
    // presas
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-2, -8); ctx.lineTo(-4, -3); ctx.lineTo(0, -6); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, -8); ctx.lineTo(4, -3); ctx.lineTo(0, -6); ctx.closePath();
    ctx.fill();
    // garras
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-11, -6); ctx.lineTo(-19, 4); ctx.lineTo(-9, 0); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(11, -6); ctx.lineTo(19, 4); ctx.lineTo(9, 0); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#6a5a5a';
    ctx.fillRect(-18, 3, 2, 3);
    ctx.fillRect(16, 3, 2, 3);
  },
};
