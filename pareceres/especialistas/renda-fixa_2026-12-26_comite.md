# Cupom (Tesouro e Renda Fixa) — Comitê do dia 25, Fase 1a — 26/12/2026

Base: minha 2ª passada de hoje (`renda-fixa_2026-12-26.md`) + reconferência feita agora na página oficial do Tesouro Direto (`tesourodireto.com.br/produtos/titulos/ipca-mais`, lida em 26/12/2026): **só IPCA+ 2032, 2040 e 2050 são ofertados**; o 2032 mostra **IPCA + 7,37%**, mínimo R$ 32,26. Base oficial de taxas (Tesouro Transparente): última data-base **23/12/2026** (taxa da manhã: 7,39%); não existe 24 nem 25/12.

## 1. O que mudou para a base
| Campo | Base hoje | Valor certo | Fonte |
|---|---|---|---|
| `politicaRF.ipcaLongoAtual` | 7,39 (já é a taxa do 2032) | **Manter 7,39 (base manhã) ou 7,37 (última cotação oficial)**. Maior taxa real **ofertada** = IPCA+ 2032. 2035 (7,37) e 2045 principal (7,16) NÃO são ofertados e não podem ser usados como referência. Faixa continua **≥ 7,0% (prêmio alto)** | Página oficial IPCA+ (26/12/2026); Tesouro Transparente, data-base 23/12 |
| Saldo do IPCA+ 2032 | R$ 726,98 | **R$ 735,34** (0,23 × PU de venda R$ 3.197,12, base 23/12). O R$ 726,98 = 0,23 × R$ 3.160,80, PU de 30/11 | Tesouro Transparente |
| Investido | R$ 713,05 | R$ 713,06 (arredondamento de 1 centavo, irrelevante) | movimentos |

## 2. Taxa mínima a exigir no secundário (BTG/AUVP): regra "empate líquido com o Tesouro do mesmo prazo"
CDB/LCI de banco grande com FGC só vale se pagar ao menos o empate abaixo (IR 15% nos dois, custódia 0,20% a.a. só no Tesouro); banco médio exige +1,00 pp de prêmio de crédito.
| Vencimento | Tesouro (interpolado) | Empate CDB IPCA+ | Banco grande ≥ | Banco médio ≥ |
|---|---|---|---|---|
| dez/2029 | 6,92% | 6,79% | 7,09% | 7,79% |
| dez/2030 | ~7,1% | 6,93% | 7,23% | 7,93% |
| dez/2031 | ~7,3% | 7,08% | 7,38% | 8,08% |
Para o IPCA+ 2032 do dono (7,60% travado): **manter até o vencimento**; marcação a mercado não é motivo de venda.

## 3. Recomendações
- **CHEGOU A HORA DE COMPRAR Tesouro IPCA+ 2032** porque: taxa real de 7,37–7,39% está no prêmio alto da política (≥ 7,0%), é o vértice mais alto entre os títulos ofertados (2040 7,22%; 2050 7,16%), Focus projeta Selic 12,75% e IPCA 5,38% em 2027 (desancoragem) e o título trava o real, o Selic não. Teto de exposição sugerido: **10% da carteira** (a classe RF tem meta de 15%, hoje 17% na ordem do dono segundo o CLAUDE.md; o aporte só entra se a classe estiver abaixo da meta pós-aporte, decisão do motor). Taxa mínima a aceitar: **7,00%** (abaixo disso cai para "prêmio bom"). PU de compra de referência R$ 3.223,08 (manhã de 23/12); PU de venda do dono R$ 3.197,12.
- **AGUARDAR Tesouro Selic**: só como reserva tática (o caixa BTG já cumpre). Gatilho: IPCA+ longo < 6,5%.
- **AGUARDAR Tesouro Prefixado 2032 (13,79%)**: curva não está aberta (+0,04 pp sobre a Selic de 13,75%), implícita 5,96% vs Focus 5,38%. Gatilho: pré ≥ Selic + 1 pp e implícita ≥ 6,5%.
- **AGUARDAR CDB IPCA+ de banco**: nenhuma oferta achada paga o prêmio de crédito (melhor: Agibank 7,75% dez/2029, +0,60 pp sobre o empate, faltam 0,40 pp para o mínimo de banco médio; BTG 7,21% dez/2031 = +0,01).
- **AGUARDAR LCI/LCA**: a Lei 15.588 mantém isenção só do que for emitido e integralizado até 31/12/2026 (art. 38); de 01/01/2027 em diante paga 5% (art. 36). Sem oferta longa em IPCA+ achada.
- **Radar (dica, decisão do dono): Tesouro Renda+ 2049** ofertado a IPCA + 7,23–7,24% (início 2030). É ponta longa, não substitui o IPCA+ 2032 para o horizonte do aporte.

