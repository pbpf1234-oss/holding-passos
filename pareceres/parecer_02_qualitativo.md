# PARECER 02 — MESA AÇÕES — QUALITATIVO (BUFFETT & CERRADO)
**Comitê Mensal · rodada de 09/12/2026 · Card 02 (contexto isolado, sem leitura dos pareceres 03–06 desta rodada)**

Base: resultados do **3T26** (divulgados de 21/10 a 13/11/2026), pesquisados de novo na web em 09/12/2026. Fontes são majoritariamente **secundárias** (imprensa econômica e casas de análise que reproduzem os releases de RI); onde as fontes divergem ou não achei o dado no release, está marcado **NÃO CONFIRMADO**. Nenhum número foi inventado: indicadores de preço (P/L, P/VP, DY) usam o preço-base e o LPA/VPA/DPA que já estão em `premissas.json` (só leitura) e servem apenas para o pilar 6.

Regra aplicada: **REGRA SUPREMA (03/12/2026)**: nada de guilhotina. Nenhuma das 15 ações está em "o bicho pegou" (quebra, fraude, prejuízo crônico, governança terminal), então **nenhuma Quarentena**. O risco é calibrado no `consenso.tetoExposicaoPct`.

---

## 0. Resposta ao AJUSTE FINO do dono

### 0.1 Núcleo de alta qualidade: cada um merece estar lá?
Para separar **qualidade do negócio** de **preço do dia**, uso duas leituras: (a) "Qualidade" = média dos pilares 1–5 (o negócio em si); (b) `notaBuffett` = média dos 6 pilares (inclui Preço vs. Valor).

| Ativo | Qualidade (pilares 1–5) | notaBuffett (6 pilares) | Moat | Merece o núcleo? | Teto proposto |
|---|---|---|---|---|---|
| WEGE3 | 9,0 | 8,2 | Forte | **SIM**: melhor negócio da lista (ROIC 33,2%); só o preço segura | 7% |
| ITSA4 | 8,2 | 8,0 | Forte | **SIM**: ROE recorrente 21,1%, lucro recorde | 8% |
| ABEV3 | 8,4 | 8,0 | Forte | **SIM**: caixa líquido, lucro ajustado +14,3%, recompra | 6% |
| BBSE3 | 8,0 | 7,7 | Forte | **SIM, com dose menor**: negócio excelente, mas o corte de prêmios pesa em 2027–28 | 5% |
| PSSA3 | 7,4 | 7,3 | Medio | **SIM, com dose menor**: líder de seguros; queda do lucro recorrente (−14%) é de ciclo (crédito/saúde), não estrutural | 6% |
| EGIE3 | 7,0 | 6,8 | Medio | **DESMINTO EM PARTE**: hoje **não** chega a 8,0. Dívida líquida de R$ 25,3 bi (+3,1% a/a), lucro ajustado −2,1% e margens caindo por causa do ciclo de investimentos (Jirau, transmissão). Continua concessão perene de qualidade, então fica no núcleo **no piso do intervalo** | 5% |

**Conclusão:** cinco dos seis confirmam o núcleo pela qualidade do negócio. A EGIE3 **não** sustenta nota ≥ 8,0 com os dados do 3T26. Proponho mantê-la no núcleo com teto de 5% (piso do intervalo 5–8%) e rever quando a alavancagem voltar abaixo de ~3x. Soma dos tetos do núcleo: 37 p.p. Contra os 25,5 p.p. das outras 9, o núcleo fica com cerca de **59% da soma dos tetos**. O peso efetivo no motor (qualidade³ × teto/10) concentra ainda mais e deve levar o núcleo à faixa de **75–80% do bloco**: quem confirma o número é o motor, não este card.

### 0.2 Demais ações: tetos de 2–4%, nenhuma em zero
| Ativo | Teto | Risco | Por quê, em uma linha |
|---|---|---|---|
| FLRY3 | 3,5% | temporário | Retomada real (lucro +42,9%, ROIC 18,7%), mas margem líquida só agora passou de 10% |
| CMIG4 | 3,5% | temporário | Elétrica rentável; lucro do 3T26 inflado por reversão de provisão, controlador estadual |
| KLBN4 | 3% | temporário | Dívida alta **porque** investiu (Puma II); vencimentos alongados para 2033–34; colhe na frente |
| BBDC3 | 3% | temporário | Turnaround entregando ROAE ~15,6%, mas inadimplência subindo (4,6%) e provisões +24% |
| VALE3 | 3% | temporário | Cíclica no vale do ciclo (lucro −53%); dívida expandida acima de US$ 15 bi trava dividendo extra |
| SAPR4 | 3% | temporário | Monopólio regional; precatório devolvido à tarifa e sem JCP no 1S26, mas lucro do 3T26 +22,8% |
| ALUP4 | 2,5% | temporário | RAP indexada, mas alavancagem 3,1x e PN pouco líquida |
| PETR4 | 2% | alto | Caixa e pré-sal excelentes; governança e política de preços sob pressão do controlador |
| BBAS3 | 2% | alto | Agro derrubou o ROE para 2,8% e o guidance pela metade; segue capitalizado e lucrativo: peso mínimo, **não** bloqueio |

### 0.3 Reavaliação do `statusSugerido` pela régua "o bicho pegou?"
| Ativo | Pergunta-chave | Resposta | statusSugerido |
|---|---|---|---|
| KLBN4 | Risco de quebra pela dívida? | **Não.** Dív. líq./EBITDA 3,3x, abaixo de 3,6x um ano antes; dívida líquida −8% a/a; vencimentos do Puma II alongados (A-Loan 2032→2034, B-Loan 2029→2033); segue pagando dividendos (R$ 278 mi no 3T26) | Saudável (calibrado 3%) |
| BBAS3 | Risco de insolvência? | **Não.** Lucro ajustado ainda positivo (R$ 1,27 bi no 3T26, R$ 8,6 bi no 9M26), controle da União, capital principal 10,80%. É ciclo de crédito agro, não fraude nem quebra | Saudável (calibrado 2%, risco alto) |
| SAPR4 | Prejuízo crônico? | **Não.** O prejuízo do 2T26 foi pontual (devolução do precatório à tarifa); o 3T26 voltou a lucrar R$ 302,6 mi (+22,8%) | Saudável (calibrado 3%) |
| CMIG4 | Governança terminal? | **Não.** Estatal com histórico de interferência, mas lucro ajustado +18% e reajuste tarifário de 6,5% em vigor | Saudável (calibrado 3,5%) |
| VALE3 | Prejuízo crônico? | **Não.** Lucro de US$ 1,255 bi, FCF positivo, dívida dentro da faixa US$ 10–20 bi | Saudável (calibrado 3%) |
| PETR4 | Governança terminal? | **Não.** Dív. líq./EBITDA 1,0x, lucro de R$ 39,8 bi, dividendos de R$ 15,3–15,6 bi. Interferência na política de preços é risco real e recorrente, por isso o peso é mínimo | Saudável (calibrado 2%, risco alto) |

