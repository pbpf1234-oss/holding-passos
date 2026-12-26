# Parecer 03 — Mesa Ações: Valuation & Quant — Comitê do dia 25, rodada de 26/12/2026

**Escopo:** as 15 ações da custódia (ticker exato; KLBN4, SAPR4 e ALUP4, nunca units). Este parecer substitui o anterior.
**Isolamento:** li só os 10 pareceres dos especialistas de ações (bancos, seguros, elétricas, saneamento, petróleo, mineração, papel e celulose, indústria, consumo e saúde). Não li parecer de outra mesa. Nenhuma ordem de compra ou venda, nenhum valor de aporte: as metas de alocação são do dono.
**Contas:** DCF, Bazin, Graham e preço máximo foram recalculados por mim com a mesma fórmula do `valuation.ps1` (FCFE = LPA × (1 − g/ROE 12m), 10 anos + perpetuidade, arredondamento AwayFromZero). A réplica reproduz o motor atual: CMIG4 10,19, BBAS3 5,33, WEGE3 16,79, ABEV3 8,96, PSSA3 39,78, PETR4 54,31, BBSE3 41,44 e ALUP4 6,82.
**Nota de honestidade:** o que não tem fonte está marcado "NÃO CONFIRMADO". Onde o `aplicar_pareceres.ps1` não aceita nulo (ele converte nulo em zero), repeti o valor anterior da base e avisei.

## 1. Resumo para o CEO (5 linhas)
1. **Incorporei os valores confirmados dos especialistas:** KLBN4 (lucro do controlador R$ 69,4 mi), BBDC3 (LPA 2,46, DPA 1,449 e VPA pró-forma 17,76), PETR4 (DPA 3,89), VALE3 (VPA 45,79 e DPA 2,03), SAPR4 (LPA 1,21), EGIE3 (DPA 1,10), CMIG4 (DPA 0,98), ALUP4 (DPA 0,22) e BBSE3 (DPA 4,53).
2. **Discordo em 7 pontos** (seção 3). Os principais: PSSA3 fica em AGUARDAR (o Ancora disse COMPRAR), PETR4 fica em AGUARDAR por 0,8% de preço (o Abismo disse COMPRAR) e BBAS3 usa o piso do guidance (LPA 1,57).
3. **Compra pela régua:** só **ITSA4** (R$ 12,82 contra preço máximo de R$ 13,17) e **BBDC3** (R$ 13,07 contra R$ 14,62, gradual). As outras 13 são AGUARDAR com gatilho de preço.
4. **Nenhuma Quarentena.** BBAS3 é a mais perto da fronteira (CET1 10,80%, lucro antes do imposto negativo): teto 1%, com gatilhos escritos.
5. **Pedido de decisão ao CEO:** o motor não representa bem KLBN4 (DCF de R$ 0,02 com lucro quase zero), ITSA4 e SAPR4 (Bazin mínimo por payout baixo ou cortado) e ABEV3 (FCFE abaixo do caixa real). Explico na seção 6.

## 2. Correções dos especialistas: o que adotei
| Ativo | Campo | Base | Adotado | Fonte | Decisão |
|---|---|---|---|---|---|
| KLBN4 | LPA | 0,08 | **0,011** (R$ 69,4 mi ÷ 6.241,48 mi) | Release 3T26 Anexo 1 e 4T25 Anexo 1 (Eucalipto) | **Aceito.** O R$ 451,2 mi que eu usei antes era o lucro consolidado: tirei R$ 381,8 mi dos sócios das SPEs florestais. A imprensa chama os R$ 393,1 mi do 3T26 de "atribuído ao controlador", mas esse é o consolidado: a conta de 9M26 (R$ 282,7 mi consolidado) fecha com o Anexo 1 |
| KLBN4 | DPA | 0,12 (estimativa minha) | **0,00** | Investidor10 e Dados de Mercado | **Aceito.** Nenhum dividendo com data-com nos 12 meses. Os R$ 0,1824 pagos em 2026 foram declarados em 15/12/2025. Retiro a estimativa de 0,12 |
| BBDC3 | LPA | 2,29 | **2,46** | Release gerencial 3T26 | **Aceito** (o 2,29 era de março) |
| BBDC3 | DPA | 1,18 | **1,449** | Status Invest + aviso aos acionistas | **Aceito, com ressalva:** R$ 0,3327 é complementar com data-com em 28/12/2026 (declarado, ainda não ocorrido) e a fonte é imprensa |
| BBDC3 | VPA | 16,83 | **17,76** (pró-forma) | Release 3T26 | **Aceito.** O 16,86 do release divide o PL anterior ao aumento de R$ 10 bi pelas ações posteriores ao aumento: o pró-forma é o consistente |
| PETR4 | DPA | 3,68 | **3,89** | Status Invest (secundária) | **Aceito.** Sem o extraordinário de R$ 1,2104. Comunicados da CVM não abertos |
| VALE3 | VPA | 43,87 | **45,79** | 6-K 3T26 (US$ 8,84 × 5,18) | **Aceito.** Ações: 4.256 mi (a base tinha 4.439 mi) |
| VALE3 | DPA | 1,93 | **2,03** | Yahoo/B3, ex 12/08/2026 | **Aceito** |
| SAPR4 | LPA | 1,05 | **1,21** (ajustado) | Releases 3T26 e 4T25 | **Aceito com desconto de confiança** (seção 3, item 6) |
| EGIE3 | DPA | 0,94 | **1,10** | BTG Content e Investidor10 (secundárias) | **Aceito.** Falta o RAD para o intercalar de R$ 0,5442 |
| CMIG4 | DPA | 0,76 | **0,98** | RI Cemig, tabela de proventos | **Aceito.** Quase tudo é pago em 2027 |
| ALUP4 | DPA | 0,33 | **0,22** | RI Alupar | **Aceito.** Tirei o adicional de R$ 0,11 de dez/2025 (arbitragem da TNE, não recorrente) |
| BBSE3 | DPA | 4,64 | **4,53** | RI BB Seguridade | **Aceito** (2,549965 + 1,983285 = 4,5333) |
| ITSA4 | DPA | 0,34 | **0,351** | RI Itaúsa | **Aceito.** O R$ 1,10 inclui o extraordinário de R$ 0,775364 (dez/2025) |
| ITSA4 | LPA | 1,69 (contábil) | **1,63** (recorrente) | Itaúsa 4T25 R$ 4.448 mi + 9M26 R$ 13.859 mi ÷ 11.207 mi | **Meu cálculo** (o Basalto derivou 1,62 sem o 4T25 recorrente) |
| WEGE3 | DPA | 0,40 | **1,2121** | RI WEG | **Escolha da mesa** (seção 3, item 4) |
| FLRY3 | LPA / VPA | 1,43 / 10,00 | **1,44 / 10,07** | Release 3T26 | **Aceito** (contagem de ações, imaterial) |
| ABEV3 | FCF recorrente | FCFE 0,81 | **mantido no motor** | 6-K 3T26 e 4T25 (Lupulo) | **Parcial:** só como sensibilidade (seção 6) |

