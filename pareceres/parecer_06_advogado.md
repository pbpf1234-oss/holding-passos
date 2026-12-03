# PARECER 06 — ADVOGADO DO DIABO & AUDITORIA (Comitê Mensal, 03/12/2026 — rodada dia 25, 4ª passada: aporte de R$ 100.000, estado final)

**Escopo e limites.** Reli `CLAUDE.md`, `01_POLICY.md`, os pareceres 02 a 05, `premissas.json`/`carteira_dados.json` (12:09), `motor_aporte.js` (11:59), `app.js` (função `relatorio`, 12:09), `relatorio_aporte_mensal.md` (11:57) e as duas simulações gravadas às 12:09 (`saida/simulacao_dia25.*` = cascata; `saida/simulacao_dia25_estrito.*` = estrito). Patrimônio R$ 4.637,56 + aporte R$ 100.000,00 = **R$ 104.637,56** (teto por ativo R$ 10.463,76; por setor R$ 15.695,63). Não editei nenhum arquivo de dados nem o relatório. Sem pesquisa web; contas refeitas por mim. Dados de mercado dos cards 02 a 05 são de agregadores/imprensa, **NÃO CONFIRMADOS em RI/FundosNet**.

**Conclusão curta.**
- **Melhorou:** o Papel agora cabe em 40% da classe FIIs na cascata (39,98%); os 7 ETFs têm pesos distintos e todos recebem compra; o IXC foi precificado em fonte oficial (iShares, R$ 58,25); o item 5 do relatório do app lista só ativos sem compra; o relatório existe para R$ 100.000. A cascata crava as cinco metas e deixa sobra de R$ 6,47.
- **Continua errado ou novo:** (i) o **modo estrito viola o limite de 40%**: Papel = **78,6%** dos FIIs pós-aporte; (ii) a cascata só chega a 60/40 comprando **R$ 11.309,50 de Tijolo acima do teto e com cobertura < 100%** (5 compras novas de Nível 2); (iii) `relatorio_aporte_mensal.md`, o boletim e o alerta **não refletem a simulação de 12:09** (IXC com 13,492221 cotas contra 12,602624; XLP ainda "vetado"; totais com R$ 0,01 de diferença); (iv) R$ 30.204,03 em 8 ações acima do teto seguem iguais à 3ª passada.
- **O que impede publicar:** itens (i) e (iii), e a falta de justificativa escrita do CEO para as 5 compras novas de FIIs de Tijolo (a justificativa do relatório cobre ações e Papel). Com isso resolvido, **nada mais impede a publicação**; os vetos de ações e Papel têm resposta escrita do CEO (linhas 11 e seguintes do relatório).

## Parecer do Advogado do Diabo

Distância = preço ÷ teto − 1. Valores da cascata, em R$.

### Compras de Nível 2 — ações (idênticas à 3ª passada)

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **EGIE3** (6.524,87; 253 cotas; pós 6,29%) | **+53,2% acima do teto**; NF 5,88; LPA corrigido sem confirmação e possível diluição. | 25,79 × 16,83. Card 03: LPA 1,85 → 2,78 "NC"; card 02: aumento de capital em julho/26, lucro 3T26 −3,7%, dívida líquida 3,1x EBITDA, Buffett 6,8. Energia Elétrica a **R$ 15.662,45 (14,97%; folga R$ 33,18)**. | **VETA** |
| **CMIG4** (6.154,04; 548; pós 6,20%) | **+66,9%**; estatal; lucro reportado inflado. | 11,23 × 6,73; NF 6,73; moat Fraco; lucro +115% é reversão de R$ 1,07 bi, ajustado R$ 922,8 mi (card 02). | **VETA** |
| **VALE3** (5.209,75; 91; pós 5,03%) | **Cerrado 5,9 (< 7)** e **+90,1%**; lucro −53%. | 57,25 × 30,12; NF 5,23. Mesma nota que põe PETR4 e KLBN4 em Quarentena (política §5); VALE3 segue "Saudável". LPA "normalizado" 6,00 é julgamento (reportado 0,49). Validador: ROE 12m 13,6% × 5a 30,4%. | **VETA** |
| **ABEV3** (4.356,60; 274; pós 4,24%) | **+108,7%** (preço é o dobro do teto). | 15,90 × 7,62; NF 5,21; P/L 15,6, P/VP 2,7. | **VETA** |
| **ALUP4** (2.572,88; 232; pós 2,48%) | **+103,5%**; NF 4,15; dívida e liquidez. | 11,09 × 5,45; lucro IFRS −72,7%, dívida líquida ~R$ 9,7 bi, DY ~3%. | **VETA** |
| **WEGE3** (1.556,16; 32; pós 1,77%) | **+283,8%** (3,8x o teto). | 48,63 × 12,67; NF 4,59; P/L 32,6, P/VP 10,2; 3T26 abaixo do consenso. | **VETA** |
| **FLRY3** (1.483,65; 63; pós 1,46%) | **+253,1%**; lucro de fonte única. | 23,55 × 6,67; NF 3,97; DPA 0,40. | **VETA** |
| **BBDC3** (2.346,08; 172; pós 2,31%) | +1,3% acima do teto; moat Fraco, crédito piorando. | 13,64 × 13,47; NF 7,94; inadimplência 4,6%, provisões +24%. Distância mínima, posição pequena. | **MANTÉM** (sob ressalva) |

