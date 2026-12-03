# Relatório de Aporte — Comitê Mensal (03/12/2026) — 6 cards no Maestri

> **Como este comitê foi feito:** o @CEO (card 01) não pesquisou nem calculou nada. Despachou em paralelo as ordens aos cards **02 Qualitativo (Buffett & Cerrado)**, **03 Valuation & Quant**, **04 FIIs (Papel & Tijolo)** e **05 Macro & Exterior**;
> depois acionou o **06 Advogado do Diabo & Auditoria** com os quatro pareceres. Pareceres em `pareceres/`. As tabelas de valuation abaixo foram **geradas por `validar_dados.ps1 -Tabelas`** e o validador fechou em **ZERO DIVERGÊNCIAS**.
> ⚠ **O ZERO prova consistência aritmética, não fidelidade dos dados:** quase toda a base é de fontes secundárias (imprensa, agregadores) e a rodada anterior; LPA/VPA/DPA, VP de FIIs e preços **não foram confirmados em RI/CVM/FundosNet**.
> Confirmar nas fontes primárias antes de qualquer compra. Novas metas AUVP vigentes (Ações 35% · FIIs 22% · Internacional 25% · Renda Fixa 15% · Bitcoin 3%).

## 1. Resumo executivo
- Patrimônio consolidado: **R$ 4.638,85** (rodada completa de 03/12/2026 com cotações atualizadas pelos cards 03 e 04; câmbio 02/12). Sem mudança de posições.
- **Nenhuma ação e nenhum FII está em COMPRAR.** Os COMPRAR dos cards 02 (ITSA4, VALE3, PSSA3, BBSE3, SAPR4), 03 (PETR4) e 04 (HGRE11, JSRE11, PMLL11) foram **vetados ou rebaixados pelo Advogado do Diabo** e o **motor não os aprova** (preço acima do máximo ou nota < 7); decisão do CEO abaixo.
- Ações (41,7%) estão **acima da banda de 30–40%**: aporte zero. FIIs (25,2%) estão dentro da banda (17–27%) mas acima da meta de 22%: sem aporte. Nada é vendido.
- **Aporte de R$ 1.000,00 vai para as duas classes abaixo do mínimo:** Internacional (9,8% vs mínimo 20%) e Bitcoin (1,6% vs mínimo 2%).
- **Carteira Ideal de FIIs (19 fundos):** 11 em custódia e 8 em radar (XPML11, HGRU11, HGCR11, AFHI11, KNSC11, KNCR11, CDII11, JURO11) + IFRI11 monitorado. **Nenhum Papel pode ser comprado**: os P/VP são de agregadores, não oficiais; KNCR11 (≈1,02) está travado, e o Advogado vetou HGCR11 e JURO11, que o card 04 sugeria comprar.
- **Fusão LVBI11 → HGLG11:** relação de troca oficial ainda não divulgada; alerta permanente (seção 7).
- **Margem de segurança passou a ser dinâmica** (10/15/20/25%, definida pelo motor pela Nota Buffett, moat e perfil). Registrado em `CLAUDE.md`, `01_POLICY.md` e `02_PHILOSOPHY.md`.

## 2. Bandas (metas AUVP)
| Classe | Valor | Atual | Meta | Banda | Situação |
|---|---|---|---|---|---|
| Ações BR | R$ 1.935,38 | 41,7% | 35% | 30–40% | 🔴 acima — aporte zero |
| Renda Fixa | R$ 726,98 | 15,7% | 15% | 10–20% | 🟢 dentro (acima da meta) |
| Internacional (7 ETFs) | R$ 456,39 | 9,8% | 25% | 20–30% | 🟡 abaixo do mínimo — prioridade |
| FIIs (19) | R$ 1.168,81 | 25,2% | 22% | 17–27% | 🟢 dentro (acima da meta) |
| Bitcoin | R$ 73,17 | 1,6% | 3% | 2–4% | 🟡 abaixo do mínimo — prioridade |
| Caixa + trânsito | R$ 278,12 | 6,0% | — | — | munição / reserva tática |

