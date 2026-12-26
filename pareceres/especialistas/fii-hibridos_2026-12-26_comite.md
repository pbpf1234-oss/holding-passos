# Mosaico — Comitê do dia 25 (rodada de 26/12/2026) — FIIs Híbridos: KNRI11

Cobertura: KNRI11 (carteira, 1 cota, PM R$ 156,06). Radar da cobertura: nenhum outro híbrido no plano. Esta revisão confirma o estudo do mesmo dia (`fii-hibridos_2026-12-26.md`); os números de base vêm dos mesmos documentos oficiais e foram reconferidos contra a base.

## 1. O que foi reconferido hoje
- **Preço:** R$ 157,96 (fechamento de 23/12/2026, `premissas.json`/`historico.json`, Yahoo). Investidor10 mostra R$ 157,95 em 26/12 (B3 fechada, sem pregão novo). Fonte secundária; o preço oficial é o do Comitê.
- **Documentos novos no Fundos.NET desde o estudo:** nenhum localizado. O comunicado do rendimento de nov/26 (R$ 1,10, pago em 14/12/2026) está no site da Kinea (https://www.kinea.com.br/fundos/fundo-imobiliario-kinea-renda-knri11/). **O rendimento de dez/26 ainda não foi anunciado** (esperado por volta de 30/12).
- **Motivo da alta de +8,1% (18→23/12): continua não confirmado.**

## 2. Números do KNRI11 (fonte primária, base: 30/11/2026)
| Item | Valor | Fonte |
|---|---|---|
| VP por cota | R$ 163,67 (PL R$ 4.616.030.992; 28.204.047 cotas) | Gerencial nov/26, FNET 1399896; informe mensal 11/2026, FNET 1410964 |
| P/VP | **0,965** (157,96 ÷ 163,67) | cálculo do Mosaico |
| Rendimento pago | R$ 1,10/mês (jul–nov/26); 12 meses R$ 13,41 = DY 8,49% | avisos no Fundos.NET; gerencial |
| Resultado nov/26 | R$ 0,94/cota (inclui R$ 0,03 de lucro de venda) | DRE do gerencial, FNET 1399896 |
| **Recorrente sem venda** | **R$ 0,905** (set 0,839 → out 0,892 → nov 0,905) | cálculo do Mosaico |
| Cobertura | 85,5% (resultado total) / **82,3% sem lucro de venda**; 2S26 jul–nov: 96,3% / 80,3% | cálculo do Mosaico |
| Reserva usada em nov | R$ 0,16/cota (R$ 4,51 mi). Isto é uso de reserva, **não** receita não recorrente | FNET 1399896 |
| Vacância | física 1,73%; financeira 4,52% (6,05% com carências); escritórios 7,67%/7,24%; logística 0%/0% | FNET 1399896 |
| Inadimplência 3T26 | Joaquim Floriano 10,6%; Madison 5,1%; galpões 0% | informe trimestral 3T26, FNET 1382704 |
| Passivo | R$ 432,97 mi = 8,6% do ativo (R$ 5.049,0 mi); inclui CRI Cabreúva R$ 265,7 mi (IPCA+7,25%, mar/2036) e financiamento Bradesco do Biosquare R$ 195,3 mi a TR+9,50% | informe 11/2026, FNET 1410964; gerencial |
| LTV | financeiro de ~3,9% do ativo só no Bradesco; imóveis com ônus R$ 521,0 mi (cálculo do Mosaico) | FNET 1399896 |
| Indexador | contratos: IPCA 80,10% / IGP-M 19,90%; atípicos 45,76% | gerencial |
| Taxa | 1,11% a.a. sobre valor de mercado (sem performance) | gerencial |
| Receita por tipologia | 60,55% escritório / 39,45% logística | gerencial |
| Liquidez | R$ 7,15 mi/dia (nov); `premissas.json` traz 6,35 (outra janela) | gerencial |
| ROE/ações | não se aplica (FII) | — |

**Laudo validado pelo mercado:** em 21/12/2026 o HGRE11 comprou a Torre D do Rochaverá a R$ 19.655/m² (cap rate 8,2%, FNET 1418106); o laudo do KNRI11 para a Torre Crystal dá R$ 20.331/m² e para Ebony/Marble R$ 18.067/m² (cálculo do Mosaico). VP em linha com transação real.

## 3. Onde a base (`premissas.json`) está errada ou imprecisa
1. `rec` = 0,94 inclui R$ 0,03 de lucro de venda. **Valor certo: rec 0,905** (FNET 1399896, cálculo do Mosaico).
2. `naoRec` = 0,16 é **uso de reserva**, não receita não recorrente. **Valor certo: naoRec 0,035** (lucro de venda de nov) e reserva usada 0,16 em campo à parte.
3. Campo `cri`: "CRI de R$ 55 mi" está desatualizado. **Ativo: R$ 392,4 mi em CRI** (compromissada Bradesco R$ 53,5 mi + séries VERT; lastro não confirmado). **Passivo: R$ 265,7 mi de securitização** (CRI do Cabreúva) + R$ 195,3 mi de financiamento Bradesco. Afirmar "sem alavancagem relevante" é correto no sentido de LTV baixo (8,6% do passivo/ativo), mas há passivo de R$ 433 mi.
4. `liquidezMi` 6,35: o gerencial de nov traz 7,15 (média do mês). Diferença de janela; sem efeito na decisão.
5. `vp` 163,67, `vacancia` 1,73 e `pago` 1,10 estão **corretos**.
6. `cerrado` "11111110101": critério 11 (taxa) = 0 está certo (1,11% sobre valor de mercado).

## 4. Pares (para medir o preço)
| | KNRI11 | HGRE11 | HGLG11 | KFOF11 | HFOF11 |
|---|---|---|---|---|---|
| P/VP | 0,965 | 0,74 | 0,89 | 0,89 | 0,81 |
| Taxa | 1,11% s/ valor de mercado | não confirmada | 0,6% | 0,92% + 20% > IFIX | 0,60% + 20% > IFIX |
Fontes: FNET 1399896, 1413218, 1407805, 1399304, 1410969, 1415237, 1411177 e `conhecimento/fii-logistica.md`. IFIX a 0,86x o VP (FNET 1407805, nov/26). Fora do Brasil: REITs dos EUA a desconto mediano de 19,3% do NAV (mar/26) e os de escritório a 33,6% (S&P Global NAV Monitor, jan/26; fonte secundária). O KNRI11, com ~61% da receita em laje, a 3,5% de desconto, está **caro na régua global**.
**Ativo de fora melhor que o KNRI11?** Nenhum com fonte primária suficiente. HFOF11 (P/VP 0,81, recompra de cotas a 17–23% de desconto, FNET 1415237) é a melhor aposta tática para a queda dos juros, mas com taxa em cascata e crédito pesado; **só para ficar de olho, não entra no plano**.

## 5. Tese e recomendação
O KNRI11 é núcleo de qualidade (18 imóveis, +150 inquilinos, vacância física 1,73%, passivo baixo, gestão que realiza ganho: Athenas TIR ~16% a.a., Jundiaí ~11% a.a.). O ponto fraco é a **ponte**: paga 1,10 com recorrente de 0,905 e cobre o buraco com lucro de venda já realizado e uma reserva. O que fecha a conta é o aluguel da torre Biosquare (pré-locada por 120 meses; inquilino e valor **não confirmados** pelo fundo, só imprensa/SiiLA). Ordem de grandeza (cálculo do Mosaico, dado de imprensa): +R$ 0,11/cota/mês líquido de juros, o que levaria o recorrente a ~1,01. E o preço (0,965 do VP, depois de +8,1% em 3 pregões) já paga por essa tese.

**AGUARDAR KNRI11 PORQUE a cobertura recorrente é de 82% e o preço de 0,965 do VP não dá margem para essa lacuna; CHEGOU A HORA DE COMPRAR quando o P/VP cair a 0,92 (~R$ 150,60) com 1,10 mantido, ou quando o gerencial mostrar o aluguel do Biosquare e resultado ≥ 1,05/cota.** O que ainda segura a tese de longo prazo (o investidor com horizonte de 20 anos aceita 8,4% de rendimento sobre o preço, IPCA em 80% dos contratos).
- **Teto de exposição sugerido: 6% do patrimônio** (consenso do `premissas.json` é igual; sem divergência), subindo a 8% no gatilho de compra e caindo a 4% se a distribuição ficar abaixo de 1,00 sem data do Biosquare.
- **Preço até onde vale comprar:** R$ 150,60 (P/VP 0,92; yield de 1,10 × 12 = 8,76%; yield recorrente 7,2%). Entre R$ 150,60 e R$ 157,96 só como completar de aporte, nunca como prioridade. Acima de P/VP 1,00 (R$ 163,67), não aportar.
- **Risco:** temporário (ponte de distribuição, ciclo de lajes em SP com vacância de 15,00% no 3T26 e 391 mil m² de entregas em 2026; Renner ~21% do valor dos imóveis; Marisa com calote em 2023).

## 6. Não confirmado
- Inquilino e aluguel do Biosquare (Amazon e R$ 6,72 mi/mês só por imprensa/SiiLA) e data de início da receita.
- Fim da carência de juros do financiamento Bradesco; fim da RMG da Torre Crystal; saldo da reserva em R$/cota.
- Extraordinário de dez/26 e calendário da 2ª parcela do Athenas.
- Lastro das séries VERT e natureza dos R$ 106,7 mi de "outros valores a pagar".
- Motivo da alta de 8,1% entre 18 e 23/12/2026.
- Taxa do HGRE11; números atuais de RBRX11, BTHF11, GARE11 e TRXF11.

```json
{
  "especialista": "fii-hibridos",
  "codinome": "Mosaico",
  "data": "2026-12-26",
  "rodada": "comite-dia-25",
  "ativos": [
    {
      "ticker": "KNRI11",
      "preco": 157.96,
      "precoData": "2026-12-23",
      "vpInformeOficial": 163.67,
      "vpData": "2026-11-30",
      "pvp": 0.965,
      "rendimentoRecorrente": 0.905,
      "rendimentoPago": 1.10,
      "resultadoTotalNov": 0.94,
      "coberturaFFOPct": 82.3,
      "coberturaResultadoTotalPct": 85.5,
      "vacanciaFisicaPct": 1.73,
      "vacanciaFinanceiraPct": 4.52,
      "inadimplencia": "Joaquim Floriano 10,6%, Madison 5,1% da receita do imovel (3T26); galpoes 0%",
      "ltv": "passivo 8,6% do ativo (R$ 432,97 mi / R$ 5.049,0 mi); financiamento Bradesco R$ 195,3 mi TR+9,50%; CRI Cabreuva R$ 265,7 mi IPCA+7,25% mar/2036",
      "indexador": "contratos IPCA 80,10% / IGP-M 19,90%",
      "taxaAdmPctAa": 1.11,
      "dy12mPct": 8.49,
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoPct": 6,
      "precoMax": 150.60,
      "gatilho": "COMPRAR (teto 8%): P/VP <= 0,92 (~R$ 150,60) com 1,10 mantido, ou aluguel do Biosquare no gerencial com resultado >= 1,05/cota. Reduzir a 4%: distribuicao < 1,00 sem data do Biosquare, vacancia financeira de escritorios > 10%, passivo > 15% do ativo, inadimplencia da Renner. Acima de P/VP 1,00 nao aportar.",
      "correcoesBase": {
        "rec": {"base": 0.94, "certo": 0.905, "motivo": "inclui 0,03 de lucro de venda"},
        "naoRec": {"base": 0.16, "certo": 0.035, "motivo": "0,16 e uso de reserva, nao receita nao recorrente"},
        "cri": {"base": "CRI de R$ 55 mi", "certo": "ativo R$ 392,4 mi em CRI; passivo R$ 265,7 mi de securitizacao + R$ 195,3 mi financiamento Bradesco"},
        "liquidezMi": {"base": 6.35, "certo": 7.15, "motivo": "media de nov/26 no gerencial; diferenca de janela"}
      },
      "fontes": [
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1399896",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1410964",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1382704",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1418106",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1075294",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1126045",
        "https://www.kinea.com.br/fundos/fundo-imobiliario-kinea-renda-knri11/"
      ],
      "naoConfirmado": [
        "inquilino e aluguel do Biosquare e data de inicio da receita",
        "fim da carencia de juros do financiamento Bradesco",
        "fim da RMG da Torre Crystal",
        "saldo da reserva em R$/cota",
        "extraordinario de dez/26 e calendario da 2a parcela do Athenas",
        "lastro das series VERT e natureza dos R$ 106,7 mi de outros valores a pagar",
        "motivo da alta de 8,1% entre 18 e 23/12/2026"
      ]
    }
  ],
  "foraDaCarteira": [
    {"ticker": "HFOF11", "leitura": "P/VP 0,81, recompra de cotas a 17-23% de desconto; so para ficar de olho, nao substitui o KNRI11.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1415237"]},
    {"ticker": "KFOF11", "leitura": "P/VP 0,89, taxa maior que a do HFOF11; so referencia.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1399304"]}
  ]
}
```
## FIM DO PARECER
