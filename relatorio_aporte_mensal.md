# Relatório do Comitê — simulação do dia 25 com aporte de R$ 100.000,00 (03/12/2026)

**Aviso:** dados de mercado vindos de agregadores e imprensa (nenhum RI/CVM/FundosNet aberto pelos cards). O validador prova consistência aritmética, **não** fidelidade dos dados. Confirme preço, P/VP e rendimento nas fontes oficiais antes de executar qualquer ordem.

## 1. Resumo do CEO

- Patrimônio atual **R$ 4.637,56** (preços-base de 02–03/12; câmbio 5,5917). Simulação do dia 25: aporte **R$ 100.000,00** + caixa/trânsito de **R$ 278,12** (já incluso no patrimônio e liberado) = **pós-aporte R$ 104.637,56**; teto por ativo 10% = **R$ 10.463,76**; teto por setor 15% = **R$ 15.695,63**.
- **Motor novo (`motor_aporte.js`, fonte única do app e da simulação):** metas, teto de 10% por ativo/título e 15% por setor usam o patrimônio **pós-aporte**; cascata Nível 0 (bloqueio), Nível 1 (abaixo do preço-teto, proporcional à Nota Final), Nível 2 (escoamento para Nota Final ≥ 7,5, penalizado pela distância acima do teto) e escoamento entre classes até a banda máxima. Renda Fixa passou a ter 3 títulos (IPCA+ 2032 em carteira, mais IPCA+ 2035 e 2045 do Tesouro Transparente de 02/12) para respeitar o teto de 10% por título.
- **Cobertura de dados (item c):** 19 FIIs da Carteira Ideal (+ IFRI11 monitorado) e os 7 ETFs agora têm nota, preço e preço-teto no motor (FIIs de radar entram como FII normal com qtd 0).
- **Resultado da simulação (cascata, com os vetos do Advogado acatados):** distribuído **R$ 100.271,65**, sobra **R$ 6,47**. **Modo estrito (política: sem Nível 2):** distribuído **R$ 51.163,87**, sobra **R$ 49.114,25 em caixa**.
- **Como a sobra foi zerada (ordens do dono, 03/12):** (1) o alvo de cada classe é a **meta** (não o teto da banda); (2) FII entra no Nível 1 com **P/VP ≤ 1,00 ou abaixo do teto Gordon** (Papel só trava com P/VP > 1,00; o Papel fica limitado a 40% do bloco FIIs pós-aporte e o Tijolo tem no mínimo 60%, banda 70/30 até 60/40); FII com cobertura de 85% a 100% ou Cerrado 8/13 só entra no Nível 2 (abaixo de 85% bloqueia); (3) o Nível 2 das ações escoa para todas as fora de quarentena/perda de fundamento, ponderado pela Nota Final (mínimo do Nível 2 = 0); (4) ETFs com pesos anticíclicos distintos (card 05: VWO 25, VEA 21, IXC 15, VOO 13, IAU 11, SPHQ 9, XLP 6).
- **O preço dessa decisão (aviso do Advogado do Diabo):** cerca de **R$ 30 mil em ações são compradas acima do preço-teto** (de +1% a +280%; ex.: WEGE3 e VALE3 muito acima do teto, VALE3 com Cerrado 5,9) e a maior parte dos FIIs de Nível 1/2 também está acima do teto Gordon. **No modo estrito (política), a sobra em caixa é de R$ 49.114,25.** A escolha entre cascata e estrito é do dono; a recomendação do CEO continua sendo o modo estrito, ou a cascata só com ordem limitada.
## Simulação do dia 25 — cascata (resultado do motor)

### Classes no pós-aporte

| Classe | Hoje | Aporte | Pós-aporte | Meta | Banda |
|---|---|---|---|---|---|
| Ações BR | 41,73% | R$ 34.686,03 | **35,00%** | 35% | 30–40% |
| Renda Fixa | 15,68% | R$ 14.968,75 | **15,00%** | 15% | 10–20% |
| Internacional | 9,84% | R$ 25.703,00 | **25,00%** | 25% | 20–30% |
| FIIs | 25,18% | R$ 21.847,91 | **22,00%** | 22% | 17–27% |
| Bitcoin | 1,58% | R$ 3.065,96 | **3,00%** | 3% | 2–4% |
| Caixa / Trânsito | 6,00% | R$ -278,12 | **0,00%** | 0% | 0–10% |

### Compras (Nível 1 = abaixo do teto; Nível 2 = cascata)

