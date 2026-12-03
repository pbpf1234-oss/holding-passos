# Parecer 02 — Mesa Ações — Qualitativo (Buffett & Cerrado) — RODADA DIA 25 (simulação 03/12/2026)
Escopo: 15 ações da custódia (tickers exatos, nunca units). Somente leitura de `premissas.json`/`valuation.ps1`. Pesquisa web **nova** nesta emissão (3T26, divulgado out–nov/2026); nada foi copiado ou restaurado de arquivo.

## Transparência sobre as fontes
- Os números vêm de **imprensa financeira e análises de corretoras** (Genial, BB Investalk, Seudinheiro, Investidor10, Visnoinvest, Trademap, Money Times, InfoMoney, Brapi etc.). **Não abri os releases de RI/CVM/B3**: tudo é **fonte secundária, NÃO CONFIRMADO em fonte primária**. Divergências entre fontes estão sinalizadas.
- Muitos veículos citam units/outra classe (KLBN11, SAPR11, ALUP11, BBDC4, ITUB4). LPA/DPA por ação do ticker exato continuam pendentes de conferência no RI.
- ROE por ano (5 anos), ROIC e Owner Earnings por ação **não foram levantados** de forma sistemática; os pilares 3 e 4 usam o que o 3T26 mostrou (ROE do trimestre, alavancagem, caixa livre). Notas Buffett são julgamento qualitativo.
- Preços/múltiplos vêm de `premissas.json` (base do Comitê), salvo onde indicado cotação citada pela imprensa (BBAS3 ~R$ 15,28 e ABEV3 R$ 14,55 após os balanços).
- Escala dos pilares 0–10. `moatClasse`: Forte ≥ 8; Médio 6–7; Fraco ≤ 5. `statusSugerido` segue `01_POLICY.md` (seção de status): **Quarentena** = fato negativo/corte de dividendo/guidance ruim/nota < 7, sem aporte até revisão; **Perda de Fundamento** = quebra de tese, fraude/RJ/default ou 2 comitês seguidos em quarentena (venda só por decisão explícita, parecer Bull vs. Bear).

## TAREFA 1 — Quarentena de KLBN4, BBAS3 e SAPR4 (fatos novos do 3T26)
| Ativo | Fatos novos (fonte secundária) | Veredito | `statusSugerido` |
|---|---|---|---|
| **KLBN4** | Lucro R$ 393 mi (−18%); EBITDA ajustado R$ 1,856 bi (−12%), margem 33%; dívida líquida R$ 23,98 bi, alavancagem 3,3x (3,2x no 2T26: a queda trimestral parou); caixa livre do trimestre R$ 73 mi (vs. R$ 699 mi); pressão de custos (El Niño R$ 111/t, insumos/fretes R$ 66/t) e real forte. Ponto positivo: financiamento do Puma II alongado (A Loan 2034, B Loan 2033; SOFR+2,04%), proventos R$ 1,2 bi em 12 meses (DY ~5,2%) | **PERMANECE em Quarentena.** Nada que a tire (alavancagem > 2,5x, FCF fraco). Atenção: se for a 2ª quarentena consecutiva (a carteira já aponta "2ª quarentena" e ~9% do patrimônio), a regra de `01_POLICY.md` converte para Perda de Fundamento — **CIO deve checar o histórico dos comitês**. Qualitativamente a tese (custo-caixa baixo, integrada) está intacta, só sem gatilho de saída. | **Quarentena** (regra pode escalar para Perda de Fundamento) |
| **BBAS3** | Lucro ajustado ~R$ 1,27 bi (−66,5%; Genial: lucro antes do imposto negativo); ROE 2,8% (9M 6,2%); perda esperada R$ 22,4 bi, agro R$ 12,2 bi (+45% t/t); inadimplência 90+ 6,08%, agro 6,92%; **guidance 2026 cortado de R$ 18–22 bi para R$ 9–11 bi**, carteira de 2026 de −2% a 0%; payout 30%→25% (2026–27), sem dividendos intermediários em 2027; Basileia 13,45% (abaixo da projeção da Genial de 13,94%), CET1 10,8% pressionado por créditos tributários deduzidos; Genial vê o pico de provisões migrando para o 4T26 e 2027 mais incerto | **NÃO SAI: escala.** É quebra de tese (guidance cortado pela metade + corte de payout + capital apertado + controlador estatal), não só fato negativo. | **Perda de Fundamento — Avaliar Venda** (somente parecer Bull vs. Bear; sem venda automática, sem aporte) |
| **SAPR4** | Lucro R$ 302,6 mi (+22,8%), ex-precatório R$ 398 mi (+52%); EBITDA R$ 732 mi (pró-forma −6,6%); 9M26 R$ 150,1 mi (−91,3%) por R$ 952,7 mi de passivo regulatório no 2T26; **sem JCP no 1S26**, sem dividendo extraordinário (CEO); política prevê 25–50% do lucro; alavancagem 3,31x (4,79x no 2T26; 0,7x no 1T26: oscila pelo passivo regulatório, metodologia incerta); reajuste tarifário 2,4993%; privatização descartada (XP rebaixou para neutro); leilão de R$ 2 bi no Norte do PR teve uma única proposta | **PERMANECE em Quarentena.** O lucro do trimestre melhorou, mas a tese de proventos (corte de JCP) e a possível re-rating por privatização continuam sem sustentação. Gatilho de saída: retomada do JCP e desfecho do precatório. Mesmo alerta de 2ª quarentena de KLBN4 se aplicável. | **Quarentena** |

