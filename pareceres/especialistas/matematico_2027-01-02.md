# Parecer do Matemático (Prumo) — 02/01/2027: motor de aporte v2 e revisão da metodologia

Entregas do dia (ordens do CEO), todas **sem commit**:

| Trabalho | Arquivo | Estado |
|---|---|---|
| Pontos 1 e 5 da crítica (motor) | `pareceres/revisao_metodologia_2027-01/10_prumo_motor.md` | feito; Esquadro confirmou (`11_esquadro_confere.md`) |
| Motor v2 (protótipo), simulação R$ 900/5.000/50.000, HHI, fração 0,73 do HGLG11 | `33_motor_v2.md` + `motor_v2.js` | feito; Esquadro confirmou (`35_esquadro.md`) |
| Rodada 2: assimetria, teste histórico parcial, LVBI11 fora, ativos em revisão | `33_motor_v2.md` §10 | feito; conferência do Esquadro registrada pelo CEO |
| **Publicação do motor v2** | `motor_aporte.js` (novo), `motor_aporte_v1.js` (volta atrás), `testes/motor_aporte_v2.test.js`, `41_antes_depois_aporte.md` | feito; Esquadro confirmou curva, revisão ×0,5, somas e estrito |

## Antes × depois (o que estava errado)
- **Antes:** o peso contava o preço duas vezes (qualidade com P/L e P/VP + Nota Final) e dava prêmio acima de 1; a curva de preço não era monotônica; ativo com dado em revisão ganhava g = 1,0; FII sem fator de spread.
- **Depois:** qualidade pura³ × g monotônica (1 até o teto, 0,25 no justo, piso 0,10, nunca > 1) × confiança do dado; em revisão: teto 0, g = mediana e peso ×0,5; FIIs com fator do card 04; LVBI11 fora.
- **Efeito na carteira de hoje (41):** o total por classe quase não muda (R$ 5.000: ações +R$ 10, FIIs −R$ 10); muda a divisão dentro da classe (SAPR4 72 → 20; KNRI11 159 → 0; BBDC3 129 → 194). No modo estrito nenhuma ação está abaixo do teto v2 e a sobra (R$ 519 / R$ 16.493) vem das travas.

## Correções pedidas na conferência (02/01/2027)
1. **Fallback:** o v2 liga ou desliga para a carteira inteira (só liga se algum ativo tem `val.v2` válido). No caso misto o ativo inválido recebe **g = piso 0,10 e confiança mínima (cf 0,5)**, qualidade pura: multiplicador 0,05, o menor possível, então nunca pesa mais que válido no piso (decisão do CEO; substituiu g = mediana, cf 0,75). Textos do 41, do 33 (§11) e do motor corrigidos; teste do caso misto ajustado (inclui mediana alta).
3. **R$ 5.010,84:** o motor investe aporte + caixa liberado (R$ 10,84 de proventos em trânsito); vale para ANTES e DEPOIS.

## Testes
`TZ=UTC node --test testes/*.test.js`: 627 testes, 612 ok, 0 falham, 15 "todo" que já existiam. Novos: 9 casos em `testes/motor_aporte_v2.test.js` (identidade sem `val.v2`, `val.v2` inválido, curva feita à mão, ordem de peso, em revisão, LVBI11, fator de FII, fechamento do dinheiro e teto de 10%, caso misto).

## Não confirmado
- Teste histórico completo do v2 (falta dado da época); curva por retorno implícito (irr) só em estudo.
- Data e preço do leilão das frações do HGLG11; se a fração recebe o rendimento de 15/01/2027 (o extrato da B3 dirá).
- `val.v2` das ações traz a confiança do 03 sozinha (no 33 usei o mínimo 03 × 02).

## Pendências de outros cards (não minhas)
- 03: não regravar `val.v2` com NaN; decidir se `confianca` = mínimo com a auditoria do 02.
- CEO: `app.js` exibir `auditoria.v2`; veto suspensivo do 06 vai ao Comitê.

Conhecimento atualizado: `conhecimento/matematico.md` §9 (02/01/2027).

## FIM DO PARECER
