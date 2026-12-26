# Parecer do Comitê do dia 25 — Meridiano (ETFs do Exterior) — 26/12/2026

**Cobertura:** GPUS11 e MUND11 (recebem aporte); SPHQ e VOO (mantidos, sem aporte novo); VEA, VWO, XLP, IXC (só referência).
**Regras respeitadas:** divisão fixa GPUS11 20% · GOLD11 12% · MUND11 68% e MUND11 sem teto de 10% são decisão do dono (21/12/2026): não contesto, não mexo em peso. Nenhuma ordem de compra ou venda. O que não tem fonte fica "não confirmado".
**Como ler:** ETF não tem LPA, VPA, DPA nem payout próprios (GPUS11 e MUND11 acumulam: não pagam dividendo). Em vez disso entram custo total, P/L e ROE da carteira, ágio contra a cota patrimonial, tamanho e estrutura. `[P]` = fonte primária.

## 1. O que mudou desde o parecer de hoje cedo
1. **Preços e cota patrimonial atualizados** (24/12/2026, último pregão com dado). A cota estimada da Investo subiu: MUND11 R$ 104,40 e GPUS11 R$ 127,15. O ágio dos dois está perto do gatilho de 0,5% (ver seção 3).
2. **A base (`premissas.json`) tem quatro erros ou defasagens nos meus ativos** (seção 5). O mais importante: o MUND11 ainda diz "taxa 0,19% (imprensa, a confirmar)". O certo é **0,22% de custo total**.
3. **Nenhuma recomendação muda.** MUND11 e GPUS11 seguem COMPRAR nos pesos fixos; SPHQ, VOO e as quatro referências seguem AGUARDAR.

