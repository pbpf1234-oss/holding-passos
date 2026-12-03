# PARECER 05 — Mesa Macro, Exterior e Renda Fixa Anticíclica (Rodada dia 25 — simulação 03/12/2026)
Pesquisa NOVA feita em 03/12/2026 via busca web (sem acesso direto a BCB, Tesouro Direto, Vanguard ou B3). Cotações intradiárias oscilam: o CIO deve conferir preço e taxa na hora de executar. O que não foi confirmado está como **NÃO CONFIRMADO (NC)**. Nada foi editado em premissas, carteira ou relatório. Base de patrimônio: `carteira_dados.json` (versão 2026-12-03T11:09:07, total R$ 4.638,85, USD/BRL 5,5917) + aporte simulado de R$ 50.000,00 → R$ 54.638,85.

## Macro
| Item | Valor | Fonte / data | Status |
|---|---|---|---|
| Fed funds | 3,75%–4,00% (alta de 0,25 p.p. em 16/09/2026; mantido em 28/10/2026, 10–2, dois dissidentes pediam nova alta) | federalreserve.gov, 16/09 e 28/10/2026 | Confirmado |
| Próximo FOMC | 8–9/12/2026. Mercado precifica alta de 0,25 p.p. para 4,00–4,25% (~96% no CME FedWatch segundo Frenzycap em 03/12; outro rastreador 90,9% em 02/12; Waller admite 50 p.b. se o núcleo do CPI vier quente) | Frenzycap, Wisevoter, 02–03/12/2026 | Probabilidades de agregadores; **não** é fonte oficial |
| Curva EUA / T-10 anos | NC | — | NC |
| Selic | **13,75% a.a.**, mantida em 04/11/2026 (282ª reunião; interrompeu 5 cortes seguidos de 0,25 p.p.). Focus de 23/11: 13,75% para a próxima reunião | Comunicado Copom/BCB; Focus 23/11/2026 | Confirmado |
| IPCA 12m | **4,63%** até outubro/2026 (mês +0,14%; acumulado no ano 4,1%; setembro 4,58%) | IBGE, divulgado em 12/11/2026 | Confirmado |
| Focus IPCA 2026 / Selic | Selic fim-2026 13,50% e 2027 12,50% (Forbes, Focus de 03/11/2026). IPCA 2026 de 5,22% na mesma matéria **conflita** com os 4,1% acumulados no ano até outubro | Forbes Brasil nov/2026 | IPCA esperado: **NC**; IPCA 2027: NC |
| Curva prefixada | Prefixado 2032 a **14,18%** e Prefixado Juros Semestrais 2037 a 14,27% (03/12, intradia); véspera: Prefixado 2032 a 14,12%. Prefixados acima da Selic em apenas ~0,4–0,5 p.p.: curva **pouco inclinada**, nem "aberta" nem invertida | InvestNews 02 e 03/12/2026 | Intradiário; DI1 NC |
| USD/BRL | R$ 5,5872 (fechamento de 02/12, após PIB −0,4% no 3º tri e leilões de US$ 2 bi do BC); base do app R$ 5,5917 | ADVFN 02/12/2026; `carteira_dados` | Confirmado |
| Valuation | S&P 500 (VOO): P/L 12m 22,94 (Yahoo) e projetado 17,59 (StockAnalysis), ~30/11/2026. Emergentes (VWO): P/L 14,8x (Vanguard, 31/10/2026). Desenvolvidos ex-EUA (VEA): P/L 12m 15,37 (Yahoo, 03/12). Energia global (IXC): ~14,0 (Yahoo). **CAPE e Europa isolada: NC** | páginas citadas | Fontes divergem; P/L não é homogêneo |

Leitura do ciclo: Fed em **ciclo de alta** e S&P 500 caro (P/L 12m ≈ 23). Isso pede **diversificar o aporte para fora dos EUA** (EM a 14,8x e desenvolvidos a 15,4x, bem abaixo). No Brasil, Selic 13,75% e IPCA 12m 4,63% = juro real ex-post ≈ 8,7%, e IPCA+ longo acima de 7%.

## ETFs (ranking anticíclico)
**Princípio supremo do CEO (03/12): qualidade e segurança acima de tudo.** O preço é só filtro contra bolha/ágio absurdo; não perseguimos o mais barato. Por isso o aporte internacional ancora num **núcleo americano de alta qualidade e defesa (VOO + SPHQ + XLP = 67%)** e usa **IAU, VEA, VWO e IXC (33%)** como proteção anticíclica global. Score = qualidade (moat, balanço, previsibilidade de caixa, custo) + segurança + papel anticíclico; o desconto vs. máxima entra só como filtro de bolha.

