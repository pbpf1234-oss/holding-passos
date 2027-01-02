# Card 02 — Mesa Ações Qualitativo: auditoria contábil das 15 ações e qualidade × risco separados (02/01/2027)

**Só estudo.** Não alterei `premissas.json`, `valuation.ps1`, `motor_aporte.js`, `carteira_dados.json`, `app.js`, `styles.css` nem `sw.js`. Nada muda no ar antes do Comitê e do sim do dono. Único arquivo criado por mim no repositório: este parecer (as contas ficaram em rascunho fora do repositório).

**O que muda no meu trabalho com `REGRAS_VIGENTES.md` (confirmação do §4):** (1) cada ação passa por uma auditoria do dado antes de eu usar lucro, caixa, dívida ou dividendo, separando o recorrente do não recorrente trimestre a trimestre; (2) o veredito do dado fica escrito à parte ("aprovado", "aprovado com ressalva" ou "em revisão") e eu entrego quatro coisas separadas por ação: qualidade, risco, preço e confiança do dado; (3) toda afirmação tem documento e período, e o que eu não li (notas explicativas, parecer do auditor por inteiro) aparece como "não verificado".

---

## 0. Resumo em uma página

1. **Placar do dado:** 0 aprovadas sem ressalva · **12 aprovadas com ressalva** · **3 em revisão: BBAS3, KLBN4 e SAPR4**. Nenhuma foi "reprovada" no sentido de bloqueio: a Regra Suprema continua valendo, "em revisão" significa teto mostrado como faixa e não como ponto, e o peso continua a ser do `consenso`.
2. **BBAS3 (pedido do dono):** o teto de R$ 4,26 nasce de perpetuar o pior momento, e isso é um erro de método, não de gosto. Mas o achado mais forte é outro, **tirado da DRE da CVM**: o lucro antes do imposto do BBAS3 foi **R$ 27,7 bi em 2024, R$ 5,6 bi em 2025 e R$ 0,58 bi nos 9 meses de 2026** (3T26 isolado: **−R$ 2,15 bi**). O lucro líquido de 2025–26 é sustentado por crédito de imposto (R$ 11,2 bi em 2025; R$ 7,6 bi em 9M26). Lucro sustentável que eu defendo: **R$ 17,7 bi (ROE 9,5%, LPA R$ 3,10) como base, R$ 9 bi como cenário ruim do agro/Basileia, R$ 26 bi como bom. Confiança: BAIXA (30/100).** Com a base o teto fica em **R$ 13 a 16, ou seja, perto do preço (R$ 14,92), não acima**: não subi o teto por achar baixo, e AGUARDAR continua (§6).
3. **Correção ao parecer 03 (§4 dele):** os números "lucro antes do imposto 3,11 · 3,26 · 1,77 bi" por trimestre são o **lucro líquido** (conta 3.07 da DRE). O lucro antes do imposto da CVM é **1,02 · 1,70 · −2,15 bi** (1T26, 2T26, 3T26). Isso também explica por que o "−R$ 832 mi" do 06 não bateu: é outro recorte (gerencial), e o contábil é pior.
4. **KLBN4:** o LPA de R$ 0,011 (teto zero) vem de uma janela de 12 meses que contém o 1T26 (prejuízo de R$ 530 mi para o controlador) e um 4T25 fraco. Os dois últimos trimestres (2T26 e 3T26) dão **LPA anualizado de R$ 0,17**; faixa de R$ 0,01 a R$ 0,26 (§7.2).
5. **SAPR4:** o lucro "ajustado" de R$ 1,83 bi não se reconcilia com a CVM (9M26: ajustado R$ 1.348 mi contra contábil R$ 151 mi: R$ 1,2 bi de ajustes em 9 meses). Há um ganho único no 1T25 (+R$ 1,2 bi de lucro no trimestre) e uma perda única no 2T26 (−R$ 505 mi). Ritmo limpo: **LPA ≈ R$ 0,86** (faixa R$ 0,34 a R$ 1,21). O fluxo de caixa de 2025 traz **+R$ 3,3 bi de variação de capital de giro que não se repete** (é o que derrubou a dívida de R$ 4,8 para R$ 1,8 bi).
6. **Dividendo pago com dívida** (FCL menor que dividendo pago em 2025): VALE3, PETR4, CMIG4, EGIE3, WEGE3 (este com folga de caixa) e ABEV3 (com o caixa da casa, não com dívida). §3 e §4.
7. **Diluição real:** EGIE3 (+24% em ações com a oferta de 17/07/2026 e +40% antes, provavelmente bonificação), BBDC3 (+5,7% com o aumento de R$ 10 bi de out/2026). LPA histórico da CVM **não é ajustado** por bonificação e desdobramento (BBAS3, WEGE3, ITSA4, CMIG4, PSSA3): qualquer média de LPA de vários anos precisa disso antes.
8. **Cadastro × CVM:** `roe5a` do BBAS3 (0,183) **é o da ITSA4**; pela CVM é 14,0% (PL de fim de ano) ou 14,6% (PL médio). Nos outros 13 o `roe5a` bate com a CVM dentro de 1 a 3 pontos (KLBN4 é a exceção: 34% na CVM).

---

## 1. Escopo, fontes e limites

- **Documentos oficiais usados hoje:** CVM dados abertos, **DFP 2024 e 2025** e **ITR 2026** (baixei os arquivos `dfp_cia_aberta_2024/2025.zip` e `itr_cia_aberta_2026.zip`; fluxo de caixa `DFC_MI/MD`, DRE e BP consolidados; SAPR4 usa o individual porque não publica consolidado), mais `fundamentos/<T>.json` (mesma fonte, já calculada), `premissas.json`, `proventos_eventos.json`, `analises/<T>.json` (dossiê de governança dos especialistas) e `conhecimento/acoes-bancos.md`. Liquidação de cada número: ação, período e arquivo estão nas tabelas.
- **Não li nesta rodada:** notas explicativas, parecer do auditor por inteiro (só o que os dossiês dos especialistas já registraram), PDFs de release. Onde a resposta dependia disso, escrevi "não verificado". **Não consultei os especialistas por setor** com `maestri ask` (as contas saíram da CVM; as perguntas abertas estão no §9).
- **Regra do teste "dividendo × caixa":** FCL = caixa operacional − compra de imobilizado/intangível/plantio (DFC 2025). Juros e arrendamentos estão no financiamento; por isso mostro também "FCL após juros e arrendamento". Banco e seguradora não têm FCL comparável: uso dividendos recebidos e pagos.

---

## 2. Quadro do dado por ação (semáforo: 🟢 ok · 🟡 atenção · 🔴 problema)

