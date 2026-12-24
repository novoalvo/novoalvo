/* Reposicionamento: grafo que liga a doença a compostos que revertem ou imitam sua assinatura. */
(function () {
  'use strict';
  var cv = document.getElementById('farmacos');
  if (!cv) return;
  var G = 20, r = NA.rng(515), i, j;
  var doenca = [];
  for (i = 0; i < G; i++) doenca.push((r() < .5 ? -1 : 1) * (.25 + r() * .75));

  var compostos = [];
  for (i = 0; i < 24; i++) {
    var tipo = i < 7 ? -1 : i < 14 ? 1 : 0, forca = tipo ? .45 + r() * .5 : .05 + r() * .25, v = [];
    for (j = 0; j < G; j++) v.push(tipo ? doenca[j] * -tipo * forca + NA.normal(r) * .35 : NA.normal(r) * .6);
    var cor = correl(v, doenca);
    compostos.push({ letra: String.fromCharCode(65 + i % 26) + (i > 25 ? '2' : ''), v: v, r: cor });
  }
  function nomeDe(c) { return T('Composto %l', { l: c.letra }); }
  function correl(a, b) {
    var ma = 0, mb = 0, k; for (k = 0; k < G; k++) { ma += a[k]; mb += b[k]; } ma /= G; mb /= G;
    var sa = 0, sb = 0, s = 0;
    for (k = 0; k < G; k++) { s += (a[k] - ma) * (b[k] - mb); sa += (a[k] - ma) * (a[k] - ma); sb += (b[k] - mb) * (b[k] - mb); }
    return s / Math.sqrt(sa * sb);
  }
  compostos.forEach(function (c, k) {
    var meia = c.r < 0 ? Math.PI : 0, ang = meia + (r() - .5) * 1.7 + (k % 2 ? .3 : -.3);
    c.ang = ang; c.raio = .42 + (1 - Math.abs(c.r)) * .62; c.fase = r() * 6.28;
    c.texto = c.r < -.45 ? 'Desce o que a doença sobe e sobe o que ela desce. É um espelho: candidato para os próximos testes.'
      : c.r > .45 ? 'Empurra os genes para o mesmo lado que a doença. Poderia até piorar o quadro.'
        : 'Mexe em vários genes, mas sem relação clara com a doença. Não ajuda nem atrapalha.';
  });
  /* ligações entre compostos de efeito parecido */
  var ligas = [];
  for (i = 0; i < compostos.length; i++) for (j = i + 1; j < compostos.length; j++) {
    var c = correl(compostos[i].v, compostos[j].v);
    if (c > .66) ligas.push([i, j]);
  }

  var sel = -1, filtro = 'todos', fase = 0, lugares = [];
  var t = NA.tela(cv, pinta);

  function visivel(c) { return filtro === 'todos' || (filtro === 'reverte' ? c.r < -.25 : c.r > .25); }

  function pinta(a) {
    var ctx = a.ctx, w = a.w, h = a.h, k;
    if (!w) return;
    ctx.clearRect(0, 0, w, h);
    var cx = w / 2, cy = h / 2, R = Math.min(w, h) * .42;
    lugares = compostos.map(function (c, idx) {
      var fl = NA.quieto.matches ? 0 : Math.sin(fase + c.fase) * .018;
      return { x: cx + Math.cos(c.ang) * (c.raio + fl) * R * 1.35, y: cy + Math.sin(c.ang) * (c.raio + fl) * R, i: idx };
    });
    ctx.strokeStyle = 'rgba(94,125,108,.45)'; ctx.lineWidth = 1;
    ligas.forEach(function (l) {
      if (!visivel(compostos[l[0]]) || !visivel(compostos[l[1]])) return;
      ctx.beginPath(); ctx.moveTo(lugares[l[0]].x, lugares[l[0]].y); ctx.lineTo(lugares[l[1]].x, lugares[l[1]].y); ctx.stroke();
    });
    compostos.forEach(function (c, idx) {
      if (!visivel(c)) return;
      var p = lugares[idx], f = Math.abs(c.r);
      ctx.strokeStyle = 'rgba(94,125,108,' + (.25 + f * .55) + ')'; ctx.lineWidth = .5 + f * 2.5;
      ctx.setLineDash(idx === sel ? [] : [3, 6]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.setLineDash([]);
    });
    compostos.forEach(function (c, idx) {
      if (!visivel(c)) return;
      var p = lugares[idx], ativo = idx === sel, L = 30 + Math.abs(c.r) * 16;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(c.ang + Math.PI / 2);
      ctx.globalAlpha = ativo ? 1 : .55 + Math.abs(c.r) * .45;
      ctx.fillStyle = NA.C.amarelo;
      ctx.beginPath(); ctx.roundRect(-L / 2, -L * .17, L / 2, L * .34, L * .17); ctx.fill();
      ctx.fillStyle = c.r < 0 ? '#8c7400' : '#ffe98a';
      ctx.beginPath(); ctx.roundRect(0, -L * .17, L / 2, L * .34, L * .17); ctx.fill();
      if (ativo) { ctx.strokeStyle = NA.C.texto; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-L / 2 - 3, -L * .17 - 3, L + 6, L * .34 + 6, L * .24); ctx.stroke(); }
      ctx.restore();
      ctx.globalAlpha = 1;
      if (ativo) {
        ctx.fillStyle = NA.C.texto; ctx.font = '600 13px system-ui,sans-serif'; ctx.textAlign = p.x > cx ? 'left' : 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(nomeDe(c), p.x + (p.x > cx ? 22 : -22), p.y);
      }
    });
    /* doença no centro */
    ctx.beginPath(); ctx.arc(cx, cy, 34, 0, 7); ctx.fillStyle = 'rgba(54,242,142,.16)'; ctx.fill();
    ctx.strokeStyle = NA.C.verde; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = NA.C.verde; ctx.font = '600 13px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(T('doença'), cx, cy);
    ctx.fillStyle = NA.C.suave; ctx.font = '600 12px system-ui,sans-serif';
    ctx.textAlign = 'left'; ctx.fillText(T('revertem ←'), 12, 18);
    ctx.textAlign = 'right'; ctx.fillText(T('→ imitam'), w - 12, 18);
  }

  var elNome = document.getElementById('f-nome'), elTexto = document.getElementById('f-texto'), elBarras = document.getElementById('f-barras');
  function mostra(idx) {
    sel = idx;
    var c = compostos[idx];
    elNome.textContent = nomeDe(c);
    elTexto.innerHTML = '<b>' + NA.esc(T('Correlação com a doença: %r', { r: NA.num(c.r, 2) })) + '</b><br>' + NA.esc(T(c.texto));
    function linha(v, rot) {
      return '<p>' + rot + '</p><div>' + v.map(function (x) {
        var lim = Math.max(0, Math.min(1, Math.abs(x) / 1.6));
        return '<span class="' + (x > 0 ? 's' : 'd') + '" style="--v:' + lim.toFixed(3) + '"></span>';
      }).join('') + '</div>';
    }
    elBarras.innerHTML = linha(doenca, T('Doença')) + linha(c.v, nomeDe(c));
    pinta(t);
  }
  cv.addEventListener('pointerdown', function (e) {
    var b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, achou = -1, melhor = 34;
    lugares.forEach(function (p) {
      if (!visivel(compostos[p.i])) return;
      var d = Math.hypot(p.x - x, p.y - y); if (d < melhor) { melhor = d; achou = p.i; }
    });
    if (achou >= 0) mostra(achou);
  });
  document.getElementById('f-filtro').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filtro = b.dataset.f;
    [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    if (sel >= 0 && !visivel(compostos[sel])) sel = -1;
    pinta(t);
  });
  document.getElementById('f-melhor').addEventListener('click', function () {
    var melhor = 0;
    compostos.forEach(function (c, k) { if (c.r < compostos[melhor].r) melhor = k; });
    filtro = 'todos';
    document.querySelectorAll('#f-filtro button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.f === 'todos')); });
    mostra(melhor);
  });

  mostra(2);
  addEventListener('idioma', function () { mostra(sel >= 0 ? sel : 2); });
  if (!NA.quieto.matches) NA.anima(cv, function (dt) { fase += dt * .8; pinta(t); });
})();
