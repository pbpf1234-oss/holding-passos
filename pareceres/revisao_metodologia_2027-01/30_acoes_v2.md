# Card 03 — Mesa Ações (Valuation & Quant): valuation v2 em paralelo, 02/01/2027

**Só estudo e simulação.** Nada mudou no ar nem em `premissas.json`, `valuation.ps1`, `motor_aporte.js`, `carteira_dados.json`, `app.js`, `styles.css`, `sw.js`. Arquivos novos: `valuation_v2.js` (motor v2 em paralelo, lê os arquivos do repositório), `bbas3_sustentavel.js` (estudo do BBAS3) e `saida/valuation_v2_acoes_p<prêmio>_j<janela>.json` (6 rodadas). O `valuation_v2.js` reproduz o método atual (DCF atual e teto atual das 15 ações batem com `21_teto_antes.md`).

**O que muda no meu trabalho com `REGRAS_VIGENTES.md` (confirmação do §4):** (1) auditei o dado antes de usar (LPA, VPA e DPA do cadastro contra a CVM e o livro de proventos, §7); (2) cada premissa foi escolhida pela fonte e registrada **antes** de ver o veredito (§1); (3) mostro qualidade, risco, preço e **confiança do dado** como coisas separadas, e comparo cada ação com o Tesouro (§6). Não consultei os especialistas por setor com `maestri ask` (não foi necessário para as contas; limite declarado no §9).

## 1. Folha macro única e premissas registradas ANTES dos vereditos

Mesma folha do card 04 (`31_fiis_v2.md`), então Ke e inflação são iguais para ações e FIIs.

| Entrada | Valor | Fonte e data |
|---|---|---|
| NTN-B longa real | **7,2%** | Tesouro Transparente, base 28/12/2026 (folha do 04). Conferi a base mais nova, **30/12/2026** (CSV oficial baixado hoje): IPCA+ 2045 = 7,22% (taxa de compra) e 2050 = 7,16%. Confirma |
| IPCA longo | **4,0%** | Focus 18/12/2026, IPCA 2029 = 4,00% (folha do 04). Conferi o Focus de 24/12/2026 (BCB Olinda): 2029 = 4,00%, 2030 = 3,95%. Confirma. **Substitui o 4,5% sem fonte que usei antes** |
| Rf nominal | (1,072 × 1,04) − 1 = **11,49%** | cálculo |
| Referência de conferência | Tesouro Prefixado 2035 (juros semestrais) 13,90% bruto, 11,8% líquido de IR | Tesouro Transparente, base 30/12/2026 |
| NTN-B nominal líquida de IR | 9,77% | cálculo (mesmo valor do 04) |

**Ke por ativo** = Rf nominal 11,49% + prêmio de ação **4,0 p.p.** + ajuste de setor + ajuste de alavancagem. Regras fixadas antes de ver qualquer resultado:
- **Prêmio 4,0 p.p.** = meio da faixa de 3 a 5 p.p. que citei na primeira versão (escolhi o piso, o 06 apontou). **Julgamento da mesa, sem fonte oficial.** Mostro 3 e 5 na §5. Fica maior que o prêmio de FII do 04 (2,0 a 3,0 p.p.), o que é coerente (ação tem mais risco que tijolo) e está dito aqui.
- **Setor** (regra por classe): commodity +0,5 p.p.; banco e holding +0,3; elétrica, saneamento e consumo −0,3; demais 0.
- **Alavancagem** (regra por limiar, só não financeiras, dívida líquida/EBITDA 12m da CVM): maior que 3× = +0,5 p.p.; de 2× a 3× = +0,25; caixa líquido = −0,2.
- **Risco específico (política, governança, contrato) sai do Ke** e fica no `consenso` (correção do 06: o mesmo risco não entra 4 vezes).
- Faixa do Ke: 13,5% a 18% (o Ke v2 vai de 15,0% a 16,5%). **Ela substitui o "limite rígido" 0,13–0,15: DECISÃO DO DONO** (muda os tetos de uma vez).
- **g** = o do cadastro (máximo 4%). Com inflação longa de 4%, g = 4% é crescimento real zero: coerente com o Ke nominal.

**Janela de ciclo: 10 anos (tudo que a CVM tem na base), fixada antes.** A janela de 7 anos aparece só como sensibilidade (o 06 apontou que escolher 7 parecia ajuste por resultado; a de 10 dá resultado pior para PETR4 e eu a mantive).

## 2. Método por setor (ponto 1) — o que o `valuation_v2.js` faz

