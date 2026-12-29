# Parecer independente — motor de aporte v91

Data: 29/12/2026  
Escopo: revisão da cascata de verbas, cenários de R$ 5.000, modo sem oportunidades versus v89 e seis aportes seguidos de R$ 900, com foco nos tetos de BBDC3 e HGCR11.

## Veredito: CORRIGIR: o modo sem oportunidades não reproduz o plano v89

### Método e base

Li a ordem e a simulação publicada, conferi a implementação de `motor_aporte.js` e executei os motores v91 e do commit `8515794` em cópias de trabalho. Para a reprodução de caixa livre, zerei apenas os saldos da classe caixa, mantendo os ativos e posições do `carteira_dados.json`. A sequência recompõe cada posição com as cotas/valores comprados em cada rodada.

Há diferença de instantâneo entre a simulação publicada e os arquivos atualmente presentes: a simulação registra patrimônio inicial de R$ 5.700,38 e preços de BBDC3/HGCR11 de aproximadamente R$ 12,93/R$ 89,33; o `carteira_dados.json` atual é de 09:48 e resulta em patrimônio investido de R$ 5.686,71, enquanto `cotacoes.json` foi atualizado às 15:27. Portanto, os números abaixo são uma reprodução independente da base local disponível, não uma réplica centavo a centavo da captura da simulação.

### Verba e cenários

A cascata é coerente no orçamento: `sPiso` limita o piso ao investível; `sOp` limita a oportunidade ao saldo após o piso; e `sMeta` limita as metas ao restante após piso e oportunidade. Quando o total dos pisos excede o investível, `sPiso` rateia a verba e não resta verba para fases seguintes. Quando há saldo, a oportunidade é limitada pela banda e pelo passo dos ativos, e a meta recebe o saldo restante. Na reprodução com caixa livre zero, os gastos foram exatamente R$ 900,00 e R$ 5.000,00, sem sobra nem estouro monetário. A granularidade de cotas pode deixar sobra em situações em que nenhuma compra final caiba; isso é limitação de lote, não erro de soma.

| Cenário v91 | Ações BR | Renda fixa | Internacional | FIIs | Bitcoin | Gasto / sobra |
|---|---:|---:|---:|---:|---:|---:|
| R$ 900 | 36,21% | 15,00% | 23,90% | 21,95% | 2,94% | R$ 900 / R$ 0 |
| R$ 5.000 | 35,06% | 15,00% | 24,90% | 22,05% | 3,00% | R$ 5.000 / R$ 0 |

As classes ficam dentro de suas bandas. No cenário de R$ 900, Ações BR passa a meta em 1,21 p.p., ainda dentro do máximo de 40%; isso corresponde ao objetivo declarado de aproveitar oportunidades. A camada por classe não apresentou verba superior ao investível nem dinheiro sem motivo nesses cenários.

### Sem oportunidade versus v89

O teste com `semOportunidade: true` **não** reproduziu o plano do commit `8515794`, embora ambos tenham sido executados com a mesma base e R$ 900. O v89 comprou BBDC3 (2 cotas, R$ 26,14) e HGCR11 (1 cota, R$ 88,87). O v91 sem oportunidade comprou HGCR11 (1 cota, R$ 88,87), mas não BBDC3. Os percentuais de classe também divergem levemente: v89 Ações 35,51% / FIIs 22,55%; v91 Ações 35,50% / FIIs 22,57%.

Essa divergência precisa ser resolvida ou explicada e coberta por um caso de regressão: o cenário sem nenhum ativo em oportunidade foi exigido para dar o mesmo plano da v89. Um ramo sem oportunidades deveria preservar alocações e compras do plano de referência, não apenas manter o gasto total.

### Seis aportes seguidos de R$ 900

