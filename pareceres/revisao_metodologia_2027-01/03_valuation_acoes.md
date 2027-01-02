# Card 03 — Mesa Ações, Valuation & Quant: revisão da metodologia (pontos 2 e 3), 01/01/2027

**Só proposta e simulação.** Não alterei `premissas.json`, `valuation.ps1`, `motor_aporte.js` nem `carteira_dados.json`. O protótipo é uma cópia do DCF em script fora do commit (`scratchpad/sim03.js`). Conferi que ele reproduz o motor: DCF e teto **atuais** das 15 ações batem com `carteira_dados.json` ao centavo.

## 0. Resumo executivo (o que recomendo)

| # | Ponto da crítica | Recomendo | Marca |
|---|---|---|---|
| 2a | Ke por ativo (NTN-B longa + prêmio + setor/alavancagem/específico) | **ADOTAR o método.** A faixa 0,13–0,15 **deve mudar** para ~0,135–0,18. Hoje ela embute prêmio de só 0,9 a 2,9 p.p. sobre o Rf nominal | LEVAR AO COMITÊ |
| 2b | ROE sustentável/normalizado na perpetuidade e no reinvestimento | **ADOTAR**: ROE sustentável = min(ROE 12m, `roe5a`, teto); ROE terminal = min(sustentável, Ke + spread do moat) | LEVAR AO COMITÊ |
| 2c | Lucro/dividendo normalizado nas cíclicas | **ADOTAR** em KLBN4, VALE3, PETR4 (já `ciclica`) e BBAS3 (ciclo de crédito, proposta nova, conservadora) | LEVAR AO COMITÊ |
| 3 | Teto por perfil | **ADOTAR** com 3 perfis (pagadora madura, crescimento/reinvestidora, cíclica). Bazin deixa de cortar o teto de quem reinveste | LEVAR AO COMITÊ |
| 2d | DCF < 10% do preço = "valuation inconsistente" | **ADOTAR o rótulo e o efeito "sem teto confiável, peso cai"**. **Rejeito bloquear aporte R$ 0,00** (Regra Suprema) | DECISÃO DO DONO se quiserem o bloqueio |
| 2e | 3 cenários | **ADOTAR**. **Base alimenta o teto**; pessimista e otimista só informam (ver §6) | LEVAR AO COMITÊ |

Efeito líquido da simulação: o teto cai em 8 das 15 ações (Ke maior), fica igual em 1 (PETR4) e sobe em 6 onde o Bazin estava cortando o DCF ou o lucro-base estava esmagado. **Dois vereditos mudam para pior ou melhor de forma relevante: BBDC3 COMPRAR → MANTER, BBAS3 MANTER-OBS → COMPRAR** (este último com ressalva forte, §5). SAPR4 muda por correção de dado (§5).

## 1. Fatos conferidos no código (`valuation.ps1`)

- `DcfAcao` usa **o mesmo ROE 12m (LPA/VPA) em 10 anos e na perpetuidade**: FCFE = LPA × (1 − g/ROE). Ke travado 0,13–0,15 e g ≤ 0,04 (linhas 18 e 40–42). O `gIni` precisa ser menor que o ROE 12m.
- Teto = min(Bazin, DCF exibido × (1 − margem)) **para todas as ações** (linha 69). Com payout baixo o Bazin corta o teto de quem reinveste: **SAPR4 R$ 1,49, ITSA4 R$ 5,85, ALUP4 R$ 3,67 são exatamente o Bazin**, não o DCF. Evidência do problema do ponto 3.
- `dcfValido = DCF ≥ 10% do preço` (linha 105) só esconde a página da ação. Hoje só **KLBN4** cai aí (DCF R$ 0,02 contra preço R$ 2,84). O motor de aporte não é avisado.
- Os cíclicos recebem hoje lucro **12m** como base do DCF. `lpaNormalizado` existe na ordem 03, mas o `valuation.ps1` não o lê.

## 2. Ke por ativo (ponto 2)

