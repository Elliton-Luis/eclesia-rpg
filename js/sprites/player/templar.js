export function drawTemplarBody(ctx, s, L, fy) {
  const w = s.id === 'arqueiro' ? 8 : 10;
  ctx.fillStyle = L.steel || L.leather;
  ctx.fillRect(-w, fy - 18, w * 2, 15);

  if (s.id === 'guerreiro') {
    // cavaleiro pesado: tórax em placas, ombreiras maciças e a sobreveste
    // branca do Templo — a paleta escura confere peso e imponência.
    // bandas de placas no peitoral
    ctx.fillStyle = L.steelDark;
    ctx.fillRect(-w, fy - 18, w * 2, 3);
    ctx.fillRect(-w, fy - 12.6, w * 2, 2);
    ctx.fillRect(-w, fy - 8, w * 2, 2);
    // ombreiras enormes (placas arredondadas) com rebite no alto
    for (const sx of [-1, 1]) {
      ctx.fillStyle = L.steel;
      ctx.beginPath(); ctx.arc(sx * (w + 2.5), fy - 16.5, 5.4, 0, 6.283); ctx.fill();
      ctx.fillStyle = L.steelDark;
      ctx.beginPath(); ctx.arc(sx * (w + 2.5), fy - 15.6, 3.6, 0, 6.283); ctx.fill();
      ctx.fillStyle = L.helm;
      ctx.beginPath(); ctx.arc(sx * (w + 2.5), fy - 19, 2.2, 0, 6.283); ctx.fill();
    }
    // gorjal (proteção do pescoço)
    ctx.fillStyle = L.steelDark;
    ctx.fillRect(-w, fy - 20.4, w * 2, 2.6);
    // sobreveste branca do Templo com cruz vermelha frontal
    ctx.fillStyle = L.tabard;
    ctx.fillRect(-7, fy - 14, 14, 12);
    ctx.fillStyle = L.trim;
    ctx.fillRect(-1, fy - 13, 2, 9);
    ctx.fillRect(-4.5, fy - 10.4, 9, 2);
    // cinto de placas + cota de malha aparecendo na barra
    ctx.fillStyle = L.steelDark;
    ctx.fillRect(-w, fy - 5, w * 2, 2);
    ctx.fillRect(-7, fy - 3, 14, 1.4);
  } else if (s.id === 'arqueiro') {
    // especialista em arco: gibão escuro com coifa de malha e sobreveste
    // curta do Templo — rápido, porém na cor da ordem.
    ctx.fillStyle = L.leather;
    ctx.fillRect(-8.5, fy - 18, 17, 15);
    // cota de malha nos ombros e nas laterais do torso
    ctx.fillStyle = L.steel;
    ctx.fillRect(-9, fy - 18.6, 18, 2.4);
    ctx.fillRect(-7.5, fy - 17.4, 2, 12);
    ctx.fillRect(5.5, fy - 17.4, 2, 12);
    // sobreveste do Templo com cruz
    ctx.fillStyle = L.tabard;
    ctx.fillRect(-4.5, fy - 15.5, 9, 9);
    ctx.fillStyle = L.trim;
    ctx.fillRect(-0.8, fy - 14, 1.6, 6);
    ctx.fillRect(-3, fy - 12.2, 6, 1.6);
    // aljava com pena vermelha (assinatura da ordem)
    ctx.fillStyle = L.leather;
    ctx.fillRect(-10.5, fy - 17, 3, 9);
    ctx.fillStyle = L.trim;
    ctx.fillRect(-10.5, fy - 16, 3, 1.6);
    ctx.beginPath(); ctx.moveTo(-11.2, fy - 17.6); ctx.lineTo(-10.6, fy - 19.4); ctx.lineTo(-9.9, fy - 17.2); ctx.closePath(); ctx.fill();
    // cinto
    ctx.fillStyle = '#4a3a2a';
    ctx.fillRect(-8.5, fy - 5, 17, 1.6);
  } else {
    // inventor: engenho do Templo — túnica escura, avental de forja e faixa
    // de ferramentas, com a cruz fundida no peito.
    ctx.fillStyle = L.leather;
    ctx.fillRect(-9, fy - 18, 18, 16);
    // ombreiras de couro acolchoadas
    ctx.beginPath(); ctx.arc(-9, fy - 17, 3.4, Math.PI * 0.6, Math.PI * 1.4); ctx.fill();
    ctx.beginPath(); ctx.arc(9, fy - 17, 3.4, Math.PI * -0.4, Math.PI * 0.4); ctx.fill();
    // avental de ferreiro
    ctx.fillStyle = L.apron;
    ctx.beginPath();
    ctx.moveTo(-6, fy - 17);
    ctx.lineTo(6, fy - 17);
    ctx.lineTo(7, fy - 3);
    ctx.lineTo(-7, fy - 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = L.apronDark;
    ctx.fillRect(-7, fy - 3, 14, 1.8);
    // tiras do avental
    ctx.fillStyle = '#3a2a18';
    ctx.fillRect(-7, fy - 15, 2.4, 9);
    ctx.fillRect(4.6, fy - 15, 2.4, 9);
    // cruz do Templo gravada no peito
    ctx.fillStyle = L.tabard;
    ctx.fillRect(-3.2, fy - 14.5, 6.4, 5.4);
    ctx.fillStyle = L.trim;
    ctx.fillRect(-0.9, fy - 13.4, 1.8, 4.2);
    ctx.fillRect(-2.8, fy - 11.9, 5.6, 1.5);
    // faixa de ferramentas com bolsos
    ctx.fillStyle = '#3a2a18';
    ctx.fillRect(-8.5, fy - 7.5, 17, 2.2);
    ctx.fillStyle = L.apronDark;
    ctx.fillRect(-6.5, fy - 7, 2.8, 4.4);
    ctx.fillRect(4, fy - 7, 2.8, 4.4);
  }
}
