# Ataque dos EUA a Cuba: efeito no KNRI11 (Mosaico, FIIs Híbridos, 28/12/2026)

Especialista: Mosaico (`fii-hibridos`). Cobertura: **KNRI11** (o dono tem 1 cota, PM R$ 156,06). Não há ativo de radar na minha cobertura. Os fundos de fundos (HFOF11, KFOF11) e o HGRE11 aparecem só como comparação.

Base de fatos: ficha do Arauto (`noticias_guerra_cuba_2026-12-28.md`) e quadro do Rigel (`precos_guerra_cuba_2026-12-28.md`, coleta das 06h41 às 06h43 BRT). Não busquei notícias. Os números do fundo vêm dos documentos oficiais no Fundos.NET, já lidos e guardados em `conhecimento/fii-hibridos.md` e `analises/KNRI11.json`.

**Conferência de hoje no Fundos.NET** (listagem pública pelo CNPJ 12.005.956/0001-65, consultada em 28/12/2026): o documento mais novo do KNRI11 continua sendo a ata da AGO de 18/12/2026 (FNET 1416462). **Não há fato relevante nem comunicado novo** depois do ataque.

## Resposta curta
**Quase não muda.** O KNRI11 não tem inquilino, imóvel, dívida ou receita ligados a Cuba, ao Caribe ou ao dólar. O único caminho real é indireto: **juros longos do Brasil → preço da cota (P/VP)**. Esse caminho só pesa se o conflito escalar e o mercado fugir de risco. No cenário base (ataque isolado, mercado contido) o efeito é pequeno, de um ou dois pregões, e não muda nada do que o fundo ganha.

## 1. Efeito
**Quase não muda** no cenário base. **Atrapalha o preço, não o aluguel**, se houver escalada.

## 2. Caminhos de transmissão, do mais ao menos importante

**a) Juros longos e P/VP (o único canal que importa).**
- **O que é fato hoje:** o mercado mal se mexeu.
  - Treasury de 10 anos: 5,04% no fechamento oficial de 24/12. O futuro não indica salto (Bloomberg cita 5,02%, −0,01 p.p.).
  - Dólar offshore: R$ 5,6483, +0,05% sobre 24/12.
  - Os juros futuros (DI) e o Tesouro IPCA+ ainda não negociaram: **sem dado** até a abertura da B3.
  - Selic de 13,75% (BCB SGS 432).
- **Por que importa:** FII de tijolo é cotado contra o Tesouro IPCA+. Hoje o KNRI11 rende ~8,36% ao ano no ritmo de R$ 1,10/mês (cálculo do Mosaico sobre o preço-base de R$ 157,96), contra 7,43% do Tesouro IPCA+ 2035 em 22/12/2026 (Tesouro, registrado em `carteira_dados.json`). A folga é de menos de 1 ponto, e o rendimento do FII é isento de IR.
- **Conta ilustrativa (hipótese, não previsão):** se o juro real subisse 0,5 ponto e o mercado pedisse a mesma folga, a cota que mantém o rendimento em ~8,86% seria de R$ 13,20 ÷ 0,0886 ≈ **R$ 149**, cerca de 5,6% abaixo de R$ 157,96 (cálculo do Mosaico).
- **Ponto de atenção específico:** a cota subiu **+8,1% em 3 pregões** (R$ 146,10 em 18/12 → R$ 157,96 em 23/12), sem fato relevante (`historico.json`). Um fundo que acabou de subir sem notícia devolve mais fácil num dia de aversão a risco. Isso é opinião, não fato.

**b) Inquilinos e demanda: sem canal identificado.**
- **Receita por setor** (gerencial nov/26, FNET 1399896, p. 4): indústria 43%, comércio 21%, serviços 17%, financeiro 8%, tecnologia 6%, outros 3%, engenharia 2%.
- **Concentração** (informe trimestral 3T26, FNET 1382704): o maior imóvel é a Torre Crystal do Rochaverá, com 13,6% da receita. Nenhum inquilino passa de 25%.
- **Por que nenhum desses inquilinos depende de Cuba:**
  - Os nomes que o fundo cita são grupos brasileiros ou multinacionais com operação local: Bunge no Diogo Moreira (7,5% da receita, contrato atípico), Renner nos CDs Santa Cruz e Cabreúva, Marisa em Itaquá, SAP no Rochaverá, Google em BH, Keppel Fels no Botafogo TC.
  - A torre do Biosquare foi pré-locada a uma "multinacional de tecnologia" (Fato Relevante, FNET 865148). A imprensa diz que é a Amazon **(fonte não oficial)**.
  - Nenhum desses inquilinos tem, nos documentos do fundo, receita ligada a Cuba ou ao Caribe.
  - Petróleo alto até ajuda marginalmente o único inquilino de óleo e gás (Keppel Fels, prédio pequeno), mas o peso é irrelevante.

