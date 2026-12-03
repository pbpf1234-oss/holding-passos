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
Drawdown = preço ÷ máxima de 52 semanas − 1. Taxa de despesa e P/L: o que as fontes trouxeram; o que não confirmei está NC.

| Rank | ETF | Preço US$ (data) | Máx. 52s / drawdown | P/L | Taxa | Papel | Score |
|---|---|---|---|---|---|---|---|
| 1 | VWO | 55,04 (Vanguard, 02/12/2026) | 61,54 → **−10,6%** | 14,8 (31/10) | 0,06% (27/02/2026) | emergentes, desconto de valuation, beta de crescimento | 8,2 |
| 2 | VEA | 68,21 (Yahoo, 03/12/2026) | 73,79 (25/08/2026, Vanguard) → **−7,6%** | 15,4 | 0,03% | desenvolvidos ex-EUA, diversifica o dólar e o ciclo | 7,8 |
| 3 | IXC | **58,25 (fechamento de 02/12/2026, página oficial iShares; NAV 58,18)**. Resolve o conflito: o 54,65 (CNBC) e o 59,45–59,68 (Yahoo/Kraken) eram cotações de outras datas | 64,34 (30/10/2026, CNBC) → **−9,5%** | ~14,0 | ~0,40% NC | energia global, hedge de inflação e geopolítica | 7,1 |
| 4 | VOO | 675,90 (base do Comitê, `carteira_dados`); mercado 669,79 (Investing, 30/11) a 679,17 (Yahoo) | 718,47 → **−6,8%** | 22,9 12m / 17,6 proj. | 0,03% | núcleo passivo EUA, em carteira | 6,4 |
| 5 | IAU | 68,61 (Yahoo, 03/12/2026) | NC (ouro spot US$ 3.658–3.749/oz em 02–03/12; Kitco, GoldPrice) | n/a | 0,25% NC | hedge de crise/câmbio, descorrelacionado | 6,0 |
| 6 | SPHQ | 83,17 (base do Comitê; cotação de mercado de hoje **NC**) | NC (fontes divergem: 81,05 a 90,36, algumas desatualizadas) | ~24 (mar/2026, desatualizado) | 0,15% (ETF.com/Investing; outras páginas 0,20–0,21%) | qualidade EUA, em carteira | 5,3 |
| 7 | XLP | 92,68 (CNBC, fechamento 27/11/2026) | 93,48 (16/11/2026) → **−0,9%** | 25,0 12m / 20,9 proj. | ~0,08% NC | defensivo EUA | 4,4 |

Scores são julgamento anticíclico meu (desconto vs. máxima, valuation relativo, papel no ciclo de alta do Fed), não saída de fórmula. Quem mais cai e mais barato pontua mais.

**Posturas de gestor**
- **CHEGOU A HORA DE COMPRAR VWO PORQUE** está 10,6% abaixo da máxima, P/L 14,8x contra ~23x do S&P 500, e a classe internacional está 15 p.p. abaixo da meta. Risco: concentração na China e dólar forte com Fed em alta.
- **CHEGOU A HORA DE COMPRAR VEA PORQUE** está 7,6% abaixo da máxima, P/L 15,4x e custo de 0,03%, e diversifica fora do S&P 500 caro. Risco: crescimento europeu fraco e moeda.
- **CHEGOU A HORA DE COMPRAR IXC PORQUE** o setor negocia a ~14x e 9,5% abaixo da máxima (US$ 58,25 em 02/12, iShares), é hedge de inflação. Risco: queda do petróleo.
- **CHEGOU A HORA DE COMPRAR VOO PORQUE** é o núcleo de custo mínimo e está 6,8% abaixo da máxima, mas **em dose menor**: com P/L 12m 22,9 e o Fed subindo, não deve ser o maior peso.
- **CHEGOU A HORA DE COMPRAR IAU PORQUE** protege a carteira contra choque de câmbio e crise; peso moderado. Risco: juro real e dólar em alta pesam sobre o ouro; máxima de 52 semanas NC.
- **AGUARDAR SPHQ (compra reduzida, não cheia) PORQUE** o preço de mercado de hoje e a máxima não foram confirmados, o P/L é ~24 e ele se sobrepõe ao VOO (mesmo S&P 500). Recebe o peso de núcleo, mas só ao preço confirmado na ordem.
- **AGUARDAR XLP PORQUE** está colado na máxima de 12 meses (−0,9%) e com P/L 25; defensivo caro. Peso mínimo só para diversificação.

