# PARECER 06 — ADVOGADO DO DIABO & AUDITORIA (Comitê Mensal, 03/12/2026 — rodada dia 25, 3ª passada: aporte de R$ 100.000)

**Escopo e limites.** Reli `CLAUDE.md`, `01_POLICY.md`, os pareceres 02 a 05, `premissas.json` e `carteira_dados.json` (gravados 11:49), `motor_aporte.js` (11:49), `saida/simulacao_dia25.md/.json` (modo **cascata**) e `saida/simulacao_dia25_estrito.md/.json` (modo **estrito**), todos com patrimônio R$ 4.637,56 + aporte R$ 100.000,00 = **R$ 104.637,56** (teto por ativo R$ 10.463,76; por setor R$ 15.695,63). Não editei nenhum arquivo de dados nem o relatório. Sem pesquisa web; as contas foram refeitas por mim. Os dados de mercado dos cards 02 a 05 vêm de agregadores e imprensa, **NÃO CONFIRMADOS em RI/FundosNet**.

**Conclusão curta.**
- **A aritmética fecha:** o modo cascata cravou as cinco metas (35/15/25/22/3), a sobra é R$ 4,73 (lote), nenhum ativo passa de 10% e nenhum setor de 15%.
- **O preço de cravar é a qualidade:** **R$ 30.204,03 (30,1% do aporte)** entram em 8 ações **acima do preço-teto** (de +1,3% a +284%), uma delas (VALE3) com nota do Cerrado 5,9, abaixo do mínimo de 7. **R$ 20.512,63 (89,1% dos FIIs)** vão para Papel, contra o limite da Carteira Ideal de 70/30 (no máximo 60/40). Todas as compras de FII estão **acima do teto Gordon**, mas o motor as rotula "Nível 1".
- **Do ponto de vista do Advogado, o modo cascata não é publicável como está:** 7 compras de ações (EGIE3, CMIG4, VALE3, ABEV3, ALUP4, WEGE3, FLRY3) e 3 de Papel (JURO11, CDII11, IFRI11) têm veto meu e o CLAUDE.md proíbe publicar compra vetada sem justificativa escrita do CEO. **O modo estrito é publicável nos blocos de RF, Internacional, Bitcoin e Ações (ITSA4 e PSSA3)**; no bloco de FIIs só com a redução de Papel abaixo.
- **Dois pontos que não dependem de nenhuma decisão do dono da carteira:** (i) `relatorio_aporte_mensal.md`, o `boletim` e o alerta ainda descrevem a simulação de **R$ 50.000** (R$ 30.402,71 distribuídos, sobra R$ 19.875,41), que não existe mais; (ii) os pesos dos 7 ETFs **não** são distintos (ver (d)).

## Parecer do Advogado do Diabo

Distância = preço ÷ teto − 1. Valores em R$ da cascata. Nível 1/2 como rotulado pelo motor.