### Entradas com fonte e data
| Entrada | Valor | Fonte e data | Situação |
|---|---|---|---|
| NTN-B longa (IPCA+ 2045/2050) | 7,23% a 7,40%; uso **7,30%** | Tesouro Transparente, base 04/12/2026 (`saida/tesouro_base.csv`); radar RF 07/12 cita 7,28% | **NÃO CONFIRMADO para 01/01/2027** (base com defasagem; não refiz a cotação do dia) |
| IPCA longo esperado | **4,5%** (premissa do especialista) | Focus 21/12/2026: IPCA 2026 5,20%, 2027 5,38% (parecer 05, via imprensa); meta 3%. Focus de 2029+ não conferido | **NÃO CONFIRMADO**: é julgamento, mostro sensibilidade |
| Rf nominal | (1,073 × 1,045) − 1 = **12,13%** | cálculo | depende das duas linhas acima |
| Selic | 13,75% (Copom 09/12/2026) | parecer 05 | referência |

### Fórmula proposta
`Ke = Rf nominal (12,13%) + prêmio de ação (3,0 p.p.) + ajuste de setor + ajuste de alavancagem + risco específico`, com piso 13,5% e teto 18%.

- O prêmio de 3,0 p.p. é **julgamento da mesa** (literatura usa 3 a 5 p.p. sobre NTN-B nominal longa). Sem fonte primária única. Por isso a §7 mostra o resultado com 2,0 / 3,0 / 4,0.
- Ajustes em p.p. (setor / alavancagem / específico), todos **sem fonte numérica, critério do especialista**, com o motivo:
  - KLBN4 +0,5 / +0,5 / 0 (commodity; dívida líquida/EBITDA acima de 3x após Puma II, riscos no cadastro)
  - VALE3 +0,7 / 0 / +0,3 (commodity; passivo de Mariana e sucessão)
  - PETR4 +0,7 / 0 / +1,0 (commodity; política de preços e de dividendos do controlador)
  - CMIG4 −0,3 / 0 / +0,5 (regulada; interferência do controlador estadual)
  - BBAS3 +0,5 / 0 / +0,8 (ciclo de crédito agro; crédito subsidiado)
  - BBDC3 +0,3 / 0 / +0,2 (ciclo de crédito; turnaround)
  - WEGE3 −0,3 / −0,3 / 0 (receita global; caixa líquido)
  - ABEV3 −0,5 / −0,2 / 0 (defensiva; caixa líquido)
  - EGIE3 −0,5 / +0,3 / 0 (geradora com contratos IPCA; capex de transmissão)
  - SAPR4 −0,5 / +0,2 / +0,5 (regulada; tarifa e política no PR; capex de universalização)
  - ALUP4 −0,5 / +0,5 / +0,2 (RAP indexada; dívida alta; liquidez da PN)
  - FLRY3 0 / +0,2 / 0 (pós-Pardini)
  - ITSA4, PSSA3 todos 0; BBSE3 0 / 0 / +0,3 (contrato de distribuição com o BB e controle estatal)
- Resultado: **Ke de 14,4% (ABEV3) a 16,8% (PETR4)**.

### A faixa 0,13–0,15 deve mudar?
**Sim.** Com Rf nominal de 12,13%, o Ke de 13% que hoje vale para ABEV3, ITSA4, PSSA3 e WEGE3 dá prêmio de **0,9 p.p.** sobre um título do Tesouro sem risco de ação; o teto de 15% dá 2,9 p.p. Isso superestima o valor. Proposta: faixa **0,135–0,18** (o piso só vale se o juro real cair; se a NTN-B longa voltar a 5,5%, o Rf nominal cai para ~10,2% e o Ke sai sozinho da faixa, por isso o piso e o teto acompanham o Rf). **LEVAR AO COMITÊ.** Não conflita com regra do dono (é limite técnico do motor, não decisão dele), mas mexe em todos os tetos: **avisar o dono**.

**Contra-argumento honesto (para o 06):** o g fica ≤ 4% nominal com IPCA esperado de 4,5% a 5%, ou seja, crescimento real zero ou negativo. Isso compensa em parte o Ke alto. Se o g subir, o Ke alto deixa de ser tão punitivo. Não proponho mexer no g (limite do motor), mas a leitura "Ke sobe, tudo fica caro" é parcial.

