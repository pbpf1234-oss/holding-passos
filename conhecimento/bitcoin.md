# Conhecimento — Especialista de Bitcoin (Bloco)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
BTC (3% da carteira, banda 2-4%; cripto so Bitcoin)

## Mapa do setor (ciclo, motores, pares globais)

### Primeiro estudo — 26/12/2026

**Regra da casa (não muda por análise):** cripto = só Bitcoin, meta 3%, banda 2–4%, nunca acima de 4% (`01_POLICY.md` §1; `02_PHILOSOPHY.md` §7: "alocação fixa de 3%, rebalanceada por aporte; nunca acima de 4%. Sem valuation"). Metas só o dono muda. Rebalanceamento só por aporte; queda de preço sozinha nunca é motivo de venda (`01_POLICY.md` §5).

**1. Oferta (protocolo, dado on-chain público)**
| Item | Número | Fonte e data |
|---|---|---|
| Altura do bloco | 981.637 | mempool.space API `/blocks/tip/height`, 26/12/2026 |
| Oferta em circulação | 20.124.390,6 BTC (95,8% do teto de 21 milhões) | CoinGecko API `/coins/bitcoin`, 26/12/2026 04:11 UTC |
| Subsídio por bloco | 3,125 BTC desde o 4º halving (bloco 840.000, 20/04/2024 00:09 UTC) | timestamp do bloco 840.000 em mempool.space, consultado 26/12/2026 |
| Emissão nova | ~450 BTC/dia, ~164 mil BTC/ano, ~0,82% da oferta ao ano | cálculo do Bloco: 144 blocos/dia × 3,125 (regra do protocolo); oferta CoinGecko 26/12/2026 |
| Próximo halving | bloco 1.050.000 (faltam 68.363 blocos); subsídio cai para 1,5625 | regra do protocolo; data: projeção aritmética, não previsão: ~13/04/2028 a 10 min/bloco, ~18/05/2028 no ritmo atual de 644 s/bloco (mempool.space `difficulty-adjustment`, 26/12/2026) |
| Halvings anteriores | 3º: bloco 630.000 em 11/05/2020; 4º: bloco 840.000 em 20/04/2024 | mempool.space, timestamps dos blocos |

**2. Ciclos de preço (série diária Yahoo BTC-USD, desde 17/09/2014; cálculos do Bloco em 26/12/2026)**
| Ciclo | Topo (fechamento) | Fundo (fechamento) | Queda | Dias topo→fundo |
|---|---|---|---|---|
| 2017–18 | US$ 19.497 (16/12/2017) | US$ 3.237 (15/12/2018) | −83,4% | 364 |
| 2021–22 | US$ 67.567 (08/11/2021) | US$ 15.787 (21/11/2022) | −76,6% | 378 |
| 2025–26 (em curso) | US$ 124.753 (06/10/2025) | US$ 43.018 (05/12/2026), até agora | −65,5% | 425 |
- Ciclo 2013–15: fora da série Yahoo (começa em 09/2014): **não confirmado** nesta fonte.
- Topo intradiário pela CoinGecko: US$ 126.080 em 06/10/2025; queda até 26/12/2026: −61,2% (CoinGecko, 26/12/2026).
- Preço no dia do halving: US$ 650,96 (09/07/2016), US$ 8.602 (11/05/2020), US$ 64.994 (20/04/2024) (Yahoo).
- **Achado:** é o **primeiro ciclo em que o fundo do mercado de baixa caiu abaixo do preço do dia do halving anterior**. Em 2018 o fundo (US$ 3.237) ficou 5x acima do preço do halving de 2016; em 2022 (US$ 15.787), 1,8x acima do de 2020. Agora: US$ 43.018, 34% abaixo dos US$ 64.994 de 20/04/2024. A tese de "choque de oferta do halving" perdeu força frente à demanda de ETFs e tesourarias corporativas.
- Distância topo→halving: o topo de 2021 veio ~18 meses depois do halving de 2020; o de 2025, ~17,5 meses depois do de 2024 (datas acima). O padrão de tempo segue; a profundidade da queda é menor até agora.
- Este ciclo já é o mais longo de queda: 425 dias até o fundo de 05/12/2026, contra 364 e 378 nos dois anteriores. Não se sabe se o fundo já passou.
- Retorno anualizado em US$ (Yahoo, cálculo do Bloco até 26/12/2026): 10 anos (desde 26/12/2016, US$ 907,61) **+49,0% a.a.**; 5 anos (desde 26/12/2021, US$ 50.810) **−0,8% a.a.**; 3 anos (desde 26/12/2023) +4,7% a.a. 2026 até 26/12: −44,2% (US$ 87.509 em 31/12/2025 → US$ 48.840).
- **Lição:** o BTC pode ficar 5 anos sem render nada em dólar. Isso justifica a meta pequena (3%) e o "nunca acima de 4%".

