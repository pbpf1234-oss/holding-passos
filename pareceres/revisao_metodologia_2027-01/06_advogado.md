# Card 06 — Advogado do Diabo: revisão da metodologia de precificação (02/01/2027)

**Papel:** contraponto construtivo. Não bloqueio nada e não altero nenhum arquivo do repositório (só este parecer).
**Li:** `00_critica_e_despacho.md`, `03_valuation_acoes.md`, `04_fiis.md`, `10_prumo_motor.md` e, para conferir fatos, `premissas.json`, `carteira_dados.json`, `saida/tesouro_base.csv`, `saida/radar_rf_2026-12-07.md`.
**Não rodei** o `validar_dados.ps1` (o pedido era só revisar as propostas; nada foi gravado, então não há o que validar). Todo número marcado "cálculo do 06" sai de números dos próprios pareceres.

---

## 0. Resumo em uma página

**A crítica externa acerta o diagnóstico** (o preço não reduz o peso no motor) **e os três cards acertam na direção**: fator de preço contínuo e sem zero, Ke por ativo, teto por perfil, FII por spread e não por Gordon decorativo. Meu contraponto não é "não mexam", é "**do jeito que está escrito, três coisas fazem a proposta parecer mais precisa do que é**":

1. **O único veredito que vira COMPRAR (BBAS3) só vira porque a proposta trata o BBAS3 como cíclica onde ajuda e como perene onde atrapalha.** A normalização sobe o lucro 124% (LPA 1,57 → 3,51; ROE 5% → 11%), mas o Bazin usa DY de 6% (perene) e a margem é 20% (perene). Com as regras da casa para cíclica (DY 8%, margem 25%) o teto cai de R$ 15,69 para R$ 14,71 e a cotação (R$ 14,92) fica **acima** do teto. Com o payout real (25%, não 40%) o teto é R$ 10,97. **REJEITAR** o COMPRAR. (§1)
2. **As três mesas usam bases macro diferentes e nenhuma simulou as três juntas.** 03 usa inflação longa 4,5% (sem fonte, sem data) e NTN-B de 04/12; 04 usa 4,0% (Focus 18/12) e NTN-B de 28/12. Isso dá um Rf nominal de 12,13% nas ações e 11,5% nos FIIs, **0,6 ponto de diferença que decide quatro vereditos na fronteira**. O Prumo simulou o motor com os tetos **antigos**; o 03 não rodou o motor. Ninguém viu o efeito combinado (Ke maior + fator de preço), que empurra o dinheiro novo para cíclicas e estatais e para longe do núcleo de qualidade. (§2, §6, §9)
3. **O fator `g` do Prumo tem um defeito demonstrável: não é monotônico.** A "confiança no preço justo" (`conf`) faz o fator **subir** quando a ação fica mais cara que o justo. BBAS3 (2,8× o justo) recebe `g` 0,43 e **+R$ 134**; WEGE3 (2,8×) recebe 0,44 e **+R$ 426**; ABEV3 (1,68×) recebe 0,05 e **−R$ 2.074**. A ação mais cara é premiada em relação à menos cara. Precisa de correção antes do Comitê. (§5)

Placar (detalhe nas seções seguintes): **ACEITAR** 9 · **CALIBRAR** 14 · **REJEITAR** 6 · **DECISÃO DO DONO** 5 itens.

---

## 1. BBAS3 virando COMPRAR por lucro normalizado (o ataque principal)

Dados (03 e `premissas.json`): preço R$ 14,92 · LPA 1,57 · VPA 31,63 · ROE 12m = 4,96% · 3T26 anualizado ≈ 2,8% (lucro R$ 1,27 bi com **lucro antes do imposto de −R$ 832 mi**: o lucro veio de crédito de imposto) · CET1 10,80% (referência do banco 11%; o banco mira 10,5% com piso 10%) · NPL 90d 6,08% · payout 2026 = 25% (DPA 0,40 = 25% × 1,57) · guidance 2026 de R$ 9–11 bi · moat Fraco · Buffett 3,8 · card 02: **AGUARDAR** · consenso gravado: teto de exposição 1%, risco alto.

