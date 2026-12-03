# PARECER 05 — MESA MACRO, EXTERIOR & RENDA FIXA ANTICÍCLICA (Comitê Mensal, 03/12/2026)

Pesquisa web refeita nesta rodada (sem copiar parecer anterior). A busca trouxe dados **parciais e, em alguns pontos, conflitantes**: tudo que não foi confirmado está marcado **NÃO CONFIRMADO (NC)** e **nenhuma execução deve ocorrer sem checar a cotação/taxa do dia** na corretora/Tesouro.

## Macro
- **Selic:** 13,75% a.a. após o Copom de 05/11/2026 (InvestNews, 05/11/2026; em jun/2026 era 14,50%, Investidor10 18/06/2026). Ciclo de queda em curso, mas lento. Data do Copom de dezembro: **NC**.
- **IPCA 12m / Focus:** **NC** nesta rodada.
- **Curva / Tesouro:** IPCA+ 2045 (juros semestrais) a IPCA+7,59% em 05/11/2026 (InvestNews); 7,38% em 17/09/2026; 7,67% em 18/06/2026. A base do Comitê (`carteira_dados.json`) registra IPCA+2045 a 7,15% (02/12/2026) e IPCA+2032 a 7,46% (03/12/2026 intradia), ambas via InvestNews. **Divergência de ~44 pb entre 05/11 e 02/12**: pode ser fechamento de curva em novembro, mas **a taxa do site do Tesouro é NC**. Em qualquer dos dois cenários, a taxa real longa está **acima de 7,0%** (faixa "Prêmio alto").
- **Fed / EUA:** fed funds em 3,75%–4,00% (Morningstar, out/2026). O Fed manteve em 28/10/2026 com 2 dissidências a favor de alta; Bloomberg Economics (cit. em 01/12/2026) espera **alta de 25 pb em dezembro**; probabilidade de mercado (CME FedWatch): **NC**. Ou seja, o Fed está em **modo de aperto**, não de corte.
- **S&P 500:** fechou 7.404,20 em 01/12/2026 (+0,81%; ad-hoc-news), depois de **o pior novembro desde 2008** (TheStreet) com movimento de "AI trade" machucado. Máxima histórica: **NC**; o app registra o VOO ~6,8% abaixo da máxima (base do Comitê). CAPE/P-L de EM e Europa: **NC**; P/L projetado do S&P ≈ 17,6 (base do Comitê, fonte original NC).
- **Câmbio:** USD/BRL 5,5917 (AwesomeAPI, bid 02/12/2026 18:29 — base do Comitê).
- **Leitura:** juros reais brasileiros altos e curva aberta (âncora para RF longa travada) + correção das bolsas dos EUA com Fed duro = ambiente de **compra em tranches** do exterior, não de aporte único.

## ETFs (ranking anticíclico)
Preços e P/L individuais de hoje: **NC** (a busca não retornou cotações dos 7 ETFs; usar cotação do dia na execução). Dados qualitativos: expense ratios públicos conhecidos (VOO 0,03%; SPHQ ~0,15%; XLP ~0,08%; IAU 0,25%; VEA ~0,03%; VWO ~0,07%; IXC ~0,40%) — **do conhecimento do emissor, não reconfirmados hoje**. IAU: −10,2% YTD em 10/2026, ouro (LBMA) −10,4% YTD (Schwab, out/2026). Bitcoin e ouro entre os piores ativos de 2026 (nota de fim de novembro).

| Rank | ETF | Score | Peso anticíclico (% do bloco) | Papel |
|---|---|---|---|---|
| 1 | VOO | 8,4 | 26 | Núcleo passivo, 500 maiores dos EUA, custo mínimo, ~7% abaixo da máxima |
| 2 | SPHQ | 8,2 | 24 | Qualidade (ROE alto, lucro estável, baixa alavancagem), defende melhor em Fed duro |
| 3 | XLP | 7,4 | 17 | Defensivo (consumo básico); entra por proteção, não zerado por indicador isolado |
| 4 | VEA | 7,1 | 9 | Desenvolvidos ex-EUA, valuation mais baixo que os EUA, diversificação cambial |
| 5 | IAU | 7,0 | 10 | Proteção anticíclica/fiat; queda de ~10% no ano abre entrada gradual |
| 6 | VWO | 6,8 | 7 | Emergentes; sensível a dólar forte/Fed em alta, peso pequeno |
| 7 | IXC | 6,2 | 7 | Energia global; cíclico, hedge de inflação/geopolítica |

