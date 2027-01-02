# Relatório do Comitê Mensal — rodada completa de 26/12/2026 (Comitê do dia 25)

> Pedido do dono: análise completa com todos os especialistas, para balizar o próximo aporte. Fluxo: 24 especialistas (Fase 1a, cada um no seu card, isolados) → mesas 02, 03, 04 e 05 (Fase 1b, cada uma só com os especialistas da sua área) → Advogado do Diabo (06) → CEO. Preços de fechamento de 23/12/2026 (último pregão captado; PETR4 R$ 41,04 de 26/12 só no parecer). Tabelas de valuation coladas de `validar_dados.ps1 -Tabelas` (nenhum número digitado). **O Comitê não monta ordens:** o dono digita no app (aba Aporte) o caixa e o aporte novo, e o motor monta as compras.

## 1. Resumo do CEO

1. **Os especialistas acharam e corrigiram com fonte primária erros grandes da base:** lucro da KLBN4 (o acionista ficou com R$ 69,4 mi em 12 meses, não R$ 451–477 mi), lucro e dividendo do BBDC3 (2,46 e 1,449), dividendos de PETR4, VALE3, EGIE3, CMIG4, ALUP4, BBSE3 e WEGE3, lucro da SAPR4 (1,21), patrimônio da VALE3, rendimentos de KNRI11/ALZR11/HGRU11, a dívida de R$ 462 mi do HGRE11 em 2027, custos dos ETFs (MUND11 0,22%, GPUS11 0,25%, GOLD11 0,55%) e o saldo do Tesouro IPCA+ 2032 (R$ 735,34).
2. **Renda Fixa:** IPCA+ ofertado paga **7,37–7,39%** (prêmio alto, faixa ≥ 7,0%). **IPCA+ 2035 e 2045 de principal não estão à venda no Tesouro Direto**: a base mandava comprá-los. Corrigido. **O dono liberou o IPCA+ 2032 do teto de 10% por ativo (26/12/2026)**: o aporte de RF vai para o **IPCA+ 2032 (7,39%, maior taxa ofertada)**; o IPCA+ 2040 (7,22%) fica como próximo vértice. Taxa mínima: IPCA + 7,00%.
3. **Ações abaixo do preço máximo de compra do motor: BBDC3 (COMPRAR)** e ITSA4 (abaixo do DCF; o rótulo fica MANTER porque o Bazin de holding vira o teto). As outras 13 aguardam preço. PETR4 está 0,8% acima do máximo (R$ 40,73).
4. **FIIs (20,3%, meta 22%) e Bitcoin (1,0%, abaixo do piso de 2%) são as classes que o próximo aporte mais privilegia**, junto com Internacional (22,2%, meta 25%) e RF (12,6%, meta 15%). Ações (39,0%) estão acima da meta: recebem o mínimo.
5. **Nenhuma Quarentena.** Única trava automática: **KNCR11** (P/VP 1,017). LVBI11 extinto na fusão com o HGLG11 (14/12). KLBN4 segue acima do teto de 10% por ativo: sem aporte e sem venda.

## 2. Bandas (carteira_dados.json → resumo)

| Classe | Hoje | Meta | Banda | Situação |
|---|---|---|---|---|
| Ações BR | 39,0% | 35% | 30–40% | acima da meta, dentro da banda: recebe o mínimo |
| Renda Fixa | 12,6% | 15% | 10–20% | abaixo da meta: recebe (IPCA+ 2032) |
| Internacional | 22,2% | 25% | 20–30% | abaixo da meta: recebe (MUND11/GPUS11/GOLD11 68/20/12) |
| FIIs | 20,3% | 22% | 17–27% | abaixo da meta: recebe |
| Bitcoin | 1,0% | 3% | 2–4% | **abaixo da banda: prioridade** |
| Caixa / trânsito | 4,8% | — | — | munição do aporte (R$ 278,12 na base; não desconta as compras de 21/12 — vale o saldo do BTG que o dono passar) |

## 3. Renda Fixa — decisão

