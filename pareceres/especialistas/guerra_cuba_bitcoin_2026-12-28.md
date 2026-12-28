# Parecer do Bloco (Especialista de Bitcoin): ataque dos EUA a Cuba, 28/12/2026

Cobertura: **BTC** (meta 3%, banda 2% a 4%; cripto só Bitcoin). Não há ativo de radar nesta cobertura.
Base de fatos: ficha do Arauto (`pareceres/especialistas/noticias_guerra_cuba_2026-12-28.md`) e quadro do Rigel (`pareceres/especialistas/precos_guerra_cuba_2026-12-28.md`). Não busquei notícias. Bitcoin não tem emissor nem RI: as fontes "oficiais" aqui são os dados de preço/volume (Yahoo chart API, a mesma do `historico.js`; Mercado Bitcoin, a mesma do `cotacoes.js`), o Tesouro dos EUA (juros) e a própria base da holding (`carteira_dados.json`).

## Resposta curta
O ataque **quase não mudou o Bitcoin**. A queda de 2% a 3% que aparece hoje **começou umas 14 horas antes do ataque**, no domingo à tarde, com mercado vazio de fim de ano. Na hora do ataque houve um tranco de −1,4% que se desfez em menos de 3 horas. O peso do BTC na carteira continua **dentro da banda (2,76%)**. Nada muda no plano.

## 1. Fato: o que o preço fez, hora a hora (Yahoo BTC-USD, velas de 1 hora, convertidas para Brasília; coleta 28/12/2026 06h47)
| Momento (BRT) | Preço (US$) | Leitura |
|---|---|---|
| Dom 27/12, 14h–16h | máxima 50.302; fecha 50.166 | último ponto alto antes da queda |
| Dom 27/12, 17h → 23h | 50.165 → 48.468 | **−3,4% antes do ataque**; aceleração a partir das 20h BRT, que é a hora em que os futuros de bolsa dos EUA abrem no domingo |
| Seg 28/12, 03h (última vela antes do ataque) | fecha 48.348 | **−3,6% desde a máxima de domingo, sem ataque ainda** |
| Seg 28/12, 04h (vela do ataque) | abre 48.345, mínima 47.683, fecha 47.975 | tranco de −1,4% na mínima, −0,8% no fechamento da hora |
| Seg 28/12, 06h47 | 48.329 | **voltou ao nível de antes do ataque** (−0,04% contra as 03h) |

- Quadro do Rigel: BTC-USD 48.284,31 (−1,93% contra a vela diária de 27/12); BTC em R$ no Mercado Bitcoin R$ 276.236,00 às 06h42 (−2,73% na janela de 24h; mínima R$ 270.001). A Bloomberg citou −3,2% (US$ 48.042), medindo de outro ponto (ficha do Arauto).
- **Volume baixo (Yahoo, volume diário em US$):** 26/12 = US$ 15,5 bi e 27/12 = US$ 16,2 bi, contra média de US$ 31,6 bi em novembro/2026. Fim de semana de feriado com **metade do volume normal**: movimento pequeno de dinheiro mexe mais o preço.
- **Oscilação de 2% a 3% é rotina no BTC:** nos últimos 90 dias, a variação diária típica foi de 3,17% (volatilidade anualizada de 60,6%) e **22 dos 90 dias** tiveram alta ou queda maior que 2,5% (cálculo do Bloco, Yahoo, até 28/12/2026).

**Opinião (não fato):** a queda de domingo à noite bate no horário com a abertura dos futuros de Nova York, que já caíam pela restrição a chips para a China (ficha do Arauto: "começou antes do ataque") e com a tensão EUA–Cuba que vinha subindo desde o dia 21 (falas de Trump e Díaz-Canel no dia 27, antes do ataque). Não dá para separar com certeza quanto foi chip, quanto foi Cuba e quanto foi só mercado vazio. O que os dados mostram com clareza é que **o ataque em si custou cerca de 1% por umas 2 horas**.

