# Relatório do Comitê — rodada completa e simulação do dia 25 (03/12/2026)

**Aviso:** dados de mercado vindos de agregadores e imprensa (nenhum RI/CVM/FundosNet aberto pelos cards). O validador prova consistência aritmética, **não** fidelidade dos dados. Confirme preço, P/VP e rendimento nas fontes oficiais antes de executar qualquer ordem.

## 1. Resumo do CEO

- Patrimônio atual **R$ 4.637,56** (preços-base de 02–03/12; câmbio 5,5917). Simulação do dia 25: aporte **R$ 50.000,00** + caixa/trânsito de **R$ 278,12** (já incluso no patrimônio e liberado) = **pós-aporte R$ 54.637,56**; teto por ativo 10% = **R$ 5.463,76**; teto por setor 15% = **R$ 8.195,63**.
- **Motor novo (`motor_aporte.js`, fonte única do app e da simulação):** metas, teto de 10% por ativo/título e 15% por setor usam o patrimônio **pós-aporte**; cascata Nível 0 (bloqueio), Nível 1 (abaixo do preço-teto, proporcional à Nota Final), Nível 2 (escoamento para Nota Final ≥ 7,5, penalizado pela distância acima do teto) e escoamento entre classes até a banda máxima. Renda Fixa passou a ter 3 títulos (IPCA+ 2032 em carteira, mais IPCA+ 2035 e 2045 do Tesouro Transparente de 02/12) para respeitar o teto de 10% por título.
- **Cobertura de dados (item c):** 19 FIIs da Carteira Ideal (+ IFRI11 monitorado) e os 7 ETFs agora têm nota, preço e preço-teto no motor (FIIs de radar entram como FII normal com qtd 0).
- **Resultado da simulação (cascata, com os vetos do Advogado acatados):** distribuído **R$ 30.402,71**, sobra **R$ 19.875,41**. **Modo estrito (política: sem Nível 2):** distribuído **R$ 26.719,61**, sobra **R$ 23.558,51 em caixa**.
- **Por que sobra dinheiro:** só **3 de 15 ações e 2 FIIs** passam os filtros da política (quarentena, veto, nota do Cerrado, cobertura < 100%, Papel sem P/VP oficial). Renda Fixa (15%), Internacional (25%) e Bitcoin (3%) ficam **exatamente na meta**; Ações e FIIs ficam abaixo da meta por falta de ativo elegível, e o que não cabe fica em caixa (a cascata entre classes para na meta, nunca estoura classe). Sem os vetos o motor chegava a sobra ≈ R$ 0,00, mas comprando fundo em fusão, Papel sem P/VP oficial e FIIs com dividendo descoberto (ver seção do Advogado). **Decisão do dono pendente:** relaxar algum filtro (e assumir o risco) ou deixar a sobra como munição para o próximo aporte.

## Simulação do dia 25 — cascata (resultado do motor)

### Classes no pós-aporte

| Classe | Hoje | Aporte | Pós-aporte | Meta | Banda |
|---|---|---|---|---|---|
| Ações BR | 41,73% | R$ 6.828,08 | **16,04%** | 35% | 30–40% |
| Renda Fixa | 15,68% | R$ 7.468,66 | **15,00%** | 15% | 10–20% |
| Internacional | 9,84% | R$ 13.202,99 | **25,00%** | 25% | 20–30% |
| FIIs | 25,18% | R$ 1.337,02 | **4,58%** | 22% | 17–27% |
| Bitcoin | 1,58% | R$ 1.565,96 | **3,00%** | 3% | 2–4% |
| Caixa / Trânsito | 6,00% | R$ -278,12 | **0,00%** | 0% | 0–10% |

### Compras (Nível 1 = abaixo do teto; Nível 2 = cascata)

