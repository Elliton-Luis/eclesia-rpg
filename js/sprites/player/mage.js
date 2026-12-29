export function drawMageBody(ctx, s, L, fy) {
  // manto com saia esvoaçante
  ctx.fillStyle = L.robe;
  ctx.beginPath();
  ctx.moveTo(-7, fy - 19);
  ctx.lineTo(-11, fy - 2);
  ctx.quadraticCurveTo(0, fy + 1, 11, fy - 2);
  ctx.lineTo(7, fy - 19);
  ctx.closePath();
  ctx.fill();
  // sombreamento
  ctx.fillStyle = L.robeDark;
  ctx.beginPath();
  ctx.moveTo(-7, fy - 19);
  ctx.lineTo(-11, fy - 2);
  ctx.quadraticCurveTo(0, fy + 1, 0, fy);
  ctx.lineTo(0, fy - 19);
  ctx.closePath();
  ctx.fill();
  // abertura central + cinto
  ctx.fillStyle = L.robeDark;
  ctx.fillRect(-0.8, fy - 19, 1.6, 15);
  ctx.fillStyle = L.belt;
  ctx.fillRect(-6.5, fy - 10, 13, 1.8);
  ctx.fillStyle = L.trim;
  ctx.fillRect(-6.5, fy - 10, 2, 1.8);
  // barra da bainha
  ctx.fillStyle = L.trim;
  ctx.fillRect(-10.5, fy - 3, 21, 1.8);
  // gola
  ctx.fillStyle = L.trim2;
  ctx.fillRect(-3, fy - 20, 6, 1.7);

  // emblema de peito por classe
  if (s.id === 'elemental') {
    ctx.fillStyle = '#ff8c2e';
    ctx.fillRect(-1.1, fy - 8.2, 2.2, 3);
    ctx.fillRect(-0.55, fy - 10, 1.1, 1.8);
  } else if (s.id === 'psiquico') {
    ctx.fillStyle = L.trim2;
    ctx.fillRect(-1.4, fy - 8.4, 2.8, 1.2);
    ctx.fillStyle = L.trim;
    ctx.fillRect(-0.6, fy - 9, 1.2, 3.2);
    ctx.fillStyle = L.trim2;
    ctx.fillRect(-0.4, fy - 4, 0.8, 3);
    ctx.fillRect(-2, fy - 5, 4, 0.8);
  } else {
    ctx.fillStyle = L.trim2;
    ctx.fillRect(-2.4, fy - 9.2, 4.8, 2.6);
    ctx.fillStyle = L.robeDark;
    ctx.fillRect(-1.6, fy - 8.6, 1.2, 1.4);
    ctx.fillRect(0.4, fy - 8.6, 1.2, 1.4);
  }
}
