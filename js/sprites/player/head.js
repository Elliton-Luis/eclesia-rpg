import { look } from './looks.js';

export function drawHead(ctx, s, fy) {
  const L = look(s);

  // rosto
  ctx.fillStyle = L.skin;
  ctx.beginPath();
  ctx.arc(0, fy - 30, 5.2, 0, 6.283);
  ctx.fill();

  if (s.casta === 'clero') {
    if (s.id === 'diacono') {
      // cabelo curto + capuz recolhido nas costas
      ctx.fillStyle = L.hair;
      ctx.beginPath();
      ctx.arc(0, fy - 30.5, 4.6, Math.PI * 0.95, Math.PI * 2.05);
      ctx.fill();
      ctx.fillStyle = L.robeDark;
      ctx.beginPath();
      ctx.arc(0, fy - 34.5, 6.6, Math.PI * 1.02, Math.PI * 1.98);
      ctx.fill();
      ctx.fillRect(-6.4, fy - 34, 12.8, 1.8);
    } else if (s.id === 'padre') {
      // cabelo curto + tonsura discreta + auréola
      ctx.fillStyle = L.hair;
      ctx.beginPath();
      ctx.arc(0, fy - 31, 4.6, Math.PI * 0.9, Math.PI * 2.1);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,215,106,0.9)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, fy - 38.5, 4.6, 0, 6.283);
      ctx.stroke();
    } else if (s.id === 'papa') {
      // Papa: auréola dourada + tiara tripla (triregnum) com esfera
      ctx.strokeStyle = 'rgba(230,180,34,0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, fy - 31, 9.5, 0, 6.283); ctx.stroke();
      ctx.fillStyle = '#f0ece2';
      ctx.beginPath(); ctx.arc(0, fy - 30.5, 4.6, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#fff7e0';
      ctx.beginPath();
      ctx.moveTo(-6.2, fy - 39);
      ctx.lineTo(-4, fy - 55);
      ctx.lineTo(0, fy - 46.5);
      ctx.lineTo(4, fy - 55);
      ctx.lineTo(6.2, fy - 39);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e6b422';
      ctx.fillRect(-6.2, fy - 40, 12.4, 2.4);     // base dourada
      ctx.fillRect(-4.6, fy - 45, 9.2, 1.6);      // 1ª coroa
      ctx.fillRect(-3.2, fy - 50, 6.4, 1.4);      // 2ª coroa
      ctx.fillRect(-0.8, fy - 56.4, 1.6, 3.4);    // ponta
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(0, fy - 57.6, 1.4, 0, 6.283); ctx.fill(); // esfera do mundo
    } else {
      // bispo: cabelos brancos + zucchetto + mitra alta
      ctx.fillStyle = L.hair;
      ctx.beginPath();
      ctx.arc(0, fy - 30.5, 4.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = L.robe;
      ctx.beginPath();
      ctx.arc(0, fy - 35.5, 4.4, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = L.trim2;
      ctx.beginPath();
      ctx.moveTo(-5, fy - 40);
      ctx.lineTo(-3, fy - 54);
      ctx.lineTo(0, fy - 46);
      ctx.lineTo(3, fy - 54);
      ctx.lineTo(5, fy - 40);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = L.trim;
      ctx.fillRect(-3.6, fy - 43, 7.2, 1.6);
      ctx.fillRect(-0.8, fy - 51.5, 1.6, 5.5);
      ctx.fillRect(-2.4, fy - 49.8, 4.8, 1.4);
    }
  } else if (s.casta === 'templarios') {
    if (s.id === 'guerreiro') {
      // elmo fechado de cavaleiro com a fenda de visão EM CRUZ (assinatura do
      // templário) e a cruz vermelha pintada na calota — rosto totalmente oculto.
      ctx.fillStyle = L.helm;
      ctx.beginPath();
      ctx.arc(0, fy - 31, 7, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(-7, fy - 35, 14, 7.4);
      // brilho no alto da calota + filete de borda
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(-4, fy - 37.4, 8, 1.6);
      ctx.fillStyle = L.helmDark;
      ctx.fillRect(-7, fy - 35.8, 14, 1);
      // fenda de visão em cruz
      ctx.fillStyle = '#0e1114';
      ctx.fillRect(-1.6, fy - 31.8, 3.2, 4.6);
      ctx.fillRect(-5, fy - 30.2, 10, 1.8);
      // cruz vermelha frontal pintada na calota
      ctx.fillStyle = L.trim;
      ctx.fillRect(-1, fy - 37.2, 2, 3.6);
      ctx.fillRect(-2.8, fy - 36, 5.6, 1.6);
      // pluma pequena da ordem no alto
      ctx.fillStyle = L.trim;
      ctx.beginPath();
      ctx.moveTo(-1, fy - 37.4);
      ctx.quadraticCurveTo(-6, fy - 47, -2.6, fy - 49.5);
      ctx.quadraticCurveTo(0.4, fy - 46.8, 0.2, fy - 37.4);
      ctx.fill();
      // pescoço/gorjal sob o elmo
      ctx.fillStyle = L.helmDark;
      ctx.fillRect(-5.4, fy - 27.8, 10.8, 1.6);
      ctx.fillStyle = '#0e1114';
      ctx.fillRect(-5.4, fy - 26.6, 10.8, 1.2);
    } else if (s.id === 'arqueiro') {
      // capuz de campanha escuro (caçador do Templo) com coifa de malha e a
      // cruz da ordem dividida nada na testa
      ctx.fillStyle = L.hoodDark;
      ctx.beginPath();
      ctx.arc(0, fy - 34, 7.2, Math.PI * 0.92, Math.PI * 2.08);
      ctx.fill();
      ctx.fillRect(-7, fy - 33.4, 14, 1.6);
      ctx.fillStyle = L.hood;
      ctx.beginPath();
      ctx.arc(0, fy - 31.2, 4.4, Math.PI, 0);
      ctx.fill();
      // coifa de malha no pescoço
      ctx.fillStyle = L.steel;
      ctx.fillRect(-5, fy - 27.2, 10, 1.6);
      ctx.fillStyle = L.steelDark;
      ctx.fillRect(-5, fy - 28.4, 10, 1.2);
      // cruz da ordem na testa do capuz
      ctx.fillStyle = L.trim;
      ctx.fillRect(-0.9, fy - 35.2, 1.8, 3.2);
      ctx.fillRect(-2.4, fy - 34.1, 4.8, 1.4);
      // pena vermelha da ordem
      ctx.fillStyle = L.trim;
      ctx.fillRect(-1, fy - 41.5, 1.6, 6.5);
      ctx.fillRect(-2.5, fy - 41.5, 1.6, 2.6);
      ctx.fillRect(-2.5, fy - 36.6, 1.6, 2.6);
    } else {
      // inventor: coifa acolchoada de engenho com óculos de forja e a cruz
      // lavrada na faixa da cabeça — o especialista da ordem
      ctx.fillStyle = L.hair;
      ctx.beginPath();
      ctx.arc(0, fy - 31, 4.6, Math.PI * 0.95, Math.PI * 2.05);
      ctx.fill();
      ctx.fillStyle = '#4a3a2a';
      ctx.beginPath();
      ctx.arc(0, fy - 35.8, 4.8, Math.PI, 0);
      ctx.fill();
      // faixa/brim da coifa
      ctx.fillRect(-5.8, fy - 35.2, 11.6, 2.2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(-3.6, fy - 39.2, 7.2, 1.2);
      ctx.fillStyle = L.steel;
      ctx.fillRect(-5.4, fy - 38, 10.8, 1.6);
      // óculos de forja (vidro azul)
      ctx.fillStyle = '#bfe4ff';
      ctx.beginPath(); ctx.arc(-2.7, fy - 33.6, 1.9, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(2.7, fy - 33.6, 1.9, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-2.2, fy - 34.1, 0.7, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(3.2, fy - 34.1, 0.7, 0, 6.283); ctx.fill();
      // cruz da ordem lavrada na faixa da coifa
      ctx.fillStyle = L.trim;
      ctx.fillRect(-0.7, fy - 37.8, 1.4, 2.6);
      ctx.fillRect(-1.7, fy - 37, 3.4, 1);
    }
  } else {
    // magos: cabelo simples + ornamento por classe
    ctx.fillStyle = L.hair;
    ctx.beginPath();
    ctx.arc(0, fy - 31, 4.6, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();
    if (s.id === 'elemental') {
      // chama azul flutuando sobre a cabeça
      ctx.fillStyle = L.robeShade;
      ctx.beginPath();
      ctx.moveTo(0, fy - 37);
      ctx.quadraticCurveTo(-6, fy - 46, 0, fy - 52);
      ctx.quadraticCurveTo(6, fy - 46, 0, fy - 37);
      ctx.fill();
      ctx.fillStyle = L.trim2;
      ctx.beginPath();
      ctx.moveTo(0, fy - 39);
      ctx.quadraticCurveTo(-3, fy - 45, 0, fy - 48);
      ctx.quadraticCurveTo(3, fy - 45, 0, fy - 39);
      ctx.fill();
    } else if (s.id === 'psiquico') {
      // faixa vermelha com terceiro olho dourado
      ctx.fillStyle = L.robeDark;
      ctx.fillRect(-5.2, fy - 33.6, 10.4, 1.8);
      ctx.fillStyle = L.trim;
      ctx.fillRect(-0.7, fy - 35, 1.4, 3.6);
    } else {
      // abençoador: chapéu de abas largas verdes
      ctx.fillStyle = L.robeDark;
      ctx.beginPath();
      ctx.ellipse(0, fy - 36.5, 9, 2.4, 0, 0, 6.283);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-5, fy - 36.5);
      ctx.lineTo(5, fy - 36.5);
      ctx.lineTo(3, fy - 45);
      ctx.lineTo(-3, fy - 45);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = L.trim;
      ctx.fillRect(-5, fy - 38.4, 10, 1.2);
    }
  }

  // olho (elmo fechado não mostra rosto)
  if (s.casta !== 'templarios' || s.id !== 'guerreiro') {
    ctx.fillStyle = '#2b2b33';
    ctx.beginPath();
    ctx.arc(2.4, fy - 30, 1.3, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(1.9, fy - 30.5, 0.45, 0, 6.283);
    ctx.fill();
  }
}