| Ativo | Classe | Nível | Qtd | Valor | % pós | Preço | Teto | Nota Final |
|---|---|---|---|---|---|---|---|---|
| Tesouro IPCA+ 2045 | Renda Fixa | 1 | 2.7412 | R$ 3.734,36 | 6,83% | 1.362,31 | — | — |
| Tesouro IPCA+ 2035 | Renda Fixa | 1 | 1.4211 | R$ 3.734,30 | 6,83% | 2.627,75 | — | — |
| VWO | Internacional | 1 | 11.378768 | R$ 3.502,01 | 6,41% | 55,04 | — | — |
| VEA | Internacional | 1 | 9.181754 | R$ 3.502,01 | 6,41% | 68,21 | — | — |
| ITSA4 | Ações BR | 1 | 200 | R$ 2.726,00 | 5,14% | 13,63 | 13,82 | 8,78 |
| BBDC3 | Ações BR | 2 | 172 | R$ 2.346,08 | 4,42% | 13,64 | 13,47 | 7,94 |
| IXC | Internacional | 1 | 6.207484 | R$ 1.896,92 | 3,47% | 54,65 | — | — |
| VOO | Internacional | 1 | 0.501905 | R$ 1.896,92 | 3,74% | 675,90 | — | — |
| PSSA3 | Ações BR | 1 | 40 | R$ 1.756,00 | 3,29% | 43,90 | 50,00 | 8,20 |
| IAU | Internacional | 1 | 4.183769 | R$ 1.605,09 | 2,94% | 68,61 | — | — |
| BTC | Bitcoin | 1 | 0.004618 | R$ 1.565,96 | 3,00% | 339.063,95 | — | — |
| PMLL11 | FIIs | 2 | 10 | R$ 979,60 | 1,97% | 97,96 | 94,63 | 9,23 |
| SPHQ | Internacional | 1 | 1.720267 | R$ 800,04 | 2,04% | 83,17 | — | — |
| JSRE11 | FIIs | 2 | 6 | R$ 357,42 | 0,87% | 59,57 | 44,94 | 9,23 |

### Nível 0 (bloqueio total)

