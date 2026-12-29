import { TILE } from '../../data/constants.js';

export function churchWall(ctx, { x, y, tx, ty }, world) {
  // Parede de igreja: pedra clara lavrada, telhado de lousa escura com
  // cumeeira, vitral na fachada e a cruz finial no alto do frontão —
  // identidade religiosa distinta das casas civis de telha.
  const ch = world.churchAt(tx, ty);
  const above = world.tileAt(tx, ty - 1);
  const isRoofTop = above !== 'C' && above !== 'I' && above !== 'E';
  const isTopCenter = ch && ty === ch.y && tx === ch.x + Math.floor(ch.w / 2);
  const isFront = ch && ty === ch.y + ch.h - 1;
  const doorX = ch ? ch.x + Math.floor(ch.w / 2) : -1;
  if (isRoofTop) {
    ctx.fillStyle = '#56525c';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(x, y, TILE, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    for (let k = 1; k < 4; k++) ctx.fillRect(x, y + k * 8, TILE, 1);
    ctx.fillStyle = '#433f49';
    ctx.fillRect(x, y + TILE - 4, TILE, 4);
    if (isTopCenter) {
      // finial: cruz de ferro sobre o frontão
      ctx.fillStyle = '#cfd3d8';
      ctx.fillRect(x + 14, y - 9, 4, 13);
      ctx.fillRect(x + 9, y - 5.5, 14, 3.4);
      // brasão da ordem no frontão
      ctx.fillStyle = '#a32222';
      ctx.fillRect(x + 13, y + 8, 6, 9);
      ctx.fillRect(x + 10, y + 11, 12, 3.2);
    }
  } else {
    ctx.fillStyle = '#9a958e';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(50,48,44,0.45)';
    for (let j = 0; j < 3; j++) ctx.fillRect(x + 4, y + 10 + j * 7, 24, 1);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(x + 12, y + 3, 8, 2);
    // vitral alto em arco na fachada sul (fora do vão da porta)
    if (ch && isFront && tx !== doorX) {
      ctx.fillStyle = '#3b3f4a';
      ctx.beginPath();
      ctx.moveTo(x + 9, y + 24);
      ctx.lineTo(x + 9, y + 8);
      ctx.quadraticCurveTo(x + 16, y + 1, x + 23, y + 8);
      ctx.lineTo(x + 23, y + 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,214,138,0.85)';
      ctx.beginPath(); ctx.arc(x + 16, y + 10, 2.8, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(255,230,180,0.5)';
      ctx.fillRect(x + 14, y + 15, 4, 7);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(x, y, TILE, 3);
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(x, y + TILE - 3, TILE, 3);
  }
}

export function churchFloor(ctx, { x, y, tx, ty }, world) {
  // Nave da igreja: lajes de pedra claras com juntas, e a passagem
  // central em lonho vermelho conduzindo ao altar.
  ctx.fillStyle = ((tx + ty) & 1) ? '#b8b1a5' : '#aca69a';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(x, y, TILE, 2);
  ctx.fillRect(x, y + 15, TILE, 1);
  const ch = world.churchAt(tx, ty);
  if (ch) {
    const centerX = ch.x + Math.floor(ch.w / 2);
    const centerY = ch.y + Math.floor(ch.h / 2);
    if (tx === centerX) {
      ctx.fillStyle = '#7e1220';
      ctx.fillRect(x + 9, y, 14, TILE);
      ctx.fillStyle = '#a32222';
      ctx.fillRect(x + 13, y, 6, TILE);
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(x + 13, y, 6, 2);
    } else if (ty === centerY) {
      ctx.fillStyle = 'rgba(133,18,34,0.4)';
      ctx.fillRect(x, y + 13, TILE, 6);
    }
  }
}

export function churchEntrance(ctx, { x, y }) {
  // Entrada aberta da igreja (caminhável): vão em arco escuro com
  // ombreiras de pedra e soleira — a igreja pode ser adentrada.
  ctx.fillStyle = '#9a958e';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#2a221d';
  ctx.beginPath();
  ctx.moveTo(x + 5, y + 30);
  ctx.lineTo(x + 5, y + 12);
  ctx.quadraticCurveTo(x + 16, y + 2, x + 27, y + 12);
  ctx.lineTo(x + 27, y + 30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(x + 5, y + 12, 22, 2);
  ctx.fillStyle = '#767067';
  ctx.fillRect(x, y + 28, TILE, 3);
}
