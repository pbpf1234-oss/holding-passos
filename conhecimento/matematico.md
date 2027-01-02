# Conhecimento — Matemático das Contas da Carteira (Prumo)

Memória entre sessões. Cada entrada com data e fonte. Acrescentar, não apagar. Dono: `rentabilidade.js`, `proventos_carteira.js`, `historico.js` e os testes `testes/rentabilidade.test.js`, `testes/proventos_carteira.test.js`, `testes/contas_matematico.test.js`, `testes/fechamento_contas.test.js`.

## Regras que valem para toda conta
- Sem fonte = "sem dado". Nunca estimar; nunca ajustar número para igualar a outro app (Investidor10 etc.): explicar a diferença (bruto × líquido, data-base, janela).
- Arredondamento único: centavo "para longe do zero" (`r2`). Soma de parcelas já arredondadas pode diferir do total em até 0,005 por parcela; isso é arredondamento, não erro. Acima disso o teste de fechamento reprova.
- Datas: ISO `AAAA-MM-DD`, fuso de Brasília. Compra/venda: data do pregão. Provento: quantidade na data-com.

## DEFINIÇÕES (26/12/2026)

### 1. Preço médio (PM) e custo
- **PM da posição** = campo `pm` de cada posição em `premissas.json` (blocos `acoes`, `fiis`, `outros`; R$, e US$ para ativo em dólar). Fonte: PM do BTG/extrato da B3; os `movimentos` com `preco` conferem (qtd × PM ≈ Σ preço × qtd + taxas; folga de 1%, porque corretagem/emolumentos entram no PM da corretora e não nos lançamentos). O teste `fechamento_contas` reprova PM fora dessa folga.
- **Custo da posição (R$)** = qtd atual × PM. Ativo em US$: Σ (preço US$ × qtd + taxas, ou `total` em US$) × `cambio` do movimento (PTAX de venda do dia da compra, campo `cambio`/`fonteCambio`). Falta preço ou câmbio de algum lançamento = custo "sem dado" (fora do yield on cost).
- **Compra:** aumenta o custo. **Venda:** sai pelo PM (não muda o PM). **Incorporação** (LVBI11 → HGLG11, 16/12/2026): não é compra nem venda; o custo do papel incorporado passa para o novo papel e o PM do novo = (custo de ambos) ÷ nova quantidade. Conferido: (147,11 + 97,01) ÷ 1,73 = 141,11 contra PM 141,17 da base (6 centavos de taxas do BTG).

### 2. Rentabilidade por cota (carteira, classe, ativo)
- Valor do dia `V_t` = Σ qtd_t × fechamento_t (fechamento ausente = último conhecido; ativo em US$ × dólar do mesmo dia; Tesouro = PU de venda oficial; BTC = série BTCBRL).
- Fluxo `F_t` = compras − vendas do dia, em R$, **pelo preço do próprio movimento**: (1) `preco` do extrato (+ `taxas`); (2) senão `total ÷ qtd` em R$ (BTC); (3) senão o fechamento do dia. Para papel em R$ os fluxos de cada papel são escalados por `k = (qtd × PM + vendas ao PM) ÷ Σ fluxos` para o custo total fechar com qtd × PM (k ≈ 1,000; com preço de extrato em todas as compras fica entre 1,000 e 1,004). Ativo em US$: fluxo direto = (preço × qtd + taxas) × câmbio da compra, sem escala.
- `D_t` = proventos **líquidos** recebidos no dia (linha `recebido` do livro, data = pagamento).
- **Retorno do dia** `r_t = (V_t + D_t − F_t) ÷ V_{t−1} − 1`; **cota** `c_t = c_{t−1} × (1 + r_t)`, `c = 1` no 1º dia com posição. Aporte grande ou pequeno não muda a cota. Rentabilidade do período = `c_fim ÷ c_ini − 1`.
- **Com e sem proventos:** a cota da tela já soma os proventos recebidos. "Sem proventos" = mesma conta com `D_t = 0` (só preço); ganho em R$ = V + proventos acumulados − investido.
- **Por classe / por ativo:** a mesma conta no conjunto de papéis da classe (ou de 1 papel). Rentabilidade por ativo na tabela = (valor + proventos − investido) ÷ investido (simples, sobre o custo), não cota.
- Índices na mesma base (1 no 1º dia): CDI composto dia a dia (BCB 12); IPCA mensal (BCB 433) distribuído geometricamente pelos pregões do mês, mês sem IPCA divulgado fica parado e avisa; IBOV fechamento/fechamento.
- Só entra papel cujo histórico de movimentos fecha com a quantidade atual; senão vai para `fora` com o motivo. `estimados` = papel com compras em MAIS DE UMA data e alguma sem preço nem total (a distribuição entre datas usa o fechamento). Com uma data só, o custo é exatamente qtd × PM e não é estimativa.
- Limite conhecido: no dia da compra, `V_t` usa o fechamento e `F_t` o preço executado; a diferença (derrapagem) aparece como retorno daquele dia. É real, não erro.

