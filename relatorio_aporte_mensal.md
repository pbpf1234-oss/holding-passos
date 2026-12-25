# Relatório do Comitê Mensal — 25/12/2026

> Rodada completa: pareceres 02, 03, 04 e 05 de 25/12 (03 e 04 reabertos uma vez a pedido do CEO, ver §7), Advogado do Diabo (06) depois deles. Preços de fechamento de 23/12/2026 (último pregão captado). Tabelas de valuation coladas de `validar_dados.ps1 -Tabelas` e simulação de `saida/simulacao_dia25.md` (nenhum número digitado à mão). Validador: **ZERO DIVERGENCIAS**.

## 1. Resumo do CEO

1. **Aporte do mês: R$ 900,00 + R$ 278,12 de caixa/proventos em trânsito = R$ 1.178,12.** Patrimônio hoje R$ 5.833,16; pós-aporte R$ 6.733,16. Compras de 21/12 (KLBN4, GPUS11, GOLD11, MUND11) já estão na base; este plano vale para o próximo ciclo de ordens.
2. **Renda Fixa: travar IPCA+.** Maior taxa real do dia = **IPCA + 7,39%** (2032), na faixa "≥ 7,0%" da política: 100% do aporte de RF em IPCA+ 2035/2045. RF está em 12,5% (meta 15%).
3. **Ações: só BBDC3 tem veredito COMPRAR** (preço R$ 13,07 ≤ máximo R$ 13,48). PSSA3 e SAPR4 saíram de COMPRAR para AGUARDAR quando o 03 adotou o LPA do 3T26 (4,41 e 1,05) cobrado pelo 06.
4. **Alerta de concentração:** KLBN4 = 14,5% do patrimônio hoje (12,5% pós-aporte), acima do teto de 10% por ativo; setor Papel e Celulose 12,5% pós-aporte (teto 15%, ok). Regra: **sem aporte e sem venda**; a diluição pelos aportes resolve. Tesouro IPCA+ 2032 também fica ~10,8% (posição travada a 7,60%, manter).
5. **Única trava automática:** KNCR11 (Papel, P/VP real 1,017) = R$ 0,00. Nenhuma Quarentena. LVBI11 foi extinto na fusão com o HGLG11 (14/12; troca 0,73155207316).

## 2. Bandas (resultado do motor)

| Classe | Hoje | Aporte | Pós-aporte | Meta | Banda |
|---|---|---|---|---|---|
| Ações BR | 39,09% | R$ 65,35 (estrito) | 34,84% | 35% | 30–40% |
| Renda Fixa | 12,46% | R$ 282,88 | 15,00% | 15% | 10–20% |
| Internacional | 22,27% | R$ 376,71 | 24,89% | 25% | 20–30% |
| FIIs | 20,36% | R$ 291,71 | 21,97% | 22% | 17–27% |
| Bitcoin | 1,04% | R$ 141,08 | 3,00% | 3% | 2–4% |

Só o Bitcoin está fora da banda (abaixo de 2%): prioridade 1 da política. Ações acima da meta mas dentro da banda: recebem o mínimo.

## 3. Renda Fixa — decisão

Tesouro Transparente, base 23/12/2026 (taxa de compra da manhã; o site do Tesouro Direto estava bloqueado, sem cotação intradiária de 25/12):

| Título | Taxa |
|---|---|
| IPCA+ 2032 | 7,39% |
| IPCA+ 2035 | 7,37% |
| IPCA+ 2045 | 7,16% |

`politicaRF.ipcaLongoAtual` = **7,39**. **O que fazer:** comprar IPCA+ 2035 (R$ 157,14) e IPCA+ 2045 (R$ 125,74); **taxa mínima a exigir: IPCA + 7,00%**. **Por quê:** faixa "≥ 7,0%" do `01_POLICY.md` §3 (2035/2045; o 05 preferia só o 2035, o motor divide com o 2045 pela escada de vencimentos, decisão do CEO: aceitar o motor). **Risco:** marcação a mercado negativa no curto prazo (não é motivo de venda); Selic 13,75% pagaria mais no curtíssimo prazo, mas a taxa real travada é o que protege a aposentadoria. Prefixados (2029 13,47%, 2031 13,69%, 2032 13,79%, curva plana) e Selic além da reserva tática: aguardar.

