# PARECER 03 — MESA AÇÕES: VALUATION & QUANT (rodada 03/12/2026)

**Escopo:** 15 ações (ticker da custódia). Somente leitura de `premissas.json`/motor; nada editado. Não li o parecer do card 02.

## Limitações (leia primeiro)
- **Fontes:** só imprensa financeira para o 3T26 (Seu Dinheiro, Forbes, Acionista, InvestNews, EuQueroInvestir, BPMoney). **Nenhum RI/CVM abriu.** LPA recorrente 12m, VPA (PL controladores) e DPA 12m **NÃO CONFIRMADOS em RI**; mantidos os valores da rodada de 01/12 (que já eram secundários).
- **Preços:** fechamento de **02/12/2026** (último pregão antes de 03/12), tabela "atualizadas no fechamento do último pregão" de dadosdemercado.com.br (página de 03/12 01:01; data inferida do cabeçalho, sem data por linha); PETR4 R$ 41,81 confere com Reuters/Investing de 02/12. Fonte secundária, não a B3 diretamente. **LPA/VPA/DPA:** nenhum RI/CVM abriu; os valores seguem NÃO CONFIRMADOS em fonte primária (revisão limitada ao 3T26 de imprensa).
- **Confirmado no 3T26 (imprensa, 07–10/11/2026):** Itaú lucro recorrente R$ 12,6 bi, ROE 23,6%; Bradesco R$ 7,1 bi, ROE 16,1%, inadimplência 4,6%, provisões +24%; Petrobras lucro R$ 39,7–39,8 bi (ajustado R$ 47,9 bi, −14% t/t), proventos R$ 15,3 bi = R$ 1,1873/ação (38% do lucro; valor abaixo do esperado); WEG lucro R$ 1,665 bi (+0,9% a/a, abaixo do consenso, margem EBITDA 21,6%); Engie lucro controladores R$ 656,8 mi (−3,5% a/a).
- **ALERTA BBAS3:** lucro do 3T26 caiu ~66% (fontes divergem: R$ 1,3 bi com ROE 2,8% × R$ 3,02 bi), inadimplência >90d de 6,08%, e o BB **restringiu dividendos**. O LPA 1,75 e o DPA 0,68 de `premissas.json` provavelmente estão **defasados/otimistas** → **NÃO CONFIRMADO**; recomendo ao CIO reduzir LPA/DPA assim que o RI confirmar. Sem Ambev, Cemig, Sanepar, Alupar, Vale, Klabin, Fleury, Porto, BBSE: **nada do 3T26 confirmado** (mantidos).
- **Magic Formula:** ranking é **estimativa** com `evebit`/`roic` de `premissas.json` (não confirmados); bancos/seguradoras ranqueados por ROE × P/VP (sem EV/EBIT, conforme regra).

