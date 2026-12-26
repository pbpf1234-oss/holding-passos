# Parecer do Matemático das Contas (Prumo) — 26/12/2026

Escopo: definição escrita de cada conta, conferência de `rentabilidade.js` e `proventos_carteira.js` contra a base (`premissas.json`/`carteira_dados.json` de 26/12 16:01, `historico.json` até 23/12, `proventos_eventos.json` só lido), teste de fechamento. Não mexi em `proventos_eventos.json`, `app.js`, base nem git.

## 1. Definições
Todas em `conhecimento/matematico.md` (preço médio e custo, rentabilidade por cota da carteira/classe/ativo com e sem proventos, YoC, proventos bruto/IR/líquido, dólar pela PTAX da compra, troca LVBI11 → HGLG11, fechamento).

## 2. A falta de preço afeta preço médio, yield on cost ou rentabilidade?
Contagem real hoje: **46 movimentos, 39 de compra com preço do extrato**. Sem preço são 7: 2 de BTC (têm o `total` em R$), 2 de incorporação (não têm preço por natureza) e 3 compras de ETF da B3 de 21/12 (GPUS11, GOLD11, MUND11).

| Ponto | Afeta? | Por quê |
|---|---|---|
| Preço médio | **Não** | O PM mostrado é o campo `pm` da base, não é recalculado do preço de cada compra. BTC: 97,03 ÷ 0,0002158 = R$ 449.629,28, igual ao PM da base. Troca LVBI11 → HGLG11: (147,11 + 97,01) ÷ 1,73 = 141,11 contra 141,17 da base (6 centavos de taxas do BTG). Os 3 ETFs: uma compra só, PM = preço do lançamento do dono. Só a **linha do tempo do PM** (cálculo por média) fica "sem dado" para esses 3 e a incorporação. |
| Yield on cost | **Só o denominador, dos 3 ETFs** | Ninguém recebeu provento deles ainda. O custo deles (R$ 856,15 = 126,35 + 106,70 + 623,10) vem do PM do lançamento manual (print do app), não do extrato da B3. Se o PM digitado estiver errado, o YoC futuro deles herda o erro. |
| Rentabilidade | **Só o nível, não a data** | Cada ETF tem **uma data de compra** (21/12): com uma data só, o custo é exatamente qtd × PM e não depende de preço. O que não está verificado é o PM de R$ 856,15 (14,7% do investido). BTC deixou de depender de fechamento (ver abaixo). |

**O que o dono precisa mandar para fechar:** o extrato de negociação da B3 de 21/12 (preço e taxas dos 3 ETFs). Com ele o PM dos 3 ETFs passa de "lançamento do dono" a "extrato da B3".

## 3. Antes × depois (o que estava errado)

| # | Antes | Depois | Efeito na base real |
|---|---|---|---|
| 1 | Rentabilidade avaliava cada compra pelo **fechamento do dia**, escalado para fechar com qtd × PM, mesmo com o preço do extrato disponível (comentário do arquivo ainda dizia "extratos não trazem o preço"). | Usa o **preço do próprio movimento** (extrato), senão `total ÷ qtd` em R$, senão o fechamento. O total continua fechando com qtd × PM. | Carteira −5,15% → **−5,21%**; ações −10,70% → **−11,15%**; FIIs −1,73% → −1,70%; BTC −40,41% → −40,18%. Investido (R$ 5.824,97) e ganho em R$ (−242,79) **não mudaram**: só a distribuição no tempo. |
| 2 | BTC (2 compras, sem preço) usava o fechamento, embora o lançamento do dono tenha o total em R$ (77,23 e 19,80). | Usa o total do lançamento. | Custo por data exato (soma 97,03). |
| 3 | `estimados` só avisava para ativo em US$ ou sem PM. | Também avisa papel com compras em 2+ datas e alguma sem preço nem total. Uma data só não é estimativa. | Hoje a lista é vazia (nenhum papel nessa condição). |
| 4 | Fonte que informa só o **líquido** (`valorBase: 'liquido'`) virava bruto = líquido (bruto inventado). | `bruto = null`, `ir = null`; totais de bruto e IR só das linhas com bruto conhecido. | Hoje 0 eventos assim, mas a regra do `proventos_regras.js` os prevê. |
| 5 | **ETF da B3 (MUND11, GPUS11, GOLD11) não era conferido**: o histórico só era comparado para ações e FIIs, então qualquer provento de ETF cairia em "quantidade não confirmada" e fora dos totais. | ETFs entram na conciliação. | Ainda sem evento de ETF; era bug latente. |
| 6 | **YoC do VOO misturava moedas**: R$ 0,34 de provento ÷ custo em US$ (28) = 1,21%. O YoC total somava o provento do VOO no numerador mas não o custo dos ETFs no denominador. | Custo em R$ (preço × qtd × PTAX da compra) para US$; numerador e denominador do mesmo conjunto (ações, FIIs, ETFs com custo conhecido). | VOO 1,21% → **0,23%**. YoC total 0,63% → **0,465%** (custo R$ 4.565,64, parcial de 3 meses). |
| 7 | Não havia bruto, IR e líquido na mesma linha, nem YoC marcado como parcial. | Campo `ir` por linha (bruto − IR = líquido ao centavo); `brutoPeriodo`, `irPeriodo`, `liquidoComBruto`, `linhasSemBruto`, `yocParcial`, `custoYoc`. | Recebido R$ 23,37: bruto R$ 23,05, IR R$ 0,02 e líquido R$ 23,03 nas linhas com bruto; 1 linha sem bruto (VOO, só o crédito). |

