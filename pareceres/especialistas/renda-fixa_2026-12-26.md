# Parecer do especialista Cupom (Tesouro e Renda Fixa) — 26/12/2026
**Tipo:** primeiro estudo pedido pelo dono. **Cobertura:** Tesouro IPCA+ 2032 (carteira) e o bloco de renda fixa (Tesouro, CDB/LCI/LCA com FGC).
**Base de taxas:** base oficial do Tesouro Direto no Tesouro Transparente (`PrecoTaxaTesouroDireto.csv`), baixada em 26/12/2026; a data-base mais recente é **23/12/2026** (taxa de compra da manhã). Confira a taxa no app do BTG antes de enviar ordem: ela muda todo dia.
**Memória completa, com todas as fontes:** `conhecimento/renda-fixa.md`.

---

**ATENÇÃO (2ª passada, mesmo dia): leia a seção "Atualização (2ª passada, 26/12/2026)" antes de agir. Ela CORRIGE a seção 4: o IPCA+ 2035 e o IPCA+ 2045 (principal) NÃO estão à venda no Tesouro Direto; o título comprável de maior taxa é o IPCA+ 2032. O bloco json no fim já está refeito.**

## Resumo em 6 linhas (para o CEO)
1. **Selic 13,75%** parada desde set/2026; o Copom diz que vai segurar "por mais tempo" e o Focus só vê o primeiro corte no 2º semestre de 2027 (Selic de 12,75% no fim de 2027). Juro real ex-ante de **7,8%**.
2. **A taxa real longa segue na faixa "prêmio alto" da política (≥ 7,0%):** IPCA+ 2035 a **7,37%**, IPCA+ 2045 a **7,16%** (23/12/2026).
3. **CHEGOU A HORA DE COMPRAR TESOURO IPCA+ 2035**: topo da curva real, empate com o 2032 (2 pb) e a regra da escada manda "empate → o mais longo".
4. **Tesouro IPCA+ 2032 do dono: manter até o vencimento.** Compra conferida na base oficial: 7,60% em 02/10/2026; hoje vale R$ 735,34 (+3,1%).
5. **AGUARDAR o IPCA+ 2045, o Tesouro Selic, o Prefixado, CDBs e isentos.** Nenhum deles paga o que a política exige hoje.
6. **Fato novo:** Lei 15.588/2026: LCI/LCA/CRI/CRA novas pagam 5% de IR a partir de 2027; o estoque emitido até 31/12/2026 continua isento até o vencimento, inclusive no secundário.

---

## 1. Ciclo de juros no Brasil
| Indicador | Valor | Fonte e data |
|---|---|---|
| Selic meta | **13,75%** (mantida por unanimidade em 08–09/12/2026; 2ª pausa seguida) | Ata do Copom 283, https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf (15/12/2026) |
| Ciclo | 10,50% (mai/24) → **15,00%** (19/06/2025, pico) → 5 cortes de 0,25 pp de mar a set/2026 → 13,75% (17/09/2026) | BCB SGS 432, consulta 26/12/2026 |
| CDI | 13,65% a.a. | BCB SGS 4389, 23/12/2026 |
| IPCA 12 meses | **4,82%** (nov/26), subindo desde ago (4,22%) | BCB SGS 13522 |
| IPCA-15 dezembro | **+0,67%** no mês | BCB SGS 7478 (divulgado 23/12/2026) |
| Projeção do Copom | IPCA 2026 5,5% · 2027 5,1% · 2º tri 2028 **3,6%** (meta 3,0%), riscos com "assimetria altista" | Ata 283, tabela 1 |
| Focus (18/12/2026) | IPCA 2027 **5,38%** · 2028 4,07% · 2029 4,00%; Selic fim 2027 **12,75%** · 2028 11,00% · 2029 10,50% · 2030 10,00%; Selic 13,75% até junho/2027 | BCB Olinda (Expectativas), consulta 26/12/2026 |
| Juro real ex-ante | **7,80%** (13,75% ÷ IPCA 12m Focus 5,52%) | Cálculo do Cupom |
| Próximo Copom | 26–27/01/2027 | SGS 432 projeta 13,75% até 27/01/2027; calendário BCB citado pela mesa 05 |

**O que a ata diz de importante para quem compra título longo:** (a) "em um ambiente de expectativas desancoradas ... exige-se uma restrição monetária maior e por mais tempo"; (b) o enfraquecimento da disciplina fiscal "tem o potencial de elevar a taxa de juros neutra"; (c) quatro choques de oferta: petróleo, El Niño, **fim da escala 6x1** e **câmbio depreciado por "incertezas relacionadas à política doméstica"**.

**O choque eleitoral de outubro mudou o patamar do risco.** No pregão seguinte à reeleição (26/10/2026), o dólar subiu 8,21%, o CDS de 5 anos foi de 120 para 152 pb, o Tesouro cancelou leilões e recomprou títulos (Times Brasil, 27/10/2026). Na base oficial, o IPCA+ 2035 foi de **6,86% (05/10, depois do 1º turno) para 8,02% (26/10)**, e o Prefixado 2032 para 15,78%. Em novembro e dezembro a curva devolveu boa parte. Os juros reais longos caíram menos que os nominais, porque o prêmio fiscal continua (BB Investimentos, panorama de dez/2026). Dívida bruta: 83,28% do PIB em out/2026 (SGS 13762).

**Leitura do ciclo:** é o cenário "Selic alta + juro real longo acima de 7%" da seção 3 do `01_POLICY.md`: **travar taxa real longa**. Pelo Focus, o juro real do CDI cai de cerca de 7,6% em 2027 para cerca de 6% em 2030–2031 (cálculo do Cupom com as medianas, aproximado). Ou seja, **o IPCA+ 2035 a 7,37% trava cerca de 1 pp por ano acima do CDI real esperado a partir de 2029.** É isso que protege a aposentadoria.

---

## 2. Curva do Tesouro e aplicação da política (seção 3 do `01_POLICY.md`)
**Base oficial, data-base 23/12/2026, taxa de compra:**
| Título | Taxa | PU de compra | Variação desde 14/12 (parecer 05) |
|---|---|---|---|
| IPCA+ 2029 | 6,92% | R$ 4.104,60 | −22 pb |
| **IPCA+ 2032** | **7,39%** | R$ 3.223,08 | −15 pb |
| **IPCA+ 2035** | **7,37%** | **R$ 2.658,60** | −12 pb |
| IPCA+ 2040 | 7,22% | R$ 1.867,41 | +6 pb |
| **IPCA+ 2045** | **7,16%** | R$ 1.358,54 | +4 pb |
| IPCA+ 2050 | 7,16% | R$ 947,01 | +1 pb |
| Renda+ 2049 | 7,24% | R$ 2.107,00 | — |
| Prefixado 2029 / 2031 / **2032** | 13,47% / 13,69% / **13,79%** | R$ 525,25 (2032) | 2032: −53 pb |
| Prefixado c/ juros 2035 / 2037 | 13,91% / 13,91% | — | 2035: −56 pb |
| Tesouro Selic 2029 | Selic + 0,06% | R$ 20.569,72 | — |

