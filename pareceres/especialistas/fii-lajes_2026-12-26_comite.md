# Parecer do Comitê do dia 25 — Mirante (FIIs de Lajes Corporativas) — 26/12/2026

_Fase 1a. Cobertura: JSRE11 e HGRE11 (carteira); radar de lajes: PVBI11, BRCR11, RCRB11, TEPP11, VINO11 (só referência). "FNET n" = https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=n. "Cálculo do Mirante" = conta minha com número oficial, não é dado publicado. Preço-base: fechamento de 23/12/2026 (`premissas.json`). Memória completa: `conhecimento/fii-lajes.md`._

**Como esta revisão foi feita.** Os documentos oficiais (gerenciais de nov/26 e informes de 11/2026) foram lidos no meu primeiro estudo de hoje (26/12/2026) e não mudaram. Hoje procurei fato relevante novo dos dois fundos depois deles: **nada novo encontrado** (uma busca aberta só devolveu as compras de nov/26 já conhecidas). Isso não prova que não saiu nada nas últimas horas; o robô de resultados é quem pega documento novo. Não recalculei preço: usei o da base.

## 1. O que mudou desde a base (`premissas.json`)
| Campo | Base hoje | Valor certo | Fonte |
|---|---|---|---|
| HGRE11 `cri`: "financiamento NAO CONFIRMADO" | não confirmado | **confirmado:** Parcela Final de JMA/IPO/Pátio (~R$ 246 mi) vence em 31/08/2027 e corre a **IPCA + 8% a.a.** desde jan/27 | FNET 1397977 |
| HGRE11 obrigações a pagar | R$ 363 mi | R$ 362,6 mi (nov) **+ R$ 12,9 mi Módulo + R$ 86,4 mi Torre D = ~R$ 462 mi em 2027** (cálculo do Mirante) | FNET 1407805, 1418106 |
| HGRE11 `wault` | 4,5 | **4,3 anos** | FNET 1407805 |
| JSRE11 `wault` | 3,1 | **3,9 anos** | FNET 1418062 |
| JSRE11 `rec` | 0,51 (out/26; "nov não confirmado") | **0,53 em nov/26** (0,44 sem a subordinada do JSRI); distribuído 0,50 | FNET 1418062 |
| JSRE11 `cri` | "vacância consolidada de set/26" | nov/26: **2,9% física / 9,9% financeira** consolidada; 0,5% / 6,0% só carteira própria | FNET 1418062 |
| JSRE11 liquidez | R$ 4,35 mi/dia | R$ 3,70 mi/dia em nov | FNET 1418062 |
| HGRE11 liquidez | R$ 2,73 mi/dia | R$ 1,9 mi/dia em nov | FNET 1407805 |
| HGRE11 cotas | (não consta) | **14.413.638** cotas depois da 10ª emissão (o gerencial ainda usa 11.817.767 por ação) | FNET 1413218 |
| JSRE11 `porqueQual` | "cobertura >= 100%" | correto em nov (0,53 x 0,50), mas **sem a subordinada cai a 0,44 (88%)** | FNET 1418062 |

## 2. Números por ativo (carteira)

| Indicador | JSRE11 | HGRE11 |
|---|---|---|
| Preço (23/12/2026, base do Comitê) | R$ 59,27 | R$ 110,89 |
| VP/cota (informe 11/2026) | R$ 101,45 (FNET 1413619) | R$ 149,89 (FNET 1413218) |
| P/VP | **0,58** | **0,74** |
| Rendimento recorrente (nov/26) | R$ 0,53 (0,44 sem a subordinada) | R$ 0,88 com IPTU extraordinário de 0,03 → **0,85** |
| Distribuição mensal | R$ 0,50 (desde ago/26) | R$ 0,85 (guidance 2S26) |
| DY sobre o preço (12 x distribuição) | 10,1% a.a. | 9,2% a.a. |
| Cobertura do resultado | 106% (0,53/0,50); **88%** sem a subordinada | 100% (0,85/0,85); **sem RMG do IPO (~0,08) cai a ~91%** |
| Reserva | R$ 0,76/cota | R$ 3,04/cota |
| Vacância física / financeira | 2,9% / 9,9% (consolidada) | 7,9% / 5,5% |
| WALE | 3,9 anos | 4,3 anos |
| LTV / dívida | zero direta. Indireta: JSRI com 80% de cota sênior à frente da subordinada e R$ 312 mi a pagar em jan/27 | CRI R$ 33,3 mi (1,3%) + **~R$ 462 mi de parcelas de compra** (cálculo do Mirante), ~R$ 246 mi a IPCA + 8% |
| Indexador | IPCA 75% / IGP-M 21% / INPC 4% (receita) | IPCA 64% / IGP-M 36% |
| Maior inquilino | **não confirmado** (gráfico ilegível) | Totvs 17% (era 24%), Vivo 16%, Befly 10% |
| Taxa | 1% a.a. s/ valor de mercado + performance 20% acima de 6% a.a. + IGP-M | 1% a.a. s/ valor de mercado |
| ROE/LPA/DPA por ação | não se aplica (FII) | não se aplica (FII) |

