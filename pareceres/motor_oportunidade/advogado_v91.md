# Parecer do 06 (Advogado do Diabo) sobre o motor de aporte v91 (29/12/2026)

**Veredito: PODE FICAR.** Nenhum arquivo do repositório foi alterado. Quatro observações abaixo, nenhuma impede o aporte de hoje.

Como conferi: li `motor_aporte.js` (linhas 241-290, verba por classe) e rodei o motor real (`planoAporte`) em Node com `carteira_dados.json` + `oportunidade.json` de hoje, saldo livre 0 e trânsito fora, como o app faz. Para os aportes seguidos, apliquei as compras de cada rodada às quantidades e rodei a seguinte, com os mesmos preços (cotação parada). O script da simulação está só na minha pasta temporária.

## 1. A conta da verba (sPiso, sOp, metaRest, sMeta) está certa?
Sim. Cada degrau só usa o que o anterior deixou:
- `sPiso` encolhe os pisos se eles passarem do investível. `sOp` limita a oportunidade ao `restoPiso`. `metaRest` desconta o que o piso e a oportunidade já deram à classe, e `sMeta` limita a meta ao `restoOp`.
- Logo, a soma das verbas nunca passa do investível. A sobra só nasce de arredondamento de cota inteira ou de teto, e a cascata e a "última gota" a reaproveitam.
- Resultado medido: sobra R$ 0,00 em todas as 20 rodadas simuladas (R$ 150, 300, 900 e 5.000). Nenhuma passou de R$ 0,01.
- Ressalva: `opCl` usa o passo (2/3 do espaço até o teto), mas não olha o teto de setor nem o limite do Papel. Se o setor ou o Papel travarem, o dinheiro volta como `sobraCl`, cai na cascata e na última gota. Os limites continuam respeitados e a sobra ficou em 0, então isso é só uma ineficiência teórica.

## 2. Vários aportes seguidos: alguma classe fica sem aporte?
**6 aportes de R$ 900, cada um comprando o plano do anterior** (% da classe no fim de cada rodada; meta 35 / 15 / 25 / 22 / 3):

| Rodada | Ações | Tesouro | Internacional | FIIs | Bitcoin | Oportunidade nessa rodada |
|---|---|---|---|---|---|---|
| 1 | 36,21 | 15,00 | 23,90 | 21,95 | 2,94 | BBDC3 R$ 104,56; HGCR11 R$ 177,74 |
| 2 | 35,27 | 15,06 | 24,37 | 22,30 | 3,00 | BBDC3 R$ 52,28; HGCR11 R$ 88,87 |
| 3 | 35,12 | 15,00 | 24,74 | 22,15 | 3,00 | BBDC3 R$ 39,21; HGCR11 R$ 88,87 |
| 4 | 35,09 | 15,05 | 24,81 | 22,05 | 3,00 | BBDC3 R$ 39,21 |
| 5 | 35,09 | 15,01 | 24,87 | 22,03 | 3,00 | BBDC3 R$ 26,14; HGCR11 R$ 88,87 |
| 6 | 35,09 | 14,99 | 24,92 | 21,99 | 3,00 | BBDC3 R$ 39,21 |

- Com R$ 900, **nenhuma classe fica sem aporte**: todas recebem dinheiro em todas as rodadas (ações de R$ 105 a R$ 316; Tesouro de R$ 130 a R$ 253; Internacional de R$ 229 a R$ 250; FIIs de R$ 188 a R$ 258; Bitcoin de R$ 27 a R$ 34).
- A oportunidade ultrapassa a meta só na rodada 1 (Ações 36,2%, longe do máximo de 40%) e as classes voltam para a meta em 2 a 3 rodadas. O passo inteiro encolhe sozinho conforme o ativo se aproxima do teto calibrado dele.
- Piso da banda: nunca foi preciso, porque todas as classes começam dentro da banda. Nos testes pequenos nenhuma classe cruzou o mínimo (Internacional 20%, Bitcoin 2%).
- **Ressalva com aportes pequenos.** Com R$ 150 por mês, a oportunidade (BBDC3, HGCR11) consome quase tudo: o Internacional fica **sem nenhuma compra em 3 das 6 rodadas** (1, 2 e 4), e Ações sobem para 39,5% (máximo 40%) enquanto o Internacional fica em 22,7% (meta 25%). Com R$ 300, o Internacional pulou 1 rodada de 6 (a rodada 1). Tudo dentro da banda e do que o dono pediu ("mesmo que custe uma carteira milimetricamente nas metas"), mas é o efeito colateral esperado. Hoje, com R$ 900 ou mais, não aparece.

## 3. O rótulo "oportunidade" / "completar a meta" continua honesto?
Sim. O rótulo "oportunidade" só aparece quando a compra fica **acima** da do mesmo plano sem oportunidade (`aumentou`, linha 344). Os casos estão coerentes: BBDC3 e HGCR11 aparecem como oportunidade com a razão (desconto sobre o preço-teto; P/VP 0,90 com cobertura de 96%, "força x 0,80"), e os demais, como "completar a meta".
- Ponto de atenção: com a ordem invertida, o dinheiro da oportunidade conta para a meta da classe. O texto "completar a meta" nas outras compras da mesma classe continua verdadeiro, porque o que sobra é o que falta depois da oportunidade.
- A frase "passo do aporte: até 2/3 do espaço até o teto, o resto no próximo aporte" só aparece quando o passo realmente limitou. Conferi no teste de R$ 900.

## 4. Concentração: BBDC3 e HGCR11
Em % do patrimônio pós-aporte, comparado com o teto calibrado do Comitê (`consenso.tetoExposicaoPct`: BBDC3 3,5%; HGCR11 5%). A tabela mostra a posição **depois** da compra de cada rodada.

| | Agora (R$ 900) | Pico nas 6 rodadas | Teto calibrado | Teto geral |
|---|---|---|---|---|
| BBDC3 | 2,58% | 3,30% | 3,5% | 10% |
| HGCR11 | 2,70% | 4,36% | 5% | 10% |

- Nenhum dos dois passa do teto calibrado em nenhuma rodada. O passo de 2/3 do espaço faz as compras encolherem perto do teto (BBDC3 de R$ 105 para R$ 13-39).
- O Papel sobe de 14% para 22% dos FIIs em 6 rodadas, abaixo do limite de 40%.
- **Aviso fora do escopo deste motor:** KLBN4 está em 12,8% do patrimônio hoje, **acima do teto de 10%** (aparece em `violAtivo`). O motor não compra KLBN4 (por isso a posição só diminui com o crescimento do patrimônio: 10,05% na rodada 3). É um problema herdado, não da v91, mas o dono deve ver isso no app.
- **Risco real:** o HGCR11 só entra como oportunidade enquanto a cobertura recorrente (96%) e o P/VP (0,90) se mantiverem. O motor reavalia isso a cada rodada (`oportunidade_ajustes.json`), então a posição não cresce sozinha se o dado piorar. Atenção ao dia em que esse arquivo ficar desatualizado: sem dado, sem oportunidade, e o motor volta ao comportamento seguro.

## Resumo para o CEO
- Pode aportar hoje com a v91. A soma das verbas fecha, o piso da banda não foi necessário nos testes e os rótulos estão honestos.
- Observação 1: com aporte pequeno (R$ 150), o Internacional pode ficar vários meses sem compra. Vale monitorar.
- Observação 2: KLBN4 (12,8%) já estourava o teto de 10% antes da v91.
- Observação 3: `opCl` ignora o teto de setor e o limite do Papel no cálculo da verba (sem efeito prático hoje, porque a sobra voltou a 0).

## FIM DO PARECER