## TAREFA 2 — Revisão do Cerrado (bits 2–15) de BBAS3 e ALUP4
Bit 1 é automático por `roe5a`; 16–17 são do motor. Ordem dos bits: 2 margem/eficiência · 3 dívida/Basileia · 4 lucro estável 5a · 5 lucro positivo 10a · 6 dividendos 10a · 7 DY médio 5a ≥ 5% · 8 > 20 anos · 9 líder/vice · 10 moat · 11 governança · 12 sem estatal · 13 liquidez · 14 setor perene · 15 gestão.

### BBAS3 — de `111011111110111` para `111011111010110` (2 bits alterados: 10 e 15)
| Bit | Antes | Depois | Justificativa |
|---|---|---|---|
| 2 eficiência < 45% | 1 | **1 (mantido)** | Eficiência do BB é historicamente baixa; provisão não entra no índice. NÃO CONFIRMADO para 3T26. |
| 3 Basileia > 13% | 1 | **1 (mantido, no limite)** | Basileia 13,45% (Genial), mas CET1 ~10,8% e projeção da casa era 13,94%: **bit frágil**, vira 0 se o 4T26 empurrar o capital abaixo de 13%. |
| 4 lucro estável 5a | 0 | **0 (mantido)** | Lucro −66,5% no trimestre; guidance 2026 R$ 9–11 bi. |
| 5 lucro positivo 10a | 1 | **1 (mantido, em risco)** | Lucro ajustado ainda positivo (R$ 1,27 bi no 3T26, 9M com ROE 6,2%); lucro antes do imposto foi negativo no 3T26 segundo a Genial e no 1S26 segundo o Safra. 2026 fechará positivo pelo guidance (R$ 9–11 bi), mas é o bit mais próximo de virar. |
| 6 dividendos 10a | 1 | **1 (mantido)** | Segue pagando (payout mínimo de 25%). |
| 7 DY médio 5a ≥ 5% | 1 | **1 (mantido)** | Histórico dos 5 anos permanece alto; o DY prospectivo cai e deve derrubar o bit nos próximos 2 comitês. |
| 8 > 20 anos | 1 | **1** | Fundado em 1808. |
| 9 líder/vice | 1 | **1** | Um dos maiores bancos do país; líder em agro. |
| 10 moat claro | 1 | **0 (ALTERADO)** | A franquia de agro e folha era o moat; o 3T26 mostra que ela gerou a pior perda de crédito em 5 trimestres (agro R$ 12,2 bi de perda esperada, 6,92% de inadimplência) e a administração cita "risco moral" nas renegociações. Moat não protegeu o retorno (ROE 2,8%). |
| 11 governança NM/N2 | 1 | **1** | Novo Mercado. |
| 12 sem controle estatal | 0 | **0 (mantido)** | União controla; renegociações do agro via MP 1.376 ilustram a interferência. |
| 13 liquidez | 1 | **1** | Alta liquidez. |
| 14 setor perene | 1 | **1** | Bancos. |
| 15 gestão alinhada, sem escândalos | 1 | **0 (ALTERADO)** | Guidance de 2026 caiu de R$ 18–22 bi para R$ 9–11 bi no mesmo ano e o analista do Itaú BBA e o BTG esperam novos cortes; falha de projeção/gestão de risco de crédito e corte de payout. Não é escândalo, mas "gestão alinhada" não se sustenta (conservador). |
Nota do Cerrado (bits 2–15 + auto): BBAS3 deixa de ser compra permitida.

