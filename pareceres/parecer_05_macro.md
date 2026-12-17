# Parecer 05 — Mesa Macro, Exterior & Renda Fixa Anticíclica
**Comitê Mensal — versão ATUALIZADA em 15/12/2026, ~12h15 (Brasília). Substitui a versão de 09/12 (15h28), que foi escrita ANTES do FOMC e do Copom.** Agora FOMC, Copom, CPI dos EUA e IPCA de novembro são **fatos**, não expectativa. Pesquisa refeita em 15/12; não copiei número antigo sem conferir.

**O que mudou desde 09/12 (resumo para o CEO):**
1. O Fed **subiu** 0,25 pp (4,00%–4,25%) e o gráfico de pontos (a mediana das projeções dos diretores) aponta **4,6% no fim de 2027**: mais altas à frente. O S&P 500 entrou em **correção de 10,7%** desde a máxima.
2. O Copom **manteve** 13,75% por unanimidade. Sem sinal de corte. O IPCA de novembro (4,82% em 12 meses) **acelerou**.
3. Os ETFs caíram de −2,6% a −7,0% entre 09/12 e 14/12. O dólar subiu (R$ 5,7686). As taxas do Tesouro **recuaram** (IPCA+ 2035: 7,62% → 7,49%), mas continuam na faixa "prêmio alto".
4. **Corrigi as 3 incoerências do 06:** IXC (agora AGUARDAR com R$ 0,00, coerente), XLP (rebaixado de "anticíclico" para "estrutural defensivo") e SPHQ (travado exatamente no teto de 9%). Tesouro IPCA+ 2045 com teto de 8%. Reconciliação aritmética na seção "Inconsistências".

Fontes primárias consultadas em 15/12/2026:
- [BCB SGS] séries 13522 (IPCA 12m), 433 (IPCA mensal), 1 (dólar comercial venda), 4389 (CDI). A série 432 (Selic meta) devolveu linhas com datas futuras (jan/2027): **não usei**; a Selic de 13,75% vem do comunicado do Copom via imprensa.
- [Tesouro] Tesouro Transparente, `PrecoTaxaTesouroDireto.csv`, baixado em 15/12/2026 às ~12h. Última data-base: **14/12/2026** (taxa de compra da manhã).
- [Yahoo] gráfico diário: **fechamento de 14/12/2026** (último pregão completo). A barra de 15/12 é parcial e só aparece como referência.
- [Fed] comunicado do FOMC de 09/12 (federalreserve.gov, trecho via busca) e imprensa. [BLS] CPI de novembro (via busca). [IBGE] IPCA de novembro.
- Imprensa de terceiros (links no fim). **Não consegui:** Focus de 14/12, texto da ata do Copom de 15/12, Brent de 14/12, FactSet/CAPE de dezembro após o CPI.

---

## Macro

### Brasil
| Indicador | Valor | Fonte / data |
|---|---|---|
| Selic meta | **13,75% a.a.** (mantida em 09/12, unânime, 283ª reunião; segunda manutenção seguida após 5 cortes) | Comunicado do Copom via Suno/Forbes/Money Times, 09/12/2026 |
| CDI anualizado | 13,65% a.a. | BCB SGS 4389, 14/12/2026 |
| IPCA de novembro | **+0,36%** no mês (out: +0,14%; set: +0,82%) · **4,82% em 12 meses** (out: 4,63%; set: 4,58%; ago: 4,22%). Puxado por alimentos (tomate +43%). Difusão caiu de 61% para 58%. Divulgado em **11/12** | IBGE e BCB SGS 13522/433, 15/12/2026 |
| Focus (**boletim de 07/12**; o de 14/12 NÃO CONFIRMADO) | IPCA 2026: 5,18% · 2027: 5,32% (oitava alta seguida) · Selic fim de 2027: 13,00% | Istoé Dinheiro, Investidor10, 07/12/2026 |
| Câmbio (BCB SGS 1) | **R$ 5,7686** (14/12) · 5,7407 (11/12) · 5,7344 (10/12) · 5,6853 (09/12). Alta de 1,5% desde 09/12 | BCB SGS 1 |
| Copom 09/12 | "Substancialmente contracionista"; sem compromisso com próximos passos. Opções de Copom na B3: só ~17,7% de chance de um primeiro corte em março/2027 | Suno, imprensa, 09–15/12/2026 |
| Projeções do Copom (IPCA) | **NÃO CONFIRMADO**: as fontes divergem (5,1% e 4,7% numa; 5,5% e 5,1% noutra) | Money Times, eshoje |
| Ata do Copom | Prevista para **15/12, 8h**. **Texto NÃO CONFIRMADO por mim** (nenhuma fonte trouxe o conteúdo) | Suno e imprensa |
| Próximo Copom | 26–27/01/2027 (fora da janela) | BCB (calendário de 2027) |

**Leitura:** o juro real ex-ante continua enorme: Selic de 13,75% contra IPCA esperado de 5,32% em 2027 dá **cerca de 8,0% real** (1,1375 ÷ 1,0532 − 1). A inflação de 12 meses subiu (4,22% em agosto para 4,82% em novembro), e a mediana de 2027 do Focus subiu oito semanas seguidas. Ou seja, **o Copom não tem espaço para cortar em janeiro** e o ciclo de cortes só volta no 2º semestre de 2027 (Focus: 13% no fim de 2027). É a faixa "Selic alta + curva aberta" da seção 3 do `01_POLICY.md`: **travar taxa real longa**. Quem trava hoje colhe a marcação a mercado positiva quando a curva fechar.

### Curva do Tesouro (base oficial 14/12/2026, taxa de compra; entre parênteses, a de 08/12)
| Vértice | Taxa | Variação | Spread sobre a Selic |
|---|---|---|---|
| Prefixado 2027 | 13,54% (13,53%) | +1 pb | −0,21 pp |
| Prefixado 2029 | 13,83% (14,12%) | −29 pb | +0,08 pp |
| Prefixado 2031 | 14,19% (14,50%) | −31 pb | +0,44 pp |
| Prefixado 2032 | **14,32%** (14,61%) | −29 pb | +0,57 pp |
| Prefixado c/ juros 2035 | 14,47% (14,72%) | −25 pb | +0,72 pp |
| Prefixado c/ juros 2037 | 14,44% (14,68%) | −24 pb | +0,69 pp |

A curva continua **aberta e inclinada**, mas o prêmio do prefixado longo sobre a Selic caiu de cerca de 1,0 pp para cerca de 0,6–0,7 pp. A inflação implícita (a inflação que iguala o prefixado e o IPCA+ do mesmo prazo) é de **6,30% a.a. em 2032** (1,1432 ÷ 1,0754 − 1, com IPCA+ 2032 a 7,54%) e de **6,49% em 2035** (1,1447 ÷ 1,0749 − 1, com IPCA+ 2035 a 7,49%). O Focus de longo prazo espera 4,0%–4,5%, então ainda há prêmio de risco fiscal embutido. **Correção:** a versão de 09/12 dizia 6,63% em 2035; o cálculo correto com os dados daquele dia era 6,60% (usei um IPCA+ de 7,59% que não estava na tabela). O número vigente é 6,49%.

