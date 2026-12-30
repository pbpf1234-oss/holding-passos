# Cupom (renda-fixa) - fato macro do Arauto de 29/12/2026

Escopo limitado: conferir no oficial a linha MACRO do Arauto (DI jan/2028 13,41%, fiscal de novembro, desemprego 5,0%, dolar R$ 5,6778, Ibovespa 168.224,93) e dizer o que muda para a estrategia anticiclica (Tesouro IPCA+ 2032 em carteira). Sem ordem de compra ou venda.

## O que foi confirmado no oficial
| Item | Arauto/imprensa | Oficial | Fonte e data |
|---|---|---|---|
| Taxa do IPCA+ 2032 | 7,48% em 28/12 | **7,48% e a taxa de VENDA da manha; a de COMPRA e 7,36%** (PU compra R$ 3.228,98; PU venda R$ 3.207,18). A taxa que vale para quem compra e 7,36%, 3 pb abaixo dos 7,39% de 23/12 | base oficial do Tesouro (Tesouro Transparente, PrecoTaxaTesouroDireto.csv), data-base 28/12/2026; **a base ainda nao tem 29/12** |
| IPCA+ 2040 / 2050 | - | 7,26% / 7,21% (compra, 28/12) | mesma base |
| Prefixado 2029 | - | 13,43% (compra, 28/12) contra CDI 13,65%: segue **abaixo** do CDI (-0,22 pp) | mesma base; BCB SGS 4389 |
| Selic meta | - | 13,75% (serie SGS 432 projeta 13,75% ate 27/01/2027, proxima reuniao 26-27/01/2027) | BCB SGS 432, consulta 29/12/2026 |
| CDI | - | 13,65% (24/12, ultimo dado da SGS 4389); 0,050788% ao dia em 28/12 (SGS 12) | BCB |
| Dolar | R$ 5,6778 (fechamento, imprensa) | PTAX 29/12: **R$ 5,6797**; 28/12: R$ 5,6691; 24/12: R$ 5,6779. A diferenca de 0,0019 e de fonte (fechamento de mercado x PTAX), nao de erro | BCB SGS 1 |
| Desemprego | 5,0% | **5,0%** no trimestre encerrado em novembro (set 5,2, out 5,1, nov 5,0), PNAD Continua | IBGE, API de agregados 6381, variavel 4099, consulta 29/12/2026 |
| Fiscal de novembro | "acima do esperado" | Governo Central: **deficit primario de R$ 9,061 bi** em novembro (R$ 20,148 bi em nov/2025), melhor que a mediana do Prisma Fiscal (deficit de R$ 11,9 bi); acumulado no ano -R$ 47,042 bi (-R$ 83,799 bi em 2025); 12 meses -R$ 23,8 bi = 0,18% do PIB. Receita real +10,5%, despesa +3,2% | divulgado pelo Tesouro em 29/12/2026; li a cobertura (Estadao Conteudo/UOL, Agencia Brasil via O Reporter Regional) e a estimativa do Ipea com dados do Siafi/STN (Nota 12, 15/12: -R$ 9,5 bi). **O PDF do Resultado do Tesouro nao li: numero vem de imprensa que cita o Tesouro (fonte nao oficial)** |
| DI jan/2028 13,41% | 13,41% | **Nao confirmado em fonte oficial** (B3 publica ajuste do DI, nao consegui ler a tabela do dia). (fonte nao oficial) | imprensa (O Povo, 29/12/2026) |
| Ibovespa 168.224,93 | +0,74% | Nao confirmado na B3 (nao e meu escopo). (fonte nao oficial) | imprensa |

Leitura do DI: DI jan/2028 de 13,41% contra Selic de 13,75% e Selic Focus de fim de 2027 de 12,75% (24/12) = o mercado ainda embute **cortes a partir do 2o semestre de 2027**, mas pouco: a curva de juros nominal continua praticamente plana e proxima da Selic (consistente com o Prefixado 2029 em 13,43%). (O DI e fonte nao oficial; a conclusao so se apoia nele de forma qualitativa.)

