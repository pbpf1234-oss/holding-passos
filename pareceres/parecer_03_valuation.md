# PARECER 03 — MESA AÇÕES: VALUATION & QUANT (Comitê Mensal, rodada de 09/12/2026)

## 1. Transparência de dados (leia antes dos números)
- **Pesquisa web REAL nesta rodada** (09/12/2026): ~130 buscas e ~100 leituras de página em 4 frentes paralelas (KLBN4/SAPR4/ALUP4; bancos e seguradoras; elétricas/WEG/Fleury; ABEV/VALE/PETR). Nada copiado do parecer antigo.
- **Fontes usadas:**
  - **Primárias lidas diretamente:**
    - release 3T26 da Ambev (ri.ambev.com.br);
    - 6-K BR GAAP e Performance Report 3T26 da Vale (SEC);
    - relatórios de desempenho 4T25 e 2T26 da Petrobras;
    - apresentação 3T26 da Sanepar e release 2T26 da Alupar (comunicados CVM via Investidor10);
    - Estatuto da Sanepar;
    - avisos aos acionistas da Cemig.
  - **Secundárias de conferência:**
    - Fundamentus (FUND): balanço de 30/09/2026 e cotação de **08/12/2026**;
    - dadosdemercado.com.br (DdM): proventos por data-com e ROE anual;
    - stockanalysis/Wisesheets: ROE anual;
    - imprensa de resultados: InfoMoney, Times Brasil, DGABC, Seu Dinheiro, Investidor10, Money Times, Cenário Energia, Trademap, Quartr.
  - **Bloqueadas (erro 403):** Status Invest, investalk-BB, acionista.com.br e RI da Klabin (404).
- **Janela dos proventos:** data-com de 10/12/2025 a 09/12/2026. Valores brutos por ação **do ticker da custódia**, com os extraordinários listados à parte.
- **Preço:** fechamento de **08/12/2026** (FUND, conferido no DdM).
- **Números deste parecer:**
  - DCF, Bazin e Graham foram recalculados por mim com a mesma fórmula do `valuation.ps1`: FCFE = LPA × (1 − g/ROE 12m), 10 anos + perpetuidade, arredondamento AwayFromZero. A réplica confere com o motor atual: KLBN4 0,76; ITSA4 16,26; SAPR4 0,81; PETR4 54,97.
  - Nas cíclicas, o motor usará o **menor** entre `lpa` e `lpaNormalizado` (regra do `aplicar_pareceres.ps1`), e as contas abaixo já usam esse menor.
- **O que segue NÃO CONFIRMADO** (marcado também por ativo):
  - lucro recorrente da Klabin (nenhuma fonte quantifica);
  - 4T25 recorrente da Sanepar (derivado por diferença);
  - PL dos controladores da Engie e do BB (usado o PL do FUND);
  - divisão ordinário/extraordinário do pacote de dez/2025 da Vale (fontes divergem);
  - conversão US$→R$ do lucro proforma da Vale (câmbio implícito do balanço);
  - lucro recorrente do 3T26 da Petrobras (47,9 bi, só imprensa);
  - recorrente trimestral 1T26/2T26 de Itaúsa e BB Seguridade (só a soma);
  - ações em tesouraria em geral.

## 2. Resposta à 2ª ORDEM ESTREITA — KLBN4 e SAPR4 (com ALUP4 de bônus)

**Conclusão: NÃO há bug de escala Unit × PN em nenhum dos três.** Os valores de `premissas.json` estão por ação, não por unit. Prova: no Fundamentus de 08/12/2026, a KLBN11 e a SAPR11 mostram LPA e VPA exatamente **5×** os da PN, e a ALUP11 mostra **3×**. O "preço 5,6× o teto" (KLBN4) e o "10,6×" (SAPR4) vêm de outra coisa: **lucro 12m deprimido → ROE 12m baixo → a fórmula FCFE do DCF quase zera o fluxo**. Na Sanepar, o LPA contábil está contaminado por um evento não recorrente. Detalhe abaixo.

### KLBN4 — Klabin PN
1. **Ações:**
   - 6.241.478.850, sendo 2.312.800.469 ON e 3.928.678.381 PN, já com a bonificação de 1% de 17/12/2025 (Investidor10, 08/12/2025; FUND 6.241,48 mi em 08/12/2026).
   - Tesouraria de 89,2 mi (aviso de recompra, jun/2026).
   - **Unit KLBN11 = 1 ON + 4 PN** (confirmado). ON e PN recebem o mesmo provento por ação.
2. **Lucro líquido dos controladores 12m = R$ 451,2 mi** (DdM, TTM 3T26). Por trimestre:
   - 4T25: +168 (Investidor10, 11/02/2026);
   - 1T26: −497 (resultado financeiro de −R$ 570 mi com juros e câmbio, ativo biológico e parada de Monte Alegre; Times Brasil/Nord, mai/2026);
   - 2T26: +387;
   - 3T26: +393,1 (Investidor10, 28/10/2026).
3. **PL dos controladores em 30/09/2026 = R$ 9.882,9 mi** (FUND; confere com DdM: 16,50 bi − 6,62 bi de não controladores).
4. **Conta:**
   - **LPA 12m = 451,2 ÷ 6.241,48 = R$ 0,072** (0,073 ex-tesouraria);
   - **VPA = 9.882,9 ÷ 6.241,48 = R$ 1,58**.
5. **Comparação com a base (LPA 0,14 / VPA 1,58 / DPA 0,18):**
   - **VPA e DPA corretos.**
   - **O LPA 0,14 está errado, cerca de 2× acima do real.** Não é escala de unit: em base unit seria cerca de 0,36–0,38. É número **velho**, anterior ao prejuízo do 1T26.
   - **Corrigido para 0,07.**
   - Para referência, informo `lpaNormalizado` = 0,20: os três trimestres positivos anualizados, (168 + 387 + 393,1) ÷ 3 × 4 ÷ 6.241,48. O motor usa o menor dos dois (0,07). O lucro recorrente oficial é **NÃO CONFIRMADO**: nenhuma fonte separa o câmbio dos juros do 1T26.
6. **DPA:** R$ 0,1823 por ação (data-com 15/12/2025, pago em 4 parcelas em 2026). Ajustado pela bonificação, dá 0,1806 → **0,18 confere**. Não há declaração nova até 08/12/2026.
7. **Preço:** **KLBN4 R$ 3,06 em 08/12/2026** (FUND/DdM). A KLBN11 fechou em R$ 15,36 (= 5 × 3,07), coerente.
8. **Setor:**
   - Dívida líquida de R$ 23,98 bi, **3,3× EBITDA em US$** no 3T26 (2T26: 3,2×).
   - EBITDA ajustado 12m de cerca de R$ 7,3 bi.
   - Capex 2026 de R$ 3,3 bi (guidance mantido).
   - Puma II operando, com financiamentos alongados (A-loan para 2034, B-loan para 2033).
   - FCL do 3T26 em conflito (+R$ 73 mi × −R$ 1 mi): **NÃO CONFIRMADO**.
   - **Fato novo (18/11/2026):** explosão na caldeira de recuperação de Otacílio Costa (SC), cerca de 19% da capacidade de papel, operação suspensa. O Safra estima até R$ 540 mi de impacto no EBITDA. O Klabin Day foi adiado.
9. **Preço-teto resultante (ke 0,15; gIni 0,03; g 0,03; cíclica, margem de 25%):**

   | Cenário | LPA | ROE 12m | DCF | Preço máximo (25%) | Preço máximo (piso 20%) | Bazin (8%) | Teto |
   |---|---|---|---|---|---|---|---|
   | LPA 12m (vai ao motor) | 0,07 | 4,4% | **R$ 0,19** | R$ 0,14 | R$ 0,15 | **R$ 2,25** | **R$ 0,14** |
   | Normalizado de referência | 0,20 | 12,7% | R$ 1,31 | R$ 0,98 | R$ 1,05 | R$ 2,25 | R$ 0,98 |

   - Antes de 03/12/2026 o motor rodava com gIni 0,04. Baixei para 0,03 porque, com ROE de 4,4%, crescer custa quase todo o lucro. Com gIni 0,04 o DCF seria R$ 0,13.
   - **Leitura humana:** o DCF por FCFE não "enxerga" uma empresa no vale do ciclo de alavancagem, onde o lucro é comido pelos juros do Puma II. O número é verdadeiro: hoje a Klabin não gera lucro ao acionista que justifique R$ 3,06. A referência prática para uma cíclica no vale é o **Bazin, R$ 2,25**.

