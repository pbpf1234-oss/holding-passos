# Cupom (Tesouro e Renda Fixa) - v3: renda fixa pelo ciclo (decisões do dono, 29/12/2026 16h18)
Data: 29/12/2026 · responde a `ORDEM_v3.md` · lê `cupom_v2.md`, `advogado_v2.md`, `01_POLICY.md` seção 3.
Nada aqui muda meta (15%, banda 10-20%), política, `premissas.json` nem regra de venda. Nenhuma ordem de compra ou venda: quem decide é o dono. O corte do IPCA+ (item D) é **proposta**, não decisão.

## 0. Fontes e o que conferi hoje
- **Base oficial do Tesouro** (Tesouro Transparente, `PrecoTaxaTesouroDireto.csv`, baixada 29/12/2026; última data-base **28/12/2026**, taxa de compra da manhã): IPCA+ 2032 **7,36%** · 2040 **7,26%** · 2050 **7,21%** · 2029 6,89% · Prefixado 2029 **13,43%** · Prefixado 2032 13,85% · Tesouro Selic 2031 Selic + 0,11%.
- **Selic meta (BCB SGS 432):** 13,75% desde 17/09/2026. **CDI (SGS 4389):** 13,65% em 24/12/2026.
- **Focus (BCB Olinda, mediana, 24/12/2026):** Selic fim de 2027 **12,75%**, 2028 **11,00%**, 2029 **10,50%**; IPCA 2027 **5,38%** (era 5,19% em 26/11), 2028 4,10%, 2029 4,00%.
- **Histórico da Selic (SGS 432, 2016-2026) e das taxas do Tesouro (base oficial):** usados na seção 1 como prova do ciclo.
- **Ata do Copom 283 (09/12/2026)** e demais números de contexto: ver `conhecimento/renda-fixa.md` (já com fonte).
- **Não confirmado hoje:** página do FGC deu **404** (a leitura automática não funcionou); R$ 250 mil por CPF por instituição e R$ 1 milhão a cada 4 anos vêm de leitura anterior (Agência Brasil/CMN, abr/2026), **não reconferidos hoje**; o prazo de pagamento do FGC **não confirmado**. Ofertas de CDB no BTG/AUVP (exigem login). **Nenhuma oferta real de 140-150% do CDI foi vista em fonte oficial: a frase do dono ("aparecem quando a Selic está muito baixa") é relato dele, não conferido por mim.** Índice de Basileia mínimo: a busca confirmou 8% de PR + 2,5% de colchão de conservação na Res. CMN 4.958; **o total de 10,5% é minha soma, conferir na norma**.

## A. A regra reescrita (as 4 decisões do dono)
Em **toda compra de renda fixa** o parecer do mês traz 4 linhas fixas:
1. **Ponto do ciclo em que achamos que estamos** (uma das 4 caixas da seção B, escolhida pela régua abaixo).
2. **Por quê** (só fonte oficial: ata/comunicado do Copom, Focus/BCB, curva do Tesouro, IBGE/IPCA, BCB dívida/dólar).
3. **O que nos faria mudar de ideia** (gatilhos numéricos, com data da próxima checagem).
4. **O que acontece se errarmos**: perda de marcação (em R$ por +1 ponto de juro) e custo de oportunidade (quanto deixamos de ganhar no pós ou no IPCA+).

**Régua para dizer em que ponto estamos** (calibragem minha, não é dado oficial; roda 1x por mês no Comitê e é explicada em palavras, nunca vira trava):
| Sinal | Fonte | Hoje (29/12/2026) |
|---|---|---|
| Direção da Selic meta em 12 meses | SGS 432 | 15,00% (jun/2025) → 13,75%: caiu 125 pb em 12 meses, parada desde setembro |
| Focus: Selic de fim do próximo ano contra a meta | Olinda | 12,75% contra 13,75% = **-100 pb** (corte esperado, a partir do 2º semestre de 2027) |
| Tom do Copom | ata/comunicado | "restrição por mais tempo", balanço de riscos altista (ata 283) |
| Pressão de inflação | Focus IPCA do próximo ano e IPCA 12m (IBGE) | 5,38% (acima do teto de 4,5%) e **subindo** +19 pb em 4 semanas; IPCA 12m 4,82% |
| Prêmio fiscal/câmbio | dólar SGS 1, DBGG SGS 13762, leilões | dólar R$ 5,68; DBGG 83,28% (out) |