## 3. Onde discordo dos especialistas (e por quê)
1. **PSSA3 (Ancora: COMPRAR dose pequena até R$ 42,00).** Discordo. O DCF do motor é R$ 39,78 e o preço máximo (margem 15%) é R$ 33,81. Os R$ 42,00 vêm de P/L 9,5 sobre o LPA, que é julgamento de múltiplo e fica acima do valor justo. O preço de R$ 40,41 está 20% acima do máximo. **AGUARDAR.**
2. **PETR4 (Abismo: COMPRAR dose pequena até R$ 42,00).** Concordo com a dose de 2% e com a qualidade, discordo do momento. O preço máximo do motor (LPA normalizado 7,91, margem 25%) é R$ 40,73 contra R$ 41,04: 0,8% de diferença, que é ruído de cotação. Pela régua da casa a compra exige preço no teto e nota ≥ 7 (a nota é 5,9). Se cair 1%, vira compra pequena. Também uso o LPA normalizado de 7,91 e não os R$ 10,89 reportados, que embutem Brent de US$ 90 contra US$ 70–74 do plano da própria Petrobras.
3. **BBAS3 (base 1,57; Basalto sugere trocar o rótulo; 12m ≈ 2,50; guidance 2026 R$ 1,57–1,92).** Fico no **piso 1,57**. O guidance implícito do 4T26 vem com custo do crédito acima do 3T26, o que aponta a metade de baixo da faixa. Se o lucro voltar ao 12m (LPA 2,50), o DCF seria R$ 13,31 e o máximo R$ 10,65, e registro isso como cenário, não como base. O preço máximo de R$ 12,60 do Basalto (P/VP 0,40) é julgamento de múltiplo; o motor dá R$ 4,26.
4. **WEGE3 (DPA 0,3993 dos JCPs de 2026 ou 1,2121 de 2025 sem extraordinário).** Escolho **1,2121**. O extraordinário de R$ 1,2385 foi antecipação de dividendos de dez/2025 (pagos em 2026–2028), então o JCP de 2026 é de um ano distorcido. Não muda o preço máximo (o DCF de R$ 14,27 é o menor), mas muda o DY (de 0,8% para 2,6%) e o Bazin (de R$ 6,66 para R$ 20,20).
5. **FLRY3 (Pulso: preço máximo R$ 17,30 por P/L 12).** Mantenho o do motor: **R$ 8,76** (DCF R$ 10,95 com margem de 20%). Registro as duas leituras, e a decisão sobre usar múltiplo fica com o CEO e o 06.
6. **SAPR4 (LPA ajustado 1,21).** Aceito, mas com menos confiança que o Nascente: a Sanepar mudou o critério do lucro ajustado entre os releases (9M25 em R$ 1.017,6 mi no 3T26 contra R$ 1.102,3 mi implícito no 4T25) e o precatório de ~R$ 4 bi foi para a tarifa, o que reduz o lucro futuro. Com o LPA ajustado o DCF passa a R$ 8,27 e o máximo a R$ 6,62, que fica acima do preço de R$ 6,56. Por isso a minha conclusão é AGUARDAR com preço máximo humano de **R$ 6,00** (o do especialista): o número do motor é generoso demais.
7. **ALUP4 (LPA entre 0,70 e 1,19).** Não escolho: **mantenho 1,04** da base e marco NÃO CONFIRMADO. O preço máximo do Faisca (R$ 7,00, por valor patrimonial) não é do motor: o DCF dá R$ 5,46.

## 4. Valuation das 15 ações (motor da casa, 26/12/2026)
Margem exigida = leitura de moat da mesa 03: 10–15% moat forte com qualidade, 20% sem moat claro, 25% cíclica. O motor aplica a margem do card 02; a minha coincide com a que ele usa hoje.

| Ticker | Preço | LPA | VPA | DPA | ROE 12m | P/L | P/VP | DY | DCF | Margem | **Preço máx. (DCF)** | Bazin | Graham | **Teto do motor** | Recomendação |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 2,81 | 0,011 | 1,58 | 0,00 | 0,7% | 255,5 | 1,78 | 0,0% | 0,02 | 25% | 0,02 | 0,00 | 0,63 | 0,00 | AGUARDAR |
| CMIG4 | 10,87 | 1,41 | 10,73 | 0,98 | 13,1% | 7,7 | 1,01 | 9,0% | 10,19 | 20% | 8,15 | 16,33 | 18,45 | 8,15 | AGUARDAR |
| BBAS3 | 14,44 | 1,57 | 31,63 | 0,40 | 5,0% | 9,2 | 0,46 | 2,8% | 5,33 | 20% | 4,26 | 6,67 | 33,43 | 4,26 | AGUARDAR |
| WEGE3 | 47,09 | 1,49 | 4,75 | 1,21 | 31,4% | 31,6 | 9,91 | 2,6% | 16,79 | 15% | 14,27 | 20,20 | 12,62 | 14,27 | AGUARDAR |
| ITSA4 | 12,82 | 1,63 | 8,74 | 0,35 | 18,6% | 7,9 | 1,47 | 2,7% | 15,49 | 15% | 13,17 | 5,85 | 17,90 | 5,85 | **COMPRAR** |
| ABEV3 | 14,99 | 1,02 | 5,87 | 0,53 | 17,4% | 14,7 | 2,55 | 3,5% | 8,96 | 15% | 7,62 | 8,83 | 11,61 | 7,62 | AGUARDAR |
| BBDC3 | 13,07 | 2,46 | 17,76 | 1,45 | 13,9% | 5,3 | 0,74 | 11,1% | 18,27 | 20% | 14,62 | 24,15 | 31,35 | 14,62 | **COMPRAR** (gradual) |
| VALE3 | 55,10 | 6,13* | 45,79 | 2,03 | 13,4% | 9,0 | 1,20 | 3,7% | 40,88 | 25% | 30,66 | 25,37 | 79,47 | 25,37 | AGUARDAR |
| EGIE3 | 26,19 | 2,07 | 15,05 | 1,10 | 13,8% | 12,7 | 1,74 | 4,2% | 15,24 | 20% | 12,19 | 18,33 | 26,48 | 12,19 | AGUARDAR |
| FLRY3 | 21,87 | 1,44 | 10,07 | 0,72 | 14,3% | 15,2 | 2,17 | 3,3% | 10,95 | 20% | 8,76 | 12,02 | 18,06 | 8,76 | AGUARDAR |
| PSSA3 | 40,41 | 4,41 | 25,84 | 3,00 | 17,1% | 9,2 | 1,56 | 7,4% | 39,78 | 15% | 33,81 | 50,00 | 50,64 | 33,81 | AGUARDAR |
| PETR4 | 41,04 | 7,91* | 39,16 | 3,89 | 20,2% | 5,2 | 1,05 | 9,5% | 54,31 | 25% | 40,73 | 48,63 | 83,48 | 40,73 | AGUARDAR |
| BBSE3 | 36,26 | 4,73 | 6,94 | 4,53 | 68,2% | 7,7 | 5,22 | 12,5% | 41,44 | 15% | 35,22 | 75,50 | 27,18 | 35,22 | AGUARDAR |
| SAPR4 | 6,56 | 1,21 | 8,21 | 0,09 | 14,7% | 5,4 | 0,80 | 1,4% | 8,27 | 20% | 6,62 | 1,49 | 14,95 | 1,49 | AGUARDAR |
| ALUP4 | 10,51 | 1,04 | 9,78 | 0,22 | 10,6% | 10,1 | 1,07 | 2,1% | 6,82 | 20% | 5,46 | 3,67 | 15,13 | 3,67 | AGUARDAR |

\* Cíclicas: o motor usa o menor entre o LPA reportado e o normalizado. VALE3: recorrente 7,29 (estimativa de conversão, não é número de balanço) e normalizado 6,13 (3T26 anualizado). PETR4: reportado 10,89 e normalizado 7,91. KLBN4: 0,011 contra 0,22 (2025); fica o menor.
Preços: BBAS3, BBDC3, ITSA4, PETR4 e SAPR4 de 26/12/2026; PSSA3 de 25/12/2026; as demais de 23/12/2026 (último pregão confirmado). Piso de 20%: com o piso, WEGE3, ITSA4, ABEV3, PSSA3 e BBSE3 teriam preço máximo menor (WEGE3 R$ 13,43; ITSA4 R$ 12,39; ABEV3 R$ 7,17; PSSA3 R$ 31,82; BBSE3 R$ 33,15); a minha leitura de moat ainda sustenta a margem dinâmica.

## 5. Fórmula Mágica (ranking entre as 15)
Método: ranking por rendimento do lucro (1 ÷ EV/EBIT) e por retorno sobre o capital (ROIC), com os dois rankings somados. **Bancos e seguradoras (BBAS3, BBDC3, ITSA4, PSSA3, BBSE3) não têm EV/EBIT nem ROIC:** usei como substitutos o rendimento do lucro (1 ÷ P/L) e o ROE 12m, e marquei isso. Fonte: Fundamentus de 23/12/2026 para EV/EBIT e ROIC; LPA e preços desta tabela para os financeiros. `magicaScore` = round(10 × (15 − rank) ÷ 14).