| Setor | Método implementado | O que ficou sem dado |
|---|---|---|
| Bancos (BBAS3, BBDC3) | **Lucro residual**: valor = PL + soma de (ROE − Ke) × PL descontada. ROE parte do ROE real da CVM e converge ao sustentável | Basileia/PDD só como texto (CET1 10,80% do BB, Sumário 3T26); não entra na conta |
| Seguradoras (PSSA3, BBSE3) | Lucro residual, ROE terminal = Ke + spread do moat (Forte 10 p.p., Médio 5, Fraco 2), **sem exceção para o BBSE3** (tirei a de 20 p.p. que o 06 não gostou) | sinistralidade e índice combinado por ramo não entram |
| Holding (ITSA4) | Lucro residual do ROE consolidado | **Soma das partes sem dado**: preço do ITUB4 e participação não estão no repositório; procurei em `premissas.json` e `cotacoes.json`. Confiança cortada |
| Elétricas (CMIG4, EGIE3, ALUP4) e saneamento (SAPR4) | FCFE (fluxo para o acionista) com reinvestimento = g ÷ ROE | **Prazo de concessão, RAP e capex de manutenção não estão no repositório.** Confiança cortada. Pendente com os especialistas de elétricas/saneamento |
| Commodities (KLBN4, VALE3, PETR4) | FCFE com ROE **mediano de 10 anos da CVM** × VPA atual (não depende do número de ações); dividendo pelo payout mediano da CVM (VALE3: CVM traz 0 de dividendos declarados, uso o payout do cadastro DPA/LPA e digo) | preço da commodity e câmbio como cenário ficam fora |
| Indústria (WEGE3), consumo (ABEV3), saúde (FLRY3) | FCFE | FCL por trimestre e capital de giro não entram |

## 3. Tabela das 15: teto atual × v2, faixa, veredito e confiança

Preço = cotação-base do Comitê (`carteira_dados.json`). Faixa = **valor por ação** nos cenários pessimista (sem normalização de ciclo, Ke +1 p.p., g −1 p.p.), base e otimista (Ke −0,5 p.p., g +0,5 p.p.). **O valor base alimenta o teto** (a margem já é o pessimismo). Margem v2 = margem dinâmica atual + 5 p.p. se a faixa é larga (otimista − pessimista maior que 0,8 × base) ou + 10 p.p. se maior que 1,5 × base; máximo 35%. Só a KLBN4 recebeu o adicional (30%).

| Ticker | Método | Perfil de teto* | Ke atual → v2 | Margem v2 | Faixa pess. – base – otim. | Bazin atual → v2 | Teto atual | **Teto v2** | Preço | Preço/teto v2 | Veredito atual → v2 | Confiança |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | FCFE | cíclica | 15,0% → 16,5% | 30% | 0,06 – 1,99 – 2,27 | 0,00 → 1,15 | 0,00 | **1,15** | 2,84 | 2,46× | MANTER-OBS → MANTER-OBS | 55 |
| CMIG4 | FCFE | pagadora | 14,0% → 15,4% | 20% | 7,20 – 9,01 – 10,29 | 16,33 → 16,33 | 8,15 | **7,21** | 10,89 | 1,51× | MANTER → MANTER | 65 |
| BBAS3 | lucro residual | cíclica (ver §4) | 15,0% → 15,8% | 25% | 9,95 – 16,03 – 24,55 | 6,67 → 5,00 (só referência) | 4,26 | **12,02** (em estudo) | 14,92 | 1,24× | MANTER-OBS → MANTER-OBS | 40 |
| WEGE3 | FCFE | crescimento | 13,0% → 15,3% | 15% | 8,78 – 12,83 – 15,66 | 20,20 → 20,20 | 14,27 | **10,91** | 47,29 | 4,34× | MANTER → MANTER | 75 |
| ITSA4 | lucro residual | crescimento | 13,0% → 15,8% | 15% | 9,70 – 10,78 – 11,47 | 5,85 → 5,85 (só referência) | 5,85 | **9,16** | 12,90 | 1,41× | MANTER → MANTER | 60 |
| ABEV3 | FCFE | pagadora | 13,0% → 15,0% | 15% | 5,58 – 7,30 – 8,57 | 8,83 → 8,83 | 7,62 | **6,21** | 15,03 | 2,42× | MANTER → MANTER | 75 |
| BBDC3 | lucro residual | pagadora | 14,0% → 15,8% | 20% | 13,59 – 14,07 – 14,46 | 24,15 → 24,15 | 14,62 | **11,26** | 12,90 | 1,15× | COMPRAR → MANTER | 75 |
| VALE3 | FCFE | cíclica | 15,0% → 16,0% | 25% | 28,89 – 42,50 – 48,66 | 25,37 → 33,66 | 24,23 | **31,88** | 54,84 | 1,72× | MANTER-OBS → MANTER-OBS | 65 |
| EGIE3 | FCFE | pagadora | 14,0% → 15,7% | 20% | 10,43 – 13,08 – 14,98 | 18,33 → 18,33 | 12,19 | **10,46** | 26,26 | 2,51× | MANTER → MANTER | 65 |
| FLRY3 | FCFE | pagadora | 14,0% → 15,5% | 20% | 7,21 – 8,91 – 10,16 | 12,02 → 12,02 | 8,76 | **7,13** | 21,69 | 3,04× | MANTER → MANTER | 75 |
| PSSA3 | lucro residual | pagadora | 13,0% → 15,5% | 15% | 26,93 – 29,55 – 31,26 | 50,00 → 50,00 | 33,81 | **25,12** | 40,99 | 1,63× | MANTER → MANTER | 75 |
| PETR4 | FCFE | cíclica | 15,0% → 16,0% | 25% | 47,01 – 28,44 – 32,23 | 48,63 → 39,96 | 40,73 | **21,33** | 42,11 | 1,97× (0,84× na janela 7) | MANTER-OBS → MANTER-OBS | 50 |
| BBSE3 | lucro residual | pagadora | 14,0% → 15,5% | 15% | 22,33 – 24,98 – 26,11 | 75,50 → 75,50 | 35,22 | **21,23** | 37,52 | 1,77× | MANTER → MANTER | 75 |
| SAPR4 | FCFE | pagadora | 15,0% → 15,2% | 20% | 6,39 – 8,14 – 9,40 | 1,49 → **sem dado** | 1,49 | **6,51** (DCF; Bazin em revisão) | 6,57 | 1,01× | MANTER → **EM REVISÃO (dado)** | 40 |
| ALUP4 | FCFE | crescimento | 14,0% → 15,7% | 20% | 4,94 – 5,85 – 6,45 | 3,67 → 3,67 (só referência) | 3,67 | **4,68** | 10,64 | 2,27× | MANTER-OBS → MANTER-OBS | 65 |

