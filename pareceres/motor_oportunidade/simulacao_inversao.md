# Motor de aporte: ordem invertida + passo inteiro da oportunidade (dono, 29/12/2026)

Base: carteira_dados.json + cotacoes.json (2026-12-29T14:31:01.075Z), caixa livre 0, trânsito fora. **Antes = v89** (commit 8515794: piso, meta, oportunidade = força × espaço). **Depois = v91**: piso, oportunidade (passo inteiro: 2/3 do espaço até o teto de cada ativo, até o máximo da banda), meta com o que sobrar. A v90 (só a ordem invertida) deu praticamente o mesmo que a v89 com R$ 900.

## R$ 900
```
APORTE 900 caixa 0; T 5.700,38 Tn 6.600,38 | gasto antes 900,00 sobra 0,00 | depois 900,00 sobra -0,00
| Ativo | Classe | Antes | Depois | Motivo (depois) |
| Tesouro IPCA+ 2032 | tesouro | R$ 256,14 | R$ 247,09 | completar a meta |
| MUND11 | etfs | 2 un. R$ 210,24 | 2 un. R$ 210,24 | completar a meta |
| HGCR11 | fiis | 1 un. R$ 89,33 | 2 un. R$ 178,66 | oportunidade: P/VP 0,90 (desconto de 10,0% sobre o valor patrimonial); cobertura de 96% do rendimento (forca x 0,80); passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| BBDC3 | acoes | 2 un. R$ 25,86 | 8 un. R$ 103,44 | oportunidade: desconto de 11,6% sobre o preco-teto do Comite; passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| GOLD11 | etfs | 2 un. R$ 42,34 | 2 un. R$ 42,34 | completar a meta |
| BTC | cripto | R$ 43,12 | R$ 37,22 | completar a meta |
| HGBS11 | fiis | 1 un. R$ 17,92 | 2 un. R$ 35,84 | completar a meta |
| KNSC11 | fiis | 3 un. R$ 25,59 | 3 un. R$ 25,59 | completar a meta |
| ALZR11 | fiis | 6 un. R$ 58,74 | 2 un. R$ 19,58 | completar a meta |
| ITSA4 | acoes | 2 un. R$ 25,72 | — |  |
| BTLG11 | fiis | 1 un. R$ 98,50 | — |  |
| SAPR4 | acoes | 1 un. R$ 6,50 | — |  |
| Classe | Hoje | Aporte antes | Depois % antes | Aporte depois | Depois % depois |
| Ações BR | 40.16% | R$ 58,08 | 35.57% | R$ 103,44 | 36.25% |
| Renda Fixa | 12.90% | R$ 256,14 | 15.02% | R$ 247,09 | 14.88% |
| Internacional | 23.39% | R$ 252,58 | 24.03% | R$ 252,58 | 24.03% |
| FIIs | 20.82% | R$ 290,08 | 22.38% | R$ 259,67 | 21.92% |
| Bitcoin | 2.72% | R$ 43,12 | 3.00% | R$ 37,22 | 2.91% |
| Caixa / Trânsito | 0.00% | R$ -0,00 | 0.00% | R$ -0,00 | 0.00% |
origem: O dinheiro da oportunidade sai da folga das classes que ficam abaixo da meta, mas dentro da banda (Internacional 24,0% (meta 25%)); Ações BR passa da meta, sem passar do maximo da banda.
```

