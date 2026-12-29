# Simulação antes × depois — motor de aporte por oportunidade (Prumo, Fase 5, 29/12/2026)

Base: `carteira_dados.json` (versão 2026-12-29T09:48:09-03:00, dataBase 2026-12-26), dólar 5,65. Dado de oportunidade: `oportunidade.json` (2026-12-29T13:20:52.169Z), com `oportunidade_ajustes.json` (lucro recorrente oficial de EGIE3, PSSA3 e BBDC3, só de 9 meses: não dispara jacaré; e cobertura RECORRENTE oficial dos FIIs).
**Antes** = `motor_aporte.js` do commit atual (HEAD): meta da classe + peso por qualidade, sem oportunidade. **Depois** = motor novo da Fase 5. Mesma base, mesmo aporte, caixa liberado igual. Gerado por `node simulacao_oportunidade.js`.

## Regra aplicada (resumo, já com as correções do 06 e do Esquadro, Fases 3 a 5)
1. **Piso:** classe que ficaria abaixo do mínimo da banda recebe primeiro o que falta.
2. **Meta:** o resto completa as metas.
3. **Oportunidade:** classe com ativo em oportunidade pode passar da meta até o **máximo da banda**; o peso do ativo é multiplicado por `1 + 3 × força`.
   - **Desconto de ação:** preço ≤ 95% do preço-teto do Comitê (força = desconto ÷ 30%, máx. 1).
   - **Desconto de FII (mais duro):** P/VP ≤ 0,90 **e** cobertura **recorrente oficial** do rendimento ≥ 90% (bloco `fiis` de `oportunidade_ajustes.json`, com fonte e página; o campo `cobertura` do `carteira_dados.json` mede o resultado total e **não conta**; estimativa própria ou piso de guidance também não) (força × (cobertura − 80) ÷ 20, máx. 1). P/VP < 0,75 limita a força a 0,50 (pode ser risco, não desconto); `consenso.risco` = alto limita a 0,30. Sem cobertura recorrente oficial gravada ou abaixo de 90% = sem oportunidade.
   - **Boca de jacaré (só ações), mais dura:** lucro **recorrente** +10% ou mais, **na janela de 12 meses contra 12 meses (4 trimestres × 4; ajuste de 9M26 × 9M25 não dispara, só veta se o recorrente parcial não mostra alta)**, e cotação 12 meses −10% ou menos (ajustada por proventos também negativa). Com EBIT: o EBIT precisa subir pelo menos metade do que sobe o lucro (nunca negativo). Sem EBIT (banco/seguradora): só com lucro recorrente oficial gravado. Com diluição: lucro **por ação**. O lucro do último trimestre não pode ser negativo. Força = (lucro − cotação) ÷ 60%, vezes o fator oficial de penalidade (ex.: crédito do banco piorando).
   - **Combinação:** força final = **maior** entre desconto e jacaré **+ 25% da menor** (máx. 1). Hoje nenhum ativo tem as duas ao mesmo tempo (BBDC3 tinha 0,42 na Fase 3 = 0,35 + 25% × 0,27; sem a janela de 12 meses o jacaré saiu e ficou só o desconto, 0,35).
   - **Gradual:** o ativo em oportunidade sobe no máximo **2/3 do espaço até o teto** por aporte (o terço final fica para o aporte seguinte), nunca abaixo do que compraria sem oportunidade. Motivo do 2/3: duas ou três rodadas para chegar ao teto, sem concentrar uma ação de 5 papéis em 100% do teto de uma vez, e sem tirar o que o motor antigo já compraria.
4. **Rótulo honesto:** a compra só leva "oportunidade" se subiu contra o mesmo plano sem oportunidade; se ficou igual ou caiu, leva "completar a meta".
5. **Não mudam:** Quarentena = R$ 0,00, Papel com P/VP > 1,00, pesos fixos 20/12/68 (cota inteira), SPHQ/VOO sem aporte, teto por ativo/setor, Papel ≤ 40%, última gota, modo estrito, base pós-aporte.