| Rank | Ticker | Rend. lucro | Retorno | Score |
|---|---|---|---|---|
| 1 | PETR4 | 31,6% (EV/EBIT 3,2) | ROIC 21,4% | 10 |
| 2 | BBSE3 | 13,0% (1÷P/L) | ROE 68,2% | 9 |
| 3 | VALE3 | 21,0% (EV/EBIT 4,8) | ROIC 16,5% | 9 |
| 4 | BBDC3 | 18,9% (1÷P/L) | ROE 13,9% | 8 |
| 5 | SAPR4 | 20,8% (EV/EBIT 4,8) | ROIC 11,7% | 7 |
| 6 | ITSA4 | 12,7% (1÷P/L) | ROE 18,6% | 6 |
| 7 | ABEV3 | 9,7% (EV/EBIT 10,3) | ROIC 20,7% | 6 |
| 8 | PSSA3 | 10,9% (1÷P/L) | ROE 17,1% | 5 |
| 9 | WEGE3 | 4,3% (EV/EBIT 23,1) | ROIC 23,5% | 4 |
| 10 | ALUP4 | 14,4% (EV/EBIT 6,9) | ROIC 9,6% | 4 |
| 11 | CMIG4 | 13,4% (EV/EBIT 7,5) | ROIC 10,4% | 3 |
| 12 | FLRY3 | 9,4% (EV/EBIT 10,6) | ROIC 13,4% | 2 |
| 13 | BBAS3 | 10,9% (1÷P/L) | ROE 5,0% | 1 |
| 14 | EGIE3 | 9,5% (EV/EBIT 10,5) | ROIC 10,6% | 1 |
| 15 | KLBN4 | 5,4% (EV/EBIT 18,5) | ROIC 4,6% | 0 |

Limite do método: misturar EV/EBIT (empresas) com P/L (financeiras) é aproximação. O ROIC do Fundamentus (WEGE3 23,5%; PETR4 21,4%) difere do da empresa (WEGE3 33,2%; PETR4 11,7% no Status Invest).

## 6. Onde o motor da casa não representa bem o ativo (decisão do CEO)
Não alterei motor nem scripts. Só aponto, para o CEO e o 06 decidirem:
1. **KLBN4:** com LPA de R$ 0,011 o ROE 12m é 0,7% e o motor só aceita `gIni` e `g` abaixo disso; por isso gravei 0,005. O DCF vira R$ 0,02 e o teto vira R$ 0,00, o que é uma "guilhotina" a evitar. Referências manuais, não do motor: DCF com o LPA de 2025 (0,22) = R$ 1,52 (R$ 1,14 com 25% de margem); EV/EBITDA de 6x (Eucalipto) = R$ 2,13. **Aviso:** `lpaNormalizado` 0,22 vem de um único ano (2025); o motor ignora por pegar o menor.
2. **ITSA4:** o Bazin de R$ 5,85 (DPA 0,351 ÷ 6%) é o teto do app, mas a Itaúsa paga só 22% do lucro por escolha. O DCF dá R$ 13,17. O Bazin aqui não mede o valor de uma holding que retém capital.
3. **SAPR4:** o Bazin de R$ 1,49 usa o DPA de um semestre cortado. Com payout normal de 30% o preço máximo é R$ 6,00.
4. **ABEV3:** o FCFE do motor (R$ 0,81) é metade do caixa real. Sensibilidade (escalando o fluxo, conta minha): FCF de R$ 1,08 dá DCF de ~R$ 11,95 e preço máximo de ~R$ 10,16 com margem de 15%; R$ 1,34 dá DCF de ~R$ 14,82. **Reservas minhas:** o FCF acima do lucro (131% no caso conservador) só se sustenta enquanto a amortização contábil e o capex baixo durarem; um ano de capex baixo não prova um novo nível. Por isso não adotei o FCF no motor: a margem de 15% sobre ele ficaria perto do que o Lupulo chama de R$ 10,00.
5. **PETR4:** o `lpaNormalizado` de 7,91 é a média de 2024–25 da base, não recalculei a série.

## 7. Regras setoriais aplicadas
- **Bancos e seguradoras (BBAS3, BBDC3, ITSA4, PSSA3, BBSE3):** sem EV/EBIT e sem Dívida Líquida/EBITDA. Usei ROE recorrente, P/VP, Basileia/CET1, inadimplência e payout.
  - **BBAS3:** ROE 3T26 de 2,8%; CET1 10,80% e Basileia 13,45%; inadimplência 90d 6,08% (agro 6,92%); cobertura 137,8%; payout 25%.
  - **BBDC3:** ROAE 15,6%; capital principal 12,1% e Basileia 16,0% (via Genial); inadimplência 4,6%; cobertura 142,6%; payout líquido ~48%.
  - **ITSA4:** ROE recorrente 21,1%; dívida de holding R$ 901 mi (0,5% do NAV); payout 22%.
  - **PSSA3:** ROAE 17,6%; saúde com sinistralidade de 82%; JCP trimestral.
  - **BBSE3:** ROE 68%; payout ~100% é o modelo asset-light, **não é dividend trap**; contrato com o BB até 2033.
- **Elétricas e saneamento (CMIG4, EGIE3, SAPR4, ALUP4):** Dívida Líquida/EBITDA, RAP, concessão e capex.
  - **CMIG4:** 2,43x; 83% da dívida vence a partir de 2029; capex 9M26 R$ 5,1 bi; Emborcação e Nova Ponte prorrogadas até 2057 no regime de cotas.
  - **EGIE3:** 3,1x (R$ 25.286 mi); RAP de transmissão R$ 969,3 mi; curtailment 26%.
  - **SAPR4:** 0,76x; reajuste de 2,4993% em 2026; BRR da 3ª RTP e passivo regulatório em aberto.
  - **ALUP4:** 3,2x regulatório; margem regulatória de 78,9%; TPC (2030) e Chile (2031) ainda sem RAP.

## 8. Postura de gestor (uma linha por ação; a versão completa está no json)
- **CHEGOU A HORA DE COMPRAR ITSA4 PORQUE** é o Itaú com ~19% de desconto de holding, dívida de 0,5% do NAV e o fim do PIS/Cofins sobre JCP em janeiro. Gatilho: comprar até R$ 13,17.
- **CHEGOU A HORA DE COMPRAR BBDC3 PORQUE** negocia a 0,74x o patrimônio pró-forma e 5,3x o lucro, com ~11% de JCP e capital recomposto. Compra gradual. Gatilho: até R$ 14,62; suspender se NPL 90d ≥ 5,0%.
- **AGUARDAR PETR4 PORQUE** o preço está 0,8% acima do teto do motor (R$ 40,73). Gatilho: R$ 40,73.
- **AGUARDAR BBSE3 PORQUE** está 3% acima do máximo (R$ 35,22) e os prêmios caem 19%, o que aparece no lucro de 2027. Gatilho: R$ 35,22 ou o dividendo do 2S26 (15/02/2027).
- **AGUARDAR PSSA3 PORQUE** está 20% acima do máximo (R$ 33,81) com o lucro recorrente em queda. Gatilho: R$ 33,81 ou o 4T26 (04/02/2027).
- **AGUARDAR CMIG4 PORQUE** o dividendo é bancado em parte por dívida e o preço está 33% acima do máximo (R$ 8,15).
- **AGUARDAR EGIE3 PORQUE** o preço paga uma recontratação que ainda não aparece e a dívida está em 3,1x. Gatilho: ~R$ 12–13.
- **AGUARDAR ABEV3 PORQUE** o preço de R$ 14,99 já paga o caixa recorrente. Gatilho: R$ 7,62 pelo motor (~R$ 10 se o CEO aprovar o FCF de R$ 1,08).
- **AGUARDAR WEGE3 PORQUE** o melhor negócio da lista está a 3,3x o preço máximo (R$ 14,27). Gatilho: P/L abaixo de 22x (~R$ 33) ou margem EBITDA de 22%.
- **AGUARDAR FLRY3 PORQUE** a virada do Pardini já está no preço. Gatilho: R$ 8,76 (motor) ou R$ 17,30 (leitura de múltiplo).
- **AGUARDAR VALE3 PORQUE** o dividendo encolheu e a dívida expandida (US$ 16,4 bi) está acima da linha de US$ 15 bi. Gatilho: ~R$ 25 pelo motor.
- **AGUARDAR SAPR4 PORQUE** o JCP foi cortado e o precatório foi para a tarifa. Gatilho: R$ 6,00.
- **AGUARDAR ALUP4 PORQUE** o dividendo recorrente de 2% não paga a dívida de 3,2x. Gatilho: R$ 5,46.
- **AGUARDAR BBAS3 PORQUE** o lucro existe por um crédito de imposto e o capital caiu a 10,80%. Gatilho: 4T26 com agro melhorando e CET1 > 11%; Quarentena com capitalização pelo Tesouro ou CET1 < 10,5%.
- **AGUARDAR KLBN4 PORQUE** o lucro que sobra ao acionista é R$ 69,4 mi e a caldeira segue parada. Gatilho: até R$ 2,13 com a caldeira resolvida.

