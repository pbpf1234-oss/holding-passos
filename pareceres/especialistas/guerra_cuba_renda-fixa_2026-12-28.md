# Ataque dos EUA a Cuba: efeito na Renda Fixa (Cupom, especialista `renda-fixa`, 28/12/2026)

Escrito às ~07h00 de Brasília de 28/12/2026. Base de fatos: ficha do Arauto (`pareceres/especialistas/noticias_guerra_cuba_2026-12-28.md`) e quadro do Rigel (`pareceres/especialistas/precos_guerra_cuba_2026-12-28.md`). Não busquei notícias. "Cálculo do Cupom" = conta minha feita com número oficial.

## 0. Resposta curta
**Para a renda fixa do dono, o ataque quase não muda nada hoje.** O título que ele tem (Tesouro IPCA+ 2032 a IPCA + 7,60%) é levado até o vencimento: o que ele recebe em 2032 já está travado, com ou sem guerra. O que pode mexer é só a **marcação a mercado**, ou seja, o preço diário caso ele vendesse antes. Também mexeria o **preço de entrada** das próximas compras. Os três caminhos possíveis são o petróleo (que pesa na inflação e na Selic), o dólar e a saída de dinheiro de países emergentes. Às 06h45 os três estavam quase parados: Brent do mesmo contrato −0,03%, dólar offshore +0,05% e nenhuma notícia de bloqueio de rotas. **Proposta: não muda recomendação, teto nem plano.** Se a crise escalar e as taxas abrirem, a política da casa (seção 3) trata isso como **oportunidade de compra, não como risco de venda**.

## 1. Taxas oficiais (o ponto de partida)
- **Taxas de hoje: ainda não publicadas.** O mercado do Tesouro Direto abre às 9h30, e a base oficial (Tesouro Transparente, `PrecoTaxaTesouroDireto.csv`, baixada hoje às 06h48) tem como **última data-base 23/12/2026**. Não houve pregão no Tesouro em 24 e 25/12, e a base não tem esses dias. A página oficial `tesourodireto.com.br/produtos/titulos/ipca-mais` respondeu **403** à leitura automática; não contornei. **Tudo abaixo é anterior ao ataque.**
- Taxas de compra da manhã de 23/12/2026 (base oficial):

| Título | Situação | Taxa | PU compra | PU venda |
|---|---|---|---|---|
| **Tesouro IPCA+ 2032** | carteira (0,23 título) | **IPCA + 7,39%** | R$ 3.223,08 | R$ 3.197,12 |
| Tesouro IPCA+ 2040 | radar, ofertado | IPCA + 7,22% | R$ 1.867,41 | R$ 1.835,97 |
| Tesouro IPCA+ 2050 | radar, ofertado | IPCA + 7,16% | R$ 947,01 | R$ 920,77 |
| Tesouro IPCA+ 2035 | radar, **não ofertado** | IPCA + 7,37% | R$ 2.658,60 | — |
| Tesouro IPCA+ 2045 | radar, **não ofertado** | IPCA + 7,16% | R$ 1.358,54 | — |
| Prefixado 2032 | fora da carteira | 13,79% | R$ 525,25 | — |
| Tesouro Selic 2029 | fora da carteira | Selic + 0,06% | — | — |

- Selic meta: **13,75%** (BCB SGS 432, vigente; quadro do Rigel). Copom 26–27/01/2027.
- Peso da Renda Fixa: **R$ 735,34 = 13,0%** do patrimônio de R$ 5.673,10 (`carteira_dados.json` → `resumo`), contra uma meta de 15% e uma banda de 10% a 20%.
- Lista de ofertados (conferida na página oficial em 26/12/2026, registrada em `politicaRF.fonteTaxa`): IPCA+ 2032, 2040 e 2050. Os vencimentos 2035 e 2045 de principal **não podem ser comprados** no Tesouro Direto.