**Revisão (aporte de R$ 100.000, 03/12):** scores e pesos agora são todos distintos e seguem a mesma ordem do ranking. O IXC foi atualizado: **US$ 58,25** (fechamento de 02/12/2026, página oficial iShares), drawdown −9,5% (não −15,1%), e o score ficou em 7,1 (antes 7,0), ainda abaixo do VEA.

**Peso anticíclico do aporte internacional** (soma 100), na ordem do ranking: **VWO 25 (score 8,2) > VEA 21 (7,8) > IXC 15 (7,1) > VOO 13 (6,4) > IAU 11 (6,0) > SPHQ 9 (5,3) > XLP 6 (4,4)**.
- VWO lidera: maior desconto de valuation (P/L 14,8) e maior drawdown entre os de bolsa (−10,6%).
- VEA vem logo atrás: P/L 15,4 e −7,6%, mas com economia europeia fraca e menos desconto que o EM.
- IXC em 3º: P/L ~14 e −9,5% da máxima, mas é setor cíclico e já temos exposição a Petróleo e Gás no Brasil, então peso menor que VEA.
- VOO em 4º: núcleo de custo mínimo, −6,8%; P/L 12m 22,9 e Fed em alta limitam o peso.
- IAU em 5º: hedge cambial e de crise, sem drawdown confirmado (máxima NC).
- SPHQ em 6º: sobreposto ao VOO, P/L ~24, preço de mercado e máxima NC.
- XLP em 7º: colado na máxima (−0,9%) com P/L 25; peso mínimo só de diversificação defensiva.
Resultado: 61% fora dos EUA e do ciclo de juros americano (VWO+VEA+IXC), 11% de ouro e 28% nos três ETFs dos EUA (VOO+SPHQ+XLP). Teto de 10% por ativo (R$ 10.463,88 no patrimônio de R$ 104.638,85) respeitado: o maior peso, 25% de R$ 25.703,32 = R$ 6.425,83.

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

## Bitcoin
- Preço: base do Comitê R$ 339.063,95 por BTC (`carteira_dados`) = **US$ 60.636** a 5,5917. Mercado em 02–03/12: US$ 56.033 (ADVFN, −6,05%) a 60.047 (OKX); Binance 56.031, Bitget 57.901. Fontes divergem pelo horário.
- Posição: R$ 73,17 = **1,58%** do patrimônio (R$ 4.638,85) vs. meta 3% (banda 2%–4%): **abaixo do mínimo**.
- Risco: queda de ~6% em um dia; teto de 4% protege. Para chegar a 3% sobre R$ 54.638,85 faltam **R$ 1.566,00**.
- **CHEGOU A HORA DE COMPRAR BTC PORQUE** a classe está abaixo do mínimo da banda e o preço recuou. Sugiro dividir a compra em 2–3 parcelas.

## Rebalanceamento
Base: aporte R$ 50.000,00 + caixa R$ 278,12 (caixa e trânsito, `carteira_dados`) = **R$ 50.278,12 de munição**. Patrimônio pós-aporte: R$ 4.638,85 + 50.000,00 = **R$ 54.638,85**. Teto por ativo 10% = R$ 5.463,88; teto por setor 15% = R$ 8.195,83.

