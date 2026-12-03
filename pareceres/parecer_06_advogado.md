# PARECER 06 — ADVOGADO DO DIABO & AUDITORIA (Comitê Mensal, 03/12/2026 — rodada dia 25, 5ª passada: PRINCÍPIO SUPREMO de qualidade, aporte de R$ 100.000)

**Escopo e limites.** Reli `CLAUDE.md`, `01_POLICY.md`, os pareceres 02 a 05, `premissas.json` (12:58), `carteira_dados.json` (12:59), `motor_aporte.js` (12:56), `relatorio_aporte_mensal.md` (12:59) e as duas simulações gravadas às 12:59 (`saida/simulacao_dia25.*` = cascata; `saida/simulacao_dia25_estrito.*` = estrito). Patrimônio R$ 4.637,56 + aporte R$ 100.000,00 = **R$ 104.637,56** (teto por ativo R$ 10.463,76; por setor R$ 15.695,63). Não editei nenhum arquivo de dados nem o relatório. Sem pesquisa web; contas refeitas por mim. Dados de mercado dos cards 02 a 05 são de agregadores/imprensa, **NÃO CONFIRMADOS em RI/FundosNet**.

**Conclusão curta.**
- **O motor cumpre o princípio que o dono escreveu**, com uma ressalva de fundo: o peso por qualidade é **quase plano**. Cinco ações (notas de 7,80 a 8,75) recebem de R$ 6.086 a R$ 8.587, ou seja, a pior das cinco recebe 71% do que recebe a melhor. A qualidade filtra (corta VALE3, CMIG4, PETR4, BBAS3, BBDC3, FLRY3, ALUP4), mas **não ancora** o aporte nos melhores.
- **A aritmética fecha e agora o relatório confere com o JSON** (conferi as 31 compras: 0 divergências). Sobra da cascata R$ 2,14; metas 35/15/25/22/3 cravadas; nenhum ativo passa de 10% e nenhum setor de 15%; Papel = 29,3% dos FIIs; núcleo ETF = 67,6%.
- **Os cinco pontos que continuam doendo:** (i) **R$ 19.075,09 de ações (55% do aporte de Ações) acima do teto**, com WEGE3 a 3,84x e passando pelo filtro de bolha (4x) por 4%; (ii) **os limites do meu REBAIXA (ITSA4, PSSA3, SPHQ) foram retirados**: no estrito ITSA4 e PSSA3 vão a **9,99% cada**; (iii) **HGRE11 lidera os FIIs (R$ 2.512,62) com preço de 05/08/26 e aquisição sem financiamento confirmado**; (iv) **EGIE3 entra com qualidade 7,80 contra corte de 7,75** e Buffett 6,8; (v) a alocação **inverte o ranking anticíclico do card 05** (VOO, SPHQ e XLP, ranks 4, 6 e 7, recebem 67% do bloco; VWO, rank 1, recebe 7%).
- **O que impede publicar:** nada formal. Todos os vetos têm resposta escrita do CEO no relatório (seção `## Parecer do Advogado do Diabo`). **O que impede executar** são as cinco confirmações listadas no fim (preço de HGRE11, LPA recorrente de PSSA3, P/VP oficial do Papel, preço de SPHQ e relação de troca da fusão).

## Parecer do Advogado do Diabo

Uma linha por ativo comprado cujo risco merece ataque. Distância = preço ÷ teto − 1. Valores da cascata, em R$; qualidade = (Buffett + Cerrado) ÷ 2.