---

## 1. Fichas por ação

> Pilares: Competência · Moat · ROE/ROIC · Owner Earnings · Gestão · Preço vs. Valor (0–10). Cerrado = 15 dígitos na ordem de CRIT_A (critério 1 é automático por `roe5a`; 16 e 17 são do motor).

### WEGE3 — WEG · Bens de Capital / Motores e Automação
- **Competência 9**: motores, automação, T&D e tintas; negócio previsível há 60+ anos.
- **Moat 9 (Forte)**: escala global, custo verticalizado e marca; exterior chegou a **62,5% da receita** no 3T26, recorde (Rankia/Forbes, out/2026).
- **ROE/ROIC 10**: **ROIC 33,2%** no 3T26 (bpmoney/cenarioenergia, 21/10/2026; Quartr cita 33,6%, NÃO CONFIRMADO qual vale); caixa líquido.
- **Owner Earnings 8**: lucro R$ 1,665 bi (+0,9% a/a), com capex de expansão financiado pelo caixa. A margem EBITDA caiu para **21,6%**, a menor desde o 1T25.
- **Gestão 9**: cultura de reinvestimento com ROIC alto e M&A pequeno e disciplinado.
- **Preço vs. Valor 4**: P/L ≈ 33x e P/VP ≈ 10x no preço-base; o lucro veio abaixo do consenso (R$ 1,71 bi) e a ação caiu 7% no dia.
- **Cerrado** `111111011111111`: só falha o 7 (DY médio < 5%).
- **AGUARDAR WEGE3 PORQUE** é o melhor negócio da carteira, mas o preço já embute crescimento que o 3T26 não entregou (margem em queda e lucro abaixo do consenso). O teto de 7% fica alto pela qualidade; a compra deve vir em correção.

### ITSA4 — Itaúsa · Bancos / Holding Financeira
- **Competência 8**: holding com ~94% do valor no Itaú, mais Alpargatas, Dexco, Motiva, Aegea e NTS.
- **Moat 8 (Forte)**: o Itaú é o banco mais rentável entre os grandes; escala, marca e custo de funding.
- **ROE/ROIC 9**: **ROE recorrente 21,1%** no 3T26 (+3,3 p.p.); 9M26 em 19,9% (Itaúsa/AUVP Analítica, nov/2026).
- **Owner Earnings 8**: lucro recorrente recorde de **R$ 5,06 bi** (+25%); as investidas não financeiras passaram de R$ 267 mi para R$ 593 mi; dívida da holding em queda ("lucro recorde e dívida menor", acionista.com.br).
- **Gestão 8**: desalavancagem e dividendos recorrentes; diz que só faz novas aquisições se os juros caírem (Investidor10). A Aegea traz alavancagem e risco regulatório.
- **Preço vs. Valor 7**: P/L ≈ 7,7x e P/VP ≈ 1,5x no preço-base, com o desconto de holding ainda presente.
- **Cerrado** `111111111111111`: 15/15.
- **CHEGOU A HORA DE COMPRAR ITSA4 PORQUE** compra o Itaú com desconto de holding num momento de lucro recorde e ROE acima de 20%, e com a dívida da holding caindo. É a âncora do núcleo (teto 8%, limitado pelo teto de 15% do setor Bancos).

### ABEV3 — Ambev · Bebidas / Cervejas
- **Competência 9**: cerveja e bebidas não alcoólicas; consumo recorrente.
- **Moat 9 (Forte)**: maior rede de distribuição do país, escala de custo e portfólio de marcas.
- **ROE/ROIC 7**: ROE ~17% (12m e 5a no preço-base); ROIC alto com caixa líquido (valor exato NÃO CONFIRMADO nesta rodada).
- **Owner Earnings 9**: lucro ajustado **R$ 4,39 bi (+14,3%)**, LPA ajustado +15,4% e EBITDA normalizado R$ 7,27 bi (+8,9% orgânico) (Investidor10/Suno, 29/10/2026). O normalizado diverge entre fontes (bpmoney: R$ 4,27 bi). Caixa ≥ lucro.
- **Gestão 8**: recompra de até **190 milhões de ações**; disciplina de preço, mas o volume de cerveja no Brasil cresceu só +0,5%.
- **Preço vs. Valor 6**: P/L ≈ 16x e DY ≈ 5,3%: preço justo, não barato.
- **Cerrado** `111111011111111`: falha o 7 (DY médio 5a ≥ 5% NÃO CONFIRMADO, mantido 0 por prudência).
- **CHEGOU A HORA DE COMPRAR ABEV3 PORQUE** é um negócio maravilhoso a preço justo, com lucro por ação crescendo dois dígitos e recompra em curso. A compra deve ser gradual (teto 6%), porque o volume no Brasil está fraco e o motor de preço segura o excesso.

### BBSE3 — BB Seguridade · Seguros / Bancassurance
- **Competência 8**: seguros de vida, rural, prestamista, previdência e capitalização no balcão do BB.
- **Moat 8 (Forte)**: canal exclusivo do Banco do Brasil (prazo do acordo de distribuição NÃO CONFIRMADO nesta rodada).
- **ROE/ROIC 9**: asset-light, com ROE muito acima de 50% (trademap cita 68%, NÃO CONFIRMADO no release).
- **Owner Earnings 9**: lucro do 3T26 de **R$ 2,43 bi** (−5,1% a/a, +13% t/t, 8,6% acima do consenso); 9M26 R$ 6,80 bi, estável. Payout de 90–96% é **o modelo de negócio, não dividend trap** (Regra Suprema §3).
- **Gestão 6**: controle indireto estatal, via BB.
- **Preço vs. Valor 6**: P/L ≈ 7,6x. O risco está à frente: o guidance de prêmios da Brasilseg em 2026 passou para **−11% a −15%** (antes −3% a +2%); seguro rural −24,3% e prestamista −26,9% no 3T26 (Genial/brapi, nov/2026), com impacto esperado nos lucros de 2027–28 (BTG/Genial). O DY estimado para 2027 é de 9,5–9,8% (BTG/Itaú BBA, sem garantia).
- **Cerrado** `111111111110111`: falha o 12 (controle estatal).
- **CHEGOU A HORA DE COMPRAR BBSE3 PORQUE** o negócio segue excelente e o preço já desconta o ciclo ruim do agro. A compra é **em dose menor (teto 5%)**: o corte de prêmios vai aparecer no lucro de 2027 e o contágio do agro do BB é real.