**Leitura de hoje: caixa 3 ("Selic alta, parada, corte esperado mas adiado")**, com **risco de a previsão errar para o lado da alta** (Copom altista + IPCA esperado subindo). Confiança: **média**. Não é probabilidade: é o placar dos sinais acima.

## B. Escolha do vencimento pelo ciclo (tabela para o dono)
Ideia do dono, em uma frase: **juro vai cair → pegue o título que mais sobe de preço (mais volátil: IPCA+ longo, prefixado médio); juro vai subir → pegue o que menos cai (menos volátil: Tesouro Selic, CDB pós-fixado, IPCA+ curto)**. Duração modificada de hoje (conta do Cupom, taxas de 28/12): Selic ~0 · IPCA+ 2029 2,7 · 2032 5,2 · 2040 12,7 · 2050 22,0. Cada +1 ponto no juro: Selic ~0%, 2032 -5,1%, 2040 -11,9%, 2050 -19,7%.

| Caixa do ciclo | O que o mercado/casa espera | Título | Mais ou menos volátil | Por quê |
|---|---|---|---|---|
| **1. Selic baixa, no fundo ou começando a subir** (ex.: ago/2020, 2,00%) | Alta de juros à frente | **CDB/Tesouro Selic pós-fixado, vencimento que passa da alta (seção C)**; IPCA+ só curto (2029/2032) se a taxa real estiver no piso | **menos volátil** | Pós sobe junto com a Selic; IPCA+ longo marca para baixo (IPCA+ 2035: 3,51% → 6,14% entre 06/08/2020 e 04/08/2022) |
| **2. Selic subindo** | Alta ainda em curso | Pós-fixado (já comprado, segurar) + IPCA+ só no piso da seção D, em fatias | menos volátil, IPCA+ em fatias | Taxa real tende a seguir subindo (2035: 6,25% em 19/09/2024 → 7,87% em 30/01/2025 → 8,22% em 30/07/2026) |
| **3. Selic alta, parada, corte esperado (HOJE)** | Queda lenta (Focus 12,75% / 11,00% / 10,50%) | **IPCA+ 2040 e 2050 (mais volátil)**; 2032 só como âncora que já temos; Prefixado médio só com gatilho (abaixo); pós só reserva | **mais volátil** | Se a Selic cair, o longo ganha marcação (+13,6% / +24,8% por -1 ponto) e a taxa real de 7,2-7,4% fica travada |
| **4. Selic caindo, juro real já baixou** | Corte em curso, taxa real caindo | Parar de alongar quando a taxa do 2040 passa para a faixa menor da política; segurar o que tem; aporte novo no mais curto ou Selic se IPCA+ < 5,5% | menos volátil | A marcação boa já veio; comprar longo a taxa baixa é pagar caro |

