# 06 - Advogado do Diabo: revisão da v3 do Cupom (Renda Fixa pelo ciclo)
Data: 29/12/2026 · contraponto construtivo (não bloqueia) · base: `pareceres/renda_fixa/cupom_v3.md`, `ORDEM_v3.md`, `advogado_v2.md`, `01_POLICY.md` seção 3.
Nada aqui muda meta (15%, banda 10-20%), política, `premissas.json` nem regra de venda. Nenhuma ordem de compra ou venda: quem decide é o dono. Firecrawl não usado.

## VEREDITO: APLICAR COM AJUSTES (nada vai ao motor hoje; o Cupom já disse "sem mudança no motor")
- **O que está bem feito:** as 4 linhas fixas por compra (ponto do ciclo, por quê, o que muda a ideia, o que acontece se errarmos), a honestidade sobre o que não foi confirmado, a seção E (acha os 3 pontos em que a política trava a estratégia) e a transparência de que o corte do IPCA+ é proposta. **Os números oficiais conferem** (tabela da seção 1).
- **O que precisa de ajuste antes de a v3 virar regra do Comitê mensal:** (a) a premissa central "juro cai → longo sobe de preço" **não se sustenta na base oficial** (seção 2); (b) o "se errarmos" do 2050 está subestimado (seção 3); (c) a régua do ciclo não tem limites escritos e, pela própria tabela do Cupom, caixa 3 contra caixa 2 está quase empatada (seção 4); (d) o gatilho "Copom altista" não muda nada como está escrito (seção 5); (e) a seção D se contradiz com a C.3 e usa datas de compra que a base não confirma (seção 6); (f) o teste do CDB 150% usou o melhor ponto de partida (seção 7).
- **O motor não deve receber nada** de v3 até o dono decidir os itens da seção 10 e mudar a política.

## 1. O que conferi na fonte e bate (python, hoje, 29/12/2026)
| Dado do Cupom | Minha conferência | Resultado |
|---|---|---|
| IPCA+ 2032 7,36 / 2040 7,26 / 2050 7,21 / 2029 6,89; pré 2029 13,43 / 2032 13,85; Selic 2031 +0,11 (base 28/12, taxa de compra) | `PrecoTaxaTesouroDireto.csv` baixado hoje (Tesouro Transparente); venda = compra + 0,12 em todos | **bate** |
| Selic 13,75% desde 17/09/2026; 15,00% em 19/06/2025; cortes de 0,25 em 19/03, 30/04, 18/06, 06/08, 17/09/2026 | BCB SGS 432 | **bate** |
| CDI 13,65% (24 e 28/12) | SGS 4389 | **bate** |
| Focus 24/12: Selic 2027 12,75 / 2028 11,00 / 2029 10,50 (2030-31: 10,00); IPCA 2027 5,3818 / 2028 4,0952 / 2029 4,00 | Olinda `ExpectativasMercadoAnuais` | **bate** |
| IPCA 12m 4,82% (nov); DBGG 83,28% (out) | SGS 13522 e 13762 | **bate** |
| Durações 5,24 / 12,70 / 22,04; +1 ponto: -5,1% / -11,9% / -19,7%; -1 ponto: +5,4% / +13,6% / +24,8% | refeito: prazo/(1+taxa) e preço exato | **bate** |
| Inflação implícita 6,1% (13,43 contra 6,89); pré 2029 paga 0,22 a menos que o CDI | refeito: 6,12% e -0,22 | **bate** |
| Empate do CDB: 12,2% nominal; 150% × 8,1% = 12,2% | refeito: 12,19% | **bate** |
| IPCA+ 2035: 3,51% (06/08/2020) → 6,14% (04/08/2022); 6,25% (19/09/2024); 6,63% (12/12/2024); 7,87% (30/01/2025); 8,22% (30/07/2026) | base oficial (taxa de compra) | **bate** |
| Prova do CDB: 150% do CDI por 5 anos de 06/08/2020 = 15,16% bruto; 100% = 9,87% | CDI SGS 12 refeito: 15,15% e 9,86% | **bate** |
| LCI/LCA: isentos se emitidos até 31/12/2026, 5% de IR depois (Lei 15.588) | só imprensa (Genial, Canal Rural, SeuDinheiro, Space Money), **não li o Planalto**; a imprensa também diz que a lei não trata de renovação automática | **coerente com o Cupom, fonte não oficial** |
| FGC R$ 250 mil por CPF por instituição; teto de R$ 1 milhão em 4 anos | busca (XP, Suno, Quero Bolsa), **não li o FGC**; prazo de pagamento **também não achei** | **coerente, fonte não oficial** |
| Basileia 8% + 2,5% = 10,5% | conhecimento meu da Res. CMN 4.958; **não reconferi na norma** | **não confirmado** |