\* **Perfil de teto é provisório: quem classifica é o card 02** (correção do 06). Pagadora = min(Bazin, DCF × (1 − margem)); crescimento = DCF × (1 − margem), Bazin só como referência; cíclica = min(DCF normalizado × (1 − margem), Bazin com DY 8% e dividendo normalizado). Veredito v2 usa a mesma lógica do motor atual (nota do Cerrado com 17 critérios recalculada com o teto novo, Bazin e DCF com margem).
**Confiança (0–100) = regra declarada, não estatística**: começa em 100; −20 cadastro marcado "não confirmado"; −15 `alertaDados`; −5 por "NÃO CONFIRMADO" nas fontes (até −25); −10 ou −20 se a faixa é larga; −10 se depende de normalização de ciclo; −10 elétrica/saneamento (sem concessão/RAP/capex); −15 ITSA4 (sem soma das partes); −25 DPA em revisão (SAPR4). **PETR4 caiu para 50** por depender da janela (−15 por mim, manual: o teto muda de R$ 21,33 para R$ 49,9 entre a janela de 10 e a de 7 anos).

## 4. BBAS3: o lucro sustentável, pelos documentos oficiais (pedido do dono, 02/01/2027)

**O dono tem razão em desconfiar do teto de R$ 4,26 (justo R$ 5,33), e o motivo é de conta, não de gosto.** O método atual projeta para sempre o ROE 12m de 4,96% (LPA 1,57 ÷ VPA 31,63) e trata o banco como se nunca mais se recuperasse; o cadastro ainda mostra `roe5a` 18,3%, que **a CVM não reproduz**. Mas subir o teto só porque parece baixo seria o erro inverso. Por isso defini a regra pela fonte antes de ver o resultado.

**Fonte oficial (CVM DFP/ITR, `fundamentos/BBAS3.json`), lucro dos controladores ÷ PL dos controladores no fim do período:**

| 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 12m até 3T26 |
|---|---|---|---|---|---|---|---|
| 15,2% | 9,5% | 12,9% | 17,4% | 17,6% | 14,7% | **7,2%** | **5,9%** |

- Média 2019–2025: **13,5%**. Pior ano: **7,2%**. Média dos 5 últimos anos fechados (2021–2025): **14,0%, não 18,3%**. O `roe5a` do cadastro não tem documento; é igual ao da ITSA4 (também "não confirmado").
- Lucro 12m (CVM): R$ 11,0 bi; LPA 12m = R$ 11,02 bi ÷ 5,709 bi ações (composição de capital do ITR 3T26, **confirmada na CVM**) = **R$ 1,93**. O LPA 1,57 do cadastro vem do guidance 2026 do banco de R$ 9 a 11 bi (Genial sobre o release; o PDF do RI não foi reaberto) e o 06 notou que 1,57 × 5,71 = R$ 9,0 bi não fecha com R$ 11,0 bi: a diferença é o lucro **ajustado pelo banco** contra o contábil. **Qual é o recorrente oficial: não confirmado.**
- Trimestres (CVM): lucro líquido 1T26 2,40 · 2T26 2,40 · **3T26 0,98 bi**; lucro antes do imposto 3,11 · 3,26 · **1,77 bi**. (O 06 cita lucro antes do imposto de −R$ 832 mi no 3T26: **não bate com a CVM consolidada; não reconciliei**, pode ser outro recorte.)
- **Capital (Basileia):** CET1 10,80%, Basileia 13,45%, NPL 90 dias 6,08% (Sumário do Resultado 3T26 do BB, citado em `analises/BBAS3.json`); payout 2026 de 25% porque o capital está abaixo da referência. Isso limita o ritmo de recuperação: **o banco só devolve mais lucro ao acionista depois de recompor capital**.

