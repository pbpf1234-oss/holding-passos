# 30b — Lista curta, correções, memória de cálculo e testes (card 03, Mesa Ações Valuation & Quant)

Data: 02/01/2027. Resposta ao complemento do dono (`22_complemento_dono.md`). **Só proposta e simulação: nada foi alterado em `premissas.json`, `valuation.ps1`, `motor_aporte.js`, `carteira_dados.json`, `app.js`, `styles.css`, `sw.js`. Nada vai ao ar sem o Comitê e o sim do dono.** Arquivos novos em paralelo: `valuation_v2_motor.js`, `valuation_v2.js` (agora só o "driver"), `projecoes_v2.json`, `testes/valuation_v2.test.js`, `saida/memoria_calculo_v2.json`.

## 1. Lista curta: o que JÁ fazia, o que FALTAVA, o que estava ERRADO

| Item do dono | Já fazia | Faltava (feito agora) | Estava errado (corrigido) |
|---|---|---|---|
| 1. Crescimento sustentável | g ligado ao reinvestimento (FCFE = lucro × (1 − g/ROE)); g ≤ ROE; g ≤ 4% | g = ROE × (1 − payout) como **referência de validação** (`gSustentavel`, aviso `gSustAlerta`; não é regra) | — |
| 2. Projeções individuais | Só a projeção automática (platô + convergência) | Arquivo `projecoes_v2.json`: por ativo e por ano, `g`, `roe`, `reinvestimento`, `fcfe`; campo ausente = automático; sem arquivo = tudo automático. Veio com **uma** proposta (BBAS3), marcada "não aprovada" | — |
| 3. Auditoria da perpetuidade | g ≤ 4%, Ke ≥ 13,5%, taxa real→nominal pela folha macro (NTN-B 7,2% é real) | 7 verificações em `auditar()`: Ke−g ≥ 2 p.p.; g ≤ teto; g ≤ IPCA longo e não muito abaixo; ROE terminal > g; ROE terminal < Ke (crescer destrói valor); valor terminal > 85% do valor. Identidade contábil testada: fluxo disponível descontado = PL + lucro residual descontado. Todas as taxas e multiplicadores agora ficam em `PARAMETROS` (nenhuma taxa escondida; teste [V2-09]) | (a) **Cenários fora de ordem**: quando o ROE terminal < Ke, cortar g no pessimista **aumentava** o valor (BBAS3, PETR4). Agora nesse caso o cenário adverso não mexe no g e a faixa sai sempre em ordem (teste [V2-06]). (b) BBDC3: o pessimista não cortava o lucro de banco, o teto caía abaixo dele (teste [V2-08]) |
| 4. Memória de cálculo | Só valores finais | Tabela por ano (lucro, g, ROE, reinvestimento, fluxo, taxa, fator, VP), valor terminal, VP da perpetuidade, preço justo, margem, teto, faixa, confiança, g sustentável e auditoria, para os 15 (seção 4). Soma dos VPs = preço justo (teste [V2-03]) | — |

Observação de método: o motor antigo tinha dois caminhos (FCFE para não financeiras e lucro residual para bancos). Agora há **um só** (`valuation_v2_motor.js`, "livro": PL por ação cresce a g, lucro = ROE × PL, reinvestimento = variação do PL). Os dois caminhos dão o mesmo número por identidade, então a memória serve aos dois tipos.

## 2. Correção do meu §4 de `30_acoes_v2.md` (achado do card 02, **confirmado**)

Conferi direto na CVM (ITR 2026, DRE consolidada do BBAS3, R$ mil): 

| Período | 3.05 antes do imposto | 3.06 imposto | 3.07 lucro líquido | 3.11.01 controladores |
|---|---|---|---|---|
| 1T26 | 1.022.827 | +2.083.450 | 3.106.277 | 2.397.165 |
| 2T26 | 1.702.300 | +1.554.384 | 3.256.684 | 2.397.643 |
| 3T26 | −2.148.665 | +3.919.453 | 1.770.788 | 981.680 |
| 9M26 | 576.462 | +7.557.287 | 8.133.749 | 5.776.488 |

O que eu rotulei "lucro antes do imposto 3,11 · 3,26 · 1,77 (R$ bi)" eram a **conta 3.07 (lucro líquido)**. O correto é **1,02 · 1,70 · −2,15 (9M: 0,58)**, e o imposto é **crédito** de R$ 7,56 bi no 9M, ou seja, 93% do lucro líquido do 9M26 vem de crédito fiscal. O campo `lair` de `fundamentos/BBAS3.json` cita "conta 3.07" (teste [V2-14]): **não pode alimentar "lucro antes do imposto" de banco**; a conta certa é 3.05. O "−R$ 832 mi" do 06 continua **não conciliado** (pode ser outro corte); não uso. Consequência no v2: a confiança do BBAS3 caiu para **30** (−20 pontos por "lucro contábil sustentado por crédito de imposto"), igual à do 02.

Também aceito do 02: VPA do BBAS3 = **R$ 32,61** da CVM (PL R$ 186,15 bi ÷ 5,709 bi de ações), não o 31,63 do cadastro. O v2 agora usa 32,61 (o cadastro do `premissas.json` não foi tocado: é **LEVAR AO COMITÊ** corrigir).

## 3. Conciliação dos três casos

### 3.1 BBAS3 — quem está certo, eu (R$ 12,02) ou o 02 (R$ 13–15)?

Reproduzi o 02 e andei uma variável por vez (VPA 32,61, g 3%, margem 25%):

| Passo | Justo por ação | Teto (−25%) |
|---|---|---|
| 1. Conta do 02 como escrita (ROE 9,5% fixo para sempre, Ke 15%) | R$ 17,66 | **R$ 13,25** |
| 2. Mesma conta com Ke 13,5% (outro extremo do 02) | R$ 21,07 | R$ 15,80 (o 02 escreve 15,14: desconta de modo um pouco diferente; diferença não reconciliada, R$ 0,66) |
| 3. Trocar Ke 15% pelo Ke v2 (15,79%) | R$ 17,30 | R$ 12,98 |
| 4. Trocar ROE fixo 9,5% pela rampa 5,9% → 10,4% em 5 anos | R$ 17,27 | R$ 12,95 |
| Meu antigo 12,02 | — | era rampa de ROE 5,9% → 10,4% **com VPA 31,63 e PL crescendo 3,5%**, e margem 25% sobre base de R$ 16,03 |

Conclusão: **os dois métodos chegam à mesma faixa (R$ 12,9 a 13,3) quando usam os mesmos insumos**. A diferença de R$ 12,02 para R$ 13,25 vinha de três coisas pequenas minhas: VPA errado (31,63 no lugar de 32,61), g do PL 3,5% (o cadastro diz 3%) e Ke 15,75% (o do 02 é 15%). O que o 02 acerta e eu não tinha: **o ROE sustentável nasce do pior ano pré-crise (2020), não da média de 5 anos nem do ROE de hoje**. **Quem está mais certo: o 02 no critério e eu na presença da rampa.** O v2 agora fica em **justo R$ 17,27, teto R$ 12,95** (faixa pessimista R$ 12,44, otimista R$ 20,65; cotação R$ 14,92 = 1,15 × o teto). **Lucro sustentável em R$: ROE 10,4% × PL 186 bi = R$ 19,3 bi** (o 02 fala em R$ 17,7 bi com ROE 9,5%: a diferença é só o ROE adotado). **Confiança 30/100**, porque o lucro de hoje depende de crédito de imposto, CET1 está em 10,80% e a inadimplência do agro segue subindo (02, §6). **Não subi o teto por o dono achar baixo** (o dono achou baixo o R$ 4,26; o valor novo sai da fonte e do pior ano pré-crise, e está ainda 13% abaixo da cotação). O ROE sustentável vem de `projecoes_v2.json` (proposta **não aprovada** do card 03: ROE 2019–25 na CVM; ponto médio entre o pior ano, 7,2%, e a média, 13,5%).

