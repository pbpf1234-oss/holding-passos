# Parecer do Esquadro — conferência independente do motor de oportunidade

Data: 29/12/2026  
Base declarada: carteira com data-base 26/12/2026, patrimônio de R$ 5.697,55; oportunidade com cotações encerradas em 26/12/2026.  
Escopo: conferi os números das simulações de R$ 50.000 e R$ 5.000 usando a tabela da simulação e os dados gravados em `oportunidade.json`, `fundamentos/<ticker>.json`, `cotacoes_longas.json`, `carteira_dados.json` e `premissas.json`. Não usei `motor_aporte.js` nem o código do Prumo para refazer as verificações abaixo.

## Veredito

**A conferência fecha em boa parte, com ressalvas:** as somas por classe e do aporte fecham, as classes ficam dentro das bandas, e os sinais de oportunidade listados são reproduzíveis a partir dos dados brutos. No cenário de R$ 5.000, a divisão publicada dos ETFs não respeita exatamente 20/12/68: a diferença chega a R$ 6,20, sem explicação por arredondamento de centavos. Além disso, os dados disponíveis não expõem um campo explícito de “Nível 0” para validar integralmente essa trava.

## Recontagem por classe e total

Os números de classe abaixo são os aportes “depois” publicados. Conferi sua soma e a participação pós-aporte contra patrimônio inicial + aporte. A verba investível inclui R$ 10,84 de caixa/trânsito liberado.

| Aporte nominal | Patrimônio pós-aporte | Verba investível | Ações | Renda fixa | Internacional | FIIs | Bitcoin | Soma das classes | Sobra informada |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| R$ 50.000,00 | R$ 55.697,55 | R$ 50.010,84 | R$ 17.183,22 (34,95%) | R$ 7.134,88 (14,13%) | R$ 12.559,24 (24,93%) | R$ 11.719,28 (23,17%) | R$ 1.414,22 (2,83%) | **R$ 50.010,84** | R$ 0,00 |
| R$ 5.000,00 | R$ 10.697,55 | R$ 5.010,84 | R$ 1.521,02 (35,54%) | R$ 825,28 (14,59%) | R$ 1.233,00 (23,90%) | R$ 1.289,01 (23,15%) | R$ 142,53 (2,83%) | **R$ 5.010,84** | R$ 0,00 |

**Bate:** nenhuma classe ultrapassa o máximo da banda. No cenário de R$ 50 mil, os percentuais ficam em Ações 34,95% (banda 30–40), RF 14,13% (10–20), Internacional 24,93% (20–30), FIIs 23,17% (17–27), Bitcoin 2,83% (2–4). Para R$ 5 mil: 35,54%, 14,59%, 23,90%, 23,15% e 2,83%, respectivamente; também dentro das bandas. FIIs fica acima da meta de 22% nos dois cenários, mas abaixo de 27%.

**Bate:** a soma distribuída coincide com a verba investível nos dois cenários: R$ 50.010,84 e R$ 5.010,84. Não encontrei sobra ou déficit na tabela por classe.

## Força e evidência das oportunidades

`oportunidade.json` guarda séries e variações brutas, mas não guarda uma propriedade `forca`. Portanto, a força exibida em `simulacao.md` é uma saída calculada, e não pode ser conferida como campo do JSON. Recalculei os sinais a partir das entradas e da regra descrita na simulação: desconto de FIIs = (1 − P/VP)/30%, limitado a 1; boca = (variação do lucro − variação da cotação)/60%, com filtros de queda e EBIT quando existente.

| Ativo | Recontagem independente | Valor exibido | Resultado |
|---|---|---:|---|
| JSRE11 | P/VP 0,58 → desconto 42%; 42/30 limitado a 1,00 | 1,00 | Bate |
| RBVA11 | P/VP 0,73 → 27%; 27/30 = 0,90 | 0,90 | Bate |
| HSLG11 | P/VP 0,73 → 27%; 27/30 = 0,90 | 0,90 | Bate |
| HGRE11 | P/VP 0,74 → 26%; 26/30 = 0,87 | 0,87 | Bate |
| PMLL11 | P/VP 0,82 → 18%; 18/30 = 0,60 | 0,60 | Bate |
| EGIE3 | Lucro +29,71%, EBIT +2,34%; cotação −16,51%, ajustada −13,42%; (29,71 − (−16,51))/60 = 0,77 | 0,77 | Bate, com alerta de qualidade abaixo |
| PSSA3 | Lucro +14,88%; cotação −16,63%, ajustada −11,26%; (14,88 − (−16,63))/60 = 0,525 | 0,52 | Bate por arredondamento |
| BBDC3 | Lucro +22,66%; cotação −16,22%, ajustada −10,44%; força de boca ≈ 0,648; desconto do preço R$ 13,07 ante teto de R$ 14,62 = 10,6% | 0,74 combinado | **Não reproduzível com precisão pela regra publicada** |