| Ativo | Classe | Nível | Qtd | Valor | % pós | Preço | Teto | Nota Final |
|---|---|---|---|---|---|---|---|---|
| Tesouro IPCA+ 2045 | Renda Fixa | 1 | 5.4939 | R$ 7.484,39 | 7,15% | 1.362,31 | — | — |
| Tesouro IPCA+ 2035 | Renda Fixa | 1 | 2.8482 | R$ 7.484,36 | 7,15% | 2.627,75 | — | — |
| VWO | Internacional | 1 | 22.229374 | R$ 6.841,47 | 6,54% | 55,04 | — | — |
| EGIE3 | Ações BR | 2 | 253 | R$ 6.524,87 | 6,28% | 25,79 | 16,83 | 5,88 |
| CMIG4 | Ações BR | 2 | 548 | R$ 6.154,04 | 6,20% | 11,23 | 6,73 | 6,73 |
| VEA | Internacional | 1 | 15.067351 | R$ 5.746,84 | 5,49% | 68,21 | — | — |
| VALE3 | Ações BR | 2 | 91 | R$ 5.209,75 | 5,03% | 57,25 | 30,12 | 5,23 |
| ABEV3 | Ações BR | 2 | 274 | R$ 4.356,60 | 4,24% | 15,90 | 7,62 | 5,21 |
| IXC | Internacional | 1 | 12.602624 | R$ 4.104,88 | 3,92% | 58,25 | — | — |
| VOO | Internacional | 1 | 0.941293 | R$ 3.557,57 | 3,54% | 675,90 | — | — |
| BTC | Bitcoin | 1 | 0.009042 | R$ 3.065,96 | 3,00% | 339.063,95 | — | — |
| IAU | Internacional | 1 | 7.846409 | R$ 3.010,25 | 2,88% | 68,61 | — | — |
| ITSA4 | Ações BR | 1 | 200 | R$ 2.726,00 | 2,68% | 13,63 | 13,82 | 8,78 |
| ALZR11 | FIIs | 2 | 266 | R$ 2.620,10 | 2,54% | 9,85 | 8,60 | 8,46 |
| ALUP4 | Ações BR | 2 | 232 | R$ 2.572,88 | 2,48% | 11,09 | 5,45 | 4,15 |
| BTLG11 | FIIs | 2 | 26 | R$ 2.542,80 | 2,52% | 97,80 | 81,58 | 8,46 |
| BBDC3 | Ações BR | 2 | 172 | R$ 2.346,08 | 2,31% | 13,64 | 13,47 | 7,94 |
| HGBS11 | FIIs | 2 | 128 | R$ 2.174,72 | 2,14% | 16,99 | 13,48 | 8,46 |
| XPML11 | FIIs | 2 | 24 | R$ 2.157,60 | 2,06% | 89,90 | 66,52 | 7,69 |
| CDII11 | FIIs | 1 | 21 | R$ 1.873,62 | 1,79% | 89,22 | 81,60 | 9,23 |
| JURO11 | FIIs | 1 | 20 | R$ 1.854,00 | 1,77% | 92,70 | 61,20 | 9,23 |
| IFRI11 | FIIs | 1 | 21 | R$ 1.838,55 | 1,76% | 87,55 | 81,60 | 9,23 |
| KNSC11 | FIIs | 1 | 219 | R$ 1.835,22 | 1,75% | 8,38 | 6,53 | 9,23 |
| KNRI11 | FIIs | 2 | 12 | R$ 1.814,28 | 1,88% | 151,19 | 98,31 | 7,69 |
| HGCR11 | FIIs | 1 | 20 | R$ 1.800,00 | 1,72% | 90,00 | 81,60 | 9,23 |
| PSSA3 | Ações BR | 1 | 40 | R$ 1.756,00 | 1,72% | 43,90 | 50,00 | 8,20 |
| XLP | Internacional | 1 | 3.168333 | R$ 1.641,95 | 1,57% | 92,68 | — | — |
| WEGE3 | Ações BR | 2 | 32 | R$ 1.556,16 | 1,77% | 48,63 | 12,67 | 4,59 |
| FLRY3 | Ações BR | 2 | 63 | R$ 1.483,65 | 1,46% | 23,55 | 6,67 | 3,97 |
| PMLL11 | FIIs | 1 | 10 | R$ 979,60 | 1,03% | 97,96 | 94,63 | 9,23 |
| SPHQ | Internacional | 1 | 1.720267 | R$ 800,04 | 1,06% | 83,17 | — | — |
| JSRE11 | FIIs | 1 | 6 | R$ 357,42 | 0,46% | 59,57 | 44,94 | 9,23 |

