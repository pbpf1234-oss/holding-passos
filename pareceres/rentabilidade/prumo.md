# Parecer do Prumo: rentabilidade parte 2 (29/12/2026)
Arquivos: `rentabilidade.js`, `historico.js`, `testes/rentabilidade.test.js` (+7 testes RT-SEM-PROV, RT-SEM-PROV-2, RT-IFIX, RT-CUSTO-TOTAL, RT-CUSTO-SEM-PRECO, RT-PENDENTE; RT-08 ajustado), `testes/historico_ifix.test.js` (novo, 2 testes), `testes/fechamento_contas.test.js` (soma o custo dos pendentes). `node --test testes/`: 549 testes, 534 passam, 0 falham. Nao mexi em `app.js`/`styles.css`/`sw.js`, nem na convencao do 1o dia (cota comeca no fechamento de 02/10; segue pendente do dono). `historico.json` NAO foi regravado por mim (o robo das 22h40 UTC grava; o IFIX so aparece na tela depois dessa rodada).

## 1. Com e sem proventos (item 1)
Mesmos precos e aportes; so os proventos recebidos saem. Campos novos (os antigos nao mudaram de nome nem de significado: `cota`, `carteira`, `ganho` = COM proventos):
- Carteira: `res.cotaSem[]`, `res.ganhoSem[]`, `res.total.carteiraSem`, `res.m12.carteiraSem`, `res.anual[].carteiraSem`.
- Mes a mes: `res.mensal[].carteiraSem` e `ganhoFimSem` (ao lado de `carteira` e `ganhoFim`).
- Classe: `res.porClasse[cl].cotaSem[]`, `.ganhoSem[]`, `.total.carteiraSem`.
- Ativo: `res.porAtivo[].rentSem`, `.ganhoSem`.
- Grafico: `Rentab.serie(res, periodo, classe, comProventos)`: 4o argumento `false` = sem proventos (padrao = com). O retorno traz `comProventos`.
Numeros de hoje (base 28/12, sem as compras de 29/12): carteira COM -4,73% / SEM -5,23%; out -3,10/-3,13; nov +3,22/+2,98; dez -4,75/-5,00. Classes (com / sem): Acoes -11,27/-11,32; FIIs -0,55/-2,42; ETFs +6,38/+6,35; Tesouro +3,90/+3,90; BTC -40,11 (sem proventos, igual). Ganho: -R$ 221,05 com / -R$ 244,41 sem (proventos R$ 23,36). Bate com a coluna "Estrita" do Esquadro (diferenca max. 0,01 p.p.; R$ 0,03).

## 2. IFIX (item 2)
- Fonte OFICIAL da B3, lida sozinha, sem Yahoo (o Yahoo so devolve o ultimo dia do IFIX): `sistemaswebb3-listados.b3.com.br/indexStatisticsProxy/IndexCall/GetDownloadPortfolioDay/<base64 {"index":"IFIX","language":"pt-br","year":"2026"}>` = CSV dia x mes com o fechamento diario (`historico.js` -> `parseIfixCsv`/`ifixB3`, 3 tentativas; falha mantem a serie anterior e vai para `falhas`). Gravado em `historico.json -> precos.IFIX` (mesmos `dias`) e `fontes.IFIX`.
- Na `rentabilidade.js`: `res.idx.IFIX` na mesma base (1 no 1o dia com posicao), `res.total.IFIX`, `mensal[].IFIX`, `anual[].IFIX`, `m12.IFIX`, `porClasse[].total.IFIX`, `serie().IFIX`, e **`res.ifixAte`** = data do ultimo dado da B3 (hoje 28/12; a B3 so publica o dia depois do fechamento). Depois dessa data o indice fica parado e entra um aviso em `res.avisos`.
- Prova com a serie real injetada em memoria: IFIX desde 02/10 = **-4,35%** (out -3,32; nov +1,22; dez -2,25), ate 28/12. Carteira COM proventos = -4,73%, entao a carteira rende 0,38 p.p. abaixo do IFIX no periodo; SEM proventos (-5,23%) a diferenca seria injusta.

## 3. O que o app precisa mostrar (para o CEO integrar)
1. **Botao "Com proventos / Sem proventos"** (padrao COM) valendo para grafico e tabela: grafico = `Rentab.serie(res, periodo, classe, comProv)`; tabela mes a mes = `m.carteira` x `m.carteiraSem`; totais = `res.total.carteira` x `.carteiraSem`; por classe `porClasse[cl].total.carteira|carteiraSem`; por ativo `rent|rentSem`; ganho em R$ = `ganho|ganhoSem`. CDI, IPCA, IBOV e IFIX nao mudam com o botao.
2. **IFIX como linha/coluna ao lado do IBOV**, rotulo "IFIX (B3)" e legenda "dado ate DD/MM" a partir de `res.ifixAte`.
3. **Aviso fixo perto do botao/grafico** (texto sugerido): "IFIX e Ibovespa (IBOV) ja contam os proventos reinvestidos. A comparacao justa com eles e com a carteira COM proventos." Com "Sem proventos" ligado, mostrar o mesmo aviso em destaque.
4. **Pendentes (item 5):** `res.pendentes = [{papel, data, tipo, qtd, custo}]` e um texto pronto em `res.avisos`: "5 movimento(s) de 29/12 a confirmar: o historico de precos vai so ate 28/12; entram na rentabilidade quando o pregao chegar (nao avaliados pelo fechamento anterior)." Sugestao de tela: faixa ou linha "A confirmar (pregao ainda nao chegou)" com a lista (papel, qtd, custo em R$) e a nota "investido e ganho abaixo NAO incluem estas compras". Atencao: `investido` do periodo passou a ser SO o que ja tem preco de fechamento; o custo dos pendentes nao esta nele (some `pendentes[].custo` se a tela quiser mostrar o custo total da carteira).

