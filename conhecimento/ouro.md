# Conhecimento — Especialista de Ouro (Quilate)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
GOLD11 (12% fixo do Internacional)

## Mapa do setor (ciclo, motores, pares globais)

### Primeiro estudo — 26/12/2026

**Convenções desta memória**
- "LBMA" = LBMA Gold Price PM (US$/onça), administrado pela ICE Benchmark Administration. A série diária oficial (prices.lbma.org.uk) **bloqueia acesso automatizado**: usei as **médias trimestrais oficiais** publicadas pelo WGC e, para o dia a dia, o contrato futuro COMEX (`GC=F`, Yahoo Finance), que **não é o LBMA**, mas anda colado a ele.
- Juro real = rendimento do título americano de 10 anos protegido da inflação (TIPS), série `DFII10` do FRED (Fed de St. Louis).
- Números marcados "cálculo nosso" foram feitos por mim a partir das séries citadas; não são de relatório de terceiros.

**1. O que é o ouro numa carteira (e o que ele não é)**
- Ouro **não gera caixa**: não tem lucro, aluguel nem cupom. Não existe DCF, Bazin ou Graham para ele (por isso o `02_PHILOSOPHY.md` trata os ETFs da classe Internacional sem valuation individual). O retorno vem só da variação do preço.
- Ele cumpre três papéis numa carteira de previdência de 20+ anos: (a) **seguro de cauda** (crise financeira, crise fiscal, guerra, desconfiança em moeda); (b) **diversificador**, porque anda pouco junto com ações; (c) **reserva de valor de longo prazo** fora do sistema bancário de qualquer país.
- O preço dele, no curto e médio prazo, é decidido por **quem compra e quem vende na margem**, e não pela oferta das minas (que muda pouco de um ano para o outro).
- Por que os bancos centrais têm ouro (pesquisa WGC/YouGov 2026, 76 bancos centrais, coleta de 05/02 a 19/05/2026, publicada em 16/06/2026): **90%** citam o desempenho em crises (recorde), **84%** a reserva de valor de longo prazo, **82%** a diversificação. Entre emergentes, **85%** citam proteção geopolítica. Fonte: https://www.gold.org/news-and-events/press-releases/central-banks-set-step-gold-buying-over-next-year

**2. Os cinco motores do preço**

| Motor | Como age | Onde está (dez/2026) | Fonte e data |
|---|---|---|---|
| **Juro real dos EUA** (TIPS 10a) | É o "custo de oportunidade" de ficar com um ativo que não paga nada. Juro real subindo = ouro sob pressão. | **1,93%** em 31/12/2025 → mínima de **1,72%** (27/02/2026) → máxima de **2,95%** (05/10 e 03/12/2026) → **2,86%** em 22/12/2026 | FRED `DFII10`: https://fred.stlouisfed.org/series/DFII10 (baixado em 26/12/2026) |
| **Fed (juro básico)** | Fed subindo juro tira atratividade do ouro e fortalece o dólar. | Faixa de 3,50–3,75% desde 11/12/2025; **voltou a subir**: 3,75–4,00% em 17/09/2026 e **4,00–4,25% em 10/12/2026** | FRED `DFEDTARL`/`DFEDTARU`: https://fred.stlouisfed.org/series/DFEDTARU |
| **Inflação americana** | Inflação alta sozinha não basta: o que pesa é a reação do Fed. Em 2026 a inflação subiu e o Fed reagiu → ruim para o ouro. | CPI (índice cheio) de nov/2026 **+3,73% em 12 meses** (cálculo nosso: 337,196 ÷ 325,063); inflação implícita de 10 anos **2,17%** (24/12/2026) | FRED `CPIAUCSL` e `T10YIE` |
| **Dólar global** | Ouro é cotado em dólar: dólar forte = ouro mais caro para o resto do mundo = pressão. | DXY **98,28** (31/12/2025) → mínima de 96,22 (27/01/2026) → **106,06** (24/12/2026), **+7,9% no ano**; índice amplo do Fed `DTWEXBGS` 119,75 → **125,88** (18/12/2026) | Yahoo `DX-Y.NYB`; FRED `DTWEXBGS` |
| **Bancos centrais** | Compradores estruturais e pouco sensíveis a juro; o WGC observa que **compram mais quando o preço cede**. | **321,2 t no 3T26** (+42% a/a; maior desde o 4T24); 675 t no acumulado de 2026 até setembro (+6%); média trimestral de 5 anos ≈ 227 t | WGC, Gold Demand Trends 3T26, 03/11/2026: https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-q3-2026/central-banks |
| **ETFs e barras/moedas** | O investidor ocidental é o comprador "rápido" e sensível a juro; o asiático, mais estrutural. | ETFs: +211 t no 3T26; estoque recorde de **4.256 t** (set); em **nov/2026 saída de US$ 1,6 bi** (−21 t, para 4.254 t), a primeira depois de 4 meses de entrada; ainda **+US$ 40 bi / +225 t no ano**. Barras e moedas: 268 t no 3T26 (−19% a/a) | WGC 03/11/2026 (link acima) e WGC Gold ETF Flows nov/2026, publicado em 08/12/2026: https://www.gold.org/goldhub/research/gold-etfs-holdings-and-flows/2026/12 |
| **Joalheria (Índia/China)** | Consumidor sensível a preço: compra menos quando o preço sobe, o que amortece altas. | 313 t no 3T26 (**−17% a/a**, o pior 3º trimestre da série), mas o valor gasto subiu para US$ 43 bi | WGC 03/11/2026 |
| **Oferta (minas + reciclagem)** | Muda pouco: mina cresce ~1–3% ao ano; a reciclagem "quase não reage" ao preço alto, segundo o WGC. | Mina **1.070,9 t no 3T26** (+3%, recorde de 3º tri); reciclagem 314,5 t (−8%, mínima de 3 anos); oferta total 1.368,6 t | WGC, Executive Summary 3T26: https://www.gold.org/download/file/21338/Executive-summary.pdf |