**Erros pequenos que não mudam a conta:** (i) o "juro real do CDI ~8,1%" é subtração simples; a conta correta é **7,7% a 7,8%** (13,65% contra IPCA 12m de 5,38% a 5,52%; a memória `conhecimento/renda-fixa.md` já diz 7,80%); (ii) "~R$ 195 por R$ 1.000" para -19,7% deveria ser **R$ 197**; (iii) "duração do bloco ~8": a conta é **6,97** (2032 R$ 735,34 × 5,24 e 2040 R$ 221,45 × 12,70); (iv) o empate de CDB com Tesouro Selic usa custódia de 0,20%, mas o próprio Cupom diz que o Selic é isento até R$ 10 mil e o dono tem bem menos que isso: o empate real é ~101,5% do CDI, não 100%.

## 2. A premissa central não se sustenta: corte de Selic não derrubou a taxa real longa (o ponto mais importante)
A tabela B (caixa 3) diz: "Se a Selic cair, o longo ganha marcação". Testei nos 4 ciclos de corte da base oficial (IPCA+ 2035, taxa de compra; Selic SGS 432):
| Ciclo de corte | Selic | IPCA+ 2035 do início ao fim | Pico no período | O longo ganhou marcação? |
|---|---|---|---|---|
| 10/2016 a 03/2018 | 14,25 → 6,75 | 5,61 → 5,18 (-43 pb) | 6,32 (02/12/2016) | sim |
| 07/2019 a 08/2020 | 6,50 → 2,25 | 3,60 → 3,38 (-22 pb) | 4,83 (24/03/2020) | sim, mas com um susto no meio |
| 08/2023 a 05/2024 | 13,75 → 10,75 | 5,16 → 6,20 (**+104 pb**) | 6,23 (07/05/2024) | **não: perdeu** |
| 03/2026 a 09/2026 (o de hoje) | 15,00 → 14,00 | 7,38 → 7,60 (**+22 pb**), com **pico de 8,22% em 30/07/2026** | 8,22 | **não: perdeu** |
- **Leitura:** nos dois ciclos mais recentes a Selic caiu e a taxa real longa **subiu**. Quem comprou o mais volátil no começo do corte teve marcação negativa. O que move a taxa real longa é prêmio fiscal e política (a memória do Cupom registra IPCA+ 2035 de 7,55% para 6,86% em 3 semanas no 1º turno, 05/10/2026; DBGG subindo de 82,39% em ago para 83,28% em out), não a Selic.
- **Consequência:** a escolha do 2050 em caixa 3 fica de pé **só pelo carrego** (7,21% real travado, acima do 7,0% que a política chama de "prêmio alto"), **não pela expectativa de ganho de marcação**. A tabela B e a recomendação do 2050 precisam dizer isso. A régua da seção A tem a linha "Prêmio fiscal/câmbio" mas sem peso: no ciclo de hoje ela é o sinal que mais explicou a taxa longa.
- **Ajuste pedido:** reescrever a coluna "por quê" da caixa 3 (tirar "ganha marcação"; pôr "trava 7,2% real; marcação pode ir para os dois lados, e nos 2 últimos cortes foi contra") e acrescentar na regra A.4 a linha **"nos 2 últimos ciclos de corte a taxa longa subiu"** como contra-evidência obrigatória.

