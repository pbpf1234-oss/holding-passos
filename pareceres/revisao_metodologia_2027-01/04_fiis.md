# Parecer do Card 04 (Mesa FIIs) — ponto 4 da revisão da metodologia (01/01/2027)

> **Nota de 02/01/2027 (adendo do CEO):** este arquivo foi superado em pontos-chave por `31_fiis_v2.md`: (a) régua do spread agora **líquida de IR** (não bruta); (b) **sem bônus acima de 1,00** e expoente 3 mantido; (c) Gordon vira "valor de referência", nunca teto; (d) **correção:** JURO11 `pago` 0,00 não é preenchimento, é mês sem distribuição real (12m R$ 8,50). Os fatores 1,25/1,00/0,60/0,30 da §6 **não devem ser usados**. Premissas (adendo, regra 6) estão registradas antes do veredito em `31_fiis_v2.md` §1–§2.

Só PROPOSTA + SIMULAÇÃO. Não alterei `premissas.json`, `valuation.ps1`, `motor_aporte.js` nem `carteira_dados.json`.
Simulação em cópia: `C:/Users/User/AppData/Local/Temp/claude/s/020317482363/scratchpad/sim04.js` (lê os arquivos do repositório, só leitura; fora do commit).
Base de dados: `carteira_dados.json`/`premissas.json` de 29/12/2026 (preços de 23–29/12/2026; VP dos informes de out–nov/2026), `fii_indexadores.json` (relatórios gerenciais out–nov/2026).

## 1. Resumo (o que a mesa conclui)
1. **O Gordon dos FIIs não é o maior problema.** Recalculado por segmento (Ke e g coerentes), o justo muda pouco (−9% a +9%). O que pesa de fato é outra coisa: para FII o "teto" (Gordon × 0,80) fica entre **0,39 e 0,69 do VP** em todos os 13 de tijolo, ou seja, **nunca é alcançado**. Quem define "Nível 1 / abaixo do teto" é o atalho `P/VP ≤ 1,00` (`motor_aporte.js:155`), que vale para quase todos. Na prática o preço não entra no peso do FII (confirma o item 2 dos fatos do CEO).
2. **Melhor régua de preço para FII de tijolo: spread do retorno real implícito sobre a NTN-B longa.** Retorno real implícito = rendimento recorrente ÷ preço + g, deflacionado pela inflação longa; compara-se com a NTN-B (IPCA+ 7,2%). É honesto, usa só dado oficial e mostra quem está barato de verdade (tabela 3).
3. **Ke 14% nominal não é ilegítimo**, mas estava sem justificativa escrita. Coerente: NTN-B longa 7,2% real + prêmio por segmento (2,0–3,0 pp) + inflação longa 4,0% = Ke de 13,6% a 14,6%. Já o **g = 2% nominal** implica renda real caindo ~2% ao ano mesmo em contrato 88% IPCA: é conservador demais para logística e correto para laje.
4. **Papel:** o Gordon não serve (renda flutua com CDI/IPCA, VP estável). Proponho **P/VP justo = rendimento recorrente normalizado pelo ciclo ÷ retorno exigido**. Como sinal, não como trava. Achado: com a Selic indo de 13,75% para ~11,4% (Focus), os fundos de CDI perdem ~2,2 pp de rendimento sobre o VP.
5. **Trava P/VP > 1,00 do Papel: manter** (parecer da mesa abaixo; é regra do dono).
6. **Achados de dados que pedem correção antes de qualquer mudança de método:** LVBI11 ainda aparece com preço e Gordon próprios, mas a fusão com o HGLG11 foi **concluída em 14/12/2026** (troca 0,73155207316; `premissas.json`, campo `cri` do HGLG11); HGLG11 usa `rec` 1,04 que é **estimativa do especialista** (piso 0,84); JURO11 tem `pago` 0,00 e `naoRec` −0,75, que é valor de preenchimento, não dado.