## 4. Não confirmado
Secundário do BTG/AUVP (exige login) e mínimos de CDB além de R$ 1.000; oferta longa de LCI/LCA em IPCA+; CDS e DI de 23–26/12 em fonte primária; PU exato do IPCA+ 2032 a 7,00% (não calculei sem o VNA do dia); volta ao cardápio do IPCA+ 2035/2045 de principal (revalidar na abertura de 28/12/2026). Também não confirmei se a taxa da página (7,37%) é a de 26/12: a página não traz data, só a última cotação.

```json
{
  "especialista": "renda-fixa",
  "codinome": "Cupom",
  "dataParecer": "2026-12-26",
  "tipo": "comite-dia-25",
  "politicaRF": {
    "ipcaLongoAtual": 7.39,
    "ipcaLongoPaginaOficial": 7.37,
    "titulo": "IPCA+ 2032 (maior taxa real OFERTADA; 2040 7,22 e 2050 7,16)",
    "faixa": ">= 7,0 (premio alto)",
    "taxaMinimaAExigir": 7.0,
    "dataBase": "2026-12-23",
    "fonte": "https://www.tesourodireto.com.br/produtos/titulos/ipca-mais (26/12/2026); Tesouro Transparente PrecoTaxaTesouroDireto.csv"
  },
  "secundarioMinimos": {
    "referencia": "empate liquido com Tesouro de mesmo prazo; banco medio = +1,00 pp",
    "bancoGrande": {"2029-12": 7.09, "2030-12": 7.23, "2031-12": 7.38},
    "bancoMedio": {"2029-12": 7.79, "2030-12": 7.93, "2031-12": 8.08}
  },
  "ativos": [
    {
      "ticker": "Tesouro IPCA+ 2032",
      "carteira": true,
      "recomendacao": "COMPRAR",
      "taxaOfertada": 7.37,
      "taxaBaseManha": 7.39,
      "taxaTravadaDono": 7.60,
      "puVendaAtual": 3197.12,
      "puCompraAtual": 3223.08,
      "saldoCorreto": 735.34,
      "saldoNaBase": 726.98,
      "investido": 713.06,
      "tetoPct": 10,
      "precoMax": "taxa minima 7,00% a.a.; PU nao calculado (sem VNA do dia)",
      "risco": "baixo",
      "gatilho": "Taxa real < 7,0%: reduz para 'premio bom'; < 6,5%: neutro, dividir com Selic.",
      "fonte": "https://www.tesourodireto.com.br/produtos/titulos/ipca-mais",
      "naoConfirmado": ["PU a 7,00%", "taxa de 26/12 (pagina sem data)"]
    },
    {"ticker": "Tesouro Selic 2031", "recomendacao": "AGUARDAR", "tetoPct": 5, "risco": "baixo", "gatilho": "IPCA+ longo < 6,5%", "fonte": "https://api.bcb.gov.br/dados/serie/bcdata.sgs.4389/dados/ultimos/1?formato=json", "naoConfirmado": []},
    {"ticker": "Tesouro Prefixado 2032", "recomendacao": "AGUARDAR", "taxaBase": 13.79, "tetoPct": 5, "risco": "temporario", "gatilho": "pre >= Selic + 1 pp e implicita >= 6,5%", "fonte": "https://www.tesourodireto.com.br/produtos/titulos/prefixado", "naoConfirmado": []},
    {"ticker": "CDB IPCA+ (banco com FGC)", "recomendacao": "AGUARDAR", "tetoPct": 5, "risco": "temporario", "gatilho": "banco grande >= 7,09/7,23/7,38 (2029/30/31) ou medio >= 7,79/7,93/8,08", "fonte": "https://rendafixa.finance/cdb/banco-btg-pactual-dez-2031-ipca-7-21-2394243", "naoConfirmado": ["secundario BTG/AUVP (login)"]},
    {"ticker": "LCI/LCA isenta (emitida ate 31/12/2026)", "recomendacao": "AGUARDAR", "tetoPct": 5, "risco": "temporario", "gatilho": "oferta com FGC acima do piso de mesmo prazo", "fonte": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm", "naoConfirmado": ["oferta longa em IPCA+"]},
    {"ticker": "Tesouro Renda+ 2049", "carteira": false, "recomendacao": "DICA (radar, decisao do dono)", "taxaOfertada": 7.24, "tetoPct": 0, "fonte": "https://www.tesourodireto.com.br/produtos/titulos/renda-mais", "naoConfirmado": []}
  ],
  "naoConfirmado": [
    "secundario do BTG/AUVP e minimos de CDB alem de R$ 1.000",
    "oferta longa de LCI/LCA em IPCA+",
    "CDS e DI de 23-26/12 em fonte primaria",
    "PU do IPCA+ 2032 a 7,00%",
    "volta do IPCA+ 2035/2045 principal ao cardapio (revalidar 28/12/2026)"
  ]
}
```
## FIM DO PARECER