## Oportunidades encontradas hoje (dado oficial já gravado)
| Ativo | Força | Por quê |
|---|---|---|
| BBDC3 | 0,35 | desconto de 10,6% sobre o preco-teto do Comite |
| HGCR11 | 0,27 | P/VP 0,90 (desconto de 10,0% sobre o valor patrimonial); cobertura de 96% do rendimento (forca x 0,80) |

**Não entram (descartadas pela regra nova):**
- BBAS3: risco alto no consenso do Comite: sem oportunidade ate o Comite decidir (so completa a meta)
- BBDC3: boca de jacare sem EBIT e sem lucro recorrente oficial de 12 meses gravado (oportunidade_ajustes.json) [ajuste oficial de 9M26 x 9M25 (9 meses) nao cobre 12 meses contra 12 meses: nao vale como boca de jacare]: sem dado, sem oportunidade
- EGIE3: lucro da CVM +29,7%, mas o recorrente oficial de 9M26 x 9M25 mostra so -2,7%: a alta nao se confirma (janela de 12 meses completa ainda nao existe)
- PSSA3: lucro da CVM +14,9%, mas o recorrente oficial de 9M26 x 9M25 mostra so 0,6%: a alta nao se confirma (janela de 12 meses completa ainda nao existe)
- PETR4: risco alto no consenso do Comite: sem oportunidade ate o Comite decidir (so completa a meta)
- RBVA11: risco alto no consenso do Comite: sem oportunidade ate o Comite decidir (so completa a meta)
- HGLG11: P/VP 0,89 mas o resultado recorrente cobre so 88% do rendimento (minimo 90%): desconto pode ser armadilha
- JSRE11: FII sem cobertura RECORRENTE oficial gravada (o relatorio gerencial nao separa recorrente de nao recorrente (multa da NCR e ganho no resultado de fev/26): cobertura real nao divulgada): sem dado, sem oportunidade
- HGRE11: P/VP 0,74 mas o resultado recorrente cobre so 89% do rendimento (minimo 90%): desconto pode ser armadilha
- PMLL11: P/VP 0,82 mas o resultado recorrente cobre so 86% do rendimento (minimo 90%): desconto pode ser armadilha
- HSLG11: risco alto no consenso do Comite: sem oportunidade ate o Comite decidir (so completa a meta)
- HGBS11: P/VP 0,87 mas o resultado recorrente cobre so 84% do rendimento (minimo 90%): desconto pode ser armadilha
- XPML11: FII sem cobertura RECORRENTE oficial gravada (o recorrente de R$ 0,74 e piso de guidance, nao numero divulgado; a estimativa do Vitrine (R$ 0,65 a 0,70) tambem nao e oficial: sem numero oficial, sem oportunidade): sem dado, sem oportunidade
- EGIE3 (falso sinal da Fase 2): CVM 29,7% (ganho único do UBP); recorrente oficial 9M +3,8% (por ação −2,7%) só veta; EBIT sobe só 2,3%; sem sinal.
- PSSA3: recorrente oficial 9M +0,6% e último trimestre −14,3% só veta; sem sinal.
- BBDC3: recorrente 9M26 × 9M25 = +15,6%, mas o 4T25 e o 4T24 recorrentes não estão nos relatórios lidos: **sem 12 meses completos, sem boca de jacaré**; fica só o desconto sobre o preço-teto (força 0,35).
- Falsos sinais barrados desde a Fase 2: BBAS3 (lucro −14,1%), SAPR4 (−76,0%), KLBN4 (−96,0%), VALE3 (−92,8%); CMIG4 (lucro +37,2% mas cotação só −2,9%).

> **De onde sai o dinheiro da oportunidade (uma frase para o dono):** do que sobra de espaço nas classes que ficam abaixo da meta, mas dentro da banda (Renda Fixa, Bitcoin e Internacional): elas recebem um pouco menos que a meta cheia e o que foi poupado vai para FIIs/ações com oportunidade, sem passar do máximo da banda.

---

## Aporte de R$ 50.000,00

Patrimônio pós-aporte R$ 55.697,55 · verba investível R$ 50.010,84 (aporte + caixa/trânsito liberado) · distribuído antes R$ 50.010,84 / depois R$ 50.010,84 · sobra antes R$ 0,00 / depois R$ 0,00.

