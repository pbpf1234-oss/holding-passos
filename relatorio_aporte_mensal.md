# Relatório do Comitê — consenso humanizado com aporte simulado de R$ 100.000,00 (15/12/2026)

> Rodada do Comitê de dezembro concluída em 15/12/2026 (pareceres 02, 03 e 05 de 09/12 revisados em 15/12; 04 e 06 de 15/12). Preço único dos ativos: fechamento de 08/12/2026. Números das tabelas gerados por `validar_dados.ps1 -Tabelas` (nenhum número digitado à mão).

## 1. Resumo do CEO

- **Filosofia (ordem do dono, 03/12/2026):** Comitê de Gestores Seniores, sem guilhotinas de planilha. Bloqueio total (R$ 0,00) só quando "o bicho pegou"; o resto recebe peso e teto de exposição calibrados ao risco. Única trava automática: Papel com P/VP > 1,00 (KNCR11, P/VP 1,0009, fica sem aporte neste mês).
- **Ata do consenso (Card 06):** O Comite concorda que nenhum ativo vive o bicho pegou: KLBN4, BBAS3, PETR4, RBVA11 e HSLG11 ficam com peso reduzido (1% a 2%) e nenhum e zerado por indicador isolado. A unica trava automatica mantida e a do Papel com P/VP acima de 1,00 (KNCR11, P/VP 1,0009, por R$ 0,09, a reavaliar com o informe oficial de novembro). Em acoes, o 03 estava certo em KLBN4 (LPA real de 0,07, payout de 257% e caldeira de Otacilio Costa parada) e o 06 contesta o LPA de BBAS3 usado pelo 03 (2,21 contra cerca de 1,75 implicito no guidance). Nao ha erro de escala Unit x PN em KLBN4, SAPR4 nem ALUP4. Em FIIs, HGLG11 7% e LVBI11 3% mantem a pasta da fusao no teto de 10%; KNRI11 cai para 8% porque o pago esta 31% acima do recorrente; todo o Papel esta sem informe oficial de novembro e o peso e provisorio. O parecer 05 foi escrito antes do FOMC e do Copom de 09/12 e precisa de atualizacao. Antes de publicar: corrigir o valor Infinity em carteira_dados.json, o naoRec desatualizado (13 divergencias do validador) e refazer a simulacao do dia 25.
- **Resultado da simulação (aporte de R$ 100.000,00):** distribuído **R$ 100.277,51**, sobra **R$ 0,61**; metas 35/25/22/15/3 cravadas; maior ativo Tesouro IPCA+ 2035 com 7,95%; maior setor Bancos com 9,4%; nenhuma violação de teto; nenhuma compra em ativo de Nível 0. **Modo estrito (só Nível 1):** distribuído R$ 77.383,91, sobra R$ 22.894,21 em caixa.
- **Validador:** ZERO divergências nos dados (premissas × carteira_dados × motor).
- **Ressalvas do CEO (sem maquiagem):** (1) o validador prova consistência aritmética, não a fidelidade das fontes; (2) informes oficiais de novembro de parte do Papel/FI-Infra ainda não confirmados (a trava de KNCR11 é provisória: P/VP acima de 1,00 por R$ 0,09); (3) LPA de BBAS3 = 1,75 segue o guidance e está NÃO CONFIRMADO em balanço; (4) o valor do aporte (R$ 100.000) é o mesmo da simulação de 03/12, para comparação; o aporte real do dia 25 é decisão do dono.

## Simulação do dia 25 — cascata (resultado do motor)


- Patrimônio atual: **R$ 4.565,18** | Aporte: **R$ 100.000,00** | Caixa/trânsito liberado (já incluso no patrimônio): **R$ 278,12** | **Pós-aporte: R$ 104.565,18**
- Teto por ativo (10%): **R$ 10.456,52** | Teto por setor (15%): **R$ 15.684,78** | Verba investível: R$ 100.278,12 | Distribuído: **R$ 100.277,51** | **Sobra não alocada: R$ 0,61**

### Classes no pós-aporte

| Classe | Hoje | Aporte | Pós-aporte | Meta | Banda |
|---|---|---|---|---|---|
| Ações BR | 41,57% | R$ 34.699,42 | **35,00%** | 35% | 30–40% |
| Renda Fixa | 15,92% | R$ 14.957,94 | **15,00%** | 15% | 10–20% |
| Internacional | 9,73% | R$ 25.697,20 | **25,00%** | 25% | 20–30% |
| FIIs | 25,08% | R$ 21.859,16 | **22,00%** | 22% | 17–27% |
| Bitcoin | 1,60% | R$ 3.063,79 | **3,00%** | 3% | 2–4% |
| Caixa / Trânsito | 6,09% | R$ -278,12 | **0,00%** | 0% | 0–10% |

### Compras (Nível 1 = abaixo do teto; Nível 2 = cascata)