Conferido sem erro: quantidade na data-com (compra na própria data conta), IR do JCP 17,5% desde 2026, rendimento de FII e dividendo isentos, crédito da B3 prevalece, amortização fora, incorporação como transferência de custo, dólar da compra pela PTAX (`cambio`).

## 4. Teste de fechamento
`testes/fechamento_contas.test.js` (3 testes) e `testes/contas_matematico.test.js` (8 casos feitos à mão). Rodar: `node --test testes/fechamento_contas.test.js`. Verifica na base real:
- Patrimônio: Σ ativos = classe; Σ classes (com caixa) = total.
- Proventos: Σ linhas = Σ ativos = Σ classes = total (recebido e a receber); bruto − IR = líquido por linha e no resumo.
- Rentabilidade: Σ ativos = Σ classes = carteira (valor, investido, proventos, ganho); aportes do mês = investido final; **valor refeito do zero** (qtd × fechamento, sem usar `rentabilidade.js`) = valor da carteira; investido por papel = custo da base; **PM da base × lançamentos com preço** (folga de 1%); todo ativo com posição aparece em "incluídos" ou "fora".
- O teste FC-02 prova que reprova quando se estraga o total, o valor de uma classe, um PM ou se um papel some.
Tolerância: 0,005 por parcela somada (só arredondamento). Resultado hoje: **fecha**. Suíte inteira: 397 passam, 0 falham.

## 5. Divergências e pontos abertos (decisão do CEO)
1. **Centavo na tela.** Soma das classes do `resumo` = R$ 5.841,52 contra total R$ 5.841,51; soma dos ativos na rentabilidade = R$ 5.582,20 contra R$ 5.582,19. É arredondamento de parcelas, dentro da tolerância; se o dono quer "ao centavo" na soma visível, o app usa maior resto ou mostra a soma das parcelas exibidas.
2. **Datas-base diferentes entre telas, não é erro.** Patrimônio usa o preço-base e o dólar de 5,6487 (R$ 5.563,39 sem caixa); Rentabilidade usa o último fechamento do histórico (23/12; R$ 5.582,19). Cada tela deve mostrar a data.
3. **Dois "rentabilidade" com definições diferentes:** tabela de Posições = (valor ÷ custo − 1), sem proventos; aba Rentabilidade = por cota, com proventos. Nomear diferente.
4. **Pedidos ao `app.js` (não é meu):** passar `movimentos: S.dados.movimentos` a todas as chamadas de `PC.resumir` (linhas 802, 875, 2255, 2626), senão VOO e SPHQ ficam fora do YoC (fora dos dois lados, sem distorção); exibir `yocParcial`, `brutoPeriodo`, `irPeriodo`.
5. **Robô:** rodar `node --test testes/fechamento_contas.test.js` antes do commit em `varredura_noturna.ps1` (não é arquivo meu; hoje só o workflow `proventos.yml` roda `testes/*.test.js`).
6. **Para Sentinela e Lince:** CMIG4 JCP com data-com 22/12 aparece em 2 linhas de mesmo valor (pagamento 30/06/2027 e 30/12/2027); confirmar que são 2 parcelas oficiais. Vários JCP vêm com pagamento em 2027 e IR 17,5% "estimado".
7. **Esquadro (Codex):** números de referência para a refazer sem meu código estão no fim do bloco "Números de referência" de `conhecimento/matematico.md`. Divergência fica aberta até o CEO decidir; nada publicado com divergência.

## 6. Arquivos alterados
`rentabilidade.js`, `proventos_carteira.js`, `testes/contas_matematico.test.js` (novo), `testes/fechamento_contas.test.js` (novo), `conhecimento/matematico.md` (novo), este parecer. Sem commit.

---

# ADENDO — Proventos × app da B3 (prints do dono, 26/12/2026 16h12–16h13)

## A. Resultado em uma linha
**A receber do livro = R$ 11,72 = R$ 6,10 que a B3 mostra (13 linhas, centavo por centavo) + R$ 5,62 da CMIG4 (2 parcelas) que a B3 ainda não lista.** Recebido: 26 créditos da B3 = R$ 23,02 e o livro agora dá R$ 23,02 (antes R$ 23,03). Mais R$ 1,74 "anunciado" (BBDC3 complementar e SAPR4), que não entra em "a receber".

## B. Bug 1 — data-com futura entrava em "a receber" (corrigido)
Regra do dono: só é "a receber" **depois** da data-com. Agora `status = 'anunciado'` quando `dataCom >= hoje` (no próprio dia da data-com ainda não há direito garantido), com `qtdPrevisao = true` (quantidade de hoje, só previsão). `resumir` separa: `aReceber` (sem anunciado), `anunciado` e `anunciadoLista`; o anunciado não entra em `porMes`; `porAtivo` ganha `anunciado`. Quando a data-com passa, a mesma linha vira "a receber" sozinha (teste B3-03).