**Lucro sustentável por cenário** (lucro residual, Ke 15,75%, crescimento do PL 3,5% ao ano limitado pelo capital, margem 25% como cíclica; rode `node bbas3_sustentavel.js`):

| Cenário | ROE sustentável | LPA no ano 5 | Valor por ação | Teto | Preço/valor |
|---|---|---|---|---|---|
| **Ruim do agro** (crédito não melhora: ROE = pior ano de 2019–25, 7,2%, permanente) | 7,2% | 2,71 | **9,95** | **7,47** | 1,50× |
| **Base** (meio entre o pior ano e a média, volta em 5 anos: 10,4%) | 10,4% | 3,88 | **16,03** | **12,02** | 0,93× |
| Bom (ROE = média 2019–25 = 13,5%, volta em 3 anos) | 13,5% | 5,05 | 24,55 | 18,41 | 0,61× |
| Cadastro (`roe5a` 18,3%, **sem documento**) | 18,3% | 6,85 | 36,03 | 27,02 | 0,41× |

**Leitura em português simples:** a R$ 14,92 o mercado paga por um ROE sustentável de cerca de 10%. Se o agro e o crédito não melhorarem (cenário ruim), o valor é R$ 9,95 e a ação está 50% acima; se voltar à média histórica, vale R$ 24,55. **A ação está barata só se o banco voltar a dar mais de 10% de retorno, e hoje nenhum documento assegura isso** (12m 5,9%, CET1 abaixo do alvo, NPL 6%).

**Regra do base (fixada antes do resultado):** "meio entre o pior ano e a média" é uma regra simples, não calibrada; é o cenário que alimenta o teto. **Teto v2 do BBAS3 = R$ 12,02 (em estudo), veredito continua MANTER-OBSERVAÇÃO (AGUARDAR), confiança 40/100** (confiança baixa porque: recorrente oficial não confirmado; ROE futuro depende de agro, Basileia e política; cadastro tem `alertaDados`).
- **Bazin do BBAS3 não vira teto:** R$ 5,00 = DPA 0,40 ÷ 8%, mas os 25% de payout são retenção de capital, não sinal de preço caro. Mostrado só como referência. **Este é um julgamento meu e o 06 (para SAPR4) pediu o oposto; o Comitê decide.**
- **BBDC3 segue o mesmo método** (pedido do 06): lucro residual com o ROE atual da CVM (13,9%), sem normalização. Teto R$ 11,26. Quem mostra a normalização do BBAS3 não aplica ao veredito até os gatilhos (CET1 ≥ 11%, lucro antes do imposto positivo por 2 trimestres, NPL do agro em queda).
- Comparação (ponto 8): com o preço atual o cenário base promete (Ke que iguala o valor ao preço) **9,4% ao ano**, abaixo da NTN-B nominal líquida (9,8%) e bem abaixo do prefixado 2035 líquido (11,8%). **Hoje o BBAS3 não paga mais que o Tesouro no cenário base.**