### Por classe (pós-aporte)

| Classe | Meta | Banda | Hoje | Antes | Depois | Aporte antes | Aporte depois |
|---|---|---|---|---|---|---|---|
| Ações BR | 35% | 30–40% | 40,02% | 35,03% | **35,04%** | R$ 17.232,99 | R$ 17.236,26 |
| Renda Fixa | 15% | 10–20% | 12,91% | 15,00% | **15,00%** | R$ 7.622,00 | R$ 7.620,78 |
| Internacional | 25% | 20–30% | 23,23% | 24,93% | **24,93%** | R$ 12.559,24 | R$ 12.559,24 |
| FIIs | 22% | 17–27% | 20,84% | 22,04% | **22,03%** | R$ 11.085,45 | R$ 11.083,41 |
| Bitcoin | 3% | 2–4% | 2,80% | 3,00% | **3,00%** | R$ 1.511,16 | R$ 1.511,15 |

### Por ativo

| Ativo | Classe | Nível | Antes | Depois | Δ | Motivo (depois) |
|---|---|---|---|---|---|---|
| HGCR11 | FIIs | 1 | R$ 1.155,31 | R$ 1.777,40 | +622,09 | oportunidade: P/VP 0,90 (desconto de 10,0% sobre o valor patrimonial); cobertura de 96% do rendimento (forca x 0,80); passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| BBDC3 | Ações BR | 1 | R$ 967,18 | R$ 1.254,72 | +287,54 | oportunidade: desconto de 10,6% sobre o preco-teto do Comite; passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| KNSC11 | FIIs | 1 | R$ 902,01 | R$ 682,83 | −219,18 | completar a meta |
| CDII11 | FIIs | 1 | R$ 633,71 | R$ 452,65 | −181,06 | completar a meta |
| JURO11 | FIIs | 1 | R$ 373,20 | R$ 279,90 | −93,30 | completar a meta |
| IFRI11 | FIIs | 1 | R$ 171,00 | R$ 85,50 | −85,50 | completar a meta |
| ABEV3 | Ações BR | 2 | R$ 2.023,65 | R$ 1.963,69 | −59,96 | completar a meta |
| PSSA3 | Ações BR | 2 | R$ 1.535,58 | R$ 1.495,17 | −40,41 | completar a meta |
| ITSA4 | Ações BR | 2 | R$ 3.820,36 | R$ 3.781,90 | −38,46 | completar a meta |
| BBSE3 | Ações BR | 2 | R$ 1.921,78 | R$ 1.885,52 | −36,26 | completar a meta |
| ALZR11 | FIIs | 1 | R$ 738,75 | R$ 709,20 | −29,55 | completar a meta |
| EGIE3 | Ações BR | 2 | R$ 1.466,64 | R$ 1.440,45 | −26,19 | completar a meta |
| FLRY3 | Ações BR | 2 | R$ 634,23 | R$ 612,36 | −21,87 | completar a meta |
| SAPR4 | Ações BR | 2 | R$ 688,80 | R$ 669,12 | −19,68 | completar a meta |
| RBVA11 | FIIs | 1 | R$ 147,63 | R$ 132,09 | −15,54 | completar a meta |
| BBAS3 | Ações BR | 2 | R$ 101,08 | R$ 86,64 | −14,44 | completar a meta |
| CMIG4 | Ações BR | 2 | R$ 663,07 | R$ 652,20 | −10,87 | completar a meta |
| ALUP4 | Ações BR | 2 | R$ 430,91 | R$ 420,40 | −10,51 | completar a meta |
| KLBN4 | Ações BR | 2 | R$ 224,80 | R$ 219,18 | −5,62 | completar a meta |
| Tesouro IPCA+ 2032 | Renda Fixa | 1 | R$ 7.622,00 | R$ 7.620,78 | −1,22 | completar a meta |
| BTC | Bitcoin | 1 | R$ 1.511,16 | R$ 1.511,15 | −0,01 | completar a meta |
| MUND11 | Internacional | 1 | R$ 8.530,46 | R$ 8.530,46 | +0,00 | completar a meta |
| GPUS11 | Internacional | 1 | R$ 2.525,00 | R$ 2.525,00 | +0,00 | completar a meta |
| WEGE3 | Ações BR | 2 | R$ 1.930,69 | R$ 1.930,69 | +0,00 | completar a meta |
| GOLD11 | Internacional | 1 | R$ 1.503,78 | R$ 1.503,78 | +0,00 | completar a meta |
| BTLG11 | FIIs | 1 | R$ 1.176,00 | R$ 1.176,00 | +0,00 | completar a meta |
| HGLG11 | FIIs | 1 | R$ 1.041,04 | R$ 1.041,04 | +0,00 | completar a meta |
| XPML11 | FIIs | 1 | R$ 910,30 | R$ 910,30 | +0,00 | completar a meta |
| KNRI11 | FIIs | 1 | R$ 789,80 | R$ 789,80 | +0,00 | completar a meta |
| JSRE11 | FIIs | 1 | R$ 711,24 | R$ 711,24 | +0,00 | completar a meta |
| HGRE11 | FIIs | 1 | R$ 665,34 | R$ 665,34 | +0,00 | completar a meta |
| VALE3 | Ações BR | 2 | R$ 495,90 | R$ 495,90 | +0,00 | completar a meta |
| PMLL11 | FIIs | 1 | R$ 493,00 | R$ 493,00 | +0,00 | completar a meta |
| HGRU11 | FIIs | 1 | R$ 472,76 | R$ 472,76 | +0,00 | completar a meta |
| HGBS11 | FIIs | 1 | R$ 357,40 | R$ 357,40 | +0,00 | completar a meta |
| PETR4 | Ações BR | 2 | R$ 328,32 | R$ 328,32 | +0,00 | completar a meta |
| AFHI11 | FIIs | 1 | R$ 186,98 | R$ 186,98 | +0,00 | completar a meta |
| HSLG11 | FIIs | 1 | R$ 159,98 | R$ 159,98 | +0,00 | completar a meta |

