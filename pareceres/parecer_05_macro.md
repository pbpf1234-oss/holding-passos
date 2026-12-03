# PARECER 05 — Mesa Macro, Exterior e Renda Fixa Anticíclica
Data do parecer: 03/12/2026. Pesquisa web via busca (sem acesso direto ao Tesouro Direto/BCB). Tudo que não foi confirmado em fonte primária está marcado **NÃO CONFIRMADO**. Nada foi editado em premissas/carteira/relatório.

## Macro
| Item | Valor | Fonte / data | Status |
|---|---|---|---|
| Fed funds (alvo) | 3,75%–4,00% (alta de 0,25 p.p. em 16/09/2026; mantido em 28/10/2026, votos 10–2, dois dissidentes pediam nova alta) | federalreserve.gov, comunicados 16/09 e 28/10/2026 | Confirmado. Próxima reunião FOMC em dezembro: data exata NÃO CONFIRMADA (calendário habitual: 2ª semana de dezembro) |
| Curva EUA | NÃO CONFIRMADO | — | — |
| Selic | Sinais conflitantes: Itaú (nov/2026) cita 13,75% mantida; Focus (Forbes, nov/2026) mediana Selic fim-2026 de 13,50% e 2027 de 12,50%. Outros textos trazem 12,25% e 15% (datas antigas) | Itaú Private Insights; Forbes Brasil nov/2026 | **NÃO CONFIRMADO** o nível exato. Em qualquer cenário a Selic segue alta (>12%) |
| Focus IPCA 2026 | 5,22% (antes 5,19%) | Forbes Brasil, Focus de 03/11/2026 | Parcialmente confirmado (edição de novembro; a de 01/12 NÃO CONFIRMADA) |
| IPCA 12m e IPCA 2027 | NÃO CONFIRMADO | — | — |
| Curva prefixada (DI1/Prefixado) | NÃO CONFIRMADO | — | — |
| USD/BRL | R$ 5,5872 (fechamento de 02/12/2026; dólar +0,01%, após queda do PIB brasileiro e leilões de US$ 2 bi do BC) | ADVFN 02/12/2026 | Confirmado |
| Valuation S&P 500 | P/L projetado 17,59 (StockAnalysis); P/L 12m 22,94 (Yahoo) | StockAnalysis/Yahoo, ~30/11/2026 | Fontes divergem; CAPE, EM e Europa NÃO CONFIRMADOS |

Leitura: juros reais brasileiros muito altos, câmbio em R$ 5,59 e Fed em ciclo de alta (não de corte). Isso mantém o prêmio de risco da RF brasileira alto e o exterior caro em valuation de S&P 500.

## ETFs (ranking anticíclico)
Dados confirmados: VOO a ~US$ 669,79 (Investing.com, 30/11/2026) e US$ 679,17 (Yahoo); faixa 52 semanas US$ 578,46–718,47. Drawdown do VOO vs. máxima de 52 semanas: 669,79/718,47 − 1 = **−6,8%** (679,17 → −5,5%). Preço, P/L e drawdown de SPHQ, XLP, VWO, VEA, IXC e IAU: **NÃO CONFIRMADOS** nesta rodada. As taxas de despesa abaixo vêm de conhecimento prévio (não verificadas hoje). Os scores abaixo são julgamento qualitativo (papel na carteira, valuation relativo e correlação), **não** calculados sobre preços confirmados. O CIO deve tratá-los como provisórios.

| Rank | ETF | Taxa desp. (não verif.) | Papel | Score | Postura |
|---|---|---|---|---|---|
| 1 | VEA (Europa/Japão desenvolvidos) | ~0,05% | diversificação fora dos EUA, valuation relativo mais baixo | 7,0 | AGUARDAR confirmação de preço, mas é o 1º do radar a entrar |
| 2 | VWO (emergentes) | ~0,07% | beta EM, desconto vs. EUA | 6,5 | AGUARDAR (preço NÃO CONFIRMADO; concentra China) |
| 3 | SPHQ (S&P 500 Quality) | ~0,15% | qualidade; já em carteira | 6,5 | CHEGOU A HORA DE COMPRAR SPHQ porque é o núcleo de qualidade já em carteira, classe 14 p.p. abaixo da meta e preço perto da máxima, o que pede aporte parcelado (fracionado) |
| 4 | VOO | ~0,03% | núcleo passivo EUA; já em carteira | 6,0 | CHEGOU A HORA DE COMPRAR VOO porque tem custo mínimo e recuo de ~6,8% da máxima, em doses pequenas dado o P/L alto (22,9 em 12m) |
| 5 | XLP (consumo básico EUA) | ~0,08% | defensivo | 5,5 | AGUARDAR: sem preço confirmado |
| 6 | IAU (ouro) | ~0,25% | hedge de crise/câmbio | 5,0 | AGUARDAR: sem preço confirmado |
| 7 | IXC (energia global) | ~0,40% | cíclico/petróleo, já temos exposição a Petróleo e Gás BR | 4,0 | AGUARDAR |

