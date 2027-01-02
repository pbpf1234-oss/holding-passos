# 31 — FIIs v2 (card 04, Mesa FIIs) — pontos 6 e 8 da segunda crítica + correções do 06 (02/01/2027)

Só PROPOSTA e SIMULAÇÃO, em paralelo. Não alterei `premissas.json`, `valuation.ps1`, `motor_aporte.js`, `carteira_dados.json`, `app.js`, `styles.css` nem `sw.js`.
Arquivos desta rodada (fora do commit): `scratchpad/premissas_v2.json` (registrado antes de rodar, sha256 `7b98584310dafbfd…`, 02/01/2027 01:54 UTC) e `scratchpad/sim31.js`, ambos em `C:/Users/User/AppData/Local/Temp/claude/s/020317482363/scratchpad/`.
Incorpora o adendo do CEO (02/01): regra 6 (premissa pela fonte antes do veredito) e item 1 (para FII o fator depende do método da mesa 04: está abaixo, §5). Continuação do `04_fiis.md`; o que não muda lá não repito aqui.

> **Correções de 02/01/2027 (revisão do 06, `36_advogado.md` §9.3):** (1) texto do Gordon corrigido e Ke bruto × régua líquida explicados (§4); (2) JURO11 medido em 12 meses (§5 e §0); (3) HGLG11: VP 166,91 é pro forma da fusão, informe pós-14/12 NÃO CONFIRMADO (§3A); (4) regra única do recorrente estimado: HGLG11, HGRU11, XPML11 e RBVA11 ficam com fator NEUTRO e rótulo "indicativo" (§2, §4, §10). Números antigos que mudaram estão marcados "(revisto)".

## 0. Resumo
1. **Folha macro única** (fonte e data em §1). O **card 03 não estava conectado ao `maestri ask`** ("No connection to '03. MESA ACOES…'"), então **não houve acordo com ele**. Fixei a folha pela fonte e peço ao CEO que a confirme com o 03. Onde o 03 usou 4,5% de inflação (sem fonte), uso 4,0% (Focus 18/12/2026).
2. **Régua decidida e declarada: retorno real implícito do FII (isento) contra a NTN-B longa LÍQUIDA de IR** (real 5,5%). Bruta × líquida muda a leitura: spreads sobem ~1,6 pp e 7 de 12 tijolos trocam de balde. Motivo: o rendimento do FII é isento para PF e a NTN-B não (módulo de IR do repositório, Leao + Fisco 26/12/2026; reconferir na edição 2027 do IRPF).
3. **Resultado sobre os pesos (revisto) é bem menor que no `04_fiis.md`.** Com a régua líquida, o fator vai de 0,30 a 1,00 (nunca acima de 1,00). **Regra única do recorrente estimado (06, F4):** recorrente não oficial ⇒ fator neutro 1,00 + rótulo "indicativo": vale para **HGLG11, HGRU11, XPML11 e RBVA11** (antes só o HGLG11). Só dois tijolos ficam abaixo de 0,60: **KNRI11 0,30 e HGBS11 0,55**; HGRE11, BTLG11 e ALZR11 0,95; os demais 1,00. No peso dentro do Tijolo: KNRI11 −7,1 pp, HGBS11 −1,8, e os outros sobem 0,1–1,7 pp.
4. **Custo de oportunidade (ponto 8):** contra CDI líquido de hoje (6,8% real) só RBVA11, JSRE11, PMLL11 e HSLG11 pagam mais de +1 pp; HGLG11, BTLG11, ALZR11, HGRE11 ficam em empate técnico (+0,0 a +0,5 pp); HGBS11, HGRU11 e KNRI11 pagam menos que o CDI e menos que a NTN-B. (§6)
5. **Papel:** só HGCR11, AFHI11, KNSC11 têm composição oficial. Fator: HGCR11 1,00, KNSC11 0,81, AFHI11 0,30. CDII11, JURO11, IFRI11 **neutros** (sem composição). KNCR11 segue travado (P/VP 1,02). Trava do dono intacta.
6. **Correção ao meu parecer anterior (revisto):** o JURO11 **não distribuiu em novembro por política do fundo** (cota acima de R$ 100 e reserva; `conhecimento/fii-infra.md`); esse mês **não mede cobertura**. Cobertura medida em 12 meses: pago R$ 8,50 contra recorrente-base R$ 0,75 × 12 = R$ 9,00, ou **~106%**, indicativo, porque o recorrente-base do cadastro não é número de relatório.

## 1. Folha macro única (registrada ANTES de olhar qualquer veredito)
| Parâmetro | Valor | Fonte e data |
|---|---|---|
| NTN-B longa real | 7,2% (média 2040 7,26 e 2050 7,21) | Tesouro Transparente, base 28/12/2026 (`conhecimento/renda-fixa.md`). A base local `saida/tesouro_base.csv` só chega a 04/12/2026 e **não foi usada** |
| IPCA longo | 4,0% | Focus 18/12/2026, mediana 2028 4,07 · 2029 4,00 · 2030 3,95 |
| IPCA médio 2027–29 | 4,48% | Focus 18/12/2026: 5,38 · 4,07 · 4,00 (média simples; **cálculo da mesa**) |
| IPCA hoje (2026) | 5,2% | Focus 18/12/2026 |
| Selic / CDI | 13,75% / 13,65% | Copom 283 (09/12/2026); CDI do radar RF 28/12 |
| Selic média 3 anos à frente | 11,42% | Focus 18/12/2026: fim de 2027 12,75 · 2028 11,0 · 2029 10,5 (**média simples, cálculo da mesa**) |
| Prefixado 2029 | 13,43% | Tesouro, 28/12/2026 |
| IPCA+ 2032 / 2040 | 7,36% / 7,26% | Tesouro, 28/12/2026 (taxa de compra) |
| IR | 15% (título > 720 dias); rendimento de FII isento para PF | módulo IR do repositório (Leao + Fisco, 26/12/2026) — **reconferir em 2027** |