Núcleo VOO+SPHQ+XLP = **67%** do bloco (dentro de 65–70%); IAU+VEA+VWO+IXC = 33%.

- **CHEGOU A HORA DE COMPRAR VOO PORQUE** o núcleo mais líquido e barato da classe corrige depois do pior novembro desde 2008 e a classe Internacional está em 9,8% contra meta de 25%; entrar em tranches (Fed ainda pode subir juros em dezembro).
- **CHEGOU A HORA DE COMPRAR SPHQ PORQUE** qualidade resiste melhor quando o juro sobe e o "AI trade" fica volátil; lidera o bloco junto do VOO.
- **CHEGOU A HORA DE COMPRAR XLP PORQUE** defensivo com dividendo recorrente; peso calibrado (17%), sem tratar um indicador isolado como trava.
- **CHEGOU A HORA DE COMPRAR IAU PORQUE** o ouro cai ~10% no ano e é o seguro da carteira contra a pior cauda (política/fiscal/inflação); peso de proteção, 10% do bloco.
- **CHEGOU A HORA DE COMPRAR VEA PORQUE** diversifica fora dos EUA a custo baixo; peso moderado.
- **AGUARDAR VWO (entrada pequena, 7%) PORQUE** Fed em possível alta e dólar forte pesam sobre emergentes; compra só a parcela de proteção/diversificação, sem pressa de ampliar. *(Recomendação: comprar a fatia mínima do consenso, ampliar na virada do Fed.)*
- **AGUARDAR IXC (entrada pequena, 7%) PORQUE** é cíclico de energia; serve de hedge, não de núcleo. Peso mínimo.

## Renda Fixa
- **Regra aplicada (01_POLICY, seção 3):** IPCA+ longo ≥ 7,0% → "Prêmio alto: 100% do aporte de RF em IPCA+ 2035/2045". Selic alta (13,75%) + curva aberta → **travar taxa real longa**, não pós-fixado.
- **CHEGOU A HORA DE COMPRAR Tesouro IPCA+ 2035/2045 PORQUE** taxa real ≥ 7,0% travada por 9–19 anos protege a aposentadoria quando a Selic cair. **Taxa mínima a exigir: IPCA+ 7,00%** (2045 hoje ~7,15%–7,59% conforme fonte; 2032 a 7,46% em 03/12 intradia). A posição atual (IPCA+ 2032 a 7,60% travado) segue para o vencimento; marcação a mercado negativa não é motivo de venda.
- Escada: preferir o vértice de maior taxa real; empate → o mais longo (2045). Selic só para reserva tática (≤ ~5% do patrimônio).
- Alternativa AAA/FGC no secundário BTG/AUVP: só se pagar prêmio claro sobre o Tesouro equivalente; taxa de hoje **NC**.
- Mínimo do Tesouro ≈ R$ 30 por compra (política). Taxa do site do Tesouro: **NC** — conferir antes de comprar.

## Bitcoin
- Preço ≈ US$ 58 mil (inferido de nota de fim de novembro: mínima de US$ 55.106 em 21/11/2026; **cotação ao vivo NC**). Em R$ ≈ 58.000 × 5,5917 ≈ R$ 324 mil; a posição de 0,0002158 BTC ≈ R$ 70 (app: R$ 73,17) — consistente.
- Peso: 1,6% contra meta de 3% (banda 2%–4%): abaixo do mínimo da banda. Histórico: dezembro cai em 6 de 8 anos; fluxo de ETFs saindo; reunião do Fed pode pesar.
- **CHEGOU A HORA DE COMPRAR BTC (fatia pequena, só para atingir a banda) PORQUE** o peso está abaixo do piso de 2% e a política manda completar via aporte; **risco: volatilidade e queda adicional em dezembro** — comprar em duas parcelas (agora e pós-Fed). Único criptoativo permitido.