## 2. Macro usada (com fonte e data)
| Parâmetro | Valor | Fonte |
|---|---|---|
| NTN-B longa (IPCA+ 2040/2050) | 7,2% real | Tesouro Transparente, base 28/12/2026: 2040 7,26 · 2050 7,21; pág. Tesouro Direto 26/12: 7,22 / 7,16 (`conhecimento/renda-fixa.md`) |
| Inflação longa | 4,0% | Focus 18/12/2026: 2028 4,07 · 2029 4,00 · 2030 3,95 (`conhecimento/renda-fixa.md`) |
| IPCA 12m / 2027 | 4,82% (nov) / 5,38% | BCB SGS 433; Focus 18/12 |
| Selic / CDI | 13,75% / 13,65% | Copom 283 (09/12/2026); Selic fim 2027 12,75%, 2028 11,0%, 2029 10,5% (Focus) |
| CDI médio 3 anos à frente | ≈ 11,4% | média de 12,75 · 11,0 · 10,5: **cálculo da mesa** |
| IR sobre título público | 15% (prazo longo) | regra geral; a isenção do rendimento de FII para pessoa física depende das condições da lei: **confirmar com Leao/Fisco** (não conferi nesta rodada) |

## 3. Tijolo — método por segmento, fórmulas e dados exigidos
Fórmula-base (igual ao motor): `justo = Rec×12×(1+g)/(Ke−g)`; `teto = justo × 0,80` (piso de 20% mantido). A mudança é **como Ke e g nascem**:
- `Ke = (1 + NTN-B real + prêmio do segmento) × (1 + inflação longa) − 1`
- `g = inflação longa × fatia do contrato indexada ao IPCA − fricção de 1,0 pp` (vacância estrutural, comissão, capex), sem ganho real embutido.

| Segmento | Prêmio s/ NTN-B | Ke nominal | g nominal | Dado oficial que o método exige (relatório gerencial/informe) |
|---|---|---|---|---|
| Logística | 2,0 pp | 13,6% | 2,5% (88% IPCA no HGLG11) | vacância física/financeira, WAULT, % IPCA, aluguel vigente × mercado (HGLG11: ~18% abaixo do pedido, relatório), **cap rate implícito** = NOI anualizado ÷ (valor de mercado + dívida − caixa), R$/m² pago × custo de reposição (HGLG11 compra recente a R$ 4.762/m² com cap 9,5%; mercado precifica a carteira a R$ 3.306/m², `conhecimento/fii-logistica.md`) |
| Shopping | 2,5 pp | 14,1% | 2,5% | vendas/m² e SSS, taxa de ocupação, inadimplência, NOI por ABL, reservas a distribuir (HGBS11: reavaliação +2,36% no FR de 29/12, só contábil) |
| Lajes | 3,0 pp | 14,6% | 1,5% | vacância, prazo de vencimento, revisionais, R$/m² pago × mercado (HGRE11 comprou a R$ 19.655–25.800/m², cap 7,8–8,4%, `conhecimento/fii-lajes.md`) |
| Renda urbana (atípico) | 2,5 pp (RBVA11 3,0) | 14,1% / 14,6% | ALZR11 3,0%, HGRU11 2,5%, RBVA11 2,0% | concentração de inquilino (RBVA11: Cogna 23,2% da receita após a venda de 29/12), WAULT, % IPCA, garantias |
| Híbrido | 2,5 pp | 14,1% | 2,0% | mix lajes/logística/recebíveis; cada parte pelo seu método (KNRI11: recorrente 0,905 só em nov/26, histórico de 0,78–0,92) |

**Cap rate implícito e custo de reposição:** só consegui números **oficiais por transação** (acima). Cap rate da carteira inteira (NOI) e R$/m² de reposição por fundo **não estão nos arquivos do repositório**: NÃO CONFIRMADO para os 13. Não estimei. Proponho que cada especialista (logística, lajes, shopping, renda urbana) grave `capRate`, `valorM2Mercado`, `custoReposicaoM2` com fonte e data em `analises/<T>.json` antes de usar como critério.

### Tabela 3A — Tijolo: teto atual × proposto e régua de preço (preços de 23–29/12/2026)
`spread` = retorno real implícito (rec×12/preço + g, deflacionado por 4,0%) menos NTN-B 7,2%. `Δ` = mudança do justo.

