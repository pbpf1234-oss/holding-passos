# PARECER 03 — MESA AÇÕES: VALUATION & QUANT (Comitê Mensal, 03/12/2026)

## Transparência de dados
- **Pesquisa web PARCIAL (busca de 03/12/2026; cotações de dezembro e LPA/VPA/DPA por ação NÃO confirmados).** Confirmados no 3T26 (fontes secundárias, não RI): WEGE3 lucro R$ 1,67 bi (+0,9% a/a, abaixo do esperado; ação R$ 45,21 em 21/10) reforça AGUARDAR; ITSA4 lucro recorrente ~R$ 5,1 bi (+25%), ROE recorrente 21,1% reforça COMPRAR; BBSE3 lucro recorrente R$ 2,43 bi (fontes divergem na variação); KLBN4 dív.líq. R$ 24,0 bi, 3,3x EBITDA (2T26: 3,2x), EBITDA R$ 1,856 bi (-12% a/a), Puma II com vencimentos alongados (risco temporário, sem insolvência); PSSA3 3T26 NÃO localizado. Fontes: investalk.bb.com.br (WEGE-3T26 e KLBN11 3T26), visnoinvest.com.br (ITSA4), acionista.com.br (BBSE3). Demais ações: dados do premissas.json. LPA, VPA, DPA, ROE 5a, preços e premissas vêm do `premissas.json` / `carteira_dados.json` (data-base 2026-12-03) e **estão NÃO CONFIRMADOS** em RI/CVM/B3. Nenhum número novo foi inventado; `preco`/`precoData` = null; `lpaNormalizado` = null (KLBN4, VALE3, PETR4 precisam de normalização: pendente).
- DCF, Graham, Bazin e teto abaixo são os do motor (`valuation.ps1`); a margem dinâmica por moat foi proposta por esta mesa e o motor aplica o piso de 20% enquanto o CEO não aprovar.
- Bancos/seguradoras (BBAS3, BBDC3, ITSA4, PSSA3, BBSE3): sem EV/EBIT e sem Dív.Líq./EBITDA. Elétricas/saneamento (CMIG4, EGIE3, SAPR4, ALUP4): leitura por regulação, concessão e capex (RAP/concessão por ativo NÃO CONFIRMADO).

## Resumo por ação
| Ticker | Preço | DCF | Margem exigida | Graham | Bazin | Teto motor | Recomendação | Teto exposição |
|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,20 | 0,76 | 25% | 2,23 | 2,25 | 0,57 | AGUARDAR | 4% |
| CMIG4 | 11,23 | 8,41 | 20% | 17,68 | 17,00 | 6,73 | AGUARDAR | 4% |
| BBAS3 | 16,32 | 10,89 | 20% | 39,50 | 9,50 | 8,71 | AGUARDAR | 2% |
| WEGE3 | 48,63 | 18,11 | 10% | 12,62 | 12,67 | 12,67 | AGUARDAR | 6% |
| ITSA4 | 13,63 | 16,26 | 15% | 18,23 | 18,33 | 13,82 | COMPRAR | 8% |
| ABEV3 | 15,90 | 8,96 | 10% | 11,61 | 14,33 | 7,62 | AGUARDAR | 5% |
| BBDC3 | 13,64 | 16,84 | 20% | 29,46 | 22,83 | 13,47 | AGUARDAR | 3% |
| VALE3 | 57,25 | 40,16 | 25% | 77,11 | 50,63 | 30,12 | AGUARDAR | 3% |
| EGIE3 | 25,79 | 24,81 | 15% | 30,71 | 16,83 | 16,83 | AGUARDAR | 6% |
| FLRY3 | 23,55 | 10,86 | 20% | 17,96 | 6,67 | 6,67 | AGUARDAR | 3% |
| PSSA3 | 43,90 | 58,95 | 15% | 57,60 | 50,00 | 50,00 | COMPRAR | 7% |
| PETR4 | 41,81 | 54,97 | 25% | 83,86 | 45,63 | 41,23 | AGUARDAR | 3% |
| BBSE3 | 36,65 | 43,37 | 15% | 27,21 | 77,50 | 36,86 | AGUARDAR | 5% |
| SAPR4 | 6,87 | 0,81 | 20% | 7,91 | 1,83 | 0,65 | AGUARDAR | 3% |
| ALUP4 | 11,09 | 6,81 | 20% | 15,15 | 5,50 | 5,45 | AGUARDAR | 3% |