### Os outros quatro casos do mesmo tipo
| Ativo | Problema da conta atual | O que o v2 faz | Confiança |
|---|---|---|---|
| **KLBN4** (teto R$ 0,00, justo R$ 0,02) | LPA de R$ 0,011 (lucro dos controladores R$ 69 mi no 12m, contra R$ 451 mi consolidado) esmaga o DCF. Caso de valuation inconsistente | Lucro do ciclo: ROE mediano 2016–25 da CVM = 20,5% × VPA 1,58 = LPA ~R$ 0,32 (base); faixa R$ 0,06 (lucro atual, sem normalizar) a R$ 2,27; teto **R$ 1,15** = Bazin normalizado (payout mediano 28%, DY 8%); margem 30% pela faixa larga. **A ação (R$ 2,84) fica 2,5× acima do teto: cara pelo lucro do ciclo, não "quebrada"** | 55 |
| **SAPR4** (teto R$ 1,49) | O DPA de R$ 0,0891 é **um semestre** (JCP do 2S26). O livro de proventos traz só 1 evento em 2026, o que bate com o JCP do 1S26 cancelado, **mas não prova 12 meses** (RAD não reconferido). O Bazin R$ 1,49 é artefato | DPA em revisão: **sem Bazin**, teto pelo DCF = **R$ 6,51** (preço 1,01×). Veredito **EM REVISÃO** até o DPA de 12m do RAD. Não subi o teto para "salvar" a ação: o teto sai do fluxo de caixa, e a empresa é regulada, com capex e tarifa sem dado no repositório | 40 |
| **ITSA4** (teto R$ 5,85 = Bazin) | Holding que retém 79% do lucro: o Bazin de 6% sobre 22% de payout mede alocação de capital, não preço | Crescimento: teto = lucro residual × (1 − 15%) = **R$ 9,16**; preço 1,41× acima. Soma das partes sem dado (ITUB4 fora do repositório) | 60 |
| **ALUP4** (teto R$ 3,67 = Bazin) | Payout de 21% (DPA R$ 0,22) por fase de investimento; dívida líquida/EBITDA 3,06× | Crescimento: teto DCF = **R$ 4,68**, preço 2,27× acima. Sem dado de RAP e concessão | 65 |

## 5. Sensibilidades (ponto 3 da crítica: faixa de valor)

Preço ÷ teto v2 (≤ 1,00 = abaixo do teto):

| Ticker | Prêmio 3,0 p.p. | **4,0 p.p. (base)** | 5,0 p.p. | Janela de 7 anos |
|---|---|---|---|---|
| CMIG4 | 1,39 | 1,51 | 1,63 | 1,51 |
| WEGE3 | 3,94 | 4,34 | 4,73 | 4,34 |
| ITSA4 | 1,28 | 1,41 | 1,54 | 1,41 |
| ABEV3 | 2,21 | 2,42 | 2,64 | 2,42 |
| BBDC3 | 1,04 | 1,15 | 1,25 | 1,15 |
| VALE3 | 1,63 | 1,72 | 1,85 | 1,65 |
| EGIE3 | 2,30 | 2,51 | 2,72 | 2,51 |
| FLRY3 | 2,74 | 3,04 | 3,36 | 3,04 |
| PSSA3 | 1,48 | 1,63 | 1,78 | 1,63 |
| PETR4 | 1,84 | 1,97 | 2,10 | **0,84** |
| BBSE3 | 1,69 | 1,77 | 1,85 | 1,77 |
| SAPR4 | 0,93 | 1,01 | 1,09 | 1,01 |
| ALUP4 | 2,08 | 2,27 | 2,47 | 2,27 |

- **Nenhum veredito muda com o prêmio** entre 3 e 5 p.p. O único resultado que inverte com a janela é **PETR4** (1,97× com 10 anos, 0,84× com 7): a leitura de PETR4 **depende do período escolhido**, por isso a confiança 50 e a recomendação de não decidir nada com ele até olhar preço do Brent e dividendos do RI.
- **WEGE3, horizonte de 15 e 20 anos (estudo pedido pelo 06):** valor base R$ 12,81 (10 anos) → 13,09 (15) → 13,31 (20). **O horizonte quase não muda o valor.** Então o DCF baixo do WEGE3 não é defeito de horizonte: é o g ≤ 4%, o Ke de 15,3% e o ROE terminal que cai a 25%. A R$ 47,29 o mercado embute um crescimento que nossa regra não aceita: o retorno implícito do cenário base é 7,3% ao ano, **abaixo da NTN-B líquida (9,8%)**. Conclusão: **rejeito a hipótese de fade longo como correção**; WEGE3 segue "empresa excelente, preço que a regra não paga".
- Cenários invertidos: em BBAS3 e PETR4 o pessimista vale **mais** que o base. Em PETR4 é porque o lucro atual está **acima** do ciclo (o pessimista não normaliza, como pediu o 06); em BBAS3 porque, com ROE menor que o Ke, crescer destrói valor e o g menor do pessimista destrói menos. Não é erro de conta, mas mostro o intervalo pelo menor e pelo maior.

## 6. Custo de oportunidade (ponto 8): retorno esperado × Tesouro do dia

Retorno implícito = a taxa que faz o valor do cenário base igualar ao preço de hoje (se o cenário se cumprir). Comparei com a NTN-B nominal líquida (9,77%, folha macro) e o prefixado 2035 líquido (11,8%, base 30/12/2026). Dividendo tratado como isento (a regra de 2026 sobre dividendos altos não foi conferida: **não confirmado**). ETFs: **sem dado** de retorno esperado no repositório (não estimei).