## Valuation (reproduzi o motor: DCF FCFE, Ke/g/gIni abaixo; margem dinâmica × piso 20%)
| Ticker | Preço | LPA | VPA | DPA | ROE12m | DCF | Máx. (margem dinâm.) | Máx. (piso 20%) | Bazin | Graham | P/L | P/VP |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,20 | 0,14 (0,08 reportado) | 1,58 | 0,18 | 8,9% | 0,28 | 0,21 (25%) | 0,23 | 2,25 | 2,23 | 22,9 | 2,03 |
| CMIG4 | 11,23 | 1,30 | 10,73 | 0,88 | 12,1% | 7,81 | 6,25 (20%) | 6,25 | 14,67 | 17,72 | 8,6 | 1,05 |
| BBAS3 | 16,32 | 1,75* | 31,63 | 0,68* | 5,5% | 7,30 | 5,48 (25%) | 5,84 | 11,33 | 35,29 | 9,3 | 0,52 |
| WEGE3 | 48,63 | 1,49 | 4,75 | 0,76 | 31,4% | 17,28 | 15,55 (10%) | 13,82 | 12,67 | 12,62 | 32,6 | 10,24 |
| ITSA4 | 13,63 | 1,65 | 8,74 | 0,96 | 18,9% | 15,37 | 13,83 (10%) | 12,29 | 16,00 | 18,01 | 8,3 | 1,56 |
| ABEV3 | 15,90 | 1,00 | 5,87 | 0,60 | 17,0% | 9,15 | 7,77 (15%) | 7,32 | 10,00 | 11,49 | 15,9 | 2,71 |
| BBDC3 | 13,64 | 2,29 | 16,83 | 1,30 | 13,6% | 16,90 | 13,52 (20%) | 13,52 | 21,67 | 29,45 | 6,0 | 0,81 |
| VALE3 | 57,25 | 6,00 (norm. 7,00) | 43,87 | 4,05 | 13,7% | 40,30 | 30,23 (25%) | 32,24 | 50,63 | 76,96 | 9,5 | 1,30 |
| EGIE3 | 25,79 | 1,85 | 15,05 | 1,12 | 12,3% | 14,07 | 11,96 (15%) | 11,26 | 18,67 | 25,03 | 13,9 | 1,71 |
| FLRY3 | 23,55 | 1,43 | 10,00 | 0,70 | 14,3% | 11,36 | 9,09 (20%) | 9,09 | 11,67 | 17,94 | 16,5 | 2,36 |
| PSSA3 | 43,90 | 4,40 | 25,84 | 3,00 | 17,0% | 41,49 | 35,27 (15%) | 33,19 | 50,00 | 50,58 | 10,0 | 1,70 |
| PETR4 | 41,81 | 8,00 (norm.; reportado 10,89) | 39,16 | 3,62 | 20,4% | 55,48 | 41,61 (25%) | 44,38 | 45,25 | 83,96 | 5,2 | 1,07 |
| BBSE3 | 36,65 | 4,73 | 6,94 | 4,53 | 68,2% | 43,68 | 37,13 (15%) | 34,94 | 75,50 | 27,18 | 7,7 | 5,28 |
| SAPR4 | 6,87 | 0,97 | 8,21 | 0,11 | 11,8% | 7,23 | 5,79 (20%) | 5,79 | 1,83 | 13,39 | 7,1 | 0,84 |
| ALUP4 | 11,09 | 1,04 | 9,78 | 0,33 | 10,6% | 7,92 | 6,34 (20%) | 6,34 | 5,50 | 15,13 | 10,7 | 1,13 |

\* BBAS3: NÃO CONFIRMADO, provavelmente superestimado (ver alerta). Graham do BBSE3 e WEGE3 é distorcido (ROE extremo); Graham de bancos/estatais é inflado por VPA alto — usar só como referência.
Dados por ação do ticker da custódia (ON/PN), não unit. Nº de ações não confirmado em RI nesta rodada (Cemig ~2,86 bi, Petrobras ~12,9 bi: base de imprensa).