| # | Escolha da proposta 03 | Por que é otimista ou assimétrica | Efeito |
|---|---|---|---|
| 1 | BBAS3 classificado **cíclica** para o lucro-base (1º quartil 2019–25 → LPA 3,51) | BBDC3 (também banco, também ciclo de crédito) é "só observar" e fica em LPA 2,46. **Mesmo setor, duas réguas.** Ou se normaliza os dois ou nenhum | LPA +124% |
| 2 | Bazin do BBAS3 = R$ 23,37 = DPA 1,40 ÷ **6%** | A própria tabela usa **8%** nas outras cíclicas: PETR4 4,49 ÷ 0,08 = 56,13; VALE3 4,36 ÷ 0,08 = 54,50; KLBN4 0,096 ÷ 0,08 = 1,20. O BBAS3 é o **único** "cíclico" com 6%. Com 8%: **R$ 17,53** | Bazin −25% |
| 3 | Margem de segurança **20%** ("regra atual Marg") | A regra do CLAUDE.md é 25% para cíclica. Se é cíclica para normalizar, é cíclica para a margem. 19,61 × 0,75 = **R$ 14,71** | Teto −6% |
| 4 | Dividendo normalizado = 40% do LPA normalizado | O banco paga **25%** e está com CET1 abaixo da referência: não há espaço para 40% até recompor capital. Com 25%: DPA 0,88 ÷ 0,08 = **R$ 10,97** | Bazin −37% |
| 5 | Prêmio de ação 3,0 p.p. | O 03 cita "literatura 3 a 5 p.p." e escolhe o **piso**. A tabela de sensibilidade dele mostra BBAS3 = 1,02× o teto com 4,0 p.p. (ponto médio da faixa citada). Só é COMPRAR com prêmio ≤ ~3,5 | Fronteira |
| 6 | Cenário pessimista R$ 19,20 (−2% sobre o base R$ 19,61) | O "pessimista" **já parte da normalização**. O pessimista de verdade (lucro não volta) é o que o próprio 03 calculou no §4: LPA 2,50 → teto R$ 11,2 (cálculo dele, não rodado no motor). O indicador "valuation frágil" (otimista ÷ pessimista = 1,6×) marca o BBAS3 como **robusto** quando é o mais frágil | Robustez falsa |
| 7 | Ponto de virada | Cálculo do 06: preço R$ 14,92 = teto com LPA-base ≈ 3,34 (margem 20%), ou seja, **5% abaixo** da normalização já vira "acima do teto". Com margem 25%, a proposta já nasce 1,4% acima. Veredito de fio de navalha (P/teto 0,951, a 0,1 ponto do limite de 95% do `opMult`) | Frágil |
| 8 | Lucro 12m "R$ 11,0 bi" (§4 do 03) × LPA 1,57 × 5,73 bi ações = **R$ 9,0 bi** | Os dois números não fecham. Antes de qualquer gravação, dizer qual é o LPA oficial (R$ 9 bi ou R$ 11 bi) | Dado |
| 9 | Nº de ações "da minha memória" (03, §4) | Este repositório já errou escala Unit × PN em KLBN4/SAPR4 (ordem 06 de 03/12/2026). Contagem de ações de memória é exatamente o tipo de dado que quebra a normalização | Dado |

**Vereditos do 06:**
- **REJEITAR "BBAS3 → COMPRAR".** Com as regras da casa aplicadas de forma consistente (cíclica: DY 8%, margem 25%), o veredito fica MANTER-OBSERVAÇÃO; com payout real, teto ≈ R$ 11.
- **CALIBRAR a normalização do BBAS3** para "cenário de recuperação": mostrar ao dono como informação (teto em 3 cenários: lucro atual / meio caminho / normalizado), **sem alimentar veredito, Nota Final nem `opMult`** até três gatilhos: CET1 ≥ 11%, lucro antes do imposto positivo em dois trimestres seguidos e NPL do agro em queda (são os mesmos gatilhos do consenso gravado, então nada novo para o dono decidir).
- **Coerência obrigatória:** o que vale para BBAS3 vale para BBDC3. Normaliza os dois bancos pelo mesmo método ou nenhum.
- Mesmo que o rótulo virasse COMPRAR, o teto de exposição do consenso (1%) mantém a ordem em zero compras. O dano seria à **credibilidade da tela**: o app mostraria COMPRAR ao lado do texto "AGUARDAR BBAS3 PORQUE..." do card 02.

---

## 2. Ke por ativo e a base NTN-B de 04/12

### 2.1 O que está certo
Ke 13% com Rf nominal de 12,1% (prêmio de 0,9 p.p.) é irreal, e o 03 acerta em dizer que a faixa 0,13–0,15 não cabe com NTN-B a 7,2–7,3%. **ACEITAR o método** (Rf nominal + prêmio + ajustes, com piso e teto acompanhando o Rf).

### 2.2 O que não fecha
| Item | 03 (ações) | 04 (FIIs) | Problema |
|---|---|---|---|
| NTN-B longa | 7,30% (base 04/12; "NÃO CONFIRMADO para 01/01") | 7,2% (base **28/12**: 2040 7,26 · 2050 7,21; Tesouro Direto 26/12: 7,22/7,16) | O dado de 28/12 **existe** e está no parecer 04. A "não confirmação" do 03 se resolve com o arquivo do colega. Confirmei no `tesouro_base.csv`: a base que está no repositório é de 04/12 (IPCA+ 2045 compra 7,23 / venda 7,35; 2050 7,24 / 7,36), e o `radar_rf` mais recente é de 07/12. A base de 28/12 citada pelo 04 (via `conhecimento/renda-fixa.md`) **eu não consegui reabrir**: NÃO CONFIRMADO por mim |
| Inflação longa | **4,5%** ("premissa do especialista", Focus 2029+ "não conferido") | **4,0%** (Focus 18/12: 2028 4,07 · 2029 4,00 · 2030 3,95) | O 03 escolheu um número **sem fonte** acima do Focus que o 04 conferiu |
| Rf nominal | 1,073 × 1,045 − 1 = **12,13%** | 1,072 × 1,04 − 1 = **11,5%** | 0,6 p.p. de diferença em todo Ke de ação. Pelo gradiente da tabela §7 do 03 (≈ 0,9–1,0 p.p. de prêmio muda o veredito de quatro ativos), trocar 4,5% por 4,0% leva BBAS3, BBDC3, PETR4 e SAPR4 para "abaixo do teto" **no caminho contrário ao do BBAS3 no §1**. O resultado das quatro ações na fronteira é determinado por um número sem fonte |
| Prêmio de ação | 3,0 p.p. (piso da faixa de 3–5 citada) | FII 2,0–3,0 p.p. sobre NTN-B **real** | Bases diferentes (nominal × real): não comparáveis |