| Ativo | Classe | Nível | Qtd | Valor | % pós | Preço | Teto | Nota Final |
|---|---|---|---|---|---|---|---|---|
| Tesouro IPCA+ 2035 | Renda Fixa | 1 | 3.1624 | R$ 8.310,00 | 7,95% | 2.627,75 | — | — |
| VOO | Internacional | 1 | 2.236845 | R$ 8.122,27 | 7,90% | 641,03 | — | — |
| ITSA4 | Ações BR | 2 | 572 | R$ 7.407,40 | 7,16% | 12,95 | 6,17 | 7,38 |
| Tesouro IPCA+ 2045 | Renda Fixa | 1 | 4.8799 | R$ 6.647,94 | 6,36% | 1.362,31 | — | — |
| SPHQ | Internacional | 1 | 13.844661 | R$ 6.301,77 | 6,32% | 80,36 | — | — |
| WEGE3 | Ações BR | 2 | 100 | R$ 4.923,00 | 4,99% | 49,23 | 12,67 | 4,91 |
| PSSA3 | Ações BR | 1 | 106 | R$ 4.435,04 | 4,28% | 41,84 | 42,61 | 8,29 |
| IAU | Internacional | 1 | 11.000452 | R$ 4.285,20 | 4,10% | 68,77 | — | — |
| ABEV3 | Ações BR | 2 | 208 | R$ 3.373,76 | 3,30% | 16,22 | 7,61 | 4,98 |
| VEA | Internacional | 1 | 8.874073 | R$ 3.276,92 | 3,13% | 65,19 | — | — |
| BBSE3 | Ações BR | 2 | 89 | R$ 3.189,76 | 3,08% | 35,84 | 34,84 | 7,36 |
| BTC | Bitcoin | 1 | 0.009036 | R$ 3.063,79 | 3,00% | 339.063,95 | — | — |
| EGIE3 | Ações BR | 2 | 117 | R$ 3.023,28 | 2,94% | 25,84 | 12,19 | 4,34 |
| BTLG11 | FIIs | 1 | 28 | R$ 2.710,40 | 2,68% | 96,80 | 66,91 | 9,23 |
| HGCR11 | FIIs | 1 | 27 | R$ 2.339,01 | 2,24% | 86,63 | 83,23 | 9,23 |
| XLP | Internacional | 1 | 4.441955 | R$ 2.240,63 | 2,14% | 89,05 | — | — |
| HGLG11 | FIIs | 1 | 13 | R$ 1.840,80 | 1,90% | 141,60 | 84,05 | 8,46 |
| KNRI11 | FIIs | 1 | 11 | R$ 1.631,30 | 1,70% | 148,30 | 68,54 | 7,69 |
| ALZR11 | FIIs | 1 | 164 | R$ 1.597,36 | 1,56% | 9,74 | 6,77 | 8,46 |
| BBDC3 | Ações BR | 1 | 121 | R$ 1.548,80 | 1,54% | 12,80 | 15,00 | 8,05 |
| CDII11 | FIIs | 1 | 16 | R$ 1.428,48 | 1,37% | 89,28 | 81,60 | 9,23 |
| HGRE11 | FIIs | 1 | 13 | R$ 1.421,03 | 1,46% | 109,31 | 70,99 | 9,23 |
| KNSC11 | FIIs | 1 | 170 | R$ 1.411,00 | 1,35% | 8,30 | 6,53 | 9,23 |
| HGRU11 | FIIs | 1 | 11 | R$ 1.251,25 | 1,20% | 113,75 | 69,36 | 7,69 |
| CMIG4 | Ações BR | 2 | 113 | R$ 1.248,65 | 1,51% | 11,05 | 7,47 | 6,81 |
| FLRY3 | Ações BR | 2 | 56 | R$ 1.246,00 | 1,23% | 22,25 | 8,76 | 3,89 |
| XPML11 | FIIs | 1 | 13 | R$ 1.161,55 | 1,11% | 89,35 | 60,38 | 7,69 |
| SAPR4 | Ações BR | 2 | 174 | R$ 1.139,70 | 1,12% | 6,55 | 1,83 | 6,28 |
| JSRE11 | FIIs | 1 | 18 | R$ 1.054,80 | 1,12% | 58,60 | 41,62 | 9,23 |
| VWO | Internacional | 1 | 3.395008 | R$ 1.008,28 | 0,96% | 52,43 | — | — |
| JURO11 | FIIs | 1 | 10 | R$ 908,50 | 0,87% | 90,85 | 61,20 | 9,23 |
| VALE3 | Ações BR | 2 | 15 | R$ 879,00 | 0,90% | 58,60 | 38,03 | 6,15 |
| HGBS11 | FIIs | 1 | 46 | R$ 809,60 | 0,84% | 17,60 | 9,46 | 8,46 |
| ALUP4 | Ações BR | 2 | 75 | R$ 804,00 | 0,79% | 10,72 | 5,46 | 4,32 |
| LVBI11 | FIIs | 1 | 8 | R$ 799,04 | 0,86% | 99,88 | 62,02 | 8,46 |
| PMLL11 | FIIs | 1 | 8 | R$ 773,20 | 0,83% | 96,65 | 62,83 | 8,46 |
| PETR4 | Ações BR | 1 | 15 | R$ 608,85 | 0,62% | 40,59 | 40,73 | 7,58 |
| KLBN4 | Ações BR | 2 | 153 | R$ 468,18 | 0,83% | 3,06 | 0,14 | 3,13 |
| IXC | Internacional | 1 | 1.520377 | R$ 462,13 | 0,44% | 53,66 | — | — |
| BBAS3 | Ações BR | 2 | 25 | R$ 404,00 | 0,70% | 16,16 | 5,50 | 3,12 |
| HSLG11 | FIIs | 1 | 4 | R$ 300,76 | 0,36% | 75,19 | 60,38 | 6,92 |
| AFHI11 | FIIs | 1 | 3 | R$ 278,01 | 0,27% | 92,67 | 64,46 | 6,15 |
| RBVA11 | FIIs | 1 | 19 | R$ 143,07 | 0,28% | 7,53 | 5,06 | 6,92 |

### Nível 0 (bloqueio total)

| Ativo | Motivos |
|---|---|
| KNCR11 | TRAVA P/VP > 1,00 (Papel nao paga agio) |

### Auditoria automática

- (a) Sobra não alocada: R$ 0,61 ✅
- (b) Maior ativo pós-aporte: Tesouro IPCA+ 2035 7,95% (teto 10%); violações por ativo: nenhuma ✅
- (b) Maior setor pós-aporte: Bancos 9,40% (teto 15%); violações por setor: nenhuma ✅
- (c) FIIs com nota e preço-teto: 19/19; ETFs com nota e preço: 7/7
- Compras em ativo de Nível 0: nenhuma ✅


### Modo estrito (resumo)

- Patrimônio atual: **R$ 4.565,18** | Aporte: **R$ 100.000,00** | Caixa/trânsito liberado (já incluso no patrimônio): **R$ 278,12** | **Pós-aporte: R$ 104.565,18**
- Teto por ativo (10%): **R$ 10.456,52** | Teto por setor (15%): **R$ 15.684,78** | Verba investível: R$ 100.278,12 | Distribuído: **R$ 77.383,91** | **Sobra não alocada: R$ 22.894,21**
- (a) Sobra não alocada: R$ 22.894,21 ❌
- (b) Maior ativo pós-aporte: Tesouro IPCA+ 2035 7,95% (teto 10%); violações por ativo: nenhuma ✅
- (b) Maior setor pós-aporte: Seguros 6,00% (teto 15%); violações por setor: nenhuma ✅
- (c) FIIs com nota e preço-teto: 19/19; ETFs com nota e preço: 7/7
- Compras em ativo de Nível 0: nenhuma ✅

