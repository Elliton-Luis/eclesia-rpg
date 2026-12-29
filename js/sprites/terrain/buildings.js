import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';

// Parede vista por dentro, quando o telhado da casa some.
export function house(ctx, { x, y }) {
  ctx.fillStyle = '#2a2027';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#4a382f';
  ctx.fillRect(x + 3, y + 3, TILE - 6, TILE - 6);
  ctx.fillStyle = '#5d483b';
  ctx.fillRect(x + 3, y + 3, TILE - 6, 4);
}

export function altar(ctx, { x, y, tx, t }) {
  ctx.fillStyle = '#cfc4a8';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#6a5a48';
  ctx.fillRect(x + 11, y + 6, 10, 22);
  ctx.fillStyle = '#8a7a64';
  ctx.fillRect(x + 11, y + 6, 10, 3);
  ctx.fillStyle = '#4a3d2e';
  ctx.fillRect(x + 5, y + 27, 22, 3);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(x + 14, y - 2, 4, 16);
  ctx.fillRect(x + 8, y + 4, 16, 4);
  ctx.fillStyle = 'rgba(255,220,120,' + (0.3 + Math.sin(t * 3 + tx) * 0.15).toFixed(2) + ')';
  ctx.beginPath(); ctx.arc(x + 16, y + 10, 6, 0, 6.283); ctx.fill();
}

export function barrel(ctx, { x, y }) {
  ctx.fillStyle = '#b09a72';
  ctx.fillRect(x, y, TILE, TILE);
  // barril de taverna
  ctx.fillStyle = '#8a6a45';
  ctx.beginPath(); ctx.ellipse(x + 16, y + 17, 9, 11, 0, 0, 6.283); ctx.fill();
  ctx.strokeStyle = '#5a4435';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(x + 16, y + 17, 10, 3.5 + i * 3, 0, -Math.PI * 0.3, Math.PI * 0.3); ctx.stroke();
  }
  ctx.fillStyle = '#c9a050';
  ctx.fillRect(x + 20, y + 14, 3, 3);
}

export function arcaneTower(ctx, { x, y, tx, t }) {
  ctx.fillStyle = '#6a5a4a';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#9a8a7a';
  ctx.beginPath();
  ctx.arc(x + 16, y + 25, 11, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#4a6a8a';
  ctx.fillRect(x + 13, y + 5, 6, 22);
  ctx.fillStyle = '#7a9ac0';
  ctx.beginPath();
  ctx.arc(x + 16, y + 4, 4, 0, 6.283);
  ctx.fill();
  const tgl = 0.7 + Math.sin(t * 2 + tx) * 0.3;
  ctx.fillStyle = 'rgba(255,240,180,' + tgl.toFixed(2) + ')';
  ctx.fillRect(x + 9, y + 16, 4, 5);
  ctx.fillRect(x + 19, y + 16, 4, 5);
}

export function indoorFloor(ctx, { x, y, tx, ty, region }) {
  if (region === 'ruinas' || region === 'templo') {
    // piso de ruínas avermelhado (identidade do bioma)
    const rv = (hash2(tx, ty) >>> 0) % 3;
    ctx.fillStyle = rv === 0 ? '#8a5f4a' : rv === 1 ? '#815a46' : '#7a5542';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(x + 8, y + 8, 14, 1);
    ctx.fillRect(x + 4, y + 16, 20, 1);
    if (rv === 2) {
      ctx.fillStyle = 'rgba(90,60,40,0.4)';
      ctx.beginPath(); ctx.ellipse(x + 12, y + 20, 5, 2, 0, 0, 6.283); ctx.fill();
    }
  } else {
    // piso de tábuas de madeira
    const pv = (hash2(tx, ty) >>> 0) % 3;
    ctx.fillStyle = pv === 0 ? '#8a7355' : pv === 1 ? '#806c4f' : '#7a6649';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(x, y + 6, TILE, 2);
    ctx.fillRect(x, y + 20, TILE, 2);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(x, y + 13, TILE, 1);
    if (pv === 2) {
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.fillRect(x + 6, y + 24, 5, 2);
    }
  }
}