**Exigência da regra 6 do adendo do CEO** ("registre a premissa pela fonte ANTES de olhar o veredito"): o 03 mostra a tabela de sensibilidade exatamente nos quatro ativos na fronteira (§7) e, no §4, admite que com 10 anos o PETR4 cairia para LPA ~3,8 e isso "prejudicaria a leitura", como motivo para usar 7 anos. **Essa frase é a confissão de uma janela escolhida pelo resultado.** Não estou dizendo que foi de má-fé; estou dizendo que o Comitê não pode aprovar a janela de 7 anos sem mostrar os dois lados.

### 2.3 O risco contado em quatro lugares
O mesmo risco (alavancagem, estatal, ciclo de crédito) entra hoje em: (a) ajuste do Ke (setor, alavancagem, específico); (b) margem de segurança dinâmica (10–25%); (c) `fRisco` do consenso (teto calibrado ÷ 10, de 0,1 a 0,7); (d) `tetoExposicaoPct`. Somar ajuste "específico" de +0,8 p.p. no BBAS3 e +1,0 p.p. no PETR4 **e** margem de 25% **e** `fRisco` 0,1 conta a mesma dúvida quatro vezes. Isso derruba o núcleo de qualidade sem querer.

### 2.4 Assimetria Ke × g
O Ke sobe para refletir inflação de 4,5%, mas o g fica preso em ≤ 4% nominal (real zero ou negativo para sempre, inclusive para o WEGE3 e o BBSE3, que têm preço administrado ou reajuste por inflação). O 03 reconhece isso (§2, "contra-argumento honesto") e **deixa como está**. O 04, para FIIs, faz o oposto: **ele corrige o g** (logística sobe de 2,0% para 2,5% por ter contrato 88% IPCA). Resultado: FII ganha +9% no justo por g, ação perde 8–25% por Ke, e a comparação entre classes fica enviesada a favor de FII sem que ninguém tenha decidido isso.

### 2.5 Vereditos
| Proposta | Veredito | Porque |
|---|---|---|
| Método de Ke por ativo (Rf + prêmio + ajustes) | **CALIBRAR** | Aceitar a estrutura. (1) **Uma folha macro única** (NTN-B com data, inflação longa do Focus com data) alimenta ações e FIIs; (2) ajustes de setor e alavancagem por **regra com limiar** (ex.: dívida líquida/EBITDA > 3× → +0,5), não por ativo; (3) **risco específico sai do Ke** e fica só no `consenso` (tira a contagem quádrupla); (4) prêmio mostrado em 2/3/4 p.p. no painel do Comitê, com o veredito de cada ativo nos três (o 03 já tem a tabela; falta estender a todos) |
| Inflação 4,5% | **REJEITAR** | Sem fonte. Usar o Focus (4,0%) ou justificar por escrito com data |
| Faixa 0,135–0,18 | **CALIBRAR** e levar ao dono | É o "limite rígido" do CLAUDE.md. Acompanhar o Rf é correto; o dono precisa saber que 8 tetos caem de uma vez |
| Reconfirmar a NTN-B | **ACEITAR** como pendência | Refazer com a base do Tesouro Transparente do dia do Comitê, não de 04/12 |

---

## 3. Ações: proposta por proposta (03)

| # | Proposta | Veredito | Por quê / condição |
|---|---|---|---|
| 2b | ROE sustentável e terminal = min(sustentável, Ke + spread do moat) | **ACEITAR** | Perpetuar ROE de 68% (BBSE3) é inaceitável. Só mexe em WEGE3 e BBSE3, e nenhum veredito muda. Ressalva: o spread por moat (10/5/2 p.p.) e a "exceção BBSE3 de 20 p.p." são julgamento; o card 02 confirma o moat. Uma exceção escrita para um único ativo é o tipo de ajuste que vira hábito |
| 2c | `lpaNormalizado` de KLBN4, VALE3, PETR4 (mediana 2019–25 em R$ de hoje) | **CALIBRAR** | (a) Mostrar janelas de 7 **e** 10 anos lado a lado (o PETR4 cai de 8,98 para ~3,8 na de 10, por confissão do 03); (b) nº de ações do **RI**, não de memória; (c) IPCA 2025/2026 do deflator com fonte; (d) payout de ciclo da política de dividendos da empresa, não palpite; (e) VALE3 teto sobe de R$ 24 para R$ 42 só pelo lucro-base: mostrar a sensibilidade a tirar 2021 ou 2022 da mediana (7 pontos com 2 anos de boom: a mediana muda muito com a janela) |
| 2c-BBAS3 | BBAS3 cíclica normalizada → COMPRAR | **REJEITAR** | §1 |
| 3 | Teto por perfil (pagadora / crescimento / cíclica) | **ACEITAR** com uma exceção | Corrige um artefato real: teto de ITSA4 (R$ 5,85), SAPR4 (R$ 1,49), ALUP4 (R$ 3,67) **é o Bazin**, e o Bazin de holding/reinvestidora não mede preço caro. **Exceção: SAPR4 não deve ser "crescimento"**. É empresa regulada que **cortou o dividendo** (JCP do 1S26 cancelado, precatório de ~R$ 4 bi foi para a tarifa). Remover o Bazin dela esconde o sinal real (payout caiu). Manter SAPR4 como pagadora **com o DPA 12m corrigido** (§7) |
| 3b | Perfil gravado em `perfilTeto` | **CALIBRAR** | Quem classifica é o **card 02** (modelo de negócio), não a mesa de valuation, para o classificador não escolher o perfil que dá o teto que quer |
| 2d | DCF < 10% do preço = "valuation inconsistente" (rótulo e efeito calibrado) | **ACEITAR** | Sem bloqueio (Regra Suprema). Coordenar com o Prumo (§5: KLBN4 hoje recebe `g` = 1, o melhor fator, justamente por ter DCF quebrado; o 03 pede o contrário: peso cai, teto de exposição ≤ 2%) |
| 2d-bloq | Bloquear aporte R$ 0,00 por DCF inconsistente | **REJEITAR** | Indicador isolado. Só se o dono mandar |
| 2e | 3 cenários (pess./base/otim.); base alimenta o teto | **CALIBRAR** | Certo que a margem já é o pessimismo. Mas para **cíclica e para recuperação** o pessimista tem de ser **sem normalização** (lucro atual), senão mede o quanto a tese se mexe *dentro* da tese. Cenário otimista de VALE3 (R$ 127,64) não deve nem ser exibido |
| 3c | Fade de 15 anos para ROE > 25% e moat Forte (WEGE3) | **LEVAR AO COMITÊ** como estudo, não como adoção | WEGE3 fica a 4× o teto (R$ 47,29 × R$ 11,71). O método novo não consegue precificar um *compounder*, que é o que a filosofia Buffett do dono quer. Antes de aprovar o Ke maior, simular o fade, porque o Ke maior piora exatamente o ativo que o DCF de 10 anos já subavalia |
| — | Graham só como referência | **ACEITAR** | Já não entra no teto |