### Compras de Nível 2 (ações acima do teto)

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **EGIE3** (N2, R$ 6.524,87, 253 cotas; pós 6,29%) | Maior compra de ação do plano, **+53,2% acima do teto**, NF 5,88, lucro em queda, LPA corrigido por fonte não confirmada. | Preço 25,79 × teto 16,83. Card 03: LPA 1,85 → **2,78** "reportado, NÃO CONFIRMADO" e o card 02 cita **aumento de capital em julho/26** (diluição: o LPA TTM pode misturar bases de ações). Lucro 3T26 −3,7%, dívida líquida ~R$ 25,3 bi (3,1x EBITDA), Buffett 6,8. Energia Elétrica fica em **R$ 15.662,45 (14,97%; folga de R$ 33,18)**. | **VETA** |
| **CMIG4** (N2, R$ 6.154,04, 548 cotas; pós 6,20%) | **+66,9% acima do teto**; estatal de MG; lucro reportado inflado. | Preço 11,23 × teto 6,73; NF 6,73; Buffett 6,0, moat **Fraco**. Card 02: lucro 3T26 +115% é **reversão de provisão de R$ 1,07 bi**, ajustado R$ 922,8 mi (+18%); Cerrado "sem estatal" = 0; "risco político binário". Card 03: LPA recorrente 1,30 (reportado 1,93). | **VETA** |
| **VALE3** (N2, R$ 5.209,75, 91 cotas; pós 5,03%) | **Nota do Cerrado 5,9 (< 7), +90,1% acima do teto**, lucro −53%, LPA "normalizado" por julgamento. | Preço 57,25 × teto 30,12; NF 5,23. **A mesma nota 5,9 manda PETR4 e KLBN4 para Quarentena**; VALE3 fica "Saudável" e entra. Política §4: Cerrado ≥ 7 para comprar; §5: nota abaixo de 7 = Quarentena. Card 02: lucro −53%, dívida líquida expandida ~US$ 16,4 bi, sem dividendo extraordinário. Card 03: LPA reportado 0,49 × "normalizado" 6,00 (**julgamento, NC**). Validador: ROE 12m 13,6% × 5a 30,4%. | **VETA** (a mais grave: viola o gate do Cerrado e trata de forma diferente notas iguais) |
| **ABEV3** (N2, R$ 4.356,60, 274 cotas; pós 4,24%) | **+108,7% acima do teto** (o preço é o dobro). | Preço 15,90 × teto 7,62; NF 5,21; P/L 15,6, P/VP 2,7, volume +0,8%, cerveja Brasil fraca (card 02). Boa empresa (Buffett 7,7), preço errado. | **VETA** |
| **ALUP4** (N2, R$ 2.572,88, 232 cotas; pós 2,48%) | **+103,5% acima do teto**, NF 4,15, dívida e liquidez ruins. | Preço 11,09 × teto 5,45. Card 02: lucro IFRS −72,7% (efeito de base), dívida líquida ~R$ 9,7 bi, DY ~3%, liquidez não confirmada (bit 13 = 0), Cerrado 7,1 (por 0,1 acima do mínimo). Soma com EGIE3 e CMIG4 leva Energia a 14,97%. | **VETA** |
| **WEGE3** (N2, R$ 1.556,16, 32 cotas; pós 1,77%) | **+283,8% acima do teto** (3,8x). | Preço 48,63 × teto 12,67; NF 4,59; P/L 32,6, P/VP 10,2; 3T26 abaixo do consenso (lucro +0,9%). | **VETA** |
| **FLRY3** (N2, R$ 1.483,65, 63 cotas; pós 1,46%) | **+253,1% acima do teto**; lucro com fonte única. | Preço 23,55 × teto 6,67; NF 3,97; card 02: lucro +42,9% "fonte única, NC"; DPA 0,40 (DY 1,7%); P/VP 2,35. | **VETA** |
| **BBDC3** (N2, R$ 2.346,08, 172 cotas; pós 2,31%) | Só **1,3% acima do teto**; moat Fraco e crédito piorando. | Preço 13,64 × teto 13,47; NF 7,94; Buffett 6,3; `roe5a` 12,8%; inadimplência 4,6%, provisões +24%. A distância é mínima e o tamanho é pequeno (2,3%). | **MANTÉM** (sob ressalva; antes eu vetava porque a cascata a inflava a R$ 4.992, o que não ocorre mais) |

**Efeito dos vetos nas ações:** R$ 30.204,03 − R$ 2.346,08 (BBDC3 mantido) = **R$ 27.857,95 voltam ao caixa**. A classe Ações fica em R$ 8.763,33 de compras (ITSA4 R$ 2.726,00, PSSA3 R$ 1.756,00, BBDC3 R$ 2.346,08 e o que já existia): ~8,4% do patrimônio, longe da meta de 35%, porque a política só admite compra dentro do teto.

### Compras de FIIs (rotuladas "Nível 1" mas todas acima do teto Gordon)