- **Hoje: o título que a regra manda para o próximo aporte é o IPCA+ 2050** (taxa 7,21% contra 7,26% do 2040 = **5 pb**, dentro do empate da política; empate → o mais longo; mais volátil, como a caixa 3 pede). **O 2032 (7,36%) paga 15 pb a mais, mas é o de menor duração: a caixa 3 não o escolhe.** Isto **substitui** o 40/40/20 da divisão fixa do v2 (dono: "não vale"). O teto de duração do bloco da seção 1 do v2 continua como freio de segurança (hoje o bloco está bem abaixo: 2032 R$ 735 + 2040 R$ 221, duração ~8).
- **Prefixado** (caixa 3): Prefixado 2029 a 13,43% contra CDI esperado de **~12,0% a.a. de 2027 a 2029** (cálculo do Cupom, aproximado, interpolando as medianas do Focus) = prêmio de ~1,4 ponto **se o Focus acertar**; a inflação implícita (13,43% contra IPCA+ 2029 6,89%) é **6,1% a.a.** contra o Focus de ~4,5% em média. Ou seja, o prefixado médio paga mais que o esperado, mas é aposta em desinflação e a casa existe para **proteger contra inflação**. Mantenho o gatilho do v2 (pré ≥ Selic + 1 ponto e implícita ≥ 6,5%) como "compra confortável"; **entre o gatilho e hoje, só com sim do dono**. Hoje o pré 2029 (13,43%) paga **0,22 ponto a menos** que o CDI de hoje (13,65%): a curva não está "aberta"; o prêmio só existe se a Selic cair como o Focus espera.
- **Cuidado com o ponto do ciclo "errado":** caixas 3 e 2 se confundem quando a Selic está parada e o IPCA esperado sobe (hoje). Por isso a casa **compra em fatias mensais** (não tenta acertar o dia) e só o Comitê muda a caixa.

## C. Pós-fixado / CDB anticíclico
**1. Quando entra.** Só nas caixas 1 e 2 (Selic baixa/subindo) ou se o IPCA+ < 5,5% (política). Hoje (caixa 3): **não entra** pós além da reserva.

**2. Como achar o vencimento que passa da alta esperada.**
- **Regra:** vencimento ≥ (meses até o **início esperado da alta**) + **24 meses**. Os 24 meses vêm da alta mais longa vista na base oficial: Selic 2,00% (06/08/2020) → 13,75% (04/08/2022), primeira alta em 18/03/2021 (7 meses depois do fundo). A alta de 2024-25 foi menor: 10,50% (09/05/2024) → 15,00% (19/06/2025), 13 meses.
- Exemplo do dono: alta esperada "dentro de 3 anos" → 36 + 24 = 60 meses = **CDB de 5 anos**. Bate com o que ele disse.
- **Régua de IR:** vencimento acima de 720 dias = IR de 15% (seção abaixo); abaixo disso paga 17,5-22,5%.
- **Prova com número oficial (cálculo do Cupom, CDI SGS 12 e IPCA SGS 433):** quem tivesse **150% do CDI por 5 anos a partir de 06/08/2020** teria **15,16% a.a. bruto / 13,35% líquido de IR**, contra 9,87% (100% do CDI; 8,60% líquido) e contra o IPCA+ 3,51% do mesmo dia levado ao vencimento (IPCA realizado 6,53% a.a. → 10,27% bruto / 8,96% líquido, ignorando custódia). **É olhar para trás**; vale como demonstração de que o carrego do pós sobe com a Selic, **não como previsão**. A existência de oferta de 150% naquela data **não confirmei**.
- **Conta do dono conferida:** Selic 8% × 150% = 12%; com Selic 13% o mesmo título paga 19,5% (o CDI fica ~0,10 ponto abaixo da Selic: diferença pequena). Certa como ordem de grandeza; só vale se **o banco pagar até o fim** e se o CDB não tiver carência ou "só no vencimento" que prenda o dinheiro quando o dono precisar.

**3. Comparar o CDB com o Tesouro de prazo parecido, já com IR.**
- Tesouro Selic 2031 (28/12/2026): Selic + 0,11% (compra). Custódia B3 **0,20% a.a.**, isenta ate R$ 10 mil só no Selic (v2/B3, 29/12/2026). IR 15% > 720 dias nos dois.
- **Empate (cálculo do Cupom):** o CDB precisa pagar **~100% do CDI** só para empatar com o Tesouro Selic (Selic + 0,11% - 0,20% de custódia ≈ CDI). Para pagar o **risco de crédito e a liquidez pior**, a casa pede **≥ 110% do CDI** (calibragem minha; é o piso do v2). 140-150% é muito acima disso, e **taxa muito acima do normal costuma vir de banco menor**: é exatamente o prêmio que o dono aceitou pagar.
- **Contra o IPCA+ do mesmo prazo** (para decidir pós ou IPCA+): o IR se cancela (15% dos dois lados); o empate é nominal. IPCA+ 2032 a 7,36% mais IPCA esperado de ~4,5% = **~12,2% a.a. nominal** (~12,0% com a custódia de 0,20%; conta do Cupom). Logo: **CDB a 100% do CDI só empata se o CDI médio do prazo for ~12,2%; a 150% do CDI empata com CDI médio de ~8,1%** (150% x 8,1% = 12,2%). Abaixo de 8,1% de CDI médio o IPCA+ vence; acima, o pós a 150% vence. **Esse é o risco do pós anticíclico: ele só ganha se a Selic subir de verdade; se ficar em 8% ou menos, empata ou perde.**

