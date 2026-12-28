# Ordem do CEO: análise dos documentos na fila (pedido do dono, 28/12/2026)

O robô das 18h30 falhou hoje (Claude Code saiu com código 1 às 18:30:13, no PC do mercado). O dono pediu: **"Faça as análises por aqui"** e, sobre os relatórios antigos de FII:

> "tem que ler esses 57 [...] Os especialistas nos fundos já vão ter um know-how aí dos resultados, já vão saber as evoluções e como que estão. E aí, quando sair desse mês, já vão ter uma noção muito boa. [...] é bom para achar furo, para achar se o fundo realmente tá bom, se não tá. É fazer análise aí de todos esses aí."

## Seu pacote
`saida/analise_hist/<seu id>.json` (ex.: `fii-logistica.json`): seus itens, já em ordem de data (mais antigo primeiro, por fundo). Cada item traz `docs[]` com `urlDownload` (PDF oficial no Fundos.NET), `texto` (texto já extraído pelo robô, em `resultados_textos/`) e `numeros` (informe mensal, quando houver).

## Como fazer
1. Leia antes o seu papel (`especialistas/<id>.md`), a sua memória (`conhecimento/<id>.md`), a seção 0.6 de `prompts/varredura_diaria.md` (roteiro fixo do relatório gerencial de FII e regra 4b dos comunicados) e `analises/<TICKER>.json` (o que já foi lido em `pdfsLidos`).
2. **Um fundo por vez, do mês mais antigo para o mais novo**, para construir a evolução. Relatório gerencial: baixe e leia o PDF **inteiro**, uma vez: `python -I pdf_oficial.py <TICKER> <urlDownload> <TICKER>_<aaaa-mm>`; leia cada parte com Read, sem o parâmetro pages. PDF já baixado não se baixa de novo (o script avisa). Informe mensal: use `numeros` ou o texto. Se o contexto apertar, use a ferramenta Agent para ler um PDF e trazer os números com a página; a conclusão é sua.
3. Para **cada item**, grave `pareceres/especialistas/resultados_hist/<id>.json` assim que terminar (não junte tudo para o fim), só com este objeto JSON:
   `{ "id", "ticker", "veredito": "POSITIVO|NEUTRO|NEGATIVO", "manchete", "acao": "MANTER | SEGUIR APORTANDO PELO MOTOR | AGUARDAR | LEVAR AO COMITÊ", "resumoAviso", "texto", "cerrado": "x/13", "fontes": ["<link oficial>"] }`.
   O `texto` segue o roteiro fixo (até 5.000 caracteres): mês × mês anterior × mesmo mês do ano anterior, cada número com a página do PDF, e "o fundo não informa (procurado no relatório inteiro)" quando faltar. Comunicado (Basalto): regra 4b, até 2.500 caracteres.
4. Ao fechar cada fundo, grave `pareceres/especialistas/resultados_hist/<TICKER>_evolucao.md`. A evolução vai até o relatório mais novo que você já leu (inclusive nov/26, se já está na sua memória). Conteúdo:
   - resultado contra o rendimento pago e reserva;
   - vacância física e financeira, inadimplência;
   - contratos que vencem, revisionais, inquilinos que entraram e saíram;
   - dívida, CRIs e alavancagem; emissões;
   - **o que a gestão prometeu contra o que entregou**;
   - **furos em destaque**, com a página do PDF;
   - conclusão: o fundo está bom de verdade ou não, e por quê.
   No **item mais novo** de cada fundo, o `resumoAviso` é o resumo dessa evolução em 3 a 5 linhas. É o único aviso que o dono recebe por fundo; os itens antigos entram no app sem aviso.
5. Aprendizado de cada fundo, com fonte e data: atualize a sua memória `conhecimento/<id>.md` ao fechar cada fundo (cada especialista trabalha no próprio card do Maestri; só você edita a sua memória). Atualize `analises/<TICKER>.json → pdfsLidos` (só o seu ticker).

## Proibido
- Mexer em `premissas.json`, `carteira_dados.json`, `resultados.json`, `proventos_*.json` e no app.
- Mudar nota, teto, consenso ou plano. Se algo mudaria, escreva o que e por quê, com `"acao": "LEVAR AO COMITÊ"`. Venda nunca.
- `git commit` ou `push`: o CEO consolida e publica.
- Estimar número: sem fonte, escreva "não encontrado".
- Contornar verificação de robô.
- Instalar programa.

Ao terminar, responda numa linha por fundo: ticker, quantos itens gravados, veredito do mais novo e o maior furo; e o que não conseguiu ler.