## 3. ROE sustentável (ponto 2)

Hoje o ROE 12m vale por 10 anos e na perpetuidade. Problemas reais nos dados:
- **BBSE3**: ROE 12m 68% (`roe5a` 78%). Perpetuar 68% assume crescer sem reinvestir quase nada para sempre.
- **WEGE3**: ROE 31%. Mesma lógica, com moat forte mas sem barreira eterna.
- **BBAS3 (5%) e KLBN4 (0,7%)**: o ROE 12m deprimido faz g/ROE consumir quase todo o fluxo. O DCF vira artefato (KLBN4 R$ 0,02).

Proposta:
1. **ROE sustentável (anos 1–5)** = min(ROE 12m ou normalizado, `roe5a`, teto de 30%; BBSE3 teto 45% por ser asset-light de seguro). Para cíclicas, também limitado ao `roic` do cadastro (dado do Fundamentus, não confirmado).
2. **ROE terminal (perpetuidade)** = min(ROE sustentável, Ke + spread do moat). Spread: Forte 10 p.p., Médio 5 p.p., Fraco 2 p.p.; **BBSE3 20 p.p.** como exceção explícita (capital regulatório pequeno).
3. Transição linear do ano 5 ao 10 (como o g já faz).

Efeito: só **WEGE3 (30% → 24,5%) e BBSE3 (45% → 35,4%)** têm ROE terminal abaixo do sustentável. Os spreads são **critério do especialista, sem fonte**: por isso a exceção do BBSE3 é declarada. **LEVAR AO COMITÊ** (card 02 deve validar o moat que define o spread).

## 4. Normalização de ciclo (ponto 2) — quais das 15

| Ação | Tratamento proposto | Base da normalização |
|---|---|---|
| KLBN4, VALE3, PETR4 | `lpaNormalizado` = **mediana do lucro dos controladores 2019–2025 em R$ de hoje ÷ nº de ações** | `fundamentos/<T>.json` (CVM DFP/ITR), deflator IPCA anual |
| BBAS3 | **ciclo de crédito**: base = **1º quartil** da mesma janela (não assume volta total ao lucro de 2022–24) | idem |
| BBDC3 | só observar (lucro de 2025/12m sobe; ciclo de crédito leve) | — |
| CMIG4, EGIE3, SAPR4 | **não normalizar por ciclo**; checar lucro **recorrente** (CMIG4 tem crédito tributário extraordinário em 2023–24; SAPR4 lucro contábil 12m R$ 0,51 bi contra R$ 1,83 bi ajustado) | cadastro / `fundamentos` |
| Demais (WEGE3, ITSA4, ABEV3, PSSA3, BBSE3, FLRY3, ALUP4) | sem ciclo relevante | — |

Resultado: KLBN4 LPA 0,011 → **0,320**; VALE3 5,08 → **8,72**; PETR4 7,91 → **8,98**; BBAS3 1,57 → **3,51**. Dividendo normalizado = LPA normalizado × payout de ciclo (KLBN4 30%, VALE3 50%, PETR4 50%, BBAS3 40%).

**Não confirmado, importante:**
- **Nº de ações** (KLBN4 6,3 bi, VALE3 4,3 bi, PETR4 12,9 bi, BBAS3 5,71 bi) vêm da minha memória e de uma razão lucro/LPA. O arquivo `fundamentos` declara que a CVM aberta não traz a composição de capital antes de 2020. **O RI deve confirmar antes de qualquer gravação.**
- **Payouts de ciclo** são suposição (sem política oficial lida nesta rodada).
- **IPCA de 2025 e 2026** no deflator (4,5% e 5,2%) são estimativa. Os demais anos vêm do IBGE **de memória, sem reconferência online**.
- **Janela de 7 anos** (2019–2025) é escolha minha: inclui crise de 2020 e boom 2021–22 e exclui 2016–18 (Petrobras e Vale em outro regime). Com 10 anos o PETR4 cairia para LPA ~3,8 (prejudicaria a leitura).
- **BBAS3** é a normalização mais frágil. O lucro 12m (R$ 11,0 bi) está **bem abaixo** da base normalizada (R$ 20 bi). Se o lucro não voltar (inadimplência agro estrutural, intervenção política), o teto de R$ 15,69 é errado. Com LPA-base de 2,50 (meio caminho), o teto seria ~R$ 11,2 e o preço ficaria 1,33× acima (linearidade do fluxo no LPA-base, **estimado, não rodado no motor**).