Tesouro Transparente (PrecoTaxaTesouroDireto.csv), data-base 23/12/2026; ofertados na página oficial do Tesouro Direto em 26/12/2026: **só IPCA+ 2032, 2040 e 2050** (Cupom e mesa 05).

| Título (NTN-B Principal) | Taxa de compra | PU de compra | Ofertado? |
|---|---|---|---|
| IPCA+ 2032 (15/08/2032) | 7,39% | R$ 3.223,08 | sim → **recebe o aporte de RF** (o dono já tem 12,6%; isento do teto de 10% por decisão do dono) |
| IPCA+ 2040 (15/08/2040) | 7,22% | R$ 1.867,41 | sim (próximo vértice) |
| IPCA+ 2050 (15/08/2050) | 7,16% | R$ 947,01 | sim |
| IPCA+ 2035 / 2045 | 7,37% / 7,16% | — | **não** (sem aporte) |

`politicaRF.ipcaLongoAtual` = **7,39** (maior taxa ofertada). **O que fazer:** comprar IPCA+ longo ofertado, taxa mínima **IPCA + 7,00%**; Selic, prefixado, CDB e LCI/LCA: aguardar. No secundário de banco grande, só IPCA+ ≥ 7,09% (2029), 7,23% (2030) e 7,38% (2031). **Por quê:** faixa "≥ 7,0%" do `01_POLICY.md` §3 (texto corrigido nesta rodada para "títulos ofertados"). **Risco:** marcação a mercado se o juro real subir mais. **Decisão do dono (26/12/2026):** "Libera o 2032" — o IPCA+ 2032 fica isento do teto de 10% por ativo (como o MUND11); o limite passa a ser a meta/banda da Renda Fixa (15%, 10–20%). Os demais ativos continuam com 10%.

## 4. Prioridades para o próximo aporte (sem quantidades; o app calcula)

- **Bitcoin** até 3% (classe abaixo do piso).
- **Internacional:** MUND11 68% · GPUS11 20% · GOLD11 12% (pesos fixos do dono; MUND11 isento do teto de 10%); pagar no máximo ~0,5% acima da cota (ágio medido MUND11 +0,40%, GPUS11 +0,42%).
- **Renda Fixa:** Tesouro IPCA+ 2032 (liberado do teto pelo dono).
- **FIIs:** pela nota e pelo consenso — no teste do motor entram BTLG11, HGCR11, JSRE11, ALZR11, HGBS11 e KNSC11 (Papel ≤ 40% e logística em 15% respeitados); KNCR11 travado.
- **Ações (pouco, classe acima da meta):** modo estrito → **BBDC3**; modo normal → o motor espalha pequenas compras por qualidade (WEGE3, ABEV3, ITSA4, SAPR4).
- Teste do motor com caixa R$ 278,12 + aporte R$ 900,00: sobra R$ 0,00; nenhum teto de setor violado; única violação por ativo é a que já existe (KLBN4 12,5% pós-aporte, sem compra). Fonte: `saida/simulacao_dia25.md` e `saida/simulacao_dia25_estrito.md`.

## 5. Recomendação por ativo (consenso final = 06; preço máximo de compra = motor)