### Auditoria (depois)

- Maior ativo: ITSA4 6,93% · maior setor: Bancos 9,97%
- Violações de teto por compra do motor: ativo nenhuma; setor nenhuma
- Classes acima do máximo da banda: nenhuma; acima da meta: nenhuma
- Papel dentro dos FIIs: R$ 3.465,26 de R$ 12.270,96 = **28,24%** (limite 40%) ✅
- Compras em Nível 0: nenhuma; ativos em Nível 0 no plano: KNCR11; Nível 1: 28; Nível 2: 14; sem aporte (decisão do dono): VEA, IXC, IAU, XLP, VWO, SPHQ, VOO
- ETFs (divisão fixa 20/12/68, cota inteira da B3: cada ETF fica a menos de uma cota do maior ETF do grupo (R$ 126.25) da fatia fixa do dono (GPUS11 20% / GOLD11 12% / MUND11 68%); na ultima gota, cota extra so se a fatia ficar a no maximo meia cota acima do alvo):
  - GPUS11: R$ 2.525,00 = 20,10% (alvo 20,00%), diferença +13,15, cota R$ 126,25 ✅
  - GOLD11: R$ 1.503,78 = 11,97% (alvo 12,00%), diferença −3,33, cota R$ 21,18 ✅
  - MUND11: R$ 8.530,46 = 67,92% (alvo 68,00%), diferença −9,82, cota R$ 104,03 ✅
- Compras que **subiram** por oportunidade: BBDC3 +287,54, HGCR11 +622,09; com oportunidade mas sem aumento (rótulo "completar a meta"): nenhuma
- Sobra: R$ -0,00
---

## Aporte de R$ 5.000,00

Patrimônio pós-aporte R$ 10.697,55 · verba investível R$ 5.010,84 (aporte + caixa/trânsito liberado) · distribuído antes R$ 5.010,84 / depois R$ 5.010,84 · sobra antes R$ 0,00 / depois R$ 0,00.

### Por classe (pós-aporte)