## 2. Tabelas do motor (geradas por `validar_dados.ps1 -Tabelas`)

### Acoes
| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,06 | 0,19 | 0,14 | 1,50 | 1,58 | Saudável | -1.477,5% | 5,9 | MANTER — OBSERVAÇÃO |
| CMIG4 | 11,05 | 9,34 | 7,47 | 19,00 | 18,46 | Saudável | -18,3% | 7,1 | MANTER |
| BBAS3 | 16,16 | 6,88 | 5,50 | 9,50 | 35,29 | Saudável | -135,0% | 6,5 | MANTER — OBSERVAÇÃO |
| WEGE3 | 49,23 | 16,79 | 14,27 | 12,67 | 12,63 | Saudável | -193,3% | 8,2 | MANTER |
| ITSA4 | 12,95 | 15,49 | 13,17 | 6,17 | 17,90 | Saudável | 16,4% | 10,0 | MANTER |
| ABEV3 | 16,22 | 8,95 | 7,61 | 12,33 | 11,64 | Saudável | -81,3% | 8,2 | MANTER |
| BBDC3 | 12,80 | 18,75 | 15,00 | 24,50 | 30,52 | Saudável | 31,7% | 7,6 | COMPRAR |
| VALE3 | 58,60 | 50,70 | 38,03 | 54,63 | 86,79 | Saudável | -15,6% | 5,9 | MANTER — OBSERVAÇÃO |
| EGIE3 | 25,84 | 15,24 | 12,19 | 18,67 | 26,48 | Saudável | -69,6% | 8,8 | MANTER |
| FLRY3 | 22,25 | 10,95 | 8,76 | 12,00 | 18,06 | Saudável | -103,2% | 7,1 | MANTER |
| PSSA3 | 41,84 | 50,13 | 42,61 | 50,00 | 55,30 | Saudável | 16,5% | 9,4 | COMPRAR |
| PETR4 | 40,59 | 54,31 | 40,73 | 46,00 | 83,48 | Saudável | 25,3% | 6,5 | MANTER — OBSERVAÇÃO |
| BBSE3 | 35,84 | 40,99 | 34,84 | 76,50 | 27,03 | Saudável | 12,6% | 8,2 | MANTER |
| SAPR4 | 6,55 | 7,59 | 6,07 | 1,83 | 14,45 | Saudável | 13,6% | 6,5 | MANTER — OBSERVAÇÃO |
| ALUP4 | 10,72 | 6,82 | 5,46 | 5,50 | 15,13 | Saudável | -57,3% | 6,5 | MANTER — OBSERVAÇÃO |

### FIIs
| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 7,53 | 6,32 | 5,06 | 9,9% | 0,71 | 69% | -19,1% | 9/13 | MANTER |
| KNRI11 | 148,30 | 85,68 | 68,54 | 6,8% | 0,91 | 76% | -73,1% | 10/13 | MANTER |
| HGLG11 | 141,60 | 105,06 | 84,05 | 8,7% | 0,86 | 88% | -34,8% | 11/13 | MANTER |
| JSRE11 | 58,60 | 52,02 | 41,62 | 10,4% | 0,58 | 102% | -12,6% | 12/13 | MANTER |
| HGRE11 | 109,31 | 88,74 | 70,99 | 9,6% | 0,73 | 102% | -23,2% | 12/13 | MANTER |
| LVBI11 | 99,88 | 77,52 | 62,02 | 9,1% | 0,83 | 76% | -28,8% | 11/13 | MANTER |
| BTLG11 | 96,80 | 83,64 | 66,91 | 10,2% | 0,91 | 101% | -15,7% | 12/13 | MANTER |
| PMLL11 | 96,65 | 78,54 | 62,83 | 9,6% | 0,81 | 77% | -23,1% | 11/13 | MANTER |
| HSLG11 | 75,19 | 75,48 | 60,38 | 11,8% | 0,68 | 114% | 0,4% | 9/13 | MANTER |
| HGBS11 | 17,60 | 11,83 | 9,46 | 7,9% | 0,85 | 68% | -48,7% | 11/13 | MANTER |
| ALZR11 | 9,74 | 8,46 | 6,77 | 10,2% | 0,91 | 98% | -15,2% | 11/13 | MANTER |
| XPML11 | 89,35 | 75,48 | 60,38 | 9,9% | 0,85 | 93% | -18,4% | 10/13 | MANTER |
| HGRU11 | 113,75 | 86,70 | 69,36 | 9,0% | 0,88 | 89% | -31,2% | 10/13 | MANTER |
| HGCR11 | 86,63 | 104,04 | 83,23 | 14,1% | 0,89 | 102% | 16,7% | 12/13 | MANTER |
| AFHI11 | 92,67 | 80,58 | 64,46 | 10,2% | 0,97 | 81% | -15,0% | 8/13 | MANTER — OBSERVAÇÃO |
| KNSC11 | 8,30 | 8,16 | 6,53 | 11,6% | 0,95 | 100% | -1,7% | 12/13 | MANTER |
| KNCR11 | 101,94 | 98,94 | 79,15 | 11,4% | 1,00 | 97% | -3,0% | 10/13 | MANTER |
| CDII11 | 89,28 | 102,00 | 81,60 | 13,4% | 0,91 | 100% | 12,5% | 12/13 | MANTER |
| JURO11 | 90,85 | 76,50 | 61,20 | 9,9% | 0,91 | 0% | -18,8% | 12/13 | MANTER |
| IFRI11 | 84,89 | 102,00 | 81,60 | 14,1% | 0,90 | 100% | 16,8% | 12/13 | MANTER |


validar_dados: 1894 verificacoes em 15 acoes + 20 FIIs (11 em custodia + radar com dados completos)
AVISOS (nao reprovam; o Advogado do Diabo deve tratar):
  ! KLBN4 : payout DPA/LPA = 171% (> 100%)
  ! KLBN4 : ROE 12m (4.4%) x ROE 5a (28.9%) divergem > 10 p.p.
  ! BBAS3 : ROE 12m (5.5%) x ROE 5a (18.3%) divergem > 10 p.p.
  ! VALE3 : ROE 12m (16%) x ROE 5a (32.7%) divergem > 10 p.p.
  ! EGIE3 : ROE 12m (13.8%) x ROE 5a (30.2%) divergem > 10 p.p.
  ! BBSE3 : ROE 12m (67.4%) x ROE 5a (78.2%) divergem > 10 p.p.
