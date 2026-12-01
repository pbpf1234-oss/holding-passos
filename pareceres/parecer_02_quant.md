# Parecer 02 — Motor Quantitativo (Comitê de 01/12/2026)

> Card 02. Só matemática, sem pesquisa de mercado. Arquivos lidos: `CLAUDE.md`, `01_POLICY.md`, `02_PHILOSOPHY.md`,
> `03_DIAGRAMA_CERRADO.md`, `premissas.json`, `carteira_dados.json` (versão 2026-12-01T17:57:32), `valuation.ps1`,
> `validar_dados.ps1`, `relatorio_aporte_mensal.md` (gravado às 17:22).
> Todos os números foram calculados em PowerShell (recálculo independente + `validar_dados.ps1`). Nenhum arquivo de dados foi editado.

## Resumo
- **`premissas.json` × `carteira_dados.json`: zero divergências.** O JSON foi regenerado (17:57) depois da última edição das premissas, e o meu recálculo independente bate em todos os campos (preço, DCF, máx. compra, Bazin, Graham, teto, LPA/VPA/DPA, VP, rec).
- **`relatorio_aporte_mensal.md` está desatualizado.** Ele foi escrito às 17:22, com premissas diferentes das atuais. O validador acusa **131 divergências** (exit 1), e o relatório não tem a seção obrigatória "Parecer do Advogado do Diabo". **Ele não pode ser publicado como está.**
- **Os vereditos mudaram entre o relatório e o motor:**
  - O relatório diz que BBDC3 é o único COMPRAR.
  - O motor atual diz que **PSSA3 é o único COMPRAR** e que BBDC3 virou MANTER.
  - Também divergem VALE3 (relatório MANTER × motor MANTER — OBSERVAÇÃO) e ALUP4 (relatório MANTER — OBSERVAÇÃO × motor MANTER).
- **As fórmulas centrais estão corretas e iguais à 02_PHILOSOPHY:** DCF FCFE, Gordon, Bazin, Graham, máx. = DCF × 0,80, teto = min(Bazin, máx.).
  - O **validador tem um bug de leitura**: o sinal de menos Unicode "−" é descartado, então margens negativas do relatório são lidas como positivas.
  - Faltam travas: Ke > 0,15 passa no motor, g é cortado em silêncio, status "Quarentena" não bloqueia COMPRAR, e o teto de g de 3,5% para lajes/shoppings não é aplicado.
- **Sensibilidade:** o veredito de DCF muda dentro da grade em **BBDC3, PSSA3 e BBSE3** (ações) e **PMLL11** (FIIs).
  - PSSA3 é um "COMPRAR no fio da navalha": só passa com Ke 13% e g 4%, e com folga de R$ 0,21.
- **Premissas suspeitas:**
  - KLBN4: payout de 129% e ROE 12m de 8,9% contra ROE 5a de 28,9%.
  - HGRE11: rec + naoRec ≠ pago. Isso infla a cobertura para 104% e a nota em +1.
  - Gaps grandes entre ROE 12m e ROE 5a em VALE3, EGIE3, PETR4, BBAS3 e CMIG4.

## Fórmulas auditadas

