# PARECER 06 — ADVOGADO DO DIABO & AUDITORIA (Comitê Mensal, 03/12/2026 — rodada dia 25, 2ª passada: estado final após os vetos)

**Escopo e limites.** Reli `CLAUDE.md`, `01_POLICY.md`, os pareceres 02 a 05 desta rodada, `premissas.json` e `carteira_dados.json` (gravados 11:26), `motor_aporte.js` (11:26), `saida/simulacao_dia25.md/.json` (modo **cascata**) e `saida/simulacao_dia25_estrito.md/.json` (modo **estrito**, sem Nível 2). Não editei nenhum arquivo de dados nem o relatório. Sem pesquisa web (a ordem a dispensou); as contas abaixo foram refeitas por mim. Os dados de mercado dos cards 02 a 05 vêm de agregadores e imprensa, **NÃO CONFIRMADOS em RI/FundosNet**.

**Conclusão curta.**
- Os vetos acatados pelo CEO funcionaram: nenhum ativo de Nível 0 é comprado, o Papel sem P/VP oficial saiu, os limites parciais (`limiteAporte`) aparecem no motor e nenhum ativo ou setor passa do teto, nos dois modos.
- **O modo estrito é publicável do ponto de vista do Advogado.** Todas as suas compras são MANTÉM.
- **O modo cascata não é publicável como está.** O veto a vários ativos concentrou a sobra do Nível 2 em **BBDC3 (R$ 4.992,24; o dobro da 1ª passada)**, e a cascata entre classes leva Renda Fixa, Internacional e Bitcoin a **20%, 30% e 4%**, ou seja, até o máximo da banda e acima da meta, o que a política não manda fazer.
- **Pendências que ainda impedem publicar:** (i) BBDC3 só entra com justificativa escrita do CEO; (ii) `relatorio_aporte_mensal.md` (09:55) e o `boletim` ainda falam em aporte de R$ 1.000 e "nenhum COMPRAR"; (iii) a sobra em caixa, de R$ 11,2 mil (cascata) a R$ 23,6 mil (estrito), fica acima da banda de 10% do caixa e não tem regra de destino.

## Parecer do Advogado do Diabo