| Ticker | Preço | VP | P/VP | Rec/mês | Justo atual | Teto atual | Justo proposto | Teto proposto | Δ justo | Spread s/ NTN-B |
|---|---|---|---|---|---|---|---|---|---|---|
| HGLG11 | 149,72 | 166,91 | 0,90 | 1,04 (est.) | 106,08 | 84,86 | 115,58 | 92,46 | +9,0% | −0,4 pp |
| BTLG11 | 98,60 | 106,20 | 0,93 | 0,82 | 83,64 | 66,91 | 91,13 | 72,90 | +9,0% | +1,2 pp |
| HSLG11 | 78,76 | 110,16 | 0,71 | 0,74 | 75,48 | 60,38 | 82,24 | 65,79 | +9,0% | +2,5 pp |
| LVBI11 (fundido) | 102,50 | 120,08 | 0,85 | 0,76 | 77,52 | 62,02 | — retirar | — | — | — |
| PMLL11 | 100,24 | 120,14 | 0,83 | 0,90 | 91,80 | 73,44 | 95,53 | 76,42 | +4,1% | +2,0 pp |
| HGBS11 | 18,00 | 20,63 | 0,87 | 0,123 | 12,55 | 10,04 | 13,06 | 10,44 | +4,0% | −0,6 pp |
| XPML11 | 92,35 | 105,27 | 0,88 | 0,74 | 75,48 | 60,38 | 78,55 | 62,84 | +4,1% | +0,8 pp |
| HGRE11 | 111,89 | 149,89 | 0,75 | 0,85 | 86,70 | 69,36 | 78,98 | 63,19 | −8,9% | −0,7 pp |
| JSRE11 | 59,74 | 101,45 | 0,59 | 0,53 | 54,06 | 43,25 | 49,25 | 39,40 | −8,9% | +0,8 pp |
| ALZR11 | 9,85 | 10,54 | 0,93 | 0,082 | 8,36 | 6,69 | 9,14 | 7,31 | +9,3% | +1,7 pp |
| HGRU11 | 119,30 | 127,39 | 0,94 | 0,77 | 78,54 | 62,83 | 81,73 | 65,38 | +4,1% | −1,0 pp |
| RBVA11 | 7,62 | 10,59 | 0,72 | 0,066 | 6,73 | 5,38 | 6,41 | 5,13 | −4,8% | +1,1 pp |
| KNRI11 | 158,50 | 163,67 | 0,97 | 0,905 | 92,31 | 73,85 | 91,64 | 73,31 | −0,7% | −2,4 pp |

Leituras:
- **Nenhum tijolo tem preço ≤ teto proposto** (o mais perto é HSLG11: 78,76 contra teto 65,79 e justo 82,24). O teto de 20% sobre um Ke já exigente é duplo conservadorismo, mas é o piso de política (`CLAUDE.md`: "O piso de 20% continua valendo para FIIs"): **DECISÃO DO DONO** se quiser reduzir a margem dos FIIs (sensibilidade: margem 10% → teto proposto ×1,125).
- **Sensibilidade do HGLG11 ao recorrente:** justo com rec 0,84 (piso) = **R$ 93,35**; 1,00 = R$ 111,13; 1,04 = R$ 115,58; 1,17 (o que pagou) = R$ 130,02. A estimativa de 1,04 não é número oficial; **não usar 1,04 para teto** até o gerencial de dez/26 (ver pendências). Proponho rodar 3 cenários (pessimista = piso/recorrente 12m; base = média dos 6 meses; otimista = guidance oficial), como pede a crítica (ponto 2, aplicado aos FIIs).
- Sobe o justo de logística (+9%) porque o g passa de 2,0% para 2,5% (contrato 88% IPCA) e o Ke cai de 14,0% para 13,6%. Cai o das lajes (−8,9%) porque g = 1,5% e Ke 14,6% (vacância e revisionais). O HGRE11 ainda tem a 10ª emissão a R$ 146,71 (FNET 1422665, 29/12) com ~20% de cotas novas sem efeito no recorrente conhecido: **não confirmado**.
- **Ke isento (sensibilidade):** o rendimento de FII é isento para pessoa física (condições a confirmar), enquanto a NTN-B paga 15% de IR. Comparando com a NTN-B líquida (11,5% × 0,85 = 9,8%), o Ke poderia ser ~11,8%–12,9%, abaixo do mínimo de 13% de `valuation.ps1` (limite rígido). Com esse Ke o justo sobe 25–30% (HGLG11 R$ 136,89; BTLG11 R$ 107,93; HSLG11 R$ 97,40; PMLL11 R$ 112,22; ALZR11 R$ 10,82). **Não recomendo adotar agora:** mexe em limite rígido e na base tributária. **DECISÃO DO DONO + LEVAR AO COMITÊ** (com parecer do Leao/Fisco sobre a isenção).