**Nota de BBDC3 (COMPRAR → MANTER):** o sentido é o conservador e é coerente com o Ke maior. Só precisa do tratamento simétrico com o BBAS3 (§1).

---

## 4. FIIs (04)

### 4.1 Régua de preço: spread do retorno real implícito sobre a NTN-B
**Direção certa: ACEITAR a ideia. CALIBRAR a execução.** O achado mais útil do 04 é que **o teto Gordon de FII nunca é alcançado** (0 de 13 tijolos abaixo dele, antes e depois da revisão), então "Nível 1 = P/VP ≤ 1,00" passou a ser a única régua operacional. Concordo que isso precisa mudar. Os problemas:

1. **A régua compara retorno isento com NTN-B bruta.** O 04 menciona a isenção como "sensibilidade" e usa a NTN-B a 7,2% **bruta** como padrão. Mas o próprio repositório trata o rendimento de FII como isento (CLAUDE.md, módulo de IR: "isentos … FII 99", conferido por Leao e Fisco na fonte oficial em 26/12). Contra a NTN-B **líquida** (7,2% × 0,85 = **6,1%**), todos os spreads sobem ~1,1 p.p.: HGLG11 −0,4 → **+0,7**; HGBS11 −0,6 → +0,5; HGRE11 −0,7 → +0,4; HGRU11 −1,0 → +0,1; KNRI11 −2,4 → −1,3; HSLG11 +2,5 → +3,6. Os degraus do fator (< 0 → 0,30 · 0–1 → 0,60 · 1–2 → 1,00 · ≥ 2 → 1,25) mudam de balde para **7 dos 12 fundos**. A escolha bruta × líquida decide quem leva o dinheiro, e ela está tratada como nota de rodapé. **(cálculo do 06 sobre a tabela 3A do 04.)**
2. **O spread depende do g que o próprio método escolhe.** Spread = rec×12 ÷ preço + g − inflação − NTN-B. Cada 1 p.p. de g muda o spread em 1 p.p., que é a largura de um balde. O g "= inflação × fatia IPCA − 1,0 p.p. de fricção" é apresentado como fórmula, mas os g da tabela (logística 2,5%, shopping 2,5%, lajes 1,5%, renda urbana 2,0–3,0%, híbrido 2,0%) **não trazem a fatia IPCA por fundo** (só o HGLG11: 88%). Fórmula declarada, valores escolhidos.
3. **Baldes estreitos demais para a incerteza.** HGLG11 cai de 0,60 para 0,30 (de −0,4 p.p.) por uma diferença menor que a incerteza do recorrente estimado. Usar fator contínuo (como o Prumo fez nas ações) ou baldes de 1,5–2 p.p.
4. **Bônus > 1 é dupla contagem com o `opMult`.** O 04 dá **1,25** para spread ≥ 2 p.p. (HSLG11, P/VP 0,71). Essa mesma condição (FII com P/VP ≤ 0,90 e cobertura recorrente ≥ 90%) já ativa o `opMult`. O Prumo rejeitou exatamente isso para as ações (adendo do CEO, item 2). **Uma regra só:** fator ≤ 1,00 de cima para baixo; desconto é do `opMult`.