- **Faixa da política:** 2035 (7,37%) e 2045 (7,16%) estão **≥ 7,0%** → **"Prêmio alto: 100% do aporte de RF em IPCA+ (2035/2045)"**. Folga: 37 pb no 2035; **só 16 pb no 2045**. Longe da faixa ≥ 8,0% (antecipar aportes).
- **Escada ("preferir o vértice com maior taxa real; empate → o mais longo"):** 2032 a 7,39% e 2035 a 7,37% = empate técnico (2 pb) → **2035**. O 2045 paga 21 pb a menos: não é empate.
- **Formato da curva real: "corcunda".** Topo em 2032–2035, pontas mais baixas. Há um ano (23/12/2025) a curva era invertida (2029 7,96%, 2035 7,39%, 2045 7,13%).
- **Curva prefixada não está aberta:** Prefixado 2032 a 13,79% contra Selic 13,75% (+0,04 pp); prefixado com juros 2035/2037 a 13,91% (+0,16 pp). Em 26/10 a diferença chegava a ~2 pp. **Inflação implícita 2032: 5,96%** (Focus: ~4,0% em 2028–2030; Copom 3,6% no horizonte).
- **A taxa de hoje na história do IPCA+ 2035 (base oficial):** 86º percentil em 10 anos (média 5,57%), 72º em 5 anos (média 6,54%), mas **17º percentil nos últimos 12 meses** (média 7,60%; máxima 8,22% em 30/07/2026). **Tradução: taxa historicamente excelente, mas abaixo da média de 2026.** Não é motivo para esperar (ninguém sabe se volta a 8%), é motivo para comprar todo mês e **acelerar se passar de 8%**.

---

## 3. O título do dono: Tesouro IPCA+ 2032 (NTN-B Principal, vencimento 15/08/2032)
- **Compra conferida na fonte primária:** 02/10/2026, 0,23 título a R$ 3.100,24 (R$ 713,06). Na base oficial daquele dia, taxa de compra **IPCA + 7,60%** com PU de **R$ 3.100,24**: bate centavo a centavo.
- **A mercado (PU de venda de 23/12/2026, R$ 3.197,12):** **R$ 735,34**, ganho bruto de **R$ 22,28 (+3,12%)** em menos de 3 meses, antes de IR e custódia. O `carteira_dados.json` (25/12) mostra R$ 726,98: valor defasado (diferença de R$ 8,36).
- **Comparação honesta:** o dono travou 21 pb acima da taxa de hoje (7,39%), e comprou antes do tombo do 1º turno (6,91% no pregão seguinte). Mas 7,60% fica abaixo da média do próprio papel em 2026 (7,76%): em 69% dos pregões o 2032 pagou mais. É taxa excelente na régua de 10 anos.
- **Existe coisa melhor para o mesmo prazo?** Não. O 2035 paga 2 pb menos, os CDBs IPCA+ vistos pagam o mesmo ou menos com risco de crédito (Banco XP 2031 a 7,40% em 11/12, quando o Tesouro 2032 pagava 7,53%), e LCI/LCA longas em IPCA+ não apareceram. Vender agora pagaria 22,5% de IR sobre o ganho (menos de 180 dias) para comprar algo igual ou pior.
- **Sensibilidade (cálculo do Cupom):** duration modificada de 5,3 anos: cada 1 pp de alta na taxa tira ~5,1% do preço de tela, cada 1 pp de queda soma ~5,4%. **Levado ao vencimento, o retorno é IPCA + 7,60% (antes de IR e custódia), não importa a tela.**

---

## 4. Recomendações por título (postura de gestor)

**AGUARDAR NOVO APORTE NO TESOURO IPCA+ 2032 (MANTER A POSIÇÃO ATÉ O VENCIMENTO) PORQUE** a posição está travada a IPCA + 7,60%, conferida na base oficial, e o título continua sendo o melhor ativo de renda fixa para o prazo dele. Dinheiro novo de renda fixa vai para o 2035: paga praticamente o mesmo (7,37% contra 7,39%) e alonga a escada, como manda a política. Marcação negativa não é motivo de venda. **Gatilho que muda:** o 2032 passar a pagar 15 pb ou mais acima do 2035 (deixa de ser empate) → volta a ser o vértice de compra. Risco: baixo (soberano). Teto de exposição: 10%.

**CHEGOU A HORA DE COMPRAR TESOURO IPCA+ 2035 PORQUE** paga **IPCA + 7,37%** (23/12/2026), está no topo da curva real (empate com o 2032 → o mais longo), na faixa "prêmio alto" da política e no 86º percentil dos últimos 10 anos. A Selic de 13,75% é temporária: o Focus vê 10,0%–10,5% em 2029–2030, e o juro real do CDI deve cair para perto de 6%. Travar 7,37% até 2035 garante cerca de 1 pp real por ano acima disso. Os juros de 2026 mostram que o prêmio sobe e desce com a política e o fiscal (6,86% → 8,02% em 3 semanas), por isso a compra é **todo mês**, sem tentar acertar o pico. **Potencial de colheita:** se em 2 anos o 2035 cair para 6,0% real (ainda acima da média de 5 anos, 6,54%), a tela ganha ~8,6% além do carrego (cálculo do Cupom). **Risco do caminho:** em estresse fiscal a taxa pode ir a 8%–8,5% e a tela cair ~5%–8% (cálculo do Cupom); isso não afeta quem leva ao vencimento e é a hora de comprar mais. **Taxa mínima: IPCA + 7,0%** para manter a faixa "100% IPCA+ 2035/2045"; entre 6,5% e 7,0% continua IPCA+; abaixo de 6,5% a política manda dividir com o Selic. **Se passar de 8,0%:** faixa excepcional, antecipar aportes até 20% da banda (RF hoje em 12,5%). Mínimo de compra no Tesouro Direto: cerca de R$ 30 (0,0113 título ao PU de hoje). Risco: baixo. Teto: 10%.

**AGUARDAR TESOURO IPCA+ 2045 PORQUE** paga 7,16%, **21 pb a menos que o 2035**, com duration 2,2 vezes maior (17,2 contra 7,8 anos): o dono correria muito mais risco de tela para ganhar menos. E é o vértice com menor folga sobre o piso de 7,0% (16 pb). Não é bloqueio: é falta de motivo para comprar hoje. **Gatilho:** o 2045 chegar a 5 pb ou menos do 2035, ou passar de 7,5% → volta a preferido (empate → o mais longo). Risco: baixo. Teto: 8%.

**AGUARDAR TESOURO SELIC PORQUE** a política só o usa para reserva tática (o caixa do BTG já cumpre esse papel) ou com IPCA+ abaixo de 5,5%. O CDI paga hoje ~7,7% real (13,65% ÷ 5,52%), praticamente o mesmo que o IPCA+, mas **só por enquanto**: pelo Focus esse juro real cai a partir do 2º semestre de 2027. O IPCA+ trava a taxa; o Selic não. **Gatilho:** IPCA+ longo abaixo de 6,5% (neutro) ou de 5,5% (prêmio baixo). Risco: baixo. Teto: 5% (reserva tática).

**AGUARDAR TESOURO PREFIXADO 2032 PORQUE** a curva prefixada **não está aberta** (13,79% contra Selic 13,75%) e o papel da renda fixa na casa é proteger contra inflação. Ele embute inflação implícita de 5,96%: se o IPCA médio até 2032 ficar em 4,5%, o retorno real seria ~8,9% (melhor que o IPCA+); empata com IPCA médio de ~6,0%; perde se a inflação desancorar (IPCA médio de 7% → ~6,35% real). Com expectativas "desancoradas" (palavra do Copom) e risco fiscal, a aposta não compensa hoje. **Gatilho:** pré longo ≥ Selic + 1 pp **e** implícita ≥ 6,5% → levar ao dono como fatia da renda fixa (estratégia "Selic alta + curva aberta" do papel da mesa 05). Risco: temporário. Teto sugerido se acionar: 5%.

