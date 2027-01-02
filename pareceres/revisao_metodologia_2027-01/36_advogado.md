# 36 — Card 06, Advogado do Diabo: revisão final da noite (02/01/2027)

**Papel:** contraponto construtivo; não bloqueio nada e não altero nada do repositório (só este arquivo).
**Li inteiros:** `20_plano_da_noite.md`, `21_teto_antes.md`, `30_acoes_v2.md`, `31_fiis_v2.md`, `32_auditoria_contabil.md`, `33_motor_v2.md`, `34_indicadores.md`, e leitura parcial de `34b`, `37` e `38` (ver §10). Reli `11_esquadro_confere.md` e `especialistas/REGRAS_VIGENTES.md`. Conferi no repositório: `premissas.json`, `valuation.ps1` e `motor_aporte.js` **não foram tocados** (`git status`); `valuation_v2.js`, `motor_v2.js`, `bbas3_sustentavel.js`, `indicadores.js` e `indicadores/` são arquivos novos.
**Não rodei** o motor, o `validar_dados.ps1` nem os scripts dos colegas; onde escrevo "cálculo do 06" a conta sai só de números que estão nos pareceres. **O `35_esquadro.md` ainda não existe** (o plano o prevê antes de mim): nada aqui substitui a conferência independente das contas de 30, 31 e 33.

---

## 0. Resumo em uma página

**Veredito geral: a noite entregou o que a minha primeira rodada pediu, e melhor do que eu esperava.** Folha macro única (7,2% / 4,0%), BBAS3 sem COMPRAR e com o mesmo método do BBDC3, curva `g` monotônica com piso 0,10 e sem prêmio, régua de FII líquida de IR, HGLG11 neutro, Gordon rebaixado a referência, simulação combinada em R$ 900, 5.000 e 50.000. O meu maior medo (value trap: Ke maior + `g` empurrando o dinheiro para cíclicas) **não se confirmou**: núcleo 74,5% → 74,6% das compras de ações. **Reconheço isso sem ressalva** e me corrijo em três pontos (§1).

O que fica para atacar (ordem de gravidade):

1. **O método novo é pessimista demais para servir de seletor, e ninguém disse isso.** 13 das 15 ações ficam **acima do preço justo** do próprio 03 (as únicas abaixo: BBDC3 e SAPR4, esta em revisão de dado). ABEV3 é avaliada em R$ 7,30 contra R$ 15,03 (P/L implícito de 7×). Um modelo que rejeita o universo inteiro não discrimina: o `g` vai ao piso em 11 de 12 ações e vira constante, e o 33 admite que o preço "quase não muda para onde vai o dinheiro". Isso não invalida o método, mas muda o que ele é: **freio de confiança, não seletor**. O Comitê precisa saber disso antes de aprovar (§2).
2. **A "auditoria de dado" (02) é o melhor entregável da noite e ainda não está ligada ao que está no ar.** O commit `b0a0e9b` (já no `origin/main`) publicou a aba Indicadores; nela, hoje, VALE3 aparece com **P/L 102× e payout 378%**, KLBN4 com **P/L 250×**, PETR4 com **P/L 3,9 "bom"** (lucro de pico de ciclo), sem a ressalva que o 02 escreveu. É cálculo correto sobre lucro não recorrente: **engana sem errar** (§6). Urgente.
3. **Gordon "de referência" do 31 contradiz o spread do próprio 31.** O texto diz que o Gordon "fica acima do preço em quase todos"; a tabela mostra o contrário: **os 12 Gordon ficam abaixo do preço**, enquanto 9 de 12 fundos pagam mais que a NTN-B líquida. Causa: Ke de FII montado na NTN-B **bruta** (13,6%), régua comparada com a **líquida**. Com Ke coerente com a isenção, o Gordon do HGLG11 sai em torno de **R$ 138** (não R$ 115,81), quase igual ao "preço de conforto" de R$ 137,21 do 31 (§4).
4. **Regra de estimativa aplicada pela metade nos FIIs.** HGLG11 ficou neutro por ter recorrente **estimado**; HGRU11 (estimado ~0,85) leva fator 0,44 e XPML11 (estimado) 0,87; RBVA11 (~0,062 pós-venda) leva 1,00. Mesma fraqueza, três tratamentos (§4).
5. **"Em revisão" tem três significados** (02: faixa; 03: teto numérico "em estudo"; 33: teto zero) e **o motor ainda compra ativo com dado reprovado** (SAPR4 R$ 381, KLBN4 R$ 193 em R$ 50 mil) (§5).
6. **Ponto 9 (teste histórico) não foi feito nem declarado "não dá"**; o ponto 7/8 (retorno esperado na alocação) ficou como rótulo, não como peso (§5).
7. **Ponto 10, governança:** proposta concreta na §8, incluindo o **veto do Advogado do Diabo em risco grave** (LEVAR AO COMITÊ e DECISÃO DO DONO, porque muda o papel que a Regra Suprema deu ao 06). **Declaro conflito de interesse** ali.

Placar desta revisão: **ACEITAR 17 · CALIBRAR 19 · REJEITAR 5** (detalhe nas seções); 7 itens de **DECISÃO DO DONO**; 11 correções de dado/consistência que podem ser feitas já, sem mexer em regra.

---

## 1. O que dos meus pareceres anteriores foi adotado, e onde eu me corrijo

| Pedido do 06 (parecer `06_advogado.md`, 01/01) | Situação | Onde |
|---|---|---|
| Uma folha macro (NTN-B, inflação longa) | **Adotado.** 7,2% real, IPCA longo 4,0%, Rf nominal 11,49%; o 03 reconferiu na base de 30/12 (IPCA+ 2045 7,22%, 2050 7,16%) e no Focus de 24/12. Risco específico saiu do Ke | 30 §1, 31 §1 |
| BBAS3 não vira COMPRAR; mesmo método do BBDC3 | **Adotado** por 02 e 03, com contas independentes que caem na mesma faixa (teto R$ 12 a 15) | 30 §4, 32 §6 |
| Janelas de 7 e 10 anos lado a lado | **Adotado** (10 anos como base, 7 como sensibilidade) | 30 §5 |
| Curva `g` monotônica, piso 0,10, sem prêmio; `KLBN4` não recebe `g` = 1 | **Adotado**, com teste de 301 preços × 12 ações, 0 violações | 33 §1 |
| FII: líquida × bruta declarada, HGLG11 neutro, sem bônus > 1, Gordon como referência, Papel sem limiar 0,85, neutro sem composição, LVBI11 fora | **Adotado** (com os problemas da §4) | 31 |
| Simulação combinada em R$ 900, 5.000 e 50.000, por faixa de risco | **Adotado** | 33 §3 |
| Perfil de teto classificado pelo 02 | **Adotado** em 32 §8.6; divergências pequenas na §7 | 32 |
| SAPR4 continua pagadora, DPA em revisão | **Adotado** | 30 §4, 32 §7.3 |
| Corrigir `CLAUDE.md` × motor (Nota Final × `qualidade³ × fRisco`) | **Repetido** pelo 33 como ação do CEO; **ainda aberto** | 33 §7 |

