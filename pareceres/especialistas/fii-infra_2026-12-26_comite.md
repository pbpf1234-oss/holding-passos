# Parecer do Comitê do dia 25 — Ponte (FI-Infra e Fiagro) — 26/12/2026

**Cobertura:** CDII11 (CDI), JURO11 (IPCA), IFRI11 (monitorado, entra se P/VP < 1). Os três têm saldo R$ 0,00 (radar).

**O que mudou desde o meu estudo de hoje cedo:** nada de fundamento. Reconferi o que podia mudar até a hora do Comitê:
- **Preço:** o último pregão é 23/12/2026 (Yahoo, a mesma fonte do robô). CDII11 R$ 90,53 · JURO11 R$ 93,30 · IFRI11 R$ 85,50, iguais ao `premissas.json`.
- **Relatórios de dezembro:** ainda não saíram. O link do IFRI11 (`IFRI11-carta-mensal.pdf`) continua com a carta de **novembro/2026**. Os de CDII11 e JURO11 de dezembro não existem no site da Sparta (resposta 301). Os VPs oficiais seguem sendo os de 30/11/2026.
- **FI-Infra não está no Fundos.NET.** A fonte primária é o relatório mensal da gestora. Os campos de ação (LPA, VPA, DPA, ROE) não se aplicam a FI-Infra.

"Cálculo do Ponte" = conta minha com números oficiais. O estudo completo, com pares e todas as fontes, está em `conhecimento/fii-infra.md` e em `pareceres/especialistas/fii-infra_2026-12-26.md`.

