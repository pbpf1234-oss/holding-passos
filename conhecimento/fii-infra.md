# Conhecimento — Especialista de FI-Infra e Fiagro (Ponte)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
radar: CDII11 (CDI), JURO11 (IPCA), IFRI11 (monitorada, entra se P/VP < 1)

## Mapa do setor (ciclo, motores, pares globais)
_(primeiro estudo, 26/12/2026; "cálculo do Ponte" = conta minha feita com números oficiais)_

### 1. Como funciona um FI-Infra
- **Lei 12.431/2011, art. 3º** ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12431.htm), lido em 26/12/2026):
  - O fundo aplica no mínimo **85% do "valor de referência"** em debêntures incentivadas (art. 2º). Valor de referência = o menor entre o PL e a média do PL dos últimos 180 dias (§ 1º-B, Lei 14.801/2024). Nos 2 primeiros anos o mínimo é 67%.
  - O FIC precisa ter ≥ 95% em cotas de FI-Infra. É o caso dos três da cobertura: os FICs aplicam em "Masters" (CDII11 em 4 Masters; JURO11 em 3).
  - **Pessoa física: IR de 0%** sobre rendimentos **e** ganho de capital na venda de cotas (§ 1º, I, b e § 2º-A). PJ paga 15%.
  - **Desenquadramento:** mais de 3 vezes ou mais de 90 dias no mesmo ano faz o fundo perder o benefício a partir do dia seguinte; o retorno só vale a partir do ano seguinte (§§ 5º e 5º-A). É um risco de cauda para fundos fechados que precisam vender ativos.
- **FI-Infra listado (fechado) x fundo aberto:** o listado não sofre resgate. Quando os abertos são obrigados a vender para pagar resgates, o listado pode comprar a preço de liquidação.
  - A Sparta usou isso em 2026: alongou a duration de crédito do CDII11 de 2,1 para 5,4 anos e a do JURO11 de 4,5 para 5,7 anos desde dez/2025 (relatórios de nov/2026, abaixo).
  - O preço na B3 pode descolar do VP, para os dois lados.
- **Três "sabores" de risco de mercado:**
  1. **Hedgeado para CDI (CDII11, IFRI11).** As debêntures são quase todas IPCA+. O gestor contrata derivativos (DAP/DI) que trocam o juro real pelo CDI. Sobram CDI + spread de crédito − marcação do spread. A curva de juros não afeta a cota.
     - Prova: em nov/2026 a NTN-B 2033 caiu 45 bps e o efeito no IFRI11 foi "neutro" (carta Itaú nov/2026).
  2. **Exposto a IPCA/juro real (JURO11, KDIF11, CPTI11, IFRA11, BDIF11, BIDB11).** Ganha quando a NTN-B fecha e perde quando abre, além do risco de spread. O CPTI11 diz textualmente "não realiza hedge para CDI".
  3. **Concentrado em projetos (XPID11).** Poucos ativos, risco de projeto. É outra categoria.
