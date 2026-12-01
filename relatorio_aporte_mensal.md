# Relatório de Aporte — Comitê de Instalação (01/12/2026)

> Primeiro comitê, feito na montagem do sistema. Os próximos saem automaticamente todo **dia 25 às 18:30**
> (ou na sexta anterior) pelo `varredura_noturna.ps1`.
> ⚠ Fundamentos (LPA, VPA, DPA, ROE, VP e rendimentos dos FIIs) são **estimativas do CIO** — o Comitê de 25/12 deve
> confirmá-los nos RIs e informes mensais antes de executar compras de ações/FIIs.

## 1. Resumo executivo
- Patrimônio consolidado: **R$ 4.713,68** (Brasil R$ 4.258,22 + offshore US$ 81,62 × 5,5803 = R$ 455,46).
- A carteira está **pesada em renda variável BR** (Ações 42,4% e FIIs 25,0%, as duas acima da banda) e **leve em Renda Fixa,
  Internacional e Bitcoin** (as três abaixo do mínimo).
- Regra de ouro: **não vender nada para rebalancear**. Todo aporte novo vai para RF, Internacional e Bitcoin até as bandas fecharem.
- Tesouro IPCA+ 2032 travado em **IPCA + 7,60%**: taxa real excepcional → manter até 2032 e priorizar mais IPCA+ longo.
- Pelos critérios conservadores (Ke 13–15%, g ≤ 4%, margem de 20%), só **BBAS3** passa no teste de compra — mas está
  bloqueada porque a classe Ações está acima da banda.

## 2. Bandas
| Classe | Valor | Atual | Meta | Banda | Situação |
|---|---|---|---|---|---|
| Ações BR | R$ 1.999,78 | 42,4% | 30% | 25–35% | 🔴 acima — aporte zero |
| Renda Fixa | R$ 726,98 | 15,4% | 25% | 20–30% | 🟡 abaixo — prioridade |
| Internacional | R$ 455,46 | 9,7% | 22% | 17–27% | 🟡 abaixo — prioridade |
| FIIs | R$ 1.180,17 | 25,0% | 20% | 16–24% | 🔴 acima — aporte zero |
| Bitcoin | R$ 73,17 | 1,6% | 3% | 2–4% | 🟡 abaixo — prioridade |
| Caixa + trânsito | R$ 278,12 | 5,9% | — | — | munição |

Maior setor: Bancos 10,6% (BBAS3 + ITSA4 + BBDC3) — abaixo do teto de 15%. Nenhum setor estourado.

## 3. Renda Fixa — decisão anticíclica
- Referência: IPCA+ 2032 da carteira travado a 7,60% real. Na faixa **≥ IPCA + 7,0%** da política, a regra é
  **100% do aporte de RF em IPCA+ 2035/2045**, nada em Selic.
- **Antes de comprar, confira a taxa do dia no Tesouro Direto**: se o IPCA+ 2045 ou 2035 estiver ≥ 7,0%, compre o de maior taxa
  (empate → o mais longo). Se tiver caído para 6,5–7,0%, ainda é IPCA+; abaixo de 5,5%, use Tesouro Selic.

## 4. Plano de aporte (R$ 1.000,00 novos + R$ 267,28 de caixa = R$ 1.267,28)
Distribuição proporcional ao que falta para cada classe abaixo do mínimo chegar à meta (patrimônio pós-aporte R$ 5.713,68):

| Classe | Falta para a meta | Aporte | Ordem sugerida |
|---|---|---|---|
| Renda Fixa | R$ 701,44 | **R$ 555,20** | Tesouro IPCA+ 2045 (ou 2035, o de maior taxa ≥ 7%) |
| Internacional | R$ 801,55 | **R$ 634,40** (≈ US$ 113,70) | VOO ≈ US$ 71,90 + SPHQ ≈ US$ 41,80 (equaliza os dois em ≈ US$ 97,70) |
| Bitcoin | R$ 98,24 | **R$ 77,70** | BTC |
| Ações / FIIs | — | R$ 0,00 | acima da banda |

Depois do aporte (aprox.): Ações 35,0% · RF 22,4% · Internacional 19,1% · FIIs 20,7% · BTC 2,6% · Caixa 0,2%.
Os R$ 10,84 em trânsito entram no próximo aporte quando forem creditados.

## 5. Valuation completo (DCF conservador, Bazin, Graham, Cerrado)
Ações: DCF FCFE 10 anos + perpetuidade, FCFE = LPA × (1 − g/ROE) (desconta capex e capital de giro), Ke 13–15%, g ≤ 4%.
FIIs: Gordon sobre o rendimento recorrente, Ke 13–14%, g 3,5–4%. Máx. compra = valor justo × 0,80.