| Ativo | Recomendação final | Teto | Preço / máx. do motor | Observação |
|---|---|---|---|---|
| **ITSA4** | COMPRAR (02, 03, Basalto) | 7% | 12,82 / 13,17 | Bazin de holding (payout 22%) vira o teto e o rótulo fica MANTER |
| **BBDC3** | COMPRAR gradual | 3,5% | 13,07 / 14,62 | LPA 2,46, DPA 1,449 corrigidos |
| **PSSA3** | AGUARDAR (06; 02 queria dose pequena) | 4% | 40,41 / 33,81 | guidance financeiro cortado |
| **PETR4** | AGUARDAR; dose pequena só até R$ 40,73 | 2% | 41,04 / 40,73 | estatal e cíclica (margem 25%) |
| **BBSE3** | AGUARDAR | 5% | 36,26 / 35,22 | DPA 4,53 |
| **SAPR4** | AGUARDAR | 3% | 6,56 / 6,62 | JCP do 1S26 cancelado; Bazin distorcido |
| **WEGE3** | AGUARDAR | 5% | 47,09 / 14,27 | qualidade alta, preço alto |
| **ABEV3** | AGUARDAR | 5% | 14,99 / 7,62 | FCF recorrente 1,34–1,44 (sensibilidade da 03: máx. ~R$ 10–12) |
| **EGIE3** | AGUARDAR | 4,5% | 26,19 / 12,19 | diluição de 24% (oferta de jul/26) |
| **CMIG4** | AGUARDAR | 3,5% | 10,87 / 8,15 | usinas em regime de cotas; dívida +17% |
| **VALE3** | AGUARDAR | 3% | 55,10 / 24,23 | guidance 2027 menor; LPA normalizado R$ 5,08 (mediana 10 anos da DFP, correção de 27/12: o 6,13 era um trimestre anualizado) |
| **FLRY3** | AGUARDAR | 3% | 21,87 / 8,76 | ROIC 18,7% sem o ágio |
| **ALUP4** | AGUARDAR | 2,5% | 10,51 / 5,46 | DPA recorrente 0,22 |
| **KLBN4** | AGUARDAR, sem aporte e sem venda | 2% | 2,81 / 0,02 | 14,5% do patrimônio; DCF degenerado (ROE 0,7%) |
| **BBAS3** | AGUARDAR | 1% | 14,44 / 4,26 | Quarentena só se: aporte do Tesouro, CET1 < 10,0% ou prejuízo antes do imposto no 4T26 e 1T27 |
| **HGLG11** | COMPRAR | 6% | 148,72 / 84,86 | fusão concluída; fração 0,73 a leiloar |
| **BTLG11** | COMPRAR | 5% | 98,00 / 66,91 | AGE em 05/01/2027 |
| **XPML11** | COMPRAR | 5% | 91,03 / 60,38 | radar (sem posição) |
| **HGCR11** | COMPRAR | 5% | 88,87 / 78,34 | R$ 14,8 mi extraordinários; cobertura sem eles 91,9% |
| **ALZR11** | COMPRAR | 4% | 9,85 / 6,69 | rendimento médio 0,082 |
| **JSRE11** | COMPRAR | 3% | 59,27 / 43,25 | P/VP 0,58 |
| **CDII11** | COMPRAR (com ressalva) | 2% | 90,53 / 81,60 | rendeu 7,11% em 12m x CDI 14,15% |
| **KNRI11** | AGUARDAR | 6% | 157,96 / 73,85 | cobertura 82% |
| **HGRE11** | AGUARDAR | 3% | 110,89 / 69,36 | ~R$ 462 mi a pagar em 2027 |
| **PMLL11** | AGUARDAR | 3% | 98,60 / 73,44 | guidance ~20/01 |
| **HGRU11** | AGUARDAR | 3% | 118,19 / 62,83 | +0,23 era receita bruta |
| **KNSC11** | AGUARDAR | 3% | 8,43 / 7,10 | IPCA defasado derruba dez/jan |
| **HGBS11 · HSLG11 · AFHI11** | AGUARDAR | 2% cada | — | HSLG11 risco alto |
| **JURO11 · RBVA11** | AGUARDAR | 1% cada | — | RBVA11 concentrado em Cogna/Caixa |
| **IFRI11** | radar | 0,5% | 85,50 / 81,60 | VP −12% em 12m |
| **KNCR11** | TRAVA (P/VP 1,017) | 0% | 104,10 | destrava ≤ R$ 102,40 |

Os preços máximos dos especialistas de FII (ex.: HGLG11 R$ 153,56) usam P/VP e rendimento; o do motor usa Gordon recorrente com 20% de margem e é mais duro. O motor de aporte compra pela nota e pelo teto do consenso, não pelo rótulo.

**ETFs, ouro e BTC:** COMPRAR MUND11/GPUS11/GOLD11 nos pesos fixos; SPHQ e VOO mantidos sem aporte (saldos US$ 56,77 e US$ 25,96); VEA/VWO/XLP/IXC/IAU só referência. Bitcoin: comprar em parcelas até 3% (risco alto; correlação 0,47 com o S&P, não "descorrelacionado").