Sensibilidade (mesmo Ke v2 e g 3%): ROE fixo 7,2% → R$ 11,26; 10,4% → R$ 19,59; 14% → R$ 29,12. A cotação de R$ 14,92 só se justifica se o ROE sustentável for de pelo menos 8,6% (preço = justo) e o preço só cabe no teto com margem de 25% se for 10,5%; o ROE de hoje é 5,9%. Quanto o banco entregou em 2019–25 está em `fundamentos/BBAS3.json`.

### 3.2 BBDC3 — teto R$ 12,09 contra a faixa R$ 10,68 · 15,11 · 18,21

Sim, o teto fica **dentro** da faixa: entre o pessimista e o base. O teto é o valor **base** menos a margem de 20% (15,11 × 0,80 = 12,09), e não o cenário pessimista. Nos números antigos (teto 11,26 abaixo do pessimista 13,59) o pessimista só cortava o lucro em 3% para banco, por um defeito: corrigido, o pessimista agora corta o ROE em 15% e usa Ke + 1 p.p. (teste [V2-08]). O Bazin (R$ 24,15) é referência e não manda, porque o mínimo dos dois é o fluxo (R$ 12,09). Cotação R$ 12,90 = 1,07 × o teto. **Veredito v2: MANTER (antes COMPRAR)**: o preço passou o teto em 7%. Confiança 75.

### 3.3 PETR4 — faixa antes "fora de ordem" (pess 47,01 > base 28,44 < otim 32,23)

O erro era meu: o pessimista antigo usava o lucro de hoje (ROE 20%, alto) e só o otimista normalizava. Agora: **base = ROE mediano de 10 anos (11,8%)**; **pessimista = ROE do 1º quartil (4,1%) com Ke + 1**; **otimista = ROE do 3º quartil (27,3%) limitado a +30% sobre a base**; e o **lucro de hoje (ROE 20%) aparece à parte, como informação**, valendo R$ 50,69 por ação (`semNormalizar`), acima da cotação de R$ 42,11. Faixa nova: **R$ 12,48 · 28,50 · 37,84** (em ordem, teste [V2-06]). Teto **R$ 19,95** (margem 30%: 25% de cíclica + 5 de dispersão) **mais baixo que o Bazin** (R$ 39,96; payout mediano 69%). A cotação está 2,1× o teto; o mercado está pagando mais que o ciclo médio: só se justifica se o petróleo ficar alto por vários anos, e essa é uma hipótese, não um fato. Janela de 7 anos é sensibilidade, não base. Confiança 55.

## 4. Memória de cálculo dos 15 (recolhível no app; em cada uma, frase simples no topo)

Premissas: Rf nominal 11,49% = (1 + 7,2% real NTN-B, Tesouro Transparente 28/12/2026) × (1 + 4,0% IPCA longo, Focus 18/12/2026) − 1; prêmio 4,0 p.p. (julgamento; sensibilidade 3 e 5 em `30_acoes_v2.md` §5); ajustes de setor e alavancagem na linha de cada ativo. Conferir a soma: VP dos 10 anos + VP do valor terminal = preço justo.

### BBAS3

**Em uma frase:** Se o banco voltar devagar a render cerca de 10% sobre o patrimônio (hoje rende 5,9%), cada ação vale perto de R$ 17; com margem de 25% o teto é R$ 12,95, abaixo da cotação (R$ 14,92). Confiança 30/100.

<details><summary>Memória de cálculo de BBAS3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,79% = Rf 11,49% + prêmio 4,0% + setor 0,3% + alavancagem 0,00%; PL por ação inicial R$ 32,61; método projeção individual do Comitê (proposta).

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 2,29 | 3,0% | 6,8% | 0,98 | 1,31 | 15,79% | 0,8636 | 1,13 |
| 2 | 2,66 | 3,0% | 7,7% | 1,01 | 1,66 | 15,79% | 0,7459 | 1,23 |
| 3 | 3,06 | 3,0% | 8,6% | 1,04 | 2,02 | 15,79% | 0,6442 | 1,30 |
| 4 | 3,48 | 3,0% | 9,5% | 1,07 | 2,41 | 15,79% | 0,5563 | 1,34 |
| 5 | 3,92 | 3,0% | 10,4% | 1,10 | 2,82 | 15,79% | 0,4805 | 1,35 |
| 6 | 4,04 | 3,0% | 10,4% | 1,13 | 2,90 | 15,79% | 0,4150 | 1,20 |
| 7 | 4,16 | 3,0% | 10,4% | 1,17 | 2,99 | 15,79% | 0,3584 | 1,07 |
| 8 | 4,28 | 3,0% | 10,4% | 1,20 | 3,08 | 15,79% | 0,3095 | 0,95 |
| 9 | 4,41 | 3,0% | 10,4% | 1,24 | 3,17 | 15,79% | 0,2673 | 0,85 |
| 10 | 4,54 | 3,0% | 10,4% | 1,28 | 3,27 | 15,79% | 0,2309 | 0,75 |

- **Perpetuidade (ano 11):** lucro 4,68 − reinvestimento 1,31 (g 3,0% ÷ ROE 10,4% = 28,9% do lucro) = fluxo 3,37; valor terminal = fluxo ÷ (Ke − g) = **R$ 26,32**; VP do valor terminal (× 0,2309) = **R$ 6,08** (35% do valor).
- **Soma dos VPs dos 10 anos:** R$ 11,19 + VP terminal R$ 6,08 = **preço justo R$ 17,27** (conferido pelo lucro residual: R$ 17,27).
- **Margem de segurança** 25% → preço máximo pelo fluxo de caixa R$ 12,95; **preço-teto final R$ 12,95** (só o fluxo de caixa; Bazin só referência); cotação R$ 14,92 (1,15× o teto).
- **Faixa:** pessimista R$ 12,44 · base R$ 17,27 · otimista R$ 20,65. **Confiança do dado:** 30/100.
- **g sustentável** (ROE × (1 − payout), só referência): 5,1% contra g usado 3,0%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### BBDC3

**Em uma frase:** Com ROE de 13,5% e retorno exigido de 15,8%, o valor é R$ 15,11; o teto com 20% de margem (R$ 12,09) fica 7% abaixo da cotação e acima do cenário pessimista (R$ 10,68).

<details><summary>Memória de cálculo de BBDC3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,79% = Rf 11,49% + prêmio 4,0% + setor 0,3% + alavancagem 0,00%; PL por ação inicial R$ 17,76; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 2,54 | 6,0% | 13,5% | 1,07 | 1,48 | 15,79% | 0,8636 | 1,27 |
| 2 | 2,69 | 6,0% | 13,5% | 1,13 | 1,56 | 15,79% | 0,7459 | 1,17 |
| 3 | 2,86 | 6,0% | 13,5% | 1,20 | 1,66 | 15,79% | 0,6442 | 1,07 |
| 4 | 3,03 | 6,0% | 13,5% | 1,27 | 1,76 | 15,79% | 0,5563 | 0,98 |
| 5 | 3,21 | 6,0% | 13,5% | 1,35 | 1,86 | 15,79% | 0,4805 | 0,90 |
| 6 | 3,38 | 5,5% | 13,5% | 1,31 | 2,08 | 15,79% | 0,4150 | 0,86 |
| 7 | 3,55 | 5,0% | 13,5% | 1,25 | 2,30 | 15,79% | 0,3584 | 0,82 |
| 8 | 3,71 | 4,5% | 13,5% | 1,18 | 2,53 | 15,79% | 0,3095 | 0,78 |
| 9 | 3,86 | 4,0% | 13,5% | 1,10 | 2,76 | 15,79% | 0,2673 | 0,74 |
| 10 | 4,00 | 3,5% | 13,5% | 1,00 | 3,00 | 15,79% | 0,2309 | 0,69 |