### ALUP4 — mantido `110111010111011` (nenhum bit alterado)
O −72,7% do 3T26 é **efeito de base**: o 3T25 teve R$ 1.009,1 mi não recorrentes na Transnorte (TNE) por arbitragem/reequilíbrio; no 3T26 a TNE rendeu R$ 9,6 mi. O resultado **regulatório (BRGAAP) foi R$ 214,2 mi (−2,6%)** com receita regulatória de transmissão +12,2% e receita líquida consolidada +22,1% (R$ 1,18 bi). Fontes divergem no lucro consolidado (R$ 375,4 mi/+3,8% numa; R$ 210,8 mi/−60,4% noutra) — **NÃO CONFIRMADO**.
| Bit | Valor | Justificativa |
|---|---|---|
| 2 margem líquida > 10% | **1 (mantido)** | Lucro societário R$ 133,5 mi sobre receita R$ 1,18 bi = ~11,3%; regulatório maior. |
| 3 dívida controlada | **0 (mantido)** | Dívida líquida ~R$ 9,7 bi; a razão dívida líquida/EBITDA de 18,4x citada por uma fonte está distorcida pela queda do EBITDA societário (R$ 527 mi vs. R$ 985 mi), mas a alavancagem estrutural de transmissora segue alta. |
| 4 lucro estável 5a | **1 (mantido)** | Pela ótica regulatória o lucro é estável; o IFRS oscila por eventos de reequilíbrio (3T25). Bit frágil: se o comitê preferir IFRS, vira 0. |
| 5 lucro positivo 10a | **1 (mantido)** | Sem prejuízo reportado. |
| 6 dividendos 10a | **1 (mantido)** | Dividendos intercalares de R$ 69,2 mi aprovados (R$ 0,07 ON/PN; R$ 0,21 unit). |
| 7 DY médio 5a ≥ 5% | **0 (mantido)** | DY ~3% pelos dados do Comitê. |
| 8 > 20 anos | **1** | Mais de 20 anos. |
| 9 líder/vice | **0 (mantido)** | Não é líder (State Grid/Taesa/Isa CTEEP maiores). |
| 10 moat | **1 (mantido)** | Concessões longas, RAP indexada à inflação. |
| 11 governança | **1 (mantido)** | Nível 2/tag along (NÃO CONFIRMADO). |
| 12 sem estatal | **1** | Controle privado. |
| 13 liquidez > R$ 10 mi/dia | **0 (mantido)** | Não confirmado; ALUP4 (PN) é menos líquida que a unit. |
| 14 setor perene | **1** | Transmissão regulada. |
| 15 gestão | **1 (mantido)** | Sem escândalo; arbitragem da TNE é questão regulatória, não de conduta. |