## 4. Papel e FI-Infra — VP, crédito, spread, duration, indexador
**Por que não Gordon:** a renda acompanha CDI/IPCA e o VP fica estável (HGCR11 VP R$ 97,40–99,58 em 2026); crescimento em perpetuidade não faz sentido. Proponho:
- `y0 = Rec×12 ÷ VP` (rendimento recorrente sobre o patrimônio).
- **Ajuste de ciclo** (só com composição oficial em `fii_indexadores.json`): `y1 = y0 + %CDI × (CDI médio 3a − CDI hoje) + %IPCA × (IPCA longo − IPCA hoje)`, com CDI 13,75% → 11,4% e IPCA 5,2% → 4,0%.
- `P/VP justo = y1 ÷ Ke_papel`, `Ke_papel = NTN-B nominal (11,5%) + 1,5 pp de crédito/liquidez = 12,7%`.
- Dados exigidos no gerencial: composição por indexador e spread médio (IPCA+ / CDI+), **LTV médio ponderado**, concentração top 5 devedores, % high yield, inadimplência/watchlist, **duration da carteira** e do passivo, percentual de caixa, performance provisionada, reserva e extraordinário.

### Tabela 4A — Papel (P/VP justo = sinal, não trava; teto preço = VP × min(1,00; justo))
| Ticker | Preço | VP | P/VP | Rec/mês | Pago | Cob. | CDI% / IPCA% (base) | y0 (rec/VP) | Ajuste ciclo | P/VP justo (Ke 12,7%) | Teto atual | Teto proposto (ciclo) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HGCR11 | 89,53 | 98,74 | 0,91 | 0,96 | 1,00 | 96% | 15,6 / 81,9 (CRI, nov/26) | 11,7% | −1,35 pp | 0,81 | 78,34 | 80,22 |
| AFHI11 | 93,52 | 96,49 | 0,97 | 0,79 | 0,97 | 81% | 26,1 / 72,9 (CRI, out/26; nov não publicado) | 9,8% | −1,49 pp | 0,66 | 64,46 | 63,34 |
| KNSC11 | 8,63 | 8,87 | 0,97 | 0,087 | 0,08 | 109% | 35,2 / 57,8 (PL, nov/26) | 11,8% | −1,52 pp | 0,81 | 7,10 | 7,16 |
| KNCR11 | 104,31 | 102,40 | **1,02** | 0,95 | 1,00 | 95% | 92,9 / 0,1 (PL, nov/26) | 11,1% | −2,18 pp | 0,70 | 77,52 | 72,15 |
| CDII11 | 91,37 | 97,42 | 0,94 | 1,00 | 1,00 | 100% | **sem composição** | 12,3% | — | sem dado | 81,60 | sem dado |
| JURO11 | 93,55 | 100,10 | 0,93 | 0,75 | 0,00 (?) | sem dado | **sem composição** | 9,0% | — | sem dado | 61,20 | sem dado |
| IFRI11 | 85,82 | 92,40 | 0,93 | 1,00 | 1,00 | 100% | **sem composição** | 13,0% | — | sem dado | 81,60 | sem dado |