- **Perpetuidade (ano 11):** lucro 4,14 − reinvestimento 1,04 (g 3,5% ÷ ROE 13,5% = 25,9% do lucro) = fluxo 3,10; valor terminal = fluxo ÷ (Ke − g) = **R$ 25,24**; VP do valor terminal (× 0,2309) = **R$ 5,83** (39% do valor).
- **Soma dos VPs dos 10 anos:** R$ 9,28 + VP terminal R$ 5,83 = **preço justo R$ 15,11** (conferido pelo lucro residual: R$ 15,11).
- **Margem de segurança** 20% → preço máximo pelo fluxo de caixa R$ 12,09; **preço-teto final R$ 12,09** (menor entre Bazin e fluxo); cotação R$ 12,90 (1,07× o teto).
- **Faixa:** pessimista R$ 10,68 · base R$ 15,11 · otimista R$ 18,21. **Confiança do dado:** 75/100.
- **g sustentável** (ROE × (1 − payout), só referência): 5,5% contra g usado 3,5%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### PETR4

**Em uma frase:** Pelo lucro médio de 10 anos (ROE 11,8%) a ação vale R$ 28,50; com o lucro de hoje valeria mais (o lucro atual está acima do ciclo). Margem de 30% dá teto de R$ 19,95.

<details><summary>Memória de cálculo de PETR4 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,99% = Rf 11,49% + prêmio 4,0% + setor 0,5% + alavancagem 0,00%; PL por ação inicial R$ 39,16; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 4,62 | 0,0% | 11,8% | 0,00 | 4,62 | 15,99% | 0,8622 | 3,98 |
| 2 | 4,62 | 0,0% | 11,8% | 0,00 | 4,62 | 15,99% | 0,7433 | 3,43 |
| 3 | 4,62 | 0,0% | 11,8% | 0,00 | 4,62 | 15,99% | 0,6409 | 2,96 |
| 4 | 4,62 | 0,0% | 11,8% | 0,00 | 4,62 | 15,99% | 0,5525 | 2,55 |
| 5 | 4,62 | 0,0% | 11,8% | 0,00 | 4,62 | 15,99% | 0,4764 | 2,20 |
| 6 | 4,64 | 0,5% | 11,8% | 0,20 | 4,44 | 15,99% | 0,4107 | 1,83 |
| 7 | 4,69 | 1,0% | 11,8% | 0,39 | 4,29 | 15,99% | 0,3541 | 1,52 |
| 8 | 4,76 | 1,5% | 11,8% | 0,60 | 4,16 | 15,99% | 0,3053 | 1,27 |
| 9 | 4,85 | 2,0% | 11,8% | 0,81 | 4,05 | 15,99% | 0,2632 | 1,06 |
| 10 | 4,97 | 2,5% | 11,8% | 1,03 | 3,94 | 15,99% | 0,2269 | 0,90 |

- **Perpetuidade (ano 11):** lucro 5,10 − reinvestimento 1,05 (g 2,5% ÷ ROE 11,8% = 21,2% do lucro) = fluxo 4,04; valor terminal = fluxo ÷ (Ke − g) = **R$ 29,98**; VP do valor terminal (× 0,2269) = **R$ 6,80** (24% do valor).
- **Soma dos VPs dos 10 anos:** R$ 21,70 + VP terminal R$ 6,80 = **preço justo R$ 28,50** (conferido pelo lucro residual: R$ 28,50).
- **Margem de segurança** 30% → preço máximo pelo fluxo de caixa R$ 19,95; **preço-teto final R$ 19,95** (menor entre Bazin e fluxo); cotação R$ 42,11 (2,11× o teto).
- **Faixa:** pessimista R$ 12,48 · base R$ 28,50 · otimista R$ 37,84. **Confiança do dado:** 55/100.
- **g sustentável** (ROE × (1 − payout), só referência): 3,6% contra g usado 2,5%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### KLBN4

**Em uma frase:** Pelo lucro médio do ciclo (ROE 20,5%) a ação vale R$ 1,99; o teto de R$ 1,15 vem do Bazin com dividendo do ciclo. A cotação (R$ 2,84) está 2,5 vezes acima.

<details><summary>Memória de cálculo de KLBN4 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 16,49% = Rf 11,49% + prêmio 4,0% + setor 0,5% + alavancagem 0,50%; PL por ação inicial R$ 1,58; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 0,33 | 0,5% | 20,5% | 0,01 | 0,32 | 16,49% | 0,8585 | 0,27 |
| 2 | 0,33 | 0,5% | 20,5% | 0,01 | 0,32 | 16,49% | 0,7369 | 0,24 |
| 3 | 0,33 | 0,5% | 20,5% | 0,01 | 0,32 | 16,49% | 0,6326 | 0,20 |
| 4 | 0,33 | 0,5% | 20,5% | 0,01 | 0,32 | 16,49% | 0,5431 | 0,18 |
| 5 | 0,33 | 0,5% | 20,5% | 0,01 | 0,32 | 16,49% | 0,4662 | 0,15 |
| 6 | 0,33 | 0,5% | 20,5% | 0,01 | 0,33 | 16,49% | 0,4002 | 0,13 |
| 7 | 0,34 | 0,5% | 20,5% | 0,01 | 0,33 | 16,49% | 0,3436 | 0,11 |
| 8 | 0,34 | 0,5% | 20,5% | 0,01 | 0,33 | 16,49% | 0,2950 | 0,10 |
| 9 | 0,34 | 0,5% | 20,5% | 0,01 | 0,33 | 16,49% | 0,2532 | 0,08 |
| 10 | 0,34 | 0,5% | 20,5% | 0,01 | 0,33 | 16,49% | 0,2174 | 0,07 |

- **Perpetuidade (ano 11):** lucro 0,34 − reinvestimento 0,01 (g 0,5% ÷ ROE 20,5% = 2,4% do lucro) = fluxo 0,33; valor terminal = fluxo ÷ (Ke − g) = **R$ 2,09**; VP do valor terminal (× 0,2174) = **R$ 0,45** (23% do valor).
- **Soma dos VPs dos 10 anos:** R$ 1,53 + VP terminal R$ 0,45 = **preço justo R$ 1,99** (conferido pelo lucro residual: R$ 1,99).
- **Margem de segurança** 30% → preço máximo pelo fluxo de caixa R$ 1,39; **preço-teto final R$ 1,15** (menor entre Bazin e fluxo); cotação R$ 2,84 (2,46× o teto).
- **Faixa:** pessimista R$ 0,74 · base R$ 1,99 · otimista R$ 2,41. **Confiança do dado:** 55/100.
- **g sustentável** (ROE × (1 − payout), só referência): 14,7% contra g usado 0,5%.
- **Auditoria da perpetuidade:** g nominal bem abaixo da inflacao longa: receita real cai para sempre.

</details>

### CMIG4

**Em uma frase:** Com ROE de 13,1% abaixo do retorno exigido (15,4%), a ação vale cerca de R$ 9,09; teto R$ 7,27.

