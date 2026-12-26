# PARECER 04 — MESA FIIs (PAPEL & TIJOLO) — Comitê do dia 25 (rodada de 26/12/2026)

**Escopo e método.** Mesa 04 executou a ordem `prompts/ordem_04_fiis.md` por inteiro sobre os 19 FIIs da Carteira Ideal + IFRI11 (monitorado). Li só os sete pareceres dos especialistas da minha área (logística, shoppings, lajes, renda urbana, híbridos, papel e FI-Infra, versões "comite" de 26/12/2026) e não li parecer de outra mesa. **Preço único: fechamento de 23/12/2026** (último pregão com dado; todos os especialistas conferiram e batem com a base). Onde incorporei um valor dos especialistas, a fonte vem do documento oficial citado por eles (FNET n = https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=n; FI-Infra não está no FundosNet: fonte é o relatório da gestora). Eu não refiz a pesquisa de campo nesta rodada; **o que o especialista marcou "não confirmado" continua não confirmado**. Não editei `premissas.json`, `carteira_dados.json` nem scripts.

**Cenário.** Selic em 13,75% (Copom de 08–09/12/2026), com o Focus vendo o primeiro corte só no 2º semestre de 2027. O gatilho de ciclo de todo o bloco é esse primeiro corte: ele reprecifica o tijolo com desconto e o papel IPCA, e tira renda do papel CDI. Alerta novo: a **Lei 15.588 (15/12/2026)** faz CRI/CRA/LCI/LCA novos pagarem 5% na fonte a partir de 01/01/2027, inclusive dentro de FII; debêntures incentivadas e FI-Infra ficam de fora (Ponte e Lastro). Vale para HGCR11, AFHI11, KNSC11 e KNCR11 conforme girarem a carteira.

## Fusão LVBI11 → HGLG11 (alerta permanente) — CONCLUÍDA
Concluída em **14/12/2026**: troca de 0,73155207316 cota de HGLG11 por cota de LVBI11, com 58.521.212 cotas do HGLG11 depois (+25,2%), alavancagem de 12,5% (13,8% com SPEs) e recorrente do HGLG11 estimado em R$ 1,00–1,04 contra R$ 1,17 pagos (FNET 1411895, 1407904; estimativa do especialista Rota, não publicada). **Efeito no peso:** o LVBI11 deixa de ser ativo de aporte (teto 0%; falta só o leilão das frações, data NAO CONFIRMADA) e a exposição logística passa a ser do HGLG11, com teto 7%. O risco monitorado agora é novas incorporações sinalizadas para 2027 e a cobertura de 89%.

## Mudanças em relação à base (`premissas.json`) que incorporei, com fonte do especialista
- **HGRE11:** financiamento confirmado (Parcela Final ~R$ 246 mi a IPCA+8% até 31/08/2027; ~R$ 462 mi a pagar em 2027), WAULT 4,3 (era 4,5), liquidez R$ 1,9 mi, teto 3% (era 4) — FNET 1407805, 1413218, 1397977, 1418106.
- **JSRE11:** `rec` 0,53 em nov/26 (0,44 sem a subordinada do JSRI), WAULT 3,9 (era 3,1), vacância 2,9% física / 9,9% financeira — FNET 1418062.
- **KNRI11:** `rec` 0,905 (a base 0,94 incluía R$ 0,03 de lucro de venda) e `naoRec` = 0,195 (0,035 de venda + 0,16 de **reserva usada**, que é uso de reserva, não receita não recorrente); passivo R$ 433 mi (CRI Cabreúva R$ 265,7 mi + Bradesco R$ 195,3 mi), não "CRI de R$ 55 mi" — FNET 1399896, 1410964.
- **ALZR11:** `rec` 0,082 = média jul–nov (novembro isolado, 0,068, foi reclassificação contábil, FNET 1416339); CRI da FEMSA quitado em 16/12 e venda de R$ 140 mi concluída (FNET 1414672).
- **RBVA11:** o risco real é Cogna 27,3% + Caixa 18,5% + 33,9% da receita vencendo em 2029, não "agências Santander" (3,1%) — FNET 1414814; `rec` 0,066, vacância 9,0%.
- **HGRU11:** os +R$ 0,23/cota do Atacadão são receita bruta (distribuível ~0,08–0,10 após juros do CRI de R$ 455 mi, alavancagem 5,6% → ~15%) — FNET 1418395.
- **PMLL11:** alavancagem confirmada (CRIs R$ 170 mi + R$ 300 mi de parcelas ≈ 19,5% do PL), vacância 3,7% (ocupação 96,3%), recomendação de COMPRAR 4% da base vira AGUARDAR 3% — FNET 1416638.
- **HGBS11:** carrego negativo do CRI do Jaraguá (CDI+1,5%, 36 meses de carência) — FNET 1338192, 1416398.
- **XPML11:** `rec` 0,74 da base é o **piso do guidance**, não recorrente divulgado (mantido só como estimativa; recorrente NAO CONFIRMADO); a frase "NOI/m² caiu ~10%" não bate (NOI/m² R$ 130, +1,5% a/a) — FNET 1403671, 1353649.
- **HGCR11:** composição confirmada (IPCA 82 / CDI 16 / pré 2), LTV médio 46%, watchlist vazia; receita extraordinária de R$ 14,8 mi em 12 meses — FNET 1407802, 1413833. **KNCR11:** CRI é 77,2% do PL (não 91,7%) — FNET 1407672, 1410966. **KNSC11:** composição 57,8% IPCA / 33,6% CDI — FNET 1407678.
- **CDII11 / JURO11 / IFRI11:** `vp` oficial de 30/11 (97,42 / 100,10 / 92,4) no lugar dos de agregador; Braskem confirmada em ~0,2% (CDII11) e 0,7% (JURO11) do PL; JURO11 completou 5 anos em 08/12/2026; o zero de nov do JURO11 é a regra de só distribuir com cota ≥ R$ 100, não falta de caixa; IFRI11 teve retorno de +1,46% em 12 meses (VP −12%) — relatórios das gestoras de nov/26.
- **Soma setorial de Logística:** a base somava 7+7+3 = 17% (acima do teto de 15%); com HGLG11 7, BTLG11 6 e HSLG11 2 fica em **15%**.
- **Cerrado FIIs (dígitos 1–9, 11 e 12):** mantive os da base, com três ajustes por régua igual para todos (o 06 pode reverter): **JURO11 critério 1 = 1** (5 anos em 08/12/2026); **RBVA11 critério 12 = 1** e **XPML11 critério 12 = 1** (CRIs de 11,3% e ~5% do PL, sem default, abaixo do limite de 20%; o HGRU11 e o PMLL11 já estavam com 1 em alavancagem igual ou maior). Mantive HGCR11 em 0 (LTV médio de 46%).

## Onde discordo dos especialistas (e por quê)
1. **ALZR11:** o especialista propõe teto 5%; eu mantenho **4%**. O `rec` 0,082 é média que ele calculou (não número publicado), a 9ª emissão fracassou, a taxa é 1,0% e o lucro da FEMSA não é recorrente. Reservo os 5–6% para o guidance de janeiro.
2. **HSLG11:** ele marca risco "temporário"; eu marco **alto** (liquidez R$ 1,2 mi/dia + dívida de 20,5% + inquilino em RJ). O teto é o mesmo, 2%, e continua sem Quarentena.
3. **CDII11:** aceito COMPRAR 3% em duas parcelas, mas registro uma ressalva que o parecer dele minimiza: a cota rendeu **+7,11% em 12 meses contra CDI de 14,15%**, e há crédito estressado (CEEE G, CSN Mineração, Braskem) com a CSN rebaixada pela Fitch a CCC em 22/12 (fonte secundária). Por isso o teto não passa de 3%.
4. **HGCR11:** não reabro o critério 12 do Cerrado (LTV médio de 46%), que o especialista deixou "podem ser revistos".
5. **KNSC11:** acolho o especialista (AGUARDAR, 3%) contra o COMPRAR 4% da base; o preço está acima do máximo dele (R$ 8,16).
6. Aceito integralmente: HGRE11 (AGUARDAR 3%), KNRI11 (AGUARDAR 6%), PMLL11 (AGUARDAR 3%), HGRU11 (AGUARDAR 3%), RBVA11 (AGUARDAR 1%), JSRE11 (COMPRAR 4%), XPML11 (COMPRAR 5%), HGLG11 (COMPRAR 7%), BTLG11 (COMPRAR 6%), HGBS11 (AGUARDAR 2%), AFHI11 (AGUARDAR 2%), KNCR11 (trava), JURO11 (AGUARDAR 1%), IFRI11 (monitorado 1%).