### PSSA3 — Porto · Seguros / Auto e Patrimonial
- **Competência 8**: seguro auto e patrimonial, saúde, banco (cartão) e serviços.
- **Moat 7 (Medio)**: líder em auto, marca forte e rede de corretores. Concorrência relevante em saúde e crédito.
- **ROE/ROIC 7**: **ROAE recorrente 17,6%** no 3T26 (−5,4 p.p.); 20,7% contábil (revistaapolice/CQCS, 05/11/2026). A vertical Porto Seguro segue com ROAE de ~32%.
- **Owner Earnings 7**: lucro recorrente **R$ 713 mi (−14%)** com receita de R$ 11 bi (+10%). Porto Saúde lucrou R$ 84 mi (−34%) com sinistralidade de 82% (+4,7 p.p.); Porto Bank lucrou R$ 171 mi (−13%), com mais provisões.
- **Gestão 8**: conservadora (provisionou antes) e diversificada. A queda foi explicada pelo carrego baixo do IPCA e pelo crédito.
- **Preço vs. Valor 7**: P/L ≈ 7,4x e P/VP ≈ 1,6x para um ROE de 17–20%.
- **Cerrado** `101111111111111`: falha o 2 (margem líquida sobre receita < 10%, típico de seguradora).
- **CHEGOU A HORA DE COMPRAR PSSA3 PORQUE** a queda do lucro é de ciclo (saúde e crédito) e não do negócio principal, que segue com ROAE de ~32%. Com P/L de ~7x, o preço paga a espera. A compra é gradual, com teto de 6% até a sinistralidade de saúde estabilizar.

### EGIE3 — Engie Brasil · Energia Elétrica / Geração
- **Competência 9**: maior geradora privada, com contratos longos indexados.
- **Moat 7 (Medio)**: concessões e PPAs; a regulação protege, mas não dá poder de preço.
- **ROE/ROIC 6**: ROE 5a alto (28%), mas **dívida líquida de R$ 25,28 bi (+3,1% a/a)**, 53% em IPCA e 41% em CDI (Genial, nov/2026). A alavancagem está acima de 2,5x; valor exato NÃO CONFIRMADO (o trademap mostra 13x, erro evidente).
- **Owner Earnings 5**: lucro contábil R$ 711 mi (−3,7%) e ajustado R$ 716 mi (−2,1%), pressionados por despesa financeira e pela depreciação das usinas novas; o capex consome caixa.
- **Gestão 8**: controlador privado (grupo Engie) disciplinado, mas está avaliando incorporar 40% de Jirau, o que traz mais complexidade e mais dívida.
- **Preço vs. Valor 6**: P/L ≈ 9,3x, mas DY ≈ 3,9% no DPA do preço-base, baixo para uma elétrica.
- **Cerrado** `110111111111111`: falha o 3 (dívida > 2,5x EBITDA).
- **AGUARDAR EGIE3 PORQUE** o ciclo de investimento ainda está consumindo margem e caixa, e o lucro não cresce. Continua no núcleo pela perenidade das concessões, com teto reduzido a 5% até a desalavancagem aparecer.

### KLBN4 — Klabin PN · Papel e Celulose / Papel e Embalagens
- **Competência 7**: florestas próprias, celulose fibra curta e longa, papelão e embalagens.
- **Moat 7 (Medio)**: custo florestal, integração e liderança em embalagens; parte do resultado é commodity.
- **ROE/ROIC 4**: ROE 12m ≈ 8,9% (LPA/VPA do preço-base); lucro do 3T26 **R$ 393 mi (−18%)**, EBITDA ajustado R$ 1,856 bi (−12%), margem 33% (Investidor10/euqueroinvestir, nov/2026).
- **Owner Earnings 3**: FCF do 3T26 **≈ zero (−R$ 1 mi, segundo o JPMorgan citado pelo bpmoney, NÃO CONFIRMADO no release)**; o real forte e os custos pesaram.
- **Gestão 6**: **Dív. líq./EBITDA 3,3x** (3,6x um ano antes; subiu de 3,2x no 2T26). Dívida líquida de R$ 23,98 bi (−8% a/a). Alongou os financiamentos do Puma II (A-Loan 2032→2034; B-Loan 2029→2033). Dividendos de R$ 278 mi (15% do EBITDA, dentro da política de 10–20%). Valor por ação do KLBN4 NÃO CONFIRMADO.
- **Preço vs. Valor 6**: P/VP ≈ 1,9x sobre um lucro deprimido.
- **Cerrado** `100001111111101`: falham o 2, 3, 4, 5 e 14 (cíclica).
- **Status: Saudável.** É endividamento pós-investimento, com cronograma alongado: não é "o bicho pegou".
- **AGUARDAR KLBN4 PORQUE** a desalavancagem parou no trimestre (3,2x → 3,3x) e o FCF zerou. O teto de 3% reflete prudência, não abandono: sobe quando a alavancagem ficar abaixo de 3x com FCF positivo.

### CMIG4 — Cemig PN · Energia Elétrica / Integrada (MG)
- **Competência 6**: distribuição, geração e transmissão em MG; o resultado oscila com itens não recorrentes.
- **Moat 6 (Medio)**: concessão de distribuição é monopólio regional, mas as concessões de geração estão vencendo.
- **ROE/ROIC 6**: lucro contábil **R$ 1,72 bi (+115%)**, inflado pela reversão de provisões (R$ 774,6 mi); **ajustado R$ 922,8 mi (+18%)**, abaixo do ajustado de R$ 1,12 bi do 2T26 (Diário do Comércio/euqueroinvestir, nov/2026).
- **Owner Earnings 6**: Cemig D com EBITDA ajustado +50% (reajuste de 6,5% desde 28/05/2026); dividendos do 3T26 NÃO CONFIRMADOS.
- **Gestão 5**: controlador estadual com histórico de interferência; política de dividendos generosa, mas a destinação do caixa depende da política estadual.
- **Preço vs. Valor 7**: P/L ≈ 8,5x e DY ≈ 9% no preço-base.
- **Cerrado** `111111111000110`: falham o 10, 11, 12 e 15.
- **Status: Saudável.**
- **AGUARDAR CMIG4 PORQUE** o lucro do trimestre é em boa parte contábil (reversão de provisão) e o ajustado caiu na comparação trimestral. É boa geradora de dividendos para peso pequeno (3,5%), não para núcleo.