<details><summary>Memória de cálculo de CMIG4 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,44% = Rf 11,49% + prêmio 4,0% + setor -0,3% + alavancagem 0,25%; PL por ação inicial R$ 10,73; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,45 | 3,0% | 13,1% | 0,32 | 1,13 | 15,44% | 0,8663 | 0,98 |
| 2 | 1,50 | 3,0% | 13,1% | 0,33 | 1,16 | 15,44% | 0,7504 | 0,87 |
| 3 | 1,54 | 3,0% | 13,1% | 0,34 | 1,20 | 15,44% | 0,6501 | 0,78 |
| 4 | 1,59 | 3,0% | 13,1% | 0,35 | 1,24 | 15,44% | 0,5631 | 0,70 |
| 5 | 1,63 | 3,0% | 13,1% | 0,36 | 1,27 | 15,44% | 0,4878 | 0,62 |
| 6 | 1,68 | 3,0% | 13,1% | 0,37 | 1,31 | 15,44% | 0,4226 | 0,55 |
| 7 | 1,73 | 3,0% | 13,1% | 0,38 | 1,35 | 15,44% | 0,3661 | 0,49 |
| 8 | 1,79 | 3,0% | 13,1% | 0,40 | 1,39 | 15,44% | 0,3171 | 0,44 |
| 9 | 1,84 | 3,0% | 13,1% | 0,41 | 1,43 | 15,44% | 0,2747 | 0,39 |
| 10 | 1,89 | 3,0% | 13,1% | 0,42 | 1,47 | 15,44% | 0,2380 | 0,35 |

- **Perpetuidade (ano 11):** lucro 1,95 − reinvestimento 0,43 (g 3,0% ÷ ROE 13,1% = 22,8% do lucro) = fluxo 1,52; valor terminal = fluxo ÷ (Ke − g) = **R$ 12,21**; VP do valor terminal (× 0,2380) = **R$ 2,91** (32% do valor).
- **Soma dos VPs dos 10 anos:** R$ 6,18 + VP terminal R$ 2,91 = **preço justo R$ 9,09** (conferido pelo lucro residual: R$ 9,09).
- **Margem de segurança** 20% → preço máximo pelo fluxo de caixa R$ 7,27; **preço-teto final R$ 7,27** (menor entre Bazin e fluxo); cotação R$ 10,89 (1,50× o teto).
- **Faixa:** pessimista R$ 6,79 · base R$ 9,09 · otimista R$ 10,69. **Confiança do dado:** 65/100.
- **g sustentável** (ROE × (1 − payout), só referência): 6,2% contra g usado 3,0%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### WEGE3

**Em uma frase:** Excelente empresa (ROE 30%), mas o retorno exigido de 15,3% e o crescimento máximo de 4% dão valor de R$ 11,40; a cotação paga muito mais que isso.

<details><summary>Memória de cálculo de WEGE3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,29% = Rf 11,49% + prêmio 4,0% + setor 0,0% + alavancagem -0,20%; PL por ação inicial R$ 4,75; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,52 | 7,0% | 30,0% | 0,33 | 1,19 | 15,29% | 0,8674 | 1,03 |
| 2 | 1,63 | 7,0% | 30,0% | 0,36 | 1,28 | 15,29% | 0,7524 | 0,96 |
| 3 | 1,75 | 7,0% | 30,0% | 0,38 | 1,37 | 15,29% | 0,6526 | 0,89 |
| 4 | 1,87 | 7,0% | 30,0% | 0,41 | 1,46 | 15,29% | 0,5661 | 0,83 |
| 5 | 2,00 | 7,0% | 30,0% | 0,44 | 1,56 | 15,29% | 0,4910 | 0,77 |
| 6 | 2,06 | 6,4% | 29,1% | 0,43 | 1,63 | 15,29% | 0,4259 | 0,70 |
| 7 | 2,11 | 5,8% | 28,1% | 0,41 | 1,70 | 15,29% | 0,3694 | 0,63 |
| 8 | 2,14 | 5,2% | 27,2% | 0,39 | 1,75 | 15,29% | 0,3204 | 0,56 |
| 9 | 2,16 | 4,6% | 26,2% | 0,36 | 1,80 | 15,29% | 0,2779 | 0,50 |
| 10 | 2,17 | 4,0% | 25,3% | 0,33 | 1,84 | 15,29% | 0,2411 | 0,44 |

- **Perpetuidade (ano 11):** lucro 2,26 − reinvestimento 0,34 (g 4,0% ÷ ROE 25,3% = 15,8% do lucro) = fluxo 1,91; valor terminal = fluxo ÷ (Ke − g) = **R$ 16,96**; VP do valor terminal (× 0,2411) = **R$ 4,09** (36% do valor).
- **Soma dos VPs dos 10 anos:** R$ 7,31 + VP terminal R$ 4,09 = **preço justo R$ 11,40** (conferido pelo lucro residual: R$ 11,40).
- **Margem de segurança** 15% → preço máximo pelo fluxo de caixa R$ 9,69; **preço-teto final R$ 9,69** (só o fluxo de caixa; Bazin só referência); cotação R$ 47,29 (4,88× o teto).
- **Faixa:** pessimista R$ 7,72 · base R$ 11,40 · otimista R$ 12,61. **Confiança do dado:** 75/100.
- **g sustentável** (ROE × (1 − payout), só referência): 14,1% contra g usado 4,0%.
- **Auditoria da perpetuidade:** sem achado.

</details>

### ITSA4

**Em uma frase:** Holding que retém lucro: o valor pelo lucro residual é R$ 11,52 e o teto R$ 9,79.

<details><summary>Memória de cálculo de ITSA4 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,79% = Rf 11,49% + prêmio 4,0% + setor 0,3% + alavancagem 0,00%; PL por ação inicial R$ 8,74; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,70 | 6,0% | 18,3% | 0,52 | 1,17 | 15,79% | 0,8636 | 1,01 |
| 2 | 1,80 | 6,0% | 18,3% | 0,56 | 1,24 | 15,79% | 0,7459 | 0,93 |
| 3 | 1,90 | 6,0% | 18,3% | 0,59 | 1,32 | 15,79% | 0,6442 | 0,85 |
| 4 | 2,02 | 6,0% | 18,3% | 0,62 | 1,39 | 15,79% | 0,5563 | 0,78 |
| 5 | 2,14 | 6,0% | 18,3% | 0,66 | 1,48 | 15,79% | 0,4805 | 0,71 |
| 6 | 2,26 | 5,6% | 18,3% | 0,65 | 1,61 | 15,79% | 0,4150 | 0,67 |
| 7 | 2,38 | 5,2% | 18,3% | 0,64 | 1,74 | 15,79% | 0,3584 | 0,62 |
| 8 | 2,49 | 4,8% | 18,3% | 0,62 | 1,87 | 15,79% | 0,3095 | 0,58 |
| 9 | 2,60 | 4,4% | 18,3% | 0,60 | 2,00 | 15,79% | 0,2673 | 0,54 |
| 10 | 2,71 | 4,0% | 18,3% | 0,57 | 2,14 | 15,79% | 0,2309 | 0,49 |

