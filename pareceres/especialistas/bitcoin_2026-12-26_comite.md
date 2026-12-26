# Bloco (Especialista de Bitcoin) — Comitê do dia 25, Fase 1a — 26/12/2026

Cobertura: BTC (meta 3%, banda 2–4%, só Bitcoin). Bitcoin não tem LPA/VPA/DPA nem DCF: a política (`02_PHILOSOPHY.md` §7) manda alocação fixa, sem valuation. Por isso "preço máximo" não existe como número; o que vale é a regra de peso (comprar até 3%, nunca acima de 4%).

## 1. O que mudou desde o meu parecer da manhã (mesmo dia)
| Item | Manhã | Agora | Fonte e data |
|---|---|---|---|
| Preço US$ | 48.904 (CoinGecko) | **49.320** (CoinGecko); fechamento Yahoo de 25/12: US$ 49.856; 26/12 (parcial): US$ 49.340 | CoinGecko `/simple/price` e Yahoo `BTC-USD`, 26/12/2026 |
| Preço R$ | 276.275 | **278.624** (CoinGecko); **282.216** (Binance BTCBRL) | CoinGecko e Binance, 26/12/2026 |
| Altura do bloco | 981.637 | 981.699 | mempool.space, 26/12/2026 |
| Hashrate | 846,6 EH/s | 847,9 EH/s (pico de 12 meses: 1.242,1 EH/s em 16/02/2026) | mempool.space `/mining/hashrate/3d` |
| Próximo ajuste de dificuldade | −6,8% estimado | **−6,89%** estimado, bloco 981.792, faltam 93 blocos (~27/12); último ajuste: −7,18% | mempool.space `/difficulty-adjustment` |
- A base usa preço-base do Comitê de **R$ 282.252,09** (25/12/2026). Está a +1,3% do CoinGecko e igual ao Binance (R$ 282.216): **não há erro na base**. A diferença entre fontes é de câmbio/spread, não de dado errado.
- Nada mais mudou nos fundamentos: ETFs, Strategy, regulação e IR seguem como no parecer da manhã e no `conhecimento/bitcoin.md` (fluxo dos ETFs, 8-K de 21/12 e Res. BCB 519/520/521). Não refiz essas consultas hoje; o que não reconfirmei está listado em "não confirmado".

## 2. A posição do dono (base `premissas.json` e `carteira_dados.json`)
- 0,0002158 BTC; investido R$ 97,03; preço médio R$ 449.629,29; saldo R$ 60,91 pelo preço-base (−37,2%). Conferência: 0,0002158 × R$ 282.252,09 = R$ 60,91. **Confere.**
- Compras: 0,00016939 BTC por R$ 77,23 (02/10/2026) e 0,00004641 BTC por R$ 19,80 (21/10/2026), lançamentos do dono (`movimentos`). Soma R$ 97,03. **Confere.**
- Classe cripto: ~1,0% do patrimônio (R$ 5.833,16 na base), abaixo do mínimo da banda (2%). Pela política, classe abaixo do mínimo é prioridade de aporte.
- **Correção de texto da base (já sugerida de manhã):** `outros[BTC].info` diz "reserva de valor descorrelacionada". Dado: correlação diária com o S&P 500 de 0,47 em 2026 (Yahoo, cálculo do Bloco). O texto correto é "opção de longo prazo, volátil e correlacionada com ações americanas". É decisão do CEO.

## 3. Pares e alternativas (mesma exposição, outro instrumento)
| Instrumento | Taxa a.a. | IR | Observação | Fonte |
|---|---|---|---|---|
| BTC direto no BTG (o do dono) | spread da corretora: **não confirmado** | isento se vendas do mês ≤ R$ 35 mil, senão 15–22,5% | BTG na lista (b) do BCB por duas fontes secundárias; CNPJ/razão social não conferidos | `conhecimento/bitcoin.md` 26/12/2026 |
| BITH11 (Hashdex) | 0,7% | 15%, sem isenção | PL R$ 995,7 mi em 22/12/2026 | hashdex.com/pt-BR/products/bith11 |
| QBTC11 (QR Asset) | 0,7% | 15%, sem isenção | PL R$ 419,65 mi em 23/12/2026 | qrasset.com.br/qbtc11 |
| IBIT39 (BDR) | 0,25% (do IBIT) | **a conferir com o Leão** | liquidez não confirmada | iShares, 24/12/2026 |
- **Ativo de fora melhor que o nosso?** Em fundamento não há: é o mesmo ativo. Dica só para ficar de olho: se o BTG deixar de constar na lista de autorizados do BCB, o BITH11 é o plano B (nunca entra sozinho).

## 4. Recomendação convicta
**CHEGOU A HORA DE COMPRAR BTC, em parcelas pequenas, até a meta de 3% do patrimônio pós-aporte, e parar.** Por quê:
1. A classe está em 1,0%, metade do mínimo de 2%: a regra da casa pede completar. O custo é pequeno: faltam ~R$ 55,75 para o piso de 2% e ~R$ 114,08 para 3% sobre o patrimônio de hoje (o motor refaz a conta com o aporte).
2. O preço está −60,9% do topo de US$ 126.080 (06/10/2025) e −65,5% no fechamento do fundo de 05/12/2026 (US$ 43.018); o dono compra para 20+ anos e rebalanceia por aporte.
3. A tese é opção assimétrica, não proteção: o risco já está dimensionado pela meta de 3% (queda de 65% custa ~2% do patrimônio).

**Cautela honesta:** o ciclo de baixa pode não ter acabado (ciclos anteriores caíram −76,6% e −83,4%; este está em 425 dias até o fundo, o mais longo). Por isso: duas parcelas, não tudo de uma vez, e nenhum aporte acima de 3%.