### 3. Proventos (livro)
- Linha = valor por ação/cota do anúncio oficial × **quantidade na data-com** (Σ movimentos com data ≤ data-com; compra na própria data-com conta, venda na própria data-com tira o direito).
- **Regra de centavos (B3, deduzida e testada em 26/12/2026 contra 39 linhas do app da B3, 100%):** bruto = trunc(qtd × valor por ação, centavos); IR = trunc(bruto × alíquota, centavos); líquido = bruto − IR. Arredondar erra (BBDC3 30/04: 1,3359 → B3 mostra 1,33).
- **Status:** `anunciado` (data-com ≥ hoje; quantidade de hoje só previsão; fora do total a receber) → `a_receber` (data-com passou, pagamento futuro ou sem data) → `recebido` (pagamento ≤ hoje). `aindaNaoNaB3` = linha a receber que a lista "a receber" do app da B3 ainda não mostra (confronto por papel + data de pagamento + tipo).
- **Bruto** = qtd × valor do anúncio. **IR do JCP**: 15% até 2025, **17,5% desde 2026** (LC 224/2025; JCP aprovado em 2025 e pago em 2026 = pior caso 17,5% marcado "estimado" até o aviso da empresa). Dividendo e rendimento de FII: isentos. **Líquido** = bruto − IR. **IR (campo `ir`) = bruto − líquido**, então bruto − IR = líquido ao centavo em cada linha.
- Fonte que informa **só o líquido** (`valorBase: 'liquido'`): bruto = `null` (desconhecido), nunca igual ao líquido. Crédito só do extrato (sem anúncio): bruto `null`.
- Crédito do extrato da B3 (`proventosB3`) prevalece sobre o cálculo e marca "B3 ✓" (mesmo papel, até 5 dias do pagamento, valor a 2 centavos).
- Amortização não é renda (reduz o custo da cota): fora dos totais.
- Papel/ETF cujo histórico não fecha com a posição: "quantidade não confirmada", fora dos totais. Classes conferidas: ações, FIIs e **ETFs da B3** (corrigido em 26/12/2026).
- **Recebido** = pagamento ≤ hoje; **a receber** = pagamento futuro ou sem data. Média mensal = recebido 12m ÷ meses com posição (máx. 12), sem anualizar.
- **Yield on cost (YoC)** = proventos líquidos dos últimos 12 meses ÷ custo atual em R$ (qtd × PM), **no mesmo conjunto de ativos** (ações, FIIs e ETFs com custo em R$ conhecido; Tesouro e BTC não pagam provento). Ativo sem custo conhecido fica fora do numerador e do denominador. `yocParcial = true` enquanto a posição tem menos de 12 meses (hoje: 3 meses): o YoC é o realizado, não o anualizado.
- Troca LVBI11 → HGLG11: os proventos recebidos como LVBI11 continuam no LVBI11 (YoC "sem dado", posição zerada); o custo e os próximos proventos são do HGLG11.

### 3b. Mapa de dividendos (`PC.mapa`, 26/12/2026)
- Por ativo × mês do **pagamento**: `rec` (recebido), `anun` (a receber + anunciado, cada item com `status`), `extra` (extraordinário, separado) e `est` (costuma pagar). Totais por mês separados por classe (ações, FIIs, outros); estimativa e garantido nunca somados.
- **Costuma pagar:** pagou no mês em ≥ 3 dos 5 anos observados; com 2 a 4 anos: ≥ 60% e no mínimo 2; < 2 anos observados = sem histórico. **Estimativa** = média do líquido por ação (JCP −17,5%) nos anos com pagamento × quantidade de hoje.
- **Mês fraco:** (rec + anun + est, est só onde não há rec/anun) < 50% da média mensal da janela. Marcador apenas, nunca exibido como total.
- Histórico: `proventos_historico.json` (formatos: lista, `{eventos,cobertura}`, ou Rigel `{anoInicial, ativos}`); evento não oficial fora.