### Ações

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **ITSA4** (8.586,90; 630 cotas; pós 8,28%; estrito R$ 10.372,43, 9,99%) | **Limite de R$ 2.726 retirado**; folga de 1,4% ao teto; concentração; DCF do motor (16,26) × card 03 (15,60). | Qualidade 8,75 (Buffett 7,5, Cerrado 10): a única ≥ 8,5. Preço 13,63 × teto 13,82. Com o DCF do card 03 e margem de 15% o máximo seria 13,26, abaixo do preço. Sozinha: **23,7% da classe Ações** (cascata) e no estrito 9,99% do patrimônio (folga de R$ 9,55 ao teto de 10%). Bancos no estrito: **R$ 10.848,81 (10,37%)**. Holding: exposição a Alpargatas, Aegea e Copa Energia não entra no setor "Bancos". | **MANTÉM** na cascata (R$ 8.586,90), com ordem limitada em R$ 13,82; **REBAIXA** o estrito ao mesmo valor |
| **PSSA3** (7.024,00; 160; pós 6,75%; estrito R$ 10.404,30, 9,99%) | **LPA reportado sustenta o teto**; limite de R$ 1.756 retirado. | Qualidade 8,20 (Buffett 7,0, o mínimo). Card 02: lucro **recorrente 3T26 −14,3%** (R$ 712,7 mi), Porto Saúde −33,5%, cartão e sinistralidade de auto. Card 03: com LPA recorrente 4,40 o máximo cai a ~R$ 35 e "vira AGUARDAR"; só vale com ≥ R$ 5,0. Teto 50,00 = Bazin (DPA 3,00 com extras possíveis). Cerrado: margem líquida > 10% falsa. No estrito vai a 9,99%. | **REBAIXA:** 40 cotas (R$ 1.756,00) agora; mais 40 só depois de o RI confirmar LPA recorrente ≥ R$ 5,0 |
| **WEGE3** (6.565,05; 135; pós 6,55%) | **+283,8% acima do teto (3,84x)**; passa o filtro de bolha (4x) por 4,2%; cíclica de bens de capital exposta a câmbio e tarifas. | Qualidade 8,00 (Buffett 7,8, Cerrado 8,2). Preço 48,63 × teto 12,67; P/L 32,6, P/VP 10,2; 62,5% da receita no exterior; lucro 3T26 +0,9%, abaixo do consenso (card 02); card 03: máximo R$ 15,55. O "filtro contra ágio absurdo" é `bolhaMultiplo = 4` (arbitrário): um aumento de 4,2% na cotação a tira; uma queda a põe no mesmo nível. | **REBAIXA:** 40 cotas (R$ 1.945,20) |
| **ABEV3** (6.423,60; 404; pós 6,21%) | **+108,7% acima do teto**; volume parado; caixa líquido não é lucro futuro. | Qualidade 7,95 (Buffett 7,7, Cerrado 8,2). Preço 15,90 × teto 7,62; P/L 15,6, P/VP 2,7; volume +0,8%, cerveja Brasil fraca (card 02). Tese de qualidade é boa e o preço não é absurdo. | **REBAIXA:** 200 cotas (R$ 3.180,00) |
| **EGIE3** (6.086,44; 236; pós 5,87%) | **Qualidade 7,80 contra corte de 7,75** (margem de 0,05); Buffett 6,8 mascarado pelo Cerrado 8,8; +53,2% acima do teto; LPA pós-aumento de capital sem confirmação. | Preço 25,79 × teto 16,83. Card 03: LPA 1,85 → 2,78 "NC"; card 02: aumento de capital em julho/26 (diluição: LPA TTM pode misturar bases), lucro 3T26 −3,7%, dívida líquida ~R$ 25,3 bi (3,1x EBITDA). Qualquer variação de 0,1 na nota do Cerrado a retira do núcleo. | **REBAIXA:** 100 cotas (R$ 2.579,00) até o LPA ser confirmado |

**Qualidade e trava.** As notas qualitativas usadas **são as dos pareceres 02 e 04, sem alteração** (conferi as 15 ações: Buffett em `carteira_dados.json` = `notaBuffett` do card 02; os 11 bits do Cerrado de FIIs idem). A trava de VALE3, CMIG4, PETR4 e BBAS3 é manual (`travaQualidade`, texto por ticker); ela é redundante com o corte de 7,75 (notas de 5,65 a 6,55), o que é bom, mas **só vale por nome**: um cíclico ou político novo não seria travado pela regra.