### SAPR4 — Sanepar PN
1. **Ações:**
   - **1.511.205.519**, sendo 503.735.259 ON e 1.007.470.260 PN (Estatuto 2025/2026, RI). Não achei tesouraria.
   - **Unit SAPR11 = 1 ON + 4 PN** (confirmado).
   - A PN recebe **10% a mais** de provento: JCP do 2S25 de R$ 0,10 por ON, 0,11 por PN e 0,55 por unit (Financenews, dez/2025).
2. **Lucro 12m contábil = R$ 511,4 mi** (FUND 511,382 mi). Por trimestre:
   - 4T25: cerca de 361 (derivado);
   - 1T26: cerca de 352,7 (derivado);
   - **2T26: −505,2**, porque registrou o passivo regulatório do precatório de IRPJ que a Agepar mandou repassar 100% aos usuários;
   - 3T26: +302,5.
   - **Lucro pro forma sem o precatório** (apresentação 3T26, nov/2026): 9M26 de R$ 1.348 mi (2T26 447; 3T26 398).
3. **PL em 30/09/2026 = R$ 12.406,4 mi** (balanço da apresentação 3T26).
4. **Conta:**
   - LPA contábil 12m = 511,4 ÷ 1.511,2 = **R$ 0,34**;
   - **LPA recorrente 12m = (1.348 + 361) ÷ 1.511,2 = R$ 1,13**;
   - **VPA = 12.406,4 ÷ 1.511,2 = R$ 8,21**.
5. **Comparação com a base (LPA 0,34 / VPA 8,18 / DPA 0,11):**
   - **Sem bug de escala:** o LPA 0,34 é o **contábil** correto por PN.
   - Mas a ordem manda usar o **lucro recorrente**, e o 0,34 carrega um evento **não recorrente**: o reconhecimento único do passivo do precatório. **Corrigido para LPA 1,13** (recorrente, ROE 13,8%, coerente com o ROE histórico de 13–15%) e **VPA 8,21**.
   - O 4T25 entrou sem ajuste. 2025 tinha efeito de precatório a favor, então o 1,13 pode estar levemente superestimado: **NÃO CONFIRMADO em parte**.
   - **DPA 0,11 confere:** JCP de R$ 0,112529 por PN, data-com 30/12/2025. O **JCP do 1S26 foi cancelado** em 24/06/2026 por causa da decisão da Agepar, e não achei JCP do 2S26.
6. **Preço:** **SAPR4 R$ 6,55 em 08/12/2026** (FUND/DdM). A SAPR11 fechou em R$ 33,62.
7. **Setor:**
   - Dívida líquida de R$ 2.422 mi, **0,8× EBITDA** (3T26), com custo de 11,9%.
   - Investimentos de R$ 1.728,6 mi no 9M26 (−7,3%).
   - Reajuste tarifário de 2,5% desde mai/2026 (Res. Agepar 23/2026). A Res. Agepar 92/2026 tira PIS/Cofins da tarifa a partir de 01/01/2027 (reforma tributária, não é revisão).
   - Concessões de 343 municípios padronizadas até **05/06/2048**.
   - Sem notícia de desestatização.
8. **Preço-teto resultante (ke 0,15 estatal; gIni 0,03; g 0,03; margem de 20%):**
   - **DCF R$ 7,59**; preço máximo R$ 6,07 (o piso de 20% coincide);
   - Graham R$ 14,45;
   - **Bazin R$ 1,83**, sobre o DPA de R$ 0,11 de um JCP cancelado;
   - **Teto do motor R$ 1,83**, com preço 3,6× o teto.
   - **Leitura humana:** pelo lucro recorrente a Sanepar vale cerca de R$ 7,59, com o preço 14% abaixo do DCF e P/L recorrente de 5,8. Quem trava o teto agora é **só o dividendo suspenso** por causa da disputa do precatório, um risco temporário e regulatório. Se o JCP voltar ao normal (payout de 25–50% sobre 1,13), o Bazin sobe para a faixa de R$ 4,7–9,4.

### ALUP4 — Alupar PN (conferência)
- **Ações:** 988.880.601 = 329.626.867 units × 3. **Unit ALUP11 = 1 ON + 2 PN**, com o mesmo provento por ON e PN.
- **Conta:**
  - **LPA = 1.030,7 ÷ 988,88 = 1,04** (IFRS, controladores 12m);
  - **VPA = 9.668,5 ÷ 988,88 = 9,78** (era 9,81);
  - **DPA 0,33 confere**.
- **Sem bug de escala.** A ALUP11 mostra LPA 3,13 e VPA 29,33 (×3).
- **Alerta:** o LPA **regulatório**, mais próximo do caixa, é cerca de **0,72** (R$ 713,7 mi em 12m). Com ele, o DCF cairia de R$ 6,82 para R$ 3,58.

## 3. Tabela-resumo (preço de 08/12/2026; ROE 12m = LPA/VPA; cíclicas já com o menor entre LPA 12m e normalizado)

| Ticker | Preço | LPA | VPA | DPA | ROE 12m | DCF | Margem exigida | Preço máx. (dinâm.) | Preço máx. (piso 20%) | Bazin | Graham | Teto (motor) | Preço/Teto | Recomendação | Teto exposição |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,06 | 0,07 | 1,58 | 0,18 | 4,4% | 0,19 | 25% | 0,14 | 0,15 | 2,25 | 1,58 | 0,14 | 21,5× | AGUARDAR | 2% |
| CMIG4 | 11,05 | 1,41 | 10,74 | 1,14 | 13,1% | 9,34 | 20% | 7,47 | 7,47 | 19,00 | 18,46 | 7,47 | 1,48× | AGUARDAR | 4% |
| BBAS3 | 16,16 | 2,21 | 31,63 | 0,57 | 7,0% | 10,82 | 20% | 8,66 | 8,66 | 9,50 | 39,66 | 8,66 | 1,87× | AGUARDAR | 2% |
| WEGE3 | 49,23 | 1,49 | 4,76 | 0,76 | 31,3% | 16,79 | 10% | 15,11 | 13,43 | 12,67 | 12,63 | 12,67 | 3,89× | AGUARDAR | 7% |
| ITSA4 | 12,95 | 1,63 | 8,74 | 0,37 | 18,6% | 15,49 | 15% | 13,17 | 12,39 | 6,17 | 17,90 | 6,17* | 2,10× | COMPRAR | 8% |
| ABEV3 | 16,22 | 1,02 | 5,90 | 0,74 | 17,3% | 8,95 | 15% | 7,61 | 7,16 | 12,33 | 11,64 | 7,61 | 2,13× | AGUARDAR | 6% |
| BBDC3 | 12,80 | 2,46 | 16,83 | 1,47 | 14,6% | 18,75 | 20% | 15,00 | 15,00 | 24,50 | 30,52 | 15,00 | 0,85× | COMPRAR | 4% |
| VALE3 | 58,60 | 7,33 | 45,67 | 4,37 | 16,0% | 50,70 | 25% | 38,03 | 40,56 | 54,63 | 86,79 | 38,03 | 1,54× | AGUARDAR | 3% |
| EGIE3 | 25,84 | 2,07 | 15,05 | 1,12 | 13,8% | 15,24 | 15% | 12,95 | 12,19 | 18,67 | 26,48 | 12,95 | 1,99× | AGUARDAR | 5% |
| FLRY3 | 22,25 | 1,44 | 10,07 | 0,72 | 14,3% | 10,95 | 20% | 8,76 | 8,76 | 12,00 | 18,06 | 8,76 | 2,54× | AGUARDAR | 3% |
| PSSA3 | 41,84 | 5,26 | 25,84 | 3,00 | 20,4% | 50,13 | 15% | 42,61 | 40,10 | 50,00 | 55,30 | 42,61 | 0,98× | COMPRAR | 6% |
| PETR4 | 40,59 | 7,91 | 39,16 | 3,68 | 20,2% | 54,31 | 25% | 40,73 | 43,45 | 46,00 | 83,48 | 40,73 | 1,00× | COMPRAR | 2% |
| BBSE3 | 35,84 | 4,68 | 6,94 | 4,59 | 67,4% | 40,99 | 15% | 34,84 | 32,79 | 76,50 | 27,03 | 34,84 | 1,03× | AGUARDAR | 5% |
| SAPR4 | 6,55 | 1,13 | 8,21 | 0,11 | 13,8% | 7,59 | 20% | 6,07 | 6,07 | 1,83 | 14,45 | 1,83 | 3,58× | AGUARDAR | 4% |
| ALUP4 | 10,72 | 1,04 | 9,78 | 0,33 | 10,6% | 6,82 | 20% | 5,46 | 5,46 | 5,50 | 15,13 | 5,46 | 1,96× | AGUARDAR | 3% |

\* **ITSA4:** o teto de R$ 6,17 sai do Bazin sobre o DPA **ordinário**. Ver a decisão pendente na seção 7.