Para BBDC3, o componente de boca recalculado é aproximadamente 0,65. A regra publicada não esclarece como combina esse valor com o desconto de 10,6% para chegar a 0,74. Solicito explicitar a combinação e normalização usadas, ou corrigir a força e o motivo exibidos. As demais forças de FIIs seguem a divisão do desconto por 30% (por exemplo, XPML11, P/VP 0,86 → 0,47; HGLG11 0,89 → 0,37; KNSC11 0,95 → 0,17), com arredondamento a duas casas.

Nos dados subjacentes, os oito trimestres de EGIE3 reproduzem lucro dos controladores de R$ 3.935.787.000 nos quatro trimestres até 3T26, contra R$ 3.034.303.000 nos quatro anteriores (+29,71%); EBIT de R$ 6.626.789.000 contra R$ 6.475.387.000 (+2,34%). O filtro “EBIT subindo” passa, mas o avanço do EBIT é bem menor que o do lucro. BBDC3 e PSSA3 realmente não têm EBIT preenchido na série de fundamentos; seus sinais se apoiam no lucro contábil, que não é lucro recorrente oficial (`recorrenteOficial: false` em `oportunidade.json`). Isso limita a evidência, embora não altere a recontagem.

O desconto das FIIs é matematicamente consistente com P/VP; ele não prova que o valor patrimonial seja realizável. Em particular, a conta não mede risco de recuperação judicial nem a qualidade do VP de imóveis de varejo. É um limite econômico do sinal, sem mudar a recontagem.

## Travas e pontos de integridade

| Verificação | R$ 50 mil | R$ 5 mil | Parecer |
|---|---|---|---|
| Teto por ativo | Auditoria da simulação informa nenhuma compra em ativo estourado; maior exposição indicada: ITSA4 5,71% | Auditoria informa nenhuma; maior indicada: KLBN4 7,88% | Bate com as exposições resumidas e o teto geral de 10%; não consegui reconstruir cada limite calibrado sem a lista detalhada de pós-aporte por ativo e setor |
| Teto por setor | Auditoria informa nenhuma; maior setor Bancos 9,85% | Auditoria informa nenhuma; maior Bancos 8,88% | Bate frente ao teto de 15% |
| FIIs de papel | Não há peso pós-aporte do bloco de Papel discriminado na simulação | Idem | **Não verificável integralmente** com as tabelas entregues; falta o subtotal de Papel/total FIIs |
| Classes | Todas dentro da banda; FIIs no máximo a 23,17% | Todas dentro; Ações 35,54% e FIIs 23,15% acima da meta, dentro da banda | Bate |
| Nível 0 | Simulação reporta nenhuma compra | Simulação reporta nenhuma compra | **Não verificável de forma independente:** `carteira_dados.json` e `premissas.json` não trazem atributo explícito `nivel`/“Nível 0” para confrontar com a lista de compras |
| Sobra | R$ 0,00 | R$ 0,00 | Bate pela soma das classes |

### ETFs: divergência no cenário de R$ 5.000

Com R$ 1.233,00 destinados à classe Internacional, uma divisão 20/12/68 produziria R$ 246,60 em GPUS11, R$ 147,96 em GOLD11 e R$ 838,44 em MUND11. A tabela publica R$ 252,50, R$ 148,26 e R$ 832,24. Diferenças: **+R$ 5,90, +R$ 0,30 e −R$ 6,20**, respectivamente; a soma ainda é R$ 1.233,00. Isso não decorre de arredondamento de centavos e não cumpre literalmente a divisão fixa.

No aporte de R$ 50.000, os R$ 12.559,24 publicados (R$ 2.525,00 / R$ 1.503,78 / R$ 8.530,46) resultam em 20,10% / 11,97% / 67,93%, próximos de 20/12/68, mas não exatos. A diferença pequena pode vir da granularidade ou execução de cotas, embora a simulação não documente a regra de arredondamento dos ETFs.

## Conclusão para o CEO

1. **Aprovado na aritmética principal:** somas de classe e verba fecham exatamente nos dois aportes; pesos pós-aporte ficam dentro das bandas.
2. **Corrigir ou justificar antes de publicar:** a alocação dos ETFs de R$ 5 mil desvia até R$ 6,20 da divisão fixa; a força 0,74 de BBDC3 não é derivável, sem regra adicional, dos números e fórmula exibidos.
3. **Declarar como não auditável com os arquivos apresentados:** Nível 0 e Papel ≤40% do bloco de FIIs, por falta de nível e subtotal de Papel discriminados. A auditoria textual do Prumo diz que passaram, mas não fornece dados suficientes para eu reproduzir essas duas travas.
4. **Sinais confirmados com ressalva de fundamento:** P/VP e variações de lucro, EBIT e cotação batem nos casos acima; bancos/seguradora não têm EBIT e o lucro CVM não está marcado como recorrente. EGIE3 passa pelo EBIT (+2,34%), embora o lucro tenha crescido muito mais (+29,71%).

Fontes internas conferidas: `oportunidade.json`; `fundamentos/EGIE3.json`, `BBDC3.json`, `PSSA3.json` e fundamentos dos FIIs citados; `cotacoes_longas.json`; `carteira_dados.json`; `premissas.json`; `pareceres/motor_oportunidade/simulacao.md`.