Leituras (honestas sobre o que a conta diz e não diz):
- **Todo Papel com composição oficial fica acima do "justo" pela regra pré-IR** (preço/justo 1,1–1,5). É sensível ao Ke: pela regra **com isenção** (Ke_papel 11,3%) o justo sobe para HGCR11 0,92, KNSC11 0,91, KNCR11 0,79, AFHI11 0,74. Conclusão robusta: **o Papel não está barato hoje em P/VP 0,91–0,97; o desconto de 3–9% já é quase todo "prêmio de ciclo"**. Isso sustenta manter Papel no piso do bloco (30%) e **não deslizar para 40%** até o P/VP cair abaixo de ~0,85 com spread gordo (regra da casa: "P/VP < 1,00 e spread gordo").
- O rendimento do KNCR11 sobre o preço (10,9%) está **abaixo do CDI (13,65%)**: quem compra a P/VP 1,02 paga ágio por um rendimento menor que o do título público (mesmo com isenção, o CDI líquido de 15% é ~11,6%). Isso confirma a trava do dono.
- **Duration/crédito:** só há duration publicada por fundo para JURO11 (3,0 anos; −1,5% na cota para +0,5 pp de NTN-B, `conhecimento/fii-infra.md`). Para HGCR11/AFHI11/KNSC11/KNCR11 não achei duration oficial: **NÃO CONFIRMADO**. LTV médio: HGCR11 46% (gestora, out–nov/26); AFHI11, KNSC11, KNCR11 só por operação (`conhecimento/fii-papel.md`).
- **HGCR11:** IPCA+ médio da carteira caiu de 10,0% (out) para 8,3% (nov) e o spread médio de 1,9% para 0,9%, **sem explicação no relatório**. Antes de subir o teto, perguntar à gestora (`conhecimento/fii-papel.md`).
- CDII11/JURO11/IFRI11: a composição por indexador não foi levantada (`fii_indexadores.json` = null). Tarefa para o especialista de FI-Infra antes de aplicar o método.

## 5. Trava P/VP > 1,00 do Papel — parecer (DECISÃO DO DONO)
**Manter como está.** Razões: (a) hoje o único afetado é o KNCR11 (P/VP 1,02, cobertura 95%, rendimento sobre o preço 10,9% contra CDI 13,65%): o ágio não é pago por nada; (b) a trava é simples de auditar e protege o dono contra o erro mais caro do Papel (pagar ágio numa classe cuja renda vai cair na virada do ciclo: −2,2 pp no CDI pelo Focus); (c) a crítica tem ponto técnico (P/VP 1,00 não é um "valor justo" universal; fundo de gestão ativa com spread alto pode merecer 1,02–1,05), mas o ganho de flexibilizar é pequeno e o custo de errar é grande.
Se o dono quiser flexibilizar mesmo assim, a versão **humanizada** que a mesa aceitaria: trava em **1,00** para CDI e em **1,00 + (spread real s/ NTN-B ≥ +2 pp)** nunca acima de 1,03 para IPCA, com cobertura ≥ 100% e LTV ≤ 55%. **LEVAR AO COMITÊ / DECISÃO DO DONO** (mudança de regra do dono).

## 6. Simulação dos pesos dentro do grupo (fator de preço aplicado a FII)
Motor atual: `peso = nota³ × fRisco` (nota do Cerrado de FII de 0–13 usada crua, fRisco = teto do consenso ÷ 10). Proposta de fator de preço, **sem zero**: spread ≥ 2,0 pp → **1,25**; 1,0–2,0 → **1,00**; 0–1,0 → **0,60**; < 0 → **0,30**. Só muda o peso relativo dentro de Tijolo; as metas de classe e a banda Tijolo/Papel ficam como estão.

### Tabela 6A — Tijolo (elegíveis; LVBI11 fora por fusão)
| Ticker | Nota | Teto consenso | Spread | Fator | % atual | % proposto | Δ pp |
|---|---|---|---|---|---|---|---|
| BTLG11 | 12 | 5% | +1,2 | 1,00 | 15,1 | 24,5 | +9,3 |
| ALZR11 | 11 | 4% | +1,7 | 1,00 | 9,3 | 15,1 | +5,7 |
| PMLL11 | 11 | 3% | +2,0 | 1,00 | 7,0 | 11,3 | +4,3 |
| HSLG11 | 9 | 2% | +2,5 | 1,25 | 2,6 | 5,2 | +2,6 |
| RBVA11 | 10 | 1% | +1,1 | 1,00 | 1,8 | 2,8 | +1,1 |
| JSRE11 | 12 | 3% | +0,8 | 0,60 | 9,1 | 8,8 | −0,3 |
| XPML11 | 11 | 5% | +0,8 | 0,60 | 11,7 | 11,3 | −0,4 |
| HGBS11 | 11 | 2% | −0,6 | 0,30 | 4,7 | 2,3 | −2,4 |
| HGRU11 | 10 | 3% | −1,0 | 0,30 | 5,3 | 2,5 | −2,7 |
| HGRE11 | 12 | 3% | −0,7 | 0,30 | 9,1 | 4,4 | −4,7 |
| KNRI11 | 10 | 6% | −2,4 | 0,30 | 10,5 | 5,1 | −5,4 |
| HGLG11 | 11 | 6% | −0,4 | 0,30 | 14,0 | 6,8 | −7,2 |