| Proposta 04 | Veredito | Condição |
|---|---|---|
| Fator de preço FII por spread s/ NTN-B, sem zero, mínimo 0,30 | **CALIBRAR** | Decidir bruta × líquida **antes** (recomendo líquida, com Leao/Fisco reconfirmando a isenção na edição 2027 do IRPF); curva contínua; teto 1,00; sem bônus; **HGLG11 neutro (1,00)** até o gerencial oficial de dez/26 (o próprio 04 diz isso e a tabela 6A mostra −7,2 p.p. mesmo assim) |
| Ke e g por segmento (Logística 13,6% … Lajes 14,6%) | **CALIBRAR** | Ke sobre a **mesma folha macro** das ações; g com a fatia IPCA **do relatório gerencial** de cada fundo, com fonte, ou g único documentado |
| Exibir "justo/teto Gordon" de FII no app | **REJEITAR como "preço-teto"** | Número que nunca é alcançado não é teto, é decoração. Exibir como **valor de referência**; o operacional é o spread |
| Papel: P/VP justo do ciclo (y0 + ajuste CDI/IPCA) ÷ Ke_papel 12,7% | **CALIBRAR** | Só sinal, nunca trava. Conclusão "Papel não está barato, não deslizar para 40% até P/VP < ~0,85" cria, por escrito, **um limiar novo (0,85) que não é do dono** (regra da casa: P/VP < 1,00 **e** spread gordo). Deixar como texto de convicção, não como parâmetro. Para CDII11/JURO11/IFRI11 (sem composição oficial), fator **neutro**, nunca derivado de estimativa |
| `nota/13×10` e expoente 2 | **REJEITAR** (ver §5/§6) | Conflita com o Prumo (manter 3); escolher um só. Tirar o critério 13 (P/VP ≤ 1) do peso: **ACEITAR** |
| Margem de 20% dos FIIs (piso da política) | **DECISÃO DO DONO** | Concordo com o 04 que é do dono. Minha opinião: manter 20%, porque o teto Gordon já é decorativo e o problema está na régua, não na margem |
| Ke de FII abaixo de 13% pela isenção | **REJEITAR por ora** | Mexe em limite rígido + base tributária. Se o dono quiser, é **DECISÃO DO DONO** com parecer do Leao/Fisco. Atenção: a escolha "líquida" no item 1 acima já captura o efeito da isenção pelo lado do benchmark, sem mexer no Ke |
| Exibir spread/P-VP justo com preço vivo, sem recalcular o Comitê | **ACEITAR** | Rotulado "referência" |
| Retirar LVBI11 do peso do grupo Tijolo | **ACEITAR** | Fusão concluída em 14/12/2026 (§7) |
| 3 cenários de recorrente (piso / média 6m / guidance) | **ACEITAR** | Só com recorrente de fonte oficial |

### 4.2 Confirmação: trava P/VP > 1,00 do Papel
**FICA.** Confere com o 04: o único afetado hoje é o KNCR11 (P/VP 1,02; cobertura 95%; rendimento sobre o preço 10,9% contra CDI 13,65%: o ágio compra um rendimento menor que o do título público). Ver §8.

---

## 5. Motor de aporte (Prumo)

### 5.1 Curva `g`: forma certa, um defeito e dois ajustes
**ACEITAR** a forma (contínua, 1,00 no teto, 0,25 no justo, sem degrau, sem zero). Conferi a fórmula à mão em três ativos: CMIG4 → 0,16 (tabela 0,17), ABEV3 → piso 0,05, BBAS3 → 0,43. Bate.

**Defeito (CALIBRAR, bloqueador):** `conf = clamp((4 − P/J)/2; 0; 1)` reduz a penalidade conforme o ativo fica **mais caro** que o justo. `g = 1 − conf × (1 − gRaw)`. Consequências verificáveis na própria tabela 3.1:

| Ativo | P/justo | P/teto | g | Δ compra |
|---|---|---|---|---|
| BBAS3 | 2,80× | 3,50× | 0,43 | **+R$ 134** |
| WEGE3 | 2,82× | 3,31× | 0,44 | **+R$ 426** |
| ABEV3 | 1,68× | 1,97× | 0,05 | **−R$ 2.074** |
| EGIE3 | 1,72× | 2,15× | 0,05 | −R$ 998 |
| VALE3 | 1,70× | 2,26× | 0,05 | −R$ 329 |

Um ativo a 3,9× o justo tem `g` ≈ 0,95 (quase peso cheio). O argumento do Prumo ("o DCF pode estar errado") é válido, mas a saída correta é **tratar DCF duvidoso como tal** (`valuationInconsistente`, proposta do 03: peso cai pelo `fRisco`, teto de exposição ≤ 2%, sem `opMult`), **não** desligar a penalidade de preço. Correção mínima: `g` monotônico não crescente em P/J (ex.: `g = min(g, g(P/J anterior))` ou remover o `conf` e marcar o caso à parte). **Reexecutar as tabelas 3.1 e 3.2** depois.

**Piso 0,05 (CALIBRAR para 0,10).** O CEO sugeriu 0,10 (adendo 4, "ex."). O Prumo usou 0,05 por igualdade com o piso do `fRisco`. Mas `g` × `fRisco` × qualidade³ multiplicam: um ativo de `fRisco` 0,3 com `g` 0,05 pesa 0,015 × q³, ou 1,5% do peso de um ativo limpo. Com aporte de R$ 900 a R$ 5.000 e **cota inteira**, peso desse tamanho vira **zero cotas**, que é um bloqueio de fato, sem nunca ter sido decidido como bloqueio. O Prumo não rodou R$ 900 (o adendo 5 pediu R$ 900 **e** R$ 5.000; só R$ 5.000 e R$ 10.000 estão na tabela 3.2, e R$ 5.000 parcial). **Pendência.**

**KLBN4 (DCF inválido) com `g` = 1 (o melhor fator).** Incoerente com o 03 (peso cai, exposição ≤ 2%). **CALIBRAR:** neutro = mediana da classe ou 0,5, nunca 1,0. O caso desaparece depois que o 03 normalizar o KLBN4 (teto R$ 1,20, preço 2,37× o teto), mas a regra precisa estar certa para o próximo DCF quebrado.

