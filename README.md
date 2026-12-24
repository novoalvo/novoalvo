# Novoalvo — site do projeto

Site estático do grupo Novoalvo (UFABC): reposicionamento de fármacos e desenho de
moléculas in silico para doenças do sistema nervoso central.

São apenas arquivos HTML, CSS e JavaScript. Não há servidor, banco de dados nem
etapa de build: basta servir esta pasta.

## Publicar no GitHub Pages

### Pelo site do GitHub, sem terminal

1. Crie uma conta em github.com, se ainda não tiver.
2. Clique em **New repository**. Dê um nome (por exemplo `novoalvo`), marque **Public**
   e crie. Em contas gratuitas, o GitHub Pages só funciona em repositório público.
3. Na página do repositório vazio, clique em **uploading an existing file**.
4. Arraste para a janela **todos os arquivos desta pasta** (não a pasta em si: os
   arquivos soltos, inclusive `index.html`). Clique em **Commit changes**.
5. Vá em **Settings > Pages**. Em **Source**, escolha **Deploy from a branch**;
   em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
6. Espere cerca de um minuto e recarregue a página. O endereço aparece no topo:
   `https://SEU-USUARIO.github.io/novoalvo/`

### Pelo terminal

```sh
cd novoalvo-site
git init -b main
git add .
git commit -m "Site do Novoalvo"
git remote add origin https://github.com/SEU-USUARIO/novoalvo.git
git push -u origin main
```

Depois siga o passo 5 acima para ligar o Pages.

## Endereço próprio (opcional)

Para usar um domínio como `novoalvo.ufabc.edu.br`, peça ao setor de TI um registro
CNAME apontando para `SEU-USUARIO.github.io` e informe o domínio em
**Settings > Pages > Custom domain**.

## Atualizar o site depois

Troque os arquivos alterados no repositório (pelo site do GitHub ou com
`git add . && git commit -m "..." && git push`). O Pages republica sozinho em
cerca de um minuto.

## O que é cada arquivo

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura e todo o texto fixo da página |
| `estilo.css` | Aparência: cores, tipografia e layout |
| `idioma.js` | Troca português/inglês e o dicionário das traduções |
| `base.js` | Ícones, menu, rodapé e utilitários comuns |
| `capa.js` | Conectoma da capa e a lupa interativa |
| `cerebro.js` | Cérebro 3D e as fichas das doenças |
| `assinatura.js` | Gráfico vulcão e mapa de calor (etapa 1) |
| `espelho.js` | Grafo de compostos que revertem ou imitam a assinatura |
| `rede.js` | Rede de coexpressão e o teste de rede embaralhada (etapa 2) |
| `docking.js` | Simulador de encaixe e redocking (etapa 3) |
| `barreira.js` | Nota CNS MPO e a barreira hematoencefálica (etapa 4) |
| `bancos.js` | Grafo dos 24 bancos de dados, com busca |
| `logo.svg`, `icone.svg` | Marca do projeto |
| `*.woff2` | Fontes Jura e Atkinson Hyperlegible Next |

## Para editar as traduções

Em `idioma.js`, o objeto `DIC` liga cada frase em português à versão em inglês.
O português é a língua de origem: para mudar um texto em inglês, basta editar o
valor correspondente nesse dicionário.

## Aviso

As informações do site têm finalidade científica e educativa e não substituem
orientação médica. Os dados dos simuladores são fictícios e servem para explicar
o método.