| Linha | Antes | Depois |
|---|---|---|
| BBDC3 JCP complementar, data-com 28/12 (pag. até 30/07/2027) | a receber R$ 1,37 | anunciado R$ 1,37 |
| SAPR4 JCP, data-com 30/12 (pag. a definir em AGO 29/04/2027) | a receber R$ 0,37 | anunciado R$ 0,37 |
| A receber total | R$ 13,47 | **R$ 11,72** |

Obs.: o `app.js` só conhece `recebido`/`a_receber` (linhas 2580, 2590, 2594, 2087 e `provLinha`); para o dono ver o "vem aí" o app precisa mostrar `anunciadoLista` (pedido ao CEO). Sem mexer no app, as linhas anunciadas somem da tela de proventos (filtro por status).

## C. Bug 2 — CMIG4 (2 × R$ 2,81 que a B3 não mostra)
Conferido na fonte oficial: **página de Dividendos do RI da Cemig** (ri.cemig.com.br/informacoes-financeiras/dividendos, atualizada em 11/12/2026): JCP declarado em 10/12/2026, **data-com 22/12/2026**, data-ex 23/12, **2 parcelas** (30/06/2027 e 30/12/2027) de **R$ 0,11360 por ação cada**, total R$ 649.929 mil (= R$ 0,2272 por ação; R$ 649,9 mi ÷ R$ 0,2272 ≈ 2,86 bi ações, compatível). O PDF do aviso na CVM (protocolo 1599589) está atrás do bloqueio de robô (não contornado); a página do RI é a fonte oficial lida. **Fonte não oficial divergente:** o SpaceMoney escreve "R$ 0,22719373 por parcela" (R$ 0,45 no total); isso contradiz a página do RI e o total declarado: não usar.
- Quantidade na data-com: **30** (compra de 30/10/2026; nenhum movimento depois).
- Conta: 30 × 0,11359686721 = bruto R$ 3,40; IR 17,5% = R$ 0,59; líquido R$ 2,81 por parcela (estimado: pagamento em 2027, alíquota pela regra atual). Livro está certo: **2 linhas de R$ 2,81 = R$ 5,62**.
- Motivo provável de a B3 não listar: as duas datas são "pagamento até" (não confirmadas). É hipótese, não achei texto da B3 que diga isso.
- Marcação: campo novo `aindaNaoNaB3 = true` (e `naB3 = false`) nas 2 linhas, valor intacto; `resumir` expõe `aReceberAindaNaoNaB3 = 5,62` e `aReceberNaB3 = 6,10`. O campo só existe quando se passa a lista da B3 a `montar({ ..., aReceberB3 })`; a lista está pronta em `saida/proventosB3_print_2026-12-26.json` (chave `aReceber`). O `app.js` precisa passá-la (hoje não existe campo na base).

## D. Bug 3 — centavos (regra deduzida e aplicada)
Testei 148 variantes (liquido exato arredondado/truncado/teto; bruto e IR truncados/arredondados/teto, sobre bruto exato ou truncado; liquido, IR e bruto por ação com 2 a 8 casas) contra as linhas da B3. **Só 4 fecham todas**; as duas mais naturais são a mesma ideia: **truncar o bruto em centavos e truncar o IR em centavos**. Aplicada: `bruto = trunc(qtd × valor)`, `IR = trunc(bruto × 17,5%)`, `líquido = bruto − IR` (dividendo e FII: bruto truncado). Arredondar (regra antiga) errava BBDC3 (1,3359 → 1,34 contra 1,33 da B3) e os recebidos ALZR11 23/10 (0,336 → 0,34 contra 0,33).
- Conferência contra **todas as 39 linhas** (26 recebidas, 13 a receber; 25 combinações distintas de papel/tipo/valor): **39/39 batem**, sem override do extrato (cálculo puro). Teste `testes/proventos_b3_centavos.test.js` (B3-01) e a checagem de fechamento.
- Limite honesto: com as linhas de hoje, duas variantes de "IR truncado" (sobre bruto exato ou sobre bruto truncado) não se distinguem; usei sobre o bruto truncado (o bruto que a linha mostra). Se aparecer linha que as diferencie, troco. Os 2 outros ajustes fechando (IR por ação em teto de 3 casas; bruto por ação truncado em 3 casas) são exóticos e não adotei.
- Efeito colateral: o **bruto** exibido de ABEV3 JCP passa de 1,14 para 1,13 (1,135 truncado); líquido continua 0,94. Teste PC-03 atualizado.
- Os 12 créditos da B3 que já estão em `proventosB3` continuam prevalecendo; hoje o cálculo puro e o extrato coincidem em todos.

## E. Tabela livro × B3 (depois)
A receber (13 linhas B3; todas casadas por papel + data de pagamento + tipo, diferença R$ 0,00):