## 5. Teto por perfil (ponto 3) e o que muda

**Perfis (classificação do especialista, gravar em campo `perfilTeto` se aprovado):**
- **Pagadora madura** (payout ≥ 50% e crescimento baixo/setor maduro): CMIG4, ABEV3, BBDC3, EGIE3, FLRY3, PSSA3, BBSE3. **Teto = min(Bazin, DCF × (1 − margem))**, como hoje.
- **Crescimento/reinvestidora**: WEGE3, ITSA4, SAPR4, ALUP4. **Teto = DCF × (1 − margem)**. Bazin e Graham viram só referência. Motivo: payout baixo (ITSA4 22%, ALUP4 21%, SAPR4 ~7% no dado) é escolha de alocação de capital, não sinal de preço caro.
- **Cíclica**: KLBN4, VALE3, PETR4, BBAS3. **Teto = min(DCF normalizado × (1 − margem), Bazin com dividendo normalizado)**. Margem continua 25% (ou 20% no BBAS3, regra atual `Marg`).

### Tabela: atual × proposto (15 ações; preço-base do Comitê em `carteira_dados.json`)

| Ticker | Perfil de teto | Ke atual → prop. | LPA-base atual → prop. | DCF atual | DCF prop. (base) | Pess. | Otim. | Bazin atual → prop. | Teto atual | Teto prop. | Preço | Preço/teto atual → prop. | Veredito atual → prop. |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | cíclica | 15,0% → 16,1% | 0,011 → 0,320 | 0,02 | 1,95 | 1,14 | 3,46 | 0,00 → 1,20 | 0,00 | 1,20 | 2,84 | sem teto → 2,37× | MANTER-OBS → MANTER-OBS |
| CMIG4 | pagadora | 14,0% → 15,3% | 1,410 → 1,410 | 10,19 | 9,09 | 7,25 | 10,39 | 16,33 → 16,33 | 8,15 | 7,27 | 10,89 | 1,34× → 1,50× | MANTER → MANTER |
| BBAS3 | cíclica (crédito) | 15,0% → 16,4% | 1,570 → 3,506 | 5,33 | 19,61 | 19,20 | 30,90 | 6,67 → 23,37 | 4,26 | 15,69 | 14,92 | 3,50× → 0,95× | MANTER-OBS → **COMPRAR** |
| WEGE3 | crescimento | 13,0% → 14,5% | 1,490 → 1,490 | 16,79 | 13,78 | 9,25 | 16,92 | 20,20 → 20,20 | 14,27 | 11,71 | 47,29 | 3,31× → 4,04× | MANTER → MANTER |
| ITSA4 | crescimento | 13,0% → 15,1% | 1,630 → 1,630 | 15,49 | 12,26 | 9,09 | 14,52 | 5,85 → 5,85 | 5,85 | 10,42 | 12,90 | 2,21× → 1,24× | MANTER → MANTER |
| ABEV3 | pagadora | 13,0% → 14,4% | 1,020 → 1,020 | 8,96 | 7,68 | 5,82 | 9,07 | 8,83 → 8,83 | 7,62 | 6,53 | 15,03 | 1,97× → 2,30× | MANTER → MANTER |
| BBDC3 | pagadora | 14,0% → 15,6% | 2,460 → 2,460 | 18,27 | 15,33 | 12,32 | 17,49 | 24,15 → 24,15 | 14,62 | 12,26 | 12,90 | 0,88× → 1,05× | **COMPRAR → MANTER** |
| VALE3 | cíclica | 15,0% → 16,1% | 5,080 → 8,721 | 32,30 | 56,40 | 34,04 | 127,64 | 25,37 → 54,50 | 24,23 | 42,30 | 54,84 | 2,26× → 1,30× | MANTER-OBS → MANTER-OBS |
| EGIE3 | pagadora | 14,0% → 14,9% | 2,070 → 2,070 | 15,24 | 13,97 | 11,00 | 16,12 | 18,33 → 18,33 | 12,19 | 11,18 | 26,26 | 2,15× → 2,35× | MANTER → MANTER |
| FLRY3 | pagadora | 14,0% → 15,3% | 1,440 → 1,440 | 10,95 | 9,05 | 7,30 | 10,35 | 12,02 → 12,02 | 8,76 | 7,24 | 21,69 | 2,48× → 3,00× | MANTER → MANTER |
| PSSA3 | pagadora | 13,0% → 15,1% | 4,410 → 4,410 | 39,78 | 31,92 | 24,14 | 37,43 | 50,00 → 50,00 | 33,81 | 27,13 | 40,99 | 1,21× → 1,51× | MANTER → MANTER |
| PETR4 | cíclica | 15,0% → 16,8% | 7,910 → 8,981 | 54,31 | 54,36 | 21,71 | 68,10 | 48,63 → 56,13 | 40,73 | 40,77 | 42,11 | 1,03× → 1,03× | MANTER-OBS → MANTER-OBS |
| BBSE3 | pagadora | 14,0% → 15,4% | 4,730 → 4,730 | 41,44 | 35,49 | 26,14 | 42,10 | 75,50 → 75,50 | 35,22 | 30,17 | 37,52 | 1,07× → 1,24× | MANTER → MANTER |
| SAPR4 | crescimento | 15,0% → 15,3% | 1,210 → 1,210 | 8,27 | 8,05 | 6,33 | 9,28 | 1,49 → 1,49 | 1,49 | 6,44 | 6,57 | 4,41× → 1,02× | MANTER → MANTER-OBS |
| ALUP4 | crescimento | 14,0% → 15,3% | 1,040 → 1,040 | 6,82 | 6,03 | 5,07 | 6,68 | 3,67 → 3,67 | 3,67 | 4,82 | 10,64 | 2,90× → 2,21× | MANTER-OBS → MANTER-OBS |

