# Parecer do Esquadro — segunda conferência do motor de oportunidade

Data: 29/12/2026  
Escopo: Fase 4 da ordem do CEO. Conferência independente das seis pendências do parecer anterior e dos esclarecimentos pedidos na Fase 3, a partir dos dados gravados e das tabelas de `simulacao.md`. Não usei `motor_aporte.js` nem o código do Prumo para recontar as alocações.

## Veredito

**A maioria dos pontos anteriores foi tratada:** a combinação de força de BBDC3 está explicitada; a simulação mostra níveis, subtotal de FIIs de papel, um cenário de piso e a origem do dinheiro; as compras têm rótulos corrigidos; os aportes principais fecham e não excedem bandas. Ainda assim, **não recomendo publicar como está**: o sinal de oportunidade que permanece em BBDC3 usa lucro recorrente de 9M26 contra 9M25, enquanto a regra original define comparação de 12 meses contra os 12 meses anteriores. A janela incompleta não pode substituir o gatilho definido sem alteração explícita da regra.

## 1. Força de BBDC3

A combinação passou a ser explicável e a conta reproduz o arredondamento publicado:

- Teto gravado: R$ 14,62; cotação: R$ 13,07. Desconto: 1 − 13,07/14,62 = **10,62%**; força de desconto: 10,62%/30% = **0,354**.
- Lucro recorrente informado: R$ 20.970 mi contra R$ 18.136 mi = **+15,63%**. Cotação: **−16,22%**. Força bruta da boca: (15,63 − (−16,22))/60 = **0,531**; penalidade de crédito 0,50 dá **0,265**.
- Combinação: maior (0,354) + 25% da menor (0,265) = **0,420**, arredondado a **0,42**.

**Bate na aritmética.** Ressalva impeditiva: os valores recorrentes de BBDC3 são 9M26 contra 9M25, não 12 meses contra 12 meses anteriores. O arquivo de ajustes declara que não estima o 4T25/4T24 recorrente. Pela regra original de oportunidade, sem a janela completa o sinal não deveria ser tratado como confirmado.

## 2. ETFs 20/12/68 e cotas inteiras

| Cenário | Verba da classe | Valores GPUS11 / GOLD11 / MUND11 | Proporções publicadas | Diferenças contra 20/12/68 |
|---|---:|---:|---:|---:|
| R$ 50 mil | R$ 12.559,24 | R$ 2.525,00 / R$ 1.503,78 / R$ 8.530,46 | 20,10% / 11,97% / 67,92% | +R$ 13,15 / −R$ 3,33 / −R$ 9,82 |
| R$ 5 mil | R$ 1.337,03 | R$ 252,50 / R$ 148,26 / R$ 936,27 | 18,89% / 11,09% / 70,03% | −R$ 14,91 / −R$ 12,18 / +R$ 27,09 |

As proporções e diferenças da auditoria fecham aritmeticamente. No cenário de R$ 5 mil, cada diferença absoluta é menor que uma cota do respectivo ETF (R$ 126,25 / R$ 21,18 / R$ 104,03), o que é compatível com cotas inteiras. A simulação também fecha a verba total sem sobra. A regra de “última gota” não explica completamente a escolha: GOLD11 está R$ 12,18 abaixo do alvo e a próxima cota o deixaria R$ 9,00 acima, menos que meia cota de R$ 21,18. A compra dessa cota, porém, levaria a soma dos ETFs a R$ 1.358,21, acima dos R$ 1.337,03 destinados à classe. O relatório deveria dizer claramente que a verba total da classe prevalece e que não se pode exceder o aporte, mesmo quando uma cota isolada cabe na tolerância de meia cota. **O ajuste é documentado, mas essa prioridade ainda não está escrita na regra.**

## 3. Nível 0 e limite de papel nos FIIs

A auditoria agora declara KNCR11 como o único ativo Nível 0 no plano e nenhuma compra em Nível 0. Nas tabelas de R$ 50 mil e R$ 5 mil, KNCR11 não recebe verba; os ativos listados aparecem com Nível 1 ou 2. **Bate com o resultado publicado.**

| Cenário | Papel dentro dos FIIs | Limite | Resultado |
|---|---:|---:|---|
| R$ 50 mil | R$ 3.498,98 / R$ 12.642,79 = **27,68%** | 40% | Bate |
| R$ 5 mil | R$ 449,87 / R$ 2.398,04 = **18,76%** | 40% | Bate |
| Piso hipotético | R$ 0,00 / R$ 1.187,55 = **0,00%** | 40% | Bate |

Os subtotais e percentuais publicados estão corretos por divisão. O teste do piso é hipotético e não altera dados da carteira real.

## 4. O piso da banda