**3. Balanço do mercado: últimos 4 trimestres (4T25 a 3T26, cálculo nosso somando a Tabela 1 do WGC)**
- Oferta total **5.226,5 t** = mina 3.929,7 t + reciclagem 1.374,2 t − hedge líquido dos produtores.
- Bancos centrais **885,1 t** (≈ **17%** da demanda total); ETFs **402,0 t**; barras e moedas **1.481,6 t**; joalheria (consumo) **1.324,2 t**; tecnologia ≈ 330 t.
- Preço médio LBMA por trimestre (oficial, WGC): 3T25 **US$ 3.456,5** · 4T25 **US$ 4.135,2** · 1T26 **US$ 4.872,9** · 2T26 **US$ 4.506,3** · 3T26 **US$ 4.262,2**.
- Leitura do trimestre: no 1T26, com preço médio recorde, os bancos centrais compraram só **57,7 t**; no 2T26 e no 3T26, com o preço mais baixo, voltaram a **296,3 t** e **321,2 t**. É o comportamento de **comprador de queda**: amortece a baixa, mas não impede.
- Demanda acumulada de 2026 até setembro: 3.881 t, praticamente igual ao recorde de 2025 (3.884 t), e valor recorde de US$ 566 bi (WGC, Executive Summary 3T26).