## Quadro dos 19 + IFRI11 (preço de 23/12/2026; VP oficial de 30/11 ou do último informe)
| Fundo | Tipo | Preço (R$) | P/VP | Recomendação | Teto de exposição | Risco |
|---|---|---|---|---|---|---|
| HGLG11 | Tijolo | 148,72 | 0,890 | COMPRAR | 7% | temporario |
| LVBI11 | Tijolo | - | - | AGUARDAR | 0% | baixo |
| BTLG11 | Tijolo | 98,00 | 0,920 | COMPRAR | 6% | temporario |
| HSLG11 | Tijolo | 79,99 | 0,730 | AGUARDAR | 2% | alto |
| HGRE11 | Tijolo | 110,89 | 0,740 | AGUARDAR | 3% | temporario |
| JSRE11 | Tijolo | 59,27 | 0,580 | COMPRAR | 4% | temporario |
| XPML11 | Tijolo | 91,03 | 0,860 | COMPRAR | 5% | temporario |
| PMLL11 | Tijolo | 98,60 | 0,820 | AGUARDAR | 3% | temporario |
| HGBS11 | Tijolo | 17,87 | 0,870 | AGUARDAR | 2% | temporario |
| HGRU11 | Tijolo | 118,19 | 0,930 | AGUARDAR | 3% | temporario |
| RBVA11 | Tijolo | 7,77 | 0,730 | AGUARDAR | 1% | alto |
| ALZR11 | Tijolo | 9,85 | 0,930 | COMPRAR | 4% | temporario |
| KNRI11 | Tijolo | 157,96 | 0,965 | AGUARDAR | 6% | temporario |
| HGCR11 | Papel | 88,87 | 0,900 | COMPRAR | 5% | temporario |
| AFHI11 | Papel | 93,49 | 0,970 | AGUARDAR | 2% | temporario |
| KNSC11 | Papel | 8,43 | 0,950 | AGUARDAR | 3% | temporario |
| KNCR11 | Papel | 104,10 | 1,017 | AGUARDAR | 0% | baixo |
| CDII11 | Papel | 90,53 | 0,929 | COMPRAR | 3% | temporario |
| JURO11 | Papel | 93,30 | 0,932 | AGUARDAR | 1% | temporario |
| IFRI11 | Papel | 85,50 | 0,925 | RADAR | 1% | temporario |