### Compras novas de Tijolo (agora Nível 2, por cobertura 85–100%)

São as cinco compras que a 3ª passada bloqueava e que o CEO liberou: **R$ 11.309,50** (10,8% do aporte).

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **ALZR11** (2.620,10; 266 cotas; pós 2,54%) | +14,5% acima do teto; alavancagem 18%, 9ª emissão em curso, ganho de venda de imóvel; preço sem data. | 9,85 × 8,60; cobertura 97%; `rec` ajustado de 0,0829 para 0,0822 para fechar a conta (card 04); P/VP NC. | **REBAIXA:** até 100 cotas (R$ 985,00) |
| **BTLG11** (2.542,80; 26; pós 2,52%) | +19,9%; oferta de R$ 1,81 bi dilui; preço sem data; cobertura 96%. | 97,80 × 81,58; vacância 2,1% é de junho; card 04: AGUARDAR. | **REBAIXA:** até 10 cotas (R$ 978,00) |
| **HGBS11** (2.174,72; 128; pós 2,14%) | **+26,0%**; `rec`/`naoRec` **não confirmados** (valores antigos); CRI de ~R$ 216 mi sem LTV; preço de outubro. | 16,99 × 13,48; cobertura 88% vem de dado NC. | **VETA** |
| **XPML11** (2.157,60; 24; pós 2,06%) | **+35,1%**; vacância subindo, faixa projetada caindo, VP defasado. | 89,90 × 66,52; vacância 5,3% (3,3% em jan), inadimplência 2,7%, faixa R$ 0,74–0,84 (era 0,83–0,92); `rec` 0,74 = piso da faixa (NC); VP de set/26. | **VETA** |
| **KNRI11** (1.814,28; 12; pós 1,88%) | **+53,8%**; cobertura de 85% (o piso exato da regra), mantida por reserva. | 151,19 × 98,31; out/26 sustentada por R$ 4,65 mi de reserva; preço sem data. | **VETA** |

### Compras de FIIs rotuladas "Nível 1" (todas acima do teto Gordon)

Pela ordem do dono (P/VP ≤ 1,00 **ou** preço ≤ teto), todas aparecem como "Nível 1", embora **nenhuma esteja abaixo do teto**.

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **CDII11** (1.873,62; 21) | CDI perde renda na virada do ciclo; VP sem data; +9,3%. | 89,22 × 81,60; P/VP 0,91; card 04 AGUARDAR (gatilho ≤ 0,88). | **VETA** (a banda 60/40 aceita só Papel com crédito conferido; ver abaixo) |
| **IFRI11** (1.838,55; 21) | Política: "só monitorada"; +7,3%; VP de carta de outubro. | 87,55 × 81,60; card 04: AGUARDAR, "só substitui o CDII11 se o desconto passar de 10%". | **VETA** |
| **JURO11** (1.854,00; 20) | **Sem distribuição em novembro** (comunicado de 30/11); preço **derivado**; **+51,5%**; cobertura "100%" presumida. | 92,70 × 61,20; `pago` 0,75 é de outubro. | **VETA** |
| **KNSC11** (1.835,22; 219) | +28,3%; P/VP de agregador sem data (1,03 em fev/26). | 8,38 × 6,53; P/VP 0,958; `rec` = `pago` = 0,08 presumido; LTV NC. | **MANTÉM** (R$ 1.466,50; 175 cotas), ressalva |
| **HGCR11** (1.800,00; 20) | Cotação conflitante (90,00 × 83,70); caixa 6,4% após vender CRIs; LTV e % IPCA × CDI NC; +10,3%. | P/VP 0,92 ou 0,86. Card 04: COMPRAR "com ressalva e entrada escalonada". | **MANTÉM** (R$ 1.440,00; 16 cotas), ressalva |
| **PMLL11** (979,60; 10) | +3,5%; preço sem data; RBR Malls; cobertura 100% presumida. | 97,96 × 94,63; card 04: COMPRAR. | **MANTÉM** |
| **JSRE11** (357,42; 6) | **+32,6%**; desconto sobre o VP pode ser laudo; fundo de fundos. | 59,57 × 44,94; P/VP 0,59; 18,5% do PL em FIIs. | **MANTÉM** (tamanho de teste) |