### 5.2 Demais itens do Prumo
| Proposta | Veredito | Porque |
|---|---|---|
| Sem prêmio abaixo do teto (não somar 1,50×/1,25× ao `opMult`) | **ACEITAR** | Exatamente a dupla contagem que o adendo pediu para evitar. **O 04 precisa alinhar** (§4.1 item 4) |
| Qualidade pura (tirar Cerrado 16/17 e Buffett `precoValor`; FII sem o critério 13) | **ACEITAR** | Preço fora da qualidade, preço só no `g`. Efeito pequeno (±R$ 5 no total). Condição: o **validador** e a tela continuam mostrando a nota do Cerrado de 17 (é a regra do dono); o peso usa 15. Dois números, explicados na tela |
| Sem exceção de rebalanceamento no nível do ativo | **ACEITAR** | O rebalanceamento por classe já vem da verba (piso → oportunidade → meta). Confirmado: gasto por classe muda ≤ R$ 10 |
| Manter expoente 3 | **ACEITAR** | HHI 776 × 795 (−2%) não compensa mexer; o 04 propõe 2 e deve alinhar com este (§6). Reavaliar depois de três aportes reais, como o Prumo diz |
| 0× acima do justo | **REJEITAR** (bloqueio) | Só se o dono mandar. O piso em 0,10 dá ~90–95% do efeito sem bloquear |
| Âncora alternativa = DCF × (1 − margem) no lugar de `a.teto` | **REJEITAR** (duplicidade) | Resolve o mesmo problema (teto = Bazin em ITSA4/SAPR4/ALUP4) que o `perfilTeto` do 03. Dois mecanismos para um defeito criam duas fontes de verdade. Fica o `perfilTeto`; a chave do Prumo permanece desligada |
| Comentário enganoso de `pesosNivel` | **ACEITAR**, já | Só texto, sem risco, melhora a auditoria |
| Achado: `nfOf` nunca é chamada; Nota Final não entra no peso | **ACEITAR** o achado | Ação para o CEO: o CLAUDE.md define "Peso-Alvo na Classe = Nota Final ÷ Σ notas", mas o motor pesa por `qualidade³ × fRisco`. Corrigir a documentação ou o motor; do jeito que está, o dono lê uma regra que o código não usa |
| Achado: ITSA4 17/17 no Cerrado com preço R$ 12,90 > DCF × 0,80 = R$ 12,39 | **ACEITAR** como pendência do Esquadro | A explicação provável: o critério 17 usa `precoMaxCompra` (DCF × (1 − margem 15%) = R$ 13,17), não 0,80 fixo. Se for isso, o CLAUDE.md ("Preço ≤ DCF × 0,80") e o validador divergem do código. **Não confirmado** |
| Testes propostos (a–f) | **ACEITAR** + 3 | Acrescentar: (g) **monotonicidade em P/J** (teria pego o defeito do `conf`); (h) aporte R$ 900 com cota inteira; (i) `g` na soma por classe com o `fRisco` no piso |

---

## 6. Coerência entre os três pareceres

| # | Contradição | Onde | Decisão do 06 |
|---|---|---|---|
| 1 | Inflação longa **4,5%** × **4,0%** → Rf nominal 12,13% × 11,5% | 03 × 04 | Uma folha macro única, com fonte e data (§2) |
| 2 | NTN-B 04/12 ("não confirmada") × 28/12 (citada) | 03 × 04 | Usar a mais nova, confirmada no Tesouro Transparente do dia |
| 3 | g ≤ 4% nominal mantido nas ações; g sobe por indexação nos FIIs | 03 × 04 | Decisão do Comitê: mesmo critério nas duas classes (§2.4) |
| 4 | Bônus acima de 1 (04: 1,25) × sem bônus (Prumo) | 04 × 10 | Prumo vence (`opMult` já premia). 04 realinha |
| 5 | Expoente 2 + nota/13×10 (04) × manter 3 (Prumo) | 04 × 10 | Manter 3 |
| 6 | DCF inconsistente: peso cai e exposição ≤ 2% (03) × `g` = 1 para KLBN4 (Prumo) | 03 × 10 | Alinhar ao 03; neutro, não 1,0 |
| 7 | Dois mecanismos contra o Bazin-teto: `perfilTeto` (03) e âncora DCF (Prumo) | 03 × 10 | Só `perfilTeto` |
| 8 | Prumo simulou com tetos **atuais**; 03 mudou 8 tetos e não rodou o motor; 04 simulou FII à parte | 03 × 10 × 04 | **Nenhuma simulação combinada existe** (§9) |
| 9 | BBAS3 cíclica para o lucro e perene para DY/margem | 03 | §1 |
| 10 | BBAS3 COMPRAR (03) × AGUARDAR (02) × teto de exposição 1% e risco alto (consenso) | 03 × 02 × consenso | COMPRAR não publica |
| 11 | BBAS3 lucro 12m R$ 11,0 bi × LPA 1,57 × 5,73 bi = R$ 9,0 bi | 03 | Conferir na fonte |
| 12 | JURO11 `pago` 0,00 "valor de preenchimento" (04) × consenso gravado: "novembro pagou zero" por política de distribuição (cota patrimonial acima de R$ 100) | 04 × `premissas.json` | Ver §7 |
| 13 | Prumo conta 20 FIIs sem teto Gordon (inclui LVBI11 extinto) × 04 conta 12 ativos + LVBI11 fundido | 10 × 04 | Reexecutar sem o LVBI11 |
| 14 | CLAUDE.md: Peso-Alvo por Nota Final × motor: `qualidade³ × fRisco` | CLAUDE.md × motor | CEO corrige um dos dois |

---

## 7. Erros de dado (corrigir na fonte, não por método)