## Rebalanceamento
Base: patrimônio R$ 4.637,56 (carteira_dados.json, 03/12/2026) + aporte R$ 1.000,00 = **R$ 5.637,56** (pós-aporte). Caixa disponível: R$ 267,28 (trânsito R$ 10,84 fica fora). **Munição total = R$ 1.267,28**, sem vender nada.

| Classe | Atual (R$) | % atual | Meta | Alvo pós-aporte (R$) | Gap (R$) | Divisão do aporte (R$) |
|---|---|---|---|---|---|---|
| Ações BR | 1.935,38 | 41,7% | 35% | 1.973,15 | 37,77 | 37,45 |
| Renda Fixa | 726,98 | 15,7% | 15% | 845,63 | 118,65 | 117,65 |
| Internacional | 456,39 | 9,8% | 25% | 1.409,39 | 953,00 | 944,92 |
| FIIs | 1.167,52 | 25,2% | 22% | 1.240,26 | 72,74 | 72,12 |
| Bitcoin | 73,17 | 1,6% | 3% | 169,13 | 95,96 | 95,15 |
| **Soma** | | | | | **1.278,12** | **1.267,29** |

Gaps somam R$ 1.278,12 > munição R$ 1.267,28: escala de 99,15%. Nenhuma classe passa do máximo da banda após o aporte; Ações (41,7% hoje, acima do máx. de 40%) recebem só o resíduo e caem para ~38% pós-aporte por diluição. (Ações atuais ficam acima do máximo da banda — por regra "acima: aporte zero na classe"; a política manda não aportar; **sugestão: destinar o resíduo de R$ 37,45 a FIIs/RF caso o Comitê aplique a regra da banda estritamente** — decisão do CEO.)
- **Inconsistência aritmética apontada:** o CLAUDE.md lista "atual na ordem" (43/17/11/27/2%) diferente do `carteira_dados.json` (41,7/15,7/9,8/25,2/1,6%) — dados de datas distintas; usar o json. Pequenas frações: ETFs exigem ações fracionadas (corretora) — o app mostra qtd fracionária (VOO 0,038), **confirmar se a corretora permite**.
- Divisão do bloco Internacional (R$ 944,92 ≈ US$ 169,0): VOO R$ 245,7 · SPHQ R$ 226,8 · XLP R$ 160,6 · IAU R$ 94,5 · VEA R$ 85,0 · VWO R$ 66,1 · IXC R$ 66,1.
- **Teto setorial de 15%:** não se aplica a RF/ETFs/BTC; setores de Ações+FIIs ficam com o card 04/CEO.

## Agenda
- **FOMC: 9–10/12/2026** (EY; nota de mercado cita 9/12). Mercado/Bloomberg espera alta de 25 pb.
- **Copom de dezembro: data NC** (o último foi 05/11/2026, Selic 13,75%).
- IPCA de novembro (IBGE) e resultados/Focus semanais: datas NC.
- Rolagem de risco: fim de ano, liquidez baixa em ETFs — preferir ordens limitadas.

## Riscos e recomendações
- Dados **NC**: cotações dos 7 ETFs, IPCA, Focus, FedWatch, taxa do site do Tesouro, CAPE. Conferir tudo antes de executar.
- Risco principal: Fed subir juros em dezembro, dólar forte e correção maior em ações dos EUA → por isso **tranches** em duas datas (antes e depois do FOMC).
- Risco RF: se a taxa real do 2045 cair abaixo de 6,5% antes da compra, mudar para faixa "Prêmio bom"/neutro.
- Risco BTC: queda adicional em dezembro; peso pequeno (1,6% → ~3%).
- O que fazer: aportar ~74,6% da munição em Internacional (maior gap), ~9,3% em RF, ~7,5% em BTC; por quê: bandas da política e metas pós-aporte; risco: cotações NC e câmbio.

