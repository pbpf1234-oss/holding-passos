# Parecer da Mesa 05 — Macro, Exterior & Renda Fixa — Comitê do dia 25 (Fase 1b) — 26/12/2026

**Cobertura:** GPUS11, GOLD11, MUND11 (pesos fixos do dono 20/12/68, não mexo); SPHQ e VOO (mantidos, sem aporte); VEA, VWO, XLP, IXC, IAU (só referência); Renda Fixa anticíclica; Bitcoin.
**Regras respeitadas:** o Comitê não monta ordens nem valor de aporte (quem monta é o motor, com o caixa + aporte que o dono digita); nenhuma ordem de compra ou venda; MUND11 isento do teto de 10%; Fiagro/FI-Infra não são da minha mesa; o que não tem fonte fica "NÃO CONFIRMADO". Li só os pareceres da minha área (Cupom, Meridiano, Quilate, Bloco) e refiz a pesquisa de macro hoje.
**Base de patrimônio:** `carteira_dados.json` de 26/12/2026 (dataBase 25/12): **R$ 5.833,16**.

## Macro

| Fato | Valor | Fonte e data |
|---|---|---|
| Fed (FOMC 09/12) | **alta de 0,25 p.p. para 4,00%–4,25%**, voto 12–0; remuneração das reservas 4,15% | [Fed, comunicado 09/12/2026](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm) |
| Treasury de 10 anos | ~5,03% (24/12; fonte secundária) e 5,04% (Meridiano, 24/12) | resumos de mercado 24/12/2026 |
| S&P 500 | 7.430,93 em 24/12 (meia sessão). As fontes divergem no tamanho da alta do dia (0,71% × 1,78%); o nível bate com o VOO (US$ 680,68) | Kalkine e outros, 24/12/2026 (secundária) |
| P/L projetado do S&P 500 | 16,9 contra médias de 19,7 (5 anos) e 19,1 (10 anos) | [FactSet, 18/12/2026](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf), via Meridiano |
| Selic (Copom 09/12) | **mantida em 13,75%**, por unanimidade (283ª reunião); a ata de 15/12 elevou as projeções de inflação de 2027 e não deu sinal de mudança | [BCB, comunicado](https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf); ata: imprensa (acionista.com.br, Canal Rural), 15/12/2026 |
| IPCA-15 de dezembro | **0,67% no mês; 5,08% em 12 meses**, acima do teto da meta (4,5%) | IBGE via imprensa (InfoMoney, CNN), 23/12/2026 |
| Focus (21/12) | IPCA 2026 **5,20%**; IPCA 2027 **5,38%** (subiu de 5,32%); Selic fim de 2027 **12,75%** (caiu de 13,00%); 2028 11,00%; 2029 10,50%; PIB 2027 0,6% | BCB Focus via imprensa (O Povo, Correio Braziliense), 21/12/2026. Não achei o PDF do BCB |
| Dólar comercial | **R$ 5,648** (fechamento de 23/12, último pregão; B3 fechada em 24 e 25/12); Ibovespa 166.987 pontos | Itaú/Canal Rural, 23/12/2026 |
| PTAX de 24/12 | R$ 5,6779, usada pelo Meridiano. **NÃO CONFIRMADO por mim**: a B3 fechou em 24/12 e o dólar de 23/12 foi R$ 5,648 (0,5% de diferença). Uso R$ 5,6487 da base | — |

**Leitura da mesa:** o Fed voltou a subir juros, o Treasury de 10 anos está em 5% e a inflação brasileira fecha o ano acima do teto, com o mercado empurrando a Selic de 2027 para 12,75% (ainda altíssima). A curva brasileira **não está aberta no prefixado** (ver Renda Fixa), mas o **juro real do Tesouro IPCA+ está no patamar de prêmio alto**. É um mercado que paga para travar taxa real, não para correr atrás de risco.

**Não confirmado nesta rodada:** CAPE de Shiller com fonte primária; Brent e petróleo de 24/12; DI e CDS de 23–26/12 em fonte primária; PDF oficial do Focus; texto integral da ata do Copom.

## ETFs (ranking anticíclico)

**Pesos fixos do dono (21/12/2026): GPUS11 20% · GOLD11 12% · MUND11 68%** (notas AUVP 5/3/17). Não proponho outra divisão, não uso `pesoAnticiclico`. Ranking = ordem das notas AUVP: 1º MUND11, 2º GPUS11, 3º GOLD11. A mesa só acompanha e diz preço, custo, risco e gatilho.