- **Dividend yield no mapa (escolha do dono):** DY do provento = bruto por ação ÷ fechamento diário da data-com; `dyEst` = bruto estimado ÷ cotação de hoje; `dyMes` = total R$ do mês (ações + FIIs) ÷ valor de hoje da carteira de ações + FIIs (nunca soma de %); `dy12m` = soma bruta 12m por ação ÷ cotação de hoje, só com todos os anos da janela oficiais; sem cotação ou sem dado oficial = null. Ano só com Yahoo ou em `anosSemDado` não é observado.

### 4. Dólar (SPHQ, VOO)
- Compra: custo R$ = (preço US$ × qtd + taxas) × PTAX de venda do dia da compra (campo `cambio`). Valor atual = qtd × cotação US$ × dólar do dia. O ganho em R$ mistura preço e câmbio, e a PTAX × dólar de mercado do dia gera uma pequena diferença no primeiro dia (real).
- Dividendo do exterior: crédito informado pelo dono em R$ (`origem` ≠ B3); nunca vai a "Isentos" no IR (Lei 14.754).

### 5. Fechamento (ativos → classe → carteira)
- **Patrimônio:** Σ(qtd × preço × dólar) dos ativos = valor da classe do `resumo`; Σ classes (incluindo caixa) = `resumo.total`.
- **Rentabilidade:** Σ ativos = Σ classes = carteira em valor, investido, proventos e ganho; Σ aportes do mês = investido final; valor refeito do zero (qtd × fechamento do histórico) = valor da carteira; investido por papel = custo da base.
- **Proventos:** Σ linhas = Σ ativos = Σ classes = total (recebido e a receber); bruto − IR = líquido.
- Tolerância: 0,005 × nº de parcelas somadas. Teste: `testes/fechamento_contas.test.js` (reprova se estragar um número, com prova no próprio teste).

## NÚMEROS DE REFERÊNCIA (26/12/2026, base `carteira_dados.json` de 26/12 16:01, histórico até 23/12) — para o Esquadro conferir
- Rentabilidade da carteira 02/10 → 23/12: −5,21% (CDI +2,83%, IPCA +0,49%, IBOV −13,08%), sem proventos na série; investido R$ 5.824,97; valor R$ 5.582,19; ganho −R$ 242,79 (sem proventos).
- Por classe (rentabilidade por cota, sem proventos): ações −11,15% · FIIs −1,70% · ETFs +5,05% · Tesouro +3,90% · BTC −40,18%.
- Proventos (hoje 26/12): recebido R$ 23,37; a receber R$ 13,47 (R$ 0,37 sem data de pagamento); YoC 0,465% (custo R$ 4.565,64; parcial, 3 meses); VOO YoC 0,23%.
- Movimentos: 46 (39 de compra com preço do extrato; 2 de BTC sem preço mas com total em R$; 2 de incorporação; 3 de ETF da B3 de 21/12 sem preço).

## HISTÓRICO DE MUDANÇAS
- 26/12/2026 (2ª rodada, proventos × B3): status `anunciado`; regra de centavos por truncamento; confronto `aReceberB3`; CMIG4 conferida no RI da Cemig (2 × R$ 0,1136/ação, data-com 22/12, 30/06 e 30/12/2027); lista dos prints em `saida/proventosB3_print_2026-12-26.json`. Livro a receber R$ 11,72 = B3 6,10 + CMIG4 5,62; recebido 23,02 = B3 23,02.
- 26/12/2026 (1ª rodada): custo por preço do movimento (antes: fechamento do dia escalado); BTC pelo `total`; bruto de fonte só-líquido = null; ETF da B3 conciliado; `ir` por linha; YoC em R$ para ativo em US$ e mesmo conjunto no numerador e denominador; `yocParcial`, `brutoPeriodo`, `irPeriodo`; testes `contas_matematico` e `fechamento_contas`. Parecer: `pareceres/especialistas/matematico_2026-12-26.md`.

- 26/12/2026 (3ª rodada): `PC.mapa`/`mapaDividendos` (contrato do Paleta), regras do CEO de "costuma pagar" e "mês fraco"; testes `mapa_dividendos`. Parecer: adendo 2.

- 26/12/2026 (4ª rodada): DY no mapa (adendo 3); ano sem dado oficial não conta como "sem pagamento".

