# Como o mercado reagiu: ataque dos EUA a Cuba (28/12/2026, tarde)

**Rigel (Engenheiro de Dados e Cotações).** Coleta em **28/12/2026, 12h17 de Brasília (15h17 UTC)**. Continua o quadro da manhã (`pareceres/especialistas/precos_guerra_cuba_2026-12-28.md`, 06h43).
Fontes (nenhuma de notícia): Yahoo Finance chart API v8 (mesma do `historico.js`/`cotacoes.js`), Mercado Bitcoin API v4 (BTC em R$), BCB PTAX (Olinda, boletins do dia), **B3 (cotacao.b3.com.br, DI1 futuro)**, Tesouro Transparente (base oficial de preços e taxas do Tesouro Direto). User-Agent identificado; nada contornado. Sem dado = "sem dado"; nada estimado.

**Leitura obrigatória:**
1. **Atraso:** as cotações da B3 no Yahoo têm **cerca de 15 min de atraso** (hora 12h02 = negócio de ~11h47 a 12h02). Índices e ações de NY no Yahoo vieram com hora 12h16-12h17 (quase em tempo real); os futuros (CME/ICE) com hora 12h07 (~10 min de atraso).
2. **Fechamento anterior:** B3 = **23/12** (B3 fechada em 24 e 25/12); NY e futuros = **24/12** (meio período); BTC em US$ = candle diário de 27/12 (UTC).
3. **Pregão em andamento:** B3 abriu às 10h e NY às 11h30. Os números são **parciais** (cerca de 2 h de B3 e 45 min de NY); o fechamento pode ser outro.
4. **Contrato do Brent:** o contínuo BZ=F já é **mar/27** (mesmo preço do BZH27.NYM). A comparação certa é BZH27 contra o próprio ajuste de 24/12 (88,22), não contra o contínuo antigo de fev/27 (90,80).

## 1. Mercado em geral
| Item | Símbolo | Último | Hora (Brasília) | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| Ibovespa | ^BVSP | 166.261,84 | 28/12 12:02 | 166.987,00 (23/12) | -0,43% | B3, ~15 min de atraso; mín./máx. do dia 165.165,73 / 166.983,94 |
| Dólar à vista (USD/BRL) | BRL=X | 5,6766 | 28/12 12:17 | 5,6452 (24/12) | +0,56% | Yahoo. **Atenção:** a base 5,6452 é o fechamento de Londres de 24/12, abaixo da PTAX de 24/12 (5,6779); contra a PTAX o dólar está quase parado (ver linha abaixo) |
| PTAX (BCB, boletim intermediário) | PTAX USD | 5,6726 | 28/12 12:08 | 5,6779 (PTAX fechamento 24/12) | -0,09% | Fonte oficial. Abertura 10:07 = 5,6677; 11:09 = 5,6654. PTAX final de hoje sai ~13h |
| Índice do dólar (DXY) | DX-Y.NYB | 106,414 | 28/12 12:07 | 106,060 (24/12) | +0,33% |  |
| Petróleo Brent mar/27 | BZH27.NYM | 87,88 | 28/12 12:07 | 88,22 (24/12) | -0,39% | Mesmo contrato: variação real. Mín./máx. 87,14 / 89,40 |
| Brent fev/27 (vence agora) | BZG27.NYM | 90,14 | 28/12 12:06 | 90,80 (24/12) | -0,73% | Contrato em fim de vida, pouco negócio |
| Petróleo WTI fev/27 | CL=F | 80,03 | 28/12 12:07 | 80,93 (24/12) | -1,11% |  |
| Ouro (fev/27) | GC=F | 3.605,20 | 28/12 12:07 | 3.646,70 (24/12) | -1,14% | US$/onça |
| Prata | SI=F | 41,935 | 28/12 12:07 | 42,424 (24/12) | -1,15% |  |
| Gás natural (contínuo) | NG=F | 2,788 | 28/12 12:07 | 3,444 (24/12) | -19,05% | Contínuo trocou de jan/27 para fev/27 (rolagem); não comparar direto |
| Bitcoin em US$ | BTC-USD | 48.505,20 | 28/12 12:17 | 49.236,99 (27/12) | -1,49% | Contra o candle de 27/12 |
| Bitcoin em R$ | Mercado Bitcoin BTC-BRL | 276.866 | 28/12 12:17 | 284.180 (abertura da janela de 24 h) | -2,57% | Mín./máx. 24 h 270.001 / 287.316; Yahoo não tem BTC-BRL |
| S&P 500 (à vista) | ^GSPC | 7.405,58 | 28/12 12:17 | 7.430,93 (24/12) | -0,34% | NY abriu 11h30 |
| Nasdaq Composite (à vista) | ^IXIC | 25.037,03 | 28/12 12:17 | 25.187,15 (24/12) | -0,60% |  |
| Futuro S&P 500 (mar/27) | ES=F | 7.453,00 | 28/12 12:07 | 7.494,25 (24/12) | -0,55% | De manhã (06h31) estava -0,51% |
| Treasury 10 anos (% a.a.) | ^TNX | 5,032 | 28/12 12:02 | 5,028 (24/12) | +0,08% | Variação da taxa: +0,004 p.p. |
| VIX (medo em NY) | ^VIX | 16,67 | 28/12 12:02 | 14,82 (24/12) | +12,48% | Sobe quando o mercado compra proteção |
| EWZ (Brasil em NY, US$) | EWZ | 30,028 | 28/12 12:17 | 30,320 (24/12) | -0,96% |  |