## 9. Teto de exposição (consenso do ponto de vista do valuation)
KLBN4 2% · CMIG4 4% · BBAS3 1% (a base tinha 2%) · WEGE3 5% · ITSA4 8% · ABEV3 5% · BBDC3 4% · VALE3 3% · EGIE3 5% · FLRY3 3% · PSSA3 5% · PETR4 2% · BBSE3 5% · SAPR4 3% · ALUP4 2,5%. Setor Bancos: ITSA4 8 + BBDC3 4 + BBAS3 1 = 13%, dentro do teto de 15%. Papel e Celulose: KLBN4 já pesa 14,5% do patrimônio do dono, acima do teto de 10% por ativo: o Comitê não manda vender (a regra é só por perda de fundamento) e não deve receber aporte novo.

## 10. O que NÃO foi confirmado
- **Releases em PDF não abertos por mim:** BB, Itaúsa, Bradesco (capital via Genial) e Klabin. Usei a leitura dos especialistas.
- **ROE médio de 5 anos (`roe5a`):** nenhum foi reconferido. Repeti os valores da base, que são "NÃO CONFIRMADO". Dois sinais de alerta: BBAS3 e ITSA4 têm o mesmo valor (0,183), e KLBN4 (0,289) e EGIE3 (0,302) parecem altos.
- **Datas:** o fechamento de 24 e 25/12 não foi confirmado; BBDC3 inclui um complementar com data-com em 28/12.
- **Vale:** LPA recorrente 7,29 é conversão cambial sobre números em dólar.
- **Pendentes de agenda:** 4T25/4T26 do BB (fev/2027), dividendo do 2S26 da BBSE3 (15/02/2027), 4T26 da Porto (04/02/2027), da WEG (17/02/2027) e da Ambev (18/02/2027).
- **Cerrado (15 dígitos):** não opino; é do card 02, por isso `cerrado15` vai nulo.