## Posturas de gestor (composição, gatilho de ciclo e colheita)
- **HGLG11** — CHEGOU A HORA DE COMPRAR HGLG11 PORQUE é o maior e mais eficiente fundo de galpões (taxa 0,6%, vacância 2,9%, 88% IPCA), negocia a 0,89 do VP e o aluguel médio (R$ 28,9/m²) está ~18% abaixo do pedido em SP. Calibragem: a fusão trouxe +25,2% de cotas e o recorrente (~1,04, estimativa; piso 0,84) está abaixo dos 1,17 pagos (cobertura ~89%). Preço até onde vale comprar: R$ 153,56 (0,92 do VP). Gatilho de juros: o 1º corte da Selic (Focus vê no 2S27) destrava o desconto; colheita = fechar parte dos 11% de desconto + revisionais.
- **LVBI11** — AGUARDAR LVBI11 PORQUE o fundo foi incorporado ao HGLG11 em 14/12/2026 (troca 0,73155207316 cota de HGLG11 por cota de LVBI11) e deixa de existir como ativo de aporte; resta só o leilão das frações. O peso logístico migra para o HGLG11. Retirar do radar após o leilão.
- **BTLG11** — CHEGOU A HORA DE COMPRAR BTLG11 PORQUE tem o portfólio mais bem localizado (~92% SP), LTV de ~1,8%, 97% IPCA, liquidez de R$ 22 mi/dia e resultado cobrindo o pago (101%). Calibragem: compra de R$ 798,5 mi de parte relacionada (AGE até 28/12) leva o Mercado Livre a 19% da receita e o fundo está no limite de preço. Preço até onde vale comprar: R$ 98,77 (0,93 do VP). Gatilho de juros: Selic parada até o 2S27 limita a valorização; a colheita vem de revisionais e do cap rate de 9% nas compras.
- **HSLG11** — AGUARDAR HSLG11 PORQUE o desconto é real (P/VP 0,73) e a cobertura é de 114%, mas até fev/27 há evento binário: 10,7% da ABL desocupa em 31/01, Contagem (18% da ABL) segue com a Casas Bahia em recuperação judicial (plano protocolado em 21/12), dívida de 20,5% com 47% em CDI e liquidez de R$ 1,2 mi/dia. Não é Quarentena. Preço até onde vale comprar: R$ 85,92 (0,78 do VP). Gatilho: ≥ 70% de São José dos Pinhais locado e Contagem preservado → 3-4%.
- **HGRE11** — AGUARDAR HGRE11 PORQUE o desconto (P/VP 0,74) e a gestora são reais, mas o fundo comprou ~R$ 1,08 bi, a 10ª emissão captou só R$ 431,2 mi e restam ~R$ 462 mi a pagar em 2027 (~R$ 246 mi a IPCA+8%, carrego negativo), com ~R$ 0,08 de RMG do IPO na distribuição. Preço até onde vale comprar: R$ 100,00 (P/VP 0,67). Gatilho: funding de 2027 sem emissão abaixo do VP + guidance 1S27 ≥ 0,85 → 4-5% e COMPRAR.
- **JSRE11** — CHEGOU A HORA DE COMPRAR JSRE11 PORQUE a bolsa paga ~R$ 8.600/m² pela carteira própria AAA/AA contra R$ 19.655/m² que o HGRE11 pagou na vizinha Rochaverá Torre D (21/12/2026), sem dívida direta, renda coberta (0,53 contra 0,50; reserva R$ 0,76) e revisionais fortes (+17% e +76% no Ed. Paulista). Preço até onde vale comprar: R$ 66,00 (P/VP 0,65). Gatilho: jan/27 (pagamento de R$ 312 mi do JSRI, revisionais, laudo até 31/01) pode mudar o peso.
- **XPML11** — CHEGOU A HORA DE COMPRAR XPML11 PORQUE já fez o corte (0,92 → 0,80) e ainda tem R$ 2,53/cota de reserva (~25 meses da diferença), quitou o CRI 166, vendeu parte do Cidade Jardim com ganho de ~R$ 2,07/cota e tem a maior liquidez do segmento (R$ 32 mi/dia) a P/VP 0,86. É a única compra do trio de shoppings que não depende de notícia de janeiro. Preço até onde vale comprar: R$ 91,40 (hoje no limite, sem folga). Gatilho de juros: o corte da Selic reduz o custo dos CRIs (R$ 370,6 mi, ~5% do PL) e reprecifica o setor.
- **PMLL11** — AGUARDAR PMLL11 PORQUE o fundo é bom e está barato (P/VP 0,82, taxa de 0,5%, ocupação de 96,3%), mas o R$ 1,00 foi comprado com ganho de capital e reserva (R$ 0,08); o gerado é 0,90 (cobertura de 90%), há R$ 300 mi de parcelas a pagar, troca de administrador (Apex, 18/11) e um vendedor de cotas (VISC11). Preço até onde vale comprar: R$ 102,85; o freio é o guidance. Gatilho: guidance 1S27 ≥ 0,90 (relatório de dez/26, ~20/01/2027) → 4-5% e COMPRAR.
- **HGBS11** — AGUARDAR HGBS11 PORQUE o recorrente é R$ 0,123 contra R$ 0,17 pagos (cobertura de 72%), a reserva é de R$ 0,04 e a dívida de 22,9% do PL é 74% em CDI com a Selic a 13,75% parada. É fundo de primeira (rating brAA+, taxa 0,6%) e o que mais ganha quando a Selic cair (~R$ 0,003/cota/mês por ponto), mas o gatilho está a mais de um ano. Preço até onde vale comprar: R$ 14,05. Gatilho: recorrente ≥ 0,15 ou início de ciclo de cortes → 3-4%.
- **HGRU11** — AGUARDAR HGRU11 PORQUE é o fundo de maior qualidade do segmento (vacância 0,8%, Atacadão AAA, vendas acima do laudo), mas o preço já paga isso: recorrente de 0,77 (nov) contra 0,95 pagos, dívida de 5,6% para ~15% do PL, Carrefour a 40% da receita e R$ 223 mi a pagar em dez/27. Preço até onde vale comprar: R$ 106. Gatilho: recorrente ≥ 0,90 nos gerenciais de dez/26-jan/27 → 5% e COMPRAR.
- **RBVA11** — AGUARDAR RBVA11 PORQUE paga R$ 0,09 e gera ~R$ 0,066 (cobertura de 73%), o resultado acumulado do semestre está negativo e a distribuição se apoia em multa rescisória e venda de imóvel, o que torna provável um guidance menor no 1S27 (meados de jan/27). Concentração: Cogna 27,3%, Caixa 18,5% e 33,9% da receita vencendo em 2029. Não é Quarentena: CRIs de 11% do PL sem default e imóvel barato (cap implícito ~10,9%). Preço até onde vale comprar: R$ 7,00. Gatilho: venda de R$ 88,7 mi concluída com lucro + guidance ≥ 0,075 → 2-3%.
- **ALZR11** — CHEGOU A HORA DE COMPRAR ALZR11 PORQUE gera ~R$ 0,082/cota de recorrente na média jul-nov (cobertura ~97%; os 80% de novembro foram ajuste contábil de um mês), tem 94% de contratos atípicos IPCA, WALE de 9,3 anos, vacância ~0, 22% do PL em caixa e provou o valor do imóvel (FEMSA vendida 12% acima do laudo; lucro de ~R$ 0,105/cota em dezembro, não recorrente). Preço até onde vale comprar: R$ 10,30. Gatilho: guidance 1S27 ≥ 0,082 e Carandá fechada → sobe a 5-6%.
- **KNRI11** — AGUARDAR KNRI11 PORQUE a cobertura recorrente é de ~82% (0,905 sem lucro de venda contra 1,10 pago, cobrindo a diferença com venda realizada e reserva) e o preço de 0,965 do VP, depois de +8,1% em 3 pregões, não dá margem. É núcleo de qualidade (vacância física 1,73%, passivo de 8,6% do ativo, IPCA em 80% dos contratos). Preço até onde vale comprar: R$ 150,60 (P/VP 0,92). Gatilho: aluguel do Biosquare no gerencial com resultado ≥ 1,05, ou P/VP ≤ 0,92 → 8% e COMPRAR.
- **HGCR11** — CHEGOU A HORA DE COMPRAR HGCR11 PORQUE negocia a 0,90 do VP, rende 13,5% isento, tem 82% da carteira em IPCA (a maior colheita na queda dos juros reais; 16% CDI, 2% pré), LTV médio de 46%, watchlist vazia e R$ 1,70/cota de colchão que cobre o IPCA fraco de dez/jan. Em parcelas. Preço até onde vale comprar: R$ 93,80 (limite duro da trava: VP R$ 98,74). Gatilho de juros: o corte da Selic valoriza o IPCA longo (spread médio de 0,9% a.a. sobre o título público).
- **AFHI11** — AGUARDAR AFHI11 PORQUE o resultado de out foi R$ 0,79 para R$ 0,97 distribuído (cobertura de 81%), a reserva é de R$ 0,21 (mais R$ 0,25 de correção a distribuir), 10,2% do PL está em caixa e a liquidez é R$ 1 mi/dia. A favor: carteira adimplente, 72,9% IPCA / 26,1% CDI, VP subindo. Liberado no bloco de Papel (P/VP 0,97 ≤ 1,00) com peso calibrado, sem zerar. Preço até onde vale comprar: R$ 91,67. Gatilho: relatório de nov com cobertura ≥ 95% e reserva ≥ R$ 0,15 → 3-4% e COMPRAR.
- **KNSC11** — AGUARDAR KNSC11 PORQUE paga 90% do DI (o único abaixo do CDI líquido), tem reserva de R$ 0,05 e a base de IPCA de dez cai; o desconto (P/VP 0,95) é estreito. Não é bloqueio: gestora de primeira linha, liquidez de R$ 8,8 mi/dia, cobertura de 109% no mês e 98,2% em 12 meses; carteira 57,8% CRI IPCA (IPCA+9,87%) e 33,6% CRI CDI (CDI+2,95%). Preço até onde vale comprar: R$ 8,16. Gatilho: P/VP ≤ 0,92, ou R$ 0,08 mantido com reserva ≥ R$ 0,10 em jan/27 → 4% e COMPRAR.
- **KNCR11** — AGUARDAR KNCR11 PORQUE o P/VP é 1,017 (preço R$ 104,10 contra VP de R$ 102,40 em 30/11): trava automática de Papel, não se paga ágio. Destravado seria carteira diversificada (105 papéis, maior 3,3%, sem eventos negativos de crédito), mas ~99% do PL em CDI com a Selic a cair no 2S27: cada ponto de corte tira cerca de R$ 0,08-0,09/mês, e o resultado por cota caiu de 1,34 para 0,95 em 11 meses. Preço até onde vale comprar: R$ 102,40 (VP), destrava com teto de 4%.
- **CDII11** — CHEGOU A HORA DE COMPRAR CDII11 PORQUE negocia a 0,929 do VP sobre carteira com ≥ 56% em AAA e hedge total de juros (100% CDI econômico; CDI+1,5%, duration de crédito 5,4 anos), com piso de R$ 1,00/mês (13,3% isento, ≈ 113% da Selic) e spread no maior nível desde 2023 por resgates dos fundos abertos, que o listado não sofre. Preço até onde vale comprar: R$ 92,50 (limite duro: VP R$ 97,42). Gatilho: em duas parcelas; segunda com P/VP ≤ 0,90 (R$ 87,68) ou guidance 1S27 ≥ R$ 1,00. A renda cai com a Selic, mas o fechamento de 0,5 p.p. de spread vale ~+2,7% na cota.
- **JURO11** — AGUARDAR JURO11 PORQUE a política só distribui com a cota patrimonial acima de R$ 100 (fechou nov em R$ 100,10 e a referência de nov pagou R$ 0,00): é regra do regulamento, não falta de caixa. Carrego IPCA+9,3% (≈ 8,3% isento), duration 3,0 anos, retorno 12m +7,07%, P/VP 0,932; mas 7,5% do PL em crédito com spread ≥ 4% e a casa já trava juro real no Tesouro IPCA+ 2032. Preço até onde vale comprar: R$ 95,10. Gatilho: duas distribuições seguidas ≥ R$ 0,75 com cota patrimonial ≥ R$ 100 e P/VP ≤ 0,95 → COMPRAR até 2%. Ganha mais que os outros quando a NTN-B 2030 for abaixo de 7%.
- **IFRI11** — AGUARDAR IFRI11 PORQUE cumpre a condição de entrada (P/VP 0,925), mas o VP caiu 12,0% em 12 meses (R$ 105,06 → R$ 92,40: distribuiu R$ 14,52 e rendeu só +1,46%), AAA ≈ 20%, FIDC subordinado e Águas do Rio com rating negativo; o CDII11 faz o mesmo papel com mais qualidade e liquidez. Preço até onde vale comprar: R$ 81,30 (0,88 do VP). Gatilho: três meses com retorno da cota patrimonial ≥ CDI e P/VP ≤ 0,88 → entra com até 1%; VP < R$ 90 ou evento de crédito > 1% do PL → fica fora.

## Composição do bloco (Papel ≤ 40%, Tijolo ≥ 60%)
- Tetos de exposição por ativo (são tetos, não alvos): Tijolo = 7+0+6+2+3+4+5+3+2+3+1+4+6 = 46% do patrimônio como soma de tetos; Papel e FI-Infra = 0+2+3+5+3+1+1 = 15%. Papel + FI-Infra fica em ~25% da soma de tetos, abaixo de 40%; Tijolo ≥ 60% preservado. Setor Logística soma **15%** (teto setorial respeitado: HGLG11 7 + BTLG11 6 + HSLG11 2); Shoppings 10%; Renda Urbana 8%; Lajes 7%; Híbrido 6%.
- **Papel:** trava automática só no KNCR11 (P/VP 1,017 > 1,00). HGCR11, AFHI11 e KNSC11 passam a trava (P/VP 0,90 / 0,97 / 0,95); AFHI11 participa do rateio com teto calibrado de 2% (cobertura de 81%, sem zerar). FI-Infra (CDII11, JURO11, IFRI11) conta no lado Papel, com a mesma trava; o dono ainda não definiu teto próprio para FI-Infra + Fiagro.
- **Quarentena:** nenhum. HSLG11 e RBVA11 foram reavaliados pela régua do "bicho pegou": inquilino em RJ ou cobertura baixa, mas sem insolvência, default de CRI, fraude ou deterioração terminal. Ficam em peso mínimo (2% e 1%).