RESULTADO: ZERO DIVERGENCIAS

## Parecer do Advogado do Diabo

### Ações (15)
| Ativo | Risco real apontado | Evidência | Veredito |
|---|---|---|---|
| ITSA4 | Bazin sobre DPA ordinário (0,37) dá teto de R$ 6,17, bem abaixo do DCF (R$ 13,17). O "extraordinário" de dez/2025 (R$ 0,7754) veio da corrida antes da tributação de dividendos de 2026: tende a não se repetir. ~90% do lucro vem de um só banco. | Card 03 §7 pt. 1; card 02 | **MANTÉM 8%.** Não elevar o DPA na mão: ITSA4 fica no Nível 2 pelo Bazin e o teto de 8% vem do setor Bancos. |
| PSSA3 | Preço máximo (R$ 42,61) está só 1,8% acima do preço (R$ 41,84): margem mínima. Saúde (−34%) e Porto Bank (perdas +48%, guidance pior). Payout alto é modelo asset-light, **não é dividend trap**. | 03 tabela; 02 ficha | **MANTÉM 6%** (compra gradual). |
| BBSE3 | Prêmios Brasilseg −19% no 3T26, guidance cortado; fontes divergem na faixa. Contrato com o BB até 2033 (03) e "NÃO CONFIRMADO" (02): divergência sobre dado central. Payout 87–97% é o modelo, não trap. | 02 x 03 | **MANTÉM 5%.** |
| EGIE3 | Dívida líquida R$ 25,3 bi (3,1x), curtailment de 26%, lucro ajustado −2,1%. O 03 cortou o DCF de 24,81 para 15,24 (o LPA 2,78 tinha ganho não recorrente de R$ 1,26 bi). Preço R$ 25,84 = 2,0x o preço máximo. | 02, 03 | **MANTÉM 5%** (risco de "baixo" para "temporário"). |
| WEGE3 | Melhor negócio, mas P/L ~33 e preço 3,9x o teto Bazin (R$ 12,67): só entra em correção. | 02, 03 | **MANTÉM 7%** (teto de exposição, não de preço). |
| ABEV3 | Preço 2,1x o preço máximo (R$ 7,61); volume Brasil +0,5%; Imposto Seletivo de 4,2% a partir de 02/2027 (MP 1.399/2026, no Congresso), risco que o 02 não citou. 02 COMPRAR x 03 AGUARDAR. | 02 x 03 | **CALIBRA 6% → 5%.** |
| BBDC3 | 02 e 03 discordam do ROAE do 3T26: 15,6% (16,1% "sem" o aumento de capital) contra 16,1% (já com o aumento). **NÃO CONFIRMADO qual vale.** PDD +24%, inadimplência 4,6%. Preço abaixo do preço máximo (R$ 15,00). | 02, 03 | **CALIBRA 3,5%** (02: 3; 03: 4). |
| CMIG4 | Lucro contábil inflado por reversão de R$ 774,6 mi (02) ou R$ 1.071 mi (03): números diferentes para o mesmo evento. Usinas Emborcação/Nova Ponte (2027) sem decisão do MME. Novo presidente em 06/01/2027. | 02 x 03 | **CALIBRA 3,5%** (02: 3,5; 03: 4). |
| VALE3 | Lucro −53%, dívida expandida US$ 16,4 bi, preço 1,5x o preço máximo; passivos de Mariana/Brumadinho. O 03 usa LPA proforma (7,33); o contábil 12m é R$ 0,51 (baixas de US$ 6,3 bi no 4T25). | 03 §7 pt. 3 | **MANTÉM 3%.** |
| PETR4 | 02 AGUARDAR x 03 COMPRAR até R$ 40,73; preço R$ 40,59 está no teto. CVM: preços "controlados"; capex US$ 122 bi. O LPA normalizado (7,91) é bem menor que o de 12m (11,88): o DCF depende dessa escolha. | 02, 03 | **MANTÉM 2%** (risco alto, comprável só até o teto). |
| BBAS3 | **O 03 diz que usar LPA 2,21 é "o caso mais conservador". Não é**: o guidance novo (R$ 9–11 bi ÷ 5,73 bi ações) implica ~R$ 1,75; 2,21 é *maior* e infla DCF, Graham e preço máximo. ROE 12m calculado 7,0% x 2,8% no 3T26. Guidance cortado três vezes; CET1 10,80%. Não é insolvência. | 02 (alerta), 03 §4 | **MANTÉM 2%** e **o CEO deve pedir ao 03 LPA prospectivo ~1,75** (NÃO CONFIRMADO). Com LPA menor o preço máximo de R$ 8,66 cai (o motor refaz). |
| KLBN4 | LPA 12m real R$ 0,07 (não 0,14), ROE 4,4%, payout DPA/LPA **257%** (validador), FCF ≈ zero (02 e 03 divergem: −R$ 1 mi x +R$ 73 mi), alavancagem 3,3x e **explosão da caldeira de Otacílio Costa em 18/11 (~19% da capacidade de papel; até R$ 540 mi de EBITDA, Safra)**. O 02 **não cita o evento e ainda usa o LPA velho** (ROE 8,9%). O dividendo de R$ 0,18 vem de 2025 e não se sustenta: **o Bazin de R$ 2,25 é otimista**. Ainda assim: florestas próprias, dívida alongada até 2033–34, dividendos de R$ 278 mi no 3T26: não é "bicho pegou". | 02, 03, validador | **CALIBRA 3% → 2%** (03 certo). |
| SAPR4 | Sem bug de escala (ver seção própria). Lucro recorrente forte, dívida 0,8x, mas JCP do 1S26 cancelado e precatório em disputa com a Agepar. O Bazin (R$ 1,83) trava o teto por um DPA suspenso; o DCF (R$ 7,59) diz outra coisa. O LPA recorrente 1,13 inclui o 4T25 "derivado por diferença" (03 admite). | 03 §2 | **CALIBRA 3,5%** (02: 3; 03: 4). |
| ALUP4 | Dívida regulatória 3,2x, capex R$ 10,4 bi até 2031, DY ~3%, PN pouco líquida. LPA IFRS (1,04) x regulatório (0,72): pelo regulatório o DCF cairia de 6,82 para 3,58 (03). | 02, 03 | **MANTÉM 2,5%.** |
| FLRY3 | 02 COMPRAR x 03 AGUARDAR (preço 2,5x o preço máximo; ROE 12m 14,3% ≈ ke 14%). Virada real (lucro +42,9%), mas ROE de 5 anos 13,3%. | 02 x 03 | **CALIBRA 3%** (02: 3,5; 03: 3). |