### EUA e mundo
| Indicador | Valor | Fonte / data |
|---|---|---|
| **FOMC 09/12 (RESULTADO)** | **Alta de 0,25 pp, para 4,00%–4,25%**, votação 12 a 0 (uma página de acompanhamento sugere dissidência de Hammack; contradiz o comunicado, tratei como erro). Taxa sobre reservas 4,15%. Segunda alta de 2026 (set), após manutenção em outubro | Federal Reserve (comunicado), Advisor Perspectives, StockTitan, 09–10/12/2026 |
| Projeções do Fed (dots) | Mediana do fim de 2027: **4,6%** (era 4,1% em setembro). Mercado precifica **duas altas de 0,25 pp em 2027** (uma só fonte) | Maseconomics, BYDFi, 10/12/2026 |
| Mercado de trabalho | Payroll de novembro: **−6.000 vagas** | StockTitan, 10/12/2026 |
| **CPI EUA, novembro (RESULTADO, 10/12)** | **−0,1% no mês** (ajustado) · **3,7% em 12 meses** (igual a setembro) · energia **+13,9%** em 12 meses · núcleo **2,9%** em 12 meses (era 2,6% em setembro; o 2,9% vem de uma fonte de terceiros, **NÃO CONFIRMADO na página do BLS**) | BLS (bls.gov/news.release/cpi), StockTitan, 10/12/2026 |
| Treasury 10 anos | **4,88%** (fechamento 15/12 parcial; 4,86% em 14/12; 4,94% em 09/12; máxima de 12 meses: 5,31% em 05/10/2026) | Yahoo ^TNX |
| Dólar global (DXY) | **105,92** (14/12), contra 104,65 em 09/12 | Yahoo DX-Y.NYB |
| S&P 500 | **6.984,58** (14/12): **−10,7% desde a máxima** de 7.819 (06/10/2026) e **cerca de +2,0% no ano** (cálculo próprio a partir do +5,7% de 09/12). Foi de 7.258,07 (09/12) a 6.984,58: **−3,8%** | Yahoo ^GSPC |
| S&P 500, P/L projetado 12m | FactSet de ~04/12: 17,5x com o índice a 7.237. **Estimativa própria** com o lucro projetado inalterado: **cerca de 16,9x** (17,5 × 6.985 ÷ 7.237). Não é dado do FactSet. Média de 5 anos 19,7x e de 10 anos 19,1x | FactSet (04/12) e cálculo próprio |
| Shiller CAPE | 37,4x–38,3x no início de dezembro (GuruFocus 01/12; shillercape.com 07/12). **Estimativa própria** com o mesmo ajuste: cerca de 36,8x. Segue no percentil 97 histórico | GuruFocus, shillercape.com |
| Concentração | 8 megacaps ≈ 34% do S&P 500 (09/12; não atualizado) | Gokhshtein/Yahoo |
| Europa e EM, P/L projetado | Europa ~15x (Siblis, out/26) · MSCI EM ~10–12x (countryetftracker/RBC). **Sem dado de dezembro** | Siblis, countryetftracker |
| Petróleo Brent | **US$ 84,77** (fechamento de 11/12, −6,0% no dia, **−7,5% na semana**; menor nível desde o fim de agosto), por causa da saída de Netanyahu e do novo governo em Israel, que elevaram a expectativa de fim do conflito com o Irã. **Brent de 14/12 NÃO CONFIRMADO** | Estadão Conteúdo/Gazeta do Povo, SpaceMoney, 11/12/2026 |
| Ouro | Spot de 15/12 **NÃO CONFIRMADO**. O IAU fechou a US$ 68,77 (14/12), −32,3% da máxima | Yahoo IAU |

**Leitura do ciclo (mudou desde 09/12):** o Fed está **subindo** juros e avisa que sobe mais. O curioso é que o mercado de trabalho enfraqueceu (payroll de −6 mil) e o CPI do mês foi negativo, mas a inflação de 12 meses segue em 3,7% com núcleo acelerando para 2,9%. Isso é uma combinação ruim para ativo de risco: juro alto com atividade fraca. O S&P devolveu 10,7% e entrou em **correção**, e todos os ETFs do bloco caíram. Para quem tem 20 anos e aporta todo mês, **o gatilho anticíclico foi atingido** (drawdown ≥ 10% no VOO, SPHQ e VEA; ≥ 15% em VWO e IXC; ≥ 30% no IAU). O risco é que ainda não há sinal de que o Fed parou: a **entrada continua em duas parcelas**, mas as datas agora são outras (ver Agenda).

---

## ETFs (ranking anticíclico)

Preços: **fechamento de 14/12/2026** (Yahoo, último pregão completo). O drawdown é contra a máxima de fechamento de 12 meses. As variações "no ano" são cálculos próprios a partir dos números de 09/12. A coluna "09→14/12" compara fechamento com fechamento. Taxas de administração: ETFdb e torchfi de jun/2026 (**não reconsultadas**).

| ETF | Fech. 14/12 (US$) | Máxima 12m | Drawdown | No ano | 09→14/12 | Referência de valuation | Taxa | Papel |
|---|---|---|---|---|---|---|---|---|
| VOO | 641,02 | 716,20 (06/10/26) | **−10,5%** | +2,2% | −3,8% | S&P ~16,9x projetado (estimativa própria) · CAPE ~37x | 0,03% | Núcleo passivo EUA |
| SPHQ | 80,36 | 90,10 (30/06/26) | **−10,8%** | +7,0% | −3,9% | P/L próprio **NÃO CONFIRMADO** (fator qualidade) | 0,15% | Núcleo de qualidade |
| XLP | 89,05 | 92,68 (27/11/26) | −3,9% | +14,7% | −2,6% | Consumo básico do S&P: 23,5x (FactSet, 04/12, caro) | 0,10% (torchfi; há fonte com 0,08%) | Defensivo estrutural (não anticíclico) |
| IAU | 68,77 | 101,57 (29/01/26) | **−32,3%** | −15,3% | −4,9% | não se aplica (ouro) | 0,25% | Seguro de cauda |
| VEA | 65,19 | 73,79 (25/08/26) | **−11,7%** | +4,3% | −4,3% | Europa ~15x (out/26) | 0,03%–0,06% (fontes divergem) | Diversificação ex-EUA |
| VWO | 52,43 | 61,44 (04/09/26) | **−14,7%** | −2,5% | −3,2% | MSCI EM ~10–12x | 0,06%–0,08% (fontes divergem) | Emergentes (já pesa Brasil) |
| IXC | 53,66 | 64,19 (30/10/26) | **−16,4%** | +28,0% | **−7,0%** | Energia do S&P 12,0x (FactSet, 04/12) | **NÃO CONFIRMADO** (~0,4%) | Hedge de petróleo (em espera) |

Referência do dia 15/12 (barra parcial, só para contexto): VOO 641,57 · SPHQ 79,95 · XLP 89,01 · IAU 69,42 · VEA 64,93 · VWO 52,20 · **IXC 52,53** (cai de novo) · BTC-USD 45.069.
**Nota de método:** na versão de 09/12 os preços eram intradiários (VOO 664,27). O fechamento oficial de 09/12 foi VOO 666,08, SPHQ 83,66, XLP 91,39, IAU 72,31, VEA 68,13, VWO 54,16, IXC 57,67.

### Score anticíclico (0–10) e ranking
O score combina desconto contra a máxima e valuation, qualidade e custo, papel estrutural no bloco de 25% e risco do ciclo atual (Fed em alta, dólar forte, atividade fraca). O **pesoAnticiclico** é a fatia-alvo do **bloco Internacional** (soma 100). O motor multiplica esse peso pelo fator de risco (teto ÷ 10) e respeita o teto de exposição por ativo. **Agora o peso segue o ranking sem exceção** (na versão de 09/12 o XLP, 4º no peso, era 4º no score só por mandato; corrigido).

