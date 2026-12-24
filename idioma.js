/* Troca de idioma. O português é a língua de origem do site; este arquivo traz
   a versão em inglês de cada texto e refaz a página quando o idioma muda.
   T('texto') devolve a tradução; T('texto com %x', {x: valor}) preenche os espaços. */
var LANG = 'pt';
var DIC = {
"%a% dos %v genes realmente alterados foram encontrados, e %f% da lista é alarme falso.": "%a% of the %v truly changed genes were found, and %f% of the list is a false alarm.",
"%g tem <b>%o</b> ligações internas. O acaso produz em média %m. Valor de p: %p.": "%g has <b>%o</b> internal links. Chance produces %m on average. P value: %p.",
"%n de 6": "%n of 6",
"(unidades arbitrárias)": "(arbitrary units)",
". O logD é estimado para uma base. A nota ajuda a priorizar; não mede a passagem pela barreira, e a animação é ilustrativa.": ". The logD is estimated for a base. The score helps with prioritising; it does not measure crossing of the barrier, and the animation is illustrative.",
"0,1%": "0.1%",
"24 bancos de dados, um só mapa": "24 databases, one map",
"<b>%n</b> banco no filtro atual. Clique em um nó amarelo para ver a ficha.": "<b>%n</b> database in the current filter. Click a yellow node to see its card.",
"<b>%n</b> bancos no filtro atual. Clique em um nó amarelo para ver a ficha.": "<b>%n</b> databases in the current filter. Click a yellow node to see its card.",
"A doença está no centro. Cada cápsula é um composto: quanto mais perto, mais forte a relação. À esquerda ficam os que revertem a assinatura; à direita, os que a imitam. Linhas finas ligam compostos com efeito parecido.": "The disease sits at the centre. Each capsule is a compound: the closer it is, the stronger the relationship. On the left are those that reverse the signature; on the right, those that mimic it. Thin lines link compounds with a similar effect.",
"A energia está baixa, mas a molécula está em outra posição: um encaixe plausível no lugar errado.": "The energy is low, but the molecule is in a different position: a plausible fit in the wrong place.",
"A epilepsia atinge cerca de 50 milhões de pessoas no mundo. Uma parte importante delas continua tendo crises mesmo com tratamento, o que torna a busca por novas opções especialmente relevante.": "Epilepsy affects about 50 million people worldwide. A substantial share of them keep having seizures even with treatment, which makes the search for new options especially relevant.",
"A lesão medular pode causar perda de movimento, de sensibilidade e de funções como o controle da bexiga abaixo do ponto atingido. Os tratamentos atuais se concentram em estabilizar a lesão e na reabilitação, e há espaço para novas abordagens.": "Spinal cord injury can cause loss of movement, of sensation and of functions such as bladder control below the level of the injury. Current treatments focus on stabilising the injury and on rehabilitation, and there is room for new approaches.",
"A molécula ainda está fora do bolso. Arraste-a para dentro da cavidade.": "The molecule is still outside the pocket. Drag it into the cavity.",
"A retina faz parte do sistema nervoso central. A retinose pigmentar é hereditária e pode ser causada por alterações em dezenas de genes diferentes. Na maioria dos casos, ainda não há tratamento que interrompa a perda das células da retina.": "The retina is part of the central nervous system. Retinitis pigmentosa is inherited and can be caused by changes in dozens of different genes. In most cases there is still no treatment that halts the loss of retinal cells.",
"Abranger o sistema nervoso como um todo": "Cover the nervous system as a whole",
"Achar o melhor espelho": "Find the best mirror",
"Afinidades medidas e seleção de ativos para validar o docking.": "Measured affinities and selection of actives to validate docking.",
"Afrouxe os filtros para ver algum gene.": "Loosen the filters to see any gene.",
"Alternativa quando não há estrutura experimental do alvo.": "An alternative when there is no experimental structure of the target.",
"Anotação de alvo, mecanismo e fase clínica dos candidatos.": "Annotation of target, mechanism and clinical phase of the candidates.",
"Análise de enriquecimento funcional.": "Functional enrichment analysis.",
"Análise de quais tipos de célula do cérebro estão envolvidos.": "Analysis of which brain cell types are involved.",
"Aplicar os mesmos métodos a diversas doenças que afetam diferentes partes do sistema nervoso central.": "Apply the same methods to several diseases that affect different parts of the central nervous system.",
"Arraste a molécula amarela até o bolso: ao largar, ela se acomoda sozinha no encaixe mais próximo. Gire até a energia ficar o mais baixa possível.": "Drag the yellow molecule to the pocket: when you let go, it settles into the nearest fit on its own. Rotate it until the energy is as low as possible.",
"Arraste para girar. Clique nos círculos.": "Drag to rotate. Click the circles.",
"As demências afetam mais de 55 milhões de pessoas no mundo, e a Doença de Alzheimer responde pela maior parte dos casos. A maioria dos tratamentos disponíveis alivia sintomas, e os mais recentes retardam o avanço da doença de forma modesta. Usamos dados de expressão gênica de tecido cerebral humano para construir a assinatura da doença e buscar fármacos que atuem no sentido oposto.": "Dementias affect more than 55 million people worldwide, and Alzheimer's disease accounts for most cases. Most available treatments relieve symptoms, and the most recent ones slow the progression of the disease modestly. We use gene expression data from human brain tissue to build the disease signature and to look for drugs that act in the opposite direction.",
"As informações deste site têm finalidade científica e educativa. Elas não substituem orientação médica: não inicie, troque ou interrompa um medicamento por conta própria.": "The information on this site is scientific and educational. It does not replace medical advice: do not start, switch or stop a medicine on your own.",
"Assinatura da doença": "Disease signature",
"Assinatura molecular": "Molecular signature",
"Assinaturas de expressão de milhares de compostos testados em linhagens celulares.": "Expression signatures of thousands of compounds tested in cell lines.",
"Assinaturas de milhares de compostos testados em linhagens celulares.": "Signatures of thousands of compounds tested in cell lines.",
"Associações gene–doença": "Gene–disease associations",
"Atlas de expressão gênica do cérebro humano por região e tipo celular.": "Atlas of gene expression in the human brain by region and cell type.",
"Atlas do cérebro": "Brain atlas",
"Avaliamos propriedades físico-químicas para estimar se os candidatos chegam ao sistema nervoso central.": "We assess physico-chemical properties to estimate whether the candidates reach the central nervous system.",
"Bancos de dados": "Databases",
"Barreira hematoencefálica": "Blood–brain barrier",
"Base curada de vias biológicas humanas.": "Curated database of human biological pathways.",
"Base de bioatividade de moléculas medida em experimentos.": "Database of molecule bioactivity measured in experiments.",
"Buscar": "Search",
"Cada coluna é um gene. Verde sobe, azul desce. A comparação segue a ideia do": "Each column is a gene. Green goes up, blue goes down. The comparison follows the idea of the",
"Cada ponto é um gene. Quanto mais alto, menos provável que a diferença seja acaso; quanto mais longe do centro, maior a mudança. Mova os filtros e veja a assinatura se formar.": "Each dot is a gene. The higher it sits, the less likely the difference is chance; the further from the centre, the larger the change. Move the filters and watch the signature take shape.",
"Candidatos para testes": "Candidates for testing",
"Caracterização molecular de centenas de linhagens celulares.": "Molecular characterisation of hundreds of cell lines.",
"Categoria %x": "Category %x",
"Checar se os alvos existem nas células dos bancos de fármacos.": "Checking whether the targets exist in the cells of the drug databases.",
"Clínico e segurança": "Clinical and safety",
"Coleção curada de fármacos aprovados e em teste, com alvos e mecanismos.": "Curated collection of approved and investigational drugs, with targets and mechanisms.",
"Com a idade, o cérebro passa por mudanças moleculares que reduzem suas funções e aumentam o risco de doenças neurodegenerativas.": "With age, the brain undergoes molecular changes that reduce its functions and increase the risk of neurodegenerative diseases.",
"Composto %l": "Compound %l",
"Condições que estudamos": "Conditions we study",
"Conferência de alvos e mecanismos de ação.": "Checking targets and mechanisms of action.",
"Conheça o projeto": "About the project",
"Conjuntos de ligantes ativos e moléculas-isca para avaliar docking.": "Sets of active ligands and decoy molecules to evaluate docking.",
"Conjuntos de moléculas-isca para testar se o docking distingue ativos de inativos.": "Sets of decoy molecules to test whether docking tells actives from inactives.",
"Construímos redes para avaliar os módulos funcionais e os genes centrais de cada doença.": "We build networks to assess the functional modules and the central genes of each disease.",
"Contato": "Contact",
"Coortes adicionais para confirmar a assinatura do Alzheimer.": "Additional cohorts to confirm the Alzheimer's signature.",
"Copie o endereço acima e escreva do seu programa de e-mail.": "Copy the address above and write from your email program.",
"Correlação com a doença: %r": "Correlation with the disease: %r",
"Correlação mínima": "Minimum correlation",
"Corte ilustrativo da barreira hematoencefálica com moléculas tentando passar": "Illustrative cross-section of the blood–brain barrier with molecules trying to cross",
"Criar um remédio do zero custa mais de um bilhão de dólares e leva cerca de quinze anos. Por isso trabalhamos em duas frentes, ambas no computador. As duas partem da “assinatura molecular” da doença, ou seja, quais genes ficam mais ligados ou mais desligados nos pacientes.": "Creating a medicine from scratch costs more than a billion dollars and takes about fifteen years. That is why we work on two fronts, both on the computer. Both start from the “molecular signature” of the disease, that is, which genes are turned up or down in patients.",
"Crises recorrentes causadas por atividade elétrica anormal no cérebro. Cerca de um terço dos pacientes não responde bem aos medicamentos.": "Recurrent seizures caused by abnormal electrical activity in the brain. About a third of patients do not respond well to medication.",
"Cálculo de": "Calculation from",
"Da assinatura da doença saem dois caminhos, fármacos que já existem e moléculas novas, que chegam aos candidatos para testes": "Two routes lead out of the disease signature, drugs that already exist and new molecules, both arriving at candidates for testing",
"Dados de quais genes estão mais ou menos ativos em tecidos de pacientes e de pessoas saudáveis.": "Data on which genes are more or less active in tissue from patients and from healthy people.",
"Dados públicos da FDA sobre medicamentos e eventos adversos.": "Public FDA data on medicines and adverse events.",
"Dados ômicos de grandes coortes de Alzheimer (AMP-AD).": "Omics data from large Alzheimer's cohorts (AMP-AD).",
"Dano à medula espinhal, em geral causado por trauma, que interrompe a comunicação entre o cérebro e o corpo.": "Damage to the spinal cord, usually caused by trauma, which interrupts communication between the brain and the body.",
"Deixar o computador procurar": "Let the computer search",
"Demências": "Dementias",
"Depois peça ao computador que procure sozinho: é o redocking, o teste em que já se conhece a resposta certa.": "Then ask the computer to search on its own: that is redocking, the test in which the right answer is already known.",
"Desce o que a doença sobe e sobe o que ela desce. É um espelho: candidato para os próximos testes.": "It lowers what the disease raises and raises what the disease lowers. It is a mirror: a candidate for the next tests.",
"Descobrir novos tratamentos": "Find new treatments",
"Desenvolver novas moléculas": "Designing new molecules",
"Dica: solte a molécula dentro da cavidade e deixe que ela se ajeite; depois use os botões de girar para afinar o encaixe.": "Tip: drop the molecule inside the cavity and let it settle; then use the rotate buttons to fine-tune the fit.",
"Distribuição do acaso em 300 redes embaralhadas": "Distribution of chance across 300 shuffled networks",
"Divulgar ciência e formar pessoas": "Share science and train people",
"Do %m. Com a correlação mínima atual, está ligado a %n gene.": "From the %m. At the current minimum correlation, it is linked to %n gene.",
"Do %m. Com a correlação mínima atual, está ligado a %n genes.": "From the %m. At the current minimum correlation, it is linked to %n genes.",
"Do dado ao candidato": "From data to candidate",
"Doadores de hidrogênio": "Hydrogen bond donors",
"Docking e redocking": "Docking and redocking",
"Doença": "Disease",
"Doença genética que degenera aos poucos as células da retina sensíveis à luz e leva à perda progressiva da visão.": "A genetic disease that slowly degenerates the light-sensitive cells of the retina and leads to progressive loss of vision.",
"Doenças": "Diseases",
"Doenças do sistema nervoso central alteram de forma coordenada a expressão de milhares de genes. Esse perfil indica os processos biológicos afetados, os módulos gênicos envolvidos e as proteínas com maior potencial como alvo terapêutico. Integramos dados ômicos, biologia de redes e modelagem molecular em um único fluxo.": "Central nervous system diseases change the expression of thousands of genes in a coordinated way. That profile indicates the biological processes affected, the gene modules involved and the proteins with the greatest potential as therapeutic targets. We bring together omics data, network biology and molecular modelling in a single workflow.",
"Dois caminhos para um novo tratamento": "Two routes to a new treatment",
"Efeito de fármacos em células": "Effect of drugs on cells",
"Efeitos adversos de medicamentos extraídos das bulas.": "Adverse effects of medicines extracted from package inserts.",
"Elas são muito diferentes entre si, mas a pergunta que fazemos é a mesma. Quais genes mudam, e que remédio conhecido os empurra de volta?": "They are very different from one another, but the question we ask is the same. Which genes change, and which known medicine pushes them back?",
"Em breve, quem faz o projeto: a apresentação de cada integrante será publicada aqui.": "Coming soon, the people behind the project: an introduction to each member will be published here.",
"Embaralhamos as ligações 300 vezes, mantendo o número de vizinhos de cada gene, e contamos quantas ligações internas o acaso produz.": "We shuffle the links 300 times, keeping each gene's number of neighbours, and count how many internal links chance produces.",
"Empurra os genes para o mesmo lado que a doença. Poderia até piorar o quadro.": "It pushes the genes in the same direction as the disease. It could even make things worse.",
"Encaixe a molécula na proteína": "Fit the molecule into the protein",
"Encaixe bom e a menos de 2 Å da pose conhecida: é o critério usual para confiar no programa.": "A good fit, and less than 2 Å from the known pose: that is the usual criterion for trusting the program.",
"Endereço copiado. Cole no seu programa de e-mail.": "Address copied. Paste it into your email program.",
"Ensaios clínicos e efeitos adversos conhecidos dos medicamentos.": "Clinical trials and known adverse effects of medicines.",
"Entrou no bolso, mas o encaixe pode melhorar: gire até o oxigênio azul encontrar o ponto azul.": "It is in the pocket, but the fit can improve: rotate until the blue oxygen meets the blue spot.",
"Envelhecimento": "Ageing",
"Epilepsia": "Epilepsy",
"Equipe": "Team",
"Escolha um caminho para ver no diagrama": "Choose a route to see it in the diagram",
"Escolha um grupo para rodar a simulação.": "Choose a group to run the simulation.",
"Esse módulo existe ou é acaso?": "Is this module real, or chance?",
"Estruturas 3D das moléculas para o docking.": "3D structures of the molecules for docking.",
"Estruturas de proteínas previstas por inteligência artificial.": "Protein structures predicted by artificial intelligence.",
"Estruturas dos alvos e complexos usados no redocking.": "Structures of the targets and complexes used in redocking.",
"Estruturas químicas e propriedades de milhões de moléculas.": "Chemical structures and properties of millions of molecules.",
"Estruturas tridimensionais de proteínas obtidas por raio-X e outras técnicas.": "Three-dimensional protein structures obtained by X-ray and other techniques.",
"Etapa 1": "Step 1",
"Etapa 2": "Step 2",
"Etapa 3": "Step 3",
"Etapa 4": "Step 4",
"Evidências que associam alvos a doenças.": "Evidence associating targets with diseases.",
"Evidências que ligam genes e alvos a cada doença.": "Evidence linking genes and targets to each disease.",
"Ex.: proteína, docking, GEO": "e.g. protein, docking, GEO",
"Experimente o método": "Try the method",
"Explore o método": "Explore the method",
"Expressão dos alvos em tecido cerebral e em linhagens celulares.": "Expression of the targets in brain tissue and in cell lines.",
"Expressão gênica": "Gene expression",
"Expressão gênica em dezenas de tecidos humanos saudáveis, incluindo regiões do cérebro.": "Gene expression across dozens of healthy human tissues, including brain regions.",
"Filtrar compostos": "Filter compounds",
"Fonte complementar de interações.": "A complementary source of interactions.",
"Fonte das amostras de tecido para construir a assinatura de cada doença.": "Source of the tissue samples used to build the signature of each disease.",
"Fármacos e alvos": "Drugs and targets",
"Fármacos que já existem": "Drugs that already exist",
"Genes que sobem e descem juntos ficam ligados. Arraste os nós, clique em um deles para ver os vizinhos e mude a exigência da correlação para fazer a rede se partir em módulos.": "Genes that go up and down together end up linked. Drag the nodes, click one of them to see its neighbours, and change the correlation threshold to make the network break into modules.",
"Girar à direita": "Rotate right",
"Girar à esquerda": "Rotate left",
"Grafo com 11 categorias e 24 bancos de dados": "Graph with 11 categories and 24 databases",
"Grafo que liga a doença a 24 compostos fictícios": "Graph linking the disease to 24 fictional compounds",
"Grande e polar": "Large and polar",
"Grupo de genes a testar": "Gene group to test",
"Gráfico vulcão com 900 genes simulados": "Volcano plot with 900 simulated genes",
"Identificação e anotação das proteínas-alvo.": "Identification and annotation of the target proteins.",
"Imitam": "Mimic",
"Informações detalhadas sobre fármacos, alvos e interações.": "Detailed information on drugs, targets and interactions.",
"Interações e redes": "Interactions and networks",
"Interações entre genes e fármacos reunidas de várias fontes.": "Gene–drug interactions gathered from several sources.",
"Interações proteicas e genéticas curadas da literatura.": "Protein and genetic interactions curated from the literature.",
"Interpretar a assinatura em termos de vias.": "Interpreting the signature in terms of pathways.",
"Lesão medular": "Spinal cord injury",
"Linhagens celulares e tecidos": "Cell lines and tissues",
"Lipofilicidade (clogP)": "Lipophilicity (clogP)",
"Mapa de calor dos genes selecionados em cada pessoa": "Heat map of the selected genes in each person",
"Mapa de calor dos genes selecionados.": "Heat map of the selected genes.",
"Mapa de onde cada proteína humana é expressa em tecidos e células.": "Map of where each human protein is expressed in tissues and cells.",
"Mapas de expressão gênica por região e por tipo de célula do cérebro.": "Maps of gene expression by brain region and by cell type.",
"Massa molecular (Da)": "Molecular weight (Da)",
"Menor nota: %x.": "Lowest score: %x.",
"Mexe em vários genes, mas sem relação clara com a doença. Não ajuda nem atrapalha.": "It moves several genes, but with no clear relationship to the disease. It neither helps nor hinders.",
"Modelo em duas dimensões, com atração, repulsão e uma ligação de hidrogênio. Distância abaixo de 2 Å é o critério usual para confiar no programa.": "A two-dimensional model, with attraction, repulsion and one hydrogen bond. A distance below 2 Å is the usual criterion for trusting the program.",
"Modelo ilustrativo em 3D do cérebro, da medula e dos olhos, com a região da doença escolhida em destaque": "Illustrative 3D model of the brain, the spinal cord and the eyes, with the region of the selected disease highlighted",
"Moléculas novas": "New molecules",
"Mostrar a pose conhecida": "Show the known pose",
"Mostrar o gene mais conectado": "Show the most connected gene",
"Mudança mínima (log₂)": "Minimum change (log₂)",
"Muito lipofílico": "Very lipophilic",
"Na UFABC, usamos dados ômicos e inteligência artificial para ler a assinatura das doenças do sistema nervoso central. Com ela, vasculhamos milhares de fármacos conhecidos em busca de novos usos e projetamos e triamos novas moléculas in silico, testadas por simulação antes de chegar a qualquer bancada.": "At UFABC, we use omics data and artificial intelligence to read the signature of central nervous system diseases. With it, we comb through thousands of known drugs in search of new uses, and we design and screen new molecules in silico, tested by simulation before they ever reach a bench.",
"Nenhum banco encontrado. Tente outro termo ou escolha “Todas”.": "No database found. Try another term or choose “All”.",
"Nenhum gene passa nos filtros.": "No gene passes the filters.",
"No projeto:": "In the project:",
"Novas doenças entram na lista conforme houver dados públicos adequados e pessoas da equipe para conduzir cada estudo.": "New diseases join the list as suitable public data and people on the team become available to lead each study.",
"Novoalvo interativo": "Novoalvo interactive",
"O candidato chega ao sistema nervoso central?": "Does the candidate reach the central nervous system?",
"O envelhecimento não é uma doença, mas é o principal fator de risco para várias condições do sistema nervoso central, como as demências. Entender sua assinatura molecular ajuda a separar o que é próprio da idade do que é próprio de cada doença.": "Ageing is not a disease, but it is the main risk factor for several conditions of the central nervous system, such as the dementias. Understanding its molecular signature helps to separate what belongs to age from what belongs to each disease.",
"O grupo sorteado": "The random group",
"O método pode ser aplicado a outras condições do sistema nervoso central que tenham dados ômicos de qualidade.": "The method can be applied to other conditions of the central nervous system that have good quality omics data.",
"O módulo verde": "The green module",
"O projeto cruza informações de genes, fármacos, proteínas e estruturas moleculares vindas de bancos do mundo todo. Clique em um nó para saber para que serve cada um.": "The project combines information on genes, drugs, proteins and molecular structures from databases all over the world. Click a node to see what each one is for.",
"O próximo remédio para o sistema nervoso pode já existir. Ou nascer dentro de um computador.": "The next medicine for the nervous system may already exist. Or it may be born inside a computer.",
"Objetivos": "Goals",
"Objetivos do projeto": "Project goals",
"Os %n genes com maior mudança, pessoa a pessoa.": "The %n genes with the largest change, person by person.",
"Os vasos do sistema nervoso central têm uma parede muito seletiva. Mude as propriedades da molécula e acompanhe a nota CNS MPO, que vai de 0 a 6 e estima se o perfil dela combina com fármacos do sistema nervoso central.": "The vessels of the central nervous system have a very selective wall. Change the properties of the molecule and follow the CNS MPO score, which runs from 0 to 6 and estimates whether its profile matches drugs for the central nervous system.",
"Outras doenças do SNC": "Other CNS diseases",
"Para que servem os genes e em quais processos biológicos participam.": "What the genes are for and which biological processes they take part in.",
"Pegar um remédio que já existe, com efeitos e segurança já estudados, e descobrir que ele serve para outra doença. Procuramos o espelho da doença entre milhares de fármacos conhecidos.": "Take a medicine that already exists, with effects and safety already studied, and find that it works for another disease. We look for the mirror image of the disease among thousands of known drugs.",
"Perda progressiva de memória e de outras funções cognitivas. A Doença de Alzheimer é a causa mais comum.": "Progressive loss of memory and of other cognitive functions. Alzheimer's disease is the most common cause.",
"Perfil compatível com fármacos do sistema nervoso central: segue para as próximas etapas.": "A profile compatible with central nervous system drugs: it moves on to the next steps.",
"Perfil intermediário: fica em reserva, à espera de outras evidências.": "An intermediate profile: it is kept in reserve, waiting for further evidence.",
"Perfil pouco compatível: dificilmente chegaria ao sistema nervoso central em quantidade útil.": "A poorly compatible profile: it would hardly reach the central nervous system in a useful amount.",
"Perfil típico de SNC": "Typical CNS profile",
"Perfis de exemplo": "Example profiles",
"Pessoas por grupo": "People per group",
"Principal": "Main",
"Principal base de comparação: onde se busca o espelho da doença.": "The main comparison base: where the mirror image of the disease is sought.",
"Priorizar alvos de cada doença do SNC.": "Prioritising targets for each CNS disease.",
"Produzir material didático e de divulgação sobre reposicionamento de fármacos e desenvolvimento de moléculas in silico.": "Produce teaching and outreach material on drug repurposing and on the design of molecules in silico.",
"Projetar e testar por simulação, in silico, antes de chegar a qualquer bancada. A assinatura aponta as proteínas-alvo em que as moléculas novas precisam se encaixar.": "Design and test by simulation, in silico, before reaching any bench. The signature points to the target proteins that the new molecules have to fit.",
"Proteínas e estruturas": "Proteins and structures",
"Pular para o conteúdo": "Skip to content",
"Quais genes mudaram de verdade?": "Which genes really changed?",
"Quais proteínas cada remédio atinge, como age e em que fase clínica está.": "Which proteins each medicine hits, how it acts and which clinical phase it is in.",
"Quanto de cada proteína existe em cada tipo de célula.": "How much of each protein there is in each cell type.",
"Que fármaco é o espelho da doença?": "Which drug mirrors the disease?",
"Quem interage com quem dentro da célula.": "Who interacts with whom inside the cell.",
"Quem são os genes centrais?": "Which genes are the central ones?",
"Rede de coexpressão com 56 genes simulados em quatro módulos": "Co-expression network with 56 simulated genes in four modules",
"Rede de interações conhecidas e previstas entre proteínas.": "Network of known and predicted interactions between proteins.",
"Rede de interações e seu controle com rede embaralhada.": "Interaction network and its control with a shuffled network.",
"Redes de coexpressão e grafos": "Co-expression networks and graphs",
"Referência de expressão normal no cérebro.": "Reference for normal expression in the brain.",
"Referência mundial de sequências e funções de proteínas.": "The world reference for protein sequences and functions.",
"Registro de ensaios clínicos do mundo todo.": "Registry of clinical trials worldwide.",
"Reposicionar": "Repurposing",
"Reposicionar fármacos já existentes, que já têm segurança conhecida, e desenvolver novas moléculas, projetadas e testadas por simulação, para tratar doenças do sistema nervoso.": "Repurpose existing drugs, whose safety is already known, and develop new molecules, designed and tested by simulation, to treat diseases of the nervous system.",
"Repositório público do NCBI com milhares de estudos de expressão gênica.": "NCBI public repository with thousands of gene expression studies.",
"Retinose pigmentar": "Retinitis pigmentosa",
"Revertem": "Reverse",
"Revisão de segurança dos candidatos.": "Safety review of the candidates.",
"Rodapé": "Footer",
"Sequências, funções e estruturas tridimensionais usadas no docking.": "Sequences, functions and three-dimensional structures used in docking.",
"Simulador de encaixe. Setas movem a molécula, as teclas A e D giram.": "Docking simulator. The arrow keys move the molecule, the A and D keys rotate it.",
"Simulamos como fármacos conhecidos e novas moléculas se encaixam nas proteínas-alvo.": "We simulate how known drugs and new molecules fit into the target proteins.",
"Sobre": "About",
"Soltar a molécula": "Release the molecule",
"Somos estudantes e pesquisadores da Universidade Federal do ABC.": "We are students and researchers at the Federal University of ABC, in Brazil.",
"Sortear outra coorte": "Draw another cohort",
"Taxa de falsas descobertas": "False discovery rate",
"Tem interesse em colaborar com o projeto, propor ideias ou dar feedback? Escreva para a gente.": "Interested in collaborating with the project, suggesting ideas or giving feedback? Write to us.",
"Testar genes sorteados": "Test random genes",
"Testar o módulo verde": "Test the green module",
"Testar se o docking distingue remédios de iscas parecidas.": "Testing whether docking tells medicines from look-alike decoys.",
"Todas": "All",
"Todos": "All",
"Universidade Federal do ABC · Santo André e São Bernardo do Campo, SP": "Federal University of ABC · Santo André and São Bernardo do Campo, Brazil",
"Usamos dados ômicos para identificar as alterações moleculares que caracterizam cada doença.": "We use omics data to identify the molecular changes that characterise each disease.",
"Validação de docking": "Docking validation",
"Verificar quais genes da assinatura têm remédios conhecidos.": "Checking which genes in the signature have known medicines.",
"Verificar se um candidato já foi testado na doença.": "Checking whether a candidate has already been tested in the disease.",
"Vias e anotação funcional": "Pathways and functional annotation",
"Vocabulário padrão para a função dos genes.": "Standard vocabulary for gene function.",
"Você pode experimentar cada etapa a seguir. Genes, compostos e valores dos simuladores são fictícios e servem para explicar o método; não são resultados do grupo.": "You can try each step below. The genes, compounds and values in the simulators are fictional and serve to explain the method; they are not results from the group.",
"Wager e colaboradores (2010)": "Wager and colleagues (2010)",
"abrir o site": "open the website",
"clogD em pH 7,4 (%v)": "clogD at pH 7.4 (%v)",
"controles": "controls",
"córtex e hipocampo": "cortex and hippocampus",
"distância até a": "distance to the",
"doadores de hidrogênio": "hydrogen bond donors",
"doença": "disease",
"energia de encaixe": "docking energy",
"genes entram na assinatura": "genes enter the signature",
"ilustração: quanto maior a nota, mais moléculas atravessam": "illustration: the higher the score, the more molecules cross",
"ligações internas em 300 redes embaralhadas": "internal links across 300 shuffled networks",
"lobo temporal": "temporal lobe",
"massa molecular": "molecular weight",
"medula espinhal": "spinal cord",
"menor que 0,005": "less than 0.005",
"mudança na expressão (log₂)": "change in expression (log₂)",
"módulo amarelo: metabolismo": "yellow module: metabolism",
"módulo azul: inflamação": "blue module: inflammation",
"módulo claro: mielina": "pale module: myelin",
"módulo verde: sinapse": "green module: synapse",
"nota de %x": "score for %x",
"observado: %n": "observed: %n",
"pKa da base": "pKa of the base",
"pacientes": "patients",
"pessoas": "people",
"pose conhecida": "known pose",
"proteína-alvo": "target protein",
"retina": "retina",
"revertem ←": "reverse ←",
"sangue": "blood",
"sem filtro": "no filter",
"tecido nervoso": "nervous tissue",
"todo o sistema nervoso": "the whole nervous system",
"Área polar (Å²)": "Polar surface area (Å²)",
"área polar": "polar surface area",
"→ imitam": "→ mimic",
"−log₁₀ do valor de p": "−log₁₀ of the p value",
"○ bolso ● oxigênio da molécula": "○ pocket    ● oxygen of the molecule"
};
function norma(s) { return String(s).replace(/\s+/g, ' ').trim(); }
function T(s, vals) {
  var o = s;
  if (LANG === 'en') o = DIC[s] || DIC[norma(s)] || s;
  if (vals) o = String(o).replace(/%(\w+)/g, function (m, k) { return vals[k] !== undefined ? vals[k] : m; });
  return o;
}