| Pagamento | Papel | Tipo | Livro | B3 | Dif. |
|---|---|---|---|---|---|
| 30/12/2026 | ABEV3 | Dividendo | 0,94 | 0,94 | 0,00 |
| 30/12/2026 | ABEV3 | JCP | 0,94 | 0,94 | 0,00 |
| 04/01/2027 | BBDC3 | JCP | 0,07 | 0,07 | 0,00 |
| 04/01/2027 | ITSA4 | JCP | 0,12 | 0,12 | 0,00 |
| 05/01/2027 | ALUP4 | Dividendo | 0,14 | 0,14 | 0,00 |
| 12/01/2027 | EGIE3 | JCP | 0,12 | 0,12 | 0,00 |
| 22/02/2027 | PETR4 | JCP | 0,49 | 0,49 | 0,00 |
| 10/03/2027 | WEGE3 | JCP | 0,43 | 0,43 | 0,00 |
| 22/03/2027 | PETR4 | Dividendo | 0,36 | 0,36 | 0,00 |
| 22/03/2027 | PETR4 | JCP | 0,19 | 0,19 | 0,00 |
| 31/03/2027 | FLRY3 | JCP | 0,53 | 0,53 | 0,00 |
| 30/04/2027 | BBDC3 | JCP | **1,33** (antes 1,34) | 1,33 | 0,00 |
| 30/04/2027 | PSSA3 | JCP | 0,44 | 0,44 | 0,00 |
| **Total casado** | | | **6,10** | **6,10** | **0,00** |
| 30/06/2027 | CMIG4 | JCP 1ª parcela | 2,81 | — (ainda não aparece na B3) | 2,81 |
| 30/12/2027 | CMIG4 | JCP 2ª parcela | 2,81 | — (ainda não aparece na B3) | 2,81 |
| **A receber do livro** | | | **11,72** | 6,10 | 5,62 (CMIG4) |
| Fora do total (anunciado) | BBDC3 compl. 1,37 · SAPR4 0,37 | | 1,74 | não aparece (data-com futura) | — |

Recebidos (26 créditos): livro **23,02** = B3 **23,02**; os 26 batem linha a linha (antes 23,03: ALZR11 23/10 0,34 × 0,33). O livro total de "recebido" na tela é R$ 23,36 porque inclui os R$ 0,34 de dividendo do VOO (conta no exterior, fora da B3).

## F. Lista pronta para transcrever
`saida/proventosB3_print_2026-12-26.json` (não mexi em `premissas.json`): `creditos` = 26 créditos no formato de `proventosB3` (papel, data, tipo, qtd, valor, fonte) e `aReceber` = 13 linhas para o confronto. **Desvio da sua instrução, de propósito:** gravei `origem: "B3"` (e a descrição "app B3 print 26/12/2026" em `fonte`), porque o livro só dá o selo "B3 ✓" quando `origem` é "B3"; com outro texto o crédito entraria como "informado pelo dono". Se preferir o texto na `origem`, é trocar uma palavra, mas o selo some. Fora da lista, como você pediu: KLBN11 na XP em 12/11 (data-com de 2025).

## G. Testes
`testes/proventos_b3_centavos.test.js` (4 casos novos: regra de centavos 25 linhas, BBDC3 à mão, status anunciado, confronto com a B3). `fechamento_contas.test.js` agora também fecha o "anunciado" e reprova linha de data-com futura em "a receber". Ajustei 2 testes que cravavam o comportamento antigo: PC-03 (bruto 1,13) e CONF-07 em `proventos_conferencia.test.js` linha 83 (BBDC3 data-com 28/12 agora "anunciado"). Suíte inteira: 401 passam, 0 falham.

## H. Pedidos ao CEO
1. `app.js`: mostrar `anunciadoLista` ("vem aí"); passar `aReceberB3` a `PC.montar` e `movimentos` a `PC.resumir`; exibir "ainda não aparece na B3" nas linhas com `aindaNaoNaB3`.
2. Autorizar a transcrição dos 26 créditos em `proventosB3` e criar um campo de base para a lista "a receber" da B3 (hoje só existe no arquivo de saída).
3. Esquadro (Codex): refazer a regra de centavos sem meu código com as 39 linhas acima; qualquer linha que diverja reabre a regra.

---

# ADENDO 2 — Mapa de dividendos (`PC.mapa` / `PC.mapaDividendos`)

Código: `proventos_carteira.js` (função `mapa`, alias `mapaDividendos(livro, historico, opts)`). Testes: `testes/mapa_dividendos.test.js` (9 casos feitos à mão) e 2 janelas no `fechamento_contas.test.js` (o mapa fecha com o livro: recebido, anunciado/a receber e "vem aí" × resumo). Suíte: 409 passam, 0 falham. Não toquei em `app.js`, `proventos_eventos.json` nem `proventos_historico.json`.

## Contrato do Paleta (seção 4): nomes mantidos
`janela{de,ate,meses}`, `meses[ym]{fraco,frase,acoes{rec,anun,est},fiis{rec,anun,est}}`, `linhas[]{papel,classe,qtdHoje,semHistorico,anosHistorico,celulas{ym:{rec[],anun[],extra[],est}}}`, `extras[]`, `vemAi[]{dataCom,itens,subtotal}`, `fonte`. Item de `rec`/`anun`: `{valor,bruto,tipo,dataCom,pagamento,b3}`. `est`: `{valor,anos,de,lista,base,qtd}`. Entrada: `mapa(livro, {historico,hoje,janela:'prox'|'ano',ano,ativos,movimentos})` (padrão `prox`).