Drawdown = preço ÷ máxima de 52 semanas − 1. Taxa de despesa e P/L: o que as fontes trouxeram; o que não confirmei está **NC**.

| Rank | ETF | Preço US$ (data) | Máx. 52s / drawdown | P/L | Taxa | Papel / qualidade | Score |
|---|---|---|---|---|---|---|---|
| 1 | VOO | 675,90 (base do Comitê, 03/12); mercado 669,79 (Investing, 30/11) a 679,17 (Yahoo) | 718,47 → **−6,8%** | 22,9 12m / 17,6 proj. | 0,03% | núcleo passivo das 500 maiores empresas dos EUA, liquidez e custo mínimo; em carteira | 8,6 |
| 2 | SPHQ | 83,17 (base do Comitê; cotação de mercado de hoje **NC**) | NC (fontes entre 81,05 e 90,36, algumas defasadas) | ~24 (mar/2026, defasado) | 0,15% (ETF.com/Investing; outras páginas 0,20–0,21%) | S&P 500 filtrado por qualidade (ROE alto, lucro estável, baixa alavancagem); em carteira | 8,3 |
| 3 | XLP | 92,68 (CNBC, fechamento 27/11/2026) | 93,48 (16/11) → **−0,9%** | 25,0 12m / 20,9 proj. | ~0,08% NC | consumo básico EUA: caixa previsível e defesa em queda de mercado; completa o núcleo | 7,4 |
| 4 | VEA | 68,21 (Yahoo, 03/12/2026) | 73,79 (25/08/2026, Vanguard) → **−7,6%** | 15,4 | 0,03% | desenvolvidos ex-EUA: diversificação de moeda e de ciclo, custo mínimo | 7,0 |
| 5 | IAU | 68,61 (Yahoo, 03/12/2026, 10:12 ET) | NC (ouro spot US$ 3.658–3.749/oz em 02–03/12) | n/a | 0,25% NC | ouro físico: hedge de crise e de câmbio, sem risco de crédito | 6,7 |
| 6 | VWO | 55,04 (Vanguard, 02/12/2026) | 61,54 → **−10,6%** | 14,8 (31/10) | 0,06% (27/02/2026) | emergentes: crescimento e desconto, mas governança e China pesam | 6,1 |
| 7 | IXC | **58,25** (fechamento 02/12/2026, página oficial iShares; NAV 58,18) | 64,34 (30/10, CNBC) → **−9,5%** | ~14,0 | ~0,40% NC | energia global: cíclico, dependente de petróleo, já temos Petróleo e Gás no Brasil | 5,2 |

Score distinto por ETF, na mesma ordem do ranking e do peso. VWO e IXC são os mais baratos, mas **barato não compra qualidade**: por isso ficam nos últimos lugares.

**Posturas de gestor**
- **CHEGOU A HORA DE COMPRAR VOO PORQUE** é o ativo mais sólido e líquido da classe, custo de 0,03%, 6,8% abaixo da máxima e sem ágio absurdo (P/L projetado 17,6). Risco: P/L 12m de 22,9 e Fed em alta, então compra em tranches.
- **CHEGOU A HORA DE COMPRAR SPHQ PORQUE** é a versão de qualidade do S&P 500 (balanços fortes, lucro previsível) e deve liderar o bloco junto com o VOO. Risco: preço de mercado de hoje e máxima NC, P/L ~24 e sobreposição com o VOO; executar só ao preço confirmado na ordem.
- **CHEGOU A HORA DE COMPRAR XLP PORQUE** consumo básico tem caixa previsível e cai menos em crises, completando o núcleo defensivo. Risco: está colado na máxima (−0,9%) com P/L 25, então peso menor que VOO e SPHQ.
- **CHEGOU A HORA DE COMPRAR VEA PORQUE** diversifica moeda e ciclo longe do S&P 500 a custo de 0,03% e 7,6% abaixo da máxima. Risco: crescimento europeu fraco.
- **CHEGOU A HORA DE COMPRAR IAU PORQUE** é o hedge sem risco de crédito contra crise e câmbio. Risco: juro real e dólar em alta pesam sobre o ouro; máxima de 52s NC.
- **AGUARDAR VWO (peso pequeno) PORQUE** apesar do P/L 14,8 e −10,6%, tem risco de governança e China e é o de menor qualidade média do bloco global; entra só como proteção anticíclica.
- **AGUARDAR IXC (peso mínimo) PORQUE** é cíclico e depende do preço do petróleo, e o Brasil já nos expõe a Petróleo e Gás; serve só de hedge de inflação.