O dono da carteira ordenou que FII entra no Nível 1 se **P/VP ≤ 1,00 OU preço ≤ teto** (motor, linha 133). Por isso todas as linhas abaixo aparecem como "Nível 1", **embora nenhuma esteja abaixo do teto**.

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **KNSC11** (R$ 4.164,86, 497 cotas) | **+28,3% acima do teto**; P/VP de agregador, sem data; cobertura "100%" presumida. | 8,38 × 6,53; P/VP 0,958 (1,03 em fev/26). `rec` = `pago` = 0,08, de `premissas.json`; card 04: AGUARDAR, gatilho P/VP ≤ 0,92; LTV e atrasos NC; Cerrado provisório. | **REBAIXA:** até 99 cotas (R$ 829,62) |
| **HGCR11** (R$ 4.050,00, 45 cotas) | Cotação conflitante (90,00 × 83,70), **caixa subiu de 1,5% a 6,4% após vender CRIs**, LTV e % IPCA × CDI NC; +10,3% acima do teto. | P/VP 0,92 ou 0,86 conforme a fonte; `rec` = `pago` = 1,00 presumido. Card 04: COMPRAR "com ressalva e entrada escalonada". | **REBAIXA:** até 9 cotas (R$ 810,00) |
| **JURO11** (R$ 4.078,80, 44 cotas) | **Fundo sem distribuição em novembro** (comunicado de 30/11, motivo NC); preço **derivado** (P/VP × VP); **+51,5% acima do teto** (92,70 × 61,20); cobertura "100%" falsa na prática. | Card 04: AGUARDAR, "rebaixado de COMPRAR". `pago` 0,75 é de outubro; o fundo não pagou em novembro e o motor lê cobertura 100%. | **VETA** |
| **CDII11** (R$ 4.104,12, 46 cotas) | CDI: renda cai na virada do ciclo; VP sem data; +9,3% acima do teto. | 89,22 × 81,60; P/VP 0,908; card 04: AGUARDAR, gatilho ≤ 0,88; Cerrado provisório. | **VETA** |
| **IFRI11** (R$ 4.114,85, 47 cotas) | Política: "só monitorada"; CDI; VP de carta de outubro; +7,3% acima do teto. | 87,55 × 81,60; CLAUDE.md: IFRI11 só monitorada; card 04: "só substitui o CDII11 se o desconto passar de 10%" (hoje 7,7%). | **VETA** |
| **PMLL11** (R$ 979,60, 10 cotas) | +3,5% acima do teto; preço sem data; RBR Malls; cobertura 100% presumida. | 97,96 × 94,63; card 04: COMPRAR (com ressalva); `rec` = `pago` = 1,00 de `premissas.json`, NC. | **MANTÉM** (R$ 979,60) |
| **JSRE11** (R$ 357,42, 6 cotas) | **+32,6% acima do teto**; desconto de 41% sobre o VP pode ser laudo; fundo de fundos. | 59,57 × 44,94; P/VP 0,59; 18,5% do PL em cotas de FIIs; liquidez ~R$ 3,7 mi (estimada). | **MANTÉM** (tamanho de teste) |

**Estrutura da classe FIIs (a objeção principal).** Papel pós-aporte = KNSC11 4.164,86 + IFRI11 4.114,85 + CDII11 4.104,12 + JURO11 4.078,80 + HGCR11 4.050,00 = **R$ 20.512,63 = 89,1% dos FIIs (R$ 23.017,17)** e 19,6% do patrimônio. Tijolo = R$ 2.504,54 (10,9%). A Carteira Ideal (CLAUDE.md) é **Tijolo × Papel 70/30, deslizando no máximo até 60/40**, e o card 04 recomendou 65/35 e "60/40 só após conferir spread e crédito". Com Tijolo em R$ 2.504,54, o limite de 40% de Papel é **R$ 1.669,69**. Os cinco fundos de Papel têm ainda **nota/cobertura iguais a 100% presumidas** (`rec` = `pago`), enquanto o AFHI11, que **divulga** o lucro caixa (81%), é bloqueado: o filtro de cobertura **premia quem não tem dado e pune quem tem**. Os três CDI (CDII11, IFRI11, KNCR11 travado) concentram risco na virada do ciclo; dois setores rotulados separadamente ("Papel (CRI)" 7,85% e "FI-Infra" 11,75%) escondem que, somados, o Papel passa de 15% do patrimônio (19,6%).

**Efeito dos vetos nos FIIs:** retiro JURO11 (R$ 4.078,80), CDII11 (R$ 4.104,12), IFRI11 (R$ 4.114,85) e reduzo KNSC11 e HGCR11 para R$ 829,62 e R$ 810,00 (Papel total R$ 1.639,62 ≤ R$ 1.669,69): **R$ 18.873,01 voltam ao caixa**. FIIs compram R$ 2.976,64 (Papel R$ 1.639,62 + PMLL11 + JSRE11); a classe fica em ~4,0% do patrimônio.