- **Perpetuidade (ano 11):** lucro 2,81 − reinvestimento 0,59 (g 4,0% ÷ ROE 18,3% = 21,9% do lucro) = fluxo 2,22; valor terminal = fluxo ÷ (Ke − g) = **R$ 18,85**; VP do valor terminal (× 0,2309) = **R$ 4,35** (38% do valor).
- **Soma dos VPs dos 10 anos:** R$ 7,17 + VP terminal R$ 4,35 = **preço justo R$ 11,52** (conferido pelo lucro residual: R$ 11,52).
- **Margem de segurança** 15% → preço máximo pelo fluxo de caixa R$ 9,79; **preço-teto final R$ 9,79** (só o fluxo de caixa; Bazin só referência); cotação R$ 12,90 (1,32× o teto).
- **Faixa:** pessimista R$ 8,25 · base R$ 11,52 · otimista R$ 14,17. **Confiança do dado:** 60/100.
- **g sustentável** (ROE × (1 − payout), só referência): 5,8% contra g usado 4,0%.
- **Auditoria da perpetuidade:** sem achado.

</details>

### ABEV3

**Em uma frase:** ROE de 16,7% contra retorno exigido de 15,0%: valor R$ 7,09, teto R$ 6,03.

<details><summary>Memória de cálculo de ABEV3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 14,99% = Rf 11,49% + prêmio 4,0% + setor -0,3% + alavancagem -0,20%; PL por ação inicial R$ 5,87; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,02 | 4,0% | 16,7% | 0,23 | 0,78 | 14,99% | 0,8697 | 0,68 |
| 2 | 1,06 | 4,0% | 16,7% | 0,24 | 0,82 | 14,99% | 0,7563 | 0,62 |
| 3 | 1,10 | 4,0% | 16,7% | 0,25 | 0,85 | 14,99% | 0,6577 | 0,56 |
| 4 | 1,15 | 4,0% | 16,7% | 0,26 | 0,88 | 14,99% | 0,5720 | 0,50 |
| 5 | 1,19 | 4,0% | 16,7% | 0,27 | 0,92 | 14,99% | 0,4974 | 0,46 |
| 6 | 1,24 | 3,9% | 16,7% | 0,28 | 0,96 | 14,99% | 0,4326 | 0,42 |
| 7 | 1,29 | 3,8% | 16,7% | 0,28 | 1,00 | 14,99% | 0,3762 | 0,38 |
| 8 | 1,33 | 3,7% | 16,7% | 0,28 | 1,05 | 14,99% | 0,3272 | 0,34 |
| 9 | 1,38 | 3,6% | 16,7% | 0,29 | 1,09 | 14,99% | 0,2845 | 0,31 |
| 10 | 1,43 | 3,5% | 16,7% | 0,29 | 1,14 | 14,99% | 0,2474 | 0,28 |

- **Perpetuidade (ano 11):** lucro 1,48 − reinvestimento 0,30 (g 3,5% ÷ ROE 16,7% = 21,0% do lucro) = fluxo 1,18; valor terminal = fluxo ÷ (Ke − g) = **R$ 10,28**; VP do valor terminal (× 0,2474) = **R$ 2,54** (36% do valor).
- **Soma dos VPs dos 10 anos:** R$ 4,55 + VP terminal R$ 2,54 = **preço justo R$ 7,09** (conferido pelo lucro residual: R$ 7,09).
- **Margem de segurança** 15% → preço máximo pelo fluxo de caixa R$ 6,03; **preço-teto final R$ 6,03** (menor entre Bazin e fluxo); cotação R$ 15,03 (2,49× o teto).
- **Faixa:** pessimista R$ 5,24 · base R$ 7,09 · otimista R$ 8,63. **Confiança do dado:** 75/100.
- **g sustentável** (ROE × (1 − payout), só referência): 4,6% contra g usado 3,5%.
- **Auditoria da perpetuidade:** sem achado.

</details>

### VALE3

**Em uma frase:** Pelo ROE mediano de 10 anos (14,7%) a ação vale R$ 42,71; o teto sai com margem de 25%.

<details><summary>Memória de cálculo de VALE3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,99% = Rf 11,49% + prêmio 4,0% + setor 0,5% + alavancagem 0,00%; PL por ação inicial R$ 45,79; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 6,87 | 2,0% | 14,7% | 0,92 | 5,96 | 15,99% | 0,8622 | 5,14 |
| 2 | 7,01 | 2,0% | 14,7% | 0,93 | 6,08 | 15,99% | 0,7433 | 4,52 |
| 3 | 7,15 | 2,0% | 14,7% | 0,95 | 6,20 | 15,99% | 0,6409 | 3,97 |
| 4 | 7,29 | 2,0% | 14,7% | 0,97 | 6,32 | 15,99% | 0,5525 | 3,49 |
| 5 | 7,44 | 2,0% | 14,7% | 0,99 | 6,45 | 15,99% | 0,4764 | 3,07 |
| 6 | 7,60 | 2,2% | 14,7% | 1,11 | 6,49 | 15,99% | 0,4107 | 2,67 |
| 7 | 7,79 | 2,4% | 14,7% | 1,24 | 6,55 | 15,99% | 0,3541 | 2,32 |
| 8 | 7,99 | 2,6% | 14,7% | 1,38 | 6,61 | 15,99% | 0,3053 | 2,02 |
| 9 | 8,21 | 2,8% | 14,7% | 1,52 | 6,69 | 15,99% | 0,2632 | 1,76 |
| 10 | 8,46 | 3,0% | 14,7% | 1,67 | 6,79 | 15,99% | 0,2269 | 1,54 |

- **Perpetuidade (ano 11):** lucro 8,71 − reinvestimento 1,72 (g 3,0% ÷ ROE 14,7% = 20,4% do lucro) = fluxo 6,99; valor terminal = fluxo ÷ (Ke − g) = **R$ 53,81**; VP do valor terminal (× 0,2269) = **R$ 12,21** (29% do valor).
- **Soma dos VPs dos 10 anos:** R$ 30,50 + VP terminal R$ 12,21 = **preço justo R$ 42,71** (conferido pelo lucro residual: R$ 42,71).
- **Margem de segurança** 25% → preço máximo pelo fluxo de caixa R$ 32,03; **preço-teto final R$ 32,03** (menor entre Bazin e fluxo); cotação R$ 54,84 (1,71× o teto).
- **Faixa:** pessimista R$ 27,53 · base R$ 42,71 · otimista R$ 57,98. **Confiança do dado:** 65/100.
- **g sustentável** (ROE × (1 − payout), só referência): 8,8% contra g usado 3,0%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### EGIE3

**Em uma frase:** ROE de 13,8% e dívida líquida de 3,1 vezes o EBITDA: valor R$ 13,26, teto R$ 10,61.

<details><summary>Memória de cálculo de EGIE3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,69% = Rf 11,49% + prêmio 4,0% + setor -0,3% + alavancagem 0,50%; PL por ação inicial R$ 15,05; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 2,15 | 4,0% | 13,8% | 0,60 | 1,55 | 15,69% | 0,8644 | 1,34 |
| 2 | 2,24 | 4,0% | 13,8% | 0,63 | 1,61 | 15,69% | 0,7472 | 1,21 |
| 3 | 2,33 | 4,0% | 13,8% | 0,65 | 1,68 | 15,69% | 0,6459 | 1,08 |
| 4 | 2,42 | 4,0% | 13,8% | 0,68 | 1,74 | 15,69% | 0,5583 | 0,97 |
| 5 | 2,52 | 4,0% | 13,8% | 0,70 | 1,81 | 15,69% | 0,4826 | 0,88 |
| 6 | 2,62 | 3,9% | 13,8% | 0,71 | 1,90 | 15,69% | 0,4171 | 0,79 |
| 7 | 2,72 | 3,8% | 13,8% | 0,72 | 1,99 | 15,69% | 0,3606 | 0,72 |
| 8 | 2,82 | 3,7% | 13,8% | 0,73 | 2,09 | 15,69% | 0,3117 | 0,65 |
| 9 | 2,92 | 3,6% | 13,8% | 0,74 | 2,18 | 15,69% | 0,2694 | 0,59 |
| 10 | 3,02 | 3,5% | 13,8% | 0,74 | 2,28 | 15,69% | 0,2329 | 0,53 |

