export function drawClergyBody(ctx, s, L, fy) {
  const wTop = 8, wBot = 11;
  // veste em trapézio (alb/batina)
  ctx.fillStyle = L.robe;
  ctx.beginPath();
  ctx.moveTo(-wTop, fy - 19);
  ctx.lineTo(-wBot, fy - 2);
  ctx.quadraticCurveTo(0, fy, wBot, fy - 2);
  ctx.lineTo(wTop, fy - 19);
  ctx.closePath();
  ctx.fill();
  // sombreamento lateral
  ctx.fillStyle = L.robeDark;
  ctx.beginPath();
  ctx.moveTo(-wTop, fy - 19);
  ctx.lineTo(-wBot, fy - 2);
  ctx.quadraticCurveTo(0, fy, 0, fy - 1);
  ctx.lineTo(0, fy - 19);
  ctx.closePath();
  ctx.fill();
  // cíngulo
  ctx.fillStyle = L.belt;
  ctx.fillRect(-wBot + 1, fy - 10, (wBot - 1) * 2, 1.6);

  if (s.id === 'diacono') {
    // estola diagonal de diácono
    ctx.save();
    ctx.translate(0, fy - 10);
    ctx.rotate(-0.5);
    ctx.fillStyle = L.trim;
    ctx.fillRect(-1.1, -9, 2.2, 18);
    ctx.restore();
  } else if (s.id === 'padre') {
    // colarinho romano na gola
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-2.4, fy - 20.4, 4.8, 2.4);
    // estola + botões da batina
    ctx.fillStyle = L.trim;
    ctx.fillRect(-3.4, fy - 17, 1.7, 15);
    ctx.fillRect(1.7, fy - 17, 1.7, 15);
    ctx.fillStyle = L.trim2;
    ctx.fillRect(-0.8, fy - 13, 1.6, 1.6);
    ctx.fillRect(-0.8, fy - 8, 1.6, 1.6);
    ctx.fillRect(-0.8, fy - 3, 1.6, 1.6);
  // Moços de luz: personagem do jogador
  } else if (s.id === 'papa') {
    // Papa: veste alva e imponente — mais larga que a do Bispo — com o pálio
    // dourado e a barra orlada de ouro. A silhueta é reconhecível à distância.
    ctx.fillStyle = '#f8f4e4';
    ctx.beginPath();
    ctx.moveTo(-wTop - 2.5, fy - 19);
    ctx.lineTo(-wBot - 2.5, fy - 2);
    ctx.quadraticCurveTo(0, fy, wBot + 2.5, fy - 2);
    ctx.lineTo(wTop + 2.5, fy - 19);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#dcd3b4';
    ctx.beginPath();
    ctx.moveTo(-wTop - 2.5, fy - 19);
    ctx.lineTo(-wBot - 2.5, fy - 2);
    ctx.quadraticCurveTo(0, fy, 0, fy);
    ctx.lineTo(0, fy - 19);
    ctx.closePath();
    ctx.fill();
    // pálio central dourado (faixa vertical)
    ctx.fillStyle = '#e6b422';
    ctx.fillRect(-1.4, fy - 19, 2.8, 15);
    // cinturão de ouro
    ctx.fillStyle = '#e6b422';
    ctx.fillRect(-wBot, fy - 10.6, (wBot - 1) * 2, 1.8);
    // galões de ouro (chaves de São Pedro) no peito
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(-3.5, fy - 14, 7, 1.4);
    ctx.fillRect(-1.2, fy - 16, 2.4, 5);
    // barra inferior orlada de ouro
    ctx.fillStyle = '#e6b422';
    ctx.fillRect(-wBot - 2, fy - 3.2, (wBot + 2) * 2, 1.8);
  } else {
    // bispo: roquete branco + palio dourado + cruz peitoral
    ctx.fillStyle = 'rgba(253,246,236,0.92)';
    ctx.fillRect(-4.2, fy - 19, 8.4, 17);
    ctx.fillStyle = L.trim;
    ctx.fillRect(-1.2, fy - 19, 2.4, 10);
    ctx.fillRect(-4.5, fy - 12, 9, 1.8);
    ctx.fillRect(-1.2, fy - 9, 2.4, 4);
    ctx.fillStyle = '#e8f0e4';
    ctx.fillRect(-0.9, fy - 14.5, 1.8, 4);
    ctx.fillRect(-2.5, fy - 13.2, 5, 1.6);
    // mozeta escarlate nos ombros
    ctx.fillStyle = L.robe;
    ctx.beginPath(); ctx.arc(-9.5, fy - 18, 3.2, Math.PI * 0.55, Math.PI * 1.45); ctx.fill();
    ctx.beginPath(); ctx.arc(9.5, fy - 18, 3.2, Math.PI * -0.45, Math.PI * 0.45); ctx.fill();
    // galão dourado na barra
    ctx.fillStyle = L.trim;
    ctx.fillRect(-wBot + 1, fy - 4, (wBot - 1) * 2, 1.6);
  }
}