### FIIs de tijolo (13)
| Ativo | Risco real apontado | Evidência | Veredito |
|---|---|---|---|
| HGLG11 + LVBI11 | O 04 dá 8% + 3% = **11% na mesma pasta pós-fusão, acima do teto de 10% por ativo**, contradizendo o próprio texto do 04 ("somados não passam de 10%"). Relação de troca não divulgada. Cobertura 88% usa reserva; CRIs ~15% do PL. | 04 | **CALIBRA HGLG11 7% + LVBI11 3% = 10%.** |
| BTLG11 | Obrigações de aquisição (R$ 159 mi + R$ 280 mi) e AGE até 28/12 (R$ 798,5 mi) elevam a alavancagem; 32% de contratos atípicos. | 04 | **MANTÉM 8%.** |
| KNRI11 | O 04 dá teto 10% e risco "baixo", mas o pago (1,10) está **31% acima do recorrente (~0,84)**: cobertura ~76%, vive de reserva. O próprio 04 diz "espere o pago convergir". Vacância no texto (1,73% física) e no json (4,52%) diverge. | 04 | **CALIBRA 10% → 8%, risco "temporário".** |
| XPML11 | Guidance 0,74–0,84 até jun/27 contra pago 0,80; inadimplência 3,6%; recorrente NÃO CONFIRMADO. | 04 | **MANTÉM 6%.** |
| HGRU11 | Pago 0,95 sobre recorrente ~0,85 (lucro de venda). Fundamento sólido (vacância 0,8%, WAULT 8,9a). | 04 | **MANTÉM 6%.** |
| ALZR11 | Venda Coca-Cola não confirmada; 9ª emissão fracassou; CRIs ~19% do PL. | 04 | **MANTÉM 6%.** |
| HGRE11 | Compras de R$ 787,6 mi (~44% do PL), 10ª emissão fraca, vacância 5,9%. | 04 | **MANTÉM 4%.** |
| HGBS11 / PMLL11 | Cobertura 68% e 77%; PMLL11 troca de administrador. | 04 | **MANTÉM 3% / 3%.** |
| JSRE11 | P/VP 0,58 sem dívida, mas parte do recorrente vem de cotas subordinadas e vacância 9,8%: VP possivelmente otimista. | 04 | **MANTÉM 3%.** |
| HSLG11 | Casas Bahia em recuperação judicial (30,5% → ~22%), 10,7% da ABL vaga em 31/01/27, CRIs 31% do PL. | 04 | **MANTÉM 2%.** |
| RBVA11 | Cobertura 69%, vacância 9,7%, Cogna 27%, CRIs 11,4% do PL. Sem sinal de insolvência. **Primeiro candidato a Quarentena** se o informe confirmar cobertura < 60% e vacância > 12%. | 04 | **MANTÉM 1%.** |

### FIIs de papel e FI-Infra (7)
| Ativo | Risco real apontado | Evidência | Veredito |
|---|---|---|---|
| **Todo o Papel** | **O 04 não obteve o informe oficial de nov/26 de nenhum fundo de Papel.** Todo VP de Papel vem de `premissas.json` (data desconhecida), e a única trava automática (P/VP > 1,00) depende exatamente desse VP. | 04 cabeçalho | Alerta geral: tetos abaixo são provisórios. |
| HGCR11 | Composição, LTV e concentração NÃO CONFIRMADOS, mas o 04 marcou risco "baixo". Cobertura 102%, P/VP 0,89. | 04 | **CALIBRA 6% → 5%, risco "temporário".** |
| AFHI11 | Cobertura ~81% (lucro 0,79 x pago 0,97), abaixo dos 95% do 04; P/VP 0,97 ≤ 1,00: **liberado** no Papel. | 04 | **MANTÉM 2%.** |
| KNSC11 | Informe de nov NÃO CONFIRMADO; `rec` 0,08 = `pago` 0,08 (arredondado, cobertura exata desconhecida). | 04 | **CALIBRA 4% → 3%.** |
| **KNCR11** | P/VP = 101,94 ÷ 101,85 = **1,0009**: a trava dispara por **R$ 0,09**. Outra fonte dá VP 102,48 (P/VP 0,995, liberaria). Pago de nov 1,00 x 1,10 diverge. A premissa anterior do 06 citava P/VP 1,03: obsoleta. | 04 | **MANTÉM a trava (0%)** por ser a única regra automática, mas **a decisão está no nível do ruído**: liberar quando o informe oficial de nov mostrar VP ≥ R$ 101,94. |
| CDII11 | Sem informe de nov; VP ~99,3 (RadarFII, out) x 98,27 na base; renda CDI cai na virada do ciclo. | 04 | **MANTÉM 3%.** |
| JURO11 | **Sem distribuição em nov/26** (pago 0,00; motivo NÃO CONFIRMADO). Cobertura "infinita" no json (ver validador). | 04, carteira_dados | **MANTÉM 2%.** |
| IFRI11 | Só monitorada, sem informe, liquidez ~R$ 2 mi/dia. Teto 0% é política ("só monitorada"), **não Quarentena**. | 04, CLAUDE.md | **MANTÉM 0% (radar).** |