## R$ 5000
```
APORTE 5000 caixa 0; T 5.700,38 Tn 10.700,38 | gasto antes 5.000,00 sobra 0,00 | depois 5.000,00 sobra 0,00
| Ativo | Classe | Antes | Depois | Motivo (depois) |
| Tesouro IPCA+ 2032 | tesouro | R$ 869,88 | R$ 875,81 | completar a meta |
| MUND11 | etfs | 8 un. R$ 840,96 | 8 un. R$ 840,96 | completar a meta |
| ITSA4 | acoes | 25 un. R$ 321,50 | 26 un. R$ 334,36 | completar a meta |
| HGCR11 | fiis | 2 un. R$ 178,66 | 3 un. R$ 267,99 | oportunidade: P/VP 0,90 (desconto de 10,0% sobre o valor patrimonial); cobertura de 96% do rendimento (forca x 0,80); passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| GPUS11 | etfs | 2 un. R$ 255,58 | 2 un. R$ 255,58 | completar a meta |
| BTLG11 | fiis | 1 un. R$ 98,50 | 2 un. R$ 197,00 | completar a meta |
| BBDC3 | acoes | 15 un. R$ 193,95 | 15 un. R$ 193,95 | oportunidade: desconto de 11,6% sobre o preco-teto do Comite; passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| WEGE3 | acoes | 3 un. R$ 142,65 | 4 un. R$ 190,20 | completar a meta |
| GOLD11 | etfs | 8 un. R$ 169,36 | 8 un. R$ 169,36 | completar a meta |
| BTC | cripto | R$ 166,12 | R$ 166,12 | completar a meta |
| KNRI11 | fiis | 1 un. R$ 155,80 | 1 un. R$ 155,80 | completar a meta |
| ABEV3 | acoes | 10 un. R$ 150,50 | 10 un. R$ 150,50 | completar a meta |
| HGLG11 | fiis | 1 un. R$ 149,40 | 1 un. R$ 149,40 | completar a meta |
| BBSE3 | acoes | 4 un. R$ 148,68 | 4 un. R$ 148,68 | completar a meta |
| EGIE3 | acoes | 5 un. R$ 130,85 | 5 un. R$ 130,85 | completar a meta |
| PSSA3 | acoes | 3 un. R$ 122,58 | 3 un. R$ 122,58 | completar a meta |
| JSRE11 | fiis | 1 un. R$ 59,40 | 2 un. R$ 118,80 | completar a meta |
| ALZR11 | fiis | 13 un. R$ 127,27 | 12 un. R$ 117,48 | completar a meta |
| XPML11 | fiis | 1 un. R$ 91,12 | 1 un. R$ 91,12 | completar a meta |
| KNSC11 | fiis | 11 un. R$ 93,83 | 8 un. R$ 68,24 | completar a meta |
| VALE3 | acoes | 1 un. R$ 55,11 | 1 un. R$ 55,11 | completar a meta |
| SAPR4 | acoes | 9 un. R$ 58,50 | 7 un. R$ 45,50 | completar a meta |
| FLRY3 | acoes | 2 un. R$ 43,60 | 2 un. R$ 43,60 | completar a meta |
| CMIG4 | acoes | 4 un. R$ 43,28 | 4 un. R$ 43,28 | completar a meta |
| HGBS11 | fiis | 2 un. R$ 35,84 | 2 un. R$ 35,84 | completar a meta |
| ALUP4 | acoes | 4 un. R$ 42,52 | 3 un. R$ 31,89 | completar a meta |
| PETR4 | acoes | 1 un. R$ 42,07 | — |  |
| HGRE11 | fiis | 1 un. R$ 112,62 | — |  |
| PMLL11 | fiis | 1 un. R$ 99,87 | — |  |
| Classe | Hoje | Aporte antes | Depois % antes | Aporte depois | Depois % depois |
| Ações BR | 40.16% | R$ 1.495,79 | 35.37% | R$ 1.490,50 | 35.33% |
| Renda Fixa | 12.90% | R$ 869,88 | 15.00% | R$ 875,81 | 15.06% |
| Internacional | 23.39% | R$ 1.265,90 | 24.29% | R$ 1.265,90 | 24.29% |
| FIIs | 20.82% | R$ 1.202,31 | 22.33% | R$ 1.201,67 | 22.32% |
| Bitcoin | 2.72% | R$ 166,12 | 3.00% | R$ 166,12 | 3.00% |
| Caixa / Trânsito | 0.00% | R$ -0,00 | 0.00% | R$ -0,00 | 0.00% |
origem: O dinheiro da oportunidade sai da folga das classes que ficam abaixo da meta, mas dentro da banda (Internacional 24,3% (meta 25%)); Ações BR e FIIs passam da meta, sem passar do maximo da banda.
```