**Onde eu errei (corrijo aqui):**
1. **NTN-B líquida real.** Eu escrevi 7,2% × 0,85 = 6,1%. O 04 mostrou que a conta certa é pelo retorno **nominal** (11,49% × 0,85 = 9,77%; real = 1,0977 ÷ 1,04 − 1 = **5,55%**), porque o IR incide também sobre a inflação. **O 04 está certo e eu estava errado**; a diferença bruto × líquido é 1,65 p.p., não 1,1. Isso reforça (não enfraquece) o meu ponto de que a escolha decide o balde de 7 dos 12 fundos.
2. **"Lucro antes do imposto de −R$ 832 mi" no 3T26 do BBAS3.** Veio do cadastro (fonte não oficial). O 02 leu a DRE da CVM: o lucro antes do imposto do 3T26 é **−R$ 2,149 bi**. A realidade era pior do que eu disse.
3. **Value trap.** Eu previ que Ke maior + `g` levaria o dinheiro para BBDC3, PETR4, SAPR4 e BBAS3. Com o `g` no piso em quase todas, o peso fica com o `consenso` e o núcleo não perde fluxo (74,5% → 74,6%). **Medo não confirmado.** A contrapartida está no §2.

---

## 2. Ataque simétrico: o novo método é pessimista demais?

Meu papel é atacar premissa otimista, mas a regra vale nos dois sentidos. Fatos dos pareceres (30 §3, §6):

- **13 de 15 ações estão acima do valor base** do 03 (abaixo: BBDC3, e SAPR4 com dado em revisão). Exemplos: ABEV3 valor R$ 7,30 × preço R$ 15,03 (P/L implícito 7,2× com lucro estável há anos); FLRY3 R$ 8,91 × 21,69; WEGE3 R$ 12,83 × 47,29 (retorno implícito 7,3% a.a.).
- Só BBDC3 e SAPR4 prometem mais que o Ke. Quatro prometem menos que a NTN-B líquida (ABEV3, FLRY3, WEGE3, BBAS3).
- O Ke v2 vai de 15,0% a 16,5% com g ≤ 4% nominal e inflação de 4%: **crescimento real zero para sempre**, aplicado a empresas com pricing power. O 30 reconhece (§1) e mantém.
- O resultado: as sensibilidades (prêmio 3 a 5 p.p., janela) **não mudam nenhum veredito** (30 §5), porque tudo está longe do teto. **A conversa sobre o prêmio, que eu mesmo amplifiquei na primeira rodada, não decide nada.**

Isso não prova que o modelo está errado (o mercado pode estar caro), mas um modelo que diz "quase tudo está caro" **tem de ser testado contra o próprio mercado** antes de ser usado como filtro. Proposta (**CALIBRAR**, LEVAR AO COMITÊ):

1. **Teste de assimetria obrigatório a cada Comitê:** se mais de 80% do universo sai "acima do justo" por dois Comitês seguidos, o Comitê revisa premissas (prêmio, teto de g, janela) **antes** de aceitar o resultado, e registra a decisão (§8). Hoje estamos em 87%.
2. **Mostrar o Ke implícito** que iguala valor e preço por ativo (o 30 já calcula o retorno implícito; falta a coluna "Ke que o mercado embute") e a mediana do universo. Se a mediana ficar perto da NTN-B líquida (9,8%), o mercado está dizendo que o prêmio de ação é ~0: ou é bolha, ou nosso g está baixo. Ambos merecem uma linha escrita.
3. **Dizer no `REGRAS_VIGENTES.md` o que o valuation v2 é:** *"freio de confiança e régua de convicção; não seleciona ação quando a classe inteira está cara; a verba da classe continua decidida pela meta do dono"*. O 33 §4.1 já diz isso com outras palavras; falta a regra.
4. **Usar o retorno implícito (`irr`) como ordenador dentro da zona "acima do justo".** É a única informação contínua disponível quando o `g` satura: BBDC3 16,8%, ITSA4 14,0%, CMIG4 13,3%, VALE3 13,0%, PSSA3 12,4% … WEGE3 7,3% (30 §6). O Prumo recusa ligar o `irr` ao peso ("contaria duas vezes"), mas **enquanto o `g` está no piso ele não carrega informação**, então não há dupla contagem: trocar o `g` da zona acima do justo por uma função do `irr` (monótona, com o mesmo piso 0,10) **substitui**, não soma. A curva "pj" que o Prumo recomenda (33 §4.1) é um passo nessa direção (abre gradiente entre 1,2× e 2× o justo) e **eu a prefiro à "x"**. Ressalva: o `irr` depende do DCF; para PETR4 (janela) e SAPR4 (dado em revisão) deve ficar neutro. **LEVAR AO COMITÊ.**

---

## 3. Ações (30 e 32): proposta por proposta