## 3. O "se errarmos" do 2050 está subestimado
- Cupom: -19,7% por +1 ponto (**ao preço de compra**). Quem precisar vender vende pela taxa de **venda** (+12 pb): +1 ponto sobre a taxa de compra vira **-21,8%** (**R$ 218 por R$ 1.000**). Só de comprar e olhar a venda no mesmo dia, o 2050 já mostra **-2,6%** (o 2040 -1,5%, o 2032 -0,6%). Contas refeitas por mim, prazos 5,63 / 13,63 / 23,63 anos.
- No cenário que a própria v3 aponta como risco (Copom volta a subir, IPCA esperado sobe), o 2050 abre +100 pb com facilidade (em 2026 o 2035 foi de 7,28% em 17/04 a 8,22% em 30/07, **+94 pb em 3,5 meses**, com a Selic caindo).
- **Duração do bloco:** hoje 6,97. Com um lote de R$ 250 só no 2050 (a hipótese de aporte do v2) vai a **10,1**; dois lotes **12,1**; o **terceiro** lote leva a **13,6, acima do teto de 13** da faixa 7,0-7,99 (v2). Na prática a regra "sempre o mais volátil" bate no próprio freio no 3º mês e o aporte seguinte teria de ir ao 2032. O v3 diz que o teto "continua como freio" sem mostrar que ele passa a valer em 3 meses. **Ajuste:** mostrar essa sequência (2050, 2050, 2032...) para o dono ver o que a regra faz de verdade.
- O risco é suportável (perda de marcação não força venda, horizonte 20+ anos); o ponto é **dizer o número certo** ao dono antes de ele escolher.

## 4. A régua do ciclo (seção A): sem limites escritos, e hoje está quase empatada
- A tabela tem 5 sinais, nenhum com limite e nenhum com peso ("placar"). Pelo próprio quadro do Cupom: **dois sinais apontam queda** (Selic caiu 125 pb em 12 meses; Focus -100 pb em 2027) e **dois apontam alta** (Copom com assimetria altista; IPCA esperado de 2027 subindo 19 pb em 4 semanas), mais um neutro (fiscal). Isso é caixa 3 **ou** caixa 2. A confiança "média" é generosa: eu diria **baixa a média**.
- **Risco real:** como a escolha do título (e a faixa do piso da seção D) depende só de dizer "caixa 3" ou "caixa 2", sem limite escrito a escolha pode ser feita depois do fato. Isso é a "guilhotina ao contrário": uma trava que ninguém consegue auditar.
- **Ajuste pedido (não é trava, é registro prévio):** escrever hoje, antes de o Copom de 26-27/01/2027, o que muda de caixa. Exemplo para o Cupom calibrar: "Copom sobe a Selic ou muda o balanço para altista **e** Focus IPCA 2027 acima de 5,5% → caixa 2"; "dois cortes seguidos + Focus Selic de 2027 menor que 12,50% → confirma caixa 3". O Comitê muda a caixa uma vez por mês, com a frase do porquê.

## 5. O gatilho "Copom altista" não faz o que o texto diz
- Recomendação do v3: "Copom de 26-27/01/2027 com tom de alta → passa para a caixa 2 e só compra a 7,0%+ em fatias". Mas a seção D põe o piso da caixa 2 em **7,0% inteiro** e hoje a taxa é 7,21-7,26%: **nada muda na quantidade comprada**. E a tabela B diz que a caixa 2 quer o título **menos volátil**, só que a política (5%/6,5%) veda pós em volume, então o "menos volátil permitido" é o **IPCA+ 2032** (que paga **15 pb a mais** que o 2050).
- **Ajuste:** o gatilho deve dizer "passa a comprar o 2032 (e o 2040 se o aporte exceder o teto de duração), não o 2050", em vez de falar em piso. Também **tirar o gatilho "taxa do 2040 ≥ 8,10% → 100% ao 2050"**: como a caixa 3 já escolhe o 2050 para tudo, ele não muda nada (resto do v2).