## 6. Valuation (gerado pelo motor)

### Ações (15)
| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 2,84 | 0,02 | 0,02 | 0,00 | 0,63 | Saud�vel | -13.117,8% | 5,9 | MANTER - OBSERVA��O |
| CMIG4 | 10,89 | 10,19 | 8,15 | 16,33 | 18,45 | Saud�vel | -6,9% | 7,1 | MANTER |
| BBAS3 | 14,92 | 5,33 | 4,26 | 6,67 | 33,43 | Saud�vel | -179,9% | 6,5 | MANTER - OBSERVA��O |
| WEGE3 | 47,29 | 16,79 | 14,27 | 20,20 | 12,62 | Saud�vel | -181,6% | 8,2 | MANTER |
| ITSA4 | 12,90 | 15,49 | 13,17 | 5,85 | 17,90 | Saud�vel | 16,7% | 10,0 | MANTER |
| ABEV3 | 15,03 | 8,96 | 7,62 | 8,83 | 11,61 | Saud�vel | -67,7% | 8,2 | MANTER |
| BBDC3 | 12,90 | 18,27 | 14,62 | 24,15 | 31,35 | Saud�vel | 29,4% | 7,6 | COMPRAR |
| VALE3 | 54,84 | 32,30 | 24,23 | 25,37 | 72,34 | Saud�vel | -69,8% | 5,9 | MANTER - OBSERVA��O |
| EGIE3 | 26,26 | 15,24 | 12,19 | 18,33 | 26,48 | Saud�vel | -72,3% | 8,8 | MANTER |
| FLRY3 | 21,69 | 10,95 | 8,76 | 12,02 | 18,06 | Saud�vel | -98,1% | 7,1 | MANTER |
| PSSA3 | 40,99 | 39,78 | 33,81 | 50,00 | 50,64 | Saud�vel | -3,0% | 8,8 | MANTER |
| PETR4 | 42,11 | 54,31 | 40,73 | 48,63 | 83,48 | Saud�vel | 22,5% | 5,9 | MANTER - OBSERVA��O |
| BBSE3 | 37,52 | 41,44 | 35,22 | 75,50 | 27,18 | Saud�vel | 9,5% | 8,2 | MANTER |
| SAPR4 | 6,57 | 8,27 | 6,62 | 1,49 | 14,95 | Saud�vel | 20,6% | 7,1 | MANTER |
| ALUP4 | 10,64 | 6,82 | 5,46 | 3,67 | 15,13 | Saud�vel | -56,1% | 6,5 | MANTER - OBSERVA��O |