### FIIs de Tijolo

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **HGRE11** (2.512,62; 22 cotas; pós 2,51%) | **Líder da classe com preço de 05/08/26 e aquisições sem financiamento confirmado**; vacância 5,9%, a maior do núcleo; +49,5% acima do teto. | Preço 114,21 = último valor de `premissas.json` (card 04: "último achado 117,06 em 05/08"); P/VP 0,758 sai desse preço. Compra de R$ 205,4 mi (27/11) + aquisição adicional (FR 01/12), financiamento NC; cobertura 100% = `rec` 0,85 = `pago` presumido. Card 04: AGUARDAR. O CEO já escreveu "confirmar preço antes de executar". | **VETA** até o preço de dezembro e o financiamento serem confirmados |
| **LVBI11** (1.533,45; 15; pós 1,56%) | **Fusão com o HGLG11 sem relação de troca oficial**; rendimento com extraordinário; cobertura 78%. | Ver seção da fusão. Preço 102,23 × teto 81,58 (+25,3%). | **REBAIXA:** 7 cotas (R$ 715,61) |
| **HGLG11** (1.573,22; 11; pós 1,64%) | Cobertura 82%, pago com reserva; é o fundo que incorpora o LVBI11. | rec 0,96 + naoRec 0,21 = pago 1,17; reserva R$ 0,55/cota; CRIs de R$ 502,9 mi (~6,6% do PL), LTV NC; +42,4% acima do teto. | **MANTÉM** (ressalva: cobertura) |
| **BTLG11** (1.858,20; 19; pós 1,87%) | Cobertura 96%; oferta de R$ 1,81 bi dilui; preço sem data; +19,9%. | 97,80 × 81,58; vacância 2,1% de junho. | **MANTÉM** (ressalva) |
| **HGBS11** (1.715,99; 101; pós 1,70%) | `rec`/`naoRec` **não confirmados** (valores antigos), CRI de ~R$ 216 mi sem LTV, preço de outubro; +26,0%. | 16,99 × 13,48; cobertura 88% vem de dado NC. | **REBAIXA:** 50 cotas (R$ 849,50) |
| **XPML11** (1.348,50; 15; pós 1,29%) | Vacância subindo, faixa projetada caindo, VP defasado; +35,1%. | Vacância 5,3% (3,3% em jan), inadimplência líquida 2,7%, faixa R$ 0,74–0,84 (era 0,83–0,92); `rec` 0,74 = piso (NC); VP de set/26. | **REBAIXA:** 8 cotas (R$ 719,20) |
| **HGRU11** (1.265,55; 11; pós 1,21%) | Cobertura 84%, VP derivado; **+60,0% acima do teto**. | rec 0,80 × pago 0,95; VP 129,27 derivado de P/VP 0,89 (NC). Card 04: "candidato assim que a cobertura chegar a ≥ 95%". | **REBAIXA:** 5 cotas (R$ 575,25) |
| **KNRI11** (1.209,52; 8; pós 1,30%) | Cobertura 85% mantida por reserva; **+53,8%**. | rec 0,94 + naoRec 0,16 = pago 1,10; R$ 4,65 mi de reserva. | **REBAIXA:** 4 cotas (R$ 604,76) |
| **ALZR11** (748,60; 76; pós 0,75%) | Alavancagem 18%, 9ª emissão em curso, ganho de venda de imóvel; preço sem data; +14,5%. | 9,85 × 8,60; cobertura 97%. | **MANTÉM** (pequeno) |
| **PMLL11** (979,60; 10) / **JSRE11** (357,42; 6) | Limites acatados; PMLL11 +3,5%, JSRE11 +32,6%; `rec = pago` presumido. | Card 04: COMPRAR nos dois. | **MANTÉM** |

### FIIs de Papel (29,3% da classe)

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **KNSC11** (1.357,56; 162) | P/VP de agregador sem data (1,03 em fev/26); +28,3%; "High Grade 12/13" vem de Cerrado **provisório**. | 8,38 × 6,53; P/VP 0,958; `rec` = `pago` presumido. | **MANTÉM** (ressalva) |
| **HGCR11** (1.350,00; 15) | Cotação conflitante (90,00 × 83,70); caixa 6,4% após vender CRIs; LTV e % IPCA × CDI NC. | P/VP 0,92 ou 0,86. Card 04: COMPRAR "com ressalva e entrada escalonada". | **MANTÉM** (ressalva) |
| **CDII11** (1.338,30; 15) | CDI perde renda na virada do ciclo; VP sem data. | 89,22 × 81,60; P/VP 0,91; card 04: AGUARDAR (gatilho ≤ 0,88). | **MANTÉM** (pequeno) |
| **IFRI11** (1.313,25; 15) | **Política: "só monitorada"**; VP de carta de outubro. | CLAUDE.md: IFRI11 só monitorada; card 04: "só substitui o CDII11 se o desconto passar de 10%" (hoje 7,7%). | **VETA** |
| **JURO11** (1.390,50; 15) | **Sem distribuição em novembro** (comunicado de 30/11); preço derivado; +51,5%; "High Grade 12/13" e cobertura "100%" presumidas. | 92,70 × 61,20; `pago` 0,75 é de outubro; isenção depende da titularidade fiscal (nota do próprio CEO). | **VETA** |