Uma linha por ativo comprado em **qualquer** dos dois modos. Valores: cascata / estrito. N1/N2 = nível do motor.

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **Tesouro IPCA+ 2045** (N1; R$ 5.100,35 / R$ 3.734,36) | Taxa com duas leituras; na cascata o valor passa da necessidade da classe. | 7,09% (principal, `premissas.json`, PU 1.362,31) × 7,15% (radar RF e card 05); acima do gatilho de 7,0%. Cascata: 9,33% do patrimônio, sob o teto de 10% por título, mas leva RF a **20,00%** (meta 15%). | **MANTÉM** no estrito (R$ 3.734,36); na cascata, **VETA o excesso de R$ 1.366,00** |
| **Tesouro IPCA+ 2035** (N1; R$ 5.100,20 / R$ 3.734,30) | O card 05 trata o 2035 como "NC" e recomendou 2032 + 2045; o motor usa 2035 + 2045. | `premissas.json`: 7,40% (Tesouro Transparente 02/12, PU 2.627,75); a política §3 manda dividir entre 2035 e 2045. | **MANTÉM** no estrito; excesso da cascata (R$ 1.365,90) **VETA** pelo mesmo motivo |
| **VWO** (N1; R$ 4.273,37 / R$ 3.502,01) | Concentração em China, dólar forte com Fed em alta; cascata excede a classe. | Card 05: rank 1, −10,6% da máxima, P/L 14,8, taxa 0,06% (data 27/02). Cascata leva Internacional a **30,00%** (meta 25%). | **MANTÉM** no estrito; excesso da cascata **VETA** |
| **VEA** (N1; R$ 4.273,37 / R$ 3.502,01) | Idem; máxima de agregador. | Card 05: rank 2, −7,6% (máxima 25/08 Vanguard, preço Yahoo 03/12), P/L 15,4. | **MANTÉM** no estrito; excesso **VETA** |
| **ITSA4** (N1; R$ 2.726,00 / R$ 2.726,00; 200 cotas) | Folga de 1,4% ao teto; DCF do motor (16,26) acima do card 03 (15,60). | Preço 13,63 × teto 13,82. Com o DCF do card 03 e margem de 15% o máximo seria 13,26, abaixo do preço. Limite parcial de R$ 2.726 registrado (`limiteAporte`); pós-aporte 5,14% (R$ 2.807,78). Qualidade alta (Itaú ROE 23,6%, Cerrado 10/10). | **MANTÉM** (ordem limitada em R$ 13,82; se o preço passar disso, vira N2 e deve esperar) |
| **IXC** (N1; R$ 2.314,74 / R$ 1.896,92) | **Preço com conflito de 8,8% entre fontes.** | Card 05: 54,65 (CNBC) × 59,45–59,68 (outras). Se o preço real for ~59,5, a quantidade do estrito (6,207484) custa ~R$ 2.065 (+R$ 168) e o "−15% da máxima" vira −7,6%. Taxa NC. | **MANTÉM com condição:** só executar depois de confirmar o preço; dimensionar pelo preço confirmado. Excesso da cascata **VETA** |
| **VOO** (N1; R$ 2.314,74 / R$ 1.896,92) | S&P 500 caro (P/L 12m 22,9) com Fed em alta; fração de 0,50 cota. | Card 05: "dose menor"; base do Comitê 675,90 × mercado 669,79 a 679,17; exige corretora com fracionário. | **MANTÉM** (estrito); excesso da cascata **VETA** |
| **IAU** (N1; R$ 1.958,63 / R$ 1.605,09) | Máxima de 52 semanas e taxa NC; ativo sem fluxo de caixa. | Card 05: máxima NC, taxa 0,25% NC; hedge cambial coerente com a classe. | **MANTÉM** (estrito); excesso **VETA** |
| **SPHQ** (N1; R$ 800,04 / R$ 800,04) | Card 05: AGUARDAR "compra reduzida"; preço de mercado do dia NC; sobrepõe o VOO. | Limite parcial de R$ 800,04 registrado e respeitado nos dois modos; pós-aporte 2,04%. | **MANTÉM** (REBAIXA acatada) |
| **BTC** (N1; R$ 2.112,33 / R$ 1.565,96) | Na cascata, 4,00% (**o máximo da banda**, 1 p.p. acima da meta) num ativo que cai ~6% num dia. | Card 05: classe em 1,58%, meta 3%, teto 4%; preço-base do Comitê (US$ 60.636) acima do mercado (US$ 56.033 a 60.047). | **MANTÉM** no estrito (3,00%, em 2–3 parcelas); excesso da cascata (R$ 546,37) **VETA** |
| **PSSA3** (N1; R$ 1.756,00 / R$ 1.756,00; 40 cotas) | LPA reportado sustenta o teto. | Card 02: recorrente 3T26 −14,3% (R$ 712,7 mi). Card 03: com LPA 4,40 o máximo cai a ~R$ 35 e vira AGUARDAR. Teto 50,00 (Bazin, DPA 3,00 com extras possíveis). Pós-aporte 3,29%. Limite parcial de R$ 1.756 acatado. | **MANTÉM** (REBAIXA acatada), com **condição:** o LPA recorrente do 3T26 tem de ser conferido no RI antes da ordem; abaixo de R$ 5,0, vira AGUARDAR |
| **BBDC3** (**N2**; R$ 4.992,24 / —; 366 cotas) | Compra **acima do teto**, moat Fraco, ROE 5a < 15%, crédito piorando; na cascata é o **único ativo de Ações que sobra para receber o excesso** e pula de R$ 2.346 para R$ 4.992 (posição de R$ 5.060,44, 9,26%). | Preço 13,64 × teto 13,47 (+1,3%). Veredito do motor: **MANTER**; "sem margem de segurança de 20%". Buffett 6,3 (moat Fraco), `roe5a` 12,8%, lucro estável 5a falso. Card 02: AGUARDAR ("duas leituras com ROE > 15% sem piora de crédito"); inadimplência 4,6%, provisões +24%. Card 03: AGUARDAR. Bancos vai a **R$ 8.194,62 (14,998%; folga de R$ 1,01 ao teto de 15%)**. O CEO não aplicou `limiteAporte` ao BBDC3. | **VETA** (mantenho; a cascata concentrou dinheiro no banco mais fraco da lista) |
| **PMLL11** (**N2**; R$ 979,60 / —; 10 cotas) | 3,5% acima do teto; preço sem data; RBR Malls e troca de administrador; **cobertura de 100% pode ser dado de entrada, não medido.** | Preço 97,96 × teto 94,63. Card 04: COMPRAR (com ressalva), P/VP 0,82 (nota 9,23), vacância 3,8%. `rec` 1,00 = `pago` 1,00 vem de `premissas.json`, "NAO CONFIRMADO". Limite parcial de R$ 979,60 acatado (pós-aporte R$ 1.077,56, 1,97%). | **MANTÉM** (R$ 979,60, 10 cotas), em uma ordem à parte e só se o informe de outubro confirmar o recorrente |
| **JSRE11** (**N2**; R$ 357,42 / —; 6 cotas) | **32,6% acima do teto**; desconto de 41% sobre o VP pode ser laudo; fundo de fundos; liquidez baixa. | P/VP 0,59 (59,57 ÷ 101,74); teto 44,94; 18,5% do PL em cotas de FIIs; liquidez ~R$ 3,7 mi/dia (estimada). Cobertura 100% (rec = pago = 0,50, de `premissas.json`, NC). Card 04: COMPRAR. Posição pequena (R$ 476,56 pós-aporte, 0,87%). | **MANTÉM**, sob ressalva (é o N2 mais distante do teto; só pelo tamanho de teste e porque o card 04 recomenda) |