## 2. Juros no Brasil
**DI futuro (B3, cotacao.b3.com.br, mensagem das 12h17 de 28/12; taxa % a.a.).** O ajuste anterior é o de 23/12. Subir a taxa = mercado pede mais juro (ruim para preço de títulos e de ativos de renda).
| Contrato | Vencimento | Taxa agora | Ajuste anterior (23/12) | Variação | Mín. / Máx. do dia | Contratos negociados |
|---|---|---|---|---|---|---|
| DI1F27 | 04/01/2027 | 13,654 | 13,657 | -0,3 centésimos | 13,652 / 13,654 | 41 |
| DI1F28 | 03/01/2028 | 13,500 | 13,487 | +1,3 centésimos | 13,480 / 13,525 | 74.712 |
| DI1F29 | 02/01/2029 | 13,370 | 13,349 | +2,1 centésimos | 13,335 / 13,385 | 57.391 |
| DI1F31 | 02/01/2031 | 13,600 | 13,558 | +4,2 centésimos | 13,550 / 13,615 | 35.866 |
| DI1F33 | 03/01/2033 | 13,775 | 13,723 | +5,2 centésimos | 13,715 / 13,790 | 11.156 |

**Tesouro IPCA+ 2032 (base oficial Tesouro Transparente):** a base **ainda não tem 28/12**. Último dia publicado: **23/12/2026**, taxa de compra 7,39% a.a. + IPCA, taxa de venda 7,51% a.a., PU de venda R$ 3197,12. (Dias anteriores: 22/12 = 7,43%/7,55%; 21/12 = 7,47%/7,59%.)
**Selic meta:** 13,75% a.a. (BCB SGS 432, quadro da manhã).

## 3. Carteira: Ações (B3, R$)
| Ativo | Símbolo | Último | Hora (Brasília) | Fechamento anterior (data) | Var. % | Volume até agora ÷ média diária 20 pregões |
|---|---|---|---|---|---|---|
| KLBN4 | KLBN4.SA | 2,81 | 28/12 12:02 | 2,81 (23/12) | +0,00% | 23% |
| CMIG4 | CMIG4.SA | 10,79 | 28/12 12:02 | 10,87 (23/12) | -0,74% | 11% |
| BBAS3 | BBAS3.SA | 14,43 | 28/12 12:02 | 14,44 (23/12) | -0,07% | 16% |
| WEGE3 | WEGE3.SA | 47,20 | 28/12 12:02 | 47,09 (23/12) | +0,23% | 11% |
| ITSA4 | ITSA4.SA | 12,81 | 28/12 12:02 | 12,82 (23/12) | -0,08% | 10% |
| ABEV3 | ABEV3.SA | 15,01 | 28/12 12:02 | 14,99 (23/12) | +0,13% | 8% |
| BBDC3 | BBDC3.SA | 13,10 | 28/12 12:02 | 13,07 (23/12) | +0,23% | 8% |
| VALE3 | VALE3.SA | 54,87 | 28/12 12:02 | 55,10 (23/12) | -0,42% | 11% |
| EGIE3 | EGIE3.SA | 26,03 | 28/12 12:01 | 26,19 (23/12) | -0,61% | 9% |
| FLRY3 | FLRY3.SA | 21,57 | 28/12 12:02 | 21,87 (23/12) | -1,37% | 5% |
| PSSA3 | PSSA3.SA | 40,51 | 28/12 12:02 | 40,32 (23/12) | +0,47% | 10% |
| PETR4 | PETR4.SA | 41,33 | 28/12 12:02 | 41,04 (23/12) | +0,71% | 11% |
| BBSE3 | BBSE3.SA | 36,48 | 28/12 12:02 | 36,26 (23/12) | +0,61% | 8% |
| SAPR4 | SAPR4.SA | 6,46 | 28/12 12:02 | 6,56 (23/12) | -1,52% | 24% |
| ALUP4 | ALUP4.SA | 10,41 | 28/12 11:59 | 10,51 (23/12) | -0,95% | 55% |