### Renda Fixa, Internacional e Bitcoin

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **Tesouro IPCA+ 2045 / 2035** (7.484,39 / 7.484,36) | Taxas com duas leituras (2045 a 7,09%/7,15%; 2035 a 7,40%); card 05 recomendou 2032 + 2045. | Acima do gatilho de 7,0%; 7,15% do pós-aporte cada, sob o teto de 10%. RF 100% Tesouro ✓. | **MANTÉM** (confirmar no Tesouro) |
| **VOO** (7.196,84; 1,904205; pós 7,02%) | S&P 500 caro (P/L 22,9) com Fed em alta; é o rank 4 do card 05 e lidera o bloco. | Base 675,90 × mercado 669,79 a 679,17. | **MANTÉM** (princípio do dono) |
| **SPHQ** (6.168,72; 13,264144; pós 6,19%) | **Limite de R$ 800,04 retirado**; preço de mercado do dia NC; sobrepõe o VOO (mesmo S&P 500); rank 6. | Card 05: "preço de mercado NC, P/L ~24, sobreposto ao VOO". | **MANTÉM** com condição: confirmar o preço antes da ordem |
| **XLP** (3.855,45; 7,439524; pós 3,68%) | Card 05: "defensivo caro, colado na máxima" (−0,9%, P/L 25), rank 7; peso passa de 4 para ~15%. | Preço 92,68 de 27/11. | **MANTÉM** (ressalva) |
| **VEA / VWO / IAU / IXC** (3.084,36 / 1.799,21 / 2.570,30 / 1.028,12) | Os dois mais baratos (VWO rank 1, VEA rank 2) ficam com **19% do bloco** (VWO só 7%), contra 67% do núcleo EUA. | Card 05: VWO −10,6% da máxima, P/L 14,8; IXC a 58,25 (iShares). | **MANTÉM** (proteção anticíclica, subdimensionada pelo princípio) |
| **BTC** (3.065,96) | Volatilidade (~6% num dia). | 3,00% do pós-aporte; só Bitcoin ✓. | **MANTÉM** (2–3 parcelas) |

### Impacto se o CEO acatar meus REBAIXA e VETA

| Bloco | Cascata | Após meus vetos |
|---|---|---|
| Ações | R$ 34.685,99 | **R$ 18.047,10** (ITSA4 8.586,90 + PSSA3 1.756,00 + WEGE3 1.945,20 + ABEV3 3.180,00 + EGIE3 2.579,00) |
| FIIs | R$ 21.852,28 | **R$ 13.027,22** (Papel R$ 4.045,86 = 28,5% dos FIIs pós-aporte de R$ 14.194,74) |
| Internacional, Renda Fixa, Bitcoin | R$ 25.703,00; R$ 14.968,75; R$ 3.065,96 | iguais |
| **Comprado / Caixa** | R$ 100.275,98 / R$ 2,14 | **R$ 74.812,03 / R$ 25.466,09** |

Ações ficam em 19,1% e FIIs em 13,6% do patrimônio, abaixo das bandas (30% e 17%); o caixa de R$ 25,5 mil (25,4% da verba) é o preço da disciplina de preço e de dado. **Escolha do dono:** o princípio dele diz que o preço só filtra bolha; a minha objeção é que a política (§4) e os pareceres 02, 03 e 04 recomendam AGUARDAR em quase todos esses ativos.

## Trava P/VP e fusão LVBI11-HGLG11

**Trava P/VP > 1,00 (Papel).**
- **KNCR11:** travado (P/VP ≈ 1,004; VP derivado de 103,88 ÷ 1,02, dado frágil). Nível 0. ✓ **AFHI11:** bloqueado por High Grade (8/13 < 11). ✓
- **KNSC11 (0,96), CDII11 (0,91), IFRI11 (0,92), HGCR11 (0,92/0,86), JURO11 (0,93):** passam pela regra do dono (travado só se > 1,00). **Nenhum P/VP veio de informe primário**; vários sem data; o do JURO11 é derivado. Registro de risco, não é veto estrutural.
- **High Grade ≥ 11/13:** os cinco têm nota 12/13, mas o `cerrado11` dos fundos de radar é **provisório** (card 04) e a cobertura "100%" é `rec = pago` presumido.
- **Limite de 40%:** Papel = R$ 6.749,61 = **29,3%** dos FIIs pós-aporte (R$ 23.019,80); Tijolo = R$ 16.270,19 = **70,7%**. ✓ (mesmo resultado no estrito, pois os FIIs são iguais nos dois modos).