### Compras de Nível 1 sem objeção estrutural

| Ativo | Ataque | Evidência | Veredito |
|---|---|---|---|
| **Tesouro IPCA+ 2045** (R$ 7.484,39) | Taxa com duas leituras (7,09% × 7,15%). | Acima do gatilho de 7,0%; 7,15% do pós-aporte, sob o teto de 10%. | **MANTÉM** (confirmar no Tesouro; taxa mínima 7,00%) |
| **Tesouro IPCA+ 2035** (R$ 7.484,36) | Card 05 chama o 2035 de "NC" e recomendou 2032 + 2045. | `premissas.json`: 7,40% (Tesouro Transparente 02/12); a política manda dividir 2035 e 2045. | **MANTÉM** |
| **VWO / VEA** (R$ 7.031,42 cada) | Concentração em China (VWO); dólar forte com Fed em alta; **pesos iguais** (ver (d)). | Card 05: ranks 1 e 2; −10,6% e −7,6% da máxima; P/L 14,8 e 15,4. | **MANTÉM** |
| **IXC** (R$ 3.808,69) | **Preço conflitante** (54,65 × 59,45–59,68). | Se o preço for ~59,5, a quantidade 12,463537 custa ~R$ 4.140 (+R$ 330). Taxa NC. | **MANTÉM com condição:** confirmar o preço antes de dimensionar |
| **VOO** (R$ 3.808,69) | S&P 500 caro (P/L 22,9) com Fed em alta; peso igual ao do IXC. | Card 05: "dose menor"; base 675,90 × mercado 669,79 a 679,17. | **MANTÉM** |
| **IAU** (R$ 3.222,74) | Máxima de 52 semanas e taxa NC. | Card 05: máxima NC; hedge coerente. | **MANTÉM** |
| **SPHQ** (R$ 800,04) | Card 05: AGUARDAR "compra reduzida"; preço NC; sobrepõe o VOO. | Limite parcial de R$ 800,04 respeitado. | **MANTÉM** |
| **BTC** (R$ 3.065,96) | Volatilidade (~6% num dia); base do Comitê acima do mercado. | 3,00% do pós-aporte (meta). | **MANTÉM** (2–3 parcelas) |
| **ITSA4** (R$ 2.726,00, 200 cotas) | Folga de 1,4% ao teto; DCF do motor (16,26) × card 03 (15,60). | 13,63 × 13,82; limite parcial acatado; pós 2,68%. | **MANTÉM** (ordem limitada em R$ 13,82) |
| **PSSA3** (R$ 1.756,00, 40 cotas) | LPA reportado sustenta o teto. | Card 02: recorrente 3T26 −14,3%; card 03: com LPA 4,40 vira AGUARDAR. | **MANTÉM** com condição: conferir LPA recorrente ≥ R$ 5,0 no RI antes da ordem |

**Nível 0 que eu concordo em manter:** BBSE3 (payout 96%, dependência do BB), BBAS3 (perda de fundamento), PETR4, SAPR4, KLBN4 (quarentena), HGRE11 (preço de 05/08, aquisições sem financiamento), LVBI11 (fusão), HGLG11 (cobertura 82%), HGRU11 (84%), AFHI11 (81%), RBVA11 (69%), HSLG11, KNCR11 (trava), XLP (card 05 AGUARDAR).

### Impacto líquido se o CEO acatar os vetos

| Bloco | Cascata | Após vetos |
|---|---|---|
| Ações | R$ 34.686,03 | R$ 6.828,08 (ITSA4 + PSSA3 + BBDC3) |
| FIIs | R$ 21.849,65 | R$ 2.976,64 |
| Internacional | R$ 25.703,00 | R$ 25.703,00 |
| Renda Fixa | R$ 14.968,75 | R$ 14.968,75 |
| Bitcoin | R$ 3.065,96 | R$ 3.065,96 |
| **Comprado / Caixa** | R$ 100.273,39 / R$ 4,73 | **R$ 53.542,43 / R$ 46.735,69** |