| # | Proposta | Veredito | Porque / condição |
|---|---|---|---|
| A1 | Folha macro única + Ke = Rf + 4,0 p.p. + setor + alavancagem por regra | **ACEITAR** | Conferi a aritmética do Ke dos 15 ativos (ex.: KLBN4 = 11,49 + 4,0 + 0,5 + 0,5 = 16,49 ✓; ALUP4 = 11,49 + 4,0 − 0,3 + 0,5 = 15,69 ✓; PSSA3 = 15,49 ✓). Ressalva: uma "regra por classe" com um só membro (consumo = ABEV3; saneamento = SAPR4; holding = ITSA4) é ajuste por ativo disfarçado. **CALIBRAR:** dizer isso no texto e justificar cada um com fonte (beta setorial, ou retirar) |
| A2 | Faixa do Ke 13,5%–18% | **DECISÃO DO DONO** | É o "limite rígido" do CLAUDE.md; derruba 9 tetos de uma vez |
| A3 | Prêmio 4,0 p.p. | **ACEITAR** | Meio da faixa de 3–5 citada; mostrado em 3 e 5 (30 §5). Fica registrado como julgamento |
| A4 | Lucro residual para bancos e seguradoras; ROE terminal = Ke + spread do moat **sem exceção para o BBSE3** | **ACEITAR** | Tirou a exceção que eu apontei. Spread (10/5/2 p.p.) segue sendo critério do 02; pedir a confirmação do moat |
| A5 | Commodities com ROE mediano de 10 anos × VPA atual | **CALIBRAR** | (a) **KLBN4:** o LPA base do 03 (R$ 0,32) fica **acima do cenário "bom" do 02** (R$ 0,26 = média 2024–25); a base não pode superar o bom. Rodar com 0,17 / 0,26 / 0,32 e mostrar as três faixas; (b) **PETR4:** o teto vai de R$ 21,33 (10 anos) a R$ 49,90 (7 anos), ou seja, **2,3× conforme a janela**; o teto deve aparecer como faixa, nunca como ponto, e o `g` do motor fica neutro; (c) VALE3: LPA do cadastro 5,08 é mediana de 10 anos reportada (02), não um 12m: deixar claro que o 03 usa ROE × VPA |
| A6 | Teto por perfil (pagadora/crescimento/cíclica), classificado pelo 02 | **ACEITAR** | Pendente só CMIG4 ("pagadora com FCL negativo", 02 deixa "a classificar") e BBAS3 (ver A8) |
| A7 | "Valuation inconsistente / em revisão" sem bloqueio | **ACEITAR** o rótulo; **CALIBRAR** a definição única (§5) | |
| A8 | BBAS3: teto R$ 12,02 (03) e R$ 13,25–15,14 (02), AGUARDAR, confiança 30–40 | **ACEITAR** o veredito e o método; **CALIBRAR** o cenário ruim (abaixo) | |
| A9 | SAPR4: EM REVISÃO, teto R$ 6,51 "em estudo" | **CALIBRAR** | O 03 mostra teto R$ 6,51 e 1,01× **porque usa LPA 1,21 (ajustado)**, que o 02 diz **não reconciliar** (ajustado R$ 1,35 bi × contábil R$ 151 mi em 9M26; ritmo limpo LPA ≈ 0,86). Cálculo do 06, lucro residual de um estágio com ROE = 0,86 ÷ 8,21 = 10,5%, Ke 15,2%, g 3%: valor ≈ R$ 5,0, teto (margem 20%) ≈ R$ 4,0, **preço 1,6× acima**. Não publicar R$ 6,51 ao lado de "1,01×" no apanhado do dono: mostrar **R$ 4 a R$ 6,5** e dizer que depende de qual LPA é o certo |
| A10 | ITSA4: teto R$ 9,16 (03), faixa R$ 9–13 (02), COMPRAR qualitativo do 02 | **CALIBRAR** | Três números e uma recomendação que não conversam: 02 diz COMPRAR até R$ 13,10 (soma das partes, com preço do ITUB4 **sem data**); 03 diz 1,41× acima do teto. ITSA4 é a maior compra do motor (R$ 3,9 mil em R$ 50 mil). Fechar o preço datado do ITUB4 e a participação **antes** de qualquer leitura de "COMPRAR" |
| A11 | WEGE3 horizonte 15 e 20 anos não muda o valor (R$ 12,81 → 13,31) | **ACEITAR** | Derruba a minha hipótese do fade; o defeito é o g ≤ 4% e o Ke, não o horizonte |
| A12 | Custo de oportunidade (30 §6) vs Tesouro IPCA+ e prefixado | **ACEITAR** | Dá a comparação que a regra 7 pede; ETFs/Bitcoin "sem dado": correto |
| A13 | BBDC3 COMPRAR → MANTER | **ACEITAR** | Coerente com o Ke; o 02 também aponta LPA pré-aumento × VPA pós-aumento (R$ 2,46 × 17,76 → LPA pro forma 2,34): **resolver antes de qualquer Bazin/P-L do BBDC3** |

### 3.1 BBAS3: o cenário "ruim" ainda não é o ruim
As duas contas (02 e 03) chegam à mesma faixa de teto (R$ 12 a 15) e o veredito AGUARDAR é o certo. Mas o **cenário ruim de ambas está ancorado no lucro líquido, que é 93% crédito de imposto** (02 §6.2: lucro antes do imposto 2024 R$ 27,7 bi · 2025 R$ 5,6 bi · 9M26 **R$ 0,58 bi**; crédito de imposto R$ 1,5 · 11,2 · 7,6 bi). O ruim do 02 (guidance piso R$ 9 bi, ROE 4,8%) e o do 03 (ROE 7,2% perpétuo) **já contam esse crédito como se fosse lucro recorrente**. Cálculo do 06: pelo lucro antes do imposto de 9M26 anualizado (R$ 0,77 bi) menos 25% de imposto, o ROE é ≈ **0,3%**; pelo de 2025 (R$ 5,6 bi) ≈ **2,3%**. Em ambos, o modelo de lucro residual dá valor **abaixo do valor contábil e perto de zero no residual**: não é um número de preço, é um sinal de que a tese depende de o ativo fiscal diferido ser realizável (hipótese do 02, **não confirmada na nota explicativa**).

**CALIBRAR:** acrescentar um quarto cenário **"estresse fiscal"** (lucro antes do imposto recente, sem crédito), sem efeito em veredito (AGUARDAR já vale), para o dono ver a faixa inteira. Ler a nota explicativa do ITR (ativo fiscal diferido, expectativa de realização) é **pendência #1** do especialista de bancos. Também: a regra "base = pior ROE pré-crise (2020, 9,5%)" assume recuperação **imediata** (estágio único); o 03 usa rampa de 5 anos com crescimento do PL limitado pelo capital (R$ 16,03 contra R$ 17,66 do 02). Prefiro a rampa.

### 3.2 Especialistas de setor não foram consultados
02, 03 e 04 declaram **não ter consultado os especialistas por setor** (`maestri ask` falhou para o 03; 04 usou memórias). O plano e a lei da casa (26 especialistas, cada um no seu papel) dizem que a análise das ações e FIIs sai **com** os especialistas. Onde o método depende deles (elétricas sem concessão/RAP/capex; holding sem soma das partes; bancos sem nota explicativa), o próprio 03 cortou a confiança. **Condição para o Comitê:** cada linha de setor de `30 §2` validada pelo especialista correspondente (ou dita "sem validação do setor").

---

## 4. FIIs (31)

