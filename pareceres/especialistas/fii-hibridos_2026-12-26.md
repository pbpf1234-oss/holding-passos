# Parecer — Especialista de FIIs Híbridos e Multiestratégia (Mosaico) — 26/12/2026
**Tarefa:** primeiro estudo do segmento, pedido pelo dono. **Cobertura:** KNRI11. **Base:** gerenciais da Kinea de nov/25 a nov/26, informe mensal 11/2026, informe trimestral 3T26, avisos de rendimento e comunicados de venda no Fundos.NET, e o preço-base do Comitê de R$ 157,96 (23/12/2026, `premissas.json`). "FNET n" = https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=n. "Cálculo do Mosaico" = conta minha com números oficiais. O estudo completo está em `conhecimento/fii-hibridos.md`.

## 1. Resumo em 5 linhas
1. **O KNRI11 é um núcleo de qualidade, mas pela receita já é majoritariamente laje (60,55% escritório / 39,45% logística).** Tem 18 imóveis, mais de 150 inquilinos, vacância física de 1,73%, passivo de 8,6% do ativo e liquidez de R$ 7,15 mi/dia. Ponto fraco: taxa de 1,11% a.a. sobre o valor de mercado (FNET 1399896, 1410964).
2. **Paga 1,10 e gera 0,94; sem o lucro de venda, gera 0,905 (cobertura de 82%).** O recorrente vem subindo (0,84 → 0,89 → 0,905 de set a nov, cálculo do Mosaico), mas por receita financeira e não por aluguel.
3. **Principal achado: a cobertura baixa é uma ponte, e não uma reserva que vai acabar.** O que paga a diferença são ganhos de capital já contratados (parcelas do Jundiaí e do Athenas), ~R$ 700 mi de lucro potencial a realizar (~R$ 24,8/cota, gerencial jan/26) e o aluguel do **Biosquare** que vem por aí. Pela imprensa/SiiLA, a Amazon paga R$ 6,72 mi/mês; isso dá ~R$ 0,16/cota bruto e ~R$ 0,11 líquido dos juros do financiamento (cálculo do Mosaico; valor e inquilino **não confirmados pelo fundo**).
4. **O preço já desconta essa tese.** A P/VP é de 0,965 depois de +8,1% em 3 pregões (18 a 23/12) sem fato relevante. É o tijolo mais caro da carteira do dono: HGLG11 está a 0,89, HGRE11 a 0,74 e o IFIX a 0,86. O laudo do Rochaverá foi validado em 21/12: o HGRE11 pagou R$ 19.655/m² pela Torre D, contra R$ 20.331/m² no laudo do KNRI11 (FNET 1418106).
5. **Dois fundos da lista do papel não existem mais:** BCFF11 virou BTHF11 (2024) e RBRF11 virou RBRX11 (dez/2025, com a RBR comprada pelo Pátria). Seguem vivos KFOF11 e HFOF11; o HFOF11 (P/VP de 0,81, com recompra de cotas) é o veículo de ciclo mais interessante, mas não substitui o núcleo.

## 2. Números do KNRI11 (fonte e data)
| Item | Valor | Fonte |
|---|---|---|
| Preço-base / VP | R$ 157,96 (23/12/2026) / R$ 163,67 (30/11/2026) → **P/VP 0,965** | `premissas.json`; FNET 1410964 |
| PL / cotas | R$ 4.616.030.992 / 28.204.047 | FNET 1410964 |
| Distribuição | R$ 1,10/mês desde fev/26; 12m (dez/25–nov/26) = R$ 13,41, **DY de 8,49%**; ritmo 1,10 × 12 = 8,36% | avisos FNET (ex.: 1397433, 1235571, 1098027, 1073532); cálculo do Mosaico |
| Resultado nov/26 | R$ 26,51 mi = **0,94/cota** (dos quais 0,03 de lucro de venda); reserva usada 0,16 | FNET 1399896 |
| Recorrente sem venda | 0,839 (set) / 0,892 (out) / **0,905 (nov)** → cobertura de **82,3%** | cálculo do Mosaico, DRE FNET 1399896 |
| Acumulado 2S26 (jul–nov) | resultado R$ 149,3 mi / distribuição R$ 155,1 mi = 96,3%; sem venda, 80,3% | FNET 1399896; cálculo do Mosaico |
| Vacância | física 1,73% / financeira 4,52% / ajustada por carências 6,05%; escritórios 7,67% física e 7,24% financeira; logística 0% | FNET 1399896 |
| Receita | escritório 60,55% / logística 39,45%; SP 66,06%, RJ 17,45%, MG 16,49% | FNET 1399896; conferido pelo informe 3T26 (FNET 1382704) |
| Contratos | atípicos 45,76%; IPCA 80,10% / IGP-M 19,90%; prazo médio remanescente de 3,26 anos | FNET 1399896 |
| Maiores imóveis por receita | Torre Crystal 13,6%; Diogo Moreira/Bunge 7,5%; Pouso Alegre 7,1%; Renner (2 CDs) ~10% da receita e ~21% do valor | FNET 1382704; cálculo do Mosaico |
| Passivo | R$ 433,0 mi (8,6% do ativo): CRI do Cabreúva R$ 265,7 mi; Bradesco/Biosquare R$ 195,3 mi a TR + 9,50% | FNET 1410964, 1399896 |
| Taxa | 1,11% a.a. sobre valor de mercado, sem performance | FNET 1399896 |
| Liquidez | R$ 7,15 mi/dia (nov/26), 9º maior peso no IFIX (2,976%) | FNET 1399896 |