**Peso anticíclico do aporte internacional** (soma 100): **VOO 28 > SPHQ 24 > XLP 15 > VEA 12 > IAU 10 > VWO 7 > IXC 4**, todos distintos e na ordem de score/rank.
- **Núcleo americano de alta qualidade e defesa = 67%** (VOO 28 + SPHQ 24 + XLP 15), dentro da faixa pedida de 65–70%; VOO e SPHQ lideram o bloco e o XLP completa.
- **Proteção anticíclica global = 33%** (VEA 12 + IAU 10 + VWO 7 + IXC 4), dentro da faixa de 30–35%: VEA primeiro por qualidade e custo, IAU como hedge sem risco de crédito, VWO e IXC pequenos por serem de qualidade menor e mais voláteis.
- Risco do núcleo: 67% em ações dos EUA com Fed em alta e P/L 12m ~23; mitigado pelo aporte em tranches e pelos 33% de proteção. Teto de 10% por ativo (R$ 10.463,88 sobre R$ 104.638,85) respeitado: o maior peso, 28% de R$ 25.703,32 = R$ 7.196,93.
## Renda Fixa
Taxas em 02–03/12/2026 (imprensa; **o CIO deve confirmar no site do Tesouro Direto antes de comprar**):
| Título | Taxa | Fonte / data |
|---|---|---|
| IPCA+ 2032 | **IPCA + 7,46%** (PU R$ 3.182,61); véspera 7,44% | InvestNews 03/12/2026 (intradia) e 02/12 |
| IPCA+ 2035 | NC hoje (não ofertado, segundo premissas; DataBolsa traz 7,88% **sem data**: não usar) | — |
| IPCA+ 2045 (juros semestrais) | **IPCA + 7,15%** | InvestNews 02/12/2026 (03/12: "IPCA+ recua", valor NC) |
| IPCA+ 2045 (principal) | 7,09% em 27/11 | Calculadora.com.br, dados do Tesouro |
| IPCA+ 2050 | 7,10% | InvestNews 02/12/2026 |
| Prefixado 2032 | 14,18% (03/12); 14,12% (02/12) | InvestNews |
| Prefixado 2029 / 2035 | NC | — |

Enquadramento na seção 3 do `01_POLICY.md`: IPCA+ longo acima de 7,0% → **prêmio alto: 100% do aporte de RF em IPCA+ (2035/2045)**; abaixo de 8,0%, não é "excepcional". Taxa mínima de compra: **IPCA + 7,00%** no 2045 e **IPCA + 7,00%** no 2032. Pós-fixado (Selic/CDI) só para a reserva tática (caixa de R$ 278,12 já a cumpre).

Observação sobre o vértice: a política manda preferir o **vértice de maior taxa real**, e hoje o IPCA+ **2032 (7,46%) paga mais que o 2045 (7,15%)**; o 2035 não tem cotação confirmada. Recomendo **escada 50/50: 2032 e 2045** (principal) — o 2032 pela taxa maior, o 2045 por travar 19 anos para o horizonte de 20+ anos. Se o IPCA+ 2035 estiver ofertado a ≥ 7,5%, ele passa à frente do 2032.
- **CHEGOU A HORA DE COMPRAR Tesouro IPCA+ (2032 e 2045) PORQUE** pagam 7,46% e 7,15% reais, acima do gatilho de 7,0%, e a Selic em 13,75% é temporária. Risco: marcação a mercado negativa se a taxa abrir mais (não é motivo de venda), risco fiscal e inflação abaixo do esperado.
- **AGUARDAR Prefixado PORQUE** a curva está pouco inclinada (14,18% vs. Selic 13,75%) e a política pede IPCA+, que protege da inflação.

Posição atual: IPCA+ 2032 de R$ 726,98 (IPCA+ 7,60% travado); manter até 15/08/2032.