Divisão sugerida do aporte internacional (R$ 1.000 → ver Rebalanceamento): 50% SPHQ, 50% VOO enquanto os 5 ETFs de radar não tiverem preço confirmado. Por causa da fração mínima das corretoras internacionais, só vale entrar no radar quando o preço e o drawdown forem confirmados pelo CIO.

## Renda Fixa
Taxas do Tesouro Direto (IPCA+; fontes de imprensa, **não** o site do Tesouro; conferir antes de comprar):
- IPCA+ 2045 com juros semestrais: **IPCA + 7,15%** em 02/12/2026 (InvestNews, 02/12/2026; recuo após fala de Trabuco).
- IPCA+ 2045 principal: IPCA + 7,09% em 27/11/2026 (Calculadora.com.br, dados do Tesouro). Mínima recente de 7,14% e consolidação ao redor de 7,20% (Investidor10).
- IPCA+ 2050: IPCA + 7,10% (02/12/2026).
- IPCA+ 2032: NÃO CONFIRMADO hoje (último valor no repositório: 7,78% em 17/11/2026). IPCA+ 2035: NÃO ofertado, conforme premissas. Prefixado 2029/2032/2035: **NÃO CONFIRMADO**.
- Aviso: a taxa de 7,52% em `politicaRF.ipcaLongoAtual` (17/11) está desatualizada. As fontes mais recentes dão 7,0%–7,2%.

Enquadramento na seção 3 do `01_POLICY.md`: IPCA+ longo ≥ 7,0% = **prêmio alto: 100% do aporte de RF em IPCA+ (2035/2045)**. Não chega a 8,0% (excepcional). Taxa mínima de compra recomendada: **IPCA + 7,00%** (piso da faixa). Se o IPCA+ 2045 recuar abaixo de 7,00%, cai para a faixa "prêmio bom" (≥ 6,5%) e o aporte continua em IPCA+ longo. Selic alta e curva aberta: **não há razão para CDI+/pós-fixado além da reserva tática**.

**CHEGOU A HORA DE COMPRAR Tesouro IPCA+ 2045 porque** paga ~IPCA+ 7,15% (faixa "prêmio alto" da política), trava taxa real por 19 anos, e a Selic alta é temporária. Risco: marcação a mercado negativa se a taxa abrir ainda mais (não é motivo de venda) e o risco fiscal brasileiro. Comprar o título com juros semestrais ou principal é decisão de fluxo; para acumulação, o **principal** (sem cupom) rende mais pelo reinvestimento embutido.

Posição atual: IPCA+ 2032 R$ 726,98 (IPCA+ 7,60% travado). Manter até 15/08/2032.

## Bitcoin
- Preço: fontes divergentes em 02–03/12/2026: US$ 56.033 (ADVFN, −6,05% no dia), 56.031 (Binance), 57.901 (Bitget), 60.047 (OKX). Faixa de trabalho: **~US$ 56.000** (conservadora). Valor da posição no app: R$ 73,17 (base do Comitê, 0,0002158 BTC). Usando US$ 56.000 × 5,5872 × 0,0002158 ≈ **R$ 67,5** (cálculo meu).
- Posição ≈ 1,4%–1,6% do patrimônio vs. meta 3% (banda 2%–4%): **abaixo do mínimo** da banda, o que dá prioridade de aporte.
- Risco: queda de ~6% em um dia, volatilidade alta; o teto de 4% da banda protege o patrimônio.
- **CHEGOU A HORA DE COMPRAR BTC porque** a classe está abaixo do mínimo da banda (2%) e o preço caiu forte. O aporte é pequeno (≤ 3% do total), então o risco absoluto é limitado.

## Rebalanceamento
Base de cálculo: patrimônio R$ 4.713,68 (carteira_dados) = Brasil R$ 4.257,62 + offshore US$ 81,62 × 5,5872 (≈ R$ 456,0). Metas e bandas conforme `premissas.json` e `01_POLICY.md` (AUVP). Valores por classe vêm do resumo de `carteira_dados.json`; FIIs e Ações incluem o que o app mostra (não reauditei ativos).