### BBAS3 — Banco do Brasil · Bancos / Varejo, Agro e Governo
- **Competência 7**: banco universal, fácil de entender, mas com ciclo de crédito agro e política de crédito sujeita ao governo.
- **Moat 5 (Fraco)**: tem escala e domínio no agro, mas o moat não protegeu do ciclo.
- **ROE/ROIC 2**: **ROE de 2,8% no 3T26** (8,4% um ano antes); lucro ajustado **R$ 1,27 bi (−66,5%)**; guidance de 2026 cortado de R$ 18–22 bi para **R$ 9–11 bi**; inadimplência agro acima de 90 dias em **6,92%**, carteira total em 6,08% (Bloomberg Línea/acionista, nov/2026). O banco avisa que vem mais provisão no 4T26.
- **Owner Earnings 3**: **payout reduzido ao mínimo de 25%**, sem dividendos intermediários em 2027 (bpmoney).
- **Gestão 3**: renegociações via MP 1.376 abaixo do esperado; uso político do crédito.
- **Preço vs. Valor 6**: P/VP ≈ 0,5x, barato por motivo real. ⚠ **Para o card 03:** o LPA de 2,21 em `premissas.json` é **incompatível** com o guidance novo (R$ 9–11 bi ÷ ~5,7 bi de ações ≈ R$ 1,6–1,9; NÃO CONFIRMADO).
- **Cerrado** `110011111010110`: **muda o 3 para 0**, porque o capital principal de 10,80% está abaixo da folga exigida (Basileia total > 13% NÃO CONFIRMADA). Falham também o 4, 10, 12 e 15.
- **Status: Saudável** (calibrado). Não é quebra: lucro positivo, controle da União, capital acima do mínimo regulatório.
- **AGUARDAR BBAS3 PORQUE** o pior do agro ainda não passou (o banco avisa provisão extra no 4T26) e o dividendo caiu ao mínimo. O teto é de 2%: a posição é mantida, mas o aporte espera dois trimestres de inadimplência agro em queda.

### BBDC3 — Bradesco ON · Bancos / Varejo e Atacado
- **Competência 8**: banco e seguradora (o grupo segurador lucrou R$ 2,9 bi, com ROAE de 22%).
- **Moat 6 (Medio)**: escala de distribuição e o braço de seguros; perdeu eficiência na última década.
- **ROE/ROIC 6**: **ROAE 15,6%** (16,1% sem o aumento de capital); lucro recorrente **R$ 7,11 bi (+14,6%)**, levemente abaixo do consenso; ROE 5a de 12,8% (Seu Dinheiro/Bloomberg Línea, 23/10/2026).
- **Owner Earnings 6**: inadimplência acima de 90 dias em **4,6%** (4,1% um ano antes); provisões de R$ 10,6 bi (+24,3%). Parte da alta vem de linhas com garantia federal, que exigem menos provisão.
- **Gestão 6**: o turnaround está entregando, mas devagar; o BB-BI chamou o trimestre de "mais negativo que neutro".
- **Preço vs. Valor 7**: P/VP ≈ 0,76x e P/L ≈ 5,6x.
- **Cerrado** `001011111011111`: **revisões**: 2 → 0 (índice de eficiência acima de 45%, NÃO CONFIRMADO no release), 4 → 0 (lucro caiu de 2021 a 2023: não é estável em 5 anos), 10 → 0 (moat Medio, não "claro").
- **AGUARDAR BBDC3 PORQUE** o crédito voltou a piorar antes de o ROE passar com folga de 15%. Teto de 3% até duas leituras limpas de ROAE acima de 16% com inadimplência estável.

### VALE3 — Vale · Mineração / Minério de Ferro
- **Competência 7**: minério de ferro de alto teor e metais básicos; preço definido pela China.
- **Moat 7 (Medio)**: Carajás é ativo de classe mundial e de custo baixo; mesmo assim, é tomadora de preço.
- **ROE/ROIC 6**: lucro **US$ 1,255 bi (−53% a/a, −9% t/t)**, abaixo do esperado (US$ 1,5 bi); EBITDA proforma US$ 3,51 bi (−20%) (Seu Dinheiro/Investidor10, 29/10/2026).
- **Owner Earnings 6**: FCF recorrente de US$ 1,4 bi (outra fonte cita US$ 2,2 bi total; divergência NÃO CONFIRMADA).
- **Gestão 5**: **dívida líquida expandida de US$ 16,41 bi**, acima dos US$ 15 bi, o que reduz a chance de dividendo extra; prioriza recompra. Passivos de Mariana e Brumadinho e histórico de pressão política na sucessão.
- **Preço vs. Valor 7**: P/L ≈ 9,8x e P/VP ≈ 1,3x no preço-base; o LPA é de pico ou vale conforme o ciclo.
- **Cerrado** `111000111110100`: falham o 4, 5, 6, 12, 14 e 15. O 12 fica em 0 mesmo sem controle estatal, pelo histórico de pressão do governo sobre a sucessão do CEO em 2024.
- **Status: Saudável.**
- **AGUARDAR VALE3 PORQUE** o lucro ainda está descendo com o minério e a dívida expandida acima de US$ 15 bi tira o dividendo extra do horizonte. Compra só em fundo de ciclo, com teto de 3%.

### FLRY3 — Fleury · Saúde / Medicina Diagnóstica
- **Competência 7**: medicina diagnóstica B2C e B2B; demanda perene e envelhecimento populacional.
- **Moat 6 (Medio)**: marca premium e escala pós-Pardini; o setor é competitivo e os planos de saúde pressionam preço.
- **ROE/ROIC 7**: **ROIC 18,7%** (ex-mais-valia do Pardini); lucro **R$ 264,3 mi (+42,9%)**, acima do consenso de R$ 242 mi. Agora confirmado em várias fontes (brapi, visnoinvest, Rio Times, acionista, nov/2026), o que remove a ressalva de fonte única do mês passado.
- **Owner Earnings 6**: EBITDA R$ 672 mi (margem 27,1%); receita bruta +13,3% (+9,9% orgânico). A margem líquida foi de **10,6%**, contra 8,4% um ano antes.
- **Gestão 7**: integração do Pardini entregando sinergia; aquisições seletivas.
- **Preço vs. Valor 7**: P/L ≈ 15,6x com lucro acelerando.
- **Cerrado** `001111011111111`: o 2 fica em 0 (a margem de 12 meses ainda não passou de 10% com consistência; NÃO CONFIRMADO).
- **CHEGOU A HORA DE COMPRAR FLRY3 PORQUE** a tese de sinergia do Pardini saiu do papel (ROIC 18,7% e lucro +43%) e o preço ainda não reflete. A dose é pequena (teto 3,5%) porque o ROE de 5 anos segue abaixo de 15%.

