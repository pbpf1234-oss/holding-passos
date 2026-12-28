# Conhecimento — Especialista de ETFs do Exterior (Meridiano)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
GPUS11, MUND11 (aportes) e SPHQ, VOO (mantidos, sem aporte novo); referencia XLP, VWO, VEA, IXC

## Mapa do setor (ciclo, motores, pares globais)

### Primeiro estudo — 26/12/2026

**Regra da casa (não reabrir):** os aportes do Internacional vão só para os 3 ETFs da B3 na divisão fixa do dono, GPUS11 20% · GOLD11 12% · MUND11 68% (decisão de 21/12/2026). SPHQ e VOO ficam em carteira sem aporte novo. MUND11 é isento do teto de 10% por ativo. Este especialista acompanha e avisa, mas não muda pesos. GOLD11 é do especialista de Ouro (Quilate); aqui ele só entra na soma do bloco.

**1. Como funcionam os ETFs da B3 com ativo no exterior (estrutura "fundo que compra ETF")**
- O ETF brasileiro compra cotas de um ETF estrangeiro e cobra uma taxa própria, que se soma à do fundo de fora. O dono paga as duas.
- **Domicílio importa mais que a taxa.** O fundo irlandês (UCITS) paga 15% de imposto retido nos EUA sobre os dividendos das empresas americanas, graças ao tratado EUA–Irlanda. O fundo domiciliado nos EUA (VOO, VT, IVV) paga 30% quando o dono é brasileiro. Fonte primária: lâmina GPUS11 da Investo, data-base 30/11/2026 ([PDF](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/0b5733ec-ce4f-8758-0763-25346d0b9cd4?origin=2)): "15% sobre dividendos de ações americanas... contra os 30% aplicados a fundos sediados em outras jurisdições, como os EUA".
- Tamanho do ganho, em cálculo próprio a partir de dados confirmados: o VOO rende 1,13% em dividendos ([stockanalysis](https://stockanalysis.com/etf/voo/), 24/12/2026). 15 pontos de imposto a menos sobre 1,13% dão **cerca de 0,17 ponto percentual ao ano** a favor do UCITS. Isso é mais que a diferença de taxa entre os ETFs de S&P 500 da B3.
- A estrutura UCITS também tira o dono do imposto sobre herança dos EUA (*estate tax*), que pode chegar a 40% para estrangeiros ([InfoMoney](https://www.infomoney.com.br/?p=2885560), 28/05/2025). O limite de isenção para não residentes (US$ 60 mil, segundo o IRS) **não foi reconferido nesta sessão** (página do IRS deu 404).

**2. Os índices que o dono compra**
| Índice | ETF do dono | O que cobre | Fonte |
|---|---|---|---|
| S&P 500 Net Total Return | GPUS11 (via VUAA, Irlanda) | 500 maiores dos EUA. Para entrar: valor de mercado mínimo de US$ 20,5 bi, lucro positivo nos últimos 4 trimestres e aprovação de comitê. Cobre cerca de 80% da bolsa americana. Rebalanceamento trimestral (lâmina 30/11) | Lâminas Investo de 30/09 e 30/11/2026 ([30/09](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/cbf09959-1deb-11b6-941f-22eca5736bb2?origin=2), [30/11](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/0b5733ec-ce4f-8758-0763-25346d0b9cd4?origin=2)) |
| FTSE Global All Cap | MUND11 (via VALU, Irlanda) | Empresas grandes, médias e pequenas de mercados desenvolvidos e emergentes. Segundo a Investo, são mais de 9 mil empresas em 49 países, cerca de 98% do valor de mercado mundial. Revisão semestral (março e setembro) | [Funds Society](https://www.fundssociety.com/br/news/investo-lanca-mund11-com-exposicao-global-e-taxa-de-administracao-de-019/), 30/09/2026; [comunicado B3/BTG](https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1333523), 24/09/2026 |
| S&P 500 Quality | SPHQ (EUA) | As 100 ações de maior "nota de qualidade" do S&P 500. A metodologia (ROE, accruals, alavancagem; rebalanceamento semestral) **não foi reconferida**: a página da S&P deu 403 | — |
| S&P 500 | VOO (EUA) | Mesmo miolo do GPUS11, só que domiciliado nos EUA | — |

**3. Por dentro das carteiras** (`exterior_composicao.json`: Vanguard em 30/11/2026, Invesco em 24/12/2026; contas próprias)
| ETF | Nº de empresas | 10 maiores | Mag 7 | Países |
|---|---|---|---|---|
| MUND11 (VALU) | 7.047 no índice (687 no arquivo, que cobre 75,8% do peso) | 22,2% | 18,4% | EUA 62,3% · outros desenvolvidos 24,9% · emergentes 11,9% · outros 0,8% |
| GPUS11 (VUAA) | 500 | 38,5% | 32,6% | EUA 99,7% |
| VOO | 500 | 38,6% | 32,7% | EUA 99,9% |
| SPHQ | 100 | 41,6% (Broadcom 6,1%, Visa 4,9%, Mastercard 4,9%) | 4,8% (só Apple) | EUA 99,6% |

- O SPHQ **não é** "S&P 500 com outro nome". Ele quase não tem as Mag 7 (Mag 7 = Apple, Microsoft, NVIDIA, Alphabet, Amazon, Meta e Tesla, as sete gigantes de tecnologia). É uma aposta em empresas de balanço forte (Visa, Mastercard, Costco, P&G), mas com os 10 maiores concentrados em 41,6%.
- **Divergência de fonte:** o justETF dá 58,69% de EUA no VALU em 31/10/2026 ([justETF](https://www.justetf.com/en/etf-profile.html?isin=IE000VAHT5T0)). A Vanguard, pela classificação MSCI, dá 62,3% em 30/11/2026. O motivo (data diferente ou critério de domicílio) **não foi confirmado**.

**4. Valuation dos três blocos do mundo** (fonte primária: fichas da MSCI de 30/11/2026)
| Índice MSCI | DY | P/L | P/L projetado | P/VP | Retorno no ano até 30/11 (US$) | Fonte |
|---|---|---|---|---|---|---|
| USA | 1,16% | 23,13 | **17,68** | 5,27 | +8,21% (bruto) | [MSCI USA](https://www.msci.com/documents/10199/255599/msci-usa-index-gross.pdf) |
| World ex USA (desenvolvidos sem EUA) | 2,69% | 17,29 | **14,11** | 2,31 | +6,66% (bruto) | [MSCI World ex USA](https://www.msci.com/documents/10199/255599/msci-world-ex-usa-index.pdf) |
| Emerging Markets | 2,30% | 12,05 | **8,06** | 2,09 | +10,52% (líquido) | [MSCI EM](https://www.msci.com/documents/10199/c0db0a48-01f2-4ba9-ad01-226fd5678111) |
| ACWI IMI (mais parecido com o índice do MUND11) | 1,71% | 19,68 | **14,80** | 3,25 | +8,28% (bruto) | ficha World ex USA (linha comparativa) |

- Conta própria: o mundo desenvolvido sem os EUA negocia **20% abaixo** dos EUA no P/L projetado (14,11 contra 17,68). Os emergentes, 54% abaixo.
- **Alerta de dado:** o P/L projetado dos emergentes (8,06) contra o histórico (12,05) supõe lucro cerca de 50% maior em 12 meses. Está na ficha oficial, mas vale reconferir em janeiro.
- **S&P 500 pelo FactSet** (Earnings Insight de 18/12/2026, [PDF](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf)):
  - P/L projetado de **16,9**, abaixo das médias de 5 anos (19,7) e de 10 anos (19,1). Era 19,0 em 30/09. P/L dos últimos 12 meses: 22,6.
  - De 30/09 a 18/12 o índice caiu 5,9% e o lucro projetado subiu 5,4%. Fechamento de referência: 7.196,60.
  - Lucro de 2026 em **+34,3%**, projeção de 2027 em +16,4% e margem líquida esperada para 2027 de **16,4%, recorde da série desde 2008**.
  - NVIDIA e Micron puxam 2027: sem elas, o crescimento cairia para 9,5%. As Mag 7 devem crescer 14,0% em 2027 contra 17,3% das outras 493, a primeira vez desde 2022 que as gigantes crescem menos que o resto (o lucro está se espalhando).
  - Meta média de preço dos analistas: 9.006,76, +25,2%.
  - Setores: consumo discricionário (24,2x) e consumo básico (22,6x) são os mais caros; energia (11,6x) e financeiro (14,0x), os mais baratos.
- **Leitura:** o P/L do S&P caiu **porque o lucro explodiu, não porque o preço caiu muito**. O risco mudou de "preço alto" para "a margem recorde se sustenta?". Um P/L de 16,9 sobre margem de pico não é o mesmo que 16,9 sobre margem normal.
- **CAPE de Shiller** (preço ÷ lucro médio de 10 anos corrigido pela inflação): 38,3 em 11/12/2026, só em fonte secundária ([Gotrade, citando Motley Fool](https://www.heygotrade.com/en/news/sp-500-cape-ratio-valuation-2027/)). **Fonte primária não confirmada**: o multpl.com recusou a conexão. A Morningstar/MarketWatch (05/12/2026) mostra a versão "comparável" (CAPE-H) em cerca de 25x ([link](https://www.morningstar.com/news/marketwatch/20261205133/why-has-the-stock-markets-most-famous-predictor-failed)).
- **Prêmio de risco** (rendimento do lucro, que é 1 ÷ P/L projetado, menos o juro do Treasury de 10 anos; conta própria):
  - EUA: 1/16,9 = 5,92% contra Treasury de 10 anos de 5,04% em 24/12/2026 ([Tesouro dos EUA](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026&page&_format=csv)) = **apenas +0,9 p.p.**
  - Desenvolvidos sem EUA: 7,09%. Emergentes: 12,4% (dado a reconferir). ACWI IMI: 6,76%.
  - Para comparar: o Tesouro IPCA+ paga cerca de 7,5% **real** (parecer 05). A bolsa americana paga pouco prêmio sobre a renda fixa; o resto do mundo paga mais.

**5. Juros e câmbio (motores do ciclo)**
- **Fed, 09/12/2026:** alta de 0,25 p.p., para **4,00%–4,25%**, votação de 12 a 0, "Inflation remains elevated" ([comunicado](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm)).
- **Projeções medianas do Fed** ([SEP](https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm)): juro de **4,6% no fim de 2027**, 4,1% em 2028 e 3,4% no longo prazo. PCE (a inflação que o Fed acompanha) de 3,7% em 2026 e 2,4% em 2027. PIB de 2,9% em 2026.
- **Treasuries em 24/12/2026:** 2 anos 4,85%, 10 anos 5,04%, 30 anos 5,43%. A curva está positivamente inclinada.
- **Dólar PTAX de venda** (BCB, série 1, [API](https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados/ultimos/15?formato=json)): **R$ 5,6779 em 24/12/2026**.
  - No ano: +3,19% (era R$ 5,5024 em 31/12/2025).
  - Faixa de 2026: mínima de R$ 4,8973 (11/05) e máxima de **R$ 5,9708 (23/11)**.
  - Média simples de 5 anos (24/12/2021–24/12/2026): R$ 5,2758. O dólar está **7,6% acima** dela (conta própria).
- **Selic** de 13,75% (BCB, série 432).
- **Efeito no dono:** cada R$ do aporte compra dólar mais caro que a média de 5 anos. O aporte mensal em parcelas iguais suaviza o efeito, e a política diz que a exposição cambial é desejada. Não é motivo para mexer em nada.

**6. Tributação (resumo; quem decide é o tributário, o Leão)**
- **ETF de ações da B3** (GPUS11, MUND11): IR de **15% sobre o ganho de capital**, sem a isenção de R$ 20 mil por mês das ações. DARF mensal. Fonte primária: lâmina GPUS11, campo "Imposto de renda: 15% sobre o ganho de capital" (30/11/2026). O blog que fala em 17,5% em 2026 foi descartado: a MP 1.303 perdeu a validade em out/2025.
  - O imposto estrangeiro retido dentro do fundo irlandês **não gera crédito** para o cotista brasileiro: o custo já está na cota.
  - Os ETFs são de acumulação: não distribuem dividendos e reinvestem dentro do fundo. Não há IR sobre provento no Brasil enquanto o dono não vender.
- **Ativo direto no exterior** (SPHQ, VOO): vale a **Lei 14.754/2023** ([texto](https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm)).
  - 15% por ano, na Declaração de Ajuste Anual (art. 2º, §1º), sobre o ganho realizado, **inclusive a variação cambial sobre o principal** (art. 3º, §2º), convertido pelo dólar de venda do BCB (art. 15).
  - Perdas compensam ganhos e podem ir para os anos seguintes, uma vez só (art. 9º).
  - O imposto pago lá fora pode ser deduzido se houver tratado ou reciprocidade, limitado ao IR brasileiro daquele rendimento (art. 4º). Para os EUA o caminho é a reciprocidade (Ato Declaratório SRF 28/2000, **não reconferido nesta sessão**). Na prática, o dividendo do VOO perde 30% nos EUA e não paga mais nada no Brasil.
  - A Receita (Solução de Consulta Cosit 130/2026, publicada no DOU de 05/08/2026) confirmou que **não há isenção de pequeno valor** para ações/ETFs no exterior desde 2024 ([Capital Aberto](https://capitalaberto.com.br/insights/freitas-ferraz-advogados/2026/09/rfb-isencao-de-pequeno-valor-nao-vale-mais-no-exterior), 25/09/2026).
- **IOF na remessa** (Decreto 12.499/2025, art. 15-B do Decreto 6.306, [texto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12499.htm)): **1,10%** com finalidade de investimento (inciso XXI-A) e 3,5% para disponibilidade em conta própria sem essa finalidade (inciso XXI).
  - Conta própria: 1,1% de IOF equivale a cerca de **5 anos** do custo total do MUND11 (0,22%; 2ª passada, antes 4 anos com 0,26%). Mais um motivo para o aporte pequeno ficar na B3, como o dono decidiu.

## Nossos ativos x pares

### Primeiro estudo — 26/12/2026

**Posições do dono** (preço-base de `carteira_dados.json`, 25/12/2026; patrimônio total de R$ 5.833,16; Internacional = R$ 1.299,29 = 22,3%, meta de 25%, banda de 20–30%):
| Ativo | Saldo | % do bloco | % do patrimônio | PM |
|---|---|---|---|---|
| MUND11 | R$ 624,18 (6 cotas a R$ 104,03) | 48,0% | 10,70% (isento do teto) | R$ 103,85 |
| SPHQ | R$ 304,75 (0,6714 cota) | 23,5% | 5,22% | — |
| VOO | R$ 138,11 (0,0381 cota) | 10,6% | 2,37% | — |
| GPUS11 | R$ 126,25 (1 cota) | 9,7% | 2,16% | R$ 126,35 |
| GOLD11 | R$ 106,00 (5 cotas) | 8,2% | 1,82% | — |

**Por dentro do bloco hoje × o fluxo novo 20/12/68** (conta própria com `exterior_composicao.json`):
- **Bloco atual:** EUA 73,6% · outros desenvolvidos 12,0% · emergentes 5,7% · ouro 8,2% · outros 0,5%.
  - Mag 7 = 16,6% do bloco (**3,69% do patrimônio**). Apple = 1,11% do patrimônio; NVIDIA e Microsoft, 0,61% cada.
- **Cada real novo (20/12/68):** EUA 62,3% · outros desenvolvidos 17,0% · emergentes 8,1% · ouro 12,0%.
  - Mag 7 = 19,0% do aporte (NVIDIA 3,33%, Apple 4,75%).
- **Leitura:** o excesso de EUA do bloco (73,6% contra 62,3% do mercado mundial) vem de SPHQ + VOO, que são 34% do bloco e 100% EUA. Os aportes na divisão fixa **diluem sozinhos** esse excesso, sem vender nada. Não há ação a tomar.

**GPUS11 × S&P 500 da B3** (comparador [etfsbrasil](https://www.etfsbrasil.com.br/comparador/gpus11/ivvb11/spxi11/spxb11), consultado em 26/12/2026, cotação de 23/12; PL e cotistas sem data na página):
| ETF | Ativo de fora | Taxa total | PL | Cotistas | Liquidez/dia | 12 meses | 2026 |
|---|---|---|---|---|---|---|---|
| **GPUS11** (Investo) | VUAA (Irlanda) | 0,25% (0,18% + 0,07%, lâmina 30/11) | R$ 422,8 mi (lâmina 30/11: R$ 384,3 mi) | 23.269 | R$ 2,89 mi | **9,85%** | 11,29% |
| IVVB11 (BlackRock) | IVV (EUA, 30%) | 0,23% | R$ 9,10 bi | 259.916 | R$ 138,3 mi | 9,55% | 10,91% |
| SPXI11 (Itaú) | VUAA (Irlanda) desde 2026 | 0,24% no comparador (a Itaú fala em 0,21% máximo, **divergente**) | R$ 2,16 bi | 30.958 | R$ 28,6 mi | **10,02%** | 11,28% |
| SPXB11 (BTG) | "Vanguard SP 500 ETF" | 0,23% | R$ 479,9 mi | 32.766 | R$ 2,67 mi | 9,71% | 10,90% |

- **Achado:** o GPUS11 rendeu **+0,30 p.p.** a mais que o IVVB11 em 12 meses, mesmo com taxa maior (0,25% contra 0,23%), e +0,4 p.p. em 2026. É a vantagem do imposto de 15% nos dividendos aparecendo no retorno.
- O SPXI11 usa o mesmo VUAA, tem 10 vezes a liquidez e rendeu 0,17 p.p. a mais em 12 meses: é o **empate técnico** mais forte.
- Fundamentos do GPUS11 (lâmina de 30/11/2026, consulta em 01/12): P/L 23,69 · P/VP 5,12 · ROE 29,01% · crescimento do lucro 22,85% · mediana de valor de mercado US$ 448,7 bi · 504 ativos · cota patrimonial R$ 123,58 · início em 28/05/2025 (negociação desde 02/06/2025) · formador de mercado BTG.
- O VUAA tem 503 posições, réplica física completa, criado em 14/05/2019, com EUR 35,996 bi ([justETF](https://www.justetf.com/en/etf-profile.html?isin=IE00BFMXXD54)). A Investo diz "mais de US$ 89 bi" em 31/10/2026.

**MUND11 × ETFs globais da B3** (comparador [etfsbrasil](https://www.etfsbrasil.com.br/comparador/mund11/wrld11/acwi11/vwra11), 26/12/2026):
| ETF | Índice | Ativo de fora | Taxa total | PL | Cotistas | Liquidez/dia | 12 meses | Início |
|---|---|---|---|---|---|---|---|---|
| **MUND11** | FTSE Global All Cap | VALU (Irlanda, acumula) | **0,22%** (0,15% + 0,07%; era 0,26% no 1º estudo, corrigido na 2ª passada) | R$ 93,9 mi | 7.276 | R$ 2,70 mi | n/d (fundo novo) | 30/09/2026 |
| WRLD11 | FTSE Global All Cap | VT (EUA, 30%) | 0,36% (0,30% + 0,06%, [lâmina 30/09](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2dc5171d-fa54-32f1-33ce-c84db0d0b4fa?origin=2)) | R$ 1,54 bi | 81.609 | R$ 11,75 mi | 8,78% | 20/10/2021 |
| VWRA11 | FTSE All-World (sem small caps) | VWRA (Irlanda) | 0,44% (0,30% + 0,14%, [Suno](https://www.suno.com.br/noticias/etfs-globais-investo-diferencas-gss/), 01/12/2026) | R$ 197,4 mi | 10.382 | R$ 1,31 mi | 9,20% | 30/09/2025 |
| ACWI11 (XP) | Bloomberg World Large & Mid Cap | ACWI (EUA) | 0,62% | R$ 411,4 mi | 20.039 | R$ 7,06 mi | 8,75% | 29/01/2021 |

- **O MUND11 é o mais barato e o de melhor estrutura** do grupo: índice mais amplo (inclui small caps), Irlanda (15%) e acumulação.
- O WRLD11, irmão da mesma gestora e com o mesmo índice, custa 0,10 p.p. a mais e paga 30% nos dividendos americanos (via VT).
- Contra o VT original (0,06%, US$ 83,18 bi, P/L 18,97, P/L projetado 15,17, 10.206 ações; [stockanalysis](https://stockanalysis.com/etf/vt/), 24/12/2026): o MUND11 custa 0,16 p.p. a mais (0,22% contra 0,06%, corrigido na 2ª passada), mas recupera parte disso no imposto de dividendo e dispensa remessa, IOF e Lei 14.754.
- **Fatos do MUND11:**
  - Registro na CVM em 14/09/2026; negociação desde 30/09/2026 a R$ 100,00 por cota; CNPJ 69.122.962/0001-10; administrador BTG; formador de mercado BTG ([comunicado](https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1333523)).
  - A Investo é do grupo VanEck desde 2024 e tem mais de R$ 11 bi sob gestão (Funds Society, 30/09/2026).
  - O VALU (classe acumulação) nasceu em 18/08/2026, com 7.225 posições e réplica física por amostragem ([justETF](https://www.justetf.com/en/etf-profile.html?isin=IE000VAHT5T0)).
  - **Tamanho do fundo divergente:** o justETF dá EUR 6,494 bi; a Investo, "mais de US$ 4,3 bi" em 31/10/2026.
- **Ponto estranho na carteira do MUND11 (nov/2026, etfsbrasil):** UCITS 99,06% + NTN-B 15/08/2030 8,18% + "Outros" −7,24%. O mais provável é uma operação de caixa ou garantia, mas o **motivo não foi confirmado**: perguntar à Investo ou ler o informe. O GPUS11 tem o mesmo padrão em escala menor (NTN-B 1,39%, outros −1,28%).

**SPHQ e VOO (sem aporte novo, mantidos)** ([stockanalysis](https://stockanalysis.com/etf/sphq/), 24/12/2026):
- **SPHQ:** US$ 84,55; taxa 0,15%; US$ 20,28 bi; P/L 22,28; DY 1,05%; 115 posições (100 ações + caixa); **retorno de 12 meses de 12,50%**; desde 06/12/2005.
- **VOO:** US$ 680,68; taxa 0,03%; US$ 1,05 tri; P/L 22,20 (projetado 18,07); DY 1,13%; **retorno de 12 meses de 8,85%**.
- O fator qualidade (SPHQ) bateu o S&P puro em 3,65 p.p. em 12 meses, com quase nada de Mag 7.
- Os dois pagam 30% nos dividendos e estão sujeitos ao *estate tax*. O valor é pequeno (cerca de US$ 78 a preço-base do Comitê), então o risco é teórico, mas **confirma a decisão do dono de não crescer posição domiciliada nos EUA**.
- **Vender não faz sentido:** a política proíbe vender para rebalancear (`01_POLICY.md` §1), e a venda geraria 15% de IR pela Lei 14.754 sobre o ganho em reais, câmbio incluído.

**Referências** (sem aporte; [stockanalysis](https://stockanalysis.com/etf/vea/), 24/12/2026):
| ETF | Taxa | P/L / projetado | DY | 12 meses | Observação |
|---|---|---|---|---|---|
| VEA (desenvolvidos sem EUA) | 0,03% | 14,90 / **11,44** | 2,83% | 9,35% | 3.906 ações; o MUND11 já tem cerca de 25% desse bloco |
| VWO (emergentes) | 0,06% | 14,37 / 12,23 | 2,38% | 0,10% (**contradiz** o MSCI EM, +13,83% em 12 meses até 30/11; não confirmado) | 5.057 ações; o MUND11 já tem cerca de 12% de emergentes |
| XLP (consumo básico EUA) | 0,08% | 24,11 / 20,81 | 2,77% | 18,23% | 34 ações; 63,5% nas 10 maiores (Walmart 10,96%, Costco 9,27%): caro para um defensivo |
| IXC (energia global) | 0,37% | 12,02 / 9,91 | 3,11% | 38,82% | 53 ações; Exxon 17,55% e Chevron 11,07%; taxa alta |

## Segunda passada — 26/12/2026 (itens "não confirmado" resolvidos com fonte primária)

**1. Taxa global oficial do MUND11 = 0,15% + 0,07% do VALU = 0,22% (CORRIGE os 0,26% / 0,19% anteriores).**
- Regulamento consolidado, Anexo I, item 10.1: "Taxa Global 0,15% ao ano, apropriada diariamente e paga mensalmente, sobre o PL"; mínimo mensal de R$ 10.000 (R$ 5.000 nos 12 primeiros meses, a contar da 1ª integralização); custódia máxima 0,03% fora da taxa global; sem performance, ingresso ou saída. Ato do Administrador (BTG) de 21/12/2026, vigência no fechamento de 21/12 ([ato](https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2ad4841a-c244-4cba-b7bc-e0debdb4865a), [regulamento](https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/eda5d594-651c-4c31-b330-8ed684a21fa5)).
- O Anexo diz que a Taxa Global **não inclui** a taxa do fundo investido (0,07%, VALU: [Vanguard](https://www.vanguardsouthamerica.com/en/product/etf/equity/E161/vanguard-ftse-global-all-cap-ucits-etf-usd-acc), JSON-LD "0.07%"). Lâmina oficial (consulta 01/12/2026, [PDF](https://arquivos-site.investoetf.com.br/documentos/mund11-lamina.pdf)): "Taxa de Adm. Brasil 0,15% · Exterior 0,07% · **Total 0,22%**". Portal Investo (24/12): Taxa Global 0,15%.
- Os 0,19% vinham da imprensa de 30/09 (Funds Society) e o etfsbrasil ainda mostra 0,19% + 0,07% = 0,26% (defasado). **Quando caiu de 0,19% para 0,15% não confirmado**: a lâmina de 01/12 já mostra 0,15%; o ato de 21/12 formaliza no regulamento.
- Ambiguidade no texto do regulamento: a "Taxa Máxima Global" diz que a taxa pode ser acrescida das taxas dos fundos investidos "atingindo no máximo 0,15%". Leio como teto da parte brasileira (a lâmina e o portal somam 0,15% + 0,07%). Dúvida para a Investo se quiser fechar.
- Piso mensal: R$ 10.000 × 12 = R$ 120 mil/ano. A partir do 13º mês (out/2027) a taxa efetiva passa de 0,15% se o PL ficar abaixo de **R$ 80 mi** (hoje R$ 92,5 mi em 22/12). Nos 12 primeiros meses o ponto é R$ 40 mi.
- Conta própria: IOF de 1,10% na remessa = 5,0 anos do custo total do MUND11 (era 4).
- GPUS11: portal Investo mostra Taxa Global 0,18% + fundo investido 0,07% = 0,25% (confere). SPXI11: Itaú publica taxa total **0,2455%** em 23/12/2026 ([itnow](https://www.itnow.com.br/spxi11/)); etfsbrasil 0,17% + 0,07% = 0,24%. Fecha a divergência: nem 0,21% nem 0,24%, e sim 0,2455% (empate de custo com o GPUS11, 0,25%).

**2. Ágio/deságio (fechamento B3 contra cota patrimonial).** Não achei série oficial pública (o gráfico do etfsbrasil carrega por script). Conta própria com NAV da Investo e fechamento do Yahoo:
| Ativo | Dia | Fechamento | Cota patrimonial | Ágio |
|---|---|---|---|---|
| MUND11 | 30/11 | R$ 102,17 | R$ 102,07 (lâmina) | +0,10% |
| MUND11 | 22/12 | R$ 103,18 | R$ 102,77 ([Investo](https://www.investoetf.com/etf/MUND11/)) | **+0,40%** |
| GPUS11 | 30/11 | R$ 123,76 | R$ 123,58 (lâmina) | +0,15% |
- Três pontos isolados, não uma série. O MUND11 em +0,40% está perto do gatilho de 0,5%. Fechamento do Yahoo é fonte secundária.
- Referência do fundo de fora: VALU fecha com deságio de 0,23% em 23/12 (preço US$ 4,6975 contra NAV US$ 4,7084; [Vanguard](https://www.vanguardsouthamerica.com/en/product/etf/equity/E161/vanguard-ftse-global-all-cap-ucits-etf-usd-acc)).

**3. Aderência ao índice.** Nenhuma gestora publica a diferença de retorno contra o índice. O MUND11 tem 3 meses; o VALU mostra retorno só um ano após o início (18/08/2026). Teste com PTAX do BCB não serve: o NAV do MUND11 contra VALU × PTAX variou −0,39% em um dia (18→21/12) só por horário de câmbio. Segue **não confirmado**; reavaliar em set/2027 (12 meses) com o retorno de 12 meses contra WRLD11/VWRA11 (etfsbrasil). GPUS11: +9,85% em 12 meses contra SPXI11 +10,02% e IVVB11 +9,55% (etfsbrasil, 23/12): −0,17 p.p. para o SPXI11 com custo praticamente igual (0,25% contra 0,2455%).

**4. NTN-B e "Outros" negativo (nov/2026).** Motivo **não confirmado** em documento. O que se confirmou:
- Padrão de mercado: o GPUS11 tem NTN-B 15/05/2033 1,39% e Outros −1,28%; o SPXI11 (Itaú) tem NTN-F 1,10%, LFT 0,15% e Outros −1,24% ([etfsbrasil](https://www.etfsbrasil.com.br/etfs/spxi11)). A soma sempre dá 100%: o título público é financiado por obrigação a pagar (MUND11: 99,06 + 8,18 − 7,24 = 100,00).
- O regulamento do MUND11 permite até 5% do PL em títulos públicos, renda fixa bancária, compromissadas e derivativos "exclusivamente para administração de riscos" (Anexo I, Investimentos Permitidos). 8,18% passa de 5% se for posição bruta: pergunta objetiva para a Investo (contato@investoetf.com).
- O portal da Investo em 22/12 mostra VALU 99,99% + caixa 0,01%: **a NTN-B não aparece mais**. Em nov. o PL saltou de R$ 5 mi para R$ 69 mi (lâmina), e as cotas se criam em lotes de 10.000 com liquidação D+2: **hipótese** (não confirmada) de caixa/garantia de passagem entre o aporte em reais e a compra do VALU.
- O portal tem "BTC e Garantias" (detalhes por tela dinâmica, sem texto coletável).

**5. Dados do VALU (fonte primária Vanguard, 30/11/2026).** Início 18/08/2026, Irish UCITS, réplica física por amostragem, 7.225 ações (índice 10.194), P/L 18,7, P/VP 3,1, ROE 18,2%. Cotas em circulação 1.220.088.153 × NAV US$ 4,71 = cerca de **US$ 5,7 bi** (conta própria; NAV de 23/12 com cotas de 30/11). Investo diz US$ 4,3 bi em 31/10 (compatível com crescimento); o EUR 6,49 bi do justETF não bate com nenhuma das duas, fica descartado. **EUA = 62,95%** (Vanguard, 30/11) e 62,86% (Investo, 31/10); o 58,69% do justETF é o ponto fora da curva. O `exterior_composicao.json` usa 62,3%: diferença de 0,65 p.p., pequena. Emergentes: 9,7% pelo FTSE (Taiwan EM, Coreia desenvolvida) contra 11,9% do arquivo pela classificação MSCI (Coreia EM); 9,73% + Coreia 2,05% = 11,8%, o que explica.

**6. Outros itens fechados.**
- *Estate tax:* **US$ 60.000** é o piso para o executor entregar o Form 706-NA de não residente; **não é indexado à inflação** ([IRS](https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states)). Posição do dono em SPHQ + VOO: cerca de US$ 78; o risco só importa se crescer de ordem de grandeza.
- *S&P 500 Quality (SPHQ):* nota de qualidade = ROE, razão de accruals (balanço) e alavancagem financeira; rebalanceamento semestral na terceira sexta de junho e dezembro (18/12/2026 foi o último) ([S&P DJI](https://www.spglobal.com/spdji/en/documents/methodologies/methodology-sp-quality-indices.pdf), [Invesco](https://www.invesco.com/us/en/financial-products/etfs/invesco-sp-500-quality-etf.html)).
- *VWO 12 meses 0,10%:* confirmado em [stockanalysis](https://stockanalysis.com/etf/vwo/) (24/12). Preço US$ 52,53 contra máxima de 52 semanas de US$ 61,54 (−14,6%) e dividendo de US$ 1,06 em 18/12. O MSCI EM de +10,52% vai só até 30/11 e o índice do VWO é FTSE: **contradição explicada em parte** por queda de dezembro; magnitude exata não confirmada.
- **Continuam não confirmados:** CAPE de Shiller primário; reciprocidade EUA–Brasil (AD SRF 28/2000); DXY; ETFs regionais da B3; tributação de BDR; P/L projetado dos emergentes (8,06).

## Fora da carteira que vale ficar de olho

### 26/12/2026
- **SPXI11 (Itaú, S&P 500 via VUAA):** mesmo ativo do GPUS11, cerca de 10 vezes a liquidez (R$ 28,6 mi por dia), PL de R$ 2,16 bi e 12 meses de 10,02% contra 9,85%. Taxa **divergente** entre fontes (0,21% da Itaú, 0,24% do comparador). É empate técnico e **não é melhor o bastante para trocar**: trocar gera IR sobre o ganho. Fica só como referência de custo e aderência para cobrar do GPUS11. Nunca entra sozinho no plano.
- **WRLD11:** mesmo índice do MUND11, com 16 vezes o PL e 4 vezes a liquidez, mas estrutura pior (VT nos EUA, 30% nos dividendos, 0,36%). Ponto de atenção, não confirmado: a Investo tem **dois ETFs no mesmo índice**. Se um dia incorporar um no outro ou trocar o ativo do WRLD11 para o VALU, o MUND11 pode ganhar escala, ou ser incorporado. Acompanhar fato relevante.
- **BDR BIVB39 (IVV):** taxa de 0,03%, mas pouca liquidez e estrutura EUA (30%). A tributação do BDR para o dono **não foi estudada** nesta sessão. Não é melhor que o GPUS11 para aporte pequeno.
- **Conclusão do primeiro estudo:** **nenhum ativo de fora é claramente melhor** que GPUS11/MUND11 para o dono, que aporta pouco por mês e quer evitar remessa. O MUND11 é o melhor custo-estrutura do grupo de ETFs globais da B3.

## Gatilhos e indicadores a monitorar

### Desde 26/12/2026 (o especialista avisa; não muda peso)
**Dos fundos (MUND11, GPUS11):**
- PL do MUND11 abaixo de R$ 50 mi ou queda de cotistas: risco de encerramento ou incorporação. Fato relevante da Investo sobre MUND11/WRLD11 (incorporação, troca de ativo-alvo, mudança de taxa).
- Diferença de 12 meses do GPUS11 contra SPXI11/IVVB11 pior que −0,3 p.p.: aderência piorando. O MUND11 entra na mesma conta quando tiver 12 meses (set/2027), contra WRLD11 e VWRA11.
- Ágio ou deságio da cota sobre a cota patrimonial acima de 0,5% no dia da compra. Série oficial não achada; a 2ª passada mediu +0,40% (MUND11, 22/12) e +0,15% (GPUS11, 30/11). Conferir a cota estimada do portal da Investo antes de comprar.
- Composição: NTN-B/"Outros" do MUND11 voltando acima de 5% do PL (limite do regulamento). Taxa global do MUND11 diferente de 0,15% + 0,07% = 0,22% (ou PL abaixo de R$ 80 mi após out/2027, quando vale o piso de R$ 10 mil/mês) ou do GPUS11 diferente de 0,18% + 0,07% = 0,25%.

**De mercado:**
- **S&P 500:** P/L projetado (FactSet) acima de 22 (o nível de 31/12/2025) ou abaixo de 15. Margem líquida projetada caindo do recorde de 16,4%. Crescimento de 2027 sem NVIDIA/Micron abaixo de 5%.
- **Prêmio de risco nos EUA** (1 ÷ P/L projetado − Treasury de 10 anos) abaixo de zero: alerta de bolsa cara contra renda fixa. Hoje está em +0,9 p.p.
- **Concentração:** Mag 7 acima de 35% do S&P (hoje 32,6% na Vanguard em 30/11) ou 10 maiores acima de 40%.
- **Fed:** juro acima de 4,6% (mediana de 2027) ou Treasury de 10 anos acima de 5,5%. Por outro lado, o primeiro corte do Fed é o gatilho de colheita para emergentes e desenvolvidos sem EUA.
- **Dólar PTAX:** acima de R$ 6,00 (passaria a máxima de 2026, R$ 5,9708) ou abaixo de R$ 5,00. Só informativo: a divisão é fixa, e dólar barato apenas compra mais cotas.
- **Valuation relativo:** desconto do MSCI World ex USA sobre o MSCI USA (hoje −20% no P/L projetado) e dos emergentes (−54%). Reconferir o P/L projetado dos emergentes (8,06) na ficha de dez/2026.

**Regras e impostos:**
- Qualquer mudança na alíquota de ETF de renda variável (a MP 1.303 de 2025 tentou 17,5% e caiu). Mudança na Lei 14.754 ou no IOF de remessa.
- **Classe Internacional:** 22,3% hoje (meta de 25%, banda de 20–30%). Abaixo de 20% vira prioridade de aporte pela política.

## Diário (data · o que mudou · fonte)
- 26/12/2026 · **Primeiro estudo completo** pedido pelo dono, rodado como subagente (fallback do Maestri). O que foi feito:
  - Confirmados os custos: GPUS11 0,25% (lâmina Investo de 30/11) e MUND11 0,26% (0,19%, Investo via Funds Society, + 0,07% do VALU, portal Investo).
  - Confirmadas as datas: MUND11 negocia desde 30/09/2026 (comunicado BTG/B3); GPUS11 desde 02/06/2025.
  - Valuation primário do MSCI (30/11) e do FactSet (18/12: P/L projetado de 16,9). Fed 4,00–4,25% com projeção de 4,6% em 2027. Treasury de 10 anos a 5,04% e PTAX a R$ 5,6779 (24/12).
  - Medida a exposição do bloco (EUA 73,6% hoje contra 62,3% do fluxo novo) e comparados os pares da B3 (o GPUS11 bateu o IVVB11 em 0,30 p.p. em 12 meses pelo imposto de 15%).
  - **Correções de rodadas anteriores:** o "S&P ~16,9x (estimativa própria)" do parecer 05 de 15/12 agora tem fonte (FactSet, 18/12). A taxa de 0,19% do MUND11, que estava "a confirmar", fica confirmada pela gestora, e o custo total é 0,26%, não 0,19%. O CAPE de 36,8 do parecer 05 era estimativa: a fonte secundária dá 38,3 (11/12), e a primária não foi confirmada.
  - **Limitação:** o orçamento de buscas na web da sessão acabou no meio do estudo. Ficaram sem pesquisa: o limite do *estate tax* no IRS, a metodologia do S&P 500 Quality, o DXY, a reciprocidade EUA (AD SRF 28/2000), ETFs regionais da B3 (Europa, Ásia, emergentes) e a tributação de BDR.
- 26/12/2026 · **Diário (2ª passada)** a pedido do dono, com a cota de busca renovada. Resolvido com fonte primária: (1) **taxa global oficial do MUND11 = 0,15% (regulamento, ato BTG de 21/12/2026) + 0,07% do VALU = 0,22%**, e não 0,26%; mínimo de R$ 10 mil/mês vale do 13º mês (PL de equilíbrio R$ 80 mi); (2) SPXI11 = 0,2455% (Itaú, 23/12); (3) ágio medido: MUND11 +0,40% (22/12), +0,10% (30/11); GPUS11 +0,15% (30/11); (4) NTN-B/"Outros" negativo: padrão também no GPUS11 e no SPXI11, soma 100%, sumiu da composição de 22/12; **motivo exato segue não confirmado** (hipótese: caixa/garantia entre aporte e compra do VALU; pergunta objetiva à Investo: 8,18% contra o limite de 5% do regulamento); (5) VALU: US$ ~5,7 bi, EUA 62,95%; (6) estate tax US$ 60 mil (IRS, não indexado) e metodologia do S&P 500 Quality. **Erro meu corrigido:** repeti 0,19% + 0,07% = 0,26% a partir da imprensa e do etfsbrasil sem abrir o regulamento. Aderência ao índice e CAPE primário seguem não confirmados.
- 26/12/2026 · **Diário (Comitê do dia 25, Fase 1a)** · parecer em `pareceres/especialistas/etfs-exterior_2026-12-26_comite.md`. Dados novos com fonte: cota patrimonial de 22/12 e estimativa intraday de 24/12 15h nos portais da Investo ([MUND11](https://www.investoetf.com/etf/MUND11/): cota 102,77, estimativa R$ 104,40, PL R$ 93,96 mi; [GPUS11](https://www.investoetf.com/etf/GPUS11/): cota 124,86, estimativa R$ 127,15, PL R$ 427,2 mi); fechamentos B3 de 23/12 pelo Yahoo (GPUS11 126,25; MUND11 104,03) e dos EUA de 24/12 (SPHQ 84,55; VOO 680,68; VEA 66,49; VWO 52,53; XLP 89,01; IXC 55,99). **Ágio medido de 22/12: GPUS11 +0,42% e MUND11 +0,40%** (os dois perto do gatilho de 0,5%); **regra de preço máximo adotada: estimativa da cota do portal × 1,005** (MUND11 R$ 104,92; GPUS11 R$ 127,79 com a estimativa de 24/12). Achados na base: MUND11 ainda com "taxa 0,19% (imprensa)", GPUS11 "taxa não confirmada" e "3,1% da máxima" (hoje −5,0%), SPHQ/VOO com saldo de 14/12 (certo: US$ 56,77 e US$ 25,96), radarEtfs VEA/VWO/XLP com "COMPRAR" contra a regra do dono. Nenhuma recomendação mudou. **Erros meus corrigidos no próprio parecer antes de entregar:** (1) escrevi que o ágio de 0,4% "custava menos que 2 meses de taxa": é o contrário, equivale a quase 2 anos da taxa de 0,22%; (2) superestimei o efeito de SPHQ/VOO no bloco (R$ 60): o certo é cerca de R$ 27 (22,3% → ~22,6%). Continuam não confirmados: aderência ao índice, série oficial de ágio, motivo da NTN-B de nov/2026 no MUND11, fechamento B3 de 24/12 (o Yahoo não trouxe).
- 26/12/2026 · **Comparação com concorrentes, 1ª rodada** (regra do dono de 26/12, `especialistas/README.md`; fora da curva = mesma exposição com taxa 0,2 p.p. menor ou erro de acompanhamento claramente menor em 12 meses). Só número do mesmo período (retornos até 23/12/2026, ETFs Brasil; taxas nos regulamentos e portais). **1 fora da curva de 5: GOLD11.**
  - **GOLD11 × BIAU39 × GLDX11 → FORA DA CURVA (taxa).** GOLD11 0,55% (0,30% regulamento + 0,25% IAU) contra BIAU39 **0,25%** (só IAU; custo do BDR **não confirmado**) e GLDX11 0,55%. Retorno 12m: −18,21% / **−18,00%** / −18,41%; no ano −14,41% / −14,52% / −14,69%; oscilação 12m 27,90% / 30,64% / 28,19%; queda máx. −28,90% / −30,34% / −28,97%; liquidez média R$ 28,04 mi / R$ 23,62 mi (mediana de dezembro ~R$ 3,2 mi pelo Quilate) / R$ 0,86 mi; PL GOLD11 R$ 1,757 bi, GLDX11 R$ 37,4 mi ([ETFs Brasil](https://www.etfsbrasil.com.br/comparador/gold11/biau39/gldx11), 26/12). Registrado em `analises/GOLD11.json → comparacao` e em `carteira_dados.json → ideias` (tipo comparacao). Vantagem real: R$ 3,00 por ano a cada R$ 1.000 (R$ 0,32 sobre os R$ 106 de hoje); some se o custo do BDR passar de 0,05%. Coincide com o gatilho antigo do Quilate (liquidez > R$ 5 mi por 3 meses e custo ≤ 0,30%). Pendentes: custo e tributação do BDR; liquidez de dia comum; carteira do GLDX11 (agregador mostra "VanEck Agribusiness", parece erro).
  - **MUND11 → sem fora da curva (somos o mais barato).** 0,22% contra WRLD11 0,36%, VWRA11 0,44%, ACWI11 0,62% (taxas: regulamento e lâminas Investo; etfsbrasil 26/12). Erro de acompanhamento: **não dá para comparar**, o MUND11 tem 3 meses e o 12m dos pares (8,78% / 9,20% / 8,75%) é de outro período. Reavaliar em set/2027.
  - **GPUS11 → sem fora da curva.** 0,25% contra IVVB11 0,23%, SPXB11 0,23%, SPXI11 0,2455%: nenhum 0,2 p.p. mais barato. 12m (23/12): GPUS11 9,85%, SPXI11 10,02% (−0,17 p.p.), IVVB11 9,55%, SPXB11 9,71%: dentro do ruído, não "claramente menor". Liquidez do SPXI11 10 vezes a nossa (R$ 28,6 mi contra R$ 2,89 mi), mas liquidez não é critério da regra.
  - **VOO → sem fora da curva.** Taxa 0,03% igual ao IVV (0,03%); 12m 8,85% contra 8,83% do IVV; PL US$ 1,07 tri contra US$ 870 bi ([stockanalysis](https://stockanalysis.com/etf/compare/voo-vs-ivv-vs-splg/), 24/12/2026). SPLG (0,02% pelo que sei) **não confirmado** nesta sessão (a página não trouxe os dados); a diferença seria de 0,01 p.p., irrelevante.
  - **SPHQ → sem fora da curva; sem concorrente direto no mesmo índice** (S&P 500 Quality só tem o SPHQ). Vizinho de fator qualidade, índice diferente (MSCI USA Quality): QUAL, taxa 0,15% igual, US$ 45,6 bi contra US$ 20,3 bi, 12m 10,07% contra 12,50% do SPHQ ([stockanalysis](https://stockanalysis.com/etf/compare/sphq-vs-qual-vs-splg/), 24/12/2026). Fica registrado como vizinho, não como comparação direta.
  - **Lição:** a regra de taxa é objetiva e dispara fácil em ETF com camada local (GOLD11); o difícil é o "erro de acompanhamento 12m", que nenhuma gestora publica: uso a diferença de retorno do agregador e só aviso quando for maior que a diferença de taxa. Próxima rodada: dia 10 de janeiro/2027 (a regra é dia 10 dos meses sem resultados; ETF não tem trimestral).
- 28/12/2026 · **Ataque dos EUA a Cuba** (parecer `pareceres/especialistas/guerra_cuba_etfs-exterior_2026-12-28.md`): efeito quase nulo nos ETFs (futuro S&P −0,51%, dólar offshore +0,05%, Rigel 06h43 BRT; ≈ −R$ 6 a 7 sobre R$ 1.193). Por dentro (`exterior_composicao.json`): petróleo 3,55% e defesa pura 1,02% em GPUS11/VOO; SPHQ 4,86% petróleo (3,02% refinarias) e Lockheed 1,19%; Cuba 0%. Sensibilidade: 1% de dólar = R$ 11,93; 1% de S&P = R$ 9,58. Nada mudou.
- 28/12/2026 · **Colchão do dólar medido** (S&P do Yahoo × PTAX de fim de mês do BCB SGS 1, fev/2017–dez/2026, 119 meses): correlação −0,36; nos 20 meses com S&P < −3%, média de −6,21% em US$ e −4,31% em R$ (dólar +2,09%, subiu em 13 de 20); contraexemplo out/2018 (−13,6% em R$). **Erro meu e achado:** `cotacoes_longas.json → dolar` e `cripto.BTCUSD` estão deslocados 1 mês (`mesBRT` em candle 00:00 UTC; erro médio 2,32% contra a PTAX do mesmo mês e 0,46% contra o mês seguinte). Com a série errada a correlação deu +0,04. Para câmbio, usar sempre a PTAX do BCB até o Rigel corrigir.

## Páginas completas dos ETFs (pedido do CEO, 26/12/2026) — `analises/{GPUS11,MUND11,GOLD11,SPHQ,VOO}.json`
- Gravados: ficha (com fonte e data por item), conversa para leigo, comparação onde cabe (GPUS11, MUND11, SPHQ, VOO; GOLD11 mantida), fontes, não confirmado, PDFs lidos.
- **Lidos por inteiro com `pdf_oficial.py`:** lâmina GPUS11 (30/11), lâmina e regulamento consolidado MUND11 (36 págs.), regulamento GOLD11 (24 págs., vigência 03/06/2026). Resumos de prospecto do SPHQ (28/08/2026) e do VOO (28/04/2026) buscados na SEC EDGAR (`data.sec.gov/submissions/CIK...json`, funciona com User-Agent genérico).
- **Achados novos:** (1) regulamento do MUND11 diz que o índice reavalia a cada **3 meses**; a lâmina diz "semestral" (divergência não resolvida). (2) SPHQ: taxa **0,15% líquida, 0,20% bruta**, a Invesco devolve 0,05% por contrato até 31/08/2028 (recuperável por 3 anos). (3) GOLD11: taxa máxima global 0,57%, administrador pode reduzir sem aprovação; índice LBMA Gold Price provido pela ICE Benchmark Administration; regulamento proíbe fundo sintético/alavancado. (4) MUND11: regulamento permite empréstimo de ativos e swap com aprovação da CVM. (5) GPUS11: B3 dá R$ 1,90 mi/dia (6 meses), o agregador R$ 2,89 mi.
- **Sem dado (não estimado):** regulamento do GPUS11 (PDF carregado por script na Investo, não localizado); sites da Vanguard (VOO, VUAA, VALU) bloqueiam com 403; Invesco carrega números por script (início, patrimônio, volume do SPHQ e VOO vieram do StockAnalysis, marcados "fonte não oficial"); volume médio oficial de SPHQ/VOO; custodiante de SPHQ/VOO; página do MUND11 na B3 deu 404.
- **Erro de método corrigido:** deleguei a busca a subagentes de leitura web e eles voltaram vazios (sites bloqueiam). Buscar direto por script (urllib com User-Agent) funcionou.
- **Errata 28/12/2026 (ata do 06, item 1):** o gatilho "Brent fev/27 fechando acima de US$ 100" (parecer de hoje e json do GPUS11) passa para o **Brent ICE mar/27 (BZH27)**; gatilho único da casa = mar/27 acima de US$ 100 por 5 pregões, referência US$ 88,38 em 28/12 (quadro do Rigel). O fev/27 para de negociar em 30/12/2026; o mar/27 em 29/01/2027; depois abr/27 (BZJ27, até 26/02/2027) [P ICE, ice.com/products/219/Brent-Crude-Futures/expiry, 28/12/2026]. Parecer original não reescrito; pesos fixos 20/12/68 e recomendação sem mudança.