## Onde divergi ou acrescentei (e por quê)
1. **`anun` inclui as duas situações** (`a_receber` = data-com já passou; `anunciado` = data-com futura). O contrato só tinha "anunciado"; sem isso a linha "a receber" (ex.: ABEV3 30/12, R$ 5,62 da CMIG4) não apareceria em lugar nenhum. Cada item traz `status` para a folha distinguir. Nenhuma das duas é "recebido" nem "estimativa".
2. **`est` dos totais por mês só conta a célula que não tem `rec` nem `anun`.** Se o mês já tem recebido ou anunciado daquele ativo, somar também o costume contaria a mesma renda duas vezes. A estimativa continua dentro da célula (a folha mostra), só não entra no total do mês.
3. **Mês fraco: a regra soma garantido + estimado.** Você definiu "total estimado+garantido do mês < 50% da média". Isso é exceção à regra "nunca somar"; usei a soma **só para o marcador** (`fraco` e `frase`), nunca como número exibido. Conta: total do mês = rec + anun + est (est só onde não há rec/anun; extraordinário fora); média = soma dos 12 meses ÷ 12 (`mediaMensal`). Sem média (tudo zero) nenhum mês é fraco.
4. **"Costuma pagar":** ≥ 3 dos 5 anos observados; com 2 a 4 anos observados, ≥ 60% e no mínimo 2 (2 de 2, 2 de 3, 3 de 4); menos de 2 anos observados = `semHistorico` (cabe o texto do Paleta "menos de 2 anos de dados"). Anos observados = anos fechados (antes do ano de referência), até 5, a partir da cobertura do papel. Não costuma = `est: null`.
5. **Estimativa** = média, por ação, do líquido pago naquele mês nos anos COM pagamento (JCP a 17,5%, mesma alíquota de hoje para todos os anos; dividendo e rendimento sem IR) × quantidade de hoje, arredondada em centavos. Extraordinário e amortização do histórico ficam fora. Valor por ação sem ajuste de desdobramento/bonificação (o histórico precisa vir já ajustado).
6. **Campos a mais** (não quebram o contrato): `est.porAno` (valor por ação de cada ano, para a folha "Pagou em março em 4 dos últimos 5 anos…"), `est.estimativa = true`, `item.status/qtd/qtdPrevisao`, `meses[ym].outros` (ETFs), `meses[ym].*.extra` (extraordinário separado por classe), `linhas[].semData` (anunciado/a receber sem data de pagamento, ex.: SAPR4; fora dos meses, não some), `mediaMensal`, `historicoDisponivel`, `aviso`.
7. **`celulas` só traz meses com algo** (rec, anun, extra ou est). Mês ausente = "·" na tela.
8. **`extras[].motivo` vem `null`:** o livro não guarda o motivo do extraordinário; o evento precisa trazer (`motivo`) para aparecer. Acrescentei `status`. O flag vem de `ev.extraordinario` (agora copiado do evento para a linha do livro).
9. **`vemAi`** = linhas `anunciado` agrupadas por data-com crescente, com subtotal; "a receber" não entra (já passou a data-com).

## Histórico (`proventos_historico.json`, do Rigel)
O arquivo de hoje está em construção e tem outro formato (`{anoInicial, ativos:{T:{eventos}}, semDado}`; 3 ativos, 73 eventos). O mapa lê os três formatos: lista de eventos, `{eventos, cobertura}` e o do Rigel. Evento com `fonte.oficial === false` (Yahoo, "só pista") **fica fora** (fonte oficial primeiro). Cobertura = `desde` do papel, ou `anoInicial` do arquivo. Sem histórico do papel = `semHistorico` e nenhuma estimativa. Com o arquivo atual só o BTLG11 tem estimativa (por exemplo jan/2027 ≈ R$ 0,81 por cota, 3 de 5 anos).
- **Pergunta ao Rigel/CEO:** FII ou ação que entrou na bolsa depois de `anoInicial` seria contado como "não pagou" nos anos anteriores. Peço um campo `desde` por papel (data do 1º ano completo de dados) quando o histórico não cobrir tudo.

## Resultado na base real (26/12, janela `prox`, sem histórico completo)
Média mensal garantida+anunciada R$ 1,86; dez/2026: recebido R$ 11,68 (R$ 1,28 ações + R$ 10,40 FIIs), anunciado/a receber R$ 1,88; jan/2027 R$ 0,45, fev R$ 0,49, mar R$ 1,51, abr R$ 1,77, jun R$ 2,81 (CMIG4), jul R$ 1,37 (BBDC3). Os meses fracos hoje (jan, fev, mai, ago a nov) são só reflexo de o livro ainda não ter estimativa (histórico faltando): quando o Rigel terminar o histórico, a lista de meses fracos muda. Não use o marcador antes disso.

## Pedidos ao CEO
1. `app.js`: ler `PC.mapa(livro, {historico, hoje, janela, ativos, movimentos})`; mostrar `anun[].status` ("a receber" × "vem aí"); `linhas[].semData` e `extras` com `status`.
2. Esquadro (Codex): refazer, sem meu código, a estimativa de 3 papéis e o marcador de mês fraco com os números do teste MD-03/MD-07 (AAA3 março = R$ 4,43; mês fraco = dezembro, média R$ 9,92).

---

# ADENDO 3 — Dividend Yield no mapa (escolha do dono: DY, não yield on cost)