- 26/12/2026 (5ª rodada): mapa usa valorAjustado; ano sem ajuste fora da média (conta como pagou só com tipo confirmado); DIV+JCP sem líquido (só bruto); só aprovadoEm = mês do pagamento. Nomes `eventoSocietario`/`eventosSocietarios` a confirmar com o Rigel.
- 28/12/2026 (guerra EUA × Cuba): pesos por ativo/classe/canal = `vAt` do app (base de 26/12 prevalece sobre `cotacoes.json` de 25/12; dólar 5,6483 e BTC 275.564 ao vivo AwesomeAPI) → patrimônio R$ 5.669,28; achado: SPHQ/VOO com preço-base (US$ 80,356 / 641,03) abaixo do fechamento de 24/12 (84,55 / 680,68), −R$ 24,44 no patrimônio. Parecer `pareceres/especialistas/guerra_cuba_matematico_2026-12-28.md`.
- 28/12/2026 (tarde, ~12h, quadro do Rigel, PTAX 5,6726): base 5.673,10 → corrigida 5.697,55 (SPHQ/VOO 14/12→24/12 +24,45; PSSA3/GOLD11 +0,01) → hoje 5.687,19; dia −10,36 (−0,18%), total +14,09 só pelo preço velho; FIIs −8,03, BTC −3,05; KLBN4 14,82% hoje / 14,80% base corrigida. Parecer `pareceres/especialistas/contas_reacao_cuba_2026-12-28_tarde.md`.

## PENDÊNCIAS (aguardam o CEO / outras áreas)
- `app.js`: passar `movimentos: S.dados.movimentos` em todas as chamadas de `PC.resumir` (sem isso VOO/SPHQ ficam fora do YoC); mostrar `yocParcial` ("12m parcial: N meses"); mostrar bruto/IR do período; centavos (Σ das linhas exibidas pode diferir 0,01 do total: usar maior resto ou mostrar a soma exibida).
- Rodar `node --test testes/fechamento_contas.test.js` no robô antes do commit (`varredura_noturna.ps1`; não é arquivo meu).
- Dois números com o mesmo nome: "Rentabilidade" na tabela de Posições (resultado sobre o custo, sem proventos) × aba Rentabilidade (por cota, com proventos). Nomear diferente.
- Eventos de provento (Sentinela/Lince): CMIG4 JCP data-com 22/12 aparece em 2 parcelas de mesmo valor (pag. 30/06/2027 e 30/12/2027); conferir se são mesmo 2 parcelas.

## 6. Motor de aporte por oportunidade (29/12/2026, ordem do CEO / pedido do dono)
- Ordem do dinheiro por classe (pós-aporte, Tn = patrimônio + aporte): **piso** = `min% × Tn − valor da classe` (limitado à falta até a meta); **meta** = `meta% × Tn − valor`; **oportunidade acima da meta** = `F × min(banda máx − valor − falta até a meta, Σ espaço por ativo das oportunidades)`, F = max(média ponderada q³×risco das forças, ½ da maior força). Verba da classe = piso (escalado se a verba não cobre) + (meta − piso + oportunidade) × escala do resto.
- Força do ativo f ∈ [0,1]: desconto (ação: preço ≤ 0,95 × teto → (1 − preço/teto)/0,30; FII: P/VP ≤ 0,95 → (1 − P/VP)/0,30) e boca de jacaré (lucro controladores 4T ≥ +10% sobre 4T anteriores, EBIT na mesma janela > 0 quando existe, cotação preço/c(12m atrás) − 1 ≤ −10%, ajustada por proventos < 0 → (lucro − cotação)/0,60); f = min(1, max + ¼ min). Peso × (1 + 3f). Sem dado = sem oportunidade. Teto de exposição do consenso = 0 → sem oportunidade.
- Fração (Tesouro/BTC) arredonda para BAIXO. Dado: `oportunidade_dados.js` → `oportunidade.json`; ajuste oficial `oportunidade_ajustes.json`. Testes: `testes/motor_oportunidade.test.js`. Parecer: `pareceres/especialistas/matematico_2026-12-29.md`; simulação: `pareceres/motor_oportunidade/simulacao.md`.
- **Fase 3 (29/12/2026, correções do 06 e do Esquadro):** (1) boca de jacaré só com lucro recorrente: com EBIT, EBIT ≥ metade da alta do lucro e > 0; sem EBIT (banco/seguradora), só com `lucroRecorrenteAtual` oficial em `oportunidade_ajustes.json`; lucro por ação quando há `acoesFator`; último trimestre ≥ 0; `fatorForca` oficial corta a força (BBDC3 × 0,5: inadimplência 90d subindo). (2) FII: P/VP ≤ 0,90, cobertura oficial (`val.cobertura`) ≥ 90%, força × min(1, (cob − 80)/20); P/VP < 0,75 → força ≤ 0,50; `consenso.risco` alto → ≤ 0,30; sem cobertura = sem oportunidade. (3) Força final = maior(desconto, jacaré) + 25% da menor (BBDC3: 0,35 + 0,25 × 0,27 = 0,42). (4) Passo: ativo em oportunidade compra no máximo max(2/3 do espaço até o teto, o que compraria sem oportunidade). (5) Rótulo "oportunidade" só se a compra subiu contra o mesmo plano com `semOportunidade` (calculado dentro do motor). (6) Auditoria nova: `niveis`, `papel` (subtotal e % dos FIIs), `etfsDivisao` (cota inteira: diferença < uma cota do maior ETF; meia cota só na última gota), `oportunidade.descartadas`, `origemOportunidade`. (7) Piso só é rótulo quando a verba não cobre as metas (`faltaMeta`). Dados de recorrente (9M26 × 9M25, janela de 9 meses porque o 4T25 recorrente não está nos relatórios lidos): EGIE3 ajustado +3,8% (por ação −2,7%), PSSA3 +0,6% (último trimestre −14,3%), BBDC3 +15,6%. Simulação: `node simulacao_oportunidade.js` → `pareceres/motor_oportunidade/simulacao.md` (R$ 50.000, R$ 5.000 e piso hipotético com R$ 300). Pendente: refazer o recorrente com o release do 4T26 (fev/2027) e janela de 12 meses.