## 3. Carteira: FIIs com posição (B3, R$)
| Ativo | Símbolo | Último | Hora (Brasília) | Fechamento anterior (data) | Var. % | Volume até agora ÷ média diária 20 pregões |
|---|---|---|---|---|---|---|
| RBVA11 | RBVA11.SA | 7,69 | 28/12 12:02 | 7,77 (23/12) | -1,03% | 21% |
| KNRI11 | KNRI11.SA | 156,98 | 28/12 12:02 | 157,96 (23/12) | -0,62% | 43% |
| HGLG11 | HGLG11.SA | 147,91 | 28/12 12:02 | 148,72 (23/12) | -0,54% | 56% |
| JSRE11 | JSRE11.SA | 59,31 | 28/12 12:02 | 59,27 (23/12) | +0,07% | 29% |
| HGRE11 | HGRE11.SA | 109,88 | 28/12 12:01 | 110,89 (23/12) | -0,91% | 38% |
| BTLG11 | BTLG11.SA | 97,50 | 28/12 12:02 | 98,00 (23/12) | -0,51% | 33% |
| PMLL11 | PMLL11.SA | 98,38 | 28/12 12:02 | 98,60 (23/12) | -0,22% | 33% |
| HSLG11 | HSLG11.SA | 78,99 | 28/12 12:01 | 79,99 (23/12) | -1,25% | 7% |
| HGBS11 | HGBS11.SA | 17,68 | 28/12 12:02 | 17,87 (23/12) | -1,06% | 35% |
| ALZR11 | ALZR11.SA | 9,69 | 28/12 12:02 | 9,85 (23/12) | -1,62% | 54% |

## 3. Carteira: Internacional (B3 em R$; SPHQ e VOO em NY, US$)
| Ativo | Símbolo | Último | Hora (Brasília) | Fechamento anterior (data) | Var. % | Volume até agora ÷ média diária 20 pregões |
|---|---|---|---|---|---|---|
| GPUS11 | GPUS11.SA | 127,05 | 28/12 12:01 | 126,25 (23/12) | +0,63% | 13% |
| GOLD11 | GOLD11.SA | 21,12 | 28/12 12:02 | 21,20 (23/12) | -0,38% | 13% |
| MUND11 | MUND11.SA | 104,35 | 28/12 12:02 | 104,03 (23/12) | +0,31% | 47% |
| SPHQ | SPHQ | 84,53 | 28/12 12:16 | 84,55 (24/12) | -0,03% | 8% |
| VOO | VOO | 677,97 | 28/12 12:17 | 680,68 (24/12) | -0,40% | 16% |