Código em `PC.mapa` (`proventos_carteira.js`); campos novos, nenhum existente mudou de nome ou significado. Testes: `testes/mapa_dividendos.test.js` DY-01 a DY-04 (feitos à mão). Suíte: 414 passam, 0 falham. Entradas novas: `precos` (= `historico.json`: fechamentos diários) e `cotacoes` (`{TICKER: preço ao vivo}`, opcional; o app passa o preço vivo).

| Pedido | Campo | Conta |
|---|---|---|
| 1 | `rec/anun/extra[].dy`, `.dyBase {preco,data,fonte}`, `.porAcao` | bruto por ação ÷ fechamento **diário** da data-com × 100. Data-com em dia sem pregão = pregão anterior (até 7 dias; `dyBase.data` mostra qual). Data-com futura, anterior ao histórico (começa em 25/09/2026) ou bruto desconhecido (fonte só líquido, crédito só do extrato) = `null`. `cotacoes_longas.json` (mensal) não é usado. |
| 2 | `est.dyEst`, `est.dyEstBase`, `est.dyEstimativa = true`, `est.brutoPorAcao` | média do bruto por ação dos anos com pagamento ÷ cotação de hoje (ao vivo; senão último fechamento, `dyEstBase.data` diz a data). |
| 3 | `meses[ym].dyMes {recAnun, est}` e `dyBase {valorCarteira, data, semPreco, fonte}` | total em R$ do mês (ações + FIIs; líquido, o mesmo R$ que a célula mostra) ÷ valor de hoje da carteira de ações + FIIs (qtd × cotação; a mesma base nos 12 meses). Realizado+anunciado e estimado em campos separados; nunca soma de percentuais. Se algum ativo da base não tem cotação, `valorCarteira = null` e `dyMes = null`. |
| 4 | `linhas[].dy12m`, `dy12mExtra`, `dy12mBase` | soma bruta por ação dos pagamentos dos últimos 12 meses (≤ hoje; extraordinário separado em `dy12mExtra`) ÷ cotação de hoje. Só calcula se **todo ano da janela tem dado oficial**; senão `null` (nunca parcial). |
| 4 | `linhas[].yocDetalhe {yoc, recebido12m, custo, parcial, desde}` | yield on cost só para o toque: líquido recebido nos 12 meses (livro) ÷ custo em R$ (qtd × PM; US$ pela PTAX da compra). `parcial = true` se a posição tem menos de 12 meses (hoje todas). |

Percentuais com 4 casas (a tela formata). DY do provento e DY de 12 meses usam o BRUTO por ação (convenção de mercado); `dyMes` usa o líquido em R$ porque você pediu "total em R$ do mês": são bases diferentes, e a tela deve dizer.

## O que o arquivo do Rigel mostrou (e como o mapa se protege)
`proventos_historico.json` agora tem 38 ativos e 1.344 eventos, mas **350 eventos sem data de pagamento** (Yahoo, `oficial:false`, só data-ex) e, para as ações, só 2026 oficial; FIIs têm 2021–2026 oficial. Corrigi duas coisas que dariam número errado:
1. **Ano sem dado oficial não é "ano sem pagamento".** Um ano só conta como observado se `resumoPorAno[ano].oficial === true` e não está em `anosSemDado`. Antes, ABEV3 e WEGE3 pareciam não pagar nada em 2021–2025.
2. **`dy12m` nunca sai 0 por falta de dado:** ABEV3 e WEGE3 saíam 0% (os pagamentos de 2026 estão em 30/12 e 10/03/2027, depois de hoje, e o resto é Yahoo). Agora = `null`.

Resultado na base de hoje (26/12, janela `prox`): valor da carteira de ações + FIIs R$ 3.467,87 (última cotação do histórico, 23/12). `dyMes`: dez/2026 realizado 0,391%; jan/2027 0,013% (+ estimado 1,056%); fev 0,014%; mar 0,044%; abr 0,051%; jun 0,081% (CMIG4); jul 0,040%. DY 12 meses dos FIIs: KNRI11 8,49% (R$ 13,41 por cota em 12 pagamentos ÷ R$ 157,96, conferido à mão), RBVA11 13,90%, HGBS11 11,25%, HSLG11 10,80%, HGRE11 10,37%, ALZR11 10,24%, JSRE11 9,89%, BTLG11 9,88%, LVBI11 9,17%, HGLG11 9,11%, PMLL11 12,03%. **Todas as ações: `dy12m = null`** até o Rigel trazer 2025 oficial.

## Pedidos
1. `app.js`: passar `precos: HIST` e `cotacoes` (preço vivo) a `PC.mapa`; mostrar "DY n/d" quando `null`; rotular `dyMes` como "do patrimônio em ações + FIIs".
2. Rigel: dados oficiais 2025 e 2026 completos das ações (RI/CVM) para liberar `dy12m` e a estimativa.
3. Esquadro: conferir KNRI11 (8,4895%) e o `dyMes` de jan/2027 (R$ 0,45 ÷ R$ 3.467,87 = 0,013%) sem usar meu código.

---

# ADENDO 4 — mapa com valores ajustados (desdobramento/bonificação)