FIIs: hoje **100% Tijolo / 0% Papel** (alvo neutro 70/30, até 60/40). O espaço do Papel só abre quando houver P/VP oficial ≤ 1,00 e spread gordo.
Setores: Bancos 10,3% · Papel e Celulose 9,3% · Logística 9,0% · Energia Elétrica 8,9% · Bens de Capital 6,4% — nenhum acima do teto de 15% (drill-down por setor no app).
**Atenção (Advogado):** KLBN4 sozinha pesa 9,3% do patrimônio (alerta do teto por ativo > 8,5%, teto 10%).

## 3. Renda Fixa — decisão anticíclica
- Base do Tesouro Direto de **02/12/2026** (Tesouro Transparente, lida pelo radar 10h15): IPCA+ 2045 = **IPCA + 7,15%**; IPCA+ 2032 = IPCA + 7,40%; Prefixado 2037 = 14,24% a.a. Selic meta 13,75% (alta); curva prefixada plana (pré longo − Selic = +0,49 p.p.).
- Faixa **≥ 7,0% e < 8,0%** (prêmio alto): quando houver aporte de RF, **100% em IPCA+ longo (2035/2045)**, nada em Selic; prefixado não dispara (a regra do prefixado exige taxa bem acima da Selic). Preferir o **principal** (sem cupom) se a taxa for semelhante (o card 05 viu 7,09% no principal e 7,15% com juros semestrais).
- **Decisão do CEO (acolhendo o Advogado):** a RF está em 15,7% (acima da meta de 15%) e as classes abaixo do mínimo têm prioridade (`1 da política). **Aporte de RF = R$ 0,00** nesta rodada; o R$ 30 sugerido pelo card 05 não tinha base na hierarquia. A posição de IPCA+ 2032 a 7,60% continua travada.
- A decisão de **antecipar aporte em RF por prêmio ≥ 7%** (a política só permite a antecipação a partir de 8,0%) fica como pendência do usuário.
- Radar diário `radar_renda_fixa_10h15.ps1`: todo dia útil 10h15 diz o que procurar no secundário do BTG/AUVP (indexador, prazo, taxa mínima vs. Tesouro, só emissor com FGC) e avisa no ntfy.

## 4. Plano de aporte (R$ 1.000,00 novos) — *ordens sugeridas; nada foi comprado*
Base: **R$ 1.000,00 novos**; o caixa de R$ 278,12 (5,9%) **fica como reserva tática** (~5% da política). Distribuição proporcional ao que falta para as classes abaixo do mínimo chegarem à meta (patrimônio pós-aporte R$ 5.638,85):

| Classe | Falta para a meta | Aporte | Ordem sugerida |
|---|---|---|---|
| Internacional | R$ 953,32 | **R$ 908,52** (≈ US$ 162,48 a 5,5917) | VOO ≈ US$ 96,27 + SPHQ ≈ US$ 66,21 (equaliza os dois). **Antes do próximo aporte, confirmar preço de VEA/VWO** (1º e 2º do ranking anticíclico) e reavaliar o split: SPHQ+VOO são 100% EUA |
| Bitcoin | R$ 96,00 | **R$ 91,48** | BTC (preço-base explícito: ~US$ 56 mil; fontes divergem 7%) |
| Renda Fixa / Ações / FIIs | — | R$ 0,00 | RF acima da meta; Ações acima da banda; FIIs acima da meta |

Depois do aporte (aprox.): Ações 34,3% · FIIs 20,7% · Internacional 24,2% · RF 12,9% · BTC 2,9% · Caixa 4,9%. **Custos:** câmbio (câmbio-base 5,5917, AwesomeAPI de 02/12 18:29; o card 05 viu 5,5872), IOF e spread da remessa.
Correção de conta feita pelo CEO (apontada pelo Advogado): R$ 880 equivaleriam a **US$ 157,5**, não US$ 79.

## 5. Valuation completo (DCF conservador, Bazin, Graham, Cerrado)
Ações: DCF FCFE 10 anos + perpetuidade, FCFE = LPA × (1 − g/ROE), **ROE 12m = LPA ÷ VPA** (o ROE médio de 5 anos é campo separado, `roe5a`), Ke 13–15%, g ≤ 4%, **preço máximo = DCF × (1 − margem dinâmica)**, teto = menor entre Bazin e preço máximo,
Bazin = DPA ÷ 6% (perene) ou 8% (cíclica), Graham = √(22,5 × LPA × VPA). LPA, VPA e DPA **por ação do ticker da custódia** (nunca unit). Cíclicas usam o **menor** entre LPA reportado e normalizado (normalizar para cima não é conservador).
Margens dinâmicas: 10% (Nota Buffett ≥ 8,5 e moat Forte) · 15% (nota 7,0–8,4, moat não Fraco) · 25% (cíclica) · 20% (demais). FIIs: Gordon sobre o recorrente, preço máximo = valor justo × 0,80.

### Acoes
| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,20 | 0,76 | 0,57 | 2,25 | 2,23 | Quarentena | -320,8% | 5,9 | MANTER — OBSERVAÇÃO |
| CMIG4 | 11,23 | 8,40 | 6,72 | 14,67 | 17,72 | Saudável | -33,8% | 7,1 | MANTER |
| BBAS3 | 16,32 | 6,88 | 5,50 | 11,33 | 35,29 | Quarentena | -137,3% | 8,2 | MANTER |
| WEGE3 | 48,63 | 18,11 | 15,39 | 12,67 | 12,62 | Saudável | -168,5% | 8,2 | MANTER |
| ITSA4 | 13,63 | 15,75 | 13,39 | 16,00 | 18,01 | Saudável | 13,5% | 9,4 | MANTER |
| ABEV3 | 15,90 | 8,74 | 7,43 | 10,00 | 11,49 | Saudável | -82,0% | 8,2 | MANTER |
| BBDC3 | 13,64 | 16,85 | 13,48 | 21,67 | 29,45 | Saudável | 19,0% | 8,2 | MANTER |
| VALE3 | 57,25 | 40,20 | 30,15 | 50,63 | 76,96 | Saudável | -42,4% | 5,9 | MANTER — OBSERVAÇÃO |
| EGIE3 | 25,79 | 14,42 | 12,26 | 18,67 | 25,03 | Saudável | -78,9% | 8,8 | MANTER |
| FLRY3 | 23,55 | 10,87 | 8,70 | 11,67 | 17,94 | Saudável | -116,6% | 7,1 | MANTER |
| PSSA3 | 43,90 | 41,21 | 35,03 | 50,00 | 50,58 | Saudável | -6,5% | 8,8 | MANTER |
| PETR4 | 41,81 | 54,96 | 41,22 | 45,25 | 83,96 | Saudável | 23,9% | 5,9 | MANTER — OBSERVAÇÃO |
| BBSE3 | 36,65 | 43,28 | 36,79 | 75,50 | 27,18 | Saudável | 15,3% | 8,8 | MANTER |
| SAPR4 | 6,87 | 6,11 | 4,89 | 1,83 | 13,39 | Quarentena | -12,5% | 7,1 | MANTER |
| ALUP4 | 11,09 | 6,82 | 5,46 | 5,50 | 15,13 | Saudável | -62,7% | 7,1 | MANTER |
### FIIs
| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 7,92 | 6,97 | 5,58 | 9,4% | 0,75 | 69% | -13,7% | 9/13 | MANTER |
| KNRI11 | 151,19 | 122,89 | 98,31 | 7,5% | 0,93 | 85% | -23,0% | 10/13 | MANTER |
| HGLG11 | 143,51 | 125,51 | 100,41 | 8,0% | 0,87 | 82% | -14,3% | 11/13 | MANTER |
| JSRE11 | 60,04 | 56,18 | 44,94 | 10,0% | 0,59 | 100% | -6,9% | 12/13 | MANTER |
| HGRE11 | 114,21 | 95,51 | 76,41 | 8,9% | 0,76 | 100% | -19,6% | 12/13 | MANTER |
| LVBI11 | 100,11 | 101,97 | 81,58 | 9,3% | 0,83 | 78% | 1,8% | 11/13 | MANTER |
| BTLG11 | 99,38 | 101,97 | 81,58 | 9,4% | 0,94 | 96% | 2,5% | 11/13 | MANTER |
| PMLL11 | 97,96 | 118,29 | 94,63 | 12,2% | 0,82 | 100% | 17,2% | 12/13 | MANTER |
| HSLG11 | 76,21 | 63,24 | 50,59 | 9,8% | 0,69 | 95% | -20,5% | 8/13 | MANTER — OBSERVAÇÃO |
| HGBS11 | 16,99 | 16,85 | 13,48 | 10,6% | 0,84 | 88% | -0,8% | 11/13 | MANTER |
| ALZR11 | 9,95 | 10,84 | 8,67 | 10,0% | 0,93 | 98% | 8,2% | 11/13 | MANTER |

### Nota Final das ações e pesos (atual → alvo)
Nota Final = 0,30 Buffett + 0,25 Cerrado (0–10) + 0,20 Valuation (DCF/Graham) + 0,15 Bazin recorrente + 0,10 Fórmula Mágica. Peso-Alvo na Classe = Nota Final ÷ Σ notas × 100%; Peso-Alvo na Carteira = × meta da classe (35%).
⚠ A Nota Buffett (30% da nota) é julgamento qualitativo do card 02 sem fonte primária; o preço é contado em ~65% da Nota Final (Buffett "Preço vs. Valor" + Valuation + Bazin). Os pesos-alvo herdam essa incerteza e **não autorizam compra**: quem autoriza é o veredito do motor.

| Ativo | Buffett | Cerrado | Valuation | Bazin | Mágica | Nota Final | Pesos (atual → alvo) | Badge |
|---|---|---|---|---|---|---|---|---|
| ITSA4 | 7,5 | 9,4 | 8,8 | 8,5 | 7,0 | **8,33** | classe 4,2% → 9,9% · carteira 1,8% → 3,4% | AGUARDAR |
| BBDC3 | 6,3 | 8,2 | 10,0 | 10,0 | 5,0 | **7,94** | classe 3,5% → 9,4% · carteira 1,5% → 3,3% | AGUARDAR |
| BBSE3 | 7,3 | 8,8 | 3,1 | 10,0 | 7,0 | **7,20** | classe 1,9% → 8,5% · carteira 0,8% → 3,0% | AGUARDAR |
| PSSA3 | 7,0 | 8,8 | 5,7 | 7,8 | 6,0 | **7,20** | classe 2,3% → 8,5% · carteira 0,9% → 3,0% | AGUARDAR |
| PETR4 | 5,8 | 5,9 | 10,0 | 6,7 | 9,0 | **7,11** | classe 2,2% → 8,4% · carteira 0,9% → 2,9% | AGUARDAR |
| CMIG4 | 6,0 | 7,1 | 5,3 | 10,0 | 6,0 | **6,73** | classe 17,4% → 8,0% · carteira 7,3% → 2,8% | AGUARDAR |
| SAPR4 | 6,2 | 7,1 | 8,6 | 0,0 | 4,0 | **5,76** | classe 1,8% → 6,8% · carteira 0,7% → 2,4% | AGUARDAR |
| VALE3 | 6,3 | 5,9 | 3,3 | 2,7 | 8,0 | **5,23** | classe 3,0% → 6,2% · carteira 1,2% → 2,2% | AGUARDAR |
| ABEV3 | 7,5 | 8,2 | 0,0 | 0,0 | 4,0 | **4,70** | classe 4,1% → 5,6% · carteira 1,7% → 1,9% | AGUARDAR |
| EGIE3 | 7,0 | 8,8 | 0,0 | 0,0 | 4,0 | **4,70** | classe 2,7% → 5,6% · carteira 1,1% → 1,9% | AGUARDAR |
| WEGE3 | 7,8 | 8,2 | 0,0 | 0,0 | 2,0 | **4,59** | classe 15,1% → 5,4% · carteira 6,3% → 1,9% | AGUARDAR |
| ALUP4 | 6,3 | 7,1 | 1,4 | 0,0 | 3,0 | **4,25** | classe 1,1% → 5,0% · carteira 0,5% → 1,8% | AGUARDAR |
| FLRY3 | 6,3 | 7,1 | 0,0 | 0,0 | 3,0 | **3,97** | classe 2,4% → 4,7% · carteira 1,0% → 1,6% | AGUARDAR |
| BBAS3 | 4,5 | 8,2 | 0,0 | 0,0 | 1,0 | **3,50** | classe 16,9% → 4,1% · carteira 7,0% → 1,4% | AGUARDAR |
| KLBN4 | 5,8 | 5,9 | 0,0 | 0,0 | 1,0 | **3,32** | classe 21,5% → 3,9% · carteira 9,0% → 1,4% | AGUARDAR |

### FIIs em custódia — Tijolo (70% da classe, alvo neutro)
| Fundo | Tipo | Nota | Peso na classe | Peso na carteira | Badge |
|---|---|---|---|---|---|
| JSRE11 | Tijolo | 12/13 | 10,3% → 7,1% | 2,6% → 1,6% | AGUARDAR |
| PMLL11 | Tijolo | 12/13 | 8,4% → 7,1% | 2,1% → 1,6% | AGUARDAR |
| HGRE11 | Tijolo | 12/13 | 9,8% → 7,1% | 2,5% → 1,6% | AGUARDAR |
| HGBS11 | Tijolo | 11/13 | 5,8% → 6,5% | 1,5% → 1,4% | AGUARDAR |
| BTLG11 | Tijolo | 11/13 | 8,5% → 6,5% | 2,1% → 1,4% | AGUARDAR |
| ALZR11 | Tijolo | 11/13 | 3,4% → 6,5% | 0,9% → 1,4% | AGUARDAR |
| LVBI11 | Tijolo | 11/13 | 8,6% → 6,5% | 2,2% → 1,4% | AGUARDAR |
| HGLG11 | Tijolo | 11/13 | 12,3% → 6,5% | 3,1% → 1,4% | AGUARDAR |
| KNRI11 | Tijolo | 10/13 | 12,9% → 5,9% | 3,3% → 1,3% | AGUARDAR |
| RBVA11 | Tijolo | 9/13 | 13,6% → 5,3% | 3,4% → 1,2% | AGUARDAR |
| HSLG11 | Tijolo | 8/13 | 6,5% → 4,7% | 1,6% → 1,0% | AGUARDAR |

### Radar anticíclico de FIIs (saldo R$ 0,00) — sem dados oficiais confirmados
| Fundo | Tipo | Indexador | Badge | Situação |
|---|---|---|---|---|
| XPML11 | Tijolo | - | RADAR ANTICICLICO |  |
| HGRU11 | Tijolo | - | RADAR ANTICICLICO |  |
| HGCR11 | Papel | IPCA | RADAR ANTICICLICO | veto do Advogado do Diabo: P/VP de agregador (0,86 a 0,92) e LTV/devedores/atrasos nao confirmados: desconto pode ser risco de credito |
| AFHI11 | Papel | IPCA | RADAR ANTICICLICO |  |
| KNSC11 | Papel | IPCA | RADAR ANTICICLICO |  |
| KNCR11 | Papel | CDI | TRAVADO P/VP > 1 | TRAVA: papel com P/VP acima de 1,00 não recebe aporte |
| CDII11 | Papel | CDI | RADAR ANTICICLICO |  |
| JURO11 | Papel | IPCA | RADAR ANTICICLICO | veto do Advogado do Diabo: preco derivado (P/VP x VP), isencao depende de a carteira ser pessoa fisica (titularidade nao verificada) e composicao nao confirmada |
| IFRI11 | Papel | CDI | RADAR ANTICICLICO |  |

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
| **BBSE3** | O preço caiu e o motor passou a marcar COMPRAR: margem de só 15% (5,9% acima do piso de 20%), payout 96%, Bazin 10/10 infla a Nota Final, dependência do BB (lucro −66%), classe Ações acima da banda | VETA | **Acatado e gravado na fonte** (etoAdvogado em premissas.json): o motor passa a MANTER/AGUARDAR com o motivo exibido |
| **PETR4** (2ª passada) | Preço R$ 41,81 acima do teto de 25%; Nota Final 7,11 só passa por valuation 10 e Mágica 9; Cerrado 5,9 | VETA | **Acatado.** Declaração do CEO: o mínimo de 7 (política `4) vale para a **Nota do Cerrado**; a Nota Final só define pesos, nunca autoriza compra |
| **HGCR11 / JURO11** | Card 04 sugeria COMPRAR: P/VP de agregador; JURO11 com preço derivado e isenção que depende de titularidade (PF × PJ) | VETA | **Acatado** (etoAdvogado; compra bloqueada). Pendência: confirmar a titularidade fiscal da carteira |
| **BBAS3 / ALUP4 (Cerrado)** | Cerrado cego ao 3T26 (card 02 não alterou bits apesar de lucro −66% / −72,7%) | Exige revisão | **Pendência:** pedir ao card 02 revisão do Cerrado de BBAS3 e ALUP4 na próxima rodada; sem aporte de qualquer forma |
| **PSSA3** | LPA 4,40 não reconciliado com o veto de 01/12; preço 27–35% acima do máximo | VETA | **Acatado.** AGUARDAR |
| **VALE3** | Preço +80–92% do máximo; LPA normalizado para CIMA (7,00 vs 6,00); Cerrado diverge entre cards (bit 12) | VETA | **Acatado e corrigido na fonte:** cíclicas passam a usar o MENOR LPA; Cerrado = card 02 (dono). AGUARDAR |
| **SAPR4** | Preço 18% acima do máximo; DY 1,6% suspeito; estatal; quarentena | VETA | **Acatado.** Quarentena mantida |
| **BBAS3** | LPA/DPA defasados no motor: Graham R$ 35,29 contra preço R$ 17,04 induz a ler "barato" | MANTÉM AGUARDAR | **Acatado:** `alertaDados` em vermelho no card (dado defasado; sem aporte até o RI confirmar) |
| **KLBN4** | 9,3% do patrimônio (> 8,5%); 2ª rodada em quarentena; payout 129%; LPA de fundo de ciclo | Sem compra | **Pendência do usuário:** abrir Bull vs Bear (política `5). Queda de preço não é motivo de venda |
| **HGRE11 / JSRE11 / PMLL11** | COMPRAR sem aporte (FIIs acima da meta); dados não reconfirmados; PMLL11 com números redondos e troca de administrador | REBAIXA | **Acatado.** AGUARDAR (o motor também não aprova) |
| **HGLG11 / LVBI11** | Fusão sem relação de troca; cobertura 82% (HGLG11) | MANTÉM AGUARDAR | **Acatado.** Correção do Advogado: pelos preços o cotista do LVBI11 *ganha* ≈ 3,4% na troca implícita (o card 04 tinha invertido). Teto por ativo de 10% será revisto com a posição combinada |
| **Papel/FI-Infra (7)** | `trava: false` com P/VP nulo (rodada anterior) = aprova papel sem dado | VETA | **Acatado e corrigido:** trava **fail-closed** (sem P/VP = bloqueado; KNSC11 travado com 1,03); preços de agregador não entram como base |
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
Sem fonte primária (RI, CVM, FundosNet) para a maioria dos números; preços de 02–03/12/2026 (agregadores); o card 06 não executou pesquisa web nesta rodada (auditoria interna sobre os próprios pareceres); o cálculo dos pesos-alvo é determinístico, mas parte de notas qualitativas.