(function () {
  'use strict';
  var ORIG = new WeakMap(), ATR = ['aria-label', 'placeholder', 'title', 'alt'], TITULO = document.title;

  function textos() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE') return NodeFilter.FILTER_REJECT;
        return /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    }), lista = [], n;
    while ((n = w.nextNode())) lista.push(n);
    return lista;
  }

  function aplica() {
    document.documentElement.lang = LANG === 'en' ? 'en' : 'pt-BR';
    document.title = T(TITULO);
    textos().forEach(function (n) {
      var o = ORIG.get(n);
      if (o === undefined) { o = n.nodeValue; ORIG.set(n, o); }
      var m = o.match(/^(\s*)([\s\S]*?)(\s*)$/), tr = LANG === 'en' ? DIC[norma(m[2])] : null;
      var novo = tr ? m[1] + tr + m[3] : o;
      if (n.nodeValue !== novo) n.nodeValue = novo;
    });
    [].forEach.call(document.querySelectorAll('[' + ATR.join('],[') + ']'), function (el) {
      var g = ORIG.get(el);
      if (!g) { g = {}; ATR.forEach(function (k) { if (el.hasAttribute(k)) g[k] = el.getAttribute(k); }); ORIG.set(el, g); }
      Object.keys(g).forEach(function (k) {
        var tr = LANG === 'en' ? DIC[norma(g[k])] : null;
        el.setAttribute(k, tr || g[k]);
      });
    });
  }

  function botoes() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === LANG));
    });
  }

  function muda(l, avisa) {
    LANG = l === 'en' ? 'en' : 'pt';
    try { localStorage.setItem('novoalvo-idioma', LANG); } catch (e) { /* sem memória, tudo bem */ }
    botoes(); aplica();
    if (avisa) dispatchEvent(new CustomEvent('idioma', { detail: LANG }));
  }

  try {
    var salvo = localStorage.getItem('novoalvo-idioma');
    if (salvo === 'en' || salvo === 'pt') LANG = salvo;
  } catch (e) { /* sem memória, tudo bem */ }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b) muda(b.dataset.lang, true);
  });

  botoes(); aplica();
})();
