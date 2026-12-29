import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';

export function stoneFloor(ctx, { x, y, tx, ty, region }) {
  // piso de pedra; no pátio do forte, marcado pela ocupação dos invasores
  ctx.fillStyle = ((tx + ty) & 1) ? '#8f939b' : '#84888f';
  ctx.fillRect(x, y, TILE, TILE);
  if (region === 'forte') {
    const fv = (hash2(tx * 7, ty * 13) >>> 0) % 100;
    if (fv < 8) {
      // fogueira de acampamento (cinzas + brasas)
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath(); ctx.arc(x + 16, y + 20, 8, 0, 6.283); ctx.fill();
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(x + 16, y + 20);
        ctx.rotate(i * Math.PI / 2 + 0.4);
        ctx.fillStyle = '#5a4a38';
        ctx.fillRect(-5, -1.5, 10, 3);
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(255,120,40,0.8)';
      ctx.beginPath(); ctx.arc(x + 16, y + 19, 2.4, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(255,220,120,0.7)';
      ctx.beginPath(); ctx.arc(x + 16, y + 19, 1.2, 0, 6.283); ctx.fill();
    } else if (fv < 14) {
      // escombros de construções civis destruídas
      ctx.fillStyle = '#6a625e';
      ctx.fillRect(x + 6, y + 20, 12, 3);
      ctx.fillRect(x + 10, y + 24, 8, 3);
      ctx.fillStyle = '#7a7268';
      ctx.fillRect(x + 20, y + 16, 5, 5);
      ctx.fillStyle = '#554d48';
      ctx.fillRect(x + 12, y + 13, 4, 4);
    } else if (fv < 19) {
      // estandarte derrubado dos antigos donos (mastro caído)
      ctx.strokeStyle = '#4a443e';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 8, y + 30); ctx.lineTo(x + 20, y + 10); ctx.stroke();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = '#9a8a5a';
      ctx.fillRect(x + 18, y + 11, 6, 4);
      ctx.globalAlpha = 1;
    } else if (fv < 24) {
      // brasão antigo desgastado gravado no piso
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = '#b8a24a';
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 10);
      ctx.lineTo(x + 23, y + 13);
      ctx.lineTo(x + 20, y + 21);
      ctx.lineTo(x + 16, y + 23);
      ctx.lineTo(x + 12, y + 21);
      ctx.lineTo(x + 9, y + 13);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#5a4a2a';
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 10); ctx.lineTo(x + 16, y + 23); ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (fv < 28) {
      // cinzas e marcas de batalha no piso
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.ellipse(x + 16, y + 16, 10, 7, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(x + 8, y + 14, 4, 2);
      ctx.fillRect(x + 22, y + 18, 3, 2);
    }
  }
}

export function gravestone(ctx, { x, y }) {
  // lápide com texto entalhado e capim seco na base
  ctx.fillStyle = 'rgba(20,24,18,0.35)';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#9a9a9a';
  ctx.fillRect(x + 9, y + 8, 14, 18);
  ctx.fillStyle = '#c8c8c8';
  ctx.fillRect(x + 11, y + 10, 10, 6);
  ctx.fillStyle = '#6a6a6a';
  ctx.fillRect(x + 15, y + 4, 2, 6);
  ctx.fillRect(x + 12, y + 7, 8, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(x + 10, y + 18, 12, 1);
}

export function rubble(ctx, { x, y, tx, ty, region }) {
  // escombros tintados pelo bioma (ruínas avermelhadas, torre arcana roxa)
  let base, mid, dark, moss;
  if (region === 'torre') { base = '#3a3055'; mid = '#453a66'; dark = '#2a2240'; moss = '#4a3d70'; }
  else if (region === 'ruinas' || region === 'templo') { base = '#6a4a3c'; mid = '#7a5a46'; dark = '#55402f'; moss = '#5a7a3c'; }
  else { base = '#6a6058'; mid = '#7a7068'; dark = '#55504a'; moss = '#4a7c3c'; }
  ctx.fillStyle = base;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = mid;
  ctx.beginPath();
  ctx.moveTo(x + 5, y + 24);
  ctx.lineTo(x + 8, y + 4);
  ctx.lineTo(x + 24, y + 7);
  ctx.lineTo(x + 20, y + 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = dark;
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(x + 8 + i * 5, y + 12, 3, 3);
  }
  if ((hash2(tx, ty) >>> 0) % 4 === 0) {
    ctx.fillStyle = moss;
    ctx.fillRect(x + 5, y + 24, 3, 6);
    ctx.fillRect(x + 24, y + 22, 3, 6);
  }
}

export function dungeonFloor(ctx, { x, y, tx, ty, region }) {
  // piso de masmorra tintado: cova vermelho-escura, torre arcana roxa
  if (region === 'cova') {
    ctx.fillStyle = '#3a2527';
    ctx.fillRect(x, y, TILE, TILE);
    if ((tx * 7 + ty * 13) % 11 === 0) {
      ctx.fillStyle = '#4a3133';
      ctx.fillRect(x + 8, y + 8, 4, 4);
    }
  } else if (region === 'torre') {
    ctx.fillStyle = '#2b2440';
    ctx.fillRect(x, y, TILE, TILE);
    if ((tx * 7 + ty * 13) % 11 === 0) {
      ctx.fillStyle = '#3a3150';
      ctx.fillRect(x + 8, y + 8, 4, 4);
    }
  } else {
    ctx.fillStyle = '#3a3f4a';
    ctx.fillRect(x, y, TILE, TILE);
    if ((tx * 7 + ty * 13) % 11 === 0) {
      ctx.fillStyle = '#454b57';
      ctx.fillRect(x + 8, y + 8, 4, 4);
    }
  }
}

export function dungeonWall(ctx, { x, y, tx, ty, region }) {
  // parede de masmorra tintada pela identidade da região
  {
    let base, light, dark;
    if (region === 'cova') { base = '#2a1d1f'; light = '#3c2628'; dark = '#221416'; }
    else if (region === 'torre') { base = '#1f1a30'; light = '#2b2442'; dark = '#171226'; }
    else { base = '#2b2f38'; light = '#3a3f4a'; dark = '#252a32'; }
    ctx.fillStyle = base;
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = light;
    ctx.fillRect(x, y, TILE, 4);
    const br = (hash2(tx, ty) >>> 0) % 2;
    ctx.fillStyle = br ? light : dark;
    ctx.fillRect(x + (br ? 4 : 14), y + 8, 12, 6);
    ctx.fillStyle = dark;
    ctx.fillRect(x, y + 13, TILE, 1);
    ctx.fillRect(x + (br ? 16 : 6), y + 8, 1, 6);
  }
}