### PETR4 — Petrobras PN · Petróleo e Gás / Integrada
- **Competência 6**: o pré-sal é simples de entender; a política de preços e a de investimento, não.
- **Moat 6 (Medio)**: o custo de extração do pré-sal é vantagem real; mesmo assim, é tomadora de preço do Brent.
- **ROE/ROIC 7**: lucro **R$ 39,8 bi (+21,5%)**; sem eventos exclusivos, R$ 47,9 bi (+68%); **Dív. líq./EBITDA 1,0x** (dívida líquida de US$ 57,8 bi, −4,2% t/t); produção de 3,51 MMboe/d (CNN Brasil/Investidor10, nov/2026).
- **Owner Earnings 7**: fluxo de caixa operacional de R$ 61,8 bi contra capex de R$ 33 bi.
- **Gestão 3**: em resposta a ofício da CVM (29/10), a empresa admitiu manter preços "em níveis controlados" com subvenção do governo e avalia um "ajuste conjuntural" na estratégia comercial (Eixos/acionista, nov/2026). Os dividendos de R$ 15,3–15,6 bi decepcionaram parte do mercado, e há divergência entre os anúncios de 10/11 e 23/11 (NÃO CONFIRMADO se é retificação).
- **Preço vs. Valor 7**: P/L ≈ 5,1x e DY ≈ 9%.
- **Cerrado** `111000111110100`: falham o 4, 5, 6 (prejuízos e falta de dividendos em 2015–17), 12, 14 e 15.
- **Status: Saudável** (calibrado, risco alto).
- **AGUARDAR PETR4 PORQUE** a política de preços voltou a ser negociada com o controlador. O caixa é excelente, mas o acionista minoritário não manda nele. A posição fica como proteção cambial e de petróleo, com teto de 2%.

### SAPR4 — Sanepar PN · Saneamento / Estadual (PR)
- **Competência 8**: água e esgoto no Paraná, com tarifa regulada pela Agepar.
- **Moat 7 (Medio)**: monopólio regional com contratos de programa; o risco regulatório é estadual.
- **ROE/ROIC 5**: 3T26 com lucro de **R$ 302,6 mi (+22,8%)**, ajustado R$ 398 mi (+52,1%), margem EBITDA 37,7%; mas o **9M26 lucrou só R$ 150,1 mi (−91%)**, por causa do prejuízo de R$ 505 mi do 2T26 (devolução do precatório à tarifa) (AEN-PR/Genial, nov/2026).
- **Owner Earnings 5**: **sem JCP no 1S26**, por decisão prudencial; investimentos −24,6% no 3T26.
- **Gestão 5**: controle estadual; a Agepar destinou 100% do precatório à modicidade tarifária.
- **Preço vs. Valor 7**: P/VP ≈ 0,8x.
- **Cerrado** `011011011110011`: **revisão**: 4 → 0 (lucro de 2026 cai 91%, não é estável). Falham também o 1 (auto), 7, 12 e 13.
- **Status: Saudável.** O prejuízo foi pontual e o 3T26 já voltou a lucrar.
- **AGUARDAR SAPR4 PORQUE** o retorno do JCP e o próximo ciclo tarifário ainda não estão definidos. O monopólio é bom e o preço (P/VP 0,8) é convidativo, mas o regulador estadual mostrou que pode tirar valor do acionista. Teto de 3%.

### ALUP4 — Alupar PN · Energia Elétrica / Transmissão
- **Competência 7**: transmissão com RAP indexada, mais geração; previsível.
- **Moat 7 (Medio)**: concessões de 30 anos com receita contratada.
- **ROE/ROIC 5**: lucro IFRS **R$ 133,5 mi (−72,7%)**, pela base alta de 2025 (TNE); regulatório R$ 214,2 mi (−2,6%); 9M26 R$ 1,26 bi (−3,1%) (cenarioenergia/visnoinvest, nov/2026).
- **Owner Earnings 5**: **dívida líquida de R$ 9,7 bi (+5,3%)**, com Dív. líq./EBITDA de 3,1x (IFRS) e 3,2x (regulatório); dividendos intercalares de R$ 69,2 mi.
- **Gestão 7**: controlador privado com bom histórico de construir no prazo; expansão na América Latina aumenta o risco.
- **Preço vs. Valor 6**: P/VP ≈ 1,1x e DY ≈ 3%; a PN tem baixa liquidez.
- **Cerrado** `110111010111011`: falham o 3, 7, 9 e 13.
- **AGUARDAR ALUP4 PORQUE** a alavancagem acima de 3x e o DY de ~3% não pagam o risco hoje. O teto é de 2,5% até a dívida voltar para perto de 2,5x com os projetos novos operando.

---

## 2. O que NÃO foi confirmado nesta rodada (para o card 03 e o 06)
1. Valores por ação dos proventos do 3T26 de KLBN4, CMIG4, EGIE3 e SAPR4.
2. BBSE3: prazo do acordo de exclusividade com o BB e ROE exato (o trademap cita 68%, fonte de baixa qualidade).
3. BBAS3: o LPA de 2,21 em `premissas.json` não bate com o guidance novo (R$ 9–11 bi).
4. EGIE3: Dív. líq./EBITDA exata do 3T26.
5. PETR4: os dois anúncios de remuneração (R$ 15,3 bi em 10/11 e R$ 15,6 bi em 23/11): retificação ou eventos distintos?
6. WEGE3: ROIC 33,2% x 33,6%. ABEV3: lucro normalizado de R$ 4,39 bi x R$ 4,27 bi.
7. BBDC3: índice de eficiência (critério 2 do Cerrado zerado por prudência).