Derivados: NTN-B nominal bruta 11,49% · nominal líquida 9,77% · **real líquida 5,55%**. (O 06 escreveu 7,2% × 0,85 = 6,1%; a conta correta é pelo retorno **nominal**, porque o IR incide também sobre a inflação. A diferença é 0,55 pp: **peço ao 06 e ao Esquadro que confiram.**)
Alternativas líquidas em termos reais: IPCA+ 2040 5,6% · IPCA+ 2032 5,7% · Prefixado 2029 6,6% (contra IPCA 4,48%) · **CDI hoje 6,8%** (contra 4,48%) · CDI médio à frente 5,4% (contra 4,0%).

## 2. Premissas do método registradas antes do veredito (regra 6)
- `retorno real implícito = (y×(1+g)+g+1)/(1+IPCA longo) − 1`, com `y = Rec×12 ÷ preço`. `Rec` é o recorrente do cadastro (sem venda de imóvel, multa, reserva).
- `g = IPCA longo × fatia efetiva − 1,0 pp de fricção`; `fatia efetiva = %IPCA + 0,5 × %IGP-M` (IGP-M pela metade: mais volátil). **Fatia confirmada em relatório só para três fundos:** HGLG11 88% IPCA (gerencial nov/26), HGRE11 64% IPCA + 36% IGP-M, RBVA11 77,3% IPCA + 22,7% IGP-M (`conhecimento/fii-lajes.md` e `fii-renda-urbana.md`). **Para os outros nove tijolos a fatia NÃO está confirmada:** uso `g = 1,5%` fixo e marco confiança baixa. Não inventei fatia.
- Fricção de 1,0 pp e g fixo de 1,5%: **julgamento da mesa**, sem fonte; mostro sensibilidade (§4, colunas g −0,5 e g +0,5).
- **Fator de preço** `f = 1,00` se spread líquido ≥ +2,0 pp; `f = 0,30` se ≤ −1,0 pp; linear entre os dois; **nunca acima de 1,00** (acato o 06: o desconto já é do `opMult`); sem zero. Os limites +2,0 e −1,0 vieram do prêmio de 2,0 pp de logística do `04_fiis.md`; **é uma escala única para todos os segmentos** (refinamento possível: o limite superior igual ao prêmio do segmento, 2,0/2,5/3,0 pp).
- **Neutros (f = 1,00), regra única (revisto):** todo fundo cujo **recorrente não é número oficial de relatório** fica neutro e "indicativo": HGLG11 (1,04 é estimativa, piso 0,84), HGRU11 (~0,85 após dezembro, estimativa), XPML11 (estimativa do piso do guidance), RBVA11 (~0,062 após a venda de São Luís, cálculo da mesa). Também neutro o Papel sem composição oficial (CDII11, JURO11, IFRI11). O sinal de preço continua aparecendo, só não corta nem premia o peso.
- **Gordon só como valor de referência**, nunca teto. Ke = NTN-B real + prêmio (logística 2,0 · shopping 2,5 · lajes 3,0 · renda urbana 2,5 · híbrido 2,5 pp) × inflação; **risco específico fora do Ke** (fica no `consenso`, correção do 06).
- Peso: `qualidade pura³ × fRisco × f`. Qualidade pura = nota do Cerrado **sem o critério 13** (P/VP ≤ 1,00), como aceita o 06; expoente 3 mantido (o 06 rejeitou o expoente 2 do meu v1: **acato**). O validador e a tela seguem com a nota de 13.