## 3. Carteira: Radar FIIs (saldo zero, só referência)
| Ativo | Símbolo | Último | Hora (Brasília) | Fechamento anterior (data) | Var. % | Volume até agora ÷ média diária 20 pregões |
|---|---|---|---|---|---|---|
| LVBI11 | LVBI11.SA | 102,50 | 14/12 18:04 | 100,40 (11/12) | +2,09% | Sem negócio desde 14/12 (fusão LVBI11 → HGLG11 em andamento); não é cotação de hoje |
| XPML11 | XPML11.SA | 90,20 | 28/12 12:02 | 91,03 (23/12) | -0,91% | 40% |
| HGRU11 | HGRU11.SA | 118,33 | 28/12 12:02 | 118,19 (23/12) | +0,12% | 44% |
| HGCR11 | HGCR11.SA | 89,15 | 28/12 12:01 | 88,87 (23/12) | +0,32% | 30% |
| AFHI11 | AFHI11.SA | 93,04 | 28/12 12:00 | 93,49 (23/12) | -0,48% | 20% |
| KNSC11 | KNSC11.SA | 8,41 | 28/12 12:02 | 8,43 (23/12) | -0,24% | 32% |
| KNCR11 | KNCR11.SA | 103,80 | 28/12 12:02 | 104,10 (23/12) | -0,29% | 26% |
| CDII11 | CDII11.SA | 90,90 | 28/12 12:02 | 90,53 (23/12) | +0,41% | 17% |
| JURO11 | JURO11.SA | 93,00 | 28/12 12:01 | 93,30 (23/12) | -0,32% | 23% |
| IFRI11 | IFRI11.SA | 84,34 | 28/12 12:02 | 85,50 (23/12) | -1,36% | 24% |

## 4. Destaques da carteira hoje (até ~12h, parcial)
**5 maiores altas:** PETR4 +0,71% · GPUS11 +0,63% · BBSE3 +0,61% · PSSA3 +0,47% · MUND11 +0,31%
**5 maiores quedas:** ALZR11 -1,62% · SAPR4 -1,52% · FLRY3 -1,37% · HSLG11 -1,25% · HGBS11 -1,06%

**Ligados ao tema Cuba/petróleo/dólar (estudo da manhã):**
| Ativo | Var. % hoje | Leitura do dado (fato, não opinião) |
|---|---|---|
| ABEV3 | +0,13% | Tem JV em Cuba (Bucanero), desconsolidada desde 1T26: ação estável, sem sinal de reação |
| PETR4 | +0,71% | Petróleo: Brent mar/27 caiu 0,39% e WTI 1,11%, mas a ação sobe (o petróleo não explica a alta hoje) |
| VALE3 | -0,42% | Dólar e bolsa global (minério não medido aqui) |
| KLBN4 | +0,00% | Exportadora (dólar): parada no preço de 23/12 |
| WEGE3 | +0,23% | Exportadora (dólar): leve alta |
| GOLD11 | -0,38% | Ouro: o ouro em US$ caiu 1,1%; o dólar ficou quase parado (PTAX -0,09%); GOLD11 caiu menos que o ouro (-0,38%; bases diferentes: GOLD11 contra 23/12, ouro contra 24/12) |

**Resumo em linguagem simples:** até o meio-dia o mercado reagiu **pouco**. Sinais de cautela: VIX (índice do medo) +12,5% (de 14,82 para 16,67, ainda nível baixo), Nasdaq -0,60%, S&P 500 -0,34%, dólar quase parado contra o real (+0,56% no Yahoo contra a base de Londres, mas -0,09% na PTAX oficial das 12h08 contra a PTAX de 24/12), Ibovespa -0,43%. **O petróleo não subiu: caiu** (Brent mar/27 -0,39%, WTI -1,11%), e o ouro também caiu (-1,1%), o que não é o padrão de "fuga para proteção". Juros no Brasil praticamente parados (DI jan/28 +1,3 centésimo; jan/29 +2,1). Na carteira, nenhum ativo passa de ±2%; os FIIs devolvem parte da alta forte de 23/12.

## 5. Volume (pregão fino?)
- **B3:** com cerca de 2 h de um pregão de 8 h (10h às 18h; ~25% do dia), o normal seria ver ~25% do volume médio. A maioria das ações está entre **8% e 23%** (PETR4 11%, VALE3 11%, ITSA4 10%, ABEV3 8%, BBAS3 16%, KLBN4 23%) → **pregão fino, típico da semana entre Natal e Ano-Novo.** O Yahoo não traz o volume financeiro do Ibovespa (volume = 0); sem dado.
- **NY:** VOO com 16% e EWZ com 10% do volume médio após ~45 min de 6,5 h (~12% do dia) → volume perto do normal para VOO, fraco no EWZ. O volume do S&P 500 no Yahoo (índice) não é confiável para essa conta.
- **DI futuro:** DI1F28 com 74.712 contratos e DI1F29 com 57.391 até 12h17 (B3); sem média de referência coletada → sem conclusão.
- **Observação:** a média de 20 pregões já inclui dias de dezembro; ritmo do dia é aproximação simples (volume até agora ÷ média do dia inteiro), sem estimar o fechamento.