- **Fase 5 (29/12/2026):** jacaré só com janela de 12 meses (`janelaMeses = 12` em `oportunidade_ajustes.json`; 9M não dispara, só veta se o recorrente parcial < +10%); cobertura de FII só recorrente oficial (`fiis[T].coberturaRecorrente`), nunca o campo `cobertura` do `carteira_dados.json` (resultado total). BBDC3 sem jacaré até o 4T26; só HSLG11 (114%, limitado a 0,30) e HGCR11 (96%) com oportunidade de FII. Orçamento da classe Internacional vem antes da meia cota dos ETFs.

## 7. DY da carteira hoje e YoC por classe (29/12/2026, ordem do dono; parecer `pareceres/proventos_dy/prumo.md`)
- `PC.dyCarteira`: janela única = data-com em (hoje−365, hoje]; bruto por ação ajustado do histórico oficial; extraordinário separado; DY da classe = Σ(qtd × provento por ação) ÷ valor de hoje só dos ativos com dado (sem dado fora dos dois lados); Tesouro/BTC = 0; líquido = JCP × 0,825. YoC projetado = mesmo provento ÷ custo (qtd × PM); realizado vem do livro (parcial, 3 meses). FII recorrente = provento × min(1, cobertura recorrente oficial), só nos fundos com dado.
- Dados com fonte em `proventos_dy_confirmacoes.json` (KLBN4 2026 sem declaração; SAPR4 sem JCP do 1S26; evento Klabin 08/12/2025; PETR4 R$ 1,21 extraordinário NÃO oficial). Resultado 29/12: ações 3,35%, FIIs 10,79%, ações+FIIs 6,05%, carteira 4,64% (sem SPHQ/VOO/GPUS11/GOLD11/MUND11: sem histórico oficial).
- Achado: `dpa` de premissas é DPA recorrente do valuation, não o DY da janela (WEGE3 1,2121 × 0,3993; levado ao Comitê).