| Ticker | Retorno implícito | Excesso sobre o Ke v2 | Passa o Tesouro (9,8% / 11,8%)? |
|---|---|---|---|
| SAPR4 | 18,1% | +2,9 p.p. | sim / sim (mas dado em revisão) |
| BBDC3 | 16,8% | +1,0 p.p. | sim / sim |
| ITSA4 | 14,0% | −1,8 p.p. | sim / sim |
| CMIG4 | 13,3% | −2,2 p.p. | sim / sim |
| VALE3 | 13,0% | −3,0 p.p. | sim / sim |
| PSSA3 | 12,4% | −3,1 p.p. | sim / sim |
| KLBN4 | 11,7% | −4,8 p.p. | sim / quase |
| PETR4 | 11,2% | −4,8 p.p. | sim / não |
| ALUP4 | 10,3% | −5,4 p.p. | sim / não |
| BBSE3 | 9,9% | −5,6 p.p. | empate / não |
| EGIE3 | 9,7% | −6,1 p.p. | empate / não |
| BBAS3 (base do estudo) | 9,4% | −6,4 p.p. | não / não |
| FLRY3 | 9,2% | −6,3 p.p. | não / não |
| ABEV3 | 9,1% | −5,9 p.p. | não / não |
| WEGE3 | 7,3% | −8,1 p.p. | não / não |

**Só BBDC3 (e SAPR4, em revisão) prometem mais que o Ke exigido.** Quatro ações prometem menos que a NTN-B líquida (ABEV3, FLRY3, WEGE3, BBAS3) e duas empatam com ela (EGIE3, BBSE3). Isto é informação, não ordem: o peso-alvo humano continua do consenso e a qualidade dessas empresas não mudou; o que a tabela diz é que **o preço de hoje paga pouco pelo risco**.

## 7. Auditoria do dado antes do valuation (ponto 5; o dono do tema é o card 02)

Confrontei o cadastro com a CVM (ITR 3T26) e com o livro de proventos:

| Ticker | LPA cadastro | LPA 12m CVM (contábil) | VPA cadastro | VPA CVM | DPA cadastro | DPA livro de proventos 2026 |
|---|---|---|---|---|---|---|
| KLBN4 | 0,011 | 0,011 | 1,58 | 1,62 | 0,0000 | 0,0000 |
| CMIG4 | 1,410 | 1,928 (−27%) | 10,73 | 10,74 | 0,9800 | 0,9839 |
| BBAS3 | 1,570 | 1,930 (−19%) | 31,63 | 32,61 | 0,4000 | 0,5727 (8 eventos) |
| WEGE3 | 1,490 | 1,494 | 4,75 | 4,76 | 1,2121 | **0,3993 (4 eventos)** |
| ITSA4 | 1,630 | 1,687 | 8,74 | 8,74 | 0,3510 | 0,3510 |
| ABEV3 | 1,020 | 1,021 | 5,87 | 5,90 | 0,5300 | 0,5313 |
| BBDC3 | 2,460 | 2,474 | 17,76 | 18,45 | 1,4490 | 1,4492 |
| VALE3 | 5,080 | **0,537 (contábil)** | 45,79 | 47,82 | 2,0300 | 2,0307 |
| EGIE3 | 2,070 | 2,779 (−26%) | 15,05 | 15,05 | 1,1000 | 1,1049 |
| FLRY3 | 1,440 | 1,442 | 10,07 | 10,07 | 0,7212 | 0,7212 |
| PSSA3 | 4,410 | 5,820 (−24%) | 25,84 | 26,35 | 3,0000 | 2,9927 |
| PETR4 | 7,910 | 10,895 (−27%) | 39,16 | 39,16 | 3,8900 | **5,1099** |
| BBSE3 | 4,730 | 4,733 | 6,94 | 6,94 | 4,5300 | 4,5901 |
| SAPR4 | 1,210 | 0,338 (contábil) | 8,21 | 8,21 | 0,0891 | 0,0891 (1 evento) |
| ALUP4 | 1,040 | 1,042 | 9,78 | 9,78 | 0,2200 | 0,2200 |

- **Cadastro abaixo da CVM em 5 ações** (CMIG4, BBAS3, EGIE3, PSSA3, PETR4: −19% a −27%): o cadastro é "recorrente", a CVM é contábil; a diferença pode ser ganho não recorrente. **Só confirmo o recorrente com a nota do release; não refiz.** Dois lados: o LPA do cadastro pode estar certo (contábil inflado) ou estar desatualizado. **Pedido ao 02 e ao Prumo.**
- **VALE3:** o LPA 5,08 do cadastro **não se reproduz** com a CVM (12m contábil 0,54; 2025 contábil 3,24). O lucro contábil do 12m traz R$ 17,5 bi de imposto sobre R$ 18,1 bi de lucro antes do imposto (provável efeito fiscal/provisão, **não confirmado**). Sem o ajuste de não recorrentes documentado, o LPA do cadastro é **não confirmado**, e o ROE mediano de 10 anos que uso não depende dele.
- **WEGE3 (DPA 1,21 contra 0,40 no livro) e PETR4 (3,89 contra 5,11):** divergências fortes. O livro de proventos (262 eventos) pode estar incompleto ou ter duplicidade; não consegui decidir qual está certo. **A reconciliar** (Prumo/02) antes de qualquer Bazin.
- **BBAS3:** DPA realizado 2026 = R$ 0,57; o cadastro usa 0,40 (25% × 1,57), que é o DPA esperado. Dois números para duas perguntas diferentes; o estudo do §4 não depende de nenhum.
- **Número de ações (confirmado na CVM, composição de capital ITR 3T26):** BBAS3 5,709 bi; KLBN4 6,117 bi; VALE3 4,072 bi; PETR4 12,889 bi; SAPR4 1,511 bi. Isto **fecha a pendência do 06** ("nº de ações da memória") e o método v2 nem precisa dele (usa ROE × VPA).