| Rank | ETF | Score | pesoAnticiclico (% do bloco) | Teto de exposição (% do patrimônio) | Risco | Recomendação |
|---|---|---|---|---|---|---|
| 1 | **VOO** | 8,6 | 29 | 10 | baixo | COMPRAR |
| 2 | **SPHQ** | 8,3 | 25 | **9** (ajuste do 06) | baixo | COMPRAR até o teto |
| 3 | **IAU** | 7,5 | 17 | 9 | temporário | COMPRAR (parcelado) |
| 4 | **VEA** | 7,0 | 13 | 9 | temporário | COMPRAR (fatia de diversificação) |
| 5 | **XLP** | 6,6 | 10 | **8** (ajuste do 06) | baixo | COMPRAR (fatia estrutural, não anticíclica) |
| 6 | **VWO** | 6,5 | 6 | 6 | temporário | COMPRAR fatia mínima |
| 7 | **IXC** | 5,5 | **0 nesta rodada** | **3** (ajuste do 06) | temporário | **AGUARDAR (R$ 0,00 agora)** |

### Postura de gestor (por ETF)
- **CHEGOU A HORA DE COMPRAR VOO PORQUE** o S&P 500 está **10,7% abaixo da máxima** e, mantido o lucro projetado, negocia a cerca de **16,9x** (estimativa própria), abaixo das médias de 5 e 10 anos (19,7x e 19,1x). É o ativo mais barato em custo (0,03%) e a classe Internacional está em 10,1% contra a meta de 25%. Os dois eventos que eu esperava (FOMC e CPI) já passaram: o Fed subiu como previsto e o CPI mostrou inflação mensal negativa. O risco que resta é a ata do FOMC (~30/12, data NÃO CONFIRMADA) e o payroll de dezembro. Por isso: **metade na primeira janela útil após o aporte e metade depois do payroll de dezembro**. Gatilho de colheita: o fim das altas do Fed, quando o múltiplo reexpande para a média de 19x (cerca de +12% só de múltiplo a partir de 16,9x).
- **CHEGOU A HORA DE COMPRAR SPHQ PORQUE** qualidade (ROE alto, pouca dívida) é o jeito prudente de estar em ações dos EUA com CAPE de 37x, juro de 10 anos a 4,9% e atividade fraca. Está −10,8% da máxima e ainda sobe +7,0% no ano contra +2,2% do VOO, o que confirma a defesa do fator. **SPHQ no teto:** a posição de R$ 319,16 (base do comitê) mais a compra chega a **exatamente 9,00%** do patrimônio pós-aporte (R$ 502,64). O motor corta a compra em **R$ 183,48** e a sobra de R$ 49,36 vai para os outros ETFs na proporção dos pesos. P/L próprio do SPHQ: **NÃO CONFIRMADO**.
- **CHEGOU A HORA DE COMPRAR IAU PORQUE** o ouro está **32% abaixo da máxima** com juro real americano alto, e é o seguro contra o risco de cauda fiscal (Brasil e EUA) e geopolítico. Atenção: o IAU caiu −4,9% desde 09/12 mesmo com o Fed já "entregue", e o ponto de dots em 4,6% é negativo para ouro no curto prazo. Por isso a compra é **parcelada** e o peso é de 17% do bloco, não mais. Se o Fed sinalizar o fim das altas, o ouro tende a recuperar primeiro. Spot do ouro: NÃO CONFIRMADO.
- **CHEGOU A HORA DE COMPRAR VEA, NA FATIA DE DIVERSIFICAÇÃO, PORQUE** os desenvolvidos ex-EUA negociam a cerca de 15x contra ~16,9x do S&P e estão −11,7% da máxima, a US$ 65,19. O dólar forte (DXY 105,9) pesa no retorno em dólar, então a fatia é de 13% do bloco. Na virada do ciclo, com dólar enfraquecendo, o VEA tende a superar o S&P.
- **CHEGOU A HORA DE COMPRAR XLP, NA FATIA ESTRUTURAL, PORQUE** consumo básico amortece o núcleo e paga dividendo recorrente. **Ressalva honesta (ajuste do 06 aceito): o XLP NÃO é compra anticíclica.** Está só −3,9% da máxima, sobe +14,7% no ano e o setor negocia a 23,5x lucro projetado, o múltiplo mais alto entre os defensivos. Por isso saiu de "anticíclico" para "estrutural": peso de 10% do bloco, **teto de 8%**, sem acelerar. Se o setor corrigir 8%–10% (XLP abaixo de US$ 85), o peso sobe no próximo comitê.
- **CHEGOU A HORA DE COMPRAR VWO, SÓ A FATIA MÍNIMA, PORQUE** os emergentes estão baratos (cerca de 10–12x) e −14,7% da máxima. Mas o Fed subindo, o dólar em alta (DXY +1,2% desde 09/12) e dots de 4,6% são o pior cenário de curto prazo para EM, e a carteira **já tem cerca de 66% em Brasil** (Ações BR + FIIs + RF): parte do VWO seria mais Brasil. Fica com 6% do bloco e teto de 6%. Quando o Fed virar, o VWO é o ETF com maior potencial de colheita e o peso sobe.
- **AGUARDAR IXC (R$ 0,00 NESTA RODADA) PORQUE** a tese de hedge geopolítico enfraqueceu: o Brent caiu **7,5% na semana** para US$ 84,77 (menor nível desde agosto) com a expectativa de fim do conflito com o Irã, e o IXC despencou −7,0% desde 09/12 (−16,4% da máxima, mas ainda **+28% no ano**). O gatilho de preço do IXC (−15% a −20%) **já disparou**, mas o gatilho de petróleo (Brent < US$ 75) **ainda não**, e a taxa de administração segue **NÃO CONFIRMADA**. Entrar agora seria pegar uma faca caindo, com a razão de existir do hedge diminuindo. **Resolução da contradição apontada pelo 06:** na versão de 09/12 eu dizia AGUARDAR mas deixava R$ 20 alocados. Agora **rótulo e dinheiro batem**: pesoAnticiclico = 0 nesta rodada, R$ 0,00. Isso **não é Quarentena nem bloqueio** (é timing, regra suprema preservada): o teto de exposição de **3%** do consenso do 06 fica registrado e o peso passa a **3% do bloco** (R$ ~28) quando o Brent fechar abaixo de US$ 75 ou o IXC cair mais 8% (abaixo de ~US$ 49,5). *Se o CEO preferir manter uma fatia simbólica, o rótulo correto seria "COMPRAR FATIA SIMBÓLICA" e não "AGUARDAR": os dois não coexistem.*

---

## Renda Fixa