(R$ 27.857,95 de ações + R$ 18.873,01 de FIIs = R$ 46.730,96 devolvidos ao caixa.) O caixa de R$ 46,7 mil (46,6% da verba) é a consequência de a política só admitir compra dentro do teto e de a carteira de FIIs ideal depender de fundos cuja cobertura e P/VP ninguém confirmou. **Não é falha do plano**: é o que a política manda fazer (§4, "o que não couber fica em caixa"). Mas exige uma regra de destino do caixa (ver pontos a corrigir).

## Trava P/VP e fusão LVBI11-HGLG11

**Trava P/VP > 1,00 (Papel).**
- **KNCR11:** travado (P/VP ≈ 1,004; VP derivado de 103,88 ÷ 1,02: dado frágil). Nível 0. ✓
- **KNSC11 (0,96), CDII11 (0,91), IFRI11 (0,92), HGCR11 (0,92 ou 0,86), JURO11 (0,93):** o dono da carteira removeu os vetos de P/VP não oficial e a trava agora é só aritmética (> 1,00). **Passam**, mas **nenhum P/VP veio de informe primário**: são de agregadores, vários sem data, e o do JURO11 é derivado. Registro que a política §4 e o `fiis.obs` ("sem dado = travado") exigiam P/VP confirmado, e que o dono da carteira decidiu o contrário. Está registrado; **não é mais veto meu**, mas segue como risco.
- **P/VP < 1,00 em Papel não é desconto de graça:** é a leitura de risco de crédito. HGCR11 vendeu CRIs e subiu o caixa; JURO11 não distribuiu em novembro. Esse sinal é o que a "regra do P/VP" deixa de ver.
- **Banda Tijolo × Papel:** 89,1% de Papel pós-aporte (ver acima), contra 70/30 e 60/40 máximo.

**Fusão LVBI11 → HGLG11** (alerta permanente).
1. **Estado:** assembleias aprovaram em 30/12/2025; CVM dispensou o reembolso em 03/11/2026; condições cumpridas (06/11). **Faltam** data-base, relação de troca oficial, data de implementação e frações (agregadores/imprensa, nenhum FundosNet). Estimativa não oficial: ~0,728 cota de HGLG11 por LVBI11.
2. **Economia da troca (conta refeita):** troca por VP. LVBI11 a P/VP 0,851 (102,23 ÷ 120,08); HGLG11 a 0,867 (143,02 ÷ 165,02). O titular recebe R$ 120,08 de VP em cotas que valem 0,867 do VP: R$ 104,1 de mercado por R$ 102,23 (conferência: 0,728 × 143,02 = R$ 104,12). **Ganho de cerca de +1,8%**; o desconto relativo quase some. Pequeno e sensível à data-base.
3. **Rendimento:** R$ 1,00 do LVBI11 inclui extraordinário; recorrente 0,78 (cobertura **78%**). HGLG11: cobertura 82%, reserva R$ 0,55/cota.
4. **Vacância e teto:** vacância consolidada sobe levemente (0% × 2,9%); logística pós-aporte permanece em R$ 419,26 (0,40%), sem risco de teto.
5. **Resultado:** LVBI11 e HGLG11 seguem em **Nível 0** nos dois modos; nenhuma compra. ✓ Manter até a relação de troca oficial.

## Saída do validador

Comando: `powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1 -SemRelatorio` (executado por mim após as gravações de 11:49; saída literal):

```
validar_dados: 1654 verificacoes em 15 acoes + 20 FIIs (11 em custodia + radar com dados completos)
AVISOS (nao reprovam; o Advogado do Diabo deve tratar):
  ! KLBN4 : payout DPA/LPA = 129% (> 100%)
  ! KLBN4 : ROE 12m (8.9%) x ROE 5a (28.9%) divergem > 10 p.p.
  ! VALE3 : ROE 12m (13.6%) x ROE 5a (30.4%) divergem > 10 p.p.
  ! SAPR4 : ROE 12m (4.2%) x ROE 5a (14.9%) divergem > 10 p.p.
RESULTADO: ZERO DIVERGENCIAS
```

**Leitura.** O aviso de VALE3 (ROE 12m 13,6% × 5a 30,4%) agora importa: a ação **é comprada na cascata** (R$ 5.209,75), com Cerrado 5,9 e `roe5a` inflado que faz o critério 1 passar. KLBN4 e SAPR4 estão em quarentena. **O validador não cobre** `motor_aporte.js`, as simulações, o `limiteAporte`, as regras de cobertura e de Nível 2 (modificado pela última vez às 11:17), então o "ZERO DIVERGENCIAS" atesta o valuation e **não** o plano de aporte. Também não confere a fidelidade de LPA, VPA e DPA (derivados do Fundamentus).