**Mudanças relevantes em relação à base de 03/12:**
- **EGIE3:** DCF de 24,81 para **15,24**. O LPA 2,78 incluía um ganho não recorrente de R$ 1,26 bi do UBP no 2T26; o recorrente é 2,07. O ke subiu para 0,14 pela alavancagem de 3,1× e pelo curtailment de 26%.
- **SAPR4:** DCF de 0,81 para **7,59** (LPA recorrente).
- **KLBN4:** DCF de 0,76 para **0,19** (LPA real).
- **BBDC3:** teto de 13,47 para **15,00** (LPA recorrente pós-aumento de capital e DPA de 1,47).
- **PSSA3:** teto de 50,00 para **42,61** (LPA recorrente de 5,26, abaixo do contábil de 5,71; gIni de 0,07 para 0,05 pelo guidance revisado).
- **ITSA4:** DPA de 1,10 para 0,37, porque o extraordinário saiu. **Decisão do CEO: manter 0,37** (extraordinário de 2025 foi pontual).
- **KLBN4 (revisão a pedido do 06):** DPA de 0,18 para **0,12**: o intercalar de R$ 1,112 bi saiu de reservas (257% do LPA 12m); 0,12 = piso da meta de 10-20% do EBITDA ajustado (estimativa, RI primário não acessado).
- **BBAS3 (revisão a pedido do 06):** LPA de 2,21 para **1,75** (guidance 2026).
- **VALE3:** LPA de 6,00 para 7,33 (proforma), mas ainda AGUARDAR.

## 4. Regras setoriais aplicadas
### Bancos e seguradoras: sem EV/EBIT e sem Dív.Líq./EBITDA
- **BBAS3:**
  - 3T26 com lucro ajustado de **R$ 1,27 bi** e **ROE de 2,8%**.
  - Guidance de lucro 2026 cortado em 11/11/2026 para **R$ 9–11 bi**: já havia sido de 22–26 para 18–22 bi.
  - Inadimplência acima de 90 dias de **6,08%** (agro 6,92%; PF 9,14%), cobertura de 137,8%.
  - Custo do crédito do 3T26 de R$ 21,2 bi; projeção do ano de R$ 80–83 bi.
  - Basileia de 13,45%, CET1 de **10,80%** (11,27% em junho).
  - **Payout cortado de 30% para 25%** em 2026–27, sem dividendos intermediários em 2027. P/VP de 0,51.
  - LPA: **REVISADO para 1,75** (antes 2,21 contábil 12m): ponto médio do guidance 2026 (R$ 10 bi ÷ 5,73 bi ações), porque o 4T25 (R$ 5,74 bi) não se repete. Fonte: cobertura do release de 11/11/2026 (Times Brasil, Brapi, Quartr); o release do RI **NÃO foi acessado**. DCF e Bazin ficam para o motor recalcular.
- **BBDC3:**
  - **Quatro trimestres seguidos de ROAE acima de 15%:** 15,2% / 15,8% / 16,2% / **16,1%** (3T26), já com o aumento de capital de R$ 10 bi (+604,9 mi ações, creditadas em 13/10/2026).
  - Inadimplência acima de 90 dias de 4,6%, cobertura de 142,6%; PDD de R$ 10,6 bi (+24,3%).
  - Basileia de 16,0%; CET1 NÃO CONFIRMADO. P/VP de 0,76.
  - Recompra de até 53,4 mi BBDC3 (nov/26–mai/28).
  - LPA recorrente de 2,46 sobre **11,197 bi ações**, já pós-aumento (conservador).
- **ITSA4:**
  - Lucro recorrente 12m de R$ 18,3 bi; **ROE recorrente do 3T26 de 21,1%**. O Itaú responde por ~90% do lucro.
  - Desconto de holding de 18–20%. P/VP de 1,48. Dívida líquida consolidada de R$ 3,6 bi.
- **PSSA3:**
  - Lucro recorrente do 3T26 de R$ 713 mi, ROAE recorrente de **17,6%** (−5,4 p.p.).
  - Por vertical: Seguro R$ 443 mi (ROAE de 32%), Saúde R$ 84 mi (−34%; sinistralidade de 82%), Bank R$ 171 mi (−13%; perdas de crédito +48%).
  - Guidance do Bank revisto para pior em 05/11/2026 (perdas de R$ 3,4–3,8 bi).
  - Payout contábil de ~52%. P/VP de 1,62.
- **BBSE3:**
  - Lucro gerencial 12m de R$ 9,09 bi; ROE 12m de ~67%.
  - **Payout de ~87–97% por modelo de negócio asset-light: NÃO é dividend trap.**
  - Risco real no topo de linha: prêmios da Brasilseg do 3T26 em −19% (agrícola −32%); guidance de prêmios cortado em 03/11/2026 (fontes divergem: −11% a −15% ou −3% a −15%).
  - Contrato de distribuição com o BB até **2033**.
  - Citi, JPM, Itaú BBA e Safra recomendam venda (alvos de R$ 32–39); HSBC recomenda compra (R$ 46).
  - Por isso gIni = **0,02**.

### Elétricas, saneamento e transmissão: Dív.Líq./EBITDA, receita regulada, concessão e capex
- **CMIG4:**
  - Dív.Líq./EBITDA ajustado de **2,43×** (R$ 19,7 bi).
  - Capex de ~R$ 7 bi em 2026 (R$ 4,1 bi na distribuição).
  - Concessões:
    - Cemig D até 31/12/2045;
    - Sá Carvalho prorrogada por 30 anos (28/08/2026);
    - **Emborcação (05/2027) e Nova Ponte (08/2027):** a ANEEL recomendou a prorrogação, mas a decisão do MME é **NÃO CONFIRMADA**.
  - Lucro recorrente 12m de R$ 4,04 bi: excluí o acordo trabalhista no TRT de +788 mi (4T25) e as reversões de provisão de +1.071 mi (3T26).
  - Novo presidente toma posse em 06/01/2027.
- **EGIE3:**
  - Dív.Líq./EBITDA de **3,1×** (R$ 25,3 bi).
  - Follow-on de R$ 8,36 bi (jul/26), sendo R$ 5,74 bi integralizados com 40% de Jirau.
  - **Curtailment de 26%** da geração no 3T26.
  - Transmissão em obra: Asa Branca (03/2029) e Graúna (12/2029). Novos lotes com RAP de R$ 122,8 mi.
  - Jaguara com receita de capacidade de R$ 270,4 mi/ano a partir de 08/2030. Leilão de baterias de 300 MW (02/12/2026).
  - Payout de 55%.
  - **Prazo das concessões e % contratado: NÃO CONFIRMADOS.**
- **SAPR4:** 0,8× EBITDA; concessões até 2048; precatório e tarifa (ver seção 2).
- **ALUP4:**
  - Dív.Líq. regulatória de **R$ 9,70 bi, 3,2× EBITDA regulatório**.
  - RAP do ciclo 2026/27 reajustada (+4,72% nos contratos IPCA, +1,95% nos IGP-M); a RAP consolidada é **NÃO CONFIRMADA**.
  - **15 projetos em obra até 2031, com capex de R$ 10,4 bi.**
  - Troca STN/TNE com a AXIA, com torna de R$ 367 mi a receber.
  - Payout de ~32% do lucro regulatório.

## 5. Fórmula Mágica (as 15 ações)
- **Não financeiras:** pela regra de Greenblatt, EV/EBIT (rendimento = EBIT/EV) + ROIC, com dados do FUND de 08/12/2026.
- **Bancos e seguradoras:** EV/EBIT é proibido. Uso o proxy coerente com o setor: rendimento do lucro = 1 ÷ P/L recorrente, e ROE 12m no lugar do ROIC.
- **Ranking:** soma das posições, com empate decidido pelo rendimento. Score = 10 − (rank − 1) × 10/14.