**Confirmação do princípio supremo (Renda Fixa):** a RF é **100% Tesouro Direto** (IPCA+ 2032/2045, risco soberano) ou, se algum dia houver emissor bancário, **somente AAA com cobertura do FGC** no secundário da AUVP/BTG. Esta mesa **não recomenda nenhum crédito privado de risco alto** (debêntures, CRI/CRA, "high yield"). O caixa de R$ 278,12 fica em Tesouro Selic/conta remunerada.

## Bitcoin
- Preço: base do Comitê R$ 339.063,95 por BTC (`carteira_dados`) = **US$ 60.636** a 5,5917. Mercado em 02–03/12: US$ 56.033 (ADVFN, −6,05%) a 60.047 (OKX); Binance 56.031, Bitget 57.901. Fontes divergem pelo horário.
- Posição: R$ 73,17 = **1,58%** do patrimônio (R$ 4.638,85) vs. meta 3% (banda 2%–4%): **abaixo do mínimo**.
- Risco: queda de ~6% em um dia; teto de 4% protege. Para chegar a 3% sobre R$ 54.638,85 faltam **R$ 1.566,00**.
- **CHEGOU A HORA DE COMPRAR BTC PORQUE** a classe está abaixo do mínimo da banda e o preço recuou. Sugiro dividir a compra em 2–3 parcelas.
- **Confirmação do princípio supremo (cripto):** a classe é **100% Bitcoin**; esta mesa não recomenda nenhum outro criptoativo (altcoins, stablecoins de risco, tokens).

## Rebalanceamento
Base (aporte de **R$ 100.000**, 03/12): aporte R$ 100.000,00 + caixa R$ 278,12 (caixa e trânsito, `carteira_dados`) = **R$ 100.278,12 de munição**. Patrimônio pós-aporte: R$ 4.638,85 + 100.000,00 = **R$ 104.638,85**. Teto por ativo 10% = R$ 10.463,88; teto por setor 15% = R$ 15.695,83.

| Classe | Hoje R$ | % hoje | Meta | Banda | Meta em R$ (sobre 104.638,85) | Falta p/ meta R$ |
|---|---|---|---|---|---|---|
| Ações BR | 1.935,38 | 41,7% | 35% | 30–40 | 36.623,60 | 34.688,22 |
| Renda Fixa | 726,98 | 15,7% | 15% | 10–20 | 15.695,83 | 14.968,85 |
| Internacional | 456,39 | 9,8% | 25% | 20–30 | 26.159,71 | 25.703,32 |
| FIIs | 1.168,81 | 25,2% | 22% | 17–27 | 23.020,55 | 21.851,74 |
| Bitcoin | 73,17 | 1,6% | 3% | 2–4 | 3.139,17 | 3.066,00 |
| Soma dos déficits | | | | | | **100.278,13** |

Conferência aritmética: a soma dos déficits (R$ 100.278,13) iguala a munição (R$ 100.000,00 + R$ 278,12 = R$ 100.278,12); diferença de R$ 0,01 é arredondamento. **O aporte mais o caixa leva as cinco classes exatamente à meta**, sem vender nada e dentro das bandas. Valores atuais: 1.935,38+726,98+456,39+1.168,81+73,17+278,12 = 4.638,85 ✔; percentuais somam 100,0% ✔. Metas do `carteira_dados` já atualizadas (35/15/25/22/3).

Distribuição por classe (R$): Ações 34.688,22 | Renda Fixa 14.968,85 | Internacional 25.703,32 | FIIs 21.851,74 | Bitcoin 3.066,00. **Esta mesa só valida Internacional, RF e Bitcoin**; a divisão dentro de Ações e FIIs é das outras mesas. Se Ações/FIIs não absorverem tudo (teto de 10% por ativo, teto setorial, trava de Papel com P/VP > 1,00, ativos acima do preço-teto, quarentena), a sobra volta ao caixa, e **não** deve ir para classe acima da meta.

Internacional (R$ 25.703,32, ≈ US$ 4.597 a 5,5917), por ETF:
| ETF | Peso | R$ | ≈ US$ | Cotas (preço da tabela) |
|---|---|---|---|---|
| VOO | 28% | 7.196,93 | 1.287 | ≈ 1,90 |
| SPHQ | 24% | 6.168,80 | 1.103 | ≈ 13,3 |
| XLP | 15% | 3.855,50 | 690 | ≈ 7,4 |
| VEA | 12% | 3.084,40 | 552 | ≈ 8,1 |
| IAU | 10% | 2.570,33 | 460 | ≈ 6,7 |
| VWO | 7% | 1.799,23 | 322 | ≈ 5,8 |
| IXC | 4% | 1.028,13 | 184 | ≈ 3,2 |
(Cotas fracionárias dependem da corretora; conta aproximada, o motor vence.) Pós-aporte a classe fica em R$ 26.159,71 = 25,0%, dentro da banda 20–30%.

