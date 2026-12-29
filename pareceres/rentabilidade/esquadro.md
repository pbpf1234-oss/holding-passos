# Parecer do Esquadro: rentabilidade da carteira (conferencia independente, 29/12/2026)
Transcrito pelo CEO. A conferencia foi refeita por um agente independente (papel do Esquadro), porque o card do Esquadro (Codex, esforco baixo) nao fechou a conta. Scripts fora do repositorio (scratchpad `audit_rent/`: `esq.js` = conta independente, `app.js` = tela).

**Resposta curta:** a aritmetica da tela esta certa. Refeito do zero (sem a logica de `rentabilidade.js`/`proventos_carteira.js`), com as mesmas convencoes do app: diferenca maxima de 0,01 p.p. (cota diaria: diferenca maxima de 0,000159, em 23/12); R$ ao centavo. Ha 3 pontos de METODO que mudam mais de 0,05 p.p.: (a) 5 compras de 29/12 lancadas no pregao de 28/12; (b) o custo do BTC e das compras de GOLD11/MUND11 de 29/12 nao segue a regra declarada; (c) o 1o dia (02/10) comeca no fechamento, nao no custo.
Fontes: `historico.json` (28/12 23:20 UTC, ultimo pregao 28/12), `carteira_dados.json` (54 movimentos), `proventos_historico.json`, `proventosB3`.

## 1. Carteira por mes (TWR, %)
Estrita = so o que existia no fechamento de cada dia (compras de 29/12 fora). Conv. app = conta independente com a convencao do app. Tela = `Rentab.calcular` com as mesmas entradas do `rentRes()`.

| Mes | Estrita | Conv. app | Tela | Tela - estrita | Tela - conv. |
|---|---|---|---|---|---|
| **Com proventos** | | | | | |
| out/2026 (desde 02/10) | -3,10 | -3,10 | -3,10 | 0,00 | 0,00 |
| nov/2026 | +3,22 | +3,22 | +3,22 | 0,00 | 0,00 |
| dez/2026 (ate 28/12) | -4,75 | -4,70 | -4,69 | +0,06 | +0,01 |
| **Total desde 02/10** | **-4,73** | **-4,68** | **-4,67** | **+0,06** | **+0,01** |
| **Sem proventos** | | | | | |
| out/2026 | -3,13 | -3,13 | -3,14 | -0,01 | -0,01 |
| nov/2026 | +2,98 | +2,98 | +2,98 | 0,00 | 0,00 |
| dez/2026 | -5,00 | -4,95 | -4,94 | +0,06 | +0,01 |
| **Total** | **-5,23** | **-5,18** | **-5,17** | **+0,06** | **+0,01** |

Indices conferidos: CDI 2,94% (57 taxas de 02/10 a 24/12), IPCA 0,49% (outubro proporcional a 19 de 21 pregoes), IBOV -13,07%.
Em R$ em 28/12 (tela = conv. app): investido R$ 6.296,32, valor R$ 6.054,93, proventos R$ 23,36, ganho -R$ 218,04. Estrita: investido R$ 5.923,95, valor R$ 5.679,58, ganho -R$ 221,02. Fora das duas: HGCR11 (R$ 178,26) e Tesouro IPCA+ 2040 (R$ 221,45). Custo total da carteira R$ 6.696,03.

## 2. Por classe, periodo todo (com / sem proventos, %)
| Classe | Estrita | Conv. app | Tela |
|---|---|---|---|
| Acoes | -11,27 / -11,32 | -11,20 / -11,25 | -11,20 / -11,25 |
| FIIs | -0,55 / -2,42 | -0,55 / -2,42 | -0,55 / -2,42 |
| ETFs | +6,38 / +6,35 | +6,46 / +6,43 | **+6,59 / +6,56** |
| Tesouro | +3,90 / +3,90 | +3,90 / +3,90 | +3,90 / +3,90 |
| BTC | -40,11 | -40,07 | **-39,96** |