Fontes: FNET 1418062, 1413619, 1245997 (JSRE11); FNET 1407805, 1413218, 1413984, 1397977, 1418106 (HGRE11).

**Mercado (3T26), para o Comitê enxergar o fundo do ciclo:** Faria Lima vacância 6% e aluguel pedido R$ 355/m² (era R$ 270); Pinheiros 16% → 6%; Paulista 6% (Buildings, 15/10/2026). Newmark: vacância SP alto padrão 14,8%, absorção de 284 mil m² no ano. O ganho de aluguel está no prédio A+; prédio A comum não sobe (RealtyCorp). IFIX Office a P/VP 0,75; NTN-B 5 anos 7,49% (Patria, FNET 1409267).

## 3. Recomendações convictas

**CHEGOU A HORA DE COMPRAR JSRE11 PORQUE:**
1. A bolsa paga ~R$ 8.600/m² pela carteira própria AAA/AA (cálculo do Mirante), contra R$ 18.672/m² no laudo e R$ 19.655/m² que o HGRE pagou pela Rochaverá Torre D, vizinha, em 21/12/2026 (FNET 1418106).
2. Sem dívida direta, renda coberta (0,53 x 0,50), reserva de R$ 0,76/cota e 2,9% de vacância física.
3. As revisionais saem com ganho forte: +17% (ISCP) e +76% (Arthrex) no Ed. Paulista, e ~40 mil m² em revisão, mais da metade em estágio avançado (FNET 1418062).

- **Teto de exposição sugerido: 4% da carteira** (risco temporário). Não subo além disso porque a cota subordinada do JSRI é posição alavancada e a renda dela deve cair de R$ 0,13 (dez/26) para R$ 0,06 (jun/27) após o pagamento de R$ 312 mi em jan/27 (projeção do gestor, FNET 1245997, slide 14).
- **Preço até onde vale comprar: R$ 66,00** (P/VP 0,65). Critério: a distribuição de R$ 0,50 (R$ 6,00 por ano) rende 9,1% a esse preço, cerca de 1,6 p.p. acima da NTN-B de 5 anos (7,49%); mesmo sem a subordinada (0,44) o rendimento fica em 8,0%. Acima disso o desconto deixa de pagar o risco da subordinada. Critério do Mirante, não é fórmula do motor.
- **Sobe para 5%:** revisionais assinadas acima de 20 mil m² com reajuste médio de dois dígitos e WT Morumbi abaixo de 10% vago.
- **Cai para 2–3%:** distribuição abaixo de R$ 0,48 depois de jan/27, baixa de laudo acima de 10% ou subordinada zerada por dois meses.

**AGUARDAR HGRE11 PORQUE:**
1. O desconto (P/VP 0,74) e a gestora são reais, mas o fundo comprou ~R$ 1,08 bi e a 10ª emissão captou só R$ 431,2 mi dos ~R$ 700 mi ofertados (FNET 1413984). Ficam **~R$ 462 mi a pagar em 2027 sem fonte divulgada**; ~R$ 246 mi correm a IPCA + 8% (~12,8% nominal) para comprar imóvel a cap de ~8%: carrego negativo até quitar (FNET 1397977).
2. A distribuição de dez em diante carrega ~R$ 0,08/cota de RMG do IPO, que está 100% vago (a RMG acaba em nov/27).
3. A AGE de consolidação de 6 fundos (PVBI, RBRP, RBRK, TOPP, BLMO, PATC) pode trazer vacância (PVBI 19,6% física) e muda a natureza do ativo. Termos não divulgados.