## 2. Por onde o ataque chegaria na renda fixa (os caminhos)
1. **Petróleo → combustível → IPCA → Selic.** A ata 283 do Copom (dez/2026) já cita o petróleo (Oriente Médio) entre os quatro choques de oferta e fala em "restrição monetária maior e por mais tempo". **Fato de hoje:** Brent fev/27 a US$ 90,77 (−0,03%, mesmo contrato), WTI US$ 81,05 (+0,15%) e diesel de NY +1,40% (Rigel, 04h30 de NY). Cuba quase não produz petróleo (leitura de analista citada pelo Arauto, opinião). **Efeito no IPCA: nenhum por enquanto.** Não vi reajuste nem comunicado de preço de combustível; o preço nas bombas depende da Petrobras, e isso é assunto da mesa de petróleo.
2. **Dólar.** Offshore R$ 5,6483 (+0,05% sobre 24/12; PTAX de 24/12 R$ 5,6779, BCB SGS 1). O Copom usa câmbio de partida de R$ 5,70 (ata 283). **Parado.**
3. **Saída de dinheiro de emergentes.** MSCI Emergentes −1% (Bloomberg, via Arauto), mas o EWZ e a B3 ainda não negociaram depois do ataque. O CDS Brasil (seguro contra calote do país) de hoje: **sem dado**. Último que tenho: 136 pb em 04/12/2026 (Poder360, fonte não oficial).
4. **Juros dos EUA.** Treasury de 10 anos a 5,04% e de 2 anos a 4,85% no fechamento oficial de 24/12 (home.treasury.gov, via Rigel); a Bloomberg dá 5,02% hoje (−0,01 pp). **Não houve corrida para o Treasury**, e o juro americano não subiu. Juro real de 10 anos dos EUA (TIPS): 2,86% em 22/12 (FRED DFII10). O IPCA+ 2032 paga cerca de 4,5 pp acima.
5. **Fiscal brasileiro e risco político:** o ataque não mexe. Esse continua sendo o motor principal da taxa real longa (lição de out/2026: o 2035 foi de 6,86% a 8,02% em 3 semanas por causa da eleição, não da geopolítica).

## 3. Ativo por ativo

### Tesouro IPCA+ 2032 (carteira, 0,23 título, comprado a IPCA + 7,60% em 02/10/2026)
1. **Efeito:** quase não muda.
2. **Caminho:** o único caminho é a taxa de mercado do título (marcação). Pelo outro lado, o título é **protegido** contra um IPCA mais alto causado por combustível: o valor do título é corrigido pelo IPCA, então um choque de petróleo que suba a inflação **aumenta** o valor corrigido.
3. **Quanto pesa:** pequeno. Sensibilidade da posição (cálculo do Cupom; PU de venda de 23/12, 1.420 dias úteis até 15/08/2032, taxa de venda de 7,51%):

| Taxa sobe/cai | Preço | Em reais na posição de R$ 735,34 |
|---|---|---|
| +25 pb | −1,3% | −R$ 9,56 |
| +50 pb | −2,6% | −R$ 18,98 |
| +100 pb | −5,1% | −R$ 37,38 |
| −50 pb | +2,7% | +R$ 19,57 |

   - **Cenário base (ataque isolado):** variação de taxa dentro do ruído normal de um dia, poucos pb. Efeito de centavos na posição.
   - **Cenário de escalada** (bloqueio naval, Rússia envolvida, Brent a US$ 110): pode juntar dólar, inflação e saída de emergentes e abrir a taxa real longa em 50 a 100 pb, como em jun–jul e em out/2026. A marcação perderia R$ 19 a R$ 37 **no papel**. Quem leva ao vencimento não perde nada: os 7,60% + IPCA continuam garantidos.
4. **Recomendação/teto/plano:** **não muda.** Manter até o vencimento (`01_POLICY.md` seção 3: "marcação a mercado negativa não é motivo de venda"). Segue **COMPRAR TESOURO IPCA+ 2032** nos próximos aportes de RF, porque é o título ofertado com a maior taxa real (7,39%, contra 7,22% do 2040 e 7,16% do 2050) e a regra da escada manda escolher o vértice de maior taxa. Ele é isento do teto de 10% por ativo (decisão do dono de 26/12/2026); o limite é a meta da classe.
5. **Oportunidade e risco:** a oportunidade é que, se a taxa abrir, o próximo aporte compra mais caro em juro (mais barato em preço). O risco é só de marcação e de IR: vender antes de 180 dias paga 22,5% sobre o ganho (até 31/03/2027). **Não há motivo para vender.**
6. **O que vigiar:** a taxa do 2032 na abertura do Tesouro Direto (9h30). Acima de **7,60%** (a taxa do dono), a marcação fica abaixo do custo da taxa, o que é normal e não pede ação.
7. **Não confirmado:** a taxa de hoje (ainda não publicada; página oficial com 403); o VNA do dia (por isso uso a variação relativa do PU, não o PU a uma taxa nova).