- **Perpetuidade (ano 11):** lucro 3,13 − reinvestimento 0,77 (g 3,5% ÷ ROE 13,8% = 25,4% do lucro) = fluxo 2,36; valor terminal = fluxo ÷ (Ke − g) = **R$ 19,34**; VP do valor terminal (× 0,2329) = **R$ 4,50** (34% do valor).
- **Soma dos VPs dos 10 anos:** R$ 8,76 + VP terminal R$ 4,50 = **preço justo R$ 13,26** (conferido pelo lucro residual: R$ 13,26).
- **Margem de segurança** 20% → preço máximo pelo fluxo de caixa R$ 10,61; **preço-teto final R$ 10,61** (menor entre Bazin e fluxo); cotação R$ 26,26 (2,48× o teto).
- **Faixa:** pessimista R$ 9,74 · base R$ 13,26 · otimista R$ 15,72. **Confiança do dado:** 65/100.
- **g sustentável** (ROE × (1 − payout), só referência): 2,6% contra g usado 3,5% (**g usado acima do sustentável**: a empresa depende de capital externo ou de ROE maior).
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### FLRY3

**Em uma frase:** ROE de 13,3%: valor R$ 8,60, teto R$ 6,88.

<details><summary>Memória de cálculo de FLRY3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,49% = Rf 11,49% + prêmio 4,0% + setor 0,0% + alavancagem 0,00%; PL por ação inicial R$ 10,07; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,43 | 7,0% | 13,3% | 0,70 | 0,73 | 15,49% | 0,8659 | 0,63 |
| 2 | 1,53 | 7,0% | 13,3% | 0,75 | 0,78 | 15,49% | 0,7498 | 0,58 |
| 3 | 1,64 | 7,0% | 13,3% | 0,81 | 0,83 | 15,49% | 0,6492 | 0,54 |
| 4 | 1,76 | 7,0% | 13,3% | 0,86 | 0,89 | 15,49% | 0,5622 | 0,50 |
| 5 | 1,88 | 7,0% | 13,3% | 0,92 | 0,95 | 15,49% | 0,4868 | 0,46 |
| 6 | 2,00 | 6,4% | 13,3% | 0,90 | 1,09 | 15,49% | 0,4215 | 0,46 |
| 7 | 2,11 | 5,8% | 13,3% | 0,87 | 1,24 | 15,49% | 0,3650 | 0,45 |
| 8 | 2,22 | 5,2% | 13,3% | 0,83 | 1,40 | 15,49% | 0,3160 | 0,44 |
| 9 | 2,33 | 4,6% | 13,3% | 0,77 | 1,56 | 15,49% | 0,2736 | 0,43 |
| 10 | 2,42 | 4,0% | 13,3% | 0,70 | 1,72 | 15,49% | 0,2369 | 0,41 |

- **Perpetuidade (ano 11):** lucro 2,52 − reinvestimento 0,73 (g 4,0% ÷ ROE 13,3% = 30,1% do lucro) = fluxo 1,79; valor terminal = fluxo ÷ (Ke − g) = **R$ 15,57**; VP do valor terminal (× 0,2369) = **R$ 3,69** (43% do valor).
- **Soma dos VPs dos 10 anos:** R$ 4,91 + VP terminal R$ 3,69 = **preço justo R$ 8,60** (conferido pelo lucro residual: R$ 8,60).
- **Margem de segurança** 20% → preço máximo pelo fluxo de caixa R$ 6,88; **preço-teto final R$ 6,88** (menor entre Bazin e fluxo); cotação R$ 21,69 (3,15× o teto).
- **Faixa:** pessimista R$ 5,88 · base R$ 8,60 · otimista R$ 10,53. **Confiança do dado:** 75/100.
- **g sustentável** (ROE × (1 − payout), só referência): 8,9% contra g usado 4,0%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### PSSA3

**Em uma frase:** Seguradora com ROE de 17,1%: valor R$ 31,36, teto R$ 26,66.

<details><summary>Memória de cálculo de PSSA3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,49% = Rf 11,49% + prêmio 4,0% + setor 0,0% + alavancagem 0,00%; PL por ação inicial R$ 25,84; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 4,63 | 5,0% | 17,1% | 1,29 | 3,34 | 15,49% | 0,8659 | 2,89 |
| 2 | 4,86 | 5,0% | 17,1% | 1,36 | 3,51 | 15,49% | 0,7498 | 2,63 |
| 3 | 5,11 | 5,0% | 17,1% | 1,42 | 3,68 | 15,49% | 0,6492 | 2,39 |
| 4 | 5,36 | 5,0% | 17,1% | 1,50 | 3,86 | 15,49% | 0,5622 | 2,17 |
| 5 | 5,63 | 5,0% | 17,1% | 1,57 | 4,06 | 15,49% | 0,4868 | 1,98 |
| 6 | 5,90 | 4,8% | 17,1% | 1,58 | 4,32 | 15,49% | 0,4215 | 1,82 |
| 7 | 6,17 | 4,6% | 17,1% | 1,59 | 4,58 | 15,49% | 0,3650 | 1,67 |
| 8 | 6,44 | 4,4% | 17,1% | 1,59 | 4,85 | 15,49% | 0,3160 | 1,53 |
| 9 | 6,71 | 4,2% | 17,1% | 1,59 | 5,13 | 15,49% | 0,2736 | 1,40 |
| 10 | 6,98 | 4,0% | 17,1% | 1,57 | 5,41 | 15,49% | 0,2369 | 1,28 |

- **Perpetuidade (ano 11):** lucro 7,26 − reinvestimento 1,64 (g 4,0% ÷ ROE 17,1% = 23,4% do lucro) = fluxo 5,62; valor terminal = fluxo ÷ (Ke − g) = **R$ 48,95**; VP do valor terminal (× 0,2369) = **R$ 11,60** (37% do valor).
- **Soma dos VPs dos 10 anos:** R$ 19,76 + VP terminal R$ 11,60 = **preço justo R$ 31,36** (conferido pelo lucro residual: R$ 31,36).
- **Margem de segurança** 15% → preço máximo pelo fluxo de caixa R$ 26,66; **preço-teto final R$ 26,66** (menor entre Bazin e fluxo); cotação R$ 40,99 (1,54× o teto).
- **Faixa:** pessimista R$ 22,86 · base R$ 31,36 · otimista R$ 38,19. **Confiança do dado:** 75/100.
- **g sustentável** (ROE × (1 − payout), só referência): 8,8% contra g usado 4,0%.
- **Auditoria da perpetuidade:** sem achado.

</details>

### BBSE3

**Em uma frase:** O ROE de 68% cai para 25% em 10 anos (nenhum negócio mantém isso para sempre): valor R$ 25,61, teto R$ 21,77.