**Papel (a objeção estrutural).** Pelo CLAUDE.md o Papel fica em 30% e vai até 40% **quando abre oportunidade com crédito conferido**; os cinco fundos de Papel têm `rec` = `pago` presumido (cobertura "100%" sem medição), enquanto o AFHI11, que divulga o lucro caixa (81%), é bloqueado: o filtro premia quem não tem dado. Dos cinco, mantenho **KNSC11 e HGCR11** (IPCA, ciclo de queda de juros), e veto os de CDI (CDII11, IFRI11) e o JURO11.

### Compras de Nível 1 sem objeção estrutural

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **Tesouro IPCA+ 2045 / 2035** (7.484,39 / 7.484,36) | Taxas com duas leituras (7,09% × 7,15%; 2035 a 7,40%); card 05 recomendou 2032 + 2045. | Acima do gatilho de 7,0%; cada título 7,15% do pós-aporte, sob o teto de 10%. | **MANTÉM** (confirmar no Tesouro) |
| **VWO** (6.841,47; 22,229374 cotas) | Concentração em China. | Card 05: rank 1; −10,6% da máxima; P/L 14,8. | **MANTÉM** |
| **VEA** (5.746,84) | — | Card 05: rank 2; −7,6% da máxima; P/L 15,4. | **MANTÉM** |
| **IXC** (4.104,88; 12,602624) | Preço agora **resolvido** (58,25, página oficial iShares, fechamento 02/12; NAV 58,18). | `premissas.json`; o card 05 ainda traz 54,65 (CNBC): o parecer ficou defasado em relação à fonte. | **MANTÉM** |
| **VOO** (3.557,57; 0,941293) | S&P 500 caro (P/L 22,9) com Fed em alta. | Card 05: "dose menor". | **MANTÉM** |
| **IAU** (3.010,25) | Máxima de 52 semanas e taxa NC. | Card 05. | **MANTÉM** |
| **XLP** (1.641,95; 3,168333) | Liberado por ordem do dono; o card 05 chamava de "defensivo caro, colado na máxima" (−0,9%, P/L 25). | 92,68 de 27/11; peso 6. | **MANTÉM** (ressalva: ordem do dono; 1,57% do patrimônio) |
| **SPHQ** (800,04) | Card 05: preço de mercado NC; sobrepõe o VOO. | Limite parcial de R$ 800,04 respeitado. | **MANTÉM** |
| **BTC** (3.065,96) | Volatilidade (~6% num dia). | 3,00% do pós-aporte. | **MANTÉM** (2–3 parcelas) |
| **ITSA4** (2.726,00; 200) | Folga de 1,4% ao teto; DCF 16,26 (motor) × 15,60 (card 03). | 13,63 × 13,82. | **MANTÉM** (ordem limitada em R$ 13,82) |
| **PSSA3** (1.756,00; 40) | LPA reportado sustenta o teto. | Card 02: recorrente 3T26 −14,3%; card 03: com LPA 4,40 vira AGUARDAR. | **MANTÉM**, condicionado a LPA recorrente ≥ R$ 5,0 no RI |

**Nível 0 que mantenho:** BBSE3, BBAS3, PETR4, SAPR4, KLBN4, HGRE11 (preço de 05/08), LVBI11 (fusão), HGLG11 (82%), HGRU11 (84%), AFHI11 (81%), RBVA11, HSLG11, KNCR11 (trava).

### Impacto se o CEO acatar o que proponho

