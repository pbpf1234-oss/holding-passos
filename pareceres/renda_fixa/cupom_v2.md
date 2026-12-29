# Cupom (Tesouro e Renda Fixa) - Parte B v2, com os 6 ajustes do 06
Data: 29/12/2026 · responde a `pareceres/renda_fixa/advogado.md` (APLICAR COM AJUSTES) · a Parte A ja esta no ar (2040 = 1, 2050 cadastrado) e nao muda · nenhuma ordem de compra ou venda: quem decide e o dono.
Nada aqui muda meta (15%), banda (10-20%), "RF so Tesouro/AAA com FGC" nem a regra de venda. Tres pontos ficam como **opcoes do dono** (secao 8); onde dependem delas, a regra esta escrita nos dois lados e o motor fica em `pendente_dono`.

## 0. Fontes e o que conferi de novo (29/12/2026)
- **Base oficial do Tesouro** (Tesouro Transparente, `PrecoTaxaTesouroDireto.csv`, baixada hoje; ultima data-base **28/12/2026**): IPCA+ 2032 compra 7,36% / venda 7,48% (PU venda 3.207,18); 2040 7,26% / 7,38% (PU compra 1.858,47); 2050 7,21% / 7,33% (PU compra 936,93). Em 23/12: 7,39 / 7,22 / 7,16. Pre 2029 13,43%, pre 2032 13,85% (28/12). Prints do BTG de 29/12 13h19 (2032 7,39 · 2040 7,32 · 2050 7,23) seguem como taxa do momento.
- **Focus (BCB Olinda, ExpectativasMercadoAnuais, mediana, base 0, consulta 29/12/2026, ultimo dado 24/12):** IPCA 2027 **5,38%** em 24/12 contra **5,19%** em 26/11 = **+19 pb em 4 semanas** (5,32% em 15/12, 5,35% em 17/12, 5,38% em 18/12). Selic fim de 2027 **12,75%** desde 18/12 (13,00% ate 17/12).
- **Dolar (BCB SGS 1):** R$ 5,6797 em 29/12; 5,6691 em 28/12. **CDI (SGS 4389):** 13,65% em 28/12. **Taxa do 2040 (base):** 7,41% em 26/11 e 7,26% em 28/12 = **-15 pb em 20 pregoes**.
- **Custodia B3 (pagina oficial de tarifas, lida 29/12/2026; a pagina nao mostra data de vigencia):** "A taxa de custodia de 0,2% ao ano", "calculada sobre o valor dos titulos e provisionada diariamente ... a partir da liquidacao (D+1)", descontada na venda, no vencimento e nos cupons. **A isenção de R$ 10 mil e SO do Tesouro Selic**: "Para o Tesouro Selic, nao havera taxa de custodia para valores ate R$ 10.000,00 por CPF. Acima desse valor, a taxa sera cobrada apenas sobre o excedente." **A pagina nao da esse limite ao IPCA+ nem ao Prefixado** (so os lista com a taxa de 0,2% "pro rata"). Isto **corrige em parte o 06** (ajuste 6): o IPCA+ do dono paga custodia desde o primeiro real; o pos-fixado Tesouro Selic nao paga ate R$ 10 mil. Eu havia dito o mesmo na 1a versao, so que sem o motivo. Detalhe na secao 7.
- **Nao confirmado:** minimo de compra do 2040/2050 na pagina oficial (1% = ~R$ 18,45 / ~R$ 9,33, ou o piso de ~R$ 30 da politica) e o incremento de fracao (conferir na tela de compra); probabilidade de juros pelo DI da B3 (nao tenho a serie oficial aqui); oferta de CDB/LCI/LCA do BTG (exige login).

## 1. Divisao-alvo entre vencimentos, com a duracao do bloco corrigida (ajuste 1)
**Erro meu, o 06 estava certo.** Conta refeita com prazo em anos corridos desde 29/12/2026 e duracao modificada = prazo / (1 + taxa) (2032 = 5,63 anos, 2040 = 13,63, 2050 = 23,63; taxas do print): **2032 = 5,24 · 2040 = 12,70 · 2050 = 22,03**. Duracao do bloco = soma(peso x duracao). Minha conta de 10,7 para 40/40/20 estava errada: o certo e **11,6**.

**Decisao de desenho:** em vez de cortar os pesos longos (o que afastaria a tabela da politica, que ja manda "longo" a partir de 7%), **subi os tetos** para valores que a propria divisao respeita, **inclusive com o macro no maximo (+10 pontos para o longo)**. O teto agora nunca e violado pela propria tabela.