### Tesouro IPCA+ 2040 e 2050 (radar, ofertados)
1. **Efeito:** quase não muda hoje. São os títulos **mais sensíveis** a uma escalada (prazo de 14 a 24 anos).
2. **Caminho:** o mesmo, taxa real longa. Esses vértices reagem mais ao prêmio de risco fiscal e global.
3. **Quanto pesa:** no cenário base, nada. Na escalada, a taxa pode passar de **8,0%**, o nível de "prêmio excepcional" da política (o 2045 chegou a 7,66% e o 2035 a 8,02% em 26/10/2026, base oficial).
4. **Recomendação:** **AGUARDAR TESOURO IPCA+ 2040 / 2050**, porque pagam 17 a 23 pb menos que o 2032 e a regra é "maior taxa; empate → o mais longo". **Gatilho:** se a diferença para o 2032 cair a **≤ 5 pb** (empate), passa a valer o mais longo. Se o mais longo ofertado chegar a **≥ 8,0%**, a política manda 100% do aporte de RF no IPCA+ longo e permite **antecipar aportes até o teto da banda** (20%; hoje 13,0%, folga de cerca de R$ 400 sobre o patrimônio atual, cálculo do Cupom). Quem decide antecipar é o dono.
5. **Oportunidade e risco:** a oportunidade é travar 8%+ real por 14 a 24 anos se a crise abrir a taxa. O risco é que +100 pb derrubam o preço do 2050 em cerca de 20% (duration de cerca de 22, estudo de 26/12), um tombo que assusta quem olha o extrato todo dia.
6. **O que vigiar:** taxa do 2050 **abaixo de 7,00%** (hoje 7,16%, folga de só 16 pb). Nesse caso a faixa cai para "prêmio bom", e a ação continua IPCA+ (não muda nada prático). E **≥ 8,0%** em qualquer ofertado.
7. **Não confirmado:** taxas de hoje.

### Tesouro IPCA+ 2035 e 2045 (radar, sem oferta)
- **Não compráveis no Tesouro Direto** (lista de ofertados de 26/12/2026). O ataque não muda isso. Servem só de régua da curva (7,37% e 7,16% em 23/12). **AGUARDAR** (não há o que comprar). Gatilho: voltar à lista de ofertados.

### Resto do bloco de renda fixa
- **Tesouro Selic / CDI (caixa e reserva tática):** **ajuda um pouco no cenário de escalada.** Se o choque vier por inflação de combustível, a Selic de 13,75% tende a ficar alta por mais tempo (a ata já diz "por mais tempo"), e o caixa rende mais. Pela política, isso não justifica trocar IPCA+ por pós-fixado enquanto o IPCA+ pagar mais de 6,5% real.
- **Prefixado (fora da carteira):** curva **fechada** (pré 2032 a 13,79% contra Selic de 13,75%, +0,04 pp; inflação implícita de 5,96%, cálculo do Cupom de 26/12). Numa escalada com petróleo alto, o prefixado tende a abrir pela inflação implícita, mas aí a inflação está subindo de verdade, que é justamente o risco de que o pré não protege. **Gatilho para levar ao dono:** pré longo **≥ Selic + 1 pp e implícita ≥ 6,5%**.
- **CDB/LCI/LCA com FGC:** o ataque não mexe. Escalada com aversão a risco tende a abrir o spread de crédito de banco médio. Regra de sempre: só com prêmio sobre o Tesouro de **mesmo prazo**.

## 4. Oportunidade x risco (resumo)
- **Fato:** mercado contido até 06h45. Nenhum dado oficial de juros do Brasil depois do ataque.
- **Opinião do Cupom:** um ataque limitado no Caribe tem canal fraco para a curva brasileira. A taxa real longa do Brasil é movida por fiscal, Copom e câmbio. Pela minha leitura, o Brasil exporta petróleo, e isso amortece o efeito de um Brent mais alto sobre o câmbio (opinião, sem número oficial aqui).
- **Cenário de escalada:** dólar acima de R$ 6, Brent acima de US$ 100 e saída de emergentes abririam a taxa real. **Para a política da casa, é a situação em que se compra mais**, não em que se vende. O IPCA+ protege o dono justamente da inflação que o petróleo traria.