**3. Volatilidade e correlação (cálculos do Bloco, retornos diários log, Yahoo)**
| Ano | Vol. anualizada BTC (√365) |
|---|---|
| 2018 | 82,0% |
| 2020 | 76,6% |
| 2022 | 64,2% |
| 2024 | 53,1% |
| 2025 | 41,9% |
| 2026 | 50,7% |
- Correlação diária BTC × S&P 500: 0,42 (2025) e **0,47 (2026)**; BTC × ouro (GC=F): 0,09 (2025) e 0,23 (2026); BTC (US$) × Ibovespa (pts): 0,25 (2025) e 0,17 (2026). Fonte: Yahoo (^GSPC, GC=F, ^BVSP), cálculo do Bloco em 26/12/2026.
- **Correção de premissa:** o campo `info` do BTC na base diz "reserva de valor descorrelacionada". Pelos dados de 2025–2026, o BTC **anda junto com a bolsa americana** (correlação moderada positiva, perto de 0,4–0,5). Na crise ele tende a cair junto com ações. Diversifica pouco no curto prazo. O papel dele na carteira é de **opção assimétrica de longo prazo**, não de proteção.
- Peso no risco: com vol de ~50% a.a., 3% do patrimônio em BTC contribui com ~1,5 ponto de vol "isolada" (3% × 50%). Uma queda de 65% (como a atual) custa ~2% do patrimônio total. Cálculo do Bloco.

**4. Demanda institucional (ETFs à vista nos EUA)**
| Item | Número | Fonte e data |
|---|---|---|
| Aprovação | SEC aprovou a listagem de ETPs de BTC à vista em 10/01/2024 ("we did not approve or endorse bitcoin") | SEC, declaração do presidente, 10/01/2024: https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023 |
| Entrada líquida acumulada | US$ 49,97 bi | The Block com dados SoSoValue, 12/12/2026 (dado de 11/12): https://theblock.co/news/markets/2026-12-12-bitcoin-etfs-snap-six-week-outflow-streak-with-571-million-weekly-inflow-despite-friday-losses-455042 |
| Patrimônio total dos ETFs | US$ 54,51 bi, o menor desde set/2024 | mesma fonte |
| Fluxo de 2026 até 11/12 | **−US$ 6,64 bi**, o primeiro ano de saída líquida | mesma fonte |
| Pico da entrada acumulada | ~US$ 63 bi em out/2025 | CryptoSlate, 18/12/2026 (secundária, **não confirmado** na fonte primária) |
| Últimos 10 pregões (11 a 22/12) | −US$ 1.167,9 mi (IBIT −569,4; FBTC −420,5; GBTC −144,5) | Bitbo, tabela de fluxos, consultada em 26/12/2026: https://bitbo.io/treasuries/etf-flows/ |
| IBIT (BlackRock) | patrimônio US$ 33,835 bi, 1,237 bi de cotas, taxa 0,25% a.a. | iShares, página oficial, posição de 24/12/2026: https://www.ishares.com/us/products/333011/ishares-bitcoin-trust-etf |
| BTC dentro dos ETFs (quantidade) | **não confirmado** | — |