**AGUARDAR CDB IPCA+ (BANCO COM FGC) PORQUE** nenhuma oferta vista paga o prêmio sobre o Tesouro de **mesmo prazo**: Agibank IPCA + 7,75% (2029) contra o Tesouro 2029 a 7,32% no mesmo dia (+0,43 pp; banco médio precisa de +1,0 pp); Pine IPCA + 7,40% (2030) contra o Tesouro com juros 2030 a 7,42%; Banco XP IPCA + 7,40% (2031) contra o Tesouro 2032 a 7,53% (Genial 04/12 e XP 11/12/2026). Além disso, o CDB costuma ter aplicação mínima bem acima dos R$ 30 do Tesouro (valor no BTG: não confirmado) e pior liquidez antes do vencimento. **Gatilho:** CDB de banco grande ≥ IPCA + 7,50% para 2032–2035 (empate já descontando que o CDB não paga custódia: ~7,18%–7,20%, mais 0,30 pp) ou banco médio ≥ IPCA + 8,20%. Risco: temporário (crédito). Teto: 5% por banco, dentro do FGC.

**AGUARDAR LCI/LCA ISENTA (ESTOQUE EMITIDO ATÉ 31/12/2026) PORQUE** não achei oferta longa em IPCA+ que bata o piso. Com a Lei 15.588, as emitidas até 31/12/2026 ficam isentas até o vencimento, inclusive no secundário, e o estoque isento tende a ficar caro. **Piso correto para empatar com o IPCA+ 2035 levado ao vencimento:** isento ≈ IPCA + 5,95% a 6,15% (o IR de 15% do Tesouro só é cobrado no vencimento sobre o ganho nominal e o Tesouro paga 0,20% a.a. de custódia; cálculo do Cupom com IPCA de 4% a 5,4%); com +0,30 pp pelo risco do banco: **≥ IPCA + 6,3%–6,45%** em prazo de 8 anos. **Atenção ao prazo:** para 2–3 anos o piso cai para ~IPCA + 5,5%. **Gatilho:** oferta com FGC acima desses pisos → comprar no lugar do Tesouro de mesmo prazo. Risco: temporário (crédito). Teto: 5% por banco.

---

## 5. O que procurar no secundário do BTG (só emissor com FGC)
Referência = Tesouro de **mesmo prazo** (23/12/2026). Taxas brutas, título levado ao vencimento, IPCA de referência 4,5%. Cálculo do Cupom.
| Prazo | Tesouro de referência | Empate do CDB (sem custódia) | CDB banco grande (+0,30) | CDB banco médio (+1,00) | Isento empata em | Isento com +0,30 |
|---|---|---|---|---|---|---|
| ~2029 (2,4 anos) | IPCA+ 2029: 6,92% | 6,73% | ≥ 7,03% | ≥ 7,73% | ~5,2%–5,3% | ≥ 5,5%–5,6% |
| ~2032 (5,6 anos) | IPCA+ 2032: 7,39% | 7,20% | ≥ 7,50% | ≥ 8,20% | ~5,8%–6,0% | ≥ 6,1%–6,3% |
| ~2035 (8,4 anos) | IPCA+ 2035: 7,37% | 7,18% | ≥ 7,48% | ≥ 8,18% | ~5,95%–6,15% | ≥ 6,25%–6,45% |
- **Prazo preferido:** 2032–2035 (onde está o topo da curva real). Prazo curto (2029) só se o prêmio for grande, porque a política quer travar taxa longa.
- **Pós-fixado (% do CDI ou CDI+):** não é o momento (Selic alta).
- **FGC:** R$ 250 mil por CPF por instituição; R$ 1 milhão a cada 4 anos (sem mudança em 2026; as regras novas do CMN atingem o banco, não a garantia).
- **Se nada bater esses pisos, compre o Tesouro.** O aporte de renda fixa do dono é pequeno e o Tesouro aceita a partir de R$ 30.

---

## 6. Fora da carteira: vale ficar de olho (dica, quem decide é o dono)
1. **Tesouro Renda+ Aposentadoria Extra 2049 (IPCA + 7,24%):** paga **8 pb mais** que o IPCA+ 2045 e tem **custódia zero se levado ao vencimento** (o IPCA+ comum paga 0,20% a.a.; tabela da B3). É o título do Tesouro feito para aposentadoria (240 rendas mensais a partir de 2050). Contra: prazo muito longo e tela muito sensível ao juro. **Para a ponta longa da escada, está melhor que o IPCA+ 2045 que a política lista hoje.** Sugestão ao dono: avaliar trocar o "2045" da escada pelo Renda+ 2049 quando a ponta longa voltar a ser a preferida.
2. **Debêntures incentivadas AAA:** spread no maior nível desde dez/2023 (BB-BI) e isenção mantida pela lei nova (Capital Aberto; texto da lei não conferido). **Sem FGC: fora da política.** Só registro.
3. **Estoque isento de 2026 no secundário:** ver item 4; tende a ficar escasso a partir de 2027.

---

## 7. Riscos que podem fazer esta tese errar
- **Risco fiscal e político:** a dívida bruta sobe (83,28% do PIB em out/2026; a IFI projeta 109,7% em 2037, segundo a imprensa). Uma piora leva o IPCA+ longo a 8%+ (já aconteceu duas vezes em 2026). Para quem leva ao vencimento é oportunidade; para a tela, perda temporária de ~5%–8% no 2035 (taxa de 8,0% a 8,5%).
- **Dominância fiscal (o pior caso):** se o mercado deixar de acreditar na dívida, até o título indexado sofre. O NTN-B protege da inflação, não do calote. Hoje não há sinal disso: o Tesouro segue rolando dívida e fez recompra para dar liquidez em 26/10.
- **Inflação baixando mais rápido que o esperado + cortes antecipados:** o IPCA+ ganha na tela, mas a compra mensal passa a sair mais cara. Por isso não vale esperar.
- **Custos:** custódia de 0,20% a.a. no Tesouro (Renda+ e Educa+ isentos ao vencimento); IR de 15% acima de 2 anos.
- **Fed subindo juros nos EUA (TIPS de 10 anos a 2,86% real em 22/12/2026, FRED):** mantém pressão nos emergentes.

---

## 8. O que NÃO foi confirmado
- Quais títulos estão **abertos para compra hoje** no site do Tesouro Direto (a base oficial traz taxa para todos).
- Ofertas e taxas do **secundário do BTG/AUVP** (exige login); aplicação mínima dos CDBs no BTG.
- **Texto final da Lei 15.588/2026** (li a cobertura da imprensa e o registro da norma): a exclusão das debêntures incentivadas e o efeito sobre FII/Fiagro estão **não confirmados**.
- Alíquota única de 17,5% da MP 1.303/2025: nenhuma fonte de 2026 indica que esteja valendo; a B3 lista a tabela regressiva (22,5% a 15%).
- Número exato do spread do IDA-IPCA Infraestrutura em dezembro (só a leitura do gráfico do BB-BI, ~+110 pb em novembro).
- Data oficial do IPCA de dezembro (a imprensa diz 12/01/2027); acumulado oficial do IPCA-15 de 2026 (5,08% é número de imprensa).
- CDS e curva DI de hoje; taxas de juro real de outros emergentes.
- RPM de dezembro (PDF de 41 páginas não lido; usei a ata do Copom, que traz as mesmas projeções).

