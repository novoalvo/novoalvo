/* Base: ícones, cabeçalho, utilitários de canvas. */
var NA = (function () {
  'use strict';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)');
  var C = { verde: '#36f28e', dendrito: '#119a5f', azul: '#4c9dff', amarelo: '#ffd21a', texto: '#f1f7f2', suave: '#a9bbb0', contorno: '#5e7d6c', linha: '#24372d', preto: '#000' };

  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function normal(r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  function tela(cv, desenha) {
    var ctx = cv.getContext('2d'), api = { ctx: ctx, w: 0, h: 0, cv: cv };
    function mede() {
      var r = cv.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      var d = Math.min(2, devicePixelRatio || 1);
      api.w = r.width; api.h = r.height;
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      return true;
    }
    api.mede = mede;
    api.redesenha = function () { if (mede()) desenha(api); };
    var ro = new ResizeObserver(api.redesenha); ro.observe(cv);
    api.redesenha();
    return api;
  }

  /* Roda a função a cada quadro enquanto o elemento estiver à vista. */
  function anima(el, passo) {
    var visivel = false, quadro = 0, antes = 0;
    function ciclo(t) { var dt = Math.min(50, t - antes) / 1000; antes = t; passo(dt, t / 1000); quadro = requestAnimationFrame(ciclo); }
    var io = new IntersectionObserver(function (es) {
      visivel = es[0].isIntersecting;
      if (visivel && !quadro) { antes = performance.now(); quadro = requestAnimationFrame(ciclo); }
      if (!visivel && quadro) { cancelAnimationFrame(quadro); quadro = 0; }
    }, { rootMargin: '120px' });
    io.observe(el);
    return { para: function () { if (quadro) { cancelAnimationFrame(quadro); quadro = 0; } }, anda: function () { if (visivel && !quadro) { antes = performance.now(); quadro = requestAnimationFrame(ciclo); } } };
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(v, c) { return v.toLocaleString(typeof LANG !== 'undefined' && LANG === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c }); }

  var ICONES = {
    cerebro: '<path d="M30 7c7 0 12 5 12 11 0 3-1 5-3 7 2 2 3 4 3 7 0 7-6 11-13 11-4 0-7-2-8-5-2 3-5 5-9 5-6 0-9-4-9-9 0-3 1-5 3-7-2-2-3-4-3-7 0-7 5-12 11-12 3 0 5 1 7 3 2-3 6-4 9-4z"/><path class="corre" d="M22 10v29M22 18c-4 0-6 2-8 4M22 26c3 0 6 2 8 4" stroke-width="1.6"/><circle class="ch pulsa" cx="33" cy="17" r="2.6"/><circle class="cha pulsa" style="--n:1" cx="14" cy="29" r="2.6"/>',
    assinatura: '<path class="ct" d="M24 44V8M6 38h36" stroke-width="1.6"/><circle class="ch pulsa" cx="12" cy="14" r="2.8"/><circle class="ch pulsa" style="--n:1" cx="8" cy="22" r="2.4"/><circle class="chz pulsa" style="--n:2" cx="38" cy="12" r="2.8"/><circle class="chz pulsa" style="--n:3" cx="41" cy="21" r="2.4"/><circle cx="20" cy="31" r="2" fill="#5e7d6c" stroke="none"/><circle cx="28" cy="33" r="2" fill="#5e7d6c" stroke="none"/><circle cx="31" cy="28" r="2" fill="#5e7d6c" stroke="none"/><circle cx="17" cy="27" r="2" fill="#5e7d6c" stroke="none"/>',
    espelho: '<path class="ct" d="M24 5v38" stroke-width="1.6" stroke-dasharray="3 5"/><g stroke-width="5"><path class="sobe" d="M10 30V18"/><path class="sobe" d="M18 32V24"/><path class="am desce" d="M30 18v12"/><path class="am desce" d="M38 24v8"/></g>',
    rede: '<path class="ct corre" d="M24 24 10 12M24 24l14-10M24 24l12 13M24 24 11 36M24 24v15"/><circle class="ch pulsa" cx="10" cy="12" r="3.4"/><circle class="ch pulsa" style="--n:1" cx="38" cy="14" r="3.4"/><circle class="ch pulsa" style="--n:2" cx="36" cy="37" r="3.4"/><circle class="ch pulsa" style="--n:3" cx="11" cy="36" r="3.4"/><circle class="ch pulsa" style="--n:1" cx="24" cy="39" r="3.4"/><circle class="cht" cx="24" cy="24" r="5.5"/>',
    docking: '<path d="M5 43V23c0-7 5-12 12-12h2v8a5 5 0 0 0 10 0v-8h2c7 0 12 5 12 12v20z" fill="#36f28e" fill-opacity=".16"/><g class="cai" style="--q:18px"><path class="am" d="M24 3l5 3v6l-5 3-5-3V6z"/></g>',
    barreira: '<g stroke-width="2.2"><rect x="3" y="20" width="14" height="9" rx="4.5"/><rect x="31" y="20" width="14" height="9" rx="4.5"/></g><g class="cai" style="--q:26px"><path class="am" d="M24 6l5 3v6l-5 3-5-3V9z"/><path class="am" d="M24 18v5" stroke-dasharray="2 3"/></g>',
    bancos: '<ellipse cx="24" cy="11" rx="16" ry="6"/><path d="M8 11v8c0 3.3 7.2 6 16 6s16-2.7 16-6v-8M8 24v8c0 3.3 7.2 6 16 6s16-2.7 16-6v-8"/><circle class="cha pulsa" cx="24" cy="38" r="2.6"/><path class="am corre" d="M24 38v6" stroke-width="1.8"/>',
    capsula: '<g class="am"><rect class="vira" x="6" y="18" width="20" height="13" rx="6.5"/><rect x="22" y="18" width="20" height="13" rx="6.5"/></g><circle class="ch pulsa" cx="12" cy="24.5" r="2"/>',
    molecula: '<g class="gira"><path class="am" d="M24 10l11 6.5v13L24 36l-11-6.5v-13z"/><circle class="cha" cx="24" cy="10" r="3"/><circle class="cha" cx="35" cy="29.5" r="3"/><circle class="cha" cx="13" cy="29.5" r="3"/></g><path class="ct" d="M24 40v4" stroke-width="1.6"/>',
    funil: '<path d="M5 8h38L29 26v14l-10 5V26z"/><circle class="cha cai" style="--q:14px;--dx:7px" cx="16" cy="13" r="2.4"/><circle class="cha cai" style="--n:1;--q:12px" cx="24" cy="15" r="2.4"/><circle class="cha cai" style="--n:2;--q:16px;--dx:-7px" cx="32" cy="12" r="2.4"/>',
    neuronio: '<circle class="ch" cx="24" cy="24" r="6.5"/><path class="corre" d="M24 17.5V8M29 28l10 7M19 28l-10 7"/><circle cx="24" cy="5" r="3.2"/><circle cx="42" cy="37" r="3.2"/><circle cx="6" cy="37" r="3.2"/>',
    livro: '<path d="M24 13c-4-4-10-5-18-5v28c8 0 14 1 18 5 4-4 10-5 18-5V8c-8 0-14 1-18 5zM24 13v28"/><path class="az sobe" d="M31 18c2-.7 4-1 6-1M31 25c2-.7 4-1 6-1"/>'
  };

  function icones(raiz) {
    (raiz || document).querySelectorAll('i[data-ic]').forEach(function (el) {
      var k = el.dataset.ic;
      if (!ICONES[k] || el.firstChild) return;
      el.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true">' + ICONES[k] + '</svg>';
    });
  }

  return { C: C, rng: rng, normal: normal, tela: tela, anima: anima, icones: icones, esc: esc, num: num, quieto: quieto };
})();