## 8. Apanhado do dono: preço-teto ANTES × DEPOIS (uma linha por ativo)

"Antes" = `21_teto_antes.md` (foto de 29/12/2026). "Depois" = v2 **em estudo**, nada foi gravado e nada muda no app.

| Ativo | Cotação | Teto antes | Teto novo | Faixa pess. / base / otim. | Recomendação antes → depois | Por quê, em uma frase |
|---|---|---|---|---|---|---|
| KLBN4 | 2,84 | 0,00 | 1,15 | 0,06 / 1,99 / 2,27 | MANTER-OBS → MANTER-OBS | O lucro de 12 meses está esmagado e zerava o teto; pelo lucro médio do ciclo a ação vale cerca de R$ 2, e está 2,5× acima do teto |
| CMIG4 | 10,89 | 8,15 | 7,21 | 7,20 / 9,01 / 10,29 | MANTER → MANTER | Com o juro real a 7,2%, o retorno exigido sobe e o teto cai; preço 1,5× acima |
| BBAS3 | 14,92 | 4,26 | 12,02 | 9,95 / 16,03 / 24,55 | MANTER-OBS → MANTER-OBS | O teto antigo supunha ROE de 5% para sempre; pelos documentos o ROE sustentável é 7% a 13%, e o preço só se paga se voltar a render mais de 10%, o que nenhum documento garante (confiança 40) |
| WEGE3 | 47,29 | 14,27 | 10,91 | 8,78 / 12,83 / 15,66 | MANTER → MANTER | Empresa excelente, mas a regra (crescimento até 4% e retorno exigido de 15%) não paga esse preço, nem com 15 ou 20 anos de projeção |
| ITSA4 | 12,90 | 5,85 | 9,16 | 9,70 / 10,78 / 11,47 | MANTER → MANTER | O teto antigo era só o Bazin, que pune holding que retém lucro; pelo lucro residual o teto sobe, e o preço segue 41% acima |
| ABEV3 | 15,03 | 7,62 | 6,21 | 5,58 / 7,30 / 8,57 | MANTER → MANTER | Retorno exigido maior derruba o valor; a R$ 15 o retorno esperado é 9,1%, menos que o Tesouro líquido |
| BBDC3 | 12,90 | 14,62 | 11,26 | 13,59 / 14,07 / 14,46 | COMPRAR → MANTER | Com o retorno exigido mais alto o teto cai abaixo do preço (15% acima); é a ação mais perto do teto e a única que promete mais que o retorno exigido |
| VALE3 | 54,84 | 24,23 | 31,88 | 28,89 / 42,50 / 48,66 | MANTER-OBS → MANTER-OBS | O teto sobe porque o lucro médio do ciclo (ROE 14,7%) é maior que o lucro de 12 meses, mas o LPA do cadastro não bate com a CVM; preço 1,7× acima |
| EGIE3 | 26,26 | 12,19 | 10,46 | 10,43 / 13,08 / 14,98 | MANTER → MANTER | Só o retorno exigido maior mexeu; preço 2,5× acima, sem dado de concessão |
| FLRY3 | 21,69 | 8,76 | 7,13 | 7,21 / 8,91 / 10,16 | MANTER → MANTER | Idem: valor cai com o retorno exigido maior; preço 3× acima |
| PSSA3 | 40,99 | 33,81 | 25,12 | 26,93 / 29,55 / 31,26 | MANTER → MANTER | O retorno exigido passou de 13% para 15,5%; preço 1,6× acima |
| PETR4 | 42,11 | 40,73 | 21,33 | 47,01 / 28,44 / 32,23 | MANTER-OBS → MANTER-OBS | O lucro de 2025–26 está acima do ciclo de 10 anos; com 7 anos o teto seria R$ 49,9, então **a conclusão depende do período** e não recomendo decidir (confiança 50) |
| BBSE3 | 37,52 | 35,22 | 21,23 | 22,33 / 24,98 / 26,11 | MANTER → MANTER | Um ROE de 68% não dura para sempre; a conta agora o faz cair a 25%, e o preço passa a 1,8× o teto |
| SAPR4 | 6,57 | 1,49 | 6,51 | 6,39 / 8,14 / 9,40 | MANTER → EM REVISÃO | O teto antigo vinha de um dividendo de um só semestre; pelo fluxo de caixa o teto é próximo do preço, mas só confirmo depois do dividendo de 12 meses do RAD |
| ALUP4 | 10,64 | 3,67 | 4,68 | 4,94 / 5,85 / 6,45 | MANTER-OBS → MANTER-OBS | O teto antigo era só o Bazin (payout de 21% por fase de obra); pelo fluxo de caixa sobe, e o preço segue 2,3× acima |

