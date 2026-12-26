# Parecer do Comitê (Fase 1a) — Lastro, FIIs de Papel — 26/12/2026

**Cobertura:** HGCR11, AFHI11, KNSC11 (IPCA) e KNCR11 (CDI). **Base:** revisão completa feita hoje (26/12/2026) e reconferida na rodada do Comitê: Fundos.NET sem documento novo desde o estudo da manhã (último de cada fundo: informe mensal de nov/26, relatório gerencial de 30/11/2026; AFHI11 ainda sem relatório gerencial de nov) e cotação do Yahoo de 23/12/2026 (último pregão com dado), idêntica à do `carteira_dados.json`. Estudo completo, com tabelas, pares e Lei 15.588, em `pareceres/especialistas/fii-papel_2026-12-26.md` e `conhecimento/fii-papel.md`. "Cálculo do Lastro" = conta minha sobre número oficial.

## 1. Quadro por ativo (preço 23/12/2026; VP 30/11/2026 do informe mensal)
| | HGCR11 | AFHI11 | KNSC11 | KNCR11 |
|---|---|---|---|---|
| Preço / VP | R$ 88,87 / R$ 98,74 | R$ 93,49 / R$ 96,49 | R$ 8,43 / R$ 8,873 | R$ 104,10 / R$ 102,397 |
| **P/VP real** | **0,900** | **0,969** | **0,950** | **1,017** |
| Dividendo mensal / rendimento isento a.a. | R$ 1,00 / 13,5% | R$ 0,97 / 12,5% | R$ 0,08 / 11,4% | R$ 1,00 / 11,5% |
| Cobertura do recorrente (mês; 12m) | 96%; 100,1% (91,9% sem extraordinária de R$ 14,8 mi) | out 81%; 2026 99,5% | 109%; 98,2% | 95%; 101,3% |
| Reserva por cota | R$ 1,70 | R$ 0,46 | R$ 0,05 | R$ 0,25 |
| Indexador | IPCA 82 / CDI 16 / pré 2 | IPCA 72,9 / CDI 26,1 | IPCA 57,8 / CDI 35,2 (do PL) | CDI ~93 |
| LTV / inadimplência | 46% médio / watchlist vazia | não publicado / adimplentes (out) | não confirmado / não publica | não confirmado / sem eventos negativos de crédito |
| Concentração | Almeida Jr. 10,4%; Mega Moda 6,6% | GARE/Atacadão ~5,3% | Creditas 8,4% | Brookfield ~18,7%; 14,5% em cotas de FII |
| Liquidez/dia | R$ 3,1 mi | R$ 1,0 mi | R$ 8,8 mi | R$ 28,7 mi |

Fontes (Fundos.NET, `https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=<id>&cvm=true`): HGCR11 1407802 (gerencial 30/11), 1413833 (informe 11/2026); AFHI11 1393357 (gerencial out), 1409047 (informe 11/2026), 1409581 (aviso de rendimento 14/12); KNSC11 1407678, 1410951; KNCR11 1407672, 1410966. Preço: Yahoo Finance, fechamento de 23/12/2026.

## 2. Onde a base (premissas.json) está desatualizada
- **HGCR11:** composição agora confirmada (IPCA 82 / CDI 16 / pré 2 / IGP-M 0,2), LTV médio 46% e watchlist vazia: o texto "NÃO CONFIRMADO" do campo `cri` e o critério "Sem alavancagem / CRIs ok" podem ser revistos pelo 04. Falta registrar R$ 14,8 mi de receita extraordinária em 12 meses e a performance de 20% sobre o que passar de 110% do CDI.
- **KNCR11:** `cri` diz "~91,7% do PL"; CRI de fato é 77,2% (14,5% são cotas de FII; o resto, caixa e outros). Fonte: relatório gerencial de nov (id 1407672) e informe 11/2026 (id 1410966).
- **Teto de KNSC11:** a base tem 4; minha leitura é 3 (reserva de R$ 0,05, dividendo de 90% do DI).

## 3. Recomendações convictas, teto e preço até onde vale comprar
**CHEGOU A HORA DE COMPRAR HGCR11 PORQUE** negocia a 0,90 do VP, rende 13,5% isento, 82% em IPCA (a maior colheita na queda dos juros reais), LTV médio de 46%, watchlist vazia e R$ 1,70 por cota de colchão que cobre o IPCA fraco de dez/jan. Em parcelas. **Teto 5%.** **Preço até onde vale comprar: R$ 93,80** (0,95 do VP, cálculo do Lastro); R$ 98,74 (VP) é o limite duro da trava. Ressalvas: o recorrente cobre 96% e, sem a receita extraordinária, a cobertura de 12 meses é 91,9%; Sforza (5,6% do PL) e EBM Vinhas estão marcados com perda; a assembleia do Mega Moda (6,6% do PL) aprovou 9 matérias em 17/11 sem conteúdo confirmado. *Sobe para 6–7%:* recorrente ≥ 100% por 3 meses e watchlist vazia. *Rever:* operação em watchlist acima de 1% do PL ou dividendo abaixo de R$ 0,95.