## 3. Ponto 6 — Tijolo: o que o método exige, o que existe e o que falta
Campos do ponto 6 contra o que há em `premissas.json`/relatórios (oficial, com data):
| Fundo | Vacância física | WAULT / vencimentos | Alavancagem / dívida | Concentração | Recorrente | Confiança do dado |
|---|---|---|---|---|---|---|
| HGLG11 | 2,9% | WAULT 3,9; 69% típicos; 88% IPCA; venc. 7/17/9/7/60% | 12,5% (13,8% com SPEs); CRI R$ 502,9 mi a CDI+1,8% | ML 14%, Shopee 7% | **estimado 1,04 (piso 0,84)** | **Baixa** |
| BTLG11 | 1,2% | WAULT 4,0 | LTV ~1,8%; R$ 680 mi a IPCA+6% (R$ 280 mi em 12m) | ML 12%→19% | 0,82 (out/26; nov não publicado) | Média |
| HSLG11 | 0% (10,7% da ABL vaga em 31/01/27) | WAULT não confirmado | 20,5% (47% em CDI+2,06%) | Casas Bahia 22% em RJ | 0,74 | Média |
| PMLL11 | 3,7% | WAULT não confirmado | CRIs R$ 170 mi + parcelas R$ 300 mi ≈ 19,5% do PL | — | 0,90 | Média |
| XPML11 | 5,2% | — | CRIs ~R$ 370 mi (~5% do PL) | inadimplência líquida 3,6% | **estimativa (piso do guidance)** | **Baixa** |
| HGBS11 | 5,0% | — | R$ 732 mi = 22,9% do PL (74% CDI+1,5/2,4) | — | 0,123 | Média |
| HGRE11 | 7,9% física / 5,5% financeira | WAULT 4,3; 22% vence 2027; revisionais abertos 26% | R$ 462 mi de parcelas em 2027; parcela final ~R$ 246 mi IPCA+8% em 31/08/27 | Totvs 17% | 0,85 (10ª emissão: efeito **não confirmado**) | Média |
| JSRE11 | 2,9% física / 9,9% financeira consolidada | 3,9 | via JSRI (R$ 312 mi em jan/27) | maior inquilino n/c | 0,53 (0,44 sem a subordinada) | Média |
| KNRI11 | 1,73% | WAULT n/c | 8,6% do ativo | — | 0,905 só em nov/26 (0,78–0,92 antes) | Média |
| ALZR11 | 0% | WAULT 9,3 | 18% passivo/ativo | poucos inquilinos (n/c) | 0,082 (média jul–nov) | Média |
| HGRU11 | 0,8% | WAULT 8,9 | 5,6% → ~14,9% em dez/26 | Atacadão | **estimativa ~0,85** | **Baixa** |
| RBVA11 | 9% | 6,2; 33,9% da receita vence em 2029 | CRIs 11,3% do PL | Cogna 23,2% + Caixa 18,5% | ~0,062 após venda de SL | Baixa |

### 3A. HGLG11: o VP de R$ 166,91 e o P/VP 0,90 (correção pedida pelo 06)
- O VP de **R$ 166,91** é o do **informe de 30/11/2026, anterior à fusão** (VP HGLG R$ 166,90816181; VP LVBI R$ 122,10201180; troca 0,73155207316; FR 10/12 e 14/12, FNET 1407780 e 1411895). Já a cotação de R$ 149,72 (23/12) é **posterior** à fusão (14/12; conversão 17/12). O P/VP 0,90 mistura as duas datas.
- Conferência pro forma (cálculo da mesa): PL pós-fusão R$ 9,768 bi ÷ 58.521.212 cotas = **R$ 166,91**. Como a troca foi pela razão VP ÷ VP, o VP por cota não muda **na data-base de 30/11**. Então o P/VP de 0,90 é coerente como **pro forma de 30/11**, mas **o VP do informe de dezembro (pós-14/12) NÃO ESTÁ CONFIRMADO** (o informe sai em janeiro; pode mudar com o resultado, reserva, reavaliação e custos da fusão).
- **Tratamento:** P/VP do HGLG11 = "0,90 pro forma, não confirmado" em toda tabela; o fator já é neutro (1,00). Reprocessar quando sair o informe de dez/26; pendência na §9.

**Não confirmado para todos:** NOI anualizado, **cap rate da carteira**, VP ajustado a mercado (laudo) e custo de reposição em R$/m². Só há referência de **transação**: HGLG11 comprou a R$ 4.762/m² com cap 9,5% (FNET 1393423; mercado precifica a carteira a R$ 3.306/m²); BTLG11 AGE com cap 9,0% (resultado em 05/01/2027); HGRE11 Torre D a R$ 19.655/m², cap 8,2% (FNET 1418106). Proponho que cada especialista grave `capRate`, `noiAnual`, `valorM2Mercado`, `custoReposicaoM2` com fonte e data; sem isso o campo fica "sem dado".
**Confiança entra como número separado (ponto 4), não multiplica o peso.** Regra proposta: confiança baixa = o fator vale, mas o app mostra "indicativo" e o aporte não passa de 2/3 do passo.