| Dado | Situação verificada | Veredito e ação |
|---|---|---|
| **SAPR4 DPA 0,0891** | `premissas.json` → `fontes`: "DPA 0,0891 = JCP 2S26 PN bruto (data-com 30/12/2026, aprovado 17/12; Status Invest; **RAD não reconferido**)"; o 1S26 foi cancelado. Logo **não são 12 meses**, é um semestre. O Bazin R$ 1,49 deriva daí | **Erro de dado confirmado.** O `perfilTeto` do 03 o esconde (o teto sai do DCF), mas o erro segue no Bazin, na Nota Final (0,15 de peso) e no Cerrado. O **validador passa** porque recalcula com o mesmo DPA. Corrigir com o DPA dos 12 meses do RI/RAD (3T26 e 4T25: JCP pago e declarado). O consenso gravado já diz "limite humano R$ 6,00". **NÃO CONFIRMADO** o DPA correto: não consegui o RAD |
| **HGLG11 `rec` 1,04** | `premissas.json`: "rec 1,04 é estimativa do especialista (piso 0,84); guidance 1S27 NAO CONFIRMADO"; pagou 1,17 (com `naoRec` 0,13) | **Estimativa não pode entrar no teto nem no fator de preço.** Como o 04 propõe: neutro (1,00) até o gerencial de dez/26. Além disso, o P/VP 0,90 mistura preço (pós-fusão) com VP 166,91 do informe **anterior** à fusão (14/12/2026): P/VP de HGLG11 hoje = **NÃO CONFIRMADO** |
| **JURO11 `pago` 0, `naoRec` −0,75** | O 04 chama de "preenchimento". O **consenso gravado** diz que a política do fundo só distribui com cota patrimonial acima de R$ 100 e que **novembro pagou zero** (VP 100,10). `naoRec` = `pago` − `rec` (0 − 0,75): **derivado**, não observado | O zero **pode ser real**, a "cobertura 0%" num mês não mede nada. Para JURO11 (distribuição em degraus), cobertura = janela de 12 meses. **A confirmar no informe mensal** (FNET) |
| **LVBI11 extinto** | Fusão concluída em 14/12/2026 (troca 0,73155207316). O cadastro mantém preço R$ 102,50, VP 120,08, nota 11; o consenso já o zera, mas o ticker ainda compõe o Gordon, "0 de 20 FIIs" e o grupo Tijolo | Retirar do radar depois do leilão de frações; até lá, excluir das simulações, das estatísticas e de qualquer "teto" |
| **KLBN4/BBAS3/VALE3/PETR4 nº de ações** | "Da memória" (03) | RI antes de gravar (§1 item 9) |
| **ITSA4 critério 17** | Ver §5.2 | Esquadro |

---

## 8. Trava P/VP > 1,00 do Papel

**Decisão do dono tomada: a trava fica.** Eu a confirmo pelos números: KNCR11 (P/VP 1,02, cobertura 95%) é o único afetado; rende 10,9% sobre o preço contra CDI de 13,65%; a virada do ciclo (Selic 13,75% → ~11,4% pela média Focus) derruba ~2,2 p.p. do rendimento dos fundos de CDI. Pagar ágio por isso é o erro mais caro do bloco de Papel. A "versão humanizada" do 04 (até 1,03 para IPCA com cobertura ≥ 100%, LTV ≤ 55%, spread ≥ +2 p.p.) **fica fora do parecer do Comitê**: a flexibilização é pedido que só o dono pode fazer, e ele já respondeu. Se um dia pedir, o 04 já deixou o desenho. Nenhuma das propostas desta revisão mexe na trava; conferi que o fator do Prumo (P/VP > 1 → `g` < 1) não a substitui nem a enfraquece, **só soma**.

---

## 9. Risco sistêmico do conjunto (o que ninguém simulou)

O Ke maior (03) sobe P/teto de 8 ações e o `g` (Prumo) derruba o peso de quem está caro. Juntos, o dinheiro novo migra para as poucas ações "abaixo do teto": **BBDC3, PETR4, SAPR4, ITSA4 (pelo teto por perfil) e, se o COMPRAR fosse aceito, BBAS3**. São ativos de risco "alto/temporário" ou cíclicas/estatais. Os que saem (EGIE3, ABEV3, PSSA3, BBSE3, WEGE3) são o **núcleo de qualidade** que o consenso de 03/12 quer com 75–80% do bloco. O `fRisco` e o `tetoExposicaoPct` freiam, mas é o freio único contra um efeito de **value trap** que ninguém mediu.

**Exigência antes do Comitê (não é bloqueio, é insumo):** o Prumo roda o motor com (a) os tetos novos do 03 (perfil, Ke com a folha macro única, sem BBAS3 cíclica-com-régua-perene) e (b) o `g` corrigido (monotônico, piso 0,10), nos aportes **R$ 900, R$ 5.000 e R$ 50.000**, e publica **por faixa de risco** (`baixo` / `temporário` / `alto`): quanto do aporte vai para cada, e quanto vai para o núcleo de 6 ações. Se o núcleo perder mais de um terço do fluxo, o Comitê decide se `g` modula o **momento** da compra (fila) ou a **fatia** (peso-alvo). O peso-alvo humano é do consenso (Regra Suprema); `g` só deve mexer em **quando** comprar.

---

## 10. Listas finais