| # | Proposta | Veredito | Porque / condição |
|---|---|---|---|
| F1 | Régua: retorno real implícito (isento) contra a NTN-B real **líquida** (5,55%) | **ACEITAR** a decisão, com 3 ressalvas | (i) **PF × PJ:** a isenção de rendimento de FII é de pessoa física. O módulo de IR do repositório é IRPF, mas a marca é "Holding"; registrar por escrito que a régua vale **enquanto a carteira for da pessoa física**. (ii) **Ganho de capital:** o retorno implícito soma `g` (valorização da cota), que paga 20% na venda; só o rendimento é isento. Estimativa do 06: reduz o spread em 0,2 a 0,5 p.p.; cabe numa linha de nota ou no `g`. (iii) Reconferir a isenção na edição 2027 do IRPF (Leao/Fisco), como o 31 já diz |
| F2 | Fator linear de 1,00 (spread ≥ +2,0) a 0,30 (≤ −1,0), teto 1,00, sem bônus | **ACEITAR** | Atende exatamente o que pedi (só de cima para baixo; desconto é do `opMult`) |
| F3 | `g` = IPCA × fatia efetiva − 1,0 p.p. **com fatia confirmada só em 3 de 12** (HGLG11, HGRE11, RBVA11); os outros 9 com g = 1,5% fixo | **CALIBRAR** | O 31 mesmo diz que "a régua é mais sensível à hipótese de g do que ao preço para nove fundos". Então, para esses nove, o fator deveria sair **indicativo** (rótulo "g não confirmado") e não mover mais de ~2/3 do passo; hoje KNRI11 (0,30), HGRU11 (0,44) e HGBS11 (0,55) têm o aporte cortado por um `g` de julgamento. Pedir a fatia IPCA ao gerencial é tarefa dos especialistas de FII **antes** de o fator pesar |
| F4 | Regra do recorrente estimado | **CALIBRAR (inconsistência)** | HGLG11 (estimado, piso 0,84) ficou neutro. Mas **HGRU11** (estimado ~0,85, confiança baixa) leva 0,44 e corta R$ 477 → R$ 239; **XPML11** (estimativa do piso do guidance) leva 0,87; **RBVA11** (~0,062 após a venda) leva 1,00 e sobe a +3,3 p.p. **Uma regra só:** recorrente não oficial ⇒ fator neutro (1,00) e rótulo "indicativo" |
| F5 | Gordon como "valor de referência" | **CALIBRAR (erro de coerência)** | Ver §4.1 |
| F6 | "Preço de conforto" (spread líquido + 2,0 p.p.), com pessimista/base/otimista | **ACEITAR** | Substitui o teto decorativo; mostra o preço em que o fator é pleno |
| F7 | Sinal de preço × recomendação do especialista (⚠ onde divergem) | **ACEITAR** | "Não acato o sinal de preço contra o risco que o especialista descreveu": é a postura certa (HSLG11, PMLL11, RBVA11 favoráveis pelo preço, AGUARDAR pelo risco) |
| F8 | Papel: só HGCR11, AFHI11, KNSC11 com fator; CDII11, JURO11, IFRI11 neutros; KNCR11 travado | **ACEITAR** | Trava P/VP > 1,00 intocada (confirmo). **CALIBRAR:** o fator do Papel é **fixo de 29/12** e não recalcula com o preço; AFHI11 leva 0,30 com composição de **out/26** (nov não publicado) e cobertura 81%. Rotular "base 29/12" e reprocessar quando sair o gerencial. Também: o peso de CDII11/JURO11/IFRI11 sobe por normalização, não por dado deles (o 31 já diz e recomenda limitar ao peso atual: **ACEITAR** a recomendação) |
| F9 | Custo de oportunidade dos FIIs (CDI hoje 6,8% real; NTN-B 5,6%) | **ACEITAR** | Só RBVA11, HSLG11, PMLL11, JSRE11 passam +1 p.p. sobre o CDI; todos com risco específico |
| F10 | Correção sobre JURO11: `pago` 0 é real (novembro sem distribuição) | **ACEITAR** | O 04 se corrigiu (o consenso já dizia). Para JURO11, cobertura em 12 meses |

### 4.1 O Gordon de referência e a régua não concordam
O 31 §4 afirma: "Gordon (última coluna) fica **acima** do preço em quase todos com esse Ke". A tabela diz o contrário: RBVA11 7,04 × 7,62; HSLG11 74,69 × 78,76; PMLL11 87,08 × 100,24; JSRE11 49,25 × 59,74; BTLG11 82,76 × 98,60; ALZR11 7,93 × 9,85; HGRE11 84,62 × 111,89; XPML11 71,60 × 92,35; HGLG11 115,81 × 149,72; HGBS11 11,90 × 18,00; HGRU11 74,50 × 119,30; KNRI11 87,57 × 158,50. **Os 12 ficam abaixo do preço.** Ao mesmo tempo, nove dos 12 pagam mais que a NTN-B líquida. Os dois resultados vêm do mesmo arquivo e apontam em direções opostas porque:

- o **Gordon** usa Ke = NTN-B **real bruta** 7,2% + prêmio 2,0 p.p. × inflação = **13,6%** (logística), ou seja, trata o FII como se pagasse IR;
- a **régua** compara o FII (isento) com a NTN-B **líquida** (9,77% nominal).

Com a mesma premissa de isenção nos dois lados, o Ke de um FII isento de logística é ≈ 9,77% + 2,0 p.p. = **11,8%**. Cálculo do 06 para o HGLG11 (rec 1,04 estimado, g 2,5%): 12,48 × 1,025 ÷ (0,1177 − 0,025) ≈ **R$ 138**, contra R$ 115,81 do 31 e R$ 137,21 do "preço de conforto" base. Os dois métodos passam a concordar. **CALIBRAR:** ou o Gordon de referência sai da tela, ou usa o Ke coerente com a régua (e isso é um "Ke de FII abaixo de 13% pela isenção", que o 04 havia levado ao dono; agora ele decide **uma vez só**, valendo para o Gordon e para a régua). Manter o Gordon com Ke bruto, ao lado de uma régua líquida, **mostra ao dono duas verdades opostas**.

---

## 5. Motor v2 (33)

| # | Proposta | Veredito | Porque / condição |
|---|---|---|---|
| M1 | Curva `g`: monotônica, ≤ 1, piso 0,10; `conf` saiu da curva e virou `cf` separado | **ACEITAR** | Confere com o que pedi. O teste de monotonicidade (301 preços × 12 ações × 2 caudas) é o teste certo |
| M2 | Curva "x" (correção mínima) × curva "pj" (cauda por P/J) | **ACEITAR "pj"** | Abre gradiente onde o `g` satura (§2 item 4) |
| M3 | `g` neutro = mediana da classe (não 1,0) para dado em revisão | **ACEITAR** | Atende meu ponto sobre KLBN4 |
| M4 | `cf = 0,5 + 0,5 × min(conf 02, conf 03)/100` | **CALIBRAR** | Mistura uma regra (03) com um julgamento (02) e tem efeito pequeno (0,625 a 0,90; o 33 mede: nenhuma compra muda mais que R$ 138). Se a confiança do dado é o que separa "dado reprovado" de "dado ok", **o efeito não corresponde ao tamanho do problema** (§5.1). Aceitar como está para o pior caso, mas a regra do "em revisão" tem de ser outra |
| M5 | Qualidade pura = (Buffett sem preço + Cerrado sem critérios 16/17)/2, expoente 3 | **ACEITAR** | Mas há **duas definições de "qualidade"** nos pareceres: 02 usa a média dos 5 pilares de Buffett (WEGE3 8,8), o 33 usa Buffett5 + Cerrado15. **CALIBRAR:** uma só definição, a que vai para a tela e a que pesa no motor, senão o dono verá 8,8 na página e o motor pesará outro número |
| M6 | Nível 1 de FII por P/VP ≤ 1,00 **e** spread líquido ≥ +1,0 p.p. | **ACEITAR** | Só rótulo; no modo estrito, o filtro muda o que compra (33 §4.2), já exposto |
| M7 | Hierarquia (dado → risco → retorno → concentração → aporte): "o motor já segue essa ordem" | **CALIBRAR** | O dono pediu (ponto 7) reformar o motor nessa hierarquia. O 33 argumenta que a estrutura atual já é essa e reescrever mudaria a última gota sem ganho medido. **É razoável, mas é uma afirmação que só o Esquadro pode confirmar lendo o código** (35, ausente). Se confirmar, registrar a decisão de **não** reescrever, com o porquê, para o dono |
| M8 | Custo de oportunidade como **rótulo** (R$ em ativos com retorno < NTN-B líquida), não como peso | **CALIBRAR** | É honesto (ETFs, Tesouro e Bitcoin sem retorno esperado com fonte), mas o ponto 7 do dono diz "melhor retorno ajustado ao risco da carteira **inteira**, não o mais barato". O motor hoje só distribui dentro da classe; a alocação **entre** classes é a meta do dono. Dizer isso ao dono em uma frase: "o motor não move dinheiro entre classes; o retorno esperado só ordena dentro da classe" (DECISÃO DO DONO se quiser outra coisa) |
| M9 | Ponto 9, teste histórico | **CALIBRAR (não feito)** | Fez-se comparação transversal (atual × v2 × proporcional simples), não teste histórico. Também **não está escrito "não dá"**. Dizer: (a) a carteira existe desde 02/10/2026 (3 meses): não valida nada; (b) teste longo exige **fundamentos com data de entrega** (ITR/DFP têm data de recebimento na CVM; não confirmei que `fundamentos/<T>.json` a preserva) e cotações do dia (`historico.json` existe); (c) sem isso, o teste sofreria de **viés de antevisão** (usar o lucro de 2025 para decidir em 2022). Se for feito, só com dado da data. Caso contrário, registrar "não dá, porque..." |
| M10 | "Divisão proporcional simples" como linha de base | **ACEITAR** | A comparação é útil: a simples pulveriza mais (HHI 946/568/555) mas manda R$ 3,5 mil (em R$ 50 mil) para ações com dado em revisão e R$ 3,6 mil para risco alto. O 33 é honesto ao dizer que o motor v2 **quase não difere do atual em ações**; a diferença está nos FIIs |
| M11 | Fração de 0,73 cota do HGLG11 vai a leilão; livro de proventos só com a cota inteira (R$ 1,17, não R$ 2,02) | **ACEITAR** | Documento e data (FR 14/12/2026, id 1411895; comunicado 15/12, id 1413691; aviso de rendimento 30/12, id 1424357). Custo atribuído à fração = R$ 97,01 (o custo inteiro do LVBI11, porque **100% da conversão é fração**): confere. Fica "a confirmar" só se a B3 paga o rendimento sobre a fração (crédito de 15/01/2027). O commit `e8c86bc` já aplicou; **ok** |
| M12 | Reconciliação do HHI com o Esquadro (retrato de 01/01 × 29/12) | **ACEITAR** | Explicação plausível e reproduzida |