| Taxa real do 2040 (faixa) | 2032 | 2040 | 2050 | Duracao da divisao | Com macro +10 | **Teto de duracao do bloco** |
|---|---|---|---|---|---|---|
| **>= 8,0%** | 10% | 30% | 60% | 17,6 | 18,7 | **19** |
| **7,0% a 7,99% (hoje)** | 40% | 40% | 20% | **11,6** | 12,7 | **13** |
| 6,5% a 6,99% | 50% | 35% | 15% | 10,4 | 11,5 | **11,5** |
| 5,5% a 6,49% | 60% | 30% | 10% | 9,2 | 10,3 | **10,5** |
| < 5,5% | 0% IPCA+ novo; aporte 100% Tesouro Selic e esperar | | | - | - | - |
Outras divisoes que apareceram: 45/37/18 (hoje com macro -1) = **11,0**; 50/35/15 = 10,4 (os numeros do 06 conferem).
- **Duracao do estoque (o que vale) e recalculada todo Comite** com taxa e prazo do dia (cada ano que passa tira ~1 da duracao). Se a duracao REAL do bloco passar do teto da faixa (ex.: faixa cai de 7,0 para 6,5), **nao se vende**: o aporte seguinte vai ao titulo que mais reduz a duracao (o 2032) ate voltar.
- **Alinhamento com a politica (ajuste 3):** a politica manda, em >= 8%, "100% do aporte de RF no IPCA+ mais longo ofertado (hoje 2050)". Troquei meu 20/40/40 por **10/30/60** e a regra de fluxo da faixa: **enquanto o 2050 estiver abaixo de 60% do bloco, 100% do aporte de RF vai ao 2050** (so depois entra o deficit). Assim nao ha excecao a registrar nessa faixa. Em 7-7,99% a politica diz "100% do aporte de RF em IPCA+ longo ofertado (hoje 2032/2040/2050)": **40/40/20 respeita a letra** (100% do aporte em IPCA+), so escolhe o vencimento por deficit; a politica e conservadora nessa ressalva e a escolha esta na opcao (i).
- **Faixa 5,5% a 6,49% (politica: "dividir entre IPCA+ ofertado e Tesouro Selic"):** o percentual de Selic do aporte de RF e **30% se a taxa do 2040 estiver em 5,50-5,99% e 20% se em 6,00-6,49%** (o resto vai ao IPCA+ pela divisao 60/30/10). Calibracao minha, nao dado oficial. Vale enquanto o pos-fixado total ficar dentro do limite da politica (secao 5, regra do pos).
- **Histerese de 10 pb (ajuste 3):** a faixa e medida pela taxa de compra do **2040 na base oficial (manha)**. A faixa so **muda** quando a taxa passa o limite por **10 pb ou mais** (ex.: de 7-7,99 para 6,5-6,99 so se < **6,90%**; de 7-7,99 para >= 8 so se >= **8,10%**; de 6,5-6,99 para 7-7,99 so se >= **7,10%**). Entre o limite e a folga, **fica na faixa em que ja estava**. O motor guarda `faixaAtual`. Em outubro o 2035 andou 116 pb em 3 semanas: sem folga a alvo trocaria de 10 pontos de um dia para outro.
- **Regra da curva (so no modo deficit, secao 8-i):** se o 2050 pagar **15 pb ou mais abaixo** do 2040, 5 pontos do 2050 vao para o 2040. Hoje: -9 pb (print) / -5 pb (base): nao dispara. No modo escada (politica pura) essa regra **sai**, pois conflitava com o "empate -> o mais longo" (o 06 mostrou isso).
- **Como o estoque chega la:** so por aportes. Simulacao (conta minha, R$ 250/mes de RF, divisao 40/40/20, estoque inicial 2032 R$ 735,34 + 2040 R$ 239,90, titulo = maior deficit, preco parado, sem marcacao): mes 1 2040, mes 2 2050, mes 3 2040, mes 4 2050, mes 5 2032, mes 6 2040 ... Participacao em 12 meses: **2032 ~44% · 2040 ~37% · 2050 ~19%**, duracao do bloco **8,2 no mes 1, 12,3 no mes 4, 11,2 no mes 12**. O estoque so encosta em 40/40/20 por volta do mes 6 e do mes 11. Os primeiros meses ficam **abaixo** da duracao-alvo (o 2032 pesa 60% no mes 1).
- **Proximo aporte:** 2040 e 2050 empatam (deficit de ~R$ 213 contra ~R$ 220 com macro -1; ~R$ 250 contra ~R$ 245 sem macro). Diferenca menor que um lote: **desempate = o mais longo** (politica), se couber no teto de duracao.

## 2. Aviso de marcacao a mercado, refeito (ajuste 2)
**O que estava errado (06 tem razao):** "ganho liquido >= 8% e > 360 dias" mede o ganho TOTAL, que inclui IPCA + juro real (~12-13% ao ano): todo lote de 1 ano passaria. Prova com o 2032 do dono: **ganho total 3,45%** (PU venda de 28/12, 3.207,18, contra PU de compra de 02/10, 3.100,24) mas **marcacao isolada so 0,63%** (juro 7,60 -> 7,48 de venda). O resto e carrego.