| Ação | Lucro recorrente | Caixa (CFO, FCL) | Dívida | Diluição | Dividendo × caixa | ROE | Cadastro × CVM | Veredito do dado |
|---|---|---|---|---|---|---|---|---|
| KLBN4 | 🔴 12m contaminado (1T26) | 🟡 FCL após juros R$ 0,95 bi | 🟡 5,1× (3,6× aj.) | 🟡 +10% ações em 2024 | 🟡 118% do FCL | 🔴 TTM 0,7% | 🟡 roe5a 28,9 × 34,1 | **EM REVISÃO** |
| CMIG4 | 🟡 2 trimestres altos | 🔴 FCL −R$ 2,4 bi | 🟡 0,9× → 2,0× | 🟡 bonificações | 🔴 pago com dívida | 🟢 | 🟡 LPA 1,41 × 1,93 | aprovado c/ ressalva |
| BBAS3 | 🔴 93% do lucro 9M26 é crédito de imposto | n/a banco | n/a | 🟡 bonificação 2024 | 🟢 payout 25% | 🔴 TTM 5,9% | 🔴 roe5a copiado; VPA 31,63 × 32,61 | **EM REVISÃO** |
| WEGE3 | 🟢 11 trimestres estáveis | 🟢 FCL R$ 3,8 bi | 🟢 caixa líquido | 🟡 bonificação 2021 | 🟡 143% do FCL (antecipação) | 🟡 PL caiu R$ 4,8 bi | 🟢 | aprovado c/ ressalva |
| ITSA4 | 🟡 ganho Itautec, efeito Aegea | 🟡 caixa é o JCP/dividendo recebido | 🟢 0,17× | 🟡 +33% em 5 anos | 🟡 pagou 115% do lucro (extra) | 🟢 | 🟢 | aprovado c/ ressalva |
| ABEV3 | 🟢 | 🟢 FCL R$ 19,9 bi | 🟢 caixa líquido | 🟢 | 🟡 132% do lucro, pelo caixa da casa | 🟢 | 🟢 | aprovado c/ ressalva |
| BBDC3 | 🟢 lucro antes do imposto sobe | n/a banco | n/a | 🟡 +5,7% (out/26) | 🟢 | 🟢 13,4% | 🟡 LPA × VPA em bases de ações diferentes | aprovado c/ ressalva |
| VALE3 | 🔴 4T25 −R$ 23,2 bi no 12m | 🔴 FCL após Samarco R$ 2,6 bi | 🟡 0,9× → 1,55× | 🟢 recompras | 🔴 dividendo 7,5× o FCL | 🔴 TTM 1,1% | 🟡 LPA 5,08 não é 12m | aprovado c/ ressalva (confiança baixa) |
| EGIE3 | 🟡 ganho de R$ ~1,2 bi no 2T26 | 🟡 FCL R$ 0,75 bi | 🟡 2,3× → 3,3× | 🔴 +73% em 21 meses | 🔴 3,7× o FCL | 🟡 cai com o PL maior | 🟡 LPA ajustado do release | aprovado c/ ressalva |
| FLRY3 | 🟢 | 🟢 | 🟢 1,5× | 🟡 fusão 2022–23 | 🟢 81% | 🟢 | 🟢 | aprovado c/ ressalva (leve) |
| PSSA3 | 🟢 | n/a seguradora (CFO 40% do lucro) | n/a | 🟢 | 🟢 | 🟢 22% | 🟡 LPA 4,41 é run-rate do 3T26 | aprovado c/ ressalva |
| PETR4 | 🟡 2T–3T26 em pico | 🔴 FCL após arrendamento R$ 28,9 bi | 🟡 1,0× | 🟢 | 🔴 157% do FCL | 🟡 27,8% no pico | 🟡 LPA 7,91 é média 2024–25 | aprovado c/ ressalva |
| BBSE3 | 🟢 | 🟢 dividendos recebidos R$ 5,6 bi | n/a | 🟢 | 🟡 92% do lucro | 🟡 ROE 68% é política de distribuição | 🟢 | aprovado c/ ressalva (leve) |
| SAPR4 | 🔴 ganho 1T25 e perda 2T26; ajustado não reconcilia | 🔴 +R$ 3,3 bi de giro em 2025 | 🟡 queda pontual | 🟢 | 🟡 DPA 12m não provado | 🔴 TTM 4,1% | 🔴 LPA 1,21 × 0,34; DPA | **EM REVISÃO** |
| ALUP4 | 🟡 lucro societário × regulatório | 🟡 CFO R$ 2,0 bi = juros + dividendo | 🟡 3,1× | 🟢 | 🟡 payout 21% (mínimo da série) | 🟡 10,7% | 🟡 LPA 0,70 a 1,19 | aprovado c/ ressalva |

---

## 3. Caixa de 2025 (DFP 2025, consolidado, R$ milhões)

"FCL" = caixa operacional − imobilizado/intangível/plantio. "Após juros e arr." tira também juros e arrendamentos que a empresa lança no financiamento.

| Ação | CFO | Capex (o que entrou) | FCL | Após juros e arr. | Dividendos/JCP pagos | Dividendo ÷ FCL | Leitura |
|---|---|---|---|---|---|---|---|
| KLBN4 | 6.396 | 2.832 (1.762 + plantio 1.070) | 3.564 | 951 | 1.122 | 118% | pago com o FCL depois dos juros; aporte dos não controladores R$ 3.614 (financiamento) |
| CMIG4 | 4.077 | 6.464 (infra 5.386 + 699 + 379) | −2.387 | n/c | 3.968 | — | pago com dívida (captação líquida +6.640) |
| WEGE3 | 6.451 | 2.691 | 3.760 | n/c | 5.385 | 143% | antecipação de dividendos de dez/2025 (RI: 3 parcelas extraordinárias de R$ 0,4128); dívida líquida captada +1.017 |
| ITSA4 | 166 | 931 | — | — | 18.906 | — | caixa vem de JCP/dividendos recebidos: **R$ 18.640** (113% do lucro); pagou R$ 18.906 |
| ABEV3 | 24.450 | 4.590 | 19.860 | 15.604 | 20.464 (+ recompra 1.861) | 103% (143% após juros e arr.) | caixa líquido caiu de R$ 26,4 para R$ 16,9 bi (−9,5 bi) |
| VALE3 | 48.765 | 33.390 | 15.375 | 2.649 (após Samarco 12.726) | 19.971 | 130% (754% após Samarco) | pago com dívida: captação líquida +18.224 e títulos subordinados +3.957 |
| EGIE3 | 3.346 | 2.596 (1.752 + concessões 844) | 750 | n/c | 2.741 | 365% | aquisições R$ 2.286 também; dívida líquida captada +2.408 |
| FLRY3 | 2.134 | 506 | 1.628 | 633 | 513 | 32% (81% após juros e arr.) | coberto |
| PSSA3 | 1.368 | 542 | — | — | 1.190 (+ recompra 251) | — | seguradora: "Outros" −1.553 no CFO sem explicação na DFC |
| PETR4 | 200.333 | 108.714 | 91.619 | 28.871 (arrendamento 52.437 + juros 10.311) | 45.205 | 49% (157% após arr. e juros) | diferença paga com captação líquida +11.0 bi |
| BBSE3 | 3.711 | — | — | — | 8.274 | — | recebeu R$ 5.628 de dividendos/JCP + CFO 3.711 = 9.339: cobre |
| SAPR4 | 7.060 (inclui **+3.309 de giro**) | 2.615 | 4.445 (1.137 sem o giro) | 467 | 413 | 93% (88% do FCL limpo após juros e arr.) | ver §7.3 |
| ALUP4 | 2.018 ("caixa gerado" −706; giro +2.867) | 102 | — | — | 876 | — | juros pagos 1.183 + dividendos 876 = 2.059 ≈ CFO |
| BBAS3 / BBDC3 | banco: fluxo operacional não mede | — | — | — | 9.375 / 11.834 | — | BBAS3 pagou 68% do lucro de 2025 (o payout de 2026 é 25%) |

---

## 4. Auditoria por ação

Formato: o que é recorrente, o que não é, o que o caixa diz, dívida, diluição, auditor e partes relacionadas (só o que os dossiês registram) e o que falta.

### KLBN4 — EM REVISÃO
- **Lucro:** lucro dos controladores por trimestre (CVM): 4T25 R$ 81 mi · 1T26 **−R$ 530 mi** (EBIT −R$ 190 mi mesmo com ganho de ativo biológico de +R$ 550 mi: operação perdeu dinheiro; a premissa cita caldeira de Otacílio Costa parada, valor e seguro **não confirmados**) · 2T26 R$ 277 mi · 3T26 R$ 241 mi. TTM R$ 69 mi = LPA 0,011. O **consolidado** é R$ 451 mi: **85% dele fica com os não controladores** (R$ 382 mi; em 2024 e 2025 eram 12 a 16%). Os não controladores aportaram R$ 3,6 bi em controladas em 2025 (DFC 6.03.06). Quem são e como o resultado é dividido: **não confirmado** (nota explicativa).
- **Caixa:** CFO R$ 6,4 bi (94% do EBITDA). Capex R$ 2,8 bi. Juros pagos R$ 2,1 bi. Depois de juros e arrendamentos sobra R$ 0,95 bi = R$ 0,155 por ação.
- **Dívida:** líquida R$ 25,5 bi; 5,1× o EBITDA contábil de 12m e 3,6× o "ajustado" (CVM); o release diz 3,3× (dívida líquida R$ 24,0 bi e EBITDA ajustado R$ 7,3 bi): três conceitos, todos acima de 3×.
- **ROE:** `roe5a` 0,289 no cadastro × 34,1% (PL de fim) ou 37,9% (PL médio) pela CVM, inflado por 2021–22 (pico de celulose). TTM 0,7%.
- **Auditor:** PwC (dossiê: contas de 2025 recomendadas pelo comitê de auditoria). Ressalva: não verificada.
- **Veredito:** EM REVISÃO por causa da janela (o 12m não mede o negócio), **não** por suspeita de fraude. Lucro sustentável em §7.2.

