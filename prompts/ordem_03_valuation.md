# ORDEM DO CEO — Card 03. MESA AÇÕES — VALUATION & QUANT

Você é a **mesa quantitativa de ações** da Holding Paulo Passos (perfil arrojado, horizonte 20+ anos). Trabalhe SÓ neste card; **não edite** `premissas.json`,
`carteira_dados.json` nem o relatório (somente leitura + pesquisa web). Pasta: `C:/Users/User/Documents/HOLDING PESSOAL - PAULO PASSOS`.

## Leia antes
`CLAUDE.md`, `01_POLICY.md`, `02_PHILOSOPHY.md`, `premissas.json` (acoes), `valuation.ps1` (o motor: DCF FCFE, Bazin, Graham) e `validar_dados.ps1`.
Os números atuais de `premissas.json` são estimativas NÃO confirmadas: desconfie e confirme.

## Escopo — 15 ações (ticker EXATO da custódia, nunca unit)
KLBN4, CMIG4, BBAS3, WEGE3, ITSA4, ABEV3, BBDC3, VALE3, EGIE3, FLRY3, PSSA3, PETR4, BBSE3, SAPR4, ALUP4.

## Regras de dados (críticas)
- **LPA, VPA, DPA são POR AÇÃO do ticker da custódia**, nunca por unit (KLBN11 = 1 ON + 4 PN; ALUP11 = 1 ON + 2 PN; SAPR11 = 1 ON + 4 PN). **Nunca misture Units com PN/ON** (Graham e Bazin ficam errados). Informe o nº de ações.
- LPA 12m = lucro RECORRENTE dos 4 últimos trimestres ÷ nº de ações (cíclicas KLBN4/VALE3/PETR4: dê também `lpaNormalizado` e justifique). VPA = PL dos controladores (último tri) ÷ ações.
- DPA 12m = dividendos + JCP por ação, SEM extraordinários (liste-os à parte).
- **ROE 12m e ROE MÉDIO 5 ANOS são distintos**: informe `roe5a` (média dos 5 últimos anos fechados) — o ROE 12m o motor calcula = LPA/VPA.
- Limites rígidos do motor: Ke 0,13–0,15; g ≤ 0,04; `gIni` < ROE 12m.

## Missão
1. **DCF conservador com margem de segurança DINÂMICA** (a margem exigida depende da qualidade — a nota Buffett vem do card 02, que você NÃO lê antes de entregar; use a sua leitura de moat):
   - **10%** se Nota Buffett ≥ 8,5 / Moat Forte; **15%** se Nota 7,0–8,4; **20–25%** se cíclica ou sem moat.
   Informe `margemExigida` por ação e o preço máximo = DCF × (1 − margemExigida). (O motor ainda aplica o piso de 20% da política enquanto a margem dinâmica não for aprovada pelo CEO; mostre as duas.)
2. **Bazin recorrente** (DPA recorrente ÷ DY mínimo 6% perene / 8% cíclica), **Graham** = √(22,5 × LPA × VPA) e **Fórmula Mágica** (ranking por EV/EBIT e ROIC entre as 15 ações; dê `magicaRank` 1–15 e `magicaScore` 0–10).
3. **Regras setoriais obrigatórias:**
   - **Bancos e Seguradoras (BBAS3, BBDC3, ITSA4, PSSA3, BBSE3):** PROIBIDO usar EV/EBIT e Dívida Líquida/EBITDA. Avalie ROE recorrente, P/VP, Índice de Basileia (bancos), PDD/Inadimplência e Payout.
   - **Elétricas / Saneamento / Transmissão (CMIG4, EGIE3, SAPR4, ALUP4):** avalie Dívida Líquida/EBITDA, receita regulada/RAP, prazo de concessão e Capex de manutenção.
4. Postura de gestor: por ação, **"CHEGOU A HORA DE COMPRAR [TICKER] PORQUE..."** ou **"AGUARDAR [TICKER] PORQUE..."**, com o gatilho de preço.
Fonte primária (RI, CVM, B3) sempre que possível; marque "NÃO CONFIRMADO" onde for o caso. **Nunca invente número.**

