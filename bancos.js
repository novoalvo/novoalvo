/* Catálogo: grafo das 11 categorias e dos 24 bancos de dados, com busca. */
(function () {
  'use strict';
  var svg = document.getElementById('grafo-bancos');
  if (!svg) return;
  var CAT = [
    { id: 'expressao', nome: 'Expressão gênica', desc: 'Dados de quais genes estão mais ou menos ativos em tecidos de pacientes e de pessoas saudáveis.' },
    { id: 'perturbacao', nome: 'Efeito de fármacos em células', desc: 'Assinaturas de milhares de compostos testados em linhagens celulares.' },
    { id: 'farmacos', nome: 'Fármacos e alvos', desc: 'Quais proteínas cada remédio atinge, como age e em que fase clínica está.' },
    { id: 'proteinas', nome: 'Proteínas e estruturas', desc: 'Sequências, funções e estruturas tridimensionais usadas no docking.' },
    { id: 'interacoes', nome: 'Interações e redes', desc: 'Quem interage com quem dentro da célula.' },
    { id: 'celulas', nome: 'Linhagens celulares e tecidos', desc: 'Quanto de cada proteína existe em cada tipo de célula.' },
    { id: 'cerebro', nome: 'Atlas do cérebro', desc: 'Mapas de expressão gênica por região e por tipo de célula do cérebro.' },
    { id: 'vias', nome: 'Vias e anotação funcional', desc: 'Para que servem os genes e em quais processos biológicos participam.' },
    { id: 'associacoes', nome: 'Associações gene–doença', desc: 'Evidências que ligam genes e alvos a cada doença.' },
    { id: 'docking', nome: 'Validação de docking', desc: 'Conjuntos de moléculas-isca para testar se o docking distingue ativos de inativos.' },
    { id: 'clinico', nome: 'Clínico e segurança', desc: 'Ensaios clínicos e efeitos adversos conhecidos dos medicamentos.' }
  ];
  var B = [
    ['expressao', 'AD Knowledge Portal', 'https://adknowledgeportal.synapse.org/', 'Dados ômicos de grandes coortes de Alzheimer (AMP-AD).', 'Coortes adicionais para confirmar a assinatura do Alzheimer.'],
    ['expressao', 'GEO (Gene Expression Omnibus)', 'https://www.ncbi.nlm.nih.gov/geo/', 'Repositório público do NCBI com milhares de estudos de expressão gênica.', 'Fonte das amostras de tecido para construir a assinatura de cada doença.'],
    ['expressao', 'GTEx', 'https://gtexportal.org/', 'Expressão gênica em dezenas de tecidos humanos saudáveis, incluindo regiões do cérebro.', 'Referência de expressão normal no cérebro.'],
    ['perturbacao', 'LINCS L1000 / Connectivity Map', 'https://clue.io/', 'Assinaturas de expressão de milhares de compostos testados em linhagens celulares.', 'Principal base de comparação: onde se busca o espelho da doença.'],
    ['farmacos', 'ChEMBL', 'https://www.ebi.ac.uk/chembl/', 'Base de bioatividade de moléculas medida em experimentos.', 'Afinidades medidas e seleção de ativos para validar o docking.'],
    ['farmacos', 'DGIdb', 'https://dgidb.org/', 'Interações entre genes e fármacos reunidas de várias fontes.', 'Verificar quais genes da assinatura têm remédios conhecidos.'],
    ['farmacos', 'Drug Repurposing Hub', 'https://repo-hub.broadinstitute.org/repurposing', 'Coleção curada de fármacos aprovados e em teste, com alvos e mecanismos.', 'Anotação de alvo, mecanismo e fase clínica dos candidatos.'],
    ['farmacos', 'DrugBank', 'https://go.drugbank.com/', 'Informações detalhadas sobre fármacos, alvos e interações.', 'Conferência de alvos e mecanismos de ação.'],
    ['farmacos', 'PubChem', 'https://pubchem.ncbi.nlm.nih.gov/', 'Estruturas químicas e propriedades de milhões de moléculas.', 'Estruturas 3D das moléculas para o docking.'],
    ['proteinas', 'AlphaFold DB', 'https://alphafold.ebi.ac.uk/', 'Estruturas de proteínas previstas por inteligência artificial.', 'Alternativa quando não há estrutura experimental do alvo.'],
    ['proteinas', 'Protein Data Bank (RCSB PDB)', 'https://www.rcsb.org/', 'Estruturas tridimensionais de proteínas obtidas por raio-X e outras técnicas.', 'Estruturas dos alvos e complexos usados no redocking.'],
    ['proteinas', 'UniProt', 'https://www.uniprot.org/', 'Referência mundial de sequências e funções de proteínas.', 'Identificação e anotação das proteínas-alvo.'],
    ['interacoes', 'BioGRID', 'https://thebiogrid.org/', 'Interações proteicas e genéticas curadas da literatura.', 'Fonte complementar de interações.'],
    ['interacoes', 'STRING', 'https://string-db.org/', 'Rede de interações conhecidas e previstas entre proteínas.', 'Rede de interações e seu controle com rede embaralhada.'],
    ['celulas', 'DepMap / CCLE', 'https://depmap.org/portal/', 'Caracterização molecular de centenas de linhagens celulares.', 'Checar se os alvos existem nas células dos bancos de fármacos.'],
    ['celulas', 'Human Protein Atlas', 'https://www.proteinatlas.org/', 'Mapa de onde cada proteína humana é expressa em tecidos e células.', 'Expressão dos alvos em tecido cerebral e em linhagens celulares.'],
    ['cerebro', 'Allen Brain Map', 'https://brain-map.org/', 'Atlas de expressão gênica do cérebro humano por região e tipo celular.', 'Análise de quais tipos de célula do cérebro estão envolvidos.'],
    ['vias', 'Gene Ontology', 'https://geneontology.org/', 'Vocabulário padrão para a função dos genes.', 'Análise de enriquecimento funcional.'],
    ['vias', 'Reactome', 'https://reactome.org/', 'Base curada de vias biológicas humanas.', 'Interpretar a assinatura em termos de vias.'],
    ['associacoes', 'Open Targets Platform', 'https://platform.opentargets.org/', 'Evidências que associam alvos a doenças.', 'Priorizar alvos de cada doença do SNC.'],
    ['docking', 'DUD-E', 'https://dude.docking.org/', 'Conjuntos de ligantes ativos e moléculas-isca para avaliar docking.', 'Testar se o docking distingue remédios de iscas parecidas.'],
    ['clinico', 'ClinicalTrials.gov', 'https://clinicaltrials.gov/', 'Registro de ensaios clínicos do mundo todo.', 'Verificar se um candidato já foi testado na doença.'],
    ['clinico', 'openFDA', 'https://open.fda.gov/', 'Dados públicos da FDA sobre medicamentos e eventos adversos.', 'Revisão de segurança dos candidatos.'],
    ['clinico', 'SIDER', 'https://sideeffects.embl.de/', 'Efeitos adversos de medicamentos extraídos das bulas.', 'Revisão de segurança dos candidatos.']
  ].map(function (b) { return { cat: b[0], nome: b[1], url: b[2], desc: b[3], uso: b[4] }; });

  var W = 1320, H = 880, cx = W / 2, cy = H / 2;
  CAT.forEach(function (c, i) {
    var ang = -Math.PI / 2 + i / CAT.length * 6.2832;
    c.x = cx + Math.cos(ang) * 215; c.y = cy + Math.sin(ang) * 195; c.ang = ang;
    var filhos = B.filter(function (b) { return b.cat === c.id; });
    filhos.forEach(function (b, j) {
      var leque = (j - (filhos.length - 1) / 2) * .19;
      b.x = cx + Math.cos(ang + leque) * 400; b.y = cy + Math.sin(ang + leque) * 350; b.ang = ang + leque;
    });
  });
  /* Afasta na vertical os rótulos que cairiam uns sobre os outros. */
  [-1, 1].forEach(function (lado) {
    var fila = B.filter(function (b) { return (Math.cos(b.ang) >= -.2 ? 1 : -1) === lado; }).sort(function (a, b) { return a.y - b.y; });
    var i, folga = 26;
    for (i = 1; i < fila.length; i++) if (fila[i].y - fila[i - 1].y < folga) fila[i].y = fila[i - 1].y + folga;
    var excesso = fila.length ? fila[fila.length - 1].y - (H - 30) : 0;
    if (excesso > 0) fila.forEach(function (b) { b.y -= excesso / 2; });
  });

  function texto(x, y, ang, s, classe) {
    var dir = Math.cos(ang) >= -.2 ? 'start' : 'end', dx = dir === 'start' ? 13 : -13;
    return '<text x="' + Math.round(x + dx) + '" y="' + Math.round(y + 4) + '" text-anchor="' + dir + '"' + (classe ? ' class="' + classe + '"' : '') + '>' + NA.esc(s) + '</text>';
  }
  function corta(s) { return s.length > 22 ? s.slice(0, 20).trim() + '…' : s; }

  function montaGrafo() {
  var html = '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + cy + '" style="display:none"/>';
  CAT.forEach(function (c) {
    html += '<line x1="' + cx + '" y1="' + cy + '" x2="' + Math.round(c.x) + '" y2="' + Math.round(c.y) + '" data-de="centro" data-para="' + c.id + '"/>';
  });
  B.forEach(function (b, i) {
    var c = CAT.filter(function (x) { return x.id === b.cat; })[0];
    html += '<line x1="' + Math.round(c.x) + '" y1="' + Math.round(c.y) + '" x2="' + Math.round(b.x) + '" y2="' + Math.round(b.y) + '" data-de="' + b.cat + '" data-para="b' + i + '"/>';
  });
  CAT.forEach(function (c) {
    html += '<g tabindex="0" role="button" data-cat="' + c.id + '" aria-label="' + NA.esc(T('Categoria %x', { x: T(c.nome) })) + '">' +
      '<circle cx="' + Math.round(c.x) + '" cy="' + Math.round(c.y) + '" r="9" fill="#36f28e"/>' +
      texto(c.x, c.y, c.ang, corta(T(c.nome))) + '</g>';
  });
  B.forEach(function (b, i) {
    html += '<g tabindex="0" role="button" data-b="' + i + '" data-cat="' + b.cat + '" aria-label="' + NA.esc(b.nome) + '">' +
      '<circle cx="' + Math.round(b.x) + '" cy="' + Math.round(b.y) + '" r="6" fill="#ffd21a"/>' +
      texto(b.x, b.y, b.ang, corta(b.nome), 'rot') + '</g>';
  });
  html += '<g class="nucleo"><circle cx="' + cx + '" cy="' + cy + '" r="46" fill="rgba(54,242,142,.14)" stroke="#36f28e" stroke-width="2.5"/>' +
    '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-weight="600">Novoalvo</text></g>';
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.innerHTML = html;
  }
  montaGrafo();

  var info = document.getElementById('banco-info'), busca = document.getElementById('busca'), fichas = document.getElementById('fichas');
  function montaFichas() {
    fichas.innerHTML = '<button type="button" data-f="" aria-pressed="' + (cat === '') + '">' + NA.esc(T('Todas')) + '</button>' + CAT.map(function (c) {
      return '<button type="button" data-f="' + c.id + '" aria-pressed="' + (cat === c.id) + '">' + NA.esc(T(c.nome)) + ' <b>' + B.filter(function (b) { return b.cat === c.id; }).length + '</b></button>';
    }).join('');
  }

  var cat = '', termo = '';
  montaFichas();
  function combina(b) {
    if (cat && b.cat !== cat) return false;
    if (!termo) return true;
    var c = CAT.filter(function (x) { return x.id === b.cat; })[0];
    return (b.nome + ' ' + T(b.desc) + ' ' + T(b.uso) + ' ' + T(c.nome) + ' ' + b.desc + ' ' + b.uso + ' ' + c.nome).toLowerCase().indexOf(termo) >= 0;
  }
  function pinta() {
    var vivos = {}, n = 0;
    B.forEach(function (b, i) {
      var ok = combina(b);
      if (ok) { vivos['b' + i] = 1; vivos[b.cat] = 1; n++; }
      svg.querySelector('[data-b="' + i + '"]').classList.toggle('fora', !ok);
    });
    svg.querySelectorAll('g[data-cat]:not([data-b])').forEach(function (g) { g.classList.toggle('fora', !vivos[g.dataset.cat]); });
    svg.querySelectorAll('line').forEach(function (l) {
      var para = l.dataset.para;
      l.classList.toggle('fora', !(para && vivos[para]));
    });
    if (!n) info.innerHTML = '<p>' + NA.esc(T('Nenhum banco encontrado. Tente outro termo ou escolha “Todas”.')) + '</p>';
    else if (!info.dataset.fixo) lista(n);
  }
  function lista(n) {
    info.innerHTML = '<p>' + T(n === 1 ? '<b>%n</b> banco no filtro atual. Clique em um nó amarelo para ver a ficha.'
      : '<b>%n</b> bancos no filtro atual. Clique em um nó amarelo para ver a ficha.', { n: n }) + '</p>';
  }
  function ficha(i) {
    var b = B[i], c = CAT.filter(function (x) { return x.id === b.cat; })[0];
    info.dataset.fixo = '1';
    info.innerHTML = '<h3>' + NA.esc(b.nome) + '</h3><p>' + NA.esc(T(b.desc)) + '</p><p><b>' + NA.esc(T('No projeto:')) + '</b> ' + NA.esc(T(b.uso)) + '</p>' +
      '<p>' + NA.esc(T(c.nome)) + ' · <a href="' + NA.esc(b.url) + '" target="_blank" rel="noopener">' + NA.esc(T('abrir o site')) + '</a></p>';
    svg.querySelectorAll('g').forEach(function (g) { g.classList.remove('sel'); });
    svg.querySelector('[data-b="' + i + '"]').classList.add('sel');
    svg.querySelectorAll('line').forEach(function (l) { l.classList.toggle('liga', l.dataset.para === 'b' + i || (l.dataset.para === b.cat)); });
  }
  svg.addEventListener('click', function (e) {
    var g = e.target.closest('g[data-b], g[data-cat]'); if (!g) return;
    if (g.dataset.b !== undefined) { ficha(+g.dataset.b); return; }
    escolheCat(g.dataset.cat);
  });
  svg.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var g = e.target.closest('g[data-b], g[data-cat]'); if (!g) return;
    e.preventDefault();
    if (g.dataset.b !== undefined) ficha(+g.dataset.b); else escolheCat(g.dataset.cat);
  });
  function escolheCat(id) {
    cat = cat === id ? '' : id;
    fichas.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === cat)); });
    delete info.dataset.fixo;
    svg.querySelectorAll('line').forEach(function (l) { l.classList.remove('liga'); });
    svg.querySelectorAll('g').forEach(function (g) { g.classList.remove('sel'); });
    pinta();
  }
  fichas.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) escolheCat(b.dataset.f); });
  busca.addEventListener('input', function () { termo = busca.value.trim().toLowerCase(); delete info.dataset.fixo; pinta(); });
  pinta();
  addEventListener('idioma', function () { montaGrafo(); montaFichas(); delete info.dataset.fixo; pinta(); });
})();