<details><summary>Memória de cálculo de BBSE3 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,49% = Rf 11,49% + prêmio 4,0% + setor 0,0% + alavancagem 0,00%; PL por ação inicial R$ 6,94; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 4,82 | 2,0% | 68,2% | 0,14 | 4,69 | 15,49% | 0,8659 | 4,06 |
| 2 | 4,92 | 2,0% | 68,2% | 0,14 | 4,78 | 15,49% | 0,7498 | 3,58 |
| 3 | 5,02 | 2,0% | 68,2% | 0,14 | 4,88 | 15,49% | 0,6492 | 3,16 |
| 4 | 5,12 | 2,0% | 68,2% | 0,15 | 4,97 | 15,49% | 0,5622 | 2,80 |
| 5 | 5,22 | 2,0% | 68,2% | 0,15 | 5,07 | 15,49% | 0,4868 | 2,47 |
| 6 | 4,67 | 2,3% | 59,6% | 0,18 | 4,50 | 15,49% | 0,4215 | 1,90 |
| 7 | 4,11 | 2,6% | 51,1% | 0,20 | 3,90 | 15,49% | 0,3650 | 1,43 |
| 8 | 3,52 | 2,9% | 42,6% | 0,23 | 3,29 | 15,49% | 0,3160 | 1,04 |
| 9 | 2,91 | 3,2% | 34,0% | 0,26 | 2,64 | 15,49% | 0,2736 | 0,72 |
| 10 | 2,25 | 3,5% | 25,5% | 0,30 | 1,95 | 15,49% | 0,2369 | 0,46 |

- **Perpetuidade (ano 11):** lucro 2,33 − reinvestimento 0,31 (g 3,5% ÷ ROE 25,5% = 13,7% do lucro) = fluxo 2,02; valor terminal = fluxo ÷ (Ke − g) = **R$ 16,87**; VP do valor terminal (× 0,2369) = **R$ 4,00** (16% do valor).
- **Soma dos VPs dos 10 anos:** R$ 21,62 + VP terminal R$ 4,00 = **preço justo R$ 25,61** (conferido pelo lucro residual: R$ 25,61).
- **Margem de segurança** 15% → preço máximo pelo fluxo de caixa R$ 21,77; **preço-teto final R$ 21,77** (menor entre Bazin e fluxo); cotação R$ 37,52 (1,72× o teto).
- **Faixa:** pessimista R$ 19,74 · base R$ 25,61 · otimista R$ 29,06. **Confiança do dado:** 75/100.
- **g sustentável** (ROE × (1 − payout), só referência): 2,9% contra g usado 3,5% (**g usado acima do sustentável**: a empresa depende de capital externo ou de ROE maior).
- **Auditoria da perpetuidade:** sem achado.

</details>

### SAPR4

**Em uma frase:** Valor pelo fluxo de caixa R$ 8,20; o Bazin está em revisão (dividendo de um semestre). Não confirmado.

<details><summary>Memória de cálculo de SAPR4 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,19% = Rf 11,49% + prêmio 4,0% + setor -0,3% + alavancagem 0,00%; PL por ação inicial R$ 8,21; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,25 | 3,0% | 14,7% | 0,25 | 1,00 | 15,19% | 0,8681 | 0,87 |
| 2 | 1,28 | 3,0% | 14,7% | 0,25 | 1,03 | 15,19% | 0,7537 | 0,78 |
| 3 | 1,32 | 3,0% | 14,7% | 0,26 | 1,06 | 15,19% | 0,6543 | 0,69 |
| 4 | 1,36 | 3,0% | 14,7% | 0,27 | 1,09 | 15,19% | 0,5680 | 0,62 |
| 5 | 1,40 | 3,0% | 14,7% | 0,28 | 1,13 | 15,19% | 0,4931 | 0,56 |
| 6 | 1,44 | 3,0% | 14,7% | 0,29 | 1,16 | 15,19% | 0,4281 | 0,50 |
| 7 | 1,49 | 3,0% | 14,7% | 0,29 | 1,19 | 15,19% | 0,3717 | 0,44 |
| 8 | 1,53 | 3,0% | 14,7% | 0,30 | 1,23 | 15,19% | 0,3227 | 0,40 |
| 9 | 1,58 | 3,0% | 14,7% | 0,31 | 1,27 | 15,19% | 0,2801 | 0,35 |
| 10 | 1,63 | 3,0% | 14,7% | 0,32 | 1,30 | 15,19% | 0,2432 | 0,32 |

- **Perpetuidade (ano 11):** lucro 1,67 − reinvestimento 0,33 (g 3,0% ÷ ROE 14,7% = 20,4% do lucro) = fluxo 1,34; valor terminal = fluxo ÷ (Ke − g) = **R$ 11,03**; VP do valor terminal (× 0,2432) = **R$ 2,68** (33% do valor).
- **Soma dos VPs dos 10 anos:** R$ 5,52 + VP terminal R$ 2,68 = **preço justo R$ 8,20** (conferido pelo lucro residual: R$ 8,20).
- **Margem de segurança** 20% → preço máximo pelo fluxo de caixa R$ 6,56; **preço-teto final R$ 6,56** (menor entre Bazin e fluxo); cotação R$ 6,57 (1,00× o teto).
- **Faixa:** pessimista R$ 6,17 · base R$ 8,20 · otimista R$ 9,62. **Confiança do dado:** 40/100.
- **g sustentável** (ROE × (1 − payout), só referência): 10,3% contra g usado 3,0%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

### ALUP4

**Em uma frase:** ROE de 10,6% abaixo do retorno exigido: valor R$ 5,96; teto R$ 4,77.

<details><summary>Memória de cálculo de ALUP4 (recolhida no app)</summary>

Taxa de desconto (Ke nominal) 15,69% = Rf 11,49% + prêmio 4,0% + setor -0,3% + alavancagem 0,50%; PL por ação inicial R$ 9,78; método automático.

| Ano | Lucro/ação | g | ROE | Reinvestimento | Fluxo disponível | Taxa | Fator de desconto | VP do fluxo |
|---|---|---|---|---|---|---|---|---|
| 1 | 1,08 | 4,0% | 10,6% | 0,39 | 0,69 | 15,69% | 0,8644 | 0,60 |
| 2 | 1,12 | 4,0% | 10,6% | 0,41 | 0,72 | 15,69% | 0,7472 | 0,54 |
| 3 | 1,17 | 4,0% | 10,6% | 0,42 | 0,75 | 15,69% | 0,6459 | 0,48 |
| 4 | 1,22 | 4,0% | 10,6% | 0,44 | 0,78 | 15,69% | 0,5583 | 0,43 |
| 5 | 1,27 | 4,0% | 10,6% | 0,46 | 0,81 | 15,69% | 0,4826 | 0,39 |
| 6 | 1,31 | 3,9% | 10,6% | 0,46 | 0,85 | 15,69% | 0,4171 | 0,35 |
| 7 | 1,36 | 3,8% | 10,6% | 0,47 | 0,89 | 15,69% | 0,3606 | 0,32 |
| 8 | 1,42 | 3,7% | 10,6% | 0,47 | 0,94 | 15,69% | 0,3117 | 0,29 |
| 9 | 1,47 | 3,6% | 10,6% | 0,48 | 0,99 | 15,69% | 0,2694 | 0,27 |
| 10 | 1,52 | 3,5% | 10,6% | 0,48 | 1,03 | 15,69% | 0,2329 | 0,24 |

- **Perpetuidade (ano 11):** lucro 1,57 − reinvestimento 0,50 (g 3,5% ÷ ROE 10,6% = 32,9% do lucro) = fluxo 1,07; valor terminal = fluxo ÷ (Ke − g) = **R$ 8,79**; VP do valor terminal (× 0,2329) = **R$ 2,05** (34% do valor).
- **Soma dos VPs dos 10 anos:** R$ 3,92 + VP terminal R$ 2,05 = **preço justo R$ 5,96** (conferido pelo lucro residual: R$ 5,96).
- **Margem de segurança** 20% → preço máximo pelo fluxo de caixa R$ 4,77; **preço-teto final R$ 4,77** (só o fluxo de caixa; Bazin só referência); cotação R$ 10,64 (2,23× o teto).
- **Faixa:** pessimista R$ 4,24 · base R$ 5,96 · otimista R$ 7,17. **Confiança do dado:** 65/100.
- **g sustentável** (ROE × (1 − payout), só referência): 6,6% contra g usado 3,5%.
- **Auditoria da perpetuidade:** ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor).