**c) Dívida e custo do dinheiro: pequeno e quase todo em real.**
- **Não há dívida em dólar.** O passivo é de 8,6% do ativo (informe 11/2026, FNET 1410964). Os dois itens principais:
  - CRI do Cabreúva: R$ 265,7 mi a IPCA + 7,25%, vencimento em mar/2036.
  - Financiamento Bradesco do Biosquare: R$ 195,3 mi a TR + 9,50%, ainda na carência de juros (FNET 1399896).
- **Se o petróleo subir e puxar o IPCA:** o custo do CRI sobe, mas 80,10% dos aluguéis são corrigidos pelo IPCA (FNET 1399896). A receita corrigida é muito maior que a dívida corrigida, então o efeito líquido é neutro ou levemente positivo, com defasagem de até 12 meses.
- **Se a Selic ficar alta por mais tempo:** a TR fica mais alta, mas os juros do Bradesco só começam a ser pagos depois da carência (2027–28, data não confirmada). Em compensação, a receita financeira melhora: R$ 3,43 mi em nov/26, R$ 0,12/cota (FNET 1399896).

**d) Reciclagem de imóveis (só na escalada).** O fundo paga R$ 1,10 com ~R$ 0,905 de recorrente. A diferença vem de lucro de venda já contratado e de ~R$ 700 mi de lucro potencial a realizar (gerencial jan/26, FNET 1099777).
- **O que já está contratado não muda:**
  - 2ª parcela do Athenas (~dez/26) e 3ª parcela (~dez/27), pelo comunicado FNET 1029050.
  - 20% do Jundiaí em jan/27, cerca de R$ 51 mi, pelo comunicado FNET 1075294.
  - Parcelas a receber de R$ 303,7 mi no total, pelas DFs de jun/26 (FNET 1331654).
- **O que muda num mundo de juro mais alto:** compradores pedem cap rate maior. Vender imóvel novo acima do laudo fica mais difícil, e a "ponte" até o aluguel do Biosquare fica mais curta.

**e) Frete, rotas, seguro e exportação: nada.** Os galpões são CDs de varejo e consumo no Sudeste. Não há canal pelo Caribe.

## 3. Quanto pesa
| Cenário | Peso | Por quê |
|---|---|---|
| **Base: ataque isolado, sem retaliação, petróleo parado (Brent fev/27 a US$ 90,77, −0,03%)** | **Pequeno** | Não mexe no aluguel, na vacância (física de 1,73%) nem na dívida. No máximo um ou dois pregões de volatilidade, devolvendo parte da alta de 18 a 23/12. |
| **Escalada (retaliação cubana, bloqueio naval, Rússia envolvida, petróleo a US$ 110, fuga de emergentes)** | **Médio** | O aluguel continua intacto: contratos em real, 80% IPCA, 45,76% atípicos e prazo médio de 3,26 anos. O canal é o preço: dólar e juro real sobem, o Tesouro IPCA+ paga mais e a cota cai. Pela conta ilustrativa, +0,5 ponto de juro real dá cerca de −5% a −6% na cota. Em segunda ordem, juro alto por mais tempo atrasa a queda da Selic, que era a "virada do ciclo" esperada para os FIIs, e encarece a reciclagem. |

Não vejo cenário em que esse evento, sozinho, vire risco de fundamento (Quarentena) para o KNRI11.

## 4. Recomendação, teto e plano: não mudam (proposta)
- **AGUARDAR KNRI11, teto de exposição de 6%, preço até onde vale comprar R$ 150,60 (P/VP 0,92 sobre VP de R$ 163,67).** Tudo continua como está em `premissas.json`.
- **Por quê:** o ataque não altera nenhum número do fundo: cobertura recorrente de ~82% (0,905 sobre 1,10), vacância física de 1,73%, passivo de 8,6% do ativo e P/VP de 0,965.
- **Proposta à mesa 04 (decidir só se acontecer):** o gatilho que já existe ("P/VP ≤ 0,92 → volta a 8% e COMPRAR") pode ser atingido por uma queda de pânico, a cerca de −4,7% do preço-base.
  - Se a queda vier **com o Tesouro IPCA+ 2035 parado** (abaixo de ~7,8%), vale a regra: é desconto sem mudança de fundamento.
  - Se vier **com o juro real subindo de forma persistente** (IPCA+ 2035 acima de 7,8% por 3 pregões ou mais), a mesa deveria rever se 0,92 ainda é desconto suficiente antes de comprar. Com o Tesouro pagando mais, o FII precisa render mais para compensar.

