# Ordem: rentabilidade conferida do zero, com e sem proventos, e IFIX (pedido do dono, 29/12/2026 16h26)

Palavras do dono (resumo fiel): "essas contas foram conferidas, a rentabilidade ta corretinha, de acordo com a data, de acordo com tudo?"; ter a rentabilidade da carteira **com e sem proventos**, para ver as duas; ter o **IFIX** como benchmark para comparar.

Como e hoje (CEO, so lendo o codigo): `rentabilidade.js` (dono: Prumo) calcula por **cota** (retorno ponderado pelo tempo) desde 02/10/2026: `r_t = (V_t + D_t - F_t) / V_{t-1} - 1`; aporte entra no dia do movimento (`premissas.json -> movimentos`) e nao vira ganho; provento entra **liquido na data de pagamento**, so os recebidos com quantidade confirmada (`app.js -> rentRes()` passa o livro de `proventos_carteira.js`); precos de `historico.json` (Yahoo, fechamento diario), ativo em US$ = fechamento x dolar do dia; CDI (BCB 12), IPCA (BCB 433, distribuido pelos dias uteis), IBOV. Ja conferido: fechamentos internos do Prumo (soma ativos = classes = carteira; `testes/fechamento_contas.test.js`) e testes de unidade. **Nunca conferido:** uma conta independente, refeita do zero, comparada mes a mes com a tela.

## Parte 1 — ESQUADRO (conferencia independente, so leitura, nao mexe em codigo)
Sem usar `rentabilidade.js` nem `proventos_carteira.js`: refaca do zero, com `premissas.json` (movimentos, posicoes, proventosB3), `proventos_eventos.json` e `historico.json`:
1. A rentabilidade por cota da carteira, dia a dia, de 02/10/2026 ate o ultimo dia do `historico.json`; mes a mes (outubro, novembro, dezembro) e no total; tambem SEM proventos.
2. Os mesmos numeros que a tela mostra hoje: rode `node -e` chamando `rentabilidade.js` como o `app.js` chama (`rentRes()`), so para COMPARAR.
3. Tabela: mes | sua conta | tela | diferenca (pontos percentuais e R$), por classe tambem. Diferenca > 0,05 p.p. = achar a causa (data do aporte, preco faltando, provento na data errada, cambio, Tesouro, BTC, incorporacao LVBI11 -> HGLG11).
4. Liste onde falta preco, provento ou data (papel, dia, o que falta). Nao chame de certo o que nao foi conferido.
Grave `pareceres/rentabilidade/esquadro.md` terminando com `## FIM DO PARECER`. **Nao mude nada na tela nem no codigo**: se achar erro, diga o antes e o depois; o CEO avisa o dono antes de mudar.

## Parte 2 — PRUMO (depois da Parte 1)
1. Rentabilidade **com e sem proventos** (carteira, classe e mes a mes) em `rentabilidade.js`, com testes.
2. **IFIX** no `historico.js`: fonte oficial da B3 se der para ler sozinho (senao dizer qual fonte e por que), mesma base inicial, data do ultimo dado.
3. Diga o que o app precisa mostrar (o CEO integra o `app.js`): botao "com proventos / sem proventos" valendo para grafico e tabela; aviso de que IFIX e Ibovespa ja contam os proventos reinvestidos, entao a comparacao justa e com a carteira "com proventos".
Firecrawl proibido (use WebFetch/WebSearch). Sem programa novo de terceiros.

## Parte 2 — acrescimos depois do parecer do Esquadro (`esquadro.md`, 29/12/2026)
A conta independente bate com a tela (0,01 p.p.). Faca tambem, com testes, e diga o antes e o depois de cada numero:
4. **Custo pela regra declarada:** BTC pelo `total` do lancamento e preco real da compra quando existir (GOLD11 20,96 e MUND11 104,62 de 29/12), sem reescalar o grupo (Esquadro: ETFs +6,59 -> ~+6,46; BTC -39,96 -> ~-40,07; carteira -4,67 -> ~-4,68).
5. **Movimento depois do ultimo pregao do historico** (ex.: compras de 29/12 com historico ate 28/12): nao avaliar pelo fechamento anterior; deixar "a confirmar" ate o pregao chegar e dizer ao CEO o aviso da tela.
6. **NAO mude a convencao do 1o dia** (cota comeca no fechamento de 02/10 x no custo pago): e decisao do dono, pendente.
Grave `pareceres/rentabilidade/prumo.md` terminando com `## FIM DO PARECER`. Nao mexa em `app.js`/`styles.css`/`sw.js`: diga o formato que a tela precisa.