### CMIG4 — aprovada com ressalva
- **Lucro:** contábil 12m R$ 5,5 bi (LPA 1,93) × recorrente do cadastro R$ 4,0 bi (LPA 1,41). Dois trimestres destoam do patamar de R$ 0,8 a 1,2 bi: **4T25 R$ 1.875 mi** e **3T26 R$ 1.717 mi** (EBIT 2,5 e 2,3 bi); 3T24 também (EBIT R$ 4,6 bi). Natureza do R$ 329,5 mi do fato relevante das usinas: não confirmada (premissa).
- **Caixa:** FCL −R$ 2,4 bi em 2025 (R$ 5,4 bi de investimento em infraestrutura de distribuição). Dividendos de R$ 4,0 bi foram pagos com dívida (captação líquida +R$ 6,6 bi). Dívida líquida/EBITDA **0,89× (2024) → 2,03× (2025)**; o release fala em 2,43× (ajustado).
- **Diluição:** ações 1.518 mi (2020) → 2.861 mi (2024): bonificações. LPA histórico da CVM não ajustado.
- **Governança (dossiê):** três presidentes em 8 meses; comitê de auditoria discutiu incidente cibernético e o aditivo com a Renova; atas não lidas. Auditor KPMG.

### BBAS3 — EM REVISÃO
Ver §6, que é o caso do dono. Resumo do dado: lucro antes do imposto (CVM consolidado) **2024 R$ 27,7 bi · 2025 R$ 5,6 bi · 9M26 R$ 0,58 bi**; crédito de imposto **2024 R$ 1,5 bi · 2025 R$ 11,2 bi · 9M26 R$ 7,6 bi**; 3T26 isolado: antes do imposto **−R$ 2,15 bi**, imposto +R$ 3,92 bi, lucro R$ 1,77 bi.

### WEGE3 — aprovada com ressalva (a mais limpa)
- **Lucro:** 11 trimestres seguidos entre R$ 1,38 e 1,76 bi consolidados (controladores R$ 1,33 a 1,69 bi). Sem não recorrente visível. LPA cadastro 1,49 = CVM 1,494.
- **Caixa:** FCL R$ 3,76 bi contra dividendos de R$ 5,39 bi: a diferença vem de **antecipação de dividendos de 2026 para dez/2025** (RI WEG: 3 parcelas extraordinárias de R$ 0,4128) e de R$ 1,0 bi de dívida captada. O DPA de 2026 no livro (R$ 0,3993) é **baixo por causa da antecipação**: **fecha a dúvida do 03** (§7 dele), o cadastro usa o "recorrente" R$ 1,2121 com esta conta.
- **ROE:** PL dos controladores **caiu de R$ 22,2 bi para R$ 17,4 bi em 2025** (−R$ 4,8 bi) mesmo com lucro de R$ 6,4 bi e dividendos de R$ 5,4 bi; a conta fecha com ~−R$ 5,8 bi em "outros" (provável variação cambial na conversão das subsidiárias; **não confirmado**, exige a DMPL). ROE de 2025 (36,6%) é inflado pela base menor; TTM 31,4%.
- **Ações:** 2.098 → 4.196 mi em 2021 (bonificação): LPA de 2020 não é comparável.
- **Governança (dossiê):** fato relevante 15/12/2026 redefiniu o grupo de controle (WPA com 50,1%; familiares com 14,1% saíram do grupo); sem venda anunciada. Auditor: não verificado.

### ITSA4 — aprovada com ressalva
- **Lucro:** é quase todo **equivalência patrimonial** (EBIT de R$ 19,6 bi no 12m; receita de R$ 8,7 bi é das investidas consolidadas). Itens não recorrentes do 9M26 já identificados pelo especialista: **ganho de R$ 851 mi de êxito judicial da Itautec** e efeito contábil **Aegea R$ 182 mi** no 3T26. 2T26: resultado financeiro +R$ 583 mi e IR −R$ 294 mi (pico). O LPA do cadastro (1,63) é "recorrente" (R$ 18,3 bi); CVM contábil 12m 1,687. Bate.
- **Caixa:** CFO é só R$ 166 mi; o caixa da holding é o **JCP/dividendo recebido: R$ 18.640 mi em 2025 (113% do lucro)**, e ela **pagou R$ 18.906 mi (115%)**, incluindo o extraordinário de dez/2025 (R$ 0,775364 por ação; fora da janela de 12 meses desde 09/12/2026). Conclusão: o DPA de R$ 0,351 (22% do lucro) é o ordinário e o caixa sobra; **o Bazin sobre esse DPA mede a retenção, não o preço** (§7.4).
- **Dívida:** líquida R$ 3,6 bi, 0,17× o EBITDA: confortável.
- **Diluição:** ações 8.411 → 11.207 mi (+33%; bonificações): LPA antigo não ajustado. Integralização de capital de R$ 483 mi em 2025.
- **Auditor:** **BDO RCS desde 28/04/2025** (troca recente; honorários R$ 282 mil em 2025). Sinal, não alarme. Ressalva não verificada. `roe5a` 0,183 bate com a CVM (17,7 a 18,5%): o BBAS3 é que copiou o número.

### ABEV3 — aprovada com ressalva
- **Lucro:** estável (R$ 15 a 16 bi controladores desde 2021). LPA 1,02 = CVM 1,021.
- **Caixa:** FCL R$ 19,9 bi; após juros financeiros e arrendamentos R$ 15,6 bi. Dividendos R$ 20,5 bi + recompra R$ 1,9 bi > FCL: o caixa líquido caiu R$ 9,5 bi em 2025. **Payout de 2025 = 132% do lucro**; o de 2026 (DPA 0,5313) é 52%: o dividendo sustentável é o de 2026, não o de 2025 (o próprio cadastro diz que 2025 teve extraordinário).
- **Imposto:** alíquota efetiva **5% · −5% · 1% · 24% · 18%** (2021 a 2025). A fatia baixa vem de incentivos; "parte sustentável do imposto abaixo da DRE" está em "não confirmado" no cadastro. Se a alíquota voltar a 24–30%, o lucro cai de 4% a 12%.
- **Partes relacionadas (dossiê):** o grupo controlador é fornecedor, licenciante e cliente (royalties, contrato BEES de 22/12/2025 não lido): vigiar o preço dessas transações. Auditor: não verificado.

### BBDC3 — aprovada com ressalva
- **Qualidade do lucro (CVM):** lucro antes do imposto **R$ 16,9 bi (2024) → R$ 21,0 bi (2025) → R$ 22,8 bi só nos 9M26**, imposto de 12,5% em 9M26. Ao contrário do BBAS3, **o lucro vem da operação**, não de crédito de imposto.
- **Cadastro:** LPA 2,46 (release) está **sobre as ações de antes do aumento** (CVM 26,15 bi ÷ 10.571 mi = 2,474); o VPA 17,76 usa as **ações depois do aumento** (11.175,6 mi). Mistura de bases. LPA pro forma sem render o capital novo: **26,15 ÷ 11.175,6 = 2,34** (−5%). O PL dos controladores da CVM é R$ 195,05 bi (VPA 18,45 nas ações de antes); o release diz R$ 188,475 bi: **diferença de R$ 6,6 bi não explicada**. Para o Bazin e o P/L, pedir a conta consistente ao Arauto.
- **Governança (dossiê):** o presidente do Conselho (Trabuco) renunciou (FR 18/12/2026) após indicação a ministro; 7 renúncias de diretores entre 26/06 e 03/12. KPMG desde 2011; não vi ressalva (parecer não lido inteiro).

### VALE3 — aprovada com ressalva, confiança baixa
- **Lucro:** 4T25 **−R$ 23,2 bi** (lucro antes do imposto −R$ 11,6 bi **e** imposto de −R$ 11,6 bi: impairment de níquel de US$ 3,5 bi e IR diferido de US$ 2,8 bi, pelo release registrado no cadastro). Trimestres seguintes: **1T26 R$ 10,0 bi · 2T26 R$ 6,8 bi · 3T26 R$ 6,4 bi** (declinante: −36% em 2 trimestres). Explica os "R$ 17,5 bi de imposto sobre R$ 18,1 bi" que o 03 estranhou: é o efeito do 4T25 no 12m. TTM R$ 2,2 bi = LPA 0,54 é **não recorrente**; o recorrente anualizado dos últimos 3 trimestres daria LPA 7,6 (pico) e do 3T26 isolado LPA 6,3; o cadastro usa **5,08 = mediana de 10 anos de LPA reportado**: é conservador em relação ao ritmo atual, mas não é um número do período.
- **Caixa:** FCL R$ 15,4 bi; pagamentos da Samarco de R$ 12,7 bi (investimento); sobra R$ 2,6 bi para pagar **R$ 20,0 bi de dividendos**: pago com dívida. Dívida líquida/EBITDA 0,62× (2023) → 0,90 → 1,25 → **1,55×** no 12m.
- **Dividendo:** caixa de 2025 = R$ 4,68 por ação; declarado em 2026 = R$ 2,03 (corte de 57%); o campo `proventosDeclarados` da CVM vem **zerado** para a VALE3 em todos os anos (payout 0 na base: **erro de extração** do `fundamentos.js`, que não deve alimentar payout nem indicador).
- **Partes relacionadas (dossiê):** 33 transações no FRE, as maiores com MRS (R$ 25,3 bi de contrato) e VLI. Auditor: não verificado.