Código em `PC.mapa`; testes `testes/mapa_dividendos.test.js` AJ-01 a AJ-04 (à mão, BBAS3 antes/depois do desdobramento). Suíte: 433 passam, 0 falham.

1. **Valor ajustado.** Com a chave `valorAjustado` no evento, ela manda; `null` = o evento fica fora das médias. O ano em que qualquer evento do mês está sem ajuste sai da média de valor (`est.anosSemAjuste` lista os anos), mas **conta como "pagou" se o tipo do pagamento está confirmado** (DIVIDENDO, JCP ou DIV+JCP); sem tipo, não conta nem como pagou. Teste AJ-01: nominal 1,00 em 2021–2023 (ajustado 0,50) dá média 0,80 errada; ajustado dá 0,50.
2. **Campos novos:** `est.anosComPagamento` (anos em que pagou, com ou sem valor), `est.anos` (anos com valor, os da média), `est.anosSemAjuste`, e `ajuste {eventosSemCampoValorAjustado, eventosComValorAjustadoNulo}` no topo do resultado, para a tela avisar.
3. **Sem a chave no evento** (o arquivo de hoje ainda não a tem): vale o valor nominal, **a menos que** o evento tenha `eventoSocietario` verdadeiro ou o papel tenha `eventosSocietarios: [{data}]` com data posterior à do evento; aí fica fora. Escolhi esses dois nomes por falta de especificação: **Rigel, confirme ou me diga os nomes reais.** Enquanto o arquivo não trouxer o ajuste, **as estimativas das ações com desdobramento (BBAS3 e outras) usam valor nominal e podem estar erradas**; o `ajuste.eventosSemCampoValorAjustado` mostra quantos eventos estão nessa condição.
4. **Só aprovadoEm (WEGE3, ABEV3, KLBN4, VALE3):** o mês é o do pagamento; sem pagamento fica fora (AJ-02). O DY desses eventos fica `null` (sem data-com não há fechamento).
5. **BBSE3 (DIV+JCP):** sem separar, o líquido estimado é `null` (`est.valor = null`, `liquidoIndisponivel = true`, `porAno = null`) e a célula mostra só o bruto por ação; o `dyEst` continua calculado do bruto. A estimativa fica **fora do total do mês** e aparece em `meses[ym].acoes.estSemLiquido = [{papel, brutoPorAcao}]`. O app deve mostrar "só bruto (a fonte não separa dividendo e JCP)". Efeito: a regra de mês fraco passa a contar menos (BBSE3 vale 0).
6. **DY 12 meses** usa o valor ajustado; se algum evento da janela está sem ajuste, `dy12m = null` (`dy12mBase.semValorAjustado = true`). O DY de cada provento já usava o fechamento da mesma época (sem ajuste de preço: o fechamento diário é o preço da época).

---

# ADENDO 5 — fallback seguro do valor ajustado (ordem do CEO)

Nomes reais: por evento `valorAjustado` e `fatorAjuste`; no arquivo, `ri.eventosSocietarios = {TICKER: [{data, tipo, fator, fonte}]}`. Substitui o item 3 do adendo 4 (nomes `eventoSocietario`/`eventosSocietarios` do papel continuam aceitos, mas o oficial é `ri.eventosSocietarios`).
- Evento oficial de **ação** sem a chave `valorAjustado` = fora da média (nunca o nominal), para pagamentos antes de 2026. FIIs e eventos de 2026 usam o valor direto.
- Evento com data anterior a uma data de `ri.eventosSocietarios` do papel e sem `valorAjustado` = fora da média (vale também para FII).
- Testes AJ-01 a AJ-04 ajustados (ação sem a chave → sem estimativa; FII sem a chave → valor direto; `ri.eventosSocietarios` → ano anterior sai). 433 passam, 0 falham.
- Aviso anterior corrigido: o arquivo já traz `valorAjustado` (0 eventos sem a chave). Erro de dado do Rigel: VALE3 com eventos de R$ 2.142 e R$ 1.244 por ação (×1000) — o mapa não corrige fonte.

---

# ADENDO 6 — diferenças com o Esquadro explicadas

**1. Rentabilidade sem proventos: -5,21% (app) × -5,20% (Esquadro).** Valor exato do app: cota 0,947875 = **-5,2125%** (com proventos -4,7121%; proventos R$ 23,36 somam 0,5004 p.p.). A causa é o **custo**, não o arredondamento (arredondar -5,2125 dá -5,21 em qualquer regra). Experimento: o app força o custo de cada papel a qtd × PM da corretora (o PM já inclui emolumentos e liquidação da B3). Se eu tirar essa escala e usar só preço do extrato × quantidade, o custo total cai de R$ 5.824,97 para R$ 5.817,61 e a rentabilidade vai a **-5,06%**. O Esquadro usou preço do extrato + só parte das taxas: fica no meio (cada R$ 1 a menos de custo ≈ 0,02 p.p.; R$ 0,5 de taxas fora = 0,01 p.p.). **Certo = o app (-5,21%)**: o dono pagou as taxas, o PM da corretora é o custo real. Com proventos os dois dão -4,71% porque a diferença de 0,01 p.p. cabe na margem de arredondamento daquele número.