### 5.1 "Em revisão" precisa de uma definição única
Hoje: **02** = "teto mostrado como faixa, peso do consenso"; **03** = mostra teto numérico "em estudo" (BBAS3 R$ 12,02; SAPR4 R$ 6,51); **33** = teto zero, sem Nível 1, `g` neutro. E o motor **continua a comprar** esses ativos: em R$ 50 mil, SAPR4 R$ 381, KLBN4 R$ 193, BBAS3 R$ 60 (R$ 5 mil: SAPR4 R$ 26).
O plano (ponto 5) diz "dado reprovado = em revisão, **sem teto**". O "sem teto" já existe; o "continua comprando com 37% a menos" é uma decisão que **ninguém tomou**. Proponho (**LEVAR AO COMITÊ**):

> **Em revisão (dado):** (a) a tela mostra **faixa**, nunca um ponto; (b) o motor **não dá Nível 1 nem `opMult`** e usa `g` neutro; (c) o peso é o do `consenso` **× 0,5** e a compra não passa de **uma cota ou de 1/3 do passo**, o que for maior; (d) cada compra leva o aviso "dado em revisão" na tela "Por que entrou"; (e) sai de revisão quando o especialista fecha a pendência com fonte, e isso é registrado (§8).
> Não é bloqueio (Regra Suprema): o dono continua podendo comprar; o sistema só não finge que o dado está bom.

**Se o dono preferir zero:** é **DECISÃO DO DONO** e eu não recomendo (indicador isolado).

---

## 6. Indicadores da página do ativo (34, 34b)

Bom trabalho de engenharia (35 arquivos, 10 testes novos, 550 testes passando, "sem dado" sempre com "procurei em X", bom/ruim **só** com régua escrita da casa). O que atacar:

1. **Já está no ar** (commit `b0a0e9b`, no `origin/main`, `sw` hpp-v104). O plano diz "nada muda no ar antes do Comitê", mas **indicador de mercado não é valuation** e o dono o pediu; aceito que a aba esteja no ar. **O que não aceito é o que ela mostra hoje sem a ressalva do 02.** Lidos dos arquivos `indicadores/<T>.json`: **VALE3** P/L **102,07** e payout **378** (LPA contábil 12m R$ 0,54 por causa do 4T25 de −R$ 23,2 bi); **KLBN4** P/L **250,24**; **SAPR4** P/L 19,42; **PETR4** P/L **3,87** marcado "bom" pela regra P/L < 15, sobre um lucro que o 02 chama de **pico de ciclo**. Tudo isso é conta correta sobre lucro não recorrente. O chip "bom" no P/L 3,9 da PETR4 **conforta quem deveria desconfiar**; o "atenção" do VALE3 P/L 102 não diz **por quê**.
2. **Dois P/L na mesma tela.** O Comitê mostra P/L pelo LPA do cadastro (recorrente; VALE3 ≈ 10,8×) e a aba Indicadores, pelo CVM 12m (102×). O CLAUDE.md exige que "nenhum número do topo/resumo contradiga o Valuation do Comitê". Os rótulos ("do balanço" × "do Comitê") ajudam, mas **falta a frase que liga os dois**: "o lucro contábil do 12m inclui R$ X não recorrente (auditoria do 02, 02/01/2027)". **CALIBRAR:** ligar `indicadores/<T>.json` a um campo `ressalvaDado` (vindo do `32_auditoria_contabil.md`, quando aprovado pelo Comitê) para os ativos **em revisão** e **aprovados com ressalva forte** (VALE3, KLBN4, SAPR4, BBAS3, PETR4, EGIE3, CMIG4), mostrando "lucro 12m contém não recorrente: ver análise" ao lado do chip e **suprimindo o chip bom/ruim** (deixar "sem referência") nesses casos.
3. **DY/payout "sem dado" em 5 ações** (WEGE3, BBAS3, PETR4, SAPR4, KLBN4) por diferença de > 25% entre proventos e Comitê. O 02 **já explicou** WEGE3 (antecipação de dividendos de dez/2025: R$ 0,3993 é correto), PETR4 (R$ 5,11 = ordinário R$ 3,89 + extraordinário R$ 1,2104) e BBAS3 (R$ 0,57 realizado × R$ 0,40 esperado). Regra proposta: a exceção "explicada pelo 02" libera o DY **com a nota**, em vez de esconder; SAPR4 (lacuna real do livro) e KLBN4 (sem evento) ficam "sem dado".
4. **Bancos:** o 02 §8.2 alerta que, em `fundamentos.js`, `lair` é a conta 3.07 (lucro líquido) e `ir` vem 0. **Confirmar por escrito que nenhum indicador de banco do 34 usa esse campo**; o certo é a conta 3.05. O 34 usa contas 3.03/3.04.x para eficiência e custo do crédito: ok, mas é outra confirmação.
5. **VALE3 payout zerado na CVM** (`proventosDeclarados` vazio; erro de extração do `fundamentos.js`, 02 §4): o 34 mostra payout 378 (DPA do livro ÷ LPA contábil) em vez de "sem dado". Corrigir a regra: payout só com LPA recorrente.
6. **EV/EBIT nosso × Comitê** diverge (KLBN4 18,7 × 9,5; VALE3 11,8 × 5,0): o 34 pede conferência ao Esquadro. **Concordo**; até lá, rótulo "nosso, definição diferente do Comitê".
7. **Faixas por setor** ausentes (só as regras da casa): correto, sem fonte não se inventa. Mas a regra P/L < 15 "bom" é da casa e **não é setorial**: pode dar "bom" a cíclica em pico (PETR4 3,87). Regra do 06: para cíclicas (KLBN4, VALE3, PETR4), P/L **não recebe chip** enquanto o LPA não estiver normalizado (a normalização de ciclo já está em `30_acoes_v2.md` §2 e §4).