### Taxas do Tesouro Direto (compra), base oficial, data-base **14/12/2026** (entre parênteses, 08/12), baixada em 15/12/2026 às ~12h
| Título | Taxa | PU de compra (14/12) |
|---|---|---|
| Tesouro IPCA+ 2029 | IPCA + 7,14% (7,35%) | R$ 4.062,57 |
| **Tesouro IPCA+ 2032** | IPCA + **7,54%** (7,63%) | R$ 3.180,22 |
| **Tesouro IPCA+ 2035** | IPCA + **7,49%** (7,62%) | **R$ 2.619,41** |
| Tesouro IPCA+ 2040 | IPCA + 7,16% (7,30%) | R$ 1.871,41 |
| **Tesouro IPCA+ 2045** | IPCA + **7,12%** (7,23%) | R$ 1.360,41 |
| Tesouro IPCA+ 2050 | IPCA + 7,15% (7,26%) | R$ 943,93 |
| Tesouro Prefixado 2029 | 13,83% (14,12%) | R$ 768,99 |
| **Tesouro Prefixado 2032** | **14,32%** (14,61%) | R$ 511,05 |
| Tesouro Prefixado c/ juros 2035 | 14,47% (14,72%) | R$ 848,03 |
| Tesouro Selic 2029 | Selic + 0,05% (0,07%) | R$ 20.487,52 |

As taxas **recuaram de 9 a 13 pb nos IPCA+** e **cerca de 29 pb nos prefixados** em seis dias úteis. Ainda são taxas muito altas. A queda reflete a revisão do prêmio fiscal e o IPCA de novembro menos ruim que o temido; a ata do Copom pode mexer de novo.

### Aplicação da tabela da seção 3 (`01_POLICY.md`)
- IPCA+ longo: 2045 a **7,12%** e 2035 a **7,49%**, ambos **≥ 7,0%**. Faixa **"Prêmio alto: 100% do aporte de RF em IPCA+ (2035/2045)"**. A folga em relação ao piso de 7,0% do 2035 é de **49 pb**; se o IPCA+ 2035 cair abaixo de 7,0%, a faixa passa a "neutro" (dividir IPCA+ e Tesouro Selic). Ainda não chegou na faixa ≥ 8,0% (antecipar aportes até o teto de 20% da banda).
- Escada: o 2035 paga **37 pb a mais** que o 2045 (7,49% contra 7,12%): não é empate. O 2032 paga 7,54%, praticamente igual ao 2035, mas já temos o 2032 travado a 7,60%. O 2035 alonga a escada.
- **Prefixado:** o 2032 a **14,32%** embute inflação implícita de 6,30% a.a. Se o IPCA convergir para 4,0%–4,5%, o retorno real seria de cerca de **9,4% a 10,0%** (1,1432 ÷ 1,045 − 1 e ÷ 1,04 − 1), acima do IPCA+ de 7,54%. É uma aposta (perde se o fiscal desancorar a inflação): a política manda 100% IPCA+ nesta faixa. **AGUARDAR o Prefixado 2032** como alternativa registrada, sem aplicar; o spread da aposta encolheu desde 09/12.
- Selic alta + curva aberta: ambiente de **travar taxa longa**. O **Tesouro Selic não recebe aporte** (o caixa tático já existe na conta BTG).

### Decisão
- **CHEGOU A HORA DE COMPRAR TESOURO IPCA+ 2035 PORQUE** paga **IPCA + 7,49%** (base 14/12), cerca de 2,0 pp acima do prêmio neutro de 5,5% da política, com Selic em 13,75% **sem corte à vista** (Focus 2027: 13%; Copom unânime mantendo) e IPCA de 12 meses subindo (4,82%). Travar 7,5% real por 9 anos protege a aposentadoria. Quando o ciclo virar (Focus: Selic a 10,5%–11% em 2028–29), o título valoriza na marcação a mercado. A marcação negativa no meio do caminho **não** é motivo de venda. **Taxa mínima a exigir: IPCA + 7,0%.**
- **AGUARDAR TESOURO IPCA+ 2045 PORQUE** paga 37 pb menos que o 2035 e tem duration (sensibilidade do preço ao juro) bem maior. **Teto de exposição de 8% (ajuste do 06 aceito)**: o 2045 não tem R$ 0,00 por bloqueio, e sim por falta de motivo para comprá-lo hoje; **gatilho para voltar**: taxa do 2045 empatar com a do 2035 ou passar de 7,5%.
- **AGUARDAR TESOURO SELIC PORQUE** a política só o usa para reserva tática ou com IPCA+ abaixo de 5,5%.
- **Tesouro IPCA+ 2032 (posição atual, 7,60% travado): manter até o vencimento.**

### Mercado secundário BTG/AUVP (só emissor com FGC) — o que procurar (referência: IPCA+ 2035 a 7,49%)
- **Indexador:** IPCA+. **Prazo:** 2032–2037.
- **Taxa mínima:**
  - CDB de banco grande: **≥ IPCA + 7,79%** (+0,30 pp pelo risco de crédito).
  - Banco médio: **≥ IPCA + 8,49%** (+1,0 pp).
  - LCI/LCA isenta: **≥ IPCA + 6,67% líquido** (7,49% × 0,85 = 6,37%, mais 0,30 pp).
- **CDI+ / % do CDI:** não é o momento (Selic alta). Limites do FGC: R$ 250 mil por CPF por instituição e R$ 1 milhão a cada 4 anos. Se o secundário não bater esses mínimos, **compre o Tesouro**.

---

## Bitcoin
| Item | Valor | Fonte |
|---|---|---|
| Preço | **US$ 45.696,64** (fech. 14/12), cerca de **R$ 263.606** a R$ 5,7686. Barra parcial de 15/12: US$ 45.069 | Yahoo BTC-USD; BCB SGS 1 |
| Máxima histórica | US$ 124.752 (06/10/2025): queda de **−63,4%** | Yahoo |
| Variação recente | −9,9% desde 09/12 (de US$ 50.705,96), abaixo da mínima de 04–05/12 (~US$ 44,6–45,4 mil) por pouco | Yahoo |
| Contexto de fluxo | Saídas de ETFs à vista e fechamento abaixo do preço realizado em 04/12 (versão de 09/12). **Fluxo da semana de 07–11/12: NÃO ATUALIZADO** | Coinpaper, Farside via imprensa |
| Posição | 0,0002158 BTC: **R$ 73,17 na base do comitê** (preço-base R$ 339.063,95) e **R$ 56,89 a mercado hoje**, ou seja, a base está **28,6% acima do mercado** | `carteira_dados.json`; cálculo próprio |
| Meta e banda | 3% (2%–4%): **abaixo do mínimo** (1,6% do patrimônio-base) | `01_POLICY.md` |

**CHEGOU A HORA DE COMPRAR BITCOIN, EM DUAS PARCELAS, PORQUE** a classe está abaixo do mínimo da banda (1,31% pós-aporte sem compra) e o preço está 63% abaixo da máxima, no que o mercado chama de zona de capitulação. Para 20 anos de horizonte é zona de acumulação. A política manda completar até 3% e **nunca passar de 4%**. O risco é **alto**: Fed em alta, saída de ETFs, queda de 10% em cinco dias. Por isso o tamanho é o da meta (3%) e a compra é dividida: **R$ 47,19 na primeira janela útil após o aporte e R$ 47,19 em 2 a 3 semanas** (cerca de 0,000179 BTC cada, ao preço de 14/12). Valor mínimo de compra na corretora: NÃO CONFIRMADO.

---

## Rebalanceamento

**Base de cálculo (motor pós-aporte), fonte `carteira_dados.json` de 15/12/2026 11:58:** patrimônio atual de **R$ 4.584,91** (câmbio-base 5,7094) mais aporte novo de **R$ 1.000,00** (premissa da ordem; se o aporte real for outro, os rateios escalam na mesma proporção e a ordem de prioridade não muda). Patrimônio pós-aporte: **R$ 5.584,91**.
**Disponível para alocar:** R$ 1.000,00 + R$ 267,28 de caixa BTG = **R$ 1.267,28**. Os R$ 10,84 de proventos em trânsito ficam como caixa (a receber: R$ 9,25 em dez/26, R$ 0,26 em jan/27, R$ 1,33 em abr/27).