| Classe | Hoje R$ | % hoje | Meta | Banda | Meta em R$ (sobre 54.638,85) | Falta p/ meta R$ |
|---|---|---|---|---|---|---|
| Ações BR | 1.935,38 | 41,7% | 35% | 30–40 | 19.123,60 | 17.188,22 |
| Renda Fixa | 726,98 | 15,7% | 15% | 10–20 | 8.195,83 | 7.468,85 |
| Internacional | 456,39 | 9,8% | 25% | 20–30 | 13.659,71 | 13.203,32 |
| FIIs | 1.168,81 | 25,2% | 22% | 17–27 | 12.020,55 | 10.851,74 |
| Bitcoin | 73,17 | 1,6% | 3% | 2–4 | 1.639,17 | 1.566,00 |
| Soma dos déficits | | | | | | **50.278,13** |

Conferência aritmética: a soma dos déficits (R$ 50.278,13) iguala a munição (R$ 50.000,00 + R$ 278,12 = R$ 50.278,12); a diferença de R$ 0,01 é arredondamento. Ou seja, **o aporte mais o caixa leva todas as cinco classes exatamente à meta**, sem vender nada e com todas dentro das bandas. Soma dos valores atuais: 1.935,38+726,98+456,39+1.168,81+73,17+278,12 = 4.638,85 ✔; percentuais somam 100,0% ✔. As metas do `carteira_dados` já estão atualizadas (35/15/25/22/3).

Distribuição proposta por classe (R$): Ações 17.188,22 | Renda Fixa 7.468,85 | Internacional 13.203,32 | FIIs 10.851,74 | Bitcoin 1.566,00. **Esta mesa só valida Internacional, RF e Bitcoin**; a divisão dentro de Ações e FIIs é das outras mesas. Se Ações/FIIs não absorverem tudo (teto de 10% por ativo, teto setorial, trava de Papel com P/VP > 1,00, ativos acima do preço-teto), a sobra volta ao caixa, e **não** deve ir para classe acima da meta.

Alerta de tetos: a classe de Ações precisa de R$ 17.188 em até 15 ações com teto de R$ 5.463,88 cada (limite de absorção cheio = R$ 81.958), então o teto por ativo não limita. Por setor: R$ 8.195,83 de teto contra Bancos R$ 476,38 (10,3% hoje, ~0,9% do pós-aporte): sem risco.

Internacional (R$ 13.203,32, ≈ US$ 2.361 a 5,5917), por ETF:
| ETF | Peso | R$ | ≈ US$ | Nº de cotas (preço da tabela) |
|---|---|---|---|---|
| VWO | 24% | 3.168,80 | 566,7 | ≈ 10,3 |
| VEA | 24% | 3.168,80 | 566,7 | ≈ 8,3 |
| IXC | 13% | 1.716,43 | 307,0 | ≈ 5,6 |
| VOO | 13% | 1.716,43 | 307,0 | ≈ 0,45 |
| IAU | 11% | 1.452,37 | 259,7 | ≈ 3,8 |
| SPHQ | 11% | 1.452,37 | 259,7 | ≈ 3,1 |
| XLP | 4% | 528,13 | 94,5 | ≈ 1,0 |
(Cotas fracionárias dependem da corretora; conta aproximada, o motor vence.) Pós-aporte, a classe Internacional fica em R$ 13.659,71 = 25,0%, dentro da banda 20–30%.