| Ativo | Motivos |
|---|---|
| BBSE3 | veto do Advogado do Diabo: payout 96% (dividend trap), Bazin 10/10 infla a Nota Final, dependencia do BB (lucro -66%, |
| PETR4 | em quarentena; nota do Cerrado 5.9 < 7 |
| VALE3 | nota do Cerrado 5.9 < 7 |
| BBAS3 | perda de fundamento |
| SAPR4 | em quarentena; nota do Cerrado 6.5 < 7 |
| KLBN4 | em quarentena; nota do Cerrado 5.9 < 7 |
| HGRE11 | veto do Advogado do Diabo: preco desatualizado (ultimo 05/08/26), aquisicoes com financiamento nao confirmado |
| HGCR11 | veto do Advogado do Diabo: P/VP de agregador (0,86 a 0,92) e LTV/devedores/atrasos nao confirmados: desconto pode ser |
| KNSC11 | veto do Advogado do Diabo: Papel sem P/VP oficial confirmado (agregador sem data): mesmo criterio que vetou HGCR11 e  |
| CDII11 | veto do Advogado do Diabo: Papel sem P/VP oficial confirmado (VP sem data) e renda em CDI cai na virada do ciclo |
| JURO11 | veto do Advogado do Diabo: preco derivado (P/VP x VP), isencao depende de a carteira ser pessoa fisica (titularidade  |
| IFRI11 | veto do Advogado do Diabo: Papel so monitorado (politica) e sem P/VP oficial confirmado |
| HGLG11 | dividendo nao coberto pelo recorrente (cobertura 82%) |
| LVBI11 | veto do Advogado do Diabo: fusao com HGLG11 pendente: sem relacao de troca oficial; rendimento inclui extraordinario; dividendo nao coberto pelo recorrente (cobertura 78%) |
| BTLG11 | dividendo nao coberto pelo recorrente (cobertura 96%) |
| HGBS11 | dividendo nao coberto pelo recorrente (cobertura 88%) |
| ALZR11 | dividendo nao coberto pelo recorrente (cobertura 97%) |
| KNCR11 | TRAVA P/VP > 1,00 (Papel) |
| KNRI11 | dividendo nao coberto pelo recorrente (cobertura 85%) |
| XPML11 | dividendo nao coberto pelo recorrente (cobertura 93%) |
| HGRU11 | dividendo nao coberto pelo recorrente (cobertura 84%) |
| RBVA11 | em quarentena; dividendo nao coberto pelo recorrente (cobertura 69%) |
| HSLG11 | em quarentena; nota Cerrado FIIs 8/13 < 9; dividendo nao coberto pelo recorrente (cobertura 95%) |
| AFHI11 | nota Cerrado FIIs 8/13 < 9; dividendo nao coberto pelo recorrente (cobertura 81%) |
| XLP | veto do Advogado do Diabo: card 05 recomenda AGUARDAR (defensivo caro, colado na maxima); motor nao pode tratar como  |

### Auditoria automática

- (a) Sobra não alocada: R$ 19.875,41 ❌
- (b) Maior ativo pós-aporte: Tesouro IPCA+ 2045 6,83% (teto 10%); violações por ativo: nenhuma ✅
- (b) Maior setor pós-aporte: Bancos 10,16% (teto 15%); violações por setor: nenhuma ✅
- (c) FIIs com nota e preço-teto: 19/19; ETFs com nota e preço: 7/7
- Compras em ativo de Nível 0: nenhuma ✅


### Modo estrito (resumo)

| Classe | Aporte (estrito) | Pós-aporte | Meta |
|---|---|---|---|
| Ações BR | R$ 4.482,00 | 11,75% | 35% |
| Renda Fixa | R$ 7.468,66 | 15,00% | 15% |
| Internacional | R$ 13.202,99 | 25,00% | 25% |
| FIIs | R$ 0,00 | 2,14% | 22% |
| Bitcoin | R$ 1.565,96 | 3,00% | 3% |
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
| PSSA3 | REBAIXA: LPA reportado ≠ recorrente; máx. 40 cotas | **Acatado.** `limiteAporte` R$ 1.756,00 gravado na fonte |
| ITSA4 | REBAIXA: folga de 1,4% sobre o teto; concentração | **Acatado.** `limiteAporte` R$ 2.726,00; executar com ordem limitada em R$ 13,82 |
| BBDC3 | VETA (Nível 2, acima do teto, moat fraco, ROE 5a < 15%); na 2ª passada: a cascata empurrava R$ 4.992 para ele | **Parcialmente acatado:** o Nível 2 é o que o dono especificou (Nota Final 7,94 ≥ 7,5, 1,3% acima do teto), mas o veto total virou **limite de R$ 2.346,08** (`limiteAporte`, valor da 1ª passada); o excedente vai ao caixa. No modo estrito não há compra |
| PMLL11 / JSRE11 | REBAIXA: 10 e 6 cotas | **Acatado.** `limiteAporte` R$ 979,60 e R$ 357,42 |
| KNSC11, CDII11, IFRI11 | VETA: Papel sem P/VP oficial (padrão duplo com HGCR11/JURO11) | **Acatado.** Nível 0 (`vetoAdvogado`): ou todos os Papéis passam ou nenhum; nenhum passa |
| LVBI11 | VETA: fusão com HGLG11 sem razão de troca oficial | **Acatado.** Nível 0 |
| HGLG11, BTLG11, ALZR11, HGBS11, KNRI11, XPML11, HGRU11 | VETA: dividendo não coberto pelo recorrente (cobertura de 78% a 97%) | **Acatado como regra sistêmica:** FII com cobertura < 100% é Nível 0 (política: FFO recorrente ≥ 100%) |
| HGRE11 | VETA: preço velho (05/08/26) e aquisições com financiamento não confirmado | **Acatado.** Nível 0 |
| XLP | VETA: o card 05 recomenda AGUARDAR | **Acatado.** Nível 0 |
| SPHQ | REBAIXA: card 05 AGUARDAR, só metade | **Acatado.** `limiteAporte` R$ 800,04 |
| IXC | REBAIXA: preço com 8,8% de conflito entre fontes | **Acatado como condição de execução:** confirmar o preço em tela e dimensionar pelo preço confirmado |
| VWO, VEA, VOO, IAU, BTC | MANTÉM | **Mantido.** BTC em 2–3 parcelas |
| Tesouro IPCA+ 2035 e 2045 | MANTÉM (card 05 diverge: citou 2032 + 2045) | **Mantido:** política §3 manda IPCA+ 2035/2045 com taxa ≥ 7%; PU oficial do Tesouro Transparente de 02/12; o card 05 tratou o 2035 como "não confirmado". Taxa mínima 7,00% confirmada no site na hora da ordem |
| Estrutura do Nível 2 (compra acima do teto) | VETA estrutural: viola o §4 da política | **Não acatado integralmente.** A cascata foi ordenada pelo dono; por isso o app tem o **modo estrito** e este relatório traz os dois resultados. **Recomendação do CEO:** executar o modo estrito, ou a cascata somente com ordem limitada no preço-teto |
| Cascata entre classes | Joga R$ 6 mil em RF, Internacional e BTC acima da meta (card 05: a sobra volta ao caixa) | **Acatado:** o escoamento entre classes passou a parar na **meta** (a ordem era cravar as metas), não na banda máxima |
| Destino do caixa | Não há regra de destino para o caixa que sobra (acima da banda de 10%) | **Registrado:** a sobra espera na conta BTG (caixa remunerado) como munição, com reserva de liquidez Selic/CDI até ~5% (política §3); gatilhos de liberação: ativo ≤ preço-teto, trava de Papel liberada por informe oficial, relação de troca LVBI11 → HGLG11 divulgada |
| Banda Tijolo × Papel | Papel acima de 65/35 sem gatilho de crédito | **Resolvido:** Papel fica em 0% (todos vetados); a banda 70/30 não é atingida por falta de Papel elegível |

### Auditoria da simulação (itens a–d da ordem)

- **(a) Sobra não alocada:** cascata R$ 19.875,41; estrito R$ 23.558,51. Não chegou a R$ 0,00 porque os filtros acima removem ativos elegíveis e a cascata entre classes não passa da meta; a aritmética fecha (sem os vetos a sobra era ≈ R$ 0,00, mas comprando ativos vetados).
- **(b) Tetos pós-aporte:** maior ativo Tesouro IPCA+ 2045 6,83% (teto 10% = R$ 5.463,76); maior setor Bancos 10,16% (teto 15% = R$ 8.195,63). Violações por ativo: nenhuma; por setor: nenhuma.
- **(c) Notas e preços:** FIIs com nota e preço-teto 19/19; ETFs com nota e preço 7/7.
- **(d) Fonte única de verdade:** `motor_aporte.js` calcula a distribuição para o app (`app.js`) e para a simulação (`simular_dia25.ps1`); `valuation.ps1` calcula todos os números de valuation; este relatório usa as tabelas do validador. O app usa cotação ao vivo para o patrimônio e pode diferir em centavos da simulação (que usa os preços-base do Comitê).

## 3. Pendências do dono

- Decidir entre modo estrito e cascata (e se relaxa algum filtro de elegibilidade).
- Confirmar em RI/FundosNet: LPA recorrente de PSSA3, P/VP oficial dos Papéis, cobertura de FIIs com cobertura < 100%, relação de troca LVBI11 → HGLG11 e titularidade fiscal (PF × PJ) para JURO11.
- Quarentena: KLBN4, SAPR4 e PETR4 (cards 02/03), BBAS3 em perda de fundamento, RBVA11 e HSLG11.