## 2. Por que o BTC caiu e o ouro também (ativo de risco, não refúgio, no curto prazo)
| Medida | Número | Fonte e data |
|---|---|---|
| Correlação diária BTC × S&P 500, últimos ~3 meses (desde 28/09/2026) | **0,50** | Yahoo, cálculo do Bloco, 28/12/2026 (62 pregões) |
| Correlação BTC × Nasdaq, mesmo período | 0,48 | idem |
| Correlação BTC × ouro, mesmo período | 0,19 | idem |
| Correlação BTC × S&P 500 em 2026 | 0,47 | idem (confere com o estudo de 26/12) |

Na prática, o BTC hoje anda **meio junto com a bolsa americana** e quase nada com o ouro. Quando o investidor fica com medo, ele vende o que é mais arriscado e mais fácil de vender a qualquer hora, e o BTC negocia 24 horas por dia, inclusive domingo, quando a bolsa está fechada. Por isso ele costuma ser **o primeiro a cair** numa notícia ruim de fim de semana. Isso confirma a correção que fiz em 26/12: o texto "reserva de valor descorrelacionada" no campo `info` do BTC não descreve o comportamento atual (mudar o texto é decisão do CEO).

**Como o BTC reagiu a outros choques militares (Yahoo, fechamento diário; datas dos eventos são de conhecimento geral, não conferidas hoje com o Arauto; amostra pequena, não é previsão):**
| Evento | Dia | +7 dias | +30 dias |
|---|---|---|---|
| EUA matam general iraniano (03/01/2020) | +5,1% | +16,9% | +33,8% |
| Irã ataca bases dos EUA no Iraque (08/01/2020) | −1,0% | +7,9% | +20,0% |
| Rússia invade a Ucrânia (24/02/2022) | +2,8% | +13,8% | +19,3% |
| Hamas ataca Israel (07/10/2023) | +0,1% | −3,9% | +25,4% |
| Irã lança drones contra Israel (13/04/2024) | −5,0% | −3,3% | −6,4% |
| Irã lança mísseis contra Israel (01/10/2024) | −3,9% | −1,9% | +10,9% |
| Israel ataca o Irã (13/06/2025) | +0,2% | −2,5% | +12,4% |
| EUA bombardeiam o Irã (22/06/2025) | −1,2% | +6,0% | +17,3% |
Leitura: no dia, o BTC já fez de −5% a +5% em choques assim; um mês depois, em 7 dos 8 casos estava acima da véspera. **O que decidiu o rumo do BTC nesses meses foi juros, dólar e fluxo de dinheiro, não a guerra em si.** Não tomar isso como promessa de alta.

## 3. Os caminhos de transmissão para o BTC (proporcional)
| Caminho | Efeito hoje | Número que sustenta (fonte e data) | Peso |
|---|---|---|---|
| **Medo / venda de risco** | atrapalha um pouco | ataque custou ~−1% por 2h e já voltou (Yahoo, velas de 1h, 28/12) | pequeno |
| **Liquidez de fim de ano** | amplifica qualquer movimento, para os dois lados | volume de 26 e 27/12 ≈ metade da média de novembro (Yahoo) | pequeno a médio até ~05/01 |
| **Juros dos EUA** | já atrapalham, antes do ataque | Treasury 10 anos 5,04% e 2 anos 4,85% no fechamento de 24/12 (Tesouro dos EUA, oficial, via Rigel); hoje ~5,02% (Bloomberg, via Arauto), sem mudança relevante | médio, mas **não veio do ataque** |
| **Dólar forte** | atrapalha um pouco | DXY 106,36 (+0,28%), Rigel 28/12 06h41 | pequeno |
| **Petróleo** | quase nada | Brent fev/27 US$ 90,77 (−0,03%), WTI US$ 81,05 (+0,15%), Rigel | quase nulo hoje |
| **Real (BRL)** | quase nada | dólar offshore R$ 5,6483 (+0,05%), Rigel. Real mais fraco **amortece** a queda do BTC em reais | quase nulo |
| Rede Bitcoin / regulação / custódia | nenhum | nada no fato do Arauto toca protocolo, mineração, BCB, SEC ou o BTG | nulo |

Juros: Treasury de 10 anos acima de 5% deixa o dinheiro "sem risco" pagando bem, e isso tira demanda de ativos que não pagam renda, como o BTC e o ouro. É o pano de fundo do ano inteiro (2026 até 26/12: −44,2% em US$, estudo de 26/12), não uma novidade de hoje.