## 6. Bloco para o Prumo
```json
[
 {
  "ticker": "KLBN4",
  "preco": 2.81,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0,
  "fechamentoAnterior": 2.81,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (KLBN4.SA), ~15 min de atraso"
 },
 {
  "ticker": "CMIG4",
  "preco": 10.79,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.74,
  "fechamentoAnterior": 10.87,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (CMIG4.SA), ~15 min de atraso"
 },
 {
  "ticker": "BBAS3",
  "preco": 14.43,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.07,
  "fechamentoAnterior": 14.44,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (BBAS3.SA), ~15 min de atraso"
 },
 {
  "ticker": "WEGE3",
  "preco": 47.2,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.23,
  "fechamentoAnterior": 47.09,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (WEGE3.SA), ~15 min de atraso"
 },
 {
  "ticker": "ITSA4",
  "preco": 12.81,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.08,
  "fechamentoAnterior": 12.82,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (ITSA4.SA), ~15 min de atraso"
 },
 {
  "ticker": "ABEV3",
  "preco": 15.01,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.13,
  "fechamentoAnterior": 14.99,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (ABEV3.SA), ~15 min de atraso"
 },
 {
  "ticker": "BBDC3",
  "preco": 13.1,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.23,
  "fechamentoAnterior": 13.07,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (BBDC3.SA), ~15 min de atraso"
 },
 {
  "ticker": "VALE3",
  "preco": 54.87,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.42,
  "fechamentoAnterior": 55.1,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (VALE3.SA), ~15 min de atraso"
 },
 {
  "ticker": "EGIE3",
  "preco": 26.03,
  "moeda": "BRL",
  "hora": "2026-12-28T12:01-03:00",
  "varPct": -0.61,
  "fechamentoAnterior": 26.19,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (EGIE3.SA), ~15 min de atraso"
 },
 {
  "ticker": "FLRY3",
  "preco": 21.57,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -1.37,
  "fechamentoAnterior": 21.87,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (FLRY3.SA), ~15 min de atraso"
 },
 {
  "ticker": "PSSA3",
  "preco": 40.51,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.47,
  "fechamentoAnterior": 40.32,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (PSSA3.SA), ~15 min de atraso"
 },
 {
  "ticker": "PETR4",
  "preco": 41.33,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.71,
  "fechamentoAnterior": 41.04,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (PETR4.SA), ~15 min de atraso"
 },
 {
  "ticker": "BBSE3",
  "preco": 36.48,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.61,
  "fechamentoAnterior": 36.26,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (BBSE3.SA), ~15 min de atraso"
 },
 {
  "ticker": "SAPR4",
  "preco": 6.46,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -1.52,
  "fechamentoAnterior": 6.56,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (SAPR4.SA), ~15 min de atraso"
 },
 {
  "ticker": "ALUP4",
  "preco": 10.41,
  "moeda": "BRL",
  "hora": "2026-12-28T11:59-03:00",
  "varPct": -0.95,
  "fechamentoAnterior": 10.51,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (ALUP4.SA), ~15 min de atraso"
 },
 {
  "ticker": "RBVA11",
  "preco": 7.69,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -1.03,
  "fechamentoAnterior": 7.77,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (RBVA11.SA), ~15 min de atraso"
 },
 {
  "ticker": "KNRI11",
  "preco": 156.98,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.62,
  "fechamentoAnterior": 157.96,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (KNRI11.SA), ~15 min de atraso"
 },
 {
  "ticker": "HGLG11",
  "preco": 147.91,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.54,
  "fechamentoAnterior": 148.72,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (HGLG11.SA), ~15 min de atraso"
 },
 {
  "ticker": "JSRE11",
  "preco": 59.31,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.07,
  "fechamentoAnterior": 59.27,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (JSRE11.SA), ~15 min de atraso"
 },
 {
  "ticker": "HGRE11",
  "preco": 109.88,
  "moeda": "BRL",
  "hora": "2026-12-28T12:01-03:00",
  "varPct": -0.91,
  "fechamentoAnterior": 110.89,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (HGRE11.SA), ~15 min de atraso"
 },
 {
  "ticker": "BTLG11",
  "preco": 97.5,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.51,
  "fechamentoAnterior": 98,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (BTLG11.SA), ~15 min de atraso"
 },
 {
  "ticker": "PMLL11",
  "preco": 98.38,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.22,
  "fechamentoAnterior": 98.6,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (PMLL11.SA), ~15 min de atraso"
 },
 {
  "ticker": "HSLG11",
  "preco": 78.99,
  "moeda": "BRL",
  "hora": "2026-12-28T12:01-03:00",
  "varPct": -1.25,
  "fechamentoAnterior": 79.99,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (HSLG11.SA), ~15 min de atraso"
 },
 {
  "ticker": "HGBS11",
  "preco": 17.68,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -1.06,
  "fechamentoAnterior": 17.87,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (HGBS11.SA), ~15 min de atraso"
 },
 {
  "ticker": "ALZR11",
  "preco": 9.69,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -1.62,
  "fechamentoAnterior": 9.85,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (ALZR11.SA), ~15 min de atraso"
 },
 {
  "ticker": "GPUS11",
  "preco": 127.05,
  "moeda": "BRL",
  "hora": "2026-12-28T12:01-03:00",
  "varPct": 0.63,
  "fechamentoAnterior": 126.25,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (GPUS11.SA), ~15 min de atraso"
 },
 {
  "ticker": "GOLD11",
  "preco": 21.12,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": -0.38,
  "fechamentoAnterior": 21.2,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (GOLD11.SA), ~15 min de atraso"
 },
 {
  "ticker": "MUND11",
  "preco": 104.35,
  "moeda": "BRL",
  "hora": "2026-12-28T12:02-03:00",
  "varPct": 0.31,
  "fechamentoAnterior": 104.03,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Yahoo Finance chart v8 (MUND11.SA), ~15 min de atraso"
 },
 {
  "ticker": "SPHQ",
  "preco": 84.525,
  "moeda": "USD",
  "hora": "2026-12-28T12:16-03:00",
  "varPct": -0.03,
  "fechamentoAnterior": 84.55,
  "dataFechamentoAnterior": "2026-12-24",
  "fonte": "Yahoo Finance chart v8 (SPHQ)"
 },
 {
  "ticker": "VOO",
  "preco": 677.97,
  "moeda": "USD",
  "hora": "2026-12-28T12:17-03:00",
  "varPct": -0.4,
  "fechamentoAnterior": 680.68,
  "dataFechamentoAnterior": "2026-12-24",
  "fonte": "Yahoo Finance chart v8 (VOO)"
 },
 {
  "ticker": "BTC",
  "preco": 276866,
  "moeda": "BRL",
  "hora": "2026-12-28T12:17-03:00",
  "varPct": -2.57,
  "fechamentoAnterior": 284180,
  "dataFechamentoAnterior": "abertura da janela de 24 h",
  "fonte": "Mercado Bitcoin API v4 (BTC-BRL)"
 },
 {
  "ticker": "USDBRL",
  "preco": 5.6766,
  "moeda": "BRL",
  "hora": "2026-12-28T12:17-03:00",
  "varPct": 0.56,
  "fechamentoAnterior": 5.6452,
  "dataFechamentoAnterior": "2026-12-24",
  "fonte": "Yahoo Finance chart v8 (BRL=X); PTAX 28/12 12:08 = 5.6726"
 },
 {
  "ticker": "Tesouro IPCA+ 2032",
  "preco": null,
  "moeda": "BRL",
  "hora": null,
  "varPct": null,
  "fechamentoAnterior": 3197.12,
  "dataFechamentoAnterior": "2026-12-23",
  "fonte": "Tesouro Transparente: sem dado de 28/12 (último PU de venda 23/12 = 3197,12; taxa venda 7,51%)"
 }
]
```

## FIM DO PARECER