**AGUARDAR AFHI11 PORQUE** o resultado de out foi R$ 0,79 para R$ 0,97 distribuído, a reserva é de R$ 0,21 (mais R$ 0,25 de correção a distribuir), 10,2% do PL está em caixa e a liquidez é de R$ 1 mi por dia. A favor: carteira adimplente, gestão ativa, VP subindo. **Teto 2%. Preço até onde vale comprar: R$ 91,67** (0,95 do VP). *Gatilho:* relatório de nov com cobertura ≥ 95% e reserva ≥ R$ 0,15 ⇒ teto 3–4% e vira COMPRAR.

**AGUARDAR KNSC11 PORQUE** paga 90% do DI (único abaixo do CDI líquido), tem reserva de R$ 0,05 e a base de IPCA de dez cai. Não é bloqueio: gestora de primeira linha, R$ 8,8 mi por dia de liquidez, cobertura 98,2% em 12 meses. **Teto 3%. Preço até onde vale comprar: R$ 8,16** (0,92 do VP). *Gatilho:* P/VP ≤ 0,92, ou dividendo de R$ 0,08 mantido com reserva ≥ R$ 0,10 em jan/27 ⇒ teto 4% e vira COMPRAR.

**AGUARDAR KNCR11 PORQUE** o P/VP é 1,017: trava automática (não se paga ágio em papel). **Teto 0% agora; 4% quando destravar. Preço até onde vale comprar: R$ 102,40** (VP de nov; abaixo de 1,00). Destravado, é carteira diversificada (105 papéis, maior 3,3%) e sem eventos de crédito, mas 99% do PL no CDI com a Selic em queda: cerca de −R$ 0,08 a 0,09 por mês por ponto de Selic (cálculo do Lastro); resultado por cota caiu de R$ 1,34 para R$ 0,95 em 11 meses.

## 4. O que mudou desde a base
Confirmei composição, LTV e watchlist do HGCR11 (a base tinha "não confirmado"); achei a receita extraordinária e a performance do HGCR11; corrigi o CRI do KNCR11 (77,2%, não 91,7%); li a Lei 15.588 (estoque até 31/12/2026 isento mesmo vendido depois, art. 38; efeito no 1º ano cerca de 1% da renda). Janela fraca de IPCA em dez/jan (o resultado usa out+nov, média 0,25%/mês, contra 0,48% de novembro): risco de corte em jan/27 no AFHI11 e no KNSC11; o HGCR11 absorve sem corte.

## 5. Fora da carteira (só para ficar de olho)
KNIP11 (gêmeo de IPCA: PL R$ 7,7 bi, P/VP 0,935, reserva R$ 0,83; relatório diz "investidor qualificado", o dono precisa confirmar); PCIP11 (P/VP ~0,73, mas 7 operações em watchlist, 3,8% do PL, só estudo); RBRY11 evitar (distribui acima do resultado). Fontes no parecer da manhã.

## 6. Não confirmado
Relatório gerencial de nov do AFHI11; LTV médio de AFHI11, KNSC11, KNCR11; conteúdo da assembleia do Mega Moda (HGCR11); performance provisionada no HGCR11; leitura jurídica final do art. 36 da Lei 15.588 (Leao/Fisco); motivo do desconto do PCIP11; cotação posterior a 23/12/2026.