**4. O ano de 2026 em uma linha do tempo (ouro em US$, futuro COMEX `GC=F`, Yahoo; GOLD11 em R$, B3)**
| Data | Ouro US$/oz | GOLD11 R$ | Dólar R$ | Juro real 10a | O que aconteceu |
|---|---|---|---|---|---|
| 31/12/2025 | 4.341,10 | 24,77 (30/12) | 5,48 | 1,93% | ouro +64% em 2025 |
| **29/01/2026** | **5.318,40 (máxima de fechamento)** | **29,17 (máxima)** | 5,20 | 1,89% | pico depois de +29% em janeiro |
| 30/01/2026 | 4.745,10 | 26,56 | 5,19 | 1,90% | queda de ~11% num dia, a pior desde 2013, com desmonte de alavancagem e rumor de Fed mais duro (Morningstar: https://global.morningstar.com/en-gb/markets/why-are-gold-silver-plunging ; WisdomTree via Kitco, 10/02/2026: https://www.kitco.com/news/article/2026-02-10/golds-most-extreme-drawdowns-signal-tactical-reassessments-not-durable) |
| 30/06/2026 | 4.038,50 | 21,52 | 5,17 | 2,20% | juro real subindo |
| 30/09/2026 | 4.186,70 | 22,28 | 5,18 | 2,93% | Fed sobe juro em 17/09 |
| 23/10/2026 | 4.007,90 | **20,74 (mínima do GOLD11)** | 5,05 | 2,66% | queda máxima do GOLD11: **−28,90%** desde 29/01 |
| 20/11/2026 | **3.515,40 (mínima do ano)** | — | — | — | saída de ETFs nos EUA, venda por liquidez depois da volatilidade das ações de tecnologia (WGC 08/12/2026) |
| 24/12/2026 | **3.646,70** | 21,20 (23/12) | 5,65 (PTAX 5,6779) | 2,86% (22/12) | Fed em 4,00–4,25% desde 10/12 |

- No ano: ouro em US$ **−16,0%**, em 12 meses **−19,1%**, **−31,4% desde a máxima**. GOLD11 em R$: **−14,4% no ano**, **−18,2% em 12 meses**, **−27,3% desde a máxima**. O dólar (+3,1% no ano, +8,6% desde 29/01) **amorteceu** a queda para o investidor brasileiro. Fonte: Yahoo (`GC=F`, `GOLD11.SA`, `BRL=X`), cálculo nosso, 26/12/2026; rentabilidade do GOLD11 conferida com ETFs Brasil (https://www.etfsbrasil.com.br/etfs/gold11, cotação de 23/12/2026: 12 meses −18,21%, no ano −14,41%, máx. queda −28,90% em 23/10/2026).
- **Diagnóstico:** o tombo de 2026 seguiu o roteiro clássico — juro real dos EUA de 1,7% para 2,9%, Fed voltando a subir juro com inflação perto de 3,7% e dólar forte — enquanto a demanda dos bancos centrais seguiu firme. **Os motores "rápidos" (juro real, dólar, ETFs ocidentais) venceram os motores "lentos" (bancos centrais).**

**5. Ciclos longos (para ter estômago)**
- 2011–2015: fechamento mensal de **US$ 1.828,50 (ago/2011)** para **US$ 1.060,30 (dez/2015)**: **−42%** em 4 anos; só voltou a superar o pico em **2020** (US$ 1.978,60 em ago/2020). Fonte: Yahoo `GC=F` mensal, cálculo nosso, 26/12/2026.
- Lição para a holding: o ouro pode passar **anos** andando de lado ou caindo, e o peso de 12% da classe (≈3% do patrimônio) é o tamanho certo para um seguro: dói pouco quando cai e ajuda quando o resto da carteira apanha.

**6. Ouro na carteira brasileira (medido por nós)**
- Desde o início do GOLD11 (11/12/2020) até 23/12/2026 (6,03 anos): GOLD11 **+112,0% (13,27% a.a.)**; CDI **+91,5% (11,37% a.a.)**; Ibovespa (só preço, sem dividendos) **+44,8% (6,33% a.a.)**; IVVB11 (S&P 500 em reais) **+134,5% (15,18% a.a.)**. Fontes: Yahoo (`GOLD11.SA`, `^BVSP`, `IVVB11.SA`), BCB SGS 12 (CDI diário: https://api.bcb.gov.br/dados/serie/bcdata.sgs.12/dados?formato=json), cálculo nosso, 26/12/2026.
- Correlação semanal GOLD11 × Ibovespa: **−0,20** em 3 anos e **−0,33** em 5 anos; GOLD11 × IVVB11: **+0,21** (3 anos); GOLD11 × PTAX: **+0,28** (3 anos). Cálculo nosso, retornos semanais (Yahoo e BCB PTAX SGS 1), 26/12/2026.
- Nos 6 piores meses do Ibovespa desde 2021, o GOLD11 subiu em 3 (jun/2022: Ibov −11,5% e GOLD11 +8,4%; abr/2022: −10,1% e +1,6%; out/2021: −6,7% e +5,6%) e caiu pouco nos outros 3 (out/2026: −9,9% e −1,8%; fev/2023: −7,6% e −2,4%; mai/2026: −7,2% e −0,1%). Cálculo nosso, fechamentos mensais do Yahoo.
- O GOLD11 carrega **duas proteções juntas: ouro + dólar**. É exatamente o que o `02_PHILOSOPHY.md` quer da classe Internacional ("exposição cambial é desejada").

**7. Pares globais (veículos de ouro físico em bolsa)**
| Veículo | Taxa | Tamanho | Fonte e data |
|---|---|---|---|
| IAU (iShares Gold Trust, BlackRock) — **o ativo dentro do GOLD11** | **0,25% a.a.** | US$ 53,76 bi; **459,05 t** de ouro físico; lista de barras publicada; início 21/01/2005 | https://www.ishares.com/us/products/239561/ishares-gold-trust-fund (24/12/2026). Custodiante do IAU: **não confirmado nesta sessão** (a página não mostra) |
| GLDM (SPDR Gold MiniShares, State Street) | **0,10% a.a.** | US$ 28,16 bi; custodiante **JPMorgan Chase Bank, N.A.** | https://www.ssga.com/us/en/intermediary/etfs/spdr-gold-minishares-trust-gldm (24/12/2026) |
| GLD, IAUM, SGOL | taxas **não confirmadas nesta sessão** | — | — |
| Todos os ETFs físicos de ouro do mundo | — | 4.254 t; US$ 502 bi (nov/2026) | WGC 08/12/2026 |

## Nossos ativos x pares

### Primeiro estudo — 26/12/2026

**GOLD11 por dentro (fonte primária: cadastro da CVM)**
- Nome na CVM: TREND ETF LBMA OURO CLASSE DE ÍNDICE INVESTIMENTO NO EXTERIOR - RESPONSABILIDADE LIMITADA; CNPJ 37.985.763/0001-49; constituído em 01/12/2020; adaptado à Resolução CVM 175 em 25/10/2024; situação "Em Funcionamento Normal".
- **Gestor: XP Allocation Asset Management Ltda.** (CNPJ 37.918.829/0001-88); **administrador e custodiante: Banco BNP Paribas Brasil S/A**; auditor: KPMG.
- **Patrimônio líquido: R$ 1.753.795.428,68 em 22/12/2026.**
- Fonte: CVM Dados Abertos, `registro_fundo_classe.zip` (registro_fundo.csv e registro_classe.csv), baixado em 26/12/2026: https://dados.cvm.gov.br/dados/FI/CAD/DADOS/registro_fundo_classe.zip
- Listagem na B3: 11/12/2020 (primeiro ETF de ouro da B3). Não paga proventos.
- **O que tem dentro:** cotas do **IAU** (ouro físico) — composição de nov/2026: IAU **100,03%** do PL, caixa 0,00%, outros −0,03% (ETFs Brasil, https://www.etfsbrasil.com.br/etfs/gold11, consulta de 26/12/2026). O índice de referência é o **LBMA Gold Price** (B3/Bora Investir, https://borainvestir.b3.com.br/cotacoes/etfs/GOLD11/, 23/12/2026). Na prática, o GOLD11 = IAU × dólar, convertido todo dia.
- **Liquidez:** média diária de 6 meses de **R$ 30,55 milhões** e 7.972 negócios (B3/Bora Investir, 23/12/2026). Cotistas: 137.342 (ETFs Brasil, data não informada) / 137.909 (Marcelo Fayh, fechamento de nov/2026: https://marcelofayh.com.br/etf-de-ouro-b3/).
- Limite para empréstimo de cotas: 70% do PL (ETFs Brasil).

**Taxa do GOLD11 — o ponto que o 06 pediu para resolver**
- Mais provável: **0,30% a.a. do próprio GOLD11 + 0,25% a.a. do IAU = 0,55% a.a. de custo total**. Fontes: ETFs Brasil (primária 0,30%, secundária 0,25%, total 0,55%); Marcelo Fayh, 05/11/2026 (total 0,55%); Nord Investimentos, 03/06/2026 (0,30% + taxa do fundo estrangeiro: https://www.nordinvestimentos.com.br/blog/gold11-gldx11-etfs-e-fundos-de-ouro/); Genial (0,30%, números de jan/2026).
- **Rastreamento medido (cálculo nosso):** de 11/12/2020 a 23/12/2026 o GOLD11 rendeu **13,27% a.a.** contra **13,63% a.a.** do IAU × PTAX → diferença de **−0,36 ponto por ano**, compatível com a camada local de 0,30% (a taxa do IAU já está embutida no preço do IAU). Por ano: 2021 −0,74; 2022 +0,82; 2023 −0,66; 2024 −2,61; 2025 +0,97; 2026 até 23/12 −1,08 ponto. O ruído anual (horário de fechamento diferente entre B3 e Nova York, PTAX das 13h) é maior que a taxa, então **a medição de 2026 sozinha não confirma nem descarta** uma taxa maior.
- **"1,05% a.a."**: aparece em **um único blog** (Rádio Renda Mensal, 15/03/2026: https://radiorendamensal.com.br/xxp-dobra-taxa-gold11-ouro-resgate/), sem citar fato relevante nem assembleia, e falando em taxa antiga de 0,50% (que não bate com nenhuma outra fonte). A busca por fato relevante não achou nada. **Não confirmado** — trato como boato até ler o regulamento.
- "0,75%–0,95%": aparece num trecho do site da XP Asset (segundo o resumo de busca); o site da XP **bloqueia acesso automatizado** (HTTP 403 e "Acesso Bloqueado" em 26/12/2026), então **não confirmado**.
- O informe diário da CVM (`inf_diario_fi_202612`) **não traz** o GOLD11 (ETFs ficam fora), então não deu para medir pela cota oficial.

**GOLD11 × alternativas na B3 (todas confirmadas no cadastro da CVM ou em duas fontes)**
| Ticker | Gestora | Como funciona | Taxa total | PL | Fonte |
|---|---|---|---|---|---|
| **GOLD11** | XP | cotas do IAU (ouro físico em US$) → **ouro + dólar** | ~0,55% (0,30% + 0,25%) | R$ 1,754 bi (CVM, 22/12/2026) | acima |
| GLDX11 | Investo | cotas do OUNZ (VanEck Merk, ouro físico em US$) → ouro + dólar | 0,55% | R$ 37,3 mi (CVM, 22/12/2026) | Fayh 05/11/2026; CVM |
| GOLX11 | XP | futuro de ouro da B3 (GLD) + Tesouro Selic | 0,20% | R$ 980,6 mi (nov/2026) | Fayh 05/11/2026 |
| GOLB11 | BTG Pactual | idem | 0,40% | R$ 672,7 mi (nov/2026) | Fayh |
| GLDI11 | Itaú (IT NOW GOLD BRL) | idem | 0,33% (Fayh) / 0,40% (Nord) | R$ 219,5 mi (CVM, 21/12/2026) | CVM; Fayh; Nord |
| OURO11 | Bradesco (B-Index Ouro BRL) | idem | 0,20% | R$ 90,8 mi (CVM, 22/12/2026) | CVM; Fayh |
| AURO11 | Buena Vista | ouro + venda de opções de compra (renda mensal) | 0,98% | R$ 46,2 mi (CVM, 23/12/2026) | CVM; Fayh |
| OROF11 | Galapagos | ouro físico custodiado | 0,37% | R$ 4,5 mi | Fayh (não conferido na CVM) |
| BIAU39 | BDR do IAU | ouro físico em US$ | 0,25% (só a do IAU; custo do emissor do BDR **não confirmado**) | liquidez **não confirmada** (série no Yahoo só desde 02/12/2026) | Nord 03/06/2026 |
| ABGD39 | BDR do SGOL (abrdn) | ouro físico em US$ | 0,17% (Nord) | **não confirmado** | Nord |

**Achado importante (medido por nós): os ETFs de futuro da B3 NÃO carregam o dólar.**
- O contrato futuro de ouro da B3 (GLD) é cotado **em US$ por onça** e liquidado pelo LBMA Gold Price PM (ficha da B3: https://www.b3.com.br/pt_br/produtos-e-servicos/negociacao/commodities/ficha-do-produto-8AA8D0CC982C97FE01982D320A3A5A93.htm); o índice IFGOLD B3 segue o 1º vencimento com o caixa no DI/Selic (https://b3.com.br/pt_br/market-data-e-indices/indices/indices-de-segmentos-e-setoriais/indice-do-futuro-de-ouro-b3-ifgold-b3.htm).
- Teste real: de 23/10 a 30/11/2026 o dólar subiu **+10,1%** e o ouro em US$ caiu **−8,5%**. Resultado: GOLD11 **+0,8%**, GLDX11 **+1,0%**; GOLX11 **−9,1%**, GOLB11 **−8,5%**, GLDI11 **−9,1%**, OURO11 **−9,2%** (Yahoo, cálculo nosso). Ou seja, os de futuro entregam **ouro em dólar + diferença de juros Brasil–EUA**, sem a variação do câmbio.
- A Nord (03/06/2026) classifica esses fundos como "com hedge cambial" — confere com a medição. O texto do Marcelo Fayh (05/11/2026) diz o contrário — **está errado** segundo a medição.
- Consequência para a holding: **GOLX11/GOLB11/GLDI11/OURO11 não substituem o GOLD11**, porque tiram o dólar, que é metade da proteção que a classe Internacional quer. O GOLD11 é o veículo certo para o mandato; o que se discute é só o custo.

**Tributação (conferir com o Leão/Fisco):** ganho na venda de ETF de ouro: 15% (20% em day trade), DARF pelo investidor, **sem** a isenção de R$ 20 mil/mês das ações e **sem** come-cotas; prejuízo compensa ganhos de renda variável. Fontes: Marcelo Fayh, 05/11/2026; Nord, 03/06/2026. **Não conferido na lei nesta sessão.**

**Posição do dono (base `carteira_dados.json`, dataBase 25/12/2026):** 5 cotas, PM R$ 21,34 (compra de 21/12/2026), saldo R$ 106,00 = **1,8% do patrimônio** (alvo 3,0% = 12% × 25%) e **8,2% da classe Internacional** (alvo 12%). Está **abaixo** do peso fixo: o motor de aporte já direciona dinheiro para ele.

### 2ª passada — 26/12/2026 (fonte primária)
- **Taxa do GOLD11 = 0,30% a.a. (CONFIRMADA).** Regulamento vigente desde 03/06/2026, item 5.1 (Taxa Global 0,30%, base 252 dias), 5.2 (Taxa Máxima Global 0,57%, inclui as taxas dos fundos investidos), 5.3 (sem performance), 5.4 (custódia máxima 0,03%): https://filemanager-cdn.mziq.com/published/05b6efd8-3a6d-4365-bca7-bd9eee6572eb/b4b1bd83-aa7d-4d68-b76e-a3836882e0e3_37985763000149-REG03062026V01-001211948.pdf. ANBIMA Data (20/05/2026): global 0,3%, máxima 0,57%, gestão 0,0021%, distribuição 0%: https://data.anbima.com.br/fundos/transparencia-de-taxas-de-fundos/37985763000149. Aumento da taxa exige assembleia com maioria das cotas em circulação.
- **"1,05%" REFUTADO; "0,75–0,95%" EXPLICADO.** Comunicados do administrador (BNP Paribas): 13/03/2026 (alteração de 12/03 = só links da plataforma ANBIMA) e 18/06/2026 (inclusão da taxa máxima de custódia, sem impacto). AGO de 23/06/2026 era só de demonstrações financeiras e não foi instalada. O "0,75–0,95%" está na página da XP Asset num bloco que é **resto de modelo de FII** (classificação "FII Renda/Gestão Ativa/Shopping", performance IPCA+6%, distribuição mensal); o bloco de cima da mesma página diz 0,30% (https://www.xpasset.com.br/fundos/gold11/, 26/12/2026). **Lição: nunca usar a faixa 0,75–0,95% dessa página.** Custo total = 0,30% + 0,25% (IAU) = **0,55%**.
- **Carteira do GOLD11 em 24/12/2026 (XP):** 4.578.942 cotas do IAU (R$ 1.762.940.867,94; 99,98%) + XP CASH B1 (0,01%); cota patrimonial R$ 21,24; PL R$ 1.762.828.270,51. Administrador BNP Paribas, gestor XP Allocation (ANBIMA).
- **Ágio/deságio medido (7 pregões, 11 a 23/12/2026):** preço B3 contra cota patrimonial, média **−0,19%**, faixa −0,46% a +0,05%. Preço gruda na cota (fundo in-kind, lotes de 50.000 cotas). Poucos pontos; a série de 497 cotas está atrás do bloqueio do site da XP (HTTP 403 para robô).
- **BIAU39:** B3, programa BDR de ETF: paridade **1 IAU : 4 BDR**, ISIN BRBIAUBDR008, gestor do lastro BlackRock Fund Advisors (https://finservices.b3.com.br/documents/823983/1006460/Programa_BRBIAUBDR008.pdf). Negocia desde 28/05/2021 (Yahoo `firstTradeDate`; eu tinha escrito "desde 02/12/2026" por causa da janela baixada: **erro meu, corrigido**). **Liquidez de 02 a 23/12/2026 (16 pregões): mediana ~R$ 3,2 mi/dia, picos de R$ 24,6 mi (02/12) e R$ 56,6 mi (03/12), 7 dias abaixo de R$ 2 mi**; GOLD11 faz R$ 12 a 36 mi/dia. Custo do depositário **não confirmado** (Descritivo Operacional do Banco B3 não abriu).
- **IAU:** custodiante **JPMorgan Chase Bank, N.A., London branch**; fiduciário BNY Mellon; taxa do patrocinador 0,25% do NAV (US$ 124 mi em 2025): 10-K FY2025, https://www.sec.gov/Archives/edgar/data/1278680/000143774926006055/iau20251231_10k.htm. **GLD: 0,40%** (SSGA, 24/12/2026, https://www.ssga.com/us/en/intermediary/etfs/spdr-gold-shares-gld). IAUM e SGOL: ainda não confirmados.
- **Gatilho antigo derrubado:** "taxa local > 0,60%" não existe mais; novo gatilho = fato relevante ou convocação de assembleia sobre a taxa do GOLD11.

## Fora da carteira que vale ficar de olho

### Primeiro estudo — 26/12/2026
(dica para o dono acompanhar; nada disso entra sozinho no plano)
- **BIAU39 (BDR do IAU):** mesmo ouro físico do GOLD11, sem a camada local de 0,30% → custo total perto de 0,25% contra ~0,55% do GOLD11 (≈ 0,30 ponto por ano a menos). Em 20 anos, 0,30 p.p./ano é ≈ 6% de patrimônio a mais naquela fatia. **Não está melhor hoje**: liquidez e custo do emissor do BDR não confirmados, e a série de preço é recente (desde 02/12/2026 no Yahoo). Gatilho para levar ao dono: liquidez diária > R$ 5 mi por 3 meses e custo total confirmado ≤ 0,30%.
- **GOLX11 (XP, 0,20%):** o mais barato da B3, mas **sem dólar** (medido). Só faria sentido se o dono quisesse ouro sem câmbio — não é o mandato da classe Internacional.
- **GLDM (0,10%) no exterior:** o mais barato entre os grandes; o dono já decidiu não fazer remessa para aportes pequenos (21/12/2026). Fica só como referência de custo.
- **AURO11:** renda mensal com venda de opções, mas taxa de 0,98% e limita a alta do ouro; caiu −22,0% em 12 meses contra −10,8% do GOLD11 (Fayh, nov/2026). Não serve para seguro de cauda.

## Gatilhos e indicadores a monitorar

### Primeiro estudo — 26/12/2026
Peso de 12% é fixo (decisão do dono, 21/12/2026). Os gatilhos abaixo geram **alerta**, nunca mudança de peso.

**Macro (o preço do ouro)**
1. **Juro real 10a (FRED `DFII10`)**: 2,86% em 22/12/2026. Acima de **3,0%** sustentado = mais pressão; abaixo de **2,0%** = vento a favor.
2. **Fed**: 4,00–4,25% desde 10/12/2026. O sinal de **fim do ciclo de alta** é historicamente o gatilho de recuperação do ouro.
3. **Dólar (DXY / `DTWEXBGS`)**: DXY 106,06 em 24/12/2026 (+7,9% no ano). DXY voltando para baixo de 100 = alívio.
4. **Bancos centrais (WGC, trimestral; próximo: GDT 4T26, ~início de fev/2027)**: alerta se a compra cair abaixo de **150 t por trimestre por 2 trimestres seguidos** ou virar venda líquida (Rússia vendeu 19 t no 3T26). PBoC (China) e Polônia são os maiores compradores declarados (63 t e 40 t no 3T26).
5. **Fluxo de ETFs (WGC, mensal, ~dia 8)**: nov/2026 −US$ 1,6 bi. Três meses seguidos de saída na América do Norte = alerta.
6. **CPI e inflação implícita (FRED `CPIAUCSL`, `T10YIE`)**: CPI +3,73% em 12 meses (nov/2026). Inflação alta **com Fed parado** é o cenário bom para ouro; inflação alta **com Fed subindo** é o ruim (o de 2026).

**Câmbio (o GOLD11 em reais)**
7. **PTAX (BCB SGS 1)**: R$ 5,6779 em 24/12/2026. Real se valorizando forte reduz o GOLD11 mesmo com ouro parado (correlação semanal GOLD11 × PTAX +0,28 em 3 anos).

**Operacional do GOLD11**
8. **Taxa**: ler o regulamento/lâmina na CVM ou no site da XP (acesso manual). Se a camada local passar de **0,60%**, levar ao dono a comparação com BIAU39/GLDX11.
9. **Rastreamento**: diferença GOLD11 × (IAU × PTAX) pior que **−1,0 ponto por ano** por 12 meses = alerta (histórico desde 2020: −0,36 p.p./ano).
10. **PL e liquidez**: PL R$ 1,754 bi (CVM 22/12/2026), liquidez R$ 30,6 mi/dia (B3). Alerta se o PL cair abaixo de R$ 500 mi ou a liquidez abaixo de R$ 5 mi/dia.
11. **Fato relevante da XP**: mudança de taxa, troca de ativo-alvo, incorporação ou encerramento.
12. **Lei/MP sobre tributação de ETFs** (com o Leão).

## Diário (data · o que mudou · fonte)
- 26/12/2026 · Primeiro estudo completo. Ouro US$ 3.646,70 (24/12, COMEX), −31,4% desde a máxima de 29/01/2026; GOLD11 R$ 21,20 (23/12), −27,3% desde a máxima. Queda explicada por juro real (1,72% → 2,95%), Fed voltando a subir (4,00–4,25%) e dólar forte (DXY +7,9%), com bancos centrais ainda comprando (321 t no 3T26). GOLD11: PL R$ 1,754 bi (CVM 22/12/2026), gestor XP Allocation, administrador e custodiante BNP Paribas, 100% em IAU; taxa provável 0,30% + 0,25% = 0,55% (rastreamento medido −0,36 p.p./ano); "1,05%" **não confirmado** (um único blog). Achado: ETFs de futuro da B3 (GOLX11, GOLB11, GLDI11, OURO11) não carregam o dólar (medido: 23/10–30/11/2026) → não substituem o GOLD11. Fontes: WGC (GDT 3T26 de 03/11/2026, ETF Flows de 08/12/2026, pesquisa de bancos centrais de 16/06/2026), FRED, BCB, CVM Dados Abertos, B3, iShares, SSGA, Yahoo.
- 26/12/2026 · Erro corrigido: o `exterior_composicao.json` e textos antigos citam a gestora como "XP (Trend ETF)"; na CVM o gestor registrado é a **XP Allocation Asset Management** (marca Trend). O texto de um agregador que diz que os ETFs de futuro "sobem quando o dólar sobe" está errado (medido).
- 26/12/2026 (2ª passada) · Taxa do GOLD11 confirmada em 0,30% no regulamento (03/06/2026) e na ANBIMA (20/05/2026), teto de custo 0,57%, sem performance; "1,05%" refutado (alteração de 12/03/2026 foi só de links); "0,75–0,95%" é resto de modelo de FII na página da XP. Ágio/deságio medido: −0,19% em média (7 pregões). BIAU39: paridade 1:4, negocia desde 2021, liquidez mediana ~R$ 3,2 mi/dia e irregular; custo do depositário não confirmado. Custodiante do IAU: JPMorgan Londres. GLD 0,40%. Erro corrigido: eu disse que o BIAU39 só tinha histórico desde 02/12/2026; era a janela baixada. Fontes: regulamento, ANBIMA Data, comunicados BNP Paribas, B3, SEC, SSGA, Yahoo (cálculo nosso).
- 26/12/2026 (Comitê dia 25) · Revisão do GOLD11 para o aporte. Recomendação mantida: COMPRAR, alvo 3,0% do patrimônio (12% da classe), teto de exposição 10, preço de execução até ~0,5% acima da cota patrimonial (cota 24/12 = R$ 21,24; limite ~R$ 21,35; regra de julgamento, não de valuation). Base errada a corrigir: `premissas.json` ainda diz taxa não resolvida (0,55/0,75–0,95/1,05%); o certo é 0,30% + 0,25% = 0,55%, sem performance (regulamento 03/06/2026, ANBIMA 20/05/2026). Preço da base 21,14 contra fechamento B3 de 23/12 de R$ 21,18 (XP Asset). Não confirmado: custo do depositário do BIAU39, taxas IAUM/SGOL, série completa da cota, tributação na lei. Parecer: pareceres/especialistas/ouro_2026-12-26_comite.md.
- 28/12/2026 · Ataque dos EUA a Cuba (04h BRT): o ouro **não reagiu ao ataque**; a queda (US$ 3.646,70 em 24/12 → US$ 3.604,70 à 00h BRT) veio **antes**, com DXY subindo (106,06 → 106,35) e juro real em 2,86% (FRED `DFII10`, 22/12); depois do ataque, ouro parado em ~US$ 3.608–3.617 (Yahoo `GC=F` 15 min, baixado 06h47 BRT). Lição: evento geopolítico local, sem petróleo, sem bloqueio e sem mexer no juro, não move o ouro; em 2026 manda juro real + dólar. GOLD11 indicativo ≈ −0,4% contra 23/12 (ouro −0,1%, dólar offshore −0,3%; cálculo nosso). Recomendação e peso sem mudança. Parecer: pareceres/especialistas/guerra_cuba_ouro_2026-12-28.md.