## Auditoria da simulacao de R$ 100.000

Base: R$ 104.637,56 pós-aporte; verba investível R$ 100.278,12 (aporte + caixa R$ 278,12).

**(a) Sobra.**

| Modo | Distribuído | Sobra | % do pós-aporte |
|---|---|---|---|
| Cascata | R$ 100.273,39 | **R$ 4,73** (lote) ✅ | 0,0% |
| Estrito | R$ 70.069,36 | **R$ 30.208,76** ❌ | 28,9% (banda do caixa: 0–10%) |

Conferência: 34.686,03 + 14.968,75 + 25.703,00 + 21.849,65 + 3.065,96 = 100.273,39 (cascata). A sobra do estrito (R$ 30.208,76) é essencialmente os R$ 30.204,03 de ações de Nível 2 mais o lote. Ela excede a banda de 10% do caixa e **não tem regra de destino**. Zerar o caixa (R$ 278,12) elimina também a reserva tática da política §3.

**(b) Tetos refeitos por mim.**

| Item | Cascata | Estrito |
|---|---|---|
| Maior ativo | Tesouro IPCA+ 2045 R$ 7.484,39 (7,15%); IPCA+ 2035 R$ 7.484,36; **EGIE3 R$ 6.576,45 (6,29%)**; CMIG4 R$ 6.490,94 (6,20%); VALE3 R$ 5.267,00 (5,03%) | IPCA+ 2045 7,15%; VWO/VEA 6,72% |
| Violação de 10% (R$ 10.463,76)? | **Nenhuma** | **Nenhuma** |
| Energia Elétrica (EGIE3 + CMIG4 + ALUP4) | 6.576,45 + 6.490,94 + 2.595,06 = **R$ 15.662,45 (14,97%; folga R$ 33,18)** | R$ 410,66 (0,39%) |
| Bancos (ITSA4 + BBDC3 + BBAS3) | 2.807,78 + 2.414,28 + 326,40 = R$ 5.548,46 (5,30%) | 2.807,78 + 68,20 + 326,40 = R$ 3.202,38 (3,06%) |
| Mineração / Bebidas | VALE3 R$ 5.267,00 (5,03%); ABEV3 R$ 4.436,10 (4,24%) | R$ 57,25; R$ 79,50 |
| Seguros (PSSA3 + BBSE3) | R$ 1.836,55 (1,76%) | idem |
| FI-Infra (CDII11 + IFRI11 + JURO11) | R$ 12.297,77 (**11,75%**) | idem (maior setor do estrito) |
| Papel (CRI) (KNSC11 + HGCR11) | R$ 8.214,86 (7,85%) | idem |
| **Papel somado** (CRI + FI-Infra) | **R$ 20.512,63 = 19,60%** | idem |
| Violação de 15%? | **Nenhuma pelos rótulos do motor**; Energia no limite; **Papel somado passa de 15%** se for tratado como um setor | Nenhuma pelos rótulos; Papel somado 19,6% |

Na cascata, Energia fica a **R$ 33,18** do teto (EGIE3, CMIG4 e ALUP4 comprados acima do teto e dimensionados pelo teto setorial, não pela qualidade). O motor soma "setor" pelo rótulo; **não enxerga a exposição por transparência** (os FI-Infra de CDII11, IFRI11 e JURO11 têm debêntures de energia, saneamento e transporte, que se somam a Energia e Saneamento). O limite de 15% é mais frouxo do que parece.

**(c) As cinco classes cravaram 35/25/22/15/3?**

| Classe | Meta | Cascata | Estrito |
|---|---|---|---|
| Ações | 35% | **35,00%** (R$ 36.621,41) | 6,13% |
| Renda Fixa | 15% | **15,00%** (R$ 15.695,73) | 15,00% |
| Internacional | 25% | **25,00%** (R$ 26.159,39) | 25,00% |
| FIIs | 22% | **22,00%** (R$ 23.017,17) | 22,00% |
| Bitcoin | 3% | **3,00%** (R$ 3.139,13) | 3,00% |