</details>

## 5. Tabela atualizada (substitui a do §8 de `30_acoes_v2.md`; o motor mudou, então os números mudaram)

| Ativo | Cotação | Teto antes | Teto v2 | Pess · Base · Otim | Antes → v2 | Confiança |
|---|---|---|---|---|---|---|
| KLBN4 | 2,84 | 0,00 | 1,15 | 0,74 · 1,99 · 2,41 | MANTER-OBS → MANTER-OBS | 55 |
| CMIG4 | 10,89 | 8,15 | 7,27 | 6,79 · 9,09 · 10,69 | MANTER → MANTER | 65 |
| BBAS3 | 14,92 | 4,26 | 12,95 | 12,44 · 17,27 · 20,65 | MANTER-OBS → MANTER-OBS | 30 |
| WEGE3 | 47,29 | 14,27 | 9,69 | 7,72 · 11,40 · 12,61 | MANTER → MANTER | 75 |
| ITSA4 | 12,90 | 5,85 | 9,79 | 8,25 · 11,52 · 14,17 | MANTER → MANTER | 60 |
| ABEV3 | 15,03 | 7,62 | 6,03 | 5,24 · 7,09 · 8,63 | MANTER → MANTER | 75 |
| BBDC3 | 12,90 | 14,62 | 12,09 | 10,68 · 15,11 · 18,21 | COMPRAR → MANTER | 75 |
| VALE3 | 54,84 | 24,23 | 32,03 | 27,53 · 42,71 · 57,98 | MANTER-OBS → MANTER-OBS | 65 |
| EGIE3 | 26,26 | 12,19 | 10,61 | 9,74 · 13,26 · 15,72 | MANTER → MANTER | 65 |
| FLRY3 | 21,69 | 8,76 | 6,88 | 5,88 · 8,60 · 10,53 | MANTER → MANTER | 75 |
| PSSA3 | 40,99 | 33,81 | 26,66 | 22,86 · 31,36 · 38,19 | MANTER → MANTER | 75 |
| PETR4 | 42,11 | 40,73 | 19,95 | 12,48 · 28,50 · 37,84 | MANTER-OBS → MANTER-OBS | 55 |
| BBSE3 | 37,52 | 35,22 | 21,77 | 19,74 · 25,61 · 29,06 | MANTER → MANTER | 75 |
| SAPR4 | 6,57 | 1,49 | 6,56 | 6,17 · 8,20 · 9,62 | MANTER → EM REVISAO (dado) | 40 |
| ALUP4 | 10,64 | 3,67 | 4,77 | 4,24 · 5,96 · 7,17 | MANTER-OBS → MANTER-OBS | 65 |

Mudança em relação ao §8 de `30_acoes_v2.md`: o motor único e a correção dos cenários mexeram pouco nos tetos (BBAS3 12,02 → 12,95 pelo VPA e g corretos; BBDC3 11,26 → 12,09; PETR4 21,33 → 19,95). O **veredito só muda em BBDC3 (COMPRAR → MANTER)** e SAPR4 (EM REVISÃO por dado), como antes.

## 6. Testes (`node --test testes/valuation_v2.test.js`: 15 de 15 passam)

Forma fechada de Gordon sobre o livro; identidade fluxo = lucro residual; soma dos VPs = justo e fator = 1/(1+Ke)^t; reinvestimento fecha; NTN-B real → nominal e Ke na faixa; faixa sempre em ordem; PETR4 (lucro atual à parte); BBDC3 (pessimista corta); parâmetro mexe no resultado; projeção individual manda campo a campo; g sustentável; auditoria pega os casos errados; **reproduz o DCF atual das 15 ações** (igual ao "justo" publicado); conta 3.07 × 3.05 do BBAS3; BBAS3 na faixa do 02 com Ke 15%. A **conferência independente é do Esquadro (item 3)**.

## 7. Não confirmado / para o Comitê e o dono

- **Não confirmado:** "−R$ 832 mi" do 06; DPA 12 meses do SAPR4 (RAD não reconferido); concessão/RAP/capex das elétricas e saneamento; soma das partes da ITSA4; prêmio de 4,0 p.p. é julgamento.
- **LEVAR AO COMITÊ:** aprovar `projecoes_v2.json` do BBAS3 (proposta do 03, não do 02); corrigir VPA do BBAS3 no cadastro (32,61); `fundamentos.js` não pode usar `lair` de banco como antes do imposto (conta 3.05); perfis provisórios (02 confirma); ALERTA g > g sustentável em EGIE3 e BBSE3 (g usado maior que ROE × (1 − payout)): decidir se o Comitê aceita.
- **DECISÃO DO DONO:** o que acontece com o motor quando o valor é ≪ preço (nenhum bloqueio por preço foi criado; Regra Suprema).

## 8. Achado do Esquadro sobre o terminal do lucro residual (02/01/2027, antes de publicar)

**Confirmado no código ANTIGO, já não existe no motor publicado.** A função `lucroResidual` do primeiro `valuation_v2.js` somava o terminal como (ROE_T − Ke) × B_N ÷ (Ke − g) sem o crescimento do ano 11, enquanto o caminho do fluxo (FCFE) usava o lucro já crescido: os dois caminhos davam valores diferentes. Desde a reescrita (`valuation_v2_motor.js`, seção 1 deste arquivo) há **um só motor** para todos, com lucro = ROE × PL do **fim** do ano (igual ao LPA × (1 + g) do DCF) e encargo de Ke sobre o PL do **início**. O resíduo do ano N+1 fica B_N × (ROE_T × (1 + g) − Ke), e o valor terminal do resíduo = isso ÷ (Ke − g). Não é a forma literal do Esquadro, (ROE_T − Ke) × B_N × (1 + g), que cobraria Ke sobre o PL do fim do ano e dá um número ≈ 3,8% menor no terminal (ex.: PL 10, ROE 20%, Ke 15%, g 4%: VP do terminal 1,73 na forma do Esquadro, 1,93 na do motor, 1,66 no antigo). **Prova independente, não por fórmula:** somei 5.000 anos de lucro residual e bateu com a forma fechada do motor (teste [V2-16]); e o valor por lucro residual é igual ao valor pelo fluxo em todas as 15 ações (teste [V2-02]) e nas 5 que têm banco, seguradora ou holding (BBAS3, BBDC3, ITSA4, BBSE3, PSSA3; teste [V2-17]). **Por isso os tetos não mudam** (nenhum ativo usa a fórmula antiga; o §3 e a tabela da seção 5 deste arquivo já são os do motor corrigido; o `30_acoes_v2.md` §3/§8 é que está com o método antigo). Se o Esquadro prefere a sua convenção, é questão de definir se o ROE é sobre o PL do fim ou do início do ano: precisa dizer qual, e eu refaço os 15 com ela; o meu critério é a coerência com o LPA 12m / VPA atual do cadastro (ROE 12m = LPA ÷ VPA do fim).

**g é NOMINAL** (inclui inflação), assim como o Ke: a NTN-B de 7,2% é real e foi convertida por (1 + 7,2%) × (1 + 4,0%) − 1 = 11,49%. Declarado agora na saída (`saida/valuation_v2_acoes_*.json` → `taxas`; `val.v2.basesNominais` no `carteira_dados.json`); a auditoria avisa se g passar do IPCA longo de 4,0%.

## FIM DO PARECER
