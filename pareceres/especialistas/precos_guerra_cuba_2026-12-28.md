# Quadro de preços: ataque dos EUA a Cuba (28/12/2026)

**Rigel (07, Engenheiro de Dados e Cotações).** Coleta em **28/12/2026, das 09:41 às 09:43 UTC (06:41 às 06:43 BRT)**.
Fontes de dados (nenhuma de notícia): Yahoo Finance chart API v8 (mesma do `historico.js`/`cotacoes.js`), Mercado Bitcoin API v4 (BTC em R$, mesma do `cotacoes.js`), BCB SGS 1 (PTAX) e 432 (Selic), Tesouro dos EUA (Daily Treasury Par Yield Curve). Sem dado = "sem dado"; nada foi estimado.

**Leitura obrigatória antes de usar os números:**
1. **Calendário:** 25/12/2026 foi sexta-feira (Natal) e 26/12 foi sábado: **não houve pregão na "sexta 26/12"**. O último pregão nos EUA foi **24/12 (meio período)**; na B3 foi **23/12** (fechada em 24 e 25/12). O "fechamento anterior" dos futuros é o ajuste de 24/12.
2. **Só futuros (CME/ICE), câmbio offshore e cripto já negociaram depois do ataque.** Bolsas à vista (B3, NYSE), Treasuries à vista e todos os ativos da carteira mostram o **último pregão antes do evento**. A variação deles é a de 23/12 (B3) ou 24/12 (NY) e **não mede o impacto do ataque**. B3 abre às 10h BRT; NY às 11h30 BRT.
3. **Rolagem de contrato:** Brent contínuo (BZ=F) e gás natural contínuo (NG=F) trocaram de vencimento hoje. A variação do contínuo engana; use as linhas "mesmo contrato".

## Energia e frete
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| Petróleo Brent (contínuo) | BZ=F | 88,41 | 28/12/2026, 04:31 GMT-5 | 90,80 (24/12/2026) | -2,63% | **Troca de contrato**: o contínuo passou de fev/27 para mar/27; os -2,6% são efeito da rolagem, não do mercado. Ver linhas por contrato. |
| Brent fev/27 | BZG27.NYM | 90,77 | 28/12/2026, 04:30 GMT-5 | 90,80 (24/12/2026) | -0,03% | Mesmo contrato: variação real |
| Brent mar/27 | BZH27.NYM | 88,38 | 28/12/2026, 04:32 GMT-5 | 88,22 (24/12/2026) | +0,18% | Mesmo contrato: variação real |
| Petróleo WTI (fev/27) | CL=F | 81,05 | 28/12/2026, 04:31 GMT-5 | 80,93 (24/12/2026) | +0,15% | Contínuo = CLG27, mesmo contrato |
| Gás natural (contínuo) | NG=F | 2,905 | 28/12/2026, 04:31 GMT-5 | 3,444 (24/12/2026) | -15,65% | **Troca de contrato**: o contínuo passou de jan/27 para fev/27; -15,7% mistura rolagem. Queda real por contrato: cerca de -7%. |
| Gás natural jan/27 | NGF27.NYM | 3,196 | 28/12/2026, 04:31 GMT-5 | 3,444 (24/12/2026) | -7,20% | Mesmo contrato |
| Gás natural fev/27 | NGG27.NYM | 2,905 | 28/12/2026, 04:32 GMT-5 | 3,125 (24/12/2026) | -7,04% | Mesmo contrato |
| Óleo para aquecimento (diesel NY) | HO=F | 3,2043 | 28/12/2026, 04:31 GMT-5 | 3,1600 (24/12/2026) | +1,40% |  |
| Gasolina RBOB | RB=F | 2,4338 | 28/12/2026, 04:31 GMT-5 | 2,4180 (24/12/2026) | +0,65% |  |
| Frete seco (ETF BDRY, proxy de frete) | BDRY | 14,86 | 24/12/2026, 13:00 GMT-5 | 14,83 (23/12/2026) | +0,20% | ETF de futuros de frete, não é o índice Baltic Dry; último pregão 24/12 |
| Índice Baltic Dry (BDI) | — | sem dado | — | — | — | Sem fonte aberta |

## Metais
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| Ouro (contínuo fev/27) | GC=F | 3.616,00 | 28/12/2026, 04:31 GMT-5 | 3.646,70 (24/12/2026) | -0,84% |  |
| Ouro fev/27 | GCG27.CMX | 3.615,20 | 28/12/2026, 04:32 GMT-5 | 3.646,70 (24/12/2026) | -0,86% | Mesmo contrato |
| Prata | SI=F | 41,975 | 28/12/2026, 04:31 GMT-5 | 42,424 (24/12/2026) | -1,06% |  |