**Definicao nova (para o `avisoMarcacao` do motor):**
`marcacaoIsolada = ((1 + taxaCompraDoLote) / (1 + taxaVendaHoje)) ^ (anos ate o vencimento) - 1`  (equivale a PU de mercado / PU do lote na curva da taxa de compra, que e o PU "sem mudanca de juro"; o VNA se cancela). Usa a **taxa de VENDA** da base (ja carrega o spread de compra x venda: ~12 pb).
`marcacaoLiquida = marcacaoIsolada x (1 - aliquota IR da faixa de dias do lote)`  (IR so sobre a parte de marcacao: o IR do carrego existe de qualquer jeito).
**Dispara quando `marcacaoLiquida >= 8%` e o lote tem >= 180 dias** (acima de 180 o IR sai de 22,5% e vai a 20%; cai a 17,5% em 360 e a **15% em 720 dias**). O corte de 360 dias saiu.
**Referencia de queda de taxa para chegar em 8% liquido** (taxa do lote menos taxa de venda de hoje; conta minha com o prazo de hoje, vale mais a conta do motor):
| Titulo | IR 20% (180-360 d) | IR 17,5% (360-720 d) | IR 15% (> 720 d) | Numero simples para o dono |
|---|---|---|---|---|
| 2032 (taxa trava 7,60%) | -181 pb | -175 pb | -171 pb | **~ -200 pb** (com folga: o prazo encurta e pede mais queda) |
| 2040 | -75 pb | -73 pb | -71 pb | ~ -100 pb |
| 2050 | -43 pb | -42 pb | -41 pb | ~ -75 pb |
O 06 pediu 200 pb no 2032: **confirmo** (com -150 pb a marcacao liquida fica 6,6-7,0%, nao 8%). Para 2040/2050 o motor usa a conta, nao o numero simples.
- **Hoje (29/12): nenhum lote dispara.** 2032 do dono: marcacao liquida 0,5%. Lote de hoje (2040, R$ 239,90): 0%.
- **Texto do aviso (modelo, sem ordem):** "Seu Tesouro IPCA+ XXXX (lote de DD/MM, taxa X,XX%) ganhou **Y% so de marcacao a mercado** (liquido ~Z%), alem do que ja rendia por inflacao e juro. Se vender hoje o IR e de **R$ A** (aliquota 20%/17,5%); esperando ate DD/MM (17,5%) seria **R$ B**; depois de 720 dias (15%), **R$ C**. **Vender realiza o IR sobre o ganho inteiro (inclusive a inflacao) e perde o adiamento do imposto; reaplicar no mesmo vencimento nao melhora nada e custa o IR e o spread (~R$ S).** Levar ao vencimento segue valido. Decisao sua." Exemplo em R$ do 2032 do dono hoje (so para mostrar a conta, nao e aviso): ganho total R$ 24,60 em 0,23 titulo; IR a 22,5% = R$ 5,54; a 20% = R$ 4,92; a 17,5% = R$ 4,31; a 15% = R$ 3,69.
- **Reaplicacao (ajuste do 06):** o texto antigo ("so se a taxa nova >= 6,5%") era baixo demais. Regra nova: **reaplicar em IPCA+ so se a taxa nova >= taxa travada do lote vendido - 0,25 ponto** (leitura que fiz da frase do 06: "troca a taxa travada de 7,60% por menos"). **Consequencia honesta: quando o aviso dispara, o mercado ja paga >= 75-200 pb a menos, entao na pratica a regra diz "nao reaplicar em IPCA+"; fica caixa/pos-fixado ate a taxa voltar.** Isso e uma aposta de que o juro real sobe de novo. Se o 06 quis dizer "taxa de venda do dia - 0,25", a regra vira trivial (o proprio mercado ja a cumpre) e o aviso fica so informativo. **Peco ao 06 que confirme qual leitura vale.**
- **Frequencia (ajuste do 06):** **1 aviso por titulo a cada 90 dias**, mais 1 aviso se a marcacao liquida cair abaixo de 4% depois de ter disparado ("o ganho evaporou"). **O robo de aviso so liga depois da revisao do 06 neste ponto.** Nunca recomendo venda por marcacao negativa.