## 4. Custo pela regra declarada (item 4) — antes × depois
Regra nova (escrita no cabecalho do arquivo): compra com custo conhecido (`total` do lancamento, senao `preco x qtd + taxas`) entra por esse valor e nao e mais reescalada. So a compra SEM preco (21/12 dos ETFs) e avaliada pelo fechamento do dia e absorve o resto do PM. Sem compra sem preco, a escala global (centavos) fecha o grupo com qtd x PM, como antes.
| Numero | Antes | Depois (estrita, sem pendentes) | Esquadro (estima) |
|---|---|---|---|
| Carteira, total desde 02/10, com proventos | -4,67 | **-4,73** | -4,68 (conv. app) / -4,73 (estrita) |
| Carteira, sem proventos | -5,17 | **-5,23** | -5,18 / -5,23 |
| dez/2026 com proventos | -4,69 | **-4,75** | -4,70 / -4,75 |
| ETFs, total com proventos | +6,59 | **+6,38** | +6,46 / +6,38 |
| BTC | -39,96 | **-40,11** | -40,07 / -40,11 |
| Acoes | -11,20 | **-11,27** | -11,20 / -11,27 |
| Ganho em R$ (base 28/12) | -218,04 | **-221,05** | -218,04 / -221,02 |
| Investido (R$) | 6.296,32 | **5.923,98** (+ R$ 372,34 de pendentes fora) | 5.923,95 |
Isto junta DOIS efeitos que o Esquadro separou: (a) as 5 compras de 29/12 sairam da serie (item 5): por isso a carteira vai de -4,67 para -4,73 e Acoes de -11,20 para -11,27 (BBDC3 a 12,92 nao e mais avaliada a 13,16); (b) o custo real do BTC/GOLD11/MUND11 (sem reescalar): BTC fluxos de 02/10 R$ 77,23 e 21/10 R$ 19,80 (antes 77,33 e 19,83), e o ETF volta ao custo certo de 21/12. Os numeros "Esquadro (conv. app)" so aparecem com as compras de 29/12 incluidas, o que nao fazemos mais; a coluna "estrita" e a comparavel e bate (<= 0,01 p.p.).
Efeito residual esperado: quando o `historico.json` ganhar o pregao de 29/12 (a rodada de hoje a noite ja traz: o ensaio `HISTORICO_SECO` listou 63 pregoes ate 29/12), as 5 compras entram sozinhas, com o custo REAL (GOLD11 20,96; MUND11 104,62; BBDC3 12,92...), e a rentabilidade do dia 29/12 passa a refletir so o movimento de preco daquele dia.

## 5. Movimento depois do ultimo pregao (item 5)
Antes: entrava pelo ultimo fechamento conhecido e criava ganho que nao existiu (BBDC3 +R$ 1,92; MUND11 +R$ 0,86; GOLD11 +R$ 0,20). Agora: fica em `pendentes`, fora da serie; o custo dele sai da distribuicao do PM (sem isso a escala dos demais lancamentos distorceria). HGCR11 e Tesouro IPCA+ 2040 continuam "fora" (sem serie de precos); entram quando o robo gravar a serie.

## 6. Convencao do 1o dia (item 6)
Nao mexi. Continua: cota = 1 no fechamento de 02/10 (R$ 2.475,28), nao no custo pago (R$ 2.483,93). Decisao do dono pendente; com a convencao pelo custo o Esquadro estimou total -5,06 (com) / -5,55 (sem).

## 7. Nao verificado / limites
- `historico.json` ainda sem IFIX (so a proxima rodada do robo grava); a tela hoje mostra IFIX "sem historico" ate la.
- O IFIX da B3 nao inclui 29/12 ate o fechamento; fechamentos do Yahoo e dolar continuam sem 2a fonte (lacunas do Esquadro 4 e 6 seguem abertas).
- A conta continua dependendo de `premissas.json -> movimentos`; compras sem preco nem total (GPUS11 1, GOLD11 5, MUND11 6 de 21/12) seguem estimadas pelo fechamento do dia, com o total fechado em qtd x PM.

## FIM DO PARECER
