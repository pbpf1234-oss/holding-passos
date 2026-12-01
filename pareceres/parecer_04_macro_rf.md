# Parecer 04 — Exterior, Renda Fixa e Rebalanceamento (rodada 01/12/2026)

> **Origem:** subagente da ferramenta `Agent` (Especialista Exterior/RF/Rebalanceamento), antes do orquestrador por cards. Dados: `pareceres/dados_04_macro_rf.json`.
> **Taxas de 01/12/2026 e cotações de VOO, SPHQ e Bitcoin NÃO foram localizadas** — a mais recente é de 17/11/2026.

## Renda Fixa (política anticíclica)
- IPCA+ 2045 (juros semestrais): **IPCA + 7,52%** em 17/11/2026 (7,59% em 05/11). IPCA+ 2032: 7,78% (17/11). **O IPCA+ 2035 não é ofertado hoje** (só RendA+ 2035 e Educa+ 2035, produtos diferentes).
- Faixa ≥ 7,0% e < 8,0%: **prêmio alto → 100% do aporte de RF em IPCA+ 2035/2045**. Título indicado: IPCA+ 2045. Não antecipar aportes até a banda máxima (isso só vale a partir de 8,0%).
- Conflito de redação da política: "maior taxa" (2032 a 7,78%) × lista de vértices da faixa (2035/2045); a carteira já tem o 2032 travado a 7,60%. **Decisão do Comitê.**
- Selic meta 13,75% (mantida em 05/11); IPCA 12m 4,63%; Focus 2026 5,11% (fontes de imprensa).

## Exterior
VOO: despesa 0,03%, núcleo passivo S&P 500. SPHQ: despesa 0,15% (5× o VOO), fator qualidade; hoje é 68% do exterior. Preços atuais, composição e Bitcoin: NÃO CONFIRMADOS. Saldos: SPHQ US$ 55,84 + VOO US$ 25,78 = US$ 81,62 (confere com `totalUSD`).

## Rebalanceamento (R$ 1.000,00 + caixa R$ 267,28 = R$ 1.267,28; nada é vendido)
Total R$ 4.713,68. Ações 42,4% (acima) e FIIs 25,0% (acima): aporte zero. RF 15,4%, Internacional 9,7%, Bitcoin 1,6%: abaixo do mínimo.
Aporte: **RF R$ 555,14 · Internacional R$ 634,38 (US$ 113,68; sugestão VOO 60% / SPHQ 40%) · Bitcoin R$ 77,76**. Pós-aporte: RF 22,4%, Intl 19,1%, BTC 2,6%, FIIs 20,7%, Ações 35,0%.
Teto setorial: maior é Bancos 10,6% (8,7% pós-aporte). Sem bloqueio.

## Inconsistências numéricas apontadas
1. `contas.brasil.total` 4.257,62 × soma das partes 4.258,22 (diferença R$ 0,60).
2. Premissas antigas de ROE × LPA/VPA (BBSE3, PETR4, PSSA3) — corrigidas nesta rodada (ROE 12m agora é calculado).
3. VPs de JSRE11/HGRE11 produzem P/VP baixo (0,58 / 0,77) — conferir laudos.
4. `fonteTaxa` antiga citava 7,54% (04/11); atualizada para 7,52% (17/11).

## Riscos do mês
Fiscal/pós-eleição (prefixados > 15%, dólar de 5,65 a 5,87 em 13–18/11 — o fx de 5,5803 pode estar defasado); Copom de dezembro e Focus semanal; marcação a mercado negativa não é motivo de venda.

## FIM DO PARECER