**Nível 2 restante (BBDC3, PMLL11, JSRE11): mantém ou veta?** **BBDC3: veta.** PMLL11 e JSRE11: **mantêm**, no tamanho limitado que o CEO fixou, porque somam R$ 1.337,02 (2,4% da verba), os cards 04 os recomendam e a cobertura é de 100%. O dado que os libera (`rec = pago`) é o mesmo que o validador não confere; por isso a ordem real exige o informe primário.

**Ativos bloqueados e que continuam bloqueados (concordo):** BBSE3, PETR4, VALE3, BBAS3, SAPR4, KLBN4, HGCR11, JURO11, KNCR11 (trava), KNSC11, CDII11, IFRI11, LVBI11, HGLG11, HGRE11, BTLG11, HGBS11, ALZR11, KNRI11, XPML11, HGRU11, RBVA11, HSLG11, AFHI11, XLP. A regra nova de **cobertura < 100% = Nível 0** é boa e cumpre o que pedi: derrubou 9 dos 14 FIIs que a 1ª passada comprava por cascata. Ressalva: HSLG11 aparece com cobertura de 95% e XPML11 com 93%, mas ambas as `rec` são NC (a de XPML11 é o piso da faixa projetada).

## Trava P/VP e fusão LVBI11-HGLG11

**Trava P/VP > 1,00 (Papel).**
- **KNCR11:** travado (P/VP ≈ 1,004, VP derivado de 103,88 ÷ 1,02). Nível 0 nos dois modos. ✓ O dado é frágil (VP não confirmado): qualquer VP real acima de 102,29 libera a trava.
- **KNSC11 (0,958), CDII11 (0,908), IFRI11 (0,923):** agora Nível 0 pelo mesmo critério de HGCR11 e JURO11 ("P/VP de agregador, sem data = não confirmado", política §4 e `fiis.obs`). **Corrigido.** Nenhum Papel é comprado nos dois modos: Papel pós-aporte = 0% dos FIIs.
- **Banda Tijolo × Papel:** com Papel em 0%, o neutro de 30% não é preenchido. Isso é coerente com `fiis.obs` ("30% reservado, sem distribuição por nota até o informe liberar a trava"). Para liberar, o CEO precisa dos informes mensais de HGCR11, KNSC11, CDII11 e IFRI11 (VP e LTV) e uma checagem de crédito.
- **Risco para o CEO:** o P/VP 1,004 do KNCR11 e o 0,958 do KNSC11 oscilam em torno de 1,00; quando abrir a trava, o preço pode já ter mudado.

