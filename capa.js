/* Capa: um grafo comum. Nós redondos, arestas retas de espessura constante,
   tamanho do nó conforme o número de ligações, e nada além disso. */
(function () {
  'use strict';
  var cena = document.getElementById('cena');
  if (!cena) return;
  var tecido = cena.querySelector('.tecido'), vidro = cena.querySelector('.vidro');
  var fundo = tecido.querySelector('canvas'), lupa = vidro.querySelector('canvas');
  var ZOOM = 2, CAMPO = 2400;
  /* O campo é desenhado maior que o tamanho de uso, para a lente ampliar sem borrar.
     Em telas pequenas fica 1:1, para não gastar memória à toa. */
  var S = innerWidth < 760 ? 1 : 1.5;
  var campo = document.createElement('canvas'), cc = campo.getContext('2d');
  campo.width = campo.height = Math.round(CAMPO * S);
  cc.scale(S, S);

  var GR = (function pinta() {
    var r = NA.rng(778231), i, j, k;
    var V = '54,242,142', MN = '155,255,207', AZ = '76,157,255', D = '17,154,95';
    var M = 190;
    cc.clearRect(0, 0, CAMPO, CAMPO);
    cc.lineCap = 'round'; cc.lineJoin = 'round';

    /* ---- posições: sorteio seguido de relaxação, sem grade e sem aglomerado ---- */
    function espalha(n, dmin) {
      var ps = [], a, b, t;
      for (a = 0; a < n; a++) ps.push({ x: M * .55 + r() * (CAMPO - 1.1 * M), y: M * .55 + r() * (CAMPO - 1.1 * M) });
      for (t = 0; t < 70; t++) {
        for (a = 0; a < n; a++) for (b = a + 1; b < n; b++) {
          var dx = ps[b].x - ps[a].x, dy = ps[b].y - ps[a].y, d = Math.hypot(dx, dy) || .01;
          if (d >= dmin) continue;
          var f = (dmin - d) / d * .5;
          ps[a].x -= dx * f; ps[a].y -= dy * f; ps[b].x += dx * f; ps[b].y += dy * f;
        }
        for (a = 0; a < n; a++) {
          ps[a].x = Math.max(M * .55, Math.min(CAMPO - M * .55, ps[a].x));
          ps[a].y = Math.max(M * .55, Math.min(CAMPO - M * .55, ps[a].y));
        }
      }
      return ps;
    }

    /* ---- grafo comum: nós espalhados, arestas retas, nada mais ---- */
    var nos = espalha(660, 58), arestas = [];
    nos.forEach(function (p) { p.g = 0; p.l = []; p.azul = r() < .14; });
    function liga(a, b) {
      if (a === b || nos[a].l.indexOf(b) >= 0) return;
      nos[a].l.push(b); nos[b].l.push(a); nos[a].g++; nos[b].g++;
      arestas.push([a, b]);
    }
    nos.forEach(function (p, a) {
      var ordem = nos.map(function (o, b) { return [Math.hypot(p.x - o.x, p.y - o.y), b]; })
        .sort(function (x, y) { return x[0] - y[0]; });
      var quantos = r() < .5 ? 4 : 3;
      for (k = 1; k <= quantos; k++) liga(a, ordem[k][1]);
    });
    for (i = 0; i < 140; i++) {   /* algumas arestas longas, para não virar um colar de vizinhos */
      var a1 = Math.floor(r() * nos.length), b1 = Math.floor(r() * nos.length);
      if (Math.hypot(nos[a1].x - nos[b1].x, nos[a1].y - nos[b1].y) > 520) liga(a1, b1);
    }

    function brilho(x, y, raio, tom, forca) {
      var g = cc.createRadialGradient(x, y, 0, x, y, raio);
      g.addColorStop(0, 'rgba(' + tom + ',' + forca + ')'); g.addColorStop(1, 'rgba(' + tom + ',0)');
      cc.fillStyle = g; cc.beginPath(); cc.arc(x, y, raio, 0, 7); cc.fill();
    }

    /* Cada aresta é uma fibra: sai grossa do corpo celular, afina no meio e engrossa de novo ao chegar. */
    function fibra(a, b, tom, alfa, grossa) {
      var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
      var curva = ((a.x + b.y) % 2 < 1 ? 1 : -1) * L * .055;
      var mx = (a.x + b.x) / 2 + nx * curva, my = (a.y + b.y) / 2 + ny * curva;
      var N = 14, esq = [], dir = [], k;
      for (k = 0; k <= N; k++) {
        var t = k / N, u = 1 - t;
        var x = u * u * a.x + 2 * u * t * mx + t * t * b.x, y = u * u * a.y + 2 * u * t * my + t * t * b.y;
        var tx = 2 * (u * (mx - a.x) + t * (b.x - mx)), ty = 2 * (u * (my - a.y) + t * (b.y - my)), tl = Math.hypot(tx, ty) || 1;
        var s = Math.abs(1 - 2 * t), w = (grossa ? .42 : .34) + (grossa ? 1.7 : 1.2) * s * s * s;
        esq.push([x - ty / tl * w, y + tx / tl * w]); dir.push([x + ty / tl * w, y - tx / tl * w]);
      }
      cc.fillStyle = 'rgba(' + tom + ',' + alfa + ')';
      cc.beginPath(); cc.moveTo(esq[0][0], esq[0][1]);
      for (k = 1; k <= N; k++) cc.lineTo(esq[k][0], esq[k][1]);
      for (k = N; k >= 0; k--) cc.lineTo(dir[k][0], dir[k][1]);
      cc.closePath(); cc.fill();
    }
    arestas.forEach(function (e) {
      var a = nos[e[0]], b = nos[e[1]], d = Math.hypot(a.x - b.x, a.y - b.y), longa = d > 460;
      fibra(a, b, longa ? D : V, longa ? .5 : .4, !longa);
    });

    nos.forEach(function (p) {
      var hub = p.g >= 11, raio = 2.9 + p.g * .5, tom = hub ? MN : (p.azul ? AZ : V);
      brilho(p.x, p.y, raio * 4.5, tom, hub ? .2 : .1);
      var giro = p.x % 3;
      cc.fillStyle = 'rgba(2,8,5,.96)';
      cc.beginPath(); cc.ellipse(p.x, p.y, raio + 2.6, raio + 2.1, giro, 0, 7); cc.fill();
      cc.fillStyle = 'rgba(' + tom + ',' + (hub ? .55 : .2) + ')';
      cc.beginPath(); cc.ellipse(p.x, p.y, raio, raio * .84, giro, 0, 7); cc.fill();
      cc.strokeStyle = 'rgba(' + tom + ',1)'; cc.lineWidth = hub ? 2.2 : 1.6;
      cc.beginPath(); cc.ellipse(p.x, p.y, raio, raio * .84, giro, 0, 7); cc.stroke();
      cc.fillStyle = 'rgba(2,8,5,.8)';   /* núcleo, visível quando a lente amplia */
      cc.beginPath(); cc.ellipse(p.x, p.y, raio * .4, raio * .32, giro, 0, 7); cc.fill();
    });
    return { nos: nos, arestas: arestas };
  })();

  var ctxF = fundo.getContext('2d'), ctxL = lupa.getContext('2d');
  var L = 0, A = 0, d = 0, cx = 0, cy = 0, casa = null, pos = null, alvo = null, ritmo = .1, quadro = 0, antes = 0, medida = '', toque = null;
  function limita(p) { return [Math.min(0, Math.max(L - CAMPO, p[0])), Math.min(0, Math.max(A - CAMPO, p[1]))]; }

  function mede() {
    var t = tecido.getBoundingClientRect(), v = vidro.getBoundingClientRect();
    if (!t.width || !v.width) return;
    var m = [t.width, t.height, v.width, v.left - t.left, v.top - t.top].map(Math.round).join();
    if (m === medida) return; medida = m;
    L = t.width; A = t.height; d = v.width; cx = v.left - t.left + d / 2; cy = v.top - t.top + d / 2;
    var n = Math.min(2, devicePixelRatio || 1);
    fundo.width = Math.round(L * n); fundo.height = Math.round(A * n); ctxF.setTransform(n, 0, 0, n, 0, 0);
    lupa.width = lupa.height = Math.round(d * Math.min(2, devicePixelRatio || 1));
    ctxF.imageSmoothingQuality = ctxL.imageSmoothingQuality = 'high';
    casa = limita([cx - CAMPO * .52, cy - CAMPO * .47]);
    alvo = casa.slice(); if (!pos || !quadro) pos = casa.slice();
    desenha();
  }
  /* Potenciais de ação: um pulso corre pela mesma curva que desenha a fibra. */
  var pulsa = [], rp = NA.rng(90210);
  (function () {
         for (var i = 0; i < 120; i++) pulsa.push({ e: Math.floor(rp() * GR.arestas.length), d: rp() < .5, t: rp(), v: .2 + rp() * .32 });
  })();
  function curvaP(a, b, t) {
    var dx = b.x - a.x, dy = b.y - a.y, Lf = Math.hypot(dx, dy) || 1, nx = -dy / Lf, ny = dx / Lf;
    var curva = ((a.x + b.y) % 2 < 1 ? 1 : -1) * Lf * .055;
    var mx = (a.x + b.x) / 2 + nx * curva, my = (a.y + b.y) / 2 + ny * curva, u = 1 - t;
    return [u * u * a.x + 2 * u * t * mx + t * t * b.x, u * u * a.y + 2 * u * t * my + t * t * b.y];
  }
  function pulsos(ctx, ox, oy, k, forca) {
    var i, j;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < pulsa.length; i++) {
      var p = pulsa[i], e = GR.arestas[p.e];
      if (!e || p.t < 0) continue;
      var a = GR.nos[p.d ? e[0] : e[1]], b = GR.nos[p.d ? e[1] : e[0]];
      for (j = 0; j < 7; j++) {
        var t = p.t - j * .04;
        if (t < 0 || t > 1) continue;
        var q = curvaP(a, b, t), al = forca * (1 - j / 7) * (1 - Math.abs(2 * p.t - 1) * .4);
        if (al <= .01) continue;
        ctx.fillStyle = 'rgba(155,255,207,' + al.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(ox + q[0] * k, oy + q[1] * k, Math.max(.4, (3.2 - j * .34) * k), 0, 7); ctx.fill();
      }
    }
    ctx.restore();
  }

  function desenha() {
    if (!pos) return;
    ctxF.clearRect(0, 0, L, A); ctxF.globalAlpha = .42;
    ctxF.drawImage(campo, 0, 0, campo.width, campo.height, pos[0], pos[1], CAMPO, CAMPO);
    ctxF.globalAlpha = 1;
    var lado = d / ZOOM;
    ctxL.clearRect(0, 0, lupa.width, lupa.height);
    ctxL.drawImage(campo, (cx - pos[0] - lado / 2) * S, (cy - pos[1] - lado / 2) * S, lado * S, lado * S, 0, 0, lupa.width, lupa.height);
    if (NA.quieto.matches) return;
    pulsos(ctxF, pos[0], pos[1], 1, .42);
    var kl = lupa.width / lado;
    pulsos(ctxL, -(cx - pos[0] - lado / 2) * kl, -(cy - pos[1] - lado / 2) * kl, kl, .9);
  }
  function passo(agora) {
    var k = 1 - Math.pow(1 - ritmo, Math.min(50, agora - antes) / 16.7); antes = agora;
    var dx = alvo[0] - pos[0], dy = alvo[1] - pos[1];
    if (Math.abs(dx) + Math.abs(dy) < .3) { pos = alvo.slice(); quadro = 0; } else { pos[0] += dx * k; pos[1] += dy * k; quadro = requestAnimationFrame(passo); }
    desenha();
  }
  function vai(p, r) { if (!pos || NA.quieto.matches) return; alvo = limita(p); ritmo = r || .1; if (!quadro) { antes = performance.now(); quadro = requestAnimationFrame(passo); } }

  var pagina = cena.closest('section');
  pagina.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || !casa) return;
    var t = tecido.getBoundingClientRect(), x = e.clientX - t.left, y = e.clientY - t.top;
    vai(y > 0 && y < A ? [casa[0] - (x - cx) * .5, casa[1] - (y - cy) * .5] : casa);
  });
  pagina.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch' && casa) vai(casa); });
  vidro.addEventListener('pointerdown', function (e) {
    if (!pos) return; vidro.setPointerCapture(e.pointerId); cancelAnimationFrame(quadro); quadro = 0;
    toque = { x: e.clientX, y: e.clientY, p: pos.slice(), vx: 0, vy: 0, t: e.timeStamp };
  });
  vidro.addEventListener('pointermove', function (e) {
    if (!toque) return;
    var n = limita([toque.p[0] + (e.clientX - toque.x) / ZOOM, toque.p[1] + (e.clientY - toque.y) / ZOOM]), dt = Math.max(1, e.timeStamp - toque.t);
    toque.vx = (n[0] - pos[0]) / dt; toque.vy = (n[1] - pos[1]) / dt; toque.t = e.timeStamp; pos = n; desenha();
  });
  ['pointerup', 'pointercancel'].forEach(function (f) {
    vidro.addEventListener(f, function () { if (!toque) return; var v = toque; toque = null; vai([pos[0] + v.vx * 160, pos[1] + v.vy * 160]); });
  });

  var ro = new ResizeObserver(mede); ro.observe(pagina); mede();
  cena.classList.add('pronta');
  if (casa && !NA.quieto.matches) { pos = limita([casa[0] + 180, casa[1] + 110]); vai(casa, .045); }

  if (!NA.quieto.matches) NA.anima(cena, function (dt) {
    for (var i = 0; i < pulsa.length; i++) {
      var p = pulsa[i];
      p.t += p.v * dt;
      if (p.t > 1) { p.e = Math.floor(rp() * GR.arestas.length); p.d = rp() < .5; p.t = -rp() * .5; }
    }
    if (!quadro) desenha();
  });
})();
