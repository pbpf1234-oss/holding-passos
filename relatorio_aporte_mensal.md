# Relatório do Comitê — simulação do dia 25 com aporte de R$ 100.000,00 (03/12/2026)

**Aviso:** dados de mercado vindos de agregadores e imprensa (nenhum RI/CVM/FundosNet aberto pelos cards). O validador prova consistência aritmética, **não** fidelidade dos dados. Confirme preço, P/VP e rendimento nas fontes oficiais antes de executar qualquer ordem.

## 1. Resumo do CEO

- Patrimônio atual **R$ 4.637,56** (preços-base de 02–03/12; câmbio 5,5917). Simulação do dia 25: aporte **R$ 100.000,00** + caixa/trânsito de **R$ 278,12** (já incluso no patrimônio e liberado) = **pós-aporte R$ 104.637,56**; teto por ativo 10% = **R$ 10.463,76**; teto por setor 15% = **R$ 15.695,63**.
- **Motor novo (`motor_aporte.js`, fonte única do app e da simulação):** metas, teto de 10% por ativo/título e 15% por setor usam o patrimônio **pós-aporte**; cascata Nível 0 (bloqueio), Nível 1 (abaixo do preço-teto, proporcional à Nota Final), Nível 2 (escoamento para Nota Final ≥ 7,5, penalizado pela distância acima do teto) e escoamento entre classes até a banda máxima. Renda Fixa passou a ter 3 títulos (IPCA+ 2032 em carteira, mais IPCA+ 2035 e 2045 do Tesouro Transparente de 02/12) para respeitar o teto de 10% por título.
- **Cobertura de dados (item c):** 19 FIIs da Carteira Ideal (+ IFRI11 monitorado) e os 7 ETFs agora têm nota, preço e preço-teto no motor (FIIs de radar entram como FII normal com qtd 0).
- **Resultado da simulação (cascata, com os vetos do Advogado acatados):** distribuído **R$ 100.275,98**, sobra **R$ 2,14**. **Modo estrito (política: sem Nível 2):** distribuído **R$ 86.366,72**, sobra **R$ 13.911,40 em caixa**.
- **PRINCÍPIO SUPREMO (ordem do dono, 03/12): qualidade e segurança acima de tudo, nas 5 classes.** O motor não persegue o mais barato: o **peso vem da nota qualitativa** e o preço só filtra bolha/ágio.
  - **Ações (35%):** peso = (Nota Buffett + Nota Cerrado) / 2 elevado ao cubo; núcleo de qualidade ≥ 7,75; **trava rígida** em VALE3, CMIG4, PETR4 e BBAS3 (cíclica / risco político / perda de fundamento); bolha = preço acima de 4x o teto. **Dado real:** só o ITSA4 tem nota ≥ 8,5 (8,75); PSSA3 8,20, BBSE3 8,05 (vetada), WEGE3 8,00, ABEV3 7,95 e EGIE3 7,80 formam o núcleo; as notas não foram alteradas para caber na lista do pedido.
  - **FIIs (22%):** núcleo Tijolo Triple-A (HGLG11, BTLG11, LVBI11, HGRE11, XPML11, HGRU11, KNRI11, HGBS11) com P/VP ≤ 1,03 e vacância ≤ 10%, peso = nota do Cerrado ao cubo (sem punir P/FFO; cobertura abaixo de 100% só reduz o peso proporcionalmente e abaixo de 70% bloqueia); fora do núcleo o peso é 40%. Papel ≤ 40% do bloco, só High Grade (nota ≥ 11/13) e travado com P/VP > 1,00.
  - **Internacional (25%):** núcleo VOO + SPHQ + XLP = **67%** do bloco (card 05: VOO 28, SPHQ 24, XLP 15) e VEA 12, IAU 10, VWO 7, IXC 4.
  - **Renda Fixa (15%):** só Tesouro Direto (IPCA+ 2035 e 2045) ou bancário AAA com FGC; **Bitcoin (3%):** só BTC.
- **Ordens anteriores mantidas:** alvo = meta; Papel ≤ 40% / Tijolo ≥ 60% na composição real; vetos de BBSE3 e dos limites parciais de PMLL11, JSRE11 e BBDC3 (esta bloqueada por qualidade). Retirados por ordem do dono: os vetos de LVBI11 (fusão, vira alerta permanente), HGRE11 (preço velho) e os limites de ITSA4, PSSA3 e SPHQ.
- **Modo estrito (política):** além da qualidade, só compra abaixo do preço-teto; sobra em caixa de **R$ 13.911,40**.
## Simulação do dia 25 — cascata (resultado do motor)

### Classes no pós-aporte