Leitura: o fator de preço redireciona aporte de HGLG11/KNRI11/HGRE11 (pagando caro em retorno real) para BTLG11, ALZR11, PMLL11 e HSLG11 (mais baratos). **Cuidado de consenso:** o HGLG11 é o maior fundo do bloco e fica com fator 0,30 só porque o recorrente de 1,04 é estimativa e o spread de −0,4 pp sai dessa estimativa; com o recorrente oficial (se chegar perto de 1,17 pago, spread ≈ +0,9 pp, fator 0,60). **Não mexer no HGLG11 antes do gerencial oficial de dez/26.** O teto de exposição do consenso (6%, 5%...) continua valendo como limite (o motor já lê `tetoExposicaoPct`).
Papel (elegíveis, KNCR11 fora pela trava): com o mesmo tipo de fator (preço ÷ justo do ciclo), o peso migra de JURO11 (dado incompleto) e AFHI11 para CDII11 e IFRI11 **só se o dono quiser usar Papel sem composição oficial**; **não recomendo simular Papel até existir composição de CDII11/JURO11/IFRI11** (ver §4). Hoje o Papel segue 100% no peso atual (HGCR11 34,3% · KNSC11 26,7% · CDII11 17,8% · JURO11 11,3% · AFHI11 5,3% · IFRI11 4,5%).

## 7. Ponto a ponto da crítica externa (lado FIIs)
| # | Ponto | Recomendação da mesa | Marca |
|---|---|---|---|
| 1 | Fator de preço no peso (exceção p/ rebalanceamento) | **ACEITAR para FII com ajustes:** âncora = spread real s/ NTN-B (tijolo) e P/VP justo do ciclo (papel), sem fator 0×, mínimo 0,30; o fator de cima 1,25 em vez de 1,50 (FII não tem cauda de 50%). Manter o atalho `P/VP ≤ 1` só como rótulo, **não** como "abaixo do teto". | LEVAR AO COMITÊ |
| 2 | Ke por ativo, cenários | **ACEITAR:** Ke por segmento (tabela §3), g ligado à fatia IPCA do contrato, 3 cenários de recorrente. **Rejeitar** "DCF < 10% do preço = bloqueia aporte" para FII (o FII não tem DCF; Gordon é referência): bloqueio total contraria a REGRA SUPREMA. Usar como sinal de "valuation inconsistente" para reduzir peso, nunca zerar. | LEVAR AO COMITÊ |
| 3 | Bazin/Graham | Não se aplica a FII (Bazin/Graham não existem no motor de FII). Sem parecer. | — |
| 4 | Método por segmento | **ACEITAR** (§3, §4). Falta dado oficial de cap rate e custo de reposição por fundo (não confirmado); tarefa para os especialistas. | LEVAR AO COMITÊ |
| 4b | Questiona trava P/VP > 1,00 | **REJEITAR** remover; discutir só a versão humanizada (§5). | DECISÃO DO DONO |
| 5 | qualidade³ concentra | **ACEITAR em parte:** para FII a nota 0–13 entra crua e cúbica (nota 13 pesa 2,2× a nota 10, pois 1,3³ = 2,2). Sugiro usar `nota/13×10` e expoente 2, para não concentrar no topo; o `fRisco` do consenso já dosa. Não contar valuation duas vezes: a nota do Cerrado de FII já inclui o critério 13 (P/VP ≤ 1): **retirar o critério 13 do peso** se o fator de preço entrar. | LEVAR AO COMITÊ |
| 6 | Veredito operacional pelo preço do dia | **ACEITAR:** mostrar no app "spread s/ NTN-B" (tijolo) e "P/VP justo do ciclo" (papel) com o preço vivo, sem recalcular o Comitê. | LEVAR AO COMITÊ |

