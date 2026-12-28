# Ataque dos EUA a Cuba: efeito nos FI-Infra (Ponte, especialista de FI-Infra e Fiagro, 28/12/2026)

Cobertura (todos no radar, saldo R$ 0,00): **CDII11** (CDI), **JURO11** (IPCA), **IFRI11** (monitorado, entra se P/VP < 1).
Base de fatos: ficha do Arauto e quadro do Rigel de hoje (06h41–06h43 BRT). Preços dos fundos são de **23/12/2026, antes do ataque** (B3 abre às 10h); nenhum número abaixo mede o pregão de hoje.

## Resposta curta
Os três fundos só têm **debêntures de empresas brasileiras, em reais**, mais caixa. Nenhum devedor tem negócio declarado em Cuba, no Caribe ou nos EUA nos relatórios. No cenário base (ataque isolado, petróleo parado, dólar parado) o efeito é **quase nulo** para os três. O risco só aparece num cenário de escalada, e pelo caminho dos **juros brasileiros e do fluxo de resgates**, não pela guerra em si. O JURO11 é o mais sensível; CDII11 e IFRI11 têm proteção total contra juros.

## Fatos de base que uso (documento oficial)
| Item | CDII11 | JURO11 | IFRI11 | Fonte e data |
|---|---|---|---|---|
| O que carrega | 92% debêntures, 8% caixa | 93% debêntures, 7% caixa | debêntures + 3,6% FIDC Pirineus | Relatórios de nov/2026 (Sparta; carta Itaú), lidos inteiros em 26/12 |
| Risco de juros | **hedge total para CDI** | IPCA, **duration de juros 3,0 anos** (hedge parcial) | **hedge para CDI** | idem |
| Duration de crédito | 5,4 anos | 5,7 anos | 5,25 anos | idem |
| Óleo e Gás na carteira | **7%** | **9%** | ~5% (gráfico de setor, leitura ambígua do layout) | gráfico "Alocação por setor", nov/2026 |
| Quem é o Óleo e Gás | Vibra (~1,7% somando 3 séries), NTS gasoduto (~0,7%), Brava (~0,5%) | Vibra (~3,0% somando 3 séries), Brava (~0,6%), NTS (~0,8%), Compass (0,1%) | Brava (1,75%), Vibra (1,37%), PetroReconcavo (~0,8%), NTS | CDII11/JURO11: tabela de ativos do relatório (pdftotext; a tabela desalinha códigos, pesos por linha a conferir; os nomes somam menos que o gráfico do setor). IFRI11: `analises/IFRI11.json` (extração por coordenadas) |
| Energia (geração + distribuição + transmissão) | ~55% | ~55% | ~23% | gráfico de setor, nov/2026 |
| Portos / aeroportos / ferrovias | 2% / 1% / 4% | 1% / 1% / 3% | ~0,3% / 2% / 1% | idem |
| Cota patrimonial (VP) | R$ 98,49 (22/12) | R$ 101,49 (22/12) | R$ 91,84 (23/12) | CVM, informe diário (lido em 26/12) |
| Preço (23/12) e P/VP | R$ 90,53 · **0,919** | R$ 93,30 · **0,919** | R$ 85,50 · **0,931** | Yahoo (quadro do Rigel) ÷ VP da CVM |
| Folga até a trava P/VP > 1,00 | +8,8% | +8,8% | +7,4% | cálculo do Ponte |

Contexto macro do quadro do Rigel: Selic 13,75% (BCB SGS 432); Brent fev/27 US$ 90,77 (−0,03%); dólar offshore R$ 5,6483 (+0,05%); DI futuro "sem dado" até a B3 abrir.

## Ativo por ativo

### CDII11 (Sparta, CDI + spread)
1. **Efeito:** quase não muda.
2. **Caminho:** (a) juros: neutro, o hedge total troca o juro real das debêntures por CDI; (b) petróleo: os 7% de Óleo e Gás são distribuição de combustível (Vibra), gasoduto regulado (NTS) e um produtor pequeno (Brava). Petróleo mais caro tende a **ajudar** o crédito da Brava e é neutro para NTS (tarifa regulada); para a Vibra o efeito é misto (repassa preço, mas precisa de mais capital de giro); (c) spread de crédito/fluxo: o único canal que importa. Um susto global que aumente os resgates dos FI-Infra abertos alarga o spread, e o fundo marca a carteira para baixo.
3. **Quanto pesa:** base = **pequeno** (Brent e dólar parados, nada de bloqueio). Escalada = **médio**. Regra de bolso (duration de crédito 5,4 anos): cada +0,5 p.p. de spread ≈ −2,7% na cota patrimonial (cálculo do Ponte, aproximação linear). Em contrapartida, se a escalada atrasar os cortes da Selic, a renda (CDI + spread) fica alta por mais tempo, o que **ajuda**.
4. **Recomendação/teto/plano:** **não muda**. Consenso de 2%, em parcelas, **primeira só depois do VP de dezembro** (relatório da gestora, meados de janeiro). O ataque não traz fato novo de crédito.
5. **Oportunidade:** se a escalada derrubar o preço sem tocar na carteira, o desconto cresce (P/VP 0,88 ≈ preço de R$ 86,70 com o VP de 22/12) e a parcela do plano sai mais barata. **Risco:** spread abrindo mais uma rodada (dezembro já tinha resgates altos previstos pela própria Sparta).
6. **Vigiar:** spread do IDA-IPCA Infraestrutura (ANBIMA) abrindo mais de 0,3 p.p. no mês; cota patrimonial diária na CVM caindo mais de 1% numa semana; relatório de dezembro (resgates da indústria e guidance do 1S27).
7. **Não confirmado:** se algum devedor tem dívida em dólar sem proteção (o relatório não informa por emissor; não procurei nos balanços de cada devedor hoje); peso exato de cada série (tabela desalinhada).