**5. Tesourarias corporativas (Strategy, ex-MicroStrategy)**
| Item | Número | Fonte e data |
|---|---|---|
| BTC em carteira | 855.000 BTC (= 4,25% da oferta em circulação, cálculo do Bloco) | Strategy, 8-K de 21/12/2026 (posição de 20/12): https://www.sec.gov/Archives/edgar/data/0001050446/000119312526504333/mstr-20261221.htm |
| Custo total / médio | US$ 64,42 bi / US$ 75.340 por BTC | mesmo 8-K |
| Compra da semana (14 a 20/12) | 1.500 BTC por US$ 68,3 mi (média de US$ 45.551), paga com venda de ações MSTR | mesmo 8-K |
| Reserva em dólar | US$ 3,66 bi; na semana gastou US$ 14,3 mi com dividendos de preferenciais e US$ 9,0 mi com juros de conversíveis | mesmo 8-K |
| Prejuízo não realizado | ~US$ 22,6 bi (855 mil × US$ 48.904 = US$ 41,8 bi de valor de mercado contra o custo de US$ 64,42 bi) | cálculo do Bloco com o preço CoinGecko de 26/12/2026 |
| Saída de 26.967 BTC das carteiras em 16/12 | o 8-K de 21/12 **não menciona** venda nem transferência | 8-K de 21/12/2026; a notícia da movimentação é secundária: **não confirmado** |
- **Leitura:** a maior tesouraria do mundo está com prejuízo de ~35% e financia dividendos de preferenciais com venda de ações. Venda forçada dela é **risco de cauda** para o preço. Hoje não há sinal disso no 8-K: ela segue comprando e tem reserva de US$ 3,66 bi.

**6. Rede e mineradores (mempool.space, 26/12/2026)**
| Item | Número |
|---|---|
| Hashrate atual | 846,6 EH/s |
| Pico de 12 meses | 1.242,1 EH/s em 16/02/2026 (média diária), portanto **−32%** desde o pico |
| Ajustes de dificuldade | −9,1% (14/11/2026), +7,6% (27/11), −7,2% (12/12); próximo estimado em −6,8% (bloco 981.792, ~27/12) |
| Tempo médio de bloco | 644 s (alvo: 600 s) |
| Taxas | 1 sat/vB em todas as faixas (mempool vazia) |
- **Leitura:** há capitulação de mineradores: o preço caiu, a receita por bloco caiu e máquinas foram desligadas. Taxa de 1 sat/vB mostra pouca demanda por espaço no bloco. A segurança da rede depende cada vez mais do subsídio, que cai pela metade em 2028 (o debate do "orçamento de segurança"). Não é risco imediato: é tema de longo prazo para monitorar.
- Oferta em corretoras (exchange balance): **não confirmado** (sem fonte pública primária acessada).

**7. Regulação — EUA**
- **Reserva Estratégica de Bitcoin:** Ordem Executiva de 06/03/2025, abastecida só com BTC confiscado em processos ("finally forfeited"). Diz que esse BTC "shall not be sold" e que compras novas só podem vir de estratégias "budget neutral". Fonte: Casa Branca, https://www.whitehouse.gov/presidential-actions/2025/03/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile/ (lida em 26/12/2026). Compra efetiva de BTC pelo governo: **nenhuma confirmada**. Saldo de ~328 mil BTC: estimativa de rastreadores, **não confirmado** (não há auditoria pública).
- **CLARITY Act (estrutura de mercado):** aprovado na Câmara em 17/07/2025 (294 × 134). No Senado, falhou na votação de procedimento em 15/09/2026 (49 × 50; precisava de 60). Expectativa de voltar em 2027. Fonte: American Banker, https://www.americanbanker.com/news/crypto-market-structure-bill-fails-in-senate-vote-49-50 (secundária; o placar não foi conferido no congress.gov).
- ARMA (projeto de lei que daria base legal à reserva): avançou em comissão da Câmara em 16/09/2026, segundo fontes secundárias: **não confirmado**.

