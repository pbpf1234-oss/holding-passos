# Conhecimento — Especialista de FIIs Híbridos e Multiestratégia (Mosaico)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

Convenções: "FNET n" = https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=n (documento oficial no Fundos.NET). "Cálculo do Mosaico" = conta minha com números oficiais (não é número publicado pelo gestor). Preço-base do Comitê: R$ 157,96 em 23/12/2026 (`premissas.json`; B3 fechada em 24, 25 e 31/12).

## Cobertura
KNRI11

## Mapa do setor (ciclo, motores, pares globais)
_Primeiro estudo, 26/12/2026._

**O que é um "híbrido".** É um fundo de tijolo com mais de uma tipologia na mesma carteira, quase sempre lajes corporativas + galpões logísticos (o KNRI11 é o caso clássico). No informe mensal da CVM o KNRI11 aparece como "Tijolo / Renda / Multicategoria / gestão ativa" (FNET 1410964, 11/2026). Os "multiestratégia" e os fundos de fundos (FoF) são outra família: compram cotas de outros FIIs e CRIs e vivem de rendimento mais ganho de giro. Os sites não usam a mesma classificação: o Investidor10 trata o KNRI11 como tijolo e o ETFs Brasil como multicategoria ([Investidor10](https://investidor10.com.br/fiis/knri11/), [ETFs Brasil](https://www.etfsbrasil.com.br/comparador/hgru11/knri11), consultados em 26/12/2026).

**Os motores do híbrido.**
1. **Duas tipologias em ciclos diferentes.** Em 2026 o galpão está no melhor momento da história, e a laje se recupera, mas devagar e com muita obra nova:
   - Logística Classe A no estado de SP (3T26): vacância de 4,4% (era 8,2% no 3T25), preço pedido de R$ 43,51/m² (R$ 30,92 no 2T26) e absorção líquida de 646.595 m² no trimestre. Em MG: vacância de 2,5% e R$ 30,36/m². Fonte: Kinea/Buildings no gerencial de nov/26 do KNRI11 (FNET 1399896).
   - Escritórios A/B em SP (3T26): vacância de 15,00% (14,46% no 2T26 e 17,39% no 3T25). A alta veio de 192,3 mil m² de estoque novo, a maior entrega trimestral desde 2018. Absorção líquida de 112.747 m² e preço pedido médio de R$ 100,97/m². Por região: Pinheiros 5,9% de vacância e R$ 154,76/m²; Chucri Zaidan 12,1% e R$ 108,31; Paulista 11,4%; Vila Olímpia R$ 212,16/m² (FNET 1399896). Belo Horizonte: vacância de 9,62%, com o Centro em 35,13%.
   - Oferta nova: cerca de 391 mil m² de escritórios previstos em SP em 2026, a maior oferta em 10 anos, dos quais ~203 mil m² no 2S26 ([InvestNews, 20/08/2026](https://investnews.com.br/investimentos/nova-onda-de-predios-de-escritorio-em-sp-veja-quais-sao-os-fiis-mais-expostos/amp/)).
2. **Reciclagem de portfólio (o motor que mais pesa no KNRI11).** O fundo vende imóveis maduros com lucro e paga esse ganho aos poucos. A Kinea informava cerca de **R$ 700 milhões de "lucros potenciais a realizar"** (laudo menos custo histórico, sem contar o Biosquare), o que dá ~R$ 24,8/cota pelo cálculo do Mosaico com 28.204.047 cotas (gerencial jan/26, FNET 1099777). Esse é o colchão que sustenta a distribuição acima do recorrente.
3. **Juros.** Com Selic de 13,75% (Copom mantido, gerencial do KFOF11 de nov/26, FNET 1399304), o IFIX negocia a **0,86x o VP** (gerencial do HGRE11 de nov/26, FNET 1407805). Em nov/26 o juro real de 3 anos caiu 53 bps, para 7,46% (FNET 1399304). O Tesouro IPCA+ 2035 pagava 7,43% em 22/12/2026 (Tesouro, registrado em `carteira_dados.json`). Os híbridos foram o **melhor segmento do IFIX em 2026: +6,29% no ano até novembro**, contra −2,23% do IFIX (FNET 1399304). O mercado já pagou pelo "porto seguro".
4. **Contrato.** Atípico (longo, multa cheia) contra típico (revisional a cada 3 anos). Índice de reajuste: IPCA ou IGP-M.

**Pares globais (para medir o preço).** Em mar/26 os REITs dos EUA negociavam com desconto mediano de 19,3% sobre o NAV de consenso. O desconto em escritórios era de 33,6% (jan/26) e em industrial de 13,37% (fev/26) ([S&P Global NAV Monitor](https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/2/nav-monitor-us-reits-end-january-at-median-16-2-discount-to-net-asset-value-97852413)). Diversificados americanos de lajes estavam com descontos de 28% a 44% em abr/26 (JBG SMITH −28%, American Assets −37,6%, Douglas Emmett −43,7%; tabela de NAV de consenso citada pela busca, dados de 30/04/2026, fonte secundária). **Leitura:** um híbrido com 61% em lajes negociado a ~3,5% de desconto (KNRI11) está caro na régua global, ou então o mercado brasileiro trata a Kinea como porto seguro. Os FoFs da B3 negociam a 0,81–0,89x o VP, um "desconto sobre desconto".

**Família dos fundos de fundos: o que mudou desde que este papel foi escrito.**
- **BCFF11 não existe mais.** A carteira foi para o BTHF11 (0,8 cota de BTHF11 por cota de BCFF11). O último pregão do BCFF11 foi em 18/10/2024 e o BTHF11 começou a ser negociado em 16/12/2024 ([Rico](https://riconnect.rico.com.vc/analises/bcff11-o-maior-fundo-de-fundos-imobiliarios-vai-fechar-o-que-acontece-com-os-investidores/), [Seu Dinheiro](https://www.seudinheiro.com/2024/bolsa-dolar/fundo-imobiliario-pioneiro-na-b3-bcff11-deixa-de-ser-negociado-na-sexta-feira-dividendos-vinp)).
- **RBRF11 não existe mais.** Foi amortizado em cotas do RBRX11 (fator de 0,85437912485 cota de RBRX11 por cota de RBRF11), com leilão de frações a R$ 8,397881618 e instrumento de encerramento em dez/2025 (FNET 1052546, 1086527). A gestora RBR foi comprada pelo **Pátria** (contrato de 10/12/2025, FNET 1058407).
- Seguem vivos: **KFOF11** (Kinea) e **HFOF11** (Hedge). Números na seção "Fora da carteira".

## Nossos ativos x pares
_Primeiro estudo, 26/12/2026._

### KNRI11 — Kinea Renda Imobiliária (o dono tem 1 cota, PM R$ 156,06)
**Raio-X (gerencial nov/26, FNET 1399896; informe mensal 11/2026, FNET 1410964; informe trimestral 3T26, FNET 1382704):**
- **Tamanho e preço.** PL de R$ 4.616.030.992 e VP de R$ 163,67/cota em 30/11/2026, com 28.204.047 cotas. A P/VP é de **0,965** ao preço-base de R$ 157,96, e de 0,941 ao preço de 30/11 (R$ 154,00). A cota subiu de R$ 146,10 (18/12) para R$ 157,96 (23/12), **+8,1% em 3 pregões, sem fato relevante no Fundos.NET** (`historico.json`). Motivo não confirmado.
- **Liquidez.** Média de R$ 7,15 mi/dia em nov/26, 9ª maior participação no IFIX (2,976%).
- **Taxa.** **1,11% a.a. sobre o valor de mercado**, sem performance. Sobe em reais quando a cota sobe. É o ponto fraco frente ao HGLG11 (0,6%). Critério 11 do Cerrado = 0, correto.
- **Carteira.** 18 imóveis: 12 prédios de escritórios (166.959 m²) e 6 galpões (472.620 m²), mais de 150 inquilinos. A Kinea diz 17 propriedades além do Biosquare; o gerencial conta 18 com o Biosquare.
  - **Receita: 60,55% escritório / 39,45% logística**. Conferi pelo informe 3T26: escritórios somam 45,97 pontos e galpões 28,08 dos percentuais de receita por imóvel, ou seja, ~62% / 38% (cálculo do Mosaico).
  - **Valor de laudo:** escritórios R$ 2.447 mi (58%) e galpões R$ 1.753 mi (42%), total de R$ 4.200 mi, igual aos R$ 4.204,7 mi do informe (cálculo do Mosaico com os laudos Colliers de jun/26 que estão no gerencial). **Pela receita, o "híbrido" já é majoritariamente laje, e o Biosquare aumenta essa fatia.**
  - Por estado: SP 66,06%, RJ 17,45%, MG 16,49% da receita.
- **Contratos.** Atípicos 45,76%, típicos 54,24%. Reajuste: IPCA 80,10%, IGP-M 19,90%. Prazo médio remanescente de **3,26 anos** (escritórios 2,79; logística 3,98). Prazo médio dos contratos firmados: 9,33 anos.
- **Vacância (30/11/2026).** Física de **1,73%**, financeira de **4,52%** e financeira ajustada por carências de 6,05%.
  - Por tipologia: escritórios com física de 7,67% e financeira de 7,24%; logística 0% / 0%.
  - Vacância financeira por prédio: Buenos Aires Corporate 71,65%, Lagoa Corporate 26,10%, Madison 20,60%, Botafogo TC 11,97% e Joaquim Floriano 6,85%. A vacância da Torre Crystal (Torre C) do Rochaverá não afeta o resultado, porque há **renda mínima garantida (RMG)** com saldo de R$ 79.499.844 e consumo zero em nov/26. A RMG tem garantidor (Lesath), limitada a R$ 70.338.000 no informe 3T26.
  - A vacância física caiu de 4,30% (jan/26) para 1,73% (nov/26), em boa parte pelas vendas do Jundiaí Industrial Park e do PIB Sumaré (FNET 1297216, 1338388).
- **Inadimplência (3T26, % da receita do próprio imóvel).** Joaquim Floriano 10,6%, Madison 5,1%, Bela Paulista 1,8%, Rochaverá Ebony/Marble 1,4%. Os galpões estão em zero (FNET 1382704).
- **Concentração.**
  - Por imóvel: Rochaverá Torre Crystal é **13,6% da receita** (70% do prédio, laudo de R$ 760 mi); depois vêm Diogo Moreira/Bunge (atípico, 7,5%) e CD Pouso Alegre (7,1%) (informe 3T26).
  - **Lojas Renner** ocupa o CD Santa Cruz (6,6% da receita) e o CD Cabreúva (3,3% da receita, mas laudo de R$ 723,6 mi: parte do aluguel foi securitizada num CRI de R$ 200 mi a IPCA + 7,25%, com vencimento em mar/2036). Juntos são ~10% da receita e **~21% do valor dos imóveis** (cálculo do Mosaico). Nenhum inquilino passa de 25% da receita, então o critério 7 = 1 está correto.
  - **Marisa** (CD Itaquá, 2,7% da receita) já deu calote no aluguel em 2023 ([Suno](https://www.suno.com.br/noticias/marisa-amar3-calote-knri11-proventos/)). No 3T26 a inadimplência ali era zero.
- **Dívida e passivo (informe 11/2026).** Ativo de R$ 5.049,0 mi e passivo de R$ 432,97 mi (**8,6% do ativo**, cálculo do Mosaico). O passivo inclui obrigações por securitização de recebíveis de R$ 265,7 mi (CRI do Cabreúva), "outros valores a pagar" de R$ 106,7 mi (natureza não confirmada) e adiantamento de aluguéis de R$ 26,1 mi. Há ainda o **financiamento Bradesco do Biosquare: R$ 195,3 mi a TR + 9,50%**, com carência de juros de 18 meses após o fim da obra e amortização em 133 meses depois da carência (FNET 1399896). Imóveis com ônus: R$ 521,0 mi.
  - No ativo há **R$ 392,4 mi em CRI** (compromissada Bradesco de R$ 53,5 mi + séries VERT 21E0669785 e 19I0775385/86; lastro das séries VERT não confirmado), R$ 266,3 mi a receber por vendas de imóveis e R$ 76,2 mi em títulos públicos.
  - **Correção para o `premissas.json`:** o campo `cri` fala em "CRI de R$ 55 mi". O número atual do ativo é R$ 392,4 mi e o do passivo R$ 265,7 mi.
- **Resultado (DRE do gerencial, R$):**

| | set/26 | out/26 | nov/26 | nov R$/cota |
|---|---|---|---|---|
| Aluguéis caixa | 24.930.277 | 25.352.763 | 24.403.735 | 0,87 |
| Aluguéis antecipados | 2.526.716 | 2.579.850 | 2.579.850 | 0,09 |
| Receita financeira | 2.425.605 | 2.911.046 | 3.431.669 | 0,12 |
| Lucro com venda de ativo | 1.451.214 | 1.228.207 | 981.465 | 0,03 |
| Despesas (cond. + IPTU + outras) | −6.228.717 | −5.696.461 | −4.882.766 | −0,17 |
| **Resultado** | 25.105.094 | 26.375.405 | 26.513.951 | **0,94** |
| Reserva usada | 5.919.358 | 4.649.047 | 4.510.500 | 0,16 |
| **Distribuição** | 31.024.452 | 31.024.452 | 31.024.452 | **1,10** |

  - **Recorrente sem lucro de venda (cálculo do Mosaico): 0,839 (set) → 0,892 (out) → 0,905 (nov)**. A melhora veio da receita financeira (+R$ 1,0 mi em dois meses), não do aluguel, que caiu R$ 0,95 mi de out para nov.
  - **Cobertura de nov/26:** 85,5% com o resultado total e **82,3% sem o lucro de venda**.
  - **Acumulado do 2S26 (jul–nov):** resultado de R$ 149,3 mi contra distribuição de R$ 155,1 mi, cobertura de 96,3%. Sem os R$ 24,7 mi de lucro de venda, cai para 80,3% (cálculo do Mosaico).
  - **Atenção:** o `rec` 0,94 do `premissas.json` inclui 0,03 de lucro de venda, e o `naoRec` 0,16 é **uso de reserva**, não receita não recorrente. Proposta para o card 04: rec 0,905, naoRec 0,035, reserva 0,16.
  - Base de caixa da lei (95% do lucro semestral): o fundo declarou 96,5% do resultado financeiro líquido do semestre até o 3T26 (informe trimestral).
- **Distribuições (avisos estruturados no Fundos.NET):**
  - Jun/25–nov/25: R$ 1,00/mês.
  - Dez/25: 1,25 (com 0,22 extraordinário de aluguéis antecipados, descontado de jan/26).
  - Jan/26: 0,88.
  - Fev–mai/26: 1,10.
  - Jun/26: **1,38** (1,10 + 0,28 extraordinário de parcela de venda, FNET 1238321).
  - Jul–nov/26: 1,10.
  - **12 meses (dez/25–nov/26) = R$ 13,41/cota, DY de 8,49%** ao preço-base. O ritmo recorrente de 1,10 × 12 dá 8,36% (cálculo do Mosaico).
  - Os 1,10 vieram depois da venda do Jundiaí Industrial Park, que segundo a Kinea acrescentou 0,07 (FNET 1099777). A venda do Athenas acrescentou 0,03 (FNET 1075381).
- **Reciclagem recente (comunicados):**
  - Athenas: vendido por R$ 95 mi, lucro de R$ 44,1 mi (1,56/cota), 40% à vista em dez/25, 40% em 12 meses e 20% em 24 meses (FNET 1029050).
  - Jundiaí Industrial Park (90%): R$ 255 mi, lucro de R$ 77 mi (2,73/cota), 60% em jan/26, 20% em jul/26 e **20% em jan/27** (FNET 1075294).
  - PIB Sumaré: R$ 26 mi, 36,3% acima do laudo mas no custo, sem lucro; 24% à vista e 6 parcelas semestrais de R$ 3,3 mi (FNET 1297216).
  - Compra de +13% da Torre Crystal em jan/26 (FNET 1099777).
  - **Direção da reciclagem:** vende galpões e prédios antigos e compra laje AAA em SP (Crystal, Biosquare).
- **Biosquare (Pinheiros, 69% do fundo, total aportado de R$ 357,2 mi).**
  - Torre corporativa inteira pré-locada (39.229 m² BOMA, do 7º ao 25º andar) para uma "multinacional de tecnologia" (FNET 865148, 26/03/2025). A imprensa e a SiiLA apontam a **Amazon**: 120 meses, 8 meses de carência, **R$ 6,72 mi/mês (~R$ 171/m²)** ([ClubeFII/SiiLA](https://www.clubefii.com.br/fiis/KNRI11?id_msg=1154968); [fiis.com.br, 06/04/2025](https://fiis.com.br/noticias/fundo-imobiliario-knri11-anuncia-lucro-maior-locacao-14-anos)). **O fundo não confirma o inquilino nem o valor.**
  - Habite-se previsto para mar/26 (FNET 1126045). Prédio entregue no 1S26 ([InvestNews, 20/08/2026](https://investnews.com.br/investimentos/nova-onda-de-predios-de-escritorio-em-sp-veja-quais-sao-os-fiis-mais-expostos/amp/)). O "(em desenv.)" sai da ficha no gerencial de out/26 (FNET 1368920).
  - Lojas: 3 de 4 pré-locadas (Ráscal, Starbucks, Pobre Juan; FNET 1126045).
  - **A Kinea não disse quando a receita começa ("em até 18 meses", InvestNews, ago/26).**
  - **Ordem de grandeza (cálculo do Mosaico com o dado de imprensa não confirmado):** 6,72 × 69% = R$ 4,64 mi/mês = **R$ 0,164/cota/mês bruto**. Os juros do financiamento (só os 9,5%, sem a TR) dão R$ 18,6 mi/ano = R$ 0,055/cota/mês quando acabar a carência. **Líquido: ~R$ 0,11/cota/mês**, o que levaria o recorrente de ~0,90 para ~1,01. Pela régua da casa isso continua **não confirmado** até aparecer no gerencial.
- **Absorção das carências já contratadas.** +R$ 432 mil/mês a partir de fev/27 e +R$ 442 mil/mês a partir de mai/27 (≈ +0,016/cota/mês, FNET 1399896).
- **Renovações.**
  - CD Pouso Alegre: renovado por 5 anos acima do aluguel anterior (set/26, FNET 1338388).
  - CD Global Jundiaí: 8.860 m² renovados acima da inflação, com vigência a partir de jan/27 (out/26, FNET 1368920).
- **O laudo foi validado pelo mercado.** Em 21/12/2026 o HGRE11 comprou a Torre D do mesmo Rochaverá por R$ 287,9 mi, ou **R$ 19.655/m²** (14.648 m²), a cap rate de 8,2% (FNET 1418106). O laudo do KNRI11 para a Torre Crystal dá R$ 20.331/m² (R$ 760 mi ÷ 70% de 53.401 m²) e para Ebony/Marble R$ 18.067/m² (cálculos do Mosaico). **O VP do KNRI11 no Rochaverá está em linha com uma transação real de dezembro.**

**KNRI11 x pares (26/12/2026):**

| | KNRI11 | HGRE11 (vizinho, lajes) | HGLG11 (logística) | KFOF11 (FoF Kinea) | HFOF11 (FoF Hedge) |
|---|---|---|---|---|---|
| P/VP | 0,965 | 0,74 (110,89 / 149,89) | 0,89 | 0,89 (76,00 / 85,17 em 30/11) | 0,81 (5,95 / 7,32 em 30/11) |
| Distribuição | 1,10 (resultado 0,94) | 0,85 (resultado 0,88) | 1,17 (recorrente ~1,00–1,04, Rota) | 0,80 | 0,060 ("muito próxima do FFO") |
| Vacância | física 1,73% / fin. 4,52% | física 7,9% | física 2,9% | n.a. | n.a. |
| Taxa | 1,11% s/ valor de mercado | não confirmada nesta sessão | 0,6% | 0,92% s/ PL + 20% > IFIX | 0,60% + 20% > IFIX |
| Dívida/passivo | 8,6% do ativo | passivo de 16,5% do ativo (426,1/2.586,5) | 12,5% | ~0 | ~0 |
| Fontes | FNET 1399896, 1410964 | FNET 1413218, 1407805 | `conhecimento/fii-logistica.md` | FNET 1399304, 1410969 | FNET 1415237, 1411177 |

- **Quem é melhor em quê:**
  - KNRI11 tem a carteira mais diversificada (18 imóveis, mais de 150 inquilinos, 3 estados), a vacância física mais baixa entre os de lajes, dívida baixa e gestão ativa que realiza ganho de verdade (TIR de 16% a.a. no Athenas e de ~11% a.a. no Jundiaí, pelos comunicados).
  - Perde em taxa (1,11% sobre valor de mercado contra 0,6% do HGLG11) e em preço: **é o tijolo mais caro da carteira do dono pela P/VP**, ~12% acima da média do IFIX (0,965 ÷ 0,86, cálculo do Mosaico).
  - HGRE11 paga com o resultado cobrindo (103%) e está a 0,74, mas tem vacância de 7,9% e R$ 363 mi de obrigações de aquisição (`premissas.json`, card de lajes).
- **Pioneirismo.** A Kinea foi pioneira no Brasil em pré-locar torre corporativa inteira em obra; segundo o gestor, um dos maiores contratos do mercado em ~20 anos ([InfoMoney, 05/04/2025](https://www.infomoney.com.br/onde-investir/faria-lima-esta-escassa-e-pinheiros-virou-opcao-estrategica-diz-gestor-da-kinea/amp/)). A mesma lógica de reciclagem com ganho, aplicada a laje, é a que os REITs diversificados de qualidade usam lá fora.

## Fora da carteira que vale ficar de olho
_Primeiro estudo, 26/12/2026. Dicas: nunca entram sozinhas na carteira nem no plano._
- **HFOF11 (Hedge Top FoFII 3).**
  - P/VP de 0,81, com cota de mercado de R$ 5,95 contra cota patrimonial de R$ 7,32 em 30/11/2026. Rendimento de R$ 0,060/mês (DY de ~12,1% a.a., cálculo do Mosaico); a gestão diz que o valor é "muito próximo ao FFO" e que pretende mantê-lo. PL de R$ 1,58 bi e 84.633 cotistas (FNET 1415237).
  - **Recompra de cotas ativa:** 950 mil cotas em nov/26 com desconto médio de 22,9%, e 14,11 mi de cotas desde ago/25 com desconto médio de 17,3%. Isso aumenta o VP por cota de quem fica.
  - É a forma mais "alavancada" de colher a virada do ciclo: o desconto sobre o VP do fundo soma-se ao desconto dos FIIs que ele tem (IFIX a 0,86x).
  - Contra: taxa em cascata (0,60% + 20% sobre o que exceder o IFIX + a taxa dos fundos investidos) e carteira pesada em crédito (aumentando HREC via Hedge SEED). Não é melhor que o KNRI11 como núcleo; é tática de ciclo.
- **KFOF11 (Kinea FoF).**
  - P/VP de 0,89 (76,00 / 85,17, desconto de 10,76% em 30/11/2026), rendimento de 0,80/mês (DY anualizado de 12,63% na conta do gestor) e reserva acumulada não distribuída de R$ 0,78/cota (leitura do gráfico do gerencial). Caixa + LCI = 7,4% do PL. Liquidez de R$ 1,13 mi/dia. Taxa de 0,92% a.a. sobre o PL + 20% do que exceder o IFIX (FNET 1399304).
  - Desconto menor e taxa maior que o HFOF11, e a mesma cascata de taxas.
- **GARE11 e TRXF11 (híbridos de renda urbana/varejo).**
  - P/VP de 0,88 e 0,93 e DY estimado de 11,6% e de 11,8% a 19,8% para 2026 (Safra, mai–jun/26; Santander, fev/26: [Safra Junho FIIs](https://www.safra.com.br/data/files/4C/A7/D6/3C/247AE910FDA2D4E9E3ADF9C2/Junho_FIIs.pdf), [Santander](https://investimentos.santander.com.br/materiais/relatorios/Fundos-Imobiliarios.pdf)).
  - Números de casa de análise, **não confirmados em fonte primária**, com risco diferente (varejo, alavancagem). Estudar antes de qualquer comparação.
- **RBRX11 (sucessor do RBRF11) e BTHF11 (sucessor do BCFF11):** números atuais não confirmados nesta sessão. Ficam para o próximo estudo.
- **Conclusão:** **nenhum ativo fora da carteira é claramente melhor que o KNRI11 como núcleo.** O HFOF11 é a melhor relação preço/desconto para quem quer apostar na queda dos juros.

## Gatilhos e indicadores a monitorar
_Primeiro estudo, 26/12/2026._
1. **Biosquare: data do primeiro aluguel no gerencial.** Hoje há só o "em até 18 meses" (ago/26), com carência de 8 meses pela SiiLA. Quando aparecer receita, confirmar o valor por cota contra a ordem de grandeza de ~0,16 bruto / ~0,11 líquido de juros. **Gatilho para COMPRAR.**
2. **Distribuição de dez/26** (anúncio por volta de 30/12/2026; o semestre fecha em 31/12). Houve extraordinários em dez/25 (0,22) e jun/26 (0,28), e pelo contrato a 2ª parcela do Athenas (40%) cai ~12 meses após dez/25. Extraordinário possível, mas **não confirmado**. Corte abaixo de 1,10 sem data do Biosquare = alerta.
3. **Parcela de 20% do Jundiaí em jan/27** (R$ 51 mi de caixa; o lucro é realizado ao longo das parcelas, FNET 1075294). Depois dela, o colchão contratado das vendas encolhe: ficam a 3ª parcela do Athenas (~dez/27) e as parcelas do Sumaré, que não têm lucro.
4. **Novas vendas** que consumam os ~R$ 700 mi de lucro a realizar. Conferir preço contra o laudo e o destino do dinheiro (recompra de cotas abaixo do VP? amortização do Bradesco?).
5. **Vacância dos escritórios:** física de 7,67% e financeira de 7,24% em nov/26. Olhar Madison (20,6%), Lagoa (26,1%) e Buenos Aires (71,65%). Mais de 10% de vacância financeira em escritórios = reduzir o peso.
6. **Mercado de lajes em SP:** vacância de 15,00% no 3T26 e 391 mil m² de entregas em 2026. Pinheiros a 5,9% protege o Biosquare; a Chucri Zaidan a 12,1% importa para a Torre Crystal.
7. **Fim da RMG da Torre Crystal** (saldo de R$ 79,5 mi). Data de término e vacância da torre sem a garantia: **não confirmado**.
8. **Juros do financiamento Bradesco** (TR + 9,50% sobre R$ 195,3 mi). A carência acaba 18 meses após o fim da obra; data exata não confirmada (obra concluída no 1S26, então provavelmente em 2027–28).
9. **Taxa de administração** de 1,11% sobre o valor de mercado: cada +10% na cota = +10% de taxa em reais.
10. **Renner** (Santa Cruz + Cabreúva, ~21% do valor dos imóveis) e **Marisa** (Itaquá, histórico de calote em 2023): acompanhar o crédito.
11. **P/VP:** ≤ 0,92 (≈ R$ 150,6 com VP de 163,67) = desconto que compensa a cobertura de 82–85%. Acima de 1,00 = não aportar.
12. **IFIX P/VP** (0,86 em nov/26), Copom e juro real de 3 anos (7,46%): a virada do ciclo beneficia mais os FoFs e o HGRE11 (descontos maiores) que o KNRI11, que já está perto do VP.

## Diário (data · o que mudou · fonte)
- 26/12/2026 · **Primeiro estudo (Mosaico).** Mapa do segmento, raio-X do KNRI11 com gerenciais de nov/25 a nov/26, informes mensal (11/26) e trimestral (3T26), avisos de rendimento e comunicados de venda. Pares: HGRE11, KFOF11, HFOF11. Descobri que **BCFF11 (→ BTHF11, 2024) e RBRF11 (→ RBRX11, dez/2025; RBR comprada pelo Pátria) foram extintos**: atualizar a lista do papel. Principal achado: a cobertura de 82–85% do KNRI11 é uma **ponte** até o aluguel do Biosquare, paga com ganho de capital já realizado e por realizar (~R$ 700 mi), e não uma reserva que vai acabar. Mas o preço (P/VP de 0,965 depois de +8,1% em 3 pregões) já desconta essa tese. Correções sugeridas ao `premissas.json`: `rec` 0,905 (sem o lucro de venda de 0,035), `naoRec` = lucro de venda e não uso de reserva, `cri` (R$ 392,4 mi no ativo e R$ 265,7 mi no passivo, não R$ 55 mi). Recomendação: AGUARDAR, teto de 6%. Fontes: FNET 1399896, 1368920, 1338388, 1308346, 1238321, 1126045, 1099777, 1075381, 1052441, 1410964, 1382704, 1397433, 1075294, 1029050, 1297216, 865148, 1418106, 1399304, 1415237, 1052546, 1058407.
- 26/12/2026 · **Comitê do dia 25 (Mosaico), revisão completa do KNRI11.** Reconferi preço (R$ 157,96 em 23/12; B3 fechada, sem pregão novo), VP (R$ 163,67, FNET 1399896/1410964), P/VP 0,965, recorrente sem venda 0,905, cobertura 82,3%, vacância 1,73% física / 4,52% financeira, passivo 8,6% do ativo. Nenhum documento novo no Fundos.NET; rendimento de dez/26 ainda não anunciado (esperado ~30/12). Correções à base: rec 0,94→0,905, naoRec 0,16→0,035 (0,16 é reserva), `cri` R$ 55 mi→ativo R$ 392,4 mi / passivo R$ 265,7 mi, liquidez 6,35→7,15. Recomendação mantida: AGUARDAR, teto 6%, preço máximo R$ 150,60 (P/VP 0,92). Parecer: `pareceres/especialistas/fii-hibridos_2026-12-26_comite.md`. Fontes: FNET 1399896, 1410964, 1382704, 1418106; https://www.kinea.com.br/fundos/fundo-imobiliario-kinea-renda-knri11/ (rendimento nov/26 R$ 1,10, pago 14/12).
- 26/12/2026 · **Regra "morar no RI" e dossiê (Mosaico), KNRI11.** Li inteiros: DFs 06/2026 com parecer PwC (FNET 1331654), regulamento 27/05/2026 (1205468), informe anual 2026 (1330417), atas/edital (1416462, 1377135, 1049012), Fato Relevante da Biosquare (865148), esclarecimento B3 (863647). Resolvido: CRI do ativo = Vert 43ª/1ª série R$ 250 mi, 8,5% prefixado, devedor NK 089, sem rating, garantia de imóvel e ações + 2 séries Renner IPCA+6% (R$ 37 mi cada); RMG da Torre Crystal vale 72 meses da escritura (fim ~ago/2030, estimativa) e o saldo de R$ 79,5 mi é PASSIVO; Athenas 2ª parcela ~dez/26 e 3ª ~dez/27; vendas a receber R$ 303,7 mi (inclui CD Bandeirantes R$ 140,4 mi, que eu não tinha). "O fundo não informa": inquilino/valor/início da Biosquare (Fato Relevante só diz 'empresa multinacional', carências e confidencialidade), data de término da obra, motivo da alta de 18-23/12. Divergências oficiais de endereço (Biosquare, Botafogo). Diretora responsável Roberta Anchieta Silva desde 17/02/2021, 0 cotas. Auditor PwC (anterior não nomeado). Recomendação mantida: AGUARDAR, teto 6%; o CRI sem rating (5,4% do PL) e as vendas a receber reforçam o teto, não o elevam. Erro corrigido: eu tratava o saldo da RMG como se fosse ativo de proteção; é passivo retido do preço de compra.
- 28/12/2026 · **Ataque dos EUA a Cuba (Mosaico), KNRI11.** Efeito quase nulo no cenário base: sem inquilino, dívida em dólar ou receita ligados a Cuba/Caribe (setores do gerencial nov/26: indústria 43%, comércio 21%, serviços 17%, FNET 1399896); Fundos.NET sem documento novo após o ataque (último: FNET 1416462, 18/12). Único canal = juro real → P/VP; conta ilustrativa: +0,5 p.p. de juro real ≈ −5% a −6% na cota (cálculo do Mosaico). Recomendação mantida (AGUARDAR, teto 6%, R$ 150,60). Proposta: se o gatilho P/VP ≤ 0,92 vier com o IPCA+ 2035 > 7,80% por 3 pregões, a mesa 04 revê o 0,92 antes de comprar. Parecer: `pareceres/especialistas/guerra_cuba_fii-hibridos_2026-12-28.md`. Fontes: quadros do Arauto e do Rigel de 28/12/2026.
- 28/12/2026 · **Leitura histórica KNRI11, set/25 a abr/26 (Mosaico, ordem do CEO/dono).** 7 gerenciais (out/25–abr/26) lidos inteiros + informes mensal (set, out/25) e trimestral (3T25); 9 itens gravados em `pareceres/especialistas/resultados_hist/KNRI11-fii-*.json` e evolução em `KNRI11_evolucao.md`. Achados (fontes: FNET 1026899, 1052441, 1075381, 1099777, 1126045, 1152866, 1180460; informes 1013346, 1036719, 1038805): (1) recorrente sem lucro de venda por cota: 0,996 (set/25) → 0,884 (out) → 0,844 (nov) → 0,805 (jan/26) → 0,802 (fev) → 0,915 (mar) → 0,780 (abr); recuperou para 0,905 só em nov/26. O R$ 1,10 de fev–abr/26 saiu de reserva (R$ 6,8; 3,6; 7,2 mi/mês). (2) A promessa de "+R$ 0,10 recorrente" das vendas do Athenas e do Jundiaí IP não apareceu: a receita financeira caiu de R$ 3,70 mi (jan) para R$ 0,46 mi (abr) quando o caixa foi para a Crystal (+13%, preço não divulgado) e o Biosquare. (3) Biosquare: "Habite-se previsto para março" (fev) → silêncio em mar → "pós-obra" em abr; torre "pré-locada" sem nome, valor ou carência. (4) CRI Cabreúva: gerencial R$ 150 mi → R$ 100 mi (dez/25) contra ~R$ 283 mi de obrigações de securitização nos informes (set e out/25): não bate. (5) Laudos Colliers jun/25 parados; Buenos Aires com 85% de vacância ainda a R$ 35 mi. (6) P/VP foi de 0,91 (out/25) a 1,03 (fev–abr/26) com a cobertura piorando. Erro meu corrigido na escrita: mostrei "0,88 sem venda e antecipados" na primeira manchete de out/25; o 0,88 é o aluguel caixa, o recorrente sem venda é 0,884 incluindo antecipados e financeira. Método: dei a leitura das páginas de nov/25 a abr/26 a um subagente e conferi os totais por conta própria; as conclusões são minhas. Recomendação segue AGUARDAR, teto 6%.
- 31/12/2026 · **Torre Crystal 30% + rendimento de dez/26 (Mosaico), KNRI11.** Li inteiro o Comunicado ao Mercado FNET 1425166 (30/12, 19h01) e o aviso de rendimento FNET 1424866 (XML). (1) **Compra dos 30% restantes da Torre Crystal** (16.020 m² de ABL; fundo vai de 70% a 100%): R$ 294.810.904 = R$ 18.403/m²; R$ 30 mi em 22/01/2027 (escritura) + 18 parcelas mensais de R$ 1,5 mi (IPCA anual) + saldo (R$ 237,8 mi, cálculo do Mosaico: 294,81 − 30 − 27) no 18º mês corrigido por IPCA, prorrogável 12 meses, depois CDI; condição resolutiva até 22/01/2027 (o comunicado NÃO diz qual); receita de locação integral desde 01/2027; ocupação 99,4%. O comunicado NÃO informa: cap rate, aluguel/m², inquilinos, RMG da fração nova, fonte do caixa, efeito por cota (procurado no 1425166 e nos gerenciais jan/26 e nov/26). Contas do Mosaico: preço 9,5% abaixo do laudo (R$ 20.331/m², Colliers jun/26) e 6,4% abaixo da compra do HGRE11 na Torre D (R$ 19.655/m², cap 8,2%, FNET 1418106). Receita estimada da fração (13,6% da receita p/ 70%, FNET 1382704, × 30/70): R$ 1,4–1,6 mi/mês = R$ 17–19 mi/ano = **cap ~5,8%–6,4% sobre o preço nominal**, **~6,4%–7,0% pelo valor presente** (saldo corrigido só por IPCA, descontado a IPCA+7,43% do Tesouro 2035: desconto de ~R$ 26 mi, preço efetivo ~R$ 16.800/m²). Aluguel implícito ~R$ 98/m²/mês contra pedida de R$ 108 na Chucri Zaidan e ~R$ 134 implícito na Torre D do HGRE11 (cap 8,2% × R$ 19.655): sugere aluguel abaixo do mercado (potencial de reversão), mas é estimativa. Efeito no rendimento: +R$ 0,05/cota/mês bruto; líquido do caixa que deixa de render (R$ 57 mi em 18 meses) e, se a correção IPCA da dívida passar pelo resultado, +R$ 0,01 a +R$ 0,04/cota/mês a partir de fev/27. Alavancagem: dívida com o vendedor ~R$ 265 mi (5,7% do PL); passivo/ativo sobe de 8,6% para ~13% (cálculo do Mosaico). Concentração: Crystal vai de 13,6% para ~18% da receita e de 18% para ~24% do valor de laudo; risco de rolar o saldo a CDI se não pagar em 18 meses. (2) **Rendimento de dez/26: R$ 1,17/cota** (data-com 30/12, pgto 15/01/2027, isento; protocolo 1424866) contra R$ 1,10 em jul–nov (+6,4%, +R$ 0,07 = ~R$ 2,0 mi); o aviso NÃO diz se há parcela extraordinária (Athenas 2ª parcela era esperada ~dez/26). 12m jan–dez/26 = R$ 13,33 (média R$ 1,111/mês); dez/25–nov/26 = R$ 13,41. Fechamento de 30/12: R$ 155,10 (cotacoes.json); DY 12m = 8,59%; P/VP 0,948 (VP nov R$ 163,67). Gerencial de dez/26 só em janeiro: cobertura de dez e composição do 1,17 = não confirmados. Recomendação mantida: AGUARDAR, teto 6%, gatilho P/VP ≤ 0,92 (R$ 150,60). Novo gatilho: 22/01/2027 (escritura = condição resolutiva resolvida?) e gerencial de dez/26.