**Fusão LVBI11 → HGLG11** (alerta permanente; o CEO a manteve como alerta).
1. **Estado:** assembleias aprovaram em 30/12/2025; CVM dispensou o reembolso em 03/11/2026; condições cumpridas (06/11). **Faltam** data-base, relação de troca oficial, data de implementação e frações (agregadores/imprensa, nenhum FundosNet). Estimativa não oficial: ~0,728 cota de HGLG11 por LVBI11.
2. **Economia da troca (conta refeita):** troca por VP. LVBI11 a P/VP 0,851 (102,23 ÷ 120,08), HGLG11 a 0,867 (143,02 ÷ 165,02): R$ 104,1 de mercado por R$ 102,23 pagos (0,728 × 143,02 = R$ 104,12): **ganho de ~1,8%**; o desconto relativo quase some e depende da data-base.
3. **Rendimento:** R$ 1,00 do LVBI11 inclui extraordinário; cobertura recorrente **78%**. HGLG11: 82%, reserva R$ 0,55/cota.
4. **Exposição pós-fusão:** HGLG11 R$ 1.716,24 + LVBI11 R$ 1.635,68 = **R$ 3.351,92 (3,2%)** num único fundo (sob o teto de 10%); logística total R$ 5.384,13 (5,15%).
5. **Veredito:** como a troca é por VP, comprar o LVBI11 antes da fusão não destrói valor, mas **o preço pago é 25,3% acima do teto** e a relação oficial não saiu. Reduzir a 7 cotas até sair a relação de troca.

## Saída do validador

Comando: `powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1 -SemRelatorio` (executado por mim após as gravações de 12:59; saída literal):

```
validar_dados: 1654 verificacoes em 15 acoes + 20 FIIs (11 em custodia + radar com dados completos)
AVISOS (nao reprovam; o Advogado do Diabo deve tratar):
  ! KLBN4 : payout DPA/LPA = 129% (> 100%)
  ! KLBN4 : ROE 12m (8.9%) x ROE 5a (28.9%) divergem > 10 p.p.
  ! VALE3 : ROE 12m (13.6%) x ROE 5a (30.4%) divergem > 10 p.p.
  ! SAPR4 : ROE 12m (4.2%) x ROE 5a (14.9%) divergem > 10 p.p.
RESULTADO: ZERO DIVERGENCIAS
```

**Leitura.** Os avisos são de ativos travados (KLBN4, VALE3, SAPR4), sem efeito na compra. **O validador não cobre** `motor_aporte.js`, as simulações, a nota qualitativa, os filtros (qualidade, bolha, High Grade, 40% do Papel, núcleo ETF) nem a coerência relatório × JSON (modificado pela última vez às 11:17). Essa coerência eu conferi à mão (31/31). Também não confere a fidelidade de LPA, VPA e DPA.

## Auditoria do principio de qualidade (R$ 100.000)

Base: R$ 104.637,56 pós-aporte; verba investível R$ 100.278,12.

**(a) Sobra.**

| Modo | Distribuído | Sobra |
|---|---|---|
| Cascata | R$ 100.275,98 | **R$ 2,14** ✅ |
| Estrito | R$ 86.366,72 | **R$ 13.911,40** (13,3% do pós-aporte; banda do caixa 0–10%) |

Conferência da cascata: 34.685,99 + 14.968,75 + 25.703,00 + 21.852,28 + 3.065,96 = 100.275,98. O estrito deixa em caixa o que só entraria acima do teto (Ações caem a 21,71%), e fica acima da banda de 10% do caixa; o relatório já fala em conta BTG com reserva Selic/CDI até ~5%, mas **não define o destino do que passa disso**.

**(b) Tetos refeitos por mim.**