| Rodada | Ações BR | Renda fixa | Internacional | FIIs | Bitcoin | Compra BBDC3 | Compra HGCR11 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 36,21% | 15,00% | 23,90% | 21,95% | 2,94% | 8 | 2 |
| 2 | 35,27% | 15,06% | 24,37% | 22,30% | 3,00% | 4 | 1 |
| 3 | 35,12% | 15,00% | 24,74% | 22,15% | 3,00% | 3 | 1 |
| 4 | 35,09% | 15,05% | 24,81% | 22,05% | 3,00% | 3 | 0 |
| 5 | 35,09% | 15,01% | 24,87% | 22,03% | 3,00% | 2 | 1 |
| 6 | 35,09% | 15,00% | 24,92% | 21,99% | 3,00% | 3 | 0 |

Nenhuma classe fica sem aporte por seis rodadas; as posições terminam dentro das bandas e próximas das metas. Em cotações locais usadas na reprodução, após seis rodadas BBDC3 fica em cerca de R$ 365,96, ou 3,30% do patrimônio pós-aporte de R$ 11.086,71, abaixo do teto Comite de 3,5%. HGCR11 fica em R$ 444,35, ou 4,01%, abaixo do teto de 5,0%.

### R$ 5.000 e tetos por ativo

No cenário local de R$ 5.000, o plano compra 15 BBDC3 (R$ 196,05) e 4 HGCR11 (R$ 355,48). Com as posições iniciais, BBDC3 fica em aproximadamente 2,45% do patrimônio pós-aporte, ante teto de 3,5%; HGCR11 fica em 3,33%, ante teto de 5%. No cenário local de R$ 900, terminam em 2,58% e 2,70%, respectivamente. Nas seis rodadas, os dois não excedem os respectivos tetos.

O motor limita o `capAx` ao menor entre o teto Comite e o teto geral de ativo, ambos calculados sobre o patrimônio pós-aporte. O passo gradual de 2/3 reduz a velocidade de compra e não abre espaço acima do teto. A checagem específica de BBDC3/HGCR11 passa. Há, porém, uma violação preexistente registrada para KLBN4 na base local nas três primeiras rodadas; não é causada por BBDC3/HGCR11 nem por compra acima desses dois tetos, mas recomenda-se não interpretar o plano global como prova de que todos os ativos respeitam seus tetos nessa base.

### Rótulos

O rótulo “oportunidade” é honesto quando a comparação com o plano sem oportunidade mostra aumento da compra, como previsto no código. “Completar a meta” é adequado para a verba ordinária. Quando a compra também atende ao piso, o motivo combinado indica isso. A expressão “oportunidade até o máximo da banda” descreve o limite de classe, mas não significa que a carteira termina na meta: Ações BR pode passar da meta, dentro da banda, como ocorre no aporte de R$ 900.

## Conclusão

**CORRIGIR** antes de considerar a revisão concluída: reconciliar o caso sem oportunidade com o plano v89 (ou documentar uma mudança deliberada e retirar a expectativa explícita de equivalência). A cascata de orçamento e os limites de BBDC3/HGCR11 passaram nos cenários pedidos. A revisão usou uma captura local que não é a mesma captura de preços da simulação publicada.

## FIM DO PARECER

---
## Resposta do CEO (29/12/2026)
A divergência do item "Sem oportunidade versus v89" vem da comparação: o v89 rodou **com** a oportunidade ligada (BBDC3 já tinha desconto de 11,6% sobre o preço-teto na v89, daí as 2 cotas), e o v91 rodou com `semOportunidade: true`. Comparando os dois com `semOportunidade: true`, na mesma base (carteira_dados.json + cotacoes.json das 15h27), os planos são **idênticos** com R$ 900 e R$ 5.000 (e com R$ 150 e R$ 50.000 na base sem cotação). A sugestão do teste de regressão foi aceita: `testes/motor_oportunidade.test.js` agora exige que, sem nenhum ativo em oportunidade, o plano seja igual ao do ramo sem oportunidade (R$ 150, 900, 5.000 e 50.000). Demais pontos (cascata, R$ 5.000, tetos de BBDC3/HGCR11, rótulos) passaram. Veredito final: **v91 fica**.