**Fusão LVBI11 → HGLG11** (alerta permanente).
1. **Estado:** assembleias aprovaram em 30/12/2025; CVM dispensou o reembolso em 03/11/2026; condições cumpridas (fato relevante de 06/11). **Faltam** data-base, relação de troca oficial, data de implementação e frações (card 04, agregadores/imprensa, nada de FundosNet). Estimativa não oficial: ~0,728 cota de HGLG11 por LVBI11.
2. **Economia da troca (conta refeita):** troca por VP. LVBI11 a P/VP 0,851 (102,23 ÷ 120,08), HGLG11 a 0,867 (143,02 ÷ 165,02): o titular do LVBI11 recebe R$ 120,08 de VP em cotas que valem 0,867 do VP, ou R$ 104,1 de mercado por R$ 102,23 (conferência: 0,728 × 143,02 = R$ 104,12): **ganho de cerca de +1,8%**; o desconto relativo quase some. É pequeno e sensível à data-base.
3. **Rendimento:** R$ 1,00 do LVBI11 (pgto 07/12) inclui extraordinário de venda de ativo; recorrente 0,78 (cobertura **78%**). HGLG11: cobertura 82%, reserva de R$ 0,55/cota.
4. **Vacância e teto:** vacância consolidada sobe levemente (0% × 2,9%); logística (HGLG11 + LVBI11 + BTLG11 + HSLG11) pós-aporte fica só nos R$ 419,26 atuais (0,77%) nos dois modos, sem risco de teto setorial.
5. **Resultado desta rodada:** **LVBI11 (veto de fusão e cobertura 78%) e HGLG11 (cobertura 82%) estão em Nível 0**; nenhuma compra nos dois modos. ✓ Manter até sair a relação de troca oficial e a cobertura do HGLG11 passar de 100%.

## Saída do validador

Comando: `powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1 -SemRelatorio` (executado por mim após as gravações de 11:26; saída literal):

```
validar_dados: 1654 verificacoes em 15 acoes + 20 FIIs (11 em custodia + radar com dados completos)
AVISOS (nao reprovam; o Advogado do Diabo deve tratar):
  ! KLBN4 : payout DPA/LPA = 129% (> 100%)
  ! KLBN4 : ROE 12m (8.9%) x ROE 5a (28.9%) divergem > 10 p.p.
  ! VALE3 : ROE 12m (13.6%) x ROE 5a (30.4%) divergem > 10 p.p.
  ! SAPR4 : ROE 12m (4.2%) x ROE 5a (14.9%) divergem > 10 p.p.
RESULTADO: ZERO DIVERGENCIAS
```

**Leitura.** KLBN4, VALE3 e SAPR4 estão em Nível 0 (os avisos não afetam compra). **O validador não cobre** `motor_aporte.js`, `limiteAporte`, `simulacao_dia25*.json`, a regra de cobertura nem as somas por ativo e setor (`validar_dados.ps1` foi modificado pela última vez às 11:17, antes das mudanças do motor). Portanto o "ZERO DIVERGENCIAS" atesta o valuation, **não** o plano de aporte. E confere consistência aritmética, não a fidelidade de LPA, VPA e DPA (derivados do Fundamentus).

## Auditoria da simulacao do dia 25 (2a passada)

Base: patrimônio R$ 4.637,56 + aporte R$ 50.000,00 = **R$ 54.637,56**; verba investível R$ 50.278,12 (inclui o caixa de R$ 278,12); teto por ativo R$ 5.463,76; teto por setor R$ 8.195,63.

**(a) Sobra não alocada.** Nenhum dos dois modos zera a sobra, e isso é diferente da 1ª passada (−R$ 0,01):

| Modo | Distribuído | Sobra (caixa) | % do pós-aporte | Banda do caixa (0–10%) |
|---|---|---|---|---|
| Cascata | R$ 39.059,03 | **R$ 11.219,09** | 20,5% | **fora (acima)** |
| Estrito | R$ 26.719,61 | **R$ 23.558,51** | 43,1% | **fora (acima)** |