## 9. O que está e o que NÃO está confirmado; o que levar ao Comitê e ao dono

**Não confirmado:** recorrente oficial do BBAS3 (R$ 9 ou R$ 11 bi) e a divergência com o "lucro antes do imposto de −R$ 832 mi" do 06; LPA recorrente da VALE3; DPA de 12 meses de SAPR4 (RAD), WEGE3 e PETR4; prêmio de ação de 4,0 p.p. (julgamento); regra de dividendos de 2026 para o comparativo com o Tesouro; concessão, RAP e capex de elétricas e saneamento; soma das partes da ITSA4. **Não consultei os especialistas por setor** (limite desta rodada): recomendo que elétricas, saneamento e a holding validem as linhas §2 antes do Comitê. **Não rodei o motor de aporte nem o `validar_dados.ps1`** (nada foi gravado); a simulação combinada é do Prumo.

**LEVAR AO COMITÊ:** (1) Ke por ativo com folha macro única e ajustes por regra (§1); (2) lucro residual para bancos e seguradoras e ROE terminal com spread do moat sem exceção; (3) normalização de ciclo por ROE mediano da CVM (10 anos) com a janela de 7 anos como sensibilidade; (4) teto por perfil **classificado pelo 02**; (5) rótulo "valuation inconsistente" e "em revisão (dado)" sem bloqueio de aporte; (6) BBAS3 em estudo com 3 cenários, sem efeito no veredito até os gatilhos; (7) pedido de reconciliação de LPA/DPA (§7).

**DECISÃO DO DONO:** (a) faixa do Ke, de 13–15% para ~13,5–18%: muda 9 tetos para baixo de uma vez; (b) se quer, um dia, bloqueio (aporte R$ 0,00) por dado em revisão ou DCF inconsistente: **recomendo não**; hoje o v2 só rotula.

**Correções do 06 aplicadas:** uma folha macro só (igual à do 04); BBAS3 não vira COMPRAR e usa as mesmas regras de cíclica (margem 25%, DY 8%) com BBDC3 tratado pelo mesmo método; janelas de 7 e 10 anos lado a lado; perfil classificado pelo 02; risco específico fora do Ke; SAPR4 mantida como pagadora, com DPA em revisão; pessimista sem normalização; cenário otimista limitado a +30% do base nas cíclicas (o de VALE3 de R$ 127 some).

```json
{ "card03_acoes_v2": { "nao_aplicar": true,
  "folhaMacro": { "ntnbReal": 0.072, "ipcaLongo": 0.04, "rfNominal": 0.1149, "premioAcao": 0.04, "faixaKe": [0.135, 0.18], "fontes": "Tesouro Transparente 28/12/2026 (conferido 30/12); Focus 18/12/2026 (conferido 24/12)" },
  "tetoV2": { "KLBN4": 1.15, "CMIG4": 7.21, "BBAS3": 12.02, "WEGE3": 10.91, "ITSA4": 9.16, "ABEV3": 6.21, "BBDC3": 11.26, "VALE3": 31.88, "EGIE3": 10.46, "FLRY3": 7.13, "PSSA3": 25.12, "PETR4": 21.33, "BBSE3": 21.23, "SAPR4": 6.51, "ALUP4": 4.68 },
  "confianca": { "KLBN4": 55, "CMIG4": 65, "BBAS3": 40, "WEGE3": 75, "ITSA4": 60, "ABEV3": 75, "BBDC3": 75, "VALE3": 65, "EGIE3": 65, "FLRY3": 75, "PSSA3": 75, "PETR4": 50, "BBSE3": 75, "SAPR4": 40, "ALUP4": 65 },
  "veredictoV2": { "BBDC3": "MANTER", "SAPR4": "EM REVISAO (dado)", "demais": "igual ao atual" },
  "arquivos": ["valuation_v2.js", "bbas3_sustentavel.js", "saida/valuation_v2_acoes_p0.04_j10.json"] } }
```

## FIM DO PARECER