Itens não revisados em profundidade: a conversa "no estilo release" (37, 38). Só li as seções de conceito: **fonte oficial em cada gráfico e "pegadinha do release" (regra 8 de REGRAS_VIGENTES)** estão previstas; o piloto BBAS3 usa texto do analista e números que devem bater com o 32 (lucro antes do imposto −R$ 2,149 bi). Peço ao Esquadro conferir o piloto contra o 32.

---

## 7. Coerência entre 30, 31, 32, 33 e 34

| # | Contradição ou lacuna | Onde | Decisão do 06 |
|---|---|---|---|
| 1 | Três significados de "em revisão" e o motor ainda compra | 02 × 03 × 33 | Definição única (§5.1) |
| 2 | Gordon dos FIIs acima do preço (texto) × abaixo (tabela); Ke bruto × régua líquida | 31 §1 × §4 | §4.1 |
| 3 | Recorrente estimado: HGLG11 neutro, HGRU11/XPML11/RBVA11 com fator | 31 | F4 |
| 4 | "Qualidade": Buffett5 (02) × Buffett5 + Cerrado15 (33) | 32 × 33 | M5 |
| 5 | KLBN4 LPA base do 03 (0,32) acima do "bom" do 02 (0,26) | 30 × 32 | A5 |
| 6 | SAPR4: teto R$ 6,51 (LPA 1,21) × LPA limpo 0,86 (02) | 30 × 32 | A9 |
| 7 | ITSA4: COMPRAR (02) × 1,41× acima do teto (03) × soma das partes sem preço datado | 30 × 32 | A10 |
| 8 | BBAS3: cenário ruim usa lucro com crédito de imposto | 30, 32 | §3.1 |
| 9 | Confiança do dado: 03 (regra) × 02 (julgamento), `cf` usa o mínimo | 30 × 32 × 33 | M4 |
| 10 | PETR4: 02 55, 03 50, janela decide o teto (R$ 21,33 × R$ 49,90) | 30 × 32 | A5 |
| 11 | CMIG4 perfil: 03 pagadora, 02 "a classificar" | 30 × 32 | Comitê |
| 12 | Indicadores no ar (P/L VALE3 102, PETR4 3,9 "bom") sem a ressalva do 02 | 34 × 32 | §6 |
| 13 | DY "sem dado" onde o 02 já explicou | 34 × 32 | §6.3 |
| 14 | CLAUDE.md: Peso-Alvo por Nota Final × motor `qualidade³ × fRisco`; critério 17 "× 0,80" × margem dinâmica | CLAUDE.md × código | CEO corrige (o 11 e o 33 já provaram) |
| 15 | `REGRAS_VIGENTES.md` diz "em estudo" para Ke, curva, régua, motor: o motor v2 e o `valuation_v2` já existem como arquivos novos na raiz | 33, 30 | Ok (em paralelo), mas **nenhum deles está ligado a `app.js`**: conferido |
| 16 | A nota do 33 "conf 75" de WEGE3 vs 02 "80": mínimo 75 | 33 × 32 | Ok |

---

## 8. Ponto 10: governança

### 8.1 O que já existe
`REGRAS_VIGENTES.md` §1.5 já manda registrar **"quem, fonte, antes → depois, motivo, impacto e próxima revisão"**. Falta **onde** e **quem verifica**. Hoje o registro vive espalhado em `pareceres/`, no `git log` e no campo `fontes` do cadastro (SAPR4 é um exemplo bom, mas é texto livre). O validador (`validar_dados.ps1`) recalcula tudo **com as mesmas premissas**, por isso passou com o DPA de um semestre do SAPR4 e com o `roe5a` do BBAS3 copiado da ITSA4: **valida a conta, não o dado**.

### 8.2 Registro de mudança de premissa (proposta, LEVAR AO COMITÊ)
Arquivo novo, só de acréscimo: `governanca/mudancas.jsonl` (uma linha por mudança), escrito pelo `aplicar_pareceres.ps1` e pelo CEO, **nunca editado** (correção = nova linha). Campos:

```json
{ "id": "2027-01-15-SAPR4-dpa", "quando": "2027-01-15T18:40-03:00",
  "quem": {"propoe": "02", "confere": "Esquadro", "aprova": "Comite-2027-01", "donoSim": "2027-01-16"},
  "alvo": "premissas.json:SAPR4.dpa",
  "antes": 0.0891, "depois": 0.39,
  "fonte": {"doc": "RAD Sanepar, aviso de JCP", "data": "2026-12-17", "pagina": "..."},
  "motivo": "DPA de 12 meses; 0,0891 era so o JCP do 2S26",
  "impacto": {"tetoAntes": 1.49, "tetoDepois": 4.00, "vereditoAntes": "MANTER", "vereditoDepois": "MANTER-OBS", "aporteSimulado50k": [683, 420]},
  "preRegistro": "sha256 do premissas_v2.json antes de simular",
  "proximaRevisao": "2027-04-15 ou gatilho: RTP concluida",
  "status": "aplicada|proposta|rejeitada|revertida" }
```

Regras: (1) **pré-registro obrigatório** (o 04 fez com sha256; o 03 só declarou que fixou antes; padronizar o hash para todos); (2) quem propõe **não** confere (Esquadro/Fisco) e não aprova (Comitê + dono); (3) mudança em **parâmetro** (Ke, prêmio, janela, faixa, curva) exige o "antes × depois" de **todos** os ativos afetados, não só do que motivou; (4) reversão é nova linha com status `revertida`; (5) `metodologiaVersao` gravada em `carteira_dados.json` (ex.: `v1` hoje, `v2-paralelo`, `v2`), para o app mostrar qual método gerou cada teto.