| Classe | Valor R$ | % atual | Meta | Banda | Desvio vs. meta | Status |
|---|---|---|---|---|---|---|
| Ações BR | 1.999,78 | 42,4% | 35% | 30–40 | +7,4 p.p. | **acima do máximo** → aporte zero |
| Renda Fixa | 726,98 | 15,4% | 15% | 10–20 | +0,4 p.p. | na meta |
| Internacional | 455,46 | 9,7% | 25% | 20–30 | −15,3 p.p. | **abaixo do mínimo** |
| FIIs | 1.180,17 | 25,0% | 22% | 17–27 | +3,0 p.p. | dentro da banda, acima da meta |
| Bitcoin | 73,17 | 1,6% | 3% | 2–4 | −1,4 p.p. | **abaixo do mínimo** |
| Caixa/trânsito | 278,12 | 5,9% | — | — | — | munição |

Inconsistências: (1) o `resumo.classes[].meta` de `carteira_dados.json` ainda mostra as metas antigas (30/25/22/20/3) e o texto do CLAUDE.md mostra "Atual na ordem" diferente (43/17/11/27/2). Os percentuais do CLAUDE.md não batem com o app (RF 17% vs. 15,4%, Internacional 11% vs. 9,7%, Bitcoin 2% vs. 1,6%). Rode `valuation.ps1` com as metas novas antes de publicar. (2) Soma dos percentuais do app: 42,4+15,4+9,7+25,0+1,6+5,9 = 100,0%. OK. (3) A soma dos valores: 1.999,78+726,98+455,46+1.180,17+73,17+278,12 = 4.713,68. OK.

Distribuição de **R$ 1.000 + caixa disponível (R$ 267,28 + R$ 10,84 de trânsito = R$ 278,12)** = base R$ 1.278,12, sem vender nada. Patrimônio pós-aporte: R$ 4.713,68 + 1.000 = R$ 5.713,68 (o caixa já está contido no total, então só os R$ 1.000 são dinheiro novo). Metas em R$ sobre 5.713,68: Internacional 25% = 1.428,42; Bitcoin 3% = 171,41; RF 15% = 857,05.
Regra: prioridade 1 = classes abaixo do mínimo, proporcional à distância da meta. Déficit Internacional = 1.428,42 − 455,46 = R$ 972,96; déficit Bitcoin = 171,41 − 73,17 = R$ 98,24; soma = 1.071,20, maior que R$ 1.000. Proporção: Internacional 90,8%, Bitcoin 9,2%.
- **Internacional: R$ 880** (SPHQ R$ 440 + VOO R$ 440, ~US$ 79 no total a R$ 5,5872 = US$ 78,7 + custos de câmbio; pode exigir fracionário)
- **Bitcoin: R$ 90**
- **Renda Fixa: R$ 30** (mínimo do Tesouro ≈ R$ 30; IPCA+ 2045 principal), para manter a RF na meta de 15% (já incluído nos R$ 880 + R$ 90 + R$ 30 = R$ 1.000). Se o CIO preferir não aportar em RF, somar os R$ 30 à Internacional.
- Ações BR: R$ 0 (acima da banda). FIIs: R$ 0 (acima da meta).
- Caixa de R$ 278,12 fica reservado para o próximo aporte (reserva tática; a política permite até ~5% do patrimônio, e 5,9% está pouco acima).
Alternativa: usar o caixa de R$ 278,12 como parte do aporte, o que leva a base a R$ 1.278,12; nesse caso Internacional R$ 1.100 e Bitcoin R$ 120, e RF R$ 58, ainda sem ultrapassar o máximo de nenhuma banda (Internacional pós = 1.555,46/5.992 ≈ 26%). Cálculo aproximado, o motor vence.

Teto setorial de 15%: maior setor hoje é Bancos 10,6% (alerta amarelo só a partir de 12,75%). Nenhum setor ultrapassa. Nenhum aporte desta rodada vai para setores BR.

## Agenda
- **FOMC (EUA):** reunião de dezembro/2026. Data exata NÃO CONFIRMADA. Risco de nova alta (dois dissidentes em outubro pediam alta).
- **Copom:** reunião de dezembro/2026. Data NÃO CONFIRMADA (confirmar no calendário do BCB). O Itaú indica Selic mantida na última reunião.
- **Focus** semanal (segundas-feiras).
- **IPCA de novembro** (IBGE, meados de dezembro) e **resultados:** NÃO CONFIRMADOS.
- Proventos em trânsito: Dez/2026 R$ 9,25 (conforme premissas).

