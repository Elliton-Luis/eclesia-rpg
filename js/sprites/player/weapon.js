import { clamp } from '../../data/utils.js';
import { look } from './looks.js';

export function drawWeapon(ctx, p, fy) {
  const s = p.sub;
  const L = look(s);
  if (s.weapon.kind === 'melee') {
    const dur = p.attackDur || 0.4;
    const k = dur > 0 ? 1 - Math.max(0, p.attackAnim) / dur : 1;
    let a0 = -1.7, a1 = 0.7;
    if (p.combo % 2 === 0) { a0 = 0.7; a1 = -1.7; }
    const off = a0 + (a1 - a0) * clamp(k, 0, 1);
    ctx.save();
    ctx.translate(6, fy - 16);
    ctx.rotate(p.aimAng + off);
    if (s.id === 'inventor') {
      // Martelo de guerra do Inventor: haste longa e cabeça maciça de forja,
      // com alcance correspondente ao ataque (s.attack.range).
      ctx.fillStyle = '#6b4a2e';
      ctx.fillRect(2, -2.8, 36, 5.6);
      ctx.fillStyle = '#4a3018';
      ctx.fillRect(12, -1.8, 14, 3.6);
      ctx.fillStyle = '#8a929c';
      ctx.fillRect(34, -3.4, 3, 6.8);
      // pescoço de fixação da cabeça
      ctx.fillStyle = '#3a3a42';
      ctx.fillRect(36, -16, 4, 32);
      // cabeça do martelo — grande, pesada, mais larga que a haste
      ctx.fillStyle = p.weapon.color;
      ctx.beginPath();
      ctx.rect(31, -13, 32, 26);
      ctx.fill();
      // facetas de forja (brilho metálico)
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(32.5, -11, 7, 22);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(58, -11, 4, 22);
      // filetes dourados na lateral
      ctx.fillStyle = '#c9a227';
      ctx.fillRect(31, -13, 32, 2.8);
      ctx.fillRect(31, 10.2, 32, 2.8);
      // variações de rebite
      ctx.fillStyle = '#6a6a72';
      ctx.fillRect(34, -9, 2, 2);
      ctx.fillRect(60, -9, 2, 2);
      ctx.fillRect(34, 8, 2, 2);
      ctx.fillRect(60, 8, 2, 2);
      // espigão traseiro do martelo de guerra
      ctx.fillStyle = '#8a929c';
      ctx.fillRect(60, -21, 5, 9);
    } else if (s.id === 'guerreiro') {
      // Espada longa templária: lâmina, guarda dourada e contraguarda
      ctx.fillStyle = '#e8ecf2';
      ctx.fillRect(6, -1.6, s.attack.range - 12, 3.2);
      ctx.fillStyle = 'rgba(120,130,145,0.8)';
      ctx.fillRect(11, -0.8, s.attack.range - 20, 1);
      ctx.fillStyle = '#c9a227';
      ctx.fillRect(3, -4.5, 8, 3);
      ctx.fillStyle = '#e8ecf2';
      ctx.fillRect(1, -2.4, 3, 4.8);
      ctx.fillStyle = '#c0392b';
      ctx.fillRect(4, -1.2, 2.5, 2.4);
    }
    ctx.restore();
  } else if (s.weapon.kind === 'aura') {
    // báculo / cajado sagrado
    ctx.save();
    ctx.translate(6, fy - 18);
    ctx.rotate(p.aimAng * 0.35 + 0.6);
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(-1.5, 0, 3, 26);
    if (s.id === 'bispo') {
      // báculo episcopal: voluta dourada com cruz
      ctx.strokeStyle = '#d9a441';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -7, 4, Math.PI * 0.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, -10, 2, 0, 6.283);
      ctx.stroke();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = p.weapon.color;
      ctx.beginPath();
      ctx.arc(0, -9, 5 + Math.sin(p.game.time * 10) * 2, 0, 6.283);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      // cajado do pastor: curvatura de rebanho
      ctx.strokeStyle = '#c9a227';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, -8, 3.4, -0.2, Math.PI * 1.6);
      ctx.stroke();
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = p.weapon.color;
      ctx.beginPath();
      ctx.arc(0, -8, 4 + Math.sin(p.game.time * 10) * 1.5, 0, 6.283);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(6, fy - 18);
    ctx.rotate(p.aimAng);
    if (s.id === 'arqueiro') {
      // arco longo templário com corda
      ctx.strokeStyle = p.weapon.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 14, -1.1, 1.1);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(10, -8);
      ctx.lineTo(18, 0);
      ctx.stroke();
      // brilho do tiro carregado crescendo na corda
      if (p.charging) {
        const prog = p.chargeMax > 0 ? 1 - Math.max(0, p.chargeT) / p.chargeMax : 1;
        const pulse = 0.5 + Math.sin(p.game.time * 22) * 0.25;
        ctx.globalAlpha = 0.35 + prog * 0.55;
        ctx.fillStyle = '#fff3b0';
        ctx.beginPath();
        ctx.arc(15, 0, 3 + prog * 9 + pulse * 2, 0, 6.283);
        ctx.fill();
        ctx.globalAlpha = 0.5 + prog * 0.4;
        ctx.fillStyle = '#fffbe0';
        ctx.beginPath();
        ctx.arc(15, 0, 1.5 + prog * 4, 0, 6.283);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    } else if (s.id === 'abencoador') {
      // grimório da luz com capa colorida da classe
      ctx.fillStyle = L.robeDark;
      ctx.fillRect(-9, -6, 17, 12);
      ctx.fillStyle = L.trim;
      ctx.fillRect(-9, -6, 17, 2);
      ctx.fillRect(-1.6, -6, 2.4, 12);
      ctx.fillStyle = L.trim2;
      ctx.fillRect(-9, 3, 17, 1.6);
      ctx.globalAlpha = 0.5 + Math.sin(p.game.time * 8) * 0.2;
      ctx.fillStyle = p.weapon.color;
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, 6.283);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (s.id === 'diacono') {
      // diácono ergue o evangeliário
      ctx.fillStyle = L.robeDark;
      ctx.fillRect(-5, -4, 10, 8);
      ctx.fillStyle = L.trim;
      ctx.fillRect(-5, -4, 10, 1.6);
      ctx.fillRect(-0.8, -4, 1.6, 8);
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = p.weapon.color;
      ctx.beginPath();
      ctx.arc(8, -2, 8 + Math.sin(p.game.time * 9) * 1.5, 0, 6.283);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      // orbe elemental/psíquico com núcleo tingido pela classe
      const pulse = 5 + Math.sin(p.game.time * 8) * 1.5;
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = p.weapon.color;
      ctx.beginPath();
      ctx.arc(8, 0, 10 + pulse * 0.3, 0, 6.283);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = L.robeShade;
      ctx.beginPath();
      ctx.arc(8, 0, pulse, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(8, 0, pulse * 0.45, 0, 6.283);
      ctx.fill();
      ctx.strokeStyle = L.trim;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(8, 0, pulse + 1.6, 0, 6.283);
      ctx.stroke();
    }
    ctx.restore();
  }
}