Renda Fixa (R$ 7.468,85): escada 50/50 → **R$ 3.734,43 em IPCA+ 2032 e R$ 3.734,42 em IPCA+ 2045 (principal)**; pós-aporte 15,0%.
Bitcoin: R$ 1.566,00 → 3,0%, abaixo do teto de 4%.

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
    "VWO":  {"preco": 55.04,  "precoData": "2026-12-02 (Vanguard)", "score": 8.2, "rank": 1, "recomendacao": "COMPRAR", "porque": "Maior desconto de valuation (P/L 14,8 contra ~23 do S&P 500) e 10,6% abaixo da maxima de 52s (61,54); classe internacional 15 p.p. abaixo da meta.", "pesoAnticiclico": 25},
    "VEA":  {"preco": 68.21,  "precoData": "2026-12-03 (Yahoo)", "score": 7.8, "rank": 2, "recomendacao": "COMPRAR", "porque": "7,6% abaixo da maxima (73,79), P/L 15,4, taxa 0,03%; diversifica fora dos EUA com Fed em alta, com menos desconto que o EM.", "pesoAnticiclico": 21},
    "IXC":  {"preco": 58.25,  "precoData": "2026-12-02 (fechamento, pagina oficial iShares; NAV 58,18)", "score": 7.1, "rank": 3, "recomendacao": "COMPRAR", "porque": "Energia a ~14x e 9,5% abaixo da maxima (64,34), hedge de inflacao; ciclico e ja ha exposicao a petroleo e gas no Brasil, por isso peso menor que o VEA.", "pesoAnticiclico": 15},
    "VOO":  {"preco": 675.90, "precoData": "2026-12-03 (base do Comite; mercado 669,79 em 30/11 a 679,17)", "score": 6.4, "rank": 4, "recomendacao": "COMPRAR", "porque": "Nucleo de custo minimo 6,8% abaixo da maxima, mas P/L 12m 22,9 e Fed em alta limitam o peso.", "pesoAnticiclico": 13},
    "IAU":  {"preco": 68.61,  "precoData": "2026-12-03 (Yahoo, 10:12 ET)", "score": 6.0, "rank": 5, "recomendacao": "COMPRAR", "porque": "Hedge de crise e cambio com ouro a US$ 3.658-3.749/oz; peso moderado; maxima 52s NAO CONFIRMADA.", "pesoAnticiclico": 11},
    "SPHQ": {"preco": 83.17,  "precoData": "2026-12-03 (base do Comite; mercado de hoje NAO CONFIRMADO)", "score": 5.3, "rank": 6, "recomendacao": "AGUARDAR", "porque": "Preco de mercado e maxima NAO CONFIRMADOS, P/L ~24, sobreposto ao VOO; aporte reduzido so ao preco confirmado.", "pesoAnticiclico": 9},
    "XLP":  {"preco": 92.68,  "precoData": "2026-11-27 (CNBC, fechamento)", "score": 4.4, "rank": 7, "recomendacao": "AGUARDAR", "porque": "Colado na maxima de 12 meses (93,48; -0,9%) com P/L 25; defensivo caro, peso minimo de diversificacao.", "pesoAnticiclico": 6}
  },
  "fx": {"usdbrl": 5.5872, "data": "2026-12-02", "fonte": "ADVFN", "usdbrlBaseApp": 5.5917, "fedFunds": "3,75%-4,00%", "selic": 13.75, "fedDezembro": "alta de 0,25 p.p. esperada em 8-9/12 (~96% agregadores)"},
  "btc": {"precoUSD": 60636, "precoBRL": 339063.95, "data": "2026-12-03 (base do Comitê); mercado 56.033-60.047 USD em 02-03/12", "pctCarteira": 1.58, "faltaParaMetaBRL": 1566.00},
  "aporte": {
    "base": 100000,
    "caixaUsado": 278.12,
    "municaoTotal": 100278.12,
    "patrimonioPosAporte": 104638.85,
    "porClasse": {"acoes": 34688.22, "tesouro": 14968.85, "etfs": 25703.32, "fiis": 21851.74, "cripto": 3066.00},
    "etfsBRL": {"VWO": 6425.83, "VEA": 5397.70, "IXC": 3855.50, "VOO": 3341.43, "IAU": 2827.37, "SPHQ": 2313.30, "XLP": 1542.20},
    "rendaFixaBRL": {"IPCA2032": 7484.43, "IPCA2045": 7484.42},
    "observacao": "Aporte R$ 100.000 (patrimonio pos R$ 104.638,85): soma dos deficits (100.278,13) = municao (100.278,12): aporte+caixa levam todas as classes a meta, sem vender. Teto por ativo 10% = R$ 10.463,88. Acoes/FIIs: divisao e das outras mesas; sobra volta ao caixa, nao a classe acima da meta. Motor vence."
  }
}
```

## FIM DO PARECER