## 4. Tijolo — régua líquida (o antes × depois)
`spread` = retorno real implícito − NTN-B real **líquida** (5,55%). "bruto" = contra 7,2% (o que eu tinha no v1).
| Fundo | P/VP | y (rec/preço) | fatia efetiva | g | Retorno real | **Spread líq.** | Spread bruto | g −0,5 | g +0,5 | **Fator** | Gordon ref. (não é teto) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 0,72 | 10,4% | 88,7% | 2,5% | 8,9% | **+3,3** | +1,7 | +3,8 | +2,8 | 1,00 (neutro, indicativo: recorrente pós-venda é cálculo da mesa) | 7,04 |
| HSLG11 | 0,71 | 11,3% | n/c | 1,5% | 8,6% | **+3,1** | +1,4 | +3,1 | +3,1 | 1,00 | 74,69 |
| PMLL11 | 0,83 | 10,8% | n/c | 1,5% | 8,1% | **+2,6** | +0,9 | +2,6 | +2,6 | 1,00 | 87,08 |
| JSRE11 | 0,59 | 10,6% | n/c | 1,5% | 8,0% | **+2,4** | +0,8 | +2,4 | +2,4 | 1,00 | 49,25 |
| BTLG11 | 0,93 | 10,0% | n/c | 1,5% | 7,3% | **+1,8** | +0,1 | +1,8 | +1,8 | 0,95 | 82,76 |
| ALZR11 | 0,93 | 10,0% | n/c | 1,5% | 7,3% | **+1,8** | +0,1 | +1,8 | +1,8 | 0,95 | 7,93 |
| HGRE11 | 0,75 | 9,1% | 82,0% | 2,3% | 7,3% | **+1,8** | +0,1 | +2,3 | +1,2 | 0,95 | 84,62 |
| XPML11 | 0,88 | 9,6% | n/c | 1,5% | 7,0% | **+1,4** | −0,2 | +1,4 | +1,4 | **1,00 neutro, indicativo** (0,87 pela régua) | 71,60 |
| HGLG11 | 0,90 (**pro forma, não confirmado**, ver §3A) | 8,3% | 88,0% | 2,5% | 6,8% | **+1,3** | −0,4 | +1,8 | +0,7 | **1,00 neutro, indicativo** (0,83 pela régua) | 115,81 |
| HGBS11 | 0,87 | 8,2% | n/c | 1,5% | 5,6% | **+0,1** | −1,6 | +0,1 | +0,1 | 0,55 | 11,90 |
| HGRU11 | 0,94 | 7,7% | n/c | 1,5% | 5,2% | **−0,4** | −2,0 | −0,4 | −0,4 | **1,00 neutro, indicativo** (0,44 pela régua) | 74,50 |
| KNRI11 | 0,97 | 6,9% | n/c | 1,5% | 4,3% | **−1,3** | −2,9 | −1,3 | −1,3 | **0,30** | 87,57 |

Leituras:
- Spread líquido e bruto diferem ~1,6 pp. **Essa escolha define 7 de 12 baldes.** Decisão declarada: **líquida**. Se o dono ou o Fisco discordarem (ex.: isenção não vale para o fundo), os fatores voltam ao tamanho do `04_fiis.md` (cortes grandes em HGLG11, KNRI11, HGRE11). **LEVAR AO COMITÊ + Leao/Fisco reconfirmarem a isenção.**
- Sensibilidade do g (−0,5 / +0,5) não muda o balde dos fundos com g fixo; muda HGRE11 e HGLG11 (fatia confirmada). Mostra que **a régua é mais sensível à hipótese de g (1,5% fixo) do que ao preço** para nove fundos: razão para pedir a fatia IPCA ao gerencial antes de usar o fator na decisão.
- **Gordon de referência (revisto; o texto anterior estava errado):** na última coluna o Gordon fica **ABAIXO do preço nos 12 tijolos** (ex.: HGLG11 115,81 × 149,72; HGRU11 74,50 × 119,30). O 06 apontou a contradição com a régua (nove dos 12 pagam mais que a NTN-B líquida). **Explicação:** o Gordon usa Ke **bruto** (NTN-B real 7,2% + prêmio, 13,6% a 14,6%), ou seja, trata o FII como se pagasse IR; a régua compara o FII **isento** com a NTN-B **líquida**. Com a mesma premissa nos dois lados o Ke isento é 9,77% + prêmio × 1,04 = **11,8% (logística) a 12,9% (lajes)** e o Gordon sobe ~15–20%: HGLG11 **137,21** (igual ao "preço de conforto" base, 137,21), BTLG11 96,55, HSLG11 87,13, PMLL11 100,89, JSRE11 56,70, RBVA11 8,27, HGRE11 98,38, ALZR11 9,19, XPML11 82,96, KNRI11 101,46, HGBS11 13,79, HGRU11 86,32 (cálculo da mesa, `sim31c.js`). Preço ÷ Gordon isento: de 0,90 (HSLG11) a 1,56 (KNRI11): **passa a concordar com a régua**. **Decisão única para o dono (não duas verdades):** ou o Gordon sai da tela, ou usa o **Ke isento** (abaixo do mínimo de 13% de `valuation.ps1`, limite rígido, **DECISÃO DO DONO** com parecer do Leao/Fisco). Recomendo: **tirar o Gordon bruto da tela** e mostrar só spread e preço de conforto. Gordon bruto **não** é preço-teto.
- **Não foi calibrado** para fazer aparecer COMPRAR/AGUARDAR: os limites +2,0/−1,0 e a fricção estão em §2, registrados antes de rodar.

### Pesos dentro do Tijolo (revisto: HGLG11, HGRU11, XPML11 e RBVA11 neutros; LVBI11 fora, fusão concluída em 14/12/2026)
| Fundo | % atual | % qualidade pura | % pura × fator | Δ vs atual (pp) |
|---|---|---|---|---|
| BTLG11 | 15,1 | 15,5 | 16,6 | +1,4 |
| HGLG11 | 14,0 | 14,0 | 15,7 | +1,7 |
| XPML11 | 11,7 | 11,6 | 13,1 | +1,4 |
| KNRI11 | 10,5 | 10,2 | 3,4 | **−7,1** |
| JSRE11 | 9,1 | 9,3 | 10,4 | +1,4 |
| HGRE11 | 9,1 | 9,3 | 9,9 | +0,8 |
| ALZR11 | 9,3 | 9,3 | 10,0 | +0,6 |
| PMLL11 | 7,0 | 7,0 | 7,8 | +0,8 |
| HGRU11 | 5,3 | 5,1 | 5,7 | +0,5 |
| HGBS11 | 4,7 | 4,7 | 2,9 | −1,8 |
| HSLG11 | 2,6 | 2,4 | 2,7 | +0,1 |
| RBVA11 | 1,8 | 1,7 | 1,9 | +0,2 |
Isso é **só a distribuição relativa dentro do grupo**; o teto de exposição do consenso (`tetoExposicaoPct`), teto por setor de 15%, a última gota e as metas de classe ficam como estão. O **Prumo** precisa rodar isto no `motor_v2` (aportes R$ 900, 5.000 e 50.000; com cota inteira o resultado muda) e dizer para onde vai a sobra.
**Regra de cota inteira (aporte pequeno):** com fatores entre 0,95 e 1,00 para dez de doze fundos, o fator quase não muda quem recebe a primeira cota de R$ 7–160; para R$ 900 o efeito prático é sobre KNRI11 (0,30) e HGBS11 (0,55), que ficam atrás na fila. Não simulei o aporte pequeno (é do Prumo).