```json
{
 "acoes": {
  "KLBN4": {
   "lpa": 0.011,
   "lpaNormalizado": 0.22,
   "vpa": 1.58,
   "dpa": 0.0,
   "roe5a": 0.289,
   "ke": 0.15,
   "gIni": 0.005,
   "g": 0.005,
   "perfil": "ciclica",
   "margemExigida": 0.25,
   "magicaRank": 15,
   "magicaScore": 0,
   "evebit": 18.48,
   "roic": 4.57,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 2.81,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR KLBN4 PORQUE o lucro que sobra ao acionista nos 12 meses ate 30/09/2026 e R$ 69,4 mi (LPA 0,011; o R$ 451,2 mi que eu usei antes era o consolidado, com R$ 381,8 mi de socios das SPEs florestais), o caixa livre ajustado e R$ 40 mi, a alavancagem e 3,3x e a caldeira de Otacilio Costa segue parada sem prazo nem seguro confirmados. Nao e Quarentena: caixa de R$ 9,5 bi, divida de 82 meses, Fitch BB+ positiva. O DCF do motor fica degenerado (R$ 0,02) porque o lucro do acionista e quase zero: referencia manual = DCF com LPA de 2025 (0,22) R$ 1,52, com margem de 25% R$ 1,14; EV/EBITDA 6x (Eucalipto) R$ 2,13. Gatilho: preco ate R$ 2,13 E caldeira resolvida (prazo, custo, seguro) E guidance 2027 com custo caixa ate R$ 3,6 mil/t.",
   "fontes": "Release 3T26 Klabin Anexo 1 e 2 (lido pelo especialista Eucalipto, 26/12/2026: lucro controlador 12m R$ 69,4 mi = 451,2 consolidado - 381,8 minoritarios; PL controlador R$ 9.882,8 mi; EBITDA aj. 12m R$ 7.318 mi; div. liquida R$ 23.977 mi 3,3x; FCL aj. R$ 40 mi); release 4T25 Anexo 1 (lucro controlador 2025 R$ 1.403,1 mi => LPA 0,22); acoes 6.241,48 mi (Fundamentus 23/12/2026); preco Yahoo KLBN4.SA 23/12/2026; DPA: nenhum com data-com nos 12m (0,1824 pago em 2026 foi declarado em 15/12/2025); EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: imprensa chama os R$ 393,1 mi do 3T26 de lucro atribuido a controladores (e o consolidado); contagem de acoes no RAD; lucro recorrente sem ativo biologico; caldeira (prazo, custo, seguro); roe5a 0,289 da base nao reconferido (2025 ~14%, 2026 ~0%).",
   "consenso": {
    "tetoExposicaoPct": 2,
    "risco": "temporario",
    "racional": "Klabin tem florestas proprias, caixa de R$ 9,5 bi e divida alongada (82 meses), mas hoje o lucro que chega ao acionista e quase zero, o caixa livre e R$ 40 mi, a alavancagem e 3,3x e a caldeira esta parada: 2% por prudencia, sem zerar e sem vender. Sobe para 4% com caldeira resolvida, alavancagem abaixo de 3,0x com caixa livre positivo e lucro do controlador acima de R$ 300 mi por trimestre."
   }
  },
  "CMIG4": {
   "lpa": 1.41,
   "lpaNormalizado": null,
   "vpa": 10.73,
   "dpa": 0.98,
   "roe5a": 0.22,
   "ke": 0.14,
   "gIni": 0.03,
   "g": 0.03,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 11,
   "magicaScore": 3,
   "evebit": 7.45,
   "roic": 10.38,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 10.87,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR CMIG4 PORQUE e boa e barata por book (P/VP 1,01; DY bruto 9,0% com DPA 0,98), mas o dividendo esta sendo bancado em parte por divida em alta (+17% no ano, 2,43x) com capex de R$ 5,1 bi, as usinas Emborcacao e Nova Ponte foram prorrogadas para o regime de cotas (mais seguro, nao mais lucrativo), o 4T26 leva o acordo de R$ 329,5 mi com Minas Gerais e o controlador e politico. DCF R$ 10,19 e preco maximo R$ 8,15 (margem 20%) contra R$ 10,87. Gatilho: preco ate R$ 8,15, ou Div.Liq./Ebitda ate 2,2x com Ebitda ajustado do 4T26 acima de R$ 1,9 bi.",
   "fontes": "Release 3T26 Cemig (lucro ajustado R$ 922,8 mi; div. liquida R$ 19.706,3 mi 2,43x); releases 4T25 e 2T26; RI Cemig proventos: DPA 0,98 bruto = 0,2300+0,2364+0,2204+0,0699+0,2272 (data-com 27/12/2025 a 22/12/2026, pagos em 2027); LPA 1,41 = recorrente 12m R$ 4.041 mi / 2.861,8 mi acoes; preco BTG Content 23/12/2026; EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: VPA 10,73 em fonte primaria (PL de controladores); lucro 1T26 (imprensa); texto do fato relevante das usinas e natureza contabil dos R$ 329,5 mi; roe5a 0,22 da base.",
   "consenso": {
    "tetoExposicaoPct": 4,
    "risco": "temporario",
    "racional": "Eletrica rentavel e boa pagadora (P/VP 1,01, 59% do Ebitda em distribuicao regulada), mas a divida subiu 17% no ano, o dividendo gordo e pago em 2027, o 4T26 leva R$ 329,5 mi para Minas e o controlador e politico: 4%, e cai para 3% se a alavancagem passar de 2,6x."
   }
  },
  "BBAS3": {
   "lpa": 1.57,
   "lpaNormalizado": null,
   "vpa": 31.63,
   "dpa": 0.4,
   "roe5a": 0.183,
   "ke": 0.15,
   "gIni": 0.03,
   "g": 0.03,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 13,
   "magicaScore": 1,
   "evebit": null,
   "roic": null,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 14.44,
   "precoData": "2026-12-26",
   "porque": "AGUARDAR BBAS3 PORQUE o P/VP de 0,46 e consequencia de fatos duros, nao margem de seguranca: lucro antes do imposto do 3T26 de -R$ 832 mi (o lucro de R$ 1,27 bi existe por um credito de imposto), CET1 de 10,80% (abaixo da referencia de 11%), pontualizacao do agro em 66% em outubro, custo do credito do 4T26 acima do 3T26 e payout no minimo de 25% tambem em 2027. LPA 1,57 = piso do guidance 2026 (R$ 9 bi): com custo do credito subindo no 4T26, a metade de baixo da faixa e a leitura prudente (meio R$ 10 bi = 1,75; 12m ajustado = 2,50). DCF R$ 5,33 e preco maximo R$ 4,26 (ROE 5,0%); se o lucro voltar ao 12m (LPA 2,50) o DCF seria R$ 13,31 e o maximo R$ 10,65. Gatilho: 4T26 (fev/2027) com New NPL do agro em queda e CET1 acima de 11% sem capitalizacao. Vira Quarentena: capitalizacao pelo Tesouro, CET1 abaixo de 10,5% ou lucro antes do imposto negativo de novo.",
   "fontes": "Genial Analisa BBAS3 3T26 (11/11/2026) sobre Analise do Desempenho BB: guidance 2026 R$ 9-11 bi, CET1 10,80%, Basileia 13,45%, NPL 90d 6,08%, cobertura 137,8%, payout 25%; Status Invest 26/12/2026 (preco 14,44; DPA 12m 0,5727 realizado, 2026E 0,39-0,48 => 0,40 = 25% x 1,57); acoes 5,73 bi; Times Brasil/Brapi/Quartr 11/11/2026. NAO CONFIRMADO: release do RI em PDF (capital e NPL via Genial); 4T25 R$ 5,7 bi; PL dos controladores (VPA 31,63 x 32,48 x 33,18); roe5a 0,183 da base (identico ao da ITSA4); minimo regulatorio de CET1; causa da queda de dezembro.",
   "consenso": {
    "tetoExposicaoPct": 1,
    "risco": "alto",
    "racional": "Banco barato por motivo real: o lucro depende de credito de imposto, o capital principal esta em 10,8% e o agro ainda forma inadimplencia; mas segue lucrativo, capitalizado acima do minimo regulatorio e nao ha insolvencia: 1% (a base tinha 2%), sem venda por rebalanceamento. Sobe a 2% com o 4T26 mostrando agro melhorando e CET1 acima de 11%. Vira Quarentena so com capitalizacao pelo Tesouro ou CET1 abaixo de 10,5%."
   }
  },
  "WEGE3": {
   "lpa": 1.49,
   "lpaNormalizado": null,
   "vpa": 4.75,
   "dpa": 1.2121,
   "roe5a": 0.312,
   "ke": 0.13,
   "gIni": 0.07,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 9,
   "magicaScore": 4,
   "evebit": 23.12,
   "roic": 23.45,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 47.09,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR WEGE3 PORQUE e o melhor negocio da lista (ROE 31,4%, caixa liquido de R$ 2,6 bi, 62,5% da receita no exterior, ROIC 33,2% pelo metodo da WEG) mas colhe o ciclo de data centers e redes um passo atras dos pares (receita +5,7% contra +14% a +21%; margem EBITDA 21,6%, -0,6 p.p.) e o preco (P/L 31,6; P/VP 9,9) e 3,3x o preco maximo do motor: DCF R$ 16,79 (gIni 7%), preco maximo R$ 14,27 (margem 15%). Gatilho: preco ate R$ 14,27; revisar o teto para cima se o P/L cair abaixo de 22x (~R$ 33) ou se receita +10% com margem EBITDA acima de 22% no 4T26 (17/02/2027).",
   "fontes": "Release 3T26 WEG (21/10/2026) e ITR 3T26; LPA 1,49 = LL 12m R$ 6.268,8 mi / 4.197,32 mi acoes e VPA 4,75 = PL R$ 19.956,8 mi / 4.197,32 mi (Fundamentus 30/09/2026); preco Fundamentus 23/12/2026; RI WEG tabela de dividendos 26/12/2026: DPA recorrente 1,2121 = 2025 (R$ 2,4506) menos 3 parcelas extraordinarias de 0,4128 (antecipacao pontual de dez/2025); JCP de 2026 = 0,3993 (ano distorcido pela antecipacao); EV/EBIT e ROIC Fundamentus 23/12/2026 (ROIC WEG 33,2%). NAO CONFIRMADO: lucro 12m e ROE 5a reconferidos nas DFs (roe5a 0,312 da base); formula do ROIC da WEG; aliquota efetiva dos EUA por produto; dividendo complementar de fev/2027.",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "baixo",
    "racional": "Negocio de primeira com caixa liquido; o risco e de preco (P/L 31,6) e de margem no curto prazo (cobre, tarifas dos EUA, fabricas novas ate o 1T27). Teto igual ao peso atual: sem venda e sem prioridade; sobe a 6-7% com margem EBITDA de 22% e receita +10%, ou P/L abaixo de 22x."
   }
  },
  "ITSA4": {
   "lpa": 1.63,
   "lpaNormalizado": null,
   "vpa": 8.74,
   "dpa": 0.351,
   "roe5a": 0.183,
   "ke": 0.13,
   "gIni": 0.06,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 6,
   "magicaScore": 6,
   "evebit": null,
   "roic": null,
   "cerrado15": null,
   "recomendacao": "COMPRAR",
   "preco": 12.82,
   "precoData": "2026-12-26",
   "porque": "CHEGOU A HORA DE COMPRAR ITSA4 PORQUE e a forma mais barata de ter o Itau (ROE recorrente 21,1% no 3T26) com cerca de 19% de desconto sobre a soma das partes, divida liquida de R$ 901 mi (0,5% do NAV), lucro recorrente de R$ 4,9 bi mesmo sem o efeito contabil da Aegea e o fim do PIS/Cofins sobre JCP em jan/2027. DCF R$ 15,49 e preco maximo R$ 13,17 (margem 15%) contra R$ 12,82. O dividendo e pequeno por escolha (DPA 0,351, DY 2,7%, payout 22%): o Bazin do motor (R$ 5,85) fica estruturalmente baixo para uma holding que retem capital e nao deve ser lido como teto. Gatilho: comprar ate R$ 13,17; rever se o ROE recorrente do Itau cair abaixo de 20% por 2 trimestres ou o desconto de holding passar de 25% sem causa.",
   "fontes": "RI Itausa Remuneracao aos Acionistas (26/12/2026): DPA 12m por data-com = 0,0242425 x 4 + 0,116 + 0,138 = 0,3510 bruto (o R$ 1,10 do Genial/Investidor10 inclui o extraordinario de 0,775364 de dez/2025, fora da janela desde 09/12/2026); LPA recorrente 1,63 = (4T25 R$ 4.448 mi [tabela Itausa via Money Times/Safra] + 9M26 R$ 13.859 mi [Times Brasil 09/11/2026]) / 11.207 mi acoes; VPA 8,74 e acoes (Fundamentus 30/09/2026); Genial Analisa 3T26 (divida, desconto); preco Status Invest 26/12/2026. NAO CONFIRMADO: relatorio da administracao em PDF; ITUB4 R$ 39,25 sem data (afeta o desconto); roe5a 0,183 da base (identico ao do BBAS3); motivo do extraordinario de dez/2025.",
   "consenso": {
    "tetoExposicaoPct": 8,
    "risco": "baixo",
    "racional": "Holding do Itau (ROE 21%, ~90% do lucro) com divida minima e desconto de holding de ~19% que a mudanca tributaria de jan/2027 ajuda a fechar; o limite de 8% vem da concentracao em um unico banco e do teto setorial de Bancos (8 + 4 + 1 = 13%, dentro dos 15%)."
   }
  },
  "ABEV3": {
   "lpa": 1.02,
   "lpaNormalizado": null,
   "vpa": 5.87,
   "dpa": 0.53,
   "roe5a": 0.167,
   "ke": 0.13,
   "gIni": 0.04,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 7,
   "magicaScore": 6,
   "evebit": 10.29,
   "roic": 20.74,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 14.99,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR ABEV3 PORQUE o negocio e de primeira linha (caixa liquido de R$ 19,2 bi, ROIC 20,7%) mas a R$ 14,99 (P/L 14,7; P/VP 2,55) o preco ja paga o caixa recorrente e nao deixa margem. O motor usa FCFE de R$ 0,81 por acao (LPA x (1 - g/ROE)): DCF R$ 8,96 e preco maximo R$ 7,62 (margem 15%). O caixa real e maior (FCF recorrente R$ 1,34 a 1,44; o Lupulo propoe R$ 1,08 como cenario intermediario): com R$ 1,08 o DCF seria ~R$ 11,95 e o maximo ~R$ 10,16, perto do R$ 10,00 do especialista. Gatilho: preco ate R$ 7,62 pelo motor (ate ~R$ 10 se o CEO aprovar o FCF sustentavel de R$ 1,08) ou 4T26 (18/02/2027) com guidance de custo 2027 benigno.",
   "fontes": "6-K Ambev 3T26 (29/10/2026) e 4T25 (12/02/2026), SEC (lidos pelo especialista Lupulo): LPA 1,02 = R$ 15.747,2 mi / 15.417,7 mi acoes; VPA 5,87 = PL R$ 90.895,7 mi / 15.484,665 mi; DPA 0,5313 declarado de 2026 (JCP 0,0449 + 0,0713 + 0,2270 + dividendo 0,1881; o DPA de 2025, R$ 1,12, teve extraordinario); caixa liquido R$ 19.199,4 mi; FCF recorrente R$ 1,34-1,44 por acao (conta do Lupulo sobre o fluxo de caixa); preco Fundamentus/Investidor10 23/12/2026; EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: roe5a 0,167 da base nao reconferido; parte sustentavel do capex baixo e do imposto abaixo da DRE; hedge de aluminio 2027; Imposto Seletivo de 2028 em diante.",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "baixo",
    "racional": "Franquia de primeira, caixa liquido de R$ 19 bi e ROIC de 20%, sem risco de solvencia; o risco e de preco (sem margem hoje), custo de aluminio e Imposto Seletivo de 2028: 5%, sem subir ate o caixa recorrente ser provado por mais de um ano."
   }
  },
  "BBDC3": {
   "lpa": 2.46,
   "lpaNormalizado": null,
   "vpa": 17.76,
   "dpa": 1.449,
   "roe5a": 0.135,
   "ke": 0.14,
   "gIni": 0.06,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 4,
   "magicaScore": 8,
   "evebit": null,
   "roic": null,
   "cerrado15": null,
   "recomendacao": "COMPRAR",
   "preco": 13.07,
   "precoData": "2026-12-26",
   "porque": "CHEGOU A HORA DE COMPRAR BBDC3 PORQUE negocia a 0,74x o patrimonio pro-forma e 5,3x o lucro recorrente (LPA 2,46), paga ~11% de JCP bruto (DPA 1,449, payout bruto de ON ~59%), tem capital principal de 12,1% depois do aumento de R$ 10 bi, eficiencia de 47% (de 51% em um ano) e seguradora com ROAE de 22%. DCF R$ 18,27 e preco maximo R$ 14,62 (margem 20%) contra R$ 13,07. E compra gradual, em parcelas: o credito ainda piora (NPL 90d 4,6%, cobertura 142,6%) e a acao caiu ~28% desde outubro sem causa confirmada. Gatilho: comprar ate R$ 14,62; suspender se NPL 90d chegar a 5,0% ou cobertura cair abaixo de 135% no 4T26; acelerar com NPL ate 4,3% e ROAE de 16,5%.",
   "fontes": "Release gerencial Bradesco 3T26 (RI): LPA recorrente 2,46 (set/26; o 2,29 da base era de marco/26), PL R$ 188.475 mi, 11.175,6 mi acoes pos-aumento; VPA 17,76 = pro-forma (PL + R$ 10 bi do aumento de capital de out/2026) / 11.175,6 mi acoes - o 16,86 do release divide o PL anterior ao aumento pelas acoes posteriores; DPA 1,449 bruto ON = 1,1165 (JCP 2026 ate 01/12, inclui 12 mensais de 0,01725; Status Invest) + 0,3327 complementar (data-com 28/12/2026 ainda nao ocorrida; aviso aos acionistas via Safra 16/12/2026); preco Status Invest 26/12/2026. NAO CONFIRMADO: complementar no RI; CET1/Basileia via Genial; causa da queda desde outubro; roe5a 0,135 da base.",
   "consenso": {
    "tetoExposicaoPct": 4,
    "risco": "temporario",
    "racional": "Virada real (eficiencia 47%, seguros com ROAE 22%, capital recomposto), vendendo a 0,74x o patrimonio e com ~11% de JCP; a unica fragilidade e o credito (NPL 4,6% e cobertura caindo). 4%, e 5% se o NPL estabilizar abaixo de 4,6% no 4T26."
   }
  },
  "VALE3": {
   "lpa": 7.29,
   "lpaNormalizado": 6.13,
   "vpa": 45.79,
   "dpa": 2.03,
   "roe5a": 0.327,
   "ke": 0.15,
   "gIni": 0.02,
   "g": 0.03,
   "perfil": "ciclica",
   "margemExigida": 0.25,
   "magicaRank": 3,
   "magicaScore": 9,
   "evebit": 4.76,
   "roic": 16.53,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 55.1,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR VALE3 PORQUE o lucro recorrente por acao e bom (cerca de R$ 7,3 em 12 meses; uso R$ 6,13 = 3T26 anualizado como cenario de ciclo mais baixo, com minerio a US$ 88,81/t e guidance 2027 de 325-340 Mt abaixo do de 2026) mas o dividendo encolheu (R$ 2,03, DY 3,7%), a divida liquida expandida de US$ 16,4 bi esta acima da linha de US$ 15 bi que a propria Vale citou para dividendo extra e o P/VP de 1,20 nao da margem. DCF R$ 40,88, Bazin 8% R$ 25,37 e preco maximo R$ 25,37 (o menor entre Bazin e DCF com 25% de margem, R$ 30,66). Gatilho: preco ate ~R$ 25 pelo motor (leitura humana: ate ~R$ 50, P/VP 1,1, so com extraordinario/recompra de volta ou minerio acima de US$ 100/t); piora com minerio abaixo de US$ 80/t.",
   "fontes": "6-K Vale 3T26 (SEC, 29/10/2026): PL dos acionistas US$ 37,618 bi, lucro atribuivel 3T26 US$ 1,255 bi, 9M26 US$ 4,523 bi, divida liquida expandida US$ 16,4 bi; release 1T26 (4T25 proforma US$ 1,464 bi); PTAX BCB 30/09/2026 R$ 5,1809; acoes 4.255,8 mi (6-K/Yahoo; a base usava 4.439 mi do Fundamentus); VPA 45,79 = US$ 8,84 x 5,18; LPA recorrente 7,29 = US$ 5,987 bi / 4.256 mi x 5,18 (ESTIMATIVA DE CONVERSAO, nao e numero de balanco; com o dolar de 23/12 seria 7,96); lpaNormalizado 6,13 = 1,255 x 4 / 4.256 x 5,18; DPA 2,03 = 1,5687 JCP + 0,4620 dividendo (ex 12/08/2026, Yahoo/B3); preco Yahoo 23/12/2026; EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: roe5a 0,327 da base (vai cair com 2021-22 saindo da janela); politica formal de dividendos; cotacao de 24-26/12.",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Mineradora de classe mundial com cobre crescendo e divida sob controle (~1,0x Ebitda), mas ciclica: dividendo menor, minerio em US$ 88 com oferta nova do Simandou e provisoes de Mariana: 3%, sem zerar."
   }
  },
  "EGIE3": {
   "lpa": 2.07,
   "lpaNormalizado": null,
   "vpa": 15.05,
   "dpa": 1.1,
   "roe5a": 0.302,
   "ke": 0.14,
   "gIni": 0.04,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 14,
   "magicaScore": 1,
   "evebit": 10.49,
   "roic": 10.63,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 26.19,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR EGIE3 PORQUE o preco (P/VP 1,74; P/L 12,7; DY 4,2%) paga de antemao uma recontratacao que ainda nao aparece (preco medio de venda -4,7%, curtailment de 26%), a divida esta em 3,1x Ebitda (R$ 25.286 mi), o ROE caiu para ~13,8% com a diluicao de 24% da oferta de julho (274 mi de acoes a R$ 30,50, que paga a Jirau) e a transmissao nova so gera caixa em 2029. DCF R$ 15,24 e preco maximo R$ 12,19 (margem 20%). Contraponto honesto: o BTG tem alvo de R$ 37, porque usa um custo de capital menor que o da casa. Gatilho: preco ate ~R$ 12-13, ou Div.Liq./Ebitda ate 2,8x com curtailment ate 22%, ou contratos de 2028-2030 acima de R$ 220/MWh.",
   "fontes": "Release 3T26 Engie Brasil (10/11/2026): lucro ajustado 3T26 R$ 716 mi (nao 711, que e o contabil), 9M26 ajustado R$ 2.199 mi, divida liquida R$ 25.286 mi (3,1x), 1.416.381.520 acoes apos oferta de 17/07/2026; LPA 2,07 = ajustado 12m R$ 2.926 mi / 1.416,4 mi (4T25 R$ 727 mi vem de imprensa); VPA 15,05 = PL R$ 21,32 bi (Fundamentus; o release traz PL total de R$ 22.455 mi = 15,85/acao); DPA 1,10 = 0,4883 (mai) + 0,5442 + 0,0724 (JCP data-com 17/12/2026) [fonte secundaria: BTG Content e Investidor10]; preco BTG Content 23/12/2026; EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: dividendos de dez/2026 e fev/2027 no RAD (e a data-com do intercalar); lucro do 4T25; VPA sem minoritarios; roe5a 0,302 da base (parece alto: o ROE oficial era 24,8% no 3T25).",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "temporario",
    "racional": "Maior geradora privada, com contratos longos e transmissao a caminho, mas alavancada (3,1x), diluida em 24% e com preco que ja paga a recontratacao: 5% sem subir. Cai a 4% se a divida passar de 3,4x."
   }
  },
  "FLRY3": {
   "lpa": 1.44,
   "lpaNormalizado": null,
   "vpa": 10.07,
   "dpa": 0.7212,
   "roe5a": 0.133,
   "ke": 0.14,
   "gIni": 0.07,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 12,
   "magicaScore": 2,
   "evebit": 10.61,
   "roic": 13.41,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 21.87,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR FLRY3 PORQUE a virada do Pardini e real (lucro 3T26 +42,9%, ROIC ex-agio 18,7%, alavancagem 1,0x) mas ja esta no preco (+46% em 2026; P/L 15,2; P/VP 2,17; ROE 14,3% colado no Ke de 14%), parte do salto veio de aliquota menor (17,3% contra 22,8%) e a jornada de 40 h (EC 141) pressiona a folha de 29,9% da receita em 2027. DCF R$ 10,95 e preco maximo R$ 8,76 (margem 20%); Bazin R$ 12,02. O especialista usa P/L 12 x LPA = R$ 17,30 como preco humano de compra; eu mantenho o do motor e registro as duas leituras. Gatilho: preco ate R$ 8,76 pelo motor (ate R$ 17,30 pela leitura de multiplo), ou DPA 12m de R$ 1,31, ou ROE acima de 18%.",
   "fontes": "Earnings Release 3T26 Fleury (05/11/2026): LL 12m R$ 783,7 mi / 543,6 mi acoes ex-tesouraria = 1,44; PL controladores R$ 5.472,1 mi => VPA 10,07; divida liquida R$ 2.275,5 mi (1,0x) sem arrendamento; RI Fleury Dividendos e JCP (22/12/2026): DPA 0,7212 = 0,40073 + 0,32051; preco Investing/Fundamentus 23/12/2026; EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: preco do dia 26/12 em fonte oficial; roe5a 0,133 da base (falta o PL anual); data do 4T26; dividendo adicional de 2026; efeito da EC 141 em R$.",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Marca premium, balanco de 1,0x e disciplina de M&A, mas o preco ja embute a virada do Pardini e a jornada de 40 h pressiona a margem em 2027: 3%, sobe a 4-5% se o ROE passar de 18% com margem preservada."
   }
  },
  "PSSA3": {
   "lpa": 4.41,
   "lpaNormalizado": null,
   "vpa": 25.84,
   "dpa": 3.0,
   "roe5a": 0.181,
   "ke": 0.13,
   "gIni": 0.05,
   "g": 0.04,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 8,
   "magicaScore": 5,
   "evebit": null,
   "roic": null,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 40.41,
   "precoData": "2026-12-25",
   "porque": "AGUARDAR PSSA3 PORQUE o negocio e muito bom (seguro de auto com ROAE de 31,7% ha seis trimestres, nao e dividend trap) mas o lucro recorrente caiu 14,3% no 3T26 (saude com sinistralidade de 82%, Porto Bank com perdas subindo), o guidance financeiro foi cortado e o preco de R$ 40,41 esta acima do valor justo do motor (DCF R$ 39,78) e 20% acima do preco maximo de R$ 33,81 (margem 15%). Discordo do Ancora (COMPRAR em dose pequena ate R$ 42,00, P/L 9,5 sobre o LPA): R$ 42 e julgamento de multiplo e esta acima do DCF. Gatilho: preco ate R$ 33,81 pelo motor; ou 4T26 (04/02/2027) com saude abaixo de 80% e ROAE recorrente acima de 20%.",
   "fontes": "RI Porto 3T26: recorrente 3T26 R$ 712,7 mi (-14,3%), ROAE 17,6% => LPA 4,41 anualizando o 3T26 (o LPA 12m de 5,26 esta alto: o 4T25 recorrente nao foi confirmado); recorrente 9M26 R$ 2,56 bi (Exame); VPA 25,84 = PL R$ 16,71 bi / 646,6 mi acoes (Fundamentus 23/12/2026); JCP 4T26 R$ 0,5308 bruto (data-com 16/12/2026; Estadao/Visno 11/12/2026); preco RI Porto 25/12/2026. NAO CONFIRMADO: DPA 12m somado (mantem 3,00 da base; o Fundamentus implicaria ~3,51); recorrente do 4T25; roe5a 0,181 da base; sinistralidade do auto (51,9% RI x 59,1% Exame).",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "temporario",
    "racional": "Seguradora lider, asset-light, com payout alto sem ser dividend trap, mas com saude e banco piorando e preco sem margem: 5%, sobe se a saude voltar abaixo de 80% de sinistralidade com ROAE acima de 20%."
   }
  },
  "PETR4": {
   "lpa": 10.89,
   "lpaNormalizado": 7.91,
   "vpa": 39.16,
   "dpa": 3.89,
   "roe5a": 0.3,
   "ke": 0.15,
   "gIni": 0.0,
   "g": 0.025,
   "perfil": "ciclica",
   "margemExigida": 0.25,
   "magicaRank": 1,
   "magicaScore": 10,
   "evebit": 3.16,
   "roic": 21.41,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 41.04,
   "precoData": "2026-12-26",
   "porque": "AGUARDAR PETR4 PORQUE o preco esta colado no limite do motor: DCF R$ 54,31 (LPA normalizado 7,91, nao o reportado de 10,89, que embute Brent de US$ 90 acima do US$ 70-74 do plano) e preco maximo R$ 40,73 (margem 25%) contra R$ 41,04, ou seja 0,8% acima. O negocio e excelente (pre-sal a US$ 6,7/boe, divida liquida de US$ 57,8 bi em queda, DPA ordinario 3,89 = DY 9,5%) e o Abismo recomenda COMPRAR em dose pequena; eu concordo com a dose e discordo so do momento pela regra (preco acima do teto e nota abaixo de 7): se cair 1% vira compra pequena. Riscos: politica de combustiveis estendida ate 30/06/2027, imposto de exportacao de 12%, dividendo do 3T26 abaixo do consenso. Gatilho: preco ate R$ 40,73.",
   "fontes": "Status Invest PETR4 26/12/2026: LPA reportado 10,89 (LL 12m R$ 140,4 bi / 12.888,7 mi acoes), VPA 39,16 (PL R$ 504,7 bi), DPA ordinario 12m 3,89 = soma das datas-com de 2026 sem o extraordinario de 1,2104 (data-com 07/12/2026) [fonte secundaria; comunicados da CVM nao abertos]; lpaNormalizado 7,91 = media 2024-25 da base; relatorio 3T26 Petrobras (10/11/2026): lucro R$ 39,8 bi, divida liquida US$ 57,8 bi, 3,51 mi boed; RI Petrobras: preco R$ 40,95 em 23/12/2026; Estadao 22/12/2026 (precos de diesel/gasolina); EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: LPA recorrente 12m sem eventos exclusivos; roe5a 0,30 da base; ROIC (Status Invest 11,7% x Fundamentus 21,4%); defasagem do diesel; premissa de Brent do plano 2027-31 (PDF nao aberto).",
   "consenso": {
    "tetoExposicaoPct": 2,
    "risco": "alto",
    "racional": "Escala, custo baixo e dividendo alto (DY ordinario 9,5%), mas o minoritario nao controla preco de combustivel, imposto de exportacao nem capex: 2% como protecao contra petroleo caro e dolar alto, sem ampliar."
   }
  },
  "BBSE3": {
   "lpa": 4.73,
   "lpaNormalizado": null,
   "vpa": 6.94,
   "dpa": 4.53,
   "roe5a": 0.782,
   "ke": 0.14,
   "gIni": 0.02,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.15,
   "magicaRank": 2,
   "magicaScore": 9,
   "evebit": null,
   "roic": null,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 36.26,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR BBSE3 PORQUE o preco (R$ 36,26) esta 3% acima do preco maximo do motor (R$ 35,22; DCF R$ 41,44 com margem de 15%), o lucro de 2026 foi sustentado pelo resultado financeiro e a queda de 19% nos premios da Brasilseg (guidance de -15% a -11%) chega ao lucro em 2027. Nao e dividend trap: asset-light, payout de 85-107% por semestre e o modelo e o conselho aprovou 100% do lucro de 2026 em 18/12/2026. DPA 4,53 e DY 12,5%; o dividendo futuro tende a ser menor que o dos ultimos 12 meses. Gatilho: preco ate R$ 35,22; ou em 15/02/2027 o dividendo do 2S26 render mais de ~11% e a emissao da Brasilseg estabilizar.",
   "fontes": "RI BB Seguridade (bbseguridaderi.com.br, Dividendos e Recompras, 26/12/2026): DPA 12m = 2,549965 (2S25) + 1,983285 (1S26) = 4,5333 nominal (o 4,64 da base e do Fundamentus); MD&A 3T26 (04/11/2026): lucro recorrente 3T26 R$ 2,432 bi, 9M26 R$ 6,804 bi; Fato Relevante 18/12/2026; LPA 4,73 = LL 12m R$ 9,188 bi / 1.941,4 mi acoes e VPA 6,94 = PL R$ 13,48 bi (Fundamentus 23/12/2026); preco RI 23/12/2026. NAO CONFIRMADO: LPA recorrente 12m exato (4T25 recorrente); roe5a 0,782 da base; divida e caixa da holding; valor por acao do dividendo do 2S26 (15/02/2027).",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "temporario",
    "racional": "Maquina de dividendos asset-light (payout ~100% e o modelo, nao e trap; 100% do lucro de 2026 aprovado), mas premios em queda e contrato com o BB que comeca a vencer em 2031-2033: 5%, compra so ate o preco maximo."
   }
  },
  "SAPR4": {
   "lpa": 1.21,
   "lpaNormalizado": null,
   "vpa": 8.21,
   "dpa": 0.0891,
   "roe5a": 0.149,
   "ke": 0.15,
   "gIni": 0.03,
   "g": 0.03,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 5,
   "magicaScore": 7,
   "evebit": 4.81,
   "roic": 11.71,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 6.56,
   "precoData": "2026-12-26",
   "porque": "AGUARDAR SAPR4 PORQUE e barata e quase sem divida (P/VP 0,80; divida liquida 0,76x o EBITDA; P/L ajustado 5,4) mas a parte do lucro que chega ao acionista esta travada: o JCP do 1S26 foi cancelado, o do 2S26 e de R$ 0,0891 (DY 1,4%), o passivo regulatorio do precatorio de ~R$ 4 bi foi para a tarifa e a margem EBITDA recorrente caiu 5,7 pontos no 3T26. LPA 1,21 = lucro AJUSTADO (R$ 1.830 mi em 12m; o contabil de R$ 0,34 tem o precatorio devolvido); dou menos credito ao ajustado porque a Sanepar mudou o criterio entre os releases (9M25: R$ 1.017,6 mi x R$ 1.102,3 mi) e o precatorio reduz a tarifa futura. DCF R$ 8,27 e preco maximo R$ 6,62; o Bazin do motor (R$ 1,49) usa o DPA de 2026 e nao deve ser lido como teto: com payout normal de 30% (DPA 0,36) o preco maximo humano e R$ 6,00. Gatilho: preco ate R$ 6,00, ou BRR da 3a RTP fechada sem corte relevante e JCP de volta a ~30% do lucro ajustado.",
   "fontes": "Release 3T26 Sanepar (12/11/2026, ri.sanepar.com.br): 1.511.205.519 acoes (ON 503,7 mi + PN 1.007,5 mi), PL R$ 12.406,4 mi => VPA 8,21, lucro ajustado 9M26 R$ 1.348,0 mi, divida liquida R$ 2.422,1 mi; release 4T25: ajustado 4T25 R$ 482,2 mi => LPA ajustado 12m = 1.830,2 / 1.511,2 = 1,21 (faixa 1,21-1,27; uso o menor); DPA 0,0891 = JCP 2S26 PN bruto (data-com 30/12/2026, aprovado 17/12/2026; Status Invest; RAD nao reconferido); payout 2025 29,6%; preco RI Sanepar 26/12/2026; EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: roe5a 0,149 da base; JCP 2S26 no RAD; mudanca de criterio do lucro ajustado; decisao da BRR da 3a RTP; desfecho judicial do precatorio.",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Utility barata, com divida baixa (0,76x) e governanca estavel, mas o dividendo foi cortado, o precatorio de ~R$ 4 bi foi para a tarifa e a margem cai: 3%, sem Quarentena (nao ha risco de insolvencia). Sobe se a BRR fechar sem corte e o JCP voltar a ~30% do lucro."
   }
  },
  "ALUP4": {
   "lpa": 1.04,
   "lpaNormalizado": null,
   "vpa": 9.78,
   "dpa": 0.22,
   "roe5a": 0.132,
   "ke": 0.14,
   "gIni": 0.04,
   "g": 0.035,
   "perfil": "perene",
   "margemExigida": 0.2,
   "magicaRank": 10,
   "magicaScore": 4,
   "evebit": 6.95,
   "roic": 9.64,
   "cerrado15": null,
   "recomendacao": "AGUARDAR",
   "preco": 10.51,
   "precoData": "2026-12-23",
   "porque": "AGUARDAR ALUP4 PORQUE o dividendo recorrente de R$ 0,22 por acao (DY 2,1%; com o adicional de dez/2025, 0,33) nao paga a divida de 3,2x Ebitda regulatorio, o lucro regulatorio esta estavel (-2,6% no 3T26), a PN tem pouca liquidez e o capex em andamento (TPC em 2030, Chile em 2031) so gera RAP depois. DCF R$ 6,82 e preco maximo R$ 5,46 (margem 20%); Bazin R$ 3,67. Concordo com o Faisca: a Taesa paga ~8% e a Alupar ~2%, a diferenca e politica de payout. Gatilho: preco ate R$ 5,46 pelo motor (o Faisca usa R$ 7,0 por valor patrimonial), ou payout maior ao fim do ciclo de obras, ou alavancagem ate 2,8x.",
   "fontes": "RI Alupar (ri.alupar.com.br/pt/dividendos): DPA recorrente por PN 0,22 = 0,01 (16/04/2026) + 3 x 0,07; 0,33 com o adicional de 0,11 aprovado em 18/12/2025 (arbitragem da TNE, nao recorrente); BTG Radar de Resultados 3T26: regulatorio receita R$ 980,3 mi, Ebitda R$ 773,2 mi, divida liquida R$ 9.701,2 mi (3,2x); VPA 9,78 = PL R$ 9,669 bi / 988,9 mi acoes (Status Invest/Fundamentus); preco base 23/12/2026 (Status Invest mostra 10,66 em 26/12); EV/EBIT e ROIC Fundamentus 23/12/2026. NAO CONFIRMADO: LPA recorrente (faixa 0,70 regulatorio anualizado a 1,19 societario; mantenho 1,04 da base); release original do 3T26; roe5a 0,132 da base; RAP consolidada e prazo medio das concessoes.",
   "consenso": {
    "tetoExposicaoPct": 2.5,
    "risco": "temporario",
    "racional": "Transmissao regulada de boa qualidade, mas o acionista de PN recebe pouco (DY ~2%), a divida e de 3,2x e a liquidez da PN e baixa: 2,5%; quem quiser mais exposicao ao setor deve olhar a unit ALUP11 ou outra transmissora, nao esta PN."
   }
  }
 }
}
```

## FIM DO PARECER