## 5. Oportunidade e risco concretos
- **Oportunidade.** Uma venda em pânico na B3 que leve a cota a R$ 150,60 ou menos, sem documento novo do fundo, compraria o mesmo núcleo (18 imóveis, mais de 150 inquilinos, vacância de 1,73%) com a margem que hoje falta. Quem quer só "apostar na queda dos juros" depois da poeira baixar tem no HFOF11 (P/VP 0,81, FNET 1415237) uma alternativa de maior oscilação. Fica só como dica, fora do plano.
- **Risco.**
  1. Devolução da alta de +8,1% (18 a 23/12) num dia de aversão a risco: é preço, não fundamento.
  2. Juro real mais alto por mais tempo empurra a virada do ciclo e dificulta vender imóveis acima do laudo, que é o motor que paga a diferença entre 0,905 e 1,10.
  3. Taxa de administração de 1,11% sobre o valor de mercado: aqui o efeito é ao contrário, porque se a cota cair a taxa em reais cai junto. É detalhe, não risco.

## 6. O que vigiar nos próximos dias (gatilhos objetivos)
1. **Abertura da B3 hoje (10h):** cota do KNRI11 contra R$ 157,96, e o IFIX. Queda acima de 3% no IFIX em uma semana = escalada chegou aos FIIs.
2. **Tesouro IPCA+ 2035** (7,43% em 22/12): acima de 7,80% por 3 pregões = rever o gatilho de 0,92 (item 4). O radar de renda fixa das 10h15 traz a taxa.
3. **Dólar na B3:** acima de R$ 5,90, cerca de +4% sobre os R$ 5,6483 offshore de hoje, = fuga de emergentes; olhar a curva de juros no mesmo dia.
4. **KNRI11 ≤ R$ 150,60** (P/VP 0,92) = gatilho de compra já existente, com a ressalva do item 4.
5. **Aviso de rendimento de dez/26** (esperado por volta de 30/12; o semestre fecha em 31/12): R$ 1,10 ou mais = normal. Abaixo disso, sem data do aluguel do Biosquare = alerta, e esse alerta é independente da guerra.
6. **Sinais de escalada** (fonte: Arauto e mesa 05): retaliação de Cuba, segunda onda de ataques, bloqueio naval, navios russos, Brent acima de US$ 100.

## 7. O que não consegui confirmar e onde procurei
- **Juros futuros (DI), Tesouro IPCA+ e cota do KNRI11 depois do ataque:** sem dado, porque a B3 ainda não abriu. Procurei no quadro do Rigel.
- **Exposição de inquilinos a Cuba ou ao Caribe:** o fundo não publica a receita por inquilino, só o setor e uma amostra de nomes por imóvel (gerencial nov/26, FNET 1399896; informe 3T26, FNET 1382704). Não encontrei nenhum vínculo nos documentos, mas não li o RI de cada inquilino.
- **Inquilino e valor do aluguel do Biosquare:** o fundo não informa. O Fato Relevante (FNET 865148) só diz "multinacional"; Amazon e R$ 6,72 mi/mês são fonte não oficial.
- **Data do fim da carência de juros do financiamento Bradesco:** o fundo não informa a data exata (FNET 1399896, DFs de jun/26 FNET 1331654).
- **Fato novo do fundo depois do ataque:** nenhum. Consultei a listagem do Fundos.NET em 28/12/2026; o último documento é o FNET 1416462, de 18/12.
- **Sensibilidade da cota ao juro real:** a conta de −5% a −6% para +0,5 ponto é ilustrativa (cálculo do Mosaico). Não é número publicado nem estimativa estatística.

```json
{
  "data": "2026-12-28",
  "especialista": "fii-hibridos",
  "evento": "ataque dos EUA a Cuba (28/12/2026)",
  "ativos": [
    {
      "ticker": "KNRI11",
      "efeito": "quase nao muda (base); atrapalha o preco via juro real (escalada)",
      "caminho": "juros longos Brasil -> P/VP; sem canal de inquilino, divida em dolar, frete ou exportacao",
      "pesoBase": "pequeno",
      "pesoEscalada": "medio",
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoExposicaoPct": 6,
      "mudaRecomendacao": false,
      "gatilho": "KNRI11 <= R$ 150,60 (P/VP 0,92) com IPCA+ 2035 < 7,80% = gatilho de compra existente vale; com IPCA+ 2035 > 7,80% por 3 pregoes, mesa 04 reve o 0,92 antes",
      "fontes": ["FNET 1399896", "FNET 1410964", "FNET 1382704", "FNET 1099777", "FNET 1029050", "FNET 1075294", "FNET 1331654", "FNET 865148", "FNET 1416462", "precos_guerra_cuba_2026-12-28.md", "noticias_guerra_cuba_2026-12-28.md"]
    }
  ]
}
```

## FIM DO PARECER