## Postura de gestor
- **KLBN4** — AGUARDAR KLBN4 PORQUE Cíclica; DCF do motor (R$ 0,76) e Bazin (R$ 2,25) abaixo do preço R$ 3,20 e P/VP 2,03 sobre VPA estimado: sem margem. Alavancagem pós-Puma II é ciclo de colheita, não Quarentena. Gatilho: preço até o teto do motor (R$ 0,57). Risco temporario: Klabin tem florestas próprias e caixa em dólar; está mais endividada porque investiu pesado e vai colher na frente. Reduzimos o peso por prudência (4%) em vez de zerar; sobe com desalavancagem < 3x.
- **CMIG4** — AGUARDAR CMIG4 PORQUE DCF R$ 8,41 < preço R$ 11,23; Graham R$ 17,68 e Bazin R$ 17,00 sugerem desconto, mas DY inclui extraordinários e há risco político do controlador. Gatilho: preço até o teto do motor (R$ 6,73). Risco temporario: Elétrica de concessão perene com payout alto; peso reduzido a 4% pelo risco político e vencimento de usinas, sem bloqueio.
- **BBAS3** — AGUARDAR BBAS3 PORQUE P/VP 0,52 e Graham R$ 39,50 chamam atenção, mas ROE 12m ~7% (LPA/VPA) e inadimplência agro; DCF R$ 10,89 < preço. Sem EV/EBIT nem Dív./EBITDA (banco). Gatilho: preço até o teto do motor (R$ 8,71). Risco alto: Banco barato por motivo real (agro, uso político): peso mínimo de 2%, ainda comprável; sobe se ROE voltar a 15%.
- **WEGE3** — AGUARDAR WEGE3 PORQUE Qualidade excepcional (ROIC alto, moat Forte), mas P/L ~33x e P/VP ~10x; DCF conservador R$ 18,11 muito abaixo do preço R$ 48,63. Preço é filtro contra ágio absurdo. Gatilho: preço até o teto do motor (R$ 12,67). Risco baixo: Negócio de altíssima qualidade; pagamos caro, então limitamos a 6% e compramos em correções.
- **ITSA4** — CHEGOU A HORA DE COMPRAR ITSA4: DCF R$ 16,26 > preço R$ 13,63 (margem 16%), Graham R$ 18,23, Bazin R$ 18,33, teto do motor R$ 13,82 acima do preço. Holding do Itaú, banco sem EV/EBIT. Gatilho: preço até o teto do motor (R$ 13,82). Risco baixo: Exposição a banco de alta qualidade com desconto de holding; risco baixo, teto de 8% por concentração em um único banco.
- **ABEV3** — AGUARDAR ABEV3 PORQUE Moat Forte, mas DCF R$ 8,96 e teto R$ 7,62 bem abaixo de R$ 15,90; volume estagnado. Qualidade sem margem de segurança. Gatilho: preço até o teto do motor (R$ 7,62). Risco baixo: Defensiva sólida e cara; 5% até o preço cair ou o ganho de margem se confirmar.
- **BBDC3** — AGUARDAR BBDC3 PORQUE P/VP 0,81 e DCF R$ 16,84 > preço R$ 13,64, porém ROE 12m ~13,6% e turnaround incompleto; teto do motor R$ 13,47 praticamente no preço. Gatilho: preço até o teto do motor (R$ 13,47). Risco temporario: Reestruturação em curso e moat fraco: peso de 3% por prudência; sobe com ROE consistente > 15%.
- **VALE3** — AGUARDAR VALE3 PORQUE Cíclica: DCF R$ 40,16 e teto R$ 30,12 abaixo de R$ 57,25. LPA/VPA devem ser normalizados (NÃO CONFIRMADO); passivos Mariana/Brumadinho. Gatilho: preço até o teto do motor (R$ 30,12). Risco temporario: Minério é ciclo de commodity e há risco de governança; 3% e compra só em fundo de ciclo.
- **EGIE3** — AGUARDAR EGIE3 PORQUE Perene regulada/contratada, mas DCF R$ 24,81 ≈ preço R$ 25,79 (margem negativa de 4%) e Bazin R$ 16,83. Alavancagem crescente com projetos de transmissão. Gatilho: preço até o teto do motor (R$ 16,83). Risco baixo: Concessões perenes e boa governança; 6%, entra com desconto de ~10-15% no DCF.
- **FLRY3** — AGUARDAR FLRY3 PORQUE DCF R$ 10,86 e Bazin R$ 6,67 muito abaixo de R$ 23,55; ROE ~10%, pressão das operadoras. Gatilho: preço até o teto do motor (R$ 6,67). Risco temporario: Bom negócio com retorno modesto; 3% até desalavancar e elevar o ROE.
- **PSSA3** — CHEGOU A HORA DE COMPRAR PSSA3: DCF R$ 58,95 (margem 25%), Graham R$ 57,60, Bazin R$ 50,00 acima do preço R$ 43,90, P/L 7,7. Payout alto de seguradora asset-light não é dividend trap. Gatilho: preço até o teto do motor (R$ 50,00). Risco baixo: Seguradora com marca forte e resultado financeiro favorecido por juros; teto 7% por risco de sinistralidade e corte de juros.
- **PETR4** — AGUARDAR PETR4 PORQUE Cíclica e política: DCF R$ 54,97 > preço R$ 41,81 (margem 24%) e teto R$ 41,23 ≈ preço. Dividendos dependem de Brent e política de capex; LPA a normalizar. Gatilho: preço até o teto do motor (R$ 41,23). Risco alto: Muito caixa hoje, governança incerta; peso 3% comprável perto do teto, sem bloqueio.
- **BBSE3** — AGUARDAR BBSE3 PORQUE DCF R$ 43,37 > R$ 36,65, teto R$ 36,86 colado ao preço; P/VP 5,3 normal para asset-light; Bazin R$ 77,50 infla por DPA com extraordinários (NÃO CONFIRMADO). Payout ~98% por modelo de negócio, não é trap. Gatilho: preço até o teto do motor (R$ 36,86). Risco temporario: Seguradora asset-light excelente; dependência do contrato de distribuição com o BB e controle estatal: 5%.
- **SAPR4** — AGUARDAR SAPR4 PORQUE DCF R$ 0,81 e Bazin R$ 1,83 abaixo de R$ 6,87; LPA 0,34 baixo e capex de universalização. Graham R$ 7,91 sugere valor patrimonial. NÃO CONFIRMADO se LPA é recorrente. Gatilho: preço até o teto do motor (R$ 0,65). Risco temporario: Concessão perene; capex pesado reduz caixa agora e rende na frente. Não é Quarentena: 3%.
- **ALUP4** — AGUARDAR ALUP4 PORQUE DCF R$ 6,81 e teto R$ 5,45 abaixo de R$ 11,09; dívida alta indexada, fim do ciclo de construção. PN ALUP4 (nunca unit ALUP11). Gatilho: preço até o teto do motor (R$ 5,45). Risco temporario: Transmissão com receita RAP previsível, mas alavancada: 3% até desalavancar.