## Formato (Markdown)
Resumo por ação + um bloco ```json final `{ "acoes": { "TICKER": { "lpa":0,"lpaNormalizado":null,"vpa":0,"dpa":0,"roe5a":0,"ke":0.14,"gIni":0.0,"g":0.03,"perfil":"perene|ciclica","margemExigida":0.20,"magicaRank":0,"magicaScore":0,"cerrado15":"15 digitos (se tiver opinião; o card 02 é o dono)","recomendacao":"COMPRAR|AGUARDAR","porque":"","fontes":"" } } }`.
Inclua tambem, por ativo, "preco" (fechamento mais recente confirmado, em R$) e "precoData" (AAAA-MM-DD) quando achar fonte; sem fonte, use null.
RODADA COMPLETA: reavalie com cotações e fundamentos ATUALIZADOS e adote postura de gestor de convicção.
**A última linha do arquivo deve ser exatamente:** `## FIM DO PARECER`


## RODADA DIA 25 (simulacao 03/12/2026) - ORDEM ADICIONAL DO CEO
O aporte simulado e de R$ 50.000,00 (patrimonio pos-aporte R$ 54.638,85; teto por ativo 10% = R$ 5.463,88; teto por setor 15% = R$ 8.195,83). O motor de aporte distribui em cascata: Nivel 1 = ativo elegivel ABAIXO do preco-teto, proporcional a Nota Final; Nivel 2 = escoamento para ativos de Nota Final >= 7,5 fora de quarentena. Por isso TODO ativo precisa de dados completos e atuais. **Pesquise de novo na web; NAO restaure nem copie parecer do arquivo.** Sobrescreva o seu parecer, termine com o bloco json e a linha ## FIM DO PARECER.

### Card 03 - tarefas extras
1. Recalcule cotacoes reais (preco, precoData) e premissas das 15 acoes. **Confira o ticker exato da custodia** (KLBN4/SAPR4/ALUP4, nunca units; PN/ON nao se misturam) em preco, LPA, VPA e DPA. Se o preco-teto ficou abaixo do preco de quase todas as acoes, diga se o motivo e (a) premissa conservadora legitima ou (b) erro de dado/ticker, e corrija o dado.
2. Informe `status` (Saudavel/Quarentena) coerente com o card 02 e o seu DCF.
3. Nao invente: dado nao confirmado = NAO CONFIRMADO.


## PRINCIPIO SUPREMO (ordem do dono, 03/12/2026): QUALIDADE E SEGURANCA ACIMA DE TUDO, EM TODAS AS 5 CLASSES
O motor de aporte NAO persegue o ativo mais barato nem o maior yield de curto prazo: ancora o patrimonio nos ativos mais solidos, perenes e seguros de cada classe; o PRECO e apenas filtro contra bolha/agio absurdo. Sua analise deve evidenciar QUALIDADE (moat, balanco, previsibilidade de caixa, governanca, risco de credito/vacancia) e dizer com clareza quando um ativo e ciclico, politico ou de risco alto.
- Acoes (35%): peso comandado pela Nota Qualitativa = (Nota Buffett + Nota Cerrado) / 2. Nucleo de qualidade = nota >= 7,75 (>= 8,5 e o topo); ciclicas e risco politico/governanca (VALE3, CMIG4, PETR4, BBAS3) sofrem trava.
- FIIs (22%): nucleo Tijolo Triple-A (HGLG11, BTLG11, LVBI11, HGRE11, XPML11, HGRU11, KNRI11, HGBS11) com P/VP <= 1,03 e vacancia controlada, peso pela nota do Cerrado (13 = maior fatia, sem punir P/FFO); Papel & FI-Infra no maximo 40% do bloco, so High Grade/Middle Risk prime (nota >= 11/13), travado se P/VP > 1,00.
- Internacional (25%): nucleo VOO + SPHQ + XLP = 65% a 70% do bloco, mais IAU, VEA, VWO e IXC para protecao anticiclica.
- Renda Fixa (15%): 100% Tesouro Direto (IPCA+ longo / Selic) ou emissor bancario AAA com FGC no secundario da AUVP/BTG; proibido credito privado de risco alto.
- Cripto (3%): 100% Bitcoin; proibido qualquer outro criptoativo.