## Resumo por ação (postura de gestor)
- **KLBN4 — AGUARDAR.** ROE 12m 8,9% × 5a 28,9% (falso positivo do superciclo); payout >100% do LPA; ND/EBITDA ~3,3x; preço R$ 3,36 vs. máx. R$ 0,21–0,23. Gatilho: desalavancagem <2,5x e LPA normalizado > 0,25. Mantém Quarentena.
- **CMIG4 — AGUARDAR.** Preço 11,44 vs. máx. 6,25; Bazin 14,67 é teto, mas DCF não dá margem. Dividendos extras inflam DY; risco político. Gatilho ≤ R$ 6,25.
- **BBAS3 — AGUARDAR (e rever tese).** Lucro −66% no 3T26, inadimplência agro/ PF alta, dividendos restritos; P/VP 0,54 é armadilha de valor até o ROE voltar. Gatilho: ROE > 12% por 2 tri e payout retomado.
- **WEGE3 — AGUARDAR.** Qualidade máxima (moat forte, ROE 31%), mas P/L 33,6 e 3T26 abaixo do consenso. Máx. R$ 15,55 (margem 10%). Gatilho: queda de ~70% — na prática, só aportar se o crescimento justificar premissa maior; não forçar g/gIni.
- **ITSA4 — AGUARDAR (próxima do gatilho).** Itaú com ROE 23,6% confirmado; P/L 8,7, P/VP 1,63. Máx. R$ 13,83 (preço 13,63, já ~1,5% abaixo da margem dinâmica de 10%, mas acima do piso 20% da política (R$ 12,29)). Gatilho ≤ R$ 13,83.
- **ABEV3 — AGUARDAR.** P/L 16, P/VP 2,7, volume estagnado; máx. R$ 7,77. Dado 3T26 não confirmado.
- **BBDC3 — AGUARDAR (próxima do gatilho).** ROE 16,1% e lucro +14,6% confirmados, mas provisões +24% e inadimplência 4,6%; P/VP 0,86. Máx. R$ 13,52 (preço 13,64, ~1% acima). Gatilho ≤ R$ 13,52.
- **VALE3 — AGUARDAR.** Cíclica; máx. R$ 30,23 vs. R$ 57,25. Mariana/governança. Gatilho: queda forte do minério ou passivo encerrado.
- **EGIE3 — AGUARDAR.** Lucro −3,5% a/a no 3T26; P/VP 1,78, máx. R$ 11,96. Alavancagem sobe com transmissão. Gatilho ≤ R$ 12.
- **FLRY3 — AGUARDAR.** ROE 14% e sinergias Pardini em curso; máx. R$ 9,09 vs. 23,55.
- **PSSA3 — AGUARDAR.** Boa qualidade; preço 43,90 vs. máx. R$ 35,27 (~24% acima). LPA 4,40 conservador (recorrente 3T26×4; TTM reportado maior). Gatilho ≤ R$ 35,27.
- **PETR4 — COMPRAR (único candidato), com ressalvas fortes: "CHEGOU A HORA DE COMPRAR PETR4 PORQUE"** preço R$ 41,81: ~0,5% acima do máximo pela margem dinâmica de 25% (R$ 41,61), mas **abaixo** do piso de 20% da política (R$ 44,38) e do teto Bazin (R$ 45,25); LPA normalizado 8,00 (não os 10,89 reportados). Proventos 3T26 de R$ 1,19/ação, abaixo do esperado; lucro ajustado −14% t/t; risco político/ capex e corte de dividendo. Recomendo **aporte pequeno e escalonado**; gatilho de venda/revisão: payout < 30% ou intervenção em preços. Sujeito ao veto do Advogado do Diabo.
- **BBSE3 — AGUARDAR.** DY alto (12%), payout ~96%; P/VP 5,4 sem relevância; máx. R$ 37,13 (margem dinâmica 15%) vs. R$ 36,65 (abaixo), mas acima do piso 20% de R$ 34,94. Risco: contrato de distribuição com o BB (que está em crise). Gatilho ≤ R$ 37,00 com renovação do contrato confirmada; aportar só pequeno.
- **SAPR4 — AGUARDAR.** P/VP 0,84, mas DPA 0,11 (Bazin R$ 1,83 inútil — payout baixo por capex de universalização). Quarentena mantida; gatilho: privatização/ payout > 40%.
- **ALUP4 — AGUARDAR.** Preço 11,09 vs. máx. R$ 6,34; dívida alta; liquidez baixa (preferir unit, mas custódia é PN). Gatilho ≤ R$ 6,34.

## Regras setoriais
- **Bancos/seguradoras (BBAS3, BBDC3, ITSA4, PSSA3, BBSE3):** sem EV/EBIT nem DL/EBITDA. ROE rec.: ITUB 23,6%; BBDC 16,1%; BB 2,8% (instável). Basileia, PDD e payout **NÃO CONFIRMADOS em RI** (BB: inadimplência >90d 6,08%; Bradesco 4,6%).
- **Elétricas/saneamento (CMIG4, EGIE3, SAPR4, ALUP4):** DL/EBITDA, RAP, prazo de concessão e capex de manutenção **NÃO CONFIRMADOS nesta rodada**. Itens de risco: capex de universalização (SAPR4), alavancagem de projetos (EGIE3, ALUP4), concessões de usinas (CMIG4).

## Fórmula Mágica (estimativa; rank 1 = melhor)
PETR4 1, VALE3 2, BBSE3 3, ITSA4 4, PSSA3 5, CMIG4 6, BBDC3 7, EGIE3 8, SAPR4 9, ABEV3 10, FLRY3 11, ALUP4 12, WEGE3 13, BBAS3 14, KLBN4 15.

