# Prumo — DY da carteira hoje e Yield on Cost por classe (29/12/2026, base de cotações das 19h37 UTC)

Ordem: `pareceres/proventos_dy/ORDEM.md`. Código: `proventos_carteira.js` → `dyCarteira(livro, opções)` (novo; o `mapa` passou a usar `lerHistorico` e `janelaCoberta`, comportamento igual: 19 testes do mapa seguem verdes). Dados novos com fonte: `proventos_dy_confirmacoes.json`. Testes: `testes/dy_carteira.test.js` (10) + suíte inteira `node --test testes/` = 541 testes, 526 passam, 0 falham. Não mexi em `app.js`, `styles.css`, `sw.js`, `rentabilidade.js`, `premissas.json`.

**Texto da tela (obrigatório):** "Projeção do que foi pago nos últimos 12 meses, não promessa."

## 1. Regra única de janela (escrita no código e usada em tudo)
- Entra o evento cuja **data-com** está em (hoje − 365 dias, hoje]. Sem data-com: data da aprovação (marcada "aproximada"); sem as duas: pagamento.
- Valor = **bruto por ação/cota ajustado** (`valorAjustado`) do histórico **oficial**. Extraordinário fica **separado** (campo `extraordinario12m`, `dyComExtra`); o DY recorrente nunca o inclui.
- **Qual aparece na tela: bruto** (é o que o mercado chama de DY e o que a ordem pediu). O líquido do IR do JCP (17,5%) vem junto (`dyLiquido`, `proventos12mLiquido`): JCP × 0,825; dividendo e rendimento de FII × 1; DIV+JCP somados pela fonte = pior caso (`liquidoPiorCaso` conta quantos; hoje 0).
- Preço do DY = cotação ao vivo, senão preço-base do Comitê. DY da classe = Σ(qtd de hoje × provento por ação) ÷ valor de hoje, **só dos ativos com dado** (sem dado sai do numerador e do denominador e vai para `semDado`). Tesouro e BTC pagam 0 e entram no total da carteira.
- Variante só para comparação: `criterio: 'pagamento'` (o que foi PAGO na janela). Recomendo **data-com** para a tela (convenção do DY e a que prevê o futuro; a variante dá 6,19% na carteira porque conta pagamentos de direitos antigos, ver KLBN4).

## 2. Resultado (data-com, bruto; entre parênteses o líquido do IR do JCP)
| Conjunto | Valor hoje | Proventos 12m | **DY hoje** | Custo | **YoC projetado** | YoC realizado (3 meses, parcial) |
|---|---|---|---|---|---|---|
| Ações (15) | R$ 2.414,08 | R$ 80,81 | **3,35%** (2,89%) | R$ 2.597,98 | **3,11%** (2,68%) | 0,05% (R$ 1,28 recebido) |
| FIIs (11) | R$ 1.374,46 | R$ 148,33 | **10,79%** (igual) | R$ 1.402,91 | **10,57%** | 1,42% (R$ 21,74) |
| Ações + FIIs | R$ 3.788,54 | R$ 229,14 | **6,05%** (5,76%) | R$ 4.000,89 | **5,73%** (5,45%) | — |
| Carteira toda (29 ativos com dado) | R$ 4.934,76 | R$ 229,14 | **4,64%** (4,42%) | R$ 5.160,43 | **4,44%** | 0,39% |
| Tesouro (2) / BTC | R$ 956,79 / R$ 189,43 | 0 | 0% | — | 0% | — |
- Extraordinário fora: R$ 1,21 (PETR4, ver 4). Com ele: ações 3,40%, carteira 4,67%.
- **Sem dado, fora das contas:** SPHQ e VOO (ETF no exterior: o livro não tem histórico oficial de proventos deles; o crédito é informado pelo dono em R$), GPUS11, GOLD11 e MUND11 (nenhum histórico oficial de proventos na base). A carteira "toda" não é, portanto, 100% do patrimônio: confira `valorBase` e `semDado`. O que pagam e quanto, preciso do Meridiano/Rigel (oficial da gestora).
- **FII, só recorrente (dado oficial):** 7 fundos têm cobertura recorrente oficial (`oportunidade_ajustes.json`: RBVA11, HGLG11, HGRE11, PMLL11, HSLG11, HGBS11, HGCR11 = 69% da classe). No conjunto: DY total 11,40% → **recorrente 10,00%** (conta: proventos 12m × min(1, cobertura recorrente); é aproximação porque a cobertura é de um relatório, não dos 12 meses). KNRI11, JSRE11, BTLG11, ALZR11 = "sem dado" (sem recorrente oficial). A conta de referência da outra sessão (9,79% sobre a classe toda) usou outra base; não igualei.