### ETFs, Tesouro e Bitcoin
| Ativo | Risco real apontado | Evidência | Veredito |
|---|---|---|---|
| VOO | CAPE 38x, 8 megacaps = 34% do índice; Fed em alta. | 05 | **MANTÉM 10%.** |
| SPHQ | Pós-aporte chega a 9,94% do patrimônio (alerta amarelo; qualquer alta do preço quebra o teto de 10%). P/L próprio NÃO CONFIRMADO. | 05 | **CALIBRA 10% → 9%.** |
| XLP | Só −2,0% da máxima, +17% no ano, setor a 23,5x: **não é compra anticíclica**, mas recebe o 3º maior peso (17% do bloco). | 05 | **CALIBRA 9% → 8%.** |
| IAU | −30% da máxima, mas −8,8% em 1 mês com Fed subindo: compra parcelada. | 05 | **MANTÉM 9%.** |
| VEA / VWO | VEA: dólar forte. VWO: Fed em alta e sobreposição com Brasil (~66% da carteira). | 05 | **MANTÉM 9% / 6%.** |
| IXC | O 05 diz AGUARDAR mas o motor ainda aloca ~R$ 20: rótulo e dinheiro se contradizem. Energia +37% no ano, Brent caindo. Taxa NÃO CONFIRMADA. | 05 | **CALIBRA 5% → 3%.** |
| Tesouro IPCA+ 2035 / 2032 | Taxa 7,62% / posição travada em 7,60%; sem risco de crédito. | 05 | **MANTÉM 10%.** |
| Tesouro IPCA+ 2045 | AGUARDAR (39 pb abaixo do 2035, duration maior), mas o 05 deu teto 10%. | 05 | **CALIBRA 10% → 8%.** |
| Bitcoin | −59% da máxima, abaixo do preço realizado, saída de ETFs. Teto na meta (3%), nunca 4%. | 05 | **MANTÉM 3%.** |

### Debate de consenso
- **02 x 03 em ações.** Concordamos no núcleo (ITSA4, PSSA3, BBSE3, WEGE3, ABEV3, EGIE3) e em ninguém em Quarentena. O 02 olha o negócio, o 03 olha o preço; onde divergem (ABEV3, FLRY3, PETR4, BBDC3) usei a menor dose que mantém a ação comprável. Em KLBN4 o 03 está certo e o 02 está desatualizado (LPA velho, sem a caldeira). Em BBAS3 o 02 acerta ao alertar que o LPA de 2,21 é incompatível com o guidance, e o 03 não corrigiu.
- **Núcleo de 75–80%.** Pela soma dos tetos finais, o núcleo (8+6+5+5+7+5 = 36 p.p.) tem ~59% do bloco; com o proxy nota³ × teto/10 (notas atuais de `carteira_dados.json`) fica perto de **64%**. É **estimativa minha, NÃO CONFIRMADA**: quem decide é o `motor_aporte.js` (`qNucleoAcoes` = 7,75 em `settings`). Hoje só ITSA4, PSSA3 e BBSE3 têm nota ≥ 7; WEGE3, ABEV3 e EGIE3 têm nota 4,3–5,0 (preço alto). O "núcleo de 75–80%" não se materializa sem o motor separar qualidade do negócio de preço. Rodar `simular_dia25.ps1` antes de publicar.
- **04.** Concordo com o desenho (Tijolo ≥ 60%, Papel enxuto). Discordo de KNRI11 em 10%/baixo e da soma HGLG11+LVBI11 de 11%. Faltam dados oficiais de Papel (fontes bloqueadas, não é culpa do 04), mas o peso deve refletir a incerteza.
- **05.** Boa lógica de RF (IPCA+ 2035) e de ETFs, mas **o parecer foi escrito às 15h28 de 09/12, antes do FOMC (16h) e do Copom (18h30)**. Hoje é 15/12: as decisões, o CPI de 10/12 e a ata do Copom de 15/12 já aconteceram. As "parcelas" condicionadas a esses eventos precisam de atualização antes do aporte.

### Trava P/VP e fusão LVBI11-HGLG11
- **Trava Papel > 1,00:** correta e única. KNCR11 (P/VP 1,0009) é o único travado. HGCR11 0,89, AFHI11 0,97, KNSC11 0,95, CDII11 0,91, JURO11 0,91, IFRI11 0,895 estão abaixo de 1,00. Risco: VP desatualizado.
- **Fusão:** AGEs de 30/12/2025; CVM dispensou o reembolso em 03/11/2026; **relação de troca, data-base e implementação NÃO divulgadas** (04, até 07/12). A troca implícita de ~0,728 por VP é cálculo do 04, não oficial. Peso conjunto limitado a 10% (HGLG11 7% + LVBI11 3%). Se a troca sair abaixo do VP, o cotista do LVBI11 (P/VP 0,83) é diluído: acompanhar o fato relevante.

### KLBN4 e SAPR4 (escala Unit x PN)
**Conclusão: não há erro de escala Unit x PN. O erro era de LPA (KLBN4) e de evento não recorrente (SAPR4).** Conferi a aritmética do 03 e fiz 2 buscas web próprias em 15/12/2026.
- **KLBN4:** LL controladores 12m R$ 451,2 mi ÷ 6.241,48 mi ações = **R$ 0,072**; PL R$ 9.882,9 mi ÷ 6.241,48 = **R$ 1,58**; DPA R$ 0,18 (data-com 15/12/2025). A base antiga (LPA 0,14) estava velha (anterior ao prejuízo de R$ 497 mi do 1T26). **Valores a gravar: LPA 0,07 / VPA 1,58 / DPA 0,18** (já estão em `premissas.json`). Preço R$ 3,06 (08/12, card 03). Teto do motor R$ 0,14 (DCF R$ 0,19 × 0,75): **não plausível como referência** (4,6% do preço), artefato do DCF de FCFE com ROE 4,4%; a referência prática é o Bazin R$ 2,25, **mas ele usa um DPA de 0,18 que o lucro não paga (payout 257%)**. Confirmado por busca própria: lucro 3T26 R$ 393 mi (−18%), dívida líquida R$ 23,977 bi (3,3x), dividendos de R$ 278 mi (Investidor10, brapi, euqueroinvestir, out/2026). **LPA/VPA por PN: NÃO CONFIRMADO em fonte própria após 2 buscas** (as páginas só trazem a unit KLBN11); a confirmação vem da aritmética do 03 com Fundamentus/DdM.
- **SAPR4:** LPA contábil 12m 511,4 ÷ 1.511,2 = R$ 0,34 (correto, mas contaminado pelo prejuízo de R$ 505 mi do 2T26 por causa do precatório); **LPA recorrente 1,13** = (1.348 + 361) ÷ 1.511,2; **VPA 12.406,4 ÷ 1.511,2 = R$ 8,21**; DPA 0,11 (JCP 0,1125/PN, 30/12/2025). Busca própria: HG Brasil mostrava VPA R$ 8,17 em 17/07/2026 e preço R$ 6,97 em 03/08/2026, coerentes com R$ 8,21 e R$ 6,55. LPA da SAPR4 e preço de dezembro: **NÃO CONFIRMADO em fonte própria após 2 buscas** (fontes: Status Invest, Investidor10, HG Brasil, BB Investalk; o Status Invest mostra 0,81, que parece ser de outra série). **Valores a gravar: LPA 1,13 / VPA 8,21 / DPA 0,11.** Teto do motor R$ 1,83 (Bazin sobre JCP cancelado): trava artificial; DCF R$ 7,59 e preço máximo R$ 6,07 mostram a Sanepar perto do preço justo. Risco: o 4T25 usado sem ajuste pode deixar o 1,13 levemente alto.