## 8. Rentabilidade parte 2 (29/12/2026, ordem do CEO; parecer `pareceres/rentabilidade/prumo.md`)
- **Com/sem proventos:** mesma conta por cota, `cotaSem` usa D=0 (aportes e preços iguais). Campos `carteiraSem`, `ganhoSem`, `rentSem`; `Rentab.serie(res, periodo, classe, comProventos)`. IFIX e IBOV são de retorno total: comparar com a carteira COM proventos.
- **IFIX:** B3 oficial (`indexStatisticsProxy/.../GetDownloadPortfolioDay`, CSV dia × mês, base64), `historico.js → parseIfixCsv/ifixB3`; Yahoo só dá o último dia. Resultado até 28/12: −4,35% desde 02/10; `res.ifixAte` = último dado.
- **Custo:** compra com `total` ou `preço × qtd + taxas` entra por esse custo, sem reescalar; só a compra sem preço absorve o resto do PM (T − custos conhecidos); sem compra sem preço, escala global k (centavos).
- **Pendentes:** movimento depois do último pregão do histórico fica em `res.pendentes` (fora da série, custo fora da distribuição do PM); `investido` = só o que tem fechamento. Teste de fechamento soma `pendentes[].custo`.
- Números 28/12: carteira −4,73 (com) / −5,23 (sem); Ações −11,27; FIIs −0,55; ETFs +6,38; Tesouro +3,90; BTC −40,11; ganho −R$ 221,05. Convenção do 1º dia (fechamento × custo) segue pendente do dono.

## 9. Motor de aporte v2 e revisão da metodologia (02/01/2027, ordens do CEO; pareceres `pareceres/revisao_metodologia_2027-01/10_prumo_motor.md`, `33_motor_v2.md`, `41_antes_depois_aporte.md`)
- **Fonte das contas:** `motor_aporte.js` (publicado, lê `a.val.v2`), `motor_aporte_v1.js` (cópia do anterior, volta atrás), protótipo `motor_v2.js`; testes `testes/motor_aporte_v2.test.js` (9 casos feitos à mão). Suíte: `TZ=UTC node --test testes/*.test.js` = 627 testes, 612 ok, 0 falham, 15 "todo" antigos.
- **Peso v2** = qualidade PURA³ (sem P/L, P/VP, preço-valor) × fRisco do consenso × oportunidade × g(preço) × cf (ações) | × fator de spread (FIIs).
- **g(preço) das ações:** x = ln(P/T) / max(0,10; ln(J/T)); g = 1 se P ≤ T; exp(−ln4·x) até x = 1 (0,25 no justo); depois max(0,10; 0,25·exp(−ln4·(x−1))). Monotônica, ≤ 1, sem prêmio. Hand-check: T=10, J=40 → g(20)=0,5; g(40)=0,25; g(160)=0,10. cf = 0,5 + 0,5·confiança/100 (independe do preço). Em revisão: teto 0, g = mediana dos g válidos, peso ×0,5.
- **Fallback GLOBAL:** o v2 só liga se ALGUM ativo traz `val.v2` válido (ação: teto>0 e justo>0 ou emRevisao; FII: fator>0 ou neutro). Nenhum válido = plano idêntico ao v1. **Caso misto** (v2 ligado): ativo inválido = g = piso 0,10, cf 0,5 (mult 0,05, o mínimo possível), qualidade pura, teto/justo antigos para elegibilidade; NÃO volta ao v1 só para ele. Decisão do CEO em 02/01/2027 (antes: g mediana, cf 0,75, que só garantia "nunca mais que válido no piso" se a mediana ≤ ~0,133).
- **Investível = aporte digitado + caixa liberado** (hoje R$ 10,84 de "Proventos em trânsito"): por isso R$ 5.000 gasta R$ 5.010,84 (ANTES e DEPOIS).
- **Achados para guardar:** (1) com os tetos v2 quase toda ação está acima do justo: g fica no piso e o v2 é freio de confiança, não seletor (33 §10.1); (2) `val.v2` gravado com NaN às 06:17 (03) — o motor tolera, o card não; (3) no estrito, hoje nenhuma ação está abaixo do teto v2 e a sobra (R$ 519 em 5.000; R$ 16.493 em 50.000) vem das travas (FIIs na banda máxima, Tesouro 2040 no teto de 10%, ETFs na divisão fixa); (4) prio da última gota usa qualidade³ só com v2 (sem v2 = v1 exato); (5) LVBI11: 0,73 HGLG11 é fração a leilão (Fato Relevante 14/12/2026, id 1411895); regra proposta: fora da base de rendimento, leilão = venda ao custo R$ 97,01 (33 §8), **não confirmado**: data/preço do leilão.
- **Não confirmado:** teste histórico completo do v2 (faltam dados da época: só há snapshots versionados desde 01/12/2026, 15 tickers sem série em `historico.json`); curva por retorno implícito (irr) só em estudo.
- **Conferido pelo Esquadro:** 33 (35_esquadro.md) e 41 (curva, revisão ×0,5, somas de R$ 5.000 e estrito R$ 50.000); divergência de contrato (fallback global) corrigida no texto e no teste.