## 3. Macro, agora chamado "ajuste por sinais" (ajuste 5)
**Nao e probabilidade.** Mudei o nome. Trazer a probabilidade de juros da curva exigiria o DI da B3 (serie que nao li em fonte oficial aqui); a curva do Tesouro mistura expectativa e premio de risco, entao nao da probabilidade limpa. O ajuste e **um placar de sinais oficiais, com pesos de julgamento meu**, e diz isso.
**Regras novas:**
- Roda **so no Comite mensal (dia 25)**, nunca na rodada diaria. O saldo fica gravado ate o proximo Comite. Sem troca de alvo a cada semana.
- **"Subindo/caindo" = variacao >= 10 pb em 4 semanas** (nao 6 pb em 2 semanas).
- Quatro sinais viraram **tres**: o Focus de Selic e o tom do Copom eram correlacionados (Copom altista e mediana de Selic caindo se misturam); **juntei os dois num sinal monetario** e acrescentei o **sinal fiscal/dolar** que o 06 pediu.
| Sinal | Regra | Fonte | Hoje |
|---|---|---|---|
| **M. Monetario** = limite(a + c, -1, +1) | a) Focus Selic fim do proximo ano contra a meta: <= -75 pb = +1; >= 0 = -1; entre = 0. c) Copom: sinal de corte = +1; neutro = 0; restricao "por mais tempo"/altista = -1 | Focus (Olinda); ata/comunicado do Copom | a = +1 (12,75 x 13,75 = -100 pb); c = -1 (ata 283 altista) -> **M = 0** |
| **I. Inflacao esperada** | Focus IPCA do proximo ano: **acima de 4,5% e subindo >= 10 pb em 4 semanas = -1**; caindo >= 10 pb = +1; demais = 0 | Focus (Olinda) | 5,19% (26/11) -> 5,38% (24/12) = +19 pb: **-1** |
| **F. Fiscal/dolar (estresse)** | **-1** se dolar PTAX > R$ 6,00 **ou** taxa do 2040 subiu >= 50 pb em 20 pregoes **ou** leilao do Tesouro cancelado no mes; **+1** se dolar < R$ 5,50 **e** taxa do 2040 caiu >= 50 pb em 20 pregoes; senao 0 | BCB SGS 1; base do Tesouro; comunicado do Tesouro | dolar 5,68; 2040 -15 pb: **0** |
- **Efeito:** 5 pontos de peso por ponto de saldo, **no maximo +-10**; tirados do 2040 (60%) e do 2050 (40%) e levados ao 2032 (saldo negativo), ou o contrario. **Nunca passa do teto de duracao da faixa.** **Hoje: saldo -1 = -5 pontos: 45/37/18, duracao 11,0 (teto 13).**
- **A faixa por taxa manda mais que o macro.** Estresse fiscal abre a taxa; se levar o 2040 a >= 8,1%, a tabela (secao 1) ja manda alongar para 10/30/60 e o -1 do sinal F so tira 5 pontos do longo. O anticiclico da casa continua: **a taxa alta e o motivo de comprar, o macro so freia o ritmo.**
- **Utilidade (honesta, como o 06 apontou):** (a) Focus e ata ja estao **no preco da curva**; o ajuste nao e vantagem informacional; (b) com RF de ~R$ 1.000-5.000 e aporte de R$ 250, 5 pontos valem R$ 50-250, perto do lote minimo e do ruido do preco; **na pratica o macro quase nunca muda qual titulo recebe o mes** (hoje, -1 troca o desempate entre 2040 e 2050 por R$ 7). Mantenho +-10 porque o dono pediu e porque custa pouco, **mas nao e motivo para mudar a decisao de hoje**. Para 20+ anos o macro e secundario.
- **O que me faria mudar de ideia:** Copom de 26-27/01/2027 com sinal de corte (c = +1); IPCA 12m acima de 5,5% ou Focus 2027 acima de 5,6%; dolar > R$ 6 ou novo cancelamento de leilao (sinal F; comprar em fatias, nao vender).
- **Informativo (nao pontua):** prefixado 2029 a 13,43% (28/12) contra CDI de 13,65%: a curva nao precifica corte relevante, enquanto o Focus ve Selic 12,75% no fim de 2027 e 11,00% no de 2028. Parte da diferenca e premio de risco; nao e probabilidade.

## 4. Marcacao: sensibilidade (sem mudanca; o 06 conferiu)
Duracao modificada 5,2 / 12,7 / 22,0. +1 ponto de juro: **-5,1% / -11,9% / -19,7%**; -1 ponto: **+5,4% / +13,6% / +24,8%**; +0,5: -2,6 / -6,1 / -10,4. Custo de sair (spread de ~12 pb x duracao): 0,6 / 1,5 / 2,6% do preco. No lote de hoje (R$ 239,90 no 2040): -1 ponto = -R$ 28,5; +1 ponto = +R$ 32,6.