## 6. Seção D (piso do IPCA+): contradição interna e datas que a base não confirma
- **Contradição:** a D diz "esperar no pós não custa nada hoje" porque o juro real do CDI (7,7-7,8%) é maior que o IPCA+ de 7,36%. Isso vale **só para os próximos 12 meses com a Selic parada**. A própria C.3 mostra que o CDB a 100% só empata com o IPCA+ 2032 se o CDI médio do prazo for **12,2%**; o Focus pede Selic de 10,0-10,5% em 2029-31. Pela trajetória do Focus, esperar **custa ~1 a 2 pontos nominais por ano** no prazo todo (o carrego do 1º ano paga, os seguintes não). **Ajuste:** trocar "não custa nada" por "não custa nada no 1º ano; custa se a Selic cair como o Focus espera".
- **Datas de compra (testei os pisos na base, taxa de compra do 2035, 2024-25):** piso 6,5% teria disparado em **17/10/2024 a 6,56%** (não 12/12/2024 a 6,63%); piso 7,0% em **29/11/2024 a 7,12%**; piso 7,5% em **19/12/2024 a 7,52%** (não "jan-mar/2025"). Os três pisos compram no **mesmo episódio**, com entrada 1 ponto diferente entre si e a **2 a 3 meses** um do outro, e todos bem antes do topo de 8,22% (30/07/2026). A conclusão "6,5% perdeu 120-160 pb" vale para os três.
- **Amostra:** é **um** episódio. Em 2020-22 nenhum piso de 6,5% ou mais disparou (máximo 6,42% em 14/12/2022). E em **02/2023** um piso de 6,5% teria comprado a 6,53% e dado marcação a favor (5,1% em ago/2023). Um piso de **7,5% não teria comprado IPCA+ de 23/02/2016 a 18/12/2024** (quase 9 anos; só houve taxa ≥ 7,5% em jan-fev/2016). Isso pode ser o desejado na caixa 1 (CDB de 150% no lugar), mas é custo que o dono deve ver escrito.
- **Dois níveis de julgamento:** o piso depende da caixa, e a caixa é a régua da seção 4. Um erro na caixa vira erro no piso. **Alternativa mais simples para o dono avaliar:** um piso único de **7,0%** para compra inteira de IPCA+ novo e **6,5% a 6,99% em metade** (o meio-termo da caixa 2), sem variar por caixa; a caixa 1 seria tratada só pela regra do CDB. O Cupom pode defender a versão com 3 faixas; é decisão do dono.
- O Cupom acerta em um ponto que quero registrar: a lógica de "esperar custa pouco" é boa para Selic **baixa** (ex.: Selic 2%), e a base mostra que **nunca houve Selic ≤ 8% com IPCA+ 2035 ≥ 6,5%** em 2016-2026 (0 dias; ≥ 6,0% só 1 dia, 25/09/2018). O conflito do E.3 é teórico até hoje. Confirmo.

## 7. CDB pós 140-150% (seção C): o teste foi o melhor caso, e a entrada da estratégia é relato
- **Regra "alta esperada + 24 meses":** os 24 meses vêm da alta de 2020-22, mas o Cupom mede 24 meses **do fundo** (06/08/2020 a 04/08/2022) e a regra soma 24 meses **ao início da alta**. A partir da 1ª alta (18/03/2021) até o topo foram ~16,5 meses; em 2024-25, 9 meses. A regra tem folga, mas **a frase precisa dizer a partir de quando** (do início da alta, como no exemplo do dono: 36 + 24 = 60 meses). Também é só mínimo: não diz quando um prazo maior piora.
- **A prova de 15,16%:** a conta confere, mas é **o melhor ponto de partida possível** (Selic 2,00%, antes da maior alta da base). Refiz com 6 datas (CDB a 150% do CDI contra IPCA+ 2035 da data + IPCA realizado 5 anos, só carrego, sem marcação, conta minha e aproximada, a mesma lógica do Cupom):
| Início | Selic | CDB 150% bruto a.a. | CDI 100% | IPCA+ travado (aprox.) | Melhor |
|---|---|---|---|---|---|
| 19/10/2016 | 14,25 | 9,3% | 6,1% | ~10,7% | IPCA+ |
| 21/03/2018 | 6,75 | 10,1% | 6,6% | ~11,4% | **IPCA+** |
| 01/08/2019 | 6,00 | 12,5% | 8,2% | ~9,7% | CDB 150% |
| 06/08/2020 | 2,00 | 15,2% | 9,9% | ~10,2% | CDB 150% |
| 18/03/2021 | 2,75 | 17,7% | 11,5% | ~9,8% | CDB 150% |
| 01/12/2021 | 7,75 | 19,9% | 12,9% | ~10,3% | CDB 150% |
- **O ponto delicado:** o exemplo do dono (Selic ~8%, alta "em 3 anos", CDB de 5 anos) é parecido com **21/03/2018** (Selic 6,75%; a alta só veio em 03/2021). Nessa data o CDB a 150% **perdeu** do IPCA+ travado em ~1,3 ponto por ano, porque o IPCA realizado (5,95%) veio acima do esperado. O pós **não protege contra inflação surpresa**; o IPCA+ sim. Não é argumento contra o dono, é a ressalva que ele precisa ver (a casa existe para proteger o poder de compra).
- **Entrada não confirmada:** "140-150% do CDI quando a Selic está baixa" é relato do dono, o Cupom não achou a oferta em fonte oficial, eu também não. A estratégia inteira depende desse número. **Peça ao dono um print/extrato de uma oferta real (BTG/AUVP, 2020-21 ou 2024)** antes de qualquer regra. Sem isso é hipótese, e deve ser escrita assim.
- **Check de banco (C.4):** a lista (Basileia com folga, liquidez, concentração de captação, prejuízo recorrente, rating) é boa. Falta um **piso de dinheiro por emissor** (o dono não quis o limite de 25% por banco; com ticket de poucas centenas de reais o FGC cobre tudo, mas **o risco que sobra é de prazo e de perder a taxa alta**, como o Cupom disse). Para um CDB de 5 anos "só no vencimento" o parecer deve dizer **"sim/não"** e **quanto do bloco de RF** ficará preso.
- **LCI/LCA:** comparar sempre líquido (concordo) e atenção à **renovação automática**, que a lei não trata (imprensa, não o texto oficial).