## 4. O peso do BTC na carteira sai da banda?
Base: `carteira_dados.json` (dataBase do Comitê). Posição: **0,00056606 BTC** (inclui a compra de 0,00035026 BTC em 26/12/2026 a R$ 282.675,73, canal de lançamentos); preço médio R$ 346.323,71; investido R$ 196,04; patrimônio total R$ 5.673,10; BTC a R$ 282.252,08 = R$ 159,77 = **2,8%**.

| Situação (cálculo do Bloco; o resto da carteira fica parado, a menos que dito) | Valor do BTC | Peso |
|---|---|---|
| Preço de hoje, R$ 276.236 (Mercado Bitcoin 06h42) | R$ 156,37 | **2,76%** (dentro da banda) |
| Queda que leva ao piso de 2% | BTC a **R$ 198.772** (**−28%** contra hoje) | 2,0% |
| Alta que leva ao teto de 4% | BTC a **R$ 405.826** (**+47%**) | 4,0% |
| Preço que leva à meta de 3% | BTC a R$ 301.232 (+9%) | 3,0% |
| Escalada: BTC −30% e resto da carteira −10% | — | 2,16% (ainda dentro) |
| Escalada forte: BTC −50% e resto −15% | — | 1,64% (abaixo do piso) |

- Em dinheiro: a queda de hoje (~−3% em reais) custa **R$ 4,69**, ou **0,08% do patrimônio**. Prejuízo da posição no preço de hoje: R$ 39,67 (−20,2% sobre o investido).
- **Conclusão:** não sai da banda. Mesmo uma queda de mais ~28% sozinha só leva ao piso. Se cair abaixo de 2%, a regra da casa é **comprar com aporte** (prioridade), nunca vender (`01_POLICY.md` §5; regra de rebalanceamento só por aporte).

## 5. Cenários
**Base (ataque isolado, Cuba não retalia, sem bloqueio naval):** efeito no BTC = **quase nulo**. O que manda nas próximas semanas continua sendo juros dos EUA, fluxo dos ETFs (2026 com saída líquida de −US$ 6,64 bi até 11/12, estudo de 26/12) e a Strategy. Peso: pequeno.

**Escalada (retaliação cubana, segunda onda dos EUA, bloqueio naval, Rússia envolvida, petróleo a US$ 110):** o BTC deve cair **junto com a bolsa** no começo, provavelmente mais que ela (vol de ~60% contra ~15–20% da bolsa) e antes dela (negocia no fim de semana). Petróleo a US$ 110 = mais inflação = Fed sem cortar juros = ruim para o BTC. Queda de 10% a 20% em poucos dias é coerente com a vol atual (opinião, não previsão). Mesmo assim o peso fica na banda até ~−28%. Peso: médio para o preço do BTC, **pequeno para o patrimônio** (cada −10% no BTC = ~−0,28% do patrimônio).

**O que NÃO é "o bicho pegou":** guerra, queda de preço, dólar forte. Nada disso toca os motivos de Quarentena do BTC (falha do protocolo, quebra criptográfica, proibição no Brasil, quebra da corretora do dono). Tese intacta.

## 6. Recomendação, teto e plano (proposta; quem decide é a mesa 05 e o Comitê)
- **AGUARDAR o aporte normal de BTC, sem compra extra por causa do ataque, PORQUE** o peso já está em 2,76%, dentro da banda e perto da meta de 3%; o dono já comprou em 26/12; o ataque não mudou nada na tese; e comprar "na notícia" com mercado vazio é pagar volatilidade. No próximo aporte (25/01) o motor completa até 3% como sempre.
- **Teto de exposição (`consenso.tetoExposicaoPct`): manter 3**, risco alto. **Meta, banda e plano: não mudam.**
- Proposta ao CEO (já feita em 26/12, repito): trocar o texto do `info` do BTC de "reserva de valor descorrelacionada" para algo como "opção de longo prazo, volátil, anda junto com a bolsa dos EUA no curto prazo". Hoje é mais uma prova: caiu junto com o Nasdaq e com o ouro.