| Classe | Meta | Banda | Hoje | Antes | Depois | Aporte antes | Aporte depois |
|---|---|---|---|---|---|---|---|
| Ações BR | 35% | 30–40% | 40,02% | 34,95% | **35,06%** | R$ 1.458,01 | R$ 1.470,00 |
| Renda Fixa | 15% | 10–20% | 12,91% | 15,04% | **15,04%** | R$ 873,90 | R$ 873,48 |
| Internacional | 25% | 20–30% | 23,23% | 25,07% | **24,87%** | R$ 1.358,21 | R$ 1.337,03 |
| FIIs | 22% | 17–27% | 20,84% | 21,94% | **22,03%** | R$ 1.159,57 | R$ 1.169,18 |
| Bitcoin | 3% | 2–4% | 2,80% | 3,00% | **3,00%** | R$ 161,15 | R$ 161,15 |

### Por ativo

| Ativo | Classe | Nível | Antes | Depois | Δ | Motivo (depois) |
|---|---|---|---|---|---|---|
| BBDC3 | Ações BR | 1 | R$ 78,42 | R$ 196,05 | +117,63 | oportunidade: desconto de 10,6% sobre o preco-teto do Comite; passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| CDII11 | FIIs | 1 | R$ 90,53 | R$ 0,00 | −90,53 | sem compra no plano novo (cota inteira não coube ou meta já atendida) |
| HGCR11 | FIIs | 1 | R$ 88,87 | R$ 177,74 | +88,87 | oportunidade: P/VP 0,90 (desconto de 10,0% sobre o valor patrimonial); cobertura de 96% do rendimento (forca x 0,80) |
| WEGE3 | Ações BR | 2 | R$ 188,36 | R$ 141,27 | −47,09 | completar a meta |
| ITSA4 | Ações BR | 2 | R$ 333,32 | R$ 307,68 | −25,64 | completar a meta |
| FLRY3 | Ações BR | 2 | R$ 65,61 | R$ 43,74 | −21,87 | completar a meta |
| GOLD11 | Internacional | 1 | R$ 169,44 | R$ 148,26 | −21,18 | completar a meta |
| ALZR11 | FIIs | 1 | R$ 78,80 | R$ 98,50 | +19,70 | completar a meta |
| ABEV3 | Ações BR | 2 | R$ 164,89 | R$ 149,90 | −14,99 | completar a meta |
| ALUP4 | Ações BR | 2 | R$ 31,53 | R$ 42,04 | +10,51 | completar a meta |
| KNSC11 | FIIs | 1 | R$ 101,16 | R$ 92,73 | −8,43 | completar a meta |
| SAPR4 | Ações BR | 2 | R$ 59,04 | R$ 52,48 | −6,56 | completar a meta |
| Tesouro IPCA+ 2032 | Renda Fixa | 1 | R$ 873,90 | R$ 873,48 | −0,42 | completar a meta |
| MUND11 | Internacional | 1 | R$ 936,27 | R$ 936,27 | +0,00 | completar a meta |
| GPUS11 | Internacional | 1 | R$ 252,50 | R$ 252,50 | +0,00 | completar a meta |
| BTC | Bitcoin | 1 | R$ 161,15 | R$ 161,15 | +0,00 | completar a meta |
| KNRI11 | FIIs | 1 | R$ 157,96 | R$ 157,96 | +0,00 | completar a meta |
| HGLG11 | FIIs | 1 | R$ 148,72 | R$ 148,72 | +0,00 | completar a meta |
| BBSE3 | Ações BR | 2 | R$ 145,04 | R$ 145,04 | +0,00 | completar a meta |
| EGIE3 | Ações BR | 2 | R$ 130,95 | R$ 130,95 | +0,00 | completar a meta |
| PSSA3 | Ações BR | 2 | R$ 121,23 | R$ 121,23 | +0,00 | completar a meta |
| HGRE11 | FIIs | 1 | R$ 110,89 | R$ 110,89 | +0,00 | completar a meta |
| PMLL11 | FIIs | 1 | R$ 98,60 | R$ 98,60 | +0,00 | completar a meta |
| BTLG11 | FIIs | 1 | R$ 98,00 | R$ 98,00 | +0,00 | completar a meta |
| XPML11 | FIIs | 1 | R$ 91,03 | R$ 91,03 | +0,00 | completar a meta |
| JSRE11 | FIIs | 1 | R$ 59,27 | R$ 59,27 | +0,00 | completar a meta |
| VALE3 | Ações BR | 2 | R$ 55,10 | R$ 55,10 | +0,00 | completar a meta |
| CMIG4 | Ações BR | 2 | R$ 43,48 | R$ 43,48 | +0,00 | completar a meta |
| PETR4 | Ações BR | 2 | R$ 41,04 | R$ 41,04 | +0,00 | completar a meta |
| HGBS11 | FIIs | 1 | R$ 35,74 | R$ 35,74 | +0,00 | completar a meta |