### EGIE3 — aprovada com ressalva
- **Lucro:** 2T26 lucro R$ 1,96 bi com resultado financeiro **+R$ 1.046 mi** (nos outros trimestres é −R$ 0,5 a −0,8 bi): ganho de ~R$ 1,2 bi **não recorrente**, natureza não confirmada. Lucro ajustado do release 12m R$ 2,93 bi (LPA 2,07) contra contábil R$ 3,94 bi: o cadastro usa o ajustado, correto.
- **Diluição real:** ações **816 → 1.142 → 1.416 mi**: a primeira etapa (+40%) parece bonificação (DFC 2025 sem aporte); a segunda (+24%) é a **oferta de 17/07/2026** (PL dos controladores +R$ 8,6 bi). LPA caiu de 5,25 (2024, nas ações de então) para 2,78; na base atual de ações o LPA de 2024 seria 3,02.
- **Caixa:** FCL R$ 0,75 bi (capex R$ 1,75 bi + concessões R$ 0,84 bi) e aquisições R$ 2,29 bi contra dividendos de R$ 2,74 bi. Dívida líquida/EBITDA **2,25× → 3,30×**; release 3,1×.
- **ROE:** `roe5a` 0,302 é médio de 2021–25 com PL pequeno; TTM 18,5% (cadastro "parece alto"). **Auditor:** troca **EY → KPMG** (justificativa no FRE: "sinergias de auditoria do grupo"; a EY concordou); ressalva não verificada. Jirau passou por Comitê Especial Independente (FR 10/06/2026).

### FLRY3 — aprovada com ressalva (leve)
- **Lucro:** R$ 0,6 bi em 2024–25, 12m R$ 0,78 bi; LPA 1,44 bate. Crescimento vindo de fusão (ações 317 → 545 mi em 2022–23).
- **Caixa:** FCL R$ 1,6 bi; depois de juros e arrendamentos R$ 0,63 bi contra dividendos de R$ 0,51 bi: coberto. Payout de 2025 era 84% (DPA 0,948); o de 2026 (0,7212) é 50%.
- **Dívida:** 1,46× (CVM, com arrendamento); o release diz 1,0× sem arrendamento: conceitos diferentes.
- **Auditor:** troca **PwC → KPMG em 01/01/2026** (primeiro ano de KPMG; olhar ênfases do primeiro parecer). Sem controlador definido (Bradesco 24,8%).

### PSSA3 — aprovada com ressalva
- **Lucro:** R$ 3,4 bi (2025) e R$ 3,7 bi no 12m (LPA CVM 5,82). O cadastro usa **4,41 = 3T26 recorrente anualizado** (R$ 712,7 mi × 4), não 12 meses: está 24% abaixo da CVM. É prudente, mas deve ser rotulado "ritmo do 3T26" (o próprio cadastro diz que o 12m de R$ 5,26 "está alto" por falta do 4T25 recorrente).
- **Caixa:** CFO R$ 1,37 bi = 40% do lucro, com "Outros" de −R$ 1,55 bi na DFC sem explicação (impostos e sinistros a pagar, **não confirmado**). Em seguradora o CFO não mede a qualidade do lucro; o indicador é resultado de subscrição e financeiro, que a CVM não traz separados na nossa base.
- **Auditor:** **EY desde 22/12/2021**, relatório **sem ressalva** na DFP 2025 e nos ITR de 2026, com **ênfase no ITR do 3T26** sobre o cancelamento do registro de uma controlada (texto cortado no dossiê: ler). Sinistralidade do auto: RI 51,9% × Exame 59,1% (fonte não oficial).

### PETR4 — aprovada com ressalva
- **Lucro:** 1T26 R$ 32,7 bi · **2T26 R$ 52,4 bi · 3T26 R$ 39,8 bi** (receita de R$ 169 bi, +37% sobre o 1T26). 12m R$ 140,4 bi = LPA 10,90, contra R$ 110,1 bi em 2025 e R$ 36,6 bi em 2024: **pico de ciclo**, não recorrente. O cadastro usa 7,91 (média 2024–25); o 03 usa mediana de 10 anos. Brent e câmbio do período **não estão na nossa base** (premissa do plano 2027–31 não lida).
- **Caixa:** FCL R$ 91,6 bi, mas **arrendamentos de R$ 52,4 bi** (plataformas) e juros de R$ 10,3 bi deixam **R$ 28,9 bi** contra dividendos de R$ 45,2 bi: 157%. Diferença paga com captação líquida de R$ 11 bi e caixa.
- **DPA:** o livro de 2026 traz R$ 5,11, que é o **ordinário R$ 3,89 + o extraordinário de R$ 1,2104 (data-com 07/12/2026)**; fecha a dúvida do 03 (§7). O extraordinário não é recorrente.
- **Contingências:** provisão para processos **US$ 4,16 bi em 30/09/2026 (era US$ 3,25 bi em 31/12/2025, +28%)**. Partes relacionadas concentradas em entes da União (normal em estatal). Auditor: não verificado.

### BBSE3 — aprovada com ressalva (leve)
- **Lucro:** R$ 2,0 a 2,4 bi por trimestre (equivalência das investidas); estável. LPA 4,73 = CVM.
- **Caixa:** recebeu R$ 5,5 bi de dividendos + R$ 0,15 bi de JCP, operação R$ 3,7 bi; pagou R$ 8,3 bi (92% do lucro). Confere.
- **ROE:** **68% a 87% não é retorno do negócio, é a distribuição quase total do lucro sobre um PL pequeno** (R$ 13,5 bi). A conta de ROE terminal do 03 (cai a 25%) é o tratamento certo. PL dos controladores subiu R$ 3,1 bi nos 9M26 por dividendo do 2S26 ainda não pago (valor por ação do dividendo de 15/02/2027: não confirmado).
- **Governança (dossiê):** conselheira independente indicada por minoritários renunciou em 23/10/2026 (substituta eleita em 16/12); renúncia de membro do comitê de auditoria em 18/11/2026, motivo não lido. Auditor: não verificado.

### SAPR4 — EM REVISÃO
Ver §7.3.

### ALUP4 — aprovada com ressalva
- **Lucro:** 12m controladores R$ 1,03 bi (LPA 1,04); os **não controladores ficam com 39% do consolidado** (R$ 662 mi de R$ 1,69 bi). Trimestres estáveis. Mas o **lucro societário inclui remuneração de ativo de contrato** (não é caixa até a RAP chegar): o cadastro cita faixa de LPA **0,70 (regulatório anualizado) a 1,19 (societário)**; sem reconciliação oficial (release original do 3T26 não relido).
- **Caixa:** CFO R$ 2,0 bi = 61% do EBITDA; "caixa gerado nas operações" é **−R$ 706 mi** e o que fecha o CFO é **+R$ 2,87 bi de variação de ativos e passivos** (recebimento de ativo de contrato). Juros pagos R$ 1,18 bi + dividendos R$ 0,88 bi = R$ 2,06 bi ≈ CFO: sem folga para crescer sem novo endividamento. Dívida líquida/EBITDA 3,06× (CVM).
- **Dividendo:** DPA recorrente 0,22 = 21% do LPA. Histórico de payout: 2022 46% · 2023 50% · 2024 25% · 2025 29%. O adicional de R$ 0,11 (dez/2025, arbitragem TNE) é não recorrente e está fora, correto.
- **Auditor:** KPMG contratada em 02/01/2024 (troca recente); ressalva não verificada. Partes relacionadas do descruzamento com a AXIA: não classificadas como relacionadas pelo fato relevante.

---

## 5. Qualidade × risco × preço × confiança do dado (quatro números separados)

Regras declaradas: **qualidade** = média dos 5 primeiros pilares de Buffett do cadastro (competência, moat, ROE/ROIC, owner earnings, gestão), **sem o pilar "preço vs. valor"** (é a mesma "qualidade pura" que o Prumo propôs; a nota de 17 critérios continua na tela). **Risco** = o do `consenso` gravado (não recalculei). **Preço** = preço ÷ teto v2 do 03 (`30_acoes_v2.md`, em estudo) e retorno implícito do 03 contra o Tesouro. **Confiança do dado (02)** = julgamento do card 02 sobre o §2 (não é fórmula; o 03 tem a dele, por regra, na mesma coluna para comparação).

