/* Cérebro, medula e olho em 3D, desenhados ponto a ponto. Cada doença acende uma região. */
(function () {
  'use strict';
  var cv = document.getElementById('cerebro');
  if (!cv) return;

  var DOENCAS = [
    { id: 'epilepsia', nome: 'Epilepsia', p: [.5, -.62, .78], alfinete: 1, regiao: 'lobo temporal', alvos: { temporal: 1, hipocampo: 1 },
      resumo: 'Crises recorrentes causadas por atividade elétrica anormal no cérebro. Cerca de um terço dos pacientes não responde bem aos medicamentos.',
      texto: 'A epilepsia atinge cerca de 50 milhões de pessoas no mundo. Uma parte importante delas continua tendo crises mesmo com tratamento, o que torna a busca por novas opções especialmente relevante.' },
    { id: 'demencias', nome: 'Demências', p: [.05, -.25, .31], alfinete: 1, regiao: 'córtex e hipocampo', alvos: { cortex: 1, hipocampo: 1 },
      resumo: 'Perda progressiva de memória e de outras funções cognitivas. A Doença de Alzheimer é a causa mais comum.',
      texto: 'As demências afetam mais de 55 milhões de pessoas no mundo, e a Doença de Alzheimer responde pela maior parte dos casos. A maioria dos tratamentos disponíveis alivia sintomas, e os mais recentes retardam o avanço da doença de forma modesta. Usamos dados de expressão gênica de tecido cerebral humano para construir a assinatura da doença e buscar fármacos que atuem no sentido oposto.' },
    { id: 'lesao-medular', nome: 'Lesão medular', p: [-.38, -1.7, 0], alfinete: 1, regiao: 'medula espinhal', alvos: { medula: 1, raiz: 1 },
      resumo: 'Dano à medula espinhal, em geral causado por trauma, que interrompe a comunicação entre o cérebro e o corpo.',
      texto: 'A lesão medular pode causar perda de movimento, de sensibilidade e de funções como o controle da bexiga abaixo do ponto atingido. Os tratamentos atuais se concentram em estabilizar a lesão e na reabilitação, e há espaço para novas abordagens.' },
    { id: 'envelhecimento', nome: 'Envelhecimento', p: [0, .2, 0], tudo: 1, regiao: 'todo o sistema nervoso',
      resumo: 'Com a idade, o cérebro passa por mudanças moleculares que reduzem suas funções e aumentam o risco de doenças neurodegenerativas.',
      texto: 'O envelhecimento não é uma doença, mas é o principal fator de risco para várias condições do sistema nervoso central, como as demências. Entender sua assinatura molecular ajuda a separar o que é próprio da idade do que é próprio de cada doença.' },
    { id: 'retinose-pigmentar', nome: 'Retinose pigmentar', p: [1.3, -.52, .45], alfinete: 1, regiao: 'retina', alvos: { retina: 1 },
      resumo: 'Doença genética que degenera aos poucos as células da retina sensíveis à luz e leva à perda progressiva da visão.',
      texto: 'A retina faz parte do sistema nervoso central. A retinose pigmentar é hereditária e pode ser causada por alterações em dezenas de genes diferentes. Na maioria dos casos, ainda não há tratamento que interrompa a perda das células da retina.' },
    { id: 'outras', nome: 'Outras doenças do SNC', p: [0, 0, 0], alvos: {},
      resumo: 'O método pode ser aplicado a outras condições do sistema nervoso central que tenham dados ômicos de qualidade.',
      texto: 'Novas doenças entram na lista conforme houver dados públicos adequados e pessoas da equipe para conduzir cada estudo.' }
  ];

  /* Nuvem de pontos com as partes nomeadas: manto cortical com giros e sulcos,
     lobo temporal abaixo da fissura lateral, hipocampo, cerebelo folheado, tronco,
     medula com raízes nervosas, nervos ópticos, quiasma e os dois olhos com retina. */
  var pontos = (function () {
    var r = NA.rng(7), ps = [], i, t, a, esp, raio;
    function dir() { var u = r() * 6.2832, v = Math.acos(2 * r() - 1); return [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)]; }

    for (i = 0; i < 1700; i++) {                                /* manto cortical */
      var s = dir(), ang = Math.atan2(s[2], s[0]);
      raio = 1 + .055 * Math.sin(7 * ang + 3 * s[1]) + .038 * Math.sin(8 * s[1] + 1.2);
      var px = s[0] * 1.3 * raio, py = s[1] * .84 * raio + .2, pz = s[2] * .95 * raio, lat = Math.abs(pz);
      if (py < .05 && px < -.25) py *= .8;                      /* base occipital achatada */
      if (px > .65) py += .1 * (px - .65);                      /* lobo frontal sobe um pouco */
      var yf = -.22 - .17 * px;                                 /* a fissura lateral sobe para trás */
      if (py < yf && lat > .46 && px > -.6) continue;           /* abaixo dela quem fica é o lobo temporal */
      ps.push([px, py, pz, 'cortex', raio < .99 ? 1.1 : 1.9]);
    }
    for (i = 0; i < 640; i++) {
      /* Lobo temporal: corpo próprio, pendurado abaixo da fissura lateral e
         acompanhando a inclinação dela. Polo temporal à frente, atrás do olho. */
      var s4 = dir(), tx = .2 + s4[0] * .62;
      ps.push([tx, -.4 - .17 * tx + s4[1] * .2,
        (i % 2 ? 1 : -1) * (.64 + s4[2] * .26), 'temporal', 1.9]);
    }
    for (i = 0; i < 260; i++) {
      /* Hipocampo: lobo temporal medial, no assoalho do corno temporal do ventrículo
         lateral. t = 0 é a cabeça, à frente e mais lateral; o corpo corre para trás na
         horizontal; a cauda sobe e se aproxima da linha média, por trás do tálamo. */
      t = r(); a = r() * 6.2832;
      var hesp = .075 + .025 * Math.cos(t * 3.1416);          /* cabeça mais grossa que a cauda */
      var hx = .42 - t * .7, hy = -.33 + .3 * t * t, hz = .4 - .18 * t;
      ps.push([hx + (r() - .5) * .06, hy + Math.cos(a) * hesp,
        (i % 2 ? 1 : -1) * (hz + Math.sin(a) * hesp), 'hipocampo', 2.1]);
    }
    for (i = 0; i < 420; i++) {                                 /* cerebelo */
      var s2 = dir(); raio = 1 + .06 * Math.sin(9 * s2[1]);
      ps.push([-1.05 + s2[0] * .5 * raio, -.6 + s2[1] * .32 * raio, s2[2] * .62 * raio, 'cerebelo', 1.7]);
    }
    for (i = 0; i < 230; i++) {                                 /* tronco encefálico */
      t = r(); a = r() * 6.2832; esp = .21 - t * .06 + Math.sin(t * 3.14) * .05;
      ps.push([-.28 - t * .1 + Math.cos(a) * esp, -.5 - t * .75, Math.sin(a) * esp, 'tronco', 1.8]);
    }
    for (i = 0; i < 300; i++) {                                 /* medula espinhal */
      t = r(); a = r() * 6.2832; esp = .15 - t * .04;
      ps.push([-.38 + Math.cos(a) * esp, -1.25 - t * .9, Math.sin(a) * esp, 'medula', 1.8]);
    }
    for (i = 0; i < 180; i++) {                                 /* raízes nervosas */
      t = r();
      var yy = -1.34 - (i % 9) * .1;
      ps.push([-.38 + t * .12, yy - t * .16, (i % 2 ? 1 : -1) * (.12 + t * .3), 'raiz', 1.4]);
    }
    for (i = 0; i < 320; i++) {                                 /* olhos: a casca de trás é a retina */
      var s3 = dir(), atras = s3[0] < -.12;
      ps.push([1.46 + s3[0] * .2, -.52 + s3[1] * .2, (i % 2 ? 1 : -1) * .45 + s3[2] * .2,
        atras ? 'retina' : 'olho', atras ? 2.1 : 1.4]);
    }
    for (i = 0; i < 150; i++) {                                 /* nervos ópticos até o quiasma */
      t = r();
      ps.push([1.26 - t * .81 + (r() - .5) * .04, -.52 + t * .06 + (r() - .5) * .04,
        (i % 2 ? 1 : -1) * .45 * (1 - t) + (r() - .5) * .04, 'nervo', 1.4]);
    }
    for (i = 0; i < 80; i++) {                                  /* tratos ópticos, do quiasma ao geniculado */
      t = r();
      ps.push([.45 - t * .5 + (r() - .5) * .04, -.46 + t * .08 + (r() - .5) * .04,
        (i % 2 ? 1 : -1) * t * .28 + (r() - .5) * .04, 'nervo', 1.4]);
    }
    return ps;
  })();

  var giro = -.45, inclina = .12, girando = 0, arrasto = null, sel = 0, destaque = 0;
  var proj = new Array(pontos.length), marcas = [];
  var t = NA.tela(cv, function (a) { pinta(a); });

  function pinta(a) {
    a = a || t;
    if (!a) return;
    var ctx = a.ctx, w = a.w, h = a.h, i, p;
    if (!w) return;
    ctx.clearRect(0, 0, w, h);
    var k = Math.min(w, h) * .265, ox = w / 2 - .25 * k, oy = h / 2 - .52 * k;
    var cg = Math.cos(giro), sg = Math.sin(giro), ci = Math.cos(inclina), si = Math.sin(inclina);
    var d = DOENCAS[sel], baldes = [[], [], [], [], [], []];
    for (i = 0; i < pontos.length; i++) {
      p = pontos[i];
      var x = p[0] * cg - p[2] * sg, z = p[0] * sg + p[2] * cg, y = p[1] * ci - z * si, z2 = p[1] * si + z * ci;
      var esc = 3.4 / (3.4 - z2 * .55), sx = ox + x * k * esc, sy = oy - y * k * esc;
      var perto = d.tudo || (d.alvos && d.alvos[p[3]]);
      var luz = (z2 + 1.6) / 3.1;
      proj[i] = [sx, sy, z2];
      var b = perto ? (luz > .62 ? 5 : luz > .45 ? 4 : 3) : (luz > .62 ? 2 : luz > .42 ? 1 : 0);
      baldes[b].push(sx, sy, p[4]);
    }
    var cores = ['#0f3826', '#17573a', '#1e7a52', '#1f8b5a', '#36f28e', '#9bffcf'];
    for (b2 = 0; b2 < 6; b2++) {
      var lista = baldes[b2]; if (!lista.length) continue;
      ctx.fillStyle = cores[b2]; ctx.globalAlpha = b2 > 2 ? 1 : .85; ctx.beginPath();
      for (i = 0; i < lista.length; i += 3) { var s = lista[i + 2] * esc0(); ctx.rect(lista[i] - s / 2, lista[i + 1] - s / 2, s, s); }
      ctx.fill();
    }
    var b2;
    ctx.globalAlpha = 1;
    function esc0() { return Math.max(1, Math.min(w, h) / 420 * 1.6); }

    /* Alfinete de cada doença. */
    marcas = [];
    DOENCAS.forEach(function (dd, j) {
      if (!dd.alfinete) return;
      var x = dd.p[0] * cg - dd.p[2] * sg, z = dd.p[0] * sg + dd.p[2] * cg, y = dd.p[1] * ci - z * si, z2 = dd.p[1] * si + z * ci;
      var esc = 3.4 / (3.4 - z2 * .55), sx = ox + x * k * esc, sy = oy - y * k * esc, ativo = j === sel;
      marcas.push({ j: j, x: sx, y: sy, z: z2 });
      var raio = ativo ? 13 + Math.sin(destaque * 3) * 2 : 8;
      ctx.beginPath(); ctx.arc(sx, sy, raio, 0, 7);
      ctx.fillStyle = ativo ? 'rgba(54,242,142,.3)' : 'rgba(0,0,0,.55)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = ativo ? '#36f28e' : (z2 < -.2 ? '#3d6b56' : '#8fd9b4'); ctx.stroke();
      if (ativo) {
        ctx.beginPath(); ctx.arc(sx, sy, 3.4, 0, 7); ctx.fillStyle = '#36f28e'; ctx.fill();
        ctx.font = '600 13px system-ui,sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = sx > w / 2 ? 'right' : 'left';
        ctx.fillText(T(dd.regiao), sx + (sx > w / 2 ? -20 : 20), sy);
      }
    });
    if (DOENCAS[sel].tudo) {
      ctx.fillStyle = '#36f28e'; ctx.font = '600 13px system-ui,sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(T(DOENCAS[sel].regiao), w / 2, 26);
    }
  }

  /* Abas sincronizadas com os alfinetes. */
  var abas = document.getElementById('abas-doencas'), caixa = document.getElementById('texto-doenca');
  function montaAbas() {
    abas.innerHTML = DOENCAS.map(function (d, i) {
      return '<button type="button" role="tab" id="aba-' + d.id + '" aria-controls="texto-doenca" aria-selected="' + (i === sel) + '">' + NA.esc(T(d.nome)) + '</button>';
    }).join('');
  }
  montaAbas();
  function escolhe(i) {
    sel = i;
    var d = DOENCAS[i];
    abas.querySelectorAll('button').forEach(function (b, j) { b.setAttribute('aria-selected', String(j === i)); });
    caixa.setAttribute('aria-labelledby', 'aba-' + d.id);
    caixa.innerHTML = '<p>' + NA.esc(T(d.resumo)) + '</p><p>' + NA.esc(T(d.texto)) + '</p>';
    pinta();
  }
  abas.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    escolhe([].indexOf.call(abas.children, b));
  });
  abas.addEventListener('keydown', function (e) {
    var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return;
    e.preventDefault(); var i = (sel + k + DOENCAS.length) % DOENCAS.length; escolhe(i); abas.children[i].focus();
  });
  escolhe(0);
  addEventListener('idioma', function () { montaAbas(); escolhe(sel); });

  cv.addEventListener('pointerdown', function (e) {
    cv.setPointerCapture(e.pointerId);
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, achou = -1, melhor = 26;
    marcas.forEach(function (m) { var dd = Math.hypot(m.x - x, m.y - y); if (dd < melhor) { melhor = dd; achou = m.j; } });
    if (achou >= 0) { escolhe(achou); return; }
    arrasto = { x: e.clientX, y: e.clientY, g: giro, i: inclina, moveu: false };
    cv.classList.add('pega');
  });
  cv.addEventListener('pointermove', function (e) {
    if (!arrasto) return;
    giro = arrasto.g + (e.clientX - arrasto.x) * .008;
    inclina = Math.max(-1.1, Math.min(1.1, arrasto.i + (e.clientY - arrasto.y) * .006));
    arrasto.moveu = true; pinta();
  });
  ['pointerup', 'pointercancel'].forEach(function (f) { cv.addEventListener(f, function () { arrasto = null; cv.classList.remove('pega'); }); });

  if (!NA.quieto.matches) NA.anima(cv, function (dt) {
    destaque += dt;
    if (!arrasto) giro += dt * .12;
    pinta();
  });
})();