Renda Fixa (R$ 14.968,85): escada 50/50 → **R$ 7.484,43 em IPCA+ 2032 e R$ 7.484,42 em IPCA+ 2045 (principal)**; pós-aporte 15,0%.
Bitcoin: R$ 3.066,00 → 3,0%, abaixo do teto de 4%.
## Agenda (próximos 30 dias)
- **Copom:** 8–9/12/2026, decisão em 09/12 às 18h30; ata em 15/12 às 8h (calendário BCB via buscas). Focus espera manutenção em 13,75%.
- **FOMC:** 8–9/12/2026, com alta de 0,25 p.p. esperada (probabilidade de agregador ~96%; 50 p.b. é cauda). Data confirmada apenas por agregadores; **checar federalreserve.gov**.
- **IPCA de novembro (IBGE):** meados de dezembro, **data NC**.
- **Focus:** segundas-feiras (7, 14, 21/12). **Primeiras reuniões de 2027 (Copom/FOMC) e temporada de resultados: NC.**
- Proventos em trânsito: Dez/2026 R$ 9,25 (premissas).

## Riscos e recomendações
1. **Decisões de 9/12 (Fed e Copom)** podem mexer em IPCA+ e dólar: se for possível, **parcelar** o aporte em 2–3 tranches (ex.: metade antes, metade depois de 9/12) para não ficar refém de um dia. Risco: demora deixa o BTC e os ETFs fugirem; custo de oportunidade pequeno.
2. **Fed em alta e S&P 500 caro:** por isso o peso dos três ETFs dos EUA é só 28% do aporte internacional.
3. **Dados NC que o CIO deve confirmar antes de executar:** preço de mercado de SPHQ e máxima 52s, preço correto do IXC (54,65 vs 59,45–59,68), máxima do IAU, taxa do IPCA+ 2035/Prefixado 2029 e 2035, CAPE, IPCA esperado 2026/2027.
4. **Focus IPCA 2026 de 5,22%** é inconsistente com o IPCA acumulado de 4,1% no ano; não usar sem checar no BCB.
5. **Risco cambial:** BRL fraco e leilões do BC; aporte internacional compra pelo câmbio do dia.
6. **Risco de RF:** marcação a mercado negativa não é motivo de venda; o IPCA+ 2032 já em carteira está a 7,60%.
7. **Concentração:** com R$ 50 mil entrando num patrimônio de R$ 4,6 mil, os tetos de 10% por ativo e 15% por setor passam a ser a restrição relevante; respeitar o motor de cascata.