## O que NÃO foi confirmado
- Guidance do 1S27 de HGLG11, PMLL11, HGBS11, ALZR11, RBVA11 e CDII11 (saem nos gerenciais de dez/26, em janeiro). Recorrente pós-fusão do HGLG11 (R$ 1,04 é estimativa; piso 0,84), recorrente exato do XPML11, recorrente pós-compras do HGRU11 (~0,85, estimativa).
- Resultado da AGE do BTLG11 (votos até 28/12; resultado em 05/01/2027) e de nov/26 do BTLG11; fonte de pagamento dos ~R$ 462 mi do HGRE11 e termos da AGE de consolidação; maior inquilino do JSRE11; prioridade da cota sênior do JSRI.
- Inquilino/aluguel do Biosquare (KNRI11); venda de R$ 88,7 mi do RBVA11; Carandá (ALZR11); contrato do Tacaruna (PMLL11); WAULT do HSLG11 e destino de Contagem na RJ.
- LTV médio e watchlist de AFHI11, KNSC11 e KNCR11; relatório gerencial de nov do AFHI11; conteúdo da assembleia do Mega Moda (HGCR11); leitura jurídica final do art. 36 da Lei 15.588.
- VP, distribuição e spreads de dezembro de CDII11, JURO11 e IFRI11; guidance do CDII11; exposição por emissor do IFRI11; motivo da queda de 4,6% do IFRI11 em dezembro; Braskem/CSN só por imprensa.
- Custo de reposição por m² (sem fonte primária); data do leilão das frações do LVBI11; cotação posterior a 23/12/2026.

## Fora da carteira (só para ficar de olho; não entra no plano)
BRCO11 (logístico com renda coberta com folga, P/VP não confirmado), BRCR11 e PVBI11 (lajes com desconto grande), GARE11 (renda urbana; balanço forte, mas emissão abaixo do VP só para profissionais), HFOF11 (fundo de fundos a P/VP 0,81), KNIP11 e PCIP11 (papel), KNCA11 (Fiagro; só entra no plano depois do Cerrado FIIs e do Comitê), BDIF11 (FI-Infra). Evitar: TRXF11, VISC11 e HSML11 (pagam acima do recorrente).