## 4. ORDENS DE COMPRA (modo estrito: só veredito COMPRAR em ações)

| # | Ativo | Qtd | Valor | Por quê |
|---|---|---|---|---|
| 1 | MUND11 | 2 | R$ 208,06 | Divisão fixa do dono (68%); isento do teto de 10% |
| 2 | Tesouro IPCA+ 2035 | 0,0598 | R$ 157,14 | RF anticíclica, IPCA+ > 7% |
| 3 | HGLG11 | 1 | R$ 148,72 | Núcleo logístico, P/VP 0,89 |
| 4 | Bitcoin (BTC) | 0,0005 | R$ 141,08 | Abaixo da banda mínima; leva a 3% |
| 5 | GPUS11 | 1 | R$ 126,25 | Divisão fixa (20%) |
| 6 | Tesouro IPCA+ 2045 | 0,0923 | R$ 125,74 | Escada de vencimentos |
| 7 | BTLG11 | 1 | R$ 98,00 | Tijolo, cobertura 101% |
| 8 | BBDC3 | 5 | R$ 65,35 | Único COMPRAR em ações (abaixo do teto) |
| 9 | GOLD11 | 2 | R$ 42,40 | Divisão fixa (12%) |
| 10 | KNSC11 | 3 | R$ 25,29 | Papel, P/VP 0,95 ≤ 1,00, cobertura 109% |
| 11 | ALZR11 | 2 | R$ 19,70 | Tijolo |

Total **R$ 1.157,73**; sobra em caixa **R$ 20,39** (frações de cota e mínimo do Tesouro). Fonte: `saida/simulacao_dia25_estrito.md`. **Alternativa (motor normal, `saida/simulacao_dia25.md`):** no lugar do BBDC3, compra 1 WEGE3 (R$ 47,09), 1 ABEV3 (R$ 14,99) e 1 ITSA4 (R$ 12,82) como Nível 2 (qualidade plausível, **acima do teto**), sobra R$ 10,84. **Decisão do CEO:** estrito, pois `01_POLICY.md` §4 só permite compra de ação abaixo do teto e com veredito COMPRAR. **Risco:** BBDC3 depende do DPA (1,06 a 1,47, não confirmado); o sinal vem do DCF.

Papel × Tijolo: carteira hoje 100% Tijolo; com este aporte o Papel (KNSC11) entra pequeno. Não chega ao neutro 70/30 neste mês, por construção.

## 5. Consenso, ata e respostas do CEO ao 06

**Ata (Card 06):** nenhum ativo vive o "bicho pegou". KLBN4, BBAS3, PETR4, RBVA11, HSLG11 e outros ficam com peso reduzido (1% a 3%); nada é zerado por indicador isolado. Única trava automática: KNCR11 (destrava com preço ≤ R$ 102,40). Concentração da KLBN4 é o maior risco da carteira. Texto integral em `comite.ata` (`carteira_dados.json`).

**Respostas do CEO onde 06 divergiu de 02–05** (consenso final = json do 06; CEO não recalcula):