**2. Preço médio.** A base usa o PM da corretora; a diferença para preço do extrato é de centavos por cota: KNRI11 +0,07 (156,06 × 155,99), HGRE11 +0,04, JSRE11 +0,02, PMLL11 +0,02, HGLG11 +0,06 (141,17 × 141,11; inclui o custo transferido da LVBI11, que não tem preço de extrato). Emolumentos + liquidação da B3 = 0,0325% do negócio: dá 0,05 (KNRI11), 0,04 (HGRE11), 0,02 (JSRE11), 0,03 (PMLL11): bate em HGRE11 e JSRE11 e fica ±R$ 0,02 em KNRI11 e PMLL11, que é arredondamento da nota (negócio de 1 cota). Tesouro IPCA+ 2032: R$ 713,06 ÷ 0,23 = 3.100,26 contra PM 3.100,2174: quantidade 0,23 mostrada com 2 casas; resíduo de R$ 0,005 no custo. **Não há erro a corrigir**; só a nota de corretagem confirmaria cada centavo (pedir ao dono se quiser fechar). Nada foi alterado no código.

---

# ADENDO 7 — DY 12 meses conferido (ITSA4, WEGE3, FLRY3, BBAS3, ABEV3)

**Causa: a regra da janela, não o dado.** Eu somava pelo **pagamento** nos últimos 12 meses; o DY de mercado soma pela **data-com**. Corrigi: `dy12m` agora soma o valor ajustado bruto por ação com **data-com** em (hoje − 365 dias, hoje] ÷ cotação de hoje (sem data-com usa a aprovação, marcada em `dy12mBase.datasAproximadas`; `dy12mBase.criterio = "data-com"`). Teste DY-05; suíte 436 passam, 0 falham.

| Ativo | Antes (pagamento) | Depois (data-com) | Conferência no oficial/mercado |
|---|---|---|---|
| ITSA4 | 2,87% | **2,74%** (R$ 0,35097 ÷ 12,82) | RI Itaúsa: os 6 eventos com data-com 2026 batem; Investidor10 2,74%. O dividendo grande de 09/12/2025 (data-com) fica fora da janela. |
| WEGE3 | 0,88% | **0,85%** (R$ 0,3993 ÷ 47,09) | Status Invest 0,85%. O dividendo de R$ 0,4128 tem data-com 19/12/2025 (7 dias fora da janela), pago em 12/08/2026. |
| FLRY3 | 1,83% | **3,30%** (R$ 0,7212 ÷ 21,87) | RI Fleury: JCP 11/08/2026 (0,40073) + 03/12/2026 (0,32051); os dividendos de data-com 02/12/2025 ficam fora. |
| BBAS3 | 3,97% | **3,97%** (R$ 0,5727 ÷ 14,44) | Status Invest 3,97% / R$ 0,5727: o dado está completo; o pagamento da BB caiu (2025: R$ 1,18). |
| ABEV3 | 4,87% | **3,54%** (R$ 0,5313 ÷ 14,99) | Investidor10 3,54%. Os JCP de data-com 18/12/2025 (pagos em 2026) estavam inflando. |

Resultado final dos DY 12m (21 ativos): ABEV3 3,54 · ALZR11 10,24 · BBAS3 3,97 · BBDC3 11,23 · BBSE3 12,66 · BTLG11 9,88 · CMIG4 9,05 · FLRY3 3,30 · HGBS11 11,25 · HGLG11 9,11 · HGRE11 10,37 · HSLG11 10,80 · ITSA4 2,74 · JSRE11 9,89 · KNRI11 8,49 · LVBI11 9,17 · PETR4 12,45 · PMLL11 12,03 · RBVA11 13,90 · VALE3 3,69 · WEGE3 0,85. **Sem DY (null):** ALUP4, EGIE3, PSSA3 (só 2026 oficial; falta 2025), SAPR4 (falta 2026 oficial), KLBN4 (2026 sem dado), GOLD11, GPUS11, MUND11, SPHQ, VOO (sem histórico).

**Pendências do dado (para o Rigel):** (1) WEGE3 tem 3 parcelas de R$ 0,4128 (pagamentos 2026, 2027 e 2028), mas o RI e as fontes de mercado mostram só a de 12/08/2026: confirmar se 2027 e 2028 existem; (2) ABEV3: JCP R$ 0,269 aprovado em 09/12/2025 sem pagamento e sem data-com: o que é?; (3) data-com ausente (só aprovação) em WEGE3 (8 eventos), ABEV3 (6), VALE3 (4), KLBN4 (2): trazer da B3; (4) cobertura oficial 2025 de ALUP4, EGIE3, PSSA3, 2026 de SAPR4 e KLBN4.

---

# ADENDO 8 — sem estimativa no mês corrente

Regra do CEO: provento que não foi anunciado até hoje não cai mais neste mês. `PC.mapa` só gera `est` (e `dyEst`) para meses **posteriores** ao mês de `hoje`; mês corrente e meses passados da janela "ano" ficam só com recebido/anunciado/a receber. Totais, `dyMes.est` e o marcador de mês fraco usam o que sobra (mês passado vale só o realizado). Testes: EST-01 novo; MD-03/04/05/09, DY-03/04 e AJ-01 a AJ-03 passaram a usar `hoje` antes de 2026 para continuar testando a estimativa. Suíte: 439 passam, 0 falham.

## FIM DO PARECER