Conferência: 9.474,24 + 10.200,55 + 15.934,89 + 1.337,02 + 2.112,33 = 39.059,03 (cascata); 4.482,00 + 7.468,66 + 13.202,99 + 0 + 1.565,96 = 26.719,61 (estrito). O motor marca ❌ nos dois, e está correto. **Isso não é erro de política:** o `01_POLICY.md` §4 manda deixar em caixa o que não couber. Mas o caixa passa muito da banda de 10% e **não há regra de destino**: o CEO deve registrar onde o dinheiro espera (por exemplo, Tesouro Selic/CDB de liquidez diária, contado como caixa e não como Renda Fixa; a política §3 só autoriza Selic/CDI como reserva tática de até ~5%) e o gatilho para liberá-lo (preço ≤ teto, trava de Papel liberada pelo informe, relação de troca).

**(b) Tetos por ativo e por setor, refeitos nos dois modos.**

| Item | Cascata | Estrito |
|---|---|---|
| **Maior ativo** | Tesouro IPCA+ 2045 R$ 5.100,35 + 0 atual = 9,33%; IPCA+ 2035 R$ 5.100,20 = 9,33%; **BBDC3 R$ 5.060,44 = 9,26%**; VWO/VEA R$ 4.273,37 = 7,82% | IPCA+ 2045/2035 R$ 3.734,36/3.734,30 = 6,83%; VWO/VEA R$ 3.502,01 = 6,41% |
| **ITSA4** | R$ 2.807,78 (5,14%) | idem |
| **PSSA3** | R$ 1.799,90 (3,29%) | idem |
| Violação de 10%? | **Nenhuma** (folga de BBDC3: R$ 403,32) | **Nenhuma** |
| **Bancos** (ITSA4 + BBDC3 + BBAS3) | 2.807,78 + 5.060,44 + 326,40 = **R$ 8.194,62 = 14,998% (folga R$ 1,01)** | 2.807,78 + 68,20 + 326,40 = R$ 3.202,38 = 5,86% |
| Seguros (PSSA3 + BBSE3) | R$ 1.836,55 (3,36%) | idem |
| Shoppings (PMLL11 + HGBS11) | R$ 1.145,52 (2,10%) | R$ 165,92 (0,30%) |
| Lajes (JSRE11 + HGRE11) | R$ 590,77 (1,08%) | R$ 233,35 (0,43%) |
| Violação de 15%? | **Nenhuma**, mas **Bancos no limite** | **Nenhuma** |

Na cascata, Bancos fica a **R$ 1,01** do teto e BBDC3 chega a 9,26%; BBDC3 sobe de preço 0,02% e o setor passa de 15%. Na cascata, **três ativos (IPCA+ 2045, IPCA+ 2035, BBDC3) estão acima de 9%**, na faixa amarela (> 8,5%). O estrito não tem nenhuma faixa amarela.

**Classes pós-aporte (violação da política: aporte só em classe abaixo da meta):**

| Classe | Meta | Cascata | Estrito | Observação |
|---|---|---|---|---|
| Ações | 35% (30–40) | 20,88% | 11,75% | abaixo da banda nos dois (falta de ativo dentro do teto) |
| Renda Fixa | 15% (10–20) | **20,00%** | 15,00% | cascata: **+R$ 2.731,90 acima da meta**, no máximo da banda |
| Internacional | 25% (20–30) | **30,00%** | 25,00% | cascata: **+R$ 2.731,89 acima da meta**, no máximo da banda |
| FIIs | 22% (17–27) | 4,58% | 2,14% | abaixo da banda nos dois |
| Bitcoin | 3% (2–4) | **4,00%** | 3,00% | cascata: **+R$ 546,37 acima da meta**, no máximo da banda |

A cascata entre classes joga R$ 6.010 em classes que já estão na meta ou acima (RF, Internacional, Bitcoin), todas no **máximo da banda**; qualquer queda das demais classes as coloca fora da banda. O card 05 manda: "a sobra volta ao caixa, e **não** deve ir para classe acima da meta". **O modo estrito leva as três classes exatamente à meta (15,00%, 25,00%, 3,00%).**