### 8.3 Critérios para sair do paralelo (o dono pediu "reformar o motor")
Só virar `v2` no ar com **todos**: (a) `35_esquadro.md` sem divergência nas contas de 30, 31 e 33; (b) `validar_dados.ps1` atualizado para as fórmulas v2 (teto por perfil, Ke por regra, margem) **e** um passo novo "cadastro × CVM" (o que o 02 fez à mão: LPA/VPA/DPA contra a CVM, tolerância ≤ 10%; hoje 5 ações divergem 19–27%: CMIG4, BBAS3, EGIE3, PSSA3, PETR4) com lista de exceções explicadas; (c) **dois Comitês seguidos** rodando v1 e v2 lado a lado, com o "antes × depois" publicado no relatório; (d) teste de assimetria (§2); (e) pendências de dado (§9) fechadas ou rotuladas; (f) CLAUDE.md, `REGRAS_VIGENTES.md` e a tela atualizados no mesmo commit; (g) o sim do dono por escrito, registrado em `mudancas.jsonl`.

### 8.4 Veto do Advogado do Diabo em risco grave (**LEVAR AO COMITÊ + DECISÃO DO DONO**)
**Declaro conflito de interesse:** estou propondo dar mais poder ao meu próprio card. Peço que o Comitê e o dono pesem isso, e a opção B abaixo é aceitável para mim.

**Situação hoje:** o 06 **só calibra**; o "bicho pegou" (Quarentena) é emitido no consenso do **Comitê mensal (dia 25)**; entre Comitês, a rodada diária (18h30) só gera aviso (`boletim.advogado`, "alerta quando houver veto"). **Lacuna real:** um fato grave no dia 3 (CET1 abaixo do piso, ressalva do auditor, default de CRI) **só bloqueia aporte no dia 25**, e o dono digita o aporte quando quiser. Esse é o caso de um veto intra-mês. O falso alarme do Bradesco de 17/12 (memória do projeto) mostra o risco oposto: **veto sem fonte oficial é ruído**.

| Opção | Desenho | Meu parecer |
|---|---|---|
| **A (recomendada): veto suspensivo por gatilho objetivo** | O 06 (ou o robô diário com o 06) registra **RISCO GRAVE** quando ocorre um gatilho **da lista abaixo, com documento oficial e data**. Efeito: o ativo vai a **Nível 0 provisório** (aporte R$ 0,00) **até o próximo Comitê e no máximo 31 dias**; **nunca gera ordem de venda** (regra da casa: vende-se só por perda de fundamento, decidida pelo Comitê). O CEO **responde por escrito** em 24 h. O Comitê mantém, converte em Quarentena ou revoga; **só o Comitê + dono passam de 31 dias** | Fecha a lacuna sem dar poder de vender |
| B: status quo + aviso | Continua "só calibra"; o aviso vai ao dono (ntfy + app) e ele decide antes de digitar o aporte | Aceitável; depende do dono ler o aviso |
| C: veto pleno do 06 | O 06 bloqueia sem prazo | **Rejeito.** Concentra poder, contraria o "contraponto construtivo" e a Regra Suprema |

**Gatilhos objetivos da opção A** (todos com fonte oficial; nenhum depende de notícia ou opinião; cada um diz o que fecha o veto):
- **Banco:** CET1 abaixo do **mínimo regulatório + colchão** informado pelo banco (ou abaixo de 10,0% no BB); capitalização com recurso do controlador/Tesouro; lucro antes do imposto negativo em **dois trimestres consecutivos**.
- **Qualquer emissor:** parecer de auditoria com **ressalva, abstenção ou opinião adversa**; reapresentação de demonstrações; recuperação judicial/extrajudicial ou pedido de falência; suspensão de negociação; fato relevante de investigação de fraude contábil confirmada pela empresa ou pela CVM.
- **Não financeiras:** dívida líquida/EBITDA acima de 5× **e** cobertura de juros abaixo de 1,5× (dois trimestres).
- **FII de papel:** inadimplência/default de devedor acima de 5% do PL sem garantia executada; cobertura abaixo de 70% por três meses sem reserva; LTV médio acima de 80%; P/VP > 1,00 (**já é trava do dono**, não muda).
- **FII de tijolo:** alavancagem acima de 30% do ativo com vencimento de 12 meses sem caixa; vacância financeira acima de 25% com queda de recorrente de > 30% em dois meses.
- **Fora do veto:** preço, múltiplo, rebaixamento de analista, notícia sem documento, risco de governança "em observação".

**Hoje nenhum ativo dispara gatilho** (BBAS3: CET1 10,80% acima de 10,0%; lucro antes do imposto negativo só no 3T26, não em dois seguidos; SAPR4, KLBN4 e VALE3 são pendências de dado, não gatilho). Consistente com o consenso gravado.

**Por que é do dono:** a Regra Suprema diz que o 06 é "contraponto construtivo (não bloqueia)". Mudar isso muda uma regra que o dono escreveu. O Comitê pode recomendar; só o dono decide.

### 8.5 Outros itens de governança
- **Versão do consenso e do motor** (`metodologiaVersao`), e um **changelog** datado no `REGRAS_VIGENTES.md`.
- **Exceção escrita** para qualquer ajuste por ativo dentro de uma regra de classe (ex.: a "exceção BBSE3 de 20 p.p." que o 03 retirou): entra em `mudancas.jsonl` como `tipo: excecao`, com o Comitê como aprovador.
- **Revisão periódica:** cada parâmetro (prêmio, janela, faixa do Ke, limites do fator FII) tem data de próxima revisão e gatilho (ex.: NTN-B longa varia > 0,5 p.p.).
- **Métrica do 06:** registrar vetos emitidos, mantidos, revogados e falsos alarmes; publicar no relatório mensal. Sem isso, não há como saber se o veto ajuda.

---

## 9. Listas finais

### 9.1 LEVAR AO COMITÊ
1. **Definição única de "em revisão"** e compra reduzida (§5.1).
2. **Curva `g` "pj"** e `g` da zona acima do justo função do retorno implícito (§2 item 4); "valuation v2 = freio de confiança" escrito no REGRAS_VIGENTES.
3. **Teste de assimetria** a cada Comitê e coluna "Ke implícito do mercado" (§2).
4. **FIIs:** um só Ke (isento) para o Gordon de referência **e** a régua (§4.1); "estimado ⇒ neutro" para todos os recorrentes não oficiais (F4); fator indicativo nos 9 fundos sem fatia IPCA (F3); rótulo de data para o fator do Papel (F8).
5. **Perfis pendentes** (CMIG4, BBAS3 como pagadora igual BBDC3) e classificações de um só membro (A1).
6. **ITSA4:** preço datado do ITUB4 e participação antes de ler "COMPRAR" (A10). **SAPR4:** LPA 0,86 × 1,21 em faixa (A9). **KLBN4:** base não acima do "bom" do 02 (A5). **PETR4:** teto como faixa (A5).
7. **BBAS3:** cenário "estresse fiscal"; leitura da nota explicativa do ITR (§3.1).
8. **Indicadores:** `ressalvaDado` do 02 nos ativos com lucro não recorrente e supressão do chip bom/ruim neles (§6).
9. **Registro de mudança, `metodologiaVersao`, critérios para sair do paralelo, validador cadastro × CVM** (§8.2–8.3).
10. **Veto suspensivo** (opção A, §8.4) ou status quo.
11. Especialistas de setor validando as linhas de `30 §2` (§3.2).
12. **Ponto 9:** "não dá" ou teste com dados datados (M9).