(function () {
  'use strict';
  NA.icones();

  var topo = document.querySelector('header'), menu = document.getElementById('menu'), botao = document.getElementById('abre-menu');
  function rolou() { topo.classList.toggle('rolou', scrollY > 8); }
  addEventListener('scroll', rolou, { passive: true }); rolou();
  botao.addEventListener('click', function () {
    var abre = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abre); botao.setAttribute('aria-expanded', String(abre));
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') { menu.classList.remove('aberto'); botao.setAttribute('aria-expanded', 'false'); } });

  /* Marca no menu a última seção cujo topo já passou da linha de leitura.
     As etapas do laboratório ficam entre “Como funciona” e “Bancos”, então continuam marcando “Como funciona”. */
  var elos = [].slice.call(menu.querySelectorAll('a'));
  var alvos = elos.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function marca() {
    var linha = scrollY + innerHeight * .38, atual = -1, i;
    for (i = 0; i < alvos.length; i++) {
      var s = alvos[i];
      if (s && s.getBoundingClientRect().top + scrollY <= linha) atual = i;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) atual = alvos.length - 1;
    elos.forEach(function (a, j) { if (j === atual) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', marca, { passive: true });
  addEventListener('resize', marca, { passive: true });
  marca();

  /* Os ícones dos títulos ganham vida quando entram na tela. */
  var vivo = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('viva', e.isIntersecting); }); }, { rootMargin: '-10% 0px -20%' });
  document.querySelectorAll('.cab > i').forEach(function (i) { vivo.observe(i); });

  /* Os dois caminhos: o botão escolhido acende sua via no diagrama. */
  var rotas = document.querySelector('.rotas'), fluxo = document.getElementById('fluxo');
  if (rotas && fluxo) {
    var escolheRota = function (r) {
      fluxo.classList.toggle('rota-a', r === 'a');
      fluxo.classList.toggle('rota-b', r === 'b');
      rotas.querySelectorAll('button[data-rota]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.rota === r)); });
    };
    rotas.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-rota]'); if (b) escolheRota(b.dataset.rota);
    });
    fluxo.addEventListener('click', function (e) {
      var g = e.target.closest('g[data-rota]'); if (g) escolheRota(g.dataset.rota);
    });
  }

  /* Contato: dentro de uma moldura o mailto não abre nada, então o clique copia o endereço. */
  var email = document.getElementById('copia-email'), avisoEmail = document.getElementById('aviso-email');
  if (email && avisoEmail) {
    var relogio = 0;
    email.addEventListener('click', function (e) {
      var texto = email.textContent.trim();
      function fala(s) {
        avisoEmail.textContent = s;
        clearTimeout(relogio); relogio = setTimeout(function () { avisoEmail.textContent = ''; }, 4000);
      }
      if (!navigator.clipboard || !navigator.clipboard.writeText) return;   /* sem área de transferência, segue o mailto */
      e.preventDefault();
      navigator.clipboard.writeText(texto).then(function () {
        fala(T('Endereço copiado. Cole no seu programa de e-mail.'));
      }, function () {
        fala(T('Copie o endereço acima e escreva do seu programa de e-mail.'));
      });
    });
  }

  /* Equipe: quatro figuras ligadas por um dendrito que respira. */
  var gente = document.getElementById('gente');
  if (gente) {
    var g = NA.tela(gente, pinta), fase = 0;
    function pinta(a) {
      var ctx = a.ctx, w = a.w, h = a.h, i, n = 4, passo = w / (n + 1), ys = [];
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < n; i++) ys.push(h / 2 + Math.sin(fase + i * 1.3) * Math.min(26, h * .1));
      ctx.strokeStyle = NA.C.dendrito; ctx.lineWidth = 2.5; ctx.beginPath();
      for (i = 0; i < n; i++) { var x = passo * (i + 1); if (!i) ctx.moveTo(0, ys[0]); ctx.lineTo(x, ys[i]); }
      ctx.lineTo(w, ys[n - 1]); ctx.stroke();
      var r = Math.min(42, w / 11, h / 3.4);
      for (i = 0; i < n; i++) {
        var cx = passo * (i + 1), cy = ys[i];
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = '#0a130e'; ctx.fill(); ctx.strokeStyle = NA.C.verde; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = NA.C.verde;
        ctx.beginPath(); ctx.arc(cx, cy - r * .21, r * .26, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx, cy + r * .52, r * .48, r * .4, 0, Math.PI, 0); ctx.fill();
      }
    }
    if (!NA.quieto.matches) NA.anima(gente, function (dt) { fase += dt * .7; pinta(g); });
  }
})();