## 5. Papel e FI-Infra (mesma base de Rf)
`y1 = y0 + %CDI × (Selic média 11,42% − CDI 13,65%) + %IPCA × (4,0% − 5,2%)`; retorno esperado sobre o preço `= y1 × VP ÷ preço`; **excesso** = retorno − NTN-B nominal líquida (9,77%) − 1,5 pp de crédito/liquidez; fator linear de 1,00 (excesso ≥ 0) a 0,30 (≤ −2,5 pp).
| Fundo | P/VP | y0 | Ajuste de ciclo | y1 | Retorno s/ preço | Excesso | Fator | Situação |
|---|---|---|---|---|---|---|---|---|
| HGCR11 | 0,91 | 11,7% | −1,3 pp | 10,3% | 11,4% | +0,1 pp | **1,00** | livre |
| KNSC11 | 0,97 | 11,8% | −1,5 pp | 10,3% | 10,6% | −0,7 pp | **0,81** | livre |
| AFHI11 | 0,97 | 9,8% | −1,5 pp | 8,4% | 8,6% | −2,6 pp | **0,30** | livre (cobertura 81%) |
| KNCR11 | 1,02 | 11,1% | −2,1 pp | 9,0% | 8,9% | −2,4 pp | (0,33) | **TRAVADO P/VP > 1** (dono, 02/01) |
| CDII11 / JURO11 / IFRI11 (JURO11: cobertura 12m ~106% indicativa; novembro sem distribuição por política não mede) | 0,94 / 0,93 / 0,93 | 12,3% / 9,0% / 13,0% | **sem composição oficial** | — | — | — | **1,00 neutro** | livres |
Pesos dentro do Papel (sem KNCR11): HGCR11 34,3 → 37,1% · KNSC11 26,7 → 23,9% · CDII11 17,8 → 19,8% · JURO11 11,3 → 12,8% · IFRI11 4,5 → 4,9% · AFHI11 5,3 → 1,5%. **O aumento de CDII11/JURO11/IFRI11 é só efeito de normalização** (os outros caíram; eles ficaram neutros), e não vem de dado deles: por isso peço ao especialista de FI-Infra a composição por indexador antes de qualquer uso e **recomendo que o Comitê limite o peso de Papel sem composição ao peso atual**.
Correções do 06 acatadas: Papel só como **sinal**, sem limiar novo "0,85" (retirado: era texto meu, não regra do dono); fator neutro para quem não tem composição; trava P/VP > 1,00 **intocada** (o fator não substitui a trava).
Atenção de dado: HGCR11 — IPCA+ médio caiu de 10,0% (out) para 8,3% (nov) e spread médio de 1,9% para 0,9%, **sem explicação no relatório** (`conhecimento/fii-papel.md`); o AFHI11 usa composição de out/26 (nov não publicado).

## 6. Ponto 8 — Custo de oportunidade (retorno real líquido esperado)
| Alternativa / FII | Retorno real líquido | Observação |
|---|---|---|
| IPCA+ 2040 / 2032 | 5,6% / 5,7% | trava longa; sem risco de crédito; marcação a mercado |
| Prefixado 2029 | 6,6% | contra IPCA médio 4,48% |
| **CDI hoje** | **6,8%** | cai para ~5,4% na média à frente (Focus); risco de reinvestimento |
| RBVA11 / HSLG11 / PMLL11 / JSRE11 | 8,9 / 8,6 / 8,1 / 8,0% | +1,2 a +2,1 pp sobre o CDI de hoje; riscos de inquilino, alavancagem, vacância (tabela §3) |
| BTLG11 / ALZR11 / HGRE11 | 7,3% | empate com CDI (+0,5 pp) |
| HGLG11 | 6,8% (estimado) | empate; depende do recorrente oficial |
| XPML11 | 7,0% | empate; recorrente estimado |
| HGBS11 / HGRU11 / KNRI11 | 5,6 / 5,2 / 4,3% | abaixo do CDI e da NTN-B |
Leitura: **para um FII de tijolo compensar o risco e a iliquidez, o retorno real líquido precisa vir ≥ 1 a 2 pp acima da NTN-B líquida**; só RBVA11, HSLG11, PMLL11 e JSRE11 passam hoje, e todos têm risco específico (§3). Para o horizonte de 20+ anos a alternativa relevante é a **NTN-B travada** (5,55%) e o CDI é reinvestimento. Por isso a régua usa a NTN-B longa. Renda fixa da carteira (IPCA+ 2032) continua a alternativa de aporte da classe; este quadro **não** move dinheiro entre classes (metas e bandas do dono ficam).
Comparação com ETF/Bitcoin: **sem dado**; o retorno esperado deles não tem fonte oficial (fica com a mesa 05).