## Câmbio e Bitcoin
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| Dólar USD/BRL (offshore) | BRL=X | 5,6483 | 28/12/2026, 08:00 GMT+0 | 5,6452 (24/12/2026) | +0,05% | Mercado de Londres; B3 ainda fechada. PTAX 24/12 (BCB SGS 1) = 5,6779 → contra a PTAX: -0,52% |
| PTAX venda (BCB) | SGS 1 | 5,6779 | 24/12/2026 (último boletim) | 5,6568 (23/12) | +0,37% | Fonte oficial; PTAX de hoje sai às 13h BRT |
| Índice do dólar DXY | DX-Y.NYB | 106,359 | 28/12/2026, 04:31 GMT-5 | 106,060 (24/12/2026) | +0,28% |  |
| Bitcoin em US$ | BTC-USD | 48.284,31 | 28/12/2026, 09:41 UTC | 49.236,99 (27/12/2026) | -1,93% | Fechamento anterior = candle diário de 27/12 (UTC) |
| Bitcoin em R$ | Mercado Bitcoin BTC-BRL | 276.236,00 | 28/12/2026, 06:42 BRT | 283.999,00 (abertura da janela de 24 h) | -2,73% | Yahoo não tem BTC-BRL (404); fonte = Mercado Bitcoin (mesma do `cotacoes.js`). Mín. 24 h 270.001, máx. 287.316 |

## Juros
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| Treasury 10 anos (Yahoo ^TNX) | ^TNX | 5,028 | 24/12/2026, 13:59 GMT-6 | 5,028 (23/12/2026) | +0,00% | Mercado à vista dos EUA ainda não abriu hoje; último dado 24/12 |
| Treasury 10 anos (Tesouro dos EUA, oficial) | Daily Par Yield | 5,04% | 24/12/2026 (fechamento) | 5,03% (23/12) | +0,01 p.p. | home.treasury.gov |
| Treasury 2 anos (Tesouro dos EUA, oficial) | Daily Par Yield | 4,85% | 24/12/2026 (fechamento) | 4,86% (23/12) | -0,01 p.p. | home.treasury.gov |
| Treasury 5 anos | ^FVX | 4,862 | 24/12/2026, 13:59 GMT-6 | 4,869 (23/12/2026) | -0,14% | Último dado 24/12 |
| T-Bill 13 semanas | ^IRX | 4,330 | 24/12/2026, 13:59 GMT-6 | 4,335 (23/12/2026) | -0,12% | Último dado 24/12 |
| Selic meta (BCB) | SGS 432 | 13,75% a.a. | vigente | — | — | BCB SGS 432 |
| DI futuro / curva prefixada Brasil | — | sem dado | — | — | — | Sem fonte aberta automática; B3 abre às 9h BRT |

## Bolsas
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| Futuro S&P 500 (mar/27) | ES=F | 7.456,25 | 28/12/2026, 04:31 GMT-5 | 7.494,25 (24/12/2026) | -0,51% |  |
| Futuro Nasdaq 100 (mar/27) | NQ=F | 27.986,50 | 28/12/2026, 04:31 GMT-5 | 28.272,50 (24/12/2026) | -1,01% |  |
| Ibovespa | ^BVSP | 166.987,44 | 23/12/2026, 18:17 BRT | 165.945,00 (22/12/2026) | +0,63% | **Pregão de hoje ainda não abriu** (abre 10h BRT). Último pregão 23/12 (B3 fechada 24 e 25/12); variação é a de 23/12, anterior ao ataque |
| EWZ (Brasil em NY) | EWZ | 30,32 | 24/12/2026, 13:00 GMT-5 | 30,23 (23/12/2026) | +0,30% | Último pregão 24/12 (meio período); NY abre 11h30 BRT |

## Carteira: ações B3 (preço em R$; último pregão 23/12, antes do ataque)
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| PETR4 | PETR4.SA | 41,04 | 23/12/2026, 18:05 BRT | 40,80 (22/12/2026) | +0,59% |  |
| VALE3 | VALE3.SA | 55,10 | 23/12/2026, 18:05 BRT | 54,94 (22/12/2026) | +0,29% |  |
| KLBN4 | KLBN4.SA | 2,81 | 23/12/2026, 18:05 BRT | 2,71 (22/12/2026) | +3,69% |  |
| WEGE3 | WEGE3.SA | 47,09 | 23/12/2026, 18:05 BRT | 46,93 (22/12/2026) | +0,34% |  |
| CMIG4 | CMIG4.SA | 10,87 | 23/12/2026, 18:05 BRT | 11,04 (22/12/2026) | -1,54% |  |
| BBAS3 | BBAS3.SA | 14,44 | 23/12/2026, 18:05 BRT | 14,50 (22/12/2026) | -0,41% |  |
| BBDC3 | BBDC3.SA | 13,07 | 23/12/2026, 18:05 BRT | 12,94 (22/12/2026) | +1,00% |  |
| ITSA4 | ITSA4.SA | 12,82 | 23/12/2026, 18:05 BRT | 12,70 (22/12/2026) | +0,94% |  |
| ABEV3 | ABEV3.SA | 14,99 | 23/12/2026, 18:05 BRT | 14,89 (22/12/2026) | +0,67% |  |
| EGIE3 | EGIE3.SA | 26,19 | 23/12/2026, 18:05 BRT | 25,99 (22/12/2026) | +0,77% |  |
| FLRY3 | FLRY3.SA | 21,87 | 23/12/2026, 18:05 BRT | 21,98 (22/12/2026) | -0,50% |  |
| PSSA3 | PSSA3.SA | 40,32 | 23/12/2026, 18:05 BRT | 40,07 (22/12/2026) | +0,62% |  |
| BBSE3 | BBSE3.SA | 36,26 | 23/12/2026, 18:05 BRT | 35,82 (22/12/2026) | +1,23% |  |
| SAPR4 | SAPR4.SA | 6,56 | 23/12/2026, 18:05 BRT | 6,69 (22/12/2026) | -1,94% |  |
| ALUP4 | ALUP4.SA | 10,51 | 23/12/2026, 17:49 BRT | 10,66 (22/12/2026) | -1,41% |  |

