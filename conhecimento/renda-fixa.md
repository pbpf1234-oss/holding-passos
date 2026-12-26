# Conhecimento — Especialista de Tesouro e Renda Fixa (Cupom)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
Tesouro IPCA+ 2032 (carteira) e o bloco de renda fixa (Tesouro, CDB/LCI/LCA/debentures AAA com FGC)

## Mapa do setor (ciclo, motores, pares globais)
_Primeiro estudo: 26/12/2026. Fonte primária principal: base oficial do Tesouro Direto no Tesouro Transparente (`PrecoTaxaTesouroDireto.csv`, https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv), baixada em 26/12/2026; última data-base disponível: **23/12/2026** (taxa de compra da manhã). "Cálculo do Cupom" = conta minha com número oficial, não é dado publicado._

### Onde estamos no ciclo de juros (dez/2026)
- **Selic meta: 13,75% a.a.**, mantida por unanimidade em 08–09/12/2026 (283ª reunião), segunda manutenção seguida. Fonte: ata do Copom, https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf (publicada em 15/12/2026). A série SGS 432 projeta 13,75% até 27/01/2027 (próxima reunião, 26–27/01/2027). https://api.bcb.gov.br/dados/serie/bcdata.sgs.432/dados?formato=json
- **Trajetória do ciclo (SGS 432, conferida em 26/12/2026):** alta de 10,50% (mai/2024) até **15,00% (19/06/2025)**; 15% até 18/03/2026; cinco cortes de 0,25 pp: 14,75% (19/03/2026), 14,50% (30/04), 14,25% (18/06), 14,00% (06/08), **13,75% (17/09/2026)**; pausa em novembro e dezembro.
- **CDI: 13,65% a.a.** (SGS 4389, 23/12/2026).
- **Inflação:** IPCA de novembro +0,36%; **12 meses 4,82%** (SGS 433 e 13522; ago 4,22% → set 4,58% → out 4,63% → nov 4,82%: subindo). **IPCA-15 de dezembro +0,67%** (SGS 7478, divulgado 23/12/2026); a imprensa dá 5,08% no ano de 2026 (InfoMoney/CNN, 23/12/2026; número da imprensa, não conferido no IBGE). IPCA cheio de dezembro: 12/01/2027 segundo a imprensa (data **não confirmada** no calendário do IBGE).
- **Projeções do Copom (ata 283, cenário de referência):** IPCA 2026 **5,5%**, 2027 **5,1%**, 2º tri 2028 (horizonte relevante) **3,6%** (subiu; meta 3,0%). Câmbio de partida R$ 5,70. Balanço de riscos "com assimetria altista".
- **Frases da ata que importam para a renda fixa (literais):**
  - "em um ambiente de expectativas desancoradas, como é o caso do atual, exige-se uma restrição monetária maior e por mais tempo do que outrora seria apropriado" (parágrafo 9).
  - "o esmorecimento no esforço de reformas estruturais e disciplina fiscal, o aumento de crédito direcionado e as incertezas sobre a estabilização da dívida pública têm o potencial de elevar a taxa de juros neutra" (parágrafo 7).
  - Quatro choques de oferta citados: petróleo (Oriente Médio), El Niño, **fim da escala 6x1** (custo do trabalho) e **depreciação do câmbio "em função de incertezas relacionadas à política doméstica"** (parágrafo 10).
  - Sem orientação futura: "O Comitê seguirá acompanhando a evolução do cenário, para manter a restrição adequada" (parágrafo 18).