| Ativo | 02/03/04 | 06 (vale) | Resposta do CEO |
|---|---|---|---|
| KLBN4 | 3% | 2% | Aceito o 06: DCF degenerado (R$ 0,28), payout 150%, caldeira parada, 14,5% do patrimônio. Sem aporte e sem venda |
| BBDC3 | 3% (02) / 6% (03) | 4% | Aceito: meio-termo; único COMPRAR em ações |
| WEGE3 | 7% (02) / 5% (03) | 5% | Aceito: qualidade máxima, P/L ~32x; aguardar preço |
| PSSA3 | 6% | 5% | Aceito; 03 reduziu LPA para 4,41 e passou a AGUARDAR |
| SAPR4 | 3% | 3% | 03 adotou LPA 1,05 e ke 0,15: AGUARDAR |
| CMIG4 | 3,5% (02) / 5% (03) | 4% | Aceito |
| VALE3 / ABEV3 / FLRY3 | 3 / 6 / 3,5 | 3 / 5 / 3 | Aceito; recomendações COMPRAR (02) x AGUARDAR (03): vale o preço máximo do motor |
| HGLG11 | 8% | 7% | Aceito: diluição de 25% pela fusão |
| XPML11, HGRU11, ALZR11, HGBS11 | — | 5, 5, 4, 2 | Aceito: cobertura 72–93% tratada com critério único |
| IFRI11 | monitorada | 2% | Mantido o motor: P/VP 0,94 e dado completo, elegível; sem compra neste mês por falta de recorrente confirmado |

## 6. Valuation (gerado pelo motor)

### Ações (15)
| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 2,81 | 0,28 | 0,21 | 1,50 | 1,69 | Saudável | -904,2% | 5,9 | MANTER — OBSERVAÇÃO |
| CMIG4 | 10,87 | 10,19 | 8,15 | 12,67 | 18,45 | Saudável | -6,7% | 7,1 | MANTER |
| BBAS3 | 14,44 | 5,33 | 4,26 | 6,67 | 33,43 | Saudável | -170,9% | 6,5 | MANTER — OBSERVAÇÃO |
| WEGE3 | 47,09 | 16,79 | 14,27 | 6,67 | 12,62 | Saudável | -180,4% | 8,2 | MANTER |
| ITSA4 | 12,82 | 16,26 | 13,82 | 5,67 | 18,23 | Saudável | 21,2% | 10,0 | MANTER |
| ABEV3 | 14,99 | 8,96 | 7,62 | 8,83 | 11,61 | Saudável | -67,3% | 8,2 | MANTER |
| BBDC3 | 13,07 | 16,85 | 13,48 | 19,67 | 29,45 | Saudável | 22,4% | 7,6 | COMPRAR |
| VALE3 | 55,10 | 41,26 | 30,95 | 24,13 | 77,79 | Saudável | -33,5% | 5,9 | MANTER — OBSERVAÇÃO |
| EGIE3 | 26,19 | 15,14 | 12,11 | 15,67 | 26,41 | Saudável | -73,0% | 8,8 | MANTER |
| FLRY3 | 21,87 | 10,87 | 8,70 | 12,00 | 17,94 | Saudável | -101,1% | 7,1 | MANTER |
| PSSA3 | 40,32 | 39,78 | 33,81 | 50,00 | 50,64 | Saudável | -1,4% | 8,8 | MANTER |
| PETR4 | 41,04 | 54,31 | 40,73 | 46,00 | 83,48 | Saudável | 24,4% | 5,9 | MANTER — OBSERVAÇÃO |
| BBSE3 | 36,26 | 41,44 | 35,22 | 77,33 | 27,18 | Saudável | 12,5% | 8,2 | MANTER |
| SAPR4 | 6,56 | 6,90 | 5,52 | 1,50 | 13,93 | Saudável | 4,9% | 6,5 | MANTER — OBSERVAÇÃO |
| ALUP4 | 10,51 | 6,82 | 5,46 | 5,50 | 15,13 | Saudável | -54,2% | 6,5 | MANTER — OBSERVAÇÃO |