| Rank | Ticker | Rendimento (EBIT/EV ou 1/PL) | Pos. | ROIC/ROE | Pos. | Soma | Score |
|---|---|---|---|---|---|---|---|
| 1 | PETR4 | 31,9% (EV/EBIT 3,13) | 1 | 21,4% | 3 | 4 | 10 |
| 2 | BBSE3 | 13,0% (P/L 7,7) | 8 | 67,4% | 1 | 9 | 9 |
| 3 | VALE3 | 20,0% (EV/EBIT 5,00) | 3 | 16,5% | 7 | 10 | 9 |
| 4 | SAPR4 | 20,8% (EV/EBIT 4,81) | 2 | 11,7% | 10 | 12 | 8 |
| 5 | BBDC3 | 19,2% (P/L 5,2) | 4 | 14,6% | 8 | 12 | 7 |
| 6 | ITSA4 | 12,7% (P/L 7,9) | 9 | 18,6% | 6 | 15 | 6 |
| 7 | PSSA3 | 12,5% (P/L 8,0) | 10 | 20,4% | 5 | 15 | 6 |
| 8 | ABEV3 | 8,9% (EV/EBIT 11,21) | 13 | 20,7% | 4 | 17 | 5 |
| 9 | WEGE3 | 4,1% (EV/EBIT 24,18) | 15 | 23,5% | 2 | 17 | 4 |
| 10 | ALUP4 | 14,2% (EV/EBIT 7,02) | 5 | 9,6% | 13 | 18 | 4 |
| 11 | CMIG4 | 13,3% (EV/EBIT 7,53) | 7 | 10,4% | 12 | 19 | 3 |
| 12 | BBAS3 | 13,7% (P/L 7,3) | 6 | 7,0% | 14 | 20 | 2 |
| 13 | FLRY3 | 9,3% (EV/EBIT 10,75) | 12 | 13,4% | 9 | 21 | 1 |
| 14 | EGIE3 | 9,6% (EV/EBIT 10,40) | 11 | 10,6% | 11 | 22 | 1 |
| 15 | KLBN4 | 5,2% (EV/EBIT 19,15) | 14 | 4,6% | 15 | 29 | 0 |

## 6. Postura de gestor — por ação
- **KLBN4 — AGUARDAR KLBN4 PORQUE:**
  - O lucro 12m real é de R$ 0,07 por ação (ROE de 4,4%), e não 0,14. Os juros do Puma II e o câmbio comem o resultado, e a explosão da caldeira de Otacílio Costa (18/11) tira até R$ 540 mi de EBITDA.
  - DCF de R$ 0,19 e Bazin de R$ 2,25, contra preço de R$ 3,06. P/L de 44.
  - Não é Quarentena: tem florestas próprias, custo-caixa baixo e dívida alongada até 2033–34. É ciclo de colheita adiado.
  - **Gatilho:** preço até o Bazin de R$ 2,25 **e** LPA recorrente anualizado de volta acima de R$ 0,20, com Dív.Líq./EBITDA abaixo de 3,0×.
- **CMIG4 — AGUARDAR CMIG4 PORQUE:**
  - O LPA recorrente é de R$ 1,41, depois de tirar o TRT e as reversões de provisão. DCF de R$ 9,34, abaixo do preço de R$ 11,05.
  - DY de 10,3% (R$ 1,14, sem extraordinário) e alavancagem saudável (2,43×), mas há controle estadual e a decisão do MME sobre Emborcação e Nova Ponte está pendente.
  - **Gatilho:** R$ 7,47 (DCF × 0,80), ou confirmação da prorrogação das usinas sem ônus.
- **BBAS3 — AGUARDAR BBAS3 PORQUE:**
  - Está barato (P/VP de 0,51), mas por motivo real: ROE de 2,8% no 3T26, guidance de 2026 cortado para R$ 9–11 bi, inadimplência do agro de 6,92%, CET1 caindo para 10,8% e payout cortado para 25%.
  - O Bazin (R$ 9,50) e o DCF (R$ 10,82) ficam abaixo de R$ 16,16.
  - **Gatilho:** R$ 8,66, ou guidance de 2027 com ROE acima de 12%.
- **WEGE3 — AGUARDAR WEGE3 PORQUE:**
  - É a melhor máquina da lista (ROE de 31%, ROIC de ~23–33%, 62,5% da receita no exterior, data centers nos EUA). Mas o lucro do 9M26 caiu 2,2%, a margem EBITDA cedeu 0,6 p.p. e o preço embute P/L de 33.
  - DCF de R$ 16,79 (gIni reduzido de 0,09 para 0,07 pelo lucro estável).
  - **Gatilho:** R$ 12,67 (Bazin) ou R$ 15,11 (DCF com margem de 10%). Compra só em correção forte.
- **ITSA4 — CHEGOU A HORA DE COMPRAR ITSA4 PORQUE:**
  - DCF de **R$ 15,49**, com preço máximo de **R$ 13,17** (margem de 15%) acima do preço de R$ 12,95.
  - P/L recorrente de 7,9, ROE recorrente de 21,1% no 3T26, desconto de holding de 18–20% e Graham de R$ 17,90.
  - O Bazin ordinário (R$ 6,17) sub-lê a empresa porque o Itaú devolve o excesso de capital todo ano em forma de "extraordinário" (seção 7).
  - **Gatilho:** comprar até R$ 13,17.
- **ABEV3 — AGUARDAR ABEV3 PORQUE:**
  - Negócio de caixa líquido (R$ 19,2 bi), margem EBITDA de 33,7% e recompra de 190 mi ações. Mas o volume no Brasil está praticamente parado (+0,5% no 3T26) e há o Imposto Seletivo de 4,2% a partir de 02/2027 (MP 1.399/2026, ainda no Congresso).
  - DCF de R$ 8,95 contra preço de R$ 16,22 (P/L de 15,9).
  - **Gatilho:** R$ 7,61.
- **BBDC3 — CHEGOU A HORA DE COMPRAR BBDC3 PORQUE:**
  - O turnaround entregou quatro leituras seguidas de ROAE acima de 15% (16,1% no 3T26), já com o aumento de capital.
  - DCF de **R$ 18,75**, com preço máximo de **R$ 15,00** e Bazin de R$ 24,50, acima do preço de R$ 12,80. P/L de 5,2 e P/VP de 0,76.
  - JCP de R$ 1,47 em 12m (DY de 11,5%), com recompra em curso. A PDD (+24%) é o risco a vigiar.
  - **Gatilho:** comprar até R$ 15,00.
- **VALE3 — AGUARDAR VALE3 PORQUE:**
  - Mesmo pelo lucro proforma (excluindo a baixa do níquel e os impostos do 4T25), o DCF é de R$ 50,70 e o teto de R$ 38,03, contra preço de R$ 58,60.
  - Minério realizado de US$ 85/t, volume de 2027 menor (325–340 Mt), dívida expandida de US$ 16,4 bi e CFO descartando extraordinário.
  - **Gatilho:** R$ 38,03 (fundo de ciclo).
- **EGIE3 — AGUARDAR EGIE3 PORQUE:**
  - O LPA de 2,78 da base estava inflado pelo ganho de R$ 1,26 bi do UBP. O recorrente é de R$ 2,07, e com ke de 0,14 (alavancagem de 3,1× e curtailment de 26%) o DCF é de **R$ 15,24**, contra preço de R$ 25,84.
  - Contratos indexados e transmissão em obra são colheita para 2029–30.
  - **Gatilho:** R$ 12,95, ou queda da alavancagem abaixo de 2,5× com Jirau já no lucro cheio.
- **FLRY3 — AGUARDAR FLRY3 PORQUE:**
  - A virada é real (lucro do 3T26 de R$ 264 mi, +42,9%; EBITDA +12%; dívida de 1,0×; DPA corrigido para R$ 0,72).
  - Mas o ROE 12m de 14,3% com ke de 14% deixa o DCF em R$ 10,95, contra preço de R$ 22,25 (P/L de 15,5).
  - **Gatilho:** R$ 8,76, ou ROE sustentado acima de 18%.
- **PSSA3 — CHEGOU A HORA DE COMPRAR PSSA3 PORQUE:**
  - Pelo lucro **recorrente** (R$ 5,26, abaixo do contábil de 5,71), o DCF é de **R$ 50,13**, com preço máximo de **R$ 42,61**, acima do preço de R$ 41,84. Bazin de R$ 50,00, Graham de R$ 55,30 e P/L de 8,0.
  - O payout alto não é trap. O Seguro segue com ROAE de 32%. A Saúde (−34%) e o Bank (perdas +48%) são o risco temporário.
  - Margem estreita: compra gradual. **Gatilho:** até R$ 42,61 (pelo piso de 20%, R$ 40,10).
- **PETR4 — CHEGOU A HORA DE COMPRAR PETR4 (peso pequeno) PORQUE:**
  - Mesmo pelo LPA **normalizado** de R$ 7,91 (média de 2024–25 sem eventos exclusivos, Brent de ~US$ 69–74, contra os R$ 11,88 de hoje com Brent alto), o DCF é de **R$ 54,31** e o preço máximo de **R$ 40,73** (margem de 25%) cobre o preço de R$ 40,59, já ex-extraordinário. P/L normalizado de 5,1 e DY ordinário de 9,1%.
  - Risco alto e político: capex de US$ 122 bi no plano 2027–31 (+12%), dividendos concentrados em 2030–31 e o extraordinário possivelmente descontado de 2027 (NÃO CONFIRMADO).
  - **Gatilho:** só até R$ 40,73. Acima disso, aguardar.