| Classe | Atual (R$) | % atual | Meta | Banda | Desvio | % pós-aporte sem compra | Alvo pós-aporte (R$) | Falta (R$) |
|---|---|---|---|---|---|---|---|---|
| Ações BR | 1.897,92 | 41,4% | 35% | 30–40 | **+6,4 pp (acima do máx.)** | 33,98% | 1.954,72 | 56,80 |
| Renda Fixa | 726,98 | 15,9% | 15% | 10–20 | +0,9 pp | 13,02% | 837,74 | 110,76 |
| Internacional | 463,83 | 10,1% | 25% | 20–30 | **−14,9 pp (abaixo do mín.)** | **8,31%** | 1.396,23 | 932,40 |
| FIIs | 1.144,89 | 25,0% | 22% | 17–27 | +3,0 pp | 20,50% | 1.228,68 | 83,79 |
| Bitcoin | 73,17 | 1,6% | 3% | 2–4 | **−1,4 pp (abaixo do mín.)** | **1,31%** | 167,55 | 94,38 |
| Caixa/Trânsito | 278,12 | 6,1% | — | — | — | — | — | — |
| **Total** | **4.584,91** | 100% | | | | | **5.584,91** | **1.278,13** (arredond.) |

**Prioridade da política (seção 1):**
1. **Classes abaixo do mínimo**, considerando o pós-aporte: Internacional (8,31%) e Bitcoin (1,31%) levam a falta inteira: R$ 932,40 + R$ 94,38 = **R$ 1.026,78**.
2. **Dentro da banda e abaixo da meta:** sobram R$ 1.267,28 − R$ 1.026,78 = **R$ 240,50**, rateados pela falta de cada classe (RF 110,76, FIIs 83,79, Ações 56,80 = 251,35). Fator: 240,50 ÷ 251,35 = **0,9568**.

| Destino | R$ | % pós-aporte |
|---|---|---|
| Internacional | **932,40** | 25,00% |
| Bitcoin | **94,38** | 3,00% |
| Renda Fixa (Tesouro IPCA+ 2035) | **105,98** (cerca de 0,0405 título a R$ 2.619,41; acima do mínimo de cerca de R$ 30) | 14,91% |
| FIIs (o card 04 distribui) | **80,17** | 21,93% |
| Ações BR (os cards 02/03 distribuem) | **54,35** | 34,96% |
| **Soma** | **1.267,28** (sobra R$ 0,00) | |

**Nada é vendido.** Mesmo acima do máximo de 40% hoje, a classe Ações volta para dentro da meta só pela diluição do aporte (33,98% antes de comprar); por isso recebe a pequena fatia de R$ 54,35.
**Efeito de marcar a mercado (14/12):** Internacional vale R$ 452,27 (US$ 78,40 × 5,7686) e o BTC R$ 56,89, ou seja, R$ 11,56 + R$ 16,28 = **R$ 27,84 abaixo da base**. A falta das duas classes sobe em cerca desse valor; a ordem de prioridade não muda. Os cards 02–04 precisam dos preços do dia para as classes deles.

### Divisão do bloco Internacional (R$ 932,40, cerca de US$ 161,63 a R$ 5,7686), pela lógica do motor
Peso efetivo = pesoAnticiclico × teto ÷ 10: VOO 29,0 · SPHQ 22,5 · IAU 15,3 · VEA 11,7 · XLP 8,0 · VWO 3,6 · IXC 0 (soma 90,1). **Passo 2: teto por ativo.** O SPHQ pede R$ 232,84, mas só cabe R$ 183,48 até 9,00% (R$ 502,64 menos a posição de R$ 319,16). A sobra de R$ 49,36 é redistribuída entre os demais pelos pesos efetivos (VOO 21,18 · IAU 11,17 · VEA 8,54 · XLP 5,84 · VWO 2,63). Os outros tetos não são atingidos (VOO fica em 8,34% de 10%).

| ETF | R$ | US$ | Fech. 14/12 | Cotas | % do bloco | % do patrimônio pós-aporte |
|---|---|---|---|---|---|---|
| VOO | 321,27 | 55,69 | 641,02 | 0,08688 | 34,5% | 8,34% (posição total) |
| SPHQ | 183,48 | 31,81 | 80,36 | 0,39581 | 19,7% | **9,00%** (no teto) |
| IAU | 169,51 | 29,39 | 68,77 | 0,42728 | 18,2% | 3,03% |
| VEA | 129,62 | 22,47 | 65,19 | 0,34468 | 13,9% | 2,32% |
| XLP | 88,63 | 15,36 | 89,05 | 0,17255 | 9,5% | 1,59% |
| VWO | 39,89 | 6,91 | 52,43 | 0,13190 | 4,3% | 0,71% |
| IXC | **0,00** | 0,00 | 53,66 | 0 | 0% | 0% (AGUARDAR) |
| **Total** | **932,40** | **161,63** | | | 100% | núcleo VOO+SPHQ+XLP = **63,6% efetivo** (64% declarado: 29+25+10) |

Na prática: depois da remessa, comprar VOO, SPHQ, IAU e VEA já; XLP (US$ 15) e VWO (US$ 7) só se o custo fixo da remessa permitir (senão, juntar com a próxima). Custo de câmbio e IOF da remessa: **NÃO CONFIRMADO** (conferir no BTG/Avenue). O dia 25/12 é feriado nos EUA: **a primeira janela útil é 28/12**. Cotas fracionadas dependem da corretora (NÃO CONFIRMADO).

### Teto setorial (15%) e por ativo (10%)
- Setor mais alto: **Bancos, R$ 464,90, que dá 8,32% do pós-aporte** (10,1% hoje). Nenhum setor passa do alerta amarelo (12,75%). O teto setorial não trava nada neste aporte.
- **SPHQ**: 9,00% (teto de 9% do 06). **VOO**: 8,34%. Os demais ficam abaixo de 4%.