| Ativo | Preço | Valor justo | Máx. compra | Bazin / DY rec. | Graham / P/VP | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,36 | 2,35 | 1,88 | 2,12 | 3,70 | -42,8% | 7,1/10 | MANTER |
| CMIG4 | 11,44 | 11,01 | 8,81 | 17,50 | 17,91 | -3,9% | 7,1/10 | MANTER |
| BBAS3 | 17,04 | 22,20 | 17,76 | 17,50 | 53,24 | 23,3% | 8,8/10 | COMPRAR* |
| WEGE3 | 50,11 | 19,24 | 15,39 | 14,67 | 14,20 | -160,5% | 8,2/10 | MANTER |
| ITSA4 | 14,28 | 13,61 | 10,89 | 15,00 | 16,05 | -4,9% | 9,4/10 | MANTER |
| ABEV3 | 16,01 | 8,15 | 6,52 | 14,17 | 11,42 | -96,4% | 8,2/10 | MANTER |
| BBDC3 | 14,49 | 16,12 | 12,89 | 15,83 | 28,58 | 10,1% | 7,6/10 | MANTER |
| VALE3 | 58,19 | 54,50 | 43,60 | 53,75 | 90,82 | -6,8% | 7,1/10 | MANTER |
| EGIE3 | 26,75 | 23,62 | 18,89 | 29,17 | 22,27 | -13,3% | 8,2/10 | MANTER |
| FLRY3 | 23,96 | 7,35 | 5,88 | 13,33 | 19,87 | -225,8% | 7,1/10 | MANTER |
| PSSA3 | 44,77 | 46,71 | 37,37 | 40,00 | 47,72 | 4,2% | 8,8/10 | MANTER |
| PETR4 | 42,04 | 44,60 | 35,68 | 52,50 | 69,47 | 5,7% | 5,3/10 | MANTER — OBSERVAÇÃO |
| BBSE3 | 37,22 | 36,87 | 29,50 | 56,67 | 20,78 | -0,9% | 8,2/10 | MANTER |
| SAPR4 | 6,86 | 6,66 | 5,32 | 6,67 | 14,58 | -3,1% | 7,1/10 | MANTER |
| ALUP4 | 11,10 | 8,48 | 6,79 | 6,67 | 15,33 | -30,9% | 6,5/10 | MANTER — OBSERVAÇÃO |
| RBVA11 | 8,06 | 9,36 | 7,49 | DY rec 11,2% | P/VP 0,78 | 13,9% | 9/13 | MANTER |
| KNRI11 | 152,32 | 130,74 | 104,59 | DY rec 7,9% | P/VP 0,95 | -16,5% | 13/13 | MANTER |
| HGLG11 | 145,50 | 141,44 | 113,15 | DY rec 8,4% | P/VP 0,93 | -2,9% | 11/13 | MANTER |
| JSRE11 | 59,95 | 56,78 | 45,42 | DY rec 9,6% | P/VP 0,68 | -5,6% | 10/13 | MANTER |
| HGRE11 | 114,21 | 85,17 | 68,13 | DY rec 7,6% | P/VP 0,82 | -34,1% | 10/13 | MANTER |
| LVBI11 | 102,43 | 110,93 | 88,75 | DY rec 9,4% | P/VP 0,91 | 7,7% | 12/13 | MANTER |
| BTLG11 | 99,38 | 102,61 | 82,09 | DY rec 8,9% | P/VP 0,98 | 3,2% | 12/13 | MANTER |
| PMLL11 | 98,26 | 96,99 | 77,60 | DY rec 10,0% | P/VP 0,91 | -1,3% | 12/13 | MANTER |
| HSLG11 | 76,21 | 82,37 | 65,89 | DY rec 10,4% | P/VP 0,79 | 7,5% | 8/13 | MANTER — OBSERVAÇÃO |
| HGBS11 | 17,74 | 17,74 | 14,19 | DY rec 10,1% | P/VP 0,84 | 0,0% | 12/13 | MANTER |
| ALZR11 | 9,95 | 11,37 | 9,10 | DY rec 9,9% | P/VP 0,92 | 12,5% | 12/13 | MANTER |

\* BBAS3 passa nos fundamentos (preço abaixo do Bazin e 23% abaixo do DCF), mas **não recebe aporte** enquanto Ações estiver acima de 35%.

Leitura didática:
- **Margem negativa** = o preço está acima do valor justo conservador. Não é ordem de venda — é sinal para não comprar mais.
- WEGE3, ABEV3 e FLRY3 aparecem muito caras porque Ke de 13–14% pune quem cresce devagar ou negocia a P/L alto. É proposital: com
  o Tesouro pagando 7,6% real sem risco, a ação precisa entregar bem mais.
- PETR4 e ALUP4 ficam em **observação** (nota < 7): PETR4 por interferência estatal e lucro cíclico; ALUP4 pela dívida alta e
  baixa liquidez da PN.
- HSLG11 em observação: vacância, alavancagem e rendimento parcialmente não recorrente (cobertura 94%).
- HGLG11, HGRE11, RBVA11, BTLG11 e JSRE11 pagam **mais do que geram de forma recorrente** (cobertura < 100%) — atenção a cortes.

## 6. Riscos do mês
- Concentração em Ações BR + FIIs (67% do patrimônio): risco Brasil elevado; o plano de aporte já ataca isso.
- Bancos em 10,6%: monitorar inadimplência agro (BBAS3) e execução do turnaround (BBDC3).
- Estatais (BBAS3, CMIG4, PETR4, BBSE3, SAPR4) somam R$ 798 (17%): risco político em ano pré-eleitoral.

## 7. Divergências de conciliação
- A soma linha a linha dos 11 FIIs dá R$ 1.180,17 (o total informado foi R$ 1.179,51; diferença de R$ 0,66). Com isso a conta Brasil soma
  R$ 4.258,22 vs. R$ 4.257,62 informados. Usamos os valores linha a linha.