### FIIs (19 da Carteira Ideal + IFRI11; LVBI11 extinto na fusão, linha histórica)
| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 7,62 | 6,73 | 5,38 | 10,4% | 0,72 | 73% | -13,2% | 10/13 | MANTER |
| KNRI11 | 158,50 | 92,31 | 73,85 | 6,9% | 0,97 | 82% | -71,7% | 10/13 | MANTER |
| HGLG11 | 149,72 | 106,08 | 84,86 | 8,3% | 0,90 | 89% | -41,1% | 11/13 | MANTER |
| JSRE11 | 59,74 | 54,06 | 43,25 | 10,6% | 0,59 | 106% | -10,5% | 12/13 | MANTER |
| HGRE11 | 111,89 | 86,70 | 69,36 | 9,1% | 0,75 | 100% | -29,1% | 12/13 | MANTER |
| LVBI11 | 102,50 | 77,52 | 62,02 | 8,9% | 0,85 | 76% | -32,2% | 11/13 | MANTER |
| BTLG11 | 98,60 | 83,64 | 66,91 | 10,0% | 0,93 | 101% | -17,9% | 12/13 | MANTER |
| PMLL11 | 100,24 | 91,80 | 73,44 | 10,8% | 0,83 | 90% | -9,2% | 11/13 | MANTER |
| HSLG11 | 78,76 | 75,48 | 60,38 | 11,3% | 0,71 | 114% | -4,3% | 9/13 | MANTER |
| HGBS11 | 18,00 | 12,55 | 10,04 | 8,2% | 0,87 | 72% | -43,5% | 11/13 | MANTER |
| ALZR11 | 9,85 | 8,36 | 6,69 | 10,0% | 0,93 | 96% | -17,8% | 11/13 | MANTER |
| XPML11 | 92,35 | 75,48 | 60,38 | 9,6% | 0,88 | 93% | -22,4% | 11/13 | MANTER |
| HGRU11 | 119,30 | 78,54 | 62,83 | 7,7% | 0,94 | 81% | -51,9% | 10/13 | MANTER |
| HGCR11 | 89,53 | 97,92 | 78,34 | 12,9% | 0,91 | 96% | 8,6% | 11/13 | MANTER |
| AFHI11 | 93,52 | 80,58 | 64,46 | 10,1% | 0,97 | 81% | -16,1% | 8/13 | MANTER - OBSERVA��O |
| KNSC11 | 8,63 | 8,87 | 7,10 | 12,1% | 0,97 | 109% | 2,7% | 12/13 | MANTER |
| KNCR11 | 104,31 | 96,90 | 77,52 | 10,9% | 1,02 | 95% | -7,6% | 10/13 | MANTER |
| CDII11 | 91,37 | 102,00 | 81,60 | 13,1% | 0,94 | 100% | 10,4% | 12/13 | MANTER |
| JURO11 | 93,55 | 76,50 | 61,20 | 9,6% | 0,93 | 0% | -22,3% | 13/13 | MANTER |
| IFRI11 | 85,82 | 102,00 | 81,60 | 14,0% | 0,93 | 100% | 15,9% | 12/13 | MANTER |



Avisos do validador (não reprovam): ROE 12m x ROE 5 anos divergem > 10 p.p. em KLBN4, BBAS3, VALE3, EGIE3 e BBSE3. O `roe5a` de todas as ações segue **não confirmado** (BBAS3 e ITSA4 com o mesmo 18,3%: provável erro de cadastro; o 06 manda não corrigir sem fonte).

### Mudanças vs. Comitê de 25/12
- **Renda Fixa:** IPCA+ 2035/2045 (não ofertados) saem; o aporte vai para o IPCA+ 2032, liberado do teto de 10% pelo dono; saldo do 2032 R$ 726,98 → R$ 735,34.
- **ITSA4:** passa a COMPRAR (DPA 0,351 conferido; o ~R$ 1,10 do Investidor10 inclui extraordinário fora da janela).
- **BBDC3:** COMPRAR mantido, com LPA 2,46 e DPA 1,449 (a base misturava líquido e bruto); teto 4% → 3,5%.
- **KLBN4:** LPA 0,08 → 0,011 (lucro do acionista, não o consolidado); DPA → 0.
- **PETR4:** DPA 3,68 → 3,89; segue AGUARDAR (0,8% acima do máximo).
- **Tetos do 06:** BBAS3 2→1, WEGE3 7→5, ITSA4 8→7, PSSA3 5→4, EGIE3 4,5, CMIG4 3,5, HGLG11 7→6, BTLG11 7→5, JSRE11 4→3, CDII11 2, IFRI11 2→0,5; logística somada 15% (era 17%).
- **FIIs:** KNRI11 rec 0,905; ALZR11 rec 0,082; HGRU11 e HGCR11 sem ganhos não recorrentes; KNCR11 CRI 77,2%; VP oficial de CDII11/JURO11/IFRI11.

## 7. Riscos do mês e o que NÃO foi confirmado

