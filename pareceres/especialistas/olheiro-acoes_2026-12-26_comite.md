# Parecer do Olheiro de Ações (Farol): Comitê do dia 25, Fase 1a, revisão completa
Data: 26/12/2026 · Cotações: último pregão processado pelo Fundamentus = **23/12/2026** (a página ainda mostra essa data em 26/12) · Memória: `conhecimento/olheiro-acoes.md`

> **Ideia é para ficar de olho.** Nenhum ativo desta cobertura está na carteira nem no radar com meta (conferi `premissas.json`: as 15 ações da custódia são KLBN4, CMIG4, BBAS3, WEGE3, ITSA4, ABEV3, BBDC3, VALE3, EGIE3, FLRY3, PSSA3, PETR4, BBSE3, SAPR4 e ALUP4; `radarFiis` e radar de ações vazios para os meus setores). Nada aqui entra no plano de aporte. Quem decide é o dono, depois do Advogado do Diabo e do CEO.
> Contexto: Ações BR estão acima da meta de 35% (dentro da banda) e o setor Papel e Celulose perto do teto de 15%. **Nenhuma ideia tem pressa.**

## 1. Resumo para o CEO e para o dono
1. **Nenhuma ideia recebe "CHEGOU A HORA DE COMPRAR" hoje.** As 12 empresas revisadas ficam em AGUARDAR. As que passam no DCF são cíclicas com lucro em queda ou no pico; as de melhor qualidade (B3, TIM) estão caras para a régua da casa.
2. **O que mudou desde o primeiro estudo (26/12, manhã), com fonte:**
   - **DIRR3:** o dividendo de 2025 era dúvida (R$ 4,82 no Fundamentus × R$ 2,64 no Investidor10). **Resolvido: R$ 2,64 por ação, ajustado.** Pelo RI da Direcional, o dividendo de junho de 2025 (R$ 2,00) custou R$ 346,7 mi, ou 173,3 mi de ações, e o de dezembro (R$ 1,55) custou R$ 804,4 mi, ou 519 mi de ações: as ações **triplicaram** entre as duas datas. Ajustando os dois pagamentos anteriores: 1,27 ÷ 3 + 2,00 ÷ 3 + 1,55 = **R$ 2,64**. O nome do evento (desdobramento ou bonificação) **não confirmado**.
   - **POMO4: erro meu corrigido.** O DPA de 12 meses é **R$ 0,215** (R$ 0,13 de dividendo em 25/08 + R$ 0,085 de JCP em 24/04), não R$ 0,295. O Bazin cai de R$ 3,69 para **R$ 2,69** e a ação (R$ 3,11) **deixa de passar no Bazin**.
   - **TIMS3: erro meu corrigido.** Com data-com em 2026 saíram R$ 0,5475 de JCP (0,1633 + 0,1675 + 0,2167), não R$ 0,73 (eu tinha somado o JCP de 22/12/2025). DY de 2,5% (Fundamentus confere). O Bazin cai de R$ 12,17 para **R$ 9,13**.
   - **LREN3: erro meu corrigido.** DPA de 2026 = R$ 0,6927 (0,2227 + 0,2293 + 0,2407), **DY de 8,0%** (Fundamentus confere), não R$ 0,94 e 10,9%. O Bazin cai de R$ 15,68 para **R$ 11,55**.
   - **B3SA3:** o provento de 2026 por data-com é **R$ 0,5221** (dos quais R$ 0,1507 de JCP extraordinário em 22/09). Pela janela de 12 meses (inclui o JCP de 30/12/2025) é R$ 0,9026 (DY de 5,9%). O que é recorrente nesse conjunto **não foi confirmado**; antes eu usava R$ 0,56 de recorrente.
   - **Agro revisado pela primeira vez** (TTEN3, SLCE3, AGRO3, SOJA3, que estavam só em "fora por ora"): todos AGUARDAR/fora, números abaixo.
3. **A mais perto de virar compra continua sendo a Direcional (DIRR3).** O preço (R$ 9,38) está abaixo do teto de R$ 10,24, **mas só se o dividendo recorrente passar de R$ 0,82 por ação** (R$ 10,24 × 8%). Em 2026 foi R$ 0,50. Ela passa no Bazin com R$ 0,75 de dividendo a R$ 9,38.
4. **Pares do Brasil e do mundo:** a comparação com o que o dono tem está em cada ativo. **Números de pares globais não confirmados** (não consegui fonte primária nesta rodada); não vou estimar.