```json
{ "acoes": {
 "KLBN4": {"preco":3.20,"precoData":"2026-12-02","lpa":0.14,"lpaNormalizado":0.14,"vpa":1.58,"dpa":0.18,"roe5a":0.289,"ke":0.15,"gIni":0.04,"g":0.03,"perfil":"ciclica","margemExigida":0.25,"magicaRank":15,"magicaScore":1,"cerrado15":"100001111111101","recomendacao":"AGUARDAR","porque":"ROE 12m 8,9% x 5a 28,9%; payout>100%; ND/EBITDA ~3,3x; preco muito acima do maximo","fontes":"NAO CONFIRMADO em RI; valores da rodada 01/12 (secundarias)"},
 "CMIG4": {"preco":11.23,"precoData":"2026-12-02","lpa":1.30,"lpaNormalizado":null,"vpa":10.73,"dpa":0.88,"roe5a":0.209,"ke":0.15,"gIni":0.03,"g":0.03,"perfil":"perene","margemExigida":0.20,"magicaRank":6,"magicaScore":6,"cerrado15":"111111111000110","recomendacao":"AGUARDAR","porque":"DCF 7,81 -> maximo 6,25; risco politico; dividendos extras inflam DY","fontes":"NAO CONFIRMADO em RI (3T26 nao localizado)"},
 "BBAS3": {"preco":16.32,"precoData":"2026-12-02","lpa":1.75,"lpaNormalizado":null,"vpa":31.63,"dpa":0.68,"roe5a":0.169,"ke":0.15,"gIni":0.03,"g":0.03,"perfil":"perene","margemExigida":0.25,"magicaRank":14,"magicaScore":1,"cerrado15":"111011111110111","recomendacao":"AGUARDAR","porque":"Lucro 3T26 -66%, ROE 2,8%, inadimplencia 6,08%, dividendos restritos; LPA/DPA provavelmente defasados","fontes":"Imprensa (acionista.com.br, borainvestir) - fontes divergem R$1,3 bi x R$3,02 bi; NAO CONFIRMADO em RI"},
 "WEGE3": {"preco":48.63,"precoData":"2026-12-02","lpa":1.49,"lpaNormalizado":null,"vpa":4.75,"dpa":0.76,"roe5a":0.302,"ke":0.13,"gIni":0.09,"g":0.04,"perfil":"perene","margemExigida":0.10,"magicaRank":13,"magicaScore":2,"cerrado15":"111111011111111","recomendacao":"AGUARDAR","porque":"P/L 33,6; 3T26 abaixo do consenso (lucro 1,665 bi; margem EBITDA 21,6%)","fontes":"Imprensa 3T26 (bpmoney, rankia); LPA/VPA NAO CONFIRMADOS em RI"},
 "ITSA4": {"preco":13.63,"precoData":"2026-12-02","lpa":1.65,"lpaNormalizado":null,"vpa":8.74,"dpa":0.96,"roe5a":0.174,"ke":0.13,"gIni":0.06,"g":0.04,"perfil":"perene","margemExigida":0.10,"magicaRank":4,"magicaScore":7,"cerrado15":"111111111111111","recomendacao":"AGUARDAR","porque":"Itau ROE 23,6% no 3T26; preco ~3% acima do maximo 13,83","fontes":"Forbes/Seu Dinheiro 3T26 (Itau); dados da Itausa NAO CONFIRMADOS em RI"},
 "ABEV3": {"preco":15.90,"precoData":"2026-12-02","lpa":1.00,"lpaNormalizado":null,"vpa":5.87,"dpa":0.60,"roe5a":0.170,"ke":0.13,"gIni":0.04,"g":0.035,"perfil":"perene","margemExigida":0.15,"magicaRank":10,"magicaScore":4,"cerrado15":"111111011111111","recomendacao":"AGUARDAR","porque":"P/L 16, P/VP 2,7; volume estagnado; maximo 7,77","fontes":"NAO CONFIRMADO (3T26 nao localizado)"},
 "BBDC3": {"preco":13.64,"precoData":"2026-12-02","lpa":2.29,"lpaNormalizado":null,"vpa":16.83,"dpa":1.30,"roe5a":0.128,"ke":0.14,"gIni":0.06,"g":0.035,"perfil":"perene","margemExigida":0.20,"magicaRank":7,"magicaScore":5,"cerrado15":"011011111111111","recomendacao":"AGUARDAR","porque":"ROE 16,1% e lucro +14,6%, mas provisoes +24% e inadimplencia 4,6%; preco ~7% acima do maximo 13,52","fontes":"Imprensa 3T26 (acionista.com.br); NAO CONFIRMADO em RI"},
 "VALE3": {"preco":57.25,"precoData":"2026-12-02","lpa":6.00,"lpaNormalizado":7.00,"vpa":43.87,"dpa":4.05,"roe5a":0.304,"ke":0.15,"gIni":0.02,"g":0.03,"perfil":"ciclica","margemExigida":0.25,"magicaRank":2,"magicaScore":8,"cerrado15":"111000111111100","recomendacao":"AGUARDAR","porque":"Ciclica; preco 57,25 vs maximo ~30-32","fontes":"NAO CONFIRMADO em RI (3T26 nao localizado)"},
 "EGIE3": {"preco":25.79,"precoData":"2026-12-02","lpa":1.85,"lpaNormalizado":null,"vpa":15.05,"dpa":1.12,"roe5a":0.284,"ke":0.13,"gIni":0.04,"g":0.035,"perfil":"perene","margemExigida":0.15,"magicaRank":8,"magicaScore":4,"cerrado15":"110111111111111","recomendacao":"AGUARDAR","porque":"Lucro 3T26 -3,5% a/a; P/VP 1,78; maximo 11,96","fontes":"Imprensa 3T26 (EuQueroInvestir; artigo com dado misto - conferir RI)"},
 "FLRY3": {"preco":23.55,"precoData":"2026-12-02","lpa":1.43,"lpaNormalizado":null,"vpa":10.00,"dpa":0.70,"roe5a":0.123,"ke":0.14,"gIni":0.07,"g":0.04,"perfil":"perene","margemExigida":0.20,"magicaRank":11,"magicaScore":3,"cerrado15":"001111011111111","recomendacao":"AGUARDAR","porque":"ROE 14%; preco 23,96 vs maximo 9,09","fontes":"NAO CONFIRMADO (3T26 nao localizado)"},
 "PSSA3": {"preco":43.90,"precoData":"2026-12-02","lpa":4.40,"lpaNormalizado":null,"vpa":25.84,"dpa":3.00,"roe5a":0.173,"ke":0.13,"gIni":0.07,"g":0.04,"perfil":"perene","margemExigida":0.15,"magicaRank":5,"magicaScore":6,"cerrado15":"101111111111111","recomendacao":"AGUARDAR","porque":"Preco ~21% acima do maximo 35,27; LPA conservador","fontes":"NAO CONFIRMADO em RI"},
 "PETR4": {"preco":41.81,"precoData":"2026-12-02","lpa":8.00,"lpaNormalizado":8.00,"vpa":39.16,"dpa":3.62,"roe5a":0.297,"ke":0.15,"gIni":0.00,"g":0.025,"perfil":"ciclica","margemExigida":0.25,"magicaRank":1,"magicaScore":9,"cerrado15":"111000111110100","recomendacao":"COMPRAR","porque":"Preco 41,81 abaixo do piso 20% (44,38) e do Bazin 45,25; ~0,5% acima da margem dinamica 25% (41,61); aporte pequeno; risco politico e proventos 3T26 abaixo do esperado","fontes":"Imprensa 3T26 (seudinheiro, investnews, folhape): lucro 39,7 bi, ajustado 47,9 bi, proventos R$1,1873/acao; LPA/VPA NAO CONFIRMADOS em RI"},
 "BBSE3": {"preco":36.65,"precoData":"2026-12-02","lpa":4.73,"lpaNormalizado":null,"vpa":6.94,"dpa":4.53,"roe5a":0.782,"ke":0.14,"gIni":0.03,"g":0.035,"perfil":"perene","margemExigida":0.15,"magicaRank":3,"magicaScore":7,"cerrado15":"111111111110111","recomendacao":"AGUARDAR","porque":"Preco 36,65 abaixo do maximo dinamico 37,13 mas acima do piso 20% (34,94); risco do contrato com o BB em crise","fontes":"NAO CONFIRMADO em RI"},
 "SAPR4": {"preco":6.87,"precoData":"2026-12-02","lpa":0.97,"lpaNormalizado":null,"vpa":8.21,"dpa":0.11,"roe5a":0.149,"ke":0.15,"gIni":0.04,"g":0.035,"perfil":"perene","margemExigida":0.20,"magicaRank":9,"magicaScore":4,"cerrado15":"011111011110011","recomendacao":"AGUARDAR","porque":"DPA 0,11 (Bazin inutil); capex de universalizacao; Quarentena","fontes":"NAO CONFIRMADO em RI"},
 "ALUP4": {"preco":11.09,"precoData":"2026-12-02","lpa":1.04,"lpaNormalizado":null,"vpa":9.78,"dpa":0.33,"roe5a":0.155,"ke":0.14,"gIni":0.04,"g":0.035,"perfil":"perene","margemExigida":0.20,"magicaRank":12,"magicaScore":3,"cerrado15":"110111010111011","recomendacao":"AGUARDAR","porque":"Preco 11,10 vs maximo 6,34; divida alta","fontes":"NAO CONFIRMADO em RI"}
}}
```

## FIM DO PARECER