```json
{
 "fiis": {
  "HGLG11": {
   "nome": "Pátria Log (CSHG Logística)",
   "setor": "Logística",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 148.72,
   "precoData": "2026-12-23",
   "vp": 166.91,
   "rec": 1.04,
   "naoRec": 0.13,
   "pago": 1.17,
   "vacancia": 2.9,
   "wault": 3.9,
   "liquidezMi": 14.6,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Alavancagem 12,5% (13,8% com SPEs); CRIs R$ 502,9 mi a CDI+1,8% (LTV/rating NAO CONFIRMADO); fusão com LVBI11 CONCLUÍDA em 14/12/2026 (troca 0,73155207316; 58.521.212 cotas); reserva R$ 0,69/cota; rec 1,04 é estimativa do especialista (piso 0,84); guidance 1S27 NAO CONFIRMADO",
   "cerrado11": "11111110111",
   "pvpReal": 0.89,
   "trava": false,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR HGLG11 PORQUE é o maior e mais eficiente fundo de galpões (taxa 0,6%, vacância 2,9%, 88% IPCA), negocia a 0,89 do VP e o aluguel médio (R$ 28,9/m²) está ~18% abaixo do pedido em SP. Calibragem: a fusão trouxe +25,2% de cotas e o recorrente (~1,04, estimativa; piso 0,84) está abaixo dos 1,17 pagos (cobertura ~89%). Preço até onde vale comprar: R$ 153,56 (0,92 do VP). Gatilho de juros: o 1º corte da Selic (Focus vê no 2S27) destrava o desconto; colheita = fechar parte dos 11% de desconto + revisionais.",
   "fontes": "Especialista Rota (parecer Comitê 26/12/2026) com FNET 1407904; FNET 1411895; FNET 1407780; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 7,
    "risco": "temporario",
    "racional": "Âncora do logístico pós-fusão, mas 25% mais cotas para sustentar R$ 1,17, cobertura de 89% com reserva (R$ 0,69) e novas incorporações sinalizadas para 2027: 7%, não 8-10%. Absorve o peso logístico do LVBI11 e respeita o teto setorial de 15%."
   }
  },
  "LVBI11": {
   "nome": "VBI Logístico (extinto na incorporação)",
   "setor": "Logística",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": null,
   "precoData": null,
   "vp": null,
   "rec": null,
   "naoRec": null,
   "pago": null,
   "vacancia": null,
   "wault": null,
   "liquidezMi": null,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Incorporado ao HGLG11 (conclusão 14/12/2026); data do leilão das frações NAO CONFIRMADA",
   "cerrado11": "11111110111",
   "pvpReal": null,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR LVBI11 PORQUE o fundo foi incorporado ao HGLG11 em 14/12/2026 (troca 0,73155207316 cota de HGLG11 por cota de LVBI11) e deixa de existir como ativo de aporte; resta só o leilão das frações. O peso logístico migra para o HGLG11. Retirar do radar após o leilão.",
   "fontes": "Especialista Rota (Comitê 26/12/2026) com FNET 1411895",
   "consenso": {
    "tetoExposicaoPct": 0,
    "risco": "baixo",
    "racional": "Extinto na fusão; sem exposição nova. Não é Quarentena: o peso foi transferido ao HGLG11."
   }
  },
  "BTLG11": {
   "nome": "BTG Pactual Logística",
   "setor": "Logística",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 98.0,
   "precoData": "2026-12-23",
   "vp": 106.2,
   "rec": 0.82,
   "naoRec": -0.01,
   "pago": 0.81,
   "vacancia": 1.2,
   "wault": 4.0,
   "liquidezMi": 22.0,
   "ke": 0.14,
   "g": 0.02,
   "cri": "LTV ~1,8%; R$ 680 mi a prazo a IPCA+6% (R$ 280,2 mi em 12 meses); AGE até 28/12/2026 para R$ 798,5 mi a cap rate de 9,0% (resultado só em 05/01/2027); ML 12% → 19% da receita",
   "cerrado11": "11111110111",
   "pvpReal": 0.92,
   "trava": false,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR BTLG11 PORQUE tem o portfólio mais bem localizado (~92% SP), LTV de ~1,8%, 97% IPCA, liquidez de R$ 22 mi/dia e resultado cobrindo o pago (101%). Calibragem: compra de R$ 798,5 mi de parte relacionada (AGE até 28/12) leva o Mercado Livre a 19% da receita e o fundo está no limite de preço. Preço até onde vale comprar: R$ 98,77 (0,93 do VP). Gatilho de juros: Selic parada até o 2S27 limita a valorização; a colheita vem de revisionais e do cap rate de 9% nas compras.",
   "fontes": "Especialista Rota (Comitê 26/12/2026) com FNET 1399923; FNET 1391181; FNET 1403975; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 6,
    "risco": "temporario",
    "racional": "Logístico AAA com cobertura de ~101%, mas pipeline de R$ 1,7 bi de aquisições e ML a 19% da receita: 6% (a base tem 7). Se a AGE aprovar e a alavancagem passar de 15%, reduzimos; recorrente de nov/26 NAO CONFIRMADO."
   }
  },
  "HSLG11": {
   "nome": "HSI Logística",
   "setor": "Logística",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 79.99,
   "precoData": "2026-12-23",
   "vp": 110.16,
   "rec": 0.74,
   "naoRec": -0.09,
   "pago": 0.65,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 1.2,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Alavancagem 20,5% (47% em CDI+2,06%); Casas Bahia 22% da receita em RJ (acordo 04/12); 10,7% da ABL vaga em 31/01/2027; reserva R$ 0,96; WAULT NAO CONFIRMADO",
   "cerrado11": "11111100010",
   "pvpReal": 0.73,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR HSLG11 PORQUE o desconto é real (P/VP 0,73) e a cobertura é de 114%, mas até fev/27 há evento binário: 10,7% da ABL desocupa em 31/01, Contagem (18% da ABL) segue com a Casas Bahia em recuperação judicial (plano protocolado em 21/12), dívida de 20,5% com 47% em CDI e liquidez de R$ 1,2 mi/dia. Não é Quarentena. Preço até onde vale comprar: R$ 85,92 (0,78 do VP). Gatilho: ≥ 70% de São José dos Pinhais locado e Contagem preservado → 3-4%.",
   "fontes": "Especialista Rota (Comitê 26/12/2026) com FNET 1403746; FNET 1403698; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 2,
    "risco": "alto",
    "racional": "Desconto grande e cobertura de 114%, mas inquilino em RJ, dívida e liquidez baixa: peso mínimo, não bloqueio. Divirjo do especialista só no rótulo (ele diz temporário; eu marco alto pela soma liquidez + dívida + concentração); o teto de 2% é o mesmo."
   }
  },
  "HGRE11": {
   "nome": "Pátria Escritórios (CSHG Real Estate)",
   "setor": "Lajes Corporativas",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 110.89,
   "precoData": "2026-12-23",
   "vp": 149.89,
   "rec": 0.85,
   "naoRec": 0.0,
   "pago": 0.85,
   "vacancia": 7.9,
   "wault": 4.3,
   "liquidezMi": 1.9,
   "ke": 0.14,
   "g": 0.02,
   "cri": "CRI R$ 33,3 mi (1,3%) + ~R$ 462 mi de parcelas de compra em 2027 (R$ 362,6 mi + Módulo R$ 12,9 mi + Torre D R$ 86,4 mi; cálculo do especialista); Parcela Final ~R$ 246 mi a IPCA+8% a.a. vence em 31/08/2027; vacância física 7,9% / financeira 5,5%; Totvs 17%; 14.413.638 cotas pós-10ª emissão; fonte de pagamento de 2027 e termos da AGE de consolidação NAO CONFIRMADOS",
   "cerrado11": "11111110111",
   "pvpReal": 0.74,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR HGRE11 PORQUE o desconto (P/VP 0,74) e a gestora são reais, mas o fundo comprou ~R$ 1,08 bi, a 10ª emissão captou só R$ 431,2 mi e restam ~R$ 462 mi a pagar em 2027 (~R$ 246 mi a IPCA+8%, carrego negativo), com ~R$ 0,08 de RMG do IPO na distribuição. Preço até onde vale comprar: R$ 100,00 (P/VP 0,67). Gatilho: funding de 2027 sem emissão abaixo do VP + guidance 1S27 ≥ 0,85 → 4-5% e COMPRAR.",
   "fontes": "Especialista Mirante (Comitê 26/12/2026) com FNET 1407805; FNET 1413218; FNET 1413984; FNET 1397977; FNET 1418106; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Imóvel bom, dívida financeira de 1,3% e reserva de R$ 3,04/cota, mas ~R$ 462 mi de parcelas em 2027 e consolidação de 6 fundos em estudo: 3% (a base tem 4). Não é Quarentena."
   }
  },
  "XPML11": {
   "nome": "XP Malls",
   "setor": "Shoppings",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 91.03,
   "precoData": "2026-12-23",
   "vp": 105.27,
   "rec": null,
   "naoRec": 0.06,
   "pago": 0.8,
   "vacancia": 5.2,
   "wault": null,
   "liquidezMi": 32.1,
   "ke": 0.14,
   "g": 0.02,
   "cri": "CRIs ~R$ 370,6 mi (~5% do PL) + R$ 117 mi de parcelas em 2027; CRI 166 quitado em nov/26; reserva R$ 2,53/cota; inadimplência líquida 3,6%; recorrente NAO CONFIRMADO (rec mantém a base 0,74 como estimativa, piso do guidance); NOI/m² R$ 130 em out/26, +1,5% a/a (a frase 'NOI caiu 10%' da base não bate com o relatório)",
   "cerrado11": "11111110111",
   "pvpReal": 0.86,
   "trava": false,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR XPML11 PORQUE já fez o corte (0,92 → 0,80) e ainda tem R$ 2,53/cota de reserva (~25 meses da diferença), quitou o CRI 166, vendeu parte do Cidade Jardim com ganho de ~R$ 2,07/cota e tem a maior liquidez do segmento (R$ 32 mi/dia) a P/VP 0,86. É a única compra do trio de shoppings que não depende de notícia de janeiro. Preço até onde vale comprar: R$ 91,40 (hoje no limite, sem folga). Gatilho de juros: o corte da Selic reduz o custo dos CRIs (R$ 370,6 mi, ~5% do PL) e reprecifica o setor.",
   "fontes": "Especialista Vitrine (Comitê 26/12/2026) com FNET 1403671; FNET 1353649; FNET 1358969; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "temporario",
    "racional": "Shopping líder e líquido, mas o recorrente exato NAO foi divulgado (a base 0,74 é o piso do guidance 0,74-0,84, estimativa), a inadimplência subiu a 3,6% e a taxa é a mais cara: 5%."
   }
  },
  "HGRU11": {
   "nome": "Pátria Renda Urbana",
   "setor": "Renda Urbana",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 118.19,
   "precoData": "2026-12-23",
   "vp": 127.39,
   "rec": 0.77,
   "naoRec": 0.18,
   "pago": 0.95,
   "vacancia": 0.8,
   "wault": null,
   "liquidezMi": 4.9,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Alavancagem 5,6% → ~14,9% em dez/26; CRI de R$ 455 mi (IPCA+8,25% sobre R$ 275 mi e CDI+1,70% sobre R$ 180 mi); R$ 223 mi do Atacadão a pagar em dez/27; os +R$ 0,23/cota do Atacadão são receita bruta (distribuível ~0,08-0,10 após juros); recorrente pós-dezembro ~0,85 é estimativa do especialista, NAO auditada",
   "cerrado11": "11111101011",
   "pvpReal": 0.93,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR HGRU11 PORQUE é o fundo de maior qualidade do segmento (vacância 0,8%, Atacadão AAA, vendas acima do laudo), mas o preço já paga isso: recorrente de 0,77 (nov) contra 0,95 pagos, dívida de 5,6% para ~15% do PL, Carrefour a 40% da receita e R$ 223 mi a pagar em dez/27. Preço até onde vale comprar: R$ 106. Gatilho: recorrente ≥ 0,90 nos gerenciais de dez/26-jan/27 → 5% e COMPRAR.",
   "fontes": "Especialista Esquina (Comitê 26/12/2026) com FNET 1407807; FNET 1413220; FNET 1418395; FNET 1408940; FNET 1420579; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Qualidade alta, preço sem margem e alavancagem triplicando; os +R$ 0,23 do Atacadão são receita bruta, não ganho distribuível: 3% (a base tem 5)."
   }
  },
  "HGBS11": {
   "nome": "Hedge Brasil Shopping",
   "setor": "Shoppings",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 17.87,
   "precoData": "2026-12-23",
   "vp": 20.63,
   "rec": 0.123,
   "naoRec": 0.047,
   "pago": 0.17,
   "vacancia": 5.0,
   "wault": null,
   "liquidezMi": 6.4,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Dívida R$ 732 mi = 22,9% do PL (74% CDI+1,5% a +2,4%; 26% IPCA+5,38% a +8,6%); CRI do Jaraguá R$ 216 mi a CDI+1,5% com 71,43% dos juros capitalizados; reserva R$ 0,04/cota; guidance 2027 NAO CONFIRMADO",
   "cerrado11": "11111110111",
   "pvpReal": 0.87,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR HGBS11 PORQUE o recorrente é R$ 0,123 contra R$ 0,17 pagos (cobertura de 72%), a reserva é de R$ 0,04 e a dívida de 22,9% do PL é 74% em CDI com a Selic a 13,75% parada. É fundo de primeira (rating brAA+, taxa 0,6%) e o que mais ganha quando a Selic cair (~R$ 0,003/cota/mês por ponto), mas o gatilho está a mais de um ano. Preço até onde vale comprar: R$ 14,05. Gatilho: recorrente ≥ 0,15 ou início de ciclo de cortes → 3-4%.",
   "fontes": "Especialista Vitrine (Comitê 26/12/2026) com FNET 1416398; FNET 1411326; FNET 1338192; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 2,
    "risco": "temporario",
    "racional": "Cobertura de 72% e carrego negativo do CRI do Jaraguá (CDI+1,5%, carência de 36 meses): 2%, sem bloqueio."
   }
  },
  "PMLL11": {
   "nome": "Pátria Malls",
   "setor": "Shoppings",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 98.6,
   "precoData": "2026-12-23",
   "vp": 120.14,
   "rec": 0.9,
   "naoRec": 0.1,
   "pago": 1.0,
   "vacancia": 3.7,
   "wault": null,
   "liquidezMi": 5.1,
   "ke": 0.14,
   "g": 0.02,
   "cri": "CRIs R$ 170 mi (6,2% dos ativos; IPCA+6,50%, IPCA+7,95%, CDI+1,95%) + R$ 300 mi de parcelas de aquisição (R$ 78,8 mi em 12 meses; R$ 221,4 mi até mar/28; indexação NAO CONFIRMADA) ≈ 19,5% do PL; ocupação 96,3% (vacância 3,7% pelo relatório; a base trazia 3,9, não confirmada); Tacaruna: contrato definitivo NAO CONFIRMADO",
   "cerrado11": "11111110111",
   "pvpReal": 0.82,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR PMLL11 PORQUE o fundo é bom e está barato (P/VP 0,82, taxa de 0,5%, ocupação de 96,3%), mas o R$ 1,00 foi comprado com ganho de capital e reserva (R$ 0,08); o gerado é 0,90 (cobertura de 90%), há R$ 300 mi de parcelas a pagar, troca de administrador (Apex, 18/11) e um vendedor de cotas (VISC11). Preço até onde vale comprar: R$ 102,85; o freio é o guidance. Gatilho: guidance 1S27 ≥ 0,90 (relatório de dez/26, ~20/01/2027) → 4-5% e COMPRAR.",
   "fontes": "Especialista Vitrine (Comitê 26/12/2026) com FNET 1416638; FNET 1390466; FNET 1377511; FNET 1409992; FNET 1403623; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Desconto real, mas parcelas de R$ 300 mi (~19,5% do PL) e distribuição acima do gerado: 3% até o guidance (a base tem 4 e COMPRAR; divergência do especialista que eu acolho)."
   }
  },
  "RBVA11": {
   "nome": "Rio Bravo Renda Varejo",
   "setor": "Renda Urbana",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 7.77,
   "precoData": "2026-12-23",
   "vp": 10.59,
   "rec": 0.066,
   "naoRec": 0.024,
   "pago": 0.09,
   "vacancia": 9.0,
   "wault": 6.2,
   "liquidezMi": 2.4,
   "ke": 0.14,
   "g": 0.02,
   "cri": "CRIs 11,32% do PL (IPCA+4,5% a +8,2%, sem default; LTV/indexador por CRI NAO CONFIRMADO); risco real é Cogna 27,3% + Caixa 18,5% + 33,9% da receita vencendo em 2029 (não 'agências Santander', que são 3,1%); venda de R$ 88,7 mi NAO concluída; vacância física 9,0%",
   "cerrado11": "11111101011",
   "pvpReal": 0.73,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR RBVA11 PORQUE paga R$ 0,09 e gera ~R$ 0,066 (cobertura de 73%), o resultado acumulado do semestre está negativo e a distribuição se apoia em multa rescisória e venda de imóvel, o que torna provável um guidance menor no 1S27 (meados de jan/27). Concentração: Cogna 27,3%, Caixa 18,5% e 33,9% da receita vencendo em 2029. Não é Quarentena: CRIs de 11% do PL sem default e imóvel barato (cap implícito ~10,9%). Preço até onde vale comprar: R$ 7,00. Gatilho: venda de R$ 88,7 mi concluída com lucro + guidance ≥ 0,075 → 2-3%.",
   "fontes": "Especialista Esquina (Comitê 26/12/2026) com FNET 1414814; FNET 1413162; FNET 1406802; FNET 1416818; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 1,
    "risco": "alto",
    "racional": "Cobertura de 73%, vacância de 9% e dividendo apoiado em venda/multa, mas sem recuperação judicial, default ou alavancagem relevante: peso mínimo, não Quarentena. Candidato a Perda de Fundamento se recorrente < 0,060, vacância > 12% ou atraso de GPA/Cogna."
   }
  },
  "ALZR11": {
   "nome": "Alianza Trust Renda Imobiliária",
   "setor": "Renda Urbana",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 9.85,
   "precoData": "2026-12-23",
   "vp": 10.54,
   "rec": 0.082,
   "naoRec": 0.003,
   "pago": 0.085,
   "vacancia": 0.0,
   "wault": 9.3,
   "liquidezMi": 3.1,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Passivo/ativo 18%; caixa 22% do PL; CRI da FEMSA quitado em 16/12/2026; venda FEMSA R$ 140 mi concluída (lucro ~R$ 0,105/cota em dez, não recorrente); rec 0,082 = média jul-nov/26 (novembro isolado 0,068 por reclassificação contábil, FNET 1416339); % por locatário consolidado NAO CONFIRMADO",
   "cerrado11": "11111101111",
   "pvpReal": 0.93,
   "trava": false,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR ALZR11 PORQUE gera ~R$ 0,082/cota de recorrente na média jul-nov (cobertura ~97%; os 80% de novembro foram ajuste contábil de um mês), tem 94% de contratos atípicos IPCA, WALE de 9,3 anos, vacância ~0, 22% do PL em caixa e provou o valor do imóvel (FEMSA vendida 12% acima do laudo; lucro de ~R$ 0,105/cota em dezembro, não recorrente). Preço até onde vale comprar: R$ 10,30. Gatilho: guidance 1S27 ≥ 0,082 e Carandá fechada → sobe a 5-6%.",
   "fontes": "Especialista Esquina (Comitê 26/12/2026) com FNET 1416339; FNET 1419963; FNET 1414672; FNET 1411076; FNET 1362927; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 4,
    "risco": "temporario",
    "racional": "Qualidade e cobertura da média semestral boas, mas rec 0,082 é média calculada (não publicada), a 9ª emissão fracassou e a taxa é 1,0%: 4%. Divirjo do especialista (5%): reservo o 5% para o guidance de janeiro."
   }
  },
  "KNRI11": {
   "nome": "Kinea Renda Imobiliária",
   "setor": "Híbrido",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 157.96,
   "precoData": "2026-12-23",
   "vp": 163.67,
   "rec": 0.905,
   "naoRec": 0.195,
   "pago": 1.1,
   "vacancia": 1.73,
   "wault": null,
   "liquidezMi": 7.15,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Passivo R$ 433 mi = 8,6% do ativo: CRI Cabreúva R$ 265,7 mi (IPCA+7,25%, mar/2036) + financiamento Bradesco R$ 195,3 mi (TR+9,50%); ativo com R$ 392,4 mi em CRI (lastro das séries VERT NAO CONFIRMADO); rec 0,905 = resultado de nov 0,94 menos R$ 0,03 de lucro de venda (cálculo do especialista); naoRec = 0,035 de venda + 0,16 de reserva usada; inquilino/valor do Biosquare NAO CONFIRMADOS",
   "cerrado11": "11111110101",
   "pvpReal": 0.965,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR KNRI11 PORQUE a cobertura recorrente é de ~82% (0,905 sem lucro de venda contra 1,10 pago, cobrindo a diferença com venda realizada e reserva) e o preço de 0,965 do VP, depois de +8,1% em 3 pregões, não dá margem. É núcleo de qualidade (vacância física 1,73%, passivo de 8,6% do ativo, IPCA em 80% dos contratos). Preço até onde vale comprar: R$ 150,60 (P/VP 0,92). Gatilho: aluguel do Biosquare no gerencial com resultado ≥ 1,05, ou P/VP ≤ 0,92 → 8% e COMPRAR.",
   "fontes": "Especialista Mosaico (Comitê 26/12/2026) com FNET 1399896; FNET 1410964; FNET 1382704; FNET 1418106; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 6,
    "risco": "temporario",
    "racional": "Núcleo de segurança, mas distribuição acima do recorrente e preço a 96,5% do VP: 6% até o pago convergir; cai a 4% se a distribuição ficar < 1,00 sem data do Biosquare."
   }
  },
  "JSRE11": {
   "nome": "JS Real Estate Multigestão",
   "setor": "Lajes Corporativas",
   "tipo": "Tijolo",
   "indexador": "-",
   "preco": 59.27,
   "precoData": "2026-12-23",
   "vp": 101.45,
   "rec": 0.53,
   "naoRec": -0.03,
   "pago": 0.5,
   "vacancia": 2.9,
   "wault": 3.9,
   "liquidezMi": 3.7,
   "ke": 0.14,
   "g": 0.02,
   "cri": "Sem dívida direta; exposição indireta via JSRI (80% de cota sênior à frente; R$ 312 mi a pagar em jan/27; renda da subordinada deve cair de ~0,13 para ~0,06 até jun/27); rec 0,53 em nov/26 (0,44 sem a subordinada); vacância 2,9% física / 9,9% financeira consolidada; maior inquilino NAO CONFIRMADO",
   "cerrado11": "11111110111",
   "pvpReal": 0.58,
   "trava": false,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR JSRE11 PORQUE a bolsa paga ~R$ 8.600/m² pela carteira própria AAA/AA contra R$ 19.655/m² que o HGRE11 pagou na vizinha Rochaverá Torre D (21/12/2026), sem dívida direta, renda coberta (0,53 contra 0,50; reserva R$ 0,76) e revisionais fortes (+17% e +76% no Ed. Paulista). Preço até onde vale comprar: R$ 66,00 (P/VP 0,65). Gatilho: jan/27 (pagamento de R$ 312 mi do JSRI, revisionais, laudo até 31/01) pode mudar o peso.",
   "fontes": "Especialista Mirante (Comitê 26/12/2026) com FNET 1418062; FNET 1413619; FNET 1245997; FNET 1418106; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 4,
    "risco": "temporario",
    "racional": "Desconto enorme e sem dívida, mas parte do recorrente vem da cota subordinada do JSRI (sem ela, 0,44 = 88%) e o laudo de lajes pode estar otimista: 4%."
   }
  },
  "HGCR11": {
   "nome": "Pátria Recebíveis Imobiliários",
   "setor": "Papel (CRI)",
   "tipo": "Papel",
   "indexador": "IPCA",
   "preco": 88.87,
   "precoData": "2026-12-23",
   "vp": 98.74,
   "rec": 0.96,
   "naoRec": 0.04,
   "pago": 1.0,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 3.1,
   "ke": 0.14,
   "g": 0.02,
   "cri": "IPCA 82% (IPCA+9,4%) / CDI 16% (CDI+2,8%) / pré 2% / IGP-M 0,2% (relatório nov/26); LTV médio 46%; watchlist vazia; concentração: Almeida Jr. 10,4%, Mega Moda 6,6% (assembleia de 17/11 com 9 matérias, conteúdo NAO CONFIRMADO); Sforza (5,6% do PL) e EBM Vinhas marcados com perda; receita extraordinária de R$ 14,8 mi em 12 meses e performance de 20% acima de 110% do CDI",
   "cerrado11": "11111111110",
   "pvpReal": 0.9,
   "trava": false,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR HGCR11 PORQUE negocia a 0,90 do VP, rende 13,5% isento, tem 82% da carteira em IPCA (a maior colheita na queda dos juros reais; 16% CDI, 2% pré), LTV médio de 46%, watchlist vazia e R$ 1,70/cota de colchão que cobre o IPCA fraco de dez/jan. Em parcelas. Preço até onde vale comprar: R$ 93,80 (limite duro da trava: VP R$ 98,74). Gatilho de juros: o corte da Selic valoriza o IPCA longo (spread médio de 0,9% a.a. sobre o título público).",
   "fontes": "Especialista Lastro (Comitê 26/12/2026) com FNET 1407802; FNET 1413833; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 5,
    "risco": "temporario",
    "racional": "P/VP 0,90, cobertura de 96% (12 meses 100,1%, mas 91,9% sem a receita extraordinária de R$ 14,8 mi) e colchão de R$ 1,70/cota: 5%. Sobe a 6-7% com recorrente ≥ 100% por 3 meses; reduz se operação em watchlist passar de 1% do PL. Mantenho o critério 12 do Cerrado em 0 (LTV médio de 46% > 20%), diferente do que o especialista deixou aberto."
   }
  },
  "AFHI11": {
   "nome": "AF Invest CRI Recebíveis",
   "setor": "Papel (CRI)",
   "tipo": "Papel",
   "indexador": "IPCA",
   "preco": 93.49,
   "precoData": "2026-12-23",
   "vp": 96.49,
   "rec": 0.79,
   "naoRec": 0.18,
   "pago": 0.97,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 1.0,
   "ke": 0.14,
   "g": 0.02,
   "cri": "IPCA 72,88% / CDI 26,11% / pré 1,01% da carteira de CRI (relatório de out/26); caixa e compromissadas 7,81% do PL; GARE/Atacadão ~5,3%; carteira adimplente em out; relatório gerencial de nov e LTV médio NAO CONFIRMADOS",
   "cerrado11": "10011111010",
   "pvpReal": 0.97,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR AFHI11 PORQUE o resultado de out foi R$ 0,79 para R$ 0,97 distribuído (cobertura de 81%), a reserva é de R$ 0,21 (mais R$ 0,25 de correção a distribuir), 10,2% do PL está em caixa e a liquidez é R$ 1 mi/dia. A favor: carteira adimplente, 72,9% IPCA / 26,1% CDI, VP subindo. Liberado no bloco de Papel (P/VP 0,97 ≤ 1,00) com peso calibrado, sem zerar. Preço até onde vale comprar: R$ 91,67. Gatilho: relatório de nov com cobertura ≥ 95% e reserva ≥ R$ 0,15 → 3-4% e COMPRAR.",
   "fontes": "Especialista Lastro (Comitê 26/12/2026) com FNET 1393357; FNET 1409047; FNET 1409581; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 2,
    "risco": "temporario",
    "racional": "Cobertura de 81% e reserva curta reduzem o peso, não bloqueiam: 2%. Janela fraca de IPCA em dez/jan pode forçar corte do dividendo."
   }
  },
  "KNSC11": {
   "nome": "Kinea Securities",
   "setor": "Papel (CRI)",
   "tipo": "Papel",
   "indexador": "Misto",
   "preco": 8.43,
   "precoData": "2026-12-23",
   "vp": 8.873,
   "rec": 0.087,
   "naoRec": -0.007,
   "pago": 0.08,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 8.8,
   "ke": 0.14,
   "g": 0.02,
   "cri": "CRI IPCA 57,8% do PL (IPCA+9,87% MTM, prazo médio 8,0 anos), CRI CDI 33,6% (CDI+2,95%, 2,7 anos), LCI 1,6%, caixa 7,0%; Creditas 8,4%; aplicações de R$ 96 mi (R$ 76 mi em seniores do FII Pulverizado DI+; R$ 20 mi no CRI OPQ a CDI+4%); LTV e watchlist NAO CONFIRMADOS",
   "cerrado11": "11111111110",
   "pvpReal": 0.95,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR KNSC11 PORQUE paga 90% do DI (o único abaixo do CDI líquido), tem reserva de R$ 0,05 e a base de IPCA de dez cai; o desconto (P/VP 0,95) é estreito. Não é bloqueio: gestora de primeira linha, liquidez de R$ 8,8 mi/dia, cobertura de 109% no mês e 98,2% em 12 meses; carteira 57,8% CRI IPCA (IPCA+9,87%) e 33,6% CRI CDI (CDI+2,95%). Preço até onde vale comprar: R$ 8,16. Gatilho: P/VP ≤ 0,92, ou R$ 0,08 mantido com reserva ≥ R$ 0,10 em jan/27 → 4% e COMPRAR.",
   "fontes": "Especialista Lastro (Comitê 26/12/2026) com FNET 1407678; FNET 1410951; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Qualidade alta, mas desconto pequeno e crédito estruturado/cotas seniores de FII DI+: 3% (a base tem 4 e COMPRAR; acolho o especialista)."
   }
  },
  "KNCR11": {
   "nome": "Kinea Rendimentos Imobiliários",
   "setor": "Papel (CRI)",
   "tipo": "Papel",
   "indexador": "CDI",
   "preco": 104.1,
   "precoData": "2026-12-23",
   "vp": 102.4,
   "rec": 0.95,
   "naoRec": 0.05,
   "pago": 1.0,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 28.7,
   "ke": 0.14,
   "g": 0.02,
   "cri": "CRI 77,2% do PL (CDI+2,03% MTM) + 14,5% em cotas de FII; CDI ~93% do PL; Brookfield ~18,7%; 105 papéis, maior 3,3%; sem eventos negativos de crédito (gestor); LTV NAO CONFIRMADO",
   "cerrado11": "11111111110",
   "pvpReal": 1.017,
   "trava": true,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR KNCR11 PORQUE o P/VP é 1,017 (preço R$ 104,10 contra VP de R$ 102,40 em 30/11): trava automática de Papel, não se paga ágio. Destravado seria carteira diversificada (105 papéis, maior 3,3%, sem eventos negativos de crédito), mas ~99% do PL em CDI com a Selic a cair no 2S27: cada ponto de corte tira cerca de R$ 0,08-0,09/mês, e o resultado por cota caiu de 1,34 para 0,95 em 11 meses. Preço até onde vale comprar: R$ 102,40 (VP), destrava com teto de 4%.",
   "fontes": "Especialista Lastro (Comitê 26/12/2026) com FNET 1407672; FNET 1410966; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 0,
    "risco": "baixo",
    "racional": "Trava automática (P/VP > 1,00): teto 0% agora; 4% quando o preço cair ao VP. A base dizia CRI de ~91,7% do PL: o certo é 77,2% (14,5% em cotas de FII)."
   }
  },
  "CDII11": {
   "nome": "Sparta Infra CDI",
   "setor": "FI-Infra",
   "tipo": "Papel",
   "indexador": "CDI",
   "preco": 90.53,
   "precoData": "2026-12-23",
   "vp": 97.42,
   "rec": 1.0,
   "naoRec": 0.0,
   "pago": 1.0,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 9.4,
   "ke": 0.14,
   "g": 0.02,
   "cri": "100% CDI econômico (debêntures IPCA+ com hedge total); crédito ≈ 102,2% do PL (compromissadas reversas); AAA 56,5% do PL; exposição Braskem ~0,2% do PL (confirmada); distribuição = piso de R$ 1,00 até o fim de 2026, guidance 1S27 NAO CONFIRMADO; FI-Infra fora do FundosNet: fonte é o relatório da gestora (nov/26); VP de dezembro NAO CONFIRMADO",
   "cerrado11": "01111111111",
   "pvpReal": 0.929,
   "trava": false,
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR CDII11 PORQUE negocia a 0,929 do VP sobre carteira com ≥ 56% em AAA e hedge total de juros (100% CDI econômico; CDI+1,5%, duration de crédito 5,4 anos), com piso de R$ 1,00/mês (13,3% isento, ≈ 113% da Selic) e spread no maior nível desde 2023 por resgates dos fundos abertos, que o listado não sofre. Preço até onde vale comprar: R$ 92,50 (limite duro: VP R$ 97,42). Gatilho: em duas parcelas; segunda com P/VP ≤ 0,90 (R$ 87,68) ou guidance 1S27 ≥ R$ 1,00. A renda cai com a Selic, mas o fechamento de 0,5 p.p. de spread vale ~+2,7% na cota.",
   "fontes": "Especialista Ponte (Comitê 26/12/2026): relatório Sparta nov/26 (sparta.com.br/uploads/CDII11_RelatorioMensal_2026_11.pdf), Lei 15.588 (Planalto), Money Times 01/12/2026; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 3,
    "risco": "temporario",
    "racional": "Maior, mais líquido e mais AAA dos FI-Infra, mas retorno 12m de +7,11% contra CDI de 14,15% e crédito estressado (CEEE G 0,9%, CSN Mineração 0,6%, Braskem ~0,2%; CSN rebaixada pela Fitch a CCC em 22/12, fonte secundária): 3% em duas parcelas, volta a 2% com guidance < 0,90 ou RJ do grupo CSN. Ressalva minha: a cota rendeu metade do CDI em 12 meses; a tese depende do spread fechar."
   }
  },
  "JURO11": {
   "nome": "Sparta Infra IPCA",
   "setor": "FI-Infra",
   "tipo": "Papel",
   "indexador": "IPCA",
   "preco": 93.3,
   "precoData": "2026-12-23",
   "vp": 100.1,
   "rec": null,
   "naoRec": -0.75,
   "pago": 0.0,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 5.5,
   "ke": 0.14,
   "g": 0.02,
   "cri": "IPCA (meta IMA-B 5 + 2%), carrego IPCA+9,3%, duration 3,0 anos; crédito ≈ 106,8% do PL (compromissadas reversas); estressado: CEEE G 1,7%, CSN Mineração 0,3%, Braskem 0,7%, Aegea 1,5%, fibra 1,3%, Enel SP 1,8%; spread ≥ 4% = 7,5% do PL; 5 anos completos em 08/12/2026 (critério 1 do Cerrado = 1); pago de nov = R$ 0,00 (rec null: mantém a base, 12m = R$ 8,50); dados de Braskem/CSN só de imprensa",
   "cerrado11": "11111111111",
   "pvpReal": 0.932,
   "trava": false,
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR JURO11 PORQUE a política só distribui com a cota patrimonial acima de R$ 100 (fechou nov em R$ 100,10 e a referência de nov pagou R$ 0,00): é regra do regulamento, não falta de caixa. Carrego IPCA+9,3% (≈ 8,3% isento), duration 3,0 anos, retorno 12m +7,07%, P/VP 0,932; mas 7,5% do PL em crédito com spread ≥ 4% e a casa já trava juro real no Tesouro IPCA+ 2032. Preço até onde vale comprar: R$ 95,10. Gatilho: duas distribuições seguidas ≥ R$ 0,75 com cota patrimonial ≥ R$ 100 e P/VP ≤ 0,95 → COMPRAR até 2%. Ganha mais que os outros quando a NTN-B 2030 for abaixo de 7%.",
   "fontes": "Especialista Ponte (Comitê 26/12/2026): relatório Sparta nov/26 (sparta.com.br/uploads/JURO11_RelatorioMensal_2026_11.pdf), Tesouro Transparente 23/12/2026; preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 1,
    "risco": "temporario",
    "racional": "Risco de renda (distribuição condicionada ao VP), não de solvência: 1%. Corrijo o risco de alto para temporário, conforme o especialista."
   }
  },
  "IFRI11": {
   "nome": "Itaú FIC FI-Infra CDI (monitoramento)",
   "setor": "FI-Infra",
   "tipo": "Papel",
   "indexador": "CDI",
   "preco": 85.5,
   "precoData": "2026-12-23",
   "vp": 92.4,
   "rec": 1.0,
   "naoRec": 0.0,
   "pago": 1.0,
   "vacancia": 0.0,
   "wault": null,
   "liquidezMi": 3.9,
   "ke": 0.14,
   "g": 0.02,
   "cri": "CDI econômico (hedge); MtM CDI+1,98%, duration de crédito 5,25 anos; crédito 95,37% do PL; CEEE G ~1% (CCC+); FIDC Pirineus subordinado ~3% do PL; exposição por emissor e motivo da queda de 4,6% em dezembro NAO CONFIRMADOS; VP de dezembro NAO CONFIRMADO",
   "cerrado11": "01111111111",
   "pvpReal": 0.925,
   "trava": false,
   "recomendacao": "RADAR",
   "porque": "AGUARDAR IFRI11 PORQUE cumpre a condição de entrada (P/VP 0,925), mas o VP caiu 12,0% em 12 meses (R$ 105,06 → R$ 92,40: distribuiu R$ 14,52 e rendeu só +1,46%), AAA ≈ 20%, FIDC subordinado e Águas do Rio com rating negativo; o CDII11 faz o mesmo papel com mais qualidade e liquidez. Preço até onde vale comprar: R$ 81,30 (0,88 do VP). Gatilho: três meses com retorno da cota patrimonial ≥ CDI e P/VP ≤ 0,88 → entra com até 1%; VP < R$ 90 ou evento de crédito > 1% do PL → fica fora.",
   "fontes": "Especialista Ponte (Comitê 26/12/2026): carta do gestor Itaú nov/26 (assetfront.arquivosparceiros.cloud.itau.com.br/FND/IFRI11-carta-mensal.pdf); preço: fechamento 23/12/2026",
   "consenso": {
    "tetoExposicaoPct": 1,
    "risco": "temporario",
    "racional": "Só monitorado; se o gatilho vier, 1% (a base tinha 2)."
   }
  }
 }
}
```

## FIM DO PARECER