Colunas DCF/teto/Bazin em R$ por ação. "Atual" = `carteira_dados.json` (reproduzido pelo protótipo). Veredito proposto usa a mesma lógica do motor (nota ≥ 7, preço ≤ Bazin (só pagadoras e cíclicas), preço ≤ DCF × (1 − margem)), **nota do Cerrado recalculada** com o critério 17 (preço ≤ DCF × 0,80) sobre o teto novo.

### Leitura por grupo
- **Teto cai (Ke maior): CMIG4, WEGE3, ABEV3, BBDC3, EGIE3, FLRY3, PSSA3, BBSE3, e o DCF das cíclicas também recebe o Ke.** Mudança de −8% a −25%. Nenhum deixa de ser "MANTER" por isso, exceto **BBDC3**, que estava a 12% abaixo do teto e passa a 5% acima.
- **Teto sobe por sair do Bazin: ITSA4 (+78%), SAPR4 (+332%), ALUP4 (+31%)**. Aqui a crítica tem razão: era artefato do payout baixo.
- **SAPR4: o teto de R$ 1,49 vem de um DPA de R$ 0,0891 que é só o JCP do 2S26 (não os 12 meses)**, conforme o campo `fontes` do cadastro. **DPA 12m está subestimado: erro de dado, não de método.** O "MANTER-OBS" proposto é efeito do Ke e do preço 2% acima do teto novo, não deve ser lido como mudança de convicção.
- **BBAS3 → COMPRAR** deve ser tratado como **não aprovado**: depende da normalização mais frágil (§4), tem risco "alto" e teto de exposição de 1% no consenso atual, e o 06 precisa atacar. Recomendo **não deixar a proposta promover BBAS3 para COMPRAR** sem Comitê; alternativa prudente: usar base = LPA atual + 50% do gap até a normalização no primeiro ano (teto ~R$ 11,2, MANTER-OBS).
- **WEGE3 a 4× o teto**: o DCF de 10 anos, g ≤ 4% e Ke 14,5% não enxerga um compounder de ROE 30%. Isto **não é defeito do Ke**, é o horizonte de 10 anos e o g travado. Proponho o Comitê testar fade de 15 anos para quem tem ROE > 25% e moat Forte (WEGE3): **não simulei** (fora do escopo; marco como pendência).
- **VALE3**: o teto sobe de R$ 24 para R$ 42 porque o lucro-base passa de 5,08 para 8,72 (mediana real 2019–25 que inclui 2021–22). **O cenário otimista (R$ 127,64) é inutilizável** (1º quartil alto de um ano de boom de minério): não mostrar ao dono como "preço justo".
- **KLBN4** passa de sem teto para **R$ 1,20**: o DCF normalizado dá R$ 1,95 contra R$ 2,84 de preço (ação cara no ciclo normalizado, não "Quarentena").

