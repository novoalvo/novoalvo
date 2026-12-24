/* Etapa 4: nota CNS MPO (Wager e colaboradores, 2010) e um corte da barreira hematoencefálica. */
(function () {
  'use strict';
  var cv = document.getElementById('vaso');
  if (!cv) return;
  var P = [
    { id: 'clogp', nome: 'Lipofilicidade (clogP)', min: 0, max: 7, passo: .1, v: 2.8, casas: 1 },
    { id: 'mw', nome: 'Massa molecular (Da)', min: 150, max: 650, passo: 5, v: 320, casas: 0 },
    { id: 'tpsa', nome: 'Área polar (Å²)', min: 0, max: 160, passo: 1, v: 55, casas: 0 },
    { id: 'hbd', nome: 'Doadores de hidrogênio', min: 0, max: 6, passo: 1, v: 1, casas: 0 },
    { id: 'pka', nome: 'pKa da base', min: 2, max: 13, passo: .1, v: 8.2, casas: 1 }
  ];
  var PERFIS = [
    { nome: 'Perfil típico de SNC', v: { clogp: 2.8, mw: 305, tpsa: 48, hbd: 1, pka: 8.2 } },
    { nome: 'Grande e polar', v: { clogp: 1.6, mw: 540, tpsa: 125, hbd: 4, pka: 6 } },
    { nome: 'Muito lipofílico', v: { clogp: 5.8, mw: 430, tpsa: 35, hbd: 0, pka: 10.5 } }
  ];
  function val(id) { return P.filter(function (p) { return p.id === id; })[0].v; }
  function rampa(x, bom, ruim) { /* 1 até "bom", desce em linha reta até "ruim" */
    if (bom < ruim) return x <= bom ? 1 : x >= ruim ? 0 : (ruim - x) / (ruim - bom);
    return x >= bom ? 1 : x <= ruim ? 0 : (x - ruim) / (bom - ruim);
  }
  function notas() {
    var clogp = val('clogp'), pka = val('pka'), tpsa = val('tpsa');
    var clogd = clogp - Math.log10(1 + Math.pow(10, pka - 7.4));   /* forma neutra em pH 7,4 */
    var t = tpsa <= 20 ? 0 : tpsa < 40 ? (tpsa - 20) / 20 : tpsa <= 90 ? 1 : tpsa >= 120 ? 0 : (120 - tpsa) / 30;
    return {
      clogd: clogd,
      itens: [
        { r: 'clogP', n: rampa(clogp, 3, 5) },
        { r: T('clogD em pH 7,4 (%v)', { v: NA.num(clogd, 1) }), n: rampa(clogd, 2, 4) },
        { r: 'massa molecular', n: rampa(val('mw'), 360, 500) },
        { r: 'área polar', n: t },
        { r: 'doadores de hidrogênio', n: rampa(val('hbd'), .5, 3.5) },
        { r: 'pKa', n: rampa(pka, 8, 10) }
      ]
    };
  }
  function total() { return notas().itens.reduce(function (s, i) { return s + i.n; }, 0); }

  var caixa = document.getElementById('b-controles'), perfilAtivo = 0;
  function monta() {
    caixa.innerHTML = P.map(function (p) {
      return '<div><label for="b-' + p.id + '">' + NA.esc(T(p.nome)) + ' <output id="o-' + p.id + '"></output></label>' +
        '<input type="range" id="b-' + p.id + '" min="' + p.min + '" max="' + p.max + '" step="' + p.passo + '" value="' + p.v + '">' +
        '<meter id="m-' + p.id + '" min="0" max="1" value="1" aria-label="' + NA.esc(T('nota de %x', { x: T(p.nome) })) + '"></meter></div>';
    }).join('');
    document.getElementById('b-perfis').innerHTML = PERFIS.map(function (p, i) {
      return '<button type="button" data-p="' + i + '" aria-pressed="' + (i === perfilAtivo) + '">' + NA.esc(T(p.nome)) + '</button>';
    }).join('');
  }
  monta();

  var elNota = document.getElementById('b-nota');
  function atualiza() {
    var n = notas(), soma = 0;
    P.forEach(function (p) { document.getElementById('o-' + p.id).textContent = NA.num(p.v, p.casas); });
    document.getElementById('m-clogp').value = n.itens[0].n;
    document.getElementById('m-mw').value = n.itens[2].n;
    document.getElementById('m-tpsa').value = n.itens[3].n;
    document.getElementById('m-hbd').value = n.itens[4].n;
    document.getElementById('m-pka').value = n.itens[5].n;
    soma = total();
    elNota.innerHTML = '<b>' + NA.esc(T('%n de 6', { n: NA.num(soma, 1) })) + '</b><span>' +
      NA.esc(soma >= 4 ? T('Perfil compatível com fármacos do sistema nervoso central: segue para as próximas etapas.')
        : soma >= 3 ? T('Perfil intermediário: fica em reserva, à espera de outras evidências.')
          : T('Perfil pouco compatível: dificilmente chegaria ao sistema nervoso central em quantidade útil.')) +
      '</span><span style="display:block;margin-top:6px;color:var(--suave)">' +
      NA.esc(T('Menor nota: %x.', { x: T(n.itens.slice().sort(function (a, b) { return a.n - b.n; })[0].r) })) + '</span>';
  }
  caixa.addEventListener('input', function (e) {
    var p = P.filter(function (x) { return 'b-' + x.id === e.target.id; })[0];
    if (!p) return;
    p.v = +e.target.value;
    document.querySelectorAll('#b-perfis button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    atualiza();
  });
  document.getElementById('b-perfis').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var perfil = PERFIS[+b.dataset.p];
    P.forEach(function (p) { p.v = perfil.v[p.id]; document.getElementById('b-' + p.id).value = p.v; });
    [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    atualiza();
  });

  /* Desenho: sangue em cima, parede de células, tecido nervoso embaixo. */
  var bolhas = [], r = NA.rng(31), t = NA.tela(cv, function (a) { pinta(a, 0); });
  for (var i = 0; i < 22; i++) bolhas.push({ x: r() * 1.4 - .2, y: .1 + r() * .22, passou: false, v: .04 + r() * .05, fase: r() * 6.28 });
  function pinta(a, dt) {
    var ctx = a.ctx, w = a.w, h = a.h, i;
    if (!w) return;
    var nota = total(), chance = Math.max(.02, Math.min(.96, (nota - 1.6) / 3.6));
    var parede = h * .45;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(76,157,255,.08)'; ctx.fillRect(0, 0, w, parede);
    ctx.fillStyle = NA.C.suave; ctx.font = '600 13px system-ui,sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(T('sangue'), 12, 22);
    ctx.fillStyle = NA.C.verde; ctx.fillText(T('tecido nervoso'), 12, parede + 26);

    for (i = 0; i < 9; i++) { /* células da parede, encaixadas umas nas outras */
      var cw = w / 8.2, x = i * cw - cw * .1;
      ctx.beginPath(); ctx.roundRect(x, parede - 13, cw * .96, 26, 13);
      ctx.fillStyle = 'rgba(17,154,95,.5)'; ctx.fill();
      ctx.strokeStyle = NA.C.dendrito; ctx.lineWidth = 1.5; ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(169,187,176,.5)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, parede - 14); ctx.lineTo(w, parede - 14); ctx.moveTo(0, parede + 14); ctx.lineTo(w, parede + 14); ctx.stroke();

    /* neurônios do outro lado: corpo piramidal, dendritos que se ramificam e axônio com bainha */
    function ramo(x, y, ang, comp, larg, curva, prof) {
      var x2 = x + Math.cos(ang) * comp, y2 = y + Math.sin(ang) * comp;
      var mx = (x + x2) / 2 - Math.sin(ang) * comp * curva, my = (y + y2) / 2 + Math.cos(ang) * comp * curva;
      ctx.lineWidth = Math.max(.6, larg);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke();
      if (prof > 0) {
        ramo(x2, y2, ang - .52, comp * .6, larg * .6, -curva, prof - 1);
        ramo(x2, y2, ang + .46, comp * .64, larg * .6, curva, prof - 1);
      } else {
        ctx.beginPath(); ctx.arc(x2, y2, Math.max(.9, larg * .9), 0, 7); ctx.fill();
      }
    }
    var esc = Math.max(.7, Math.min(1.3, w / 760));
    for (i = 0; i < 4; i++) {
      var nx = w * (.16 + i * .23), ny = h * (.78 + Math.sin(i * 2) * .06), s = esc * (i % 2 ? .92 : 1.06);
      ctx.strokeStyle = NA.C.verde; ctx.fillStyle = NA.C.verde; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ramo(nx, ny - 8 * s, -Math.PI / 2 + .1, 24 * s, 2.1 * s, .16, 2);            /* dendrito apical */
      ramo(nx - 6 * s, ny - 4 * s, -Math.PI / 2 - .8, 16 * s, 1.7 * s, -.2, 1);
      ramo(nx + 6 * s, ny - 4 * s, -Math.PI / 2 + .85, 16 * s, 1.7 * s, .2, 1);
      ramo(nx - 7 * s, ny + 5 * s, Math.PI - .5, 13 * s, 1.5 * s, .22, 1);          /* dendritos basais */
      /* axônio com bainha de mielina e botão terminal */
      var ax = nx + 34 * s, ay = ny + 16 * s;
      ctx.strokeStyle = 'rgba(54,242,142,.7)'; ctx.lineWidth = 1.8 * s;
      ctx.beginPath(); ctx.moveTo(nx + 2 * s, ny + 8 * s); ctx.quadraticCurveTo(nx + 14 * s, ny + 18 * s, ax, ay); ctx.stroke();
      ctx.strokeStyle = 'rgba(17,154,95,.9)'; ctx.lineWidth = 4.4 * s;
      for (var k = 0; k < 3; k++) {
        var u0 = .18 + k * .27, u1 = u0 + .18;
        ctx.beginPath();
        ctx.moveTo(nx + 2 * s + (ax - nx - 2 * s) * u0, ny + 8 * s + (ay - ny - 8 * s) * u0 + 3 * s * Math.sin(u0 * 3));
        ctx.lineTo(nx + 2 * s + (ax - nx - 2 * s) * u1, ny + 8 * s + (ay - ny - 8 * s) * u1 + 3 * s * Math.sin(u1 * 3));
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(54,242,142,.85)';
      ctx.beginPath(); ctx.arc(ax, ay, 2.6 * s, 0, 7); ctx.fill();
      /* corpo celular em forma de pirâmide, com núcleo */
      ctx.beginPath();
      ctx.moveTo(nx, ny - 10 * s);
      ctx.quadraticCurveTo(nx + 9 * s, ny - 2 * s, nx + 7.5 * s, ny + 7 * s);
      ctx.quadraticCurveTo(nx, ny + 10.5 * s, nx - 7.5 * s, ny + 7 * s);
      ctx.quadraticCurveTo(nx - 9 * s, ny - 2 * s, nx, ny - 10 * s);
      ctx.closePath();
      ctx.fillStyle = 'rgba(54,242,142,.26)'; ctx.fill();
      ctx.strokeStyle = NA.C.verde; ctx.lineWidth = 1.6 * s; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(nx, ny, 3.2 * s, 2.7 * s, 0, 0, 7);
      ctx.fillStyle = 'rgba(2,8,5,.55)'; ctx.fill();
    }

    bolhas.forEach(function (b) {
      if (dt) {
        b.x += b.v * dt * 1.6;
        if (b.x > 1.25) { b.x = -.2; b.passou = false; b.y = .1 + r() * .22; b.sorte = r(); }
        if (!b.passou && b.x > .45 && b.x < .52) { b.passou = true; b.ok = (b.sorte === undefined ? r() : b.sorte) < chance; }
        if (b.passou && b.ok) b.y = Math.min(.86, b.y + dt * .22);
        else if (b.passou) b.y = Math.max(.08, b.y - dt * .06);
      }
      var x = b.x * w, y = b.y * h;
      ctx.save(); ctx.translate(x, y); ctx.rotate(b.fase);
      ctx.fillStyle = b.passou && b.ok ? NA.C.amarelo : 'rgba(255,210,26,.65)';
      ctx.beginPath(); ctx.roundRect(-7, -3, 14, 6, 3); ctx.fill();
      ctx.restore();
    });

    ctx.fillStyle = NA.C.texto; ctx.font = '600 13px system-ui,sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(T('ilustração: quanto maior a nota, mais moléculas atravessam'), w - 12, 22);
  }
  if (!NA.quieto.matches) NA.anima(cv, function (dt) { pinta(t, dt); });
  atualiza();
  addEventListener('idioma', function () { monta(); atualiza(); });
})();