```json
{
  "especialista": "fii-papel",
  "data": "2026-12-26",
  "tipo": "comite",
  "ativos": [
    {
      "ticker": "HGCR11",
      "recomendacao": "COMPRAR",
      "tetoPct": 5,
      "precoMax": 93.80,
      "preco": 88.87, "dataPreco": "2026-12-23",
      "vp": 98.74, "dataVp": "2026-11-30",
      "pvp": 0.900,
      "rendimentoRecorrenteMes": 1.00,
      "rendimentoIsentoAA": 0.135,
      "coberturaFFO": { "mes": 0.96, "doze_meses": 1.001, "doze_meses_sem_extraordinaria": 0.919 },
      "vacanciaInadimplencia": "watchlist vazia",
      "ltv": "46% médio",
      "indexador": "IPCA 82 / CDI 16 / pré 2 / IGP-M 0,2",
      "risco": "temporario",
      "gatilho": "Sobe para 6-7% com recorrente >= 100% por 3 meses e watchlist vazia. Rever se operação entrar em watchlist acima de 1% do PL, dividendo < R$ 0,95 ou carência de juros no Mega Moda.",
      "fonte": ["https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1407802&cvm=true", "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1413833&cvm=true"],
      "naoConfirmado": ["conteúdo da assembleia do Mega Moda (17/11/2026)", "performance provisionada"]
    },
    {
      "ticker": "AFHI11",
      "recomendacao": "AGUARDAR",
      "tetoPct": 2,
      "precoMax": 91.67,
      "preco": 93.49, "dataPreco": "2026-12-23",
      "vp": 96.49, "dataVp": "2026-11-30",
      "pvp": 0.969,
      "rendimentoRecorrenteMes": 0.97,
      "rendimentoIsentoAA": 0.125,
      "coberturaFFO": { "mes_out": 0.81, "2026": 0.995 },
      "vacanciaInadimplencia": "carteira adimplente (relatório de out)",
      "ltv": "não confirmado",
      "indexador": "IPCA 72,9 / CDI 26,1",
      "risco": "temporario",
      "gatilho": "Relatório de nov com cobertura >= 95% e reserva >= R$ 0,15 sobe para 3-4% e vira COMPRAR. Corte do dividendo com reserva zerada derruba para 1%.",
      "fonte": ["https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1393357&cvm=true", "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1409047&cvm=true", "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1409581&cvm=true"],
      "naoConfirmado": ["relatório gerencial de nov", "LTV médio"]
    },
    {
      "ticker": "KNSC11",
      "recomendacao": "AGUARDAR",
      "tetoPct": 3,
      "precoMax": 8.16,
      "preco": 8.43, "dataPreco": "2026-12-23",
      "vp": 8.873, "dataVp": "2026-11-30",
      "pvp": 0.950,
      "rendimentoRecorrenteMes": 0.08,
      "rendimentoIsentoAA": 0.114,
      "coberturaFFO": { "mes": 1.09, "doze_meses": 0.982 },
      "vacanciaInadimplencia": "não publica watchlist",
      "ltv": "não confirmado",
      "indexador": "IPCA 57,8 / CDI 35,2 (do PL)",
      "risco": "temporario",
      "gatilho": "P/VP <= 0,92, ou dividendo de R$ 0,08 mantido com reserva >= R$ 0,10 em jan/27: teto 4% e vira COMPRAR.",
      "fonte": ["https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1407678&cvm=true", "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1410951&cvm=true"],
      "naoConfirmado": ["LTV médio", "watchlist"]
    },
    {
      "ticker": "KNCR11",
      "recomendacao": "AGUARDAR",
      "tetoPct": 0,
      "precoMax": 102.40,
      "preco": 104.10, "dataPreco": "2026-12-23",
      "vp": 102.397, "dataVp": "2026-11-30",
      "pvp": 1.017,
      "rendimentoRecorrenteMes": 1.00,
      "rendimentoIsentoAA": 0.115,
      "coberturaFFO": { "mes": 0.95, "doze_meses": 1.013 },
      "vacanciaInadimplencia": "sem eventos negativos de crédito (gestor)",
      "ltv": "não confirmado",
      "indexador": "CDI ~93% do PL; CRI 77,2% e cotas de FII 14,5%",
      "risco": "baixo",
      "gatilho": "Preço <= R$ 102,40 destrava com teto 4%. Cada ponto de corte da Selic tira cerca de R$ 0,08 a 0,09 por mês.",
      "fonte": ["https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1407672&cvm=true", "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1410966&cvm=true"],
      "naoConfirmado": ["LTV médio", "causa da queda do resultado por cota além do calendário"]
    }
  ],
  "baseErrada": [
    "HGCR11: composição, LTV (46%) e watchlist (vazia) agora confirmados; falta registrar receita extraordinária R$ 14,8 mi e performance 20% sobre 110% do CDI",
    "KNCR11: CRI é 77,2% do PL (campo cri diz 91,7%); 14,5% são cotas de FII",
    "KNSC11: teto da base 4 contra 3 deste parecer"
  ],
  "foraDaCarteira": [
    { "ticker": "KNIP11", "leitura": "Gêmeo de IPCA maior (P/VP 0,935, reserva R$ 0,83); relatório diz investidor qualificado, dono confirma. Só ficar de olho." },
    { "ticker": "PCIP11", "leitura": "P/VP ~0,73, mas 7 operações em watchlist (3,8% do PL); só estudo." }
  ],
  "naoConfirmado": [
    "relatório gerencial de nov do AFHI11",
    "LTV médio de AFHI11, KNSC11 e KNCR11",
    "assembleia do Mega Moda (HGCR11)",
    "leitura jurídica final do art. 36 da Lei 15.588",
    "cotação posterior a 23/12/2026"
  ]
}
```
## FIM DO PARECER