### Auditoria (depois)

- Maior ativo: KLBN4 7,88% · maior setor: Bancos 8,74%
- Violações de teto por compra do motor: ativo nenhuma; setor nenhuma
- Classes acima do máximo da banda: nenhuma; acima da meta: acoes 35,06%
- Papel dentro dos FIIs: R$ 270,47 de R$ 2.356,73 = **11,48%** (limite 40%) ✅
- Compras em Nível 0: nenhuma; ativos em Nível 0 no plano: KNCR11; Nível 1: 28; Nível 2: 14; sem aporte (decisão do dono): VEA, IXC, IAU, XLP, VWO, SPHQ, VOO
- ETFs (divisão fixa 20/12/68, cota inteira da B3: cada ETF fica a menos de uma cota do maior ETF do grupo (R$ 126.25) da fatia fixa do dono (GPUS11 20% / GOLD11 12% / MUND11 68%); na ultima gota, cota extra so se a fatia ficar a no maximo meia cota acima do alvo):
  - GPUS11: R$ 252,50 = 18,89% (alvo 20,00%), diferença −14,91, cota R$ 126,25 ✅
  - GOLD11: R$ 148,26 = 11,09% (alvo 12,00%), diferença −12,18, cota R$ 21,18 ✅
  - MUND11: R$ 936,27 = 70,03% (alvo 68,00%), diferença +27,09, cota R$ 104,03 ✅
- Compras que **subiram** por oportunidade: BBDC3 +117,63, HGCR11 +88,87; com oportunidade mas sem aumento (rótulo "completar a meta"): nenhuma
- Sobra: R$ 0,00

> **Cenário hipotético para mostrar o piso agindo:** a base real não tem classe abaixo do mínimo da banda, então aqui a posição da Renda Fixa foi multiplicada por 0,4 (como se o Tesouro tivesse caído). Só para a simulação; nada é gravado.
---

## Aporte de R$ 300,00 com a Renda Fixa abaixo do piso (hipotético)

Patrimônio pós-aporte R$ 5.556,35 · verba investível R$ 310,84 (aporte + caixa/trânsito liberado) · distribuído antes R$ 310,84 / depois R$ 310,84 · sobra antes R$ 0,00 / depois R$ 0,00.

### Por classe (pós-aporte)

| Classe | Meta | Banda | Hoje | Antes | Depois | Aporte antes | Aporte depois |
|---|---|---|---|---|---|---|---|
| Ações BR | 35% | 30–40% | 43,38% | 41,04% | **41,04%** | R$ 0,00 | R$ 0,00 |
| Renda Fixa | 15% | 10–20% | 5,60% | 10,68% | **10,87%** | R$ 299,08 | R$ 310,03 |
| Internacional | 25% | 20–30% | 25,18% | 23,82% | **23,82%** | R$ 0,00 | R$ 0,00 |
| FIIs | 22% | 17–27% | 22,59% | 21,52% | **21,37%** | R$ 8,43 | R$ 0,00 |
| Bitcoin | 3% | 2–4% | 3,04% | 2,94% | **2,89%** | R$ 3,33 | R$ 0,81 |

### Por ativo