## 8. Seção E (limites da política): concordo com os 3 pontos e acrescento 4
Os 3 do Cupom confirmam: (1) finalidade (c) "pós anticíclico de prazo longo" não existe hoje; (2) o limite de ~5% do patrimônio é a trava numérica (hoje ~1/3 do bloco de RF, que tem meta de 15%); (3) o conflito "Selic baixa + IPCA+ ≥ 6,5%" é teórico (0 dias na base). Acrescento:
- **(4) Escada da política:** "Preferir o vértice com maior taxa real; empate → o mais longo". A decisão 1 do dono contradiz a primeira metade: hoje o 2032 paga 15 pb mais e não é escolhido. A frase precisa mudar (dono).
- **(5) Faixas da política (≥ 7,0%: "100% do aporte em IPCA+ longo") e a nova régua:** a política manda por **taxa**, a v3 manda por **ciclo**. Quem vale quando divergem? Escrever.
- **(6) Quem classifica a caixa:** o texto não diz se é o CEO, o Comitê, o Cupom ou o dono. A régua é novo "gate" que não está na política.
- **(7) "RF só Tesouro/AAA com FGC"** aparece em **CLAUDE.md** (item 4 da regra suprema) e na ORDEM. A leitura do Cupom (CDB de banco com FGC, mesmo sem AAA) **contraria a letra** e o CEO deve confirmar com o dono antes de qualquer oferta. Concordo com o Cupom em não decidir.
- **Limite do pós:** a sugestão do Cupom (% do bloco de RF, não do patrimônio) é razoável, mas o dono deve ver o efeito: "até metade do bloco" = **até 7,5% do patrimônio** com a meta de 15%. Que seja um número que o dono escolha, **não** o que sai da minha ou da dele.
- **Nada do E trava a Parte A de hoje:** confirmo.

## 9. Recomendação por ativo (nenhuma é ordem)
- **IPCA+ 2050: AGUARDAR O DONO DECIDIR ENTRE 2040 E 2050 PARA O PRÓXIMO LOTE.** Taxa de 7,21% é boa e a diferença de 5 pb é empate pela política, mas a escolha "mais volátil" se apoia numa premissa que os dois últimos ciclos desmentiram (seção 2) e numa caixa quase empatada (seção 4). **Meu voto, sem trava: 2040** (duração 12,7, -13,2% contra -21,8% se a taxa abrir 1 ponto, e o lote não bate no teto de duração em 3 meses). Se o dono quer a aposta, o 2050 é legítimo, **com o "se errarmos" de R$ 218 por R$ 1.000 na tela**.
- **IPCA+ 2040 (lote de 0,12, R$ 221,45): MANTER.** **IPCA+ 2032 (travado em 7,60%): MANTER**, e é o título que a v3 deixa sem aporte apesar de pagar 15 pb a mais; coerente com a decisão do dono, mas deve ficar escrito.
- **Prefixado: AGUARDAR.** Concordo com o Cupom (0,22 ponto abaixo do CDI de hoje; o prêmio só existe se o Focus acertar).
- **CDB pós 140-150%: AGUARDAR.** Concordo: hoje (Selic 13,75%) não entra; antes de qualquer regra falta a evidência da oferta e o check do banco.