### Inconsistências aritméticas apontadas pelo 06 — **RESOLUÇÃO** (não editei nenhum arquivo; correções para o CEO aplicar na fonte)
1. **`contas.offshore.totalUSD` (US$ 81,62) × saldos (US$ 81,24).** Hoje, com os preços do json (SPHQ 0,67138758 × 83,2604 = US$ 55,90; VOO 0,03814158 × 664,3668 = US$ 25,34) a soma é **US$ 81,24**, diferença de **US$ 0,38** (na versão de 09/12 a diferença era US$ 0,72 porque o json tinha outros preços). **Causa:** o campo é **digitado à mão** em `premissas.json` (linha 95) e `valuation.ps1` (linha 254) o repassa sem calcular (`totalUSD = $P.contas.offshore.totalUSD`); o patrimônio sai da soma dos ativos, não desse campo. **Correção:** calcular `totalUSD` no `valuation.ps1` como Σ(qtd × preço) dos ETFs em carteira, ou renomear o campo como "extrato" e comparar. Valor correto na base: **US$ 81,24**; a mercado (14/12): **US$ 78,40**.
2. **`contas.brasil.total` (R$ 4.257,62) × ativos BR (R$ 4.121,08).** Ativos BR = patrimônio R$ 4.584,91 − exterior R$ 463,83 = **R$ 4.121,08**; diferença de **R$ 136,54**. Também é campo **manual** (`premissas.json` linha 90). Nenhum componente conhecido explica a diferença (BTC R$ 73,17; caixa R$ 267,28; trânsito R$ 10,84). **NÃO RECONCILIADO: só o extrato do BTG resolve.** Não afeta o aporte, porque o patrimônio vem da soma dos ativos. **Correção:** conferir o extrato e recalcular o campo a partir dos ativos, ou removê-lo.
3. **Coluna "Atual na ordem" do `CLAUDE.md` (43/17/11/27/2)** está desatualizada. **Substituir por (json de 15/12): Ações 41,4% · Renda Fixa 15,9% · Internacional 10,1% · FIIs 25,0% · Bitcoin 1,6% (caixa/trânsito 6,1%).** A fonte de verdade é o `carteira_dados.json`.
4. **(Novo, achado desta rodada) Preços-base desatualizados no json:** o BTC está a R$ 339.063,95 (cerca de US$ 59.386) contra R$ 263.606 hoje (**−22%**); e os ETFs do json são os intradiários de 09/12 (VOO 664,37; SPHQ 83,26), cerca de 3,5% acima do fechamento de 14/12. O motor usa o preço-base, então **rodar a atualização de cotações antes de gerar o aporte final**. A ordem de prioridade não muda.
5. **(Autocorreção)** a inflação implícita de 2035 que citei em 09/12 (6,63%) estava errada (era 6,60% com os dados daquele dia); o valor vigente é **6,49%**. A "diferença de 39 pb entre 2035 e 2045" de 09/12 é hoje de **37 pb**.

---

## Agenda (16/12/2026 a 15/01/2027)
| Data | Evento | Por que importa |
|---|---|---|
| **15/12, 8h (hoje)** | Ata do Copom (texto NÃO CONFIRMADO por mim) | Tom sobre cortes em 2027: move a curva e a taxa do IPCA+ |
| 21/12 e 28/12 (segundas) | Boletim Focus (o de 14/12 não foi confirmado) | Selic e IPCA 2027 esperados (hoje 13,00% e 5,32%) |
| Dez/26 (data **NÃO CONFIRMADA**) | Relatório de Política Monetária do BCB | Projeções oficiais de inflação |
| Dez/26 (datas **NÃO CONFIRMADAS**) | Tramitação do pacote fiscal no Congresso antes do recesso | Prêmio da curva longa e câmbio |
| **25/12** (feriado) · **28/12** | Aporte do dia 25 e **primeira janela útil de compra de ETFs**, remessa e BTC | Parcela 1 |
| ~30/12 (data **NÃO CONFIRMADA**) | Ata do FOMC de dezembro | Tamanho do ciclo de alta; **gatilho da parcela 2** |
| 01/01 | Feriado (bolsas fechadas) | Liquidez baixa |
| Início de jan/2027 (datas **NÃO CONFIRMADAS**) | Payroll dos EUA de dezembro · IPCA de dezembro (IBGE) · CPI dos EUA de dezembro (meados de jan) | **Parcela 2** de VOO/SPHQ/IAU/BTC; mercado de trabalho e Fed |
| Meados de jan/2027 | Resultados do 4T26 dos bancos americanos | Termômetro de crédito e lucro |
| Fora da janela | Copom de 26–27/01/2027 · FOMC de jan/2027 (data **NÃO CONFIRMADA**; em 2027 o Fed tem menos reuniões) | Próximo Comitê |

---

## Riscos e recomendações
**Recomendação consolidada da Mesa 05 (atualizada):**
1. **Internacional (R$ 932,40):** CHEGOU A HORA DE COMPRAR, em duas parcelas (28/12 e depois do payroll de dezembro / ata do FOMC). Ranking: 1 VOO · 2 SPHQ · 3 IAU · 4 VEA · 5 XLP · 6 VWO · 7 IXC (aguardar, R$ 0,00). SPHQ no teto de 9%; XLP estrutural com teto de 8%.
2. **Renda Fixa (R$ 105,98):** CHEGOU A HORA DE COMPRAR TESOURO IPCA+ 2035 a IPCA + 7,49%, mínimo de IPCA + 7,0%. IPCA+ 2045 em AGUARDAR (teto 8%). No secundário, só emissor com FGC: CDB ≥ IPCA + 7,79% (banco grande) ou ≥ 8,49% (banco médio), LCI/LCA ≥ IPCA + 6,67%.
3. **Bitcoin (R$ 94,38):** CHEGOU A HORA DE COMPRAR, em duas parcelas de R$ 47,19, até 3% e nunca acima de 4%.
4. **FIIs (R$ 80,17) e Ações (R$ 54,35):** a escolha do ativo fica com os cards 04 e 02/03.

**Riscos principais:**
- **Fed mais duro que o esperado:** os dots já apontam 4,6% em 2027 (duas altas a mais). Se a ata de ~30/12 sugerir mais, o Treasury de 10 anos volta a 5,3% e o S&P perde outros 5%–8%. Mitigação: duas parcelas, núcleo em qualidade.
- **Estagflação nos EUA:** payroll de −6 mil com núcleo do CPI acelerando para 2,9%. Se o lucro projetado cair, o "P/L de 16,9x" deixa de ser barato (é estimativa com lucro inalterado).
- **Valuation absoluto dos EUA:** CAPE de ~37x e 34% do índice em 8 megacaps (dado de 09/12).
- **Fiscal Brasil e câmbio:** o dólar subiu 1,5% em cinco dias (R$ 5,77 contra Focus 2027 de R$ 5,50). Comprar dólar não é "barato", mas a classe está 15 pp abaixo da meta e esperar câmbio é market timing. A política manda aportar.
- **Petróleo e IXC:** Brent a US$ 84,77 em queda por expectativa de paz: se a paz se confirmar o IXC cai mais; por isso R$ 0,00 agora.
- **BTC:** volatilidade extrema, saída de ETFs (dado de 09/12). Peso limitado a 3%.
- **Dados não confirmados:** texto da ata do Copom de 15/12, Focus de 14/12, projeções de IPCA do Copom, núcleo do CPI na página do BLS, P/L e CAPE de dezembro (valores deste parecer são estimativa própria), P/L do SPHQ, taxa do IXC, Brent e ouro de 14–15/12, fluxo dos ETFs de BTC da semana, custo da remessa e fracionamento de cotas.