### JURO11 (Sparta, IPCA + spread)
1. **Efeito:** quase não muda no base; **atrapalha** na escalada.
2. **Caminho:** (a) **juros reais do Brasil**: é o único dos três sem hedge total (duration de juros 3,0 anos). Escalada → dólar e petróleo sobem → expectativa de inflação e NTN-B sobem → a cota perde na marcação; (b) **IPCA**: inflação maior aumenta o carrego nominal (IPCA + 9,3%), o que ajuda a renda depois; (c) petróleo: Óleo e Gás 9% (Vibra, Brava, NTS, Compass), mesma leitura do CDII11; (d) spread/fluxo igual ao CDII11.
3. **Quanto pesa:** base = **pequeno**. Escalada = **médio**. Aproximação do Ponte: +0,5 p.p. na NTN-B de 3 anos ≈ −1,5% na cota; com o VP de R$ 101,49 (22/12) isso leva a cota para perto de **R$ 99,97**, abaixo dos R$ 100 que a gestora usa como referência para distribuir. Ou seja: na escalada, o risco concreto é **a distribuição voltar a zero** (novembro já pagou R$ 0,00), não perda de crédito.
4. **Recomendação/teto/plano:** **não muda**: AGUARDAR, teto 1%. O gatilho de subida continua o do 06 (duas distribuições seguidas de R$ 0,75 ou mais), e a escalada empurra esse gatilho para mais longe.
5. **Oportunidade:** se a NTN-B abrir por susto e depois fechar, quem entrar no pico ganha a volta (duration 3,0 anos). Mas a casa já trava juro real no Tesouro IPCA+ 2032, sem risco de crédito. **Risco:** cota abaixo de R$ 100 por mais meses = renda irregular.
6. **Vigiar:** NTN-B 2030/2032 na base do Tesouro (hoje perto de IPCA + 7,1% a 7,4%, base de 23/12) subindo mais de 0,3 p.p.; cota patrimonial diária da CVM abaixo de R$ 100; anúncio de distribuição de dezembro (pago em janeiro).
7. **Não confirmado:** tamanho exato do hedge parcial hoje (o relatório de nov fala em redução do hedge em outubro, sem número de dezembro); exposição em dólar dos devedores.

### IFRI11 (Itaú, CDI + spread; monitorado)
1. **Efeito:** quase não muda.
2. **Caminho:** igual ao CDII11 (hedge para CDI). Óleo e Gás ~5%, com mais produtor de petróleo do que os outros dois (Brava, PetroReconcavo), o que é levemente **positivo** com petróleo alto. O ponto fraco do fundo continua outro: FIDC Pirineus (3,6%), Águas do Rio, CEEE G (CCC+), que não têm nada a ver com Cuba.
3. **Quanto pesa:** base = **pequeno**. Escalada = **médio** pelo spread (duration de crédito 5,25 anos: +0,5 p.p. ≈ −2,6%).
4. **Recomendação/teto/plano:** **não muda**: AGUARDAR, dose mínima de 0,5% se o CEO incluir. P/VP 0,931 continua abaixo de 1, mas o problema é a cota patrimonial que encolheu 12% em 12 meses, não o preço.
5. **Oportunidade:** nenhuma específica do evento. **Risco:** o mesmo do CDII11, com carteira de qualidade menor (AAA ~20% contra 66,9% do CDII11).
6. **Vigiar:** cota patrimonial diária na CVM (queda sem explicação, como a de 03/12); carta de dezembro.
7. **Não confirmado:** peso exato do setor Óleo e Gás (o gráfico sai ambíguo no texto do PDF).

## Cenário de escalada (resumo para a mesa 04 e o 06)
Escalada = retaliação de Cuba, segunda onda dos EUA, bloqueio naval, Rússia envolvida, Brent sustentado acima de US$ 100.
- **Nenhum devedor dos três fundos depende de rota no Caribe ou no Golfo do México** pelo que os relatórios mostram; o efeito chega só via preços no Brasil.
- Ordem de sensibilidade: **JURO11 > CDII11 ≈ IFRI11**. O JURO11 sofre com NTN-B subindo; CDII11 e IFRI11 só com spread.
- Petróleo alto é **levemente bom** para os produtores na carteira (Brava, PetroReconcavo), e Selic alta por mais tempo é **boa** para a renda dos fundos em CDI.
- A trava P/VP > 1,00 não é ameaçada: escalada derruba preço, não sobe (folga de 7% a 9%).

## Proposta ao Comitê
Nenhuma mudança de teto, consenso, recomendação ou plano. O ataque não altera crédito, VP nem distribuição de nenhum dos três. Se a escalada vier e o preço do CDII11 cair sem notícia de crédito, a primeira parcela pode ser **antecipada** em vez de esperar o VP de dezembro, desde que a cota patrimonial diária da CVM não tenha caído junto (decisão da mesa 04/06, não minha).

## Onde procurei
Relatórios oficiais de nov/2026 (Sparta: CDII11 e JURO11; carta Itaú: IFRI11) já baixados em `%LOCALAPPDATA%/HoldingPP/pdfs/` (gráficos de setor e tabela de ativos); `analises/CDII11.json`, `analises/JURO11.json`, `analises/IFRI11.json`; `premissas.json` (consenso, só leitura); `pareceres/parecer_06_advogado.md`; minha memória `conhecimento/fii-infra.md` (VP da CVM de 22–23/12). Não abri notícias (regra da ordem). Não há relatório de dezembro publicado ainda.

## FIM DO PARECER