**Correções que proponho ao card 04 para o `premissas.json`:**
- `rec` 0,94 → **0,905** (tirar o lucro de venda).
- `naoRec` 0,16 é **uso de reserva**; o não recorrente de nov é 0,035 (lucro de venda).
- `cri`: o fundo tem R$ 392,4 mi de CRI no ativo e R$ 265,7 mi de obrigação de securitização no passivo, não "R$ 55 mi".
- Cerrado `11111110101` está **correto**: critério 8 = 0 (prazo médio de 3,26 anos, atípicos abaixo de 50%) e critério 11 = 0 (taxa de 1,11%).

## 3. Comparação com os pares
- **HGRE11 (vizinho, lajes):** P/VP de 0,74, paga 0,85 com resultado de 0,88 (cobertura de 103%), vacância física de 7,9% e acabou de comprar a Torre D do Rochaverá a cap rate de 8,2% (FNET 1407805, 1413218, 1418106). Para exposição a laje, está mais barato que o KNRI11, com mais risco de vacância.
- **HGLG11 (logística):** P/VP de 0,89 e taxa de 0,6%, com o mesmo tipo de cobertura de ~86–88% (parecer do Rota). O KNRI11 cobra quase o dobro de taxa.
- **KFOF11:** P/VP de 0,89, paga 0,80/mês, tem reserva de 0,78/cota e taxa de 0,92% + performance (FNET 1399304). **HFOF11:** P/VP de 0,81, paga 0,060/mês "muito próximo ao FFO" e recompra cotas com 17–23% de desconto (FNET 1415237). Nos dois há taxa em cascata.
- **Global:** REITs dos EUA com desconto mediano de 19,3% sobre o NAV (1T26) e escritórios com 33,6% ([S&P Global](https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/2/nav-monitor-us-reits-end-january-at-median-16-2-discount-to-net-asset-value-97852413)). Um híbrido com 61% em lajes a 3,5% de desconto é caro na régua global; o mercado brasileiro cobra pelo selo Kinea.
- **Onde o KNRI11 é pioneiro e onde está atrás.** Pioneiro: reciclagem com ganho de verdade (TIR de 16% a.a. no Athenas e de ~11% a.a. no Jundiaí, FNET 1029050 e 1075294) e pré-locação de torre inteira em obra (FNET 865148). Atrás: taxa sobre valor de mercado (pune o cotista quando a cota sobe) e prazo médio remanescente curto nos escritórios (2,79 anos).

## 4. Recomendação convicta
**KNRI11 — AGUARDAR KNRI11 PORQUE a qualidade está lá, mas a margem de segurança não.** O fundo é núcleo de segurança: 18 imóveis, mais de 150 inquilinos, vacância física de 1,73%, passivo de 8,6% do ativo, laudo do Rochaverá confirmado por uma transação de dezembro e um Biosquare 100% locado que deve somar ~R$ 0,11/cota/mês líquido quando o aluguel começar (cálculo com dado de imprensa, não confirmado pelo fundo). Hoje, porém:
- paga 1,10 com 0,905 de recorrente (cobertura de 82%), e a diferença vem de ganho de capital;
- negocia a **0,965 do VP**, depois de +8,1% em 3 pregões sem fato novo, contra 0,89 do HGLG11, 0,74 do HGRE11 e 0,86 do IFIX;
- no recorrente, o DY é de ~6,9% (0,905 × 12 ÷ 157,96, cálculo do Mosaico). É pouco acima do Tesouro IPCA+ 2035 a 7,43% (que é tributado), com a taxa de 1,11% sobre o valor de mercado comendo parte do ganho.

