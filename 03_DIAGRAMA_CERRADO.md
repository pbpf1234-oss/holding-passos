# 03 — Diagrama do Cerrado

Checklist binário (1 = atende, 0 = não atende). A ordem dos critérios é a mesma do campo
`cerrado` em `premissas.json` (string de dígitos). Os critérios marcados **(auto)** são calculados
pelo `valuation.ps1` a partir do preço do dia — o resto é julgamento do Comitê.

## Ações — 17 critérios (nota 0 a 10 = atendidos ÷ 17 × 10)
| # | Critério |
|---|---|
| 1 | ROE médio de 5 anos > 15% |
| 2 | Margem líquida > 10% (bancos: índice de eficiência < 45%) |
| 3 | Dívida líquida/EBITDA < 2,5x (bancos/seguradoras: Basileia > 13% / solvência folgada) |
| 4 | Lucro estável ou crescente nos últimos 5 anos |
| 5 | Lucro positivo em todos os últimos 10 anos |
| 6 | Pagou dividendos em todos os últimos 10 anos |
| 7 | DY médio de 5 anos ≥ 5% |
| 8 | Mais de 20 anos de mercado |
| 9 | Líder ou vice-líder no seu setor |
| 10 | Vantagem competitiva (moat) clara |
| 11 | Governança: Novo Mercado / Nível 2 ou tag along ≥ 80% |
| 12 | Sem controle estatal com histórico de interferência |
| 13 | Liquidez média diária > R$ 10 milhões |
| 14 | Setor perene (não commodity / não cíclico) |
| 15 | Gestão alinhada, sem escândalos nos últimos 5 anos |
| 16 | **(auto)** P/L < 15 **e** P/VP < 2 (Graham) |
| 17 | **(auto)** Preço ≤ DCF × (1 − margem dinâmica 10/15/20/25%) — é o que o código faz (correção de rótulo, Esquadro/06, 02/01/2027) |

**Leitura**: ≥ 8 excelente · 7 a 8 compra permitida (se abaixo do teto) · < 7 só manter.

## FIIs — 13 critérios (nota 0 a 13)
| # | Critério |
|---|---|
| 1 | Mais de 5 anos de existência |
| 2 | Patrimônio líquido > R$ 1 bilhão |
| 3 | Liquidez média diária > R$ 1 milhão |
| 4 | Gestora de primeira linha, com histórico |
| 5 | Vacância física < 10% |
| 6 | Mais de 5 imóveis/ativos (diversificação) |
| 7 | Nenhum inquilino > 25% da receita |
| 8 | Contratos atípicos ou prazo médio (WALT) > 5 anos |
| 9 | Imóveis de qualidade (AAA/A) em regiões premium |
| 10 | **(auto)** Rendimento recorrente cobre ≥ 100% do distribuído |
| 11 | Taxa de administração + gestão ≤ 1% a.a. |
| 12 | Sem alavancagem relevante e CRIs saudáveis (LTV < 20%, sem default) |
| 13 | **(auto)** P/VP real ≤ 1,00 |

**Leitura**: ≥ 11 = **High Grade** · 9 a 10 = bom (compra permitida se abaixo do teto) · < 9 só manter.

## Como atualizar
1. Comitê revisa os critérios manuais em `premissas.json` → campo `cerrado`.
   - Ações: 15 dígitos (critérios 1–15). FIIs: 11 dígitos (critérios 1–9, 11, 12).
2. `powershell -ExecutionPolicy Bypass -File valuation.ps1` recalcula os automáticos e a nota.
3. O app mostra a nota, o detalhe dos critérios e o veredito na aba **4. Cerrado**.