| Bloco | Cascata | Após meus vetos |
|---|---|---|
| Ações (ITSA4 + PSSA3 + BBDC3) | R$ 34.686,03 | R$ 6.828,08 |
| FIIs | R$ 21.847,91 | **R$ 6.206,52** (Tijolo R$ 3.300,02 = ALZR11 985,00 + BTLG11 978,00 + PMLL11 979,60 + JSRE11 357,42; Papel R$ 2.906,50 = KNSC11 1.466,50 + HGCR11 1.440,00) |
| Internacional, Renda Fixa, Bitcoin | R$ 25.703,00; R$ 14.968,75; R$ 3.065,96 | iguais |
| **Comprado / Caixa** | R$ 100.271,65 / R$ 6,47 | **R$ 56.772,31 / R$ 43.505,81** |

Conferência da banda de Papel após os vetos: Tijolo = R$ 1.167,52 (existente) + R$ 3.300,02 = R$ 4.467,54; Papel R$ 2.906,50; Papel = **39,4%** dos FIIs (R$ 7.374,04), dentro do limite. O caixa de R$ 43,5 mil (43,4% da verba) é consequência de a política só admitir compra dentro do teto e de os FIIs dependerem de cobertura e P/VP não confirmados.

## Trava P/VP e fusão LVBI11-HGLG11

**Trava P/VP > 1,00 (Papel).**
- **KNCR11:** travado (P/VP ≈ 1,004; VP derivado de 103,88 ÷ 1,02: dado frágil). Nível 0. ✓
- **KNSC11 (0,96), CDII11 (0,91), IFRI11 (0,92), HGCR11 (0,92/0,86), JURO11 (0,93):** passam pela regra do dono (trava só se > 1,00). **Nenhum P/VP veio de informe primário**; vários sem data; o do JURO11 é derivado. Registro de risco, não é mais veto.
- **P/VP < 1,00 em Papel é leitura de crédito, não só desconto:** HGCR11 vendeu CRIs e subiu o caixa; JURO11 não distribuiu em novembro.
- **Limite de 40% do Papel:** cascata 39,98% ✓; **estrito 78,6% ✗** (conta em (d)).

**Fusão LVBI11 → HGLG11** (alerta permanente).
1. **Estado:** assembleias aprovaram em 30/12/2025; CVM dispensou o reembolso em 03/11/2026; condições cumpridas (06/11). **Faltam** data-base, relação de troca oficial, data de implementação e frações (agregadores/imprensa, sem FundosNet). Estimativa não oficial: ~0,728 cota de HGLG11 por LVBI11.
2. **Economia da troca (conta refeita):** troca por VP. LVBI11 a P/VP 0,851 (102,23 ÷ 120,08); HGLG11 a 0,867 (143,02 ÷ 165,02): R$ 104,1 de mercado por R$ 102,23 (0,728 × 143,02 = R$ 104,12): **ganho de ~1,8%**; o desconto relativo quase some e é sensível à data-base.
3. **Rendimento:** R$ 1,00 do LVBI11 inclui extraordinário; cobertura recorrente **78%**. HGLG11: 82%, reserva R$ 0,55/cota.
4. **Teto:** logística pós-aporte (BTLG11 R$ 2.640,60 + HGLG11 + LVBI11 + HSLG11) = R$ 2.962,06 (2,83%), longe de 15%.
5. **Resultado:** LVBI11 e HGLG11 seguem em **Nível 0**, sem compra, nos dois modos. ✓

## Saída do validador

Comando: `powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1 -SemRelatorio` (executado por mim após as gravações de 12:09; saída literal):

```
validar_dados: 1654 verificacoes em 15 acoes + 20 FIIs (11 em custodia + radar com dados completos)
AVISOS (nao reprovam; o Advogado do Diabo deve tratar):
  ! KLBN4 : payout DPA/LPA = 129% (> 100%)
  ! KLBN4 : ROE 12m (8.9%) x ROE 5a (28.9%) divergem > 10 p.p.
  ! VALE3 : ROE 12m (13.6%) x ROE 5a (30.4%) divergem > 10 p.p.
  ! SAPR4 : ROE 12m (4.2%) x ROE 5a (14.9%) divergem > 10 p.p.
RESULTADO: ZERO DIVERGENCIAS
```