## Riscos e recomendações
1. **Dado crítico não confirmado:** Selic exata, curva prefixada, IPCA 12m e preços dos 5 ETFs do radar. Antes de executar, o CIO deve conferir o site do Tesouro Direto e as cotações dos ETFs.
2. `politicaRF.ipcaLongoAtual` (7,52%) está desatualizada. Valor mais recente: 7,15% (02/12). Faixa da política segue "prêmio alto (≥ 7,0%)". Se cair abaixo de 7,0%, a faixa vira "prêmio bom".
3. Fed em alta e S&P 500 com P/L 12m ≈ 23 é risco de valuation, e por isso o aporte no exterior deve ser parcelado.
4. Risco cambial: dólar a R$ 5,59 com leilões do BC sinalizando estresse; o aporte internacional em BRL compra pelo câmbio do dia.
5. Bitcoin: queda de ~6% em um dia, mas posição abaixo do mínimo da banda. Aportar só o necessário.
6. Risco de RF: marcação a mercado negativa se a taxa abrir mais. Não é motivo de venda.
7. Divergência entre as metas do CLAUDE.md ("atual na ordem") e `carteira_dados.json`: o validador deve ser rodado.

```json
{
  "politicaRF": {
    "ipcaLongoAtual": 7.15,
    "fonteTaxa": "IPCA+ 2045 juros semestrais a IPCA+7,15% em 02/12/2026 (InvestNews); principal 7,09% em 27/11/2026 (Calculadora.com.br/Tesouro). Taxa do site do Tesouro hoje NAO CONFIRMADA.",
    "faixa": ">=7,0% (premio alto): 100% do aporte de RF em IPCA+ longo",
    "titulo": "Tesouro IPCA+ 2045 (principal)"
  },
  "taxasTesouro": {
    "ipca2045": 7.15,
    "ipca2050": 7.10,
    "ipca2032": "NAO CONFIRMADO (ultimo 7,78% em 17/11/2026)",
    "ipca2035": "nao ofertado",
    "prefixado2029": "NAO CONFIRMADO",
    "prefixado2032": "NAO CONFIRMADO",
    "prefixado2035": "NAO CONFIRMADO",
    "taxaMinimaCompra": 7.00,
    "dataTaxa": "2026-12-02"
  },
  "etfs": {
    "VEA":  {"score": 7.0, "rank": 1, "recomendacao": "AGUARDAR", "porque": "Valuation relativo menor que EUA, mas preco/drawdown NAO CONFIRMADOS; 1o do radar a entrar apos conferir preco."},
    "VWO":  {"score": 6.5, "rank": 2, "recomendacao": "AGUARDAR", "porque": "Desconto de valuation vs. EUA, mas preco NAO CONFIRMADO e concentracao em China."},
    "SPHQ": {"score": 6.5, "rank": 3, "recomendacao": "COMPRAR", "porque": "Nucleo de qualidade ja em carteira; classe internacional 15 p.p. abaixo da meta; aporte parcelado por preco alto."},
    "VOO":  {"score": 6.0, "rank": 4, "recomendacao": "COMPRAR", "porque": "Custo minimo, ~6,8% abaixo da maxima de 52 semanas (669,79 vs 718,47); P/L 12m 22,9 pede aporte em doses."},
    "XLP":  {"score": 5.5, "rank": 5, "recomendacao": "AGUARDAR", "porque": "Defensivo sem preco confirmado."},
    "IAU":  {"score": 5.0, "rank": 6, "recomendacao": "AGUARDAR", "porque": "Hedge sem preco confirmado."},
    "IXC":  {"score": 4.0, "rank": 7, "recomendacao": "AGUARDAR", "porque": "Ciclico de energia; ja ha exposicao a petroleo e gas no Brasil."}
  },
  "fx": {"usdbrl": 5.5872, "data": "2026-12-02", "fonte": "ADVFN", "fedFunds": "3,75%-4,00%", "selic": "NAO CONFIRMADO (13,50%-13,75% segundo Focus/Itau de nov/2026)"},
  "aporte": {
    "base": 1000,
    "internacional": 880,
    "etfs": {"SPHQ": 440, "VOO": 440},
    "bitcoin": 90,
    "rendaFixa": 30,
    "acoes": 0,
    "fiis": 0,
    "caixaReservado": 278.12,
    "observacao": "Sem vendas; Acoes acima da banda (42,4% vs max 40%); FIIs acima da meta; RF na meta. Motor vence."
  }
}
```

## FIM DO PARECER