## 5. Regra anticiclica por cenario, refeita (ajuste 4)
Referencias da casa: Selic **alta >= 11%**, **media 8-11%**, **baixa < 8%**. Hoje: Selic 13,75% parada; Focus 12,75% no fim de 2027. Dois eixos separados: **(1) Selic (nivel e direcao)** e **(2) juro real longo (taxa do 2040)**. O eixo 2 **manda** na escolha IPCA+ x pos (politica da secao 3); o eixo 1 manda no prefixado e no pos.
**Regra do pos-fixado (copiada da politica):** Tesouro Selic/CDB pos so como **reserva tatica ate ~5% do patrimonio total** (e fora disso so quando o IPCA+ cai abaixo de 5,5% real, linha F). Passou do limite com IPCA+ >= 6,5%: o excedente vai ao IPCA+ pela divisao da secao 1.
| Cenario | IPCA+ (Tesouro) | Prefixado | Pos-fixado | Taxa minima a exigir |
|---|---|---|---|---|
| **A. Selic alta e caindo** | **Principal**: alongar (2040/2050); marcacao ajuda | Ate 5-7 anos, so se pre >= Selic + 1 ponto **e** implicita >= 6,5% | So reserva (limite 5% do patrimonio) | IPCA+ >= 6,5% (>= 7% = janela) |
| **B. Selic alta e parada/incerta (HOJE)** | **Divisao da secao 1**, um titulo por mes | Aguardar (pre 2032 13,85% contra Selic 13,75% = +0,10 em 28/12) | Reserva (Tesouro Selic, ou CDB >= 110% do CDI de banco AAA com FGC) | IPCA+ >= 7,0% para alongar |
| **C. Selic alta e subindo** | **Opcao (iii)**: IPCA+ a partir de 6,5% (politica) ou 7,5% | Nao | Ganha e vira "caixa de guerra" **dentro do limite de 5% do patrimonio** | Pos >= 110% do CDI |
| **D. Selic baixa (< 8%), juro real normal ou alto (2040 >= 6,0%)** | **Janela de compra**: alongar pela divisao da secao 1 | So se pre >= IPCA esperado + 4 pontos; prazo <= 5 anos | Reserva so; CDI baixo rende pouco: ver nota (ii) | IPCA+ pela faixa; pos liquido de IR >= IPCA esperado + 3,5 pontos |
| **E. Selic baixa e subindo** | Esperar a taxa abrir; fatias menores, a partir de 6,5% | Nao | Pos sobe junto (dentro do limite) | Pos >= 110% do CDI |
| **F. Juro real baixo (2040 < 5,5%), em qualquer Selic** | Nao alongar; manter o que tem ate o vencimento | Nao | **Tesouro Selic/CDI e esperar nova abertura** (politica; aqui o limite de 5% nao vale) | Pos >= 100-110% do CDI |
| **G. Selic media (8-11%) e caindo** | **Principal**; alongar pela divisao | Ate 5 anos, so se pre >= Selic + 0,5 e implicita >= IPCA do Focus + 2 pontos (calibragem minha) | Reserva (5%); marcacao vem do IPCA+, nao do pos | IPCA+ >= 6,5% |
| **H. Selic media e parada** | Divisao da faixa; um titulo por mes | Aguardar | Reserva | IPCA+ pela faixa; pos >= 110% do CDI |
| **I. Selic media e subindo** | Fatias menores, a partir de 6,5% (opcao iii) | Nao | Pos ganha; dentro do limite | Pos >= 110% do CDI |
- **G e H sao o cenario do Focus para 2027-2028** (Selic de 12,75% para 11,00%): a Selic pode chegar a faixa media em 2028; ate la a linha valida e a B.
- **Separei o que o 06 apontou:** Selic baixa (D) e juro real baixo (F) sao coisas diferentes. **Selic baixa com IPCA+ a 7% e a melhor janela de compra do IPCA+**, nao motivo de pos.
- **Banco medio e 140-150% do CDI:** tirei das linhas B, C e D. O pedido do dono de aproveitar "pos-fixado de 140%-150% do CDI com Selic muito baixa" fica **registrado e condicionado a opcao (ii)** da secao 8. Sem o sim do dono, essas ofertas nao entram; so Tesouro Selic ou CDB de banco AAA com FGC (o que a casa ja permite).
- **Regras de prazo (do dono):** pre nunca acima de 5-7 anos; pos nao ganha com queda de juros (a marcacao vem do pre e do IPCA+).

## 6. Cuidados (sem mudanca de fundo)
Comparar sempre a taxa **liquida de IR e contra a inflacao** (CDB 15% acima de 720 dias; LCI/LCA emitidos ate 31/12/2026 isentos, a partir de 01/01/2027 com 5% na fonte, Lei 15.588); taxa muito acima do normal costuma vir de banco menor (FGC R$ 250 mil por CPF por instituicao, teto global R$ 1 milhao em 4 anos); CDB vendido antes do prazo depende do banco; IPCA+ privado = 1,5 a 2 pontos acima do Tesouro de prazo parecido. **A vitrine e o secundario do BTG exigem login: a casa nao le sozinha; depende de print do dono** (taxa, prazo, emissor, minimo, "so no vencimento"?).

