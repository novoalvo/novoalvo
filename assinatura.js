/* Etapa 1: gráfico vulcão e mapa de calor com uma coorte simulada. */
(function () {
  'use strict';
  var cv = document.getElementById('vulcao');
  if (!cv) return;
  var M = 900, VERDADEIROS = 110, AMOSTRAS = 20;
  var genes = [], semente = 2026, n = 12;
  var fc = 1, fdr = .05;
  var FDRS = [1, .5, .2, .1, .05, .01, .001], NOMES = ['sem filtro', '50%', '20%', '10%', '5%', '1%', '0,1%'];

  function phi(x) { /* cauda da normal, aproximação de Abramowitz e Stegun */
    var t = 1 / (1 + .2316419 * Math.abs(x));
    var d = .3989422804014327 * Math.exp(-(x * x) / 2);
    var p = d * t * (1.330274429 * t * t * t * t - 1.821255978 * t * t * t + 1.781477937 * t * t - .356563782 * t + .319381530);
    return x > 0 ? p : 1 - p;
  }

  function sorteia() {
    var r = NA.rng(semente), i, j;
    genes = [];
    for (i = 0; i < M; i++) {
      var vero = i < VERDADEIROS, efeito = vero ? (r() < .5 ? -1 : 1) * (.7 + r() * 2) : 0;
      var dp = .8 + r() * .5, amostras = [];
      for (j = 0; j < AMOSTRAS; j++) amostras.push((j >= AMOSTRAS / 2 ? efeito : 0) + NA.normal(r) * dp);
      genes.push({ nome: 'GENE' + (1000 + i), efeito: efeito, vero: vero, dp: dp, a: amostras, ruido: NA.normal(r) });
    }
    mede();
  }
  function mede() { /* n pessoas por grupo mudam o erro padrão e, com ele, o valor de p */
    var i, ps = [];
    for (i = 0; i < M; i++) {
      var g = genes[i], ep = g.dp * Math.sqrt(2 / n);
      g.obs = g.efeito + g.ruido * ep;
      g.t = g.obs / ep;
      g.p = Math.max(1e-16, Math.min(1, 2 * phi(Math.abs(g.t))));
      ps.push([g.p, i]);
    }
    ps.sort(function (a, b) { return a[0] - b[0]; });
    var menor = 1;
    for (i = M - 1; i >= 0; i--) { menor = Math.min(menor, ps[i][0] * M / (i + 1)); genes[ps[i][1]].q = menor; }
  }
  function passou(g) { return Math.abs(g.obs) >= fc && g.q <= fdr; }

  var tv = NA.tela(cv, vulcao), tc = NA.tela(document.getElementById('calor'), calor);

  function vulcao(a) {
    var ctx = a.ctx, w = a.w, h = a.h, i;
    var ml = 46, mb = 38, mt = 14, mr = 14, X = 3.6, Y = 16;
    ctx.clearRect(0, 0, w, h);
    if (!genes.length) return;
    function px(v) { return ml + (v + X) / (2 * X) * (w - ml - mr); }
    function py(v) { return h - mb - Math.max(0, Math.min(1, v / Y)) * (h - mb - mt); }
    ctx.strokeStyle = NA.C.linha; ctx.lineWidth = 1; ctx.fillStyle = NA.C.suave; ctx.font = '12px system-ui,sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(px(i), mt); ctx.lineTo(px(i), h - mb); ctx.stroke(); ctx.fillText(i, px(i), h - mb + 7); }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (i = 0; i <= 15; i += 5) { ctx.beginPath(); ctx.moveTo(ml, py(i)); ctx.lineTo(w - mr, py(i)); ctx.stroke(); ctx.fillText(i, ml - 6, py(i)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(T('mudança na expressão (log₂)'), (ml + w - mr) / 2, h - 4);
    ctx.save(); ctx.translate(13, (mt + h - mb) / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'top'; ctx.fillText(T('−log₁₀ do valor de p'), 0, 0); ctx.restore();

    var dentro = [[], []], fora = [];
    for (i = 0; i < M; i++) {
      var g = genes[i], x = px(Math.max(-X, Math.min(X, g.obs))), y = py(-Math.log10(g.p));
      if (passou(g)) dentro[g.obs > 0 ? 0 : 1].push(x, y); else fora.push(x, y);
    }
    function bolas(lista, cor, raio, alfa) {
      ctx.fillStyle = cor; ctx.globalAlpha = alfa; ctx.beginPath();
      for (var k = 0; k < lista.length; k += 2) { ctx.moveTo(lista[k] + raio, lista[k + 1]); ctx.arc(lista[k], lista[k + 1], raio, 0, 7); }
      ctx.fill(); ctx.globalAlpha = 1;
    }
    bolas(fora, NA.C.contorno, 2.1, .55);
    bolas(dentro[0], NA.C.verde, 3.1, 1);
    bolas(dentro[1], NA.C.azul, 3.1, 1);
    /* linhas de corte */
    ctx.strokeStyle = NA.C.amarelo; ctx.setLineDash([5, 6]); ctx.lineWidth = 1.5;
    [-fc, fc].forEach(function (v) { if (Math.abs(v) < X) { ctx.beginPath(); ctx.moveTo(px(v), mt); ctx.lineTo(px(v), h - mb); ctx.stroke(); } });
    ctx.setLineDash([]);
  }

  var escolhidos = [];
  function calor(a) {
    var ctx = a.ctx, w = a.w, h = a.h, i, j;
    ctx.clearRect(0, 0, w, h);
    if (!genes.length) return;
    escolhidos = genes.filter(passou).sort(function (x, y) { return Math.abs(y.obs) - Math.abs(x.obs); }).slice(0, 26);
    var topo = 20, lado = 0, linhas = escolhidos.length;
    if (!linhas) { ctx.fillStyle = NA.C.suave; ctx.font = '14px system-ui,sans-serif'; ctx.fillText(T('Nenhum gene passa nos filtros.'), 0, 24); return; }
    var lh = Math.min(14, (h - topo) / linhas), lw = (w - lado) / AMOSTRAS;
    for (i = 0; i < linhas; i++) for (j = 0; j < AMOSTRAS; j++) {
      var v = Math.max(-2.2, Math.min(2.2, escolhidos[i].a[j] * (n / 12 > 1 ? 1 : 1))) / 2.2;
      ctx.fillStyle = v > 0 ? 'rgba(54,242,142,' + (.12 + Math.abs(v) * .88) + ')' : 'rgba(76,157,255,' + (.12 + Math.abs(v) * .88) + ')';
      ctx.fillRect(lado + j * lw, topo + i * lh, Math.ceil(lw) - .5, Math.max(1, lh - .5));
    }
    ctx.font = '600 12px system-ui,sans-serif'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = NA.C.suave; ctx.textAlign = 'center';
    ctx.fillText(T('controles'), lado + w / 4 - lado / 4, 13);
    ctx.fillStyle = NA.C.verde; ctx.fillText(T('pacientes'), lado + w * .75 - lado / 4, 13);
    ctx.strokeStyle = NA.C.texto; ctx.lineWidth = 1; ctx.beginPath();
    ctx.moveTo(lado + w / 2 - lado / 2, topo); ctx.lineTo(lado + w / 2 - lado / 2, topo + linhas * lh); ctx.stroke();
  }

  function atualiza() {
    tv.redesenha(); tc.redesenha();
    var sel = genes.filter(passou), certos = sel.filter(function (g) { return g.vero; }).length;
    var achados = Math.round(certos / VERDADEIROS * 100), falsos = sel.length ? Math.round((sel.length - certos) / sel.length * 100) : 0;
    document.getElementById('placar-genes').innerHTML = '<b>' + sel.length + '</b> ' + NA.esc(T('genes entram na assinatura')) + '<br><span>' +
      NA.esc(sel.length ? T('%a% dos %v genes realmente alterados foram encontrados, e %f% da lista é alarme falso.', { a: achados, v: VERDADEIROS, f: falsos })
        : T('Afrouxe os filtros para ver algum gene.')) + '</span>';
    document.getElementById('calor-titulo').textContent = escolhidos.length
      ? T('Os %n genes com maior mudança, pessoa a pessoa.', { n: escolhidos.length })
      : T('Mapa de calor dos genes selecionados.');
  }

  var mostras = [];
  function liga(id, saida, fn, manipula) {
    var el = document.getElementById(id), out = document.getElementById(saida);
    function mostra() { out.textContent = fn(el.value); }
    mostras.push(mostra);
    el.addEventListener('input', function () { manipula(el.value); mostra(); atualiza(); });
    mostra();
  }
  liga('v-fc', 'o-fc', function (v) { return NA.num(+v, 1); }, function (v) { fc = +v; });
  liga('v-fdr', 'o-fdr', function (v) { return T(NOMES[+v]); }, function (v) { fdr = FDRS[+v]; });
  liga('v-n', 'o-n', function (v) { return v + ' ' + T('pessoas'); }, function (v) { n = +v; mede(); });
  document.getElementById('v-novo').addEventListener('click', function () { semente = (semente * 7 + 13) % 99991; sorteia(); atualiza(); });

  sorteia(); atualiza();
  addEventListener('idioma', function () { mostras.forEach(function (f) { f(); }); atualiza(); });
})();