## 1. Onde a base está errada (valor certo e fonte)
| Campo em `premissas.json` | Base hoje | Valor certo | Fonte |
|---|---|---|---|
| CDII11 `vp` | 97,79 (investidor10) | **97,42** (30/11/2026) | [Relatório Sparta nov/26](https://sparta.com.br/uploads/CDII11_RelatorioMensal_2026_11.pdf) |
| JURO11 `vp` | 100,33 (investidor10) | **100,10** (30/11/2026) | [Relatório Sparta nov/26](https://sparta.com.br/uploads/JURO11_RelatorioMensal_2026_11.pdf) |
| IFRI11 `vp` | 91,22 (investidor10) | **92,4** (30/11/2026) | [Carta Itaú nov/26](https://assetfront.arquivosparceiros.cloud.itau.com.br/FND/IFRI11-carta-mensal.pdf) |
| P/VP resultante | 0,926 / 0,930 / 0,937 | **0,929 / 0,932 / 0,925** (cálculo do Ponte, preço de 23/12) | idem |
| CDII11 `cri`: "exposição Braskem NÃO CONFIRMADA" | não confirmada | **confirmada: ~0,2% do PL** (rating C, spread 28,7%); JURO11 0,7% | relatórios Sparta nov/26 |
| CDII11 `cri`: "rentabilidade patrimonial −0,58% (set), +1,00% (out), −0,97% (nov)" | só 3 meses | Em 12 meses o CDII11 rendeu **+7,11%** (CDI 14,15%): foi o melhor entre os FI-Infra listados. O dado de 12 meses falta na base. | Sparta nov/26 |
| JURO11 `cerrado` critério 1 | `01111111111` (critério 1 = 0) | JURO11 completou **5 anos em 08/12/2026** (início 08/12/2021): critério 1 passa a 1. | Sparta nov/26 |
| IFRI11 `cri`: "retorno anualizado 13,44%" | olha só o mês | Em 12 meses: **+1,46%**; o VP caiu **12,0%** (105,06 → 92,4) porque distribuiu R$ 14,52. | Itaú nov/26 |
| JURO11 `cri`: "reserva insuficiente" como motivo do zero | motivo | A política só distribui com a cota patrimonial acima de **R$ 100**; fechou nov em 100,10 e a referência de nov pagou R$ 0,00. É a regra do regulamento, não falta de caixa. | Sparta nov/26 |

Observação sobre `cerrado`: o critério 12 ("sem default") é discutível no CDII11 e no JURO11 (Braskem em default, 0,2% e 0,7% do PL, e compromissadas reversas). A leitura estrita é 0. Decisão do 04/06, não minha.

## 2. Números por fundo (data-base 30/11/2026; preço de 23/12/2026)
| | CDII11 | JURO11 | IFRI11 |
|---|---|---|---|
| Gestora / taxa | Sparta / 1,0% a.a. | Sparta / 1,0% a.a. | Itaú Asset / 0,85% a.a. |
| PL / cotistas | R$ 2,7 bi / 79.475 | R$ 2,1 bi / 90.263 | R$ 1.451 mi / 21.122 |
| Preço | R$ 90,53 | R$ 93,30 | R$ 85,50 |
| VP oficial | R$ 97,42 | R$ 100,10 | R$ 92,4 |
| **P/VP** | **0,929** | **0,932** | **0,925** |
| Indexador / composição | 100% CDI econômico (debêntures IPCA+ com hedge total para CDI) | IPCA (meta IMA-B 5 + 2%), duration 3,0 anos | CDI econômico (hedge para CDI) |
| Carrego | CDI + 1,5% | IPCA + 9,3% | MtM CDI + 1,98% |
| Duration de crédito | 5,4 anos | 5,7 anos | 5,25 anos |
| Distribuição | R$ 1,00/mês jun–nov; 12 m = R$ 13,59 | ref. nov R$ 0,00; 12 m = R$ 8,50 | R$ 1,00 (out e nov); 12 m = R$ 14,52 |
| Rendimento sobre o preço (cálculo do Ponte) | 13,3% isento (≈ 15,6% bruto equivalente) | 9,1% (12 m realizados) | 14,0% isento |
| Cobertura da distribuição | sem regra de FFO: política "pelo menos R$ 1,00 até fim de 2026"; guidance do 1S27 **não confirmado** | só paga com cota ≥ R$ 100 | VP caiu 12% em 12 m: distribuiu acima do retorno |
| Retorno 12 m (cota + rendimento) | +7,11% | +7,07% | +1,46% |
| AAA em % do PL (linhas legíveis) | 56,5% | 47,1% | ≈ 20% (gráfico) |
| Spread ≥ 4% a.a. | 4,8% do PL | 7,5% do PL | não confirmado |
| Alavancagem (compromissadas) | crédito ≈ 102,2% do PL | ≈ 106,8% do PL | FIDC subordinado ~3% do PL |
| Liquidez 20 pregões | ≈ R$ 9,4 mi/dia | ≈ R$ 5,5 mi/dia | ≈ R$ 3,9 mi/dia |
| Vacância / inadimplência / LTV | não se aplica (crédito de infraestrutura) | idem | idem |

Crédito estressado, em % do PL: CEEE G (grupo CSN, CCC+) 0,9% no CDII11, 1,7% no JURO11 e ~1% no IFRI11; Braskem 0,2% / 0,7% / —; Aegea 0,9% / 1,5% / não confirmado; fibra 0,5% / 1,3% / não confirmado.

## 3. Pares e ativos de fora (só para ficar de olho)
- **CDI:** não há par listado melhor que o CDII11 (maior, mais líquido, mais AAA, +5,6 p.p. sobre o IFRI11 em 12 m).
- **IPCA:** nenhum par é melhor que o JURO11 em carteira e retorno. KDIF11 (P/VP 0,98, +2,62%, Aegea 5,5%), CPTI11 (0,89, +2,83%, 24% sem rating), IFRA11 (0,97, −1,96%), BIDB11 (0,94, PL de R$ 187 mi), XPID11 (0,63, Oxe ≈ 21,8%, evitar).
- **BDIF11** (BTG): maior desconto entre os de gestora grande (P/VP ~0,84, R$ 0,85 fixo), mas ~7,1% abaixo de grau de investimento, telecom 14,2% e performance de 20%. Só vira alternativa se isso não piorar.
- **KNCA11** (Fiagro Kinea): o melhor Fiagro que estudei (P/VP 0,864, IPCA 47,4% a 10,9%, adimplente, cobertura de 105% em 6 m). Não está na política e os CRAs novos pagam 5% a partir de 2027. Dica, não entra no plano.
- **Pares globais:** fundos fechados de *municipal bonds* dos EUA. Desconto médio de −2,6% para −5,7% em 2026 (VanEck). O deságio de ~7% dos nossos está na faixa de estresse dessa classe.
- Fontes: relatórios de nov/2026 de cada gestora, listados em `conhecimento/fii-infra.md`.

## 4. Contexto do ciclo (o que muda a tese)
- **Spread** do IDA-IPCA Infra no maior nível desde 2023: +48 bps só em novembro (Itaú); BTG ~0,70% → 1,30%; Kinea 0,66% → 1,14%.
  - A abertura é majoritariamente técnica: resgates de R$ 31 bi (10,5% do PL da indústria) até 23/11 (BTG, [Money Times, 01/12/2026](https://www.moneytimes.com.br/investidores-sacam-r-31-bilhoes-de-fundos-de-infraestrutura-em-2026-mlim/)).
  - Os listados não sofrem resgate.
- **Selic** 13,75% em 09/12/2026 ([ata 283](https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf)). Tesouro IPCA+ 2032 a IPCA + 7,39% e IPCA+ juros 2030 a 7,08% em 23/12/2026 ([Tesouro Transparente](https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv)).
- **Lei 15.588 (15/12/2026):** a partir de 01/01/2027, CRI/CRA/LCI/LCA novos pagam 5% na fonte, inclusive dentro de FII e Fiagro. Debêntures incentivadas e FI-Infra ficam de fora ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15588.htm)). O FI-Infra vira o único crédito isento intacto. **Alerta para o 04 e o Lastro:** vale para HGCR11, AFHI11, KNSC11 e KNCR11 conforme girarem a carteira.
- **Risco vivo:** Fitch cortou a CSN para CCC em 22/12/2026 (fonte secundária, [IstoÉ Dinheiro](https://istoedinheiro.com.br/csn-csna3-rebaixamento-notas-credito-sp-fitch)). CEEE G + CSN Mineração = 1,5% do PL no CDII11 e 2,0% no JURO11.

## 5. Recomendações convictas
### CHEGOU A HORA DE COMPRAR CDII11 PORQUE...
- Preço R$ 90,53 = **P/VP 0,929** sobre carteira com ≥ 56% em AAA e hedge total de juros.
- O piso de R$ 1,00/mês rende 13,3% isento sobre o preço (≈ 15,6% bruto, ≈ 113% da Selic de 13,75%).
- O spread está no maior nível desde 2023 por resgates dos fundos abertos, que o CDII11 não sofre. Fechar 0,5 p.p. de spread ≈ +2,7% na cota (duration de crédito 5,4 anos; cálculo do Ponte).
- **Composição:** 100% CDI econômico.
- **Gatilho do ciclo:** fim dos resgates (2 meses seguidos abaixo de R$ 5 bi) e spread parando de abrir.
- **Colheita na virada:** carrego + fechamento do spread + deságio de 7% para o VP. Contra: a renda cai com a Selic.
- **Como comprar:** metade agora, metade com P/VP ≤ 0,90 (preço ≤ R$ 87,68) ou com guidance do 1S27 ≥ R$ 1,00.
- **Teto de exposição: 3% da carteira. Preço máximo para comprar: R$ 92,50** (P/VP ≈ 0,95, deságio mínimo de 5%). A trava dura da casa é o VP oficial, R$ 97,42.
- **Risco principal:** CSN/CEEE G e Braskem (1,7% do PL somados). Recuperação judicial do grupo CSN custa remarcação, não quebra o fundo.

### AGUARDAR JURO11 PORQUE...
- A carteira e o retorno são os melhores entre os FI-Infra IPCA (+7,07% em 12 m contra +2,6% a −2,0% dos pares). O P/VP é 0,932.
- Mas a política só distribui com a cota acima de R$ 100. Ela fechou novembro em 100,10 e a referência de nov pagou R$ 0,00. Há 7,5% do PL em crédito com spread ≥ 4%.
- A casa já tem juro real travado no Tesouro IPCA+ 2032 (7,60%). O carrego do JURO11 é IPCA + 9,3% bruto, ~8,3% isento.
- **Composição:** IPCA, duration de 3,0 anos.
- **Gatilho:** duas distribuições seguidas ≥ R$ 0,75 com a cota patrimonial ≥ R$ 100 e P/VP ≤ 0,95 → COMPRAR até 2%. Ganha mais que os outros quando a Selic começar a cair e a NTN-B 2030 for para baixo de 7%.
- **Teto de exposição: 1%. Preço máximo: R$ 95,10** (0,95 × VP de R$ 100,10; a trava dura é o VP, R$ 100,10).

### AGUARDAR IFRI11 PORQUE...
- Cumpre a condição de entrada (P/VP 0,925), mas o VP caiu 12,0% em 12 meses (R$ 105,06 → R$ 92,4): distribuiu R$ 14,52 e rendeu só +1,46%.
- AAA ≈ 20%, FIDC Pirineus subordinado e Águas do Rio (rating brA negativo). O preço caiu 4,6% em dezembro, motivo não confirmado.
- O CDII11 faz o mesmo papel com mais qualidade e liquidez.
- **Gatilho:** três meses seguidos com retorno da cota patrimonial ≥ CDI e P/VP ≤ 0,88 → entra com até 1%. VP < R$ 90 ou evento de crédito > 1% do PL → fica fora.
- **Teto de exposição: 1%** (a base tem 2%; peço reduzir). **Preço máximo: R$ 81,30** (0,88 × R$ 92,4).

## 6. Sugestão ao CEO para a base (não editei nada)
1. Atualizar `vp` dos três pelos valores oficiais de 30/11 (seção 1).
2. CDII11: `consenso.tetoExposicaoPct` de 2 para 3 (em duas parcelas), e trocar "exposição Braskem não confirmada" por "confirmada, ~0,2% do PL".
3. JURO11: manter 1% e corrigir `risco` de "alto" para "temporario" (risco de renda, não de solvência).
4. IFRI11: baixar de 2% para 1% e reescrever o `cri` com o dado de 12 meses.
5. JURO11 `cerrado`: critério 1 = 1 desde 08/12/2026.

## 7. O que NÃO foi confirmado
- VP, distribuição e spreads de **dezembro** dos três (os relatórios saem em janeiro). Tudo acima usa a data-base 30/11 com preço de 23/12.
- Guidance do CDII11 para o 1S27.
- Exposição do IFRI11 por emissor (tabela do PDF desalinhada); ratings completos de CDII11 (88,1% do PL legível) e JURO11 (94,5%).
- Motivo da queda de 4,6% do IFRI11 em dezembro.
- Finalidade das compromissadas reversas da Sparta.
- Ação de rating da CEEE G em 2026 (CCC+ só nas tabelas das gestoras).
- Braskem e CSN: fonte secundária (imprensa).
- Tratamento de CPR-F/CDCA na Lei 15.588 e regulamentação dos arts. 36–38.
- Não se aplicam a FI-Infra: LPA/VPA/DPA, ROE, vacância e cobertura de FFO.

```json
{
  "especialista": "fii-infra",
  "codinome": "Ponte",
  "data": "2026-12-26",
  "rodada": "comite-dia-25",
  "ativos": [
    {
      "ticker": "CDII11",
      "preco": 90.53, "precoData": "2026-12-23",
      "vpOficial": 97.42, "vpData": "2026-11-30", "pvp": 0.929,
      "rendimentoRecorrente": "R$ 1,00/mes (piso ate fim de 2026); 13,3% isento sobre o preco; 12m = R$ 13,59",
      "coberturaFFO": "nao se aplica; guidance 1S27 nao confirmado",
      "vacanciaInadimplencia": "nao se aplica; credito estressado: CEEE G 0,9%, CSN Mineracao 0,6%, Braskem ~0,2%, Aegea 0,9%, fibra 0,5% do PL",
      "ltv": "nao se aplica; credito ~102,2% do PL (compromissadas reversas)",
      "indexador": "100% CDI economico (hedge total); carrego CDI+1,5%; duration de credito 5,4 anos",
      "retorno12m": 7.11,
      "recomendacao": "COMPRAR",
      "risco": "temporario",
      "tetoPct": 3,
      "precoMax": 92.50,
      "travaPVP": 97.42,
      "gatilho": "Metade agora; outra metade com P/VP <= 0,90 (R$ 87,68) ou guidance 1S27 >= R$ 1,00. Guidance < R$ 0,90 ou RJ/RE do grupo CSN -> volta a 2%.",
      "fonte": ["https://sparta.com.br/uploads/CDII11_RelatorioMensal_2026_11.pdf", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15588.htm", "https://www.moneytimes.com.br/investidores-sacam-r-31-bilhoes-de-fundos-de-infraestrutura-em-2026-mlim/"],
      "correcaoBase": "vp 97,79 -> 97,42; Braskem confirmada ~0,2% do PL; teto 2% -> 3%",
      "naoConfirmado": ["VP e distribuicao de dezembro", "guidance 1S27", "ratings de ~12% do PL (linhas ilegiveis)", "finalidade das compromissadas"]
    },
    {
      "ticker": "JURO11",
      "preco": 93.30, "precoData": "2026-12-23",
      "vpOficial": 100.10, "vpData": "2026-11-30", "pvp": 0.932,
      "rendimentoRecorrente": "ref. nov R$ 0,00 e jun R$ 0,00; 12m = R$ 8,50 (9,1% sobre o preco); so distribui com cota >= R$ 100",
      "coberturaFFO": "nao se aplica; distribuicao condicionada a cota patrimonial >= R$ 100 (fechou nov em 100,10)",
      "vacanciaInadimplencia": "nao se aplica; credito estressado: CEEE G 1,7%, CSN Mineracao 0,3%, Braskem 0,7%, Aegea 1,5%, fibra 1,3%, Enel SP 1,8%; spread >= 4% = 7,5% do PL",
      "ltv": "nao se aplica; credito ~106,8% do PL (compromissadas reversas)",
      "indexador": "IPCA (meta IMA-B 5 + 2%); carrego IPCA+9,3%; duration 3,0 anos; duration de credito 5,7 anos",
      "retorno12m": 7.07,
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoPct": 1,
      "precoMax": 95.10,
      "travaPVP": 100.10,
      "gatilho": "Duas distribuicoes seguidas >= R$ 0,75 com cota patrimonial >= R$ 100 e P/VP <= 0,95 -> COMPRAR ate 2%. Cota patrimonial < R$ 97 ou RJ/RE do grupo CSN -> manter 1% e revisar.",
      "fonte": ["https://sparta.com.br/uploads/JURO11_RelatorioMensal_2026_11.pdf", "https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv"],
      "correcaoBase": "vp 100,33 -> 100,10; cerrado criterio 1 = 1 desde 08/12/2026; risco 'alto' -> 'temporario'; motivo do zero = regra de cota >= R$ 100, nao reserva insuficiente",
      "naoConfirmado": ["VP e distribuicao de dezembro", "ratings de ~5,5% do PL", "finalidade das compromissadas", "dados de Braskem/CSN so de imprensa"]
    },
    {
      "ticker": "IFRI11",
      "preco": 85.50, "precoData": "2026-12-23",
      "vpOficial": 92.4, "vpData": "2026-11-30", "pvp": 0.925,
      "rendimentoRecorrente": "R$ 1,00/mes (out e nov); 12m = R$ 14,52 (14,0% isento sobre o preco), acima do retorno: VP -12,0% em 12m",
      "coberturaFFO": "nao se aplica; distribuiu mais do que ganhou (retorno 12m +1,46%)",
      "vacanciaInadimplencia": "nao se aplica; CEEE G ~1% (CCC+); Aegea/Águas do Rio, Vero e Tecpar: % nao confirmado; FIDC Pirineus subordinado ~3% do PL",
      "ltv": "nao se aplica",
      "indexador": "CDI economico (hedge para CDI); MtM CDI+1,98%; duration de credito 5,25 anos",
      "retorno12m": 1.46,
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoPct": 1,
      "precoMax": 81.30,
      "travaPVP": 92.4,
      "gatilho": "Tres meses seguidos com retorno da cota patrimonial >= CDI e P/VP <= 0,88 -> entra com ate 1%. VP < R$ 90 ou evento de credito > 1% do PL -> fica fora.",
      "fonte": ["https://assetfront.arquivosparceiros.cloud.itau.com.br/FND/IFRI11-carta-mensal.pdf", "https://ri.aegea.com.br/en/investor-information/ratings/"],
      "correcaoBase": "vp 91,22 -> 92,4; teto 2% -> 1%; retorno 12m +1,46% e VP -12% no lugar do 'retorno anualizado 13,44%'",
      "naoConfirmado": ["exposicao por emissor", "motivo da queda de 4,6% em dezembro", "VP de dezembro"]
    }
  ],
  "foraDaCarteira": [
    { "ticker": "KNCA11", "leitura": "Melhor Fiagro estudado (P/VP 0,864, IPCA 47,4% a 10,9%, adimplente, cobertura 105% em 6m); fora da politica e CRAs novos pagam 5% em 2027. So dica.", "fonte": "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1405118" },
    { "ticker": "BDIF11", "leitura": "P/VP ~0,84, R$ 0,85 fixo, mas ~7,1% abaixo de grau de investimento, telecom 14,2%, performance 20%. Nao e melhor que o JURO11.", "fonte": "https://static.btgpactual.com/media/rm/40502607000194_20261130_RM.pdf" }
  ],
  "alertaCruzado": "Lei 15.588/2026 art. 36 par. unico: a partir de 01/01/2027 FII e Fiagro pagam 5% na fonte sobre CRI/CRA/LCI/LCA/LIG novos; FI-Infra (Lei 12.431) fica de fora. Afeta HGCR11, AFHI11, KNSC11, KNCR11 conforme girarem a carteira (card 04 / Lastro).",
  "naoConfirmado": [
    "VP, distribuicao e spreads de dezembro dos tres fundos (relatorios saem em janeiro)",
    "guidance 1S27 do CDII11",
    "exposicao do IFRI11 por emissor",
    "motivo da queda de 4,6% do IFRI11 em dezembro",
    "finalidade das compromissadas reversas da Sparta",
    "acao de rating da CEEE G em 2026",
    "Braskem e CSN apenas por fonte secundaria",
    "CPR-F/CDCA na Lei 15.588 e regulamentacao dos arts. 36-38"
  ]
}
```
## FIM DO PARECER