## 10. O que levar ao dono (5 decisões, em linguagem simples)
1. **Qual vencimento no próximo lote de RF: 2040 ou 2050?** O Cupom manda 2050 (mais volátil, porque acha que o juro vai cair). Eu mostro que nos 2 últimos cortes de Selic o juro longo subiu. O 2050 pode perder R$ 218 por R$ 1.000 se a taxa abrir 1 ponto (e R$ 26 já no dia da compra se vender). **Recomendo o 2040**, mas o 2050 é escolha legítima do dono.
2. **Piso do IPCA+ (6,5 / 7,0 / 7,5):** sua palavra. Dados: em 2024-25 os três pisos compram em out-dez/2024, 1 ponto de taxa de diferença e 2 meses; um piso de 7,5% teria ficado **quase 9 anos sem comprar IPCA+** (fev/2016 a dez/2024). Minha sugestão: **7,0% para comprar inteiro, 6,5-6,99% pela metade**, igual para todos os ciclos, mais simples do que 3 faixas por caixa.
3. **"AAA" fica ou sai da regra de RF?** Hoje a regra escrita diz Tesouro/AAA com FGC; você aceitou CDB de banco com FGC (não necessariamente AAA). Precisa mudar a letra do CLAUDE.md e da política.
4. **Mostrar uma oferta real de CDB de 140-150% do CDI** (print do BTG/AUVP, qualquer data). Sem isso a estratégia do pós anticíclico é hipótese. Também: quanto do bloco de RF pode ficar preso num CDB de 5 anos (o Cupom sugere limite por bloco; "metade" = 7,5% do patrimônio).
5. **Mudar a política seção 3** se aprovar a estratégia: finalidade (c), limite do pós, frase "maior taxa real", quem classifica a caixa e que vale quando faixa e ciclo divergem (itens (4) a (7) da seção 8). Eu não mudo nada.

## O que NÃO foi confirmado por mim
Texto da Lei 15.588 no Planalto (só imprensa); página do FGC e prazo de pagamento do FGC; Basileia de 10,5% na Res. CMN 4.958; qualquer oferta de CDB a 140-150% do CDI; balanço ou rating de qualquer banco; DI da B3; mínimo de compra do 2040/2050 na tela do Tesouro; a data do Copom 26-27/01/2027 (usei a memória do Cupom e a série SGS 432 até 27/01); a comparação CDB × IPCA+ da seção 7 é aproximada (carrego, sem marcação, sem custódia).

```json
{
  "especialista": "06",
  "data": "2026-12-29",
  "revisa": "pareceres/renda_fixa/cupom_v3.md",
  "veredito": "APLICAR COM AJUSTES",
  "motor": "nada a gravar; depende de decisao do dono e mudanca do 01_POLICY",
  "ajustes": ["tirar 'longo ganha marcacao' da caixa 3 (2 ultimos cortes: 2035 subiu 104 pb e 22 pb)", "se errarmos do 2050: -21,8% pela taxa de venda, R$ 218 por R$ 1.000", "limites escritos da regua do ciclo antes do Copom 26-27/01/2027", "gatilho Copom altista = 2032, nao piso; tirar gatilho 8,10%", "secao D: esperar so custa zero no 1o ano; datas de compra 17/10, 29/11, 19/12/2024", "prova do CDB com 6 datas, nao 1", "duracao do bloco 6,97 e teto 13 no 3o lote"],
  "paraODono": ["2040 ou 2050 no proximo lote", "piso 6,5/7,0/7,5", "AAA fica ou sai", "print de oferta 140-150% do CDI e limite do pos", "mudanca da politica secao 3"],
  "recomendacoes": [
    {"ticker": "TD-IPCA2050", "recomendacao": "AGUARDAR", "risco": "medio", "tetoExposicaoPct": 10, "gatilho": "dono escolhe entre 2040 e 2050 vendo -21,8% (R$ 218 por R$ 1.000)"},
    {"ticker": "TD-IPCA2040", "recomendacao": "MANTER", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "voto do 06 para o proximo lote, se o dono concordar"},
    {"ticker": "TD-IPCA2032", "recomendacao": "MANTER", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "travado em 7,60%; vira o titulo da caixa 2"},
    {"ticker": "PREFIXADO", "recomendacao": "AGUARDAR", "risco": "medio", "tetoExposicaoPct": 0, "gatilho": "pre >= Selic + 1 ponto e implicita >= 6,5%"},
    {"ticker": "CDB-POS", "recomendacao": "AGUARDAR", "risco": "medio", "tetoExposicaoPct": 0, "gatilho": "oferta real comprovada, Selic <= 8%, check do banco e limite do pos definido pelo dono"}
  ]
}
```
## FIM DO PARECER