## 7. Empate IPCA+ x CDI, conta refeita (ajuste 6)
IPCA+ Tesouro e CDB/Tesouro Selic pagam o **mesmo IR regressivo sobre o ganho nominal**, entao o IR se cancela e o ponto de empate e nominal: **(1 + CDI) / (1 + juro real) - 1**. Cancela so se os dois forem mantidos o mesmo prazo (acima de 720 dias, 15%).
| CDI medio dos proximos anos | Empate com IPCA+ 7,39% (2032) | Empate com 7,32% (2040) | Com custodia de 0,20% no IPCA+ (7,39%) |
|---|---|---|---|
| 13,65% (hoje, constante) | **5,83%** | 5,90% | 6,04% |
| 12% | 4,29% | 4,36% | 4,50% |
| **11%** | **3,36%** | 3,43% | 3,57% |
- **Corrijo minha conta anterior (~6,0%):** o "(1,0739 x (1+i) - 1) x 0,85 - 0,2" misturava o IR dos dois lados, que se cancela. **Concordo com o 06: 5,83% sem custodia.** Mas a custodia **nao some**: pela pagina da B3 (secao 0) a isencao de R$ 10 mil e **so do Tesouro Selic**; o IPCA+ paga 0,20% a.a. desde o primeiro real. Com isso o empate fica em **~6,04%** (a ordem de grandeza da minha primeira conta, pelo motivo certo). O CDB de banco grande nao paga custodia e o Tesouro Selic ate R$ 10 mil tambem nao: a diferenca (0,2 ponto) favorece o pos nos primeiros R$ 10 mil. **Isto e a unica discordancia com o 06 no ajuste 6**; e uma verificacao em fonte oficial (pagina sem data de vigencia visivel: conferir quando a B3 atualizar).
- **Faixa com CDI medio de 11-12%** (o CDI de hoje nao dura 20 anos; o Focus ve Selic 12,75% em 2027 e 11% em 2028, 10% em 2030-31): empate cai para **IPCA medio de 3,4-4,5%**, que o Focus (4,0-4,1% em 2028-2030) e o teto da meta (4,5%) superam. Reforca o IPCA+ no longo. **E conta de ordem de grandeza**, sem reinvestimento do CDI a taxas diferentes por ano.
- **Sem custodia abaixo de R$ 10 mil:** vale **so para o pos** (Selic). Ver acima.

## 8. Tres OPCOES para o dono decidir (sem recomendacao minha)
**(i) Divisao por deficit substitui a escada de maior taxa?**
- **A (hoje, politica pura):** aporte vai ao vertice de maior taxa; empate (<= 5 pb) vai ao mais longo. Hoje (taxa de compra do print): 2032 7,39 > 2040 7,32 (-7 pb) > 2050 7,23 (-16 pb): mandaria **100% ao 2032**, que e o titulo que o dono ja tem. **Pros:** simples, 1 regra, maior carrego; nao gasta decisao. **Contras:** a RF fica 100% em 5 anos de prazo; risco de reinvestimento em 2032 (taxa de 7% some, o aporte reaplica mais baixo); desobedece o pedido do dono de diversificar.
- **B (deficit):** aporte vai ao titulo mais abaixo da divisao-alvo da faixa (secao 1), com a curva e o teto de duracao como freios. **Pros:** diversifica o vencimento (pedido do dono de 29/12), trava mais prazo quando a taxa e alta, se o juro cair o longo valoriza mais. **Contras:** paga 7-16 pb menos de taxa nos titulos longos de hoje; mais marcacao negativa se o juro subir (2050: -19,7% por +1 ponto); regra mais complexa. Precisa virar lei no `01_POLICY.md` (hoje a letra da secao 3 e a escada).
- **Enquanto o dono nao decide:** a Parte A (2040) ja esta feita por pedido dele; o motor fica em `pendente_dono` (nao liga a divisao automatica).

**(ii) CDB de banco medio com FGC: sim ou nao, e teto por emissor?**
- **Sim:** habilita os 120-150% do CDI que o dono pediu para Selic muito baixa e dilui a RF fora do governo. **Pros:** taxa maior; FGC cobre R$ 250 mil por CPF por instituicao, bem acima do saldo atual (~R$ 1 mil de RF). **Contras:** a regra da casa e "RF so Tesouro/AAA com FGC": banco medio nao e AAA; a taxa alta paga risco de credito; liquidez ruim (muitos CDBs so pagam no vencimento); o FGC endureceu em 2026 (CMN, abril); o teto global de R$ 1 milhao em 4 anos nao pesa aqui. Com saldo pequeno o risco real nao e perder o principal e sim a demora/liquidez.
- **Teto por emissor (se sim), 3 valores para o dono escolher:** (1) **ate R$ 250 mil por instituicao** (limite do FGC, folgado hoje); (2) **ate 25% da RF por emissor** (concentracao, vale para o saldo pequeno); (3) **ate 10% da RF por emissor e ate 30% da RF no total em banco medio**. Limite adicional sugerido: so prazo ate 2-3 anos e so com liquidez conferida.
- **Nao:** as ofertas ficam fora; os 140-150% do CDI nao entram nunca. **Pros:** regra limpa; nada novo para vigiar. **Contras:** perde o premio de Selic baixa que o dono quis aproveitar.