**(c) Notas e preços-teto de 19 FIIs + IFRI11 e dos 7 ETFs.**
- **FIIs:** 19/19 têm nota e teto (motor), e apenas **dois** passam todos os filtros: **PMLL11** (nota 9,23, preço 97,96, teto 94,63) e **JSRE11** (nota 9,23, preço 59,57, teto 44,94). Os outros 18 estão em Nível 0 (quarentena, trava, vetos, cobertura < 100%, Cerrado < 9).
- **Fragilidade do filtro novo:** a cobertura de 100% de PMLL11 e JSRE11 vem de `rec = pago` (1,00 e 0,50) em `premissas.json`, marcados NC pelo card 04. O filtro de cobertura depende do dado que ninguém confirmou. HSLG11 (95%) e XPML11 (93%) ficam bloqueados por `rec` igualmente NC.
- **Nota de FII só reflete o Cerrado:** 9,23 idêntica para PMLL11, JSRE11, IFRI11, KNSC11, CDII11 e HGRE11 (12/13 pontos). Nos fundos de radar o `cerrado11` é **provisório**.
- **Preços sem data ou velhos:** BTLG11, ALZR11, KNRI11, PMLL11, KNSC11 (sem data), HGBS11 (outubro), HGRE11 e HSLG11 (`premissas.json`; o primeiro com último achado de 05/08) e JURO11 (derivado). Entre os dois comprados, **PMLL11 tem preço "data n/i"**; o lote de 10 cotas parte desse preço.
- **ETFs:** 7/7 com nota e preço; XLP bloqueado (card 05 AGUARDAR). **Não há teto de preço para ETF** (o motor usa o peso anticíclico do card 05). Preço de IXC em conflito; SPHQ de mercado NC; VOO com base do Comitê dentro da faixa de mercado (669,79 a 679,17).
- **Tetos de ações:** coerentes com a política §4 (menor entre Bazin e DCF × (1 − margem dinâmica)): ITSA4 13,82 = 16,26 × 0,85; PSSA3 50,00 (Bazin); BBDC3 13,47 = 16,84 × 0,80. O ponto fraco é a entrada (LPA reportado de PSSA3; DCF do motor × DCF do card 03).

**(d) Fonte única de verdade.**
1. **Melhorou:** vetos e `limiteAporte` agora estão na fonte (`premissas.json` → `valuation.ps1` → `carteira_dados.json`), e o motor os lê (`motor_aporte.js`, linhas 46–47 e 66). Os dois modos usam o mesmo arquivo; a regra de cobertura e o modo estrito (`inp.estrito`) existem no mesmo motor que o `app.js` chama.
2. **Preço:** `motor_aporte.js` (linha 29) ainda usa `precoVivo` quando existe, e o `CLAUDE.md` manda usar o preço-base do Comitê (`preco`) no valuation e `precoVivo` só para patrimônio. As simulações coincidem porque `precoVivo` está vazio no arquivo. **No app, com cotação ao vivo, os níveis e os lotes mudam** (ITSA4 com folga de 1,4%: se subir, deixa de ser N1; BBDC3 e PMLL11 já são N2).
3. **Relatório e boletim desatualizados:** `relatorio_aporte_mensal.md` (modificado 09:55:08) não tem simulação, e `carteira_dados.json → boletim` ainda diz "Aporte de R$ 1.000: Internacional R$ 908,52 e Bitcoin R$ 91,48; Ações e FIIs: R$ 0,00", e o alerta `comite-2026-12-03` repete isso. Isso contradiz as duas simulações (R$ 39.059,03 e R$ 26.719,61 comprados).
4. **Dois planos no ar:** o card 05 (base R$ 4.638,85; Ações R$ 17.188,22, FIIs R$ 10.851,74, Internacional R$ 13.203,32) e o motor (base R$ 4.637,56). No estrito, Internacional bate com o card 05 (R$ 13.202,99 × R$ 13.203,32) e RF também (R$ 7.468,66 × R$ 7.468,85); Ações e FIIs diferem por construção (tetos e vetos).
5. **Cálculo duplicado:** `app.js` mantém `resumo()` e `gerarAlertas()` próprios para classe, setor e ativo, sobre o patrimônio atual, enquanto o motor usa o pós-aporte. São duas implementações do teto; hoje não divergem de forma visível, mas nada as compara.
6. **Regras no código, fora da política escrita:** `NF_MIN2 = 7,5`, a penalização `1/(1 + 10d)`, a cascata entre classes até a banda máxima, o gate de Cerrado FIIs ≥ 9/13, a regra de cobertura < 100% e o `limiteAporte`. O `01_POLICY.md` não os cita. O CEO disse que o dono da carteira especificou o Nível 2; isso precisa estar **escrito na política** (com a distância máxima ao teto: hoje permite +60%).
7. **Validador:** não cobre motor nem simulação (última modificação 11:17).