## 5. O que vigiar (gatilhos objetivos)
| Gatilho | Nível antes do ataque | Se acontecer |
|---|---|---|
| Taxa de abertura do TD (9h30): 2032 / 2040 / 2050 | 7,39% / 7,22% / 7,16% (23/12) | Variação acima de ±15 pb num dia = o mercado precificou o ataque. Avisar o CEO |
| Qualquer IPCA+ ofertado ≥ 8,0% | máx. 7,39% | Prêmio excepcional: pode antecipar até 20% da banda (decisão do dono) |
| IPCA+ 2050 < 7,00% | 7,16% | Muda a faixa para "prêmio bom"; na prática segue IPCA+ |
| DI futuro jan/29 e jan/31 na abertura (9h) | DI jan/31 13,565% em 22/12 (fonte não oficial) | Alta acima de 20 pb = estresse |
| Dólar (PTAX das 13h) | R$ 5,6779 (24/12) | Acima de R$ 6,00 = prêmio de risco sobe |
| Brent, mesmo contrato | US$ 90,77 | Acima de US$ 100 = risco de reajuste de combustível e de IPCA |
| Leilão do Tesouro cancelado ou recompra extraordinária | normal | Sinal de estresse, como em 26/10/2026 |
| IPCA de dezembro (IBGE, 12/01/2027) e Copom 26–27/01/2027 | IPCA-15 dez +0,67% | Inflação e Selic |

## 6. Não confirmado e onde procurei
- **Taxas do Tesouro de hoje:** base oficial (última data-base 23/12) e página oficial do Tesouro Direto (403 à leitura automática; não contornei). Saem a partir das 9h30.
- **DI futuro, CDS Brasil, dólar à vista de hoje:** sem fonte oficial aberta antes da abertura da B3 (quadro do Rigel: "sem dado").
- **Reajuste de combustível ou fala do BC depois do ataque:** nada na ficha do Arauto (BC sem manifestação).
- **Calendário de leilões do Tesouro desta semana:** não conferido.

```json
{
  "data": "2026-12-28",
  "especialista": "renda-fixa",
  "evento": "ataque dos EUA a Cuba",
  "ativos": [
    { "ticker": "TD-IPCA2032", "efeito": "quase nao muda", "peso": "pequeno", "recomendacao": "COMPRAR (sem mudanca)", "risco": "marcacao: +50 pb = -R$ 18,98 na posicao; levado ao vencimento nao perde", "tetoExposicaoPct": null, "gatilho": "taxa >= 8,0% em ofertado = premio excepcional; variacao > 15 pb no dia = avisar", "fontes": ["Tesouro Transparente PrecoTaxaTesouroDireto.csv data-base 23/12/2026", "carteira_dados.json resumo", "01_POLICY.md secao 3"] },
    { "ticker": "TD-IPCA2040", "efeito": "quase nao muda (mais sensivel na escalada)", "peso": "pequeno", "recomendacao": "AGUARDAR", "risco": "duration longa", "tetoExposicaoPct": null, "gatilho": "diferenca para o 2032 <= 5 pb ou taxa >= 8,0%", "fontes": ["Tesouro Transparente data-base 23/12/2026"] },
    { "ticker": "TD-IPCA2050", "efeito": "quase nao muda (mais sensivel na escalada)", "peso": "pequeno", "recomendacao": "AGUARDAR", "risco": "+100 pb = cerca de -20% no preco", "tetoExposicaoPct": null, "gatilho": "taxa >= 8,0% ou < 7,0%", "fontes": ["Tesouro Transparente data-base 23/12/2026"] },
    { "ticker": "TD-IPCA2035", "efeito": "nao se aplica (nao ofertado)", "recomendacao": "AGUARDAR", "gatilho": "voltar a ser ofertado" },
    { "ticker": "TD-IPCA2045", "efeito": "nao se aplica (nao ofertado)", "recomendacao": "AGUARDAR", "gatilho": "voltar a ser ofertado" }
  ],
  "mudancaProposta": "nenhuma"
}
```
## FIM DO PARECER