| Classe | Hoje | Aporte | Pós-aporte | Meta | Banda |
|---|---|---|---|---|---|
| Ações BR | 41,73% | R$ 34.685,99 | **35,00%** | 35% | 30–40% |
| Renda Fixa | 15,68% | R$ 14.968,75 | **15,00%** | 15% | 10–20% |
| Internacional | 9,84% | R$ 25.703,00 | **25,00%** | 25% | 20–30% |
| FIIs | 25,18% | R$ 21.852,28 | **22,00%** | 22% | 17–27% |
| Bitcoin | 1,58% | R$ 3.065,96 | **3,00%** | 3% | 2–4% |
| Caixa / Trânsito | 6,00% | R$ -278,12 | **0,00%** | 0% | 0–10% |

### Compras (Nível 1 = abaixo do teto; Nível 2 = cascata)

| Ativo | Classe | Nível | Qtd | Valor | % pós | Preço | Teto | Nota Final |
|---|---|---|---|---|---|---|---|---|
| ITSA4 | Ações BR | 1 | 630 | R$ 8.586,90 | 8,28% | 13,63 | 13,82 | 8,78 |
| Tesouro IPCA+ 2045 | Renda Fixa | 1 | 5.4939 | R$ 7.484,39 | 7,15% | 1.362,31 | — | — |
| Tesouro IPCA+ 2035 | Renda Fixa | 1 | 2.8482 | R$ 7.484,36 | 7,15% | 2.627,75 | — | — |
| VOO | Internacional | 1 | 1.904205 | R$ 7.196,84 | 7,02% | 675,90 | — | — |
| PSSA3 | Ações BR | 1 | 160 | R$ 7.024,00 | 6,75% | 43,90 | 50,00 | 8,20 |
| WEGE3 | Ações BR | 1 | 135 | R$ 6.565,05 | 6,55% | 48,63 | 12,67 | 4,59 |
| ABEV3 | Ações BR | 1 | 404 | R$ 6.423,60 | 6,21% | 15,90 | 7,62 | 5,21 |
| SPHQ | Internacional | 1 | 13.264144 | R$ 6.168,72 | 6,19% | 83,17 | — | — |
| EGIE3 | Ações BR | 1 | 236 | R$ 6.086,44 | 5,87% | 25,79 | 16,83 | 5,88 |
| XLP | Internacional | 1 | 7.439524 | R$ 3.855,45 | 3,68% | 92,68 | — | — |
| VEA | Internacional | 1 | 8.086733 | R$ 3.084,36 | 2,95% | 68,21 | — | — |
| BTC | Bitcoin | 1 | 0.009042 | R$ 3.065,96 | 3,00% | 339.063,95 | — | — |
| IAU | Internacional | 1 | 6.699656 | R$ 2.570,30 | 2,46% | 68,61 | — | — |
| HGRE11 | FIIs | 1 | 22 | R$ 2.512,62 | 2,51% | 114,21 | 76,41 | 9,23 |
| BTLG11 | FIIs | 1 | 19 | R$ 1.858,20 | 1,87% | 97,80 | 81,58 | 8,46 |
| VWO | Internacional | 1 | 5.846009 | R$ 1.799,21 | 1,72% | 55,04 | — | — |
| HGBS11 | FIIs | 1 | 101 | R$ 1.715,99 | 1,70% | 16,99 | 13,48 | 8,46 |
| HGLG11 | FIIs | 1 | 11 | R$ 1.573,22 | 1,64% | 143,02 | 100,41 | 8,46 |
| LVBI11 | FIIs | 1 | 15 | R$ 1.533,45 | 1,56% | 102,23 | 81,58 | 8,46 |
| JURO11 | FIIs | 1 | 15 | R$ 1.390,50 | 1,33% | 92,70 | 61,20 | 9,23 |
| KNSC11 | FIIs | 1 | 162 | R$ 1.357,56 | 1,30% | 8,38 | 6,53 | 9,23 |
| HGCR11 | FIIs | 1 | 15 | R$ 1.350,00 | 1,29% | 90,00 | 81,60 | 9,23 |
| XPML11 | FIIs | 1 | 15 | R$ 1.348,50 | 1,29% | 89,90 | 66,52 | 7,69 |
| CDII11 | FIIs | 1 | 15 | R$ 1.338,30 | 1,28% | 89,22 | 81,60 | 9,23 |
| IFRI11 | FIIs | 1 | 15 | R$ 1.313,25 | 1,26% | 87,55 | 81,60 | 9,23 |
| HGRU11 | FIIs | 1 | 11 | R$ 1.265,55 | 1,21% | 115,05 | 71,91 | 7,69 |
| KNRI11 | FIIs | 1 | 8 | R$ 1.209,52 | 1,30% | 151,19 | 98,31 | 7,69 |
| IXC | Internacional | 1 | 3.156487 | R$ 1.028,12 | 0,98% | 58,25 | — | — |
| PMLL11 | FIIs | 1 | 10 | R$ 979,60 | 1,03% | 97,96 | 94,63 | 9,23 |
| ALZR11 | FIIs | 1 | 76 | R$ 748,60 | 0,75% | 9,85 | 8,60 | 8,46 |
| JSRE11 | FIIs | 1 | 6 | R$ 357,42 | 0,46% | 59,57 | 44,94 | 9,23 |