**Fontes (links):**
- Fed e CPI: [Federal Reserve, comunicado de 09/12](https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf) · [Advisor Perspectives](https://www.advisorperspectives.com/dshort/updates/2026/12/09/feds-interest-rate-decision-december-9-2026) · [StockTitan, decisão](https://www.stocktitan.net/articles/fed-rate-decision-december-9-2026) · [Maseconomics](https://maseconomics.com/fed-interest-rate-decision-december-2026/) · [BLS, CPI de novembro](https://www.bls.gov/news.release/cpi.nr0.htm) · [StockTitan, CPI](https://www.stocktitan.net/articles/november-2026-cpi-inflation-report)
- Copom, IPCA e Focus: [Suno, Copom](https://www.suno.com.br/noticias/copom-mantem-selic-dezembro-2026/) · [Forbes Brasil](https://forbes.com.br/forbes-money/2026/12/copom-mantem-selic-em-1375-ao-ano-na-ultima-reuniao-de-2026/) · [Money Times](https://www.moneytimes.com.br/copom-mantem-taxa-selic-em-1375-na-ultima-reuniao-do-ano-mlim/) · [IBGE, IPCA de novembro](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro) · [Istoé Dinheiro, Focus 07/12](https://istoedinheiro.com.br/boletim-focus-07-dezembro-2026-selic-inflacao-pib)
- Tesouro e câmbio: Tesouro Transparente (`PrecoTaxaTesouroDireto.csv`, base 14/12) · BCB SGS 1, 433, 4389, 13522
- Petróleo: [Gazeta do Povo, Brent a US$ 84,77](https://www.gazetadopovo.com.br/economia/brent-despenca-6-e-fecha-a-us-8477-menor-nivel-desde-o-fim-de-agosto/) · [SpaceMoney, 11/12](https://www.spacemoney.com.br/commodities/petroleo-despenca-minima-desde-agosto-guerra-ira/)
- Valuation (dados de início de dezembro): [FactSet Earnings Insight](https://www.factset.com/earningsinsight) · [GuruFocus CAPE](https://www.gurufocus.com/economic_indicators/56/sp-500-shiller-cape-ratio) · [shillercape.com](https://shillercape.com/) · [Siblis, Europa](https://siblisresearch.com/data/europe-pe-ratio/) · [countryetftracker](https://countryetftracker.com/GlobalValuations)
- Taxas dos ETFs (jun/2026, não reconsultadas): [ETFdb SPHQ](https://etfdb.com/etf/SPHQ/) · [ETFdb VWO](https://www.etfdb.com/etf/vwo) · [torchfi](https://thetorchfi.pages.dev/tools/etf/)
- Preços de ETFs, BTC, Treasury, DXY e S&P: Yahoo Finance (gráfico diário, fechamento de 14/12/2026)

```json
{
  "dataParecer": "2026-12-15T12:15-03:00",
  "politicaRF": {
    "ipcaLongoAtual": 7.12,
    "fonteTaxa": "Tesouro Transparente (base oficial PrecoTaxaTesouroDireto.csv), data-base 14/12/2026, taxa de compra: IPCA+ 2045 7,12%; IPCA+ 2035 7,49%; IPCA+ 2032 7,54%.",
    "faixa": ">= 7,0%: Premio alto - 100% do aporte de RF em IPCA+ (2035/2045)",
    "titulo": "Tesouro IPCA+ 2035 (IPCA + 7,49%; taxa minima IPCA + 7,0%)",
    "selic": 13.75,
    "curva": "aberta (pre c/ juros 2035 14,47% vs Selic 13,75% = +0,72 pp); inflacao implicita 2032 6,30%, 2035 6,49%",
    "prefixado": "AGUARDAR Prefixado 2032 a 14,32% (alternativa registrada; a politica manda 100% IPCA+ nesta faixa)",
    "secundarioMinimos": { "cdbBancoGrandeIpcaMais": 7.79, "cdbBancoMedioIpcaMais": 8.49, "lciLcaIsentaIpcaMais": 6.67 }
  },
  "taxasTesouro": {
    "dataBase": "2026-12-14",
    "fonte": "Tesouro Transparente - PrecoTaxaTesouroDireto.csv (baixado 15/12/2026 ~12h)",
    "IPCA+ 2029": 7.14, "IPCA+ 2032": 7.54, "IPCA+ 2035": 7.49, "IPCA+ 2040": 7.16, "IPCA+ 2045": 7.12, "IPCA+ 2050": 7.15,
    "Prefixado 2029": 13.83, "Prefixado 2031": 14.19, "Prefixado 2032": 14.32, "Prefixado c/ juros 2035": 14.47,
    "Selic 2029": 0.05,
    "puIPCA2035": 2619.41, "puIPCA2045": 1360.41, "puIPCA2032": 3180.22
  },
  "etfs": {
    "VOO":  { "score": 8.6, "rank": 1, "recomendacao": "COMPRAR", "pesoAnticiclico": 29, "preco": 641.02, "precoData": "2026-12-14 (fechamento, Yahoo)", "drawdownPct": -10.5,
              "porque": "S&P -10,7% da maxima (correcao) e P/L projetado ~16,9x (estimativa propria; FactSet 17,5x em 04/12); menor custo (0,03%); Internacional 10,1% vs meta 25%. Fed subiu em 09/12 (dots 4,6% em 2027): comprar em 2 parcelas (28/12 e pos-payroll de dezembro).",
              "consenso": { "tetoExposicaoPct": 10, "risco": "baixo", "racional": "Nucleo passivo mais barato e liquido do bloco; fica em 8,3% do patrimonio pos-aporte, longe do teto. Fed em alta pede so parcelamento, nao reducao de peso." } },
    "SPHQ": { "score": 8.3, "rank": 2, "recomendacao": "COMPRAR", "pesoAnticiclico": 25, "preco": 80.36, "precoData": "2026-12-14 (fechamento, Yahoo)", "drawdownPct": -10.8,
              "porque": "Fator qualidade (ROE alto, pouca divida) defende melhor com CAPE ~37x e Treasury 10a a 4,9%; +7,0% no ano vs +2,2% do VOO. Chega exatamente a 9,00% do patrimonio pos-aporte (teto do 06): compra limitada a R$ 183,48 e a sobra vai ao VOO e demais.",
              "consenso": { "tetoExposicaoPct": 9, "risco": "baixo", "racional": "Nucleo de qualidade. Teto de 9% (ajuste do 06 aceito) por estar perto do limite de 10% por ativo; compra cortada no teto, sobra redistribuida." } },
    "IAU":  { "score": 7.5, "rank": 3, "recomendacao": "COMPRAR", "pesoAnticiclico": 17, "preco": 68.77, "precoData": "2026-12-14 (fechamento, Yahoo)", "drawdownPct": -32.3,
              "porque": "Ouro -32% desde a maxima de jan/2026 com juro real americano alto: seguro contra cauda fiscal (Brasil e EUA) e geopolitica. Caiu -4,9% desde 09/12 apos o Fed e dots de 4,6%: comprar em parcelas.",
              "consenso": { "tetoExposicaoPct": 9, "risco": "temporario", "racional": "Protecao sem fluxo de caixa; a queda de 32% abre entrada anticiclica. Peso de protecao (17% do bloco); sobe se o Fed sinalizar fim do ciclo de alta." } },
    "VEA":  { "score": 7.0, "rank": 4, "recomendacao": "COMPRAR", "pesoAnticiclico": 13, "preco": 65.19, "precoData": "2026-12-14 (fechamento, Yahoo)", "drawdownPct": -11.7,
              "porque": "Desenvolvidos ex-EUA a ~15x vs ~16,9x do S&P, custo 0,03-0,06%, -11,7% da maxima; dolar forte (DXY 105,9) e Fed em alta limitam a fatia a 13% do bloco.",
              "consenso": { "tetoExposicaoPct": 9, "risco": "temporario", "racional": "Diversificacao barata fora dos EUA; o risco e cambial/ciclico. Ganha peso quando o dolar virar." } },
    "XLP":  { "score": 6.6, "rank": 5, "recomendacao": "COMPRAR", "pesoAnticiclico": 10, "preco": 89.05, "precoData": "2026-12-14 (fechamento, Yahoo)", "drawdownPct": -3.9,
              "porque": "NAO e compra anticiclica (so -3,9% da maxima, +14,7% no ano, setor a 23,5x FactSet): fatia estrutural defensiva do nucleo, com dividendo recorrente. Peso e teto calibrados, sem acelerar.",
              "consenso": { "tetoExposicaoPct": 8, "risco": "baixo", "racional": "Defensivo de qualidade, porem caro (23,5x) e nao anticiclico (ajuste do 06 aceito: teto 8%). Peso sobe se o setor corrigir 8-10% (XLP abaixo de US$ 85)." } },
    "VWO":  { "score": 6.5, "rank": 6, "recomendacao": "COMPRAR", "pesoAnticiclico": 6, "preco": 52.43, "precoData": "2026-12-14 (fechamento, Yahoo)", "drawdownPct": -14.7,
              "porque": "Emergentes baratos (~10-12x) e -14,7% da maxima, mas Fed subindo + DXY forte + dots 4,6% e a carteira ja tem ~66% em Brasil: fatia minima agora, maior potencial de colheita na virada do Fed.",
              "consenso": { "tetoExposicaoPct": 6, "risco": "temporario", "racional": "Barato, mas pior cenario de curto prazo para EM e sobreposicao com o Brasil. Fatia minima; amplia quando o Fed virar para cortes." } },
    "IXC":  { "score": 5.5, "rank": 7, "recomendacao": "AGUARDAR", "pesoAnticiclico": 0, "preco": 53.66, "precoData": "2026-12-14 (fechamento, Yahoo)", "drawdownPct": -16.4,
              "porque": "AGUARDAR com R$ 0,00 nesta rodada (rotulo e dinheiro coerentes): Brent -7,5% na semana (US$ 84,77 em 11/12) com expectativa de fim do conflito com o Ira e IXC -7,0% desde 09/12 (+28% no ano). Gatilho de preco (-15 a -20%) ja disparou; falta o de petroleo (Brent < US$ 75). Nao e Quarentena: peso passa a 3% do bloco quando o Brent fechar abaixo de US$ 75 ou o IXC cair abaixo de ~US$ 49,5.",
              "consenso": { "tetoExposicaoPct": 3, "risco": "temporario", "racional": "Hedge geopolitico ciclico apos alta forte e com a tese de hedge enfraquecendo (de-escalacao). Teto de 3% do 06 mantido; peso 0 nesta rodada e timing, nao bloqueio." } }
  },
  "tesouro": {
    "TD-IPCA2035": { "consenso": { "tetoExposicaoPct": 10, "risco": "baixo", "racional": "Vertice preferido: IPCA + 7,49% (base 14/12), 37 pb acima do 2045; sem risco de credito. Taxa minima IPCA + 7,0% (folga de 49 pb)." } },
    "TD-IPCA2045": { "consenso": { "tetoExposicaoPct": 8, "risco": "baixo", "racional": "AGUARDAR: paga 7,12%, 37 pb abaixo do 2035, com duration maior (teto 8% conforme ajuste do 06). Volta a preferido se a taxa empatar com o 2035 ou passar de 7,5%." } },
    "TD-IPCA2032": { "consenso": { "tetoExposicaoPct": 10, "risco": "baixo", "racional": "Posicao travada a IPCA + 7,60%: manter ate o vencimento; marcacao a mercado negativa nao e motivo de venda." } }
  },
  "cripto": {
    "BTC": { "preco": 45696.64, "precoBRL": 263605.64, "precoData": "2026-12-14 (fechamento, Yahoo BTC-USD)", "recomendacao": "COMPRAR",
             "porque": "Abaixo do minimo da banda (1,6% vs meta 3%); -63% da maxima historica e abaixo do preco realizado. Comprar em 2 parcelas de R$ 47,19, nunca acima de 4%. Preco-base do json (R$ 339.064) esta 28,6% acima do mercado.",
             "consenso": { "tetoExposicaoPct": 3, "risco": "alto", "racional": "Unico cripto permitido; volatilidade extrema (-9,9% em 5 dias) e saida de ETFs. Teto na meta de 3% e compra em duas parcelas." } }
  },
  "fx": { "usdbrl": 5.7686, "fonte": "BCB SGS 1 (dolar comercial venda) 14/12/2026", "usdbrlAnterior": 5.6853, "focus2026": 5.60, "focus2027": 5.50, "dxy": 105.92 },
  "macro": {
    "selic": 13.75, "cdi": 13.65, "ipca12m": 4.82, "ipca12mRef": "2026-11", "ipcaMensalNov": 0.36, "focusIpca2026": 5.18, "focusIpca2027": 5.32, "focusSelic2027": 13.00, "focusData": "2026-12-07",
    "fedFunds": "4,00-4,25 (alta de 0,25 pp em 09/12/2026, 12-0; dots: 4,6% no fim de 2027)", "ust10a": 4.88, "cpiEuaNov12m": 3.7, "cpiEuaNovMensal": -0.1, "cpiEuaCore12m": 2.9, "payrollNov": -6000,
    "spxForwardPE": 16.9, "cape": 36.8, "brent": 84.77, "brentData": "2026-12-11",
    "nota": "Atualizado em 15/12/2026 12h15. FOMC, Copom, CPI EUA (10/12) e IPCA (11/12) sao fatos. spxForwardPE e cape sao ESTIMATIVAS PROPRIAS (FactSet/GuruFocus de inicio de dezembro ajustados pela queda do S&P). Ata do Copom, Focus de 14/12 e Brent de 14/12 NAO CONFIRMADOS."
  },
  "aporte": {
    "base": "pos-aporte: patrimonio 4584,91 (carteira_dados.json 15/12 11:58) + aporte 1000,00 = 5584,91",
    "aporteNovo": 1000.00, "caixaLiberado": 267.28, "transitoNaoAlocado": 10.84, "disponivel": 1267.28,
    "porClasse": { "etfs": 932.40, "cripto": 94.38, "tesouro": 105.98, "fiis": 80.17, "acoes": 54.35 },
    "pctPosAporte": { "acoes": 34.96, "tesouro": 14.91, "etfs": 25.00, "fiis": 21.93, "cripto": 3.00 },
    "etfsBRL": { "VOO": 321.27, "SPHQ": 183.48, "XLP": 88.63, "IAU": 169.51, "VEA": 129.62, "VWO": 39.89, "IXC": 0.00 },
    "nucleoEfetivoPct": 63.6,
    "sobra": 0.00,
    "inconsistencias": [
      "RESOLVIDA: contas.offshore.totalUSD 81,62 e campo manual (premissas.json:95, repassado em valuation.ps1:254); soma dos saldos = US$ 81,24 (base) / 78,40 (14/12); derivar no motor",
      "NAO RECONCILIADA: contas.brasil.total 4257,62 (manual) vs ativos BR 4121,08 (diferenca R$ 136,54); so o extrato BTG resolve; nao afeta o patrimonio",
      "RESOLVIDA: CLAUDE.md coluna 'Atual na ordem' (43/17/11/27/2) trocar por 41,4/15,9/10,1/25,0/1,6 (caixa 6,1) do carteira_dados.json",
      "NOVA: precos-base do json defasados (BTC R$ 339.064 vs R$ 263.606 de mercado; ETFs de 09/12 intradia): atualizar cotacoes antes de rodar o motor",
      "SPHQ pos-aporte exatamente 9,00% (teto do 06): compra cortada em R$ 183,48, sobra R$ 49,36 redistribuida",
      "AUTOCORRECAO: inflacao implicita 2035 de 09/12 (6,63%) correta seria 6,60%; vigente 6,49%"
    ]
  }
}
```
## FIM DO PARECER
