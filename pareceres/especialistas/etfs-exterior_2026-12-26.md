# Parecer do especialista de ETFs do Exterior (Meridiano) — 26/12/2026

**Cobertura:** GPUS11 e MUND11 (recebem aporte); SPHQ e VOO (mantidos, sem aporte novo); XLP, VWO, VEA e IXC (só referência).
**Tarefa:** primeiro estudo da área, pedido pelo dono. Rodado como subagente (fallback do Maestri).
**Regra respeitada:** a divisão **GPUS11 20% · GOLD11 12% · MUND11 68%** é decisão fixa do dono (21/12/2026). Este parecer **não muda peso nenhum**: acompanha e avisa. GOLD11 é do especialista de Ouro e entra aqui só na soma do bloco.

O detalhe completo, com todos os links, está em `conhecimento/etfs-exterior.md`. Este parecer resume e decide.

## 1. Resumo em 6 linhas
1. **Os dois ETFs que recebem aporte são as melhores opções da B3 para o que o dono quer.**
   - O MUND11 custa 0,22% no total (0,15% da Investo + 0,07% do fundo da Vanguard; corrigido na 2a passada, antes 0,26%). É o ETF global mais barato da B3: WRLD11 0,36%, VWRA11 0,44%, ACWI11 0,62%.
   - O GPUS11 custa 0,25% e rendeu **+0,30 p.p. a mais que o IVVB11 em 12 meses** (9,85% contra 9,55%), mesmo com taxa maior.
2. **O segredo é o domicílio.** Os dois compram fundos da Irlanda, que pagam 15% de imposto sobre os dividendos americanos. Fundos dos EUA (VOO, VT, IVV) pagam 30%. A diferença vale cerca de 0,17 p.p. ao ano, mais que a diferença de taxa entre os concorrentes.
3. **O S&P 500 ficou mais barato porque o lucro explodiu.**
   - P/L projetado de 16,9 (FactSet, 18/12/2026), abaixo das médias de 5 anos (19,7) e de 10 anos (19,1). Lucro de 2026 em +34,3%.
   - O risco agora é outro: margem recorde (16,4% esperada para 2027) e dependência de NVIDIA e Micron (sem elas, o lucro de 2027 cresce 9,5% em vez de 16,4%).
4. **O resto do mundo está mais barato que os EUA.** P/L projetado de 14,1 nos desenvolvidos sem EUA contra 17,7 nos EUA (MSCI, 30/11/2026). O MUND11 tem cerca de 37% fora dos EUA e capta esse desconto sozinho.
5. **O bloco do dono hoje está 73,6% nos EUA, porque SPHQ e VOO são 100% EUA.** Cada real novo na divisão 20/12/68 vai 62,3% para os EUA. Os aportes diluem o excesso sem vender nada.
6. **Decisão:**
   - **CHEGOU A HORA DE COMPRAR GPUS11 e MUND11**: seguir o aporte fixo, teto 10.
   - **AGUARDAR SPHQ e VOO**: manter, sem aporte e sem venda.
   - **AGUARDAR as referências** XLP, VWO, VEA e IXC: não entram no plano.

