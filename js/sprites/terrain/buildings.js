import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { buildingId, drawHouseRoof, drawHouseWall } from './houses.js';

export function pavement(ctx, { x, y, tx, ty }) {
  ctx.fillStyle = '#c9b37a';
  ctx.fillRect(x, y, TILE, TILE);
  if ((tx + ty) % 2 === 0) {
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(x, y, TILE, TILE);
  }
}

export function house(ctx, { x, y, tx, ty, region, t }, world) {
  if (region === 'forte') {
    // muralha de pedra do forte, tomada pelos invasores: blocos, ameias e
    // sinais de batalha (bandeiras rasgadas, fogo, brechas, brasões quebrados)
    const wv = (hash2(tx, ty) >>> 0) % 5;
    ctx.fillStyle = wv % 2 ? '#8f8780' : '#84828a';
    ctx.fillRect(x, y, TILE, TILE);
    // juntas de pedra
    ctx.fillStyle = 'rgba(30,30,34,0.4)';
    for (let j = 0; j < 3; j++) {
      ctx.fillRect(x + 4, y + 12 + j * 7, 24, 1);
      ctx.fillRect(x + 12 + (j % 2) * 8, y + 8 + j * 7, 1, 5);
    }
    // ameias no topo
    ctx.fillStyle = 'rgba(60,58,64,0.6)';
    ctx.fillRect(x, y, TILE, 4);
    ctx.fillRect(x + 2 + (wv * 7) % 26, y + 6, 8, 3);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(x, y + 2, TILE, 2);
    if (wv === 0) {
      // bandeira rasgada dos invasores hasteada no muro
      ctx.strokeStyle = '#3a2f2a';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 24, y + 30); ctx.lineTo(x + 24, y + 5); ctx.stroke();
      ctx.fillStyle = '#7a2a2a';
      ctx.beginPath();
      ctx.moveTo(x + 24, y + 6);
      ctx.lineTo(x + 33, y + 9);
      ctx.lineTo(x + 31, y + 22);
      ctx.lineTo(x + 24, y + 18);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3a1a1a';
      ctx.fillRect(x + 30, y + 10, 3, 3);
    } else if (wv === 1) {
      // marca de fogo de batalha + lança travada
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath(); ctx.arc(x + 12, y + 18, 7, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath(); ctx.arc(x + 22, y + 14, 5, 0, 6.283); ctx.fill();
      ctx.strokeStyle = '#5a4a3a';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 4, y + 4); ctx.lineTo(x + 20, y + 26); ctx.stroke();
    } else if (wv === 2) {
      // brecha: bloco arrancado, pedra exposta
      ctx.fillStyle = '#6f665f';
      ctx.fillRect(x + 8, y + 14, 9, 6);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(x + 8, y + 14, 9, 6);
      ctx.fillRect(x + 11, y + 16, 3, 2);
    } else if (wv === 3) {
      // brasão antigo dos antigos donos, apagado e rachado
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = '#b8a24a';
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 8);
      ctx.lineTo(x + 24, y + 11);
      ctx.lineTo(x + 21, y + 20);
      ctx.lineTo(x + 16, y + 23);
      ctx.lineTo(x + 11, y + 20);
      ctx.lineTo(x + 8, y + 11);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#5a4a2a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 8); ctx.lineTo(x + 16, y + 23); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x + 14, y + 6); ctx.lineTo(x + 17, y + 12); ctx.lineTo(x + 14, y + 18); ctx.stroke();
      ctx.globalAlpha = 1;
    } else {
      // vegetação rasteira cobrindo o muro surrado
      ctx.fillStyle = 'rgba(90,120,70,0.5)';
      ctx.fillRect(x + 4, y + 16, 8, 2);
      ctx.fillRect(x + 20, y + 24, 6, 2);
    }
  } else {
    // casa civil: telhado de telhas no topo e parede com material variado
    // por edifício (enxaimel, pedra lavrada, pedra irregular ou madeira).
    // A identidade do prédio (linha do telhado) define o material e o tom,
    // então cada casa tem cara própria sem abrir novas paredes.
    const bid = buildingId(world, tx, ty);
    const bv = bid % 4;
    const above = world.tileAt(tx, ty - 1);
    const left = world.tileAt(tx - 1, ty);
    const right = world.tileAt(tx + 1, ty);
    const isRoofTop = above !== 'h' && above !== 'd' && above !== 'f';
    const hasLeft = left === 'h', hasRight = right === 'h';
    if (isRoofTop) {
      drawHouseRoof(ctx, x, y, tx, ty, t, hasLeft, hasRight, bid);
    } else {
      drawHouseWall(ctx, x, y, tx, ty, t, bv);
    }
  }
}

export function door(ctx, { x, y, tx, ty }, world) {
  // porta em arco com moldura e soleira; a moldura acompanha o material
  // do edifício (mesma identidade usada nas paredes/telhado)
  {
    const dbv = buildingId(world, tx, ty) % 4;
    const surround = dbv === 1 ? '#a9a4ab' : dbv === 2 ? '#8f887c' : dbv === 3 ? '#c2a25e' : '#b09a72';
    ctx.fillStyle = surround;
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(x + 5, y + 4, 22, 26);
    ctx.fillStyle = '#8a6a3a';
    ctx.beginPath();
    ctx.moveTo(x + 7, y + 30);
    ctx.lineTo(x + 7, y + 14);
    ctx.quadraticCurveTo(x + 16, y + 4, x + 25, y + 14);
    ctx.lineTo(x + 25, y + 30);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5a4020';
    ctx.fillRect(x + 8, y + 16, 2, 12);
    ctx.fillRect(x + 23, y + 16, 2, 12);
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(x + 21, y + 20, 2, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(x, y + 28, TILE, 3);
  }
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
  if (region === 'torre') {
    // piso arcano roxo
    const rv = (hash2(tx, ty) >>> 0) % 3;
    ctx.fillStyle = rv === 0 ? '#4a3a6a' : rv === 1 ? '#443660' : '#3f3058';
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x + 8, y + 8, 14, 1);
    ctx.fillRect(x + 4, y + 16, 20, 1);
    if (rv === 2) {
      ctx.fillStyle = 'rgba(170,140,255,0.14)';
      ctx.beginPath(); ctx.ellipse(x + 12, y + 20, 5, 2, 0, 0, 6.283); ctx.fill();
    }
  } else if (region === 'ruinas' || region === 'templo') {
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