### Nível 0 (bloqueio total)

| Ativo | Motivos |
|---|---|
| BBSE3 | veto do Advogado do Diabo: payout 96% (dividend trap), Bazin 10/10 infla a Nota Final, dependencia do BB (lucro -66%, |
| PETR4 | em quarentena; nota do Cerrado 5.9 < 7 (so Nivel 2) |
| BBAS3 | perda de fundamento |
| SAPR4 | em quarentena; nota do Cerrado 6.5 < 7 (so Nivel 2) |
| KLBN4 | em quarentena; nota do Cerrado 5.9 < 7 (so Nivel 2) |
| HGRE11 | veto do Advogado do Diabo: preco desatualizado (ultimo 05/08/26), aquisicoes com financiamento nao confirmado |
| HGLG11 | dividendo nao coberto pelo recorrente (cobertura 82%) |
| LVBI11 | veto do Advogado do Diabo: fusao com HGLG11 pendente: sem relacao de troca oficial; rendimento inclui extraordinario; dividendo nao coberto pelo recorrente (cobertura 78%) |
| KNCR11 | TRAVA P/VP > 1,00 (Papel) |
| HGRU11 | dividendo nao coberto pelo recorrente (cobertura 84%) |
| RBVA11 | em quarentena; dividendo nao coberto pelo recorrente (cobertura 69%) |
| HSLG11 | em quarentena; nota Cerrado FIIs 8/13 < 9 (so Nivel 2); dividendo nao coberto pelo recorrente (cobertura 95%) (so Nivel 2) |
| AFHI11 | dividendo nao coberto pelo recorrente (cobertura 81%); nota Cerrado FIIs 8/13 < 9 (so Nivel 2) |

### Auditoria automática

- (a) Sobra não alocada: R$ 6,47 ❌
- (b) Maior ativo pós-aporte: Tesouro IPCA+ 2045 7,15% (teto 10%); violações por ativo: nenhuma ✅
- (b) Maior setor pós-aporte: Energia Elétrica 14,97% (teto 15%); violações por setor: nenhuma ✅
- (c) FIIs com nota e preço-teto: 19/19; ETFs com nota e preço: 7/7
- Compras em ativo de Nível 0: nenhuma ✅


### Modo estrito (resumo)

| Classe | Aporte (estrito) | Pós-aporte | Meta |
|---|---|---|---|
| Ações BR | R$ 4.482,00 | 6,13% | 35% |
| Renda Fixa | R$ 14.968,75 | 15,00% | 15% |
| Internacional | R$ 25.703,00 | 25,00% | 25% |
| FIIs | R$ 2.944,16 | 3,93% | 22% |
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

Card 06 em duas passadas (a íntegra está em `pareceres/parecer_06_advogado.md`; a 1ª passada, com 15 linhas VETA, em `saida/parecer_06_1a_passada.md`). Resposta do CEO a cada veto:

| Ativo | Veredito do Advogado | Decisão do CEO |
|---|---|---|
| PSSA3, ITSA4, PMLL11, JSRE11, SPHQ, BBDC3 | REBAIXA (limites parciais) | **Acatado:** `limiteAporte` R$ 1.756,00 / 2.726,00 / 979,60 / 357,42 / 800,04 / 2.346,08 |
| BBSE3, LVBI11, HGRE11 | VETA | **Acatado:** Nível 0 (`vetoAdvogado`) |
| XLP | VETA (card 05 recomenda AGUARDAR) | **Não acatado (ordem do dono):** os 7 ETFs da AUVP recebem peso; XLP entra com o menor peso (6) |
| Tijolo de Nível 2 (ALZR11, BTLG11, HGBS11, XPML11, KNRI11): ~R$ 11,3 mil acima do teto Gordon e com cobertura de 85% a 97% | VETA | **Não acatado (justificado):** o dono ordenou Tijolo ≥ 60% do bloco FIIs com escoamento de Nível 2 nos fundos fora de quarentena; fundos com cobertura < 85% (HGLG11, HGRU11, LVBI11) continuam bloqueados. Risco: corte de rendimento; execute só após conferir o informe mensal e a cobertura |
| Ações de Nível 2 acima do teto (EGIE3, CMIG4, VALE3, ABEV3, ALUP4, WEGE3, FLRY3) | VETA (R$ ~30 mil acima do teto; VALE3 com Cerrado 5,9 < 7) | **Não acatado (justificado):** o dono ordenou o escoamento do Nível 2 para todas as ações fora de quarentena/perda de fundamento, ponderado pela Nota Final, para cravar a meta de 35%. Cada compra está rotulada Nível 2 no app e no relatório. Risco: pagar até 3,8x o teto; executar só com ordem limitada ou usar o modo estrito |
| JURO11, CDII11, IFRI11, KNSC11, HGCR11 (Papel) | VETA (P/VP só de agregador) | **Não acatado (justificado):** ordem do dono: Papel só trava com P/VP > 1,00. Condição de execução: confirmar o P/VP no informe oficial antes de comprar; JURO11 depende ainda da titularidade fiscal (PF × PJ) |
| FIIs: 89% em Papel (e 78,6% no modo estrito) | Acima de 60/40 | **Corrigido:** Papel ≤ 40% do bloco FIIs na composição real pós-aporte, nos dois modos (o excedente volta ao caixa) |
| Pesos dos 7 ETFs iguais em pares | Rejeitado pela auditoria | **Corrigido:** card 05 reemitiu pesos distintos |
| Relatório/boletim de R$ 50.000 desatualizados | Fonte única | **Corrigido:** relatório, boletim e alerta regenerados para R$ 100.000 |
| Rótulo "Nível 1" nos FIIs | P/VP ≤ 1 pode estar acima do teto Gordon | **Registrado:** para FIIs, Nível 1 = P/VP ≤ 1,00 **ou** abaixo do teto Gordon || Estrutura do Nível 2 (compra acima do teto) | VETA estrutural: viola o §4 da política | **Não acatado integralmente.** A cascata foi ordenada pelo dono; por isso o app tem o **modo estrito** e este relatório traz os dois resultados. **Recomendação do CEO:** executar o modo estrito, ou a cascata somente com ordem limitada no preço-teto |
| Cascata entre classes (rodada anterior) | Joga R$ 6 mil em RF, Internacional e BTC acima da meta (card 05: a sobra volta ao caixa) | **Acatado:** o escoamento entre classes passou a parar na **meta** (a ordem era cravar as metas), não na banda máxima |
| Destino do caixa | Não há regra de destino para o caixa que sobra (acima da banda de 10%) | **Registrado:** a sobra espera na conta BTG (caixa remunerado) como munição, com reserva de liquidez Selic/CDI até ~5% (política §3); gatilhos de liberação: ativo ≤ preço-teto, trava de Papel liberada por informe oficial, relação de troca LVBI11 → HGLG11 divulgada |
| Banda Tijolo × Papel | Papel acima de 65/35 sem gatilho de crédito | **Resolvido:** Papel fica em 0% (todos vetados); a banda 70/30 não é atingida por falta de Papel elegível |

### Auditoria da simulação (itens a–d da ordem)

- **(a) Sobra não alocada:** cascata R$ 6,47 (centavos de lote); estrito R$ 49.114,25 (política: Nível 2 desligado).
- **(b) Tetos pós-aporte:** maior ativo Tesouro IPCA+ 2045 7,15% (teto 10% = R$ 10.463,76); maior setor Energia Elétrica 14,97% (teto 15% = R$ 15.695,63). Violações por ativo: nenhuma; por setor: nenhuma.
- **(c) Notas e preços:** FIIs com nota e preço-teto 19/19; ETFs com nota e preço 7/7.
- **(d) Fonte única de verdade:** `motor_aporte.js` calcula a distribuição para o app (`app.js`) e para a simulação (`simular_dia25.ps1`); `valuation.ps1` calcula todos os números de valuation; este relatório usa as tabelas do validador. O app usa cotação ao vivo para o patrimônio e pode diferir em centavos da simulação (que usa os preços-base do Comitê).

## 3. Pendências do dono

- Decidir entre modo estrito e cascata (e se relaxa algum filtro de elegibilidade).
- Confirmar em RI/FundosNet: LPA recorrente de PSSA3, P/VP oficial dos Papéis, cobertura de FIIs com cobertura < 100%, relação de troca LVBI11 → HGLG11 e titularidade fiscal (PF × PJ) para JURO11.
- Quarentena: KLBN4, SAPR4 e PETR4 (cards 02/03), BBAS3 em perda de fundamento, RBVA11 e HSLG11.