### Comparação com a conta de referência (outra sessão, 29/12 14:17)
- **FIIs batem ao centavo:** R$ 148,33 / R$ 1.375,14 = 10,79% (aqui R$ 1.374,46: só a cotação das 19h37). Custo 10,57% = igual.
- **Ações: 3,35% aqui × 3,64% lá.** Provento: R$ 80,81 aqui × R$ 86,91 lá. Parte da diferença eu explico: PETR4 sem o extraordinário (−R$ 1,21), SAPR4 só com o JCP já com data-com (lá entrou o 2S26, data-com 30/12, R$ 0,45), KLBN4 = 0 nas duas. Os outros ~R$ 4,4 não consegui reproduzir; deixo a tabela por ativo (abaixo) para o Esquadro refazer.

## 3. KLBN4 (pesa 35% das ações): resolvido na fonte oficial
- **Klabin RI, tabela "Dividendos e JCP"** (https://ri.klabin.com.br/dividendos-e-jcp/, lida 29/12/2026): reunião 08/12/2025, dividendos de **R$ 0,18238868899 por ação** (R$ 0,91194344495 por unit), total R$ 1.112.000.000, **4 pagamentos: 27/02, 20/05, 19/08 e 12/11/2026** (valor de cada parcela não informado). **Nenhuma outra declaração em 2026** (a única linha de 2026 é esta; a página de comunicados diz "Nenhum arquivo para o ano selecionado"). Planilha oficial do RI (aba por ano, sem 2026) não tem coluna de data-com.
- **Data-com 15/12/2025 só em imprensa** (Investidor10, Money Times): o RI não traz data-com. Marcada `dataComOficial: false`.
- **Conclusão:** por **data-com**, KLBN4 = **0%** (a data-com caiu 14 dias antes da janela; a Klabin não declarou nada depois; zero confirmado no oficial). Por **pagamento**, KLBN4 = 6,42% (R$ 0,1824 ÷ R$ 2,84). A ordem esperava ~5,94% nas ações / ~4,48% na carteira (visão pagamento): na variante pagamento dá **ações 6,50% e carteira 6,19%** (sem o extraordinário e com os dados completos). **Ponto de decisão para o CEO/dono:** o dono comprou KLBN4 em 02/10/2026, depois da data-com, então **nada disso entrou no bolso dele**; para "se eu mantiver o DY de cada ativo", o 0% por data-com é o que a Klabin está de fato entregando hoje (prejuízo de 1T26, lucro controlador 12m R$ 69,4 mi); os 6,42% seriam o "DY do último ano de quem tinha a ação".

## 4. d12 da base × histórico na mesma janela (`d12` = campo `dpa` de `premissas.json`, é insumo do valuation)
| Ativo | `dpa` (base) | Histórico, janela data-com | Qual está certo e fonte |
|---|---|---|---|
| **PETR4** | 3,89 | 5,1100 com o extraordinário; **3,8995 sem** | **Base certa** como DPA ordinário. A diferença é exatamente o R$ 1,21035949 (data-com 07/12/2026, pagamento 23/12/2026), chamado de "remuneração extraordinária" de R$ 15,6 bi (Seu Dinheiro, Investidor10, Rankia, 23-24/11/2026). **Não consegui a página oficial de 2026** (a da Agência Petrobras que abri era a de 2024, R$ 1,55); a confirmação oficial fica pendente (RI Petrobras). O histórico não marca esse evento como extraordinário: apliquei a marca em `proventos_dy_confirmacoes.json` (`oficial: false`) e a tela não deve tratar como confirmado. |
| **SAPR4** | 0,0891 | 0,1125 (dc 30/12/2025); com o 2S26 (dc 30/12/2026, ainda futuro) = 0,2017 | **Base coerente.** Não houve JCP do 1S26: **Sanepar, Fato Relevante de 24/06/2026, página 1** (lido do PDF): "resolved not to distribute Interest on Equity for the first half of 2026". O único JCP de 2026 é o 2S26 (R$ 0,0891 PN, aprovado 17/12, data-com 30/12/2026). O "~0,225" misturava 2S25 + 2S26 + valor por unit. Amanhã (30/12) a janela troca o 2S25 pelo 2S26: DY da SAPR4 cai de 1,72% para ~1,40%. Aviso aos Acionistas de 16/06/2026 (página 1): pagamento do JCP do exercício 2025 em 26/06/2026 (já no histórico). |
| **WEGE3** | 1,2121 | **0,3993** (4 JCP de 2026: 0,1001 + 0,1044 + 0,1072 + 0,0876) | **Os dois são fatos, de períodos diferentes.** 1,2121 = DPA recorrente de 2025 (2,4506 − 3 × 0,4128 antecipados), conta da nota de `premissas.json` (RI WEG, 26/12). Na janela de 12 meses por data-com, a WEG só tem 4 JCP de 2026 e **nenhum dividendo mensal** na lista oficial (RI WEG em inglês, lida 29/12/2026: linhas de 2026 = só "Interest", pagamento 03/10/2027); os 3 × R$ 0,4128 (RCA 19/12/2025, pagos 12/08/2026, 11/08/2027 e 16/08/2028) têm data-com 19/12/2025, fora da janela. O RI **não** chama nenhum deles de extraordinário e não traz data-com. **Não sei se a WEG parou os dividendos mensais em 2026 ou se a lista do RI/B3 está incompleta**: pergunta para o especialista de indústria antes de usar 0,3993 no Bazin. |
**LEVAR AO COMITÊ (nada aplicado):** o `dpa` de WEGE3 (1,2121 → 0,3993 se a janela for a regra), de SAPR4 (mantém 0,0891; ver bullet acima) e de PETR4 (mantém 3,89 se o extraordinário for confirmado oficial). Hoje o Bazin da WEGE3 usa 1,2121 (Bazin = DPA ÷ 6% = R$ 20,20); com 0,3993 seria R$ 6,66. É decisão de premissa de valuation, não minha.

## 5. Formato que a tela precisa (o CEO integra o `app.js`)
Chamada: `PC.dyCarteira(livro, { historico: proventos_historico.json, hoje, ativos: S.dados.ativos, movimentos, cotacoes: {T: preço ao vivo}, fx: dólar, confirmacoes: proventos_dy_confirmacoes.json, coberturaRecorrente: {T: oportunidade_ajustes.json → fiis[T].coberturaRecorrente} })`. Não precisa de `criterio` (padrão data-com).
Retorno:
- `carteira`, `grupos.acoes_fiis`, `classes.{acoes,fiis,etfs,tesouro,cripto}`: cada um com `valor`, `proventos12m`, `proventos12mLiquido`, `dy`, `dyLiquido`, `dyComExtra`, `extraordinario12m`, `custo`, `yocProjetado`, `yocProjetadoLiquido`; `carteira` e as classes trazem também `yocRealizado`, `yocRealizadoParcial` (true), `yocRealizadoMeses` (3). Percentuais já em %, 4 casas (mostre 2).
- **Toque na classe:** `classes[c].ativosDetalhe[]` = `{papel, pesoNaClasse, dy, dyLiquido, contribuicaoPp, proventos12m, valor, custo, yocProjetado, eventos, semProvento}` já ordenado por valor. Σ `pesoNaClasse` = 100 e Σ `contribuicaoPp` = DY da classe (testado).
- `classes.fiis.recorrente` = `{dyTotalDoConjunto, dyRecorrente, pesoNaClasse, ativos[], semDado[]}` (mostrar como "só nos 7 fundos com dado oficial").
- `semDado[]` (papel + motivo) e `notas[]` (o que a confirmação aplicou) — mostrar "sem dado" no ativo, nunca 0%.
- `regra.texto` e `aviso`: usar como legenda. "Realizado" e "projetado" são colunas diferentes: realizado ainda parcial (3 meses), projetado = o mesmo provento de 12 meses ÷ custo.

### Tabela por ativo (data-com, bruto) para o Esquadro
Ações: KLBN4 35,3% do peso/0,00%/R$ 0,00 · CMIG4 13,6/8,99/29,52 · BBAS3 12,5/3,79/11,45 · WEGE3 11,8/0,84/2,40 · BBDC3 7,0/8,63/14,51 · ITSA4 3,2/2,70/2,11 · ABEV3 3,1/3,53/2,66 · VALE3 2,3/3,70/2,03 · EGIE3 2,2/4,20/2,21 · FLRY3 1,8/3,32/1,44 · PETR4 1,8/9,22/3,90 · PSSA3 1,7/7,30/2,99 · BBSE3 1,5/12,27/4,59 · SAPR4 1,4/1,72/0,56 · ALUP4 0,9/2,08/0,44.
FIIs: HGLG11 18,8/9,08/23,44 · HGCR11 13,0/13,10/23,40 · KNRI11 11,4/8,54/13,41 · RBVA11 11,1/14,15/21,60 · JSRE11 8,6/9,88/11,72 · HGRE11 8,1/10,31/11,50 · PMLL11 7,3/11,84/11,86 · BTLG11 7,1/9,86/9,68 · HSLG11 5,7/10,99/8,64 · HGBS11 5,2/11,20/8,04 · ALZR11 3,6/10,29/5,04.

## 6. Regras de cobertura que mudei (para o Esquadro conferir)
- Ano sem evento no histórico só vale como "zero" com **confirmação com fonte** (`proventos_dy_confirmacoes.json`: KLBN4 2026 e SAPR4 2026, ambas oficiais).
- EGIE3, PSSA3 e ALUP4 tinham só 2026 marcado oficial; o início da janela (29/12/2025) cai em 2025. Regra "âncora": o ano de hoje é oficial **e** a lista traz evento com data-com até 45 dias antes do início da janela (prova que a lista cobre a virada). Vale para os 3; o risco residual é um evento com data-com em 29-31/12/2025 que a lista não traga.
- Pendente para o CEO: o `proventos_historico.json` ainda não tem o evento Klabin de 08/12/2025 (acrescentei só via confirmações) nem a marca de extraordinário do PETR4.

## FIM DO PARECER
