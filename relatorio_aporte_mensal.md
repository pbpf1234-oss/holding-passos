# Relatório de Aporte — Comitê Mensal (03/12/2026) — 6 cards no Maestri

> **Como este comitê foi feito:** o @CEO (card 01) não pesquisou nem calculou nada. Despachou em paralelo as ordens aos cards **02 Qualitativo (Buffett & Cerrado)**, **03 Valuation & Quant**, **04 FIIs (Papel & Tijolo)** e **05 Macro & Exterior**;
> depois acionou o **06 Advogado do Diabo & Auditoria** com os quatro pareceres. Pareceres em `pareceres/`. As tabelas de valuation abaixo foram **geradas por `validar_dados.ps1 -Tabelas`** e o validador fechou em **ZERO DIVERGÊNCIAS**.
> ⚠ **O ZERO prova consistência aritmética, não fidelidade dos dados:** quase toda a base é de fontes secundárias (imprensa, agregadores) e a rodada anterior; LPA/VPA/DPA, VP de FIIs e preços **não foram confirmados em RI/CVM/FundosNet**.
> Confirmar nas fontes primárias antes de qualquer compra. Novas metas AUVP vigentes (Ações 35% · FIIs 22% · Internacional 25% · Renda Fixa 15% · Bitcoin 3%).

## 1. Resumo executivo
- Patrimônio consolidado: **R$ 4.714,61** (preços-base de 01/12/2026; nenhuma cotação foi atualizada nesta rodada). Sem mudança de posições.
- **Nenhuma ação e nenhum FII está em COMPRAR.** Os COMPRAR dos cards 02 (ITSA4, VALE3, PSSA3, BBSE3, SAPR4), 03 (PETR4) e 04 (HGRE11, JSRE11, PMLL11) foram **vetados ou rebaixados pelo Advogado do Diabo** e o **motor não os aprova** (preço acima do máximo ou nota < 7); decisão do CEO abaixo.
- Ações (42,4%) estão **acima da banda de 30–40%**: aporte zero. FIIs (25,0%) estão dentro da banda (17–27%) mas acima da meta de 22%: sem aporte. Nada é vendido.
- **Aporte de R$ 1.000,00 vai para as duas classes abaixo do mínimo:** Internacional (9,7% vs mínimo 20%) e Bitcoin (1,6% vs mínimo 2%).
- **Carteira Ideal de FIIs (19 fundos):** 11 em custódia e 8 em radar (XPML11, HGRU11, HGCR11, AFHI11, KNSC11, KNCR11, CDII11, JURO11) + IFRI11 monitorado. **Nenhum Papel pode ser comprado**: sem P/VP oficial (fail-closed); KNSC11 está travado (último P/VP conhecido 1,03).
- **Fusão LVBI11 → HGLG11:** relação de troca oficial ainda não divulgada; alerta permanente (seção 7).
- **Margem de segurança passou a ser dinâmica** (10/15/20/25%, definida pelo motor pela Nota Buffett, moat e perfil). Registrado em `CLAUDE.md`, `01_POLICY.md` e `02_PHILOSOPHY.md`.

## 2. Bandas (metas AUVP)
| Classe | Valor | Atual | Meta | Banda | Situação |
|---|---|---|---|---|---|
| Ações BR | R$ 1.999,78 | 42,4% | 35% | 30–40% | 🔴 acima — aporte zero |
| Renda Fixa | R$ 726,98 | 15,4% | 15% | 10–20% | 🟢 dentro (acima da meta) |
| Internacional (7 ETFs) | R$ 456,39 | 9,7% | 25% | 20–30% | 🟡 abaixo do mínimo — prioridade |
| FIIs (19) | R$ 1.180,17 | 25,0% | 22% | 17–27% | 🟢 dentro (acima da meta) |
| Bitcoin | R$ 73,17 | 1,6% | 3% | 2–4% | 🟡 abaixo do mínimo — prioridade |
| Caixa + trânsito | R$ 278,12 | 5,9% | — | — | munição / reserva tática |