**Teto de 6%, risco temporário (mantenho o consenso vigente).** Não é Quarentena: nada de "o bicho pegou". O que há é risco temporário de cobertura e de preço.

**Gatilho para COMPRAR (teto de 8%):**
- (a) gerencial mostrando o **início do aluguel do Biosquare** com resultado ≥ 1,05/cota; **ou**
- (b) **P/VP ≤ 0,92** (≈ R$ 150,60 com VP de 163,67) com a distribuição mantida em 1,10.

**Gatilho para reduzir a 4%:**
- corte da distribuição abaixo de 1,00 sem data do Biosquare; **ou**
- vacância financeira dos escritórios acima de 10%; **ou**
- nova dívida que leve o passivo acima de 15% do ativo; **ou**
- inadimplência de inquilino relevante (Renner, ~21% do valor dos imóveis).

**Colheita na virada do ciclo:** a queda do juro real valoriza as lajes AAA de SP (Biosquare em Pinheiros a 5,9% de vacância, Rochaverá na Chucri Zaidan a 12,1%) e destrava novas vendas com lucro. Mas, a 0,965 do VP, quem colhe mais na virada são os fundos com desconto maior (HGRE11 na carteira; HFOF11 fora dela).

**Nota para o CEO (transparência de setor, sem mudar regra):** pela receita, o KNRI11 é ~61% laje e ~39% galpão. Cada 1% de KNRI11 soma, na prática, ~0,6 ponto de exposição a lajes e ~0,4 a logística. O setor Logística já está no teto de 15% pela proposta do Rota (HGLG 7 + BTLG 6 + HSLG 2). O teto setorial da política conta o KNRI11 como "Híbrido", e isso está correto pela regra. Fica o registro.

## 5. Fora da carteira (dicas, nunca entram sozinhas)
- **HFOF11:** P/VP de 0,81, DY de ~12,1% (0,060 × 12 ÷ 5,95, cálculo do Mosaico), rendimento ≈ FFO segundo o gestor e recompra de cotas ativa (14,11 mi de cotas desde ago/25, com desconto médio de 17,3%). É o melhor veículo "desconto sobre desconto" para a virada dos juros. Contra: taxa em cascata, performance de 20% sobre o IFIX e carteira pesada em crédito. **Ficar de olho; não substitui o KNRI11.**
- **KFOF11:** P/VP de 0,89, 0,80/mês e reserva de 0,78/cota. Desconto menor e taxa maior que o HFOF11.
- **GARE11 / TRXF11:** P/VP de 0,88–0,93 e DY estimado de 11–12% pelas casas de análise (Safra/Santander, 1S26), **não confirmado em fonte primária** e com risco de varejo e alavancagem.
- **BCFF11 e RBRF11:** extintos (viraram BTHF11 e RBRX11). Sucessores não analisados nesta sessão.

## 6. O que NÃO foi confirmado
- **Inquilino (Amazon) e aluguel do Biosquare (R$ 6,72 mi/mês, 8 meses de carência):** só imprensa/SiiLA; a Kinea não divulga. Data de início da receita: "em até 18 meses" (ago/26), sem data no gerencial.
- Data do fim da carência de juros do financiamento Bradesco (R$ 195,3 mi a TR + 9,50%) e valor da TR usada.
- Saldo da reserva acumulada do KNRI11 em R$/cota (o gerencial não publica).
- Data de término da RMG da Torre Crystal e vacância da torre sem a garantia.
- Se haverá extraordinário em dez/26 (anúncio por volta de 30/12/2026) e o calendário exato da 2ª parcela do Athenas.
- Lastro das séries de CRI VERT na carteira (R$ 392,4 mi no ativo) e natureza dos R$ 106,7 mi de "outros valores a pagar".
- Motivo da alta de +8,1% entre 18 e 23/12/2026 (nenhum documento novo no Fundos.NET).
- Cronograma de vencimentos e revisionais por ano: o gráfico do gerencial não ficou legível na extração de texto.
- Números atuais de RBRX11, BTHF11, GARE11 e TRXF11 em fonte primária; taxa de administração do HGRE11.
- "Recorrente sem venda", "ordem de grandeza do Biosquare", "laudo por m²" e "valor da Renner" são **cálculos do Mosaico** com números oficiais (e, no Biosquare, com dado de imprensa), não números publicados pela gestora.