| Item | Cascata | Estrito |
|---|---|---|
| Maior ativo | ITSA4 R$ 8.668,68 (**8,28%**); VOO R$ 7.340,99 (7,02%); IPCA+ 2045/2035 R$ 7.484,39/7.484,36 (7,15%); PSSA3 R$ 7.067,90 (6,75%); WEGE3 R$ 6.856,83 (6,55%) | **ITSA4 R$ 10.454,21 (9,99%; folga R$ 9,55)**; **PSSA3 R$ 10.448,20 (9,99%; folga R$ 15,56)** |
| Violação de 10% (R$ 10.463,76)? | **Nenhuma** | **Nenhuma**, mas dois ativos a 9,99% |
| Bancos (ITSA4 + BBDC3 + BBAS3) | 8.668,68 + 68,20 + 326,40 = **R$ 9.063,28 (8,66%)** | **R$ 10.848,81 (10,37%)** |
| Seguros (PSSA3 + BBSE3) | R$ 7.104,55 (6,79%) | R$ 10.484,85 (10,02%) |
| Bens de Capital / Bebidas / Energia | 6.856,83 (6,55%) / 6.503,10 (6,21%) / 6.497,10 (6,21%) | R$ 291,78 / 79,50 / 410,66 |
| Logística | 1.956,00 + 1.716,24 + 1.635,68 + 76,21 = **R$ 5.384,13 (5,15%)** | idem (os FIIs são iguais nos dois modos) |
| Shoppings / Lajes / Renda Urbana / Híbrido | R$ 4.210,01 (4,02%) / 3.103,39 (2,97%) / 2.211,95 (2,11%) / 1.360,71 (1,30%) | idem |
| Papel (CRI) / FI-Infra / somado | R$ 2.707,56 (2,59%) / 4.042,05 (3,86%) / **R$ 6.749,61 (6,45%)** | idem |
| Violação de 15%? | **Nenhuma** (maior: Bancos 8,66%) | **Nenhuma** (maior: Bancos 10,37%) |

No estrito, **toda a compra de Ações é ITSA4 + PSSA3 (R$ 20.776,73)**, as duas encostadas em 10%. Sem look-through: Energia (EGIE3, CMIG4, ALUP4 = R$ 6.497,10) não soma as debêntures de energia dentro dos FI-Infra (CDII11, IFRI11, JURO11).

**(c) As 5 classes nas metas 35/25/22/15/3?**

| Classe | Meta | Cascata | Estrito |
|---|---|---|---|
| Ações | 35% | **35,00%** (R$ 36.621,37) | 21,71% (R$ 22.712,11) |
| Renda Fixa | 15% | **15,00%** (R$ 15.695,73) | 15,00% |
| Internacional | 25% | **25,00%** (R$ 26.159,39) | 25,00% |
| FIIs | 22% | **22,00%** (R$ 23.019,80) | 22,00% |
| Bitcoin | 3% | **3,00%** (R$ 3.139,13) | 3,00% |

**Sim na cascata**; no estrito só Ações fica abaixo (21,71%) por falta de ativo dentro do teto. O custo de cravar Ações: **R$ 19.075,09 (WEGE3 + ABEV3 + EGIE3) entram acima do teto**, 55% do aporte de Ações; **todo o aporte de FIIs (R$ 21.852,28) também está acima do teto Gordon**, sob a regra P/VP ≤ 1,03 do Tijolo e ≤ 1,00 do Papel.

**(d) Quem lidera cada bloco? Os líderes pedidos pelo dono eram HGLG11, LVBI11, HGRE11, WEGE3, ITSA4, EGIE3, VOO e SPHQ.**

| Bloco | Ranking real (cascata) | Veredito sobre a lista do dono |
|---|---|---|
| Ações | **ITSA4 8.586,90**; PSSA3 7.024,00; **WEGE3 6.565,05**; ABEV3 6.423,60; **EGIE3 6.086,44** | **ITSA4 lidera** ✓; WEGE3 é 3º e EGIE3 é 5º (última); **PSSA3 (2º) e ABEV3 (4º) não estavam na lista** |
| FIIs | **HGRE11 2.512,62**; BTLG11 1.858,20; HGBS11 1.715,99; **HGLG11 1.573,22**; **LVBI11 1.533,45**; JURO11 1.390,50 | **HGRE11 lidera** ✓; **HGLG11 é 4º e LVBI11 5º**, não líderes; BTLG11 e HGBS11 (2º e 3º) estão à frente |
| Internacional | **VOO 7.196,84**; **SPHQ 6.168,72**; XLP 3.855,45; VEA 3.084,36; IAU 2.570,30; VWO 1.799,21; IXC 1.028,12 | **VOO e SPHQ lideram** ✓ |

Desminto, portanto, quatro dos oito: HGLG11 e LVBI11 (4º e 5º) e, em parte, WEGE3 (3º) e EGIE3 (5º). Confirmo ITSA4, HGRE11, VOO e SPHQ. **O que o ranking mostra:** a diferença entre o 1º e o 5º das Ações é de 29% (R$ 8.587 contra R$ 6.086) com notas de 8,75 contra 7,80, ou seja, o peso (nota ao cubo) discrimina pouco. O líder dos FIIs é justamente o fundo com o preço mais velho da carteira.