**4. Liquidez e saúde do banco (o dono aceitou o FGC; eu acrescento o que olhar).**
- **FGC:** R$ 250 mil por CPF por instituição, teto de R$ 1 milhão a cada 4 anos (**não reconferido hoje, página fora do ar**). A garantia cobre perda de principal; **o risco real de banco menor é demora/liquidez e perder a taxa alta** (FGC paga o saldo até o limite, não o resto do contrato; prazo de pagamento **não confirmado**).
- **Saúde (fonte pública, BCB IF.data / balanço do banco):** Índice de Basileia acima do mínimo regulatório com folga (mínimo 8% + 2,5% de colchão; **soma 10,5%, conferir**), liquidez imediata contra captação de curto prazo, baixa concentração de captação em poucos depositantes, prejuízo recorrente, e **rating de agência** (S&P/Fitch/Moody's) como segundo olhar. Sem dado = AGUARDAR. Não vi balanço de nenhum banco hoje: **qualquer oferta concreta precisa desse check antes**.
- **CDB vendido antes do prazo depende do banco:** muitos CDBs de taxa alta são "só no vencimento" ou têm carência; a venda no secundário (BTG/AUVP) é a **taxa que o comprador aceitar** (pode ser abaixo de 100% do CDI). **Para a estratégia do dono (segurar 5 anos) isso não é problema; para a reserva tática é.** Por isso: **a casa só compra CDB longo com dinheiro que o dono não vai precisar** e o parecer diz sempre "só no vencimento? sim/não".
- **LCI/LCA:** emitidos até 31/12/2026 seguem isentos até o vencimento; a partir de 01/01/2027, 5% de IR na fonte (Lei 15.588, art. 36, 38 e 40; lida no Planalto em 26/12). Uma oferta isenta de dezembro pode valer mais que um CDB de taxa maior: **sempre comparar líquido**.

**5. Ambiguidade que preciso devolver ao CEO.** A ORDEM diz que "RF só Tesouro/AAA com FGC" **não muda**, mas o dono aceitou **CDB com FGC de banco que não é AAA** (item 2 da ordem). Leio assim: vale CDB de banco com FGC que o dono aceita, desde que passe no check de saúde acima. **O CEO confirma com o dono** se a palavra "AAA" fica ou sai da regra. Eu não decido.

## D. Corte do IPCA+ (6,5%, 7,5% ou meio-termo): PROPOSTA derivada do ciclo (o dono NÃO decidiu)
**Lógica anticíclica:** o piso do IPCA+ deve subir quando **esperar custa pouco** e a taxa real **tende a subir ainda mais** (Selic subindo). O custo de esperar = o **juro real do CDI** (CDI menos IPCA esperado). Hoje ele é **~8,1%** (13,65% contra IPCA 12m Focus ~5,5%), **acima** do IPCA+ de 7,36%: esperar no pós **não custa nada hoje**. Em Selic baixa (ex.: 2%, IPCA ~4%), esperar custa pouco também (o pós rende 2% nominal, mas a taxa real do IPCA+ de 3,5% não é compra mesmo). O ponto delicado é **Selic média em subida**.

**Evidência da base oficial (2 episódios, honestos sobre ser pouco):**
- **2020-22:** IPCA+ 2035 foi de **3,51% a 6,14%** (+263 pb em 24 meses, Selic 2,00% → 13,75%). Piso de 6,5% **não teria sido testado** (a taxa estava abaixo; a política já mandava Selic < 5,5%).
- **2024-25 (o teste real):** primeira alta da Selic em **19/09/2024** (10,50% → 10,75%), IPCA+ 2035 a **6,25%**; em 12/12/2024 6,63%; em 30/01/2025 **7,87%**; máxima **8,22% em 30/07/2026**. Quem aplicasse o piso de **6,5%** compraria a 6,63% em dezembro/2024, **~120 pb abaixo** do que veio 7 semanas depois e ~160 pb abaixo do máximo. Quem esperasse 7,5% teria comprado em jan-mar/2025 (7,47-7,87%), perto do topo de 2025 (7,22% em jun/2025 já mais baixo).

**Proposta (3 faixas por caixa do ciclo; é calibragem minha):**
| Caixa | Piso do IPCA+ para comprar | Por quê |
|---|---|---|
| **1. Selic baixa e subindo** | **7,5%** (e só curto/médio até lá) | Esperar custa pouco; taxa real tende a subir 2-3 pontos nessas altas (2020-22) |
| **2. Selic subindo (média/alta)** | **7,0% inteiro; 6,5% a 6,99% em fatias de metade** (o resto fica no pós) | Meio-termo do 06: não compra tudo no início da alta (2024), mas não fica de fora se a taxa for boa |
| **3 e 4. Selic parada ou caindo** | **6,5%** (a política de hoje) | A marcação a favor reduz o risco; esperar custa o carrego do pós |
**Custo desta proposta:** se a taxa real **cair** em vez de subir durante uma alta de Selic (ex.: fuga de risco que feche a curva), o piso alto deixa o dinheiro no pós **rendendo menos que o IPCA+ travado**; é a aposta contrária. **Hoje (caixa 3, 7,2-7,4%) nada muda**: compra normal. Quem decide 6,5/7,0/7,5 é o dono; **recomendo a ele ver as duas datas da tabela acima antes**.

## E. Limites da política: o item 3 do dono TRAVA a estratégia? (sem mudar nada)
Texto atual (`01_POLICY.md` seção 3): "Não concentrar em pós-fixado enquanto IPCA+ pagar acima de 6,5% real"; "Selic/CDI só para (a) reserva tática (até ~5% do patrimônio para oportunidades/crises); (b) quando o IPCA+ cair abaixo de 5,5%".
**Sim, trava em 3 pontos, e o que mudaria (decisão do dono):**
1. **Finalidade:** o CDB de 5 anos a 150% do CDI **não é reserva tática** (não tem liquidez para "oportunidades/crises"; está preso). Hoje a política só aceita pós para reserva ou IPCA+ < 5,5%. **Mudança necessária:** acrescentar uma finalidade (c) "pós-fixado anticíclico de prazo longo" para a Selic muito baixa.
2. **Limite de ~5% do patrimônio:** hoje o patrimônio total é ~R$ 5,8 mil e a RF 12,5% (~R$ 730). O 5% do patrimônio é **~1/3 do bloco de RF** (meta 15%); com Selic baixa o dono quer mais que 5%? **Precisa de número novo:** fração do bloco de RF (ex.: até metade) ou do patrimônio. **Sugestão minha, para o dono escolher:** limite = % do **bloco de RF**, não do patrimônio, porque a meta da classe já limita o total.
3. **"IPCA+ > 6,5% = não concentrar em pós":** na caixa 1, com Selic muito baixa, o IPCA+ costuma estar **baixo** (3,5% em 2020), então não conflita; **conflita só se Selic baixa e IPCA+ ≥ 6,5% juntos** (não aconteceu na base de 2016-2026). Se acontecer, a regra atual manda IPCA+; a nova estratégia do dono manda pós. Quem ganha **tem de estar escrito**.
- **Também precisa do dono:** se "RF só Tesouro/AAA com FGC" aceita banco médio (seção C.5), e o teto por emissor (R$ 250 mil por instituição cabe folgado hoje; **limite de 25% por banco ele NÃO adotou**).
- **Nada disto bloqueia a Parte A atual:** hoje (caixa 3) o pós fica na reserva, dentro dos 5%.

## F. O que continua do v2 e o que muda
- **Continua:** aviso de marcação isolada (liberado pelo 06, sem `reaplicacaoIpcaMin`), custódia B3 (0,20% no IPCA+/Prefixado; isenção de R$ 10 mil só no Tesouro Selic), faixas de empate (≤ 5 pb → o mais longo), histerese de 10 pb, nenhuma venda por marcação negativa, teto de duração do bloco como freio, "ajuste por sinais" só no Comitê mensal.
- **Muda:** (1) a **divisão fixa 40/40/20** e o desempate por déficit **saem** (decisão 1 do dono); o vencimento vem da caixa do ciclo (seção B); (2) o **sinal de inflação/monetário do v2** passa a ser a régua da seção A (o "saldo -1" do macro deixa de mexer em pontos de peso e passa a **escolher a caixa**); (3) CDB de banco com FGC sai de "pendente" para "aceito pelo dono", **com a ressalva do AAA (C.5)**; (4) cenário C/E/I do v2 (Selic subindo) ganha a faixa da seção D como proposta; (5) opção (i) do v2 **encerrada** pelo dono (não é escada pura nem déficit: é ciclo).
- **Correção de rótulo:** o v2 escreveu "lote de hoje no 2040 = R$ 239,90 (0,13)"; o 06 corrigiu para **0,12 título / R$ 221,45**. Uso 0,12.

## G. Motor
**Sem mudança no motor hoje.** Só poderia mudar depois de: (a) revisão do 06; (b) o dono decidir as 3 coisas pendentes (piso do IPCA+, AAA, limite do pós); (c) mudar o `01_POLICY.md`. O bloco abaixo é o resumo por ativo exigido pela casa, **não grava nada**.

## Recomendações (por ativo; nenhuma é ordem)
- **CHEGOU A HORA DE COMPRAR IPCA+ 2050 (próximo aporte de RF)** porque estamos na caixa 3 (Selic parada em 13,75%, Focus 12,75% / 11,00% / 10,50% e taxa real de 7,21%, empate de 5 pb com o 2040) e a regra do dono pede o título **mais volátil** nesse ponto; **se errarmos** (Copom volta a subir e a taxa do 2050 abre +100 pb) a marcação cai **-19,7%** no lote, de ~R$ 195 por R$ 1.000 comprados, e o custo de oportunidade é ficar sem o carrego do pós (CDI real ex-ante ~8,1%); gatilho: Copom de 26-27/01/2027 com tom de **alta** → passa para a caixa 2 e só compra a 7,0%+ em fatias; taxa do 2040 ≥ 8,10% → 100% ao 2050 (política).
- **MANTER IPCA+ 2040** (lote de 0,12 título) porque diversifica o prazo; gatilho: taxa < 6,40% muda de faixa.
- **MANTER IPCA+ 2032** (travado em 7,60%; âncora de duração baixa, não vender) porque a caixa 3 não o escolhe para novo aporte; aviso só com marcação líquida ≥ 8%.
- **AGUARDAR Prefixado 2029/2032** porque o prêmio contra o CDI esperado (~1,4 ponto) só vale se o Focus acertar; gatilho: pré ≥ Selic + 1 ponto e implícita ≥ 6,5%.
- **AGUARDAR CDB pós 140-150% do CDI** porque a Selic não está "muito baixa" (13,75%) e o IPCA+ pago de 7,2-7,4% está acima da política; gatilho: Selic ≤ 8% e oferta ≥ 140% do CDI de banco que passe no check de saúde (C.4), vencimento pela regra de 24 meses (C.2), **e o dono mudar o limite da seção E**.

## O que NÃO foi confirmado
Página do FGC (404 hoje) e prazo de pagamento do FGC; existência de ofertas de 140-150% do CDI em qualquer data (relato do dono); índice de Basileia total de 10,5% (minha soma); qualquer balanço de banco; CDB/LCI/LCA no BTG/AUVP (exige login); IR de LCI/LCA para títulos já emitidos em renovação automática (a lei é omissa, Cupom 26/12); DI da B3 e probabilidade de juros (sem série oficial lida); mínimo de compra do 2040/2050 na tela do Tesouro.

```json
{
  "especialista": "Cupom",
  "data": "2026-12-29",
  "versao": "v3",
  "responde": "pareceres/renda_fixa/ORDEM_v3.md",
  "motor": "sem mudanca no motor hoje; depende de revisao do 06, decisoes do dono e mudanca do 01_POLICY",
  "cicloHoje": {"caixa": 3, "nome": "Selic alta, parada, corte esperado e adiado", "confianca": "media", "riscoDeErro": "alta de juros (Copom altista, IPCA 2027 do Focus 5,38% e subindo)"},
  "escolhaVencimento": {"hoje": "TD-IPCA2050", "regra": "caixa 3 = titulo mais volatil; empate <= 5 pb vai ao mais longo", "substitui": "divisao fixa 40/40/20 do v2"},
  "cdbPos": {"vencimentoMinMeses": "mesesAteAltaEsperada + 24", "irMinDias": 720, "pisoCdi": 110, "aceitoPeloDono": "CDB com FGC, sem limite de 25% por banco", "ressalva": "regra diz AAA: dono confirma"},
  "propostaPisoIpcaPendenteDono": {"caixa1": 7.5, "caixa2": {"cheio": 7.0, "metadeDaFatiaDe": 6.5}, "caixa3e4": 6.5},
  "politicaTravada": ["finalidade (c) pos anticiclico de prazo longo", "limite 5% do patrimonio (sugestao: % do bloco de RF)", "conflito Selic baixa + IPCA+ >= 6,5%"],
  "recomendacoes": [
    {"ticker": "TD-IPCA2050", "recomendacao": "COMPRAR", "risco": "medio", "tetoExposicaoPct": 10, "gatilho": "Copom 26-27/01/2027 altista = caixa 2, so 7,0%+ em fatias; 2040 >= 8,10% = 100% ao 2050", "fontes": ["Tesouro Transparente 28/12/2026", "BCB SGS 432 e 4389", "Focus Olinda 24/12/2026"]},
    {"ticker": "TD-IPCA2040", "recomendacao": "MANTER", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "taxa < 6,40% muda de faixa", "fontes": ["Tesouro Transparente 28/12/2026"]},
    {"ticker": "TD-IPCA2032", "recomendacao": "MANTER", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "aviso so com marcacao liquida >= 8%", "fontes": ["premissas.json movimentos", "Tesouro Transparente 28/12/2026"]},
    {"ticker": "PREFIXADO", "recomendacao": "AGUARDAR", "risco": "medio", "tetoExposicaoPct": 0, "gatilho": "pre >= Selic + 1 ponto e implicita >= 6,5%", "fontes": ["Tesouro Transparente 28/12/2026", "Focus Olinda 24/12/2026"]},
    {"ticker": "CDB-POS", "recomendacao": "AGUARDAR", "risco": "medio", "tetoExposicaoPct": 0, "gatilho": "Selic <= 8% e oferta >= 140% do CDI de banco que passe no check de saude, e dono mudar o limite do pos", "fontes": ["BCB SGS 432 e 12", "Lei 15.588/2026"]}
  ],
  "fontes": ["Tesouro Transparente PrecoTaxaTesouroDireto.csv 28/12/2026", "BCB SGS 1, 12, 432, 433, 4389", "BCB Olinda Expectativas 24/12/2026", "Res. CMN 4.958 (capital minimo, via busca)", "B3 tarifas Tesouro Direto (v2, 29/12/2026)"]
}
```
## FIM DO PARECER
