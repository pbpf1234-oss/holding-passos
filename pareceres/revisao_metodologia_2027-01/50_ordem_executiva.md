# 50 — Ordem executiva do dono (02/01/2027): auditar e reestruturar o valuation da v106

Palavras do dono (resumo dele, literal): "auditar e reestruturar o valuation de todas as ações e FIIs da v106. Meta: avaliações realistas e auditáveis, sem forçar teto para cima nem colar na cotação." Princípio: **"ser conservador não é presumir deterioração sem evidência."**

## Regras desta rodada (valem para todos)
- **Nada em produção.** A v106 fica como está (ponto de volta: tag git `v106-motor-novo`). Não mexer em `valuation.ps1`, `valuation_v2*.js`, `fiis_v2*.js`, `motor_aporte*.js`, `app.js`, `pagina_acao.js`, `carteira_dados.json`, `premissas.json`. Código novo só em arquivos novos `*_v3*.js` e testes novos `testes/*_v3*.test.js`; saídas em `pareceres/revisao_metodologia_2027-01/5x_*.md` e `saida/`.
- Produção só depois de: conferência independente do Esquadro + contraponto do 06 + **aprovação expressa do dono**.
- Toda premissa com **fonte oficial, data e motivo**. Nada genérico quando existe dado do próprio ativo. **Não punir o mesmo risco duas vezes** (ex.: margem de segurança + fade + confiança + "em revisão" + fator do consenso sobre o mesmo risco).
- **Queda de lucro só com prova** (documento, evento datado). Sem convergência automática do ROE.
- Tesouro IPCA+ é **custo de oportunidade**, não valor justo. Retorno real **geométrico**: (1 + nominal) ÷ (1 + IPCA) − 1.
- Trava P/VP > 1,00 do Papel: **não mexer**. Motor de aporte: **não alterar** metas, limites, pesos, bandas, redistribuição nem quarentena — só simular.
- Cada entrega termina com `## FIM` e o que **não** foi confirmado.

## Quem faz o quê
| Item da ordem | Quem | Entrega |
|---|---|---|
| 2 — BBSE3 (prioridade): capital, payout, contratos com o BB (datas, comissões, exclusividade), cenários de renovação, renegociação e perda, com fonte oficial | **Ancora** (seguros) | `51_bbse3_contratos_ancora.md` (também PSSA3: o que sustenta o ROE) |
| 1 e 2 — auditoria das premissas das 15 ações: fonte/data/motivo, eventos não recorrentes (normalização de lucro e caixa), onde há dupla punição, onde a queda de lucro não tem prova | **02** | `52_auditoria_premissas_acoes_02.md` |
| 2, 6 e 8 (ações) — modelo por setor justificado, sem fade automático do ROE, lucro/caixa normalizados, revisão de Ke/WACC, g, perpetuidade e do "menor entre Bazin e DCF"; pessimista/base/otimista, sensibilidade e margem por ativo; relatório por ativo com teto **antes da v106 / v106 / novo**, impacto isolado de cada premissa; **por que nenhuma das 15 ficou abaixo do teto** | **03** (usa 51 e 52) | `valuation_v3.js` + testes + `53_acoes_v3.md` |
| 3, 6 e 8 (FIIs) — método por segmento; recorrente normalizado (não um mês); reajuste real dos contratos; NAV, NOI e cap rate sem dupla contagem; **KNRI11 prioridade**: fundamentar 1,5% e 2,6%, Biosquare (R$ 0,11) fora do base, cenários com e sem; Papel por método de crédito; trava intacta; rever os 2 p.p. fixos do preço de conforto | **04** | `fiis_v3.js` + testes + `54_fiis_v3.md` |
| 4, 5 e 9 — retorno real geométrico em todo lugar; definição única dos campos (valor justo, teto, conforto, cotação, potencial, retorno nominal e real, confiança); simulação do aporte com os números novos **sem mudar o motor**, explicando cada ativo elegível que recebe zero; teste histórico sem dado do futuro (só o que se sabia na data) | **Prumo** | `55_campos_e_simulacao_prumo.md` + testes |
| 7 — refaz as contas de forma independente (amostra de ações e FIIs, BBSE3 e KNRI11 inteiras) | **Esquadro** | por mensagem ao CEO → `56_esquadro.md` |
| 7 — questiona otimismo **e** pessimismo, caça dupla punição | **06** | `57_advogado.md` |
| 8 e 10 — relatório consolidado ao dono, ponto de volta | **CEO** | `58_relatorio_dono.md` |

Ordem: Ancora e 02 primeiro (insumos) → 03 e 04 (podem começar o esqueleto já) → Prumo → Esquadro e 06 → CEO.