**(e) As notas qualitativas são as dos pareceres 02/04? Entrou algo de qualidade baixa ou de risco político/cíclico?**
- **Notas:** conferi as 15 ações (Buffett de `carteira_dados.json` = `notaBuffett` do card 02, por ticker) e os `cerrado11` dos FIIs (= card 04). **Sem alteração.** Qualidade = (Buffett + Cerrado) ÷ 2: ITSA4 8,75; PSSA3 8,20; WEGE3 8,00; ABEV3 7,95; **EGIE3 7,80**; BBSE3 8,05 (vetada); BBDC3 7,25 (corta); FLRY3 6,70; CMIG4 e ALUP4 6,55; SAPR4 6,35; VALE3 6,10; KLBN4 e PETR4 5,85; BBAS3 5,65.
- **Baixa qualidade que entrou:** **EGIE3 (7,80 contra corte de 7,75)**, com Buffett 6,8 abaixo de 7: a média esconde o pilar fraco. O mesmo vale em menor grau para ABEV3 e WEGE3 (Cerrado 8,2 puxando).
- **Risco político/cíclico que passou:** não passou ativo de estatal ou de commodity (VALE3, CMIG4, PETR4, BBAS3, SAPR4, KLBN4 estão fora). **WEGE3** é cíclica de bens de capital (62,5% da receita no exterior, câmbio, tarifas) e passou. **HGRE11** (lajes corporativas, vacância 5,9%) lidera os FIIs. Nos FIIs, o núcleo "Triple-A" inclui XPML11 (vacância subindo) e HGRU11/KNRI11 (cobertura 84% e 85% com reserva).

**(f) Papel ≤ 40% e High Grade; núcleo ETF 65–70%; RF só Tesouro; cripto só BTC.**
- **Papel ≤ 40%:** 29,3% ✓ (R$ 6.749,61 de R$ 23.019,80). **High Grade:** os cinco com 12/13 ✓, mas sobre Cerrado **provisório**; AFHI11 (8/13) bloqueado ✓; KNCR11 travado ✓.
- **Núcleo ETF:** VOO + SPHQ + XLP = 7.196,84 + 6.168,72 + 3.855,45 = R$ 17.221,01 de compras; com as posições atuais (VOO R$ 144,15 + SPHQ R$ 312,24) = **R$ 17.677,40 = 67,6%** do bloco (R$ 26.159,39) ✓ (65–70%).
- **RF só Tesouro:** IPCA+ 2045, IPCA+ 2035 (e o 2032 existente) ✓. **Cripto só BTC** ✓.

**(g) Fonte única de verdade.**
1. **Melhorou:** `relatorio_aporte_mensal.md` (12:59:44) confere com `simulacao_dia25.json` (12:59:08): **31 compras, 0 divergências**; distribuído R$ 100.275,98, sobra R$ 2,14, estrito R$ 86.366,72 e R$ 13.911,40 batem; boletim e alerta repetem os mesmos números. Tabela de decisões do CEO presente no relatório.
2. **Rótulo "Nível 1":** o motor e o relatório rotulam todas as compras "Nível 1", **inclusive 3 ações e os 16 FIIs acima do teto** (de +3,5% a +283,8%). O texto "Nível 1 = abaixo do teto" é falso. Não há mais Nível 2 porque `nfMinN2 = 0` e a qualidade é o filtro.
3. **Documentos escritos × código:** `01_POLICY.md` (09:35) e o CLAUDE.md ainda dizem: peso-alvo pela Nota Final (0,30 Buffett + 0,25 Cerrado + …); preço ≤ teto; Papel só com P/VP confirmado. O motor usa (Buffett + Cerrado) ÷ 2 ao cubo, preço só filtra bolha de 4x, e Papel pelo P/VP de agregador. Ordem legítima do dono, mas **a política escrita contradiz o que o motor executa** e precisa ser emendada.
4. **Parâmetros:** `bolhaMultiplo = 4`, `qNucleoAcoes = 7,75`, `pvpMaxTijolo = 1,03`, `vacMax = 10`, `nfMinN2 = 0` estão em `settings` do JSON; **o validador não os confere** nem confere o motor.
5. **Preço:** o motor (linha 30) usa `precoVivo` se existir, e o CLAUDE.md manda usar `preco`; coincidem só porque `precoVivo` está vazio.
6. **App:** `app.js` (12:09) não mudou desde a rodada anterior; usa o motor (fonte única do plano) e mantém `resumo()`/`gerarAlertas()` próprios sobre o patrimônio atual. Não verifiquei se o app mostra o modo estrito.