| ETF (B3) | Fecha (R$) | Cota patrimonial | Custo total/ano | Drawdown 52s | Risco | Preço máximo de execução |
|---|---|---|---|---|---|---|
| **MUND11** (FTSE Global All Cap, VALU irlandês) | 104,03 (23/12, Yahoo) | 102,77 (22/12) | **0,22%** (0,15% + 0,07%) | −5,4% da máxima | temporário | R$ 104,92 (cota estimada R$ 104,40 × 1,005) |
| **GPUS11** (S&P 500, VUAA irlandês) | 126,25 (23/12) | 124,86 (22/12) | **0,25%** (0,18% + 0,07%) | −5,0% da máxima | baixo | R$ 127,79 (cota estimada R$ 127,15 × 1,005) |
| **GOLD11** (ouro físico via IAU × dólar) | 21,18 (23/12, XP Asset) | 21,24 (24/12) | **0,55%** (0,30% + 0,25% do IAU) | ouro −31,4% da máxima de 29/01/2026 (US$ 3.646,70 em 24/12) | temporário | ~R$ 21,35 (cota × 1,005) |

Fontes: Investo (MUND11, GPUS11, 26/12/2026), regulamento do GOLD11 de 03/06/2026 e XP Asset (26/12/2026), conforme os pareceres de Meridiano e Quilate. O preço máximo é regra de **execução** (não pagar ágio acima de 0,5% sobre a cota patrimonial), não valuation: ETF não tem DCF.

- **CHEGOU A HORA DE COMPRAR MUND11 PORQUE** é o mundo inteiro (7.225 ações, 49 países) pelo menor custo entre os globais da B3 (0,22% contra 0,36% do WRLD11 e 0,44% do VWRA11), com fundo irlandês (15% de imposto nos dividendos americanos contra 30%) e 37% fora dos EUA, onde o P/L projetado é bem menor (desenvolvidos sem EUA 14,1; emergentes 8,06, este a reconferir; MSCI 30/11/2026). Peso fixo de 68%. **Risco:** fundo novo (30/09/2026), R$ 94 mi de patrimônio, 62,9% em EUA, dólar alto; a Investo tem o WRLD11 no mesmo índice. **Gatilhos:** patrimônio < R$ 50 mi; incorporação com o WRLD11; ágio > 0,5%; taxa diferente de 0,15% + 0,07%. **Teto de exposição:** isento do teto de 10% por decisão do dono; o limite é a meta da classe (25%).
- **CHEGOU A HORA DE COMPRAR GPUS11 PORQUE** é o S&P 500 em reais pela melhor estrutura da B3 (VUAA irlandês), a 0,25% de custo, com o índice a 16,9 vezes o lucro projetado, abaixo das médias de 5 e 10 anos. Peso fixo de 20%. **Risco:** margem recorde (16,4% esperada em 2027) pode voltar à média; 10 maiores empresas = 38,5%; Fed em alta e Treasury em 5% deixam o prêmio de risco fino (~+0,9 p.p.). **Gatilhos:** P/L projetado > 22; prêmio de risco negativo; Mag 7 > 35%. Teto de exposição 10% do patrimônio (hoje ~2,2%).
- **CHEGOU A HORA DE COMPRAR GOLD11 PORQUE** a taxa foi **confirmada** em 0,30% (custo total 0,55%, sem performance), o preço cola na cota (deságio médio −0,19%), a posição (R$ 106, 1,8% do patrimônio) está abaixo do peso fixo (3,0%) e o ouro caiu ~31% em dólar enquanto bancos centrais compraram 321 t no 3T26 (+42% a/a, WGC). **Risco:** juro real de 10 anos em 2,86% e Fed subindo seguem contra no curto prazo; ouro não gera caixa. **Gatilhos de piora:** juro real > 3,5% sustentado; bancos centrais < 150 t por trimestre; mudança de taxa ou de ativo-alvo; patrimônio < R$ 500 mi. Teto de exposição 10 (consenso), alvo de 3% do patrimônio.
- **SPHQ — MANTER, sem aporte** (decisão do dono; não é perda de fundamento): US$ 84,55 (24/12), saldo corrigido **US$ 56,77**. **VOO — MANTER, sem aporte**: US$ 680,68 (24/12), saldo corrigido **US$ 25,96**. Os dois são o mesmo S&P 500 do GPUS11 com estrutura pior para quem aporta pouco (30% de imposto no dividendo, IOF 1,1%, estate tax). Vender pagaria 15% pela Lei 14.754, sem ganho de tese.
- **Referência (sem aporte, AGUARDAR):** VEA US$ 66,49 (−10,2%; o MUND11 já traz ~25% de desenvolvidos sem EUA); VWO US$ 52,53 (−14,6%; MUND11 traz ~12% de emergentes); XLP US$ 89,01 (defensivo caro, P/L projetado 20,8 contra 16,9 do S&P); IXC US$ 55,99 (+38,8% em 12 meses; energia é o único setor do S&P com lucro de 2027 projetado em queda, FactSet). IAU: **NÃO CONFIRMADO** o fechamento de 24/12 (só o ouro futuro, US$ 3.646,70). Preços de 24/12 em Yahoo, via Meridiano.

