# Ordem invertida do motor de aporte (dono, 29/12/2026: "Sim, pode inverter")

Base: carteira_dados.json + cotacoes.json (2026-12-29T12:45:48.803Z), caixa livre 0, trânsito fora. Antes = v89 (commit 8515794). Gerado com o motor da pasta.

## Publicado (v90): 1) piso, 2) oportunidade (força × espaço), 3) meta
```
APORTE 900 caixa 0; T 5.680,61 Tn 6.580,61 | gasto antes 900,00 sobra 0,00 | depois 900,00 sobra -0,00
| Ativo | Classe | Antes | Depois | Motivo (depois) |
| Tesouro IPCA+ 2032 | tesouro | R$ 257,59 | R$ 258,02 | completar a meta |
| MUND11 | etfs | 2 un. R$ 210,10 | 2 un. R$ 210,10 | completar a meta |
| BTLG11 | fiis | 1 un. R$ 97,64 | 1 un. R$ 97,64 | completar a meta |
| HGCR11 | fiis | 1 un. R$ 88,70 | 1 un. R$ 88,70 | completar a meta |
| ALZR11 | fiis | 6 un. R$ 58,62 | 5 un. R$ 48,85 | sobra do aporte (ultima gota, dentro dos limites) |
| GOLD11 | etfs | 2 un. R$ 42,32 | 2 un. R$ 42,32 | completar a meta |
| BTC | cripto | R$ 41,58 | R$ 41,58 | completar a meta |
| HGBS11 | fiis | 1 un. R$ 17,67 | 2 un. R$ 35,34 | completar a meta |
| BBDC3 | acoes | 1 un. R$ 13,16 | 2 un. R$ 26,32 | oportunidade: desconto de 10,0% sobre o preco-teto do Comite |
| ITSA4 | acoes | 2 un. R$ 25,72 | 2 un. R$ 25,72 | sobra do aporte (ultima gota, dentro dos limites) |
| KNSC11 | fiis | 4 un. R$ 33,88 | 3 un. R$ 25,41 | completar a meta |
| SAPR4 | acoes | 2 un. R$ 13,02 | — |  |
| Classe | Hoje | Aporte antes | Depois % antes | Aporte depois | Depois % depois |
| Ações BR | 40.06% | R$ 51,90 | 35.37% | R$ 52,04 | 35.37% |
| Renda Fixa | 12.94% | R$ 257,59 | 15.09% | R$ 258,02 | 15.10% |
| Internacional | 23.50% | R$ 252,42 | 24.12% | R$ 252,42 | 24.12% |
| FIIs | 20.75% | R$ 296,51 | 22.42% | R$ 295,94 | 22.41% |
| Bitcoin | 2.74% | R$ 41,58 | 3.00% | R$ 41,58 | 3.00% |
| Caixa / Trânsito | 0.00% | R$ -0,00 | 0.00% | R$ -0,00 | 0.00% |
origem: O dinheiro da oportunidade sai da folga das classes que ficam abaixo da meta, mas dentro da banda (Internacional 24,1% (meta 25%)); Ações BR passa da meta, sem passar do maximo da banda.
```

## Alternativa NÃO publicada (aguarda o dono): oportunidade leva o passo inteiro (2/3 do espaço até o teto), força só ordena
```
APORTE 900 caixa 0; T 5.680,61 Tn 6.580,61 | gasto antes 900,00 sobra 0,00 | depois 900,00 sobra 0,00
| Ativo | Classe | Antes | Depois | Motivo (depois) |
| Tesouro IPCA+ 2032 | tesouro | R$ 257,59 | R$ 238,50 | completar a meta |
| MUND11 | etfs | 2 un. R$ 210,10 | 2 un. R$ 210,10 | completar a meta |
| HGCR11 | fiis | 1 un. R$ 88,70 | 2 un. R$ 177,40 | oportunidade: P/VP 0,90 (desconto de 10,0% sobre o valor patrimonial); cobertura de 96% do rendimento (forca x 0,80); passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| BBDC3 | acoes | 1 un. R$ 13,16 | 8 un. R$ 105,28 | oportunidade: desconto de 10,0% sobre o preco-teto do Comite; passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte |
| GOLD11 | etfs | 2 un. R$ 42,32 | 2 un. R$ 42,32 | completar a meta |
| BTC | cripto | R$ 41,58 | R$ 36,34 | completar a meta |
| HGBS11 | fiis | 1 un. R$ 17,67 | 2 un. R$ 35,34 | completar a meta |
| ALZR11 | fiis | 6 un. R$ 58,62 | 3 un. R$ 29,31 | completar a meta |
| KNSC11 | fiis | 4 un. R$ 33,88 | 3 un. R$ 25,41 | completar a meta |
| ITSA4 | acoes | 2 un. R$ 25,72 | — |  |
| SAPR4 | acoes | 2 un. R$ 13,02 | — |  |
| BTLG11 | fiis | 1 un. R$ 97,64 | — |  |
| Classe | Hoje | Aporte antes | Depois % antes | Aporte depois | Depois % depois |
| Ações BR | 40.06% | R$ 51,90 | 35.37% | R$ 105,28 | 36.18% |
| Renda Fixa | 12.94% | R$ 257,59 | 15.09% | R$ 238,50 | 14.80% |
| Internacional | 23.50% | R$ 252,42 | 24.12% | R$ 252,42 | 24.12% |
| FIIs | 20.75% | R$ 296,51 | 22.42% | R$ 267,46 | 21.98% |
| Bitcoin | 2.74% | R$ 41,58 | 3.00% | R$ 36,34 | 2.92% |
| Caixa / Trânsito | 0.00% | R$ -0,00 | 0.00% | R$ -0,00 | 0.00% |
origem: O dinheiro da oportunidade sai da folga das classes que ficam abaixo da meta, mas dentro da banda (Internacional 24,1% (meta 25%)); Ações BR passa da meta, sem passar do maximo da banda.
```