**(iii) Cenario de Selic subindo (C, E, I): IPCA+ a partir de 6,5% ou 7,5%?**
- **6,5% (politica atual: "premio bom, travar"):** **Pros:** coerente com a secao 3 e com "nao concentrar em pos enquanto IPCA+ > 6,5%"; a taxa real longa travada protege a aposentadoria; Selic subindo nao e sinal de taxa real subindo. **Contras:** compra IPCA+ no inicio de um ciclo de alta, quando o preco ainda pode cair mais; em C o pos ganha e o IPCA+ marca a mercado para baixo.
- **7,5%:** **Pros:** espera mais premio antes de comprar; usa o pos como "caixa de guerra" e compra depois, com taxa mais alta (foi o que o ano de 2026 premiou, em 7,6% a 8,56% do 2032). **Contras:** reverte a politica (7% = premio alto); hoje (7,3-7,4%) mandaria ficar no pos; pode nunca chegar a 7,5% e o dono fica no CDI; o limite do pos (5% do patrimonio) trava o excedente.
- **Meio-termo que nao decido por voces:** 6,5-7,0% em fatias menores e 7,0%+ normal (era a sugestao do 06).

## Recomendacoes (por ativo; nenhuma e ordem)
- **MANTER Tesouro IPCA+ 2040** (aporte de hoje ja feito, R$ 239,90) porque diversifica o vencimento por 7 pb de taxa; gatilho: taxa do 2040 abaixo de 6,40% (histerese) para de alongar; acima de 8,10%, divisao 10/30/60 e 100% do aporte vai ao 2050.
- **AGUARDAR Tesouro IPCA+ 2050** porque paga 16 pb a menos que o 2032 com duracao 22; entra no proximo aporte pelo deficit se o dono optar pela opcao (i)-B (empate com o 2040: o mais longo); gatilho: taxa do 2040 >= 8,10%.
- **MANTER Tesouro IPCA+ 2032** (travado em 7,60%; nao vender; ancora de duracao baixa); aviso de marcacao so com marcacao liquida >= 8%.
- **AGUARDAR Prefixado** (pre 2032 13,85% contra Selic 13,75%: +0,10 ponto); gatilho: pre >= Selic + 1 ponto e implicita >= 6,5%.
- **AGUARDAR CDB/LCI/LCA** sem print do dono; so olhar CDB de banco AAA com FGC a 110% do CDI ou +1,5-2 pontos sobre o Tesouro; banco medio so se o dono aprovar a opcao (ii).

## Para o CEO / 06
- Ajustes 1-6 atendidos (1: tetos 19 / 13 / 11,5 / 10,5 coerentes; 2: marcacao isolada, 180/720 dias, IR em R$, 1 aviso por 90 dias, reaplicacao >= taxa travada - 0,25; 3: >= 8% = 10/30/60, Selic 20-30% na faixa 5,5-6,49, histerese 10 pb; 4: linhas G/H/I, limite 5% do pos, juro real baixo separado; 5: sinal fiscal/dolar, 10 pb em 4 semanas, so no Comite mensal, renomeado; 6: 5,83% / 6,04% com custodia, faixa 3,4-4,5%).
- **Discordancia unica (verificada na B3):** a isencao de custodia ate R$ 10 mil e so do Tesouro Selic; IPCA+ paga 0,20% desde o primeiro real.
- **Pergunta ao 06:** a "taxa vendida - 0,25" e a taxa travada do lote ou a de venda do dia? (secao 2).
- **Para ligar no motor:** `avisoMarcacao` so depois do ok do 06; `macro` so no Comite mensal; `divisaoAlvoEstoque` so depois da decisao do dono na opcao (i).