## 2. Método
- **Preço, LPA, VPA, ROE 12m, dívida, margens:** Fundamentus, página de detalhes de cada ticker, cotação de 23/12/2026 e balanço de 30/09/2026 (`https://www.fundamentus.com.br/detalhes.php?papel=TICKER`).
- **DPA 12m e por ano (data-com):** tabela de proventos do Fundamentus (`https://www.fundamentus.com.br/proventos.php?papel=TICKER&tipo=2`), conferida com o DY que o próprio Fundamentus mostra; para a DIRR3, tabela oficial do [RI da Direcional](https://ri.direcional.com.br/acoes/dividendos/) (atualizada em 11/11/2026).
- **Notícias do 3T26:** as da primeira rodada (Investidor10, releases de Tegma e TIM) e, para o agro, [ADVFN, 3tentos](http://br.advfn.com/bolsa-de-valores/bovespa/3tentos-on-nm-on-TTEN3/share-news/99705528/3tentos-registra-lucro-de-r-208-2-milhoes-no-3t26-mas-ebitda-ajustado-recua-38), [Money Times, 12/11/2026](https://www.moneytimes.com.br/3tentos-tten3-lucra-r-208-milhoes-no-3t26-alta-de-25-mas-ve-ebitda-ajustado-cair-385-pads/) e [ADVFN, SLC](https://br.advfn.com/jornal/2026/11/slc-agricola-registra-lucro-de-r-192-4-milhoes-no-3t26-apos-prejuizo-e-acao-dispara-mais-de-5). **Nenhum número do agro foi lido no release original da empresa.**
- **Cálculos meus (indicativos):** DCF pela fórmula do `valuation.ps1` (FCFE = LPA × (1 − g/ROE), 10 anos + perpetuidade). Calibrei contra os DCFs que já tinha (DIRR3 13,65, CURY3 34,81): gIni de 5% e g de 4% reproduzem dentro de 1%. Agro com gIni de 3%, g de 3% e Ke de 15% (cíclicas). **O DCF oficial e a margem dinâmica são da mesa 03 e do motor.**
- **Preço máximo (precoMax)** = menor entre Bazin (DPA ÷ 6% perene ou 8% cíclica) e DCF × (1 − margem): 25% para cíclica, 20% para perene. Nos casos em que o DPA recorrente é incerto, digo qual teto vale em cada leitura.
- **Cerrado (17):** "confirmada" conta só o que confirmei; não refiz nesta rodada (itens em aberto continuam em aberto).

## 3. Os 12 ativos, um a um

### 3.1 DIRR3 (Direcional): construção MCMV
| Indicador | Valor | Fonte |
|---|---|---|
| Preço / data | R$ 9,38 · 23/12/2026 (52 sem.: 8,02 a 16,88; −33,6% em 2026) | Fundamentus |
| LPA / VPA (12m) | R$ 1,59 / R$ 4,83 · P/L 5,9 · P/VP 1,94 | Fundamentus |
| DPA por data-com | 2026: R$ 0,50 (28/12, paga em 12/01/2027, R$ 259,4 mi). 2025 ajustado: **R$ 2,64**. | [RI](https://ri.direcional.com.br/acoes/dividendos/); [Investidor10](https://investidor10.com.br/noticias/direcional-dirr3-pagara-r-259-4-milhoes-em-dividendos-veja-se-tem-direito-124567/) |
| ROE 12m / 5a | 32,9% / 23,7% (5a: Investidor10, primeira rodada) | Fundamentus |
| Dívida líquida | R$ 631,1 mi (dív. bruta R$ 3.062 mi, caixa R$ 2.431 mi); dív. líq./PL 0,25 | Fundamentus |
| Margem líquida 12m | **17,1%** (R$ 827 mi ÷ R$ 4.829 mi). O Fundamentus mostra 22,3%, que não bate com os próprios números da página. Usei a conta. | Fundamentus |
| Payout 2026 | R$ 259,4 mi ÷ lucro 12m R$ 827 mi = **31%** (2025: R$ 1,37 bi de dividendos com data-com no ano) | RI; Fundamentus |
| Graham / Bazin / DCF | R$ 13,15 / R$ 6,25 (DPA 2026) a R$ 19,63 (média 2025-26) / R$ 13,65 (× 0,75 = **R$ 10,24**) | cálculo do Farol |

- **Riscos:** setor cíclico e dependente de FGTS/MCMV; diluição de 10,5% pela Pacaembu; custo de obra com o fim da escala 6x1; lucro do 3T26 −12,6% a/a; divergência de dívida líquida entre fontes (Fundamentus R$ 631 mi; Genial R$ 498,9 mi e BTG R$ 783 mi, ambas por resumo de busca).
- **Catalisadores:** release do 4T26 (fev/mar 2027) com margem bruta estável e política de dividendos de 2027; orçamento do MCMV.
- **Contra o que o dono tem:** ciclo doméstico de habitação e juros, diferente das cíclicas de commodity (KLBN4, VALE3, PETR4).
- **AGUARDAR DIRR3 porque** o preço já está abaixo do teto do DCF (R$ 10,24), mas o teto da casa é o menor entre Bazin e DCF, e com o dividendo de 2026 (R$ 0,50) o Bazin dá R$ 6,25. **Preço até onde vale comprar: R$ 10,24, desde que a mesa 03 aceite DPA recorrente ≥ R$ 0,82** (se não, R$ 6,25). **Teto de exposição sugerido: 3% da carteira.** Gatilho: 4T26 com política de dividendos clara.

### 3.2 CURY3 (Cury): MCMV em SP e RJ
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 26,75 · 23/12/2026 (52 sem.: 24,24 a 39,25) | Fundamentus |
| LPA / VPA | R$ 3,76 / R$ 5,77 · P/L 7,1 · P/VP 4,63 | Fundamentus |
| DPA 2026 | R$ 2,24 (0,4545 + 0,5194 + 0,6168 + 0,6493); DY 8,4% | Fundamentus |
| ROE 12m / 5a | 65,1% / 55,9% · ROIC 40,2% | Fundamentus; Investidor10 |
| Dívida | caixa líquido de R$ 312,7 mi | Fundamentus |
| 3T26 | lucro R$ 313,9 mi (+23%); distratos +59,3%, de 11% para 15% das vendas brutas | [Investidor10, 10/11/2026](https://investidor10.com.br/noticias/cury-cury3-lucra-r-313-9-mi-no-3t26-e-aprova-r-200-mi-em-dividendos-123810/) |
| Graham / Bazin / DCF | R$ 22,09 / R$ 28,00 / R$ 34,81 (× 0,75 = **R$ 26,11**); com LPA médio de 3 anos (R$ 3,02): R$ 27,45 (× 0,75 = R$ 20,59) | cálculo do Farol |

- **Riscos:** lucro de pico (P/VP 4,6), distratos subindo, listada só desde 2020, corte de MCMV/FGTS.
- **AGUARDAR CURY3 porque** é a melhor execução do setor, mas a margem de segurança só existe se o lucro de pico se mantiver. **Preço até onde vale comprar: R$ 26,10.** **Teto de exposição: 3%.** Muda a tese para pior: distratos acima de 20%, margem bruta abaixo de 38%.

### 3.3 B3SA3 (B3): infraestrutura de mercado
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 15,35 · 23/12/2026 (52 sem.: 13,06 a 23,71) | Fundamentus |
| LPA / VPA | R$ 1,13 / R$ 3,74 · P/L 13,6 · P/VP 4,10 | Fundamentus |
| DPA (JCP) | **2026 por data-com: R$ 0,5221** (0,0743 + 0,2212 + 0,2266); 12m até 23/12: R$ 0,9026 (inclui R$ 0,3805 de 30/12/2025). DY 12m do Fundamentus: 6,0% | Fundamentus |
| ROE 12m / 5a | 30,2% / 22,7% · ROIC 22,5% | Fundamentus; Investidor10 |
| Caixa | dívida líquida −R$ 2,81 bi (caixa líquido) | Fundamentus |
| 3T26 | lucro recorrente R$ 1,38 bi (+9,9%); devolve 90% a 110% do lucro | [Investidor10, 12/11/2026](https://investidor10.com.br/noticias/b3-b3sa3-lucra-r-1-4-bi-no-3t26-e-anuncia-r-1-13-bi-em-jcp-123874/) |
| Graham / Bazin / DCF | R$ 9,71 / R$ 6,19 (2026 sem o extraordinário) a R$ 15,04 (12m) / R$ 11,62 (× 0,8 = **R$ 9,30**) | cálculo do Farol |

- **Riscos:** acordo no Cade abre porta a concorrentes; fuga de IPOs para os EUA; CEO novo (maio/2026); volume fraco com juro alto.
- **Contra o que o dono tem:** é o financeiro sem risco de crédito, que falta ao bloco de bancos. **Se entra em "Bancos" ou em setor próprio: com o CEO.**
- **AGUARDAR B3SA3 porque** o negócio é de núcleo, mas custa cerca de 1,3 vez o DCF. **Preço até onde vale comprar: R$ 9,30** (DCF × 0,8; com margem de 15%, R$ 9,88, decisão do motor). **Teto de exposição: 6%.** Gatilho: corte de Selic puxando volume ou revisão do crescimento pela mesa 03.

### 3.4 TIMS3 (TIM Brasil): telecom
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 21,83 · 23/12/2026 (52 sem.: 17,65 a 27,59) · P/VP 2,06 · VPA R$ 10,61 | Fundamentus |
| LPA 12m | R$ 1,70 (Investidor10, primeira rodada). **Fundamentus quebrado** (LPA −0,09, P/L −255): não usei | Investidor10 |
| DPA (JCP) | 2026 por data-com: **R$ 0,5475** (0,1633 + 0,1675 + 0,2167), DY 2,5% | Fundamentus |
| ROE 12m / 5a | 16,0% / 11,8% | Investidor10 |
| Dívida | caixa líquido segundo o Fundamentus; alavancagem total (com arrendamentos) de 0,78x | Fundamentus; release 3T26 |
| 3T26 | EBITDA normalizado R$ 3.701 mi (+7,6%), margem 52,4%; lucro normalizado R$ 1.113 mi (−7,8%) | [release](https://filemanager-cdn.mziq.com/published/4c4aa51f-1235-4aa1-8b83-adc92e8dacc3/7c118d87-f887-4cb9-a2c3-e144ce9ddce0) |
| Remuneração | guidance de R$ 5,3 a 5,5 bi em 2026, **inclui recompras**; entregue até setembro: R$ 1,557 bi | release 3T26 |
| Graham / Bazin / DCF | R$ 20,15 / R$ 9,13 (só JCP) / R$ 13,27 (× 0,8 = **R$ 10,61**) | cálculo do Farol |

- **Riscos:** ROE de 5 anos baixo; controle indireto agora com a Poste Italiane; falta entregar cerca de R$ 3,8 bi do guidance no 4T26.
- **Contra o que o dono tem:** renda perene sem risco hidrológico nem de revisão tarifária (CMIG4, EGIE3, ALUP4, SAPR4). Em ROE de 5 anos (11,8%) não supera as elétricas boas.
- **AGUARDAR TIMS3 porque** o Bazin só com os proventos declarados dá R$ 9,13 e o DCF × 0,8 dá R$ 10,61, contra R$ 21,83. O guidance de R$ 5,3 a 5,5 bi (~10% do valor de mercado) só justifica o preço se virar proventos e recompras por anos. **Preço até onde vale comprar: R$ 9,13** (R$ 10,61 se a mesa 03 contar a recompra como retorno). **Teto de exposição: 5%.** Gatilho: entrega do guidance no 4T26.

### 3.5 TGMA3 (Tegma): logística de veículos
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 30,97 · 23/12/2026 (52 sem.: 25,96 a 50,38; liquidez R$ 15 mi/dia) | Fundamentus |
| LPA / VPA | R$ 4,41 reportado (R$ 3,97 sem o crédito tributário de R$ 29 mi) / R$ 15,70 · P/VP 1,97 | Fundamentus; release 3T26 |
| DPA 2026 | R$ 2,21 (0,85 + 0,29 + 0,80 + 0,27), DY 7,1% | Fundamentus |
| ROE 12m / 5a | 28,1% reportado (25,3% normalizado) / 23,1% · ROIC 27,8% | Fundamentus; Investidor10 |
| Dívida | dívida líquida R$ 4,1 mi (praticamente zero) | Fundamentus |
| 3T26 | receita R$ 760,6 mi (+19,9%), margem EBITDA 17,1% (−1,4 p.p.), participação de mercado 23,6% | [release](https://filemanager-cdn.mziq.com/published/280684e0-28e0-4165-99c5-8a10de86a40c/102e83d5-a4a2-4354-99fd-0aec12a917b0) |
| Graham / Bazin / DCF | R$ 37,45 / R$ 27,62 / R$ 32,46 (× 0,75 = **R$ 24,35**) com LPA normalizado | cálculo do Farol |

- **Riscos:** concentração em montadoras, aquisições novas (Transcopa, ABC Cargas), margem EBITDA caindo. Quem vendeu a participação relevante de 19/11/2026: **não confirmado**.
- **AGUARDAR TGMA3 porque** está cerca de 27% acima do teto de cíclica. **Preço até onde vale comprar: R$ 24,35** (na primeira rodada usei R$ 26 com margem de 20%; cíclica leva 25%). **Teto de exposição: 2%.**

### 3.6 POMO4 (Marcopolo): carrocerias de ônibus
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 3,11 · 23/12/2026 (52 sem.: 2,93 a 6,65) | Fundamentus |
| LPA / VPA | R$ 0,85 / R$ 3,41 · P/L 3,7 · P/VP 0,91 | Fundamentus |
| DPA 12m | **R$ 0,215** (0,085 de JCP em 24/04 + 0,13 de dividendo em 25/08); DY 6,9%. **Corrige os R$ 0,295 da primeira rodada.** | Fundamentus |
| ROE 12m / 5a | 25,0% / 22,4% · ROIC 15,9% | Fundamentus; Investidor10 |
| Dívida | dív. líquida R$ 1,80 bi; dív. líq./PL 0,42 | Fundamentus |
| 3T26 | lucro R$ 186,5 mi (−43%), produção −25,2%, PDV, cancelamento da compra federal de 7,5 mil ônibus | [Investidor10, 03/11/2026](https://investidor10.com.br/noticias/marcopolo-pomo4-ve-lucro-cair-43-e-chegar-a-r-186-5-mi-no-3t26-123671/) |
| Graham / Bazin / DCF | R$ 8,08 / **R$ 2,69** / R$ 6,42 (× 0,75 = R$ 4,82); com LPA de R$ 0,60: R$ 4,27 (× 0,75 = R$ 3,20) | cálculo do Farol |

- **AGUARDAR POMO4 porque** o payout é baixo (DPA de R$ 0,215 contra LPA de R$ 0,85, ou 25%), o Bazin cai para R$ 2,69 e o lucro continua encolhendo. **Preço até onde vale comprar: R$ 2,69. Teto de exposição: 2%.** Sai da lista de ideias (máximo de 5) por isso.

### 3.7 LEVE3 (Mahle Metal Leve): autopeças
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 32,06 · 23/12/2026 (52 sem.: 29,26 a 37,81) | Fundamentus |
| LPA / VPA | R$ 4,92 / R$ 8,22 · P/L 6,5 · P/VP 3,90 | Fundamentus |
| DPA 2026 | R$ 3,0463 (1,7829 + 0,2534 + 0,7669 + 0,2431), DY 9,5%. **Quanto é recorrente: não confirmado** (só JCP seriam R$ 1,01) | Fundamentus |
| ROE 12m / 5a | 59,9% / 58,5% · ROIC 34,5% | Fundamentus; Investidor10 |
| Dívida | dív. líquida R$ 878 mi; dív. líq./PL 0,79 | Fundamentus |
| Graham / Bazin / DCF | R$ 30,17 / R$ 38,07 (tudo recorrente) ou R$ 12,63 (só JCP) / R$ 38,80 (× 0,75 = **R$ 29,10**) | cálculo do Farol |

- **Risco central:** motor a combustão em declínio secular, contra um horizonte de 20+ anos. Peso da reposição (aftermarket) na receita: **não confirmado**.
- **AGUARDAR LEVE3 porque** P/VP 3,9 não passa em Graham e o preço está acima do teto cíclico. **Preço até onde vale comprar: R$ 29,10** (R$ 31 na primeira rodada, com margem de 20%). **Teto de exposição: 2%.**

### 3.8 LREN3 (Lojas Renner): varejo de moda
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 8,62 · 23/12/2026 (52 sem.: 8,47 a 15,07) | Fundamentus |
| LPA / VPA | R$ 1,45 reportado (recorrente ~R$ 1,10) / R$ 10,14 · P/L 5,9 · P/VP 0,85 | Fundamentus; Investidor10 |
| DPA 2026 | **R$ 0,6927**, DY 8,0%. **Corrige os R$ 0,94 e 10,9%.** | Fundamentus |
| ROE 12m / 5a | 14,3% / 10,8% · ROIC 23,8% | Fundamentus; Investidor10 |
| Dívida | caixa líquido de R$ 1,17 bi | Fundamentus |
| 3T26 | lucro R$ 246,4 mi (−11,8%); recorrente −24,5%; vendas em mesmas lojas −2,5%; abandonou as metas de 2026 a 2030 | [Investidor10, 05/11/2026](https://investidor10.com.br/noticias/lucro-cai-11-8-no-3t26-e-lojas-renner-lren3-abandona-metas-de-crescimento-123721/) |
| Graham / Bazin / DCF | R$ 18,19 / R$ 11,55 / R$ 10,73 (× 0,8 = R$ 8,58); recorrente: R$ 7,45 (× 0,8 = **R$ 5,96**) | cálculo do Farol |

- **AGUARDAR LREN3 porque** o balanço é limpo, mas o lucro recorrente cai, a concorrência asiática ficou mais forte sem a taxa das blusinhas e a escala 6x1 encarece a loja. **Preço até onde vale comprar: R$ 5,96** (lucro recorrente). **Teto de exposição: 3%.** Gatilho: vendas em mesmas lojas voltando ao positivo.

### 3.9 TTEN3 (3tentos): agro, esmagamento de soja e etanol de milho
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 11,46 · 23/12/2026 (52 sem.: 9,93 a 17,74; liquidez R$ 25 mi/dia) | Fundamentus |
| LPA / VPA | R$ 1,18 / R$ 10,41 · P/L 9,7 · P/VP 1,10 | Fundamentus |
| DPA 12m | R$ 0,1822 (data-com 30/12/2025), DY 1,6% | Fundamentus |
| ROE 12m | 11,3% · ROIC 7,5% · margem líquida 3,0% | Fundamentus |
| Dívida | dív. líquida R$ 2,74 bi (2,67 bi em setembro, +R$ 1,07 bi sobre dez/2025); **cerca de 3,1x o EBITDA** (cálculo: EV ÷ EV/EBITDA do Fundamentus) | Fundamentus; [ADVFN](http://br.advfn.com/bolsa-de-valores/bovespa/3tentos-on-nm-on-TTEN3/share-news/99705528/3tentos-registra-lucro-de-r-208-2-milhoes-no-3t26-mas-ebitda-ajustado-recua-38) |
| 3T26 | lucro R$ 208,2 mi (+2,5%); **EBITDA ajustado −38,5%**; geração de caixa recorde | [Money Times, 12/11/2026](https://www.moneytimes.com.br/3tentos-tten3-lucra-r-208-milhoes-no-3t26-alta-de-25-mas-ve-ebitda-ajustado-cair-385-pads/) |
| Graham / Bazin / DCF | R$ 16,62 / R$ 2,28 / R$ 7,44 (× 0,75 = **R$ 5,58**), Ke 15%, g 3% | cálculo do Farol |

- **AGUARDAR TTEN3 porque** o ROE de 11,3% está abaixo do Ke de 15%, a alavancagem triplicou para financiar o etanol de milho e o EBITDA caiu 38%. **Preço até onde vale comprar: R$ 2,28** (Bazin); a ação não passa em nenhum teto hoje. **Teto de exposição: 2%.** Gatilho: planta de etanol rodando com margem e dívida líquida/EBITDA abaixo de 2x.

### 3.10 SLCE3 (SLC Agrícola): terras e grãos
| Indicador | Valor | Fonte |
|---|---|---|
| Preço | R$ 17,10 · 23/12/2026 (52 sem.: 12,62 a 19,32) | Fundamentus |
| LPA / VPA | R$ 1,20 / R$ 11,18 · P/L 14,3 · P/VP 1,53 | Fundamentus |
| DPA 12m | **R$ 0** (último: R$ 0,9058 em 12/12/2025, fora da janela); DY 0,0% | Fundamentus |
| ROE 12m | 10,7% · ROIC 11,6% · margem líquida 6,0% | Fundamentus |
| Dívida | dív. líquida R$ 6,93 bi (Fundamentus); **R$ 7,13 bi ajustada, 3,0x o EBITDA, caixa de R$ 1,53 bi** (Instagram de analista, não é a empresa: não confirmado no release) | Fundamentus; [post](https://www.instagram.com/reel/Dfu6DYSioe_/) |
| 3T26 | lucro R$ 192,4 mi (contra prejuízo de R$ 14,5 mi no 3T25); EBITDA ajustado R$ 463,5 mi (−12,8%), margem 25,6% | [ADVFN](https://br.advfn.com/jornal/2026/11/slc-agricola-registra-lucro-de-r-192-4-milhoes-no-3t26-apos-prejuizo-e-acao-dispara-mais-de-5); [Case de Valor](https://casedevalor.com.br/acoes/SLCE3?tab=resumo) |
| Graham / DCF | R$ 17,37 / R$ 7,41 (× 0,75 = **R$ 5,56**), Ke 15%, g 3% | cálculo do Farol |

- **AGUARDAR SLCE3 porque** o ROE de 10,7% é menor que o Ke, a dívida é de 3x o EBITDA e a empresa não pagou provento em 2026. O preço está em cima do Graham, mas sem margem no DCF. **Preço até onde vale comprar: R$ 5,56** (sem Bazin, pois não houve dividendo). **Teto de exposição: 2%.** Gatilho: provento voltando e dívida/EBITDA abaixo de 2,5x.

### 3.11 AGRO3 (BrasilAgro) e 3.12 SOJA3 (Boa Safra): fora
- **AGRO3:** R$ 15,69, LPA R$ 0,54, VPA R$ 19,73, P/L 29, P/VP 0,80, **ROE 2,7%**, ROIC 1,0%, DY 1,9%, dív. líquida R$ 1,19 bi (Fundamentus, 23/12/2026). Em 9M26, o EBITDA ajustado das operações foi de R$ 42,8 mi contra R$ 195,3 mi em 9M25, com soja mais barata ([formulário 6-K na SEC](https://www.sec.gov/Archives/edgar/data/1499849/000121390026053555/ea0289786-6k_brasil.htm); o período exato do "9M26" desta empresa **não foi confirmado**). DCF indicativo negativo. **AGUARDAR AGRO3 porque** o ROE de 2,7% não paga nem a inflação; vale pela terra (P/VP 0,80), que é ativo, não lucro. **Sem preço-teto. Exposição 0%.**
- **SOJA3:** R$ 4,17 (52 sem.: 4,05 a 9,10), LPA R$ 0,11, VPA R$ 9,65, P/L 37, P/VP 0,43, **ROE 1,2%**, margem 2,0%, sem dividendo, dív. líquida R$ 1,08 bi (Fundamentus). DCF indicativo negativo. **AGUARDAR SOJA3 porque** o P/VP de 0,43 é de empresa que não ganha dinheiro com o patrimônio; não é desconto. **Sem preço-teto. Exposição 0%.**

## 4. Pares e "o que está fora e é melhor que o nosso"
- **Setor de habitação (DIRR3, CURY3):** nenhuma das cíclicas do dono (KLBN4 5,9, VALE3 5,9, PETR4 5,9 no Cerrado) tem ROE de 33% a 65%. A diferença está no ciclo (juro e política pública), não na qualidade. **Pares globais de incorporadoras: não confirmados.**
- **B3SA3 contra BBSE3 e ITSA4 (dono):** a B3 não corre risco de crédito, mas custa 1,3 vez o DCF; o dono já tem ITSA4 (Cerrado 10,0). **Não é "melhor que o nosso"**: é complemento, e hoje caro.
- **TIMS3 contra as elétricas do dono:** perde em ROE de 5 anos e em Bazin; ganha em risco regulatório. **Não é melhor que o nosso.**
- **Nenhum ativo de fora está melhor, hoje, do que os do dono.** Pares de fora (telecom, bolsas, incorporadoras): **não confirmados**.

## 5. Não confirmado (nada foi estimado)
- Dividendo recorrente da DIRR3 (quanto vale 2027); nome do evento de capital de 2025 da DIRR3.
- Parte recorrente do JCP da B3 (30/12/2025 e 2026) e da LEVE3 (R$ 1,78 + R$ 0,25 de abril).
- Dívida líquida da SLCE3 no release original; releases originais de TTEN3, SLCE3 e AGRO3 não lidos.
- Quem vendeu participação na TGMA3 em 19/11/2026; peso da reposição da LEVE3; segmento de listagem de B3SA3, LREN3 e LEVE3; itens 8, 9 e 10 do Cerrado; todos os números de pares globais.

```json
{
  "especialista": "olheiro-acoes",
  "codinome": "Farol",
  "data": "2026-12-26",
  "rodada": "comite-dia-25",
  "observacao": "Cobertura sem posicao nem radar com meta: tudo e ideia para ficar de olho. Cotacoes de 23/12/2026 (Fundamentus). DPA por data-com (Fundamentus; DIRR3 conferida no RI). DCF/Bazin/Graham indicativos do Farol (gIni 5% g 4% perenes/DIRR3/CURY3/B3; agro gIni 3% g 3% Ke 15%); DCF oficial e margem dinamica sao da mesa 03 e do motor. precoMax = menor entre Bazin e DCF x (1 - margem 25% ciclica / 20% perene). Correcoes de erros do 1o estudo: POMO4 DPA 0,215; TIMS3 DPA 0,5475; LREN3 DPA 0,6927; DIRR3 DPA 2025 = 2,64 (ajustado, acoes triplicaram).",
  "ativos": {
    "DIRR3": { "ticker": "DIRR3", "preco": 9.38, "dataPreco": "2026-12-23", "lpa": 1.59, "vpa": 4.83, "dpa12m": 0.50, "dpa2025Ajustado": 2.64, "roe12m": 32.9, "roe5a": 23.7, "dividaLiquidaMi": 631.1, "dividaLiquidaEbitda": 0.5, "payout2026Pct": 31, "recomendacao": "AGUARDAR", "tetoPct": 3.0, "precoMax": 10.24, "precoMaxObs": "so vale se DPA recorrente >= 0,82; com DPA 2026 (0,50) o Bazin e 6,25", "risco": "temporario", "gatilho": "4T26 (fev/mar 2027) com margem bruta estavel, distratos controlados e politica de dividendos 2027", "fonte": ["https://ri.direcional.com.br/acoes/dividendos/", "https://www.fundamentus.com.br/detalhes.php?papel=DIRR3", "https://investidor10.com.br/noticias/direcional-dirr3-pagara-r-259-4-milhoes-em-dividendos-veja-se-tem-direito-124567/"], "naoConfirmado": ["dividendo recorrente 2027", "nome do evento de capital de 2025 (acoes 173 mi para 519 mi)", "divida liquida: Fundamentus 631 mi x Genial 498,9 mi x BTG 783 mi"] },
    "CURY3": { "ticker": "CURY3", "preco": 26.75, "dataPreco": "2026-12-23", "lpa": 3.76, "vpa": 5.77, "dpa12m": 2.24, "roe12m": 65.1, "roe5a": 55.9, "dividaLiquidaMi": -312.7, "recomendacao": "AGUARDAR", "tetoPct": 3.0, "precoMax": 26.10, "risco": "temporario", "gatilho": "preco <= 26,10 ou distratos < 12% das vendas brutas", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=CURY3", "https://www.fundamentus.com.br/proventos.php?papel=CURY3&tipo=2", "https://investidor10.com.br/noticias/cury-cury3-lucra-r-313-9-mi-no-3t26-e-aprova-r-200-mi-em-dividendos-123810/"], "naoConfirmado": ["lucro e dividendos antes de 2020", "mais de 20 anos e lideranca"] },
    "B3SA3": { "ticker": "B3SA3", "preco": 15.35, "dataPreco": "2026-12-23", "lpa": 1.13, "vpa": 3.74, "dpa12m": 0.9026, "dpa2026DataCom": 0.5221, "roe12m": 30.2, "roe5a": 22.7, "dividaLiquidaMi": -2813.4, "recomendacao": "AGUARDAR", "tetoPct": 6.0, "precoMax": 9.30, "precoMaxObs": "DCF x 0,8; DCF cheio 11,62; com margem 15% seria 9,88 (decisao do motor)", "risco": "baixo", "gatilho": "corte de Selic puxando volume ou revisao do crescimento pela mesa 03", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=B3SA3", "https://www.fundamentus.com.br/proventos.php?papel=B3SA3&tipo=2", "https://investidor10.com.br/noticias/b3-b3sa3-lucra-r-1-4-bi-no-3t26-e-anuncia-r-1-13-bi-em-jcp-123874/"], "naoConfirmado": ["parte recorrente do JCP de 30/12/2025 e de 2026", "segmento de listagem", "volume medio diario 2026"] },
    "TIMS3": { "ticker": "TIMS3", "preco": 21.83, "dataPreco": "2026-12-23", "lpa": 1.70, "vpa": 10.61, "dpa12m": 0.5475, "roe12m": 16.0, "roe5a": 11.8, "alavancagemTotal": 0.78, "recomendacao": "AGUARDAR", "tetoPct": 5.0, "precoMax": 9.13, "precoMaxObs": "Bazin so com proventos declarados; 10,61 (DCF x 0,8) se a recompra do guidance contar como retorno", "risco": "baixo", "gatilho": "entrega do guidance de R$ 5,3-5,5 bi no 4T26 e preco proximo de 9-11", "fonte": ["https://filemanager-cdn.mziq.com/published/4c4aa51f-1235-4aa1-8b83-adc92e8dacc3/7c118d87-f887-4cb9-a2c3-e144ce9ddce0", "https://www.fundamentus.com.br/proventos.php?papel=TIMS3&tipo=2", "https://investidor10.com.br/acoes/tims3/"], "naoConfirmado": ["como sera entregue o restante do guidance", "lucro normalizado 12m fechado (Fundamentus quebrado)", "lideranca no movel"] },
    "TGMA3": { "ticker": "TGMA3", "preco": 30.97, "dataPreco": "2026-12-23", "lpa": 4.41, "lpaNormalizado": 3.97, "vpa": 15.70, "dpa12m": 2.21, "roe12m": 28.1, "roe5a": 23.1, "dividaLiquidaMi": 4.1, "recomendacao": "AGUARDAR", "tetoPct": 2.0, "precoMax": 24.35, "precoMaxObs": "DCF normalizado x 0,75 (ciclica); na 1a rodada usei 26 com 20%", "risco": "temporario", "gatilho": "preco <= 24,35 com share > 23% e integracao de Transcopa/ABC Cargas sem perda de margem", "fonte": ["https://filemanager-cdn.mziq.com/published/280684e0-28e0-4165-99c5-8a10de86a40c/102e83d5-a4a2-4354-99fd-0aec12a917b0", "https://www.fundamentus.com.br/proventos.php?papel=TGMA3&tipo=2", "https://www.fundamentus.com.br/detalhes.php?papel=TGMA3"], "naoConfirmado": ["quem vendeu participacao relevante em 19/11/2026", "mais de 20 anos e lideranca"] },
    "POMO4": { "ticker": "POMO4", "preco": 3.11, "dataPreco": "2026-12-23", "lpa": 0.85, "vpa": 3.41, "dpa12m": 0.215, "roe12m": 25.0, "roe5a": 22.4, "dividaLiquidaMi": 1798.3, "recomendacao": "AGUARDAR", "tetoPct": 2.0, "precoMax": 2.69, "precoMaxObs": "Bazin 8% com DPA 0,215 (corrige 0,295); com LPA 0,60 o DCF x 0,75 seria 3,20", "risco": "alto", "gatilho": "piso de producao no 4T26/1T27 e payout subindo", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=POMO4", "https://www.fundamentus.com.br/proventos.php?papel=POMO4&tipo=2", "https://investidor10.com.br/noticias/marcopolo-pomo4-ve-lucro-cair-43-e-chegar-a-r-186-5-mi-no-3t26-123671/"], "naoConfirmado": ["classificacao de setor na casa", "itens 8, 9 e 10 do Cerrado"] },
    "LEVE3": { "ticker": "LEVE3", "preco": 32.06, "dataPreco": "2026-12-23", "lpa": 4.92, "vpa": 8.22, "dpa12m": 3.0463, "roe12m": 59.9, "roe5a": 58.5, "dividaLiquidaMi": 878.2, "recomendacao": "AGUARDAR", "tetoPct": 2.0, "precoMax": 29.10, "precoMaxObs": "DCF x 0,75; Bazin vai de 12,63 (so JCP) a 38,07 (tudo recorrente)", "risco": "alto", "gatilho": "preco <= 29,10 e confirmacao do peso da reposicao (aftermarket)", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=LEVE3", "https://www.fundamentus.com.br/proventos.php?papel=LEVE3&tipo=2", "https://investidor10.com.br/acoes/leve3/"], "naoConfirmado": ["parte recorrente dos dividendos de abril/2026", "peso da reposicao na receita", "segmento de listagem"] },
    "LREN3": { "ticker": "LREN3", "preco": 8.62, "dataPreco": "2026-12-23", "lpa": 1.45, "lpaRecorrente": 1.10, "vpa": 10.14, "dpa12m": 0.6927, "roe12m": 14.3, "roe5a": 10.8, "dividaLiquidaMi": -1173.6, "recomendacao": "AGUARDAR", "tetoPct": 3.0, "precoMax": 5.96, "precoMaxObs": "DCF x 0,8 com LPA recorrente; Bazin 11,55 (corrige DPA de 0,94 para 0,6927)", "risco": "temporario", "gatilho": "vendas em mesmas lojas voltando ao positivo e lucro recorrente parando de cair", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=LREN3", "https://www.fundamentus.com.br/proventos.php?papel=LREN3&tipo=2", "https://investidor10.com.br/noticias/lucro-cai-11-8-no-3t26-e-lojas-renner-lren3-abandona-metas-de-crescimento-123721/"], "naoConfirmado": ["segmento de listagem", "inadimplencia do cartao Renner no 3T26", "LPA recorrente exato de 12m"] },
    "TTEN3": { "ticker": "TTEN3", "preco": 11.46, "dataPreco": "2026-12-23", "lpa": 1.18, "vpa": 10.41, "dpa12m": 0.1822, "roe12m": 11.3, "dividaLiquidaMi": 2736.0, "dividaLiquidaEbitda": 3.1, "recomendacao": "AGUARDAR", "tetoPct": 2.0, "precoMax": 2.28, "precoMaxObs": "Bazin 8% (DCF x 0,75 = 5,58); hoje fora de qualquer teto", "risco": "temporario", "gatilho": "etanol de milho rodando com margem e divida liquida/EBITDA abaixo de 2x", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=TTEN3", "https://www.moneytimes.com.br/3tentos-tten3-lucra-r-208-milhoes-no-3t26-alta-de-25-mas-ve-ebitda-ajustado-cair-385-pads/", "http://br.advfn.com/bolsa-de-valores/bovespa/3tentos-on-nm-on-TTEN3/share-news/99705528/3tentos-registra-lucro-de-r-208-2-milhoes-no-3t26-mas-ebitda-ajustado-recua-38"], "naoConfirmado": ["release original do 3T26", "EBITDA ajustado em reais e alavancagem oficial da empresa (3,1x e calculo meu)", "Cerrado nao calculado"] },
    "SLCE3": { "ticker": "SLCE3", "preco": 17.10, "dataPreco": "2026-12-23", "lpa": 1.20, "vpa": 11.18, "dpa12m": 0.0, "roe12m": 10.7, "dividaLiquidaMi": 6934.6, "recomendacao": "AGUARDAR", "tetoPct": 2.0, "precoMax": 5.56, "precoMaxObs": "DCF x 0,75; sem Bazin (nenhum dividendo com data-com em 2026)", "risco": "temporario", "gatilho": "proventos voltando e divida liquida/EBITDA abaixo de 2,5x", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=SLCE3", "https://br.advfn.com/jornal/2026/11/slc-agricola-registra-lucro-de-r-192-4-milhoes-no-3t26-apos-prejuizo-e-acao-dispara-mais-de-5", "https://casedevalor.com.br/acoes/SLCE3?tab=resumo"], "naoConfirmado": ["divida liquida ajustada de R$ 7,13 bi e 3,0x (so em post de analista)", "release original do 3T26", "Cerrado nao calculado"] },
    "AGRO3": { "ticker": "AGRO3", "preco": 15.69, "dataPreco": "2026-12-23", "lpa": 0.54, "vpa": 19.73, "dpa12m": null, "roe12m": 2.7, "dividaLiquidaMi": 1192.3, "recomendacao": "AGUARDAR", "tetoPct": 0.0, "precoMax": null, "precoMaxObs": "DCF indicativo negativo (ROE 2,7%)", "risco": "alto", "gatilho": "ROE de volta acima de 10% por 2 anos", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=AGRO3", "https://www.sec.gov/Archives/edgar/data/1499849/000121390026053555/ea0289786-6k_brasil.htm"], "naoConfirmado": ["periodo exato do 9M26", "DPA 12m", "Cerrado nao calculado"] },
    "SOJA3": { "ticker": "SOJA3", "preco": 4.17, "dataPreco": "2026-12-23", "lpa": 0.11, "vpa": 9.65, "dpa12m": 0.0, "roe12m": 1.2, "dividaLiquidaMi": 1085.0, "recomendacao": "AGUARDAR", "tetoPct": 0.0, "precoMax": null, "precoMaxObs": "DCF indicativo negativo (ROE 1,2%)", "risco": "alto", "gatilho": "lucro recorrente consistente por 2 anos", "fonte": ["https://www.fundamentus.com.br/detalhes.php?papel=SOJA3"], "naoConfirmado": ["resultado 3T26 e release original", "Cerrado nao calculado"] }
  },
  "ideias": [
    { "ticker": "DIRR3", "classe": "acoes", "setor": "Construcao (MCMV)", "oQue": "Incorporadora de baixa renda (MCMV) e media renda (Riva); comprou 30% da Pacaembu (casas em SP, PR e MT).", "porQueAgora": "Caiu 34% em 2026; ROE 32,9%, P/L 5,9. Preco R$ 9,38 abaixo do teto de R$ 10,24, mas so se o dividendo recorrente passar de R$ 0,82 (2026: R$ 0,50; 2025 ajustado: R$ 2,64).", "melhoraFrente": "Ciclo domestico de habitacao e juros, diferente das ciclicas de commodity do dono (KLBN4, VALE3, PETR4).", "risco": "Ciclica e dependente de MCMV/FGTS; diluicao de 10,5% (Pacaembu); custo de obra com o fim da escala 6x1.", "preco": 9.38, "dataPreco": "2026-12-23", "multiplos": "P/L 5,9 | P/VP 1,94 | ROE 5a 23,7% | div.liq./EBITDA 0,5x | DPA 2026 R$ 0,50", "cerrado": "6,5 confirmada, ate 7,6", "fontes": ["https://ri.direcional.com.br/acoes/dividendos/", "https://www.fundamentus.com.br/detalhes.php?papel=DIRR3"] },
    { "ticker": "CURY3", "classe": "acoes", "setor": "Construcao (MCMV)", "oQue": "Incorporadora de baixa renda em SP e RJ, 30 trimestres seguidos gerando caixa.", "porQueAgora": "ROE 65%, caixa liquido de R$ 312,7 mi, DY 8,4% (R$ 2,24). Perto da minima de 52 semanas (R$ 24,24); vira compra ate R$ 26,10.", "melhoraFrente": "Melhor execucao do setor de habitacao, que o dono nao tem.", "risco": "Ciclica; distratos +59% no 3T26; P/VP 4,6; listada so desde 2020.", "preco": 26.75, "dataPreco": "2026-12-23", "multiplos": "P/L 7,1 | P/VP 4,63 | ROE 5a 55,9% | caixa liquido | DY 8,4%", "cerrado": "5,9 confirmada, ate 8,2", "fontes": ["https://www.fundamentus.com.br/detalhes.php?papel=CURY3", "https://investidor10.com.br/noticias/cury-cury3-lucra-r-313-9-mi-no-3t26-e-aprova-r-200-mi-em-dividendos-123810/"] },
    { "ticker": "B3SA3", "classe": "acoes", "setor": "Infraestrutura de mercado", "oQue": "A bolsa do Brasil: negociacao, clearing e depositaria; ganha com volume, sem risco de credito.", "porQueAgora": "Lucro recorrente de R$ 1,38 bi no 3T26 (+9,9%), devolve 90-110% do lucro; corte de Selic tende a puxar volume. Mas custa 1,3x o DCF indicativo (teto R$ 9,30).", "melhoraFrente": "Complementa o bloco de bancos com um financeiro sem inadimplencia.", "risco": "Concorrencia apos acordo no Cade, fuga de IPOs para os EUA, CEO novo.", "preco": 15.35, "dataPreco": "2026-12-23", "multiplos": "P/L 13,6 | P/VP 4,10 | ROE 5a 22,7% | margem 46,4% | caixa liquido | DPA 12m R$ 0,9026", "cerrado": "7,1 confirmada, ate 8,2", "fontes": ["https://www.fundamentus.com.br/detalhes.php?papel=B3SA3", "https://investidor10.com.br/noticias/b3-b3sa3-lucra-r-1-4-bi-no-3t26-e-anuncia-r-1-13-bi-em-jcp-123874/"] },
    { "ticker": "TIMS3", "classe": "acoes", "setor": "Telecom", "oQue": "Operadora movel e de fibra, uma das 3 do oligopolio movel do Brasil.", "porQueAgora": "Guidance de devolver R$ 5,3-5,5 bi em 2026 (inclui recompras), margem EBITDA 52,4%, alavancagem 0,78x. JCP declarado em 2026: so R$ 0,5475 (DY 2,5%); Bazin R$ 9,13 contra preco de R$ 21,83.", "melhoraFrente": "Renda perene sem o risco hidrologico/tarifario das eletricas do dono.", "risco": "ROE 5a de 11,8%; controle indireto com a estatal Poste Italiane; guidance ainda por entregar no 4T26.", "preco": 21.83, "dataPreco": "2026-12-23", "multiplos": "P/L 12,8 | P/VP 2,06 | ROE 12m 16,0% | alavancagem 0,78x", "cerrado": "7,1 confirmada, ate 8,2", "fontes": ["https://filemanager-cdn.mziq.com/published/4c4aa51f-1235-4aa1-8b83-adc92e8dacc3/7c118d87-f887-4cb9-a2c3-e144ce9ddce0", "https://www.fundamentus.com.br/proventos.php?papel=TIMS3&tipo=2"] },
    { "ticker": "TGMA3", "classe": "acoes", "setor": "Logistica", "oQue": "Maior transportadora de veiculos novos do Brasil (share 23,6%) e logistica integrada.", "porQueAgora": "ROIC de 27,8%, caixa liquido, DPA R$ 2,21 (DY 7,1%). Vira compra ate R$ 24,35 (teto de ciclica).", "melhoraFrente": "Logistica rodoviaria, setor que o dono nao tem em acoes.", "risco": "Ciclica (vendas de veiculos), concentrada em montadoras, liquidez de R$ 15 mi/dia, aquisicoes novas.", "preco": 30.97, "dataPreco": "2026-12-23", "multiplos": "P/L 7,0 (7,8 normalizado) | P/VP 1,97 | ROE 5a 23,1% | caixa liquido | DY 7,1%", "cerrado": "6,5 confirmada, ate 7,6", "fontes": ["https://filemanager-cdn.mziq.com/published/280684e0-28e0-4165-99c5-8a10de86a40c/102e83d5-a4a2-4354-99fd-0aec12a917b0", "https://www.fundamentus.com.br/detalhes.php?papel=TGMA3"] }
  ]
}
```

## FIM DO PARECER