```json
{
  "politicaRF": {
    "ipcaLongoAtual": 7.15,
    "fonteTaxa": "IPCA+ 2045 juros semestrais a IPCA+7,15% em 02/12/2026 (InvestNews); IPCA+ 2032 a 7,46% em 03/12/2026 (InvestNews, intradia). Taxa do site do Tesouro NAO CONFIRMADA.",
    "faixa": ">=7,0% (premio alto): 100% do aporte de RF em IPCA+ longo",
    "titulo": "Tesouro IPCA+ 2032 e IPCA+ 2045 principal (escada 50/50); taxa minima 7,00%"
  },
  "taxasTesouro": {
    "ipca2032": 7.46,
    "ipca2035": "NAO CONFIRMADO (nao ofertado segundo premissas)",
    "ipca2045": 7.15,
    "ipca2045Principal": 7.09,
    "ipca2050": 7.10,
    "prefixado2029": "NAO CONFIRMADO",
    "prefixado2032": 14.18,
    "prefixado2035": "NAO CONFIRMADO",
    "taxaMinimaCompra": 7.00,
    "dataTaxa": "2026-12-03",
    "selic": 13.75,
    "ipca12m": 4.63
  },
  "etfs": {
    "VOO":  {"preco": 675.90, "precoData": "2026-12-03 (base do Comite; mercado 669,79 em 30/11 a 679,17)", "score": 8.6, "rank": 1, "recomendacao": "COMPRAR", "porque": "Nucleo mais solido e liquido da classe (500 maiores dos EUA), custo 0,03%, 6,8% abaixo da maxima, sem agio absurdo (P/L proj. 17,6); compra em tranches pelo Fed em alta.", "pesoAnticiclico": 28},
    "SPHQ": {"preco": 83.17,  "precoData": "2026-12-03 (base do Comite; mercado de hoje NAO CONFIRMADO)", "score": 8.3, "rank": 2, "recomendacao": "COMPRAR", "porque": "S&P 500 filtrado por qualidade (ROE alto, lucro estavel, baixa alavancagem); lidera o bloco com o VOO. Preco de mercado e maxima NC: executar so ao preco confirmado.", "pesoAnticiclico": 24},
    "XLP":  {"preco": 92.68,  "precoData": "2026-11-27 (CNBC, fechamento)", "score": 7.4, "rank": 3, "recomendacao": "COMPRAR", "porque": "Consumo basico: caixa previsivel e defesa em queda de mercado; completa o nucleo. Colado na maxima (93,48; -0,9%) com P/L 25, por isso peso menor que VOO e SPHQ.", "pesoAnticiclico": 15},
    "VEA":  {"preco": 68.21,  "precoData": "2026-12-03 (Yahoo)", "score": 7.0, "rank": 4, "recomendacao": "COMPRAR", "porque": "Diversifica moeda e ciclo fora dos EUA a custo 0,03%, 7,6% abaixo da maxima (73,79), P/L 15,4; crescimento europeu fraco.", "pesoAnticiclico": 12},
    "IAU":  {"preco": 68.61,  "precoData": "2026-12-03 (Yahoo, 10:12 ET)", "score": 6.7, "rank": 5, "recomendacao": "COMPRAR", "porque": "Hedge de crise e cambio sem risco de credito, ouro a US$ 3.658-3.749/oz; maxima 52s NAO CONFIRMADA.", "pesoAnticiclico": 10},
    "VWO":  {"preco": 55.04,  "precoData": "2026-12-02 (Vanguard)", "score": 6.1, "rank": 6, "recomendacao": "AGUARDAR", "porque": "Barato (P/L 14,8; -10,6% da maxima 61,54) mas com risco de governanca e China e qualidade media menor; so protecao anticiclica, peso pequeno.", "pesoAnticiclico": 7},
    "IXC":  {"preco": 58.25,  "precoData": "2026-12-02 (fechamento, pagina oficial iShares; NAV 58,18)", "score": 5.2, "rank": 7, "recomendacao": "AGUARDAR", "porque": "Energia ciclica, dependente do petroleo (-9,5% da maxima 64,34, P/L ~14) e o Brasil ja expoe a Petroleo e Gas; hedge de inflacao com peso minimo.", "pesoAnticiclico": 4}
  },
  "fx": {"usdbrl": 5.5872, "data": "2026-12-02", "fonte": "ADVFN", "usdbrlBaseApp": 5.5917, "fedFunds": "3,75%-4,00%", "selic": 13.75, "fedDezembro": "alta de 0,25 p.p. esperada em 8-9/12 (~96% agregadores)"},
  "btc": {"precoUSD": 60636, "precoBRL": 339063.95, "data": "2026-12-03 (base do Comitê); mercado 56.033-60.047 USD em 02-03/12", "pctCarteira": 1.58, "faltaParaMetaBRL": 1566.00},
  "aporte": {
    "base": 100000,
    "caixaUsado": 278.12,
    "municaoTotal": 100278.12,
    "patrimonioPosAporte": 104638.85,
    "porClasse": {"acoes": 34688.22, "tesouro": 14968.85, "etfs": 25703.32, "fiis": 21851.74, "cripto": 3066.00},
    "etfsBRL": {"VOO": 7196.93, "SPHQ": 6168.80, "XLP": 3855.50, "VEA": 3084.40, "IAU": 2570.33, "VWO": 1799.23, "IXC": 1028.13},
    "nucleoAmericanoPct": 67,
    "protecaoGlobalPct": 33,
    "rendaFixaBRL": {"IPCA2032": 7484.43, "IPCA2045": 7484.42},
    "observacao": "Aporte R$ 100.000 (patrimonio pos R$ 104.638,85): soma dos deficits (100.278,13) = municao (100.278,12): aporte+caixa levam todas as classes a meta, sem vender. Teto por ativo 10% = R$ 10.463,88. Acoes/FIIs: divisao e das outras mesas; sobra volta ao caixa, nao a classe acima da meta. Motor vence."
  }
}
```

## FIM DO PARECER