- **Teto de exposição sugerido: 3%** (a base tem 4%; peço 1 p.p. a menos). Risco temporário, **não é Quarentena**: imóvel bom, dívida financeira de 1,3% e reserva de R$ 3,04/cota.
- **Preço até onde vale comprar: R$ 100,00** (P/VP 0,67; DY de 10,2% sobre R$ 0,85). Hoje (R$ 110,89) está acima; é o preço que paga o risco de funding. Critério do Mirante.
- **Volta a 4–5% e COMPRAR:** funding de 2027 anunciado sem emissão abaixo do VP nem dívida cara, guidance do 1S27 ≥ R$ 0,85 com o IPO locado e consolidação pelo VP sem taxa maior.
- **Cai para 2%:** emissão abaixo de ~0,85 do VP para pagar parcelas, guidance abaixo de R$ 0,78 ou dívida nova acima de 15% do ativo.

**Soma no setor Lajes Corporativas:** 7% (teto setorial 15%, que é do motor e não meu).

## 4. Pares e ativo de fora melhor (só para ficar de olho; não entra no plano)
- **BRCR11:** P/VP 0,55, FFO 0,46 > 0,41 pago, LTV 12,2%, vacância física 9,5%, revisional recorde de R$ 160/m² na Chucri Zaidan (FNET 1403907). Mais barato que o HGRE11 e com renda mais limpa; falta ler a reorganização aprovada (FNET 1400045). **É a dica mais forte de fora.**
- **PVBI11:** AAA na Faria Lima, sem dívida, P/VP 0,65, venda do Vera Cruz II a ~R$ 48 mil/m² (FNET 1420699). Vacância de 19,6% e renda de 0,37. Entra no HGRE11 se a AGE aprovar.
- **RCRB11** (paga 1,30 acima do FFO de 1,06; liquidez R$ 0,70 mi/dia), **TEPP11** (vacância indo a 15,58%, passivo/ativo 29,5%) e **VINO11** (securitização de 49% do PL): não são melhores que os nossos.
- **Mundo:** BXP (EUA, 3T26) 89,4% de ocupação, quarta alta seguida (8-K, 27/10/2026). SP prime está mais ocupada; o desconto dos FIIs vem do juro, não do imóvel.

## 5. Observações para o Comitê (o que a base não captura)
- **Cerrado FII, critério 12 ("sem alavancagem relevante"):** peço reavaliar nos dois. JSRE11: a subordinada do JSRI é alavancagem embutida. HGRE11: ~R$ 462 mi de parcelas ≈ 18% do ativo (cálculo do Mirante, ~R$ 462 mi ÷ R$ 2.586 mi). Observação, nunca trava.
- **Calendário que muda o plano:** jan/27 é o mês do JSRE11 (pagamento de R$ 312 mi, revisionais, laudo até 31/01) e da AGE do PVBI. Quem aportar em JSRE11 agora compra antes dessa informação; por isso teto 4% e não mais.
- **Para o motor:** `tetoExposicaoPct` 4 (JSRE11) e 3 (HGRE11). Os dois já têm posição pequena (2 e 1 cota), longe do teto de 10% por ativo.

## 6. O que NÃO foi confirmado
- Prioridade da cota sênior do JSRI e quando acaba a RMG do JSRI.
- Maior inquilino do JSRE11 em % da receita.
- Fonte de pagamento dos ~R$ 462 mi do HGRE11 em 2027 e se o IPCA + 8% passa pelo resultado.
- Guidance do HGRE11 para o 1S27 e termos/data da AGE de consolidação.
- Base exata do laudo do Vera Cruz II (PVBI); detalhes da reorganização do BRCR11; WALE de BRCR11 e RCRB11.
- Volume de entregas de escritórios em SP em 2027–2029 (Newmark diz só "poucas").
- Documentos protocolados depois do meu estudo de hoje (não reabri o FNET nesta rodada).