- **Focus (base Olinda/BCB, data 18/12/2026, mediana, base de cálculo 30 dias):** IPCA 2026 5,20%; 2027 **5,38%**; 2028 4,07%; 2029 4,00%; 2030 3,95%. Selic fim de 2027 **12,75%** (era 13,00% até 17/12); 2028 11,00%; 2029 10,50%; 2030 e 2031 10,00%. Por reunião: 13,75% até a R4/2027 (junho), primeiro corte esperado na R5/2027; IPCA 12 meses à frente (suavizado) 5,52%. https://olinda.bcb.gov.br/olinda/servico/Expectativas/versao/v1/odata/ (consulta 26/12/2026).
- **Juro real:** ex-ante (Selic 13,75% ÷ IPCA 12m Focus 5,52%) = **7,80%**; ex-post (÷ IPCA 12m 4,82%) = 8,52%. Cálculo do Cupom. Pelo Focus, o juro real do CDI cai de cerca de 7,6% em 2027 para cerca de 6% em 2030–2031 (cálculo do Cupom com as medianas de 18/12; aproximado).
- **Leitura:** pico da Selic ficou para trás (15% em 2025), mas o ciclo de cortes **parou** em 13,75% porque a inflação e as expectativas voltaram a subir e o câmbio se depreciou depois da eleição. O BC diz que vai segurar "por mais tempo". O mercado (Focus) espera cortes só a partir do 2º semestre de 2027. Para a política da casa: **Selic alta + juro real longo acima de 7% = travar taxa real longa (IPCA+)**.