```json
{
  "politicaRF": {"ipcaLongoAtual": 7.15, "fonteTaxa": "IPCA+ 2045 a 7,15% em 02/12/2026 e IPCA+ 2032 a 7,46% em 03/12/2026 (InvestNews via base do Comite); IPCA+ 2045 a 7,59% em 05/11/2026 (InvestNews). Site do Tesouro NAO CONFIRMADO.", "faixa": "Premio alto (>= IPCA+7,0%): 100% do aporte de RF em IPCA+ longo", "titulo": "Tesouro IPCA+ 2035/2045 (taxa minima IPCA+7,00%)"},
  "taxasTesouro": {"ipca2045": 7.15, "ipca2032": 7.46, "selic": 13.75, "fonte": "InvestNews 02-05/12/2026 e 05/11/2026; NAO CONFIRMADO no Tesouro"},
  "etfs": {
    "VOO": {"score": 8.4, "rank": 1, "recomendacao": "COMPRAR", "porque": "Nucleo liquido e barato apos o pior novembro desde 2008; classe Internacional em 9,8% vs meta 25%; entrar em tranches.", "pesoAnticiclico": 26, "consenso": {"tetoExposicaoPct": 10, "risco": "baixo", "racional": "Nucleo passivo de menor custo; sem restricao alem do teto global."}},
    "SPHQ": {"score": 8.2, "rank": 2, "recomendacao": "COMPRAR", "porque": "Qualidade resiste melhor com Fed duro e AI trade volatil.", "pesoAnticiclico": 24, "consenso": {"tetoExposicaoPct": 10, "risco": "baixo", "racional": "Fator qualidade; nucleo do bloco junto com VOO e XLP."}},
    "XLP": {"score": 7.4, "rank": 3, "recomendacao": "COMPRAR", "porque": "Defensivo com dividendo recorrente; peso calibrado, nao zerado por indicador isolado.", "pesoAnticiclico": 17, "consenso": {"tetoExposicaoPct": 8, "risco": "baixo", "racional": "Defensivo de proteção; peso moderado por ser menos sensivel ao ciclo de alta."}},
    "VEA": {"score": 7.1, "rank": 4, "recomendacao": "COMPRAR", "porque": "Diversifica fora dos EUA a custo baixo; valuation menor.", "pesoAnticiclico": 9, "consenso": {"tetoExposicaoPct": 6, "risco": "temporario", "racional": "Protecao e diversificacao cambial; peso moderado."}},
    "IAU": {"score": 7.0, "rank": 5, "recomendacao": "COMPRAR", "porque": "Ouro -10% no ano: seguro da carteira contra cauda fiscal/inflacionaria.", "pesoAnticiclico": 10, "consenso": {"tetoExposicaoPct": 6, "risco": "temporario", "racional": "Seguro anticiclico; sem fluxo de caixa, por isso teto menor."}},
    "VWO": {"score": 6.8, "rank": 6, "recomendacao": "AGUARDAR", "porque": "Fed possivelmente em alta e dolar forte pesam em emergentes; entrar so na fatia minima do consenso.", "pesoAnticiclico": 7, "consenso": {"tetoExposicaoPct": 4, "risco": "temporario", "racional": "Emergentes sensiveis ao Fed; peso pequeno, amplia na virada do ciclo."}},
    "IXC": {"score": 6.2, "rank": 7, "recomendacao": "AGUARDAR", "porque": "Energia e ciclica: hedge, nao nucleo; fatia minima.", "pesoAnticiclico": 7, "consenso": {"tetoExposicaoPct": 4, "risco": "temporario", "racional": "Ciclico de energia como hedge geopolitico; peso minimo."}}
  },
  "fx": {"usdbrl": 5.5917, "fonte": "AwesomeAPI USD-BRL bid 02/12/2026 18:29 (base do Comite)"},
  "aporte": {
    "base": 5637.56, "municao": 1267.28,
    "classes": {"acoes": 37.45, "tesouro": 117.65, "etfs": 944.92, "fiis": 72.12, "cripto": 95.15},
    "tesouro": {"recomendacao": "COMPRAR", "titulo": "IPCA+ 2035/2045", "taxaMinima": 7.0, "consenso": {"tetoExposicaoPct": 10, "risco": "baixo", "racional": "Taxa real travada longa; Tesouro sem risco de credito."}},
    "BTC": {"recomendacao": "COMPRAR", "precoUSD": 58000, "fonte": "inferido de nota de fim de novembro; NAO CONFIRMADO", "consenso": {"tetoExposicaoPct": 3, "risco": "alto", "racional": "Unico cripto, 1,6% contra meta de 3%; compra em duas parcelas pela volatilidade."}}
  }
}
```

## FIM DO PARECER