## 3. Diferencas acima de 0,05 p.p. e a causa
1. **Carteira +0,06 p.p. contra a estrita:** 5 compras feitas em 29/12 (BTC, MUND11, GOLD11, ALZR11, BBDC3) entram no pregao de 28/12, pelo fechamento de 28/12 (o app avisa), criando ganho que nao existiu. BBDC3 comprada a 12,92 e avaliada a 13,16 (+R$ 1,92) explica sozinha o -11,20 x -11,27 em Acoes; MUND11 +R$ 0,86; GOLD11 +R$ 0,20. Muda sozinho quando o `historico.json` ganhar o pregao de 29/12.
2. **ETFs +0,13 p.p. contra a convencao:** o custo nao usa o preco real das compras de 29/12 (GOLD11 20,96; MUND11 104,62): avalia tudo pelo fechamento e reescala o grupo para qtd x PM, o que tira R$ 0,82 do custo de 21/12 e poe em 28/12 (fluxos 21/12: 1.076,13 x 1.076,97; 28/12: 472,07 x 471,38).
3. **BTC +0,11 p.p.:** o cabecalho diz que o BTC usa o `total`, mas os fluxos nao seguem: 02/10 R$ 77,33 x R$ 77,23 lancado; 21/10 R$ 19,83 x 19,80; 28/12 R$ 127,88 x 128,01 (preco x qtd + taxa de 26/12 e 29/12). Total investido fecha em R$ 225,04; so muda a distribuicao nas datas.
4. **1o dia (metodo, nao erro):** a cota comeca em 1 no fechamento de 02/10 (R$ 2.475,28), nao no custo pago (R$ 2.483,93). Os -R$ 8,65 (taxa de US$ 1 no SPHQ e no VOO, spread do Tesouro 3.100,24 x PU de venda 3.077,06, BTC pelo preco de 01/10) entram no ganho em R$ mas nao no %; nas compras seguintes o custo pago entra no %. Pelo custo: outubro -3,43; total -5,06 com e -5,55 sem proventos; Acoes -10,17, FIIs -0,17, ETFs +3,83, Tesouro +3,13, BTC -41,79. **Decisao do dono.**
5. Centavos sem peso: ate R$ 0,11 nos fluxos de 02/10, 21/10, 30/10 e 04/12 pela reescala para qtd x PM (KLBN4: R$ 963,69 pelo PM x 963,82 preco + taxas); ALZR11 23/10 pelo credito da B3 (0,33), que prevalece sobre o evento (0,34): certo.

## 4. Lacunas
- USDBRL e BTCBRL sem valor nas sextas 02/10, 09/10, 16/10 e 23/10 (repete quinta). No 1o dia SPHQ/VOO usam o cambio de 01/10 (5,2226) e o BTC o preco de 01/10. Tesouro 2032 sem PU em 28/12 (usa 23/12). SPHQ/VOO sem 26/11 (feriado nos EUA, correto).
- Suspeita nao confirmada: dolar do Yahoo com 1 dia de atraso (IBOV -13,9% em 26/10 aparece no dolar so em 27/10, +8,3%).
- Compras sem preco: GPUS11 (1), GOLD11 (5) e MUND11 (6) de 21/12, custo pelo PM; BTC de 02/10 e 21/10 so com total. BTC de 26/12 (sabado) entra no fechamento de 28/12.
- Fora: HGCR11 e Tesouro IPCA+ 2040 (comprados 29/12, sem serie). O `historico.js` deve incluir os dois na proxima rodada (dias uteis 22h40 UTC); o PU do Tesouro pode atrasar 1 dia. Robo nao rodado para comprovar.
- Proventos nao confirmados: SPHQ sem nenhum registro (paga trimestral); nenhum evento de KLBN4, VALE3, BBSE3, BBAS3 com data-com depois da compra; JCP da ABEV3 pago em 06/10 sem data-com ficou fora; VOO (R$ 0,34) so pela informacao do dono; GPUS11/GOLD11/MUND11 nao conferido se acumulam.

## 5. Datas
- Os 10 dias com fluxo (02/10, 05/10, 21/10, 26/10, 30/10, 12/11, 03/12, 04/12, 21/12, 28/12) sao as datas dos movimentos; excecoes: 26/12 (sabado) e 29/12 (depois do ultimo pregao) vao para 28/12. Incorporacao de 16/12 sem fluxo, custo passa ao HGLG11 (0,73 x 141,00 = 102,93 x LVBI11 a 102,50 na vespera).
- Os 27 proventos recebidos (R$ 23,36) entram na **data de pagamento**, nunca na data-com (ex.: FIIs com data-com 30/10 entram em 16/11). Quantidade na data-com recalculada pelos movimentos: confere nas 27 linhas. IR de 17,5% so no JCP do BBDC3 (0,0862 bruto -> 0,07). A receber fica fora: correto.

## 6. O que NAO foi verificado
Fechamentos do Yahoo e do Tesouro contra 2a fonte (inclusive 05/10 e 26/10, que decidem outubro); atraso do dolar; precos e PMs dos movimentos contra o extrato da B3/BTG; se a lista de proventos esta completa; a tela aberta no aparelho (rodado no Node com as mesmas entradas do `rentRes()`); rentabilidade por ativo, tabela anual e 12 meses.

## Recomendacoes (CEO e Prumo)
1. Nao lancar movimento com data depois do ultimo pregao do historico, ou mostrar "a confirmar" ate o pregao chegar.
2. Usar o `total` do BTC e o preco real quando existir, ou corrigir o cabecalho que declara a regra.
3. O dono decide a convencao do 1o dia (fechamento ou custo).

## FIM DO PARECER