**8. Regulação — Brasil**
- **Lei 14.478/2022** (marco legal dos ativos virtuais): o BCB é o regulador das prestadoras (Decreto 11.563/2023).
- **Resoluções BCB 519, 520 e 521, de 10/11/2025** (texto lido na API de normativos do BCB em 26/12/2026: https://www.bcb.gov.br/estabilidadefinanceira/buscanormas):
  - 519 (autorização das SPSAVs: intermediária, custodiante e corretora): "entra em vigor em 2 de fevereiro de 2026". Art. 26 trata das que já estavam em atividade, que pedem autorização no processo de transição. Prazo exato da transição: **não confirmado**.
  - 520 (funcionamento): vigor em 02/02/2026. Exige **segregação patrimonial** entre os ativos virtuais da prestadora e os dos clientes, e recursos dos clientes em contas individualizadas.
  - 521 (câmbio): partes em vigor em 04/05/2026. A transferência para ou de **carteira autocustodiada** continua permitida (definida como aquela em que o dono "detém o controle da respectiva chave privada"), com identificação e documentação de origem e destino. Pagamento ou transferência internacional com cripto, quando a contraparte não for instituição autorizada, tem limite de **US$ 100.000,00**.
- Lista de SPSAVs autorizadas ou em transição: **não confirmado** (não consultei a lista oficial do BCB).
- **IOF sobre cripto:** em fev/2026 circulou uma minuta de 3,5% (Forbes Brasil, 02/2026, secundária). Publicação do decreto: **não confirmado**.
- **DeCripto (IN RFB 2.291, de 14/11/2025):** substitui a IN 1.888/2019. Exchanges estrangeiras com nexo no Brasil também passam a reportar. O envio mensal começou em jul/2026 e a troca automática internacional (CARF/OCDE) é esperada em 2027. Fontes: Mattos Filho e InfoMoney (secundárias); a data de jul/2026 é **não confirmado** na Receita.
- **PL 4501/2024 (RESBit, reserva soberana em BTC):** estava na Comissão de Desenvolvimento Econômico da Câmara com parecer favorável do relator (06/2025), segundo a Procuradoria do BCB. Andamento em 2026: **não confirmado**.

**9. Tributação no Brasil (resumo; a fonte primária foi lida pelo Leão em `pareceres/especialistas/tributario_2026-12-26.md`)**
| Situação | Regra | Fonte |
|---|---|---|
| BTC em corretora no Brasil | isento se a **soma das vendas do mês** de todos os criptoativos for ≤ R$ 35 mil; acima disso, 15% a 22,5% sobre o ganho, DARF 4600 | P&R IRPF 2026, pergunta 653, item 2 (via Leão) |
| BTC em corretora no exterior / autocustódia | regra do exterior (Lei 14.754/2023): 15% sobre o ganho na declaração anual, sem isenção mensal | P&R IRPF 2026, pergunta 653, item 1 (via Leão) |
| Ficha Bens e Direitos | Grupo **08**, código **01** ("Criptoativo Bitcoin - BTC"); fica dispensado se o custo for < R$ 5.000 (declarar mesmo assim é permitido) | P&R 2026, pergunta 473; Ajuda IRPF 2026 p. 192 (via Leão) |
| ETF de BTC na B3 | 15% sobre o ganho, **sem** a isenção de R$ 20 mil, DARF 6015 | P&R 2026, perguntas 707 e 730 (via Leão, regra geral de ETF); aplicação específica aos ETFs de cripto: brapi.dev, 01/2026 (secundária) |
| MP 1.303/2025 (alíquota única de 17,5% para cripto) | caducou em out/2025; a regra de R$ 35 mil continua em 2026 | secundárias (contadoracripto, boletimbitcoin); a continuidade da regra é confirmada pela P&R 2026, pergunta 653 |

**10. Formas de deter BTC no Brasil**
| Forma | Custo | IR | Risco operacional | Fonte e data |
|---|---|---|---|---|
| BTC direto em corretora (SPSAV) | spread/corretagem da corretora (**não confirmado** para a corretora do dono) | isenção até R$ 35 mil de vendas/mês | quebra ou fraude da corretora (mitigado pela segregação patrimonial da Res. BCB 520) | ver itens 8 e 9 |
| BTC em autocustódia (carteira própria) | taxa de rede ao sacar (hoje ~1 sat/vB) | regra do exterior (15% anual) | perda da chave = perda total; herança | Res. BCB 521; P&R 653 |
| **BITH11** (Hashdex, índice Nasdaq Bitcoin Reference Price) | "Taxa Máxima Global" de **0,7% a.a.** | 15% sem isenção | administrador e custodiante: Banco Genial | Hashdex, página oficial, PL de R$ 993.058.808,50 em 22/12/2026: https://www.hashdex.com/pt-BR/products/bith11 |
| **QBTC11** (QR Capital, CME CF Bitcoin Reference Rate) | 0,70% a.a. (agregadores; **não confirmado** na gestora, porque a página não carregou) | 15% sem isenção | — | B3 Bora Investir: volume médio de 6 meses de R$ 3.547.006/dia, 1.927 negócios/dia: https://borainvestir.b3.com.br/comparador-de-etfs/QBTC11/BITH11/ |
| IBIT39 (BDR do IBIT) | 0,25% a.a. (taxa do IBIT, iShares) | regra de BDR (15%, sem isenção): **a conferir** com o Leão | dólar + custódia Coinbase | liquidez de R$ 3,76 mi/dia (Status Invest, sem data: **não confirmado**) |
| HASH11 (Hashdex, cesta cripto) | 1,30% total (agregador) | — | **fora da política**: não é só Bitcoin | brapi.dev / agregadores, 2026 |
- Rentabilidade em 12 meses na B3: QBTC11 −44,63%, BITH11 −45,40% (B3 Bora Investir, consultado em 26/12/2026, sem data final informada).
- Volume médio de 6 meses do BITH11: R$ 10.091.188/dia (B3 Bora Investir).
- Custo de taxa em 20 anos (cálculo do Bloco): 0,70% a.a. consome **~13%** do valor final (1 − 0,993²⁰); 0,25% a.a. consome ~5%. Num horizonte de 20 anos, sem venda, o BTC direto numa corretora autorizada é o mais barato e tem a melhor regra de IR (isenção até R$ 35 mil/mês). O ETF da B3 é o mais simples (fica na custódia da B3 junto com o resto e o informe de IR vem pronto) e não tem risco de corretora cripto.

**11. Risco quântico**
- BIP-360 (P2MR, "Pay-to-Merkle-Root") está como **Draft** no repositório oficial de BIPs (número atribuído em 18/12/2024, versão 0.13.0). Protege só contra ataques de "longa exposição"; a proteção contra ataque na mempool exigiria assinaturas pós-quânticas, ainda sem proposta. Fonte: https://raw.githubusercontent.com/bitcoin/bips/master/bip-0360.mediawiki, lido em 26/12/2026. Existe também um arquivo BIP-361 no repositório (conteúdo não lido).
- Queda de 01 a 05/12/2026 atribuída a manchetes de criptografia pós-quântica: **não confirmado** como causa. Os fechamentos do Yahoo mostram o fundo de US$ 43.018 em 05/12. Ninguém quebrou chave alguma; o número de qubits "necessários" e o valor de BTC com chave exposta (US$ 470–500 bi, Galaxy/Glassnode) são de fontes secundárias: **não confirmado**.
- Para o dono: BTC comprado em corretora não tem a chave exposta na rede até ser movido. O risco relevante é o sistêmico (perda de confiança), não o roubo da posição dele.

## Nossos ativos x pares

### 26/12/2026
- **Posição do dono:** 0,0002158 BTC; investido R$ 97,03; preço médio R$ 449.629,29; preço-base do Comitê R$ 282.252,09 (25/12/2026); saldo R$ 60,91 (**−37,2%**); 1,0% do patrimônio de R$ 5.833,16. Fonte: `carteira_dados.json` (resumo e ativos), 26/12/2026.
- Compras: 0,00016939 BTC por R$ 77,23 em 02/10/2026 e 0,00004641 BTC por R$ 19,80 em 21/10/2026 (`premissas.json` → `movimentos`, lançamentos do dono no Investidor10). As duas foram perto do topo local em reais: o BTCBRL estava em R$ 443.153,80 em 01/10/2026 (máxima da série do `historico.json`, que começa em 25/09/2026) e em R$ 421.773,69 em 21/10/2026. Mínima da série: R$ 254.306,55 em 16/12/2026; último: R$ 265.928,55 em 23/12/2026.
- Para chegar à meta (sobre o patrimônio de hoje, sem o aporte): 3% = R$ 175,00 → faltam ~R$ 114,08; o mínimo de 2% = R$ 116,66 → faltam ~R$ 55,75. O motor calcula sobre o patrimônio pós-aporte: este número é só referência.
- **Corretora/custódia onde está o BTC do dono: não confirmado.** A base só registra "lançamento do dono no Investidor10". É o principal ponto de risco operacional a fechar (é SPSAV autorizada ou em transição no BCB? É no Brasil ou no exterior? Isso muda a regra de IR).
- **Pares (outros jeitos de ter a mesma exposição):** BITH11 e QBTC11 seguem o BTC à vista, menos a taxa de 0,7% a.a.; o IBIT nos EUA custa 0,25% a.a. Não há "par melhor" em fundamento: é o mesmo ativo. A diferença está em custo, IR e custódia (tabela do item 10).
- **Comparação com outras reservas de valor da carteira:** o ouro (GOLD11, 12% do bloco Internacional) teve correlação baixa com o BTC (0,09 em 2025; 0,23 em 2026). Os dois não se substituem.

## Fora da carteira que vale ficar de olho

### 26/12/2026 (nunca entra sozinho no plano; quem decide é o dono)
- **BITH11** (Hashdex): é o instrumento da B3 mais líquido e 100% BTC, com PL de R$ 993 mi em 22/12/2026, taxa de 0,7% a.a. e custódia no Banco Genial (página oficial da Hashdex). Alternativa ao BTC direto **se** a corretora atual do dono não estiver no processo de autorização do BCB ou se o dono preferir tudo na custódia da B3.
- **QBTC11** (QR): mesma função; volume menor (R$ 3,5 mi/dia contra R$ 10,1 mi do BITH11, B3 Bora Investir). Taxa: não confirmado na gestora.
- **IBIT39** (BDR do IBIT): a taxa mais barata (0,25%); regra de IR de BDR e liquidez a conferir.
- HASH11, ETHE11, QETH11 e similares: **fora da política** (não são só Bitcoin). Só contexto.

## Gatilhos e indicadores a monitorar

### 26/12/2026
**Da política (mecânicos, valem sempre):**
- Classe < 2% → prioridade de aporte (hoje: **1,0%**).
- Classe entre 2% e 3% → recebe aporte até a meta.
- Classe ≥ 3% → para o aporte; > 4% → aporte zero, **sem vender** para rebalancear.

**"O bicho pegou" (únicos motivos para Quarentena ou reavaliação da tese; queda de preço não é):**
- falha de consenso ou bug crítico no protocolo com perda de fundos, ou inflação acima de 21 milhões;
- quebra criptográfica demonstrada de chave ECDSA/Schnorr (computador quântico relevante), sem migração pronta;
- proibição de compra ou custódia de BTC por pessoa física no Brasil;
- fraude ou insolvência **da corretora do dono**: troca de instrumento (ir para ETF da B3), não quebra da tese.

**Indicadores (frequência sugerida e fonte):**
| Indicador | Hoje (26/12/2026) | Sinal de alerta | Fonte |
|---|---|---|---|
| Fluxo dos ETFs dos EUA | 2026: −US$ 6,64 bi até 11/12; 10 pregões até 22/12: −US$ 1,17 bi | saídas semanais > US$ 2 bi por várias semanas seguidas | SoSoValue / Farside / Bitbo (semanal) |
| Strategy (8-K semanal) | 855.000 BTC, custo médio US$ 75.340, reserva de US$ 3,66 bi | **qualquer venda de BTC**; reserva em dólar < 12 meses de dividendos | sec.gov, CIK 1050446 |
| Hashrate e dificuldade | 846,6 EH/s (−32% do pico); ajustes negativos | queda > 40% do pico ou 3+ ajustes negativos seguidos | mempool.space |
| Taxas e uso da rede | 1 sat/vB | (longo prazo) orçamento de segurança depois do halving de 2028 | mempool.space |
| Profundidade da queda | −65,5% (fechamento) no fundo de 05/12/2026 | quedas de ciclos anteriores: −76,6% e −83,4% | Yahoo / CoinGecko |
| Halving | bloco 1.050.000 (~abr–mai/2028) | — | mempool.space |
| Regulação no Brasil | Res. BCB 519/520/521 em vigor | lista de SPSAVs: corretora do dono fora dela; decreto de IOF sobre cripto | BCB; Diário Oficial |
| IR | regra de R$ 35 mil/mês | nova MP ou lei de alíquota única para cripto | Receita; Planalto |
| EUA | CLARITY parado; Reserva sem compras | aprovação do CLARITY; compra efetiva pela Reserva | congress.gov; whitehouse.gov |
| Quântico | BIP-360 em Draft | BIP pós-quântico ativado (positivo) ou demonstração de quebra (alerta máximo) | github.com/bitcoin/bips |

## Diário (data · o que mudou · fonte)
- 26/12/2026 · Primeiro estudo completo: oferta e halving (mempool, CoinGecko), ciclos e volatilidade (Yahoo), ETFs dos EUA (SoSoValue via The Block, iShares, Bitbo), Strategy (8-K de 21/12/2026), rede e mineradores (mempool), regulação nos EUA (Casa Branca, SEC) e no Brasil (Res. BCB 519/520/521 lidas no BCB), IR (P&R 2026 via Leão), formas de deter (Hashdex, B3), risco quântico (repositório de BIPs). Achados: (1) primeiro ciclo em que o fundo ficou abaixo do preço do halving anterior; (2) 5 anos com retorno de −0,8% a.a. em US$; (3) correlação de 0,47 com o S&P 500 em 2026, então o BTC não é "descorrelacionado" (corrigir o texto do `info` na base é decisão do CEO); (4) 2026 foi o primeiro ano de saída líquida dos ETFs; (5) hashrate −32% do pico. Recomendação: **CHEGOU A HORA DE COMPRAR BTC** até a meta de 3%, em duas parcelas, com teto de 3. Pendências: corretora do dono, lista de SPSAVs, taxa do QBTC11 na gestora, IOF, saldo em corretoras.

- 26/12/2026 (CEO, informado pelo dono): o BTC do dono fica no **BTG**. Pendencia n. 1 respondida em parte; falta confirmar se o BTG (ou a plataforma de cripto do grupo) consta como autorizado ou em transicao no processo do BCB das Resolucoes 519-521 (lista oficial nao confirmada no estudo de 26/12, cota de busca esgotada).


- 26/12/2026 (2a passada) · **BTG x BCB:** o BCB publica duas listas (nota de 09/11/2026 https://www.bcb.gov.br/detalhenoticia/21311/nota; notícia de 14/12/2026 https://www.bcb.gov.br/detalhenoticia/21358/noticia): (a) SPSAV que pediram autorização (Res. 519 e art. 88 da 520; prazo para pedir foi até 30/10/2026) e (b) instituições já autorizadas pelo BCB que comunicaram atuar com ativos virtuais (arts. 21 e 22 da Res. 520, IN BCB 701/2026). **BTG Pactual está na lista (b), modalidade custódia e intermediação**, segundo Portal do Bitcoin (06/11/2026) e Zayra (14/12/2026), duas leituras secundárias independentes da página do BCB. A tabela do BCB é JavaScript e não consegui ler as linhas: razão social/CNPJ exatos, custódia Brasil x exterior e spread do BTG seguem **não confirmados**. Lista (b) tinha 24 (Portal, 06/11) ou 25 (Zayra e Letsmoney, 14/12) instituições; 120 pedidos de SPSAV, 118 em exame em 14/12. Gatilho de custódia (AGUARDAR se a corretora não estiver autorizada) fica praticamente resolvido a favor de manter; falta conferir o nome no link do BCB.
  **Taxas nas gestoras:** QBTC11 = 0,7% a.a. (https://qrasset.com.br/qbtc11/, cota 23/12/2026 R$ 16,90, PL R$ 419,65 mi, administrador Vórtx, escrituração R$ 2.000/mês + por cotista); os 0,75% de agregadores estão desatualizados. BITH11 = 0,7% a.a. 'Taxa Máxima Global' (https://www.hashdex.com/pt-BR/products/bith11, PL R$ 995.704.976,52 em 22/12/2026; BTG Pactual Digital aparece como plataforma de compra). Os dois custam igual.
  **Outras:** IOF cripto: fonte secundária (Vault Capital) diz que a minuta de 3,5% não foi publicada até 09/11/2026; não conferi no Diário Oficial (segue não confirmado em fonte primária). Res. BCB 589 (desde 06/11/2026 bancos não podem viabilizar operação com prestadora cripto não autorizada) e Res. BCB 561 (01/10/2026, eFX sem ativo virtual): só secundárias. IBIT39: taxa 0,25% (iShares); IR de BDR segue a conferir com o Leão.
  **Aprendizado de método:** a página do BCB de listas é JS; a ferramenta de rede (network) não capturou a API. Para a próxima vez: pedir ao dono/CEO para abrir o link e buscar 'BTG', ou achar o endpoint da API do BCB (não achei nos chunks do site). Não repetir a tentativa de raspar a tabela por scrape comum.

- 26/12/2026 (Comitê do dia 25, Fase 1a) · Revisão completa de BTC (parecer `pareceres/especialistas/bitcoin_2026-12-26_comite.md`). Preço atualizado: US$ 49.320 / R$ 278.624 (CoinGecko), R$ 282.216 (Binance), Yahoo fecha 25/12 em US$ 49.856; preço-base da base (R$ 282.252,09) confere com o Binance, sem erro. Posição do dono conferida: 0,0002158 BTC × R$ 282.252,09 = R$ 60,91; compras somam R$ 97,03. Hashrate 847,9 EH/s; próximo ajuste de dificuldade −6,89% no bloco 981.792 (~27/12). Recomendação mantida: **COMPRAR até 3% (teto 3, máx. 4), duas parcelas**. Não reconfirmei hoje ETFs/Strategy/regulação (valem os dados da manhã). Pendências: CNPJ do BTG na tabela do BCB, spread do BTG, 8-K da Strategy de ~28/12, IOF. Fontes: CoinGecko, Binance, Yahoo, mempool.space (26/12/2026).

- 26/12/2026 (página completa do BTC, pedido do CEO) · Gravei `analises/BTC.json` (ficha, conversa, ciclos, fontes, não confirmado). Dados novos com fonte: altura 981.777 (mempool.space); oferta pela regra 20.130.556,25 BTC (cálculo: 210.000×93,75 + 141.778×3,125) contra 20.124.390,6 da CoinGecko (diferença ~6.166, causa não confirmada); faltam 68.223 blocos para o halving 1.050.000; hashrate 869,6 EH/s e ajuste estimado −5,98% (mempool.space); valor de mercado US$ 992,9 bi a US$ 49.337 (CoinGecko). **Maior queda histórica: −93,2%, de US$ 33,80 (11/06/2011) a US$ 2,30 (22/11/2011)**, preço médio diário do Blockchain.com (https://api.blockchain.info/charts/market-price?timespan=all); depois −84,9% (05/12/2013 → 15/01/2015) e −83,2% (2017–18). Halving 1 (28/11/2012, bloco 210.000): preço médio diário US$ 12,50 (Yahoo não cobre 2012); conferência dos outros halvings: Blockchain.com US$ 663,00 / 8.754,46 / 63.823,55 contra fechamentos Yahoo 650,96 / 8.602 / 64.994. Pendências inalteradas: tabela do BCB (BTG), spread, IOF. Método: a API do Blockchain.com serve a série completa de preço desde 2010; a série lida terminava em 09/12/2026 (atraso da fonte).

- 28/12/2026 (ataque dos EUA a Cuba, parecer `pareceres/especialistas/guerra_cuba_bitcoin_2026-12-28.md`) · Velas de 1h do Yahoo (BRT): a queda de ~3,6% (máx. US$ 50.302 dom 14h → US$ 48.348 seg 03h) veio **antes** do ataque (04h BRT), acelerando às 20h de domingo (abertura dos futuros dos EUA, chips/China); o ataque deu tranco de −1,4% (mín. 47.683) desfeito até 06h47 (48.329). Volume 26-27/12 ~US$ 16 bi contra média de US$ 31,6 bi em nov (Yahoo): liquidez de feriado amplifica. Correlação BTC × S&P de 28/09 a 28/12/2026 = 0,50; × ouro 0,19. Choques militares 2020-2025: dia de −5% a +5%, +30 dias acima da véspera em 7 de 8 (Yahoo; amostra pequena). Lição de método: **sempre olhar a vela de 1h antes de atribuir a queda do dia ao evento**.
- 28/12/2026 · Peso do BTC: 0,00056606 BTC (com a compra de 26/12 a R$ 282.675,73), patrimônio R$ 5.673,10 (`carteira_dados.json`); a R$ 276.236 (Mercado Bitcoin) = 2,76%. Piso de 2% em ~R$ 198.800 (−28%); teto de 4% em ~R$ 405.800 (+47%); meta de 3% em ~R$ 301.200. Recomendação: AGUARDAR compra extra, aporte normal até 3%; teto 3 mantido.
- **Errata 28/12/2026 (ata do 06, item 1):** o gatilho 6 do parecer de hoje ("Brent fev/27 acima de US$ 100 com bloqueio naval anunciado") passa para o **Brent ICE mar/27 (BZH27)**; gatilho único da casa = mar/27 acima de US$ 100 por 5 pregões, referência US$ 88,38 em 28/12 (quadro do Rigel). O fev/27 para de negociar em 30/12/2026; o mar/27 em 29/01/2027; depois abr/27 (BZJ27, até 26/02/2027) [P ICE, ice.com/products/219/Brent-Crude-Futures/expiry, 28/12/2026]. Parecer original não reescrito; teto 3 e AGUARDAR sem mudança.