- **BBSE3 — AGUARDAR BBSE3 PORQUE:**
  - O DCF (R$ 40,99, gIni de 0,02) dá preço máximo de **R$ 34,84**, só R$ 1 abaixo do preço de R$ 35,84.
  - O negócio é excelente (ROE de ~67%; payout por modelo de negócio, não é trap). Mas os prêmios da Brasilseg caíram 19% no 3T26, o guidance foi cortado e o mercado precifica risco no contrato com o BB (2033).
  - **Gatilho:** R$ 34,84 (DY de ~13% no gatilho).
- **SAPR4 — AGUARDAR SAPR4 PORQUE:**
  - Pelo lucro recorrente (R$ 1,13; P/L de 5,8; P/VP de 0,80) a Sanepar está barata: DCF de R$ 7,59. Mas o preço de R$ 6,55 ainda fica acima do preço máximo do DCF (R$ 6,07).
  - O JCP do 1S26 foi cancelado pela disputa do precatório, e o Bazin (R$ 1,83) trava o teto. É risco temporário e regulatório.
  - **Gatilho:** R$ 6,07, ou retomada do JCP (o Bazin volta a ~R$ 4,7–9,4).
- **ALUP4 — AGUARDAR ALUP4 PORQUE:**
  - A RAP é indexada e a receita previsível, mas a dívida regulatória é de 3,2× com R$ 10,4 bi de capex até 2031, o DY é de 3,1% e o lucro regulatório (R$ 0,72 por ação) fica bem abaixo do IFRS.
  - DCF de R$ 6,82, contra preço de R$ 10,72.
  - **Gatilho:** R$ 5,46.

## 7. Pontos para o CEO e para o Card 06 (decisões que não são desta mesa)
1. **ITSA4, DPA:** gravei **0,37** (só o ordinário), conforme a ordem ("sem extraordinários").
   - Na data-com de 09/12/2025, exatamente na borda da janela, houve **extraordinário de R$ 0,7754 + JCP de R$ 0,0182**, inflado pela corrida antes da tributação de dividendos de 2026. Até 09/12/2026 não achei extraordinário novo.
   - Se o Comitê classificar a distribuição anual de excesso de capital do Itaú como recorrente, o DPA vai a ~1,14, o Bazin a R$ 19,07 e o teto a R$ 13,17 (DCF). Aí o motor passa a concordar com a minha recomendação COMPRAR.
2. **WEGE3, DPA:** gravei **0,76**, o ordinário do último ciclo anual completo: o pacote de dez/2025 (0,3417 + 0,1113) mais os três JCPs de 2026 (0,312).
   - A data-com do pacote de dez/2025 ficou 6 dias fora da janela. Na janela estrita, o DPA seria 0,31 (Bazin de R$ 5,20).
   - O extraordinário de R$ 1,2385 (reservas, dez/2025) está excluído.
3. **VALE3 e PETR4 (cíclicas):**
   - O LPA 12m contábil da Vale é de **R$ 0,51** (baixa de US$ 3,5 bi no níquel e de US$ 2,8 bi em impostos diferidos no 4T25). Gravei o proforma (7,56) como `lpa` e o normalizado conservador (**7,33**, que é o proforma de 2024) como `lpaNormalizado`. O motor usa 7,33.
   - Na Petrobras, o LPA 12m sem eventos exclusivos é de 11,88 (Brent alto) e o normalizado de **7,91**. O motor usa 7,91.
4. **Extraordinários listados à parte (fora do DPA):**
   - PETR4: R$ 1,2104 (data-com 07/12/2026).
   - VALE3: ~R$ 1,24 do pacote de dez/2025 (NÃO CONFIRMADO; fontes divergem).
   - ABEV3: ~R$ 0,11 "adicional" de dez/2025.
   - WEGE3: R$ 1,2385.
   - ITSA4: R$ 0,7754.
   - FLRY3: dividendo de reservas de R$ 0,6642 (data-com 02/12/2025, fora da janela).
   - Já anunciado, ainda sem data-com: PETR4 3T26, R$ 1,1873 (data-com 21/12/2026).
5. **Margem dinâmica:**
   - Proponho WEGE3 em 10% (moat Forte, minha leitura).
   - O motor só aplica 10% com nota Buffett ≥ 8,5. Com a nota antiga (7,8) ele usa 15%, e o preço máximo fica em R$ 14,27. Em ambos os casos o teto é o Bazin (R$ 12,67).
   - As duas colunas (dinâmica e piso de 20%) estão na tabela.
6. **ROE 5 anos (`roe5a`), mudanças que afetam o critério 1 do Cerrado (automático):**
   - **ALUP4 cai de 0,155 para 0,132** (controladores, LPA/VPA do DdM). Os 15,6% de antes incluíam minoritários. O critério 1 vira 0.
   - **EGIE3 = 0,302** e **VALE3 = 0,327** estão inflados por não recorrentes e pelo superciclo de 2021–22, respectivamente.
   - **KLBN4:** mantive 0,289 (DdM com minoritários), mais conservador que os 34,6% sobre o PL encolhido pelo hedge.