### O choque eleitoral de outubro/2026 (o fato do ano para a renda fixa)
- **1º turno (04/10/2026):** taxas desabaram no dia 05/10 (IPCA+ 2035 de 7,55% em 02/10 para **6,86%**; Prefixado 2032 de 14,15% para 12,95%) com Flávio Bolsonaro à frente (base oficial do Tesouro; manchete "taxas despencam mais de 1 pp", Tribuna do Sertão, 05/10/2026).
- **2º turno (25/10/2026):** Lula reeleito com 51,79% contra 48,21% (TSE, via imprensa). Pregão de 26/10/2026 (Times Brasil, Guilherme Carter, 27/10/2026, https://timesbrasil.com.br/colunas/guilherme-carter/the-day-after-a-reacao-da-bolsa-do-cambio-dos-juros-e-do-credito-a-reeleicao-de-lula/): Ibovespa −13,88% (circuit breaker); dólar +8,21% (R$ 4,99 → R$ 5,40); CDS 5 anos 120,2 → 151,7 pb; DI jan/29 12,64% → 15,22%; **Tesouro cancelou os leilões da semana e fez recompras extraordinárias** (NTN-F ~R$ 7,1 bi e 1,76 milhão de NTN-B). Base oficial: Prefixado 2032 **15,78%** (máxima da série) e IPCA+ 2045 **7,66%** (máxima de 10 anos) em 26/10; IPCA+ 2035 8,02% em 26/10 e 03/11.
- **Depois:** a curva devolveu boa parte em novembro e dezembro. BB Investimentos (panorama de renda fixa de dez/2026, https://acionista.com.br/wp-content/uploads/2026/12/RFdez26.pdf): "a curva nominal devolveu parte relevante da forte abertura observada em outubro", enquanto "os juros reais recuaram em menor magnitude ... ainda agregando prêmios de risco elevados no longo prazo, diante das incertezas fiscais".
- **Fiscal pós-eleição:** pacote fiscal aprovado (PEC promulgada em 11/12; Orçamento/LDO 2027 aprovados em 17/12, superávit projetado de R$ 108,5 bi contra meta de R$ 73,2 bi = 0,5% do PIB; Money Times, https://moneytimes.com.br/analise-o-pacote-fiscal-passou-mas-o-orcamento-expos-seus-limites). A IFI estima melhora de R$ 21,7 bi no primário de 2027, mas **dívida subindo até 109,7% do PIB em 2037** (Times Brasil citando a IFI; não li o RAF original: https://www12.senado.leg.br/ifi/pdf/raf119_dez2026.pdf/). Dívida bruta do governo geral: **83,28% do PIB em out/2026** (BCB SGS 13762; era 81,97% em jul/2026). Dívida líquida 69,34% (SGS 4513).
- **Lição:** em 3 semanas a taxa real do 2035 foi de 6,86% para 8,02% (116 pb). O prêmio no título longo é, em grande parte, **prêmio de risco fiscal/político**, e ele oscila com notícia. Por isso a casa compra todo mês (média de preço) e não tenta adivinhar o pico.

### Curva do Tesouro hoje (base oficial, data-base 23/12/2026, taxa de compra)
| Título | Venc. | Taxa | PU compra | Duration mod. (cálculo do Cupom) | +100 pb / −100 pb no preço |
|---|---|---|---|---|---|
| Tesouro IPCA+ 2029 | 15/05/2029 | IPCA + 6,92% | R$ 4.104,60 | 2,2 | −2,2% / +2,3% |
| **Tesouro IPCA+ 2032 (carteira)** | 15/08/2032 | IPCA + **7,39%** | R$ 3.223,08 | 5,3 | −5,1% / +5,4% |
| **Tesouro IPCA+ 2035** | 15/05/2035 | IPCA + **7,37%** | R$ 2.658,60 | 7,8 | −7,5% / +8,2% |
| Tesouro IPCA+ 2040 | 15/08/2040 | IPCA + 7,22% | R$ 1.867,41 | — | — |
| **Tesouro IPCA+ 2045** | 15/05/2045 | IPCA + **7,16%** | R$ 1.358,54 | 17,2 | −15,7% / +18,8% |
| Tesouro IPCA+ 2050 | 15/08/2050 | IPCA + 7,16% | R$ 947,01 | 22,1 | −19,7% / +24,8% |
| Renda+ Aposentadoria Extra 2049 | 15/12/2049 | IPCA + 7,24% | R$ 2.107,00 | — | — |
| Educa+ 2035–2037 | dez | IPCA + 7,36% a 7,37% | — | — | — |
| Prefixado 2029 | 01/01/2029 | 13,47% | R$ 777,06 | — | — |
| Prefixado 2031 | 01/01/2031 | 13,69% | R$ 599,78 | — | — |
| **Prefixado 2032** | 01/01/2032 | **13,79%** | R$ 525,25 | — | — |
| Prefixado c/ juros 2035 / 2037 | 01/01 | 13,91% / 13,91% | — | — | — |
| Tesouro Selic 2029 | 01/03/2029 | Selic + 0,06% | R$ 20.569,72 | — | — |
- A base oficial traz taxa para todos os títulos acima; **quais estão abertos para compra no site do Tesouro Direto hoje: não confirmado** (a série do IPCA+ 2032 começa em 02/02/2026 na base oficial; a do Prefixado 2032 em 03/02/2025).
- **Formato da curva real: "corcunda".** O topo está em 2032–2035 (7,37%–7,39%); o curto (2029, 6,92%) e o muito longo (2045/2050, 7,16%) pagam menos. Um ano antes (23/12/2025) a curva era **invertida**: 2029 7,96%, 2035 7,39%, 2045 7,13%.
- **Inflação implícita** (a inflação que empata o prefixado com o IPCA+ do mesmo prazo; cálculo do Cupom): 2029 **6,13%**; 2032 **5,96%**; 2035 ~6,09% (prefixado com juros contra IPCA+ principal, aproximado). Focus espera 4,0%–4,1% de 2028 a 2030 e o Copom 3,6% no horizonte: **o prefixado embute ~1,5–2,0 pp de prêmio de risco de inflação**.
- **Curva nominal x Selic:** Prefixado 2032 a 13,79% contra Selic 13,75% = +0,04 pp; prefixado com juros 2035/2037 a 13,91% = +0,16 pp. **A curva prefixada não está mais "aberta"** (estava +1,6 pp em 26/10). Pelo BB-BI, a curva DI de nov/26 era quase plana entre 13,5% e 14,1%.

### Trajetória de 2026 (fim de mês, taxa de compra, base oficial)
| Data | IPCA+ 2032 | IPCA+ 2035 | IPCA+ 2045 | Pré 2032 | Implícita 2032 |
|---|---|---|---|---|---|
| 30/12/2025 | — | 7,24 | 7,00 | 13,73 | — |
| 27/02/2026 | 7,39 | 7,20 | 6,81 | 13,30 | 5,50 |
| 30/06/2026 | 8,30 | 8,01 | 7,45 | 14,42 | 5,65 |
| 31/07/2026 | 8,28 | 8,15 | 7,51 | 14,63 | 5,86 |
| 30/09/2026 | 7,53 | 7,43 | 6,95 | 14,02 | 6,04 |
| 30/10/2026 | 7,89 | 7,88 | 7,32 | 15,38 | 6,94 |
| 30/11/2026 | 7,44 | 7,44 | 7,18 | 14,09 | 6,19 |
| 23/12/2026 | 7,39 | 7,37 | 7,16 | 13,79 | 5,96 |
- Máximas do ano: IPCA+ 2032 **8,56% (22/06/2026)**, depois do Focus piorar e do corte do Copom de 17/06 (Investidor10/Money Times, junho/2026); IPCA+ 2035 **8,22% (30/07/2026)**; IPCA+ 2045 7,66% (26/10/2026).
- **Onde está o IPCA+ 2035 na história (percentil da taxa de 23/12, base oficial):** 10 anos: 86º percentil (média 5,57%, mínima 2,89% em 04/11/2019); 5 anos: 72º (média 6,54%); 24 meses: 30º (média 7,50%); 12 meses: **17º** (média 7,60%). IPCA+ 2045: 90º percentil em 10 anos, 49º em 12 meses. **Leitura: a taxa é historicamente excelente, mas está abaixo da média de 2026.** Quem comprou em julho ou no fim de outubro pegou 8%+.

### Desempenho dos índices em 2026 (até 30/11, BB-BI com Bloomberg/ANBIMA)
- CDI 12,8% no ano · IMA-B 5 14,1% · **IMA-B 5+ 10,9%** · IRF-M 1+ 11,3% · IDA-IPCA Infraestrutura 4,6%. Em novembro: IMA-B 5+ +3,9%, IRF-M 1+ +4,6%.
- **Lição:** o título longo de inflação **perdeu do CDI em 2026** na marcação a mercado (10,9% x 12,8%), mesmo pagando 7%+ real. Isso não importa para quem leva ao vencimento, mas explica por que o dono pode ver o IPCA+ "rendendo menos que a poupança do banco" por meses. A política já diz: marcação a mercado negativa não é motivo de venda.

### Crédito bancário, FGC e isentos
- **FGC:** garantia de **R$ 250 mil por CPF por instituição** e teto global de **R$ 1 milhão a cada 4 anos**, sem mudança. As regras novas do CMN (aprovadas em ago/2025, em vigor desde 01/06/2026, endurecidas em 23/04/2026) atingem os bancos: contribuição adicional quando a captação garantida passa de 60% da referência (antes 75%), e banco que capta muito com FGC e tem ativo ruim precisa aplicar parte em título público. Efeito esperado: menos CDB "gordo" de banco pequeno. Fontes: Agência Brasil (abr/2026) https://agenciabrasil.ebc.com.br/economia/noticia/2026-04/cmn-endurece-regras-para-bancos-captarem-recursos-com-garantia-do-fgc ; Nord (resumo) https://www.nordinvestimentos.com.br/blog/amp/novas-regras-fgc-2026-cdbs/ .
- **Lei 15.588, de 15/12/2026 (publicada no DOU de 16/12/2026):** LCI, LCA, CRI, CRA e LIG **emitidos a partir de 01/01/2027** pagam **5% de IR na fonte** (pessoa física). **Emitidos e integralizados até 31/12/2026 seguem isentos até o vencimento, inclusive no mercado secundário** (a isenção acompanha o título). A lei não trata da renovação automática e não fixa prazo de regulamentação. Fontes: https://legis.senado.leg.br/norma/44661902/publicacao/44668630 (registro da norma); https://capitalaberto.com.br/regulacao/2026/12/ir-sobre-lci-e-lca-em-2027-depende-de-publicacao-da-lei ; https://www.letsmoney.com.br/noticias/lei-15588-ir-lci-lca-cide-digital-csll-bancos/ . **Debêntures incentivadas: ficaram fora da tributação** segundo a Capital Aberto (texto do PL 6.155/2026); não li o texto final da lei: **não confirmado no texto da lei**. A Let's Money cita 5% também sobre FII/Fiagro: assunto do tributário (Leão), **não confirmado por mim**.
- **IR do Tesouro e do CDB:** tabela regressiva 22,5% (até 180 dias) / 20% / 17,5% / **15% (acima de 720 dias)**, segundo a B3 (página de IR 2026) e bancos; nenhuma fonte de 2026 indica a alíquota única de 17,5% que a MP 1.303/2025 propunha. https://www.b3.com.br/pt_br/noticias/como-declarar-investimentos-do-tesouro-direto-no-imposto-de-renda-2026.htm
- **Taxa de custódia da B3 no Tesouro Direto:** 0,20% a.a. sobre o valor (Tesouro Selic isento até R$ 10 mil); **Renda+ e Educa+: 0,00% levados ao vencimento** e 0,10% só sobre o que passar de 6 (Renda+) ou 4 (Educa+) salários mínimos no resgate/recebimento; cobrada na venda, no vencimento ou no cupom. https://b3.com.br/pt_br/produtos-e-servicos/tarifas/tarifas-de-tesouro-direto/ (consulta 26/12/2026; data de vigência da tabela não aparece na página).
- **Ofertas de CDB IPCA+ vistas (mercado primário de distribuidoras; o secundário do BTG/AUVP exige login: não confirmado):** Agibank IPCA + 7,75% até dez/2029 e Pine IPCA + 7,40% até dez/2030 (Genial, carteira de dez/2026, relatório de 04/12/2026); Banco XP IPCA + 7,40% até dez/2031 (XP via SpaceMoney, 11/12/2026). Referência do Tesouro na mesma data: IPCA+ 2029 a 7,32% (04/12); IPCA+ com juros 2030 a 7,42% (04/12); IPCA+ 2032 a 7,53% (11/12). **Nenhuma dessas ofertas paga o prêmio que a política exige sobre o Tesouro de mesmo prazo.**
- **Debêntures incentivadas:** spread do IDA-IPCA Infraestrutura no **maior nível desde dez/2023** em novembro, perto de +110 pb sobre a NTN-B (leitura do gráfico do BB-BI; número exato **não confirmado**), puxado por resgates de fundos de infraestrutura (−R$ 11,8 bi em nov/2026, pior mês do ano). Em 2025 chegaram a negociar **abaixo** da NTN-B (spread negativo). **Não têm FGC: fora da política da casa** (RF só Tesouro ou bancário AAA com FGC).

### Pares globais
- **EUA, TIPS 10 anos (juro real): 2,86% em 22/12/2026** (FRED DFII10, https://fred.stlouisfed.org/series/DFII10). O IPCA+ 2035 a 7,37% paga **cerca de 4,5 pp de juro real a mais** que o Tesouro americano equivalente. Esse diferencial é o preço do risco Brasil (fiscal, inflação, câmbio). Fed subindo juros (dez/2026, ver parecer da mesa 05) limita a queda das taxas brasileiras.
- Outros emergentes (México Udibono, Chile, Colômbia): **não confirmado** neste estudo.

## Nossos ativos x pares
### Tesouro IPCA+ 2032 (NTN-B Principal, vencimento 15/08/2032) — posição do dono
- **Compra:** 02/10/2026, 0,23 título a **R$ 3.100,24** = R$ 713,06 (lançamento do dono, `premissas.json` → `movimentos`). **Conferido na base oficial:** em 02/10/2026 a taxa de compra do IPCA+ 2032 era **IPCA + 7,60%** com PU de compra **R$ 3.100,24** (bate centavo a centavo).
- **Marcação a mercado (PU de venda de 23/12/2026, R$ 3.197,12):** 0,23 × 3.197,12 = **R$ 735,34**, ganho bruto de **R$ 22,28 (+3,12%)** em menos de 3 meses, antes de IR e custódia. Cálculo do Cupom. O `carteira_dados.json` de 25/12 mostra saldo de R$ 726,98 (valor defasado; diferença de R$ 8,36).
- **Hoje o mesmo título paga 7,39%:** o dono travou **21 pb acima** do mercado atual, e a compra saiu antes do tombo do 1º turno (o 2032 caiu para 6,91% no pregão seguinte, 05/10). **Mas, sendo honesto:** 7,60% fica **abaixo da média do próprio papel** (7,76% desde o lançamento, 223 pregões; mínima 6,65%, máxima 8,56%): em **69% dos dias** de 2026 o 2032 pagou mais que 7,60% (cálculo do Cupom na base oficial). Taxa excelente na régua de 10 anos, não o melhor ponto de 2026. Lição: comprar todo mês, sem tentar acertar o dia.
- **Peso na carteira:** R$ 726,98 = 12,5% do patrimônio de R$ 5.833,16 (base do app em 25/12/2026); meta da classe 15% (banda 10–20%).
- **Comparação com o que existe:** o 2035 paga 7,37% (2 pb menos, 2,7 anos mais longo); o 2045 7,16%; o CDB de banco médio de prazo parecido (XP 2031) 7,40% com risco de crédito e liquidez pior; LCA/LCI isenta de longo prazo em IPCA+: **sem oferta confirmada**. **Conclusão: o título do dono é o melhor ativo de renda fixa disponível para o prazo dele.** Vender agora geraria IR de 22,5% sobre o ganho (menos de 180 dias) e não há onde reaplicar melhor.

### Bloco de renda fixa (candidatos já cadastrados em `premissas.json`)
- **Tesouro IPCA+ 2035 (TD-IPCA2035):** 7,37% (23/12). Topo da curva real, empate técnico com o 2032 (2 pb), e a política manda "empate → o mais longo". Alonga a escada para 2035.
- **Tesouro IPCA+ 2045 (TD-IPCA2045):** 7,16%. Paga 21 pb menos que o 2035 com duration mais de 2 vezes maior (17,2 x 7,8): **não compensa hoje**.

## Fora da carteira que vale ficar de olho
_Dica, nunca entra sozinha no plano. Quem decide é o dono._
1. **Tesouro Renda+ Aposentadoria Extra 2049 (IPCA + 7,24%, 23/12/2026):** paga 8 pb **mais** que o IPCA+ 2045 e tem **custódia zero se levado ao vencimento** (0,20% a.a. a menos de custo que o IPCA+ comum; B3). É o título feito para aposentadoria: converte em 240 rendas mensais a partir de 2050. Contra: prazo muito longo (fluxos de 2050 a 2069), preço muito sensível ao juro, venda antes da conversão sai a mercado. Combina com a missão da casa (20+ anos), mas não está na escada da política (2032/2035/2045). **Leva ao dono como alternativa ao IPCA+ 2045 para a ponta longa.**
2. **Tesouro Prefixado 2032 (13,79%):** embute inflação implícita de 5,96% a.a. Se o IPCA médio até 2032 for 4,5%, o retorno real seria ~8,9% (contra 7,39% do IPCA+); empata se o IPCA médio for ~6,0%; perde se a inflação desancorar de vez (7% → ~6,35% real). O papel da renda fixa na casa é **proteger contra inflação**, e a curva **não está aberta** (pré longo só 0,04–0,16 pp acima da Selic). Fica de olho para quando o pré longo voltar a pagar ≥ Selic + 1 pp.
3. **LCI/LCA/CRI/CRA isentos emitidos até 31/12/2026, no secundário:** a isenção acompanha o título até o vencimento. A partir de 2027 o estoque isento vira mercadoria escassa: a tendência é a taxa desses papéis no secundário cair (preço subir). Para empatar com o Tesouro IPCA+ 2035 levado ao vencimento (IR de 15% no final e custódia de 0,20%), um isento IPCA+ do mesmo prazo precisa pagar **≈ IPCA + 5,95% a 6,15%** (cálculo do Cupom com IPCA de 4% a 5,4%); com +0,30 pp pelo risco do banco: **≥ IPCA + 6,3%–6,45%**. Ofertas de LCI/LCA longas em IPCA+: não confirmadas.
4. **Debêntures incentivadas AAA (infraestrutura):** spread no maior nível em 3 anos e isenção de IR mantida (Capital Aberto; texto da lei não conferido). **Sem FGC: fora da política.** Só registro.
5. **CDB IPCA+ de banco grande para 2032–2035:** só se pagar ≥ IPCA + 7,50% (empate com o Tesouro 2032/2035 já considerando que o CDB não tem custódia: ~7,18%–7,20%, + 0,30 pp). Nenhuma oferta vista bate isso hoje.

## Gatilhos e indicadores a monitorar
| Gatilho | Nível de hoje (23/12/2026) | O que muda |
|---|---|---|
| IPCA+ 2035 ≥ 8,0% | 7,37% | Faixa "prêmio excepcional": 100% do aporte de RF em IPCA+ longo e pode antecipar aportes até o máximo da banda (20%; RF hoje 12,5%). Em 2026 isso aconteceu em jun–jul e em 26/10–03/11. |
| IPCA+ 2035 e 2045 < 7,0% | 7,37% / 7,16% (folga do 2045: **só 16 pb**) | Cai para "prêmio bom" (≥ 6,5%): continua IPCA+ (2032/2035/2045), não pós. |
| IPCA+ longo < 6,5% | — | Neutro: dividir IPCA+ e Tesouro Selic. Mínima do ano: 2045 a 6,45% em 05/10/2026 (dia seguinte ao 1º turno). |
| IPCA+ longo < 5,5% | — | Tesouro Selic/CDI e esperar. |
| 2045 a ≤ 5 pb do 2035, ou 2045 ≥ 7,5% | diferença de 21 pb | Volta a preferir o 2045 (empate → o mais longo). |
| Pré longo ≥ Selic + 1 pp e implícita ≥ 6,5% | +0,04 a +0,16 pp; implícita 5,96% | Levar ao dono a opção do Prefixado longo (estratégia "Selic alta + curva aberta"). |
| Copom 26–27/01/2027 | 13,75%, sem orientação | Sinal de corte antecipado fecha a curva (ganho de marcação); tom mais duro ou alta abre a curva (melhor para comprar). |
| Focus Selic 2027 | 12,75% (18/12) | Revisões para baixo = curva fecha; para cima = abre. |
| IPCA dez/26 (12/01/2027, data não confirmada) e IPCA-15 de jan/27 | IPCA-15 dez +0,67% | Inflação acima do teto (4,5%) por mais tempo mantém Selic alta. |
| Câmbio | R$ 5,6779 (24/12, SGS 1) | O Copom cita câmbio como choque; dólar acima de R$ 6 = prêmio sobe. |
| Fiscal: dívida bruta, RAF da IFI, execução do Orçamento 2027 | DBGG 83,28% (out/26) | Piora fiscal = taxa real longa sobe (compra melhor; marcação pior). |
| Leilões do Tesouro / recompras | cancelados e recompras em 26/10 | Novo cancelamento = estresse. |
| Spread IDA-IPCA Infra | ~+110 pb (nov/26, leitura de gráfico) | Indicador de estresse do crédito privado; fora da política. |
| Regulamentação da Lei 15.588 (renovação automática de LCI/LCA) | sem prazo | Afeta isentos no secundário. |

## Diário (data · o que mudou · fonte)
- **26/12/2026 · Primeiro estudo (Cupom).** Base oficial do Tesouro (data-base 23/12/2026), ata do Copom 283, Focus de 18/12 (Olinda), SGS (432, 4389, 433, 13522, 7478, 1, 13762, 4513), FRED DFII10, BB-BI (panorama RF dez/26), Times Brasil (26/10), Lei 15.588/2026, B3 (custódia). Principais conclusões: (1) a compra do dono (IPCA+ 2032 a 7,60% em 02/10/2026) foi conferida na base oficial e está 21 pb acima do mercado de hoje, embora abaixo da média do papel em 2026 (7,76%); (2) curva real em "corcunda" com topo em 2032–2035; o 2035 (7,37%) é o vértice do mês; o 2045 não compensa; (3) taxa historicamente excelente (86º percentil em 10 anos), mas abaixo da média de 2026; (4) curva prefixada não está mais aberta; (5) LCI/LCA novas pagam 5% de IR a partir de 2027 e o estoque de 2026 fica isento.
- **26/12/2026 · Achados para o CEO corrigir na fonte (não editei nada):**
  1. `radar_renda_fixa_10h15.ps1` (linha 78 e 103) escolhe sempre o vértice de ~19 anos (2045) como "Prioridade", contrariando a regra da escada do `01_POLICY.md` ("preferir o vértice com maior taxa real; empate → o mais longo"). Em 07/12 o radar mandou priorizar o 2045 (7,28%) com o 2032 a 7,51%. Hoje a regra dá **2035**.
  2. O radar e a mesa 05 calculam o piso dos isentos como 0,85 × taxa do Tesouro. É aproximação: para prazos curtos exagera o piso (2029: 5,88% pela regra contra ~5,2%–5,4% de empate real) e para prazos longos subestima (2045: 6,09% contra ~6,15%–6,35%), porque o IR do título principal só é cobrado no vencimento sobre o ganho nominal e o Tesouro paga custódia de 0,20% a.a. Sugestão: calcular o empate pelo valor final líquido (conta no parecer de 26/12). Conferência pelo tributário (Leão/Fisco).
  3. Os mínimos do secundário da mesa 05 (CDB ≥ 7,79% etc.) usam o IPCA+ 2035 como referência para qualquer prazo de CDB. O certo é comparar com o Tesouro de **mesmo prazo** (um CDB 2029 tem de bater o IPCA+ 2029, que paga 6,92%, não o 2035).
  4. `premissas.json` → `politicaRF.ipcaLongoAtual` = 7,39 é a taxa do **2032** (vértice médio), não do "IPCA+ longo" da tabela da política. Hoje não muda a faixa (2035 7,37% e 2045 7,16% também estão ≥ 7,0%), mas pode mudar perto dos limites. Sugestão: usar a maior taxa entre 2035 e 2045.
  5. Saldo do IPCA+ 2032 no app (R$ 726,98) defasado: a mercado de 23/12 vale R$ 735,34.
- **Erro que cometi e corrigi (26/12/2026):** no rascunho escrevi que 7,60% estava "no topo de 22% das taxas do 2032"; ao conferir na base oficial, o certo é o contrário: em 69% dos pregões de 2026 o papel pagou mais que 7,60%. Corrigido antes de publicar.
- **Erros que evitei:** não usei a série SGS 432 como "Selic do dia" sem entender que ela projeta a meta até a próxima reunião (por isso aparecem datas de jan/2027); não tratei o 5,08% do IPCA-15 como dado do IBGE (é número de imprensa).
