/* Etapa 3: encaixe da molécula no bolso da proteína, com busca automática e RMSD. */
(function () {
  'use strict';
  var cv = document.getElementById('encaixe');
  if (!cv) return;
  var W = 44, H = 30;                                  /* espaço do modelo, em ångströms */
  var EL = { x: 22, y: 18.5, rx: 17.5, ry: 12.5 };     /* corpo da proteína */
  var CAV = { x: 21.5, y: 12.5, r: 6.3 };              /* bolso */
  var SITIOS = [
    { x: 19.8, y: 12.6, f: 5.5, s: 2.1, tipo: 'anel' },
    { x: 26.2, y: 10.6, f: 4.5, s: 1.15, tipo: 'oxigenio' },
    { x: 18.2, y: 9.2, f: 2, s: 2.4, tipo: 'anel' }
  ];

  function atomos(p) { /* centro do anel, oxigênio e dois carbonos */
    var c = Math.cos(p.a), s = Math.sin(p.a);
    return [
      { x: p.x, y: p.y, tipo: 'anel' },
      { x: p.x + c * 3.2, y: p.y + s * 3.2, tipo: 'oxigenio' },
      { x: p.x - s * 1.7, y: p.y + c * 1.7, tipo: 'c' },
      { x: p.x + s * 1.7, y: p.y - c * 1.7, tipo: 'c' }
    ];
  }
  function dentroCav(x, y) {
    var d = Math.hypot(x - CAV.x, y - CAV.y), circ = Math.max(0, Math.min(1, (CAV.r - d) / 1.5));
    var boca = 0, dy = y - CAV.y;
    if (dy > 0) { var larg = 3.4 + dy * .55; boca = Math.max(0, Math.min(1, (larg - Math.abs(x - CAV.x)) / 1.5)); }
    return Math.max(circ, boca);
  }
  function energia(p) {
    var ats = atomos(p), e = 0;
    ats.forEach(function (a) {
      var v = Math.pow((a.x - EL.x) / EL.rx, 2) + Math.pow((a.y - EL.y) / EL.ry, 2);
      var solido = Math.max(0, Math.min(1, (1 - v) * 4)) * (1 - dentroCav(a.x, a.y));
      e += 9 * solido;
      SITIOS.forEach(function (st) {
        if (st.tipo !== a.tipo) return;
        var d = Math.hypot(a.x - st.x, a.y - st.y);
        e -= st.f * Math.exp(-(d * d) / (st.s * st.s));
      });
    });
    return e;
  }
  function busca(ini, passos, rr) {
    var p = { x: ini.x, y: ini.y, a: ini.a }, e = energia(p), t, salto = 2.6;
    for (t = 0; t < passos; t++) {
      var q = { x: p.x + (rr() - .5) * salto, y: p.y + (rr() - .5) * salto, a: p.a + (rr() - .5) * 1.2 };
      var e2 = energia(q);
      if (e2 < e) { p = q; e = e2; } else salto *= .995;
      salto = Math.max(.05, salto);
    }
    return { p: p, e: e };
  }
  /* Pose conhecida: o melhor encaixe que o próprio modelo permite. */
  var conhecida = (function () {
    var rr = NA.rng(4242), melhor = null, k;
    for (k = 0; k < 30; k++) {
      var ini = { x: CAV.x + (rr() - .5) * 6, y: CAV.y + (rr() - .5) * 6, a: rr() * 6.2832 };
      var res = busca(ini, 700, rr);
      if (!melhor || res.e < melhor.e) melhor = res;
    }
    return melhor;
  })();

  var INICIO = { x: 38, y: 26.5, a: -1.9 };
  var pose = { x: INICIO.x, y: INICIO.y, a: INICIO.a }, arrasto = null, animando = null;
  var elE = document.getElementById('d-energia'), elR = document.getElementById('d-rmsd'), elT = document.getElementById('d-texto'), elB = document.getElementById('d-barra');
  var verRef = document.getElementById('d-ref');
  var t = NA.tela(cv, pinta);

  function rmsd(p) {
    var a = atomos(p), b = atomos(conhecida.p), s = 0, i;
    for (i = 0; i < a.length; i++) s += Math.pow(a[i].x - b[i].x, 2) + Math.pow(a[i].y - b[i].y, 2);
    return Math.sqrt(s / a.length);
  }
  function escala(a) { var k = Math.min(a.w / W, a.h / H); return { k: k, ox: (a.w - W * k) / 2, oy: (a.h - H * k) / 2 }; }

  function pinta(a) {
    var ctx = a.ctx, w = a.w, h = a.h;
    if (!w) return;
    var s = escala(a), k = s.k;
    ctx.clearRect(0, 0, w, h);
    ctx.save(); ctx.translate(s.ox, s.oy); ctx.scale(k, k);

    /* proteína com o bolso vazado */
    ctx.save();
    ctx.beginPath(); ctx.ellipse(EL.x, EL.y, EL.rx, EL.ry, 0, 0, 7);
    ctx.fillStyle = 'rgba(54,242,142,.15)'; ctx.fill();
    ctx.lineWidth = .14; ctx.strokeStyle = 'rgba(54,242,142,.8)'; ctx.stroke();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(CAV.x, CAV.y, CAV.r, 0, 7);
    ctx.moveTo(CAV.x - 3.4, CAV.y); ctx.lineTo(CAV.x + 3.4, CAV.y); ctx.lineTo(CAV.x + 9, CAV.y + 10); ctx.lineTo(CAV.x - 9, CAV.y + 10); ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(CAV.x, CAV.y, CAV.r, 0, 7); ctx.lineWidth = .12; ctx.strokeStyle = 'rgba(54,242,142,.55)'; ctx.setLineDash([.7, .9]); ctx.stroke(); ctx.setLineDash([]);

    SITIOS.forEach(function (st) {
      ctx.beginPath(); ctx.arc(st.x, st.y, st.s * .75, 0, 7);
      ctx.fillStyle = st.tipo === 'oxigenio' ? 'rgba(76,157,255,.22)' : 'rgba(54,242,142,.14)'; ctx.fill();
      ctx.lineWidth = .1; ctx.strokeStyle = st.tipo === 'oxigenio' ? 'rgba(76,157,255,.7)' : 'rgba(54,242,142,.5)'; ctx.setLineDash([.5, .6]); ctx.stroke(); ctx.setLineDash([]);
    });

    function molecula(p, fantasma) {
      var ats = atomos(p), i;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
      ctx.beginPath();
      for (i = 0; i < 6; i++) { var ang = i * Math.PI / 3; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(ang) * 2, Math.sin(ang) * 2); }
      ctx.closePath();
      ctx.lineWidth = .45; ctx.strokeStyle = fantasma ? 'rgba(255,210,26,.5)' : NA.C.amarelo;
      ctx.fillStyle = fantasma ? 'rgba(255,210,26,.06)' : 'rgba(255,210,26,.28)';
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(3.2, 0); ctx.stroke();
      ctx.restore();
      ctx.beginPath(); ctx.arc(ats[1].x, ats[1].y, .85, 0, 7);
      ctx.fillStyle = fantasma ? 'rgba(76,157,255,.45)' : NA.C.azul; ctx.fill();
    }
    if (verRef.checked) molecula(conhecida.p, true);
    molecula(pose, false);
    ctx.restore();

    ctx.fillStyle = NA.C.suave; ctx.font = '12px system-ui,sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(T('proteína-alvo'), s.ox + 8, s.oy + 16);
    ctx.fillText(T('○ bolso    ● oxigênio da molécula'), s.ox + 8, h - s.oy - 8);
  }

  function atualiza() {
    var e = energia(pose), d = rmsd(pose);
    elE.textContent = NA.num(e, 1);
    elR.textContent = NA.num(d, 1) + ' Å';
    elB.style.width = Math.max(0, Math.min(100, (-e / 11) * 100)) + '%';
    elT.textContent = e > -1 ? T('A molécula ainda está fora do bolso. Arraste-a para dentro da cavidade.')
      : d < 2 ? T('Encaixe bom e a menos de 2 Å da pose conhecida: é o critério usual para confiar no programa.')
        : e <= conhecida.e * .75 ? T('A energia está baixa, mas a molécula está em outra posição: um encaixe plausível no lugar errado.')
          : T('Entrou no bolso, mas o encaixe pode melhorar: gire até o oxigênio azul encontrar o ponto azul.');
    pinta(t);
  }

  function pega(e) {
    var b = cv.getBoundingClientRect(), s = escala({ w: b.width, h: b.height });
    return { x: (e.clientX - b.left - s.ox) / s.k, y: (e.clientY - b.top - s.oy) / s.k };
  }
  cv.addEventListener('pointerdown', function (e) {
    var p = pega(e);
    if (Math.hypot(p.x - pose.x, p.y - pose.y) > 8) return;
    cv.setPointerCapture(e.pointerId); arrasto = { dx: pose.x - p.x, dy: pose.y - p.y };
    if (animando) { cancelAnimationFrame(animando); animando = null; }
  });
  cv.addEventListener('pointermove', function (e) {
    if (!arrasto) return;
    var p = pega(e);
    pose.x = Math.max(2, Math.min(W - 2, p.x + arrasto.dx));
    pose.y = Math.max(2, Math.min(H - 2, p.y + arrasto.dy));
    atualiza();
  });
  ['pointerup', 'pointercancel'].forEach(function (f) { cv.addEventListener(f, function () { if (!arrasto) return; arrasto = null; acomoda(); }); });

  /* Ao largar perto do bolso, a molécula escorrega sozinha para o encaixe mais próximo. */
  function acomoda() {
    var rr = NA.rng(7), p = { x: pose.x, y: pose.y, a: pose.a }, e = energia(p), base = e, salto = 1.6, k;
    for (k = 0; k < 900; k++) {
      var q = { x: p.x + (rr() - .5) * salto, y: p.y + (rr() - .5) * salto, a: p.a + (rr() - .5) * salto * .6 };
      if (Math.hypot(q.x - pose.x, q.y - pose.y) > 4.5) { salto = Math.max(.08, salto * .997); continue; }
      var e2 = energia(q);
      if (e2 < e) { p = q; e = e2; }
      salto = Math.max(.08, salto * .997);
    }
    if (e < base - .15) desliza(p);
  }
  function desliza(destino) {
    var ini = { x: pose.x, y: pose.y, a: pose.a }, t0 = performance.now();
    if (animando) { cancelAnimationFrame(animando); animando = null; }
    (function anda(agora) {
      var u = NA.quieto.matches ? 1 : Math.min(1, (agora - t0) / 260), s = u * u * (3 - 2 * u);
      pose = { x: ini.x + (destino.x - ini.x) * s, y: ini.y + (destino.y - ini.y) * s, a: ini.a + (destino.a - ini.a) * s };
      atualiza();
      animando = u < 1 ? requestAnimationFrame(anda) : null;
    })(performance.now());
  }
  cv.addEventListener('keydown', function (e) {
    var k = { ArrowLeft: [-.8, 0], ArrowRight: [.8, 0], ArrowUp: [0, -.8], ArrowDown: [0, .8] }[e.key];
    if (k) { pose.x += k[0]; pose.y += k[1]; e.preventDefault(); atualiza(); }
    if (e.key === 'a' || e.key === 'A') { pose.a -= .2; atualiza(); }
    if (e.key === 'd' || e.key === 'D') { pose.a += .2; atualiza(); }
  });
  document.getElementById('d-esq').addEventListener('click', function () { pose.a -= .25; atualiza(); acomoda(); });
  document.getElementById('d-dir').addEventListener('click', function () { pose.a += .25; atualiza(); acomoda(); });
  document.getElementById('d-solta').addEventListener('click', function () { pose = { x: INICIO.x, y: INICIO.y, a: INICIO.a }; atualiza(); });
  verRef.addEventListener('change', function () { pinta(t); });

  document.getElementById('d-busca').addEventListener('click', function () {
    var rr = NA.rng(Date.now() % 99991), melhor = null, caminho = [], k;
    for (k = 0; k < 24; k++) {
      var ini = { x: 4 + rr() * (W - 8), y: 4 + rr() * (H - 8), a: rr() * 6.2832 };
      var res = busca(ini, 400, rr);
      caminho.push(res.p);
      if (!melhor || res.e < melhor.e) melhor = res;
    }
    caminho.push(melhor.p);
    var i = 0, antes = performance.now();
    if (animando) cancelAnimationFrame(animando);
    (function anda(agora) {
      if (agora - antes > 70 || NA.quieto.matches) { antes = agora; pose = { x: caminho[i].x, y: caminho[i].y, a: caminho[i].a }; atualiza(); i++; }
      if (i < caminho.length) animando = requestAnimationFrame(anda); else { animando = null; }
    })(performance.now());
  });

  atualiza();
  addEventListener('idioma', function () { atualiza(); });
})();