## 7. O que muda no motor (proposta para o Prumo; nada aplicado)
1. FII: `peso = qualidade pura³ × fRisco × opMult × f(spread líquido)` com `f ≤ 1,00` e piso 0,30. **Fundir ou retirar** o `opMult` de FII? Recomendo **manter o `opMult`** (é o prêmio por desconto com cobertura ≥ 90%) e **nunca acrescentar bônus em `f`**: uma regra só para cada lado (desconto = `opMult`; caro = `f`).
2. `abaixoTeto` de FII: trocar "P/VP ≤ 1,00 ou preço ≤ teto Gordon" por "spread líquido ≥ +1,0 pp **e** P/VP ≤ 1,00" (rótulo Nível 1). Só rótulo: não muda o peso.
3. Papel: `f` só para quem tem composição oficial; trava P/VP > 1,00 inalterada.
4. Tela: mostrar spread líquido e retorno real com "referência" e a data do preço; Gordon como "valor de referência".

## 8. Respostas aos pontos do 06 sobre FIIs
| Ponto do 06 | Resposta |
|---|---|
| Régua bruta × líquida | **Líquida**, declarada em §1–§2; sensibilidade bruta mostrada |
| g com fatia IPCA do gerencial | **Feito onde há fonte (3 fundos)**; nos outros 9 g = 1,5% fixo e confiança baixa; pedido aos especialistas |
| Fator contínuo, teto 1,00, sem bônus | Aceito (§2) |
| HGLG11 neutro | Aceito e **estendido (F4):** recorrente não oficial ⇒ neutro para HGLG11, HGRU11, XPML11 e RBVA11 |
| Gordon "acima do preço" (texto errado) | Corrigido: é **abaixo nos 12**; explicação Ke bruto × régua líquida em §4; decisão única do dono |
| JURO11: cobertura em 12 meses | Corrigido (§0 item 6, §5, §10) |
| HGLG11: VP 166,91 × preço pós-fusão | Marcado "pro forma, não confirmado" (§3A) |
| Gordon não é "preço-teto" | Aceito: "valor de referência" |
| Papel: sem limiar 0,85; neutro sem composição | Aceito (§5) |
| Expoente 2 e bônus de 1,25 | Retirados |
| LVBI11 fora das simulações | Feito (12 tijolos) |
| Uma só base de Rf e inflação | Folha em §1; **03 sem conexão, pendente de confirmação do CEO com o 03** |

## 9. Não confirmado e pendências
- **Fatia IPCA/IGP-M de 9 dos 12 tijolos**; NOI, cap rate, VP ajustado e custo de reposição da carteira de todos (só transações).
- **Recorrente oficial** de HGLG11 (estimado), XPML11 (estimado), HGRU11 (estimado ~0,85 após dezembro), RBVA11 (~0,062 após a venda): os spreads deles são **indicativos** e o fator é **neutro** (regra única). **VP do informe de dezembro do HGLG11 (pós-14/12): não confirmado.** **Cobertura do JURO11 em 12 meses** depende do recorrente oficial do gerencial (o cadastro traz só a base de R$ 0,75).
- **Isenção de IR do FII** e seus requisitos na edição 2027: Leao/Fisco. Sem ela a régua líquida não vale.
- Composição por indexador de CDII11, JURO11, IFRI11; AFHI11 de nov/26; duration e LTV de HGCR11 (46%), AFHI11, KNSC11, KNCR11 só por operação.
- Limites da escala do fator (+2,0/−1,0 pp), fricção de 1,0 pp, g de 1,5%, prêmio de crédito de 1,5 pp: **julgamento da mesa**, sem fonte oficial.
- Não consultei os especialistas de FIIs por `Agent` nesta rodada; usei as memórias deles (`conhecimento/fii-*.md`) com FNET e datas acima. **Conferência independente pedida ao Esquadro:** conta do benchmark líquido (5,55%), spreads da §4 e pesos.

## 10. Apanhado ANTES × DEPOIS por fundo (pedido do dono, 02/01/2027)
**Como ler.** (a) "Teto antes" = `teto` gravado em `carteira_dados.json` (Gordon recorrente × 0,80, Ke 14%, g 2%). O `21_teto_antes.md` mostra "sem dado" para os FIIs porque lê outro campo: o número existe e está aqui. (b) **Não há "teto novo" único para FII**: o Gordon vira só referência (§2). No lugar, o **preço de conforto** = preço em que o retorno real líquido iguala a NTN-B líquida + 2,0 pp (o limite em que o fator de preço é pleno; limite registrado em §2 antes de rodar). Acima dele o fator cai; o fundo não é bloqueado. (c) **Faixa** pelo recorrente: pessimista = recorrente × 0,90 (HGLG11 piso 0,84; JSRE11 0,44 sem a subordinada); base = recorrente do cadastro; otimista = o maior entre o recorrente e o pago, limitado a +8%. Papel: pessimista = rendimento ajustado ao ciclo − 1 pp; base = ajustado ao ciclo; otimista = sem queda de ciclo. (d) **"Depois" não é ordem de compra:** é o **sinal de preço** (favorável/neutro/caro) pela regra de §2. A recomendação continua do especialista do segmento (que pesa vacância, inquilino, alavancagem); onde os dois divergem, marquei ⚠ para o Comitê. Nada disto está no ar.
Tesouro do dia: IPCA+ 2040 a 7,26% (28/12/2026) = 5,6% real líquido; CDI líquido 6,8% real hoje.