## 7. Oportunidade e risco concretos
- **Oportunidade:** se a escalada derrubar o BTC para perto de R$ 200 mil (−28%), o peso vai a ~2% e o aporte do mês seguinte compra **mais BTC pelo mesmo dinheiro**, sem desobedecer a regra (só até 3%). Choques militares passados não deixaram dano duradouro no BTC (tabela da seção 2, amostra pequena).
- **Risco:** (a) o BTC cai primeiro e mais que a bolsa em escalada; (b) juros dos EUA acima de 5% por mais tempo; (c) mercado vazio até a primeira semana de janeiro amplifica tudo; (d) risco de cauda já mapeado: venda forçada da Strategy (855 mil BTC, custo médio US$ 75.340; 8-K de 21/12/2026), que com o BTC a US$ 48 mil está ~36% no prejuízo. Nada disso nasceu hoje.

## 8. O que vigiar (gatilhos objetivos)
1. **Fim de semana 02–03/01 e qualquer fala de retaliação de Cuba:** BTC abaixo de **US$ 43.018** (o fundo de fechamento de 05/12/2026) = mercado passou a tratar como algo maior; aviso ao CEO.
2. **Peso do BTC abaixo de 2%** (BTC perto de **R$ 198.800** com o resto parado): vira prioridade de aporte. Acima de 4% (~R$ 405.800): aporte zero.
3. **Fluxo dos ETFs de BTC dos EUA** de 28 e 29/12 (sai no dia seguinte, SoSoValue/Farside): saída maior que US$ 500 mi num dia = venda de risco institucional.
4. **8-K da Strategy** (costuma sair na segunda, hoje 28/12, sec.gov CIK 1050446): qualquer **venda** de BTC é alerta; compra normal = sem novidade.
5. **Treasury 10 anos** (Tesouro dos EUA): acima de 5,25% pesa no BTC mais que a guerra.
6. Brent fev/27 acima de US$ 100 com bloqueio naval anunciado = muda para o cenário de escalada.

## 9. O que não consegui confirmar e onde procurei
- **Quanto da queda foi Cuba, quanto foi chips e quanto foi falta de liquidez:** não há como separar com dado; só a hora a hora (Yahoo) mostra que a maior parte veio antes do ataque.
- **Fluxo dos ETFs de BTC de hoje:** ainda não existe (a bolsa dos EUA abre 11h30 BRT; o dado sai amanhã).
- **8-K da Strategy de 28/12:** não consultei hoje (procurar em sec.gov depois das 9h de Nova York).
- **Liquidações de alavancados em cripto (derivativos) na madrugada:** não tenho fonte oficial aberta; não confirmado.
- **Datas dos choques militares da seção 2:** de conhecimento geral, não conferidas com o Arauto hoje (regra: só ele busca notícia); os preços são do Yahoo.
- **Peso exato hoje:** depende dos preços das ações e FIIs depois das 10h; o 2,76% supõe o resto parado no fechamento de 23/12.

```json
{
  "data": "2026-12-28",
  "especialista": "bitcoin",
  "evento": "ataque dos EUA a Cuba",
  "ativos": [
    {
      "ticker": "BTC",
      "efeito": "quase nao muda",
      "recomendacao": "AGUARDAR compra extra; aporte normal ate 3% no proximo Comite",
      "risco": "alto",
      "tetoExposicaoPct": 3,
      "pesoHoje": 2.76,
      "precoPiso2pct": 198772,
      "precoTeto4pct": 405826,
      "gatilho": "BTC abaixo de US$ 43.018 (fundo de 05/12/2026) ou peso abaixo de 2%; venda de BTC no 8-K da Strategy; Treasury 10a acima de 5,25%",
      "fontes": [
        "Yahoo chart API BTC-USD 1h e 1d, coleta 28/12/2026 06h47 BRT",
        "Mercado Bitcoin BTC-BRL R$ 276.236 06h42 BRT (quadro do Rigel)",
        "Tesouro dos EUA Daily Par Yield 24/12/2026 (quadro do Rigel)",
        "carteira_dados.json (posicao 0,00056606 BTC, patrimonio R$ 5.673,10)"
      ]
    }
  ]
}
```
## FIM DO PARECER