```json
{
 "acoes": {
  "KLBN4": {
   "lpa": 0.14,
   "lpaNormalizado": null,
   "vpa": 1.58,
   "dpa": 0.18,
   "roe5a": 0.289,
   "ke": 0.15,
   "gIni": 0.04,
   "g": 0.03,
   "perfil": "ciclica",
   "margemExigida": 0.25,
   "magicaRank": 15,
   "magicaScore": 1,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "Cíclica; DCF do motor (R$ 0,76) e Bazin (R$ 2,25) abaixo do preço R$ 3,20 e P/VP 2,03 sobre VPA estimado: sem margem. Alavancagem pós-Puma II é ciclo de colheita, não Quarentena.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 4,
    "risco": "temporario",
    "racional": "Klabin tem florestas próprias e caixa em dólar; está mais endividada porque investiu pesado e vai colher na frente. Reduzimos o peso por prudência (4%) em vez de zerar; sobe com desalavancagem < 3x."
   }
  },
  "CMIG4": {
   "lpa": 1.3,
   "lpaNormalizado": null,
   "vpa": 10.69,
   "dpa": 1.02,
   "roe5a": 0.209,
   "ke": 0.15,
   "gIni": 0.03,
   "g": 0.03,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 6,
   "magicaScore": 6,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "DCF R$ 8,41 < preço R$ 11,23; Graham R$ 17,68 e Bazin R$ 17,00 sugerem desconto, mas DY inclui extraordinários e há risco político do controlador.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 4,
    "risco": "temporario",
    "racional": "Elétrica de concessão perene com payout alto; peso reduzido a 4% pelo risco político e vencimento de usinas, sem bloqueio."
   }
  },
  "BBAS3": {
   "lpa": 2.21,
   "lpaNormalizado": null,
   "vpa": 31.38,
   "dpa": 0.57,
   "roe5a": 0.169,
   "ke": 0.15,
   "gIni": 0.03,
   "g": 0.03,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 14,
   "magicaScore": 1,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "P/VP 0,52 e Graham R$ 39,50 chamam atenção, mas ROE 12m ~7% (LPA/VPA) e inadimplência agro; DCF R$ 10,89 < preço. Sem EV/EBIT nem Dív./EBITDA (banco).",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 2,
    "risco": "alto",
    "racional": "Banco barato por motivo real (agro, uso político): peso mínimo de 2%, ainda comprável; sobe se ROE voltar a 15%."
   }
  },
  "WEGE3": {
   "lpa": 1.49,
   "lpaNormalizado": null,
   "vpa": 4.75,
   "dpa": 0.76,
   "roe5a": 0.302,
   "ke": 0.13,
   "gIni": 0.09,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.1,
   "magicaRank": 13,
   "magicaScore": 2,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "Qualidade excepcional (ROIC alto, moat Forte), mas P/L ~33x e P/VP ~10x; DCF conservador R$ 18,11 muito abaixo do preço R$ 48,63. Preço é filtro contra ágio absurdo.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 6,
    "risco": "baixo",
    "racional": "Negócio de altíssima qualidade; pagamos caro, então limitamos a 6% e compramos em correções."
   }
  },
  "ITSA4": {
   "lpa": 1.69,
   "lpaNormalizado": null,
   "vpa": 8.74,
   "dpa": 1.1,
   "roe5a": 0.174,
   "ke": 0.13,
   "gIni": 0.06,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 5,
   "magicaScore": 7,
   "cerrado15": null,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR ITSA4: DCF R$ 16,26 > preço R$ 13,63 (margem 16%), Graham R$ 18,23, Bazin R$ 18,33, teto do motor R$ 13,82 acima do preço. Holding do Itaú, banco sem EV/EBIT.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 8,
    "risco": "baixo",
    "racional": "Exposição a banco de alta qualidade com desconto de holding; risco baixo, teto de 8% por concentração em um único banco."
   }
  },
  "ABEV3": {
   "lpa": 1.02,
   "lpaNormalizado": null,
   "vpa": 5.87,
   "dpa": 0.86,
   "roe5a": 0.17,
   "ke": 0.13,
   "gIni": 0.04,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.1,
   "magicaRank": 10,
   "magicaScore": 4,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "Moat Forte, mas DCF R$ 8,96 e teto R$ 7,62 bem abaixo de R$ 15,90; volume estagnado. Qualidade sem margem de segurança.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "baixo",
    "racional": "Defensiva sólida e cara; 5% até o preço cair ou o ganho de margem se confirmar."
   }
  },
  "BBDC3": {
   "lpa": 2.29,
   "lpaNormalizado": null,
   "vpa": 16.84,
   "dpa": 1.37,
   "roe5a": 0.128,
   "ke": 0.14,
   "gIni": 0.06,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 7,
   "magicaScore": 5,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "P/VP 0,81 e DCF R$ 16,84 > preço R$ 13,64, porém ROE 12m ~13,6% e turnaround incompleto; teto do motor R$ 13,47 praticamente no preço.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Reestruturação em curso e moat fraco: peso de 3% por prudência; sobe com ROE consistente > 15%."
   }
  },
  "VALE3": {
   "lpa": 6,
   "lpaNormalizado": null,
   "vpa": 44.04,
   "dpa": 4.05,
   "roe5a": 0.304,
   "ke": 0.15,
   "gIni": 0.02,
   "g": 0.03,
   "perfil": "ciclica",
   "margemExigida": 0.25,
   "magicaRank": 2,
   "magicaScore": 8,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "Cíclica: DCF R$ 40,16 e teto R$ 30,12 abaixo de R$ 57,25. LPA/VPA devem ser normalizados (NÃO CONFIRMADO); passivos Mariana/Brumadinho.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Minério é ciclo de commodity e há risco de governança; 3% e compra só em fundo de ciclo."
   }
  },
  "EGIE3": {
   "lpa": 2.78,
   "lpaNormalizado": null,
   "vpa": 15.08,
   "dpa": 1.01,
   "roe5a": 0.284,
   "ke": 0.13,
   "gIni": 0.04,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 8,
   "magicaScore": 4,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "Perene regulada/contratada, mas DCF R$ 24,81 ≈ preço R$ 25,79 (margem negativa de 4%) e Bazin R$ 16,83. Alavancagem crescente com projetos de transmissão.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 6,
    "risco": "baixo",
    "racional": "Concessões perenes e boa governança; 6%, entra com desconto de ~10-15% no DCF."
   }
  },
  "FLRY3": {
   "lpa": 1.43,
   "lpaNormalizado": null,
   "vpa": 10.02,
   "dpa": 0.4,
   "roe5a": 0.123,
   "ke": 0.14,
   "gIni": 0.07,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 12,
   "magicaScore": 3,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "DCF R$ 10,86 e Bazin R$ 6,67 muito abaixo de R$ 23,55; ROE ~10%, pressão das operadoras.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Bom negócio com retorno modesto; 3% até desalavancar e elevar o ROE."
   }
  },
  "PSSA3": {
   "lpa": 5.71,
   "lpaNormalizado": null,
   "vpa": 25.82,
   "dpa": 3,
   "roe5a": 0.173,
   "ke": 0.13,
   "gIni": 0.07,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 4,
   "magicaScore": 6,
   "cerrado15": null,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR PSSA3: DCF R$ 58,95 (margem 25%), Graham R$ 57,60, Bazin R$ 50,00 acima do preço R$ 43,90, P/L 7,7. Payout alto de seguradora asset-light não é dividend trap.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 7,
    "risco": "baixo",
    "racional": "Seguradora com marca forte e resultado financeiro favorecido por juros; teto 7% por risco de sinistralidade e corte de juros."
   }
  },
  "PETR4": {
   "lpa": 8,
   "lpaNormalizado": null,
   "vpa": 39.07,
   "dpa": 3.65,
   "roe5a": 0.297,
   "ke": 0.15,
   "gIni": 0,
   "g": 0.025,
   "perfil": "ciclica",
   "margemExigida": 0.25,
   "magicaRank": 1,
   "magicaScore": 9,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "Cíclica e política: DCF R$ 54,97 > preço R$ 41,81 (margem 24%) e teto R$ 41,23 ≈ preço. Dividendos dependem de Brent e política de capex; LPA a normalizar.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "alto",
    "racional": "Muito caixa hoje, governança incerta; peso 3% comprável perto do teto, sem bloqueio."
   }
  },
  "BBSE3": {
   "lpa": 4.74,
   "lpaNormalizado": null,
   "vpa": 6.94,
   "dpa": 4.65,
   "roe5a": 0.782,
   "ke": 0.14,
   "gIni": 0.03,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 3,
   "magicaScore": 7,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "DCF R$ 43,37 > R$ 36,65, teto R$ 36,86 colado ao preço; P/VP 5,3 normal para asset-light; Bazin R$ 77,50 infla por DPA com extraordinários (NÃO CONFIRMADO). Payout ~98% por modelo de negócio, não é trap.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "temporario",
    "racional": "Seguradora asset-light excelente; dependência do contrato de distribuição com o BB e controle estatal: 5%."
   }
  },
  "SAPR4": {
   "lpa": 0.34,
   "lpaNormalizado": null,
   "vpa": 8.18,
   "dpa": 0.11,
   "roe5a": 0.149,
   "ke": 0.15,
   "gIni": 0.03,
   "g": 0.03,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 11,
   "magicaScore": 4,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "DCF R$ 0,81 e Bazin R$ 1,83 abaixo de R$ 6,87; LPA 0,34 baixo e capex de universalização. Graham R$ 7,91 sugere valor patrimonial. NÃO CONFIRMADO se LPA é recorrente.",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Concessão perene; capex pesado reduz caixa agora e rende na frente. Não é Quarentena: 3%."
   }
  },
  "ALUP4": {
   "lpa": 1.04,
   "lpaNormalizado": null,
   "vpa": 9.81,
   "dpa": 0.33,
   "roe5a": 0.155,
   "ke": 0.14,
   "gIni": 0.04,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 9,
   "magicaScore": 3,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "porque": "DCF R$ 6,81 e teto R$ 5,45 abaixo de R$ 11,09; dívida alta indexada, fim do ciclo de construção. PN ALUP4 (nunca unit ALUP11).",
   "preco": null,
   "precoData": null,
   "fontes": "premissas.json e carteira_dados.json (motor, data-base 2026-12-03); NÃO CONFIRMADO em RI/CVM/B3 nesta rodada",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Transmissão com receita RAP previsível, mas alavancada: 3% até desalavancar."
   }
  }
 }
}
```

## FIM DO PARECER