| Ação | Qualidade (0–10) | Nota Buffett atual | Risco (consenso) | Teto de exposição | Preço ÷ teto v2 (03) | Confiança do dado (02) | Confiança (03) |
|---|---|---|---|---|---|---|---|
| WEGE3 | 8,8 | 7,8 | baixo | 5% | 4,34× | **80** | 75 |
| ABEV3 | 8,6 | 8,0 | baixo | 5% | 2,42× | **75** | 75 |
| ITSA4 | 8,2 | 8,0 | baixo | 7% | 1,41× | **65** | 60 |
| BBSE3 | 8,0 | 7,7 | temporário | 5% | 1,77× | **75** | 75 |
| PSSA3 | 7,4 | 7,2 | temporário | 4% | 1,63× | **65** | 75 |
| EGIE3 | 6,8 | 6,3 | temporário | 4,5% | 2,51× | **60** | 65 |
| BBDC3 | 6,4 | 6,7 | temporário | 3,5% | 1,15× | **65** | 75 |
| FLRY3 | 6,4 | 6,0 | temporário | 3% | 3,04× | **75** | 75 |
| SAPR4 | 6,4 | 6,3 | temporário | 3% | 1,01× (DCF; Bazin em revisão) | **25** | 40 |
| VALE3 | 6,2 | 6,0 | temporário | 3% | 1,72× | **55** | 65 |
| ALUP4 | 6,0 | 5,7 | temporário | 2,5% | 2,27× | **55** | 65 |
| PETR4 | 5,8 | 6,0 | alto | 2% | 1,97× (0,84× na janela de 7 anos) | **55** | 50 |
| CMIG4 | 5,6 | 5,5 | temporário | 3,5% | 1,51× | **60** | 65 |
| KLBN4 | 4,8 | 4,7 | temporário | 2% | 2,46× | **40** | 55 |
| BBAS3 | 3,8 | 3,8 | alto | 1% | 1,24× (em estudo) | **30** | 40 |

**O que a separação mostra** (e a nota única escondia):
- **Qualidade alta e preço alto:** WEGE3, ABEV3, ITSA4, BBSE3, PSSA3 (excelentes; o preço de hoje paga pouco pelo risco, segundo o 03). Não é defeito da empresa.
- **Preço perto do teto e qualidade média:** BBDC3 (1,15×) e SAPR4 (1,01×, mas com o dado em revisão). São as únicas onde o preço não é o problema; o dado precisa fechar.
- **Confiança do dado mais baixa que a do 03:** SAPR4, BBAS3, KLBN4 (−15), VALE3 e ALUP4 (−10), PSSA3 e BBDC3 (−10), CMIG4 e EGIE3 (−5); motivos nos §4 e §7. **Igual:** WEGE3 (+5), ABEV3, BBSE3, FLRY3. **Mais alta que a do 03:** ITSA4 (65 × 60) e PETR4 (55 × 50: a dependência da janela é real, mas o dado do 12m é oficial; o risco é de interpretação, não de dado).

---

## 6. BBAS3 — lucro sustentável pelos documentos oficiais (pedido do dono, 02/01/2027)

**A conclusão antes da conta:** o teto de R$ 4,26 (justo R$ 5,33) **está errado como método** e o dono tem razão em desconfiar; mas **subir o teto porque parece baixo seria o erro contrário**. Definido o lucro sustentável pela fonte, a base dá teto **R$ 13 a 16, próximo do preço de R$ 14,92**. Ou seja, o preço não está "muito barato": está **em torno do que um banco de ROE ~9,5% merece**, e o retorno que o preço promete (ROE de 7,8% a 8,5% implícito) fica **abaixo da média histórica de 14%**, mas **acima do que os 12 meses mostram (5,9%)**. Confiança: **baixa (30/100)**.

### 6.1 Por que o teto atual é R$ 4,26 e por que não é um número de valor
O motor projeta **para sempre** o ROE 12m do cadastro (LPA 1,57 ÷ VPA 31,63 = 4,96%) contra Ke 15% e g 3%. Em lucro residual, valor ÷ PL = (ROE − g) ÷ (Ke − g) = (0,0496 − 0,03) ÷ 0,12 = **0,16**; × VPA 32,61 = **R$ 5,3**. É exatamente o "justo 5,33". O cálculo está certo; a **premissa é o pior trimestre tratado como eterno** (o LPA de 1,57 é o piso do guidance de 2026, não os 12 meses, que são 1,93 na CVM). O `roe5a` de 18,3% que acompanha o cadastro **não tem documento**: é igual ao da ITSA4; pela CVM o BBAS3 teve ROE médio de **14,0%** em 2021–25 (PL de fim) ou **14,6%** (PL médio), e **9,5 · 12,9 · 17,4 · 17,6 · 14,7 · 7,2%** ano a ano (2020–2025).

### 6.2 O que os documentos oficiais dizem (CVM, consolidado)
| Período | Lucro antes do imposto | Imposto sobre o lucro (+ é crédito) | Lucro líquido consolidado | Lucro dos controladores |
|---|---|---|---|---|
| 2024 | R$ 27.711 mi | +R$ 1.461 mi | R$ 29.172 mi | R$ 26.359 mi |
| 2025 | **R$ 5.614 mi** | **+R$ 11.168 mi** | R$ 16.782 mi | R$ 13.698 mi |
| 1T26 | R$ 1.023 mi | +R$ 2.083 mi | R$ 3.106 mi | R$ 2.397 mi |
| 2T26 | R$ 1.702 mi | +R$ 1.554 mi | R$ 3.257 mi | R$ 2.398 mi (acum. 6m R$ 4,80 bi) |
| **3T26** | **−R$ 2.149 mi** | **+R$ 3.919 mi** | R$ 1.771 mi | R$ 982 mi |
| 9M26 | **R$ 576 mi** | **+R$ 7.557 mi** | R$ 8.134 mi | — |

Fonte: DFP 2024, DFP 2025 e ITR 2026 (DRE consolidada, contas 3.05, 3.06, 3.07). **93% do lucro líquido dos 9M26 e 66% do de 2025 são crédito de imposto.** Em bancos o imposto pode ser negativo (JCP dedutível e ativo fiscal diferido sobre provisões), mas o crédito passou de R$ 1,5 bi para R$ 11 bi por ano enquanto o lucro antes do imposto caiu 80% e depois quase zerou: a leitura natural é **reconhecimento de ativo fiscal diferido**, que só se realiza se houver lucro tributável futuro. **Não confirmei isso na nota explicativa do ITR (não lida): é hipótese do 02, marcada como tal.**

Outros fatos oficiais já registrados pelo especialista de bancos (release 3T26, guidance e Formulário de Referência): guidance 2026 de **R$ 9 a 11 bi** (cortado em 1T26 e de novo no 3T26; lucro ajustado R$ 3,43 / 3,91 / 1,27 bi, somando R$ 8,6 bi, o que implica R$ 0,4 a 2,4 bi no 4T26); CET1 **11,59 → 11,27 → 10,80%** (1T26 a 3T26), Basileia 13,45%; inadimplência 90 dias **5,05 → 5,61 → 6,08%**; cobertura 158 → 148 → 138%; novo NPL do agro R$ 7,2 / 5,7 / **14,7 bi**; payout 2026 de 25% e 2027 a 25% condicionado a capital (FR de 11/11/2026).

### 6.3 Lucro sustentável por cenário (regra fixada antes de ver o teto)

**Regras (escolhidas pela fonte, antes do veredito):** (a) a base de capital é o **PL dos controladores da CVM em 30/09/2026 (R$ 186,15 bi)** e as **5,709 bi ações** da composição de capital do ITR (VPA **R$ 32,61**, não 31,63); (b) três ROE ancorados em documentos: **ruim = guidance 2026 (piso R$ 9 bi ÷ PL = 4,8%) mantido**; **base = 9,5%** (o pior ROE do BBAS3 **antes** da crise atual, 2020, ano de pandemia: é o "piso da normalidade" do banco; a crise do agro de 2025–26 é o que está em teste); **bom = 14,0%** (média CVM de 2021–25); (c) valor = lucro residual em estágio único com g = 3% (o do cadastro), Ke 15% (atual) **e** 13,5% (piso da proposta do 03), margem 20% e 25% (perene e cíclica).