```json
{
  "especialista": "fii-hibridos",
  "codinome": "Mosaico",
  "data": "2026-12-26",
  "ativos": [
    {
      "ticker": "KNRI11",
      "recomendacao": "AGUARDAR",
      "risco": "temporario",
      "tetoExposicaoPct": 6,
      "consenso": { "tetoExposicaoPct": 6, "risco": "temporario", "racional": "Nucleo de qualidade (18 imoveis, vacancia fisica 1,73%, passivo 8,6% do ativo, laudo do Rochavera confirmado por transacao de dez/26), mas paga 1,10 com recorrente de 0,905 (cobertura 82%) e negocia a 0,965 do VP, o tijolo mais caro da carteira. 6% ate o aluguel do Biosquare aparecer no gerencial ou o preco cair para P/VP <= 0,92." },
      "gatilho": "COMPRAR com teto 8%: inicio do aluguel do Biosquare no gerencial com resultado >= 1,05/cota, ou P/VP <= 0,92 (~R$ 150,60) com distribuicao mantida em 1,10. Reduzir a 4%: distribuicao < 1,00 sem data do Biosquare, vacancia financeira de escritorios > 10%, passivo > 15% do ativo ou inadimplencia da Renner.",
      "dadosSugeridosPremissas": { "rec": 0.905, "naoRec": 0.035, "reservaUsada": 0.16, "pago": 1.10, "vacanciaFisica": 1.73, "vacanciaFinanceira": 4.52, "vp": 163.67, "cri": "Ativo: R$ 392,4 mi em CRI (compromissada Bradesco R$ 53,5 mi + series VERT, lastro nao confirmado). Passivo: securitizacao R$ 265,7 mi (CRI Cabreuva IPCA+7,25%, mar/2036) + financiamento Bradesco Biosquare R$ 195,3 mi TR+9,50%; passivo total 8,6% do ativo (informe 11/2026)." },
      "fontes": [
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1399896",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1410964",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1382704",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1397433",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1368920",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1238321",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1099777",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1126045",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1075294",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1029050",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1297216",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=865148",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1418106",
        "https://investnews.com.br/investimentos/nova-onda-de-predios-de-escritorio-em-sp-veja-quais-sao-os-fiis-mais-expostos/amp/",
        "https://fiis.com.br/noticias/fundo-imobiliario-knri11-anuncia-lucro-maior-locacao-14-anos"
      ]
    }
  ],
  "foraDaCarteira": [
    { "ticker": "HFOF11", "leitura": "P/VP 0,81 (5,95/7,32 em 30/11/2026), rendimento 0,060/mes ~ FFO segundo o gestor, recompra de cotas com desconto de 17-23%. Melhor veiculo 'desconto sobre desconto' para a virada dos juros; taxa em cascata e carteira pesada em credito. Ficar de olho, nao substitui o KNRI11.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1415237", "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1411177"] },
    { "ticker": "KFOF11", "leitura": "P/VP 0,89 (76,00/85,17), 0,80/mes, reserva 0,78/cota, taxa 0,92% + 20% acima do IFIX. Desconto menor e taxa maior que o HFOF11.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1399304", "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1410969"] },
    { "ticker": "RBRF11", "leitura": "Extinto: amortizado em cotas do RBRX11 (fator 0,85437912485) em dez/2025; gestora RBR comprada pelo Patria. Sucessor nao analisado.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1052546", "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1058407"] },
    { "ticker": "BCFF11", "leitura": "Extinto em 2024: carteira foi para o BTHF11 (0,8 cota BTHF11 por cota BCFF11). Sucessor nao analisado.", "fontes": ["https://riconnect.rico.com.vc/analises/bcff11-o-maior-fundo-de-fundos-imobiliarios-vai-fechar-o-que-acontece-com-os-investidores/"] }
  ],
  "naoConfirmado": [
    "inquilino e aluguel do Biosquare (Amazon, R$ 6,72 mi/mes, so imprensa/SiiLA) e data de inicio da receita",
    "fim da carencia de juros do financiamento Bradesco do Biosquare",
    "saldo da reserva acumulada do KNRI11 em R$/cota",
    "fim da RMG da Torre Crystal",
    "extraordinario de dez/26 e calendario da 2a parcela do Athenas",
    "lastro das series de CRI VERT na carteira e natureza dos R$ 106,7 mi de outros valores a pagar",
    "motivo da alta de 8,1% entre 18 e 23/12/2026",
    "numeros atuais de RBRX11, BTHF11, GARE11, TRXF11 em fonte primaria"
  ]
}
```
## FIM DO PARECER
