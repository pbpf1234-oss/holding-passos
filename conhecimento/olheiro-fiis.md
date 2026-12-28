# Conhecimento — Olheiro de FIIs (o que o dono está deixando passar) (Bussola)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
segmentos e fundos que o dono NÃO tem: hospitais, educacional, hotéis, agências, Fiagro, desenvolvimento, fundos de fundos, papel high grade x high yield etc.

## Mapa do setor (ciclo, motores, pares globais)
_Primeiro estudo: 26/12/2026. "FNET n" = documento oficial em https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=n. Preços = fechamento de 23/12/2026 (último pregão cheio antes do Natal; mesma data-base do Comitê), Yahoo Finance (https://finance.yahoo.com/quote/TICKER.SA). Liquidez = média diária de 3 meses calculada por mim com os dados diários do Yahoo. "Cálculo do Bussola" = conta minha com números oficiais; não é número publicado pelo fundo._

_Como achei os documentos (para repetir no próximo estudo): busca do fundo em `fnet.bmfbovespa.com.br/fnet/publico/listarFundos?term=NOME&idTipoFundo=1` (FII) ou `idTipoFundo=11` (Fiagro), que devolve o id interno; a lista de documentos sai de `pesquisarGerenciadorDocumentosDados?...&idFundo=ID&tipoFundo=1|11`. O informe mensal do Fiagro usa outro XML (`VL_PATRIMONIO_LIQUIDO`, `NR_COT_EMITIDAS`, `VL_DIVIDEND_YIELD_MES_REF`) que o do FII (`PatrimonioLiquido`, `ValorPatrCotas`). A busca na internet estava esgotada nesta sessão: tudo aqui veio de documento oficial do Fundos.NET e de cotação do Yahoo._

### Pano de fundo (dez/2026)
- **Juro alto e parado.** Selic de 13,75%, mantida pelo Copom em 08–09/12/2026; o Focus só vê corte no 2º semestre de 2027 (Ata do Copom 283, registrada no parecer de renda fixa da casa, `pareceres/especialistas/renda-fixa_2026-12-26.md`). O gerencial do TGAR11 lembra que o Copom interrompeu em 04/11 a sequência de cinco cortes de 0,25 p.p. iniciada em março (FNET 1397566).
- **Pós-eleição pesou nos ativos domésticos.** Em outubro o Ibovespa caiu 9,88% e o dólar subiu ~5,2% (TGAR11, FNET 1397566); o SNAG11 cita "piora relevante nos ativos domésticos" após a eleição presidencial (FNET 1419367).
- **IFIX a 0,86x o VP** (gerencial do HGRE11 de nov/26, FNET 1407805, registrado pelo especialista de híbridos). Nos segmentos que o dono não tem, o desconto é bem maior (tabela abaixo).

### Segmento por segmento (o que existe, quem é bom, o que está quebrado)

**1. Fiagro de crédito (CRA/CPR) — o segmento mais líquido fora da carteira, e o mais estressado.**
- O que é: fundo que empresta ao agronegócio via CRA (Certificado de Recebíveis do Agronegócio), CPR (Cédula de Produto Rural) e FIDCs agro. Funciona como um FII de papel, só que o devedor é usina, cooperativa, frigorífico, revenda de insumo ou produtor rural. Rendimento isento para pessoa física nas mesmas condições do FII (gerencial do KNCA11, FNET 1405118).
- **Ciclo de crédito agro ruim em 2026**, com eventos concretos nos próprios gerenciais:
  - AgroGalaxy em recuperação judicial (XPCA11, FNET 1419637).
  - Recuperação extrajudicial da Belagrícola homologada (VGIA11, FNET 1418082).
  - Uniggel Sementes em RJ, garantias em execução (RZAG11, FNET 1417256).
  - "Mais um dos casos de produtor rural em RJ" em resolução (RURA11, FNET 1407698).
  - BB Asset: "maior incidência de renegociações e eventos de crédito", 33,6% do PL parado em compromissada por cautela (BBGO11, FNET 1417910).
- **O mercado jogou todo mundo no mesmo saco.** Preço 23/12 ÷ VP do informe de nov/26 (cálculo do Bussola): KNCA11 0,85 · SNAG11 0,94 · VGIA11 0,84 (VP de out) · RZAG11 0,78 · RURA11 0,72 · XPCA11 0,67 · BBGO11 0,63 · AAZQ11 ~0,62 (VP de R$ 8,78 citado pela Suno, FNET 1419367; não confirmado no informe da própria AZ Quest). Em 12 meses: AAZQ11 −37%, XPCA11 −22%, RZAG11 −19%, VGIA11 −18%, KNCA11 −12%, SNAG11 −12%.
- **A régua que separa bom de ruim é a qualidade do devedor, não o yield:**
  - Alto grau (empresa grande, cooperativa grande): KNCA11 (Cocal, Cooxupé, Klabin, Minerva, BRF, Eurochem; maior risco único 5,1% do PL + FIDC de 9,3%) e BBGO11 (Camil, Cooxupé, Minerva, CMAA segundo a Suno; a BB Asset não lista os nomes no trecho lido).
  - Médio/pulverizado: SNAG11 (91% CDI, CDI + 2,83%, 0% de inadimplência, top 5 = 24% do PL, maior risco 6,2%).
  - Produtor rural direto e "Fiagro de terras" dentro da carteira: RURA11 (56 devedores, várias linhas com garantia de terra, uma linha a "CDI + 0,00%" = renegociada) — mais risco.
- **Recompra de cotas abaixo do VP virou o sinal de gestor alinhado:** SNAG11 já recomprou (310.765 cotas em nov/26, programa de até 10%, FNET 1419367) e até comprou cotas de AAZQ11 e BBGO11 a 0,65x o VP; KNCA11 vota a inclusão da recompra no regulamento até 16/02/2027 (FNET 1352672).
- **Ressalva de auditoria no RURA11:** a PwC ressalvou as DFs de jun/26 porque o fundo tem cotas de outros Fiagros sem DF auditada na data (42% do PL em cotas de Fiagro, informe FNET 1413105; comunicado FNET 1388915). Não é calote, mas tira a confiança no VP.

**2. Fiagro/FII de terras e de logística agro (tijolo rural).**
- RZTR11 (Riza Terrax): 74.009 ha, 23 ativos, "sale & leaseback" (o produtor vende a fazenda ao fundo, arrenda por 15 anos e tem opção de recomprar) + "land equity" (fazenda comprada para valorizar). Yield médio dos contratos de 14,99%, prazo médio de 8 anos (FNET 1417474).
  - **Lição jurídica valiosa:** no caso do Grupo Macedo (RJ desde set/2024), o juízo da RJ reconheceu que a Fazenda Bom Jardim é do fundo e fica fora da recuperação, e o devedor assinou acordo reconhecendo a estrutura (FNET 1386032). A estrutura de sale & leaseback se sustentou na Justiça.
  - **Lição de laudo:** a mesma fazenda, avaliada em R$ 118,3 mi, passou a ser marcada em R$ 68,4 mi (−42%, preço da opção de recompra). Impacto de −R$ 2,65 por cota, que ainda não estava no VP de nov/26 (FNET 1417474). **Laudo de terra pode estar inflado: descontar.**
  - Cessão do contrato do Grupo Montina (Fazenda Chapadão da Serra, MA) a um Fiagro da Buriti, com multa de R$ 1 mi ao fundo e o preço de recompra de R$ 85 mi adiado em 1 ano (FNET 1417997).
  - Alavancagem: passivo de 26,5% do ativo, sendo R$ 450,5 mi de "obrigações por aquisição de imóveis" (informe FNET 1412781); a Fazenda San Francisco foi comprada com R$ 205 mi a prazo até 2028, corrigidos a 85% do CDI (FNET 1348111).
  - A gestão avisa que o rendimento "poderá" cair no próximo semestre (FNET 1417474).
- BTAL11 (BTG Agro Logística): 11 ativos (armazéns graneleiros, terminais de transbordo, centro de recebimento, armazém refrigerado, etanol de milho), 100% atípico, WAULT de 5,8 anos, 100% adimplente, cap rate de emissão de 9,0% a 9,55%. Resultado de 12 meses de R$ 9,35/cota contra R$ 11,95 distribuídos (cobertura de ~78%, cálculo do Bussola). Gatilho próprio: venda da SPE Santo Antônio, que liberaria +R$ 0,06/cota/mês (FNET 1414844).

**3. Desenvolvimento imobiliário — o maior desconto do mercado, e com razão.**
- TGAR11 (TG Core): P/VP de **0,28** (R$ 30,00 contra VP de R$ 107,94; PL de R$ 2,54 bi). Em outubro o resultado caixa distribuível foi de **R$ 0,21 mi** (~R$ 0,009/cota) contra R$ 0,46/cota pagos: **cobertura de ~2%** (cálculo do Bussola). O pagamento saiu da reserva e do ganho em vendas de ativos (FNET 1397566). Os recebimentos das SPEs vão para amortizar capital e pagar obra; a dívida dos empreendimentos é de R$ 438,3 mi e faltam R$ 199,7 mi de obra. VGV líquido negativo no urbanismo (distratos maiores que vendas). Guidance de R$ 0,40 a 0,60/cota até mar/2027. Dois ofícios da B3 por oscilação atípica (FNET 1198396, 1218276) e um comunicado em junho rebatendo "questionamentos veiculados no mercado" sobre DFs, crédito e regiões do Matopiba (FNET 1228044). Cota: R$ 92 → R$ 30 em 12 meses.
- MFII11 (Mérito): P/VP de 0,29 (R$ 28,57 contra VP de R$ 97,42), R$ 0,30/cota/mês desde jul/26 (era R$ 0,91), carteira de 35 ativos com exposição a concessão de cemitérios (Consórcio Cortel SP) e residencial econômico (FNET 1416626, 1410425).
- **Leitura:** em desenvolvimento, o VP é feito de projeção de venda futura (VGV, distrato, custo de obra). Com juro de 13,75% e inadimplência de família alta, o mercado não acredita nesses VPs. Desconto de 70% aqui não é margem de segurança, é dúvida sobre o número.

**4. Hospitais — inquilino excelente, veículo ruim.**
- HCRI11 (Hospital da Criança) e NSLU11 (Hospital N. Sra. de Lourdes): os dois alugados à **Rede D'Or** (unidade Jabaquara), 100% ocupados, administrados pelo BTG.
- Em out/2025 acabou a briga judicial com a Rede D'Or: novo aluguel definido por 3 laudos e um acordo pago em 15 anos (FNET 1375422, 1375418).
  - HCRI11: aluguel de R$ 468.966,67/mês, corrigido pelo IPCA, prazo de 30 anos a partir de out/25, mais parcela do acordo de R$ 55.309,59/mês por 15 anos.
  - NSLU11: aluguel de R$ 1.836.133,33/mês mais parcela do acordo de R$ 605.801,52/mês (saldo de R$ 109 mi em 15 anos). Prazo do novo contrato do NSLU11 não confirmado no trecho lido.
- Distribuição: HCRI11 R$ 2,675/cota (nov/26), NSLU11 R$ 1,81 (out/26). Yield sobre o preço de ~11,7% nos dois, com aluguel corrigido pelo IPCA (cálculo do Bussola).
- **Problema:** um imóvel só, um inquilino só e liquidez de R$ 0,03 mi/dia (HCRI11) e R$ 0,15 mi/dia (NSLU11). Parte do rendimento é a parcela do acordo, que acaba em 15 anos.

**5. Educacional — o segmento puro está sumindo.**
- RBED11 (Rio Bravo Renda Educacional) foi dissolvido e liquidado: aprovado em fev/2025, última negociação em 07/02/2025 (FNET 831306).
- FCFL11 (Campus Faria Lima, prédio do Insper na Vila Olímpia): 1 imóvel, 1 inquilino.
  - **Situação especial em andamento.** Em 03/09/2026 o Patria Renda Urbana (o HGRU11, que está no radar do dono) ofereceu R$ 434,9 mi pelo prédio (~R$ 125,19/cota) (FNET 1309591).
  - Cotistas com mais de 5% pediram assembleia e aprovaram 3 laudos (FNET 1331495, 1359909): CBRE R$ 510,8 mi, Colliers R$ 495,0 mi, Cushman R$ 477,4 mi = **R$ 137 a 147 por cota**, contra cota de R$ 120,02 (FNET 1402529). Venda não decidida.
- Educação continua aparecendo dentro de fundos de renda urbana: Cogna é 27,3% da receita do RBVA11, que está na carteira do dono (especialista de renda urbana).

**6. Hotéis.**
- HTMX11 (Hotel Maxinvest, BTG): P/VP 0,93, R$ 1,20/cota/mês mais extra semestral (R$ 2,95 em jun/26) (FNET 1399066 e avisos).
- Em set/26: ocupação de 65% contra 72% um ano antes, diária estável em R$ 599 e RevPAR (receita por quarto disponível) −9%, para R$ 391.
- Resultado de 12 meses de R$ 13,07/cota contra R$ 12,35 distribuídos. **Parte relevante vem de "lucro com venda de quartos"**: o fundo vende unidades, e isso não é recorrente. Valor exato da linha não confirmado (a tabela do PDF saiu desalinhada). Taxa de 0,5% a.a. sobre o ativo. Liquidez de R$ 0,31 mi/dia.

**7. Agências bancárias.**
- BBRC11 (BB Renda Corporativa): P/VP 0,92, R$ 1,05/mês (13,2% sobre o preço), mas **só para investidor profissional** (informe FNET 1408617) e liquidez de R$ 0,09 mi/dia. Fora do alcance prático.
- Agência como tese já está na carteira via RBVA11 (ex-agências recicladas).

**8. Residencial para renda.**
- RBRS11 (Rio Bravo Renda Residencial): PL de R$ 73 mi, 813 cotistas, R$ 0,20/cota/mês. Paga 5,3% sobre o preço e 2,5% sobre o VP. P/VP 0,47, liquidez de R$ 0,02 mi/dia (FNET 1412696, 1409606).
- O aluguel residencial no Brasil ainda rende pouco para FII listado. Sem candidato.

**9. Fundos de fundos e multiestratégia** (complemento ao especialista de híbridos, que cobriu HFOF11 e KFOF11 e deixou BTHF11 e RBRX11 como "não confirmado").
- BTHF11 (BTG):
  - P/VP 0,84; R$ 0,101/mês (guidance do semestre).
  - Resultado de 12 meses de R$ 0,958 contra R$ 1,010 distribuídos (95%). Desse resultado, R$ 0,124 são receitas não recorrentes (venda de FIIs e CRIs) → **cobertura recorrente de ~83%** (cálculo do Bussola).
  - Gestora diz que o "duplo desconto" chega a 33% (FNET 1405046).
- RBRX11 (Patria Plus):
  - P/VP 0,70; R$ 0,080/mês.
  - FFO de ~R$ 0,078 (0,085 de receita recorrente + 0,002 financeira − 0,009 de despesas) e resultado total de R$ 0,083 em nov/26; reserva de R$ 0,022/cota.
  - AGE até 06/01/2027 para trocar o administrador BTG pela Apex (FNET 1416578, 1389492).
- KNHF11 (Kinea Hedge Fund):
  - P/VP 0,89; R$ 1,00/mês desde pelo menos mar/26.
  - Resultado de 12 meses de R$ 12,67/cota.
  - Carteira: 54% CRI, 31% imóveis, 17% FII; passivo de 9,7% do ativo (FNET 1418864, 1410954).

### Pares globais (referência de modelo, sem número novo nesta sessão)
- Os REITs de saúde dos EUA (Welltower, Ventas) e os de terra agrícola (Farmland Partners, Gladstone Land) são os modelos de hospital e terra. Números atuais não confirmados nesta sessão (busca na internet esgotada). Fica para o próximo estudo.

## Nossos ativos x pares
- **O dono não tem nenhum Fiagro, nenhum fundo de terra, hospital, hotel, educação pura nem desenvolvimento.** A exposição dele ao agro em FII é zero; em renda urbana tem educação indireta (Cogna no RBVA11) e o HGRU11 no radar, que está comprando educação (proposta pelo prédio do Insper).
- **Papel do dono x Fiagro de crédito:** o bloco de papel do dono (HGCR11, AFHI11, KNSC11, KNCR11 + FI-Infra) empresta para imobiliário. Os Fiagros de alto grau pagam um carrego parecido ou maior: KNCA11 a IPCA + 10,90% e CDI + 2,69% (taxa MTM, FNET 1405118); SNAG11 a CDI + 2,83% (FNET 1419367). Mas o risco vem de safra, clima, preço de grão e RJ de produtor. Para comparar nome a nome com o bloco de papel do dono faltam as taxas atuais de HGCR11/KNCR11: não confirmado aqui, é a Mesa 04 / especialista de papel que tem esses números.
- **Desconto:** os tijolos do dono negociam perto de 0,73–0,97x o VP (renda urbana: RBVA11 0,73, ALZR11 0,93, HGRU11 0,93, segundo o especialista de renda urbana). Fora da carteira há Fiagro de alto grau a 0,63–0,85x e terra a 0,66x. Mas nenhum deles passa a régua do Cerrado FIIs ≥ 9/13 (ver notas abaixo).
- **Notas do Cerrado FIIs (13) que dei** (critérios de tijolo adaptados; "n.c." = não confirmado = 0):
  - KNCA11 **8/13**: falham vacância/inadimplência (n.c.), prazo (duration 3,1), cobertura (97%), taxa (n.c.) e CRIs saudáveis (SuperFrio marcado a ~75% do saldo).
  - RZTR11 **8/13**: falham inadimplência (n.c.), inquilino > 25% (n.c.), qualidade AAA (misto), taxa (performance) e alavancagem (26,5%).
  - SNAG11 **7/13**: falham idade (4,7 anos), PL (R$ 0,90 bi), gestora de 1ª linha (Suno, mais nova; julgamento meu), prazo, cobertura (97%) e taxa (n.c.).
  - BTAL11 **7/13**: falham PL (R$ 0,68 bi), liquidez (R$ 0,5 mi/dia), inquilino > 25% (n.c.), qualidade AAA, cobertura (78%) e taxa (n.c.).
  - HCRI11 **7/13**: falham PL, liquidez, diversificação (1 ativo), inquilino (100% Rede D'Or), cobertura e taxa (n.c.).
  - BBGO11 **6/13**: falham PL (R$ 0,38 bi), liquidez (R$ 0,29 mi/dia), inadimplência (n.c.), inquilino (n.c.), prazo, cobertura (n.c.) e taxa (n.c.).
  - **Pela leitura do Cerrado (< 9 = só manter), nenhum vira compra hoje.**
- **Gordon da casa** (Ke 14%, g 4%, compra só abaixo de 0,80 do justo; cálculo do Bussola; vale só para os de tijolo):
  - BTAL11: recorrente de R$ 9,35/ano → justo R$ 97,24 → teto R$ 77,79 > preço R$ 75,45 (passa por pouco).
  - RZTR11: resultado de 2025 de R$ 12,31 → teto R$ 102,42 > R$ 67,67 (passa, mas o recorrente de 2026 é estimado pela gestora e pode cair).
  - HCRI11: só aluguel, R$ 28,14 → teto R$ 234,11 < R$ 274,50 (não passa); com a parcela do acordo, teto R$ 261,72 (não passa).
  - NSLU11: só aluguel, teto R$ 141,75 < R$ 184,93 (não passa); com a parcela do acordo, teto R$ 188,51 (passa no limite, mas a parcela acaba em 15 anos).
  - HTMX11: teto R$ 108,74 < R$ 133,90 (não passa, mesmo contando a venda de quartos).
  - FCFL11: teto R$ 94,85 < R$ 120,02 (não passa como renda; a tese aqui é o evento da venda).
  - Os Fiagros de crédito seguem a regra do papel da casa (trava só se P/VP > 1,00): todos passam a trava hoje.

## Fora da carteira que vale ficar de olho
| Ticker | Segmento | Preço 23/12 | VP (informe) | P/VP | Rendimento/mês | Yield s/ preço | Cobertura | Liquidez/dia | Leitura |
|---|---|---|---|---|---|---|---|---|---|
| KNCA11 | Fiagro crédito alto grau (Kinea) | 85,30 | 99,79 (nov) | 0,85 | 1,00 | 14,1% | 12m 97% (12,04/12,36); nov 93% | R$ 3,5 mi | **Melhor Fiagro para ficar de olho**: devedores grandes, PL de R$ 2,16 bi, IPCA + 10,90% MTM, recompra em votação até 16/02/27 |
| SNAG11 | Fiagro crédito pulverizado CDI (Suno) | 9,44 | 10,08 (nov) | 0,94 | 0,12 | 15,3% | nov 97% (0,116/0,12); reserva 0,08 | R$ 2,2 mi | 0% de inadimplência, recompra ativa, guidance de 0,11–0,13 até fev/27; desconto pequeno |
| BBGO11 | Fiagro crédito alto grau (BB Asset) | 59,70 | 94,41 (nov) | 0,63 | 0,80 | 16,1% | n.c. | R$ 0,29 mi | Valor profundo: ~R$ 31,8/cota em caixa (33,6% do PL), o mercado paga ~R$ 27,9 por R$ 62,6 de crédito (cálculo do Bussola). Ilíquido |
| RZTR11 | Terras agrícolas (Riza) | 67,67 | 101,82 (nov) → ~99,17 ajustado | 0,68 aj. | 0,85 | 15,1% | 2025 ~100% (12,31/12,30) | R$ 4,5 mi | Estrutura provada na Justiça; mas laudo de terra com −42% num caso, passivo de 26,5% e rendimento pode cair |
| BTAL11 | Logística agro (BTG) | 75,45 | 114,06 (nov) | 0,66 | 1,00 | 15,9% | 12m 78% | R$ 0,49 mi | Atípico com WAULT de 5,8 anos, adimplente; paga acima do que gera |
| KNHF11 | Multiestratégia (Kinea) | 87,95 | 99,06 (nov) | 0,89 | 1,00 | 13,6% | 12m 106% (12,67/12) | R$ 5,9 mi | Mais papel que tijolo (54% CRI); sobreposição com o bloco de papel do dono |
| RBRX11 | FoF/multi (Patria) | 6,37 | 9,14 (nov) | 0,70 | 0,080 | 15,1% | nov: FFO ~0,078 (97%); total 0,083 (104%) | R$ 2,6 mi | Desconto grande, FFO ≈ rendimento; troca de administrador em votação |
| BTHF11 | FoF/multi (BTG) | 7,89 | 9,36 (nov) | 0,84 | 0,101 | 15,4% | 12m 95%; recorrente ~83% | R$ 4,5 mi | Usa venda de ativos para manter os 0,101 |
| HCRI11 / NSLU11 | Hospital (Rede D'Or) | 274,50 / 184,93 | 328,70 / 251,46 | 0,84 / 0,74 | 2,675 / 1,81 | 11,7% / 11,7% | HCRI11: recebe R$ 2,62 bruto/cota/mês contra 2,675 pagos (~98% antes de despesas); NSLU11 n.c. | R$ 0,03 / 0,15 mi | Crédito Rede D'Or com IPCA e contrato longo; 1 ativo e ilíquido |
| FCFL11 | Educacional (Insper) | 120,02 | 125,11 | 0,96 | 0,95 | 9,5% | n.c. | R$ 0,14 mi | Evento: laudos de R$ 137–147/cota contra oferta de ~R$ 125 do HGRU11 |
| HTMX11 | Hotel (BTG) | 133,90 | 144,09 | 0,93 | 1,20 | 10,8% | 106% com venda de quartos | R$ 0,31 mi | Ocupação caindo; resultado depende de vender quartos |

**Evitar (armadilha de desconto/yield):** TGAR11 (cobertura de ~2%, P/VP 0,28), MFII11 (P/VP 0,29, rendimento cortado de 0,91 para 0,30), RZAG11 (o VP de nov/26 subiu R$ 0,28/cota por marcar cotas do Riza EOS, compradas a R$ 95,95, a R$ 125,00, preço de negócios de baixo volume: ganho contábil não realizado de R$ 19,4 mi; o CRA da Uniggel está em RJ, com garantias em execução, FNET 1417256), RURA11 (ressalva da PwC, produtor rural em RJ), XPCA11 (AgroGalaxy em RJ, P/VP 0,67), VGIA11 (Belagrícola; maior risco único de 8,2% no CRA Fiagril). RBED11 não existe mais (liquidado em 2025).

## Gatilhos e indicadores a monitorar
- **Regra da casa antes de qualquer coisa:** os FIIs estão em 27% do patrimônio, no teto da banda (CLAUDE.md). Não há aporte na classe até ela voltar para baixo de 27% e da meta de 22%. E não se vende para trocar. Toda dica aqui é para quando houver espaço, e quem decide é o dono, inclusive se Fiagro entra no bloco de FIIs (hoje a carteira não tem Fiagro; o módulo de IR da casa ainda deixa o Fiagro sem código até confirmação dupla, commit 7df161c "Lince 18").
- **KNCA11:** (1) cobertura ≥ 100% por 3 meses seguidos; (2) aprovação da recompra na AGE de 16/02/2027 (FNET 1352672); (3) desfecho do CRA SuperFrio I (marcado em R$ 33,9 mi contra saldo de R$ 45,3 mi); (4) P/VP ≤ 0,85 com a cobertura voltando = gatilho de olhar sério.
- **SNAG11:** guidance de R$ 0,11–0,13 até fev/27; reserva (R$ 0,08/cota); ritmo da recompra (3,5% do limite usado até nov/26); inadimplência sair de 0%.
- **BBGO11:** caixa de 33,6% sendo realocado (yield sobe) ou devolvido; liquidez acima de R$ 1 mi/dia; algum evento de crédito com nome.
- **RZTR11:** (1) remarcação da Bom Jardim (−R$ 2,65/cota) no VP de dez/26; (2) tamanho do corte de rendimento no 1S27; (3) venda de fazendas de "land equity" acima do laudo (valida o VP) ou abaixo (confirma o laudo inflado); (4) parcelas da San Francisco até 2028.
- **BTAL11:** venda da SPE Santo Antônio (+R$ 0,06/cota/mês); cobertura voltar para perto de 100% ou rendimento ser ajustado para ~R$ 0,80.
- **FCFL11:** decisão sobre a venda do prédio do Insper (oferta de R$ 434,9 mi contra laudos de R$ 477–511 mi). É gatilho também para o HGRU11 do radar do dono (compra com qual dívida e qual cap rate).
- **TGAR11/MFII11:** só voltam ao radar com resultado caixa recorrente cobrindo ≥ 80% do rendimento e VGV líquido positivo por 3 meses.
- **Ciclo agro (todos os Fiagros):** novos pedidos de RJ de revenda de insumo/produtor; preço da soja; Selic (o corte esperado para o 2S27 é o gatilho de reprecificação do segmento inteiro).

## Diário (data · o que mudou · fonte)
- 26/12/2026 · **Primeiro estudo (Bussola).**
  - **Varredura:** Fiagro de crédito (KNCA11, SNAG11, RURA11, VGIA11, RZAG11, XPCA11, BBGO11; AAZQ11 só citado), terras e logística agro (RZTR11, BTAL11), desenvolvimento (TGAR11, MFII11), hospitais (HCRI11, NSLU11), educacional (FCFL11; RBED11 liquidado), hotel (HTMX11), agências (BBRC11, só para profissional), residencial (RBRS11), FoF/multi (BTHF11, RBRX11, KNHF11). Fontes: informes mensais de nov/26 (VGIA11 de out/26), relatórios gerenciais de set–nov/26 e fatos relevantes no Fundos.NET; preços e liquidez do Yahoo (fechamento de 23/12/2026).
  - **Achados:**
    - Nenhum candidato passa o Cerrado FIIs ≥ 9/13. Os melhores para ficar de olho são KNCA11 (8/13) e RZTR11 (8/13).
    - Desenvolvimento (TGAR11, MFII11) é armadilha de desconto: TGAR11 cobre ~2% do que paga.
    - A estrutura de sale & leaseback rural foi validada na Justiça (RZTR11, Grupo Macedo).
    - Laudo de terra pode cair 42% (Bom Jardim).
    - O HGRU11 (radar do dono) fez oferta pelo prédio do Insper (FCFL11).
  - **Erro que cometi e corrigi:** li o campo `VL_DIVIDEND_YIELD_MES_REF` de 0,12 no informe de out/26 do VGIA11 como "rendimento cortado para 0,12%". Os avisos de rendimento mostram R$ 0,12–0,13/cota pagos todo mês (jul–nov/26). O campo trazia o valor em R$, não o percentual. Regra: sempre conferir o yield do informe com o aviso de rendimentos.
  - **Segundo erro, corrigido antes de entregar:** no rascunho, tratei os "R$ 0,045 por cota" do RZAG11 como o resultado do semestre. Pelo texto do gerencial (FNET 1417256), é o "resultado gerencial" já gerado (excesso de spread das subordinadas) que ainda não entrou no PL, ou seja, um colchão extra. O alerta certo no RZAG11 é a alta do VP por marcação a mercado de cotas pouco negociadas do Riza EOS. Regra: ler o parágrafo inteiro antes de tirar número de tabela.
  - **Não confirmado:** taxas de administração/gestão de KNCA11, SNAG11, BTAL11 e RZTR11 em % a.a.; prazo do novo contrato do NSLU11; linha exata de "venda de quartos" do HTMX11; lista de devedores do BBGO11 em fonte própria (só pela Suno); VP do AAZQ11 no informe da AZ Quest; números atuais de REITs globais de saúde e terra; taxas atuais do bloco de papel do dono para comparar com os Fiagros.
- 26/12/2026 (Comitê do dia 25) · **Revisão da Bussola.** Preços dos 14 papéis reconferidos no Yahoo (último fechamento ainda 23/12/2026; bateram com o parecer da manhã). Fundamentos não mudaram: não li documento novo do Fundos.NET nesta rodada (não confirmado se houve publicação depois de 23/12). Nada da minha cobertura está em `premissas.json`, então não há valor da base a corrigir. Entreguei 5 ideias (KNCA11, RZTR11, BBGO11, SNAG11, BTAL11) com tetos e preço máximo (P/VP-alvo × VP do informe ou Gordon da casa; julgamento meu) em `pareceres/especialistas/olheiro-fiis_2026-12-26_comite.md`. Todas AGUARDAR; classe FIIs em 27% (teto da banda), sem espaço de aporte. Segue não confirmado: taxas de KNCA11/SNAG11/BTAL11/RZTR11, prazo do contrato do NSLU11, venda de quartos do HTMX11, devedores do BBGO11 em fonte própria, REITs globais.
- 26/12/2026 · **Comparação com concorrentes, 1ª rodada (20 FIIs do dono).** Método: preço Yahoo de 23/12/2026; VP/PL do informe mensal de 11/2026; vacância, prazo, cobertura e LTV do gerencial de nov/26; inadimplência do informe trimestral 3T26; rendimento 12m dos avisos do Fundos.NET; FI-Infra pelos relatórios das gestoras (o Fundos.NET não lista). Régua: README (3 ou mais por margem clara; indicador não confirmado dos dois lados não conta). Concorrentes só líquidos. Rodei com 4 subagentes e reconferi cada caso que decide.
  - **FORA DA CURVA (1): RBVA11.** GARE11 melhor em 3 de 6 (vacância 0,0% contra 9,7%; prazo 8,7 contra 6,2 anos; 100% adimplente contra ~R$ 305 mil em atraso); TRXF11 melhor em 5 de 6, mas barato por estresse (dívida 31,8% do ativo, −34% no ano). RBVA11 é mais barato (P/VP 0,73 contra 0,81) e rende mais (13,9% contra 12,5%); só 76% do rendimento vem de renda recorrente. Gravado em `analises/RBVA11.json → comparacao` e em `ideias` (tipo comparacao, GARE11). Fontes: FNET 1413162, 1414814, 1382268 (RBVA11); 1415776, 1416486 (GARE11); 1402479, 1400297 (TRXF11).
  - **Limítrofes, sem aviso (decisão minha):**
    - HSLG11 × TRBL11: o TRBL11 ganha em P/VP (0,57 contra 0,73), yield e LTV, mas só tem R$ 0,6 mi/dia de liquidez (fora da minha regra de concorrente líquido), vendeu 3 de 5 imóveis em 30/11 e fez CRI novo de R$ 100 mi em dez/26 (LTV pós-evento não confirmado). Contra BRCO11 e VILG11 (líquidos): 2 e 1 pontos. Rever em janeiro com o informe de dez/26.
    - KNRI11 × GARE11: P/VP (0,81 contra 0,97) e yield (12,4% contra 8,4%) firmes; o prazo (8,66 contra 3,26 anos) usa definições diferentes (remanescente contra capa do gerencial) e o LTV do GARE11 não está confirmado; GARE11 é varejo alimentar, não híbrido. Só 2 firmes.
    - HGRU11 × TRXF11: 3 de 6, mas o TRXF11 está em estresse (cobertura de 68% em outubro); contra GARE11, 2.
    - HGRE11 × PVBI11: 3 pela conta bruta (P/VP, dívida, cobertura), mas o PVBI11 tem vacância de 19,6% e o HGRE11 tem caixa líquido positivo; JSRE11 e BRCR11: só 2 firmes (a cobertura do BRCR11 depende de "Outros Ajustes" de R$ 15,4 mi sem explicação).
  - **Sem fora da curva:** HGLG11, LVBI11, BTLG11 (1 a 2 pontos; o BTLG11 tem LTV de 1,8% e zero atraso contra 2,3% do XPLG11), PMLL11, HGBS11, XPML11, ALZR11 (2 de 6), HGCR11, AFHI11, KNSC11, KNCR11, JURO11, CDII11 e IFRI11 (CDII11 e IFRI11 só se comparam entre si: mesmo P/VP 0,93 e R$ 1,00/mês).
  - **Alertas laterais:** (1) XPML11 cortou o rendimento de 0,92 para 0,80 em nov/26 e o recorrente cobre só 64% (jan–out), o resto é venda de shoppings (R$ 150,9 mi) e reserva. (2) KNCR11 está com P/VP 1,017: a trava do Papel bloqueia aporte (volta abaixo de ~R$ 102,40). (3) Divergências da base (usada só para conferir): rendimento 12m do KNSC11 base 11,4% contra 13,17% oficial; KNCR11 base 11,5% contra 13,05%; cobertura do AFHI11 base 81% contra 99,3% calculada, KNCR11 base 95% contra 100%, KNSC11 base 109% contra 98,2%: a Mesa 04 deve reconferir. (4) HSLG11: Casas Bahia é 30,5% da receita e devolve o galpão de São José dos Pinhais até 31/01/2027; cobertura de 74% no 3T26.
  - **Não confirmado:** inadimplência % de vários shoppings/lajes; prazo médio de shopping (ninguém publica); WAULT do HSLG11; LTV do GARE11 e do TRBL11 pós-CRI; rendimento oficial de BDIF11/CPTI11; gerenciais de nov/26 de AFHI11, MXRF11 e VGIR11 (usei out/26); rendimento de dez/26 só sai em 30/12. Próxima rodada: dia 10/01/2027 (informes de dez/26).
- 28/12/2026 · **Ataque dos EUA a Cuba (parecer `pareceres/especialistas/guerra_cuba_olheiro-fiis_2026-12-28.md`).** Nenhum fundo fora da carteira tem exposição direta a Cuba/Caribe (nenhum gerencial de nov/26 lido cita; Fundos.NET sem documento novo dos candidatos de 24 a 28/12). Efeito só na escalada: etanol caro ajuda a bioenergia (KNCA11 ~29% do PL, BBGO11 26,82%), fertilizante/diesel caros pioram produtor e revenda (SNAG11 ~16%; lista "evitar"), juro longo derruba hospital (contrato IPCA de 30 anos) e FoFs. Nada mudou; tudo AGUARDAR.
  - Itens antes "não confirmados", agora oficiais: taxa de adm do KNCA11 1,20% a.a. sem performance (FNET 1405118); SNAG11 gestão 1,09% + adm 0,05% a.a. (FNET 1419367); BTAL11 adm 1,10% a.a. (FNET 1414844). KNCA11: 47,4% IPCA (+10,90% MTM), 41,6% CDI, 100% adimplente, IPCA entra com ~2 meses de defasagem, FIDC EuroChem (fertilizante) 4,5%. Ainda não confirmado: indexação do arrendamento do RZTR11 e a taxa dele.
  - Lição: na hora de um choque externo, o canal para FII/Fiagro passa por petróleo → etanol/diesel/fertilizante → IPCA → juro longo no Brasil; sem esses preços se mexerem (Brent parado em 28/12), o efeito é quase nulo.
- **Errata 28/12/2026 (ata do 06, item 1):** o gatilho 1 do parecer de hoje ("Brent fev/27 acima de US$ 100 por 5 pregões ou bloqueio naval anunciado") passa para o **Brent ICE mar/27 (BZH27)**, mesmo nível e prazo; referência US$ 88,38 em 28/12 (quadro do Rigel). O fev/27 para de negociar em 30/12/2026; o mar/27 em 29/01/2027; depois abr/27 (BZJ27, até 26/02/2027) [P ICE, ice.com/products/219/Brent-Crude-Futures/expiry, 28/12/2026]. Parecer original não reescrito; nenhuma ideia muda.