---

## 9. Achados para o CEO corrigir na fonte (não editei nenhum arquivo além do meu)
1. **`radar_renda_fixa_10h15.ps1` (linhas 78 e 103)** escolhe sempre o vértice de ~19 anos (2045) como "Prioridade", contra a regra da escada do `01_POLICY.md`. Em 07/12 mandou priorizar o 2045 (7,28%) com o 2032 a 7,51%. Hoje a regra dá **2035**.
2. **Piso dos isentos (radar e mesa 05) = 0,85 × taxa do Tesouro** é aproximação: exagera no curto (2029) e subestima no longo (2045). Proposta: empate pelo valor final líquido (tabela da seção 5). Pedir conferência ao tributário (Leão/Fisco).
3. **Mínimos de CDB da mesa 05** usam o IPCA+ 2035 para qualquer prazo. O certo é o Tesouro de **mesmo prazo**.
4. **`premissas.json` → `politicaRF.ipcaLongoAtual = 7,39`** é a taxa do 2032 (vértice médio), não do "IPCA+ longo" da política. Hoje não muda a faixa. Sugestão: maior taxa entre 2035 e 2045 (hoje 7,37%).
5. **Saldo do IPCA+ 2032 no app** (R$ 726,98) defasado: a mercado de 23/12 vale R$ 735,34.

---

**Fontes (links):**
- Tesouro Transparente, base oficial de preços e taxas: https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv (data-base 23/12/2026)
- Ata do Copom 283: https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf
- BCB SGS (432, 4389, 433, 13522, 7478, 1, 13762, 4513): https://api.bcb.gov.br/dados/serie/bcdata.sgs.432/dados?formato=json
- Focus (Olinda/BCB): https://olinda.bcb.gov.br/olinda/servico/Expectativas/versao/v1/odata/
- Choque eleitoral: https://timesbrasil.com.br/colunas/guilherme-carter/the-day-after-a-reacao-da-bolsa-do-cambio-dos-juros-e-do-credito-a-reeleicao-de-lula/
- BB Investimentos, panorama de renda fixa e crédito privado (dez/2026): https://acionista.com.br/wp-content/uploads/2026/12/RFdez26.pdf
- Fiscal: https://moneytimes.com.br/analise-o-pacote-fiscal-passou-mas-o-orcamento-expos-seus-limites ; https://timesbrasil.com.br/brasil/economia-brasileira/ifi-estima-melhora-de-r-217-bilhoes-no-resultado-primario-em-2027-mas-divida-deve-chegar-a-1097-do-pib-em-2037/
- Lei 15.588/2026: https://legis.senado.leg.br/norma/44661902/publicacao/44668630 ; https://capitalaberto.com.br/regulacao/2026/12/ir-sobre-lci-e-lca-em-2027-depende-de-publicacao-da-lei ; https://www.letsmoney.com.br/noticias/lei-15588-ir-lci-lca-cide-digital-csll-bancos/
- FGC: https://agenciabrasil.ebc.com.br/economia/noticia/2026-04/cmn-endurece-regras-para-bancos-captarem-recursos-com-garantia-do-fgc
- Custódia B3: https://b3.com.br/pt_br/produtos-e-servicos/tarifas/tarifas-de-tesouro-direto/
- IR Tesouro (B3): https://www.b3.com.br/pt_br/noticias/como-declarar-investimentos-do-tesouro-direto-no-imposto-de-renda-2026.htm
- CDBs: https://analisa.genialinvestimentos.com.br/carteiras-recomendadas/renda-fixa/Carteira-de-Renda-Fixa--Dezembro ; https://www.spacemoney.com.br/investimentos/renda-fixa/taxas-cdb-lci-lca-xp-sexta-feira-11/
- IPCA-15 (imprensa): https://infomoney.com.br/economia/ipca-15-previa-inflacao-ibge-dezembro-ano-2026
- Junho/2026 (máxima do IPCA+ 2032): https://www.moneytimes.com.br/tesouro-ipca-renova-maximas-com-piora-no-focus-veja-as-taxas-de-hoje-22-jcav/
- TIPS EUA: https://fred.stlouisfed.org/series/DFII10

---

## Atualização (2ª passada, 26/12/2026)
**Pedido do dono:** resolver com fonte primária (link e data) o que ficou "não confirmado". Memória completa em `conhecimento/renda-fixa.md` (Diário, 2ª passada). Nada de ordem de compra ou venda: a decisão é do dono.