**(e) Nível 2 restante e Nível 1 que viole a política.**
- **Nível 2 restante (cascata):** BBDC3 (veta), PMLL11 (mantém) e JSRE11 (mantém, ressalvado). **O efeito perverso:** como os demais FIIs e ações ficaram em Nível 0 ou no limite, a sobra de Ações caiu inteira no BBDC3, que levou R$ 4.992,24 contra R$ 2.346,08 na 1ª passada. A penalização de distância não protege, porque BBDC3 está só 1,3% acima do teto; o filtro de qualidade (Buffett 6,3, moat Fraco) não existe no motor, que só exige Cerrado ≥ 7 e NF ≥ 7,5.
- **Nível 1 que viole a política:** nenhum viola diretamente. PSSA3 e ITSA4 satisfazem o §4 (preço ≤ teto). As condições são as do quadro: PSSA3 depende do LPA recorrente, ITSA4 tem folga de 1,4%. **Na cascata, Renda Fixa, Internacional e Bitcoin recebem valores acima da meta; isso viola a regra de rebalanceamento por aporte (só classe abaixo da meta).**
- **Concentração:** no estrito, Ações compra só ITSA4 (R$ 2.726,00; 60,8%) e PSSA3 (R$ 1.756,00; 39,2%) = R$ 4.482,00, 11,75% do patrimônio. A classe fica concentrada em dois nomes e Bancos + Seguros é todo o risco de ações; a carteira atual (WEGE3, CMIG4, KLBN4 etc.) já é pequena. Não é violação (os tetos estão longe), é um fato que o CEO deve ver.

## Contradições entre pareceres

1. **PSSA3:** card 02 AGUARDAR (recorrente −14,3%) × card 03 COMPRAR (condicionado a LPA recorrente ≥ 5,0) × motor N1 (R$ 1.756,00 após o REBAIXA).
2. **ABEV3:** card 02 COMPRAR (Buffett 7,7, recompra de 190 mi de ações) × card 03 AGUARDAR (preço 15,90 × máximo 7,85). O motor não compra (NF 5,21; teto 7,62), certo; o COMPRAR do card 02 contraria a política §4 (preço ≤ teto).
3. **PETR4:** card 02 sugere Quarentena × card 03 COMPRAR × `carteira_dados.json` Quarentena (Cerrado 5,9). Motor: Nível 0, de acordo com o card 02.
4. **Margem dinâmica e DCF:** card 03 dá 10% a ITSA4 (moat Médio e Buffett 7,5 no card 02, que pede 15%) e usa DCF 15,60 contra 16,26 do motor ("motor reproduzido"). Quem decide é o motor; o parecer não o reproduz.
5. **Card 04 × motor (FIIs):** a 1ª passada do motor comprava 12 fundos contra o card 04. Agora só PMLL11 e JSRE11 (COMPRAR no card 04) são comprados; **resolvido**.
6. **Card 05 × motor (aporte):** o card 05 diz que aporte + caixa levam as cinco classes exatamente à meta e que a sobra volta ao caixa. O **estrito** confirma isso para RF, Internacional e Bitcoin (15,00%, 25,00%, 3,00%). A **cascata** o contradiz (20%, 30%, 4%). O card 05 diz que o caixa "cumpre a reserva tática" e os dois modos zeram o caixa (R$ 278,12 vira investimento; depois a sobra volta como caixa de R$ 11 a 24 mil: a reserva existe, mas por outro motivo).
7. **Card 05 × motor (RF):** recomenda IPCA+ 2032 + 2045; o motor usa 2035 + 2045 (`pesoRF` do 2032 = 0). Card 05 trata o 2035 como "NC"; `premissas.json` traz 7,40% oficial.
8. **Card 05 × motor (ETFs):** SPHQ AGUARDAR e XLP AGUARDAR no card 05; XLP agora bloqueado, SPHQ limitado a R$ 800,04: **resolvido** pelo CEO. IXC mantém o conflito de preço.
9. **Base de patrimônio:** R$ 4.638,85 (card 05) × R$ 4.637,56 (carteira e simulações).
10. **2ª quarentena consecutiva:** KLBN4, SAPR4, RBVA11 e HSLG11 já estavam em Quarentena no Comitê de 01/12 e seguem. A política §5 pede parecer Bull vs Bear para "2 comitês seguidos". O card 02 pediu ao CIO que checasse; não vi registro. Não afeta compra (todos Nível 0), mas afeta a decisão sobre o ativo (KLBN4 pesa ~9% da carteira atual).
11. **Boletim × simulação:** boletim fala em aporte de R$ 1.000; as simulações em R$ 50.000.