**Sim, a cascata crava as cinco metas** (conferido por mim: 36.621,41 ÷ 104.637,56 = 35,00%, etc.). O estrito crava quatro e deixa Ações em 6,13%. **Mas as metas de Ações e FIIs só fecham porque R$ 30.204,03 (ações) e R$ 20.512,63 (Papel) entram acima do teto e/ou fora da estrutura**: a meta foi cumprida, a política de compra não. Pontos de qualidade: 87% do aporte de Ações (R$ 30.204 de R$ 34.686) é Nível 2.

**(d) Os 7 ETFs têm pesos distintos?** **Não.** Pesos do card 05 e do motor: VWO 24, VEA 24, IXC 13, VOO 13, IAU 11, SPHQ 11, XLP 4 (os `pesoAnticiclico` em `carteira_dados.json` são exatamente esses). Resultado da cascata: VWO e VEA **R$ 7.031,42 cada (27,36%)**; IXC e VOO **R$ 3.808,69 cada (14,82%)**; IAU R$ 3.222,74 (12,54%); SPHQ R$ 800,04 (limite parcial); XLP zero (veto). São **três valores para cinco ETFs com peso livre**: os pares VWO = VEA e IXC = VOO são iguais, embora o card 05 os ranqueie em 8,0 × 7,5 e 7,0 × 6,0. A ordem do CEO diz que os pesos seriam distintos; **os dados não foram alterados**. As quantidades de ETFs são fracionárias (22,846566 cotas de VWO etc.), o que depende de corretora com fracionário; IXC com preço conflitante.

**(e) Fonte única de verdade.**
1. **Relatório, boletim e alerta desatualizados:** `relatorio_aporte_mensal.md` (11:31) e `carteira_dados.json → boletim`/alerta ainda descrevem a simulação de **R$ 50.000** (R$ 30.402,71 distribuídos, sobra R$ 19.875,41; estrito R$ 23.558,51). As simulações de R$ 100.000 gravadas às 11:49 não aparecem. Publicar assim contradiz os arquivos de saída.
2. **Rótulo do Nível 1:** o motor e os relatórios definem "Nível 1 = abaixo do teto", mas a regra do dono (P/VP ≤ 1,00 OU preço ≤ teto) torna "Nível 1" **sete compras de FII acima do teto** (de +3,5% a +51,5%). O rótulo diz o contrário do que aconteceu.
3. **Preço:** `motor_aporte.js` (linha 30) usa `precoVivo` quando existe, e o CLAUDE.md manda usar `preco` (base do Comitê). As simulações coincidem só porque `precoVivo` está vazio; no app com cotação ao vivo os níveis e os lotes mudam.
4. **Política × código:** o `01_POLICY.md` (09:35) não cita Nível 2, cascata, meta como alvo, regra do P/VP ou `limiteAporte`. Hoje a política escrita (§4: "preço ≤ teto", Cerrado ≥ 7, Papel com P/VP confirmado) **contradiz** o que o motor executa por ordem do dono. A decisão do dono é legítima, mas precisa estar na política.
5. **Validador:** não cobre motor nem simulações (11:17).
6. **Cálculo duplicado:** `app.js` (11:27) mantém `resumo()` e `gerarAlertas()` próprios sobre o patrimônio atual, e o motor calcula sobre o pós-aporte; não verifiquei se o app expõe o modo estrito.
7. **Dado de entrada presumido:** a cobertura "100%" dos cinco Papéis e de PMLL11 e JSRE11 vem de `rec = pago` (NC); a regra "cobertura < 85% bloqueia" é só tão boa quanto esse dado.

## Contradições entre pareceres

