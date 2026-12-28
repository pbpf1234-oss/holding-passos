# Esquadro (conferente das contas) — Peso de cada ativo e classe no patrimônio — 28/12/2026

**Pedido:** CEO, avaliação do impacto do ataque dos EUA a Cuba. Conta refeita do zero, com script próprio, sem olhar o parecer do Prumo.

## Fonte e regra de cálculo
- **Base:** `carteira_dados.json` versão 2026-12-27T15:46:09-03:00, `dataBase` 2026-12-26, dólar `fx` = 5,6487. Conferido: o arquivo e o `cotacoes.json` estão iguais em `HEAD` e em `origin/main` (as 3 rodadas de robô que vieram depois não mexeram neles).
- **Regra do app** (`app.js`, linhas 39 e 115): valor = qtd × (preço ao vivo se houver, senão preço-base) × dólar se o ativo for em US$. O `resumo()` soma todos os ativos, caixa e proventos em trânsito incluídos.
- **Preço ao vivo hoje:** nenhum. O `cotacoes.json` tem cotações de 23/12 (ETFs dos EUA de 24/12), mais velhas que o preço-base (26/12, 17h). Por isso o app descarta essas cotações (`aplicarDados`/`vivoNovo`) e usa o preço-base. Às 06h48 de segunda o pregão ainda não abriu.
- Tesouro IPCA+ 2032 pelo PU-base de R$ 3.197,1304 (PU de venda oficial de 23/12 = R$ 3.197,12). BTC pelo preço-base de R$ 282.252,0846. SPHQ e VOO em US$ × 5,6487.
- Script: `C:\Users\User\AppData\Local\Temp\claude\s\213883140465\scratchpad\esquadro_pesos.js` (lê só `carteira_dados.json`, não importa nenhum código da casa).

## 1. Patrimônio total
**R$ 5.673,10** (5.673,0954). Bate com o `resumo.total` gravado pelo motor (R$ 5.673,10). A soma das classes e a soma dos ativos fecham no mesmo total, e a soma dos % dá 100,0000%.

## 2. Por classe
| Classe | Valor (R$) | % do patrimônio | Motor (`resumo`) |
|---|---:|---:|---|
| Ações BR (`acoes`) | 2.280,41 | 40,20% | 2.280,41 / 40,2% ✓ |
| FIIs (`fiis`) | 1.187,55 | 20,93% | 1.187,55 / 20,9% ✓ |
| Internacional (`etfs`) | 1.299,19 | 22,90% | 1.299,19 / 22,9% ✓ |
| Renda Fixa (`tesouro`) | 735,34 | 12,96% | 735,34 / 13,0% ✓ |
| Bitcoin (`cripto`) | 159,77 | 2,82% | 159,77 / 2,8% ✓ |
| Caixa / Trânsito (`caixa`) | 10,84 | 0,19% | 10,84 / 0,2% ✓ |
| **Total** | **5.673,10** | **100,00%** | ✓ |

## 3. Por ativo (qtd > 0)
| Ativo | Classe | Qtd | Preço usado | Valor (R$) | % |
|---|---|---:|---:|---:|---:|
| KLBN4 | ações | 300 | 2,81 | 843,00 | 14,86% |
| TD IPCA+ 2032 | tesouro | 0,23 | 3.197,1304 | 735,34 | 12,96% |
| MUND11 | etfs | 6 | 104,03 | 624,18 | 11,00% |
| CMIG4 | ações | 30 | 10,87 | 326,10 | 5,75% |
| SPHQ | etfs | 0,67138758 | US$ 80,356 | 304,75 | 5,37% |
| BBAS3 | ações | 20 | 14,44 | 288,80 | 5,09% |
| WEGE3 | ações | 6 | 47,09 | 282,54 | 4,98% |
| HGLG11 | fiis | 1,73 | 148,72 | 257,29 | 4,54% |
| BTC | cripto | 0,00056606 | 282.252,0846 | 159,77 | 2,82% |
| KNRI11 | fiis | 1 | 157,96 | 157,96 | 2,78% |
| RBVA11 | fiis | 20 | 7,77 | 155,40 | 2,74% |
| VOO | etfs | 0,03814158 | US$ 641,0327 | 138,11 | 2,43% |
| GPUS11 | etfs | 1 | 126,25 | 126,25 | 2,23% |
| JSRE11 | fiis | 2 | 59,27 | 118,54 | 2,09% |
| HGRE11 | fiis | 1 | 110,89 | 110,89 | 1,95% |
| GOLD11 | etfs | 5 | 21,18 | 105,90 | 1,87% |
| PMLL11 | fiis | 1 | 98,60 | 98,60 | 1,74% |
| BTLG11 | fiis | 1 | 98,00 | 98,00 | 1,73% |
| HSLG11 | fiis | 1 | 79,99 | 79,99 | 1,41% |
| ITSA4 | ações | 6 | 12,82 | 76,92 | 1,36% |
| ABEV3 | ações | 5 | 14,99 | 74,95 | 1,32% |
| HGBS11 | fiis | 4 | 17,87 | 71,48 | 1,26% |
| BBDC3 | ações | 5 | 13,07 | 65,35 | 1,15% |
| VALE3 | ações | 1 | 55,10 | 55,10 | 0,97% |
| EGIE3 | ações | 2 | 26,19 | 52,38 | 0,92% |
| FLRY3 | ações | 2 | 21,87 | 43,74 | 0,77% |
| PETR4 | ações | 1 | 41,04 | 41,04 | 0,72% |
| PSSA3 | ações | 1 | 40,41 | 40,41 | 0,71% |
| ALZR11 | fiis | 4 | 9,85 | 39,40 | 0,69% |
| BBSE3 | ações | 1 | 36,26 | 36,26 | 0,64% |
| SAPR4 | ações | 5 | 6,56 | 32,80 | 0,58% |
| ALUP4 | ações | 2 | 10,51 | 21,02 | 0,37% |
| Proventos em trânsito | caixa | 1 | 10,84 | 10,84 | 0,19% |
| Caixa BTG | caixa | 1 | 0,00 | 0,00 | 0,00% |