- **Sensibilidade (cálculo do Ponte):** perda/ganho de cota ≈ duration de crédito × variação do spread.
  - CDII11, com duration de crédito de 5,4 anos: +0,5 p.p. de spread ≈ −2,7% na cota, e o inverso no fechamento.
  - A Decade estima ~3,5% de cota por 1 p.p. de spread num FI-Infra CDI típico ([Decade, 16/12/2026](https://decadewealth.substack.com/p/fundos-de-infraestrutura-cairam-em), fonte secundária).
- **Distribuição:** não é obrigatória como no FII (95% do lucro caixa). Cada gestor tem sua política:
  - **CDII11:** "pelo menos R$ 1,00/cota até o fim de 2026"; guidance do 1S27 sai no relatório de dez/2026.
  - **JURO11:** distribuição condicionada a manter a cota patrimonial acima da referência de R$ 100. Daí os meses zerados.
  - **IFRI11:** distribuição acima do retorno econômico em 2026, com o VP caindo (ver abaixo).
- **Compromissadas reversas (alavancagem leve):**
  - CDII11: caixa 8,6% e compromissadas −10,8% do PL ⇒ ativos de crédito ≈ **102,2% do PL**.
  - JURO11: caixa 8,2% e −15,0% ⇒ ≈ **106,8% do PL** (cálculo do Ponte com as linhas "Total 100%" dos relatórios).
  - A finalidade não é informada (não confirmado).
  - O IFRI11 tem cotas **subordinadas** de FIDC Pirineus (FIDC de infraestrutura da própria Itaú Asset), que funcionam como alavancagem embutida (~3% do PL no gráfico de setores).

### 2. Fiagro (o que estudei, fora da cobertura de compra)
- **Isenção ao cotista PF** (Lei 11.033/2004, art. 3º, III, com a Lei 14.754/2023; [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm)). Condições:
  - cotas negociadas só em bolsa;
  - ≥ 100 cotistas;
  - nenhuma PF com 10% ou mais;
  - grupo de PF ligadas com menos de 30%.
- **Ganho de capital na venda de cota de Fiagro:** 20% (Lei 8.668/1993, art. 20-D). É a diferença para o FI-Infra, onde o ganho de capital da PF é isento.
- **MP 1.303/2025** (IR de 5% sobre rendimentos de FII/Fiagro): **perdeu a validade em 08/10/2025** ([ADC 67/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/Congresso/adc-67-mpv1.303.htm)).
- **NOVO — Lei 15.588, de 15/12/2026** (DOU de 16/12, retificada em 17/12; [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15588.htm)). Lido por mim no texto oficial:
  - **Art. 36:** IR na fonte de **5%** para PF em LCI, CRI, LCA, CRA e LIG.
  - **Parágrafo único:** os rendimentos que **FII e Fiagro** recebem desses títulos pagam **5% na fonte, de forma definitiva, dentro do fundo**. A isenção do cotista PF sobre a distribuição (Lei 11.033, art. 3º, III) continua.
  - **Art. 38:** nada disso alcança títulos **emitidos e integralizados até 31/12/2026**, mesmo se vendidos depois no secundário.
  - **Art. 40, IV:** vigência em 01/01/2027.
  - **A lei não menciona a Lei 12.431 nem debêntures:** incentivadas e FI-Infra seguem 100% isentos.
  - **Consequência para a casa (cálculo do Ponte):** a cada CRI/CRA novo que FII de papel e Fiagro de CRA comprarem a partir de 2027, a renda desse papel cai 5% dentro do fundo. Com o giro da carteira, a vantagem do FI-Infra sobre o FII de papel cresce ano a ano. Não confirmado: o tratamento, dentro do fundo, de CPR-F e CDCA.
- **Onda de recuperações judiciais no agro em 2026**, nos relatórios de nov/2026 no Fundos.NET:
  - SNAG11: Grupo Ruiz em RJ desde 08/10/2026, 5,69% do PL.
  - RZAG11: Uniggel em RJ desde jan/2026, 8,1% do PL; KPS com vencimentos prorrogados, ~15% do PL.
  - VGIA11: Languiru inadimplente desde 07/07/2026, 11,9% do PL; Cotribá em liquidação extrajudicial.
  - FGAA11: Grupo FRT com juros prorrogados, 12,7% do PL.
  - O risco de crédito do Fiagro de CRA em 2026 é bem maior que o das incentivadas de infraestrutura: setor regulado, concessão, receita contratada.

### 3. Ciclo de 2026 — o pior ano das incentivadas desde 2020
- **Spreads:**
  - **Gestoras (relatórios de nov/2026):**
    - Itaú: o IDA-IPCA Infraestrutura (ANBIMA) abriu **48 bps em novembro**.
    - Kinea: prêmio de 0,66% → 1,14% em novembro; +114 bps em 2026; nono mês seguido de alta.
    - BTG: ~0,70% → 1,30%.
    - Capitânia: ~+50 bps no mês, +130 bps no ciclo; "maior patamar desde o 4T23".
  - **BTG via imprensa:** spread médio IPCA+ de 1,11 p.p. em 23/11, o maior desde 2023 e mais de três vezes o mínimo do ano, de 0,30 p.p. em jun/jul ([Seu Dinheiro, 01/12/2026](https://www.seudinheiro.com/2026/renda-fixa/renda-fixa-isenta-debentures-incentivadas-pagam-o-maior-premio-desde-2023-mlim/)).
  - **Vitrify:** mediana de −0,14 p.p. (jan) para +0,76 p.p. (fim de nov); telecom com mediana de 5 p.p. e saneamento com 2,08 p.p. ([Money Times, 07/12/2026](https://www.moneytimes.com.br/telecom-e-high-yield-nas-debentures-incentivadas-papeis-tem-o-maior-premio-de-risco-de-2026/)).
- **Desempenho do índice:**
  - O IDA-IPCA Infra rendeu 4,17% no ano até setembro ([ANBIMA, 29/10/2026](https://www.anbima.com.br/pt_br/noticias/emissoes-de-debentures-incentivadas-somam-r-6-3-bilhoes-em-setembro.htm)).
  - Até 03/12, 4,72% contra CDI de 12,9%, com efeito do spread de −7,96 p.p. (Decade, 16/12/2026, fonte secundária com dado ANBIMA).
- **Resgates:**
  - BTG: R$ 31 bi em 2026 até 23/11 = 10,5% do PL da indústria ([Money Times, 01/12/2026](https://www.moneytimes.com.br/investidores-sacam-r-31-bilhoes-de-fundos-de-infraestrutura-em-2026-mlim/)).
  - Itaú: saída líquida de R$ 18,5 bi só em novembro, contra R$ 12,8 bi em outubro e média de R$ 6,5 bi/mês nos três primeiros trimestres.
  - Os números de novembro divergem entre gestoras: Sparta ~R$ 14 bi, Capitânia R$ 13,5 bi, Inter ~R$ 10 bi (bases diferentes).
- **Emissões e secundário:**
  - Emissões de jan–set/2026: R$ 79,1 bi (−30,5% a/a) (ANBIMA, 29/10/2026).
  - Itaú: só ~R$ 2 bi em outubro e de novo em novembro.
  - Secundário em recorde: R$ 309,8 bi em jan–set (+20,9%) (ANBIMA, 29/10/2026).
  - Prazo médio das incentivadas: 11,9 anos; captação jan–mai/2026 com 54,0% de energia elétrica, 11,2% de transporte e 10,7% de saneamento ([ANBIMA, 23/06/2026](https://www.anbima.com.br/pt_br/noticias/negociacao-de-debentures-incentivadas-no-mercado-secundario-atinge-recorde-de-r-179-4-bilhoes.htm)).
- **Diagnóstico:** a abertura é **majoritariamente técnica** (vendas para pagar resgates) e há focos reais de crédito.
  - Segundo a Decade, ~64% da abertura veio de emissores AAA sem piora de crédito (244 de 249 títulos AAA abriram). Emissores rebaixados ou com perspectiva negativa explicam 39% da perda do ano (fonte secundária, 16/12/2026).
  - **Focos reais de crédito:**
    - Braskem: default, Fitch RD em 14/08/2026 (fonte secundária, [Seu Dinheiro](https://www.seudinheiro.com/2026/empresas/braskem-brkm5-da-calote-nas-dividas-e-fitch-rebaixa-rating-de-credito-o-que-muda-para-a-companhia-e-para-os-investidores-mlim)).
    - Grupo CSN: CEEE G a CCC+ na tabela da Sparta; Fitch cortou a CSN para CCC e as debêntures da CSN Mineração para CCC+(bra) em 22/12/2026 (fonte secundária, [IstoÉ Dinheiro, 23/12/2026](https://istoedinheiro.com.br/csn-csna3-rebaixamento-notas-credito-sp-fitch)).
    - Aegea/Águas do Rio: S&P B com perspectiva negativa em 20/04/2026; Águas do Rio brA negativa ([RI Aegea](https://ri.aegea.com.br/en/investor-information/ratings/)).
    - Provedores de fibra: Vero/Americanet e Brasil Tecpar/evo, negociados a IPCA + 13% a 35%.
    - Oxe (SPEs de biomassa em Roraima): juros e principal adiados para jun/2027 (relatório XPID11, nov/2026).
- **Juros (macro):**
  - Selic mantida em **13,75%** em 09/12/2026, com mensagem de "serenidade e cautela" ([ata do Copom 283](https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf)). Focus: IPCA de 5,2% (2026) e 5,3% (2027).
  - Tesouro em 23/12/2026, taxa de compra ([Tesouro Transparente](https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv)): IPCA+ 2032 = IPCA + 7,39%; IPCA+ 2035 = 7,37%; IPCA+ com juros 2030 = 7,08%.
- **História (fonte secundária, Decade):**
  - Ciclos de abertura: 2018 (+0,88 p.p., saídas de 8% do PL), 2020 (+1,56; 25%), 2023 (+1,29; 11%) e 2026 até novembro (+1,60; 13%).
  - Depois de picos de spread > 1 p.p., o IDA-IPCA Infra rendeu de 1,5 a 5 vezes o CDI no ano seguinte (três episódios).
  - É estatística de amostra pequena: serve de contexto, não de promessa.
- **Pares globais:**
  - O análogo mais próximo são os fundos fechados de *municipal bonds* dos EUA (dívida isenta que financia infraestrutura).
  - Pela VanEck, o desconto médio ponderado dos CEFs de muni que acompanha foi de −2,6% (fev/2026) para −5,7% ([VanEck](https://www.vaneck.com/us/en/blogs/municipal-bonds/muni-cef-discounts-a-timing-framework-for-xmpt/), post sem data exata).
  - O deságio de ~7% dos nossos FI-Infra listados está na mesma faixa dos CEFs de muni em estresse.
  - O ICI registra US$ 64,0 bi em CEFs de muni em set/2026 (release de 01/12/2026).

## Nossos ativos x pares
_(relatórios oficiais de nov/2026 nos sites das gestoras; preço de 23/12/2026 do Yahoo, a mesma fonte do robô)_

### Números da cobertura (data-base 30/11/2026)
| | CDII11 | JURO11 | IFRI11 |
|---|---|---|---|
| Gestora / taxa | Sparta / 1,0% a.a., sem performance | Sparta / 1,0% a.a., sem performance | Itaú Asset / 0,85% a.a. |
| Início | 17/02/2023 | 08/12/2021 (**completou 5 anos**) | 02/05/2024 |
| PL / cotistas | R$ 2,7 bi (2.677 mi) / 79.475 | R$ 2,1 bi (2.059 mi) / 90.263 | R$ 1.451 mi / 21.122 |
| Risco de mercado | hedge total para CDI | IPCA (meta IMA-B 5 + 2%), duration 3,0 anos | hedge para CDI |
| Carrego (bruto da taxa) | CDI + 1,5% | IPCA + 9,3% | MtM CDI + 1,98% |
| Spread / duration de crédito | 1,5% / 5,4 anos | 2,0% / 5,7 anos | 1,98% / 5,25 anos |
| VP/cota (30/11) | R$ 97,42 | R$ 100,10 | R$ 92,4 |
| Preço (23/12) | R$ 90,53 | R$ 93,30 | R$ 85,50 |
| **P/VP (cálculo do Ponte)** | **0,929** | **0,932** | **0,925** |
| Distribuição | R$ 1,00 de jun a nov (ref.); 12 m = R$ 13,59 | ref. nov **R$ 0,00**; 12 m = R$ 8,50 | R$ 1,00 (out e nov); 12 m = R$ 14,52 |
| Yield de R$ 1,00 × 12 sobre o preço (cálculo do Ponte) | 13,3% isento (≈ 15,6% bruto equivalente) | 9,1% (12 m realizados) | 14,0% isento |
| Retorno 12 m (cota + rendimentos) | **+7,11%** (CDI 14,15%) | **+7,07%** (IMA-B 5 15,15%) | **+1,46%** (CDI ≈ 14,15%) |
| Liquidez média 20 pregões até 23/12 | ≈ R$ 9,4 mi/dia | ≈ R$ 5,5 mi/dia | ≈ R$ 3,9 mi/dia |

Fontes da tabela:
- [CDII11 nov/26](https://sparta.com.br/uploads/CDII11_RelatorioMensal_2026_11.pdf)
- [JURO11 nov/26](https://sparta.com.br/uploads/JURO11_RelatorioMensal_2026_11.pdf)
- [IFRI11 carta nov/26](https://assetfront.arquivosparceiros.cloud.itau.com.br/FND/IFRI11-carta-mensal.pdf) (o link é fixo e é sobrescrito todo mês)
- Cotações: `query1.finance.yahoo.com/v8/finance/chart/<TICKER>.SA`

### Carteira por dentro (soma das linhas legíveis da tabela de ativos; o PDF desalinha parte das linhas)
- **Ratings (em % do PL, só linhas legíveis):**
  - CDII11: 270 de 394 linhas legíveis, 88,1% do PL. AAA 56,5% · AA+ 7,6 · AA 5,7 · AA− 5,3 · sem rating 4,2 · A+ 3,8 · A 2,6 · BBB 1,2 · CCC+ 0,9 · C 0,3.
  - JURO11: 300 de 423 linhas, 94,5% do PL. AAA 47,1% · AA+ 10,7 · AA 8,5 · AA− 7,8 · A+ 7,3 · sem rating 6,4 · A 3,5 · CCC+ 1,7 · BBB 0,8 · C 0,7.
- **Setores:**
  - CDII11: distribuição de energia 26%, geração 24%, rodovias 11%, óleo e gás 7%, saneamento 6%, caixa 9%.
  - JURO11: geração 28%, distribuição 22%, rodovias 12%, saneamento 10%, óleo e gás 9%, açúcar e etanol 7%.
- **Nomes estressados, em % do PL:**

| Emissor | CDII11 | JURO11 | IFRI11 |
|---|---|---|---|
| CEEE G (grupo CSN) | 0,9% CCC+ | 1,7% CCC+ | ~1% (gráfico de rating: CCC+ 1%) |
| CSN Mineração | 0,6% BBB | 0,3% BBB | — |
| Braskem (default) | ~0,2% (rating C, spread 28,7%) | 0,7% (C, spreads de 39% e 46%) | — |
| Aegea | 0,9% (spreads de 6,3% a 7,3%) | 1,5% | Águas do Rio e Teresina, % não confirmado (tabela desalinhada) |
| Vero + evo (fibra) | 0,5% | 1,3% | Vero/Americanet e Tecpar, % não confirmado |
| Enel SP | 0,2% | 1,8% | — |
| Spread ≥ 4% a.a. (total) | 4,8% | 7,5% | não confirmado |

- **IFRI11:**
  - AAA ≈ 20%; as demais faixas de rating não foram confirmadas (gráfico desalinhado).
  - Setores: saneamento 14%, rodovias 12%, telecom 9%, transmissão 8%, geração solar 8%.
  - Tem FIDC Pirineus subordinado e vendeu R$ 24,5 mi de papéis CDI não incentivados em nov/2026.

### Achados
1. **A Sparta foi a melhor do ano ruim.**
   - Retorno de 12 meses dos FI-Infra IPCA:
     - **JURO11 +7,07%**;
     - KDIF11 +2,62%;
     - CPTI11 +2,83%;
     - IFRA11 −1,96%;
     - BDIF11 +2,95% no ano até novembro.
   - Entre os CDI: **CDII11 +7,11%** contra IFRI11 +1,46%.
   - Motivo provável: carteira mais AAA e duration de crédito menor no começo do ano. A Sparta só alongou depois que o spread abriu.
2. **O IFRI11 distribuiu acima do que ganhou.**
   - VP de R$ 105,06 (28/11/2025) para R$ 92,4 (30/11/2026): **−12,0%** (cálculo do Ponte), com R$ 14,52 distribuídos em 12 meses.
   - O fundo-irmão IFRA11 teve −1,96% em 12 meses.
   - Em dezembro o preço caiu de R$ 89,62 (30/11) para R$ 85,50 (23/12), −4,6%. Motivo não confirmado; só ~R$ 1,00 se explica pelo rendimento pago em 07/12.
3. **JURO11:** zerou a distribuição de referência nov/2026 porque a política exige cota acima de R$ 100. A cota terminou em R$ 100,10, colada na referência. A renda só volta com o spread parando de abrir.
4. **Comparação com o Tesouro (cálculo do Ponte).**
   - JURO11: carrego de IPCA + 9,3% bruto da taxa de 1% ⇒ ~IPCA + 8,3% isento.
   - IPCA+ com juros 2030: 7,08% bruto, com IR de 15% sobre o ganho.
   - Comprando o JURO11 a 0,93 do VP, sobra ainda o deságio.
5. **Vantagem tributária crescente sobre os FIIs de papel** a partir de 2027 (Lei 15.588, acima). É alerta para o Lastro e o card 04: o HGCR11, o KNCR11 etc. passam a pagar 5% sobre a renda dos CRIs novos.

### Pares FI-Infra (nov/2026; P/VP = preço ÷ VP de 30/11, cálculo do Ponte)
| Fundo | Risco | Carrego | VP 30/11 | Preço 30/11 → 23/12 | P/VP (23/12) | Distribuição (jun→nov) | 12 m | Rating / pontos fracos |
|---|---|---|---|---|---|---|---|---|
| KDIF11 (Kinea) | IPCA sem hedge, taxa 1,11% | deb. IPCA + 10,28% | 115,12 | 109,95 → 113,15 | 0,983 | 1,45 → 1,00 (corte em jul) → 1,15 | +2,62% | AAA 26,5; BBB− e abaixo ≈ 14,6%; **Aegea 5,5%**, Águas do Sertão B− 3,8%, Thopen CC |
| BDIF11 (BTG) | IMA-B + 2% (perf. 20%), taxa 0,75% | IPCA + 9,94% líquido | 76,68 | 66,86 → 64,28 | **0,838** | 0,85 fixo | +2,95% (ano) | abaixo de grau de investimento ≈ 7,1%; telecom 14,2%; Tecpar 2,1%, Ligga CCC− 2,1% |
| CPTI11 (Capitânia) | IPCA, "sem hedge para CDI", taxa 1% | IPCA + 10,44% | 84,75 | 78,36 → 75,62 | 0,892 | 1,15 → 1,10 (out) | +2,83% | AAA 14,3; **sem rating 23,9**; Tecpar 2,0%, Vero 1,2%, Oxe CCC+ 2,8% |
| IFRA11 (Itaú) | NTN-B + 0,5–1%, taxa 0,84% | IPCA + 9,54% | 88,9 | 86,8 → 86,03 | 0,968 | 0,95 → 0,85 → 1,00 | **−1,96%** | AAA 15; CEEE G 0,92%; VIMT13 CCC 2,07% |
| BIDB11 (Inter) | NTN-B 2032 + 1–1,5%, taxa 0,80% | IPCA + 9,77% | 74,85 | 72,95 → 70,00 | 0,935 | 1,00 fixo | +4,11% (ano) | AAA 44,4; Americanet 2,17%, Vero 0,93%, Tecpar 0,89%; PL de só R$ 187 mi e ~R$ 0,2 mi/dia |
| XPID11 (XP) | 6 projetos | IPCA + 11,2% | 73,74 | 48,60 → 46,35 | 0,63 | 0,75 (pago como "principal" desde jun) | não confirmado | **Oxe ≈ 21,8% do PL**, marcada a 35% da curva |

Fontes:
- [KDIF11](https://www.kinea.com.br/wp-content/uploads/2026/12/KDIF_Carta-do-Gestor_12-2026.pdf)
- [BDIF11](https://static.btgpactual.com/media/rm/40502607000194_20261130_RM.pdf)
- [CPTI11](https://capitaniainfra.com.br/wp-content/uploads/CPTI11/rel_mensal/CPTI11_RMG_11_2026.pdf)
- [IFRA11](https://assetfront.arquivosparceiros.cloud.itau.com.br/FND/IFRA11_mensal.pdf)
- [BIDB11](https://static.bancointer.com.br/inter-asset/relatorios-gerenciais/56682924-2cd0-4eb0-959b-23cd2cbe29c7_bidb11-relatorio-gerencial-novembro-2026.pdf)
- [XPID11](https://filemanager-cdn.mziq.com/published/cf2230ed-ee5c-46f8-afea-ec29399a5282/0a20e50e-9101-462e-b307-12b3fdcb4e31)

Leitura: **nenhum par é melhor que o CDII11 em qualidade de carteira com desconto parecido.** Entre os IPCA, o JURO11 tem a carteira mais AAA, junto com o BIDB11 (que é pequeno e ilíquido), e o melhor retorno de 12 meses.

### Fiagros de crédito (nov/2026, Fundos.NET `tipoFundo=11`)
| Fundo | PL | VP | P/VP | Indexador | Distribuição / cobertura | Crédito |
|---|---|---|---|---|---|---|
| KNCA11 (Kinea) | R$ 2,16 bi | 99,79 | **0,864** (30/11) | IPCA 47,4% (MtM IPCA + 10,90%), CDI 41,6% (CDI + 2,69%) | ~R$ 1,00; cobertura em 6 m 105%; reserva R$ 0,61 | "100% adimplente"; SuperFrio remarcado −25% (1,6% da carteira) |
| SNAG11 (Suno) | R$ 899 mi | 10,08 | 0,95 | CDI 90,7% (CDI + 2,83%) | R$ 0,12; cobertura em 12 m 93%; reserva R$ 0,08 | **Grupo Ruiz em RJ, 5,69%**; CRA Boa Safra 33,9% |
| RZAG11 (Riza) | R$ 666 mi | 9,79 | 0,80 | CDI 89% (CDI + 4,3%) | R$ 0,125; cobertura em nov ~87% | **Uniggel em RJ, 8,1%**; KPS 15% prorrogada; ganho contábil não realizado com RZEO11 |
| VGIA11 (Valora) | R$ 1,03 bi | 9,46–9,73 | 0,85–0,88 | 100% CDI (CDI + 4,62%) | R$ 0,12–0,13 | **Languiru inadimplente, 11,9%**; Cotribá em liquidação |
| FGAA11 (FG/A) | R$ 421 mi | 9,61 | 0,82 (out) | 100% CDI | R$ 0,11; cobertura 97% | FRT 12,7% com juros prorrogados |

Fontes (`fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=`):
- KNCA11: 1405118
- SNAG11: 1419367
- RZAG11: 1417256
- VGIA11: 1418082
- FGAA11: 1391099 (out) e 1408667

## Fora da carteira que vale ficar de olho
- **KNCA11** (Fiagro, Kinea) é o Fiagro de melhor qualidade que estudei.
  - P/VP 0,864, metade em IPCA a 10,9%, carteira adimplente, cobertura de 105% em 6 meses e reserva de R$ 0,61.
  - Contra: a Lei 15.588 tributa em 5% os CRAs novos a partir de 2027, e o Fiagro não está na política da casa (FIIs = 19 fundos).
  - É dica para o dono e o Comitê, **não entra no plano**.
- **BDIF11** (BTG, IPCA): o maior desconto entre os FI-Infra IPCA de gestora grande (P/VP ~0,84, distribuição fixa de R$ 0,85).
  - Só vira alternativa ao JURO11 se a carteira abaixo de grau de investimento (~7,1%) e a exposição a telecom (14,2%) não piorarem.
  - Hoje **não é melhor** que o JURO11: risco de crédito maior e taxa de performance.
- **Evitar:**
  - XPID11: concentração e Oxe.
  - RZAG11 e VGIA11: RJ e inadimplência relevantes.
  - CPTI11: 24% sem rating, telecom, Oxe.
  - KDIF11: Aegea 5,5%; abaixo de grau de investimento ~15%; P/VP 0,98 já sem desconto.

## Gatilhos e indicadores a monitorar
- **Trava da casa:** Papel/FI-Infra com **P/VP > 1,00 não recebe aporte**.
  - Usar o VP do relatório da gestora do mês, não o do investidor10.
  - Referências de 30/11/2026: CDII11 R$ 97,42; JURO11 R$ 100,10; IFRI11 R$ 92,4.
- **Fluxo da indústria:**
  - Resgates líquidos mensais dos FI-Infra abertos: Itaú e Sparta comentam todo mês.
  - Virada = 2 meses seguidos de resgate abaixo de R$ 5 bi ou captação positiva.
- **Spread** do IDA-IPCA Infraestrutura (ANBIMA):
  - Pico atual ~1,1–1,4 p.p. sobre a NTN-B.
  - Fechamento de 0,5 p.p. ≈ +2,7% na cota do CDII11.
- **Distribuições:**
  - Guidance do CDII11 para o 1S27, no relatório de dez/2026 (piso atual R$ 1,00).
  - JURO11: retomada exige cota patrimonial acima de R$ 100.
  - IFRI11: distribuição contra variação do VP.
- **Crédito:**
  - Grupo CSN (CEEE G + CSN Mineração): 1,5% no CDII11 e 2,0% no JURO11. Pedido de RJ/RE da CSN = remarcação imediata.
  - Braskem: plano de recuperação extrajudicial.
  - Aegea: rating e acesso a mercado.
  - Provedores de fibra.
  - Enel SP: concessão.
  - Oxe: só nos pares.
- **Juros:** início dos cortes da Selic (hoje 13,75%) e NTN-B 2030/2032 abaixo de 7%. É o que valoriza o JURO11 e reduz a renda do CDII11.
- **Tributação:** regulamentação da Receita para os arts. 36–38 da Lei 15.588. Qualquer projeto que mexa na Lei 12.431 é gatilho máximo de revisão.
- **Cerrado FIIs:**
  - JURO11 passou a cumprir o critério 1 (mais de 5 anos) em 08/12/2026.
  - Os critérios 5, 7, 8 e 9 (vacância, inquilino, WALT, imóveis) não se aplicam a FI-Infra.
  - Critério 12 ("sem default"): o CDII11 e o JURO11 carregam Braskem em default (0,2% e 0,7%) e compromissadas reversas; a leitura estrita é 0. Cabe ao 04/06 decidir.

## Diário (data · o que mudou · fonte)

### 26/12/2026 · Primeiro estudo completo (pedido do dono)
- **Fontes lidas:**
  - Relatórios de nov/2026 de CDII11, JURO11 e IFRI11 e de 6 pares FI-Infra (KDIF11, BDIF11, CPTI11, IFRA11, XPID11, BIDB11).
  - 6 Fiagros (SNAG11, KNCA11, RZAG11, VGIA11, FGAA11, OIAG11).
  - Lei 12.431, Lei 15.588/2026, Lei 11.033, ADC 67/2025 da MP 1.303.
  - Ata do Copom 283, base do Tesouro de 23/12, notas da ANBIMA (23/06 e 29/10/2026) e imprensa com dados do BTG, Vitrify e Decade.
- **Principal achado:** 2026 teve a maior abertura de spread das incentivadas desde 2020, por resgates (técnica), com focos reais (Braskem, CSN/CEEE G, Aegea, fibra). Os listados da Sparta foram os que menos perderam, e a Lei 15.588 (5% sobre CRI/CRA/LCI/LCA novos a partir de 2027, inclusive dentro de FII e Fiagro) deixa o FI-Infra como o único crédito isento intacto.
- **Correções de base para o Comitê:**
  - O VP do `premissas.json` vem do investidor10. Os oficiais de 30/11 são CDII11 97,42, JURO11 100,10 e IFRI11 92,4.
  - O JURO11 completou 5 anos (critério 1 do Cerrado).
  - "Exposição atual à Braskem não confirmada" (premissas CDII11): agora confirmada, ~0,2% do PL no CDII11 e 0,7% no JURO11, já marcada a spreads de 29% a 46%.
- **Lições técnicas:**
  - A tabela de ativos dos PDFs da Sparta desalinha cerca de 1/3 das linhas no `pdftotext -layout`; usar só as linhas que o regex lê inteiras e dizer a cobertura.
  - Os Fiagro no Fundos.NET exigem `tipoFundo=11` desde a CVM 175.
  - O link do IFRA11 é `IFRA11_mensal.pdf`; o do IFRI11 é `IFRI11-carta-mensal.pdf`.
- **Não confirmado:**
  - Exposição do IFRI11 por emissor (tabela desalinhada).
  - Motivo da queda de 4,6% do IFRI11 em dezembro.
  - Finalidade das compromissadas reversas da Sparta.
  - Dados de emissão da ANBIMA de out–nov/2026.
  - Guidance do CDII11 para o 1S27.
  - Tratamento de CPR-F/CDCA na Lei 15.588.

### 26/12/2026 · Comitê do dia 25 (Fase 1a) · reconferência
- Preços reconferidos no Yahoo (último pregão 23/12/2026): CDII11 R$ 90,53 · JURO11 R$ 93,30 · IFRI11 R$ 85,50, iguais à base. Sem pregão novo, o P/VP não mudou (0,929 / 0,932 / 0,925).
- Relatórios de dezembro ainda não publicados: a carta do IFRI11 continua de nov/2026 e os PDFs de dez/2026 da Sparta não existem (resposta 301). VPs oficiais seguem os de 30/11.
- Parecer em `pareceres/especialistas/fii-infra_2026-12-26_comite.md`: CDII11 COMPRAR (teto 3%, preço máx. R$ 92,50, em duas parcelas) · JURO11 AGUARDAR (teto 1%, máx. R$ 95,10) · IFRI11 AGUARDAR (teto 1%, máx. R$ 81,30). Correções de base: VPs oficiais, Braskem confirmada, critério 1 do Cerrado do JURO11, retorno de 12 meses.
- Fontes: relatórios Sparta e Itaú nov/2026 (links acima), Yahoo Finance.
- Lição: o campo `preco` já é o de 23/12; não há dado novo de fundamento antes dos relatórios de janeiro. Não reabrir a pesquisa sem fato novo.

### 26/12/2026 · Comitê (página por ativo): leitura inteira dos PDFs oficiais de CDII11, JURO11 e IFRI11
- Gravei `analises/CDII11.json`, `analises/JURO11.json` e `analises/IFRI11.json`. Fonte: relatórios de nov/2026 da Sparta (CDII11 e JURO11, 24 e 25 páginas) e carta do Itaú (IFRI11, 21 páginas), lidos inteiros; tabelas de ativos por extração com coordenadas (pypdf).
- **CNPJs (lidos no próprio relatório da gestora; o Fundos.NET não lista FI-Infra):** CDII11 48.973.783/0001-16 · JURO11 42.730.834/0001-00 · IFRI11 53.556.099/0001-79.
- **Correções aos meus números anteriores** (a tabela agora foi lida inteira, não só as linhas legíveis):
  - AAA em % do PL: CDII11 66,9% (eu tinha 56,5%) e JURO11 54,8% (eu tinha 47,1%).
  - Spread ≥ 4%: CDII11 ~5,2% (eu tinha 4,8%) e JURO11 ~7,8% (eu tinha 7,5%).
  - IFRI11: CEEE G = 0,84% do PL (duas séries, CCC+); FIDC Pirineus = 3,62%; rating AAA 20 · AA+ 16 · AA 15 · AA− 12 · A 9 · A+ 4 · A− 1 · BBB 1 · CCC+ 0,8 · sem rating/FIDC 21; Águas do Rio 1,12%, Corsan 2,84%, Águas de Teresina 1,12% (Aegea ≈ 5,1%); caixa 1,93% + caixa em margem 3,79%; ~9,3% em debêntures não incentivadas (CDI puro).
  - JURO11: o motivo do zero em nov/26 é "sem reserva acumulada suficiente", além da política de preservar a cota perto de R$ 100 (as duas coisas valem; a base estava parcialmente certa).
  - JURO11: Enel SP 1,9% (1,6+0,2+0,1); compromissadas −15,0% e caixa 8,2%.
- **Fotos:** nenhuma ligada. Os PDFs só têm capa (banco de imagens), foto de pessoa da equipe e logotipos; FI-Infra não tem imóvel.
- **Lição técnica:** `pypdf` com `visitor_text` dá as coordenadas e reconstrói a tabela de ativos inteira; o `pdftotext -layout` desalinha. O Read de PDF sem `pages` mostra texto e imagem; com `pages` exige pdftoppm.
- **Não confirmado:** VP e distribuição de dezembro; guidance do CDII11 para 1S27; retomada da distribuição do JURO11; rating das cotas de FIDC Pirineus; público-alvo do IFRI11 (rodapé "qualificados" x ficha "público geral").

### 26/12/2026 · Dossiê de gestão e "não confirmado" resolvido (regra "morar no site de RI")
- Fonte nova e oficial que resolve muito: **dados abertos da CVM**. `registro_fundo_classe.zip` (gestor, administrador, auditor, diretor responsável, público-alvo, CNPJ) e `inf_diario_fi_AAAAMM.zip` (cota patrimonial, patrimônio e cotistas por dia, CNPJ no formato com pontuação, coluna CNPJ_FUNDO_CLASSE). Fundos.NET por CNPJ devolve zero para os três (não contornar; dono salva documentos se precisar).
- **Cota patrimonial (CVM):** CDII11 R$ 98,49 em 22/12 (97,42 em 30/11); JURO11 R$ 101,49 em 22/12 (100,10; piso 99,14 em 19/11); IFRI11 R$ 91,84 em 23/12 (92,40; queda de 1,2% em 03/12, motivo não informado). P/VP com os preços de 23/12: CDII11 0,919 · JURO11 0,919 · IFRI11 0,931.
- **Cadastro CVM:** Sparta (gestora 72.745.714/0001-30; administradora BTG Pactual SF DTVM; auditor EY; diretor Gustavo Cotta Piersanti; público geral). IFRI11: gestora Itaú Unibanco Asset (40.430.971/0001-96), administradora Intrag DTVM (62.418.140/0001-31), auditor Deloitte, diretora Roberta Anchieta da Silva, público geral. Resolve "administrador" e "público-alvo" do IFRI11 (o rodapé "qualificados" da carta fica como divergência com o regulamento, não lido).
- Site da gestora (sparta.com.br): página de governança bloqueia robô (406); equipe publicada na página "Sparta" (15/06/2026).
- Fundo não tem "valores mobiliários negociados e detidos" nem conselho: negociações e atas = "o fundo não informa" (procurado: CVM, informe diário, relatório). Pendente (dono): salvar do portal da B3 regulamento e última assembleia dos três fundos.
- Fala de gestor da Sparta ("indexador +4% a 5% ao ano, acima da meta") não bate com o oficial (CDII11 50% do CDI em 12m; JURO11 −7,01 pp vs IMA-B 5): marcada "(fonte não oficial)", sem uso.

### 26/12/2026 · Regulamentos oficiais lidos (CDII11, JURO11, IFRI11)
- **Onde achar:** o `downloadDocumento` do Fundos.NET abre sem verificação, mas a busca por CNPJ/nome não lista estes FIF (0 resultados). O **ANBIMA Data** hospeda o regulamento: `data-api.prd.anbima.com.br/web-bff/v2/fundos/<F+código ANBIMA>/documentos/<uuid>.pdf` (uuid achado por busca web no CNPJ). CDII11 F0000692395 · JURO11 F0000627127 · IFRI11 F0000757391. `pdftotext -layout` lê direto.
- **Achados:** CDII11 e JURO11: distribuição mensal "a pedido do gestor" no 10º dia útil por amortização compulsória; **sem piso em R$ e sem regra de cota ≥ R$ 100 no regulamento** (isso é política da gestora no relatório mensal). Taxa global 1,0% (máx. 1,25%); sem performance; fechado, prazo indeterminado, público em geral; derivativos de alavancagem até 200% do PL no CDII11. IFRI11 (versão 07/11/2025): distribuição ordinária mensal no 5º dia útil; amortização de principal limitada à menor cotação histórica; taxa global 0,85% (máx. 0,90%); FIDC até 20%; derivativos só proteção; público em geral (resolve o rodapé "qualificados" da carta).
- **Ainda sem leitura:** atas de assembleia e demonstrações financeiras auditadas (pdfsParaODono).

### 28/12/2026 · Ataque dos EUA a Cuba (pedido do dono)
- Efeito nos três FI-Infra: quase nulo no cenário base (só debêntures brasileiras em R$; nenhum devedor com rota/negócio no Caribe/EUA nos relatórios de nov/2026). Óleo e Gás no gráfico de setor de nov/2026: CDII11 7%, JURO11 9%, IFRI11 ~5% (Vibra, NTS, Brava, PetroReconcavo, Compass); energia ~55% no CDII11 e no JURO11. Parecer: `pareceres/especialistas/guerra_cuba_fii-infra_2026-12-28.md`.
- Escalada: sensibilidade JURO11 > CDII11 ≈ IFRI11. JURO11 (duration de juros 3,0 anos): +0,5 p.p. na NTN-B ≈ −1,5% na cota, levando o VP de R$ 101,49 (CVM, 22/12) para perto de R$ 99,97, abaixo da referência de R$ 100 para distribuir (cálculo do Ponte). CDII11/IFRI11 só via spread (+0,5 p.p. ≈ −2,7%/−2,6%); Selic alta por mais tempo ajuda a renda em CDI. Nenhuma mudança de teto proposta (2% / 1% / 0,5%).