```json
{
  "especialista": "Cupom",
  "data": "2026-12-29",
  "versao": "v2",
  "responde": "pareceres/renda_fixa/advogado.md",
  "modoEscolha": "pendente_dono",
  "pesoRF": {"TD-IPCA2032": 0, "TD-IPCA2040": 1, "TD-IPCA2050": 0},
  "duracaoModificada": {"TD-IPCA2032": 5.24, "TD-IPCA2040": 12.70, "TD-IPCA2050": 22.03},
  "faixas": [
    {"faixa": "ge8", "taxa2040": [8.0, 99], "divisao": {"2032": 0.10, "2040": 0.30, "2050": 0.60}, "duracaoDivisao": 17.6, "duracaoMaxBloco": 19, "regraFluxo": "100% do aporte de RF no 2050 enquanto o 2050 < 60% do bloco", "selicDoAporte": 0},
    {"faixa": "7a8", "taxa2040": [7.0, 7.99], "divisao": {"2032": 0.40, "2040": 0.40, "2050": 0.20}, "duracaoDivisao": 11.6, "duracaoMaxBloco": 13, "selicDoAporte": 0},
    {"faixa": "6_5a7", "taxa2040": [6.5, 6.99], "divisao": {"2032": 0.50, "2040": 0.35, "2050": 0.15}, "duracaoDivisao": 10.4, "duracaoMaxBloco": 11.5, "selicDoAporte": 0},
    {"faixa": "5_5a6_5", "taxa2040": [5.5, 6.49], "divisao": {"2032": 0.60, "2040": 0.30, "2050": 0.10}, "duracaoDivisao": 9.2, "duracaoMaxBloco": 10.5, "selicDoAporte": {"5_5a5_99": 0.30, "6_0a6_49": 0.20}},
    {"faixa": "lt5_5", "taxa2040": [0, 5.49], "divisao": null, "regraFluxo": "100% Tesouro Selic e esperar"}
  ],
  "histerese": {"pb": 10, "baseTaxa": "taxa de compra do 2040, base oficial da manha", "estado": "faixaAtual", "faixaAtualHoje": "7a8"},
  "desempate": {"modoEscada": "empate <= 5 pb vai ao mais longo", "modoDeficit": "diferenca < 1 lote vai ao mais longo, se couber no teto de duracao", "regraCurva15pbSoModoDeficit": true},
  "macroAjustePorSinais": {
    "rodaSo": "comite mensal (dia 25)",
    "variacaoSubindoCaindo": {"pb": 10, "janelaSemanas": 4},
    "passoPontosPorSinal": 5, "maxPontos": 10, "respeitaTetoDuracao": true,
    "sinais": {"monetario": "limite(focusSelic + copom, -1, +1)", "inflacaoFocus": "-1 se > 4,5% e subindo >= 10 pb em 4 sem; +1 se caindo", "fiscalDolar": "-1 se dolar > 6,00 ou 2040 +50 pb em 20 pregoes ou leilao cancelado; +1 se dolar < 5,50 e 2040 -50 pb em 20 pregoes"},
    "sinaisHoje": {"monetario": 0, "inflacaoFocus": -1, "fiscalDolar": 0},
    "saldoHoje": -1, "divisaoEfetivaHoje": {"2032": 0.45, "2040": 0.37, "2050": 0.18}, "duracaoHoje": 11.0,
    "naoEhProbabilidade": true
  },
  "avisoMarcacao": {
    "medida": "marcacaoIsolada = ((1+taxaCompraLote)/(1+taxaVendaHoje))^anos - 1",
    "liquida": "marcacaoIsolada * (1 - aliquotaIR)",
    "liquidaPctMin": 8, "diasMin": 180, "irPorDias": {"180": 0.20, "360": 0.175, "720": 0.15},
    "referenciaPb": {"2032": 200, "2040": 100, "2050": 75},
    "textoMostra": ["IR em R$ nas aliquotas 22,5/20/17,5/15", "vender realiza IR sobre o ganho inteiro e perde o diferimento"],
    "reaplicacaoIpcaMin": "taxaTravadaDoLote - 0,25 (leitura do 06; confirmar)",
    "avisoACada": {"dias": 90, "porTitulo": true}, "avisoDeEncerramento": {"liquidaAbaixoDe": 4},
    "robo": "so liga depois do ok do 06",
    "hoje": {"2032": {"ganhoTotalPct": 3.45, "marcacaoIsoladaBrutaPct": 0.63, "dispara": false}}
  },
  "pos": {"limitePctPatrimonio": 5, "excecao": "IPCA+ longo < 5,5%: sem limite"},
  "empateIpcaCdi": {"cdi13_65": 5.83, "cdi13_65ComCustodia": 6.04, "cdi11a12": [3.4, 4.5], "custodiaB3": "0,20% a.a. no IPCA+; isencao de R$ 10 mil so no Tesouro Selic"},
  "cenarios": ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
  "opcoesDono": {
    "i_deficitSubstituiEscada": {"A_escadaPura": "100% ao 2032 hoje", "B_deficit": "diversifica; precisa mudar 01_POLICY secao 3"},
    "ii_cdbBancoMedioComFgc": {"sim": "tetos por emissor: R$ 250 mil / 25% da RF / 10% por emissor e 30% total", "nao": "so Tesouro e CDB AAA com FGC"},
    "iii_selicSubindoIpcaMin": {"opcoes": [6.5, 7.5], "meioTermo": "6,5-7,0 em fatias menores; 7,0+ normal"}
  },
  "recomendacoes": [
    {"ticker": "TD-IPCA2040", "recomendacao": "MANTER", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "taxa 2040 < 6,40% para de alongar; >= 8,10% muda para 10/30/60", "fontes": ["Tesouro Transparente 28/12/2026", "print BTG 29/12"]},
    {"ticker": "TD-IPCA2050", "recomendacao": "AGUARDAR", "risco": "medio", "tetoExposicaoPct": 10, "gatilho": "opcao (i)-B aprovada, ou taxa do 2040 >= 8,10%", "fontes": ["Tesouro Transparente 28/12/2026"]},
    {"ticker": "TD-IPCA2032", "recomendacao": "MANTER", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "so aviso: marcacao liquida >= 8% e > 180 dias", "fontes": ["premissas.json movimentos", "Tesouro Transparente 28/12/2026"]}
  ],
  "fontes": ["Tesouro Transparente PrecoTaxaTesouroDireto.csv 28/12/2026", "BCB Olinda Expectativas (Focus) 24/12/2026", "BCB SGS 1 e 4389", "B3 tarifas do Tesouro Direto (lida 29/12/2026)", "ata do Copom 283"]
}
```
## FIM DO PARECER