| Cenário | ROE | Lucro | LPA | Valor ÷ PL (Ke 15%) | Justo (Ke 15% / 13,5%) | Teto com margem 25% (Ke 15% / 13,5%) |
|---|---|---|---|---|---|---|
| **Ruim do agro e da Basileia** (guidance piso mantido) | 4,8% | R$ 9,0 bi | R$ 1,58 | 0,15 | R$ 4,99 / 5,70 | **R$ 3,74 / 4,27** |
| **Base** | 9,5% | R$ 17,7 bi | **R$ 3,10** | 0,54 | R$ 17,66 / 20,18 | **R$ 13,25 / 15,14** |
| Bom | 14,0% | R$ 26,1 bi | R$ 4,56 | 0,92 | R$ 29,89 / 34,16 | R$ 22,42 / 25,62 |

- **O preço de R$ 14,92 embute um ROE perpétuo de 7,8% (Ke 13,5%) a 8,5% (Ke 15%).** Entre o cenário ruim (4,8%) e a base (9,5%), mais perto da base.
- **Comparação com o 03 (`30_acoes_v2.md` §4):** ele chega a **base R$ 16,03 / teto R$ 12,02** com outra regra (ROE de 10,4% em 5 anos, crescimento de 3,5% ao ano do PL, Ke 15,8%, margem 25%). Duas contas independentes, com regras diferentes, caem na **mesma faixa de R$ 12 a 15 para o teto**. O cenário ruim dele (ROE 7,2% permanente, R$ 7,47) é mais brando que o meu (guidance: 4,8%); as duas leituras são "ruim", a minha é o estresse do agro e a dele é o pior ano da série. Uso as duas como faixa do ruim: **teto de R$ 3,7 a 7,5**.
- **Teste de sanidade pelo lucro antes do imposto:** o lucro da base (R$ 17,7 bi) corresponde a um lucro antes do imposto de uns R$ 18 a 19 bi, ou **cerca de 2/3 do de 2024 (R$ 27,7 bi)**. Não é aposta de volta ao pico; é recuperar dois terços do que o banco fez em 2024.

### 6.4 Cenário ruim de capital (Basileia): extrapolação do 02, não projeção do banco
O CET1 caiu **0,79 ponto em dois trimestres (−0,40 ponto por trimestre)** e o próprio banco mira 10,5% com piso de 10% (dossiê; o 06 usou o mesmo). **Se o ritmo se mantiver, o piso de 10,0% chega em dois trimestres (1T27).** Sobre R$ 9 bi de lucro e payout de 25%, a retenção (R$ 6,75 bi) soma só ~3,6% ao PL e o crescimento da carteira de crédito consome mais do que isso. Conclusão: em cenário ruim, **a recuperação de ROE fica travada por capital**, o dividendo fica no mínimo (como o FR 11/11 já diz) e o risco de capitalização pelo Tesouro, gatilho de Quarentena na casa, **não é desprezível**. Não confirmei a exigência mínima de CET1 do banco: só o "acima do mínimo regulatório" e a meta interna por terceiros.

### 6.5 Confiança e o que decide
**Confiança do lucro sustentável: BAIXA, 30/100.** A faixa vai de R$ 9 a R$ 26 bi (±45% em torno da base) e três coisas que eu não consegui fechar com documento definem onde cai: (1) **qual é o lucro recorrente oficial** (R$ 9 bi do guidance × R$ 11 bi do 12m da CVM; 5,709 bi ações); (2) **a natureza do crédito fiscal** (ativo diferido realizável?) na nota do ITR; (3) **o 4T26** (release de fevereiro/2027: guidance implica R$ 0,4 a 2,4 bi) e o CET1 dele. **Nada disso foi decidido por mim para caber no resultado.**

### 6.6 Recomendação do 02 para o BBAS3
**AGUARDAR BBAS3 PORQUE** o lucro antes do imposto foi de R$ 27,7 bi para R$ 0,58 bi em dois anos e o líquido de 2026 é 93% crédito de imposto; o capital (CET1 10,80%) está abaixo da referência e caindo 0,4 ponto por trimestre; a inadimplência do agro ainda forma; e, pela base de ROE 9,5%, o preço já paga o que o banco provavelmente fará. **Teto de exposição 1% e "risco alto" seguem** (não subo nem desço). Gatilhos para revisar: CET1 ≥ 11%, lucro antes do imposto positivo em dois trimestres seguidos, agro com NPL em queda; e, do lado ruim, CET1 < 10,0% ou nova capitalização. **Coerência com BBDC3:** o mesmo método, aplicado ao Bradesco, não exige normalização (ROE 13,4% no 12m, lucro antes do imposto subindo).

---

## 7. Os outros quatro casos do mesmo tipo (lucro e dividendo sustentáveis pela fonte)

### 7.1 Regra comum
Lucro sustentável = o que a CVM mostra em trimestres **sem** o ganho ou a perda pontual que o próprio balanço denuncia (resultado financeiro ou imposto fora do padrão do trimestre), com o intervalo entre o contábil e o ajustado da empresa. Não é valuation: é o insumo que o 03 usa.

### 7.2 KLBN4 (teto R$ 0,00; justo R$ 0,02)
| Cenário | LPA | Como saiu |
|---|---|---|
| Janela oficial (ruim) | **R$ 0,011** | 12m CVM: R$ 69 mi de lucro dos controladores, com o 1T26 de −R$ 530 mi |
| **Base (ritmo atual)** | **R$ 0,17** | 2T26 (R$ 277 mi) + 3T26 (R$ 241 mi) × 2 ÷ 6.117 mi ações |
| Bom | R$ 0,26 | média de 2024–25 (R$ 1.831 mi e R$ 1.403 mi) ÷ 6.117 mi ações |
- **Por que o DCF deu R$ 0,02:** com ROE de 0,7% e g de 0,5% o valor residual é ≈ zero; é o mesmo artefato do BBAS3 (06 já disse). O 03 usou ROE mediano de 10 anos (20,5%, LPA ~0,32) e chegou a R$ 1,15; **concordo que o lucro do ciclo é o insumo certo, e meu ritmo atual (0,17) fica abaixo do dele (0,32)**. Se o Comitê usar 0,17, o teto cai; se 0,26, fica perto.
- **Limite importante:** para empresa alavancada e com sócios minoritários em projetos (85% do consolidado do 12m é deles), **lucro residual sobre o PL dos controladores erra pouco ou muito conforme a parte dos sócios**. O método certo é **fluxo de caixa da firma (FCFF) sobre o EBITDA e o FCL**, com os não controladores como desconto. Dados para o 03: EBITDA ajustado 12m R$ 7,1 bi (CVM) / R$ 7,3 bi (release), dívida líquida R$ 25,5 bi, não controladores R$ 6,6 bi de PL, FCL 2025 R$ 3,56 bi (7,2% do valor da firma de mercado de ~R$ 49,5 bi). Sem o valuation do 03 aqui: só insumos.
- **Confiança do lucro sustentável: média-baixa (40/100)**: depende de seguro e prazo da caldeira e do que os sócios recebem.

### 7.3 SAPR4 (DPA de um semestre; Bazin R$ 1,49)
| Período | Lucro (CVM, R$ mi) | Leitura |
|---|---|---|
| 1T25 | 1.208 | **ganho único** (EBIT 965 e resultado financeiro +185 contra ~500 e ~−80 normais; IR positivo): provável relação com o precatório, **não confirmado** |
| 2T25 · 3T25 · 4T25 | 264 · 246 · 361 | normal |
| 1T26 | 353 | normal |
| **2T26** | **−505** | **perda única** (resultado financeiro −649; EBIT 365): natureza não confirmada |
| 3T26 | 303 | normal |
- **Lucro sustentável:** média dos trimestres limpos ≈ R$ 323 mi × 4 = **R$ 1,29 bi = LPA 0,86** (faixa: CVM 12m **0,34** · meu ritmo **0,86** · ajustado da empresa **1,21**). O 12m contábil contém a perda (2T26) e não contém o ganho (1T25); o ajustado da empresa tira R$ 1,2 bi no 9M26 (89% do lucro ajustado) **sem conciliação oficial lida**: por isso o dado está **em revisão**.
- **Caixa:** o CFO de 2025 (R$ 7,06 bi) traz **+R$ 3,31 bi de variações de ativos e passivos**; a dívida líquida caiu R$ 3,0 bi (4,83 → 1,79 bi) por isso. Sem o giro: FCL R$ 1,14 bi, e após juros e arrendamentos R$ 0,47 bi contra JCP pago de R$ 0,41 bi.
- **DPA:** o cadastro (0,0891) é o **único evento de 2026 no livro** (data-com 30/12/2026); a CVM mostra **DPA declarado de 2025 = R$ 0,387** (28% do lucro) e o livro só tem R$ 0,1125 em 2025: **o livro de proventos tem lacuna para SAPR4** (ou a empresa cortou o dividendo e o RAD ainda não foi conferido: as duas leituras são possíveis). **DPA sustentável (payout histórico de 28–30% × LPA 0,86) ≈ R$ 0,24 a 0,26**; faixa de R$ 0,09 (o que o livro tem) a R$ 0,39 (2025).
- **Regra para o 03:** o Bazin de R$ 1,49 é artefato do semestre (06 e 03 concordam); **SAPR4 continua pagadora**, com DPA em revisão. Sem bloqueio. Cronograma do DPA: conferir o JCP 2S26 e o do 1S26 no RAD.
- **Confiança: 25/100.**

