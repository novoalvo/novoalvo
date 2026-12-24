/* Etapa 2: rede de coexpressão com módulos, mais o teste da rede embaralhada. */
(function () {
  'use strict';
  var cv = document.getElementById('coexp');
  if (!cv) return;
  var MOD = [
    { nome: 'módulo verde: sinapse', cor: '#36f28e', pre: 'SYN' },
    { nome: 'módulo azul: inflamação', cor: '#4c9dff', pre: 'INF' },
    { nome: 'módulo amarelo: metabolismo', cor: '#ffd21a', pre: 'MTB' },
    { nome: 'módulo claro: mielina', cor: '#a9bbb0', pre: 'MYL' }
  ];
  var r = NA.rng(99), nos = [], arestas = [], i, j;
  var centros = [[-.52, -.3], [.5, -.34], [.44, .38], [-.46, .4]];
  for (i = 0; i < 56; i++) {
    var m = i % 4, a = r() * 6.2832, d = Math.sqrt(r()) * .3;
    nos.push({ nome: MOD[m].pre + (100 + i), m: m, x: centros[m][0] + Math.cos(a) * d, y: centros[m][1] + Math.sin(a) * d * .85, vx: 0, vy: 0, g: 0 });
  }
  for (i = 0; i < nos.length; i++) for (j = i + 1; j < nos.length; j++) {
    var mesmo = nos[i].m === nos[j].m, p = mesmo ? .42 : .03;
    if (r() < p) arestas.push({ a: i, b: j, w: (mesmo ? .62 : .42) + r() * .3 });
  }
  arestas.forEach(function (e) { nos[e.a].g++; nos[e.b].g++; });

  var limite = .6, sel = -1, arrasto = null, lugares = [];
  var t = NA.tela(cv, pinta);
  function visivel(e) { return e.w >= limite; }

  function pinta(a) {
    var ctx = a.ctx, w = a.w, h = a.h;
    if (!w) return;
    ctx.clearRect(0, 0, w, h);
    var k = Math.min(w, h) * .44, cx = w / 2, cy = h / 2;
    lugares = nos.map(function (nd) { return { x: cx + nd.x * k * 1.5, y: cy + nd.y * k }; });
    var vizinhos = {};
    arestas.forEach(function (e) {
      if (!visivel(e)) return;
      var ligado = sel >= 0 && (e.a === sel || e.b === sel);
      if (ligado) { vizinhos[e.a] = 1; vizinhos[e.b] = 1; }
      ctx.strokeStyle = ligado ? NA.C.texto : 'rgba(94,125,108,' + (.2 + (e.w - .4) * .8) + ')';
      ctx.lineWidth = ligado ? 2.4 : .6 + (e.w - .4) * 3;
      ctx.beginPath(); ctx.moveTo(lugares[e.a].x, lugares[e.a].y); ctx.lineTo(lugares[e.b].x, lugares[e.b].y); ctx.stroke();
    });
    nos.forEach(function (nd, idx) {
      var p = lugares[idx], raio = 5 + Math.min(9, nd.g * .55), ativo = idx === sel;
      ctx.beginPath(); ctx.arc(p.x, p.y, raio, 0, 7);
      ctx.fillStyle = MOD[nd.m].cor; ctx.globalAlpha = sel < 0 || ativo || vizinhos[idx] ? 1 : .32; ctx.fill();
      if (ativo) { ctx.globalAlpha = 1; ctx.lineWidth = 2.5; ctx.strokeStyle = NA.C.texto; ctx.stroke(); }
      ctx.globalAlpha = 1;
    });
    if (sel >= 0) {
      var p = lugares[sel];
      ctx.fillStyle = NA.C.texto; ctx.font = '600 13px system-ui,sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(nos[sel].nome, p.x, p.y - 18);
    }
  }

  function conta(grupo) { /* ligações internas do grupo */
    var dentro = {}; grupo.forEach(function (g) { dentro[g] = 1; });
    return arestas.filter(function (e) { return visivel(e) && dentro[e.a] && dentro[e.b]; }).length;
  }
  function grau() { var g = {}; arestas.forEach(function (e) { if (!visivel(e)) return; g[e.a] = (g[e.a] || 0) + 1; g[e.b] = (g[e.b] || 0) + 1; }); return g; }

  var elNome = document.getElementById('r-nome'), elTexto = document.getElementById('r-texto');
  function mostra(idx) {
    sel = idx;
    var nd = nos[idx], g = grau()[idx] || 0;
    elNome.textContent = nd.nome;
    elTexto.textContent = T(g === 1 ? 'Do %m. Com a correlação mínima atual, está ligado a %n gene.'
      : 'Do %m. Com a correlação mínima atual, está ligado a %n genes.', { m: T(MOD[nd.m].nome), n: g });
    pinta(t);
  }
  cv.addEventListener('pointerdown', function (e) {
    cv.setPointerCapture(e.pointerId);
    var b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, achou = -1, melhor = 22;
    lugares.forEach(function (p, idx) { var d = Math.hypot(p.x - x, p.y - y); if (d < melhor) { melhor = d; achou = idx; } });
    if (achou >= 0) { mostra(achou); arrasto = { i: achou, k: Math.min(b.width, b.height) * .44 }; }
  });
  cv.addEventListener('pointermove', function (e) {
    if (!arrasto) return;
    var b = cv.getBoundingClientRect();
    nos[arrasto.i].x = (e.clientX - b.left - b.width / 2) / (arrasto.k * 1.5);
    nos[arrasto.i].y = (e.clientY - b.top - b.height / 2) / arrasto.k;
    pinta(t);
  });
  ['pointerup', 'pointercancel'].forEach(function (f) { cv.addEventListener(f, function () { arrasto = null; }); });

  var saida = document.getElementById('o-lim'), lim = document.getElementById('r-lim');
  function rotulo() { saida.textContent = NA.num(+lim.value, 2); }
  lim.addEventListener('input', function () { limite = +lim.value; rotulo(); if (sel >= 0) mostra(sel); else pinta(t); });
  rotulo();
  document.getElementById('r-hub').addEventListener('click', function () {
    var g = grau(), melhor = 0, m = -1;
    nos.forEach(function (nd, idx) { if ((g[idx] || 0) > melhor) { melhor = g[idx]; m = idx; } });
    if (m >= 0) mostra(m);
  });

  /* Rede embaralhada mantendo o número de vizinhos de cada gene. */
  var ultimo = null, tn = NA.tela(document.getElementById('nulo'), function (a) { nulo(ultimo, a); });
  function embaralha(rr) {
    var es = arestas.filter(visivel).map(function (e) { return [e.a, e.b]; }), tent;
    for (tent = 0; tent < es.length * 6; tent++) {
      var i1 = Math.floor(rr() * es.length), i2 = Math.floor(rr() * es.length);
      if (i1 === i2) continue;
      var e1 = es[i1], e2 = es[i2], a1 = e1[0], b1 = e1[1], a2 = e2[0], b2 = e2[1];
      if (a1 === a2 || a1 === b2 || b1 === a2 || b1 === b2) continue;
      es[i1] = [a1, b2]; es[i2] = [a2, b1];
    }
    return es;
  }
  function roda(tipo) {
    var grupo, rr = NA.rng(Date.now() % 99991);
    if (tipo === 'modulo') grupo = nos.map(function (nd, idx) { return nd.m === 0 ? idx : -1; }).filter(function (x) { return x >= 0; });
    else { grupo = []; while (grupo.length < 14) { var c = Math.floor(rr() * nos.length); if (grupo.indexOf(c) < 0) grupo.push(c); } }
    var dentro = {}; grupo.forEach(function (g) { dentro[g] = 1; });
    var obs = conta(grupo), dist = [], k, maior = 0;
    for (k = 0; k < 300; k++) {
      var es = embaralha(rr), c2 = 0, q;
      for (q = 0; q < es.length; q++) if (dentro[es[q][0]] && dentro[es[q][1]]) c2++;
      dist.push(c2); if (c2 >= obs) maior++;
    }
    ultimo = { obs: obs, dist: dist, tipo: tipo, p: (maior + 1) / 301, media: dist.reduce(function (a, b) { return a + b; }, 0) / dist.length };
    nulo(ultimo);
    textoNulo();
  }
  function textoNulo() {
    if (!ultimo) return;
    document.getElementById('nulo-texto').innerHTML = T('%g tem <b>%o</b> ligações internas. O acaso produz em média %m. Valor de p: %p.', {
      g: T(ultimo.tipo === 'modulo' ? 'O módulo verde' : 'O grupo sorteado'), o: ultimo.obs, m: NA.num(ultimo.media, 1),
      p: ultimo.p < .005 ? T('menor que 0,005') : NA.num(ultimo.p, 3)
    });
  }
  function nulo(d, a) {
    a = a || tn;
    if (!a) return;
    var ctx = a.ctx, w = a.w, h = a.h;
    if (!w) return;
    ctx.clearRect(0, 0, w, h);
    if (!d) return;
    var max = Math.max(d.obs + 2, Math.max.apply(null, d.dist) + 2), caixas = max + 1, hist = new Array(caixas).fill(0);
    d.dist.forEach(function (v) { hist[v]++; });
    var alto = Math.max.apply(null, hist), lw = w / caixas, k;
    for (k = 0; k < caixas; k++) {
      var alt = hist[k] / alto * (h - 24);
      ctx.fillStyle = 'rgba(94,125,108,.75)';
      ctx.fillRect(k * lw, h - 18 - alt, Math.max(1, lw - 1), alt);
    }
    var x = (d.obs + .5) * lw;
    ctx.strokeStyle = NA.C.verde; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, 2); ctx.lineTo(x, h - 18); ctx.stroke();
    ctx.fillStyle = NA.C.verde; ctx.font = '600 12px system-ui,sans-serif';
    ctx.textAlign = x > w / 2 ? 'right' : 'left';
    ctx.fillText(T('observado: %n', { n: d.obs }), x + (x > w / 2 ? -6 : 6), 12);
    ctx.fillStyle = NA.C.suave; ctx.font = '12px system-ui,sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(T('ligações internas em 300 redes embaralhadas'), w / 2, h - 4);
  }
  document.querySelectorAll('[data-nulo]').forEach(function (b) { b.addEventListener('click', function () { roda(b.dataset.nulo); }); });

  mostra(0);
  addEventListener('idioma', function () { if (sel >= 0) mostra(sel); textoNulo(); nulo(ultimo); });
})();