- **Concentração:** KLBN4 14,5% (teto 10%); Tesouro IPCA+ 2032 12,6% (isento do teto de 10% por decisão do dono, 26/12/2026; limite = banda da Renda Fixa).
- **Distorções do motor (06: só afetam o rótulo e o modo estrito):** KLBN4 DCF R$ 0,02 (ROE 0,7%), ITSA4 Bazin de holding, SAPR4 Bazin sobre JCP cortado, BBAS3.
- **Não confirmados:** `roe5a` de todas as ações; LPA recorrente de ALUP4/VALE3/PETR4; VPA de BBAS3/CMIG4/EGIE3; DPA de PETR4/EGIE3/BBDC3 em fonte secundária; guidance 1S27 dos FIIs; LTV de AFHI11/KNSC11/KNCR11; gerencial de novembro do AFHI11; leitura jurídica final da Lei 15.588 (5% na fonte nos CRIs novos dos FIIs de papel a partir de 2027); secundário do BTG (pede login); PTAX de 24/12; série oficial de ágio dos ETFs.
- **Robô de RF das 10h15:** ainda aponta o IPCA+ 2045 (não ofertado); correção do script pendente, com revisão do Lince.

## 8. Próximos eventos

IPCA de dezembro em 12/01/2027; Copom em 26–27/01/2027; AGE do BTLG11 em 05/01/2027; guidance do PMLL11 ~20/01; resultados do 4T26: WEGE3 17–18/02, ABEV3 18/02/2027, dividendo do BBSE3 em 15/02/2027; ABEV3 credita provento em 30/12.

## 8b. Imposto de Renda de dezembro (Leao)

Sem vendas: **DARF R$ 0,00**. Recebido líquido R$ 12,02 (FIIs R$ 10,40 isentos; PETR4 R$ 1,21; JCP BBDC3 R$ 0,07; VOO R$ 0,34). A fusão LVBI11 → HGLG11 não é venda.

## 8c. Ideias dos olheiros (só para ficar de olho; nunca entram no plano)

Aprovadas pelo 06: **DIRR3** (só com dividendo recorrente ≥ R$ 0,82), **CURY3** (até R$ 26,10), **B3SA3** (concentração financeira; DY de 2026 ~3,4%), **TGMA3** (27% acima do teto de R$ 24,35), **KNCA11** (Lei 15.588; Cerrado 8/13), **SNAG11** (até R$ 8,57). Reprovadas: TIMS3, RZTR11, BBGO11, BTAL11 (dividend trap). App: Mais → Ideias.

## Parecer do Advogado do Diabo

Texto completo em `pareceres/parecer_06_advogado.md`. O consenso final de peso é o json do 06; **o CEO aceita todos os vereditos do 06 nesta rodada** (nenhuma divergência a justificar).

| Ponto / ativo | Ataque do 06 | Veredito | Decisão final do CEO |
|---|---|---|---|
| **PETR4** | especialista dizia COMPRAR dose pequena | AGUARDAR; dose pequena só até R$ 40,73; teto 2% | Aceito: preço 0,8% acima do máximo |
| **BBAS3** | lucro do 3T26 só por crédito de imposto; agro 66% em dia | teto 1%; Quarentena com gatilhos objetivos | Aceito; gatilhos no consenso |
| **PSSA3** | guidance financeiro cortado; 03 AGUARDAR | AGUARDAR, teto 4% | Aceito |
| **KLBN4 / ITSA4 / SAPR4 / BBAS3** | distorções do motor | só rótulo e modo estrito | Aceito; ITSA4 recomendada COMPRAR mesmo com rótulo MANTER |
| **ALZR11 / HSLG11 / CDII11** | cobertura, risco e retorno abaixo do CDI | 4% / 2% alto / 2% | Aceito |
| **LVBI11 → HGLG11** | alerta permanente | fusão concluída; LVBI11 0; fração 0,73 contada | Aceito |
| **roe5a** | BBAS3 e ITSA4 iguais | não corrigir sem fonte | Aceito; pedido aos especialistas |
| **Tesouro 2032 / 2035 / 2045** | motor mandava comprar título não ofertado | registrar risco; decisão do dono | Corrigido: 2035/2045 sem aporte, 2040 cadastrado; dono liberou o 2032 do teto (recebe o aporte de RF) |
| **BBDC3 (comprado)** | DPA em fonte secundária | CALIBRA 3,5% | Aceito |
| **HGLG11 / BTLG11 (comprados)** | diluição da fusão; AGE de 05/01 | 6% / 5% | Aceito |

Vetos novos: nenhum. Quarentena: nenhuma. Trava: KNCR11.

## FIM DO RELATÓRIO