## Pontos que o CEO deve corrigir antes de publicar

1. **Publicar o modo estrito** (ou, se preferir a cascata, escrever a justificativa e **excluir o BBDC3 e o excesso de RF, Internacional e Bitcoin**). Pela regra de CLAUDE.md não se publica compra vetada sem justificativa escrita do CEO: o único veto pendente nos ativos comprados é o do **BBDC3** (cascata).
2. **Limitar o BBDC3 ou bloqueá-lo:** se o CEO mantiver o Nível 2, aplicar `limiteAporte` ao BBDC3 (por exemplo, o mesmo de R$ 1.000 que cabe no teto de qualidade) e vetar `vetoAdvogado`; hoje o limite não existe e Bancos fica a R$ 1,01 do teto de 15%.
3. **Cascata entre classes:** alterar o motor para que a sobra de uma classe nunca vá para classe na meta ou acima (a política e o card 05 dizem isso). Hoje RF, Internacional e Bitcoin chegam ao **máximo da banda** com R$ 6.010 acima da meta.
4. **Regenerar relatório, boletim e alerta** a partir do motor (`relatorio_aporte_mensal.md` está de 09:55 e fala em R$ 1.000 e "nenhum COMPRAR"). O relatório deve trazer a seção `## Parecer do Advogado do Diabo` com ataque, veredito e decisão do CEO por ativo, e informar os **dois** cenários.
5. **Caixa:** definir onde e por quanto tempo ficam R$ 11,2 mil (cascata) ou R$ 23,6 mil (estrito), acima da banda de 10% do caixa, e escrever o gatilho de liberação.
6. **Escrever na política** o Nível 2 (distância máxima ao teto, `NF_MIN2`), a regra de cobertura < 100%, o `limiteAporte` e o modo estrito; hoje só existem no código.
7. **Preço:** fazer o motor usar `preco` do Comitê, e não `precoVivo`, para níveis e lotes; ou aceitar que o app e o relatório divirjam.
8. **Validador:** incluir `motor_aporte.js` e `simulacao_dia25*.json` (somas por ativo e setor, níveis, sobra, `limiteAporte`) no `validar_dados.ps1`.
9. **Antes da ordem real:** confirmar IXC (54,65 × 59,45–59,68), SPHQ e VOO; o LPA recorrente do 3T26 de PSSA3 (≥ R$ 5,0); a cobertura e o informe de PMLL11 e JSRE11 (`rec` NC), e o preço do PMLL11 (sem data).
10. **Quarentenas:** registrar o Bull vs Bear de KLBN4, SAPR4, RBVA11 e HSLG11 (2ª quarentena consecutiva) ou a exceção.
11. **Liberação de Papel:** pedir os informes de HGCR11, KNSC11, CDII11 e IFRI11 (P/VP, LTV, devedores) para sair do bloqueio, e a relação de troca LVBI11 → HGLG11.

## FIM DO PARECER