## Renda Fixa

**Diagnóstico (política, seção 3 do `01_POLICY.md`):** Selic **alta** (13,75%, Focus 12,75% no fim de 2027) e juro real **no prêmio alto**. O Tesouro IPCA+ mais caro **ofertado** paga **IPCA + 7,37% a 7,39%**, acima do gatilho de 7,0%: "100% do aporte de RF em IPCA+ longo". A curva prefixada **não está aberta**: Prefixado 2032 a 13,79% contra Selic de 13,75% (+0,04 p.p.); inflação implícita de ~5,96% contra Focus de 2027 em 5,38%. Logo: travar **taxa real (IPCA+)**, não o prefixado.

**Taxas do dia (fonte: Cupom):** só IPCA+ **2032, 2040 e 2050** são ofertados no Tesouro Direto (página oficial lida em 26/12/2026). IPCA+ 2035 (7,37%) e 2045 (7,16%) de principal **não são ofertados** e não podem servir de referência.

| Título | Taxa | Observação | Fonte e data |
|---|---|---|---|
| **IPCA+ 2032** | **7,37%** (página) / **7,39%** (base oficial, manhã de 23/12) | maior taxa real ofertada; o dono tem 7,60% travado | [Tesouro Direto](https://www.tesourodireto.com.br/produtos/titulos/ipca-mais) 26/12 (página sem data, só a última cotação); Tesouro Transparente 23/12 |
| IPCA+ 2040 | 7,22% | ofertado | página oficial, 26/12/2026 |
| IPCA+ 2050 | 7,16% | ofertado | idem |
| Prefixado 2032 | 13,79% | curva fechada | Cupom, base 23/12 |
| Renda+ 2049 (radar, decisão do dono) | 7,23–7,24% | ponta longa, não é do plano | Tesouro Direto, 26/12 |

**Incorporo do Cupom (com a fonte dele):** saldo do IPCA+ 2032 = **R$ 735,34** (0,23 × PU de venda R$ 3.197,12, base 23/12); a base tem R$ 726,98 (0,23 × R$ 3.160,80, PU de 30/11; conferi as duas multiplicações). Taxa mínima a exigir: 7,00%. Empate líquido para o secundário (CDB IPCA+ de banco grande ≥ 7,09% em 2029, 7,23% em 2030, 7,38% em 2031; banco médio + 1,00 p.p.): nenhuma oferta achada passa (melhor: Agibank 7,75% dez/2029, abaixo do mínimo de banco médio de 7,79%). LCI/LCA: isenção só para o emitido até 31/12/2026 (Lei 15.588); sem oferta longa em IPCA+ achada.

**Onde divirjo do Cupom (e por quê):**
1. **"Classe RF hoje 17% na ordem do dono (CLAUDE.md)"**: esse número é do quadro antigo. Hoje a RF é **12,5%** do patrimônio (R$ 726,98 ÷ R$ 5.833,16; com o saldo corrigido, R$ 735,34 ≈ 12,5%), abaixo da meta de 15% (banda 10–20%), a 2,5 p.p. da meta.
2. **O "teto de 10% por ativo" do IPCA+ 2032 já está estourado.** O Tesouro IPCA+ 2032 é a **única posição de RF** e vale ~12,5% do patrimônio, acima de 10%. Se o teto por ativo de 10% valer para o Tesouro (o CLAUDE.md não o exclui; só exclui o MUND11), o motor não destina mais nada ao 2032 até o patrimônio pós-aporte passar de ~R$ 7.353 (R$ 735,34 ÷ 0,10). **Isso exige decisão do CEO/dono**, e eu não decido: (a) o teto de 10% vale por título do Tesouro (então o próximo dinheiro de RF vai para o **IPCA+ 2040 a 7,22%**, ainda prêmio alto, e vira a escada de vencimentos da política) ou (b) o Tesouro é isento como o MUND11. Registro no json `tetoPct: 10` para o 2032, como o Cupom.
3. **Escada de vencimentos:** a política cita 2032/2035/2045, mas hoje o cardápio é 2032/2040/2050. Para o horizonte de 20+ anos, a ordem natural, se o teto valer por título, é 2032 (7,37%) cheio → **2040 (7,22%)** → 2050 (7,16%): as três acima de 7,0%, diferença de apenas 0,15 p.p. entre o 2032 e o 2040.
4. **`ipcaLongoAtual`:** mantenho **7,39** (taxa oficial datada, 23/12), como o Cupom; os 7,37% da página não têm data.

- **CHEGOU A HORA DE COMPRAR Tesouro IPCA+ (longo, ofertado) PORQUE** a taxa real de 7,37–7,39% está no prêmio alto (≥ 7,0%), a Selic alta é temporária (Focus 12,75% em 2027) e o título trava o juro real por anos, que o Tesouro Selic não faz. Título: **IPCA+ 2032** (maior taxa) enquanto couber no teto; depois **IPCA+ 2040** (7,22%). Taxa mínima a aceitar: **7,00%**. Risco: marcação a mercado negativa se o juro real subir mais (não é motivo de venda, política seção 3). Preço de compra de referência: PU R$ 3.223,08 (manhã de 23/12, Cupom); PU a 7,00% **NÃO CONFIRMADO** (sem o VNA do dia).
- **MANTER Tesouro IPCA+ 2032 do dono (7,60% travado) até o vencimento.**
- **AGUARDAR Tesouro Selic:** só como reserva tática (o caixa BTG já cumpre); gatilho: IPCA+ longo < 6,5%.
- **AGUARDAR Tesouro Prefixado 2032 (13,79%):** gatilho: pré ≥ Selic + 1 p.p. e inflação implícita ≥ 6,5%.
- **AGUARDAR CDB IPCA+ e LCI/LCA:** nenhuma oferta paga o prêmio de crédito acima.

**Não confirmado:** secundário do BTG/AUVP (exige login); mínimo de CDB além de R$ 1.000; oferta longa de LCI/LCA em IPCA+; PU exato do 2032 a 7,00%; volta do IPCA+ 2035/2045 ao cardápio (revalidar na abertura de 28/12/2026).

## Bitcoin

- **Preço:** US$ 49.320 e R$ 278.624 (CoinGecko, 26/12/2026); R$ 282.216 (Binance); fechamento de 25/12 US$ 49.856 (Yahoo) — fonte: Bloco. A base usa **R$ 282.252,09** (25/12); a diferença é câmbio/spread entre fontes, **não há erro na base**.
- **Posição do dono:** 0,0002158 BTC, investido R$ 97,03, PM R$ 449.629,29, saldo R$ 60,91 (−37,2%). Conferi: 0,0002158 × 282.252,09 = R$ 60,91 e as duas compras (R$ 77,23 + R$ 19,80) somam R$ 97,03. **Confere.**
- **Classe:** 1,0% do patrimônio, **abaixo do mínimo de 2%** da banda (única classe fora da banda). Para o piso de 2% faltam ~R$ 55,75; para a meta de 3%, ~R$ 114,08 (conta: 3% × R$ 5.833,16 = R$ 175,00 − R$ 60,91 = R$ 114,09; o Bloco diz 114,08, diferença de arredondamento). Não é valor de aporte, é distância até a meta; o motor refaz com o aporte.
- **Mercado:** −60,9% do topo de US$ 126.080 (06/10/2025); fundo de US$ 43.018 em 05/12/2026; volatilidade ~50% a.a.; correlação diária com o S&P 500 de 0,47 em 2026; hashrate 847,9 EH/s (pico 1.242,1 EH/s em fev/2026); próximo ajuste de dificuldade −6,89% (~27/12). Fontes: Bloco (CoinGecko, Yahoo, mempool.space, 26/12/2026).
- **CHEGOU A HORA DE COMPRAR BTC PORQUE** a classe está na metade do piso da banda (regra da casa: completar), o risco já está dimensionado pela meta de 3% (queda de 65% custa ~2% do patrimônio) e a tese é de **opção assimétrica de longo prazo**, não de proteção. **Risco: alto** (volatilidade ~50%, ciclos anteriores caíram −76,6% e −83,4%; este está em 425 dias até o fundo, o mais longo). Por isso concordo com o Bloco: **em parcelas pequenas, até 3%, nunca acima de 4%**. Sem preço máximo por valuation (política `02_PHILOSOPHY.md` §7). **Gatilho para AGUARDAR:** classe ≥ 3%; BTG fora das listas do BCB; Strategy vendendo BTC; saída semanal dos ETFs > US$ 2 bi por várias semanas; decreto de IOF sobre cripto. Quarentena só por falha de consenso com perda de fundos, quebra criptográfica ou proibição a pessoa física.
- **Concordo com a correção do Bloco:** `outros[BTC].info` diz "reserva de valor descorrelacionada"; o dado é correlação de 0,47 com ações americanas. Texto correto: "opção de longo prazo, volátil e correlacionada com ações dos EUA". A troca é decisão do CEO.
- **Não confirmado:** razão social/CNPJ do BTG na lista do BCB; custódia Brasil × exterior; spread do BTG; fluxo dos ETFs depois de 22/12; posição da Strategy depois do 8-K de 21/12; decreto de IOF sobre cripto; IR do IBIT39.

## Rebalanceamento

**Sem valor de aporte e sem ordem**: só os desvios contra as metas AUVP (35/15/25/22/3, rebalanceamento só por aporte, nada de venda). O motor monta as compras com o caixa + aporte que o dono digitar.

| Classe | Meta (banda) | Base (R$) | % base | Desvio | Com correções (Cupom + Meridiano)* |
|---|---|---|---|---|---|
| Ações BR | 35% (30–40) | 2.280,32 | 39,1% | +4,1 p.p. | ~38,9% |
| Renda Fixa | 15% (10–20) | 726,98 | 12,5% | −2,5 p.p. | ~12,5% (R$ 735,34) |
| Internacional | 25% (20–30) | 1.299,29 | 22,3% | −2,7 p.p. | ~22,6% (R$ ~1.326) |
| FIIs | 22% (17–27) | 1.187,55 | 20,4% | −1,6 p.p. | ~20,2% |
| Bitcoin | 3% (2–4) | 60,91 | 1,0% | −2,0 p.p., **abaixo da banda** | ~1,0% |
| Caixa/trânsito | sem meta | 278,12 | 4,8% | — | ~4,7% |

*Conta própria: total base R$ 5.833,16 + R$ 8,36 (RF) + ~R$ 27 (SPHQ e VOO com fechamento de 24/12, Meridiano) ≈ R$ 5.868,5. SPHQ e VOO foram convertidos pelo dólar da PTAX de 24/12 (R$ 5,6779); com o dólar da base (R$ 5,6487) a alta seria ~0,5% menor, imaterial. Ações e FIIs ficam como na base (não são da minha mesa). Soma das % da base: 100,1 por arredondamento.

- **Quem está mais abaixo da meta (fatos, não ordem):** Bitcoin (única fora da banda), Internacional (−2,7 p.p.), Renda Fixa (−2,5 p.p.), FIIs (−1,6 p.p.). Ações acima da meta, mas dentro da banda.
- **Teto setorial de 15%:** não se aplica aos meus ativos (ETFs, Tesouro e Bitcoin não têm setor); a checagem fica com as mesas 02–04.
- **Teto de 10% por ativo:** MUND11 isento; GPUS11 ~2,2% e GOLD11 1,8% (longe do teto); SPHQ e VOO só registro. **O Tesouro IPCA+ 2032 está acima de 10% (~12,5%)**: ver pendência na seção Renda Fixa.
- **Inconsistências aritméticas que confirmo ou aponto:**
  1. `contas.offshore.totalUSD` (manual) = US$ 81,62; com SPHQ e VOO corrigidos, os saldos dos dois somam US$ 82,73 (Meridiano), antes US$ 78,40. **Não refiz o caixa offshore**, então não fecho o total em dólar.
  2. `contas.brasil.total` (R$ 4.257,62, manual) × ativos BR: o descompasso que apontei em 15/12 **não reconciliei de novo** nesta rodada; segue pendente do extrato do BTG.
  3. Quadro "Atual na ordem" do CLAUDE.md (43/17/11/27/2): desatualizado; valores atuais na tabela acima.
  4. Saldo do Tesouro: R$ 726,98 (PU de 30/11) × R$ 735,34 (PU de 23/12).

## Agenda (próximos 30 dias: 26/12/2026 a 25/01/2027)

| Data | Evento | Fonte / status |
|---|---|---|
| ~27/12 | Ajuste de dificuldade do Bitcoin (−6,89% estimado) | mempool.space, 26/12 |
| 28/12 | B3 reabre; Focus semanal (também 04, 11, 18 e 25/01); revalidar o cardápio do Tesouro (IPCA+ 2035/2045) | Cupom; calendário semanal do BCB |
| ~28/12 | 8-K da Strategy (posição em BTC) | Bloco; data aproximada |
| ~30/12 | Ata do FOMC de 09/12 | **NÃO CONFIRMADO** (estimativa pelo padrão de três semanas) |
| 31/12 | Último dia para emitir/integralizar LCI/LCA com isenção (Lei 15.588) | Cupom; planalto.gov.br |
| ~08/01 | Payroll americano de dezembro | **NÃO CONFIRMADO** (data) |
| 12/01 | **IPCA de dezembro (IBGE)** e fechamento de 2026 | imprensa citando o IBGE, 23/12 |
| ~13/01 | CPI americano de dezembro | **NÃO CONFIRMADO** (data) |
| 26–27/01 | **Copom** de janeiro (fonte secundária; conferir no calendário do BCB) e **FOMC** de 26–27/01 (decisão 27/01) | Copom: imprensa; FOMC: [Fed](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm). Logo depois da janela de 30 dias |
| Jan/2027 | Início da temporada de resultados dos EUA; IPCA-15 de janeiro | **NÃO CONFIRMADO** (datas) |

## Riscos e recomendações

**Recomendações (postura de gestor):**
1. **COMPRAR** MUND11 (68%), GPUS11 (20%), GOLD11 (12%): pesos fixos do dono, preço máximo = cota × 1,005, sem mudança de peso.
2. **COMPRAR** Tesouro IPCA+ longo ofertado (2032 enquanto couber no teto; depois 2040), taxa mínima 7,00%; manter o IPCA+ 2032 do dono a 7,60%.
3. **COMPRAR** BTC em parcelas pequenas até 3%; **AGUARDAR** Prefixado, Selic (só reserva), CDB/LCI.
4. **MANTER, sem aporte:** SPHQ e VOO. **AGUARDAR (referência):** VEA, VWO, XLP, IXC, IAU.

**Riscos principais:** (1) Fed subindo com Treasury em 5% (pressão sobre ações e sobre ouro); (2) dólar alto em relação à média de cinco anos (R$ 5,65; PTAX 7,6% acima da média, segundo o Meridiano), o que encarece o Internacional na entrada; (3) inflação brasileira acima do teto e IPCA de 2027 revisado para cima; (4) risco de fundo novo e pequeno no MUND11 (R$ 94 mi); (5) Bitcoin com ciclo de baixa que pode não ter acabado; (6) Tesouro IPCA+ 2032 já acima do teto de 10% por ativo.

**Correções que a base (`premissas.json`) pede, com valor certo e fonte (quem grava é o CEO; eu não edito):**

| # | Campo | Base hoje | Valor certo | Fonte |
|---|---|---|---|---|
| 1 | MUND11 `porque` | "taxa 0,19% (imprensa, a confirmar)" | **0,22%** de custo total (0,15% + 0,07%); preço R$ 103,14 → **R$ 104,03** (23/12) | Meridiano: ato BTG 21/12, lâmina 01/12, Investo |
| 2 | GPUS11 `consenso.racional` | "taxa não confirmada" | **0,25%** confirmado; "a 3,1% da máxima" → **−5,0%**; preço R$ 125,83 → **R$ 126,25** | Meridiano: Investo 26/12, Yahoo 23/12 |
| 3 | GOLD11 `porque` e `consenso.racional` | "taxa divergente 0,55% × 0,75–0,95% × 1,05%" | **0,30%** de taxa, custo total **0,55%**, sem performance; preço R$ 21,14 → **R$ 21,18** | Quilate: regulamento 03/06/2026, ANBIMA 20/05, XP Asset 26/12 |
| 4 | SPHQ e VOO `saldo` | US$ 53,95 e US$ 24,45 (preço de 14/12) | **US$ 56,77 e US$ 25,96** (fechamento de 24/12) | Meridiano: Yahoo 24/12 |
| 5 | `radarEtfs` VEA, VWO, XLP | COMPRAR, textos antigos | **AGUARDAR / sem aporte** | Meridiano; CLAUDE.md |
| 6 | Saldo do Tesouro IPCA+ 2032 | R$ 726,98 | **R$ 735,34** | Cupom: Tesouro Transparente 23/12 |
| 7 | `outros[BTC].info` | "reserva de valor descorrelacionada" | "opção de longo prazo, volátil e correlacionada com ações dos EUA" (0,47) | Bloco |
| 8 | CLAUDE.md, quadro "Atual na ordem" | 43/17/11/27/2 | ~39/12,5/22,6/20/1 (ver Rebalanceamento) | `carteira_dados.json` 26/12 |

**Onde discordo (resumo):** do Cupom (RF "17% hoje" e teto de 10% sem ver que a posição já passou dele); do Meridiano (PTAX de 24/12 R$ 5,6779 sem confirmação, e classifico o MUND11 como risco **temporário**, não "baixo", por ser fundo novo de R$ 94 mi com um item de carteira de nov/2026 ainda sem explicação: NTN-B de 8,18% contra limite de 5%). Concordo com Quilate e Bloco nos números e uso o risco deles (GOLD11 temporário, BTC alto).

**Decisões que dependem do CEO ou do dono (não são da mesa):** (a) se o teto de 10% por ativo vale por título do Tesouro; (b) gravar as correções da tabela acima; (c) confirmar a PTAX de 24/12 se for usada.

```json
{
  "politicaRF": {
    "ipcaLongoAtual": 7.39,
    "fonteTaxa": "Tesouro Transparente (PrecoTaxaTesouroDireto.csv), data-base 23/12/2026, taxa de compra da manha: IPCA+ 2032 7,39%. Pagina oficial do Tesouro Direto (26/12/2026, sem data de cotacao): IPCA+ 2032 7,37%, 2040 7,22%, 2050 7,16%. So titulos OFERTADOS contam (2035 e 2045 de principal nao estao no cardapio).",
    "faixa": ">= 7,0 (premio alto)",
    "titulo": "IPCA+ 2032 (maior taxa real ofertada); proximo vertice ofertado: IPCA+ 2040 (7,22)"
  },
  "taxasTesouro": {
    "dataBase": "2026-12-23",
    "ipcaMais2032": 7.39,
    "ipcaMais2032PaginaOficial": 7.37,
    "ipcaMais2040": 7.22,
    "ipcaMais2050": 7.16,
    "prefixado2032": 13.79,
    "rendaMais2049": 7.24,
    "taxaMinimaAExigir": 7.0,
    "taxaTravadaDono": 7.60,
    "puVendaIpcaMais2032": 3197.12,
    "saldoCorretoIpcaMais2032": 735.34,
    "inflacaoImplicita2032": 5.96,
    "selic": 13.75,
    "fonte": "Cupom (renda-fixa_2026-12-26_comite.md); Tesouro Direto 26/12/2026; Tesouro Transparente 23/12/2026; BCB Copom 09/12/2026"
  },
  "etfs": {
    "MUND11": {
      "score": 17,
      "rank": 1,
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR MUND11 PORQUE e o mundo inteiro (7.225 acoes, 49 paises) pelo menor custo entre os globais da B3 (0,22% total: 0,15% Investo + 0,07% VALU; WRLD11 0,36%, VWRA11 0,44%), com fundo irlandes (15% nos dividendos americanos vs 30%) e 37% fora dos EUA. Peso fixo de 68% do dono; isento do teto de 10% por ativo (limite = meta da classe). Risco temporario: fundo novo (30/09/2026) com R$ 94 mi, 62,9% em EUA, dolar alto. Preco maximo de execucao R$ 104,92 (cota estimada x 1,005).",
      "preco": 104.03,
      "precoData": "2026-12-23 (Yahoo)",
      "risco": "temporario",
      "tetoExposicaoPct": 10,
      "fonte": "Investo 26/12/2026; ato BTG 21/12/2026; Vanguard VALU 30/11/2026 (via Meridiano)"
    },
    "GPUS11": {
      "score": 5,
      "rank": 2,
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR GPUS11 PORQUE e o S&P 500 em reais pela melhor estrutura da B3 (VUAA irlandes), custo total 0,25% (0,18% + 0,07%, confirmado), com o indice a P/L projetado de 16,9 (FactSet 18/12/2026), abaixo das medias de 5 e 10 anos; 5,0% abaixo da maxima de 52 semanas. Peso fixo de 20% do dono. Risco: margem recorde, concentracao (10 maiores 38,5%), Fed em 4,00-4,25% e Treasury 10a em ~5%. Preco maximo de execucao R$ 127,79 (cota estimada x 1,005).",
      "preco": 126.25,
      "precoData": "2026-12-23 (Yahoo)",
      "risco": "baixo",
      "tetoExposicaoPct": 10,
      "fonte": "Investo 26/12/2026; lamina 30/11/2026; FactSet 18/12/2026; Fed 09/12/2026 (via Meridiano)"
    },
    "GOLD11": {
      "score": 3,
      "rank": 3,
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR GOLD11 PORQUE a taxa foi confirmada em 0,30% (custo total 0,55%, sem performance; regulamento 03/06/2026), o preco cola na cota patrimonial (desagio medio -0,19%), a posicao esta abaixo do peso fixo (1,8% do patrimonio contra 3,0%) e o ouro caiu ~31% em dolar com bancos centrais comprando 321 t no 3T26. Peso fixo de 12% do dono. Risco temporario: juro real 10a em 2,86% e Fed subindo; ouro nao gera caixa. Preco maximo de execucao ~R$ 21,35 (cota R$ 21,24 x 1,005).",
      "preco": 21.18,
      "precoData": "2026-12-23 (XP Asset)",
      "risco": "temporario",
      "tetoExposicaoPct": 10,
      "fonte": "Regulamento GOLD11 03/06/2026; ANBIMA 20/05/2026; XP Asset 26/12/2026 (via Quilate)"
    }
  },
  "fx": {
    "usdBrl": 5.648,
    "data": "2026-12-23",
    "fonte": "Itau/Canal Rural: fechamento do dolar comercial em 23/12/2026 (B3 fechada em 24 e 25/12); a base usa 5,6487",
    "ptax24Dez": null,
    "obs": "PTAX de 24/12 R$ 5,6779 citada pelo Meridiano: NAO CONFIRMADO pela mesa"
  },
  "aporte": {
    "montaOrdens": false,
    "valorAporte": null,
    "obs": "O Comite nao monta ordens nem valor de aporte; o motor monta com o caixa + aporte digitado pelo dono. Abaixo, so desvios e o que a mesa recomenda comprar.",
    "desviosBasePct": {"acoes": 39.1, "tesouro": 12.5, "etfs": 22.3, "fiis": 20.4, "cripto": 1.0, "caixa": 4.8},
    "classeForaDaBanda": "cripto (1,0% contra minimo de 2%)",
    "rf": {"ativo": "Tesouro IPCA+ longo ofertado", "titulo": "IPCA+ 2032; depois IPCA+ 2040", "taxaMinima": 7.0, "tetoPct": 10, "posicaoAtualPct": 12.5, "pendencia": "IPCA+ 2032 ja acima de 10% por ativo; decisao do CEO/dono se o teto vale por titulo do Tesouro"},
    "btc": {"recomendacao": "COMPRAR", "tetoPct": 3, "tetoMaximoPct": 4, "risco": "alto", "parcelas": "pequenas, ate 3%"},
    "naoConfirmado": [
      "secundario BTG/AUVP e minimos de CDB alem de R$ 1.000",
      "PU do IPCA+ 2032 a 7,00% (sem VNA do dia)",
      "volta do IPCA+ 2035/2045 de principal ao cardapio (revalidar 28/12/2026)",
      "PTAX de 24/12/2026 (R$ 5,6779 do Meridiano)",
      "PDF oficial do Focus de 21/12 e texto integral da ata do Copom",
      "CAPE de Shiller primario; Brent 24/12; DI/CDS 23-26/12 primarios",
      "fechamento do IAU em 24/12; fechamento B3 de 24/12 dos ETFs (B3 fechada)",
      "datas de ata do FOMC, payroll, CPI americano e IPCA-15 de janeiro",
      "razao social/CNPJ do BTG na lista do BCB e spread do BTG",
      "reconciliacao de contas.brasil.total (R$ 4.257,62) com os ativos BR"
    ]
  }
}
```

## FIM DO PARECER