## 6. Três cenários (ponto 2)

| Cenário | Ke | g | gIni | LPA-base | ROE terminal |
|---|---|---|---|---|---|
| Pessimista | +1,0 p.p. | −1,0 p.p. | ×0,5 | −15% (cíclicas: 1º quartil do ciclo) | spread do moat pela metade |
| **Base** | Ke proposto | cadastro | cadastro | recorrente (cíclicas: mediana; BBAS3: 1º quartil) | Ke + spread |
| Otimista | −0,5 p.p. | +0,5 p.p. (máx. 4%) | ×1,25 | +10% (cíclicas: 3º quartil) | como base |

**Qual alimenta o teto: o BASE.** Razão: a margem dinâmica (10–25%) **já é** o pessimismo. Usar o pessimista e ainda aplicar margem conta o risco duas vezes e zeraria o universo. Usos:
- **Pessimista**: distância `preço/pessimista` vira informação de convicção (preço ≤ pessimista = oportunidade de alta convicção; candidata a alimentar a força do `opMult`, **a calibrar com o motor, não simulei**).
- **Otimista**: só exibir como teto de expectativa. **Nunca** alimenta compra.
- Alerta "valuation frágil" quando otimista ÷ pessimista > 2,5 (hoje: KLBN4 3,0×, PETR4 3,1×, VALE3 3,7×; BBAS3 1,6×).

## 7. Sensibilidade ao prêmio de ação (para o Comitê não depender do meu 3,0)

Preço ÷ teto proposto (≤ 1,00 = abaixo do teto):

| Prêmio | BBAS3 | BBDC3 | PETR4 | SAPR4 | ITSA4 | BBSE3 | PSSA3 |
|---|---|---|---|---|---|---|---|
| 2,0 p.p. | 0,88 | 0,95 | 0,97 | 0,94 | 1,12 | 1,15 | 1,37 |
| **3,0 p.p. (base)** | 0,95 | 1,05 | 1,03 | 1,02 | 1,24 | 1,24 | 1,51 |
| 4,0 p.p. | 1,02 | 1,15 | 1,10 | 1,10 | 1,36 | 1,34 | 1,65 |

Nenhum ativo muda de lado entre 2,0 e 3,0 além de BBAS3, BBDC3, PETR4 e SAPR4, que estão na fronteira: o resultado desses quatro depende do prêmio escolhido, não da tese.

## 8. DCF < 10% do preço = "valuation inconsistente" (ponto 2)

**Recomendo adotar o rótulo e rejeito o bloqueio total.**
1. `dcfValido` passa a considerar o DCF **normalizado** (cíclicas). Só é inconsistente se **mesmo o normalizado** ficar abaixo de 10% do preço. No cenário proposto **KLBN4 deixa de ser inconsistente** (DCF 1,95 = 69% do preço), o que mostra que o rótulo atual pega o lucro esmagado, não uma tese quebrada.
2. Se inconsistente: o campo vai ao motor como `val.valuationInconsistente = true`. Efeitos **calibrados**, sem zerar: (a) o desconto sobre o teto **não conta** como oportunidade (`opMult` = 1); (b) o peso cai pelo fator de risco do `consenso`, com `tetoExposicaoPct` limitado a 2% até o especialista entregar a revisão; (c) aviso visível na tela.
3. **Aporte R$ 0,00 por inconsistência de DCF é bloqueio por indicador isolado**: é o que a Regra Suprema proíbe. Se o dono quiser o bloqueio, **DECISÃO DO DONO**. Minha recomendação é não bloquear: quem tem DCF inconsistente e qualidade alta (ex.: cíclica no fundo do ciclo) é exatamente onde o lucro normalizado ajuda.