```json
{
 "acoes": {
  "KLBN4": {
   "lpa": 0.07, "lpaNormalizado": 0.20, "vpa": 1.58, "dpa": 0.12, "roe5a": 0.289,
   "ke": 0.15, "gIni": 0.03, "g": 0.03, "perfil": "ciclica", "margemExigida": 0.25,
   "magicaRank": 15, "magicaScore": 0, "evebit": 19.15, "roic": 4.6, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR KLBN4 PORQUE o lucro 12m real e R$ 0,07/acao (ROE 4,4%; LPA 0,14 da base estava velho, NAO e bug Unit x PN: KLBN11 = 1 ON + 4 PN mostra 5x) e a explosao da caldeira de Otacilio Costa (18/11) tira ate R$ 540 mi de EBITDA; DPA recorrente 0,12 (nao 0,18: o intercalar de R$ 1,112 bi de dez/2025 saiu de reservas e pagou 257% do LPA 12m); DCF R$ 0,19 e Bazin ~R$ 1,50 (0,12 / 8%) contra preco R$ 3,06. Ciclo de colheita adiado, nao Quarentena. Gatilho: preco ate ~R$ 1,50 e LPA recorrente anualizado > R$ 0,20 com Div.Liq./EBITDA < 3,0x.",
   "preco": 3.06, "precoData": "2026-12-08",
   "fontes": "Acoes 6.241.478.850 (2.312,8 mi ON + 3.928,7 mi PN; Investidor10 08/12/2025, Fundamentus 08/12/2026); LL controladores 12m R$ 451,2 mi (dadosdemercado TTM 3T26; trimestres Investidor10 4T25 +168, 1T26 -497, 2T26 +387, 3T26 +393,1); PL controladores 30/09/2026 R$ 9.882,9 mi (Fundamentus/DdM); DPA 0,1823 data-com 15/12/2025 (Investidor10/DdM); preco Fundamentus 08/12/2026; Div.Liq. R$ 23,98 bi 3,3x US$ (Investidor10 28/10/2026); fato relevante caldeira 18/11/2026. DPA recorrente 0,12 = ESTIMATIVA: piso da meta de distribuicao de 10-20% do EBITDA ajustado (politica Klabin de out/2024; 10% x ~R$ 7,3 bi / 6.241 mi acoes = 0,117); dividendo minimo estatutario = 25% do lucro ajustado (~0,05 sobre LPA normalizado). Intercalar 0,1823 (R$ 1,112 bi, data-com 15/12/2025, 4 parcelas em 2026) tratado como nao recorrente; nenhuma declaracao nova em 2026 localizada. Fato relevante/RI primario NAO ACESSADO nesta rodada. Lucro recorrente e FCL 3T26 NAO CONFIRMADO (RI Klabin 404, Status Invest 403).",
   "consenso": { "tetoExposicaoPct": 2, "risco": "temporario", "racional": "Klabin tem florestas proprias e divida alongada ate 2033-34, mas hoje o lucro ao acionista e quase zero (ROE 4,4%), alavancagem 3,3x e a caldeira de Otacilio Costa parou: 2% por prudencia, sem zerar; sobe com LPA recorrente > R$ 0,20 e alavancagem < 3x." }
  },
  "CMIG4": {
   "lpa": 1.41, "lpaNormalizado": null, "vpa": 10.74, "dpa": 1.14, "roe5a": 0.22,
   "ke": 0.15, "gIni": 0.03, "g": 0.03, "perfil": "perene", "margemExigida": 0.20,
   "magicaRank": 11, "magicaScore": 3, "evebit": 7.53, "roic": 10.4, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR CMIG4 PORQUE o LPA recorrente e R$ 1,41 (exclui acordo TRT +R$ 788 mi no 4T25 e reversoes de provisao +R$ 1.071 mi no 3T26) e o DCF R$ 9,34 fica abaixo do preco R$ 11,05; DY 10,3% e alavancagem 2,43x sao bons, mas ha controle estadual e decisao do MME sobre Emborcacao/Nova Ponte pendente. Gatilho: R$ 7,47 ou prorrogacao das usinas confirmada sem onus.",
   "preco": 11.05, "precoData": "2026-12-08",
   "fontes": "Acoes 2.861,78 mi (Fundamentus 30/09/2026; 2.860,7 mi com direito ao JCP de 17/09/2026); lucro ajustado 4T25 1.022 / 1T26 979 / 2T26 1.116,5 / 3T26 922,8 (InfoMoney, Seu Dinheiro, Diario do Comercio 13/11/2026); PL R$ 30.718 mi (Fundamentus); proventos 12m R$ 1,139 (Avisos aos Acionistas Cemig RI; DdM); ROE 2021-25 (stockanalysis); Div.Liq./EBITDA 2,43x (Diario do Comercio 13/11/2026). Decisao MME Emborcacao/Nova Ponte e PL so de controladores NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 4, "risco": "temporario", "racional": "Eletrica perene com divida saudavel (2,43x) e DY de 10%, mas lucro reportado inflado por nao recorrentes, controlador politico e usinas vencendo em 2027: 4% ate a renovacao e a nova gestao se confirmarem." }
  },
  "BBAS3": {
   "lpa": 1.75, "lpaNormalizado": null, "vpa": 31.63, "dpa": 0.57, "roe5a": 0.183,
   "ke": 0.15, "gIni": 0.03, "g": 0.03, "perfil": "perene", "margemExigida": 0.20,
   "magicaRank": 12, "magicaScore": 2, "evebit": null, "roic": null, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR BBAS3 PORQUE o P/VP 0,51 esconde ROE de 2,8% no 3T26, guidance 2026 cortado para R$ 9-11 bi (ponto medio R$ 10 bi / 5,73 bi acoes = LPA 1,75, adotado; ROE implicito 5,5%), inadimplencia agro 6,92%, CET1 10,8% em queda e payout cortado para 25%; Bazin e DCF serao recalculados pelo motor com LPA 1,75 (os R$ 9,50 / R$ 10,82 anteriores usavam LPA 2,21) e ficam abaixo de R$ 16,16. Banco sem EV/EBIT. Gatilho: R$ 8,66 ou guidance 2027 com ROE > 12%.",
   "preco": 16.16, "precoData": "2026-12-08",
   "fontes": "Acoes 5.730,83 mi e PL R$ 181,263 bi (Fundamentus 30/09/2026); LL contabil 12m R$ 12,665 bi (Fundamentus) e ajustado 12m ~R$ 14,34 bi (InfoMoney, Times Brasil 11/11/2026, DGABC); guidance, inadimplencia, Basileia 13,45%/CET1 10,80%, custo do credito (Times Brasil e Seu Dinheiro 11/11/2026); payout 25% (BPMoney); proventos 12m R$ 0,5727 (DdM); ROE ajustado 2021-25 (releases via imprensa). LPA 1,75 = guidance 2026 (ponto medio R$ 10 bi, faixa R$ 9-11 bi, ajustado) / 5,73 bi acoes; confirmado por imprensa (Times Brasil, Brapi, Quartr 11/11/2026); release de RI do BB NAO ACESSADO. Lucro ajustado 9M26 R$ 8,6 bi (Visno). PL de controladores e tesouraria NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 2, "risco": "alto", "racional": "Banco barato por motivo real (agro, ROE 2,8%, guidance cortado tres vezes, payout menor), mas capitalizado e lucrativo: peso minimo de 2%, comprando so com margem; sobe se o ROE voltar acima de 12-15%." }
  },
  "WEGE3": {
   "lpa": 1.49, "lpaNormalizado": null, "vpa": 4.76, "dpa": 0.76, "roe5a": 0.312,
   "ke": 0.13, "gIni": 0.07, "g": 0.04, "perfil": "perene", "margemExigida": 0.10,
   "magicaRank": 9, "magicaScore": 4, "evebit": 24.18, "roic": 23.5, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR WEGE3 PORQUE e a melhor maquina da lista (ROE 31%, 62,5% da receita no exterior), mas o lucro do 9M26 caiu 2,2%, margem EBITDA 21,6% (-0,6 p.p.) e o preco embute P/L 33 e P/VP 10; DCF R$ 16,79 (gIni 0,07). Gatilho: R$ 12,67 (Bazin) / R$ 15,11 (DCF com margem de 10%).",
   "preco": 49.23, "precoData": "2026-12-08",
   "fontes": "Acoes 4.197,32 mi, LL 12m R$ 6.268,8 mi e PL R$ 19.956,8 mi (Fundamentus 30/09/2026); 3T26 receita R$ 10,86 bi, EBITDA R$ 2,345 bi, lucro R$ 1,665 bi (DGABC/Forbes 21/10/2026); proventos ordinarios: dez/2025 0,3417+0,1113 e JCP 2026 0,10012+0,10442+0,10721 (DdM); extraordinario R$ 1,2385 excluido; ROE 2021-25 (stockanalysis); EV/EBIT e ROIC (Fundamentus 08/12/2026).",
   "consenso": { "tetoExposicaoPct": 7, "risco": "baixo", "racional": "Negocio de altissima qualidade com caixa liquido; o risco e so de preco (P/L 33): 7% de teto e compra apenas em correcao forte ate o preco-teto." }
  },
  "ITSA4": {
   "lpa": 1.63, "lpaNormalizado": null, "vpa": 8.74, "dpa": 0.37, "roe5a": 0.183,
   "ke": 0.13, "gIni": 0.06, "g": 0.04, "perfil": "perene", "margemExigida": 0.15,
   "magicaRank": 6, "magicaScore": 6, "evebit": null, "roic": null, "cerrado15": null, "status": "Saudável",
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR ITSA4 PORQUE o DCF e R$ 15,49 e o preco maximo (margem 15%) R$ 13,17 fica acima de R$ 12,95, com P/L recorrente 7,9, ROE recorrente 21,1% no 3T26, desconto de holding de 18-20% e Graham R$ 17,90. O Bazin ordinario (DPA 0,37, R$ 6,17) sub-le a holding porque o Itau devolve o excesso de capital todo ano como extraordinario (CEO/06 decidem se e recorrente). Gatilho: comprar ate R$ 13,17.",
   "preco": 12.95, "precoData": "2026-12-08",
   "fontes": "Acoes 11.213,7 mi, PL R$ 97,973 bi, LL contabil 12m R$ 18,909 bi (Fundamentus 30/09/2026); recorrente 4T25 R$ 4,448 bi (Safra/Money Times), 9M26 R$ 13,859 bi e 3T26 R$ 5,062 bi (Times Brasil 09/11/2026); proventos ordinarios 12m 0,0968+0,116+0,138+0,0182 (Fundamentus); extraordinario R$ 0,7754 (data-com 09/12/2025) excluido; ROE recorrente 2021-25 (releases). Recorrente 1T26/2T26 separados e caixa da holding individual NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 8, "risco": "baixo", "racional": "Holding do Itau com ROE de 21%, divida baixa e desconto de holding; o limite de 8% vem da concentracao em um unico banco e do teto setorial de Bancos (15%) somado a BBDC3 e BBAS3." }
  },
  "ABEV3": {
   "lpa": 1.02, "lpaNormalizado": null, "vpa": 5.90, "dpa": 0.74, "roe5a": 0.167,
   "ke": 0.13, "gIni": 0.04, "g": 0.035, "perfil": "perene", "margemExigida": 0.15,
   "magicaRank": 8, "magicaScore": 5, "evebit": 11.21, "roic": 20.7, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR ABEV3 PORQUE, apesar de caixa liquido de R$ 19,2 bi, margem EBITDA 33,7% e recompra de ate 190 mi acoes, o volume de cerveja no Brasil esta parado (+0,5% no 3T26) e vem Imposto Seletivo de 4,2% a partir de fev/2027 (MP 1.399/2026); DCF R$ 8,95 contra R$ 16,22 (P/L 15,9). Gatilho: R$ 7,61.",
   "preco": 16.22, "precoData": "2026-12-08",
   "fontes": "Release 3T26 Ambev (ri.ambev.com.br, 29/10/2026): LL controladores 3T26 R$ 4.245,4 mi, 9M26 R$ 11.400,6 mi, PL controladores R$ 90.895,7 mi, media ponderada 15.417,7 mi acoes, caixa liquido; LL 12m R$ 15.747,2 mi (Fundamentus); proventos 12m R$ 0,8464 menos adicional ~R$ 0,11 de dez/2025 (DdM, Investidor10 09/12/2025); ROE 2021-25 (Wisesheets); EV/EBIT e ROIC (Fundamentus 08/12/2026).",
   "consenso": { "tetoExposicaoPct": 6, "risco": "baixo", "racional": "Defensiva de caixa liquido e marca dominante, porem cara (P/L 16, preco 2x o teto) e com risco tributario do Imposto Seletivo: 6% e compra so com margem." }
  },
  "BBDC3": {
   "lpa": 2.46, "lpaNormalizado": null, "vpa": 16.83, "dpa": 1.47, "roe5a": 0.135,
   "ke": 0.14, "gIni": 0.06, "g": 0.035, "perfil": "perene", "margemExigida": 0.20,
   "magicaRank": 5, "magicaScore": 7, "evebit": null, "roic": null, "cerrado15": null, "status": "Saudável",
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR BBDC3 PORQUE o turnaround entregou quatro trimestres seguidos de ROAE > 15% (16,1% no 3T26) ja com o aumento de capital de R$ 10 bi; DCF R$ 18,75, preco maximo R$ 15,00 e Bazin R$ 24,50 acima do preco R$ 12,80, com P/L 5,2, P/VP 0,76, JCP 12m R$ 1,47 e recompra em curso. Banco sem EV/EBIT. Risco a vigiar: PDD +24%. Gatilho: comprar ate R$ 15,00.",
   "preco": 12.80, "precoData": "2026-12-08",
   "fontes": "Acoes 11.196,9 mi (inclui 604,85 mi do aumento de capital creditado em 13/10/2026) e PL R$ 188,475 bi (Fundamentus 30/09/2026); lucro recorrente 4T25 6,516 / 1T26 6,811 / 2T26 7,050 / 3T26 7,109 bi (Bloomberg Linea, Seu Dinheiro, InfoMoney); ROAE, inadimplencia 4,6%, cobertura 142,6%, Basileia 16,0% (Genial 3T26); JCP 12m ON (Fundamentus); recompra (Seu Dinheiro). CET1 e payout formal NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 4, "risco": "temporario", "racional": "Quatro leituras de ROAE acima de 15% e preco abaixo do teto justificam subir de 3% para 4%; nao mais que isso porque a PDD ainda cresce e o ROE de 5 anos e 13,5%." }
  },
  "VALE3": {
   "lpa": 7.56, "lpaNormalizado": 7.33, "vpa": 45.67, "dpa": 4.37, "roe5a": 0.327,
   "ke": 0.15, "gIni": 0.02, "g": 0.03, "perfil": "ciclica", "margemExigida": 0.25,
   "magicaRank": 3, "magicaScore": 9, "evebit": 5.00, "roic": 16.5, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR VALE3 PORQUE mesmo pelo lucro proforma (sem baixas do niquel e de impostos diferidos do 4T25) o DCF e R$ 50,70 e o teto R$ 38,03 contra preco R$ 58,60; minerio realizado US$ 85/t, volume 2027 menor (325-340 Mt), divida expandida US$ 16,4 bi e CFO sem extraordinario. Gatilho: R$ 38,03 (fundo de ciclo).",
   "preco": 58.60, "precoData": "2026-12-08",
   "fontes": "6-K BR GAAP 3T26 e Performance Report 3T26 (SEC, 30/10/2026): acoes medias 4.264,5 mi, PL controladores R$ 194.758 mi, lucro proforma 12m US$ 6.178 mi (4T25 1.464 / 1T26 1.893 / 2T26 1.566 / 3T26 1.255); LL contabil 12m R$ 2.188 mi (Fundamentus); proventos 12m R$ 5,612 (DdM, Forbes); Vale Day 01/12/2026; EV/EBIT e ROIC (Fundamentus). Conversao US$->R$ do proforma (cambio implicito ~5,13-5,48) e parcela extraordinaria de dez/2025 (~R$ 1,24) NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 3, "risco": "temporario", "racional": "Minerio de alto teor e custo baixo, mas e ciclo de commodity com passivos ambientais e volume menor em 2027: 3% e compra so no fundo do ciclo." }
  },
  "EGIE3": {
   "lpa": 2.07, "lpaNormalizado": null, "vpa": 15.05, "dpa": 1.12, "roe5a": 0.302,
   "ke": 0.14, "gIni": 0.04, "g": 0.035, "perfil": "perene", "margemExigida": 0.15,
   "magicaRank": 14, "magicaScore": 1, "evebit": 10.40, "roic": 10.6, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR EGIE3 PORQUE o LPA 2,78 da base estava inflado pelo ganho nao recorrente de R$ 1,26 bi do UBP; o recorrente e R$ 2,07 e, com ke 0,14 (alavancagem 3,1x e curtailment de 26% da geracao), o DCF e R$ 15,24 contra preco R$ 25,84. Transmissao e Jaguara sao colheita para 2029-30. Gatilho: R$ 12,95 ou alavancagem < 2,5x.",
   "preco": 25.84, "precoData": "2026-12-08",
   "fontes": "Acoes 1.416,38 mi (Fundamentus; bonificacao 1:2,5 de 26/11/2025 + follow-on 274,08 mi acoes liquidado 17/07/2026, timesbrasil 15/07/2026); lucro ajustado 4T25 727 / 1T26 789 / 2T26 694 / 3T26 716 (Financenews, O Povo 05/08/2026, Quartr 10/11/2026); PL R$ 21.317,6 mi (Fundamentus); proventos 12m R$ 1,12 (DdM, Investidor10); Div.Liq./EBITDA 3,1x (Investidor10 10/11/2026); curtailment e capex (apresentacao 3T26/Cenario Energia). PL de controladores, prazo das concessoes, % contratado e JCP de 18/12/2025 (so DdM) NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 5, "risco": "temporario", "racional": "Maior geradora privada com contratos indexados, mas esta mais endividada (3,1x) porque investe em transmissao, Jirau e Jaguara que so geram caixa em 2029-30, e o curtailment come geracao: 5% em vez de 6%, volta a subir com a desalavancagem." }
  },
  "FLRY3": {
   "lpa": 1.44, "lpaNormalizado": null, "vpa": 10.07, "dpa": 0.72, "roe5a": 0.133,
   "ke": 0.14, "gIni": 0.07, "g": 0.04, "perfil": "perene", "margemExigida": 0.20,
   "magicaRank": 13, "magicaScore": 1, "evebit": 10.75, "roic": 13.4, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR FLRY3 PORQUE a virada e real (lucro 3T26 R$ 264 mi, +42,9%; EBITDA +12%; divida 1,0x; DPA corrigido para R$ 0,72), mas ROE 12m de 14,3% com ke 14% deixa o DCF em R$ 10,95 contra preco R$ 22,25 (P/L 15,5). Gatilho: R$ 8,76 ou ROE sustentado > 18%.",
   "preco": 22.25, "precoData": "2026-12-08",
   "fontes": "Acoes ex-tesouraria ~543,6 mi (derivado dos JCP); LL 12m R$ 783,7 mi e PL R$ 5.472,1 mi (Fundamentus 30/09/2026); 3T26 (brapi/visnoinvest 06-07/11/2026); JCP 0,40073 (11/08/2026) + 0,32051 (03/12/2026) (Money Times, DdM); dividendo de reservas 0,6642 (data-com 02/12/2025) excluido; ROE 2021-25 (stockanalysis). Lucro ajustado 1T26/3T26 e sinergias Pardini capturadas NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 3, "risco": "temporario", "racional": "Marca premium e balanco leve, mas o retorno ainda nao paga o custo de capital com folga (ROE 5a de 13,3%) e o preco ja antecipa a virada: 3% ate o ROE se firmar acima de 18%." }
  },
  "PSSA3": {
   "lpa": 5.26, "lpaNormalizado": null, "vpa": 25.84, "dpa": 3.00, "roe5a": 0.181,
   "ke": 0.13, "gIni": 0.05, "g": 0.04, "perfil": "perene", "margemExigida": 0.15,
   "magicaRank": 7, "magicaScore": 6, "evebit": null, "roic": null, "cerrado15": null, "status": "Saudável",
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR PSSA3 PORQUE, mesmo pelo lucro recorrente (R$ 5,26, abaixo do contabil 5,71), o DCF e R$ 50,13 e o preco maximo R$ 42,61 fica acima de R$ 41,84 (P/L 8,0; Bazin R$ 50,00; Graham R$ 55,30). Payout alto de seguradora nao e dividend trap; Seguro segue com ROAE 32%, Saude e Bank sao o risco temporario. Margem estreita: compra gradual ate R$ 42,61.",
   "preco": 41.84, "precoData": "2026-12-08",
   "fontes": "Acoes 646,586 mi, PL R$ 16,711 bi, LL contabil 12m R$ 3,691 bi (Fundamentus 30/09/2026); recorrente 1T26 958 / 2T26 889 / 3T26 713 mi (Finance News, CQCS, Revista Apolice ate 05/11/2026); 4T25 contabil R$ 838,7 mi usado como recorrente (recorrente separado NAO CONFIRMADO); guidance revisto 05/11/2026 (Quartr/Brapi); proventos 12m R$ 2,9995 (Fundamentus); sinistralidade auto 3T26 NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 6, "risco": "temporario", "racional": "Seguradora lider com ROAE de 32% no seguro e payout por modelo de negocio, mas Saude (-34%) e Porto Bank (perdas +48%, guidance pior) pesam: 6% ate o recorrente voltar a crescer." }
  },
  "PETR4": {
   "lpa": 11.88, "lpaNormalizado": 7.91, "vpa": 39.16, "dpa": 3.68, "roe5a": 0.30,
   "ke": 0.15, "gIni": 0.0, "g": 0.025, "perfil": "ciclica", "margemExigida": 0.25,
   "magicaRank": 1, "magicaScore": 10, "evebit": 3.13, "roic": 21.4, "cerrado15": null, "status": "Saudável",
   "recomendacao": "COMPRAR",
   "porque": "CHEGOU A HORA DE COMPRAR PETR4 (peso pequeno) PORQUE mesmo pelo LPA normalizado de R$ 7,91 (media 2024-25 sem eventos exclusivos, Brent ~US$ 69-74) o DCF e R$ 54,31 e o preco maximo R$ 40,73 (margem 25%) cobre o preco R$ 40,59 ja ex-extraordinario; P/L normalizado 5,1 e DY ordinario 9,1%. Risco alto e politico (capex US$ 122 bi no PN 2027-31, dividendos concentrados em 2030-31). Gatilho: so ate R$ 40,73.",
   "preco": 40.59, "precoData": "2026-12-08",
   "fontes": "Acoes ON+PN 12.888,7 mi e PL R$ 504.698 mi (Fundamentus 30/09/2026); lucro sem eventos exclusivos 4T25 25.653 / 1T26 23.811 / 2T26 55.763 (relatorios de desempenho Petrobras) / 3T26 ~47,9 bi (imprensa); 2024 R$ 102.955 mi e 2025 R$ 100.937 mi (base do normalizado); proventos ordinarios 12m R$ 3,6786 e extraordinario R$ 1,2104 data-com 07/12/2026 excluido (DdM); Plano de Negocios 2027-31 (BPMoney 23/11/2026). Lucro recorrente 3T26 oficial e desconto do extraordinario em 2027 NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 2, "risco": "alto", "racional": "Pre-sal de custo baixo e preco no teto pelo lucro normalizado, mas governanca sob influencia do controlador e capex crescente: posicao de protecao de 2%, comprada so ate o teto." }
  },
  "BBSE3": {
   "lpa": 4.68, "lpaNormalizado": null, "vpa": 6.94, "dpa": 4.59, "roe5a": 0.782,
   "ke": 0.14, "gIni": 0.02, "g": 0.035, "perfil": "perene", "margemExigida": 0.15,
   "magicaRank": 2, "magicaScore": 9, "evebit": null, "roic": null, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR BBSE3 PORQUE o DCF (R$ 40,99, gIni 0,02) da preco maximo R$ 34,84, R$ 1 abaixo do preco R$ 35,84; o negocio e excelente (ROE ~67%, payout por modelo asset-light, NAO e dividend trap), mas premios da Brasilseg caem 19% no 3T26, guidance cortado em 03/11 e o mercado precifica risco no contrato com o BB (2033). Gatilho: R$ 34,84 (DY ~13% no gatilho).",
   "preco": 35.84, "precoData": "2026-12-08",
   "fontes": "Acoes 1.941,4 mi, PL R$ 13,479 bi, LL contabil 12m R$ 9,188 bi (Fundamentus 30/09/2026); lucro gerencial 4T25 R$ 2,29 bi (BPMoney), 9M26 R$ 6,804 bi e 3T26 R$ 2,432 bi (Investidor10 03/11/2026); dividendos 12m R$ 4,59 (DdM); Brasilseg/Brasilprev 3T26 (Investidor10); contrato BB 2033 (Genial); Citi 09/09/2026 (Seu Dinheiro). Faixa revisada de premios (fontes divergem) e ROAE oficial 2021-25 NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 5, "risco": "temporario", "racional": "Maquina de dividendos asset-light (payout alto e o modelo, nao trap), mas premios em queda e dependencia do contrato com o BB: 5% e compra no gatilho." }
  },
  "SAPR4": {
   "lpa": 1.13, "lpaNormalizado": null, "vpa": 8.21, "dpa": 0.11, "roe5a": 0.149,
   "ke": 0.15, "gIni": 0.03, "g": 0.03, "perfil": "perene", "margemExigida": 0.20,
   "magicaRank": 4, "magicaScore": 8, "evebit": 4.81, "roic": 11.7, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR SAPR4 PORQUE, embora barata pelo lucro recorrente (LPA R$ 1,13 sem o passivo nao recorrente do precatorio; P/L 5,8; P/VP 0,80; DCF R$ 7,59), o preco R$ 6,55 ainda supera o preco maximo do DCF (R$ 6,07) e o JCP do 1S26 foi cancelado pela disputa do precatorio, o que derruba o Bazin para R$ 1,83. NAO ha bug Unit x PN (SAPR11 = 1 ON + 4 PN, mostra 5x). Gatilho: R$ 6,07 ou retomada do JCP.",
   "preco": 6.55, "precoData": "2026-12-08",
   "fontes": "Acoes 1.511.205.519 (503,7 mi ON + 1.007,5 mi PN; Estatuto 2025/2026 RI Sanepar); LL contabil 12m R$ 511,4 mi (Fundamentus); lucro pro forma sem precatorio 9M26 R$ 1.348 mi e PL R$ 12.406,4 mi (apresentacao 3T26, nov/2026); JCP R$ 0,112529/PN data-com 30/12/2025 e cancelamento do JCP 1S26 em 24/06/2026 (DdM, Financenews); Res. Agepar 23/2026 e 92/2026; concessoes ate 05/06/2048 (Proposta AGO 2026). 4T25 recorrente (usado sem ajuste, derivado por diferenca) NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 4, "risco": "temporario", "racional": "Monopolio regional com divida baixa (0,8x) e lucro recorrente forte; o risco e regulatorio e temporario (precatorio, JCP suspenso), nao de negocio: 4% em vez de 3%, sobe com a volta do JCP." }
  },
  "ALUP4": {
   "lpa": 1.04, "lpaNormalizado": null, "vpa": 9.78, "dpa": 0.33, "roe5a": 0.132,
   "ke": 0.14, "gIni": 0.04, "g": 0.035, "perfil": "perene", "margemExigida": 0.20,
   "magicaRank": 10, "magicaScore": 4, "evebit": 7.02, "roic": 9.6, "cerrado15": null, "status": "Saudável",
   "recomendacao": "AGUARDAR",
   "porque": "AGUARDAR ALUP4 PORQUE a RAP e indexada e previsivel, mas a divida regulatoria e 3,2x com R$ 10,4 bi de capex ate 2031, DY 3,1% e o lucro regulatorio (R$ 0,72/acao) fica bem abaixo do IFRS (1,04); DCF R$ 6,82 contra preco R$ 10,72. Sem bug Unit x PN (ALUP11 = 1 ON + 2 PN, mostra 3x). Gatilho: R$ 5,46.",
   "preco": 10.72, "precoData": "2026-12-08",
   "fontes": "Acoes 988.880.601 (329.626.867 units x 3; release 2T26 Alupar); LL controladores 12m R$ 1.030,7 mi e PL controladores ~R$ 9.668,5 mi (Fundamentus/DdM 30/09/2026); lucro regulatorio 12m ~R$ 713,7 mi (releases/Cenario Energia 06/11/2026); Div.Liq. regulatoria R$ 9,70 bi 3,2x (Cenario Energia); proventos 12m R$ 0,33 (DdM). RAP consolidada 2026/27, prazo medio das concessoes e numero exato de ON/PN NAO CONFIRMADO.",
   "consenso": { "tetoExposicaoPct": 3, "risco": "temporario", "racional": "Transmissao com receita protegida da inflacao, mas alavancada e no meio de um ciclo de R$ 10,4 bi de obras: 3% ate desalavancar e o lucro regulatorio subir." }
  }
 }
}
```

## FIM DO PARECER