A simulação hipotética aplica R$ 300 de aporte nominal (verba investível R$ 310,84) quando Renda Fixa aparece em 5,60%, abaixo do piso de 10%. O plano entrega **R$ 310,09** à Renda Fixa, **R$ 0,75** a Bitcoin e zero a FIIs, Ações e Internacional. Os valores somam R$ 310,84; RF termina em 10,87%. A linha do Tesouro identifica “piso da banda”. **A prioridade do piso está demonstrada numericamente.**

Nesse cenário, Ações termina em 41,04%, acima da banda máxima de 40%, mas já estava em 43,38% antes do aporte e não recebe compra. Assim, o motor não cria nem aumenta a violação; a simulação deve manter explícito que o limite de banda restringe novas alocações e não rebalanceia uma posição preexistente acima do teto.

## 5. De onde sai o dinheiro da oportunidade

A frase foi incluída: o valor destinado a oportunidades vem de reduzir o preenchimento até a meta das classes abaixo dela, dentro da banda, em especial Renda Fixa, Bitcoin e Internacional. **O esclarecimento pedido está presente.** Nos dois aportes principais, Renda Fixa, Bitcoin e, no cenário menor, Internacional terminam abaixo da meta e dentro das bandas.

## 6. Demais verificações dos aportes

| Verificação | R$ 50 mil | R$ 5 mil | Resultado |
|---|---:|---:|---|
| Soma das classes depois | 17.151,47 + 7.381,29 + 12.559,24 + 11.455,24 + 1.463,60 = **R$ 50.010,84** | 1.443,81 + 866,74 + 1.337,03 + 1.210,49 + 152,77 = **R$ 5.010,84** | Bate; sobra publicada R$ 0,00 |
| Percentuais pós-aporte | Ações 34,89%; RF 14,57%; Internacional 24,93%; FIIs 22,70%; BTC 2,91% | Ações 34,81%; RF 14,98%; Internacional 24,87%; FIIs 22,42%; BTC 2,92% | Todas dentro das bandas |
| Teto por ativo/setor | Auditoria: nenhuma violação; maior ativo ITSA4 6,91%, maior setor Bancos 9,98% | Auditoria: nenhuma violação; maior ativo KLBN4 7,88%, maior setor Bancos 8,74% | Sem violação indicada; abaixo de 10% por ativo e 15% por setor |
| Rótulo | Lista de compras que aumentaram por oportunidade inclui BBDC3, JSRE11, HGRE11, PMLL11, HSLG11, XPML11 e HGCR11 | Só BBDC3, JSRE11 e HGCR11 aumentam; HGRE11, PMLL11 e XPML11 ficam com “completar a meta” | Correção de rótulos bate com deltas publicados |

## 7. Sinais e ressalvas de fundamento

- **EGIE3:** corretamente sai da lista. O dado ajustado registrado é +3,8% em 9M26 contra 9M25; por ação, −2,7%, e último trimestre −2,1%. Não há sinal.
- **PSSA3:** corretamente sai da lista. Recorrente +0,6% em 9M26 contra 9M25 e último trimestre −14,3%; não há sinal.
- **BBDC3:** lucro recorrente +15,6% e último trimestre +14,6%; a penalidade por crédito reduz a força. O sinal ainda depende da questão da janela de 9 meses indicada acima.
- **FIIs:** a regra agora exige P/VP ≤ 0,90 e cobertura ≥ 90%, limita P/VP < 0,75 a 0,50 e risco alto a 0,30. RBVA11 (73%), HGLG11 (89%) e HGBS11 (72%) saem. JSRE11/HGRE11 ficam limitados a 0,50; HSLG11 a 0,30; PMLL11, XPML11 e HGCR11 têm forças publicadas de 0,30, 0,30 e 0,27. O filtro reduz os falsos sinais relatados na Fase 2. A cobertura de XPML11 foi descrita pelo especialista como baseada no piso do guidance e não como recorrente divulgado; embora a simulação use “cobertura de 93%”, essa evidência merece rótulo de estimativa/não confirmada. Como a regra exige cobertura oficial, este é mais um dado a confirmar antes de contar XPML11 como oportunidade. Sua compra não aumentou no cenário de R$ 5 mil, portanto o rótulo correto ali permanece “completar a meta”.

## Conclusão

As correções quantitativas de BBDC3, nível 0, papel em FIIs, bandas, somas, rótulos e piso estão refletidas na simulação. A divisão dos ETFs respeita o orçamento agregado e fica dentro de uma cota de cada alvo, mas a regra não explica expressamente a precedência do orçamento sobre a meia cota; XPML11 também depende de cobertura que o parecer especialista marca como não divulgada/estimada. O impedimento decisivo é que BBDC3, único sinal de ação que continua ativo, usa janela recorrente 9M, embora a ordem original exija comparação de 12 meses. Sem o dado completo ou aprovação explícita de uma regra 9M, o sinal não deve alimentar o motor publicado.

NAO PUBLICAR: BBDC3 permanece oportunidade com lucro recorrente 9M26 x 9M25, fora da janela de 12 meses exigida; XPML11 requer confirmação da cobertura oficial.