| Fundo | Cotação (23–29/12) | Teto antes | Preço de conforto: pess. / base / otim. | Recomendação antes (especialista) | Sinal de preço depois | Confiança do dado | Por quê, em uma frase |
|---|---|---|---|---|---|---|---|
| HGLG11 | 149,72 | 84,86 | 110,82 / 137,21 / 148,19 | COMPRAR | neutro (fator 1,00 pela regra do recorrente estimado; sem ela 0,83) | Baixa | Paga 1,3 pp sobre a NTN-B líquida, mas o recorrente de 1,04 é estimativa, o P/VP 0,90 é pro forma de 30/11 (informe pós-fusão não confirmado) e a cota está 9% acima do preço de conforto |
| BTLG11 | 98,60 | 66,91 | 86,89 / 96,55 / 96,55 | COMPRAR | favorável (cota 2% acima do conforto) | Média | Logística com dívida quase nula e retorno real de 7,3%, um pouco acima do CDI líquido |
| HSLG11 | 78,76 | 60,38 | 78,42 / 87,13 / 87,13 | AGUARDAR | favorável ⚠ | Média | Barato pelo preço (retorno 8,6%), mas Casas Bahia em recuperação (22% da receita), alavancagem de 20,5% e 10,7% da área vaga em jan/27 |
| PMLL11 | 100,24 | 73,44 | 95,37 / 105,97 / 114,44 | AGUARDAR | favorável ⚠ | Média | Retorno de 8,1% com P/VP 0,83, mas o contrato de Tacaruna não está fechado e parcelas de aquisição somam ~19,5% do PL |
| HGBS11 | 18,00 | 10,04 | 13,03 / 14,48 / 15,64 | AGUARDAR | caro (cota 24% acima) | Média | Rende só 0,1 pp acima da NTN-B líquida e tem dívida de 22,9% do PL, com juros capitalizados no Jaraguá |
| XPML11 | 92,35 | 60,38 | 78,42 / 87,13 / 94,10 | COMPRAR | neutro, indicativo (fator 1,00 pela regra do estimado; cota 6% acima) | Baixa | Retorno de 7,0% sobre recorrente estimado (piso do guidance); sem o número oficial não corta nem premia o peso |
| HGRE11 | 111,89 | 69,36 | 98,17 / 109,07 / 109,07 | AGUARDAR | neutro (cota 3% acima) | Média | Retorno de 7,3%, mas 2027 traz ~R$ 462 mi de parcelas de compra e vacância de 7,9% |
| JSRE11 | 59,74 | 43,25 | 51,81 / 62,40 / 62,40 | COMPRAR | favorável (cota 4% abaixo) | Média | P/VP 0,59 e retorno de 8,0%, mas a renda da subordinada do JSRI deve cair de ~0,13 para ~0,06 até jun/27 (pessimista já a considera) |
| ALZR11 | 9,85 | 6,69 | 8,69 / 9,65 / 10,01 | COMPRAR | neutro-favorável (cota 2% acima) | Média | Contratos longos (WAULT 9,3) e vacância zero; retorno de 7,3% |
| HGRU11 | 119,30 | 62,83 | 81,59 / 90,66 / 97,91 | AGUARDAR | caro pelo preço (cota 32% acima), mas fator 1,00 pela regra do estimado | Baixa | Retorno de 5,2% fica abaixo do CDI líquido; o recorrente após dezembro (~0,85) é estimativa e a dívida sobe para ~15%: vale o AGUARDAR do especialista, o peso não é cortado por número não oficial |
| RBVA11 | 7,62 | 5,38 | 7,86 / 8,73 / 9,43 | AGUARDAR | favorável ⚠ mas indicativo (recorrente pós-venda é cálculo da mesa; fator 1,00) | Baixa | Retorno de 8,9% no papel, mas 33,9% da receita vence em 2029 e a venda de São Luís traz opção de recompra |
| KNRI11 | 158,50 | 73,85 | 95,90 / 106,55 / 115,08 | AGUARDAR | caro (cota 49% acima; fator 0,30) | Média | Retorno de 4,3%, abaixo da NTN-B líquida; o recorrente só voltou a 0,905 em nov/26 |
| HGCR11 | 89,53 | 78,34 | 81,81 / 90,57 / 102,27 | COMPRAR | favorável (cota 1% abaixo do conforto) | Média | Retorno de 11,4% contra NTN-B nominal líquida de 9,8% (exigindo 1,5 pp de crédito, fica neutro); trava livre (P/VP 0,91); spread médio da carteira caiu sem explicação |
| KNSC11 | 8,63 | 7,10 | 7,31 / 8,10 / 9,27 | AGUARDAR | neutro-caro (cota 7% acima; fator 0,81) | Média | Retorno de 10,6% fica 0,7 pp abaixo do exigido; P/VP 0,97 |
| AFHI11 | 93,52 | 64,46 | 63,07 / 71,63 / 84,16 | AGUARDAR | caro (fator 0,30) | Média (out/26) | Cobertura de 81% e retorno de 8,6% sobre o preço |
| KNCR11 | 104,31 | 77,52 | 73,10 / 82,19 / 101,20 | AGUARDAR | **TRAVADO** P/VP 1,02 | Média | Trava do dono; rende 8,9% sobre o preço depois do ciclo, abaixo da NTN-B líquida |
| CDII11 | 91,37 | 81,60 | sem composição | COMPRAR | neutro (sem dado) | Baixa | Sem a composição oficial não calculo o ajuste do ciclo; P/VP 0,94 e cobertura 100% |
| JURO11 | 93,55 | 61,20 | sem composição | AGUARDAR | neutro (sem dado) | Baixa | Em novembro não distribuiu por política do fundo (cota acima de R$ 100); em 12 meses pagou R$ 8,50 contra recorrente-base de R$ 9,00 (~106%, indicativo); duration 3,0 anos |
| IFRI11 | 85,82 | 81,60 | sem composição | RADAR | neutro (sem dado) | Baixa | Só monitorado; VP de dezembro e exposição por emissor não confirmados |
| LVBI11 | — | — | — | — | extinto | — | Fundido no HGLG11 em 14/12/2026 (troca 0,73155207316): sair do radar |
⚠ = o sinal de preço é favorável e o especialista diz AGUARDAR (HSLG11, PMLL11, RBVA11) ou o contrário (HGLG11, XPML11). **Não acato o sinal de preço contra o risco que o especialista descreveu**: o Comitê decide.