FIIs: hoje **100% Tijolo / 0% Papel** (alvo neutro 70/30, até 60/40). O espaço do Papel só abre quando houver P/VP oficial ≤ 1,00 e spread gordo.
Setores: Bancos 10,6% · Papel e Celulose 9,3% · Logística 9,0% · Energia Elétrica 8,9% · Bens de Capital 6,4% — nenhum acima do teto de 15% (drill-down por setor no app).
**Atenção (Advogado):** KLBN4 sozinha pesa 9,3% do patrimônio (alerta do teto por ativo > 8,5%, teto 10%).

## 3. Renda Fixa — decisão anticíclica
- Base do Tesouro Direto de **02/12/2026** (Tesouro Transparente, lida pelo radar 10h15): IPCA+ 2045 = **IPCA + 7,15%**; IPCA+ 2032 = IPCA + 7,40%; Prefixado 2037 = 14,24% a.a. Selic meta 13,75% (alta); curva prefixada plana (pré longo − Selic = +0,49 p.p.).
- Faixa **≥ 7,0% e < 8,0%** (prêmio alto): quando houver aporte de RF, **100% em IPCA+ longo (2035/2045)**, nada em Selic; prefixado não dispara (a regra do prefixado exige taxa bem acima da Selic). Preferir o **principal** (sem cupom) se a taxa for semelhante (o card 05 viu 7,09% no principal e 7,15% com juros semestrais).
- **Decisão do CEO (acolhendo o Advogado):** a RF está em 15,4% (acima da meta de 15%) e as classes abaixo do mínimo têm prioridade (`1 da política). **Aporte de RF = R$ 0,00** nesta rodada; o R$ 30 sugerido pelo card 05 não tinha base na hierarquia. A posição de IPCA+ 2032 a 7,60% continua travada.
- A decisão de **antecipar aporte em RF por prêmio ≥ 7%** (a política só permite a antecipação a partir de 8,0%) fica como pendência do usuário.
- Radar diário `radar_renda_fixa_10h15.ps1`: todo dia útil 10h15 diz o que procurar no secundário do BTG/AUVP (indexador, prazo, taxa mínima vs. Tesouro, só emissor com FGC) e avisa no ntfy.

## 4. Plano de aporte (R$ 1.000,00 novos) — *ordens sugeridas; nada foi comprado*
Base: **R$ 1.000,00 novos**; o caixa de R$ 278,12 (5,9%) **fica como reserva tática** (~5% da política). Distribuição proporcional ao que falta para as classes abaixo do mínimo chegarem à meta (patrimônio pós-aporte R$ 5.714,61):

| Classe | Falta para a meta | Aporte | Ordem sugerida |
|---|---|---|---|
| Internacional | R$ 972,26 | **R$ 908,21** (≈ US$ 162,42 a 5,5917) | VOO ≈ US$ 96,24 + SPHQ ≈ US$ 66,18 (equaliza os dois). **Antes do próximo aporte, confirmar preço de VEA/VWO** (1º e 2º do ranking anticíclico) e reavaliar o split: SPHQ+VOO são 100% EUA |
| Bitcoin | R$ 98,27 | **R$ 91,79** | BTC (preço-base explícito: ~US$ 56 mil; fontes divergem 7%) |
| Renda Fixa / Ações / FIIs | — | R$ 0,00 | RF acima da meta; Ações acima da banda; FIIs acima da meta |

Depois do aporte (aprox.): Ações 35,0% · FIIs 20,7% · Internacional 23,9% · RF 12,7% · BTC 2,9% · Caixa 4,9%. **Custos:** câmbio (câmbio-base 5,5917, AwesomeAPI de 02/12 18:29; o card 05 viu 5,5872), IOF e spread da remessa.
Correção de conta feita pelo CEO (apontada pelo Advogado): R$ 880 equivaleriam a **US$ 157,5**, não US$ 79.

## 5. Valuation completo (DCF conservador, Bazin, Graham, Cerrado)
Ações: DCF FCFE 10 anos + perpetuidade, FCFE = LPA × (1 − g/ROE), **ROE 12m = LPA ÷ VPA** (o ROE médio de 5 anos é campo separado, `roe5a`), Ke 13–15%, g ≤ 4%, **preço máximo = DCF × (1 − margem dinâmica)**, teto = menor entre Bazin e preço máximo,
Bazin = DPA ÷ 6% (perene) ou 8% (cíclica), Graham = √(22,5 × LPA × VPA). LPA, VPA e DPA **por ação do ticker da custódia** (nunca unit). Cíclicas usam o **menor** entre LPA reportado e normalizado (normalizar para cima não é conservador).
Margens dinâmicas: 10% (Nota Buffett ≥ 8,5 e moat Forte) · 15% (nota 7,0–8,4, moat não Fraco) · 25% (cíclica) · 20% (demais). FIIs: Gordon sobre o recorrente, preço máximo = valor justo × 0,80.

### Acoes
| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,36 | 0,76 | 0,57 | 2,25 | 2,23 | Quarentena | -341,8% | 5,9 | MANTER — OBSERVAÇÃO |
| CMIG4 | 11,44 | 8,40 | 6,72 | 14,67 | 17,72 | Saudável | -36,3% | 7,1 | MANTER |
| BBAS3 | 17,04 | 6,88 | 5,50 | 11,33 | 35,29 | Quarentena | -147,8% | 8,2 | MANTER |
| WEGE3 | 50,11 | 18,11 | 15,39 | 12,67 | 12,62 | Saudável | -176,7% | 8,2 | MANTER |
| ITSA4 | 14,28 | 15,75 | 13,39 | 16,00 | 18,01 | Saudável | 9,3% | 9,4 | MANTER |
| ABEV3 | 16,01 | 8,74 | 7,43 | 10,00 | 11,49 | Saudável | -83,2% | 8,2 | MANTER |
| BBDC3 | 14,49 | 16,85 | 13,48 | 21,67 | 29,45 | Saudável | 14,0% | 8,2 | MANTER |
| VALE3 | 58,19 | 40,20 | 30,15 | 50,63 | 76,96 | Saudável | -44,8% | 5,9 | MANTER — OBSERVAÇÃO |
| EGIE3 | 26,75 | 14,42 | 12,26 | 18,67 | 25,03 | Saudável | -85,5% | 8,8 | MANTER |
| FLRY3 | 23,96 | 10,87 | 8,70 | 11,67 | 17,94 | Saudável | -120,3% | 7,1 | MANTER |
| PSSA3 | 44,77 | 41,21 | 35,03 | 50,00 | 50,58 | Saudável | -8,6% | 8,8 | MANTER |
| PETR4 | 42,04 | 54,96 | 41,22 | 45,25 | 83,96 | Saudável | 23,5% | 5,9 | MANTER — OBSERVAÇÃO |
| BBSE3 | 37,22 | 43,28 | 36,79 | 75,50 | 27,18 | Saudável | 14,0% | 8,2 | MANTER |
| SAPR4 | 6,86 | 6,11 | 4,89 | 1,83 | 13,39 | Quarentena | -12,4% | 7,1 | MANTER |
| ALUP4 | 11,10 | 6,82 | 5,46 | 5,50 | 15,13 | Saudável | -62,8% | 7,1 | MANTER |
### FIIs
| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 8,06 | 6,97 | 5,58 | 9,2% | 0,76 | 69% | -15,7% | 9/13 | MANTER |
| KNRI11 | 152,32 | 122,89 | 98,31 | 7,4% | 0,93 | 85% | -23,9% | 10/13 | MANTER |
| HGLG11 | 145,50 | 125,51 | 100,41 | 7,9% | 0,88 | 82% | -15,9% | 11/13 | MANTER |
| JSRE11 | 59,95 | 56,18 | 44,94 | 10,0% | 0,59 | 100% | -6,7% | 12/13 | MANTER |
| HGRE11 | 114,21 | 95,51 | 76,41 | 8,9% | 0,76 | 100% | -19,6% | 12/13 | MANTER |
| LVBI11 | 102,43 | 101,97 | 81,58 | 9,1% | 0,85 | 98% | -0,4% | 11/13 | MANTER |
| BTLG11 | 99,38 | 101,97 | 81,58 | 9,4% | 0,94 | 96% | 2,5% | 11/13 | MANTER |
| PMLL11 | 98,26 | 118,29 | 94,63 | 12,2% | 0,83 | 100% | 16,9% | 12/13 | MANTER |
| HSLG11 | 76,21 | 63,24 | 50,59 | 9,8% | 0,69 | 95% | -20,5% | 8/13 | MANTER — OBSERVAÇÃO |
| HGBS11 | 17,74 | 16,85 | 13,48 | 10,1% | 0,86 | 88% | -5,3% | 11/13 | MANTER |
| ALZR11 | 9,95 | 10,84 | 8,67 | 10,0% | 0,93 | 98% | 8,2% | 11/13 | MANTER |

### Nota Final das ações e pesos (atual → alvo)
Nota Final = 0,30 Buffett + 0,25 Cerrado (0–10) + 0,20 Valuation (DCF/Graham) + 0,15 Bazin recorrente + 0,10 Fórmula Mágica. Peso-Alvo na Classe = Nota Final ÷ Σ notas × 100%; Peso-Alvo na Carteira = × meta da classe (35%).
⚠ A Nota Buffett (30% da nota) é julgamento qualitativo do card 02 sem fonte primária; o preço é contado em ~65% da Nota Final (Buffett "Preço vs. Valor" + Valuation + Bazin). Os pesos-alvo herdam essa incerteza e **não autorizam compra**: quem autoriza é o veredito do motor.

| Ativo | Buffett | Cerrado | Valuation | Bazin | Mágica | Nota Final | Pesos (atual → alvo) | Badge |
|---|---|---|---|---|---|---|---|---|
| ITSA4 | 7,3 | 9,4 | 8,0 | 7,4 | 7,0 | **7,95** | classe 4,3% → 9,4% · carteira 1,8% → 3,3% | AGUARDAR |
| BBDC3 | 6,2 | 8,2 | 10,0 | 10,0 | 5,0 | **7,91** | classe 3,6% → 9,4% · carteira 1,5% → 3,3% | AGUARDAR |
| PSSA3 | 7,3 | 8,8 | 5,3 | 7,3 | 6,0 | **7,15** | classe 2,2% → 8,5% · carteira 0,9% → 3,0% | AGUARDAR |
| PETR4 | 5,8 | 5,9 | 10,0 | 6,5 | 9,0 | **7,09** | classe 2,1% → 8,4% · carteira 0,9% → 2,9% | AGUARDAR |
| BBSE3 | 7,3 | 8,2 | 2,7 | 10,0 | 7,0 | **6,98** | classe 1,9% → 8,3% · carteira 0,8% → 2,9% | AGUARDAR |
| CMIG4 | 6,0 | 7,1 | 4,9 | 10,0 | 6,0 | **6,66** | classe 17,2% → 7,9% · carteira 7,3% → 2,8% | AGUARDAR |
| SAPR4 | 6,3 | 7,1 | 8,6 | 0,0 | 4,0 | **5,79** | classe 1,7% → 6,9% · carteira 0,7% → 2,4% | AGUARDAR |
| VALE3 | 6,8 | 5,9 | 3,0 | 2,4 | 8,0 | **5,27** | classe 2,9% → 6,3% · carteira 1,2% → 2,2% | AGUARDAR |
| ABEV3 | 7,5 | 8,2 | 0,0 | 0,0 | 4,0 | **4,70** | classe 4,0% → 5,6% · carteira 1,7% → 2,0% | AGUARDAR |
| EGIE3 | 7,0 | 8,8 | 0,0 | 0,0 | 4,0 | **4,70** | classe 2,7% → 5,6% · carteira 1,1% → 2,0% | AGUARDAR |
| WEGE3 | 7,7 | 8,2 | 0,0 | 0,0 | 2,0 | **4,56** | classe 15,0% → 5,4% · carteira 6,4% → 1,9% | AGUARDAR |
| ALUP4 | 6,3 | 7,1 | 1,4 | 0,0 | 3,0 | **4,24** | classe 1,1% → 5,0% · carteira 0,5% → 1,8% | AGUARDAR |
| FLRY3 | 6,2 | 7,1 | 0,0 | 0,0 | 3,0 | **3,93** | classe 2,4% → 4,7% · carteira 1,0% → 1,6% | AGUARDAR |
| BBAS3 | 5,8 | 8,2 | 0,0 | 0,0 | 1,0 | **3,89** | classe 17,0% → 4,6% · carteira 7,2% → 1,6% | AGUARDAR |
| KLBN4 | 6,0 | 5,9 | 0,0 | 0,0 | 1,0 | **3,38** | classe 21,8% → 4,0% · carteira 9,3% → 1,4% | AGUARDAR |

### FIIs em custódia — Tijolo (70% da classe, alvo neutro)
| Fundo | Tipo | Nota | Peso na classe | Peso na carteira | Badge |
|---|---|---|---|---|---|
| JSRE11 | Tijolo | 12/13 | 10,2% → 7,1% | 2,5% → 1,6% | AGUARDAR |
| PMLL11 | Tijolo | 12/13 | 8,3% → 7,1% | 2,1% → 1,6% | AGUARDAR |
| HGRE11 | Tijolo | 12/13 | 9,7% → 7,1% | 2,4% → 1,6% | AGUARDAR |
| HGBS11 | Tijolo | 11/13 | 6,0% → 6,5% | 1,5% → 1,4% | AGUARDAR |
| BTLG11 | Tijolo | 11/13 | 8,4% → 6,5% | 2,1% → 1,4% | AGUARDAR |
| ALZR11 | Tijolo | 11/13 | 3,4% → 6,5% | 0,8% → 1,4% | AGUARDAR |
| LVBI11 | Tijolo | 11/13 | 8,7% → 6,5% | 2,2% → 1,4% | AGUARDAR |
| HGLG11 | Tijolo | 11/13 | 12,3% → 6,5% | 3,1% → 1,4% | AGUARDAR |
| KNRI11 | Tijolo | 10/13 | 12,9% → 5,9% | 3,2% → 1,3% | AGUARDAR |
| RBVA11 | Tijolo | 9/13 | 13,7% → 5,3% | 3,4% → 1,2% | AGUARDAR |
| HSLG11 | Tijolo | 8/13 | 6,5% → 4,7% | 1,6% → 1,0% | AGUARDAR |

### Radar anticíclico de FIIs (saldo R$ 0,00) — sem dados oficiais confirmados
| Fundo | Tipo | Indexador | Badge | Situação |
|---|---|---|---|---|
| XPML11 | Tijolo | - | RADAR ANTICICLICO |  |
| HGRU11 | Tijolo | - | RADAR ANTICICLICO |  |
| HGCR11 | Papel | IPCA | RADAR ANTICICLICO | P/VP não confirmado: sem aporte até o informe oficial liberar a trava (P/VP ≤ 1,00) |
| AFHI11 | Papel | IPCA | RADAR ANTICICLICO | P/VP não confirmado: sem aporte até o informe oficial liberar a trava (P/VP ≤ 1,00) |
| KNSC11 | Papel | IPCA | TRAVADO P/VP > 1 | TRAVA: papel com P/VP acima de 1,00 não recebe aporte (último P/VP conhecido 1,03, fev/2026 (obsoleto; fonte Safra, card 04); sem informe atual) |
| KNCR11 | Papel | CDI | RADAR ANTICICLICO | P/VP não confirmado: sem aporte até o informe oficial liberar a trava (P/VP ≤ 1,00) |
| CDII11 | Papel | CDI | RADAR ANTICICLICO | P/VP não confirmado: sem aporte até o informe oficial liberar a trava (P/VP ≤ 1,00) |
| JURO11 | Papel | IPCA | RADAR ANTICICLICO | P/VP não confirmado: sem aporte até o informe oficial liberar a trava (P/VP ≤ 1,00) |
| IFRI11 | Papel | - | RADAR ANTICICLICO | P/VP não confirmado: sem aporte até o informe oficial liberar a trava (P/VP ≤ 1,00) |

### ETFs internacionais — ranking anticíclico do card 05
| ETF | Rank | Score | Situação | Peso na classe | Badge |
|---|---|---|---|---|---|
| VEA | 1 | 7 | radar | 0,0% → 17,3% | RADAR ANTICICLICO |
| VWO | 2 | 6,5 | radar | 0,0% → 16,0% | RADAR ANTICICLICO |
| SPHQ | 3 | 6,5 | em carteira | 68,4% → 16,0% | COMPRAR |
| VOO | 4 | 6 | em carteira | 31,6% → 14,8% | COMPRAR |
| XLP | 5 | 5,5 | radar | 0,0% → 13,6% | RADAR ANTICICLICO |
| IAU | 6 | 5 | radar | 0,0% → 12,3% | RADAR ANTICICLICO |
| IXC | 7 | 4 | radar | 0,0% → 9,9% | RADAR ANTICICLICO |

## 6. O que os especialistas encontraram (resumo; dados NÃO confirmados em RI)
- **Qualitativo (02):** moat Forte só em WEGE3, ABEV3 e BBSE3; piores notas Buffett: BBAS3 e PETR4 (5,8). Cerrado de 15 ações entregue (card 02 é o dono do Cerrado).
- **Valuation (03):** **todas as 15 ações estão acima do preço máximo** pela margem dinâmica (nenhuma em COMPRAR); cíclicas KLBN4/VALE3/PETR4 com LPA conservador; BBAS3 com LPA/DPA provavelmente defasados (lucro 3T26 −66%).
- **FIIs (04):** 11 em custódia com dados da rodada anterior/agregadores; radar sem P/VP; fusão LVBI11 → HGLG11 aprovada, relação de troca **não divulgada** (VP implícito ≈ 0,728).
- **Macro (05):** Fed 3,75–4,00%, Selic 13,75% (não confirmada em fonte oficial pelo card; o radar confirmou no BCB), S&P caro (P/L 22,9), IPCA+ 2045 em 7,15%.

## 7. Parecer do Advogado do Diabo (card 06) e decisão final do CEO
Resumo do parecer integral em `pareceres/parecer_06_advogado.md`. Validador rodado pelo Advogado e pelo CEO: ZERO DIVERGÊNCIAS (avisos de ROE 12m × 5a tratados abaixo).

| Ativo | Ataque (resumo) | Veredito | Decisão final do CEO |
|---|---|---|---|
| **PETR4** | Classe acima da banda; preço acima do máximo (margem 25%); nota < 7; DY é política do controlador | VETA | **Acatado.** AGUARDAR. Sem aporte |
| **ITSA4** | Cards 02 e 03 discordam; 10% de margem é leve; g = 4%; Bancos já em 10,6% | REBAIXA | **Acatado.** O motor aplicou 15% (nota 7,3, moat Médio) e o preço fica acima do máximo: AGUARDAR |
| **BBSE3** | Payout 96%, DY 12% = dividend trap; depende do BB (lucro −66% e dividendos restritos); Graham abaixo do preço | VETA | **Acatado.** AGUARDAR |
| **PSSA3** | LPA 4,40 não reconciliado com o veto de 01/12; preço 27–35% acima do máximo | VETA | **Acatado.** AGUARDAR |
| **VALE3** | Preço +80–92% do máximo; LPA normalizado para CIMA (7,00 vs 6,00); Cerrado diverge entre cards (bit 12) | VETA | **Acatado e corrigido na fonte:** cíclicas passam a usar o MENOR LPA; Cerrado = card 02 (dono). AGUARDAR |
| **SAPR4** | Preço 18% acima do máximo; DY 1,6% suspeito; estatal; quarentena | VETA | **Acatado.** Quarentena mantida |
| **BBAS3** | LPA/DPA defasados no motor: Graham R$ 35,29 contra preço R$ 17,04 induz a ler "barato" | MANTÉM AGUARDAR | **Acatado:** `alertaDados` em vermelho no card (dado defasado; sem aporte até o RI confirmar) |
| **KLBN4** | 9,3% do patrimônio (> 8,5%); 2ª rodada em quarentena; payout 129%; LPA de fundo de ciclo | Sem compra | **Pendência do usuário:** abrir Bull vs Bear (política `5). Queda de preço não é motivo de venda |
| **HGRE11 / JSRE11 / PMLL11** | COMPRAR sem aporte (FIIs acima da meta); dados não reconfirmados; PMLL11 com números redondos e troca de administrador | REBAIXA | **Acatado.** AGUARDAR (o motor também não aprova) |
| **HGLG11 / LVBI11** | Fusão sem relação de troca; cobertura 82% (HGLG11) | MANTÉM AGUARDAR | **Acatado.** Correção do Advogado: pelos preços o cotista do LVBI11 *ganha* ≈ 3,4% na troca implícita (o card 04 tinha invertido). Teto por ativo de 10% será revisto com a posição combinada |
| **Papel/FI-Infra (7)** | `trava: false` com P/VP nulo = aprova papel sem dado | VETA | **Acatado e corrigido:** trava **fail-closed** (sem P/VP = bloqueado; KNSC11 travado com 1,03); preços de agregador não entram como base |
| **SPHQ / VOO / Bitcoin** | SPHQ+VOO = 100% EUA; preços e conta do aporte com erro | MANTÉM / REBAIXA o split | **Acatado:** conta corrigida; confirmar VEA/VWO antes do próximo aporte |
| **Tesouro IPCA+ 2045** | Faixa correta, mas RF acima da meta: R$ 30 sem base | MANTÉM título / REBAIXA valor | **Acatado.** Aporte de RF = R$ 0 |