### 9.2 DECISÃO DO DONO
1. **Faixa rígida do Ke** 13–15% → ~13,5–18% (9 tetos caem de uma vez) (A2).
2. **Ke de FII isento** (11,8% logística) para o Gordon e a régua, **uma vez só** (§4.1); reconfirmar isenção na edição 2027 (Leao/Fisco).
3. **Margem de 20% dos FIIs** (manter é minha opinião; o Gordon já é só referência).
4. **"Em revisão" = zero aporte** ou compra reduzida (§5.1; recomendo reduzida).
5. **Quando a classe inteira está acima do justo:** normal, estrito ou "moderado" (33 §4.2). Recomendo normal.
6. **O motor não move dinheiro entre classes** (ponto 7/8): confirmar que o retorno esperado só ordena dentro da classe (M8).
7. **Veto do 06** (§8.4): A, B ou C; meu voto é A ou B, sem C.

### 9.3 Corrigir já, sem mexer em regra (CEO e cards)
1. **Texto errado do 31 §4** ("Gordon acima do preço em quase todos": é abaixo nos 12).
2. **Indicadores no ar:** enquanto a `ressalvaDado` não existe, suprimir o chip bom/ruim de P/L e payout em VALE3, KLBN4, PETR4 e mostrar "lucro 12m contém não recorrente" (34/Rigel, trecho pronto para o CEO).
3. **Apanhado do dono (30 §8 e 32 §9):** SAPR4 mostrar "R$ 4 a R$ 6,5" (não R$ 6,51); PETR4 mostrar a faixa de janela; BBAS3 mostrar a faixa R$ 12 a 15 e a palavra "em estudo".
4. **32 → 30:** trocar no 03 §4 "lucro antes do imposto 3,11 · 3,26 · 1,77" por **1,02 · 1,70 · −2,15 bi** (o 02 já corrigiu no §0.3).
5. **CLAUDE.md:** critério 17 = "DCF × (1 − margem dinâmica)" (não × 0,80); Peso-Alvo: dizer qual regra vale (Nota Final × `qualidade³ × fRisco`).
6. **`roe5a` do BBAS3 (0,183)** é o da ITSA4; pela CVM é 14,0% (02). Corrigir na fonte quando o Comitê aprovar.
7. **BBDC3:** LPA (ações antes do aumento) × VPA (depois) antes de qualquer P/L ou Bazin.
8. **`fundamentos.js`:** `lair` de bancos (3.07) e `ir` = 0; `proventosDeclarados` zerado na VALE3; LPA histórico sem ajuste de bonificação. Bloquear o uso desses campos em indicadores até corrigir.
9. **JURO11:** cobertura em 12 meses (o mês de novembro, sem distribuição por política do fundo, não mede).
10. **LVBI11:** sair do radar depois do leilão; até lá, fora de todas as estatísticas.
11. **HGLG11:** P/VP 0,90 mistura preço pós-fusão com VP de informe **anterior** à fusão (VP 166,91): **não confirmado**; reprocessar com o VP do informe pós-14/12.

---

## 10. Limites deste parecer (o que NÃO confirmei)

- **Conferência independente (35) ausente.** Conferi só a aritmética que cabe a mim: Ke dos 15 ativos (30), spreads de 3 fundos, fórmulas da curva `g` (lidas, não rodadas), os fatores por ativo contra as tabelas, o P/L/payout dos indicadores no arquivo. **Não rodei** `valuation_v2.js`, `motor_v2.js`, `indicadores.js`, o `validar_dados.ps1` nem a suíte de testes.
- **Fontes primárias não reabertas:** NTN-B de 28/12 e 30/12, Focus de 24/12, DRE/ITR da CVM do BBAS3, Fato Relevante do HGLG11, RAD da Sanepar. Usei o que 02, 03, 04 e o Prumo citam com documento e data; onde eles próprios dizem "não confirmado", repito.
- **Contas do 06** (SAPR4 R$ 4,0, BBAS3 ROE 0,3–2,3%, Gordon HGLG11 ≈ R$ 138, spread líquido/bruto) são **aproximações de um estágio** em cima de números dos pareceres; servem para ordem de grandeza e para apontar a contradição, não para substituir o DCF do 03.
- **Conversa no estilo release (37, 38):** li o desenho e o piloto só em parte; não revisei os JSON de piloto número a número.
- **Não consultei os especialistas de setor** (este é um card 06 isolado), como os colegas também não o fizeram.
- **Isenção de IR do FII e a distinção PF × PJ:** tratadas como vigentes porque o repositório as usa; reconferir.

```json
{
  "revisao_final_06": {
    "data": "2027-01-02", "nao_aplicar": true,
    "placar": { "aceitar": 17, "calibrar": 19, "rejeitar": 5, "decisaoDoDono": 7 },
    "principais": [
      "metodo v2 pessimista: 13 de 15 acoes acima do justo; g satura no piso; v2 e freio de confianca, nao seletor",
      "indicadores no ar mostram P/L 102 (VALE3), 250 (KLBN4) e 3,9 bom (PETR4) sem ressalva do 02",
      "Gordon de referencia dos FIIs fica abaixo do preco nos 12 (texto do 31 diz acima); Ke bruto x regua liquida",
      "recorrente estimado: HGLG11 neutro mas HGRU11/XPML11/RBVA11 com fator",
      "em revisao tem tres significados e o motor ainda compra ativo com dado reprovado",
      "ponto 9 nao feito nem declarado nao da; ponto 7/8 so como rotulo"
    ],
    "veto06": { "recomendacao": "A: suspensivo por gatilho objetivo, ate 31 dias, nunca venda", "alternativa": "B: status quo com aviso", "rejeito": "C: veto pleno", "conflitoDeInteresseDeclarado": true, "hojeDisparam": [] },
    "governanca": { "registro": "governanca/mudancas.jsonl (append-only)", "campos": ["quem","fonte","antes","depois","motivo","impacto","preRegistro","proximaRevisao","status"], "saidaDoParalelo": ["35_esquadro sem divergencia","validador v2 + cadastro x CVM","2 Comites em paralelo","teste de assimetria","pendencias de dado fechadas","CLAUDE.md e REGRAS_VIGENTES no mesmo commit","sim do dono registrado"] },
    "corrigirJa": ["texto do 31 sobre Gordon","chip bom/ruim de P/L e payout em VALE3/KLBN4/PETR4","apanhado: SAPR4 faixa 4 a 6,5; PETR4 faixa de janela","03 §4: LAIR trimestral do BBAS3","CLAUDE.md criterio 17 e peso-alvo","roe5a BBAS3","BBDC3 LPA x VPA","fundamentos.js lair/ir/proventosDeclarados","JURO11 cobertura 12m","LVBI11","HGLG11 P/VP com VP pos-fusao"],
    "dependeDe": ["35_esquadro.md", "nota explicativa do ITR do BBAS3 (ativo fiscal diferido)", "preco datado do ITUB4", "fatia IPCA de 9 tijolos", "composicao CDII11/JURO11/IFRI11"]
  }
}
```

## FIM DO PARECER