## 8. Pendências e o que NÃO foi confirmado
- **Cap rate implícito e custo de reposição por fundo:** só transações pontuais (HGLG11, HGRE11, BRCR11 fora da carteira). Carteira inteira: não confirmado.
- **Recorrente real do HGLG11 pós-fusão** (1,04 é estimativa; piso 0,84; guidance 1S27 não confirmado). Pendem os gerenciais de dez/26 de HGLG11, RBVA11 (efeito da venda de São Luís: recorrente ~0,062), HGRE11 (10ª emissão, destino dos recursos).
- **JURO11:** `pago` 0,00 e `naoRec` −0,75 parecem preenchimento; cobertura indefinida. Corrigir na fonte (FI-Infra) antes de simular.
- **Composição por indexador** de CDII11, JURO11, IFRI11 (nulos em `fii_indexadores.json`) e AFHI11 de nov/26 (só out/26).
- **Isenção de IR do FII para pessoa física** e suas condições: não revalidada nesta rodada (Leao/Fisco).
- **LVBI11:** retirar de carteira/radar e do grupo Tijolo (fusão concluída em 14/12/2026); hoje ainda gera "Gordon" e nota 11 no peso do grupo (estou tratando como item de limpeza para o CEO/Prumo, não alterei nada).
- Premissas da mesa (prêmios por segmento 2,0–3,0 pp, fricção 1,0 pp, 1,5 pp de crédito no Papel, fatores 1,25/1,00/0,60/0,30) são **julgamento da mesa**, sem fonte oficial: calibrar no Comitê.
- Não consultei os especialistas de FIIs por Agent nesta rodada; usei as memórias deles em `conhecimento/fii-*.md` (datas e FNET citados acima).

```json
{
  "revisao_fiis": {
    "data": "2027-01-01",
    "macro": { "ntnbReal": 7.2, "inflacaoLonga": 4.0, "cdiHoje": 13.75, "cdiMedio3a": 11.4, "kePapelPreIR": 12.7 },
    "tijolo": {
      "keSegmento": { "Logística": 0.136, "Shoppings": 0.141, "Lajes Corporativas": 0.146, "Renda Urbana": 0.141, "Híbrido": 0.141 },
      "gSegmento": { "Logística": 0.025, "Shoppings": 0.025, "Lajes Corporativas": 0.015, "Renda Urbana": 0.025, "Híbrido": 0.02 },
      "tetoProposto": { "HGLG11": 92.46, "BTLG11": 72.90, "HSLG11": 65.79, "PMLL11": 76.42, "HGBS11": 10.44, "XPML11": 62.84, "HGRE11": 63.19, "JSRE11": 39.40, "ALZR11": 7.31, "HGRU11": 65.38, "RBVA11": 5.13, "KNRI11": 73.31 },
      "tetoAtual": { "HGLG11": 84.86, "BTLG11": 66.91, "HSLG11": 60.38, "PMLL11": 73.44, "HGBS11": 10.04, "XPML11": 60.38, "HGRE11": 69.36, "JSRE11": 43.25, "ALZR11": 6.69, "HGRU11": 62.83, "RBVA11": 5.38, "KNRI11": 73.85 },
      "spreadNTNB_pp": { "HSLG11": 2.5, "PMLL11": 2.0, "ALZR11": 1.7, "BTLG11": 1.2, "RBVA11": 1.1, "JSRE11": 0.8, "XPML11": 0.8, "HGLG11": -0.4, "HGBS11": -0.6, "HGRE11": -0.7, "HGRU11": -1.0, "KNRI11": -2.4 }
    },
    "papel": {
      "pvpJustoCiclo": { "HGCR11": 0.81, "AFHI11": 0.66, "KNSC11": 0.81, "KNCR11": 0.70, "CDII11": null, "JURO11": null, "IFRI11": null },
      "travaPvp1": "manter (decisao do dono)"
    },
    "limpeza": ["LVBI11 fundido no HGLG11 em 14/12/2026", "JURO11 pago=0/naoRec=-0,75", "HGLG11 rec=1,04 e estimativa (piso 0,84)"],
    "levarAoComite": ["fator de preco FII (spread real s/ NTN-B; P/VP justo do ciclo)", "Ke e g por segmento", "3 cenarios de recorrente", "exibir spread/P-VP justo no app"],
    "decisaoDoDono": ["manter ou humanizar a trava P/VP > 1,00 do Papel", "margem de 20% nos FIIs", "Ke abaixo de 13% (FII isento de IR)"]
  }
}
```

## FIM DO PARECER