## 11. Pedido sobre BBAS3, KLBN4, SAPR4, ITSA4 e ALUP4 (o que posso e o que não posso fazer nesta mesa)
- Esses cinco são **ações**: o lucro sustentável do BBAS3 (cenário ruim do agro, Basileia/CET1, ROE de 4,96% × 18,3% de média de 5 anos) exige ler DFP/ITR, nota explicativa de provisões e o Pilar 3 do banco, e o método de banco é do card 03 com o especialista de bancos. **Não produzi número** para eles: eu não teria fonte lida por esta mesa, e inventar um lucro sustentável seria o erro que a regra 1 proíbe. Peço ao CEO que encaminhe ao 03 (e ao especialista de bancos) com a instrução do dono: lucro sustentável pelos documentos, cenário ruim de agro e Basileia, confiança declarada, sem subir o teto só porque o dono achou baixo.
- O que posso afirmar do meu lado, e que vale como **diagnóstico do mesmo tipo de problema**: (1) o teto gravado dos FIIs também usa **uma âncora só** (Gordon sobre o recorrente de um mês, com g de 2% para todos) e nunca é alcançado; (2) o recorrente de HGLG11, XPML11 e HGRU11 é **estimativa**, equivalente a um DPA de um semestre nas ações; (3) por isso o método v2 marca confiança baixa, mostra faixa e não usa o Gordon como teto.

```json
{
  "fiis_v2": {
    "data": "2027-01-02",
    "folhaMacro": { "ntnbReal": 0.072, "ipcaLongo": 0.04, "ipcaMedio27a29": 0.0448, "selicMedia3a": 0.1142, "cdiHoje": 0.1365, "ir": 0.15, "ntnbRealLiquida": 0.0555, "fontes": "Tesouro 28/12/2026; Focus 18/12/2026; Copom 283" },
    "regua": "retorno real implicito (isento) menos NTN-B real liquida",
    "fator": { "maximo": 1.0, "minimo": 0.3, "limiteSuperiorPp": 2.0, "limiteInferiorPp": -1.0, "neutros": ["HGLG11", "HGRU11", "XPML11", "RBVA11", "CDII11", "JURO11", "IFRI11"] },
    "tijolo": { "RBVA11": [3.3, 1.00], "HSLG11": [3.1, 1.00], "PMLL11": [2.6, 1.00], "JSRE11": [2.4, 1.00], "BTLG11": [1.8, 0.95], "ALZR11": [1.8, 0.95], "HGRE11": [1.8, 0.95], "XPML11": [1.4, 1.00], "HGLG11": [1.3, 1.00], "HGBS11": [0.1, 0.55], "HGRU11": [-0.4, 1.00], "KNRI11": [-1.3, 0.30] },
    "papel": { "HGCR11": 1.00, "KNSC11": 0.81, "AFHI11": 0.30, "KNCR11": "TRAVADO", "CDII11": 1.00, "JURO11": 1.00, "IFRI11": 1.00 },
    "levarAoComite": ["regua liquida de IR (com reconfirmacao Leao/Fisco)", "fator 0,30-1,00 sem bonus", "abaixoTeto de FII por spread e P/VP", "Gordon como valor de referencia", "confianca do dado como numero separado"],
    "decisaoDoDono": ["margem de 20% nos FIIs", "Ke abaixo de 13% pela isencao (nao proposto)"],
    "pendente": ["VP do informe pos-14/12 do HGLG11", "cobertura 12m oficial do JURO11", "fatia IPCA de 9 tijolos", "cap rate/NOI/custo de reposicao", "recorrente oficial HGLG11/XPML11/HGRU11", "composicao CDII11/JURO11/IFRI11", "confirmacao da folha macro com o card 03"]
  }
}
```

## FIM DO PARECER