### Nível 0 (bloqueio total)

| Ativo | Motivos |
|---|---|
| BBSE3 | veto do Advogado do Diabo: payout 96% (dividend trap), Bazin 10/10 infla a Nota Final, dependencia do BB (lucro -66%, |
| BBDC3 | qualidade (Buffett+Cerrado)/2 = 7.25 < 7.75 (fora do nucleo de qualidade) |
| FLRY3 | qualidade (Buffett+Cerrado)/2 = 6.70 < 7.75 (fora do nucleo de qualidade) |
| CMIG4 | qualidade (Buffett+Cerrado)/2 = 6.55 < 7.75 (fora do nucleo de qualidade); trava de qualidade: risco de governanca/politico (estatal de MG) e lucro do 3T26 inflado por reversao de provisao |
| ALUP4 | qualidade (Buffett+Cerrado)/2 = 6.55 < 7.75 (fora do nucleo de qualidade) |
| SAPR4 | em quarentena; qualidade (Buffett+Cerrado)/2 = 6.35 < 7.75 (fora do nucleo de qualidade); bolha: preco 10.6x o preco-teto |
| VALE3 | qualidade (Buffett+Cerrado)/2 = 6.10 < 7.75 (fora do nucleo de qualidade); trava de qualidade: ciclica de commodity (superciclo), lucro -53% no 3T26 e divida em alta |
| KLBN4 | em quarentena; qualidade (Buffett+Cerrado)/2 = 5.85 < 7.75 (fora do nucleo de qualidade); bolha: preco 5.6x o preco-teto |
| PETR4 | em quarentena; qualidade (Buffett+Cerrado)/2 = 5.85 < 7.75 (fora do nucleo de qualidade); trava de qualidade: risco politico/governanca (controlador define dividendos) e quarentena |
| BBAS3 | perda de fundamento; qualidade (Buffett+Cerrado)/2 = 5.65 < 7.75 (fora do nucleo de qualidade); trava de qualidade: perda de fundamento (ROE 2,8%, guidance cortado) e risco politico |
| KNCR11 | TRAVA P/VP > 1,00 (Papel) |
| RBVA11 | em quarentena; cobertura do recorrente 69% < 70% |
| HSLG11 | em quarentena |
| AFHI11 | Papel exige High Grade (>= 11/13) |

### Auditoria automática

- (a) Sobra não alocada: R$ 2,14 ✅
- (b) Maior ativo pós-aporte: ITSA4 8,28% (teto 10%); violações por ativo: nenhuma ✅
- (b) Maior setor pós-aporte: Bancos 8,66% (teto 15%); violações por setor: nenhuma ✅
- (c) FIIs com nota e preço-teto: 19/19; ETFs com nota e preço: 7/7
- Compras em ativo de Nível 0: nenhuma ✅


### Modo estrito (resumo)

| Classe | Aporte (estrito) | Pós-aporte | Meta |
|---|---|---|---|
| Ações BR | R$ 20.776,73 | 21,71% | 35% |
| Renda Fixa | R$ 14.968,75 | 15,00% | 15% |
| Internacional | R$ 25.703,00 | 25,00% | 25% |
| FIIs | R$ 21.852,28 | 22,00% | 22% |
| Bitcoin | R$ 3.065,96 | 3,00% | 3% |
| Caixa / Trânsito | R$ -278,12 | 0,00% | 0% |


## 2. Tabelas do motor (geradas por `validar_dados.ps1 -Tabelas`)

### Acoes
| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,20 | 0,76 | 0,57 | 2,25 | 2,23 | Quarentena | -320,8% | 5,9 | MANTER — OBSERVAÇÃO |
| CMIG4 | 11,23 | 8,41 | 6,73 | 17,00 | 17,68 | Saudável | -33,6% | 7,1 | MANTER |
| BBAS3 | 16,32 | 10,89 | 8,71 | 9,50 | 39,50 | Perda de Fundamento — Avaliar Venda | -49,9% | 7,1 | MANTER |
| WEGE3 | 48,63 | 18,11 | 15,39 | 12,67 | 12,62 | Saudável | -168,5% | 8,2 | MANTER |
| ITSA4 | 13,63 | 16,26 | 13,82 | 18,33 | 18,23 | Saudável | 16,2% | 10,0 | COMPRAR |
| ABEV3 | 15,90 | 8,96 | 7,62 | 14,33 | 11,61 | Saudável | -77,4% | 8,2 | MANTER |
| BBDC3 | 13,64 | 16,84 | 13,47 | 22,83 | 29,46 | Saudável | 19,0% | 8,2 | MANTER |
| VALE3 | 57,25 | 40,16 | 30,12 | 50,63 | 77,11 | Saudável | -42,5% | 5,9 | MANTER — OBSERVAÇÃO |
| EGIE3 | 25,79 | 24,81 | 19,85 | 16,83 | 30,71 | Saudável | -4,0% | 8,8 | MANTER |
| FLRY3 | 23,55 | 10,86 | 8,69 | 6,67 | 17,96 | Saudável | -116,8% | 7,1 | MANTER |
| PSSA3 | 43,90 | 58,95 | 50,11 | 50,00 | 57,60 | Saudável | 25,5% | 9,4 | COMPRAR |
| PETR4 | 41,81 | 54,97 | 41,23 | 45,63 | 83,86 | Quarentena | 23,9% | 5,9 | MANTER — OBSERVAÇÃO |
| BBSE3 | 36,65 | 43,37 | 36,86 | 77,50 | 27,21 | Saudável | 15,5% | 8,8 | MANTER |
| SAPR4 | 6,87 | 0,81 | 0,65 | 1,83 | 7,91 | Quarentena | -746,1% | 6,5 | MANTER — OBSERVAÇÃO |
| ALUP4 | 11,09 | 6,81 | 5,45 | 5,50 | 15,15 | Saudável | -63,0% | 7,1 | MANTER |

### FIIs
| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 7,92 | 6,97 | 5,58 | 9,4% | 0,75 | 69% | -13,7% | 9/13 | MANTER |
| KNRI11 | 151,19 | 122,89 | 98,31 | 7,5% | 0,93 | 85% | -23,0% | 10/13 | MANTER |
| HGLG11 | 143,02 | 125,51 | 100,41 | 8,1% | 0,87 | 82% | -14,0% | 11/13 | MANTER |
| JSRE11 | 59,57 | 56,18 | 44,94 | 10,1% | 0,59 | 100% | -6,0% | 12/13 | MANTER |
| HGRE11 | 114,21 | 95,51 | 76,41 | 8,9% | 0,76 | 100% | -19,6% | 12/13 | MANTER |
| LVBI11 | 102,23 | 101,97 | 81,58 | 9,2% | 0,85 | 78% | -0,3% | 11/13 | MANTER |
| BTLG11 | 97,80 | 101,97 | 81,58 | 9,6% | 0,92 | 96% | 4,1% | 11/13 | MANTER |
| PMLL11 | 97,96 | 118,29 | 94,63 | 12,2% | 0,82 | 100% | 17,2% | 12/13 | MANTER |
| HSLG11 | 76,21 | 63,24 | 50,59 | 9,8% | 0,69 | 95% | -20,5% | 8/13 | MANTER — OBSERVAÇÃO |
| HGBS11 | 16,99 | 16,85 | 13,48 | 10,6% | 0,84 | 88% | -0,8% | 11/13 | MANTER |
| ALZR11 | 9,85 | 10,75 | 8,60 | 10,0% | 0,92 | 97% | 8,3% | 11/13 | MANTER |
| XPML11 | 89,90 | 83,15 | 66,52 | 9,9% | 0,82 | 93% | -8,1% | 10/13 | MANTER |
| HGRU11 | 115,05 | 89,89 | 71,91 | 8,3% | 0,89 | 84% | -28,0% | 10/13 | MANTER |
| HGCR11 | 90,00 | 102,00 | 81,60 | 13,3% | 0,92 | 100% | 11,8% | 12/13 | MANTER |
| AFHI11 | 91,29 | 80,58 | 64,46 | 10,4% | 0,96 | 81% | -13,3% | 8/13 | MANTER — OBSERVAÇÃO |
| KNSC11 | 8,38 | 8,16 | 6,53 | 11,5% | 0,96 | 100% | -2,7% | 12/13 | MANTER |
| KNCR11 | 102,29 | 112,20 | 89,76 | 12,9% | 1,00 | 100% | 8,8% | 11/13 | MANTER |
| CDII11 | 89,22 | 102,00 | 81,60 | 13,4% | 0,91 | 100% | 12,5% | 12/13 | MANTER |
| JURO11 | 92,70 | 76,50 | 61,20 | 9,7% | 0,93 | 100% | -21,2% | 12/13 | MANTER |
| IFRI11 | 87,55 | 102,00 | 81,60 | 13,7% | 0,92 | 100% | 14,2% | 12/13 | MANTER |

## Parecer do Advogado do Diabo

Card 06 em várias passadas (a íntegra está em `pareceres/parecer_06_advogado.md`; passadas anteriores em `saida/`). Resposta do CEO:

| Ativo | Veredito do Advogado | Decisão do CEO |
|---|---|---|
| BBSE3 | VETA (dividend trap, dependência do BB) | **Acatado.** Nível 0 (`vetoAdvogado`); fica fora apesar da nota 8,05 |
| VALE3, CMIG4, PETR4, BBAS3 (+ KLBN4, SAPR4) | VETA | **Acatado e reforçado:** `travaQualidade` (cíclica, risco político/governança, perda de fundamento) |
| BBDC3, FLRY3, ALUP4 | VETA (qualidade/preço) | **Acatado:** ficam fora do núcleo de qualidade (nota < 7,75) |
| ITSA4, PSSA3, WEGE3, ABEV3, EGIE3 (compras acima do preço-teto) | VETA (preço acima do teto; WEGE3 a 3,8x) | **Não acatado (justificado):** ordem do dono: peso por qualidade, preço só filtra bolha (> 4x o teto). Risco: pagar ágio sobre o DCF conservador; usar ordem limitada ou o modo estrito |
| LVBI11 | VETA (fusão com HGLG11 sem razão de troca) | **Não acatado (ordem do dono):** LVBI11 integra o núcleo Tijolo. **Alerta permanente:** a relação de troca oficial ainda não saiu |
| HGRE11 | VETA (preço velho 05/08) | **Não acatado (ordem do dono):** fundo do núcleo; confirmar preço e financiamento das aquisições antes de executar |
| HGLG11, HGRU11, KNRI11, XPML11, BTLG11, HGBS11 | VETA (cobertura 82% a 96%) | **Não acatado (ordem do dono):** cobertura só reduz o peso; abaixo de 70% bloqueia |
| JURO11, CDII11, IFRI11, KNSC11, HGCR11 (Papel) | VETA (P/VP só de agregador) | **Não acatado (ordem do dono):** só High Grade, ≤ 40% do bloco e travado com P/VP > 1,00. Confirmar P/VP oficial; JURO11 depende da titularidade fiscal |
| PMLL11, JSRE11 | REBAIXA | **Acatado:** limites de R$ 979,60 e R$ 357,42; fora do núcleo Tijolo (peso 40%) |
| XLP, SPHQ | VETA/REBAIXA | **Não acatado (ordem do dono):** XLP e SPHQ compõem o núcleo internacional |
| Cascata entre classes e destino do caixa | Para na meta; sobra fica em caixa (conta BTG, reserva Selic/CDI até ~5%) | **Mantido** |
### Auditoria da simulação (itens a–d da ordem)

- **(a) Sobra não alocada:** cascata R$ 2,14 (centavos de lote); estrito R$ 13.911,40 (política: Nível 2 desligado).
- **(b) Tetos pós-aporte:** maior ativo ITSA4 8,28% (teto 10% = R$ 10.463,76); maior setor Bancos 8,66% (teto 15% = R$ 15.695,63). Violações por ativo: nenhuma; por setor: nenhuma.
- **(c) Notas e preços:** FIIs com nota e preço-teto 19/19; ETFs com nota e preço 7/7.
- **(d) Fonte única de verdade:** `motor_aporte.js` calcula a distribuição para o app (`app.js`) e para a simulação (`simular_dia25.ps1`); `valuation.ps1` calcula todos os números de valuation; este relatório usa as tabelas do validador. O app usa cotação ao vivo para o patrimônio e pode diferir em centavos da simulação (que usa os preços-base do Comitê).

## 3. Pendências do dono

- Decidir entre modo estrito e cascata (e se relaxa algum filtro de elegibilidade).
- Confirmar em RI/FundosNet: LPA recorrente de PSSA3, P/VP oficial dos Papéis, cobertura de FIIs com cobertura < 100%, relação de troca LVBI11 → HGLG11 e titularidade fiscal (PF × PJ) para JURO11.
- Quarentena: KLBN4, SAPR4 e PETR4 (cards 02/03), BBAS3 em perda de fundamento, RBVA11 e HSLG11.