### Saída do validador
Comando: `validar_dados.ps1 -SemRelatorio` em 15/12/2026, **exit 1**:
```
validar_dados: 1654 verificacoes em 15 acoes + 20 FIIs (11 em custodia + radar com dados completos)
AVISOS (nao reprovam; o Advogado do Diabo deve tratar):
  ! KLBN4 : payout DPA/LPA = 257% (> 100%)
  ! KLBN4 : ROE 12m (4.4%) x ROE 5a (28.9%) divergem > 10 p.p.
  ! BBAS3 : ROE 12m (7%) x ROE 5a (18.3%) divergem > 10 p.p.
  ! VALE3 : ROE 12m (16%) x ROE 5a (32.7%) divergem > 10 p.p.
  ! EGIE3 : ROE 12m (13.8%) x ROE 5a (30.2%) divergem > 10 p.p.
  ! BBSE3 : ROE 12m (67.4%) x ROE 5a (78.2%) divergem > 10 p.p.
RESULTADO: 13 DIVERGENCIA(S)
  - KNRI11 : rec + naoRec (1) nao fecha com o pago (1.1)
  - HGLG11 : rec + naoRec (1.24) nao fecha com o pago (1.17)
  - JSRE11 : rec + naoRec (0.51) nao fecha com o pago (0.5)
  - HGRE11 : rec + naoRec (0.87) nao fecha com o pago (0.85)
  - LVBI11 : rec + naoRec (0.98) nao fecha com o pago (1)
  - BTLG11 : rec + naoRec (0.85) nao fecha com o pago (0.81)
  - PMLL11 : rec + naoRec (0.77) nao fecha com o pago (1)
  - HSLG11 : rec + naoRec (0.77) nao fecha com o pago (0.65)
  - HGBS11 : rec + naoRec (0.136) nao fecha com o pago (0.17)
  - HGRU11 : rec + naoRec (1) nao fecha com o pago (0.95)
  - HGCR11 : rec + naoRec (1.02) nao fecha com o pago (1)
  - KNCR11 : rec + naoRec (0.97) nao fecha com o pago (1)
  - JURO11 : rec + naoRec (0.75) nao fecha com o pago (0)
```
**Causa provável:** o 04 enviou `naoRec: null` e o `aplicar_pareceres.ps1` mantém o valor anterior ("dado nulo = mantém"), então o `naoRec` antigo foi somado ao `rec` novo (HGLG11: rec 1,03 + naoRec 0,21 = 1,24 ≠ pago 1,17). O CEO deve gravar `naoRec` explícito na **fonte** (`premissas.json`), não ajustar o resultado na mão. **Outro achado:** `carteira_dados.json` contém `"cobertura": Infinity` (JURO11, ~linha 5558), **JSON inválido**: `JSON.parse` falha (reproduzi com Node) e o app não carrega a versão nova. Corrigir no `valuation.ps1` (cobertura com pago 0 → `null`).

### Contradições entre pareceres
1. **ABEV3, FLRY3, BBSE3:** 02 COMPRAR x 03 AGUARDAR. **BBDC3 e PETR4:** 02 AGUARDAR x 03 COMPRAR.
2. **KLBN4:** 02 usa ROE 8,9% (LPA velho) e não cita a caldeira; 03 usa 4,4% e a caldeira. FCF do 3T26: −R$ 1 mi (02) x +R$ 73 mi (03).
3. **BBDC3:** ROAE 15,6% (02) x 16,1% (03); o 03 diz "já com aumento de capital", o 02 diz "sem".
4. **CMIG4:** reversão de provisão R$ 774,6 mi (02) x R$ 1.071 mi (03).
5. **BBSE3:** contrato com o BB até 2033 (03) x "NÃO CONFIRMADO" (02).
6. **04 interno:** HGLG11 8% + LVBI11 3% = 11% x "somados não passam de 10%"; KNRI11 vacância 1,73% (texto) x 4,52% (json).
7. **05:** IXC "AGUARDAR" com alocação; base de patrimônio (R$ 4.590,48 em 08/12; Internacional R$ 470,11) já desatualizada: `carteira_dados.json` de 15/12 mostra total R$ 4.584,91 e Internacional R$ 463,83. Base do 05 (aporte R$ 1.000 + caixa R$ 267,28) x simulação do dia 25 (R$ 100.000): os valores por ativo do 05 não são o aporte real. As 3 inconsistências aritméticas que o 05 apontou (offshore US$ 0,72; `contas.brasil` R$ 137,25; coluna "Atual na ordem" do CLAUDE.md) **continuam sem resolução**.
8. **Premissa antiga:** o `consenso` atual de KNCR11 em `premissas.json` fala em P/VP 1,03; o 04 novo diz 1,001. O consenso deste parecer substitui o anterior.