```json
{
  "especialista": "fii-lajes",
  "codinome": "Mirante",
  "data": "2026-12-26",
  "rodada": "comite-dia-25",
  "ativos": [
    {
      "ticker": "JSRE11",
      "recomendacao": "COMPRAR",
      "risco": "temporario",
      "tetoPct": 4,
      "precoMax": 66.00,
      "criterioPrecoMax": "distribuicao 0,50 x 12 rende 9,1% a 66,00, ~1,6 p.p. acima da NTN-B 5 anos (7,49%); sem a subordinada (0,44) rende 8,0%. Criterio do Mirante.",
      "preco": 59.27,
      "precoData": "2026-12-23",
      "vp": 101.45,
      "pvp": 0.58,
      "rendimentoRecorrente": 0.53,
      "rendimentoSemSubordinada": 0.44,
      "distribuicao": 0.50,
      "coberturaFFO": "106% (0,53/0,50); 88% sem a subordinada do JSRI",
      "vacanciaFisica": 2.9,
      "vacanciaFinanceira": 9.9,
      "ltv": "zero direta; indireta via JSRI (sênior 80% à frente + R$ 312 mi a pagar em jan/27)",
      "indexador": "IPCA 75% / IGP-M 21% / INPC 4%",
      "wault": 3.9,
      "reservaCota": 0.76,
      "liquidezMiDia": 3.70,
      "correcoesNaBase": [
        "wault 3,1 -> 3,9",
        "rec 0,51 (out/26) -> 0,53 (nov/26; 0,44 sem a subordinada)",
        "vacancia 2,9% e financeira 9,9% em nov/26 (base citava set/26)",
        "liquidezMi 4,35 -> 3,70"
      ],
      "gatilho": "5%: revisionais assinadas > 20 mil m2 com reajuste de dois digitos e WT Morumbi < 10% vago. 2-3%: distribuicao < 0,48 apos jan/27, baixa de laudo > 10% ou subordinada zerada por 2 meses.",
      "fontes": [
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1418062",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1413619",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1245997",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1418106"
      ],
      "naoConfirmado": [
        "prioridade da cota senior do JSRI e fim da RMG do JSRI",
        "maior inquilino em % da receita"
      ]
    },
    {
      "ticker": "HGRE11",
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoPct": 3,
      "precoMax": 100.00,
      "criterioPrecoMax": "distribuicao 0,85 x 12 rende 10,2% a 100,00 (P/VP 0,67): paga o risco de funding de 2027. Criterio do Mirante.",
      "preco": 110.89,
      "precoData": "2026-12-23",
      "vp": 149.89,
      "pvp": 0.74,
      "rendimentoRecorrente": 0.85,
      "rendimentoNov26ComIPTUExtraordinario": 0.88,
      "distribuicao": 0.85,
      "coberturaFFO": "100% (0,85/0,85); ~91% sem a RMG do IPO (~0,08)",
      "vacanciaFisica": 7.9,
      "vacanciaFinanceira": 5.5,
      "ltv": "CRI R$ 33,3 mi (1,3%) + ~R$ 462 mi de parcelas de compra em 2027 (~18% do ativo, calculo do Mirante); ~R$ 246 mi a IPCA + 8% ate 31/08/2027",
      "indexador": "IPCA 64% / IGP-M 36%",
      "wault": 4.3,
      "reservaCota": 3.04,
      "liquidezMiDia": 1.9,
      "cotas": 14413638,
      "correcoesNaBase": [
        "financiamento NAO CONFIRMADO -> confirmado: Parcela Final a IPCA + 8% a.a. em 31/08/2027",
        "obrigacoes a pagar R$ 363 mi -> ~R$ 462 mi em 2027 (com Modulo e Torre D)",
        "wault 4,5 -> 4,3",
        "liquidezMi 2,73 -> 1,9",
        "tetoExposicaoPct 4 -> 3"
      ],
      "gatilho": "4-5% e COMPRAR: funding de 2027 sem emissao abaixo do VP nem divida cara + guidance 1S27 >= 0,85 com IPO locado + consolidacao pelo VP sem taxa maior. 2%: emissao < 0,85x VP, guidance < 0,78 ou divida nova > 15% do ativo.",
      "fontes": [
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1407805",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1413218",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1413984",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1397977",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1418106"
      ],
      "naoConfirmado": [
        "fonte de pagamento dos ~R$ 462 mi de 2027 e tratamento contabil do IPCA + 8%",
        "guidance 1S27 e termos/data da AGE de consolidacao"
      ]
    }
  ],
  "foraDaCarteira": [
    { "ticker": "BRCR11", "leitura": "P/VP 0,55, FFO 0,46 > 0,41, LTV 12,2%, revisional recorde R$ 160/m2; ficar de olho ate ler a reorganizacao.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1403907", "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1400045"] },
    { "ticker": "PVBI11", "leitura": "AAA Faria Lima, sem divida, P/VP 0,65, vacancia 19,6%; vira HGRE11 se a AGE aprovar.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1416371", "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1420699"] }
  ],
  "naoConfirmado": [
    "prioridade da cota senior do JSRI e fim da RMG do JSRI",
    "maior inquilino do JSRE11 em % da receita",
    "fonte de pagamento dos ~R$ 462 mi do HGRE11 em 2027",
    "guidance 1S27 e termos da AGE de consolidacao do HGRE11",
    "documentos protocolados depois do estudo de 26/12/2026 (FNET nao reaberto nesta rodada)"
  ]
}
```
## FIM DO PARECER