**Leitura.** O aviso de VALE3 importa: a ação é comprada na cascata com Cerrado 5,9 e `roe5a` inflado. O validador **não cobre** `motor_aporte.js`, as simulações, o `limiteAporte`, as regras de cobertura e de Nível 2, o limite de 40% do Papel nem a coerência relatório × JSON (modificado pela última vez às 11:17). O "ZERO DIVERGENCIAS" **não impediu** as divergências de (f). Também não confere a fidelidade de LPA, VPA e DPA.

## Auditoria final da simulacao de R$ 100.000

Base: R$ 104.637,56 pós-aporte; verba R$ 100.278,12 (aporte + caixa R$ 278,12).

**(a) Sobra < R$ 100?**

| Modo | Distribuído | Sobra |
|---|---|---|
| Cascata | R$ 100.271,65 | **R$ 6,47** ✅ (lote) |
| Estrito | R$ 58.758,12 | **R$ 41.520,00** (39,7% do pós-aporte; banda do caixa 0–10%) — esperado, é o modo "sem Nível 2" |

Conferência da cascata: 34.686,03 + 14.968,75 + 25.703,00 + 21.847,91 + 3.065,96 = 100.271,65. O estrito reflete a política (sobra em caixa), mas fica acima da banda de 10% do caixa e sem regra de destino.

**(b) Tetos refeitos por mim.**

| Item | Cascata | Estrito |
|---|---|---|
| Maior ativo | IPCA+ 2045 R$ 7.484,39 (7,15%); IPCA+ 2035 R$ 7.484,36; VWO R$ 6.841,47 + 0 = 6,54%; EGIE3 R$ 6.576,45 (6,29%); CMIG4 R$ 6.490,94 (6,20%) | IPCA+ 2045 7,15%; VWO 6,54% |
| Violação de 10% (R$ 10.463,76)? | **Nenhuma** | **Nenhuma** |
| Energia Elétrica (EGIE3 + CMIG4 + ALUP4) | 6.576,45 + 6.490,94 + 2.595,06 = **R$ 15.662,45 (14,97%; folga R$ 33,18)** | R$ 410,66 (0,39%) |
| Bancos (ITSA4 + BBDC3 + BBAS3) | R$ 5.548,46 (5,30%) | R$ 3.202,38 (3,06%) |
| Mineração / Bebidas | VALE3 R$ 5.267,00 (5,03%); ABEV3 R$ 4.436,10 (4,24%) | R$ 57,25; R$ 79,50 |
| Shoppings (PMLL11 + HGBS11 + XPML11) | 1.077,56 + 2.242,68 + 2.157,60 = **R$ 5.477,84 (5,23%)** | R$ 1.145,52 (1,09%) |
| Logística | R$ 2.962,06 (2,83%) | R$ 419,26 |
| Renda Urbana (ALZR11 + RBVA11) | R$ 2.817,90 (2,69%) | R$ 197,80 |
| FI-Infra (CDII11 + IFRI11 + JURO11) | R$ 5.566,17 (5,32%) | idem (maior setor do estrito) |
| Papel (CRI) (KNSC11 + HGCR11) / Papel somado | R$ 3.635,22 (3,47%) / **R$ 9.201,39 (8,79%)** | idem |
| Violação de 15%? | **Nenhuma**; Energia no limite | **Nenhuma** |

Energia fica a **R$ 33,18** do teto e é dimensionada pelo teto setorial, não pela qualidade. O motor soma "setor" pelo rótulo e **não vê a exposição por transparência** (os FI-Infra têm debêntures de energia e saneamento).

**(c) As 5 classes nas metas 35/25/22/15/3?**

| Classe | Meta | Cascata | Estrito |
|---|---|---|---|
| Ações | 35% | **35,00%** (R$ 36.621,41) | 6,13% |
| Renda Fixa | 15% | **15,00%** (R$ 15.695,73) | 15,00% |
| Internacional | 25% | **25,00%** (R$ 26.159,39) | 25,00% |
| FIIs | 22% | **22,00%** (R$ 23.015,43) | 11,19% (R$ 11.705,93) |
| Bitcoin | 3% | **3,00%** (R$ 3.139,13) | 3,00% |

**Sim na cascata** (conferido por mim); no estrito, Ações e FIIs ficam abaixo da meta por falta de ativo dentro do teto. As metas de Ações e FIIs só fecham porque **R$ 30.204,03 (87% do aporte de Ações) entram acima do teto** e **todo o aporte de FIIs (R$ 21.847,91) está acima do teto Gordon**: a meta foi cumprida, a regra de compra da política (§4) não.