## Carteira: FIIs com posição (R$)
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| RBVA11 | RBVA11.SA | 7,77 | 23/12/2026, 18:00 BRT | 7,68 (22/12/2026) | +1,17% |  |
| KNRI11 | KNRI11.SA | 157,96 | 23/12/2026, 18:05 BRT | 155,20 (22/12/2026) | +1,78% |  |
| HGLG11 | HGLG11.SA | 148,72 | 23/12/2026, 18:04 BRT | 146,91 (22/12/2026) | +1,23% |  |
| JSRE11 | JSRE11.SA | 59,27 | 23/12/2026, 18:00 BRT | 58,71 (22/12/2026) | +0,95% |  |
| HGRE11 | HGRE11.SA | 110,89 | 23/12/2026, 18:04 BRT | 105,24 (22/12/2026) | +5,37% |  |
| BTLG11 | BTLG11.SA | 98,00 | 23/12/2026, 18:03 BRT | 96,50 (22/12/2026) | +1,55% |  |
| PMLL11 | PMLL11.SA | 98,60 | 23/12/2026, 18:00 BRT | 96,00 (22/12/2026) | +2,71% |  |
| HSLG11 | HSLG11.SA | 79,99 | 23/12/2026, 18:03 BRT | 77,48 (22/12/2026) | +3,24% |  |
| HGBS11 | HGBS11.SA | 17,87 | 23/12/2026, 18:03 BRT | 17,62 (22/12/2026) | +1,42% |  |
| ALZR11 | ALZR11.SA | 9,85 | 23/12/2026, 18:04 BRT | 9,56 (22/12/2026) | +3,03% |  |

## Carteira: Internacional
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| GPUS11 | GPUS11.SA | 126,25 | 23/12/2026, 18:15 BRT | 125,39 (22/12/2026) | +0,69% | B3, R$ |
| GOLD11 | GOLD11.SA | 21,20 | 23/12/2026, 18:15 BRT | 21,07 (22/12/2026) | +0,62% | B3, R$ |
| MUND11 | MUND11.SA | 104,03 | 23/12/2026, 18:15 BRT | 103,18 (22/12/2026) | +0,82% | B3, R$ |
| SPHQ | SPHQ | 84,55 | 24/12/2026, 13:00 GMT-5 | 84,08 (23/12/2026) | +0,56% | NYSE, US$; último pregão 24/12 |
| VOO | VOO | 680,68 | 24/12/2026, 13:00 GMT-5 | 675,39 (23/12/2026) | +0,78% | NYSE, US$; último pregão 24/12 |

## Radar FIIs (saldo zero)
| Item | Símbolo | Último | Hora da cotação | Fechamento anterior (data) | Var. % | Observação |
|---|---|---|---|---|---|---|
| LVBI11 | LVBI11.SA | 102,50 | 14/12/2026, 18:04 BRT | 100,40 (11/12/2026) | +2,09% | Último negócio no Yahoo em 14/12; motivo não conferido nesta coleta (há a fusão LVBI11 → HGLG11 em andamento) |
| XPML11 | XPML11.SA | 91,03 | 23/12/2026, 18:04 BRT | 87,67 (22/12/2026) | +3,83% |  |
| HGRU11 | HGRU11.SA | 118,19 | 23/12/2026, 18:04 BRT | 115,78 (22/12/2026) | +2,08% |  |
| HGCR11 | HGCR11.SA | 88,87 | 23/12/2026, 18:03 BRT | 86,00 (22/12/2026) | +3,34% |  |
| AFHI11 | AFHI11.SA | 93,49 | 23/12/2026, 18:03 BRT | 91,79 (22/12/2026) | +1,85% |  |
| KNSC11 | KNSC11.SA | 8,43 | 23/12/2026, 18:04 BRT | 8,26 (22/12/2026) | +2,06% |  |
| KNCR11 | KNCR11.SA | 104,10 | 23/12/2026, 18:03 BRT | 103,00 (22/12/2026) | +1,07% |  |
| CDII11 | CDII11.SA | 90,53 | 23/12/2026, 18:00 BRT | 90,34 (22/12/2026) | +0,21% |  |
| JURO11 | JURO11.SA | 93,30 | 23/12/2026, 18:00 BRT | 93,50 (22/12/2026) | -0,21% |  |
| IFRI11 | IFRI11.SA | 85,50 | 23/12/2026, 17:54 BRT | 86,00 (22/12/2026) | -0,58% |  |