### 7.4 ITSA4 (teto = Bazin R$ 5,85)
- **Lucro sustentável:** R$ 18,3 bi (LPA 1,63 do cadastro), dentro de 1,64 a 1,69 (CVM contábil), menos os não recorrentes (Itautec R$ 851 mi; Aegea R$ 182 mi): **LPA 1,55 a 1,63**. Confiança boa para o lucro (é equivalência e o Itaú é auditado e conferível).
- **Por que o Bazin de R$ 5,85 não mede preço:** a holding paga 22% do lucro e **retém 78%**, que vira PL do Itaú a ROE de 18–19% (o `roe5a` bate com a CVM: 17,7 a 18,5%). Bazin = DPA ÷ 6% só mede o dividendo pago. Em 2025 o caixa recebido foi **R$ 18,6 bi** (R$ 1,66 por ação), o que mostra que a holding **não** é pobre em caixa.
- **Método certo (REGRAS_VIGENTES §3): soma das partes menos obrigações e desconto de holding.** O repositório **não tem** o preço do ITUB4 com data nem a participação exata: o especialista de bancos estimou desconto de **19 a 20%** sobre a soma das partes (ITUB4 R$ 39,25 **sem data**), o que dá **R$ 15,9 por ação** como valor das partes. Isto **não** é fonte oficial datada (faltam as duas entradas), então **confiança média (60)**. O 03 chega a R$ 9,16 (lucro residual, margem 15%); o justo do cadastro é R$ 15,49. **Faixa para o Comitê: R$ 9 (residual, com margem) a R$ 13 (justo × 0,85).**
- **Não subi o teto:** a ITSA4 segue 1,4× o teto v2 do 03. A recomendação qualitativa do 02 (COMPRAR, teto de exposição 7%) vale até o preço máximo de R$ 13,10 registrado pelo especialista de bancos em 26/12/2026; a R$ 12,90 ela está no limite dessa faixa.

### 7.5 ALUP4 (teto = Bazin R$ 3,67)
- **Lucro sustentável:** LPA **0,70 (regulatório) a 1,19 (societário)**, ponto 1,04 (CVM 12m). Pela regra do lucro que vira caixa, **0,70 a 1,04**.
- **Dividendo sustentável:** payout histórico de 25–50% (média 2024–25: 27%) × LPA 1,04 = **R$ 0,28 (faixa 0,22 a 0,36)**. Bazin sobre 0,28 = **R$ 4,67 (DY 6%)**: o artefato é real (payout no mínimo da série por fase de investimento e dívida 3,1×), mas **o teto não sobe muito**: o DCF do cadastro (R$ 6,82) × 0,80 = R$ 5,46 e o do 03 (R$ 4,68) confirmam a faixa **R$ 4,7 a 5,5**, ainda muito abaixo do preço de R$ 10,64 (P/L 10,2 e P/VP 1,09 sobre um retorno de 10,7%).
- **Limite:** sem RAP e prazo das concessões no repositório, o valor de ativo regulado (mais correto que o Bazin) **não sai**. Confiança **55/100**.

---

## 8. Achados para o CEO e os outros cards (não alteram nada sozinhos)

1. **03 (§4), BBAS3:** trocar "lucro antes do imposto 3,11 · 3,26 · 1,77" por **1,02 · 1,70 · −2,15 bi** e acrescentar o crédito de imposto (§6.2). A mudança **reforça** a cautela dele.
2. **`fundamentos.js`/Rigel/Paleta (indicadores do 34):** em bancos, o campo `lair` é a conta 3.07 (lucro líquido das operações continuadas) e `ir` vem **0**. **Não pode alimentar "lucro antes do imposto" nem alíquota de BBAS3/BBDC3** na página do ativo. O certo é a conta 3.05. Também: `proventosDeclarados`/DPA/payout da VALE3 vêm **zerados**; LPA antigo sem ajuste de bonificação.
3. **Livro de proventos:** SAPR4 2025 = R$ 0,1125 contra DPA declarado de R$ 0,387 (CVM), o que indica cobertura incompleta; WEGE3 (R$ 0,3993 = antecipação de dez/2025) e PETR4 (R$ 5,11 = 3,89 + extraordinário 1,2104) estão **explicados**, não são erro.
4. **BBDC3:** LPA pré-aumento × VPA pós-aumento (§4): resolver antes do Bazin.
5. **EGIE3:** na base atual de ações (1.416 mi), qualquer média de LPA antiga precisa ser restabelecida (+73% de ações em 21 meses).
6. **Perfil de teto (pedido do 06, função do 02):** minha classificação do modelo de negócio, para o 03 usar no `perfilTeto`: **pagadora** = ABEV3, BBDC3, EGIE3, FLRY3, PSSA3, BBSE3, SAPR4 (regulada, pagadora com DPA em revisão); **crescimento/reinvestidora** = WEGE3, ITSA4 (holding que retém), ALUP4 (obras de transmissão), CMIG4 (regulada em ciclo de investimento: **pagadora com FCL negativo**, a classificar com o Comitê); **cíclica** = KLBN4, VALE3, PETR4. **BBAS3:** o 03 a trata como cíclica; o 06 pediu o mesmo método do BBDC3 (pagadora). Minha sugestão é o tratamento igual ao do BBDC3 para a **margem e o Bazin**, com a normalização do lucro só como informação (§6.6); divergência para o Comitê decidir.
7. **Teste de ressalva do auditor, notas de partes relacionadas e contingências:** não verificados em 13 das 15; os especialistas de setor têm a leitura do FRE; o que falta é o texto do **parecer de cada DFP 2025 e as notas de contingência** (PDF pelo `pdf_oficial.py`). Pedido à próxima rodada.

---

## 9. Apanhado do dono: preço-teto ANTES × DEPOIS, com a leitura do 02 (uma linha por ativo)

"Antes" = `21_teto_antes.md` (foto de 29/12/2026). "Teto novo" e "faixa" = **valor do 03** (`30_acoes_v2.md` §3, v2 **em estudo**, nada gravado). Os três casos onde o 02 acrescenta um número próprio estão marcados com ◆ e explicados nos §6 e §7. **Recomendação** = a do app (antes) → a do 03 (depois); a coluna do 02 é a recomendação qualitativa do cadastro, que **não muda** com a auditoria.