| # | Item | Onde | Situação | Observação |
|---|---|---|---|---|
| 1 | DCF FCFE 10a + perpetuidade, FCFE = LPA × (1 − g/ROE), ROE 12m = LPA/VPA | `valuation.ps1` L28–41; `validar_dados.ps1` L64–69 | ✅ Correto | gIni nos anos 1–5, convergência linear até g nos anos 6–10, valor terminal = FCFE₁₁ ÷ (Ke − g) descontado 10 anos. Motor e validador são idênticos. |
| 2 | Piso de FCFE ≥ 0 | motor L35 / validador L67 | ⚠ Assimétrico | O piso vale nos anos 1–10, mas não no FCFE₁₁ (terminal). Se g > ROE, o terminal fica negativo sem aviso. Hoje o menor ROE 12m é o de BBAS3 (5,53%), maior que g (3%), então não há impacto atual. |
| 3 | Trava gIni < ROE | motor L30 (throw) / validador L62 | ✅ | Não existe a trava equivalente **g < ROE** (necessária para o terminal). |
| 4 | Limite Ke 0,13–0,15 | motor L29 | ⚠ Parcial | O motor faz `max(ke, 0,13)` e corrige em silêncio. **Não tem limite superior**: Ke 0,16 passaria no motor. Só o validador reprova fora de 0,13–0,15. |
| 5 | Limite g ≤ 0,04 | motor L29/L88 | ⚠ Corrige em silêncio | `min(g, 0,04)` "conserta" a premissa em vez de reprovar. O validador reprova, mas o JSON já sai com g corrigido. Recomendo `throw` no motor. |
| 6 | g de FII ≤ 3,5% para lajes e shoppings; Ke de 13% para tijolo HG e 14% para os demais (02_PHILOSOPHY §6) | motor/validador | ❌ Não aplicado | Nenhum dos dois verifica. As premissas atuais respeitam o limite (lajes 3%, shoppings 3–3,5%), mas sem trava. |
| 7 | Bazin = DPA ÷ (6% ou 8%) | motor L49–50 | ✅ | `bazinPer`/`bazinCic` estão em **%** (6/8), enquanto `ke`/`g`/`roe5a` estão em **fração**. A unidade é mista, mas o código trata certo (÷100). |
| 8 | Graham = √(22,5 × LPA × VPA) | motor L51 | ✅ | O motor não reprova LPA ≤ 0 (geraria NaN). Só o validador reprova. |
| 9 | Preço máx. = DCF × 0,80 | motor L52 | ✅ | O motor usa o **DCF arredondado** × 0,80. O validador usa o DCF bruto, com tolerância de 0,0101. Diferença máxima de R$ 0,004, sem impacto. |
| 10 | Teto = min(Bazin, DCF × 0,80) | motor L53 | ✅ | — |
| 11 | P/L, P/VP, DY | motor L54/L70 | ✅ | DY = DPA/preço com 1 casa decimal (AwayFromZero). |
| 12 | Nota do Cerrado (ações) | motor L56–59 | ✅ | O critério 1 é sobrescrito por `roe5a > 0,15`, e os critérios 16 e 17 são automáticos. Nota = pts/17 × 10 (1 casa). O validador confere se o dígito 1 da string bate com `roe5a`. |
| 13 | Nota do Cerrado (FIIs) | motor L92–95 | ✅ | 9 manuais + critério 10 (rec ≥ pago) + 2 manuais + critério 13 (P/VP ≤ 1,00). |
| 14 | Veredito (ações/FIIs) | motor L65/L102 | ❌ Incompleto | **O status (Quarentena) não entra no veredito.** Pela 01_POLICY §4/§5, um ativo em Quarentena não pode ser COMPRAR. Hoje BBAS3, SAPR4, RBVA11 e HSLG11 já falham por número, então não há impacto atual. **O teto setorial de 15% também não entra no veredito.** |
| 15 | Gordon FII = Rec × 12 × (1 + g) ÷ (Ke − g) | motor L90 / validador L148 | ✅ | — |
| 16 | Arredondamento | motor `Rnd`, validador `R2` | ✅ | Ambos usam AwayFromZero. Exceções cosméticas, só em mensagens e console: `[math]::Round($roe12,4)` (banker's) em `validar_dados.ps1` L62 e `'{0:N2}' -f` no console do motor (L172). |
| 17 | **Validador: leitura de números do relatório (`ParseNum`)** | `validar_dados.ps1` L198 | ❌ **Bug** | A regex `[^\d,\.\-\+]` remove o "−" Unicode (U+2212) usado no relatório, e as margens negativas viram positivas. Prova: KNRI11, relatório "−23,9%", JSON −23,9, e o validador acusa "esperado −23.9, encontrado 23.9". Isso gera **falso positivo** em toda margem negativa e pode **esconder** um erro de sinal. Correção: `.Replace([char]0x2212,'-')` antes da regex. |
| 18 | Validador: rec + naoRec = pago | L144 | ❌ Tolerância frouxa | A tolerância é 0,0051 × max(1, pago × 10). Para pago = 0,85 isso dá R$ 0,043 (5%). **HGRE11 tem gap de R$ 0,03 e passa.** Sugestão: tolerância fixa de R$ 0,005. |
| 19 | Validador: vacância | L176 | ❌ Checagem morta | `... -or $true` sempre passa. |
| 20 | Validador: ROE 12m × ROE 5a | L83 | ⚠ Fraco | Só detecta valores idênticos. Não alerta gaps grandes (ex.: KLBN4 com 20 p.p.). |
| 21 | Validador: payout > 100%, status × veredito, coluna Status do relatório | — | ❌ Ausente | Nenhuma dessas checagens existe. |
| 22 | Unidades | premissas | ⚠ | `roe5a` em fração (0,289), `roic` em % (10 = 10%), `vacancia` em %, `ke`/`g` em fração, `bazinPer` em %. Funciona, mas é arriscado. |

## Sensibilidade

### Ações — DCF (R$) com gIni de `premissas.json`; ✔ = preço ≤ DCF × 0,80

| Ativo | Preço | Ke13 g2 | Ke13 g3 | Ke13 g4 | Ke14 g2 | Ke14 g3 | Ke14 g4 | Ke15 g2 | Ke15 g3 | Ke15 g4 | Células ✔ | Veredito muda? |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|
| KLBN4 | 3,36 | 0,95 | 0,92 | 0,89 | 0,86 | 0,84 | 0,80 | 0,79 | 0,76 | 0,73 | 0/9 | não |
| CMIG4 | 11,44 | 12,02 | 12,13 | 12,26 | 10,98 | 11,03 | 11,08 | 10,10 | 10,11 | 10,12 | 0/9 | não |
| BBAS3 | 17,04 | 9,37 | 8,25 | 6,86 | 8,49 | 7,50 | 6,28 | 7,76 | 6,88 | 5,80 | 0/9 | não |
| WEGE3 | 50,11 | 16,49 | 17,22 | 18,11 | 14,89 | 15,44 | 16,10 | 13,54 | 13,97 | 14,47 | 0/9 | não |
| ITSA4 | 14,28 | 14,89 | 15,28 | 15,75 | 13,48 | 13,76 | 14,08 | 12,30 | 12,49 | 12,71 | 0/9 | não |
| ABEV3 | 16,01 | 8,47 | 8,64 | 8,84 | 7,72 | 7,83 | 7,96 | 7,08 | 7,15 | 7,23 | 0/9 | não |
| **BBDC3** | 14,49 | 18,58 ✔ | 18,75 ✔ | 18,94 ✔ | 16,76 | 16,82 | 16,88 | 15,23 | 15,22 | 15,20 | 3/9 | **SIM**: só passa com Ke 13%. Premissa atual: Ke 14% → MANTER |
| VALE3 | 58,19 | 56,77 | 57,65 | 58,67 | 52,04 | 52,59 | 53,21 | 48,04 | 48,37 | 48,72 | 0/9 | não |
| EGIE3 | 26,75 | 14,39 | 14,41 | 14,42 | 13,08 | 13,04 | 12,98 | 11,98 | 11,90 | 11,80 | 0/9 | não |
| FLRY3 | 23,96 | 11,92 | 12,08 | 12,26 | 10,72 | 10,79 | 10,87 | 9,71 | 9,73 | 9,75 | 0/9 | não |
| **PSSA3** | 44,77 | 52,53 | 54,21 | 56,23 ✔ | 47,48 | 48,70 | 50,12 | 43,25 | 44,13 | 45,15 | 1/9 | **SIM**: só passa na premissa atual (Ke 13%, g 4%), com folga de R$ 0,21 (máx. 44,98) |
| PETR4 | 42,04 | 63,86 ✔ | 65,32 ✔ | 67,07 ✔ | 58,85 ✔ | 59,90 ✔ | 61,12 ✔ | 54,60 ✔ | 55,35 ✔ | 56,22 ✔ | 9/9 | não (sempre passa no DCF; bloqueada pela nota 6,5 < 7) |
| **BBSE3** | 37,22 | 44,46 | 46,57 ✔ | 49,14 ✔ | 40,69 | 42,34 | 44,31 | 37,51 | 38,81 | 40,35 | 2/9 | **SIM**: só passa com Ke 13% e g ≥ 3%. Premissa atual: Ke 14% → MANTER |
| SAPR4 | 6,86 | 7,45 | 7,44 | 7,41 | 6,77 | 6,73 | 6,67 | 6,20 | 6,14 | 6,07 | 0/9 | não |
| ALUP4 | 11,10 | 7,69 | 7,61 | 7,50 | 6,98 | 6,88 | 6,75 | 6,38 | 6,27 | 6,13 | 0/9 | não |

Leitura:
- Em vários ativos o DCF **cai** quando g sobe (BBAS3, KLBN4, EGIE3, SAPR4, ALUP4, BBDC3 com Ke 15%). Não é erro: quando o ROE é baixo, crescer exige reinvestir g/ROE do lucro, e isso destrói valor. O efeito é mais forte em BBAS3 (ROE 12m 5,5%) e KLBN4 (8,9%).
- O DCF de KLBN4 (≈ R$ 0,8 contra preço de R$ 3,36) mostra que o **lucro-base não está normalizado**. A 02_PHILOSOPHY §4 pede lucro de meio de ciclo para cíclicas.

### FIIs — Gordon (R$); ✔ = preço ≤ justo × 0,80

| FII | Preço | Ke13 g2 | Ke13 g4 | Ke15 g2 | Ke15 g4 | Células ✔ | Veredito muda? |
|---|---:|---:|---:|---:|---:|:---:|:---:|
| RBVA11 | 8,06 | 6,90 | 8,60 | 5,84 | 7,03 | 0/4 | não |
| KNRI11 | 152,32 | 104,60 | 130,35 | 88,50 | 106,65 | 0/4 | não |
| HGLG11 | 145,50 | 106,82 | 133,12 | 90,39 | 108,92 | 0/4 | não |
| JSRE11 | 59,95 | 55,64 | 69,33 | 47,08 | 56,73 | 0/4 | não |
| HGRE11 | 114,21 | 97,92 | 122,03 | 82,86 | 99,84 | 0/4 | não |
| LVBI11 | 102,43 | 86,79 | 108,16 | 73,44 | 88,49 | 0/4 | não |
| BTLG11 | 99,38 | 86,79 | 108,16 | 73,44 | 88,49 | 0/4 | não |
| **PMLL11** | 98,26 | 111,27 | 138,67 ✔ | 94,15 | 113,45 | 1/4 | **SIM**: só passa com Ke 13% e g 4%. Essa combinação está **fora da política** (shopping: g ≤ 3,5%; Ke 14% para não-HG/tijolo médio). Na prática, não passa. |
| HSLG11 | 76,21 | 68,99 | 85,97 | 58,38 | 70,34 | 0/4 | não |
| HGBS11 | 17,74 | 16,69 | 20,80 | 14,12 | 17,02 | 0/4 | não |
| ALZR11 | 9,95 | 9,22 | 11,50 | 7,81 | 9,41 | 0/4 | não |

Com as premissas atuais, nenhum FII tem preço ≤ justo × 0,80. Exigir 20% de margem sobre um Gordon com Ke de 13–15% deixa a régua muito apertada: o DY recorrente precisaria ficar perto de 14–15%.

## Inconsistências

**A. Premissas (consistência interna)**
1. **KLBN4**, `dpa` ÷ `lpa`: encontrado 0,18 ÷ 0,14 = **payout de 129%**. Esperado ≤ 100% (DPA recorrente) ou LPA normalizado (o relatório cita 0,15).
2. **KLBN4**, ROE 12m × `roe5a`: encontrado **8,9% × 28,9%** (gap de 20 p.p.). Esperado: confirmar `roe5a` e `vpa` (1,58 dá P/VP de 2,13). Hoje o critério 1 do Cerrado passa com base em um ROE 5a que parece alto para a Klabin.
3. **VALE3**, ROE 12m × `roe5a`: encontrado 16,0% × 30,4%. Esperado: gap justificado ou `roe5a` revisado.
4. **EGIE3**, ROE 12m × `roe5a`: encontrado 12,3% × 28,4%. Esperado: revisar `vpa` (15,05) ou `roe5a`. Um ROE 5a de 28% é incompatível com o VPA atual.
5. **PETR4**, ROE 12m × `roe5a`: encontrado 20,4% × 29,7%. Gap esperado (cíclica), mas o LPA deveria ser o normalizado.
6. **BBAS3**, ROE 12m × `roe5a`: encontrado 5,5% × 16,9%. Gap esperado (crise do agro). O DCF usa o ROE deprimido, como o relatório explica.
7. **CMIG4**, ROE 12m × `roe5a`: encontrado 14,0% × 20,9%. Esperado: confirmar.
8. **HGRE11**, rec + naoRec × pago: encontrado 0,88 + 0 = **0,88 ≠ 0,85**. Esperado: rec + naoRec = pago. Com rec > pago, a cobertura vira 104% e marca o critério 10 do Cerrado, **inflando a nota em +1 (12/13)**. O próprio relatório traz rec 0,80. O validador deixa passar por causa da tolerância frouxa.
9. **ALZR11**, rec + naoRec × pago: encontrado 0,0857 ≠ 0,085 (diferença de R$ 0,0007). Esperado: fechar em 0,085.
10. **SAPR4**, `dpa`: encontrado 0,11. O relatório cita "DPA 0,40 → 0,30". Esperado: decidir qual é o DPA recorrente. O Bazin cai de 5,00 para 1,83.
11. **Unidades**: `roic` em % (ex.: 10) e `roe5a` em fração (0,289). Esperado: padronizar (sugiro fração) e documentar.
12. **Tickers**: OK. Só há ON/PN da custódia (KLBN4, SAPR4, ALUP4), nenhuma unit. Os textos de risco de KLBN4 e ALUP4 citam as units, o que não afeta o cálculo.
13. **Campos ausentes**: nenhum obrigatório. `roic`/`evebit` são `null` em bancos e seguradoras, como esperado (Greenblatt não se aplica).

**B. `premissas.json` × `carteira_dados.json`**
14. **Nenhuma divergência.** Todos os campos de valuation batem com o recálculo independente (tolerância de R$ 0,005).

**C. `relatorio_aporte_mensal.md` × `carteira_dados.json` (relatório desatualizado)**

O valor encontrado é o do relatório; o esperado é o do JSON/motor.

| # | Ativo | Campo | Relatório | JSON/motor |
|---|---|---|---|---|
| 15 | BBDC3 | veredito | **COMPRAR*** | **MANTER** (DCF 16,85; máx. 13,48 < preço 14,49) |
| 16 | PSSA3 | veredito | MANTER | **COMPRAR** (máx. 44,98 ≥ preço 44,77; Bazin 50,00; nota 9,4) |
| 17 | VALE3 | veredito / nota | MANTER / 7,1 | MANTER — OBSERVAÇÃO / 6,5 |
| 18 | ALUP4 | veredito / nota | MANTER — OBSERVAÇÃO / 6,5 | MANTER / 7,1 |
| 19 | KLBN4 | nota / Bazin / Graham | 6,5 / 2,12 / 2,53 | 5,9 / 2,25 / 2,23 |
| 20 | CMIG4 | DCF / máx. / Bazin / Graham | 8,77 / 7,02 / 17,50 / 16,40 | 10,11 / 8,09 / 14,67 / 19,03 |
| 21 | BBAS3 | DCF / máx. / Bazin / Graham | 6,83 / 5,46 / 8,33 / 36,05 | 6,88 / 5,50 / 11,33 / 35,29 |
| 22 | WEGE3 | DCF / máx. / Bazin / Graham | 19,00 / 14,67 / 14,67 / 14,11 | 18,11 / 14,49 / 12,67 / 12,62 |
| 23 | ITSA4 | DCF / máx. / Bazin / Graham | 15,08 / 12,07 / 15,00 / 16,60 | 15,75 / 12,60 / 16,00 / 18,01 |
| 24 | ABEV3 | DCF / máx. / Bazin / Graham | 8,15 / 6,52 / 14,17 / 11,42 | 8,74 / 6,99 / 10,00 / 11,49 |
| 25 | BBDC3 | DCF / máx. / Bazin / Graham | 19,75 / 15,80 / 15,83 / 30,47 | 16,85 / 13,48 / 21,67 / 29,45 |
| 26 | VALE3 | DCF / máx. / Bazin / Graham | 43,77 / 35,02 / 43,75 / 82,91 | 48,37 / 38,70 / 50,63 / 83,12 |
| 27 | EGIE3 | DCF / máx. / Bazin / Graham / nota | 23,62 / 18,89 / 24,17 / 22,27 / 8,2 | 14,42 / 11,54 / 18,67 / 25,03 / 8,8 |
| 28 | FLRY3 | DCF / máx. / Bazin / Graham / nota | 21,34 / 13,33 / 13,33 / 27,56 / 7,6 | 10,87 / 8,70 / 11,67 / 17,94 / 7,1 |
| 29 | PSSA3 | DCF / máx. / Bazin / Graham / nota | 42,20 / 33,76 / 40,00 / 46,67 / 8,8 | 56,23 / 44,98 / 50,00 / 56,60 / 9,4 |
| 30 | PETR4 | DCF / máx. / Bazin / Graham / nota | 54,90 / 43,92 / 56,25 / 77,07 / 5,9 | 54,96 / 43,97 / 45,25 / 83,96 / 6,5 |
| 31 | BBSE3 | DCF / máx. / Bazin / Graham | 40,56 / 32,45 / 56,67 / 21,80 | 43,28 / 34,62 / 75,50 / 27,18 |
| 32 | SAPR4 | DCF / máx. / Bazin / Graham | 6,66 / 5,00 / 5,00 / 14,58 | 6,11 / 4,89 / 1,83 / 13,39 |
| 33 | ALUP4 | DCF / máx. / Bazin / Graham | 6,32 / 5,05 / 5,33 / 13,87 | 6,82 / 5,46 / 5,50 / 15,13 |
| 34 | RBVA11 | justo / máx. / P/VP | 7,74 / 6,19 / 0,78 | 6,97 / 5,58 / 0,76 |
| 35 | KNRI11 | nota | 12/13 | 10/13 |
| 36 | HGLG11 | justo / máx. / DY rec. / P/VP / cobertura | 131,73 / 105,39 / 7,8% / 0,93 / 81% | 125,51 / 100,41 / 7,9% / 0,88 / 82% |
| 37 | JSRE11 | justo / máx. / P/VP | 59,14 / 47,31 / 0,58 | 56,18 / 44,94 / 0,59 |
| 38 | HGRE11 | justo / máx. / DY rec. / cobertura / nota | 94,63 / 75,70 / 8,4% / 94% / 11 | 98,88 / 79,10 / 9,2% / 104% / 12 |
| 39 | LVBI11 | justo / máx. / DY rec. / cobertura / nota | 110,93 / 88,75 / 9,4% / 100% / 12 | 101,97 / 81,58 / 9,1% / 98% / 11 |
| 40 | BTLG11 | justo / máx. / P/VP / nota | 108,16 / 86,53 / 0,97 / 12 | 101,97 / 81,58 / 0,94 / 11 |
| 41 | HSLG11 | justo / máx. / DY rec. / P/VP | 88,61 / 70,89 / 11,2% / 0,79 | 63,24 / 50,59 / 9,8% / 0,69 |
| 42 | HGBS11 | justo / máx. / P/VP | 17,74 / 14,19 / 0,85 | 16,85 / 13,48 / 0,86 |
| 43 | ALZR11 | justo / máx. / P/VP / cobertura | 11,51 / 9,21 / 0,92 / 99% | 10,84 / 8,67 / 0,93 / 98% |
| 44 | (todas) | margem (%) | sinal negativo com "−" Unicode | O validador lê com o sinal trocado (bug 17). Os valores reais do JSON estão nas tabelas acima. |
| 45 | relatório | seção "Parecer do Advogado do Diabo" | ausente | obrigatória (CLAUDE.md, Fase 4) |

**D. Premissas × texto do relatório (seção 6, "Ajuste nas premissas")**

O texto descreve ajustes que **não estão** em `premissas.json`:

| # | Ativo | Campo | Relatório (seção 6) | `premissas.json` |
|---|---|---|---|---|
| 46 | CMIG4 | LPA | 1,30 | 1,50 |
| 47 | WEGE3 | LPA | 1,58 | 1,49 |
| 48 | ITSA4 | LPA | 1,55 | 1,65 |
| 49 | BBDC3 | LPA | 2,50 | 2,29 (é a causa do flip do veredito de BBDC3) |
| 50 | VALE3 | LPA / DPA | 6,50 / 3,50 | 7,00 / 4,05 |
| 51 | FLRY3 | LPA | 2,50 | 1,43 |
| 52 | PSSA3 | LPA | 4,40 (recorrente) | **5,51** (é a causa do COMPRAR de PSSA3; o motor está usando um LPA acima do recorrente citado) |
| 53 | BBSE3 | LPA | 4,40 | 4,73 |
| 54 | KLBN4 | LPA | 0,15 | 0,14 |
| 55 | ALUP4 | LPA / DPA | 0,90 / 0,32 | 1,04 / 0,33 |
| 56 | PETR4 | DPA | 4,50 | 3,62 |
| 57 | ABEV3 | DPA | 0,85 | 0,60 |
| 58 | EGIE3 | DPA | 1,45 | 1,12 |
| 59 | BBAS3 | DPA / VPA | 0,50 / 33 | 0,68 / 31,63 |
| 60 | SAPR4 | DPA | 0,30 | 0,11 |
| 61 | HGLG11 | rec / naoRec | 0,95 / 0,22 | 0,96 / 0,21 |
| 62 | HGRE11 | rec / VP | 0,80 / 147,56 | 0,88 / 150,70 |
| 63 | HSLG11 | rec / pago / VP | 0,71 / 0,75 / 96 | 0,62 / 0,65 / 110,16 |
| 64 | JSRE11 | VP | 103,10 | 101,74 |
| 65 | BTLG11 | VP | 102,47 | 106,14 |
| 66 | HGBS11 | VP | 20,96 | 20,71 |
| 67 | ALZR11 | pago / VP | 0,084 / 10,78 | 0,085 / 10,75 |
| 68 | LVBI11 | VP / vacância | 120,11 / 1% | 120,08 / 0% |

### Saída do `validar_dados.ps1` (`powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1`)
```
validar_dados: 1471 verificacoes em 15 acoes + 11 FIIs
RESULTADO: 131 DIVERGENCIA(S)
  - relatorio KLBN4 : Bazin (esperado 2.25, encontrado 2.12)
  - relatorio KLBN4 : Graham (esperado 2.23, encontrado 2.53)
  - relatorio KLBN4 : margem (esperado -341.8, encontrado 343.9)
  - relatorio KLBN4 : nota (esperado 5.9, encontrado 6.5)
  - relatorio CMIG4 : valor justo (esperado 10.11, encontrado 8.77)
  - relatorio CMIG4 : max. compra (esperado 8.09, encontrado 7.02)
  - relatorio CMIG4 : Bazin (esperado 14.67, encontrado 17.5)
  - relatorio CMIG4 : Graham (esperado 19.03, encontrado 16.4)
  - relatorio CMIG4 : margem (esperado -13.1, encontrado 30.4)
  - relatorio BBAS3 : valor justo (esperado 6.88, encontrado 6.83)
  - relatorio BBAS3 : max. compra (esperado 5.5, encontrado 5.46)
  - relatorio BBAS3 : Bazin (esperado 11.33, encontrado 8.33)
  - relatorio BBAS3 : Graham (esperado 35.29, encontrado 36.05)
  - relatorio BBAS3 : margem (esperado -147.8, encontrado 149.6)
  - relatorio WEGE3 : valor justo (esperado 18.11, encontrado 19)
  - relatorio WEGE3 : max. compra (esperado 14.49, encontrado 14.67)
  - relatorio WEGE3 : Bazin (esperado 12.67, encontrado 14.67)
  - relatorio WEGE3 : Graham (esperado 12.62, encontrado 14.11)
  - relatorio WEGE3 : margem (esperado -176.7, encontrado 163.8)
  - relatorio ITSA4 : valor justo (esperado 15.75, encontrado 15.08)
  - relatorio ITSA4 : max. compra (esperado 12.6, encontrado 12.07)
  - relatorio ITSA4 : Bazin (esperado 16, encontrado 15)
  - relatorio ITSA4 : Graham (esperado 18.01, encontrado 16.6)
  - relatorio ITSA4 : margem (esperado 9.3, encontrado 5.3)
  - relatorio ABEV3 : valor justo (esperado 8.74, encontrado 8.15)
  - relatorio ABEV3 : max. compra (esperado 6.99, encontrado 6.52)
  - relatorio ABEV3 : Bazin (esperado 10, encontrado 14.17)
  - relatorio ABEV3 : Graham (esperado 11.49, encontrado 11.42)
  - relatorio ABEV3 : margem (esperado -83.2, encontrado 96.4)
  - relatorio BBDC3 : valor justo (esperado 16.85, encontrado 19.75)
  - relatorio BBDC3 : max. compra (esperado 13.48, encontrado 15.8)
  - relatorio BBDC3 : Bazin (esperado 21.67, encontrado 15.83)
  - relatorio BBDC3 : Graham (esperado 29.45, encontrado 30.47)
  - relatorio BBDC3 : margem (esperado 14, encontrado 26.6)
  - relatorio BBDC3 : veredito '**COMPRAR***' difere do JSON 'MANTER'
  - relatorio VALE3 : valor justo (esperado 48.37, encontrado 43.77)
  - relatorio VALE3 : max. compra (esperado 38.7, encontrado 35.02)
  - relatorio VALE3 : Bazin (esperado 50.63, encontrado 43.75)
  - relatorio VALE3 : Graham (esperado 83.12, encontrado 82.91)
  - relatorio VALE3 : margem (esperado -20.3, encontrado 32.9)
  - relatorio VALE3 : nota (esperado 6.5, encontrado 7.1)
  - relatorio EGIE3 : valor justo (esperado 14.42, encontrado 23.62)
  - relatorio EGIE3 : max. compra (esperado 11.54, encontrado 18.89)
  - relatorio EGIE3 : Bazin (esperado 18.67, encontrado 24.17)
  - relatorio EGIE3 : Graham (esperado 25.03, encontrado 22.27)
  - relatorio EGIE3 : margem (esperado -85.5, encontrado 13.3)
  - relatorio EGIE3 : nota (esperado 8.8, encontrado 8.2)
  - relatorio FLRY3 : valor justo (esperado 10.87, encontrado 21.34)
  - relatorio FLRY3 : max. compra (esperado 8.7, encontrado 13.33)
  - relatorio FLRY3 : Bazin (esperado 11.67, encontrado 13.33)
  - relatorio FLRY3 : Graham (esperado 17.94, encontrado 27.56)
  - relatorio FLRY3 : margem (esperado -120.3, encontrado 12.3)
  - relatorio FLRY3 : nota (esperado 7.1, encontrado 7.6)
  - relatorio PSSA3 : valor justo (esperado 56.23, encontrado 42.2)
  - relatorio PSSA3 : max. compra (esperado 44.98, encontrado 33.76)
  - relatorio PSSA3 : Bazin (esperado 50, encontrado 40)
  - relatorio PSSA3 : Graham (esperado 56.6, encontrado 46.67)
  - relatorio PSSA3 : margem (esperado 20.4, encontrado 6.1)
  - relatorio PSSA3 : nota (esperado 9.4, encontrado 8.8)
  - relatorio PSSA3 : veredito 'MANTER' difere do JSON 'COMPRAR'
  - relatorio PETR4 : valor justo (esperado 54.96, encontrado 54.9)
  - relatorio PETR4 : max. compra (esperado 43.97, encontrado 43.92)
  - relatorio PETR4 : Bazin (esperado 45.25, encontrado 56.25)
  - relatorio PETR4 : Graham (esperado 83.96, encontrado 77.07)
  - relatorio PETR4 : margem (esperado 23.5, encontrado 23.4)
  - relatorio PETR4 : nota (esperado 6.5, encontrado 5.9)
  - relatorio BBSE3 : valor justo (esperado 43.28, encontrado 40.56)
  - relatorio BBSE3 : max. compra (esperado 34.62, encontrado 32.45)
  - relatorio BBSE3 : Bazin (esperado 75.5, encontrado 56.67)
  - relatorio BBSE3 : Graham (esperado 27.18, encontrado 21.8)
  - relatorio BBSE3 : margem (esperado 14, encontrado 8.2)
  - relatorio SAPR4 : valor justo (esperado 6.11, encontrado 6.66)
  - relatorio SAPR4 : max. compra (esperado 4.89, encontrado 5)
  - relatorio SAPR4 : Bazin (esperado 1.83, encontrado 5)
  - relatorio SAPR4 : Graham (esperado 13.39, encontrado 14.58)
  - relatorio SAPR4 : margem (esperado -12.4, encontrado 3.1)
  - relatorio ALUP4 : valor justo (esperado 6.82, encontrado 6.32)
  - relatorio ALUP4 : max. compra (esperado 5.46, encontrado 5.05)
  - relatorio ALUP4 : Bazin (esperado 5.5, encontrado 5.33)
  - relatorio ALUP4 : Graham (esperado 15.13, encontrado 13.87)
  - relatorio ALUP4 : margem (esperado -62.8, encontrado 75.8)
  - relatorio ALUP4 : nota (esperado 7.1, encontrado 6.5)
  - relatorio RBVA11 : valor justo (esperado 6.97, encontrado 7.74)
  - relatorio RBVA11 : max. compra (esperado 5.58, encontrado 6.19)
  - relatorio RBVA11 : P/VP (esperado 0.76, encontrado 0.78)
  - relatorio RBVA11 : margem (esperado -15.7, encontrado 4.2)
  - relatorio KNRI11 : margem (esperado -23.9, encontrado 23.9)
  - relatorio KNRI11 : nota (esperado 10, encontrado 12)
  - relatorio HGLG11 : valor justo (esperado 125.51, encontrado 131.73)
  - relatorio HGLG11 : max. compra (esperado 100.41, encontrado 105.39)
  - relatorio HGLG11 : DY recorrente (esperado 7.9, encontrado 7.8)
  - relatorio HGLG11 : P/VP (esperado 0.88, encontrado 0.93)
  - relatorio HGLG11 : cobertura (esperado 82, encontrado 81)
  - relatorio HGLG11 : margem (esperado -15.9, encontrado 10.5)
  - relatorio JSRE11 : valor justo (esperado 56.18, encontrado 59.14)
  - relatorio JSRE11 : max. compra (esperado 44.94, encontrado 47.31)
  - relatorio JSRE11 : P/VP (esperado 0.59, encontrado 0.58)
  - relatorio JSRE11 : margem (esperado -6.7, encontrado 1.4)
  - relatorio HGRE11 : valor justo (esperado 98.88, encontrado 94.63)
  - relatorio HGRE11 : max. compra (esperado 79.1, encontrado 75.7)
  - relatorio HGRE11 : DY recorrente (esperado 9.2, encontrado 8.4)
  - relatorio HGRE11 : P/VP (esperado 0.76, encontrado 0.77)
  - relatorio HGRE11 : cobertura (esperado 104, encontrado 94)
  - relatorio HGRE11 : margem (esperado -15.5, encontrado 20.7)
  - relatorio HGRE11 : nota (esperado 12, encontrado 11)
  - relatorio LVBI11 : valor justo (esperado 101.97, encontrado 110.93)
  - relatorio LVBI11 : max. compra (esperado 81.58, encontrado 88.75)
  - relatorio LVBI11 : DY recorrente (esperado 9.1, encontrado 9.4)
  - relatorio LVBI11 : cobertura (esperado 98, encontrado 100)
  - relatorio LVBI11 : margem (esperado -0.4, encontrado 7.7)
  - relatorio LVBI11 : nota (esperado 11, encontrado 12)
  - relatorio BTLG11 : valor justo (esperado 101.97, encontrado 108.16)
  - relatorio BTLG11 : max. compra (esperado 81.58, encontrado 86.53)
  - relatorio BTLG11 : P/VP (esperado 0.94, encontrado 0.97)
  - relatorio BTLG11 : margem (esperado 2.5, encontrado 8.1)
  - relatorio BTLG11 : nota (esperado 11, encontrado 12)
  - relatorio HSLG11 : valor justo (esperado 63.24, encontrado 88.61)
  - relatorio HSLG11 : max. compra (esperado 50.59, encontrado 70.89)
  - relatorio HSLG11 : DY recorrente (esperado 9.8, encontrado 11.2)
  - relatorio HSLG11 : P/VP (esperado 0.69, encontrado 0.79)
  - relatorio HSLG11 : margem (esperado -20.5, encontrado 14)
  - relatorio HGBS11 : valor justo (esperado 16.85, encontrado 17.74)
  - relatorio HGBS11 : max. compra (esperado 13.48, encontrado 14.19)
  - relatorio HGBS11 : P/VP (esperado 0.86, encontrado 0.85)
  - relatorio HGBS11 : margem (esperado -5.3, encontrado 0)
  - relatorio ALZR11 : valor justo (esperado 10.84, encontrado 11.51)
  - relatorio ALZR11 : max. compra (esperado 8.67, encontrado 9.21)
  - relatorio ALZR11 : P/VP (esperado 0.93, encontrado 0.92)
  - relatorio ALZR11 : cobertura (esperado 98, encontrado 99)
  - relatorio ALZR11 : margem (esperado 8.2, encontrado 13.5)
  - relatorio sem a secao 'Parecer do Advogado do Diabo'
EXIT=1
```
Todas as 131 divergências são **relatório × JSON**. Nenhuma é premissas × JSON. Parte das divergências de "margem" é falso positivo causado pelo bug 17 (ex.: KNRI11).

## Veredito quantitativo
1. **Motor: matemática correta** para DCF, Gordon, Bazin, Graham, teto e notas. O `carteira_dados.json` atual é reproduzível a partir de `premissas.json`.
2. **Publicação bloqueada:** o validador sai com exit 1 (131 divergências), e o relatório não tem a seção do Advogado do Diabo. O CIO precisa **regenerar as tabelas do relatório com `validar_dados.ps1 -Tabelas`**, em vez de manter os números das 17:22.
3. **Decidir a fonte da verdade:** as premissas atuais não refletem os ajustes que a seção 6 do relatório diz ter feito (itens 46–68). Pela regra da casa, vale o motor. Mas os LPA de **PSSA3 (5,51 × 4,40 recorrente)** e **BBDC3 (2,29 × 2,50)** decidem sozinhos os únicos vereditos COMPRAR. **Recomendo não executar PSSA3 como COMPRAR** até o LPA recorrente ser confirmado. Com LPA 4,40, o DCF cai bem abaixo do preço.
4. **Fragilidade:** o COMPRAR de PSSA3 só existe na célula Ke 13% / g 4%, com folga de R$ 0,21 (0,5%). BBDC3 e BBSE3 só passam com Ke 13%. PETR4 passa em toda a grade, mas é barrada pela nota.
5. **Correções de engenharia sugeridas** (fora do escopo deste card; não editei nada):
   - (a) `ParseNum`: tratar o "−" Unicode.
   - (b) Tolerância de rec + naoRec = pago fixa em R$ 0,005.
   - (c) No motor, `throw` para Ke fora de 0,13–0,15 e g > 0,04, em vez de corrigir em silêncio.
   - (d) Checar g < ROE no terminal.
   - (e) Status Quarentena bloqueia COMPRAR (motor e validador).
   - (f) Aplicar g ≤ 3,5% para lajes e shoppings.
   - (g) Alertar payout > 100% e |ROE 12m − ROE 5a| > 10 p.p.
   - (h) Remover a checagem morta de vacância.
6. **Correções de premissa sugeridas** (para o CIO decidir): HGRE11 (rec 0,88 × pago 0,85), KLBN4 (payout de 129%, ROE 5a e VPA), EGIE3 (VPA × ROE 5a), SAPR4 (DPA recorrente) e LPA normalizado de KLBN4 e VALE3.

```json
{
  "formulasOk": false,
  "notaFormulas": "Matemática do motor correta (DCF FCFE, Gordon, Bazin, Graham, teto, notas). false por falhas do validador (ParseNum ignora o sinal de menos Unicode; tolerância rec+naoRec frouxa; checagem de vacância morta) e por limites aplicados com correção silenciosa ou ausentes (Ke > 0,15, g > 0,04, g < ROE no terminal, status Quarentena e g <= 3,5% de lajes/shoppings fora do veredito).",
  "validador": { "verificacoes": 1471, "divergencias": 131, "exit": 1, "origem": "relatorio x JSON (premissas x JSON = 0)" },
  "inconsistencias": [
    {"ativo":"KLBN4","campo":"dpa/lpa (payout)","encontrado":"0,18/0,14 = 129%","esperado":"<= 100% ou LPA normalizado"},
    {"ativo":"KLBN4","campo":"ROE12m x roe5a","encontrado":"8,9% x 28,9%","esperado":"gap justificado; confirmar roe5a e vpa"},
    {"ativo":"VALE3","campo":"ROE12m x roe5a","encontrado":"16,0% x 30,4%","esperado":"confirmar/normalizar"},
    {"ativo":"EGIE3","campo":"ROE12m x roe5a","encontrado":"12,3% x 28,4%","esperado":"revisar vpa ou roe5a"},
    {"ativo":"PETR4","campo":"ROE12m x roe5a","encontrado":"20,4% x 29,7%","esperado":"LPA normalizado de meio de ciclo"},
    {"ativo":"BBAS3","campo":"ROE12m x roe5a","encontrado":"5,5% x 16,9%","esperado":"gap explicado (agro); monitorar"},
    {"ativo":"CMIG4","campo":"ROE12m x roe5a","encontrado":"14,0% x 20,9%","esperado":"confirmar"},
    {"ativo":"HGRE11","campo":"rec+naoRec x pago","encontrado":"0,88 + 0 = 0,88 vs 0,85","esperado":"rec+naoRec = pago (relatório: rec 0,80); cobertura 104% infla a nota em +1"},
    {"ativo":"ALZR11","campo":"rec+naoRec x pago","encontrado":"0,0857 vs 0,085","esperado":"0,085"},
    {"ativo":"SAPR4","campo":"dpa","encontrado":"0,11","esperado":"DPA recorrente decidido (relatório cita 0,30)"},
    {"ativo":"(premissas)","campo":"unidades roic x roe5a","encontrado":"roic em % (10), roe5a em fração (0,289)","esperado":"padronizar em fração"},
    {"ativo":"BBDC3","campo":"veredito relatório x JSON","encontrado":"COMPRAR*","esperado":"MANTER"},
    {"ativo":"PSSA3","campo":"veredito relatório x JSON","encontrado":"MANTER","esperado":"COMPRAR"},
    {"ativo":"VALE3","campo":"veredito/nota relatório x JSON","encontrado":"MANTER / 7,1","esperado":"MANTER — OBSERVAÇÃO / 6,5"},
    {"ativo":"ALUP4","campo":"veredito/nota relatório x JSON","encontrado":"MANTER — OBSERVAÇÃO / 6,5","esperado":"MANTER / 7,1"},
    {"ativo":"KLBN4","campo":"nota relatório x JSON","encontrado":"6,5","esperado":"5,9"},
    {"ativo":"EGIE3","campo":"DCF relatório x JSON","encontrado":"23,62","esperado":"14,42"},
    {"ativo":"FLRY3","campo":"DCF relatório x JSON","encontrado":"21,34","esperado":"10,87"},
    {"ativo":"PSSA3","campo":"DCF relatório x JSON","encontrado":"42,20","esperado":"56,23"},
    {"ativo":"HSLG11","campo":"justo relatório x JSON","encontrado":"88,61","esperado":"63,24"},
    {"ativo":"KNRI11","campo":"nota relatório x JSON","encontrado":"12/13","esperado":"10/13"},
    {"ativo":"HGRE11","campo":"nota relatório x JSON","encontrado":"11/13","esperado":"12/13"},
    {"ativo":"LVBI11","campo":"nota relatório x JSON","encontrado":"12/13","esperado":"11/13"},
    {"ativo":"BTLG11","campo":"nota relatório x JSON","encontrado":"12/13","esperado":"11/13"},
    {"ativo":"PSSA3","campo":"lpa premissas x relatório seção 6","encontrado":"5,51","esperado":"4,40 (recorrente citado)"},
    {"ativo":"BBDC3","campo":"lpa premissas x relatório seção 6","encontrado":"2,29","esperado":"2,50"},
    {"ativo":"FLRY3","campo":"lpa premissas x relatório seção 6","encontrado":"1,43","esperado":"2,50"},
    {"ativo":"HSLG11","campo":"rec/pago/vp premissas x relatório seção 6","encontrado":"0,62 / 0,65 / 110,16","esperado":"0,71 / 0,75 / 96"},
    {"ativo":"relatorio","campo":"seção Parecer do Advogado do Diabo","encontrado":"ausente","esperado":"presente"},
    {"ativo":"validar_dados.ps1","campo":"ParseNum (sinal de menos Unicode)","encontrado":"−23,9 lido como 23,9","esperado":"−23,9"},
    {"ativo":"validar_dados.ps1","campo":"tolerância rec+naoRec","encontrado":"0,0051 x max(1, pago x 10) = R$ 0,043 com pago 0,85","esperado":"R$ 0,005 fixo"},
    {"ativo":"valuation.ps1","campo":"limite Ke/g","encontrado":"max(ke,0,13) e min(g,0,04) silenciosos; sem teto de Ke 0,15","esperado":"throw fora de 0,13-0,15 e g > 0,04"},
    {"ativo":"valuation.ps1","campo":"veredito x status","encontrado":"Quarentena não bloqueia COMPRAR","esperado":"Quarentena => no máximo MANTER"}
  ],
  "sensibilidade": {
    "acoes": {
      "grade": "Ke {0,13; 0,14; 0,15} x g {0,02; 0,03; 0,04}, gIni das premissas; passa = preço <= DCF x 0,80",
      "mudaVeredito": ["BBDC3", "PSSA3", "BBSE3"],
      "detalhe": {
        "BBDC3": {"celulasOk": 3, "condicao": "só Ke 0,13", "premissaAtual": "Ke 0,14 -> não passa"},
        "PSSA3": {"celulasOk": 1, "condicao": "só Ke 0,13 e g 0,04 (= premissa atual)", "folga": "R$ 0,21"},
        "BBSE3": {"celulasOk": 2, "condicao": "Ke 0,13 e g >= 0,03", "premissaAtual": "Ke 0,14 -> não passa"},
        "PETR4": {"celulasOk": 9, "obs": "passa em toda a grade; bloqueada pela nota 6,5"}
      },
      "nuncaPassam": ["KLBN4", "CMIG4", "BBAS3", "WEGE3", "ITSA4", "ABEV3", "VALE3", "EGIE3", "FLRY3", "SAPR4", "ALUP4"]
    },
    "fiis": {
      "grade": "Ke {0,13; 0,15} x g {0,02; 0,04}; passa = preço <= justo x 0,80",
      "mudaVeredito": ["PMLL11"],
      "detalhe": {"PMLL11": {"celulasOk": 1, "condicao": "Ke 0,13 e g 0,04", "obs": "fora da política (shopping g <= 3,5%)"}},
      "nuncaPassam": ["RBVA11", "KNRI11", "HGLG11", "JSRE11", "HGRE11", "LVBI11", "BTLG11", "HSLG11", "HGBS11", "ALZR11"]
    }
  }
}
```
## FIM DO PARECER