## 3. Fontes (todas consultadas em 09/12/2026)
- Klabin: [Investidor10](https://investidor10.com.br/noticias/klabin-klbn11-lucro-cai-18-e-fica-em-r-393-milhoes-no-3t26-123562/), [BB Investalk](https://investalk.bb.com.br/noticias/mercado/KLBN11-bb-analisa-o-resultado-do-3T26), [Acionista](https://acionista.com.br/klbn11-receita-sobe-mas-dolar-e-despesas-pressionam-o-resultado-do-3t26/), [bpmoney](https://bpmoney.com.br/?p=431640)
- Cemig: [Diário do Comércio](https://diariodocomercio.com.br/negocios/lucro-cemig-terceiro-trimestre-2026/), [euqueroinvestir](https://euqueroinvestir.com/acoes/cemig-cmig4-lucro-3t26-resultados)
- Banco do Brasil: [Bloomberg Línea](https://www.bloomberglinea.com.br/negocios/bb-corta-pela-metade-previsao-de-lucro-e-reduz-dividendos-com-inadimplencia-no-agro/), [Acionista](https://acionista.com.br/banco-do-brasil-bbas3-lucro-ajustado-cai-665-no-3t26/), [bpmoney](https://bpmoney.com.br/?p=436001)
- WEG: [bpmoney](https://bpmoney.com.br/negocios/empresas-na-bolsa/weg-wege3-lucro-167-bilhao-3-trimestre-2026/), [Rankia](https://rankia.com.br/weg-lucro-3t26-1-67-bilhao-abaixo-consenso-exterior-62-5/), [Cenário Energia](https://cenarioenergia.com.br/2026/10/21/weg-lucra-r-167-bilhao-no-3t26-mas-margem-ebitda-recua/)
- Itaúsa: [AUVP Analítica](https://analitica.auvp.com.br/noticias/itausa-registra-lucro-recorrente-de-r-506-bi-no-3-tri-de-2026-impulsionada-por-itau-unibanco), [Acionista](https://acionista.com.br/lucro-recorde-e-divida-menor-marcam-balanco-do-3t26/), [Investidor10](https://investidor10.com.br/noticias/itausa-itsa4-supera-r-5-bilhoes-em-lucro-e-revela-os-destaques-do-trimestre-123790/)
- Ambev: [Investidor10](https://investidor10.com.br/noticias/ambev-abev3-lucra-r-4-4-bi-no-3t26-e-anuncia-recompra-de-acoes-123585/), [Mercado e Consumo](https://mercadoeconsumo.com.br/29/10/2026/mc-capital/lucro-liquido-da-ambev-no-3o-tri-soma-r-43-bi-alta-anual-de-143/), [bpmoney](https://bpmoney.com.br/?p=432274)
- Bradesco: [Seu Dinheiro](https://www.seudinheiro.com/2026/empresas/lucro-do-bradesco-bbdc4-no-3t26-rentabilidade-roe-calotes-podem-frear-a-virada-miql/), [Bloomberg Línea](https://www.bloomberglinea.com.br/negocios/lucro-do-bradesco-perde-folego-no-3-tri-com-alta-da-inadimplencia-e-das-provisoes/?outputType=amp), [BB Investalk](https://investalk.bb.com.br/noticias/mercado/BBDC3T26)
- Vale: [Seu Dinheiro](https://www.seudinheiro.com/2026/empresas/com-minerio-de-ferro-e-petroleo-jogando-contra-vale-vale3-ve-lucro-cair-54-para-us-1255-bilhao/), [Investidor10](https://investidor10.com.br/noticias/vale-vale3-lucra-us-1-25-bilhao-no-3t26-tombo-de-54-123604/), [brapi](https://brapi.dev/news/vale-poupa-us-3-bi-com-hedge-e-frete-e-acao-sobe-b85ee2dd)
- Engie: [Investidor10](https://investidor10.com.br/noticias/engie-brasil-egie3-lucra-r-711-milhoes-no-3t26-queda-de-3-7-123817/), [Genial](https://analisa.genialinvestimentos.com.br/analises-e-resultados/Engie-EGIE3--Resultado-3T26-UHE-Jirau-seja-bem-vinda), [Cenário Energia](https://cenarioenergia.com.br/2026/11/11/engie-brasil-amplia-receita-e-ebitda-no-3t26-mas-lucro-ajustado-recua-21/)
- Fleury: [brapi](https://brapi.dev/news/fleury-tem-lucro-de-r-264-3-mi-no-3t26-alta-de-20f8c423), [Rio Times](https://www.riotimesonline.com/brazil-fleury-profit-jumps-43-percent-third-quarter-2026/), [Acionista](https://acionista.com.br/3t26-flry3-dispara-429-enquanto-sbsp3-amarga-queda-de-357-no-lucro/)
- Porto: [CQCS](https://cqcs.com.br/noticia/porto-registra-lucro-liquido-recorrente-de-r-713-milhoes-no-terceiro-trimestre-de-2026/), [Revista Apólice](https://revistaapolice.com.br/2026/11/porto-registra-lucro-liquido-recorrente-de-r-713-milhoes-no-3o-tri-de-2026/), [Investidor10](https://investidor10.com.br/noticias/porto-seguro-pssa3-recua-mais-de-2-apos-resultado-do-3t26-veja-123706/)
- Petrobras: [CNN Brasil](https://www.cnnbrasil.com.br/infra/petrobras-tem-r-3975-bi-de-lucro-liquido-no-3o-tri-alta-de-215/), [Investidor10](https://investidor10.com.br/noticias/petrobras-petr4-lucra-de-r-39-8-bilhoes-no-3t26-salto-de-21-5-123814/), [Eixos](https://eixos.com.br/newsletters/comece-seu-dia/ao-admitir-possibilidade-de-ajuste-petrobras-indica-dificuldades-para-cumprir-politica-de-precos/), [Acionista](https://acionista.com.br/petrobras-petr4-esclarece-sobre-precos-de-combustiveis/), [B3 Bora Investir](https://borainvestir.b3.com.br/noticias/empresas/petrobras-aprova-pagamento-de-r-156-bilhoes-em-dividendos-extraordinarios/)
- BB Seguridade: [Investidor10](https://investidor10.com.br/noticias/lucro-da-bb-seguridade-bbse3-recua-5-1-no-3t26-para-r-2-43-bilhoes-123670/), [brapi](https://brapi.dev/news/lucro-da-bb-seguridade-supera-consenso-mas-projecao-da-brasilseg-e-cortada-bde74fc3), [Genial](https://analisa.genialinvestimentos.com.br/acoes/BBSE3/BB-Seguridade-BBSE3--Resultado-3T26-Financeiro-Ajuda-mas-Corte-no-Guidance-de-Premios-Pesa), [euqueroinvestir](https://euqueroinvestir.com/acoes/bb-seguridade-preocupa-em-2027-avalia-btg)
- Sanepar: [AEN-PR](https://www.parana.pr.gov.br/aen/Noticia/Lucro-da-Sanepar-cresce-228-e-atinge-R-303-milhoes-no-3o-trimestre), [Genial](https://analisa.genialinvestimentos.com.br/acoes/SAPR11/Sanepar-SAPR11--Resultado-3T26-Melhor-no-headline-do-que-no-operacional), [Economic News Brasil](https://economicnewsbrasil.com.br/2026/11/12/investimentos-sanepar-3t26/)
- Alupar: [Cenário Energia](https://cenarioenergia.com.br/2026/11/06/alupar-resultados-3t26-receita-regulatoria-investimentos-transmissao/), [visnoinvest](https://visnoinvest.com.br/news/16242/alupar-alup11-registra-lucro-de-r-1335-mi-no-3t26), [euqueroinvestir](https://euqueroinvestir.com/acoes/alupar-alup11-lucro-cai-3t26-receita-dividendos)

## 4. Bloco de dados (lido por `aplicar_pareceres.ps1`)
```json
{
  "card": "02",
  "data": "2026-12-09",
  "acoes": {
    "KLBN4": { "buffett": {"competencia":7,"moat":7,"roe_roic":4,"ownerEarnings":3,"gestao":6,"precoValor":6}, "notaBuffett": 5.5, "moatClasse": "Medio", "cerrado15": "100001111111101", "setor": "Papel e Celulose", "subsetor": "Papel e Embalagens", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR KLBN4 PORQUE a desalavancagem parou no 3T26 (3,2x para 3,3x) e o FCF zerou; divida e pos-investimento (Puma II), com vencimentos alongados para 2033-34, nao e Quarentena.", "consenso": { "tetoExposicaoPct": 3.0, "risco": "temporario", "racional": "Klabin esta mais endividada porque investiu no Puma II e vai colher na frente; alavancagem 3,3x e FCF zerado no 3T26 pedem prudencia, nao zeragem. Sobe para 4% com divida abaixo de 3x e FCF positivo." } },
    "CMIG4": { "buffett": {"competencia":6,"moat":6,"roe_roic":6,"ownerEarnings":6,"gestao":5,"precoValor":7}, "notaBuffett": 6.0, "moatClasse": "Medio", "cerrado15": "111111111000110", "setor": "Energia Elétrica", "subsetor": "Integrada (MG)", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR CMIG4 PORQUE o lucro do 3T26 (R$ 1,72 bi) foi inflado por reversao de provisao; o ajustado (R$ 922,8 mi) caiu frente ao 2T26 e o controlador estadual segue com historico de interferencia.", "consenso": { "tetoExposicaoPct": 3.5, "risco": "temporario", "racional": "Eletrica rentavel e boa pagadora, mas lucro com nao recorrente e governanca estadual: peso pequeno, nao bloqueio. Sobe se o ajustado crescer e a governanca melhorar." } },
    "BBAS3": { "buffett": {"competencia":7,"moat":5,"roe_roic":2,"ownerEarnings":3,"gestao":3,"precoValor":6}, "notaBuffett": 4.3, "moatClasse": "Fraco", "cerrado15": "110011111010110", "setor": "Bancos", "subsetor": "Varejo, Agro e Governo", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR BBAS3 PORQUE o ROE caiu a 2,8% no 3T26, o guidance de 2026 foi cortado pela metade (R$ 9-11 bi), a inadimplencia agro esta em 6,92% e o payout foi ao minimo de 25%; mas segue lucrativo e capitalizado, entao nao e Quarentena.", "consenso": { "tetoExposicaoPct": 2.0, "risco": "alto", "racional": "Banco barato por motivo real: ciclo de credito agro com mais provisao no 4T26 e uso politico. Continua lucrativo e com controle da Uniao, entao peso minimo de 2% em vez de zero; sobe com dois trimestres de inadimplencia agro em queda." } },
    "WEGE3": { "buffett": {"competencia":9,"moat":9,"roe_roic":10,"ownerEarnings":8,"gestao":9,"precoValor":4}, "notaBuffett": 8.2, "moatClasse": "Forte", "cerrado15": "111111011111111", "setor": "Bens de Capital", "subsetor": "Motores e Automacao", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR WEGE3 PORQUE e o melhor negocio da carteira (ROIC 33,2%, caixa liquido, 62,5% da receita no exterior), mas o P/L de ~33x embute crescimento que o 3T26 nao entregou (margem EBITDA 21,6%, lucro abaixo do consenso).", "consenso": { "tetoExposicaoPct": 7.0, "risco": "baixo", "racional": "Qualidade maxima (pilares 1-5 = 9,0) justifica teto alto no nucleo; o preco esticado fica a cargo do motor de valuation, e a compra vem em correcao." } },
    "ITSA4": { "buffett": {"competencia":8,"moat":8,"roe_roic":9,"ownerEarnings":8,"gestao":8,"precoValor":7}, "notaBuffett": 8.0, "moatClasse": "Forte", "cerrado15": "111111111111111", "setor": "Bancos", "subsetor": "Holding Financeira", "statusSugerido": "Saudável", "recomendacao": "COMPRAR", "porque": "CHEGOU A HORA DE COMPRAR ITSA4 PORQUE compra o Itau com desconto de holding, lucro recorrente recorde de R$ 5,06 bi (+25%), ROE recorrente de 21,1% e divida da holding em queda.", "consenso": { "tetoExposicaoPct": 8.0, "risco": "baixo", "racional": "Ancora do nucleo: ROE acima de 20%, Cerrado 15/15. O limite de 8% vem do teto de 15% do setor Bancos somado a BBDC3 e BBAS3." } },
    "ABEV3": { "buffett": {"competencia":9,"moat":9,"roe_roic":7,"ownerEarnings":9,"gestao":8,"precoValor":6}, "notaBuffett": 8.0, "moatClasse": "Forte", "cerrado15": "111111011111111", "setor": "Bebidas", "subsetor": "Cervejas", "statusSugerido": "Saudável", "recomendacao": "COMPRAR", "porque": "CHEGOU A HORA DE COMPRAR ABEV3 PORQUE o lucro ajustado cresceu 14,3% (LPA +15,4%) com caixa liquido e recompra de ate 190 mi de acoes; e um negocio maravilhoso a preco justo, comprado aos poucos porque o volume de cerveja no Brasil esta fraco (+0,5%).", "consenso": { "tetoExposicaoPct": 6.0, "risco": "baixo", "racional": "Moat forte e caixa abundante merecem o nucleo; teto de 6% (nao 8%) porque o preco e justo, nao barato, e o volume Brasil esta parado." } },
    "BBDC3": { "buffett": {"competencia":8,"moat":6,"roe_roic":6,"ownerEarnings":6,"gestao":6,"precoValor":7}, "notaBuffett": 6.5, "moatClasse": "Medio", "cerrado15": "001011111011111", "setor": "Bancos", "subsetor": "Varejo e Atacado", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR BBDC3 PORQUE o ROAE de 15,6% ainda nao tem folga e a inadimplencia subiu para 4,6% com provisoes +24,3%; o turnaround avanca, mas devagar.", "consenso": { "tetoExposicaoPct": 3.0, "risco": "temporario", "racional": "Turnaround real e preco baixo (P/VP ~0,76x), mas o ciclo de credito voltou a piorar: 3% ate duas leituras de ROAE acima de 16% com inadimplencia estavel." } },
    "VALE3": { "buffett": {"competencia":7,"moat":7,"roe_roic":6,"ownerEarnings":6,"gestao":5,"precoValor":7}, "notaBuffett": 6.3, "moatClasse": "Medio", "cerrado15": "111000111110100", "setor": "Mineração", "subsetor": "Minerio de Ferro", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR VALE3 PORQUE o lucro caiu 53% no 3T26 (US$ 1,255 bi) e a divida liquida expandida de US$ 16,4 bi, acima de US$ 15 bi, tira o dividendo extraordinario do horizonte; compra so em fundo de ciclo.", "consenso": { "tetoExposicaoPct": 3.0, "risco": "temporario", "racional": "Ativo de classe mundial e custo baixo, mas ciclica no vale do ciclo, com passivos de Mariana e Brumadinho: 3%. Sobe quando a divida expandida voltar abaixo de US$ 15 bi." } },
    "EGIE3": { "buffett": {"competencia":9,"moat":7,"roe_roic":6,"ownerEarnings":5,"gestao":8,"precoValor":6}, "notaBuffett": 6.8, "moatClasse": "Medio", "cerrado15": "110111111111111", "setor": "Energia Elétrica", "subsetor": "Geracao", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR EGIE3 PORQUE o ciclo de investimentos elevou a divida liquida a R$ 25,3 bi e o lucro ajustado caiu 2,1% no 3T26; segue no nucleo pela perenidade das concessoes, mas hoje nao sustenta nota 8.", "consenso": { "tetoExposicaoPct": 5.0, "risco": "temporario", "racional": "Concessoes perenes e controlador disciplinado mantem a Engie no nucleo, no piso de 5%, porque a alavancagem do capex (Jirau, transmissao) esta comendo margem. Volta a 6-7% com desalavancagem." } },
    "FLRY3": { "buffett": {"competencia":7,"moat":6,"roe_roic":7,"ownerEarnings":6,"gestao":7,"precoValor":7}, "notaBuffett": 6.7, "moatClasse": "Medio", "cerrado15": "001111011111111", "setor": "Saúde", "subsetor": "Medicina Diagnostica", "statusSugerido": "Saudável", "recomendacao": "COMPRAR", "porque": "CHEGOU A HORA DE COMPRAR FLRY3 PORQUE a sinergia do Pardini saiu do papel (ROIC 18,7%, lucro +42,9%, margem liquida 10,6%) e o preco ainda nao reflete; dose pequena porque o ROE de 5 anos segue abaixo de 15%.", "consenso": { "tetoExposicaoPct": 3.5, "risco": "temporario", "racional": "Retomada confirmada em varias fontes; o retorno historico ainda esta abaixo da regua, entao 3,5%. Sobe para 4% se a margem liquida acima de 10% se repetir no 4T26." } },
    "PSSA3": { "buffett": {"competencia":8,"moat":7,"roe_roic":7,"ownerEarnings":7,"gestao":8,"precoValor":7}, "notaBuffett": 7.3, "moatClasse": "Medio", "cerrado15": "101111111111111", "setor": "Seguros", "subsetor": "Auto e Patrimonial", "statusSugerido": "Saudável", "recomendacao": "COMPRAR", "porque": "CHEGOU A HORA DE COMPRAR PSSA3 PORQUE a queda de 14% no lucro recorrente vem de saude (sinistralidade 82%) e credito, nao do seguro auto, que segue com ROAE de ~32%; com P/L de ~7x, o preco paga a espera.", "consenso": { "tetoExposicaoPct": 6.0, "risco": "temporario", "racional": "Lider de seguros com gestao conservadora; payout alto e do modelo asset-light, nao trap. Teto de 6% ate a sinistralidade de saude e a PDD do banco estabilizarem; volta a 7% depois." } },
    "PETR4": { "buffett": {"competencia":6,"moat":6,"roe_roic":7,"ownerEarnings":7,"gestao":3,"precoValor":7}, "notaBuffett": 6.0, "moatClasse": "Medio", "cerrado15": "111000111110100", "setor": "Petróleo e Gás", "subsetor": "Integrada", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR PETR4 PORQUE, apesar do lucro de R$ 39,8 bi e da divida liquida/EBITDA de 1,0x, a empresa admitiu a CVM manter precos controlados com subvencao do governo e avalia ajuste conjuntural na politica de precos.", "consenso": { "tetoExposicaoPct": 2.0, "risco": "alto", "racional": "Pre-sal de custo baixo e caixa enorme, mas o minoritario nao controla o destino do caixa: 2% como protecao de petroleo e cambio, nao aposta." } },
    "BBSE3": { "buffett": {"competencia":8,"moat":8,"roe_roic":9,"ownerEarnings":9,"gestao":6,"precoValor":6}, "notaBuffett": 7.7, "moatClasse": "Forte", "cerrado15": "111111111110111", "setor": "Seguros", "subsetor": "Bancassurance", "statusSugerido": "Saudável", "recomendacao": "COMPRAR", "porque": "CHEGOU A HORA DE COMPRAR BBSE3 PORQUE o negocio asset-light segue excelente (lucro de R$ 2,43 bi no 3T26, acima do consenso; payout de 90-96% e o modelo, nao trap) e o preco (P/L ~7,6x) ja desconta o ciclo ruim do agro; dose menor porque o corte do guidance de premios (-11% a -15%) pesa em 2027-28.", "consenso": { "tetoExposicaoPct": 5.0, "risco": "temporario", "racional": "Qualidade de nucleo (pilares 1-5 = 8,0), mas dependencia do canal BB e queda de premios rural e prestamista: 5% agora, volta a 6-7% quando os premios voltarem a crescer." } },
    "SAPR4": { "buffett": {"competencia":8,"moat":7,"roe_roic":5,"ownerEarnings":5,"gestao":5,"precoValor":7}, "notaBuffett": 6.2, "moatClasse": "Medio", "cerrado15": "011011011110011", "setor": "Saneamento", "subsetor": "Estadual (PR)", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR SAPR4 PORQUE, apesar do lucro de R$ 302,6 mi (+22,8%) no 3T26, o 9M26 caiu 91% com a devolucao do precatorio, nao houve JCP no 1S26 e o proximo ciclo tarifario da Agepar nao esta definido.", "consenso": { "tetoExposicaoPct": 3.0, "risco": "temporario", "racional": "Monopolio regional barato (P/VP ~0,8x), mas o regulador estadual mostrou que pode tirar valor do acionista: 3% ate o JCP voltar e a revisao tarifaria ficar clara." } },
    "ALUP4": { "buffett": {"competencia":7,"moat":7,"roe_roic":5,"ownerEarnings":5,"gestao":7,"precoValor":6}, "notaBuffett": 6.2, "moatClasse": "Medio", "cerrado15": "110111010111011", "setor": "Energia Elétrica", "subsetor": "Transmissao", "statusSugerido": "Saudável", "recomendacao": "AGUARDAR", "porque": "AGUARDAR ALUP4 PORQUE a divida liquida subiu para R$ 9,7 bi (3,1x EBITDA) e o DY de ~3% nao paga o risco, com a PN pouco liquida.", "consenso": { "tetoExposicaoPct": 2.5, "risco": "temporario", "racional": "Transmissao com RAP indexada e bom construtor, mas alavancada pela expansao: 2,5% ate a divida voltar para perto de 2,5x com os projetos operando." } }
  }
}
```
## FIM DO PARECER