- **Teto de exposição sugerido: 3% da carteira** (hard cap 4%, regra da casa). Risco: alto (volatilidade ~50% a.a.), não por insolvência.
- **Preço até onde vale comprar:** não há preço máximo por valuation (a política proíbe). Referência informativa, sem ordem: preço-base do Comitê R$ 282.252,09; o fundo da série do dono em R$ 254.306,55 (16/12/2026).
- **Gatilho que muda a tese para AGUARDAR:** classe ≥ 3%; BTG fora das listas do BCB; Strategy vendendo BTC no 8-K; saídas semanais dos ETFs > US$ 2 bi por várias semanas; hashrate > 40% abaixo do pico; decreto de IOF sobre cripto. **Quarentena** só em falha de consenso/bug com perda de fundos, quebra criptográfica demonstrada, ou proibição para pessoa física.

## 5. Não confirmado (nunca estimei)
- Razão social/CNPJ do BTG na tabela do BCB; se o BTC fica em custódia no Brasil ou no exterior; spread do BTG.
- Fluxo dos ETFs depois de 22/12 e saldo de BTC dentro dos ETFs; posição da Strategy depois do 8-K de 21/12 (próximo sai ~28/12).
- Decreto de IOF sobre cripto; início da DeCripto mensal; andamento do PL 4501/2024; placar do CLARITY no congress.gov; IR do IBIT39.

```json
{
  "especialista": "bitcoin",
  "codinome": "Bloco",
  "data": "2026-12-26",
  "tipo": "comite",
  "ativos": [
    {
      "ticker": "BTC",
      "classe": "cripto",
      "preco": { "usd": 49320, "brl": 278624, "brlBinance": 282216, "baseComiteBRL": 282252.09, "data": "2026-12-26", "fonte": "CoinGecko /simple/price; Binance BTCBRL; Yahoo BTC-USD (fechamento 25/12: 49856)" },
      "lpa": null, "vpa": null, "dpa12m": null, "roe12m": null, "roe5a": null, "payout": null,
      "valuation": "nao se aplica: politica 02_PHILOSOPHY.md secao 7, alocacao fixa sem valuation",
      "divida": null,
      "posicaoDono": { "qtd": 0.0002158, "investido": 97.03, "pm": 449629.29, "saldoBase": 60.91, "resultadoPct": -37.2, "classePct": 1.0, "confere": true },
      "mercado": { "athUSD": 126080, "athData": "2025-10-06", "quedaDoTopoPct": -60.9, "fundoFechamentoUSD": 43018, "fundoData": "2026-12-05", "volAnual2026Pct": 50.7, "correlacaoSP500_2026": 0.47, "hashrateEHs": 847.9, "hashratePicoEHs": 1242.1, "proximoAjusteDificuldadePct": -6.89, "alturaBloco": 981699 },
      "recomendacao": "COMPRAR",
      "risco": "alto",
      "tetoPct": 3,
      "tetoMaximoRegraPct": 4,
      "precoMax": null,
      "precoMaxObs": "sem preco maximo por valuation (politica); referencia informativa: base do Comite R$ 282.252,09",
      "racional": "Classe em 1,0%, abaixo do minimo de 2%: prioridade de aporte pela politica. Completar ate 3% em duas parcelas e parar; nunca acima de 4%. Opcao assimetrica de longo prazo, nao protecao (correlacao de 0,47 com o S&P 500). Ciclo de baixa pode nao ter acabado (quedas anteriores de -76,6% e -83,4%).",
      "gatilho": "AGUARDAR se classe >= 3%, BTG fora das listas do BCB, Strategy vender BTC, saidas semanais dos ETFs > US$ 2 bi por varias semanas, hashrate > 40% abaixo do pico, decreto de IOF. Quarentena so por falha de consenso com perda de fundos, quebra criptografica demonstrada ou proibicao a pessoa fisica.",
      "baseErrada": [ { "campo": "outros[BTC].info", "base": "Bitcoin - reserva de valor descorrelacionada", "certo": "opcao de longo prazo, volatil e correlacionada com acoes dos EUA (0,47 em 2026)", "fonte": "Yahoo BTC-USD x ^GSPC, calculo do Bloco, 26/12/2026" } ],
      "foraDaCarteiraObservar": [ { "ticker": "BITH11", "motivo": "plano B se o BTG sair da lista do BCB; 0,7% a.a., PL R$ 995,7 mi", "fonte": "hashdex.com/pt-BR/products/bith11, 22/12/2026" } ],
      "fontes": [
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,brl (26/12/2026)",
        "https://api.binance.com/api/v3/ticker/price?symbol=BTCBRL (26/12/2026)",
        "https://query1.finance.yahoo.com/v8/finance/chart/BTC-USD (26/12/2026)",
        "https://mempool.space/api/v1/difficulty-adjustment e /api/v1/mining/hashrate/3d (26/12/2026)",
        "conhecimento/bitcoin.md (ETFs, Strategy 8-K 21/12/2026, Res. BCB 519/520/521, P&R IRPF 2026)"
      ],
      "naoConfirmado": [
        "razao social/CNPJ do BTG na tabela do BCB; custodia Brasil x exterior; spread do BTG",
        "fluxo dos ETFs apos 22/12 e BTC dentro dos ETFs; posicao da Strategy apos 21/12",
        "decreto de IOF sobre cripto; DeCripto mensal; PL 4501/2024; placar do CLARITY; IR do IBIT39"
      ]
    }
  ]
}
```

## FIM DO PARECER