### A. Correção que muda a recomendação: o 2035 e o 2045 não são ofertados
- **O que achei:** a base do Tesouro Transparente traz taxa para o IPCA+ 2035 e o 2045 (principal), mas a **oferta ao investidor** é outra. Página oficial do Tesouro IPCA+ (https://www.tesourodireto.com.br/produtos/titulos/ipca-mais, consulta 26/12/2026): simulador só com **2032, 2040 e 2050**; Renda+ (https://www.tesourodireto.com.br/produtos/titulos/renda-mais): início 2030; Prefixado (https://www.tesourodireto.com.br/produtos/titulos/prefixado): **2029 e 2032**. O espelho que lista todos os ofertados (https://brasilindicadores.com.br/titulos-publicos/taxas-compra/, "última atualização do Tesouro 23/12/2026 às 18:00", consulta 26/12/2026) confirma: IPCA+ **2032, 2040, 2050**; IPCA+ com juros semestrais **2037, 2045, 2060**; Prefixado 2029 e 2032 e Prefixado c/ juros 2037; **Selic 2031**; Renda+ 2030 a 2065; Educa+ 2027 a 2044. Mercado fechado (feriado do dia 25); a lista pode mudar com novas emissões.
- **O que isso derruba:** minha recomendação "CHEGOU A HORA DE COMPRAR TESOURO IPCA+ 2035" (seção 4) **não é executável**. O erro foi meu: comparei com a base sem checar a lista de ofertados.
- **Escada com o que dá para comprar (base oficial, taxa da manhã de 23/12/2026; entre parênteses a taxa da página oficial):**
| Título ofertado | Taxa | PU de compra | Diferença para o 2032 |
|---|---|---|---|
| **IPCA+ 2032** | **7,39%** (7,37%) | R$ 3.223,08 (mín. R$ 32,26) | — |
| IPCA+ com juros semestrais 2037 | 7,31% | R$ 4.413,60 | −8 pb |
| IPCA+ com juros semestrais 2045 | 7,19% | R$ 4.293,33 | −20 pb |
| IPCA+ 2040 | 7,22% | R$ 1.867,41 | −17 pb |
| IPCA+ 2050 | 7,16% | R$ 947,01 | −23 pb |
| Renda+ Aposentadoria Extra (início 2030, vence 2049) | 7,24% (7,23%) | R$ 2.107,00 (mín. R$ 21,09) | −15 pb |
- **Regra aplicada (`01_POLICY.md` seção 3: maior taxa real; empate → o mais longo; empate = até 5 pb):** o 2032 lidera por 8 pb sobre o 2037 com juros (o papel que paga cupom também não acumula, e o cupom é tributado ao longo do caminho) e por 17 pb sobre o 2040. Não há empate → **IPCA+ 2032**.
- **Recomendação refeita:** **CHEGOU A HORA DE COMPRAR TESOURO IPCA+ 2032 PORQUE** é o vértice de maior taxa real entre os ofertados (IPCA + 7,37% a 7,39%, faixa "prêmio alto" ≥ 7,0%, 86º percentil em 10 anos para a curva real), é o mesmo título que o dono já tem (aporte novo calibra o preço médio dele de R$ 3.100,24 sem criar posição nova) e trava ~1 pp real por ano acima do CDI real que o Focus projeta para 2029+. **Gatilho que muda:** 2040 ficar a ≤ 5 pb do 2032 (volta a regra "empate → o mais longo") ou IPCA+ 2032 abaixo de 7,0% (cai para "prêmio bom", segue IPCA+). **Risco:** baixo (soberano); marcação a mercado negativa possível, não importa se levar ao vencimento. **Teto de exposição:** 10%.
- **IPCA+ 2035 e 2045 de principal:** ficam como **referência de curva**, não como compra. Se o Tesouro voltar a ofertar, valem as teses da 1ª passada.
- **Renda+ Aposentadoria Extra (ofertado):** 7,23% a 7,24%, mín. R$ 21,09, carência de 60 dias, custódia zero levado ao vencimento (B3). Continua sendo a alternativa de ponta longa (no lugar do "2045" da política) e agora está confirmado como comprável. **Segue sendo dica ao dono, não plano.**

### B. Saldo e PU atual do Tesouro IPCA+ 2032 do dono
| Item | Valor | Fonte |
|---|---|---|
| Posição | 0,23 título, PM R$ 3.100,24, custo R$ 713,06 | `premissas.json` → `movimentos` (lançamento do dono de 02/10/2026) |
| Compra conferida | taxa 7,60%, PU de compra R$ 3.100,24 em 02/10/2026 | Tesouro Transparente, `PrecoTaxaTesouroDireto.csv`, baixado 26/12/2026 |
| PU de venda mais recente (data-base **23/12/2026**; a base não tem 24 nem 25/12) | **R$ 3.197,12** | idem |
| **Saldo a mercado** | 0,23 × 3.197,12 = **R$ 735,34** (+R$ 22,28, **+3,12%**, bruto) | cálculo do Cupom |
| PU de compra de hoje (quanto custaria comprar mais) | R$ 3.223,08 (7,39% de manhã) | base oficial |
| Saldo no app | R$ 726,98 | `carteira_dados.json` (25/12) |
- **Por que o app mostra R$ 726,98:** é **0,23 × R$ 3.160,80**, e R$ 3.160,80 é exatamente o **PU de venda de 30/11/2026** na base oficial. O app está com o preço de fim de novembro: R$ 8,36 abaixo do valor de 23/12. É sugestão ao CEO: atualizar o preço do Tesouro pelo PU de venda mais recente da base (o radar das 10h15 já baixa o arquivo).
- **Se vendesse hoje (só para dimensionar, sem recomendar):** IR de 22,5% sobre o ganho (menos de 180 dias, até 31/03/2027) = R$ 5,01; líquido de IR ≈ R$ 730,32, antes de custódia. A tese segue: manter até o vencimento.
- **Taxa travada vs. mercado:** 7,60% contra 7,39% (base) ou 7,37% (página oficial): **21 a 23 pb acima**.

### C. CDB x Tesouro de MESMO prazo (a conta que faltava)
**Método (Cupom):** retorno líquido final igual. Tesouro: IR de 15% no vencimento sobre o ganho nominal e custódia de 0,20% a.a. (B3). CDB: IR de 15%, sem custódia. A taxa do Tesouro de cada prazo é **interpolada na curva do próprio dia da oferta** (principal, entre os vértices 2029, 2032 e 2035 da base oficial; aproximação linear). Resultado: o **empate do CDB fica ~0,20 pp abaixo do Tesouro**, e **não depende do IPCA** (4%, 4,5% e 5,4% dão o mesmo). Acima do empate, a política pede +0,30 pp (banco grande) ou +1,00 pp (banco médio) pelo risco de crédito e pela liquidez pior.

**Mínimos de hoje (curva de 23/12/2026):**
| Vencimento do CDB | Tesouro mesmo prazo | Empate do CDB | Banco grande (+0,30) | Banco médio (+1,00) |
|---|---|---|---|---|
| dez/2029 (3,0 anos) | 7,00% | 6,79% | **≥ 7,09%** | **≥ 7,79%** |
| dez/2030 (4,0 anos) | 7,15% | 6,93% | **≥ 7,23%** | **≥ 7,93%** |
| dez/2031 (5,0 anos) | 7,29% | 7,08% | **≥ 7,38%** | **≥ 8,08%** |
| ago/2032 (5,6 anos, = IPCA+ 2032) | 7,39% | 7,18% | **≥ 7,48%** | **≥ 8,18%** |
| mai/2035 (8,4 anos, referência) | 7,37% | 7,16% | ≥ 7,46% | ≥ 8,16% |

**Ofertas reais comparadas com o Tesouro do mesmo prazo e do mesmo dia:**
| Oferta (fonte e data) | Taxa | Tesouro de mesmo prazo no dia | Empate do CDB | Sobra sobre o empate | Veredito |
|---|---|---|---|---|---|
| Agibank, dez/2029 (Genial, 04/12) | 7,75% | 7,36% | 7,15% | **+0,60 pp** | banco médio exige +1,00: **faltam 0,40 pp** |
| Pine, dez/2030 (Genial, 04/12) | 7,40% | 7,43% | 7,22% | +0,18 pp | abaixo do prêmio exigido |
| Banco XP, dez/2031 (SpaceMoney, 11/12) | 7,40% | 7,45% | 7,24% | +0,16 pp | abaixo de +0,30 |
| **BTG, dez/2031 (RendaFixa.finance, detectado 09/12; mín. R$ 1.000; liquidez só no vencimento)** | 7,21% | 7,42% | 7,20% | **+0,01 pp** | empate: não paga o risco de crédito |
| BTG, dez/2031 (Meelion, 22/12; **esgotado**) | 7,01% | 7,34% | 7,12% | **−0,11 pp** | pior que o Tesouro |
Links: https://analisa.genialinvestimentos.com.br/carteiras-recomendadas/renda-fixa/Carteira-de-Renda-Fixa--Dezembro ; https://www.spacemoney.com.br/investimentos/renda-fixa/taxas-cdb-lci-lca-xp-sexta-feira-11/ ; https://rendafixa.finance/cdb/banco-btg-pactual-dez-2031-ipca-7-21-2394243 ; https://www.meelion.com/renda-fixa/investimento/cdb-banco-btg-pactual-ipca-mais701-2031-12-22/ . Taxas de agregadores e de relatórios de distribuidoras são ofertas **primárias**, que mudam e esgotam; o secundário do BTG/AUVP exige login e **continua não confirmado**.
- **Conclusão:** nenhuma oferta paga o prêmio. O melhor caso (Agibank, +0,60 pp sobre o empate) ainda fica 0,40 pp abaixo do que um banco médio precisa pagar; os CDBs do BTG ficam no empate ou abaixo. Soma-se: mínimo de R$ 1.000 (contra R$ 32,26 no Tesouro) e liquidez só no vencimento. **AGUARDAR CDB IPCA+; o aporte vai para o Tesouro IPCA+ 2032.**
- **Isentos (LCI/LCA) com IR zero (emitidos até 31/12/2026):** não achei oferta longa em IPCA+. Piso da 1ª passada (isento ≥ ~IPCA + 6,25% a 6,45% em 8 anos; mais baixo nos prazos curtos) **mantido**; não refiz porque nenhuma oferta apareceu para comparar.

### D. Lei 15.588/2026: texto oficial lido (resolve o "não confirmado")
Fonte: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm (lido em 26/12/2026; "não substitui o publicado no DOU de 16/12/2026, retificado em 17/12").
- **Art. 36:** rendimentos de **LCI, CRI, LCA, CRA e LIG** de pessoa física ficam sujeitos a **IRRF de 5%**. **Parágrafo único:** os **FII e Fiagro** pagam **5% na fonte, de forma definitiva**, sobre o rendimento de aplicações nesses títulos.
- **Art. 38:** o disposto nos arts. 36 e 37 **não se aplica** a títulos "emitidos e integralizados até 31 de dezembro de 2026", que seguem as regras antigas, "**inclusive se alienados posteriormente em mercado secundário**". Isso confirma a isenção do estoque no secundário.
- **Art. 40, IV:** os arts. 36 e 37 valem **a partir de 01/01/2027**.
- **Debêntures incentivadas: o texto não as menciona** (nenhuma ocorrência de "debênture"). A lei **não alterou** o regime delas. (A isenção vem de lei anterior, que não li.) Isso confirma a Capital Aberto.
- **Renovação automática:** o texto não trata. Continua sem regra.
- **FII/Fiagro:** leitura minha do parágrafo único + art. 38: o novo 5% atinge o que o **fundo** recebe de títulos **novos** (a partir de 2027); o estoque emitido até 31/12/2026 fica de fora. Se o cotista pessoa física continua isento nos rendimentos distribuídos, **só vi fonte secundária** (Itaú: "continuam isentos", com os requisitos de sempre). **Pedir conferência ao Leão/Fisco.** Efeito para a mesa 04: FII de Papel que comprar CRI novo em 2027 recebe 5% a menos de carrego líquido; vale entrar na conta do spread.

### E. O que a 2ª passada resolveu e o que segue em aberto
| Item da 1ª passada | Situação | Fonte e data |
|---|---|---|
| Títulos abertos no Tesouro Direto | **Resolvido** (lista acima; revalidar na abertura de 28/12) | Páginas oficiais do Tesouro Direto e espelho, 26/12/2026 |
| Texto da Lei 15.588 (debêntures; renovação; FII) | **Resolvido** (seção D); isenção do cotista de FII: só fonte secundária | Planalto, 26/12/2026 |
| Data oficial do IPCA de dezembro | **Resolvido: 12/01/2027, 12h** | IBGE, API de calendário (servicodados.ibge.gov.br/api/v3/calendario), 26/12/2026 |
| IPCA-15 acumulado | **Resolvido: +0,67% no mês; 5,08% no ano e em 12 meses** (a imprensa estava certa) | IBGE SIDRA tabela 3065, 26/12/2026 |
| IPCA de novembro | confirmado: 12 meses 4,82%; ano 4,47% | IBGE SIDRA tabela 1737 |
| Copom | **26–27/01/2027 confirmado** | BCB, Comunicado 45.452 de 23/06/2026: https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Comunicado&numero=45452 |
| Spread de debêntures incentivadas | **1,11 pp** na última semana de novembro (maior desde 2023; mínimo do ano 0,30 pp); fonte é relatório do BTG citado pela imprensa, não a ANBIMA | Seu Dinheiro, 01/12/2026: https://www.seudinheiro.com/2026/renda-fixa/renda-fixa-isenta-debentures-incentivadas-pagam-o-maior-premio-desde-2023-mlim/ |
| CDS | **136 pb em 04/12/2026** (171,30 em 25/11); mais recente: não confirmado | Poder360, 05/12/2026: https://www.poder360.com.br/poder-economia/efeito-trabuco-derruba-risco-brasil-em-35-pontos-desde-anuncio/ |
| Curva DI | DI jan/2031 foi de 13,66% a 13,565% em 22/12 (fonte secundária, blog citando Valor); curva inteira de 23–26/12: não confirmada | Meelion, 22/12/2026 |
| Aplicação mínima de CDB no BTG | exemplo: **R$ 1.000** no CDB IPCA+ do BTG via Ativa (primário, 09/12); secundário e outros: não confirmado | RendaFixa.finance |
| Secundário do BTG/AUVP | **segue não confirmado** (exige login do dono) | — |
| Outros emergentes (juro real) | **segue não confirmado** (sem dado primário achado) | — |
| LCI/LCA longa em IPCA+ | **segue não confirmado** (nenhuma oferta achada) | — |

### F. Achados para o CEO (somam aos 5 da seção 9; não editei nenhum arquivo além do meu)
6. **`premissas.json` e o motor de aporte têm candidatos que o investidor não consegue comprar:** `TD-IPCA2035` e `TD-IPCA2045` (principal) não estão ofertados no Tesouro Direto. Se o motor mandar aporte para eles, a ordem não existe. Sugestão: o bloco de renda fixa usar os ofertados (IPCA+ 2032, 2040, 2050; com juros 2037/2045/2060; Renda+) e o radar das 10h15 listar só ofertados. A regra da escada da política cita "2032/2035/2045"; atualizar para a lista de ofertados.
7. **Achado 1 da 1ª passada piora:** o radar prioriza o 2045 (7,28% em 07/12), que também **não é ofertado** (só o 2045 com juros semestrais). Hoje a prioridade correta é o 2032.
8. **Preço do IPCA+ 2032 no app = PU de 30/11** (ver B). Atualizar pelo PU de venda mais recente.
9. **Taxa do app/radar:** a base traz taxa da manhã; a página oficial mostra a última cotação do dia (2 pb menor no 2032). Para ordem, vale a tela do app BTG na hora.

### G. Gatilhos (atualizados)
| Gatilho | Hoje | Ação |
|---|---|---|
| IPCA+ 2032 < 7,0% | 7,37–7,39% | faixa "prêmio bom": segue IPCA+ |
| IPCA+ 2032 ≥ 8,0% | 7,37–7,39% | faixa excepcional: antecipar aportes até 20% da banda |
| IPCA+ 2040 a ≤ 5 pb do 2032 | 17 pb | volta a preferir o mais longo |
| Tesouro voltar a ofertar IPCA+ 2035 principal | não ofertado | reavaliar (7,37% na base) |
| CDB IPCA+ banco grande ≥ tabela C (ex.: dez/2031 ≥ 7,38%) | melhor visto 7,21% | comprar no lugar do Tesouro do mesmo prazo |
| Copom 26–27/01/2027 | Selic 13,75% | tom duro abre a curva; sinal de corte fecha |
| IPCA de dezembro (12/01/2027) | IPCA-15 dez +0,67% | inflação alta mantém Selic |

```json
{
  "especialista": "renda-fixa",
  "codinome": "Cupom",
  "dataParecer": "2026-12-26",
  "passada": 2,
  "dataBaseTaxas": "2026-12-23",
  "politicaRF": {
    "faixa": ">= 7,0%: Premio alto - 100% do aporte de RF em IPCA+ (titulos OFERTADOS: 2032; 2040/2050; com juros 2037/2045/2060)",
    "verticeDoMes": "Tesouro IPCA+ 2032 (IPCA + 7,39% base manha; 7,37% pagina oficial). 2035 e 2045 de principal NAO sao ofertados",
    "taxaMinima": 7.0,
    "ofertadosTesouroDireto": {
      "fonte": "tesourodireto.com.br/produtos/titulos (ipca-mais, renda-mais, prefixado) e espelho brasilindicadores.com.br, consulta 26/12/2026",
      "IPCA+": [
        "2032",
        "2040",
        "2050"
      ],
      "IPCA+ com juros semestrais": [
        "2037",
        "2045",
        "2060"
      ],
      "Prefixado": [
        "2029",
        "2032"
      ],
      "Prefixado com juros": [
        "2037"
      ],
      "Selic": [
        "2031"
      ],
      "Renda+": "2030 a 2065",
      "Educa+": "2027 a 2044",
      "validarEm": "2026-12-28"
    },
    "taxasTesouro": {
      "IPCA+ 2029 (nao ofertado)": 6.92,
      "IPCA+ 2032": 7.39,
      "IPCA+ 2035 (nao ofertado)": 7.37,
      "IPCA+ 2040": 7.22,
      "IPCA+ 2045 (nao ofertado)": 7.16,
      "IPCA+ 2050": 7.16,
      "IPCA+ juros sem. 2037": 7.31,
      "IPCA+ juros sem. 2045": 7.19,
      "Renda+ 2049": 7.24,
      "Prefixado 2032": 13.79,
      "Prefixado c/ juros 2035 (nao ofertado)": 13.91,
      "Selic 2029": 0.06
    },
    "taxasPaginaOficialUltimaCotacao": {
      "IPCA+ 2032": 7.37,
      "Renda+ 2030": 7.23,
      "Prefixado 2029": 13.39
    },
    "puCompra": {
      "IPCA+ 2032": 3223.08,
      "IPCA+ 2040": 1867.41,
      "IPCA+ 2050": 947.01
    },
    "puVenda": {
      "IPCA+ 2032": 3197.12
    },
    "selic": 13.75,
    "cdi": 13.65,
    "ipca12m": 4.82,
    "ipcaAnoNov": 4.47,
    "ipca15Dez": 0.67,
    "ipca15AcumuladoAno": 5.08,
    "focusIpca2027": 5.38,
    "focusSelic2027": 12.75,
    "focusData": "2026-12-18",
    "proximoCopom": "2027-01-26/27",
    "proximoIpca": "2027-01-12",
    "jurosRealExAnte": 7.8,
    "inflacaoImplicita2032": 5.96,
    "curvaPrefixada": "nao aberta (pre 2032 13,79% vs Selic 13,75% = +0,04 pp)",
    "secundarioMinimos": {
      "referencia": "Tesouro de mesmo prazo interpolado na curva do dia; empate liquido (IR 15% nos dois, custodia 0,20% a.a. so no Tesouro); nao depende do IPCA",
      "empateCDB": {
        "2029-12": 6.79,
        "2030-12": 6.93,
        "2031-12": 7.08,
        "2032-08": 7.18,
        "2035-05": 7.16
      },
      "cdbBancoGrande": {
        "2029-12": 7.09,
        "2030-12": 7.23,
        "2031-12": 7.38,
        "2032-08": 7.48,
        "2035-05": 7.46
      },
      "cdbBancoMedio": {
        "2029-12": 7.79,
        "2030-12": 7.93,
        "2031-12": 8.08,
        "2032-08": 8.18,
        "2035-05": 8.16
      },
      "isentoComPremio": {
        "2029": "5,5-5,6",
        "2032": "6,1-6,3",
        "2035": "6,25-6,45",
        "nota": "mantido da 1a passada; sem oferta para comparar"
      }
    },
    "fonte": "Tesouro Transparente PrecoTaxaTesouroDireto.csv (data-base 23/12/2026); paginas oficiais Tesouro Direto; IBGE SIDRA 1737/3065 e calendario; BCB SGS, Focus 18/12, Comunicado 45.452, ata Copom 283; Planalto Lei 15.588"
  },
  "posicaoDono": {
    "ativo": "Tesouro IPCA+ 2032",
    "qtd": 0.23,
    "pm": 3100.24,
    "custo": 713.06,
    "puVenda": 3197.12,
    "saldoMercado": 735.34,
    "ganhoBruto": 22.28,
    "ganhoPct": 3.12,
    "dataBase": "2026-12-23",
    "saldoNoApp": 726.98,
    "origemSaldoApp": "0,23 x PU de venda de 30/11/2026 (R$ 3.160,80)"
  },
  "ativos": [
    {
      "ticker": "TD-IPCA2032",
      "nome": "Tesouro IPCA+ 2032",
      "recomendacao": "COMPRAR",
      "postura": "CHEGOU A HORA DE COMPRAR: vertice de maior taxa real entre os ofertados; mesmo titulo da posicao do dono",
      "risco": "baixo",
      "tetoExposicaoPct": 10,
      "consenso": {
        "tetoExposicaoPct": 10,
        "risco": "baixo",
        "racional": "IPCA + 7,39% (base, manha de 23/12) / 7,37% (pagina oficial): maior taxa real entre os titulos ofertados (2040 7,22%; 2037 com juros 7,31%; 2050 7,16%). Posicao do dono travada a 7,60% (vale R$ 735,34, +3,1%). Aporte novo ajusta o preco medio sem criar posicao nova. Minimo R$ 32,26. Marcacao negativa nao e motivo de venda."
      },
      "gatilho": "IPCA+ 2040 a <= 5 pb do 2032 -> volta o 'empate -> o mais longo'; < 7,0% -> premio bom (segue IPCA+); >= 8,0% -> antecipar aportes ate 20% da banda.",
      "fontes": [
        "https://www.tesourodireto.com.br/produtos/titulos/ipca-mais",
        "https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv"
      ]
    },
    {
      "ticker": "TD-IPCA2035",
      "nome": "Tesouro IPCA+ 2035",
      "recomendacao": "NAO OFERTADO",
      "disponivelParaCompra": false,
      "risco": "baixo",
      "tetoExposicaoPct": 10,
      "consenso": {
        "tetoExposicaoPct": 10,
        "risco": "baixo",
        "racional": "Corrigido na 2a passada: a base do Tesouro traz taxa (7,37%), mas o titulo de principal nao esta na lista de ofertados do Tesouro Direto (oferta: IPCA+ 2032, 2040, 2050). Nao e restricao de qualidade: o teto fica de referencia para o caso de o Tesouro voltar a ofertar. Enquanto isso o aporte de RF vai para o 2032."
      },
      "gatilho": "Tesouro voltar a ofertar o IPCA+ 2035 de principal -> reavaliar (empate com o 2032 -> o mais longo).",
      "fontes": [
        "https://www.tesourodireto.com.br/produtos/titulos/ipca-mais",
        "https://brasilindicadores.com.br/titulos-publicos/taxas-compra/"
      ]
    },
    {
      "ticker": "TD-IPCA2045",
      "nome": "Tesouro IPCA+ 2045",
      "recomendacao": "NAO OFERTADO",
      "disponivelParaCompra": false,
      "risco": "baixo",
      "tetoExposicaoPct": 8,
      "consenso": {
        "tetoExposicaoPct": 8,
        "risco": "baixo",
        "racional": "Principal de 2045 nao esta ofertado (so o 2045 com juros semestrais, 7,19%, e o IPCA+ 2040/2050). 21 pb abaixo do 2032 com duration muito maior. Teto de referencia."
      },
      "gatilho": "Voltar a ser ofertado e ficar a <= 5 pb do vertice, ou >= 7,5% -> volta a preferido.",
      "fontes": [
        "https://www.tesourodireto.com.br/produtos/titulos/ipca-mais",
        "https://brasilindicadores.com.br/titulos-publicos/taxas-compra/"
      ]
    },
    {
      "ticker": "Tesouro Selic",
      "recomendacao": "AGUARDAR",
      "risco": "baixo",
      "tetoExposicaoPct": 5,
      "consenso": {
        "tetoExposicaoPct": 5,
        "risco": "baixo",
        "racional": "So reserva tatica (o caixa BTG ja cumpre) ou IPCA+ < 5,5%. Ofertado: Selic 2031. CDI real ~7,7% hoje, mas cai a partir do 2S27 pelo Focus; o IPCA+ trava, o Selic nao."
      },
      "gatilho": "IPCA+ longo < 6,5% (neutro) ou < 5,5% (premio baixo).",
      "fontes": [
        "https://api.bcb.gov.br/dados/serie/bcdata.sgs.4389/dados/ultimos/1?formato=json"
      ]
    },
    {
      "ticker": "Tesouro Prefixado 2032",
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoExposicaoPct": 5,
      "consenso": {
        "tetoExposicaoPct": 5,
        "risco": "temporario",
        "racional": "Ofertado (2029 e 2032). 13,79% com implicita de 5,96%, mas a curva nao esta aberta (+0,04 pp sobre a Selic) e as expectativas estao desancoradas. Peso zero por timing, nao por bloqueio; teto de 5% so se o gatilho disparar e o dono aprovar."
      },
      "gatilho": "Pre longo >= Selic + 1 pp e implicita >= 6,5% -> levar ao dono.",
      "fontes": [
        "https://www.tesourodireto.com.br/produtos/titulos/prefixado"
      ]
    },
    {
      "ticker": "CDB IPCA+ (banco com FGC)",
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoExposicaoPct": 5,
      "consenso": {
        "tetoExposicaoPct": 5,
        "risco": "temporario",
        "racional": "Comparado com o Tesouro de mesmo prazo no mesmo dia: Agibank 7,75% dez/2029 (+0,60 pp sobre o empate, faltam 0,40 pp para o minimo de banco medio), Pine 7,40% dez/2030 (+0,18), XP 7,40% dez/2031 (+0,16), BTG 7,21% dez/2031 (+0,01) e BTG 7,01% (-0,11, esgotado). Nenhum paga o premio de credito. Minimo R$ 1.000 e liquidez so no vencimento (exemplo BTG)."
      },
      "gatilho": "Banco grande >= IPCA + 7,38% (dez/2031), 7,23% (dez/2030), 7,09% (dez/2029) ou banco medio >= 8,08% / 7,93% / 7,79%.",
      "fontes": [
        "https://analisa.genialinvestimentos.com.br/carteiras-recomendadas/renda-fixa/Carteira-de-Renda-Fixa--Dezembro",
        "https://www.spacemoney.com.br/investimentos/renda-fixa/taxas-cdb-lci-lca-xp-sexta-feira-11/",
        "https://rendafixa.finance/cdb/banco-btg-pactual-dez-2031-ipca-7-21-2394243"
      ]
    },
    {
      "ticker": "LCI/LCA isenta (emitida ate 31/12/2026)",
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoExposicaoPct": 5,
      "consenso": {
        "tetoExposicaoPct": 5,
        "risco": "temporario",
        "racional": "Lei 15.588 (texto lido no Planalto): art. 38 mantem a isencao dos titulos emitidos e integralizados ate 31/12/2026 ate o vencimento, inclusive no secundario; art. 36 cobra 5% dos emitidos a partir de 01/01/2027. Sem oferta longa em IPCA+ achada para comparar com o piso (~IPCA + 6,25-6,45% em 8 anos)."
      },
      "gatilho": "Oferta com FGC acima do piso de mesmo prazo -> comprar no lugar do Tesouro.",
      "fontes": [
        "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm"
      ]
    }
  ],
  "foraDaCarteira": [
    {
      "ticker": "Tesouro Renda+ 2049",
      "leitura": "CONFIRMADO ofertado (inicio 2030, vence 2049): IPCA + 7,23% a 7,24%, minimo R$ 21,09, carencia 60 dias, custodia zero ao vencimento. Alternativa de ponta longa; dica, decisao do dono.",
      "fontes": [
        "https://www.tesourodireto.com.br/produtos/titulos/renda-mais",
        "https://b3.com.br/pt_br/produtos-e-servicos/tarifas/tarifas-de-tesouro-direto/"
      ]
    },
    {
      "ticker": "Debentures incentivadas AAA",
      "leitura": "Spread medio IPCA+ de 1,11 pp (BTG via Seu Dinheiro, 01/12/2026), maior desde 2023; a Lei 15.588 nao menciona debentures. Sem FGC: fora da politica.",
      "fontes": [
        "https://www.seudinheiro.com/2026/renda-fixa/renda-fixa-isenta-debentures-incentivadas-pagam-o-maior-premio-desde-2023-mlim/"
      ]
    }
  ],
  "achadosParaCEO": [
    "radar_renda_fixa_10h15.ps1 (linhas 78/103) prioriza sempre o vertice ~2045, que NAO e ofertado (principal); a prioridade correta hoje e o IPCA+ 2032",
    "premissas.json/motor: TD-IPCA2035 e TD-IPCA2045 (principal) nao sao ofertados no Tesouro Direto; usar so ofertados (2032, 2040, 2050; com juros 2037/2045/2060; Renda+)",
    "piso dos isentos = 0,85 x taxa do Tesouro e aproximacao; minimos de CDB devem usar o Tesouro de mesmo prazo (tabela C da 2a passada)",
    "premissas.politicaRF.ipcaLongoAtual = 7,39 e a taxa do 2032; com so 2032/2040/2050 ofertados, 7,39 passa a ser a referencia correta",
    "saldo do IPCA+ 2032 no app (R$ 726,98) = 0,23 x PU de venda de 30/11 (R$ 3.160,80); a mercado de 23/12 vale R$ 735,34",
    "taxa da base e da manha; a pagina oficial mostra a ultima cotacao (2032: 7,37% contra 7,39%)"
  ],
  "naoConfirmado": [
    "secundario do BTG/AUVP (login) e minimos de CDB alem do exemplo de R$ 1.000",
    "oferta longa de LCI/LCA isenta em IPCA+",
    "isencao do cotista pessoa fisica nos rendimentos de FII/Fiagro (so fonte secundaria; pedir ao Leao)",
    "CDS e curva DI de 23-26/12 em fonte primaria",
    "juro real de outros emergentes",
    "spread IDA-IPCA Infra em fonte ANBIMA (so BTG e BB-BI)",
    "se o Tesouro volta a ofertar IPCA+ 2035/2045 de principal (revalidar na abertura de 28/12/2026)"
  ]
}
```
## FIM DO PARECER