### FIIs (20 na Carteira Ideal; LVBI11 extinto na fusão, linha apenas histórica)
| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 7,77 | 6,63 | 5,30 | 10,0% | 0,73 | 72% | -17,2% | 9/13 | MANTER |
| KNRI11 | 157,96 | 95,88 | 76,70 | 7,1% | 0,97 | 85% | -64,7% | 10/13 | MANTER |
| HGLG11 | 148,72 | 106,08 | 84,86 | 8,4% | 0,89 | 89% | -40,2% | 11/13 | MANTER |
| JSRE11 | 59,27 | 52,02 | 41,62 | 10,3% | 0,58 | 102% | -13,9% | 12/13 | MANTER |
| HGRE11 | 110,89 | 86,70 | 69,36 | 9,2% | 0,74 | 100% | -27,9% | 12/13 | MANTER |
| LVBI11 | 99,88 | 77,52 | 62,02 | 9,1% | 0,83 | 76% | -28,8% | 11/13 | MANTER |
| BTLG11 | 98,00 | 83,64 | 66,91 | 10,0% | 0,92 | 101% | -17,2% | 12/13 | MANTER |
| PMLL11 | 98,60 | 91,80 | 73,44 | 11,0% | 0,82 | 90% | -7,4% | 11/13 | MANTER |
| HSLG11 | 79,99 | 75,48 | 60,38 | 11,1% | 0,73 | 114% | -6,0% | 9/13 | MANTER |
| HGBS11 | 17,87 | 12,55 | 10,04 | 8,3% | 0,87 | 72% | -42,4% | 11/13 | MANTER |
| ALZR11 | 9,85 | 6,93 | 5,54 | 8,3% | 0,93 | 80% | -42,2% | 11/13 | MANTER |
| XPML11 | 91,03 | 75,48 | 60,38 | 9,8% | 0,86 | 93% | -20,6% | 10/13 | MANTER |
| HGRU11 | 118,19 | 78,54 | 62,83 | 7,8% | 0,93 | 81% | -50,5% | 10/13 | MANTER |
| HGCR11 | 88,87 | 97,92 | 78,34 | 13,0% | 0,90 | 96% | 9,2% | 11/13 | MANTER |
| AFHI11 | 93,49 | 80,58 | 64,46 | 10,1% | 0,97 | 81% | -16,0% | 8/13 | MANTER — OBSERVAÇÃO |
| KNSC11 | 8,43 | 8,87 | 7,10 | 12,4% | 0,95 | 109% | 5,0% | 12/13 | MANTER |
| KNCR11 | 104,10 | 96,90 | 77,52 | 11,0% | 1,02 | 95% | -7,4% | 10/13 | MANTER |
| CDII11 | 90,53 | 102,00 | 81,60 | 13,3% | 0,93 | 100% | 11,2% | 12/13 | MANTER |
| JURO11 | 93,30 | 76,50 | 61,20 | 9,6% | 0,93 | 0% | -22,0% | 12/13 | MANTER |
| IFRI11 | 85,50 | 102,00 | 81,60 | 14,0% | 0,94 | 100% | 16,2% | 12/13 | MANTER |


ETFs (pesos fixos, sem valuation): GPUS11 R$ 126,25 · GOLD11 R$ 21,20 · MUND11 R$ 104,03. Tesouro IPCA+ 2035 R$ 2.627,75 · 2045 R$ 1.362,31. BTC R$ 282.252,09 (base do parecer 05 de 25/12). **Aviso:** a linha LVBI11 é histórica (preço e VP anteriores à fusão; custódia = 0, teto de exposição 0).

### Mudanças de nota/status vs. 15/12
- **PSSA3 e SAPR4:** COMPRAR → AGUARDAR (LPA do 3T26: 4,41 e 1,05; SAPR4 ke 0,15).
- **BBDC3:** passa a COMPRAR com DPA 1,18 (estimativa conservadora).
- **BBAS3:** 3T26 fraco (ROE 2,8%, inadimplência 90d 6,08%, guidance R$ 9–11 bi): teto 2%.
- **WEGE3:** DPA recorrente 0,76 → 0,40 (complementar de dez/2025 é não recorrente). **VALE3:** LPA normalizado 6,13 (menor entre o 12m estimado e o 3T26 anualizado), preço R$ 55,10 confirmado.
- **KLBN4:** caldeira de Otacílio Costa ainda parada; R$ 1,2 bi de caixa em 18/12; teto 2%.
- **FIIs:** fusão LVBI11 → HGLG11 concluída; AFHI11 cobertura 81% (teto 2%); HSLG11 e RBVA11 fora de Quarentena; JSRE11 e PMLL11 sobem para 4%; BTLG11 7%, CDII11 2%.
- **Valores `rec + naoRec = pago`** regravados pelo 04 (naoRec = pago − rec; negativo = retenção).