## O que muda (e o que nao muda) para a estrategia anticiclica
1. **Faixa da politica nao muda.** IPCA+ longo ofertado (2032 7,36%, 2040 7,26%, 2050 7,21%) segue na faixa "premio alto" (>= IPCA + 7,0%) do 01_POLICY.md secao 3, a 0,64 pp do gatilho de "premio excepcional" (8,0%). Nenhum gatilho de taxa foi tocado: nao ha sinal de abertura nem de fechamento relevante.
2. **Movimento do dia e pequeno e na direcao de fechar:** 2032 de 7,39% (23/12) para 7,36% (28/12) = -3 pb; 2040 +4 pb; 2050 +5 pb. A curva real ficou um pouco mais inclinada (2050 − 2032 = −15 pb, antes −23 pb). Regra da escada: vertice com maior taxa real = **2032 (7,36%)**, 10 pb acima do 2040 (7,26%); nao e empate (empate seria <= 5 pb, ver cupom_v3).
3. **Fiscal melhor que o esperado e desemprego na minima da serie puxam em direcoes opostas para o juro:** o fiscal reduz o premio de risco longo (taxa real tende a ceder, bom para a marcacao do 2032 do dono, ruim para quem quer comprar mais barato); o mercado de trabalho forte e a renda recorde (R$ 3.843, imprensa) sustentam inflacao de servicos e seguram o Copom em 13,75% (ata 283: "restricao maior e por mais tempo"). Resultado liquido hoje: **curva estavel**, sem mudar o ponto do ciclo (caixa 3 do cupom_v3: Selic parada, corte adiado).
4. **Posicao do dono (0,23 titulo, custo R$ 713,06):** marcacao a mercado com o PU de venda de 28/12 (R$ 3.207,18) = 0,23 x 3.207,18 = **R$ 737,65**, ganho bruto R$ 24,59 (+3,45%) antes de IR e custodia (calculo do Cupom; na data-base de 23/12 era R$ 735,34). Politica: manter ate o vencimento; marcacao nunca e motivo de venda.
5. **Dolar R$ 5,68:** estavel; o gatilho de monitoramento (dolar acima de R$ 6 = premio sobe) segue distante.
6. **Proximos eventos que de fato mexem na estrategia:** IPCA de dezembro (12/01/2027, IBGE) e Copom de 26-27/01/2027. Ate la, nada a mudar.

## Recomendacao (por ativo da cobertura)
- **Tesouro IPCA+ 2032 (posicao do dono): MANTER ate o vencimento.** Para o proximo aporte de RF, a regra da escada continua apontando o vertice de maior taxa ofertada (2032, 7,36%); aquilo que o dono decidiu na v3 (escolha entre 2040 e 2050) e o teto 10% nao foram tocados por este fato. Gatilho que muda a tese: IPCA+ longo >= 8,0% (antecipar ate o maximo da banda) ou < 6,5% (neutro).
- Demais titulos (Prefixado, Selic, CDB): AGUARDAR; prefixado 2029 a 13,43% abaixo do CDI; nada novo.

## Nao confirmado (procurado)
- DI jan/2028 de 13,41% e Ibovespa: so imprensa (B3 nao consultada com tabela do dia).
- Fiscal de novembro: numero oficial do Tesouro lido so via imprensa; faltou o PDF do Resultado do Tesouro Nacional.
- Taxa do Tesouro Direto de 29/12: a base oficial ainda nao tem a data (so ate 28/12); a pagina do TD nao foi relida (403 recorrente).

```json
{
  "resumo": "Conferido no oficial: IPCA+ 2032 em 28/12 paga 7,36% na compra (7,48% e a taxa de venda), 2040 7,26%, 2050 7,21%; desemprego 5,0% (IBGE); dolar PTAX 29/12 R$ 5,6797; Selic 13,75% e CDI 13,65%. Fiscal de novembro (deficit de R$ 9,06 bi, melhor que o esperado) so confirmado via imprensa que cita o Tesouro; DI jan/2028 13,41% e Ibovespa seguem fonte nao oficial. Nenhum gatilho da politica de RF foi tocado: IPCA+ longo continua na faixa de premio alto (>= 7,0%), curva estavel, ponto do ciclo inalterado. Manter o IPCA+ 2032 ate o vencimento; proximo evento: IPCA de dezembro (12/01) e Copom (26-27/01).",
  "taxas": { "ipca2032": 7.36, "fonte": "Tesouro Transparente, PrecoTaxaTesouroDireto.csv, taxa de compra da manha (venda 7,48%)", "data": "2026-12-28" },
  "alertas": [
    { "ticker": "TD-IPCA2032", "nivel": "info", "titulo": "IPCA+ 2032 a 7,36% (compra) em 28/12: faixa premio alto, sem gatilho", "texto": "A taxa de 7,48% citada na imprensa e a de venda; a de compra e 7,36%. Selic 13,75%, desemprego 5,0% (IBGE) e fiscal de novembro melhor que o esperado (via imprensa) nao mudam o ponto do ciclo. Manter ate o vencimento; gatilhos: IPCA+ longo >= 8,0% ou < 6,5%." }
  ],
  "naoConfirmado": [
    "DI jan/2028 13,41% (so imprensa)",
    "Ibovespa 168.224,93 (so imprensa)",
    "Resultado fiscal de novembro: numero lido via imprensa que cita o Tesouro; PDF oficial nao lido",
    "Taxa do Tesouro Direto de 29/12 (base oficial ate 28/12)"
  ]
}
```

## FIM DO PARECER