## 2. GPUS11 e MUND11 — os números
| Item | GPUS11 | MUND11 | Fonte e data |
|---|---|---|---|
| Fundo de fora | VUAA (Irlanda, acumula) | VALU (Irlanda, acumula) | [P] [Investo GPUS11](https://www.investoetf.com/etf/GPUS11/), [Investo MUND11](https://www.investoetf.com/etf/MUND11/), consulta 26/12/2026 |
| Custo total ao ano | 0,18% + 0,07% = **0,25%** | 0,15% + 0,07% = **0,22%** | [P] portais Investo 26/12; MUND11: [ato BTG 21/12/2026](https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2ad4841a-c244-4cba-b7bc-e0debdb4865a) e [lâmina](https://arquivos-site.investoetf.com.br/documentos/mund11-lamina.pdf) 01/12 |
| Fechamento B3 | R$ 126,25 (23/12) | R$ 104,03 (23/12) | Yahoo Finance (fonte secundária), 23/12/2026 |
| Cota patrimonial | R$ 124,86 (22/12) | R$ 102,77 (22/12) | [P] histórico de cotas, portais Investo |
| Cota estimada (intraday) | R$ 127,15 (24/12, 15h) | R$ 104,40 (24/12, 15h) | [P] portais Investo |
| Ágio medido (fechamento ÷ cota patrimonial) | **+0,42%** (22/12: 125,39 ÷ 124,86) | **+0,40%** (22/12: 103,18 ÷ 102,77) | conta própria; fechamento Yahoo, cota Investo |
| Faixa de 52 semanas | R$ 100,01 a 132,89; hoje −5,0% da máxima | R$ 96,00 a 109,95; hoje −5,4% da máxima | Yahoo, 23/12/2026 |
| Patrimônio do fundo | R$ 427,2 mi (intraday 24/12) | R$ 94,0 mi (intraday 24/12) | [P] portais Investo |
| Fundamentos da carteira | P/L 23,69 · P/VP 5,12 · ROE 29,01% · 504 ativos (lâmina 30/11) | VALU: P/L 18,7 · P/VP 3,1 · ROE 18,2% · 7.225 ações (Vanguard 30/11) | [P] [lâmina GPUS11](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/0b5733ec-ce4f-8758-0763-25346d0b9cd4?origin=2); [P] [Vanguard VALU](https://www.vanguardsouthamerica.com/en/product/etf/equity/E161/vanguard-ftse-global-all-cap-ucits-etf-usd-acc) |
| Dívida / payout | não se aplica (sem alavancagem; ETF acumula) | idem | regulamentos |
| 12 meses | 9,85% (SPXI11 10,02% · IVVB11 9,55%) | fundo com 3 meses: sem dado | [etfsbrasil](https://www.etfsbrasil.com.br/comparador/gpus11/ivvb11/spxi11/spxb11), 26/12 |
| Posição do dono | 1 cota, PM R$ 126,35 (−0,08% no preço) | 6 cotas, PM R$ 103,85 (+0,17%) | `premissas.json` movimentos de 21/12 |

**Contexto de mercado** (inalterado desde o parecer da manhã): S&P 500 com P/L projetado de 16,9 contra médias de 19,7 (5 anos) e 19,1 (10 anos), com lucro de 2026 em +34,3% e margem recorde esperada para 2027 ([P] FactSet 18/12/2026). Mundo desenvolvido sem EUA a 14,1 e emergentes a 8,06 de P/L projetado ([P] MSCI 30/11/2026; o 8,06 segue a reconferir). Fed em 4,00–4,25% (09/12), Treasury de 10 anos em 5,04% e PTAX de R$ 5,6779 (24/12), 7,6% acima da média de 5 anos.

## 3. Preço até onde vale comprar (regra de ETF: não existe DCF, vale o ágio)
O preço justo de um ETF de índice é a cota patrimonial. O limite que eu uso é **cota patrimonial × 1,005** (ágio máximo de 0,5%). Como a cota do dia só sai depois do pregão, a referência prática é a **estimativa intraday do portal da Investo** no momento da compra.
- **MUND11:** com a estimativa de 24/12 (R$ 104,40), o teto de compra é **R$ 104,92**.
- **GPUS11:** com a estimativa de 24/12 (R$ 127,15), o teto de compra é **R$ 127,79**.
- Os dois estão em ágio de cerca de 0,4% no último ponto medido: dentro do limite, mas sem folga. Não é motivo para adiar o aporte (o ágio de 0,4% equivale a quase 2 anos da taxa de 0,22%, por isso o limite de 0,5% existe), só para não pagar acima do teto e preferir o horário do formador de mercado (11h30 às 17h55, [P] Investo).
- **Aviso de método:** são pontos soltos (22/12 e 24/12), não série. Série oficial de ágio não achei.

## 4. Recomendações

- **CHEGOU A HORA DE COMPRAR MUND11 PORQUE:** é o mundo inteiro (7 mil empresas, 49 países, com small caps) pelo menor custo entre os globais da B3 (0,22% contra WRLD11 0,36%, VWRA11 0,44%, ACWI11 0,62%), com fundo irlandês (15% no dividendo americano em vez de 30%) e 37% fora dos EUA, onde o P/L projetado é 20% a 54% menor. Segue o peso fixo de 68%. **Teto de exposição: 10% do patrimônio no registro do motor, mas o dono o isentou do teto por ativo; o limite real é a meta da classe (25%).** **Preço máximo:** cota estimada × 1,005 (hoje R$ 104,92). **Riscos:** fundo novo (30/09/2026) com R$ 94 mi; a Investo tem outro ETF no mesmo índice (WRLD11); 62,9% ainda em EUA; dólar alto. **Gatilhos que mudam a tese:** PL abaixo de R$ 50 mi; fato relevante de incorporação com o WRLD11; ágio acima de 0,5%; taxa diferente de 0,15% + 0,07%; PL abaixo de R$ 80 mi após out/2027 (piso mensal de R$ 10 mil passa a pesar); aderência de 12 meses pior que −0,3 p.p. contra WRLD11/VWRA11 (avaliar em set/2027).
- **CHEGOU A HORA DE COMPRAR GPUS11 PORQUE:** é o S&P 500 em reais pela melhor estrutura da B3 (VUAA irlandês), o que já aparece no retorno (+0,30 p.p. sobre o IVVB11 em 12 meses), a 0,25% de custo, e o índice negocia a 16,9 vezes o lucro projetado, abaixo das médias de 5 e 10 anos. Segue o peso fixo de 20%. **Teto de exposição: 10% do patrimônio** (hoje 2,2%). **Preço máximo:** cota estimada × 1,005 (hoje R$ 127,79). **Riscos:** margem líquida recorde (16,4% esperada em 2027) pode voltar à média; concentração (10 maiores 38,5%, Mag 7 32,6%); prêmio de risco fino (+0,9 p.p. sobre o Treasury de 10 anos); Fed em alta. **Gatilhos:** P/L projetado acima de 22; prêmio de risco negativo; Mag 7 acima de 35%; aderência de 12 meses pior que −0,3 p.p. contra SPXI11/IVVB11 (hoje −0,17 p.p. contra o SPXI11).
- **AGUARDAR SPHQ PORQUE** está sem aporte por decisão do dono (remessa com IOF de 1,10%, 30% de imposto no dividendo, estate tax), mas o fundamento é bom: fator qualidade, 12,50% em 12 meses contra 8,85% do VOO, quase sem Mag 7. **Manter, não vender** (vender paga 15% pela Lei 14.754 sobre o ganho em reais). Teto de exposição: 9% só para registro. Preço máximo: não se aplica (sem aporte). Gatilho: só evento do fundo (troca de índice, gestora, encerramento).
- **AGUARDAR VOO PORQUE** é o mesmo S&P 500 do GPUS11, com estrutura pior (30% no dividendo, remessa, estate tax) e sem aporte por decisão do dono. **Manter, não vender.** Teto de registro: 10%. Preço máximo: não se aplica.
- **AGUARDAR VEA** (referência): o MUND11 já traz cerca de 25% de desenvolvidos sem EUA; VEA está barato (P/L projetado 11,44) mas é dos EUA (30%, remessa, Lei 14.754). Fechou US$ 66,49 em 24/12, 10,2% abaixo da máxima de 52 semanas (US$ 74,04). Teto de registro: 9%.
- **AGUARDAR VWO** (referência): o MUND11 já traz cerca de 12% de emergentes; mesmas barreiras do VEA. US$ 52,53 em 24/12, 14,6% abaixo da máxima. Teto de registro: 6%.
- **AGUARDAR XLP** (referência): defensivo caro (P/L projetado 20,81; setor a 22,6x no FactSet contra 16,9x do S&P), 63,5% em 10 nomes. US$ 89,01 em 24/12, 5,1% abaixo da máxima. Teto de registro: 8%.
- **AGUARDAR IXC** (referência): +38,82% em 12 meses, taxa de 0,37%, 28,6% em Exxon e Chevron, e energia é o único setor do S&P com lucro de 2027 projetado em queda (FactSet). US$ 55,99 em 24/12. A energia já vem no MUND11. Teto de registro: 3%.

## 5. Onde a base está errada ou defasada (valor certo e fonte)
| # | O que a base diz | O certo | Fonte |
|---|---|---|---|
| 1 | MUND11 `porque`: "taxa 0,19% (imprensa, a confirmar)" | **Custo total 0,22%** (0,15% + 0,07%) | [P] regulamento e ato BTG de 21/12; lâmina 01/12 |
| 2 | GPUS11 `consenso.racional`: "taxa nao confirmada" | **0,25% confirmado** (0,18% + 0,07%) | [P] portal Investo 26/12 e lâmina 30/11 |
| 3 | GPUS11 `porque`: "a 3,1% da máxima de 12m" | **−5,0%** (R$ 126,25 contra máxima de R$ 132,89, 23/12) | Yahoo, 23/12/2026 |
| 4 | SPHQ e VOO com `saldo` de US$ 53,95 e US$ 24,45 (preço de 14/12) | Com o fechamento de 24/12: **SPHQ US$ 56,77** (0,67138758 × 84,55) e **VOO US$ 25,96** (0,03814158 × 680,68), total US$ 82,73 (antes US$ 78,40). Em reais pela PTAX de R$ 5,6779: SPHQ ≈ R$ 322,3 e VOO ≈ R$ 147,4 | Yahoo 24/12; PTAX [P] BCB 24/12 |
| 5 | `preco` do GPUS11 R$ 125,83 e do MUND11 R$ 103,14, com data 23/12 | Fechamento de 23/12: **R$ 126,25 e R$ 104,03** (o saldo de R$ 624,18 do MUND11 já usa 104,03) | Yahoo 23/12/2026 |
| 6 | `radarEtfs` VEA, VWO e XLP com `recomendacao: COMPRAR` e texto antigo (DXY 105,9, "carteira ~66% em Brasil") | Contradiz a regra do dono (referência, sem aporte): deve ficar **AGUARDAR / sem aporte**, como o próprio `consenso` já diz | `CLAUDE.md` e decisão de 21/12/2026 |

Efeito do item 4 no bloco: com SPHQ e VOO corrigidos, o Internacional sobe cerca de R$ 27 (SPHQ +R$ 17,6 e VOO +R$ 9,3; de R$ 1.299,29 para cerca de R$ 1.326) e passa de 22,3% para cerca de 22,6% do patrimônio, ainda abaixo da meta de 25% e dentro da banda de 20–30%. É conta aproximada: o motor refaz com as cotações dele.

## 6. Fora da carteira, para ficar de olho (nunca entra sozinho no plano)
- **SPXI11 (Itaú):** mesmo VUAA do GPUS11, 10 vezes a liquidez, taxa total 0,2455% ([itnow](https://www.itnow.com.br/spxi11/), 23/12). Empate técnico; não vale trocar (a troca gera IR). Serve para cobrar do GPUS11 o custo e a aderência.
- **WRLD11 (Investo):** mesmo índice do MUND11, 16 vezes o patrimônio, mas fundo dos EUA e 0,36%. Se a Investo juntar os dois ou trocar o fundo de fora do WRLD11 para o VALU, o MUND11 muda de escala: acompanhar fato relevante.
- Nenhum ativo de fora é claramente melhor que GPUS11 e MUND11 para quem aporta pouco e quer evitar remessa.

## 7. O que não foi confirmado
- Aderência ao índice (diferença de retorno contra o índice) de GPUS11 e MUND11: nenhuma gestora publica; MUND11 só terá 12 meses em set/2027.
- Série oficial de ágio e deságio: só há três pontos medidos (MUND11 +0,10% em 30/11 e +0,40% em 22/12; GPUS11 +0,15% em 30/11 e +0,42% em 22/12).
- Motivo exato da NTN-B de 8,18% e "Outros" de −7,24% na carteira do MUND11 de nov/2026 (sumiu em 22/12; a carteira de 22/12 mostra VALU 99,99% e caixa 0,01%). Pergunta objetiva para a Investo: 8,18% contra o limite de 5% do regulamento.
- Quando a taxa do MUND11 caiu de 0,19% para 0,15%.
- CAPE de Shiller com fonte primária; reciprocidade EUA–Brasil (AD SRF 28/2000); P/L projetado dos emergentes (8,06); ROE, P/L e composição do SPHQ e do VOO nesta passada (usei os do parecer da manhã, stockanalysis 24/12).
- Fechamento do dia 24/12 na B3: o Yahoo não trouxe; usei 23/12 e a estimativa intraday da Investo (24/12, 15h).

```json
{
  "especialista": "etfs-exterior",
  "codinome": "Meridiano",
  "data": "2026-12-26",
  "rodada": "Comite do dia 25 (Fase 1a)",
  "pesosFixosDono": {"GPUS11": 20, "GOLD11": 12, "MUND11": 68, "obs": "decisao do dono 21/12/2026; MUND11 isento do teto de 10%; nao alterado"},
  "ativos": {
    "MUND11": {
      "ticker": "MUND11",
      "precoFechamento": 104.03,
      "precoData": "2026-12-23 (Yahoo)",
      "cotaPatrimonial": 102.77,
      "cotaPatrimonialData": "2026-12-22 (Investo)",
      "cotaEstimadaIntraday": 104.40,
      "cotaEstimadaData": "2026-12-24 15:00 (Investo)",
      "agioMedidoPct": 0.40,
      "custoTotalPct": 0.22,
      "custoComposicao": "0,15% Investo (regulamento 21/12/2026) + 0,07% VALU (Vanguard)",
      "pl": "R$ 93,96 mi (intraday 24/12/2026)",
      "fundamentosCarteira": {"PL12m": 18.7, "PVP": 3.1, "ROE": 18.2, "acoes": 7225, "EUA": 62.95, "data": "2026-11-30"},
      "payoutDivida": "nao se aplica (acumula, sem alavancagem)",
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR MUND11 PORQUE e o mundo inteiro (7 mil empresas, 49 paises, small caps) pelo menor custo entre os globais da B3 (0,22% vs WRLD11 0,36%, VWRA11 0,44%, ACWI11 0,62%), com fundo irlandes (15% no dividendo americano vs 30%) e 37% fora dos EUA, onde o P/L projetado e 20% a 54% menor (MSCI 30/11/2026). Segue o peso fixo de 68% do dono.",
      "tetoPct": 10,
      "tetoObs": "10 e o registro do motor; MUND11 e isento do teto por ativo (decisao do dono 21/12/2026), o limite real e a meta da classe Internacional (25%)",
      "precoMax": 104.92,
      "precoMaxRegra": "cota estimada (Investo, 24/12 15h = R$ 104,40) x 1,005 (agio maximo 0,5%); recalcular com a estimativa do dia da compra",
      "risco": "baixo",
      "gatilho": "PL < R$ 50 mi (ou < R$ 80 mi apos out/2027); fato relevante de incorporacao com WRLD11 ou troca de ativo-alvo; agio > 0,5%; taxa diferente de 0,15%+0,07%; set/2027 aderencia 12m pior que -0,3 p.p. vs WRLD11/VWRA11",
      "fontes": [
        "https://www.investoetf.com/etf/MUND11/ (cota, estimativa, PL, taxa; 26/12/2026)",
        "https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2ad4841a-c244-4cba-b7bc-e0debdb4865a (ato BTG, taxa 0,15%, 21/12/2026)",
        "https://arquivos-site.investoetf.com.br/documentos/mund11-lamina.pdf (total 0,22%, 01/12/2026)",
        "https://www.vanguardsouthamerica.com/en/product/etf/equity/E161/vanguard-ftse-global-all-cap-ucits-etf-usd-acc (VALU, 30/11/2026)",
        "https://www.msci.com/documents/10199/255599/msci-world-ex-usa-index.pdf (30/11/2026)",
        "https://www.etfsbrasil.com.br/comparador/mund11/wrld11/acwi11/vwra11 (26/12/2026)"
      ],
      "naoConfirmado": ["aderencia ao indice (so set/2027)", "serie oficial de agio (3 pontos)", "motivo da NTN-B 8,18% / Outros -7,24% de nov/2026", "quando a taxa caiu de 0,19% para 0,15%", "fechamento B3 de 24/12 (usei 23/12 e a estimativa intraday)"],
      "correcaoNaBase": "premissas.json outros[MUND11].porque diz 'taxa 0,19% (imprensa, a confirmar)': o certo e custo total 0,22%; preco 103,14 -> 104,03 (fechamento 23/12)"
    },
    "GPUS11": {
      "ticker": "GPUS11",
      "precoFechamento": 126.25,
      "precoData": "2026-12-23 (Yahoo)",
      "cotaPatrimonial": 124.86,
      "cotaPatrimonialData": "2026-12-22 (Investo)",
      "cotaEstimadaIntraday": 127.15,
      "cotaEstimadaData": "2026-12-24 15:00 (Investo)",
      "agioMedidoPct": 0.42,
      "custoTotalPct": 0.25,
      "custoComposicao": "0,18% Investo + 0,07% VUAA (portal Investo 26/12/2026)",
      "pl": "R$ 427,2 mi (intraday 24/12/2026)",
      "fundamentosCarteira": {"PL12m": 23.69, "PVP": 5.12, "ROE": 29.01, "ativos": 504, "data": "2026-11-30"},
      "payoutDivida": "nao se aplica (acumula, sem alavancagem)",
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR GPUS11 PORQUE e o S&P 500 em reais pela melhor estrutura da B3 (VUAA irlandes, 15% nos dividendos), o que ja aparece no retorno (+0,30 p.p. sobre o IVVB11 em 12 meses), a 0,25% de custo; o S&P esta em P/L projetado de 16,9 (FactSet 18/12/2026), abaixo das medias de 5 (19,7) e 10 anos (19,1). Segue o peso fixo de 20% do dono.",
      "tetoPct": 10,
      "precoMax": 127.79,
      "precoMaxRegra": "cota estimada (Investo, 24/12 15h = R$ 127,15) x 1,005 (agio maximo 0,5%); recalcular com a estimativa do dia da compra",
      "risco": "baixo",
      "gatilho": "P/L projetado FactSet > 22 ou premio de risco (1/PL - Treasury 10a) < 0; Mag 7 > 35%; margem projetada caindo do recorde; aderencia 12m pior que -0,3 p.p. vs SPXI11/IVVB11 (hoje -0,17 p.p. vs SPXI11); Treasury 10a > 5,5%",
      "fontes": [
        "https://www.investoetf.com/etf/GPUS11/ (cota, estimativa, PL, taxa; 26/12/2026)",
        "https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/0b5733ec-ce4f-8758-0763-25346d0b9cd4?origin=2 (lamina, 30/11/2026)",
        "https://www.etfsbrasil.com.br/comparador/gpus11/ivvb11/spxi11/spxb11 (26/12/2026)",
        "https://www.itnow.com.br/spxi11/ (SPXI11 0,2455%, 23/12/2026)",
        "https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf (18/12/2026)",
        "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm (09/12/2026)"
      ],
      "naoConfirmado": ["aderencia ao indice publicada pela gestora", "serie oficial de agio (3 pontos)", "CAPE de Shiller primario", "fechamento B3 de 24/12 (usei 23/12 e a estimativa intraday)"],
      "correcaoNaBase": "consenso.racional diz 'taxa nao confirmada': e 0,25% confirmado; porque diz 'a 3,1% da maxima de 12m': e -5,0% (126,25 vs 132,89); preco 125,83 -> 126,25"
    },
    "SPHQ": {
      "ticker": "SPHQ",
      "precoFechamento": 84.55,
      "precoData": "2026-12-24 (Yahoo, US$)",
      "saldoCorretoUSD": 56.77,
      "custoTotalPct": 0.15,
      "fundamentosCarteira": {"PL12m": 22.28, "DYpct": 1.05, "retorno12mPct": 12.50, "posicoes": 115, "fonte": "stockanalysis 24/12/2026"},
      "payoutDivida": "nao se aplica",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR SPHQ PORQUE esta sem aporte novo por decisao do dono (remessa com IOF 1,10%, 30% no dividendo, estate tax), mas o fundamento e bom (qualidade: 12,50% em 12 meses vs 8,85% do VOO, quase sem Mag 7). Manter, nao vender: a venda pagaria 15% pela Lei 14.754 sobre o ganho em reais.",
      "tetoPct": 9,
      "precoMax": null,
      "precoMaxRegra": "nao se aplica (sem aporte novo)",
      "risco": "baixo",
      "gatilho": "so evento do fundo (troca de indice/gestora, encerramento)",
      "fontes": ["https://stockanalysis.com/etf/sphq/ (24/12/2026)", "exterior_composicao.json (Invesco, 24/12/2026)", "https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm"],
      "naoConfirmado": ["P/L, DY e composicao reaproveitados do parecer da manha (24/12); nao refeitos nesta passada"],
      "correcaoNaBase": "saldo US$ 53,95 (preco de 14/12) -> US$ 56,77 com o fechamento de 24/12"
    },
    "VOO": {
      "ticker": "VOO",
      "precoFechamento": 680.68,
      "precoData": "2026-12-24 (Yahoo, US$)",
      "saldoCorretoUSD": 25.96,
      "custoTotalPct": 0.03,
      "fundamentosCarteira": {"PL12m": 22.20, "DYpct": 1.13, "retorno12mPct": 8.85, "fonte": "stockanalysis 24/12/2026"},
      "payoutDivida": "nao se aplica",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR VOO PORQUE e o mesmo S&P 500 do GPUS11 com estrutura pior (30% no dividendo, remessa, estate tax) e esta sem aporte por decisao do dono. Manter, nao vender (venda geraria IR sem ganho de tese).",
      "tetoPct": 10,
      "precoMax": null,
      "precoMaxRegra": "nao se aplica (sem aporte novo)",
      "risco": "baixo",
      "gatilho": "nenhum para aporte; so evento do fundo",
      "fontes": ["https://stockanalysis.com/etf/voo/ (24/12/2026)", "exterior_composicao.json (Vanguard, 30/11/2026)"],
      "naoConfirmado": ["P/L, DY e composicao reaproveitados do parecer da manha (24/12); nao refeitos nesta passada"],
      "correcaoNaBase": "saldo US$ 24,45 (preco de 14/12) -> US$ 25,96 com o fechamento de 24/12"
    },
    "VEA": {"ticker": "VEA", "precoFechamento": 66.49, "precoData": "2026-12-24 (Yahoo, US$)", "recomendacao": "AGUARDAR", "porque": "AGUARDAR VEA PORQUE e so referencia: o MUND11 ja traz ~25% de desenvolvidos sem EUA; barato (P/L projetado 11,44) mas dos EUA (30%, remessa, Lei 14.754). 10,2% abaixo da maxima de 52 semanas.", "tetoPct": 9, "precoMax": null, "risco": "temporario", "gatilho": "desconto do MSCI World ex USA sobre o MSCI USA (hoje -20%) e primeiro corte do Fed", "fontes": ["https://stockanalysis.com/etf/vea/ (24/12/2026)", "https://www.msci.com/documents/10199/255599/msci-world-ex-usa-index.pdf (30/11/2026)"], "naoConfirmado": [], "correcaoNaBase": "radarEtfs VEA tem recomendacao COMPRAR e texto antigo (DXY 105,9); deve ser AGUARDAR/sem aporte"},
    "VWO": {"ticker": "VWO", "precoFechamento": 52.53, "precoData": "2026-12-24 (Yahoo, US$)", "recomendacao": "AGUARDAR", "porque": "AGUARDAR VWO PORQUE e so referencia: o MUND11 ja traz ~12% de emergentes; mesmas barreiras do VEA. 14,6% abaixo da maxima de 52 semanas.", "tetoPct": 6, "precoMax": null, "risco": "temporario", "gatilho": "primeiro corte do Fed; reconferir P/L projetado do MSCI EM (8,06 vs 12,05)", "fontes": ["https://stockanalysis.com/etf/vwo/ (24/12/2026)", "https://www.msci.com/documents/10199/c0db0a48-01f2-4ba9-ad01-226fd5678111 (30/11/2026)"], "naoConfirmado": ["P/L projetado MSCI EM 8,06", "tamanho da queda de dezembro"], "correcaoNaBase": "radarEtfs VWO tem recomendacao COMPRAR e texto antigo (carteira ~66% em Brasil); deve ser AGUARDAR/sem aporte"},
    "XLP": {"ticker": "XLP", "precoFechamento": 89.01, "precoData": "2026-12-24 (Yahoo, US$)", "recomendacao": "AGUARDAR", "porque": "AGUARDAR XLP PORQUE e so referencia e esta caro para defensivo (P/L projetado 20,81; setor 22,6 no FactSet vs 16,9 do S&P), com 63,5% em 10 nomes e domicilio nos EUA.", "tetoPct": 8, "precoMax": null, "risco": "baixo", "gatilho": "P/L projetado do setor abaixo do S&P 500", "fontes": ["https://stockanalysis.com/etf/xlp/ (24/12/2026)", "https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf (18/12/2026)"], "naoConfirmado": [], "correcaoNaBase": "radarEtfs XLP tem recomendacao COMPRAR; deve ser AGUARDAR/sem aporte"},
    "IXC": {"ticker": "IXC", "precoFechamento": 55.99, "precoData": "2026-12-24 (Yahoo, US$)", "recomendacao": "AGUARDAR", "porque": "AGUARDAR IXC PORQUE e so referencia: +38,82% em 12 meses, taxa 0,37%, 28,6% em Exxon+Chevron e energia e o unico setor do S&P com lucro de 2027 projetado em queda (FactSet); a energia ja vem no MUND11.", "tetoPct": 3, "precoMax": null, "risco": "temporario", "gatilho": "queda forte do setor com lucro de 2027 revisado para cima", "fontes": ["https://stockanalysis.com/etf/ixc/ (24/12/2026)", "https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf (18/12/2026)"], "naoConfirmado": [], "correcaoNaBase": null}
  },
  "bloco": {
    "internacionalPctBase": 22.3,
    "internacionalPctComSphqVooCorrigidos": "~22,6 (R$ ~1.326; conta aproximada; o motor refaz)",
    "meta": 25,
    "banda": "20-30",
    "obs": "SPHQ+VOO com fechamento de 24/12: US$ 82,73 (antes US$ 78,40). Nenhum peso muda."
  },
  "foraDaCarteira": [
    {"ticker": "SPXI11", "nota": "ficar de olho: mesmo VUAA do GPUS11, 10x a liquidez, taxa 0,2455% (Itau, 23/12/2026). Empate tecnico; trocar gera IR. Nao entra no plano."},
    {"ticker": "WRLD11", "nota": "mesmo indice do MUND11, 16x o PL, mas fundo dos EUA (30%) e 0,36%. Acompanhar possivel consolidacao pela Investo (nao confirmado)."}
  ]
}
```

## FIM DO PARECER