| Ativo | Cotação | Teto antes | Teto novo (03) | Faixa pess./base/otim. (03) | Recomendação antes → depois | Rec. qualitativa 02 | Confiança do dado (02) | Por quê, em uma frase |
|---|---|---|---|---|---|---|---|---|
| KLBN4 ◆ | 2,84 | 0,00 | 1,15 | 0,06 / 1,99 / 2,27 | MANTER-OBS → MANTER-OBS | AGUARDAR | 40 | O teto zero vinha de um lucro de 12 meses com um trimestre de prejuízo; pelo ritmo atual (LPA 0,17) ou pelo ciclo (0,26 a 0,32) a ação continua cara em relação ao teto |
| CMIG4 | 10,89 | 8,15 | 7,21 | 7,20 / 9,01 / 10,29 | MANTER → MANTER | AGUARDAR | 60 | Investe mais do que gera (FCL negativo) e paga dividendo com dívida; o retorno exigido maior derruba o teto |
| BBAS3 ◆ | 14,92 | 4,26 | 12,02 (02: 13,3 a 15,1) | 9,95 / 16,03 / 24,55 | MANTER-OBS → MANTER-OBS | AGUARDAR | 30 | O teto antigo perpetuava o pior trimestre; pelos documentos o lucro sustentável é R$ 9 a 26 bi (base 17,7), mas 93% do lucro de 2026 é crédito de imposto e o capital cai: o preço já paga o caso base |
| WEGE3 | 47,29 | 14,27 | 10,91 | 8,78 / 12,83 / 15,66 | MANTER → MANTER | AGUARDAR | 80 | Dado limpo e empresa excelente; a regra de crescimento (g ≤ 4%) e o retorno exigido de 15% não pagam este preço |
| ITSA4 ◆ | 12,90 | 5,85 | 9,16 | 9,70 / 10,78 / 11,47 | MANTER → MANTER | COMPRAR | 65 | O teto antigo era só o Bazin, que pune quem retém 78% do lucro; pelas partes a faixa é R$ 9 a 13 e o preço está no limite |
| ABEV3 | 15,03 | 7,62 | 6,21 | 5,58 / 7,30 / 8,57 | MANTER → MANTER | AGUARDAR | 75 | O dividendo de 2025 (132% do lucro) saiu do caixa da casa; o sustentável é o de 2026 |
| BBDC3 | 12,90 | 14,62 | 11,26 | 13,59 / 14,07 / 14,46 | COMPRAR → MANTER | COMPRAR | 65 | Lucro antes do imposto subindo (R$ 17 → 21 → 23 bi); o retorno exigido maior põe o preço 15% acima do teto; LPA e VPA estão em bases de ações diferentes |
| VALE3 | 54,84 | 24,23 | 31,88 | 28,89 / 42,50 / 48,66 | MANTER-OBS → MANTER-OBS | AGUARDAR | 55 | O 12m é distorcido pelo 4T25 (−R$ 23 bi) e o dividendo de 2025 foi pago com dívida; o lucro vem caindo 3 trimestres |
| EGIE3 | 26,26 | 12,19 | 10,46 | 10,43 / 13,08 / 14,98 | MANTER → MANTER | AGUARDAR | 60 | Emitiu 24% mais ações em 2026 e a dívida subiu para 3,3×; o lucro do 2T26 tem um ganho de ~R$ 1,2 bi |
| FLRY3 | 21,69 | 8,76 | 7,13 | 7,21 / 8,91 / 10,16 | MANTER → MANTER | AGUARDAR | 75 | Dado limpo; o valor cai só pelo retorno exigido maior |
| PSSA3 | 40,99 | 33,81 | 25,12 | 26,93 / 29,55 / 31,26 | MANTER → MANTER | COMPRAR | 65 | LPA de 4,41 é o ritmo do 3T26 (não 12 meses); o 12m da CVM é 5,82; ênfase do auditor no 3T26 a ler |
| PETR4 | 42,11 | 40,73 | 21,33 | 47,01 / 28,44 / 32,23 | MANTER-OBS → MANTER-OBS | AGUARDAR | 55 | O lucro de 2026 é pico de ciclo e o dividendo de 2025 superou o caixa depois dos arrendamentos; a conclusão depende da janela (10 anos × 7 anos) |
| BBSE3 | 37,52 | 35,22 | 21,23 | 22,33 / 24,98 / 26,11 | MANTER → MANTER | AGUARDAR | 75 | Caixa confere (recebe R$ 5,6 bi e paga R$ 8,3 bi); ROE de 68% é política de distribuição, não retorno do negócio |
| SAPR4 ◆ | 6,57 | 1,49 | 6,51 | 6,39 / 8,14 / 9,40 | MANTER → EM REVISÃO | AGUARDAR | 25 | O teto antigo vinha de um semestre de dividendo; o lucro tem um ganho (1T25) e uma perda (2T26) e o ajustado da empresa não reconcilia: o ritmo limpo é LPA ≈ 0,86 |
| ALUP4 ◆ | 10,64 | 3,67 | 4,68 | 4,94 / 5,85 / 6,45 | MANTER-OBS → MANTER-OBS | AGUARDAR | 55 | O teto antigo era o Bazin com payout no mínimo da série; com payout normal o teto é R$ 4,7 a 5,5, muito abaixo do preço |

**Limites deste apanhado:** o teto novo é do 03 e está **em estudo**; a faixa de ITSA4 (R$ 9 a 13) e a de ALUP4 (R$ 4,7 a 5,5) são do 02 e são **insumo**, não teto; a confiança do dado é julgamento do 02.

---

## 10. O que eu NÃO confirmei (resumo)

- **Notas explicativas, parecer do auditor por inteiro e contingências** de todas as 15 (só o que os dossiês já registraram): o teste de "parecer do auditor" e "contingências" ficou **aberto**, com a exceção de PETR4 (provisão judicial US$ 4,16 bi lida no PDF do RI pelo especialista).
- **Natureza** do ganho do 1T25 e da perda do 2T26 da SAPR4; do ganho do 2T26 da EGIE3; dos trimestres altos de CMIG4; do −R$ 530 mi do 1T26 da KLBN4 (caldeira, **não confirmada**); da queda do PL da WEGE3; do "Outros" da PSSA3.
- **O crédito de imposto do BBAS3 é ativo fiscal diferido?** hipótese minha (§6.2).
- **Exigência mínima de CET1 do BB** e o release do 4T26.
- **Preço do ITUB4 com data** (soma das partes da ITSA4) e **RAP e prazo das concessões** (ALUP4, CMIG4, EGIE3, SAPR4).
- **Estoques de ações com ajuste por bonificação** para LPA histórico (o 03 usa ROE × VPA e não depende deles; qualquer média de LPA depende).
- Não consultei os especialistas de setor com `maestri ask`; não rodei `validar_dados.ps1` nem o motor (nada foi gravado).

```json
{
  "card02_auditoria_contabil_2027_01": {
    "nao_aplicar": true,
    "veredictoDoDado": {
      "emRevisao": ["BBAS3", "KLBN4", "SAPR4"],
      "aprovadoComRessalva": ["CMIG4", "WEGE3", "ITSA4", "ABEV3", "BBDC3", "VALE3", "EGIE3", "FLRY3", "PSSA3", "PETR4", "BBSE3", "ALUP4"],
      "aprovado": []
    },
    "qualidadePura": { "WEGE3": 8.8, "ABEV3": 8.6, "ITSA4": 8.2, "BBSE3": 8.0, "PSSA3": 7.4, "EGIE3": 6.8, "BBDC3": 6.4, "FLRY3": 6.4, "SAPR4": 6.4, "VALE3": 6.2, "ALUP4": 6.0, "PETR4": 5.8, "CMIG4": 5.6, "KLBN4": 4.8, "BBAS3": 3.8 },
    "confiancaDoDado": { "WEGE3": 80, "ABEV3": 75, "BBSE3": 75, "FLRY3": 75, "ITSA4": 65, "PSSA3": 65, "BBDC3": 65, "CMIG4": 60, "EGIE3": 60, "PETR4": 55, "VALE3": 55, "ALUP4": 55, "KLBN4": 40, "BBAS3": 30, "SAPR4": 25 },
    "lucroSustentavel": {
      "BBAS3": { "roeRuim": 0.048, "roeBase": 0.095, "roeBom": 0.14, "lucroBaseBi": 17.7, "lpaBase": 3.10, "tetoBase25": [13.25, 15.14], "confianca": 30, "vpaCVM": 32.61, "acoesBi": 5.709 },
      "KLBN4": { "lpaJanelaOficial": 0.011, "lpaBase": 0.17, "lpaBom": 0.26 },
      "SAPR4": { "lpaCVM12m": 0.34, "lpaBase": 0.86, "lpaAjustadoEmpresa": 1.21, "dpaSustentavel": [0.24, 0.26] },
      "ITSA4": { "lpaBase": [1.55, 1.63], "faixaParaComite": [9, 13] },
      "ALUP4": { "lpaBase": [0.70, 1.04], "dpaSustentavel": 0.28, "tetoReferencia": [4.7, 5.5] }
    },
    "correcoes": ["03 §4: lucro antes do imposto do BBAS3 por trimestre e 1,02/1,70/-2,15 bi (nao 3,11/3,26/1,77)", "fundamentos.js: banco lair=conta 3.07 e ir=0; VALE3 proventosDeclarados zerado", "BBDC3: LPA em acoes pre-aumento x VPA em acoes pos-aumento", "roe5a do BBAS3 copiado da ITSA4 (CVM: 14,0% a 14,6%)"],
    "perfilTetoSugerido": { "pagadora": ["ABEV3", "BBDC3", "EGIE3", "FLRY3", "PSSA3", "BBSE3", "SAPR4"], "crescimento": ["WEGE3", "ITSA4", "ALUP4"], "ciclica": ["KLBN4", "VALE3", "PETR4"], "aClassificarNoComite": ["CMIG4", "BBAS3"] }
  }
}
```

## FIM DO PARECER