## Contradições entre pareceres

1. **Cards 02 e 03 × motor (ações):** WEGE3, ABEV3 e EGIE3 estão em AGUARDAR nos cards 02 e 03 (card 03: máximos R$ 15,55, R$ 7,85 e R$ 19,57; card 02 recomenda COMPRAR ABEV3). O motor compra R$ 19.075,09. PSSA3: card 02 AGUARDAR × card 03 COMPRAR condicionado × motor R$ 7.024,00 (cascata) / R$ 10.404,30 (estrito).
2. **Card 04 × motor (FIIs):** AGUARDAR em 13 dos 16 FIIs comprados (só PMLL11 e JSRE11 são COMPRAR, mais HGCR11 com ressalva) × motor compra R$ 21.852,28. **HGRE11:** card 04 "preço sem atualização, aquisição sem financiamento confirmado" × maior compra de FII.
3. **Card 05 × motor (ETFs):** ranking anticíclico (VWO 1, VEA 2, IXC 3, VOO 4, IAU 5, SPHQ 6, XLP 7; "SPHQ e XLP AGUARDAR") × núcleo VOO + SPHQ + XLP = 67,6%, VWO 7% do bloco. O card 05 foi alterado às 12:58; a compra segue o princípio do dono e não o parecer.
4. **Card 05 × motor (RF):** recomenda IPCA+ 2032 + 2045; o motor usa 2035 + 2045.
5. **Card 04 (Papel):** "JURO11 sem distribuição em novembro" × cobertura 100% e compra de R$ 1.390,50; "IFRI11 só monitorada" × compra de R$ 1.313,25.
6. **2ª quarentena consecutiva:** KLBN4, SAPR4, RBVA11, HSLG11 e PETR4 em Quarentena em 01/12 e 03/12; a política §5 pede Bull vs Bear. Sem registro.

## Pontos que o CEO deve corrigir antes de publicar

1. **Nada impede formalmente a publicação** (todos os vetos têm resposta escrita e o relatório confere com o JSON). Publicar **como simulação**, com as condições abaixo.
2. **Antes de executar qualquer ordem (cinco confirmações):** (i) preço de dezembro e financiamento das aquisições do HGRE11 (maior compra de FII); (ii) LPA recorrente do 3T26 da PSSA3 (≥ R$ 5,0); (iii) P/VP e VP em informe oficial de HGCR11, KNSC11, CDII11 e JURO11 (e titularidade fiscal do JURO11); (iv) preço de mercado do SPHQ; (v) relação de troca oficial da fusão e preço de BTLG11, ALZR11 e HGBS11.
3. **Restaurar os limites parciais** de PSSA3 (R$ 1.756) e, no estrito, de ITSA4: hoje o modo estrito leva dois ativos a 9,99% (R$ 20.776,73 em dois nomes).
4. **Rever `bolhaMultiplo`:** a 4x o WEGE3 (3,84x) passa por 4,2%; definir o critério (P/L, P/VP ou múltiplo do DCF) em vez de um número redondo.
5. **Tornar a qualidade um filtro e não só um peso:** exigir Buffett ≥ 7,0 além da média (EGIE3, com 6,8, entra por 0,05) ou aumentar a inclinação do peso (hoje a 5ª ação recebe 71% da 1ª).
6. **Rotular corretamente:** "Nível 1" não significa "abaixo do teto"; marcar as compras acima do teto no relatório e no motor.
7. **Emendar a política escrita** (`01_POLICY.md` e CLAUDE.md): peso por qualidade, preço como filtro de bolha, P/VP do Papel por agregador, `nfMinN2`, `bolhaMultiplo`, núcleo ETF e núcleo Tijolo.
8. **Cobertura:** não tratar `rec = pago` como cobertura de 100% (Papel, PMLL11, JSRE11, HGRE11); marcar como NC.
9. **Caixa:** definir o destino e o gatilho do caixa acima de 10% (R$ 13,9 mil no estrito, R$ 25,5 mil se o CEO acatar meus REBAIXA).
10. **Validador:** incluir motor, parâmetros, simulações e coerência relatório × JSON no `validar_dados.ps1`.
11. **Quarentenas:** registrar o Bull vs Bear (KLBN4, SAPR4, RBVA11, HSLG11, PETR4) ou a exceção.

## FIM DO PARECER