## 4. Grupos pedidos pelo CEO
| Grupo | Ativos | Valor (R$) | % |
|---|---|---:|---:|
| (a) | PETR4 + VALE3 + KLBN4 + WEGE3 | 1.221,68 | 21,53% |
| (b) | MUND11 + GPUS11 + GOLD11 + SPHQ + VOO + BTC | 1.458,96 | 25,72% |
| (c) | 10 FIIs + Tesouro IPCA+ 2032 + CMIG4 + EGIE3 + ALUP4 + SAPR4 | 2.355,19 | 41,52% |
| (d) | BBAS3 + BBDC3 + ITSA4 + BBSE3 + PSSA3 | 507,74 | 8,95% |
| (e) | ABEV3 + FLRY3 | 118,69 | 2,09% |
| Caixa/trânsito (fora dos grupos) | | 10,84 | 0,19% |
| **Fechamento** | (a)+(b)+(c)+(d)+(e)+caixa | **5.673,10** | **100,00%** |

Os 5 grupos cobrem todos os 32 ativos com posição, sem repetir nenhum; a diferença para o total é zero (1,5 × 10⁻¹³). (c) inclui os 10 FIIs com posição: RBVA11, KNRI11, HGLG11, JSRE11, HGRE11, BTLG11, PMLL11, HSLG11, HGBS11 e ALZR11.

## 5. Achado: preço-base de SPHQ e VOO está velho (fechamento de 14/12)
- Na base, SPHQ = US$ 80,356 e VOO = US$ 641,0327. Esses números são o fechamento de **14/12** (`historico.json`: 80,36 e 641,02; `premissas.json`: `saldo` US$ 53,95 e 24,45, `precoData` "2026-12-14"). O dólar, ao contrário, é o de 26/12 (5,6487).
- O último fechamento é de 24/12: SPHQ US$ 84,55 e VOO US$ 680,68 (`cotacoes.json`, Yahoo). O app **não** aplica esse preço sozinho, porque a cotação de 24/12 é mais velha que o instante do preço-base (26/12). Com isso, SPHQ e VOO ficam presos no preço de 14/12 até sair uma cotação nova (o pregão de hoje nos EUA).
- **Efeito no número:** com o fechamento de 24/12, SPHQ = R$ 320,65 e VOO = R$ 146,65 (+R$ 24,45 juntos). Patrimônio R$ 5.697,54; Internacional 23,23%; grupo (b) R$ 1.483,41 = 26,04%; Ações 40,02%; grupo (a) 21,44%; grupo (c) 41,34%. A ordem dos pesos não muda (só uns 0,2 ponto percentual).
- **Sugestão (não fiz, não é meu papel):** o `valuation.ps1` deveria atualizar o preço-base de SPHQ/VOO junto com o dos outros ativos, ou gravar a data real do preço desses dois. Vai para o CEO decidir.

## Não confirmado / limites
- O app também puxa o **dólar e o BTC direto da fonte** ao abrir. No celular do dono o total pode ser alguns reais diferente deste (que usa o dólar e o BTC gravados na base). Não busquei cotação ao vivo, para a conta poder ser repetida.
- O caixa BTG está em R$ 0,00 na base (`caixaValor`). Se o dono digitou outro saldo no aparelho e a base ainda não decidiu, o app dele mostra um caixa diferente.

## FIM DO PARECER