### 10.1 LEVAR AO COMITÊ (nenhuma gravação antes)
1. **Folha macro única** (NTN-B, inflação longa Focus, Rf nominal, com data e fonte) para ações, FIIs e motor.
2. **Ke por ativo** com ajustes por limiar e **sem risco específico** (fica no `consenso`); painel com prêmio 2/3/4 p.p.; faixa nova com ciência do dono.
3. **Normalização de cíclicas** (KLBN4, VALE3, PETR4) com janelas 7 e 10 anos, ações e payout do RI; **BBAS3 e BBDC3 pelo mesmo método, sem efeito em veredito até os gatilhos**.
4. **Teto por perfil** (SAPR4 continua pagadora com DPA corrigido; perfil classificado pelo card 02).
5. **`g` corrigido** (monotônico, piso 0,10, neutro para DCF inconsistente) e **sem prêmio abaixo do teto**; alinhar o 04.
6. **FII:** bruta × líquida na régua do spread; g com fatia IPCA do gerencial; fator contínuo; HGLG11 neutro; sem bônus > 1; Gordon exibido como "referência".
7. **Simulação combinada** (§9).
8. **ROE terminal** (com BBSE3 e WEGE3) e o **estudo do fade de 15 anos** para o WEGE3.
9. Qualidade pura (ações e FIIs) com a nota de 17 critérios mantida na tela.
10. Limpeza de dados (§7) e o comentário do `pesosNivel`.

### 10.2 DECISÃO DO DONO
1. **Faixa rígida do Ke** (0,13–0,15 → ~0,135–0,18): muda 8 tetos de uma vez.
2. **Margem de segurança de 20% dos FIIs:** manter (minha opinião) ou reduzir.
3. **Ke de FII abaixo de 13% pela isenção** (com parecer do Leao/Fisco): minha opinião, não agora.
4. **0× acima do preço justo e/ou bloqueio por "DCF inconsistente":** minha opinião, não; só se o dono quiser guilhotina, é dele.
5. **Flexibilizar a trava P/VP > 1,00 do Papel:** já decidido ("fica"); só reabre se o dono pedir.

### 10.3 O que o dono NÃO precisa decidir (o Comitê resolve)
Curva e piso do `g`, qualidade pura, expoente, folha macro, perfil de teto, limpeza de dados.

---

## 11. Limites deste parecer (o que NÃO confirmei)

- **NTN-B de 28/12 e Focus de 18/12:** vêm do parecer 04 (`conhecimento/renda-fixa.md`); não reabri a fonte. A base que vi no repositório é de 04/12.
- **Nº de ações, DPA 12m do SAPR4, informe mensal do JURO11, gerencial do HGLG11:** sem acesso ao RI/FNET nesta rodada. Não inventei número.
- **Os cálculos do 06** (teto do BBAS3 com 8%/25%, LPA de virada, spreads com NTN-B líquida, g do Prumo conferido em três ativos, BBAS3 ponto médio 4,0 p.p.) usam **só** números dos pareceres 03, 04 e 10 e do `premissas.json`; **não rodei o motor**. Estão no sentido e na ordem de grandeza; o Esquadro deve refazê-los por outro caminho.
- **Isenção de IR do FII:** tratada como vigente porque o módulo de IR do repositório já a usa (Leao + Fisco, 26/12/2026); reconferir na edição 2027 do IRPF.
- **Não consultei os especialistas por setor** (este é um card 06 isolado); os pareceres 03 e 04 também declaram não tê-los consultado em todos os pontos.

```json
{
  "revisao_metodologia_2027_01_parecer_06": {
    "nao_aplicar": true,
    "rejeitar": ["BBAS3 COMPRAR por normalizacao", "inflacao longa 4,5% sem fonte", "bonus de preco acima de 1 (04)", "expoente 2 (04)", "ancora DCF do Prumo (duplica perfilTeto)", "0x acima do justo", "bloqueio por DCF inconsistente", "Gordon de FII exibido como preco-teto"],
    "calibrar": ["Ke por ativo (folha macro unica; ajustes por limiar; risco especifico fora do Ke)", "faixa do Ke", "normalizacao de ciclicas (janelas 7 e 10 anos; acoes e payout do RI)", "perfilTeto (SAPR4 pagadora; perfil pelo card 02)", "tres cenarios (pessimista sem normalizacao)", "g do Prumo (monotonico; piso 0,10; neutro para DCF inconsistente)", "regua FII por spread (NTN-B liquida; fator continuo; HGLG11 neutro)", "Ke e g por segmento (fatia IPCA do gerencial)", "Papel: justo do ciclo so como sinal"],
    "aceitar": ["ROE sustentavel e terminal", "teto por perfil (ITSA4, ALUP4)", "rotulo valuation inconsistente sem bloqueio", "qualidade pura", "sem excecao de rebalanceamento", "expoente 3", "comentario do pesosNivel", "trava P/VP>1 do Papel mantida", "retirar LVBI11"],
    "levarAoComite": ["folha macro unica", "simulacao combinada 03+04+Prumo em R$ 900, 5.000 e 50.000 por faixa de risco", "estudo de fade 15 anos para WEGE3", "BBAS3 e BBDC3 pelo mesmo metodo sem efeito em veredito ate os gatilhos", "limpeza de dados"],
    "decisaoDoDono": ["faixa rigida do Ke", "margem de 20% dos FIIs", "Ke de FII abaixo de 13% pela isencao", "zero acima do justo / bloqueio por DCF inconsistente", "flexibilizar trava P/VP do Papel (ja decidido: fica)"],
    "corrigirNaFonte": ["SAPR4 DPA 12m (0,0891 e so o 2S26)", "HGLG11 rec oficial (1,04 e estimativa)", "JURO11 cobertura em 12 meses (pago 0 em novembro pode ser real)", "LVBI11 extinto", "BBAS3 lucro 12m R$ 11,0 bi x LPA 1,57", "n de acoes de KLBN4, VALE3, PETR4, BBAS3"]
  }
}
```

## FIM DO PARECER