**(d) Papel ≤ 40% e Tijolo ≥ 60% do bloco FIIs pós-aporte (conta refeita).**
- **Cascata:** FIIs pós-aporte R$ 23.015,43. Papel = KNSC11 1.835,22 + IFRI11 1.838,55 + CDII11 1.873,62 + JURO11 1.854,00 + HGCR11 1.800,00 = **R$ 9.201,39 = 39,98%** ✅. Tijolo = R$ 13.814,04 = **60,02%** ✅ (R$ 1.167,52 existente + ALZR11 2.620,10 + BTLG11 2.542,80 + HGBS11 2.174,72 + XPML11 2.157,60 + KNRI11 1.814,28 + PMLL11 979,60 + JSRE11 357,42).
- **Estrito:** FIIs pós-aporte R$ 11.705,93; Papel R$ 9.201,39 = **78,6%** ❌; Tijolo R$ 2.504,54 = 21,4% ❌. **O limite não vale no estrito:** o motor calcula o teto do Papel como 40% da **meta da classe** (`capPapel = 0,40 × meta × Tn`, `motor_aporte.js` linha 51), não da composição real; ele só "passa" quando a classe é preenchida inteira. O relatório diz "Papel limitado a 40% da classe": **falso no estrito**.
- **O custo de passar na cascata:** os 60% de Tijolo só existem porque entram **R$ 11.309,50 de Tijolo acima do teto** e com cobertura 85–97% (ALZR11, BTLG11, HGBS11, XPML11, KNRI11). Com os vetos propostos, a banda continua cumprida (39,4%).

**(e) Os 7 ETFs têm peso?** **Sim, e distintos.** `pesoAnticiclico` em `carteira_dados.json`: VWO 25, VEA 21, IXC 15, VOO 13, IAU 11, SPHQ 9, XLP 6 (soma 100; todos diferentes). Resultado: VWO R$ 6.841,47; VEA R$ 5.746,84; IXC R$ 4.104,88; VOO R$ 3.557,57; IAU R$ 3.010,25; XLP R$ 1.641,95; SPHQ R$ 800,04. Os valores efetivos **não** reproduzem os pesos de entrada: o limite parcial do SPHQ (R$ 800,04 contra os 9% = ~R$ 2.313) devolve R$ 1.513 aos demais (VWO fica em 26,6% do bloco e não em 25%). Quantidades fracionárias (22,229374 cotas de VWO etc.) dependem de corretora com fracionário.

**(f) Fonte única (relatório × JSON × app).**
1. **Relatório fora da simulação de 12:09** (relatório 11:57; simulações 12:09:18/22): o relatório traz IXC **13,492221 cotas, R$ 4.394,64**, contra **12,602624, R$ 4.104,88** no JSON; mantém o **XLP na lista de Nível 0** ("veto... card 05 recomenda AGUARDAR") enquanto a simulação o **compra** (R$ 1.641,95); totais **R$ 100.271,66 e sobra R$ 6,46** contra **R$ 100.271,65 e R$ 6,47**; estrito **R$ 58.758,13 e sobra R$ 41.519,99** contra **R$ 58.758,12 e R$ 41.520,00**. O boletim e o alerta repetem os números de 11:57. Os números parecem copiados à mão de uma rodada anterior.
2. **Rótulo "Nível 1":** o texto do relatório define Nível 1 como "abaixo do teto", mas a regra do dono torna "Nível 1" sete compras de FII acima do teto (de +3,5% a +51,5%).
3. **Texto "Papel limitado a 40%":** verdadeiro só na cascata (ver (d)).
4. **App:** `relatorio()` agora usa `P.compras` para separar "fora do radar" (item 5): corrigido. Ainda imprime "banda" ao lado da meta, e `resumo()`/`gerarAlertas()` calculam sobre o patrimônio atual enquanto o motor usa o pós-aporte; não verifiquei se o app expõe o modo estrito.
5. **Preço:** o motor (linha 30) usa `precoVivo` se existir, e o CLAUDE.md manda usar `preco` do Comitê; coincidem só porque `precoVivo` está vazio.
6. **Política × código:** `01_POLICY.md` (09:35) não cita Nível 2, meta como alvo, regra do P/VP do Papel, limite de 40%, `limiteAporte` nem cobertura. Os pesos dos ETFs vêm do card 05 (11:56) e o card 05 ainda traz o IXC a 54,65, enquanto o `premissas.json` usa 58,25 (iShares).
7. **Validador:** não cobre nada disso.