1. **EGIE3:** card 03 AGUARDAR (máximo R$ 19,57) e card 02 AGUARDAR × motor **N2 R$ 6.524,87**.
2. **CMIG4, ABEV3, ALUP4, WEGE3, FLRY3:** todos AGUARDAR nos cards 02 e 03 × motor N2 (R$ 6.154,04; R$ 4.356,60; R$ 2.572,88; R$ 1.556,16; R$ 1.483,65). ABEV3 tem COMPRAR no card 02 que o card 03 contradiz (máx. 7,85 × preço 15,90).
3. **VALE3:** card 02 AGUARDAR (lucro −53%) e Cerrado 5,9 × motor N2 R$ 5.209,75, **enquanto PETR4 e KLBN4, com a mesma nota 5,9, estão em Quarentena**.
4. **Card 04 × motor (Papel):** card 04 AGUARDAR em KNSC11, CDII11, IFRI11, JURO11, e COMPRAR só HGCR11 (com ressalva) × motor compra os cinco, R$ 20.512,63. Card 04 recomendou deslizar só até 65/35.
5. **JURO11:** card 04 "sem distribuição em novembro" × motor lê cobertura 100% e compra R$ 4.078,80.
6. **Card 05 × motor (ETFs):** card 05 dá pesos que o motor segue (24/24/13/13/11/11/4); a ordem do CEO diz "distintos"; os dados continuam iguais por par.
7. **Card 05 × motor (RF):** card 05 recomenda IPCA+ 2032 + 2045; motor usa 2035 + 2045 (`pesoRF` do 2032 = 0).
8. **Boletim, alerta e relatório × simulações:** R$ 50.000 × R$ 100.000.
9. **2ª quarentena consecutiva:** KLBN4, SAPR4, RBVA11 e HSLG11 (e PETR4 agora) em Quarentena em 01/12 e 03/12; a política §5 pede Bull vs Bear. Sem registro.

## Pontos que o CEO deve corrigir antes de publicar

1. **Responder por escrito a cada VETA/REBAIXA** (CLAUDE.md: não publicar compra vetada sem justificativa escrita): VETA em EGIE3, CMIG4, VALE3, ABEV3, ALUP4, WEGE3, FLRY3, JURO11, CDII11, IFRI11; REBAIXA em KNSC11 e HGCR11. Se o CEO mantiver a cascata, a justificativa deve citar a ordem do dono, ativo por ativo.
2. **VALE3 primeiro:** ou colocá-la em Quarentena como PETR4 e KLBN4 (mesma nota 5,9, política §5) ou justificar o tratamento diferente; hoje a cascata a compra com Cerrado abaixo de 7.
3. **Limitar o Papel:** o dono pode decidir a regra do P/VP, mas a Carteira Ideal (70/30; 60/40 máximo) está no CLAUDE.md; com Tijolo em R$ 2.504,54 o Papel cabe em R$ 1.669,69. Ou o CEO emenda a banda por escrito, ou aplica o limite. Considerar o Papel como **um setor** (19,6% > 15%).
4. **Rotular corretamente:** FII acima do teto não é "Nível 1"; ajustar rótulo e texto do relatório ("Nível 1 = abaixo do teto **ou** P/VP ≤ 1,00").
5. **Dado de cobertura:** não tratar `rec = pago` como cobertura de 100%; JURO11 não pagou em novembro. Marcar a cobertura como NC e bloquear o fundo.
6. **Pesos dos ETFs:** gravar pesos distintos em `premissas.json` (VWO ≠ VEA, IXC ≠ VOO) ou registrar que a igualdade é intencional.
7. **Regenerar relatório, boletim e alerta** para a simulação de R$ 100.000 (cascata e estrito), com a seção `## Parecer do Advogado do Diabo` por ativo e a decisão do CEO.
8. **Caixa:** definir onde ficam R$ 30 a 47 mil (acima da banda de 10% do caixa) e o gatilho de liberação.
9. **Escrever na política** o Nível 2, a meta como alvo, a regra do P/VP do Papel, o `limiteAporte`, a cobertura e o modo estrito.
10. **Preço e validador:** usar `preco` do Comitê no motor; incluir motor e simulações no `validar_dados.ps1`.
11. **Antes da ordem real:** confirmar IXC (54,65 × 59,45–59,68), SPHQ e VOO; LPA recorrente de PSSA3 (≥ R$ 5,0); P/VP e VP de HGCR11, KNSC11, CDII11, IFRI11 e JURO11 em informe primário; preço do PMLL11; LPA do EGIE3 depois do aumento de capital.
12. **Quarentenas:** registrar o Bull vs Bear de KLBN4, SAPR4, RBVA11, HSLG11 e PETR4 (2ª quarentena consecutiva) ou a exceção.

## FIM DO PARECER