**Margem dinâmica × piso de 20%:** o Advogado pediu que o CEO declarasse qual regra governa. **A margem dinâmica governa** (decisão do usuário nesta rodada) e está em `CLAUDE.md`, `01_POLICY.md` e `02_PHILOSOPHY.md`; o motor calcula e o validador recalcula de forma independente.
**Cerrado de FIIs:** 7 fundos com a mesma string (`11111110111`); o card 04 admitiu que não reavaliou os critérios qualitativos — a nota ≥ 9/13 não está sustentada e **nenhum FII é COMPRAR**.

## 8. Pendências para decisão do usuário
1. KLBN4: abrir Bull vs Bear / Perda de Fundamento (2ª quarentena seguida)?
2. Antecipar aporte em RF por prêmio ≥ 7% (política só prevê a partir de 8,0%) — ou manter a hierarquia por banda?
3. Confirmar em RI/FundosNet antes de comprar: LPA/VPA/DPA das 15 ações, VP e rendimentos dos FIIs, preços e P/VP dos 8 FIIs de radar, preços de VEA/VWO/XLP/IAU/IXC.
4. Ações acima da banda (42,4% > 40%): sem aporte, e o app mostra o desvio (nunca vender para rebalancear).
5. Regra de contagem do teto setorial de seguradoras ligadas a bancos (BBSE3/PSSA3) — a política é omissa.

## 9. Riscos e próximos eventos
Selic em 13,75% com curva plana; Fed em 3,75–4,00%; S&P 500 com P/L ~22,9; câmbio sob estresse; fusão LVBI11/HGLG11; resultados do 4T26 em fevereiro/2027. Radar de RF diário às 10h15; varredura às 18h30.

## 10. Limitações
Sem fonte primária (RI, CVM, FundosNet) para a maioria dos números; preços-base de 01/12/2026; o card 06 não executou pesquisa web nesta rodada (auditoria interna sobre os próprios pareceres); o cálculo dos pesos-alvo é determinístico, mas parte de notas qualitativas.