## 2. Número a número (fonte e data)
| Indicador | Valor | Fonte |
|---|---|---|
| GPUS11: taxa | 0,18% Brasil + 0,07% VUAA = **0,25%** | [P] [Lâmina Investo](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/0b5733ec-ce4f-8758-0763-25346d0b9cd4?origin=2), 30/11/2026 |
| GPUS11: PL, cota e fundamentos | PL R$ 384,3 mi · cota patrimonial R$ 123,58 · P/L 23,69 · P/VP 5,12 · ROE 29,01% · 504 ativos · início 28/05/2025 | idem |
| GPUS11 × pares, 12 meses | GPUS11 9,85% · IVVB11 9,55% · SPXI11 10,02% · SPXB11 9,71% | [etfsbrasil](https://www.etfsbrasil.com.br/comparador/gpus11/ivvb11/spxi11/spxb11), consulta 26/12/2026 |
| MUND11: taxa | 0,15% (Investo) + 0,07% (VALU) = **0,22%** (corrigido na 2a passada; antes 0,26%) | [P] [Regulamento e ato BTG de 21/12/2026](https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2ad4841a-c244-4cba-b7bc-e0debdb4865a); [P] [lâmina](https://arquivos-site.investoetf.com.br/documentos/mund11-lamina.pdf), 01/12/2026; [portal Investo](https://www.investoetf.com/etf/MUND11/), 24/12/2026 |
| MUND11: início | Negociação desde 30/09/2026 a R$ 100/cota; registro na CVM em 14/09/2026 | [P] [Comunicado BTG/B3](https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1333523), 24/09/2026 |
| MUND11: PL e cotistas | R$ 93,9 mi · 7.276 cotistas · R$ 2,70 mi/dia | [etfsbrasil](https://www.etfsbrasil.com.br/comparador/mund11/wrld11/acwi11/vwra11), 26/12/2026 |
| WRLD11 (mesmo índice) | 0,36% (VT, EUA) · PL R$ 1,54 bi | [P] [Lâmina Investo](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2dc5171d-fa54-32f1-33ce-c84db0d0b4fa?origin=2), 30/09/2026 |
| Carteira do MUND11 | 7.047 empresas · 10 maiores 22,2% · Mag 7 18,4% · EUA 62,3% · outros desenvolvidos 24,9% · emergentes 11,9% | `exterior_composicao.json` (Vanguard, 30/11/2026) |
| Carteira do GPUS11 | 10 maiores 38,5% · Mag 7 32,6% | idem |
| S&P 500 (FactSet) | P/L projetado 16,9 · P/L 12 meses 22,6 · lucro 2026 +34,3% · 2027 +16,4% · margem 2027 16,4% (recorde) · meta dos analistas +25,2% | [P] [FactSet Earnings Insight](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf), 18/12/2026 |
| MSCI USA / World ex USA / EM / ACWI IMI | P/L projetado 17,68 / 14,11 / 8,06 / 14,80; DY 1,16% / 2,69% / 2,30% / 1,71% | [P] Fichas MSCI de 30/11/2026: [USA](https://www.msci.com/documents/10199/255599/msci-usa-index-gross.pdf), [World ex USA](https://www.msci.com/documents/10199/255599/msci-world-ex-usa-index.pdf), [EM](https://www.msci.com/documents/10199/c0db0a48-01f2-4ba9-ad01-226fd5678111) |
| Fed | 4,00%–4,25% (alta em 09/12, votação de 12 a 0); mediana de 4,6% no fim de 2027 | [P] [Comunicado](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm); [projeções](https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm) |
| Treasury de 10 anos | 5,04% (24/12/2026) | [P] [Tesouro dos EUA](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026&page&_format=csv) |
| Dólar PTAX | R$ 5,6779 (24/12) · +3,19% no ano · faixa de 2026 R$ 4,8973–5,9708 · 7,6% acima da média de 5 anos (R$ 5,2758) | [P] [BCB SGS 1](https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados/ultimos/15?formato=json) |
| SPHQ / VOO | Taxa 0,15% / 0,03% · P/L 22,28 / 22,20 · 12 meses **12,50% / 8,85%** | [stockanalysis SPHQ](https://stockanalysis.com/etf/sphq/), [VOO](https://stockanalysis.com/etf/voo/), 24/12/2026 |
| Tributação | ETF da B3: 15% sobre o ganho, sem isenção. Exterior direto: Lei 14.754, 15% ao ano com variação cambial. IOF na remessa para investimento: 1,10% | [Lâmina GPUS11](https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/0b5733ec-ce4f-8758-0763-25346d0b9cd4?origin=2); [Lei 14.754](https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm); [Decreto 12.499/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12499.htm) |

[P] = fonte primária (gestora, B3/CVM, FactSet, MSCI, Fed, Tesouro dos EUA, BCB, Planalto).

## 3. O que os melhores fazem e se os nossos fazem igual
- **Estrutura:** a melhor prática para um investidor brasileiro que aporta pouco é um ETF da B3 que compre fundo **irlandês de acumulação**. Assim: imposto de 15% em vez de 30% nos dividendos, nenhum IR até a venda, nenhuma remessa nem IOF, e nenhum *estate tax*.
  - GPUS11 e MUND11 fazem exatamente isso.
  - O GPUS11 foi o primeiro ETF da B3 nesse formato (lâmina Investo). O SPXI11 da Itaú migrou para o mesmo VUAA em 2026.
  - Concorrentes ainda com fundo dos EUA por baixo: IVVB11 (IVV), WRLD11 (VT) e ACWI11 (ACWI).
- **Custo:** o MUND11 lidera os globais. No S&P 500 o GPUS11 não é o mais barato no papel (0,25% contra 0,23% do IVVB11 e do SPXB11), mas ganha no líquido pela estrutura. O SPXI11 empata com ele com 10 vezes a liquidez.
- **Onde estamos atrás:**
  1. **O MUND11 é novo e pequeno:** R$ 94 mi e 3 meses de vida, sem 12 meses de histórico de aderência.
  2. **Nenhum dos dois publica a diferença de retorno contra o índice** em lugar que eu tenha conseguido ler.
  3. **Composição estranha do MUND11 em nov/2026:** NTN-B 8,18% e "Outros" −7,24%, motivo não confirmado. Pede uma pergunta à gestora.

## 4. Leitura por ETF (sem mexer nos pesos fixos)

- **CHEGOU A HORA DE COMPRAR MUND11** (segue os 68% fixos do aporte) **PORQUE:**
  - É o mercado mundial inteiro: cerca de 7 mil empresas, grandes, médias e pequenas, em 49 países. Custa 0,22% no total (0,15% + 0,07%), o menor entre os globais da B3.
  - Tem estrutura irlandesa (15% nos dividendos americanos, contra 30% do WRLD11, que usa o VT).
  - Cerca de 37% fica fora dos EUA, justamente a parte do mundo que negocia 20% (desenvolvidos) a 54% (emergentes) abaixo do P/L dos EUA (MSCI, 30/11/2026).
  - **Riscos:** fundo novo e pequeno (incorporação pela Investo ou falta de liquidez em estresse); dólar 7,6% acima da média de 5 anos; 62% ainda nos EUA, com as mesmas Mag 7.
  - **Gatilhos:** PL abaixo de R$ 50 mi, fato relevante sobre MUND11/WRLD11, ágio acima de 0,5% na compra, aderência de 12 meses (a partir de set/2027) pior que −0,3 p.p. contra WRLD11/VWRA11.
  - O MUND11 é isento do teto de 10% por ativo (decisão do dono); o limite é a meta da classe. Hoje ele é 10,70% do patrimônio, e isso é coerente com a isenção.

- **CHEGOU A HORA DE COMPRAR GPUS11** (segue os 20% fixos do aporte) **PORQUE:**
  - É o miolo da economia americana em reais, com a melhor estrutura da B3 para S&P 500 (VUAA da Irlanda). Isso já apareceu no retorno: +0,30 p.p. sobre o IVVB11 em 12 meses.
  - O S&P está em P/L projetado de 16,9, abaixo das médias de 5 e 10 anos, depois de lucro de +34% em 2026. Os analistas projetam +16,4% em 2027, com o crescimento se espalhando: as outras 493 empresas devem crescer mais que as Mag 7 pela primeira vez desde 2022.
  - **Riscos:**
    - Margem líquida recorde (16,4% esperada para 2027) pode voltar à média.
    - Concentração: 10 maiores = 38,5%, Mag 7 = 32,6%.
    - Prêmio de risco fino: o rendimento do lucro (1 ÷ P/L, 5,92%) está só 0,9 p.p. acima do Treasury de 10 anos (5,04%).
    - Fed subindo, com mediana de 4,6% em 2027.
  - **Gatilhos:** P/L projetado acima de 22, prêmio de risco abaixo de zero, Mag 7 acima de 35%, aderência contra SPXI11/IVVB11 pior que −0,3 p.p. em 12 meses.

- **AGUARDAR SPHQ** (sem aporte novo, decisão do dono; **manter, não vender**) **PORQUE:**
  - A decisão do dono vale: aporte pequeno não compensa a remessa (IOF de 1,10%), e o fundo dos EUA perde 30% nos dividendos e fica sujeito ao *estate tax*.
  - O fundamento continua bom: o fator qualidade rendeu 12,50% em 12 meses contra 8,85% do VOO, com quase nada de Mag 7. É um bom amortecedor dentro do bloco.
  - **Vender seria um erro:** a política proíbe vender para rebalancear, e a venda pagaria 15% de IR pela Lei 14.754 sobre o ganho em reais, câmbio incluído.
  - É 5,22% do patrimônio e 23,5% do bloco, e vai se diluir com os aportes. Teto mantido em 9 (consenso anterior) só para registro: não recebe aporte.
  - **Gatilho:** só um evento de fundo (troca de índice ou gestora, encerramento) muda a tese.

- **AGUARDAR VOO** (sem aporte novo; **manter, não vender**) **PORQUE:**
  - É o mesmo S&P 500 que o GPUS11 já entrega na B3 com estrutura melhor (15% contra 30% nos dividendos, sem remessa nem *estate tax*).
  - Vender geraria IR sem ganho de tese. Teto mantido em 10, só para registro.

- **AGUARDAR VEA** (referência) **PORQUE** o MUND11 já entrega cerca de 25% desse bloco (desenvolvidos sem EUA). O VEA está barato (P/L projetado de 11,44), mas é domiciliado nos EUA: comprá-lo exigiria remessa, Lei 14.754 e imposto de 30%. Não entra no plano.

- **AGUARDAR VWO** (referência) **PORQUE** o MUND11 já entrega cerca de 12% em emergentes. O retorno de 12 meses no agregador (0,10%) contradiz o MSCI EM (+13,83% até 30/11): não confirmado. Mesmas barreiras de estrutura do VEA.

- **AGUARDAR XLP** (referência) **PORQUE** o setor está caro para um defensivo: P/L projetado de 20,81 no ETF e 22,6 no setor pelo FactSet, mais caro que o S&P inteiro (16,9). Além disso, 63,5% estão em 10 nomes e o fundo é dos EUA.

- **AGUARDAR IXC** (referência) **PORQUE** já subiu 38,82% em 12 meses, tem taxa alta (0,37%), 28,6% em só duas empresas (Exxon e Chevron) e, pelo FactSet, energia é o único setor do S&P com lucro projetado em queda em 2027. Se o dono quiser energia, ela já está no MUND11 pelo peso de mercado.

## 5. O que não foi confirmado
(Na 2a passada, vários itens abaixo foram resolvidos: veja a seção "Atualização (2a passada, 26/12/2026)" no fim.)
- ~~Taxa global oficial do MUND11~~: resolvida, 0,15% + 0,07% = 0,22% (regulamento).
- **Aderência ao índice** (diferença de retorno contra o índice) de GPUS11 e MUND11, e **ágio ou deságio** da cota no pregão.
- **Motivo da NTN-B de 8,18% / "Outros" de −7,24%** na carteira de nov/2026 do MUND11.
- **Tamanho do VALU:** EUR 6,49 bi (justETF) contra "mais de US$ 4,3 bi" (Investo). **Peso dos EUA no VALU:** 58,69% (justETF, 31/10) contra 62,3% (Vanguard/MSCI, 30/11).
- **CAPE de Shiller:** só fonte secundária (38,3 em 11/12/2026).
- **Taxa do SPXI11:** 0,21% (Itaú) contra 0,24% (comparador).
- **Retorno de 12 meses do VWO** no agregador. **P/L projetado dos emergentes** (8,06) contra o histórico (12,05): supõe lucro 50% maior, reconferir.
- **Metodologia do S&P 500 Quality** (página da S&P deu 403); **limite de US$ 60 mil do *estate tax*** (página do IRS deu 404); **reciprocidade EUA–Brasil** para o crédito de imposto (AD SRF 28/2000).
- **DXY, ETFs regionais da B3 e tributação de BDR:** o orçamento de buscas na web da sessão acabou antes de chegar a eles.

## 6. Recado ao CEO e ao Advogado do Diabo
- Nenhum peso muda. A divisão 20/12/68 continua coerente com o que o estudo achou: estrutura UCITS, menor custo da B3 e diversificação global.
- Sugiro corrigir dois textos antigos em `premissas.json`, para o CEO decidir:
  1. O texto do MUND11 diz "taxa 0,19% (imprensa, a confirmar)". O certo é **custo total 0,22%** (0,15% + 0,07% do fundo de fora; corrigido na 2a passada).
  2. Os textos do GPUS11 e do MUND11 podem citar o P/L de 16,9 do FactSet de 18/12, que agora tem fonte primária.
- Para o 06 atacar:
  - O "P/L 16,9 barato" está calculado sobre uma margem recorde.
  - O MUND11 é fundo novo de R$ 94 mi numa gestora que tem outro ETF no mesmo índice.

## Atualização (2a passada, 26/12/2026)

Pedido do dono: fechar com fonte primária (link e data) o que ficou "não confirmado". A cota de busca voltou e li o regulamento, a lâmina e as páginas oficiais da Investo, da Vanguard, da Itaú e do IRS. **Um número mudou:** o custo total do MUND11.

### 1. O que mudou
- **Taxa global oficial do MUND11 = 0,15% ao ano + 0,07% do VALU = 0,22%** (antes eu dizia 0,26%).
  - Fonte primária: regulamento, Anexo I, item 10.1 ("Taxa Global 0,15% ao ano... sobre o patrimônio líquido"), consolidado pelo ato do administrador BTG de **21/12/2026**, em vigor desde o fechamento de 21/12 ([ato](https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2ad4841a-c244-4cba-b7bc-e0debdb4865a), [regulamento](https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/eda5d594-651c-4c31-b330-8ed684a21fa5)).
  - A lâmina oficial (consulta 01/12/2026) diz "Brasil 0,15% · Exterior 0,07% · **Total 0,22%**" ([PDF](https://arquivos-site.investoetf.com.br/documentos/mund11-lamina.pdf)); o portal da Investo de 24/12 mostra 0,15% ([página](https://www.investoetf.com/etf/MUND11/)). O 0,07% do VALU está na [ficha da Vanguard](https://www.vanguardsouthamerica.com/en/product/etf/equity/E161/vanguard-ftse-global-all-cap-ucits-etf-usd-acc).
  - **Meu erro:** repeti 0,19% + 0,07% a partir da imprensa de 30/09 e do etfsbrasil (que ainda mostra 0,26%) sem abrir o regulamento. Quando a taxa caiu de 0,19% para 0,15% **não confirmado** (a lâmina de 01/12 já traz 0,15%).
  - Efeito: o MUND11 fica ainda mais barato que os globais da B3 (WRLD11 0,36%, VWRA11 0,44%, ACWI11 0,62%). O IOF de 1,10% na remessa equivale a 5 anos de custo do MUND11 (antes 4). A tese e o peso não mudam.
  - **Atenção ao piso:** o regulamento fixa mínimo de R$ 10 mil por mês (R$ 5 mil nos 12 primeiros meses). Do 13º mês (out/2027) a taxa efetiva passa de 0,15% se o PL ficar abaixo de **R$ 80 mi**. Hoje o PL é R$ 92,5 mi (22/12), contra R$ 70,4 mi em 30/11 (lâmina). Novo gatilho.
  - Ambiguidade no texto: a "Taxa Máxima Global" fala em acrescentar as taxas dos fundos investidos "atingindo no máximo 0,15%". Leio como teto da parte brasileira, porque a lâmina e o portal somam 0,15% + 0,07%.
- **GPUS11 confirmado:** Taxa Global 0,18% + 0,07% do fundo investido = **0,25%** ([portal Investo](https://www.investoetf.com/etf/GPUS11/), 26/12/2026).
- **SPXI11:** a Itaú publica taxa total **0,2455%** em 23/12/2026 ([itnow](https://www.itnow.com.br/spxi11/)). Fecha a divergência (0,21% × 0,24%): nem uma nem outra, e o custo praticamente empata com o GPUS11 (0,25%).

### 2. Ágio ou deságio (fechamento na B3 contra a cota patrimonial)
Não achei série oficial pública. Medi três pontos (fechamento do Yahoo, fonte secundária, contra a cota patrimonial da Investo, fonte primária):
| Ativo | Dia | Fechamento | Cota patrimonial | Ágio |
|---|---|---|---|---|
| MUND11 | 30/11 | R$ 102,17 | R$ 102,07 (lâmina) | +0,10% |
| MUND11 | 22/12 | R$ 103,18 | R$ 102,77 (portal) | **+0,40%** |
| GPUS11 | 30/11 | R$ 123,76 | R$ 123,58 (lâmina) | +0,15% |
- Todos abaixo do gatilho de 0,5%, mas o MUND11 de 22/12 está perto. São três dias, não uma série. Conselho prático: antes de comprar, comparar o preço com a "estimativa da cota" do portal da Investo (R$ 104,49 às 15h de 24/12).
- O VALU em Londres fechou em deságio de 0,23% em 23/12 (US$ 4,6975 contra NAV de US$ 4,7084; Vanguard).

### 3. Aderência ao índice (diferença de retorno contra o índice)
Continua **não confirmado**. Nenhuma gestora publica essa diferença; o MUND11 tem 3 meses e o VALU mostra retorno só um ano depois do início (18/08/2026). Tentei medir com o dólar do BCB e deu ruído de horário (−0,39% em um dia), então descartei. O que existe: GPUS11 **+9,85%** em 12 meses contra SPXI11 +10,02% e IVVB11 +9,55% (etfsbrasil, 23/12): −0,17 p.p. para o SPXI11 com custo igual. Reavaliar o MUND11 em set/2027.

### 4. NTN-B de 8,18% e "Outros" de −7,24% na carteira de nov/2026 do MUND11
**Motivo exato não confirmado** em documento, mas o quadro ficou bem menos estranho:
- É padrão: o GPUS11 tem NTN-B 1,39% e Outros −1,28%; o SPXI11 da Itaú tem NTN-F 1,10%, LFT 0,15% e Outros −1,24%. A soma sempre dá 100% (MUND11: 99,06 + 8,18 − 7,24): o título público é financiado por uma obrigação a pagar, e o fundo continua 100% investido.
- O regulamento permite até **5%** do PL em títulos públicos, renda fixa bancária, compromissadas e derivativos "exclusivamente para administração de riscos". 8,18% passa disso se for posição bruta: é a pergunta objetiva a fazer à Investo (contato@investoetf.com).
- O portal da Investo em 22/12 mostra VALU 99,99% + caixa 0,01%: **a NTN-B sumiu**. Em novembro o PL foi de R$ 5 mi para R$ 69 mi, com cotas criadas em lotes de 10 mil e liquidação D+2. **Hipótese, não confirmada:** caixa ou garantia de passagem entre o aporte em reais e a compra do VALU. Risco para o dono: nenhum visível (o PL fecha em 100% e a taxa não incide diferente).

### 5. Outros itens fechados
- **VALU (Vanguard, 30/11/2026):** 7.225 ações, P/L 18,7, P/VP 3,1, ROE 18,2%, réplica física por amostragem, domicílio Irlanda. **EUA 62,95%** (Investo 62,86% em 31/10); o 58,69% do justETF fica como ponto fora da curva. Tamanho: 1,22 bi de cotas × NAV de US$ 4,71 = cerca de **US$ 5,7 bi** (conta própria); o EUR 6,49 bi do justETF não bate com nenhuma fonte e fica descartado.
- **Emergentes 11,9% (arquivo) contra 9,7% (Vanguard/FTSE):** a diferença é a Coreia (2,05%), emergente no MSCI e desenvolvida no FTSE. Faz sentido, não é erro. O arquivo usa 62,3% para EUA contra 62,95%: 0,65 p.p. de diferença, imaterial.
- **Estate tax:** US$ 60.000 é o piso do IRS para o executor de um não residente entregar o Form 706-NA, **sem correção pela inflação** ([IRS](https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states)). SPHQ + VOO valem cerca de US$ 78: risco teórico, como eu já dizia.
- **S&P 500 Quality (SPHQ):** nota = retorno sobre patrimônio, razão de accruals (qualidade do lucro no balanço) e alavancagem; rebalanceamento semestral na terceira sexta de junho e dezembro, o último em 18/12/2026 ([S&P DJI](https://www.spglobal.com/spdji/en/documents/methodologies/methodology-sp-quality-indices.pdf), [Invesco](https://www.invesco.com/us/en/financial-products/etfs/invesco-sp-500-quality-etf.html)).
- **VWO com 0,10% em 12 meses:** o número está certo ([stockanalysis](https://stockanalysis.com/etf/vwo/), 24/12). O preço (US$ 52,53) está 14,6% abaixo da máxima de 52 semanas (US$ 61,54), e o MSCI EM de +10,52% vai só até 30/11 e é outro índice. Contradição explicada em parte por uma queda de dezembro; o tamanho exato não confirmei. Referência sem aporte: nada muda.

### 6. O que continua "não confirmado"
CAPE de Shiller de fonte primária; reciprocidade EUA–Brasil (AD SRF 28/2000); DXY; ETFs regionais da B3; tributação de BDR; P/L projetado dos emergentes (8,06); motivo exato da NTN-B; aderência ao índice; quando a taxa do MUND11 caiu para 0,15%.

### 7. Decisão
Nenhuma recomendação muda: **CHEGOU A HORA DE COMPRAR MUND11 e GPUS11** (pesos fixos), **AGUARDAR SPHQ, VOO e referências**. Sugestão ao CEO: o texto do MUND11 em `premissas.json` deve citar **custo total 0,22%** (0,15% + 0,07%), não 0,26% nem 0,19%.

```json
{
  "especialista": "etfs-exterior",
  "codinome": "Meridiano",
  "data": "2026-12-26",
  "atualizacao": "2a passada 26/12/2026: custo total MUND11 corrigido para 0,22% (0,15% regulamento + 0,07% VALU); GPUS11 0,25% confirmado; SPXI11 0,2455%",
  "pesosFixosDono": {"GPUS11": 20, "GOLD11": 12, "MUND11": 68, "obs": "decisao fixa do dono (21/12/2026); nao alterada; SPHQ e VOO sem aporte novo"},
  "ativos": {
    "MUND11": {
      "ticker": "MUND11",
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR MUND11 PORQUE e o mercado mundial inteiro (~7 mil empresas, 49 paises, inclui small caps) por 0,22% total (0,15% Investo + 0,07% VALU, regulamento de 21/12/2026), o ETF global mais barato da B3 (WRLD11 0,36%, VWRA11 0,44%, ACWI11 0,62%), com estrutura irlandesa (15% nos dividendos americanos vs 30%) e ~37% fora dos EUA, onde o P/L projetado e 20% (desenvolvidos) a 54% (emergentes) menor que nos EUA (MSCI 30/11/2026). Segue o peso fixo de 68% do dono.",
      "statusSugerido": "Saudável",
      "risco": "baixo",
      "tetoExposicaoPct": 10,
      "consenso": {"tetoExposicaoPct": 10, "risco": "baixo", "racional": "ETF global diversificado, peso fixo de 68% da classe e isento do teto de 10% por ativo por decisao do dono (o limite e a meta da classe). Riscos acompanhados: fundo novo (desde 30/09/2026, PL ~R$ 94 mi), dolar 7,6% acima da media de 5 anos e ~62% em EUA. Peso nao alterado."},
      "gatilho": "PL < R$ 50 mi (ou < R$ 80 mi apos out/2027, quando vale o piso de R$ 10 mil/mes na taxa) ou fato relevante da Investo (incorporacao MUND11/WRLD11, troca de ativo-alvo, mudanca de taxa); agio > 0,5% sobre a cota patrimonial (medido +0,40% em 22/12); a partir de set/2027 aderencia 12m pior que -0,3 p.p. vs WRLD11/VWRA11; composicao NTN-B/Outros acima de 5% do PL (limite do regulamento); taxa global diferente de 0,15%+0,07%.",
      "fontes": [
        "https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/2ad4841a-c244-4cba-b7bc-e0debdb4865a (ato BTG, taxa global 0,15%, 21/12/2026)",
        "https://filemanager-cdn.mziq.com/published/02c0bf8f-2988-419f-9a6f-4e116a4bf822/eda5d594-651c-4c31-b330-8ed684a21fa5 (regulamento MUND11)",
        "https://arquivos-site.investoetf.com.br/documentos/mund11-lamina.pdf (lamina, total 0,22%, 01/12/2026)",
        "https://www.vanguardsouthamerica.com/en/product/etf/equity/E161/vanguard-ftse-global-all-cap-ucits-etf-usd-acc (VALU, 30/11/2026)",
        "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=1333523 (comunicado inicio de negociacao, BTG, 24/09/2026)",
        "https://www.fundssociety.com/br/news/investo-lanca-mund11-com-exposicao-global-e-taxa-de-administracao-de-019/ (30/09/2026)",
        "https://www.investoetf.com/etf/MUND11/ (taxa do fundo investido 0,07%, consulta 26/12/2026)",
        "https://www.etfsbrasil.com.br/comparador/mund11/wrld11/acwi11/vwra11 (consulta 26/12/2026)",
        "https://www.justetf.com/en/etf-profile.html?isin=IE000VAHT5T0 (VALU, consulta 26/12/2026)",
        "https://www.msci.com/documents/10199/255599/msci-world-ex-usa-index.pdf (30/11/2026)",
        "exterior_composicao.json (Vanguard, 30/11/2026)"
      ],
      "naoConfirmado": ["aderencia ao indice (nenhuma gestora publica; reavaliar set/2027)", "serie oficial de agio/desagio (so 3 pontos medidos: +0,10% 30/11, +0,40% 22/12)", "motivo exato da NTN-B 8,18% / Outros -7,24% (nov/2026); sumiu em 22/12; hipotese: caixa/garantia de passagem", "quando a taxa caiu de 0,19% para 0,15%"]
    },
    "GPUS11": {
      "ticker": "GPUS11",
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR GPUS11 PORQUE e o S&P 500 em reais pela melhor estrutura da B3 (VUAA irlandes, 15% nos dividendos), o que ja apareceu no retorno (+0,30 p.p. sobre o IVVB11 em 12 meses: 9,85% vs 9,55%), a 0,25% total; o S&P esta em P/L projetado de 16,9 (FactSet 18/12/2026), abaixo das medias de 5 (19,7) e 10 anos (19,1), apos lucro de +34,3% em 2026. Segue o peso fixo de 20% do dono.",
      "statusSugerido": "Saudável",
      "risco": "baixo",
      "tetoExposicaoPct": 10,
      "consenso": {"tetoExposicaoPct": 10, "risco": "baixo", "racional": "Miolo do mercado americano em reais, peso fixo de 20% da classe por decisao do dono. Riscos acompanhados: margem liquida recorde esperada para 2027 (16,4%), concentracao (10 maiores 38,5%, Mag 7 32,6%), premio de risco fino (lucro/preco 5,92% vs Treasury 10a 5,04%) e Fed subindo (mediana 4,6% em 2027). Peso nao alterado."},
      "gatilho": "P/L projetado FactSet > 22 ou premio de risco (1/PL - Treasury 10a) < 0; Mag 7 > 35% do indice; margem projetada caindo do recorde; aderencia 12m pior que -0,3 p.p. vs SPXI11/IVVB11; Treasury 10a > 5,5%.",
      "fontes": [
        "https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/0b5733ec-ce4f-8758-0763-25346d0b9cd4?origin=2 (lamina Investo, 30/11/2026)",
        "https://api.mziq.com/mzfilemanager/v2/d/02c0bf8f-2988-419f-9a6f-4e116a4bf822/cbf09959-1deb-11b6-941f-22eca5736bb2?origin=2 (apresentacao Investo, data-base 30/09/2026)",
        "https://www.etfsbrasil.com.br/comparador/gpus11/ivvb11/spxi11/spxb11 (consulta 26/12/2026)",
        "https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf (18/12/2026)",
        "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm (09/12/2026)",
        "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026&page&_format=csv (24/12/2026)",
        "exterior_composicao.json (Vanguard, 30/11/2026)"
      ],
      "naoConfirmado": ["aderencia ao indice publicada pela gestora", "serie oficial de agio/desagio (medido +0,15% em 30/11)", "CAPE primario (so secundario 38,3 em 11/12/2026)"]
    },
    "SPHQ": {
      "ticker": "SPHQ",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR SPHQ PORQUE esta sem aporte novo por decisao do dono (aporte pequeno nao compensa remessa com IOF de 1,10%, imposto de 30% nos dividendos e estate tax), mas o fundamento segue bom (fator qualidade: 12,50% em 12 meses vs 8,85% do VOO, quase sem Mag 7). Manter, nao vender: a politica proibe vender para rebalancear e a venda pagaria 15% pela Lei 14.754 sobre o ganho em reais, cambio incluido.",
      "statusSugerido": "Saudável",
      "risco": "baixo",
      "tetoExposicaoPct": 9,
      "consenso": {"tetoExposicaoPct": 9, "risco": "baixo", "racional": "Sem novos aportes por decisao do dono (21/12/2026); nao e perda de fundamento. 5,22% do patrimonio, diluindo com os aportes nos ETFs da B3. Teto mantido apenas como registro."},
      "gatilho": "So evento do fundo (troca de indice/gestora, encerramento) muda a tese; nenhuma acao de aporte.",
      "fontes": ["https://stockanalysis.com/etf/sphq/ (24/12/2026)", "exterior_composicao.json (Invesco, 24/12/2026)", "https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12499.htm"],
      "naoConfirmado": []
    },
    "VOO": {
      "ticker": "VOO",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR VOO PORQUE esta sem aporte novo por decisao do dono e e o mesmo S&P 500 que o GPUS11 ja entrega na B3 com estrutura melhor (15% vs 30% nos dividendos, sem remessa nem estate tax). Manter, nao vender (venda geraria IR sem ganho de tese).",
      "statusSugerido": "Saudável",
      "risco": "baixo",
      "tetoExposicaoPct": 10,
      "consenso": {"tetoExposicaoPct": 10, "risco": "baixo", "racional": "Sem novos aportes por decisao do dono (21/12/2026); nao e perda de fundamento. 2,37% do patrimonio. Teto mantido apenas como registro."},
      "gatilho": "Nenhum para aporte; so evento do fundo muda a tese.",
      "fontes": ["https://stockanalysis.com/etf/voo/ (24/12/2026)", "exterior_composicao.json (Vanguard, 30/11/2026)"],
      "naoConfirmado": []
    },
    "VEA": {
      "ticker": "VEA",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR VEA PORQUE e so referencia: o MUND11 ja entrega ~25% de desenvolvidos sem EUA; o VEA esta barato (P/L projetado 11,44) mas e domiciliado nos EUA (remessa, Lei 14.754, 30% nos dividendos).",
      "risco": "temporario",
      "tetoExposicaoPct": 9,
      "consenso": {"tetoExposicaoPct": 9, "risco": "temporario", "racional": "Apenas referencia, sem aporte; valor mantido. A exposicao vem via MUND11."},
      "gatilho": "Referencia de valuation: desconto do MSCI World ex USA sobre o MSCI USA (hoje -20%) e primeiro corte do Fed.",
      "fontes": ["https://stockanalysis.com/etf/vea/ (24/12/2026)", "https://www.msci.com/documents/10199/255599/msci-world-ex-usa-index.pdf (30/11/2026)"],
      "naoConfirmado": []
    },
    "VWO": {
      "ticker": "VWO",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR VWO PORQUE e so referencia: o MUND11 ja entrega ~12% em emergentes; o retorno de 12 meses no agregador (0,10%) contradiz o MSCI EM (+13,83% ate 30/11), nao confirmado; mesmas barreiras de estrutura do VEA.",
      "risco": "temporario",
      "tetoExposicaoPct": 6,
      "consenso": {"tetoExposicaoPct": 6, "risco": "temporario", "racional": "Apenas referencia, sem aporte; valor mantido. A exposicao vem via MUND11."},
      "gatilho": "Primeiro corte do Fed / dolar global fraco; reconferir P/L projetado do MSCI EM (8,06 vs 12,05 historico).",
      "fontes": ["https://stockanalysis.com/etf/vwo/ (24/12/2026)", "https://www.msci.com/documents/10199/c0db0a48-01f2-4ba9-ad01-226fd5678111 (30/11/2026)"],
      "naoConfirmado": ["tamanho da queda de dezembro do VWO (0,10% em 12m confirmado; MSCI EM vai so ate 30/11)", "P/L projetado MSCI EM 8,06"]
    },
    "XLP": {
      "ticker": "XLP",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR XLP PORQUE e so referencia e esta caro para um defensivo (P/L projetado 20,81; setor 22,6 no FactSet vs 16,9 do S&P), com 63,5% em 10 nomes e domicilio nos EUA.",
      "risco": "baixo",
      "tetoExposicaoPct": 8,
      "consenso": {"tetoExposicaoPct": 8, "risco": "baixo", "racional": "Apenas referencia, sem aporte; valor mantido."},
      "gatilho": "P/L projetado do setor abaixo do S&P 500.",
      "fontes": ["https://stockanalysis.com/etf/xlp/ (24/12/2026)", "https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf (18/12/2026)"],
      "naoConfirmado": []
    },
    "IXC": {
      "ticker": "IXC",
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR IXC PORQUE e so referencia: subiu 38,82% em 12 meses, taxa alta (0,37%), 28,6% em Exxon+Chevron e energia e o unico setor do S&P com lucro projetado em queda em 2027 (FactSet); a energia ja vem no MUND11 pelo peso de mercado.",
      "risco": "temporario",
      "tetoExposicaoPct": 3,
      "consenso": {"tetoExposicaoPct": 3, "risco": "temporario", "racional": "Apenas referencia, sem aporte; valor mantido."},
      "gatilho": "Queda forte do setor com lucro de 2027 revisado para cima.",
      "fontes": ["https://stockanalysis.com/etf/ixc/ (24/12/2026)", "https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf (18/12/2026)"],
      "naoConfirmado": []
    }
  },
  "bloco": {
    "internacionalPct": 22.3,
    "meta": 25,
    "exposicaoAtual": {"EUA": 73.6, "Desenvolvidos": 12.0, "Emergentes": 5.7, "Ouro": 8.2, "Outros": 0.5, "mag7PctPatrimonio": 3.69},
    "exposicaoFluxoNovo_20_12_68": {"EUA": 62.3, "Desenvolvidos": 17.0, "Emergentes": 8.1, "Ouro": 12.0, "mag7": 19.0},
    "obs": "Calculo proprio com exterior_composicao.json e saldos de carteira_dados.json (25/12/2026); o excesso de EUA vem de SPHQ+VOO e se dilui com os aportes."
  },
  "macro": {"fed": "4,00-4,25% (09/12/2026); mediana 4,6% fim de 2027", "treasury10a": 5.04, "treasury10aData": "2026-12-24", "ptax": 5.6779, "ptaxData": "2026-12-24", "spxForwardPE": 16.9, "spxForwardPEFonte": "FactSet 18/12/2026", "msciForwardPE": {"USA": 17.68, "WorldExUSA": 14.11, "EM": 8.06, "ACWI_IMI": 14.80, "data": "2026-11-30"}, "cape": "38,3 (fonte secundaria, 11/12/2026; primaria nao confirmada)"},
  "foraDaCarteira": [
    {"ticker": "SPXI11", "nota": "ficar de olho: mesmo VUAA do GPUS11, ~10x a liquidez (R$ 28,6 mi/dia), PL R$ 2,16 bi, 12m 10,02% vs 9,85%; taxa divergente (0,21% Itau vs 0,24% comparador). Empate tecnico, nao melhor o bastante para trocar (trocar gera IR). Nao entra no plano."},
    {"ticker": "WRLD11", "nota": "mesmo indice do MUND11, 16x o PL, mas estrutura pior (VT nos EUA, 30% nos dividendos, 0,36%). Acompanhar possivel consolidacao pela Investo (nao confirmado)."}
  ]
}
```

## FIM DO PARECER