| Ativo | Classe | Nível | Antes | Depois | Δ | Motivo (depois) |
|---|---|---|---|---|---|---|
| Tesouro IPCA+ 2032 | Renda Fixa | 1 | R$ 299,08 | R$ 310,03 | +10,95 | piso da banda (10%): a classe estava abaixo do minimo e recebe primeiro, depois completa a meta |
| KNSC11 | FIIs | 1 | R$ 8,43 | R$ 0,00 | −8,43 | sem compra no plano novo (cota inteira não coube ou meta já atendida) |
| BTC | Bitcoin | 1 | R$ 3,33 | R$ 0,81 | −2,52 | completar a meta |

### Auditoria (depois)

- Maior ativo: KLBN4 15,17% · maior setor: Papel e Celulose 15,17%
- Violações de teto por compra do motor: ativo nenhuma; setor nenhuma (excesso que já existia antes do aporte e não recebeu compra: KLBN4 15.17%, Papel e Celulose 15.17%)
- Classes acima do máximo da banda: acoes; acima da meta: acoes 41,04%
- Papel dentro dos FIIs: R$ 0,00 de R$ 1.187,55 = **0,00%** (limite 40%) ✅
- Compras em Nível 0: nenhuma; ativos em Nível 0 no plano: KNCR11; Nível 1: 28; Nível 2: 14; sem aporte (decisão do dono): VEA, IXC, IAU, XLP, VWO, SPHQ, VOO
- Compras que **subiram** por oportunidade: nenhuma; com oportunidade mas sem aumento (rótulo "completar a meta"): nenhuma
- Sobra: R$ -0,00

---

## O que mudou desde a Fase 2 (resposta ao 06 e ao Esquadro)
| Ponto | Antes (Fase 2) | Agora |
|---|---|---|
| EGIE3 | boca de jacaré +29,7% (ganho único do UBP de R$ 1.268 mi); força 0,77; ia a 4,47% do teto de 4,5% | lucro ajustado oficial +3,8% (9M26 × 9M25) e por ação −2,7%; sem sinal; EBIT precisa acompanhar o lucro |
| PSSA3 | jacaré +14,9% (reversão de imposto de R$ 185 mi); força 0,52; ia a 3,99% de 4% | recorrente oficial +0,6% e último trimestre −14,3%; sem sinal |
| BBDC3 | jacaré +22,7% (contábil) e força 0,74; ia a 100% do teto | Fase 3: recorrente 9M +15,6% com força 0,42; **Fase 5: janela de 9 meses não vale, sem jacaré; só o desconto sobre o preço-teto (0,35)**, sobe no máximo 2/3 do espaço |
| FIIs só pelo P/VP | JSRE11 1,00, RBVA11 0,90, HSLG11 0,90, HGRE11 0,87 | Fase 5: só cobertura **recorrente oficial** ≥ 90%: HGCR11 96% entra; HSLG11 (114%) fica fora pelo risco alto no consenso (06, fase final); HGRE11 89%, HGLG11 88%, PMLL11 86%, HGBS11 84%, RBVA11 75% ficam fora; JSRE11 (relatório não separa o recorrente) e XPML11 (piso de guidance, não número divulgado) sem dado = sem oportunidade |
| Rótulo | 19 FIIs "oportunidade" mesmo sem mudar a compra | só onde a compra subiu |
| Passo | BBDC3, PSSA3, EGIE3 a 100% do teto de uma vez | 2/3 do espaço até o teto por aporte |
| Orçamento dos ETFs | — | **O orçamento da classe Internacional vem antes da meia cota:** a soma dos três ETFs nunca passa da verba da classe, mesmo quando uma cota isolada caberia na tolerância de meia cota (aporte de R$ 5.000: a 2ª cota do GOLD11 deixaria GOLD11 R$ 9,00 acima do alvo, dentro da meia cota de R$ 21,18, mas levaria os três a R$ 1.358,21 contra R$ 1.337,03 da classe). A divisão 20/12/68 é alvo; a cota inteira e o orçamento fecham o resto. |
| ETFs | desvio de até R$ 6,20 sem explicação | auditoria mostra fatia real × alvo; cota inteira, diferença sempre abaixo de uma cota do maior ETF do grupo |
| Auditoria | sem nível por ativo e sem subtotal do Papel | `auditoria.niveis`, `auditoria.papel`, `auditoria.etfsDivisao`, `auditoria.oportunidade.descartadas` |