### Auditoria final do dia 25
Li `saida/simulacao_dia25.md` (gerada em **03/12/2026**, aporte R$ 100.000, patrimônio R$ 4.643,58); ela **não reflete** os pareceres de 09–15/12, o `carteira_dados.json` de 15/12 nem os tetos novos. **Não refiz a conta ponta a ponta** (não rodei o motor; sou só leitura). Marco o que li e o que NÃO foi refeito.
- **(a) Sobra:** na simulação de 03/12, **R$ 5,28 não alocados** (marcado ❌ pelo próprio relatório). Refazer.
- **(b) Tetos 10%/ativo e 15%/setor:** simulação de 03/12: maior ativo VOO 8,06%, maior setor Bancos 8,71%, sem violações. **NÃO REFEITO** com os tetos novos.
- **(c) Classes 35/25/22/15/3:** na simulação de 03/12 fecham em 35,00 / 25,00 / 22,00 / 15,00 / 3,00%. Hoje (carteira de 15/12): Ações 41,4% (acima da banda 30–40%), Internacional 10,1% (abaixo de 20%), Bitcoin ~1,6% (abaixo de 2%).
- **(d) Papel ≤ 40% / Tijolo ≥ 60% pós-aporte:** **NÃO REFEITO.** Pelos tetos finais: Tijolo 62 p.p. e Papel 15 p.p. somados (Papel ~19%): folga ampla, mas teto não é alocação.
- **(e) 7 ETFs com preço real e pesos distintos:** o 05 traz preços do Yahoo de 09/12 (VOO 664,27; SPHQ 83,26; XLP 90,85; IAU 70,94; VEA 67,93; VWO 53,95; IXC 57,54) e pesos distintos (25/23/17/15/10/6/4). A simulação de 03/12 usa outros preços (VOO 679,57; SPHQ 84,03; XLP 91,68). Atualizar `premissas.json`/`cotacoes.json`.
- **(f) Bloqueados a R$ 0,00:** KNCR11 (P/VP 1,0009, trava do Papel) e IFRI11 (radar por política). Nenhum "bicho pegou".
- **(g) Fonte única app x json x relatório:** **QUEBRADA** hoje: `carteira_dados.json` é JSON inválido (Infinity), o validador reprova com 13 divergências e o `comite.ata` atual ainda cita Quarentenas antigas.
- **(h) O que impede publicar:** ver abaixo.

### Pontos que o CEO deve corrigir antes de publicar
1. **Corrigir `"cobertura": Infinity`** (JURO11) no `valuation.ps1` e regerar `carteira_dados.json` com JSON válido.
2. **Corrigir `naoRec` desatualizado** na fonte (`premissas.json`) e levar o validador a **ZERO DIVERGENCIAS** (exit 0).
3. **Pedir ao 05 a atualização pós-FOMC/Copom/CPI/ata de 15/12** e refazer o rateio com patrimônio e aporte reais.
4. **Pedir ao 03 o LPA de BBAS3** coerente com o guidance (~1,75, NÃO CONFIRMADO) e uma resposta sobre o DPA de KLBN4 (payout 257%).
5. **Rodar `simular_dia25.ps1` (normal e `-Estrito`)** com este consenso e conferir sobra, tetos, Papel ≤ 40% e o peso do núcleo de ações (meta ~75–80%, estimado ~64%).
6. **Decidir ITSA4 (DPA):** recomendo manter 0,37 (o extraordinário de 2025 foi pontual).
7. **Informe oficial de nov/26 do Papel** (7 fundos): sem ele o VP e a trava de KNCR11 são provisórios.
8. **Responder por escrito** onde o CEO divergir deste parecer (HGLG11+LVBI11 = 10%; KNRI11 8%; KLBN4 2%) e preencher `comite.ata`.
9. **Reconciliar** as 3 inconsistências aritméticas apontadas pelo 05.

### Postura de gestor (resumo do 06)
- **AGUARDAR KLBN4 PORQUE** o lucro 12m é R$ 0,07/ação, o payout 257% e a caldeira parou: sobe com LPA recorrente > R$ 0,20 e dívida < 3x.
- **AGUARDAR BBAS3 PORQUE** o LPA de 2,21 sobrestima o lucro de 2026–27; peso mínimo até dois trimestres de inadimplência agro em queda.
- **CHEGOU A HORA DE COMPRAR ITSA4 E PSSA3 PORQUE** têm margem de preço e ROE acima de 17%, com dose gradual na PSSA3 (margem de 1,8%).
- **CHEGOU A HORA DE COMPRAR HGLG11 (7%) PORQUE** P/VP 0,86 e vacância 3,2%, com a fusão ainda por definir.
- **AGUARDAR KNCR11 PORQUE** a trava dispara por R$ 0,09; reavaliar com o informe de nov.


## Decisões do CEO sobre os pontos levantados pelo 06

1. **`cobertura: Infinity` (JURO11, mês sem distribuição):** corrigido no motor (`valuation.ps1`) e no validador: com pago = 0 a cobertura fica nula. `carteira_dados.json` voltou a ser JSON válido.
2. **`naoRec` desatualizado:** o 04 corrigiu o json (rec + naoRec = pago) e as contradições internas (KNRI11 vacância; HGLG11 + LVBI11). Validador: ZERO divergências.
3. **Atualização macro de 09 a 15/12:** o 05 revisou o parecer (FOMC, Copom, CPI/IPCA, preços dos ETFs, IXC, contas).
4. **BBAS3 e KLBN4:** o 03 revisou: BBAS3 LPA 1,75 (guidance, NÃO CONFIRMADO); KLBN4 DPA recorrente 0,12 com LPA 0,07.
5. **Simulação refeita** com este consenso: ver acima (sobra R$ 0,61, sem violação de tetos; Papel = 27,7% do bloco de FIIs pós-aporte, limite 40%).
6. **ITSA4 (DPA):** mantido 0,37, como o 06 recomendou (o extraordinário de 2025 foi pontual).
7. **Informe oficial de novembro do Papel:** pendente onde o 04 marcou NÃO CONFIRMADO; a trava de KNCR11 vale até o informe confirmar P/VP ≤ 1,00.
8. **Onde o CEO diverge do 06:** em nenhum ponto. O CEO adota integralmente o consenso final do 06 (HGLG11 7% + LVBI11 3% = 10% na pasta da fusão; KNRI11 8%; KLBN4 2%).
9. **Inconsistências aritméticas do 05:** reconciliadas pelo 05 na revisão de 15/12.

## 3. Pendências do dono

- Autorizar a publicação deste Comitê (commit + push + aviso no celular).
- Definir o valor real do aporte do dia 25 (a simulação usa R$ 100.000,00 apenas como referência).