## Contradições entre pareceres

1. **Ações de Nível 2 (EGIE3, CMIG4, VALE3, ABEV3, ALUP4, WEGE3, FLRY3):** AGUARDAR nos cards 02 e 03 × compra de R$ 27.857,95 (R$ 30.204,03 menos BBDC3). ABEV3: COMPRAR no card 02, AGUARDAR no card 03 (máx. 7,85 × 15,90).
2. **VALE3 × PETR4/KLBN4:** mesma nota 5,9; VALE3 comprada, as outras em Quarentena.
3. **Card 04 × motor:** AGUARDAR em 5 Tijolo (ALZR11, BTLG11, HGBS11, XPML11, KNRI11) e 4 Papel (KNSC11, CDII11, IFRI11, JURO11) × compra de R$ 11.309,50 + R$ 7.401,39 (Papel exceto HGCR11). Card 04 recomendou 65/35; o motor leva a 40%.
4. **JURO11:** card 04 "sem distribuição em novembro" × cobertura 100% e compra de R$ 1.854,00.
5. **Card 05 × motor:** XLP "AGUARDAR, peso 4" × compra de R$ 1.641,95 (peso 6); IXC 54,65 × 58,25; RF 2032 + 2045 × 2035 + 2045.
6. **Relatório/boletim/alerta × simulações de 12:09:** divergências de (f).1.
7. **2ª quarentena consecutiva:** KLBN4, SAPR4, RBVA11, HSLG11 e PETR4 em Quarentena em 01/12 e 03/12; política §5 pede Bull vs Bear. Sem registro.

## Pontos que o CEO deve corrigir antes de publicar

1. **Regenerar relatório, boletim e alerta a partir das simulações de 12:09** (IXC, XLP, totais e sobra). Não copiar números à mão; gerar a partir de `simulacao_dia25*.json`.
2. **Corrigir o limite de 40% do Papel:** calcular sobre a composição real pós-aporte (e não sobre a meta da classe) ou retirar a afirmação do relatório para o modo estrito (hoje 78,6%).
3. **Justificativa escrita para os 5 novos Níveis 2 de Tijolo** (ALZR11, BTLG11, HGBS11, XPML11, KNRI11); a do relatório cobre ações e Papel. Meus vetos: VETA HGBS11, XPML11, KNRI11; REBAIXA ALZR11 (100 cotas) e BTLG11 (10 cotas).
4. **Responder por escrito** (já feito no relatório para ações e Papel) e manter a justificativa por ativo: VETA em EGIE3, CMIG4, VALE3, ABEV3, ALUP4, WEGE3, FLRY3, CDII11, IFRI11, JURO11.
5. **VALE3:** tratar a nota 5,9 como PETR4 e KLBN4 (Quarentena, política §5) ou justificar o tratamento diferente.
6. **Rótulo:** definir "Nível 1" como "abaixo do teto **ou** P/VP ≤ 1,00" no relatório e no motor.
7. **Cobertura:** não tratar `rec = pago` como cobertura de 100% (Papel, PMLL11, JSRE11); marcar como NC.
8. **Caixa:** definir onde ficam R$ 41,5 mil (estrito) ou R$ 43,5 mil (com meus vetos) e o gatilho de liberação.
9. **Escrever na política** o Nível 2, a meta como alvo, a regra do P/VP do Papel, o limite de 40%, o `limiteAporte` e o modo estrito.
10. **Preço e validador:** o motor deve usar `preco` do Comitê; incluir motor, simulações e coerência relatório × JSON no `validar_dados.ps1`.
11. **Antes da ordem real:** LPA recorrente de PSSA3 (≥ R$ 5,0); P/VP e VP de HGCR11, KNSC11, CDII11, IFRI11 e JURO11 em informe primário; preço do PMLL11; LPA de EGIE3 depois do aumento de capital.
12. **Quarentenas:** registrar o Bull vs Bear (KLBN4, SAPR4, RBVA11, HSLG11, PETR4) ou a exceção.

## FIM DO PARECER
