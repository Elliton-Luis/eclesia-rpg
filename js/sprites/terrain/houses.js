import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';

// Identidade determinística de um edifício civil: sobe pela fachada até a linha
// do telhado e anda até a extremidade esquerda. Todas as paredes/telhados do
// mesmo prédio compartilham o mesmo material e acabamento.
export function buildingId(world, tx, ty) {
  let y = ty;
  while (y > 0) {
    const c = world.tileAt(tx, y);
    if (c === 'h' || c === 'd' || c === 'f') { y--; continue; }
    break;
  }
  const topY = y + 1;
  let x = tx;
  while (x > 0 && world.tileAt(x - 1, topY) === 'h') x--;
  return ((x * 131 + topY * 199) >>> 0);
}

// Telhado de telhas com cumeeira, beirais, empena nas casinhas estreitas e
// chaminé. Textura igual para todo o vilarejo; apenas o tom varia por prédio.
export function drawHouseRoof(ctx, x, y, tx, ty, t, hasLeft, hasRight, bid) {
  const tints = ['#96492e', '#8f442c', '#9c4c30', '#8a4a2e'];
  ctx.fillStyle = tints[bid % 4];
  ctx.fillRect(x, y, TILE, TILE);
  // cumeeira no alto (mais clara) e sombra do beiral na base
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(x, y, TILE, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(x, y + TILE - 4, TILE, 4);
  // linhas de telhas
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  for (let k = 1; k < 4; k++) ctx.fillRect(x, y + k * 8, TILE, 1);
  // beirais nas extremidades do telhado
  if (!hasLeft && hasRight) {
    ctx.fillStyle = '#7a3827';
    ctx.fillRect(x, y, 5, TILE);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.beginPath(); ctx.moveTo(x - 1, y + TILE); ctx.lineTo(x + 4, y); ctx.lineTo(x + 6, y + TILE); ctx.closePath(); ctx.fill();
  } else if (hasLeft && !hasRight) {
    ctx.fillStyle = '#7a3827';
    ctx.fillRect(x + TILE - 5, y, 5, TILE);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.beginPath(); ctx.moveTo(x + TILE + 1, y + TILE); ctx.lineTo(x + TILE - 4, y); ctx.lineTo(x + TILE - 6, y + TILE); ctx.closePath(); ctx.fill();
  } else if (!hasLeft && !hasRight) {
    // casinha estreita: empena triangular no meio
    ctx.fillStyle = '#7a3827';
    ctx.beginPath();
    ctx.moveTo(x + 2, y + TILE); ctx.lineTo(x + 16, y + 2); ctx.lineTo(x + 30, y + TILE);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b06a48';
    ctx.fillRect(x + 13, y + 6, 6, TILE - 6);
  }
  // chaminé em algumas casas
  if ((bid >> 8) % 4 < 2) {
    ctx.fillStyle = '#8a8078';
    ctx.fillRect(x + 6, y - 4, 5, 8);
    ctx.fillStyle = '#6f665f';
    ctx.fillRect(x + 6, y - 4, 5, 2);
    const sy = (Math.floor(t * 10) + tx + ty) % 4;
    ctx.fillStyle = 'rgba(210,210,210,0.45)';
    ctx.beginPath(); ctx.arc(x + 8, y - 6 - sy, 2.2, 0, 6.283); ctx.fill();
  }
}

// Parede da casa civil em 4 materiais (distribuídos por edifício), sempre com
// a cornija no topo apoiando o telhado e a fundação embaixo.
export function drawHouseWall(ctx, x, y, tx, ty, t, bv) {
  const cv = (hash2(tx, ty) >>> 0) % 6;

  if (bv === 0) {
    // enxaimel rebocado: reboco claro com esqueleto de vigas de madeira
    ctx.fillStyle = '#c4ac82';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = '#5a4430';
    ctx.fillRect(x + 1, y + 3, 3, TILE - 8);
    ctx.fillRect(x + TILE - 4, y + 3, 3, TILE - 8);
    ctx.fillStyle = 'rgba(58,42,26,0.85)';
    ctx.fillRect(x + 2, y + 13, TILE - 4, 2);
    ctx.fillRect(x + 15, y + 13, 2, TILE - 14);
  } else if (bv === 1) {
    // pedra lavrada: blocos regulares com juntas de argamassa
    ctx.fillStyle = '#9a959c';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(40,38,44,0.4)';
    for (let j = 0; j < 3; j++) {
      ctx.fillRect(x + 4, y + 10 + j * 7, 24, 1);
      ctx.fillRect(x + 10 + (j % 2) * 12, y + 6 + j * 7, 1, 4);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(x + 12, y + 2, 8, 2);
  } else if (bv === 2) {
    // pedra irregular: alvenaria rústica com tons quebrados
    ctx.fillStyle = '#7d7468';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(x + 6, y + 4, 12, 2);
    ctx.fillRect(x + 16, y + 20, 10, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(x + 4, y + 8, 6, 3);
    ctx.fillRect(x + 20, y + 14, 6, 3);
    ctx.fillRect(x + 8, y + 26, 9, 2);
  } else {
    // madeira: pranchas verticais com traves horizontais
    ctx.fillStyle = '#9a7a4a';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(x, y, 4, TILE);
    ctx.fillRect(x + 8, y, 3, TILE);
    ctx.fillRect(x + 18, y, 3, TILE);
    ctx.fillRect(x + 27, y, 5, TILE);
    ctx.fillStyle = '#5a4028';
    ctx.fillRect(x - 1, y + 11, TILE + 2, 2);
    ctx.fillRect(x - 1, y + TILE - 12, TILE + 2, 2);
  }

  // cornija sob o telhado (apoio) e fundação
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(x, y, TILE, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(x, y + TILE - 3, TILE, 3);

  // detalhe de fachada: arbusto no enxaimel ou janela luminosa nas demais
  if (bv === 0 && cv === 1) {
    ctx.fillStyle = '#4a6b32';
    ctx.beginPath(); ctx.ellipse(x + 14, y + TILE - 4, 9, 4, 0, 0, 6.283); ctx.fill();
  } else if (cv === 0 || cv === 3) {
    const wg = 0.85 + Math.sin(t * 3 + tx * 0.5 + ty * 0.3) * 0.15;
    const jy = y + 15;
    const jx = cv === 0 ? x + 8 : x + 17;
    const frame = bv === 1 ? '#4a444c' : bv === 2 ? '#4c4438' : bv === 3 ? '#4a3620' : '#4a3624';
    ctx.fillStyle = 'rgba(255,224,150,' + wg.toFixed(2) + ')';
    ctx.fillRect(jx, jy, 6, 7);
    ctx.strokeStyle = frame;
    ctx.lineWidth = 1;
    ctx.strokeRect(jx, jy, 6, 7);
    ctx.fillStyle = frame;
    ctx.fillRect(jx + 2, jy, 1, 7);
    ctx.fillRect(jx, jy + 3, 6, 1);
  }
}