## 7. Riscos do mês e o que NÃO foi confirmado

- **Concentração:** KLBN4 (ativo 12,5% e setor 12,5% pós-aporte); Tesouro 2032 ~10,8%.
- **Processo:** 03 e 04 foram reabertos uma vez (LPA/DPA contestados pelo 06; identidade `rec + naoRec = pago`). Nenhum parecer abriu RI/release primário do 3T26: tudo vem de imprensa, agregadores e informes resumidos. **O validador prova consistência aritmética, não fidelidade da fonte.**
- Não confirmados: DPA de ITSA4 (0,34 documentado, soma de 12m não refeita), BBDC3 (1,06–1,47), KLBN4; LPA recorrente de PSSA3/SAPR4/CMIG4/VALE3; nomeação do presidente do BB; contrato BBSE3–BB; LTV e %CDI×%IPCA dos Papéis (HGCR11, AFHI11, KNSC11); exposição do CDII11 à Braskem; recorrente de XPML11, CDII11, JURO11 e IFRI11 (JURO11 aparece com cobertura 0% por falta de dado, não por fundamento); taxa do GOLD11 (0,55% a 1,05% conforme a fonte; peso fixo não muda); CAPE e Treasury 10a; secundário BTG/AUVP; Fed 4,00–4,25% via imprensa e federalreserve.gov (confirmado pelo 06).
- **Pendências para o dono:** (a) retirar LVBI11 da lista de FIIs exige ajustar `validar_dados.ps1` e a Carteira Ideal (hoje 19 → 18 vivos); (b) tabela "Atual na ordem" do `CLAUDE.md` está velha (hoje 39,1 / 12,5 / 22,3 / 20,4 / 1,0); (c) cotações dos 3 ETFs seguem o pipeline de cotações.

## 8. Próximos eventos

Copom de janeiro e IPCA de dezembro (datas exatas não confirmadas); assembleia do BTLG11 até 28/12 (aquisição de R$ 798,5 mi); data-com do complemento JCP do BBDC3 em 28/12; resultados do 4T26 (fevereiro); informes mensais de novembro dos Papéis pendentes.

## Parecer do Advogado do Diabo

Texto completo em `pareceres/parecer_06_advogado.md`. Resumo por ativo recomendado:

| Ativo comprado | Ataque do 06 | Veredito | Decisão final do CEO |
|---|---|---|---|
| BBDC3 | DPA 1,22/1,39/1,47 divergem; 02 AGUARDAR x 03 COMPRAR | CALIBRA 4% | Comprar 5 cotas (R$ 65,35): abaixo do teto pelo DCF |
| HGLG11 | Diluição de 25% na fusão; repasse de SPEs R$ 0,47 não classificado | CALIBRA 7% | Comprar 1 cota; peso menor que o 8% do 04 |
| BTLG11 | Compras de R$ 964,7 mi + nova assembleia (alavancagem) | Manter 7% | Comprar 1 cota |
| KNSC11 | LTV/composição do CRI não confirmados | Manter | Comprar 3 cotas pequenas; P/VP 0,95, cobertura 109% |
| ALZR11 | Cobertura 80% tratada com folga | CALIBRA 4% | Comprar 2 cotas |
| Tesouro IPCA+ 2035/2045 | Taxa em premissas com 3 valores diferentes | Corrigir | Uma taxa só (7,39/7,37/7,16%), gravada |
| BTC | Saldo marcado a R$ 73,17 (defasado) | Corrigir | Marcado a R$ 60,91; compra pela banda |
| MUND11/GPUS11/GOLD11 | Taxa do GOLD11 divergente | Informativo | Pesos fixos do dono; sem contestar |

Vetos novos: nenhum. Quarentena: nenhuma. Trava: KNCR11.

## FIM DO RELATÓRIO