## TAREFA 3 — Fatos novos do 3T26 e notas Buffett (15 ações)
| Ticker | Fato do 3T26 (fonte secundária) | Fonte |
|---|---|---|
| ITSA4 | Lucro recorrente ~R$ 5,1 bi (+25%), ROE 21,1%; 9M R$ 13,9 bi (+16%); dívida líquida R$ 901 mi. Itaú: ROE 23,6%, lucro R$ 12,6 bi | [Visnoinvest](https://visnoinvest.com.br/news/16342/itausa-itsa4-registra-lucro-recorrente-de-r-51-bi-no-3t26), [Forbes](https://forbes.com.br/geral/2026/11/itau-unibanco-tem-lucro-liquido-recorrente-de-r126-bi-no-3o-tri/) |
| BBDC3 | Lucro ~R$ 7,1 bi (+14,6%), ROAE 16,1% (Money Times) / 15,2% (Genial); inadimplência 90d 4,6%; provisões +24,3% | [Money Times](https://moneytimes.com.br/lucro-do-bradesco-bbdc4-3t26-rentabilidade-roe-expectativas-miql/) |
| BBAS3 | ver Tarefa 1 | [Seudinheiro](https://seudinheiro.com/2026/empresas/banco-do-brasil-bbas3-lucro-rentabilidade-roe-no-3t26-inadimplencia-ainda-desafia-recuperacao-do-banco-miql/), [Genial](https://analisa.genialinvestimentos.com.br/acoes/BBAS3/Banco-do-Brasil-BBAS3--Resultado-3T26-Lucro-Antes-do-Imposto-Negativo-e-Corte-Relevante-no-Guidance/) |
| WEGE3 | Lucro ~R$ 1,67 bi (+0,9%), abaixo do consenso; margem EBITDA 21,6%; exterior 62,5% da receita; ação caiu >7% | [Seudinheiro](https://www.seudinheiro.com/2026/empresas/weg-wege3-amarga-queda-no-ibovespa-com-balanco-pressionado-por-dolar-e-tarifas-exagero-ou-sinal-de-alerta-lmrs/) |
| ABEV3 | Lucro ajustado R$ 4,39 bi (+14,3%); reportado R$ 4,36 bi (−10,2%); receita R$ 21,5 bi (+3,6%, orgânica +7,6%), volume +0,8%; caixa líquido R$ 19,2 bi; **recompra de até 190 mi de ações**; EBITDA abaixo do esperado (cerveja Brasil fraca); ação R$ 14,55 (−4,4%) | [Investidor10](https://investidor10.com.br/noticias/ambev-abev3-lucra-r-4-4-bi-no-3t26-e-anoncia-recompra-de-acoes-123585/) |
| KLBN4 | ver Tarefa 1 | [DGABC](https://www.dgabc.com.br/Noticia/4365460/lucro-liquido-da-klabin-cai-18-e-atinge-r-393-milhoes-no-3-trimestre), [Investidor10](https://investidor10.com.br/noticias/klabin-klbn11-menos-endividada-gestao-alonga-prazo-e-reduz-juros-123279/) |
| VALE3 | Lucro US$ 1,25 bi (−53%), abaixo do consenso; EBITDA US$ 3,5 bi (−20%); dívida líquida expandida ~US$ 16,4 bi; sem dividendo extraordinário, prioriza recompra; cobre +66% | [Seudinheiro](https://www.seudinheiro.com/2026/empresas/com-minerio-de-ferro-e-petroleo-jogando-contra-vale-vale3-ve-lucro-cair-54-para-us-1255-bilhao/) |
| PETR4 | Lucro ~R$ 39,7–39,8 bi (+21,5% a/a, −24% t/t); dividendos R$ 15,3 bi (R$ 1,187/ação), ~38% do lucro, abaixo da política/expectativa; dívida líquida US$ 57,8 bi; forma do provento até 10/12/2026 | [Investidor10](https://investidor10.com.br/noticias/petrobras-petr4-lucra-de-r-39-8-bilhoes-no-3t26-salto-de-21-5-123814/) |
| CMIG4 | Lucro R$ 1,717 bi (+115%) inflado por reversão de R$ 1,07 bi; **ajustado R$ 922,8 mi (+18%)** | [Visnoinvest](https://visnoinvest.com.br/news/16516/cemig-cmig4-registra-lucro-de-r-17-bi-no-3t26) |
| EGIE3 | Lucro R$ 711 mi (−3,7%), ajustado R$ 716 mi (−2,1%), receita +9,8%; dívida líquida ~R$ 25,3 bi, 3,1x EBITDA; **aumento de capital concluído em julho/2026** (diluição: conferir LPA por ação); custo da dívida IPCA+6,2%; investimentos R$ 662 mi no trimestre | [Cenário Energia](https://cenarioenergia.com.br/2026/11/11/engie-brasil-amplia-receita-e-ebitda-no-3t26-mas-lucro-ajustado-recua-21/), [BB Investalk](https://investalk.bb.com.br/noticias/Mercado/credito-privado-analise-emissores-Engie-Nov26) |
| ALUP4 | ver Tarefa 2 | [Visnoinvest](https://visnoinvest.com.br/news/16242/alupar-alup11-registra-lucro-de-r-1335-mi-no-3t26) |
| SAPR4 | ver Tarefa 1 | [Genial](https://analisa.genialinvestimentos.com.br/acoes/SAPR11/Sanepar-SAPR11--Resultado-3T26-Melhor-no-headline-do-que-no-operacional) |
| FLRY3 | Lucro R$ 264,3 mi (+42,9%) — **fonte única**, NÃO CONFIRMADO | agregadores |
| PSSA3 | Lucro reportado R$ 839 mi (+0,9%); **recorrente R$ 712,7 mi (−14,3%)**; Porto Saúde −33,5% | [Revista Apólice](https://revistaapolice.com.br/2026/11/porto-registra-lucro-liquido-recorrente-de-r-713-milhoes-no-3o-tri-de-2026/) |
| BBSE3 | Lucro recorrente R$ 2,432 bi (−5,1%), 8,6% acima do consenso; prêmios em queda e projeção de prêmios cortada | [Investidor10](https://investidor10.com.br/noticias/lucro-da-bb-seguridade-bbse3-recua-5-1-no-3t26-para-r-2-43-bilhoes-123670/) |

## Resumo por ação (pilares 0–10)
| Ticker | Setor / Subsetor | Compet. | Moat | ROE/ROIC | Owner Earn. | Gestão | Preço/Valor | **Nota Buffett** | Moat | Cerrado (bits 1–15) | Status sugerido | Postura |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| WEGE3 | Bens de Capital / Motores e Automação | 9 | 8 | 9 | 8 | 9 | 4 | **7,8** | Forte | 111111011111111 | Saudável | AGUARDAR |
| ABEV3 | Bebidas / Cervejas | 9 | 8 | 7 | 8 | 8 | 6 | **7,7** | Forte | 111111011111111 | Saudável | COMPRAR |
| ITSA4 | Bancos / Holding financeira | 8 | 7 | 8 | 7 | 8 | 7 | **7,5** | Médio | 111111111111111 | Saudável | COMPRAR |
| BBSE3 | Seguros / Bancassurance | 8 | 8 | 9 | 8 | 5 | 6 | **7,3** | Forte | 111111111110111 | Saudável | COMPRAR |
| PSSA3 | Seguros / Auto e Patrimonial | 8 | 7 | 6 | 6 | 8 | 7 | **7,0** | Médio | 101111111111111 | Saudável | AGUARDAR |
| EGIE3 | Energia Elétrica / Geração | 9 | 7 | 6 | 6 | 7 | 6 | **6,8** | Médio | 110111111111111 | Saudável | AGUARDAR |
| BBDC3 | Bancos / Varejo e Atacado | 8 | 5 | 6 | 6 | 6 | 7 | **6,3** | Fraco | 011011111111111 | Saudável | AGUARDAR |
| VALE3 | Mineração / Minério de ferro | 8 | 6 | 6 | 6 | 5 | 7 | **6,3** | Médio | 111000111110100 | Saudável | AGUARDAR |
| FLRY3 | Saúde / Medicina Diagnóstica | 7 | 6 | 6 | 6 | 6 | 7 | **6,3** | Médio | 001111011111111 | Saudável | AGUARDAR |
| SAPR4 | Saneamento / Estadual (PR) | 8 | 7 | 5 | 5 | 5 | 7 | **6,2** | Médio | 011111011110011 | Quarentena | AGUARDAR |
| ALUP4 | Energia Elétrica / Transmissão | 7 | 7 | 5 | 5 | 6 | 6 | **6,0** | Médio | 110111010111011 | Saudável | AGUARDAR |
| CMIG4 | Energia Elétrica / Integrada (MG) | 6 | 5 | 7 | 6 | 5 | 7 | **6,0** | Fraco | 111111111000110 | Saudável | AGUARDAR |
| KLBN4 | Papel e Celulose / Embalagens | 7 | 6 | 5 | 3 | 7 | 7 | **5,8** | Médio | 100001111111101 | Quarentena | AGUARDAR |
| PETR4 | Petróleo e Gás / Integrada | 6 | 5 | 6 | 7 | 3 | 8 | **5,8** | Fraco | 111000111110100 | Quarentena | AGUARDAR |
| BBAS3 | Bancos / Varejo, Agro e Governo | 7 | 4 | 2 | 3 | 3 | 6 | **4,2** | Fraco | 111011111010110 | Perda de Fundamento | AGUARDAR |

Observações de status: **PETR4** é sugerida em Quarentena porque o provento do 3T26 (R$ 15,3 bi, ~38% do lucro) ficou abaixo da política e da expectativa (gatilho "corte de dividendo" da política); sai quando a forma/valor do provento for definida em 10/12/2026 e o payout voltar ao padrão. **VALE3** fica Saudável: o que foi cortado foi o dividendo extraordinário, não o ordinário. As demais ações com nota < 7 só reforçam "sem compra", sem mudar status (coerente com o histórico do Comitê).

## Postura de gestor (qualitativa)
- **CHEGOU A HORA DE COMPRAR ITSA4 PORQUE** o 3T26 confirmou a máquina: lucro recorrente ~R$ 5,1 bi (+25%), ROE ~21%, dívida líquida de apenas R$ 901 mi, sem estatal, Cerrado 15/15 e desconto de holding (P/L ~8,7x pelos dados do Comitê). Risco: concentração no Itaú e ciclo de crédito; teto setorial de Bancos (15%).
- **CHEGOU A HORA DE COMPRAR ABEV3 PORQUE** nota Buffett 7,7: caixa líquido de R$ 19,2 bi, lucro ajustado +14,3%, receita orgânica +7,6% e **recompra de até 190 mi de ações aprovada** — a gestão sinaliza que vê o papel barato após a queda de 4,4% para R$ 14,55. Risco: cerveja no Brasil fraca (EBITDA abaixo do esperado) e LPA 1,00 do Comitê NÃO CONFIRMADO; compra gradual.
- **CHEGOU A HORA DE COMPRAR BBSE3 PORQUE** ROE e margem excepcionais e lucro 8,6% acima do consenso. Ressalvas: lucro −5,1%, prêmios em queda, payout ~96% (dividend trap potencial) e dependência do BB em plena crise de crédito. Compra pequena, sujeita ao Advogado do Diabo.
- **AGUARDAR WEGE3 PORQUE** melhor qualidade da lista, mas lucro estagnado (+0,9%), margem pressionada por câmbio e tarifas e preço sem margem de segurança (P/L ~33x, P/VP ~10x).
- **AGUARDAR PSSA3 PORQUE** o lucro recorrente caiu 14,3% (o reportado só subiu por itens não recorrentes) e Porto Saúde −33,5%. Voltar quando o recorrente estabilizar.
- **AGUARDAR EGIE3 PORQUE** qualidade contratual alta, mas lucro −3,7%, aumento de capital recente (diluição), alavancagem 3,1x e ROE 12m ~12%; P/L ~14,5x sem desconto.
- **AGUARDAR BBDC3 PORQUE** ROAE voltou a ~15–16%, mas a inadimplência sobe (4,6%) e as provisões crescem 24%; moat fraco e `roe5a` 12,8%. Quero duas leituras com ROE > 15% sem piora de crédito.
- **AGUARDAR VALE3 PORQUE** lucro −53%, dívida líquida expandida ~US$ 16,4 bi (fecha a porta a dividendo extraordinário) e ciclo do minério contra; cobre é o ponto positivo.
- **AGUARDAR FLRY3 PORQUE** o lucro +42,9% é fonte única e pode refletir base fraca; ROE < 15%, múltiplo sem folga. Confirmar no RI.
- **AGUARDAR SAPR4 PORQUE** segue em Quarentena: sem JCP no 1S26, sem dividendo extraordinário, passivo regulatório/precatório em aberto e privatização descartada. O lucro do 3T26 (+22,8%) é efeito de precatório.
- **AGUARDAR ALUP4 PORQUE** a queda de 72,7% é base de comparação (R$ 1,0 bi não recorrente no 3T25) e o regulatório ficou em −2,6%, então o ativo não quebrou; mas dívida líquida ~R$ 9,7 bi, DY ~3% e liquidez baixa não oferecem desconto. Status Saudável.
- **AGUARDAR CMIG4 PORQUE** o lucro reportado (+115%) é artefato de reversão de provisão; o ajustado (R$ 923 mi, +18%) é a leitura correta. Estatal de MG, moat fraco, risco político binário.
- **AGUARDAR KLBN4 PORQUE** lucro −18%, alavancagem 3,3x sem melhora, caixa livre de R$ 73 mi no trimestre e payout acima do lucro. Permanece em Quarentena; checar se a regra das 2 quarentenas consecutivas já se aplica.
- **AGUARDAR PETR4 PORQUE** lucro alto, mas dividendos (R$ 15,3 bi, ~38% do lucro) abaixo da política, dívida líquida US$ 57,8 bi e destino do provento só em 10/12. Gestão sob influência do controlador. Quarentena sugerida.
- **AGUARDAR BBAS3 PORQUE** é quebra de tese: ROE 2,8%, guidance 2026 cortado pela metade, agro 6,92% de inadimplência, payout a 25% e sem intermediários em 2027, capital apertado (Basileia 13,45%, CET1 ~10,8%) e controlador estatal. Barato por razão. Perda de Fundamento — Avaliar Venda (parecer Bull vs. Bear; sem venda automática).

## Pendências (NÃO CONFIRMADO)
1. Releases de RI/CVM dos 15 emissores não foram abertos; toda cifra do 3T26 acima é fonte secundária.
2. ROE por ano (5 anos), ROIC e Owner Earnings por ação não levantados sistematicamente.
3. LPA/VPA/DPA do ticker exato (KLBN4, SAPR4, ALUP4, BBDC3); impacto do aumento de capital da EGIE3 no LPA/VPA; `roe5a` de BBSE3 (0,782, artefato de VPA pequeno) e de BBAS3 (0,169, vai cair com 2026).
4. Histórico dos comitês para a regra das 2 quarentenas consecutivas (KLBN4, SAPR4, BBAS3).
5. Liquidez diária (bit 13) de ALUP4/SAPR4; nível de governança de CMIG4/SAPR4/ALUP4.
6. Concentração setorial: Bancos (ITSA4 + BBAS3 + BBDC3) e Energia Elétrica (CMIG4 + EGIE3 + ALUP4) contra o teto de 15% por setor (aporte é do card do motor/macro). Para a cascata do aporte: ativos com nota ≥ 7,5 fora de quarentena neste parecer são **WEGE3 (7,8, mas fora do preço), ABEV3 (7,7) e ITSA4 (7,5)**.

```json
{
  "acoes": {
    "KLBN4": {"buffett": {"competencia": 7, "moat": 6, "roe_roic": 5, "ownerEarnings": 3, "gestao": 7, "precoValor": 7}, "notaBuffett": 5.8, "moatClasse": "Medio", "cerrado15": "100001111111101", "setor": "Papel e Celulose", "subsetor": "Papel e Embalagens", "recomendacao": "AGUARDAR", "statusSugerido": "Quarentena", "porque": "3T26: lucro -18%, alavancagem 3,3x sem melhora, caixa livre R$ 73 mi no trimestre. Permanece em Quarentena; se for a 2a consecutiva, a regra do 01_POLICY escala para Perda de Fundamento (CIO deve checar o historico). Fonte secundaria."},
    "CMIG4": {"buffett": {"competencia": 6, "moat": 5, "roe_roic": 7, "ownerEarnings": 6, "gestao": 5, "precoValor": 7}, "notaBuffett": 6.0, "moatClasse": "Fraco", "cerrado15": "111111111000110", "setor": "Energia Elétrica", "subsetor": "Integrada (MG)", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "Lucro reportado +115% inflado por reversao de provisao (R$ 1,07 bi); ajustado R$ 923 mi (+18%). Estatal de MG, moat fraco e risco politico binario."},
    "BBAS3": {"buffett": {"competencia": 7, "moat": 4, "roe_roic": 2, "ownerEarnings": 3, "gestao": 3, "precoValor": 6}, "notaBuffett": 4.2, "moatClasse": "Fraco", "cerrado15": "111011111010110", "setor": "Bancos", "subsetor": "Varejo, Agro e Governo", "recomendacao": "AGUARDAR", "statusSugerido": "Perda de Fundamento", "porque": "Quebra de tese no 3T26: ROE 2,8%, guidance 2026 cortado de R$ 18-22 bi para R$ 9-11 bi, inadimplencia agro 6,92%, payout 25% e sem intermediarios em 2027, Basileia 13,45% e CET1 ~10,8%. Cerrado revisado: bits 10 (moat) e 15 (gestao) de 1 para 0. Avaliar venda so por parecer Bull vs. Bear e decisao explicita."},
    "WEGE3": {"buffett": {"competencia": 9, "moat": 8, "roe_roic": 9, "ownerEarnings": 8, "gestao": 9, "precoValor": 4}, "notaBuffett": 7.8, "moatClasse": "Forte", "cerrado15": "111111011111111", "setor": "Bens de Capital", "subsetor": "Motores e Automacao", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "Melhor qualidade da lista, mas lucro +0,9% e margem EBITDA pressionada por cambio e tarifas; preco sem margem de seguranca (P/L ~33x, P/VP ~10x)."},
    "ITSA4": {"buffett": {"competencia": 8, "moat": 7, "roe_roic": 8, "ownerEarnings": 7, "gestao": 8, "precoValor": 7}, "notaBuffett": 7.5, "moatClasse": "Medio", "cerrado15": "111111111111111", "setor": "Bancos", "subsetor": "Holding Financeira", "recomendacao": "COMPRAR", "statusSugerido": "Saudavel", "porque": "3T26: lucro recorrente ~R$ 5,1 bi (+25%), ROE ~21%, divida liquida de R$ 901 mi, sem estatal, Cerrado 15/15 e desconto de holding. Respeitar teto setorial de Bancos."},
    "ABEV3": {"buffett": {"competencia": 9, "moat": 8, "roe_roic": 7, "ownerEarnings": 8, "gestao": 8, "precoValor": 6}, "notaBuffett": 7.7, "moatClasse": "Forte", "cerrado15": "111111011111111", "setor": "Bebidas", "subsetor": "Cervejas", "recomendacao": "COMPRAR", "statusSugerido": "Saudavel", "porque": "Caixa liquido R$ 19,2 bi, lucro ajustado +14,3%, receita organica +7,6% e recompra de ate 190 mi de acoes; acao a R$ 14,55 apos o balanco. Risco: cerveja Brasil fraca e LPA do Comitê nao confirmado. Compra gradual."},
    "BBDC3": {"buffett": {"competencia": 8, "moat": 5, "roe_roic": 6, "ownerEarnings": 6, "gestao": 6, "precoValor": 7}, "notaBuffett": 6.3, "moatClasse": "Fraco", "cerrado15": "011011111111111", "setor": "Bancos", "subsetor": "Varejo e Atacado", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "ROAE ~15-16% no 3T26, mas inadimplencia 4,6% e provisoes +24%; moat fraco e roe5a 12,8%. Esperar duas leituras com ROE > 15% sem piora de credito."},
    "VALE3": {"buffett": {"competencia": 8, "moat": 6, "roe_roic": 6, "ownerEarnings": 6, "gestao": 5, "precoValor": 7}, "notaBuffett": 6.3, "moatClasse": "Medio", "cerrado15": "111000111110100", "setor": "Mineração", "subsetor": "Minerio de Ferro", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "3T26: lucro -53%, divida liquida expandida ~US$ 16,4 bi, sem dividendo extraordinario (prioriza recompra) e ciclo do minerio contra. Cortou o extraordinario, nao o ordinario."},
    "EGIE3": {"buffett": {"competencia": 9, "moat": 7, "roe_roic": 6, "ownerEarnings": 6, "gestao": 7, "precoValor": 6}, "notaBuffett": 6.8, "moatClasse": "Medio", "cerrado15": "110111111111111", "setor": "Energia Elétrica", "subsetor": "Geracao", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "Lucro -3,7% no 3T26, aumento de capital em julho/2026 (diluicao a conferir), ND/EBITDA 3,1x e ROE 12m ~12%; P/L ~14,5x sem desconto."},
    "FLRY3": {"buffett": {"competencia": 7, "moat": 6, "roe_roic": 6, "ownerEarnings": 6, "gestao": 6, "precoValor": 7}, "notaBuffett": 6.3, "moatClasse": "Medio", "cerrado15": "001111011111111", "setor": "Saúde", "subsetor": "Medicina Diagnostica", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "Lucro +42,9% no 3T26 (fonte unica, NAO CONFIRMADO); ROE < 15% e multiplo sem folga. Confirmar no RI antes de qualquer aporte."},
    "PSSA3": {"buffett": {"competencia": 8, "moat": 7, "roe_roic": 6, "ownerEarnings": 6, "gestao": 8, "precoValor": 7}, "notaBuffett": 7.0, "moatClasse": "Medio", "cerrado15": "101111111111111", "setor": "Seguros", "subsetor": "Auto e Patrimonial", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "Lucro recorrente do 3T26 -14,3% (R$ 712,7 mi); o reportado +0,9% depende de itens nao recorrentes e Porto Saude caiu 33,5%. Voltar quando o recorrente estabilizar."},
    "PETR4": {"buffett": {"competencia": 6, "moat": 5, "roe_roic": 6, "ownerEarnings": 7, "gestao": 3, "precoValor": 8}, "notaBuffett": 5.8, "moatClasse": "Fraco", "cerrado15": "111000111110100", "setor": "Petróleo e Gás", "subsetor": "Integrada", "recomendacao": "AGUARDAR", "statusSugerido": "Quarentena", "porque": "Dividendos do 3T26 (R$ 15,3 bi, ~38% do lucro) abaixo da politica e da expectativa, divida liquida US$ 57,8 bi e forma do provento so em 10/12/2026; gestao sob influencia do controlador. Sai da quarentena quando o provento for definido e o payout voltar ao padrao."},
    "BBSE3": {"buffett": {"competencia": 8, "moat": 8, "roe_roic": 9, "ownerEarnings": 8, "gestao": 5, "precoValor": 6}, "notaBuffett": 7.3, "moatClasse": "Forte", "cerrado15": "111111111110111", "setor": "Seguros", "subsetor": "Bancassurance", "recomendacao": "COMPRAR", "statusSugerido": "Saudavel", "porque": "Lucro recorrente R$ 2,43 bi superou o consenso em 8,6% e ROE/margem seguem excepcionais; ressalvas: lucro -5,1%, premios em queda, payout ~96% e dependencia do BB em crise de credito. Compra pequena."},
    "SAPR4": {"buffett": {"competencia": 8, "moat": 7, "roe_roic": 5, "ownerEarnings": 5, "gestao": 5, "precoValor": 7}, "notaBuffett": 6.2, "moatClasse": "Medio", "cerrado15": "011111011110011", "setor": "Saneamento", "subsetor": "Estadual (PR)", "recomendacao": "AGUARDAR", "statusSugerido": "Quarentena", "porque": "Permanece em Quarentena: sem JCP no 1S26, sem dividendo extraordinario, passivo regulatorio/precatorio em aberto e privatizacao descartada; lucro +22,8% no 3T26 e efeito de precatorio. Saida: retomada do JCP e desfecho do precatorio."},
    "ALUP4": {"buffett": {"competencia": 7, "moat": 7, "roe_roic": 5, "ownerEarnings": 5, "gestao": 6, "precoValor": 6}, "notaBuffett": 6.0, "moatClasse": "Medio", "cerrado15": "110111010111011", "setor": "Energia Elétrica", "subsetor": "Transmissao", "recomendacao": "AGUARDAR", "statusSugerido": "Saudavel", "porque": "Queda de 72,7% do lucro IFRS e efeito de base (R$ 1,0 bi nao recorrente da TNE no 3T25); regulatorio R$ 214 mi (-2,6%), receita de transmissao +12,2%. Cerrado mantido (nenhum bit alterado), mas divida liquida ~R$ 9,7 bi, DY ~3% e liquidez baixa nao dao desconto."}
  }
}
```

## FIM DO PARECER