## 9. Pontos da crítica (2 e 3) — recomendo ou rejeito

| Ponto | Decisão | Por quê |
|---|---|---|
| Ke por ativo construído | Adotar | Hoje Ke 13% sobre Rf nominal de 12,1% é prêmio de 0,9 p.p. |
| Faixa 0,13–0,15 | Mudar para ~0,135–0,18, ancorada no Rf | A faixa atual não cabe com NTN-B a 7,3% real |
| ROE sustentável | Adotar com spread de moat | Perpetuar 68% (BBSE3) ou 5% (BBAS3) distorce em sentidos opostos |
| Normalização de ciclo | Adotar em KLBN4, VALE3, PETR4; BBAS3 com cautela | KLBN4 hoje tem DCF R$ 0,02 |
| Bazin só para maduras pagadoras | Adotar | Corrige SAPR4/ITSA4/ALUP4 (teto = Bazin) |
| Graham só referência | Concordo (já não entra no teto; só na nota) | Sem efeito no teto; fica na Nota Final como está |
| DCF < 10% bloqueia aporte | **Rejeitar o bloqueio**, adotar rótulo e efeito calibrado | Regra Suprema |
| 3 cenários | Adotar, base alimenta o teto | Margem já é o pessimismo |

## 10. Riscos e o que a proposta não cobre
- **Todos os números de entrada são de `premissas.json`** (estimativas NÃO confirmadas, como a ordem 03 já alertava) e dos dados da CVM no repositório. **Não refiz cotações nem balanços nesta rodada.** Preço-base = `preco` do Comitê.
- **Esta mudança, se aprovada, derruba tetos em 8 ações de uma vez.** Se aplicada sem o peso de preço novo no motor, só deixa o motor mais defensivo no rótulo (lembro o fato 1 do despacho: preço não reduz o peso). O ganho de acerto só aparece junto do ponto 1 (fator de preço), que é do CEO.
- **Chaves de `premissas.json` a criar se aprovado** (para o CEO/Prumo): `perfilTeto`, `lpaNormalizado`, `dpaNormalizado`, `roeSustentavel`, `spreadMoat`, `keComponentes {rfNominal, premio, setor, alavancagem, especifico}`. Nada gravado.
- **Conferência independente:** peço ao Esquadro (Codex) para refazer o DCF proposto sem ver o meu script.
- **Limitações do modelo:** DCF de 10 anos subvaloriza compounders (WEGE3); bancos e seguradoras continuam sem EV/EBIT e sem dívida líquida/EBITDA (regra setorial mantida); sem rodar o motor de aporte (não avalio o efeito nas ordens).

```json
{ "proposta_nao_aplicar": { "ke": { "rfReal": 0.073, "ipcaLongo": 0.045, "rfNominal": 0.1213, "premio": 0.03, "faixa": [0.135, 0.18] }, "perfilTeto": { "pagadora": ["CMIG4","ABEV3","BBDC3","EGIE3","FLRY3","PSSA3","BBSE3"], "crescimento": ["WEGE3","ITSA4","SAPR4","ALUP4"], "ciclica": ["KLBN4","VALE3","PETR4","BBAS3"] }, "lpaNormalizado": { "KLBN4": 0.320, "VALE3": 8.72, "PETR4": 8.98, "BBAS3": 3.51 }, "naoConfirmado": ["NTN-B de 01/01/2027","numero de acoes","payout de ciclo","IPCA 2025/2026","premio de acao","spreads de moat"] } }
```

## FIM DO PARECER
