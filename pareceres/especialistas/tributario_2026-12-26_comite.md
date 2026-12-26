# Leao (Tributario) — Comite do dia 25, rodada de 26/12/2026

## 0. Escopo (leia primeiro)
Minha cobertura e o modulo de Imposto de Renda (`imposto_renda.js`) e a aba IR/DARF. **Nao cobri fundamentos de ativo** (LPA, VPA, DPA, ROE, P/VP, cobertura de FFO, preco maximo, teto de exposicao): sao das mesas 02-05 e dos especialistas setoriais. Nao os estimei: no json ficam `null` e "nao confirmado". Nao ha "CHEGOU A HORA DE COMPRAR" meu para nenhum papel; o que dou e o efeito do imposto em cada classe.
Lido: CLAUDE.md, `conhecimento/tributario.md`, `premissas.json` (movimentos, proventosB3, lancamentosManuais), `proventos_eventos.json`, `proventos_carteira.js` (livro, rodado com hoje = 26/12/2026). Nao li outros pareceres.

## 1. Veredito do mes (dezembro/2026)
- **Vendas em dezembro: nenhuma.** `movimentos` de dezembro tem so compras (KLBN4 em 03, 04 e 21/12; GPUS11 1, GOLD11 5 e MUND11 6 em 21/12) e a incorporacao LVBI11 -> HGLG11 em 16/12 (nao e venda).
- **DARF devido: R$ 0,00.** Sem venda de acao, ETF, FII nem BTC nao ha ganho a apurar. DARF 6015 so nasce de venda com lucro (ETF e FII sem isencao de R$ 20 mil; acao tem isencao de R$ 20 mil/mes). Nada a pagar ate o ultimo dia util de janeiro/2027 por conta de dezembro. Prejuizo a compensar: nenhum (sem venda).
- **Compras nao geram imposto**, so entram no custo (PM). Aportes de ETF da B3 e de acao nao tem retencao.
- **Lei 15.270/2025 nao pega o dono:** a retencao de 10% so incide sobre lucros/dividendos acima de R$ 50 mil/mes pagos por uma mesma empresa (vale desde 01/01/2026). Maior dividendo do mes: R$ 1,21 (PETR4). Fonte: Receita Federal, noticia de dez/2025 e Perguntas e Respostas "Tributacao de altas rendas" (gov.br/receitafederal, dez/2025). O IR minimo de 10% mira renda acima de R$ 600 mil/ano e exclui FII, Fiagro, LCI, LCA, CRI e CRA (IPEA, Carta de Conjuntura 70, nota 8, fev/2026); nao se aplica.

## 2. Proventos de dezembro (livro `proventos_carteira.js`, valor oficial x quantidade na data-com)
Recebidos de 01 a 26/12:
| Papel | Tipo | Pago em | Bruto R$ | Liquido R$ | Conferido |
|---|---|---|---|---|---|
| BBDC3 | JCP | 01/12 | 0,09 | 0,07 | extrato B3 |
| LVBI11 | Rendimento FII | 07/12 | 1,00 | 1,00 | extrato B3 |
| HGBS11 | idem | 14/12 | 0,68 | 0,68 | extrato B3 |
| HGLG11 | idem | 14/12 | 1,17 | 1,17 | extrato B3 |
| HGRE11 | idem | 14/12 | 0,85 | 0,85 | extrato B3 |
| HSLG11 | idem | 14/12 | 0,65 | 0,65 | extrato B3 |
| JSRE11 | idem | 14/12 | 1,00 | 1,00 | extrato B3 |
| KNRI11 | idem | 14/12 | 1,10 | 1,10 | extrato B3 |
| PMLL11 | idem | 14/12 | 1,00 | 1,00 | extrato B3 |
| RBVA11 | idem | 15/12 | 1,80 | 1,80 | extrato B3 |
| ALZR11 | idem | 23/12 | 0,34 | 0,34 | so anuncio oficial (extrato B3 acaba em 18/12) |
| BTLG11 | idem | 23/12 | 0,81 | 0,81 | so anuncio oficial |
| PETR4 | Dividendo | 23/12 | 1,21 | 1,21 | so anuncio oficial |
| VOO | Dividendo (EUA) | 23/12 | — | 0,34 (US$ 0,06 x PTAX 5,6568) | informado pelo dono, liquido |

Totais recebidos: **FIIs R$ 10,40 (isento)** · **dividendo PETR4 R$ 1,21 (isento)** · **JCP BBDC3 R$ 0,09 bruto / R$ 0,07 liquido** · **VOO R$ 0,34 (conta no exterior)** = **R$ 12,02 liquidos**.
Ainda cai em dezembro: ABEV3 em **30/12**: dividendo R$ 0,94 (isento) e JCP R$ 1,14 bruto / R$ 0,94 liquido (liquido **estimado** com 17,5%; o valor real vem no extrato) = R$ 1,88 liquidos.
Fica para 2027 (nao entra no ano-base 2026 como recebido, mas entra como "a receber" se o fundo/empresa ja creditou): ITSA4, BBDC3, ALUP4, EGIE3 (jan); PETR4 (fev/mar), WEGE3 (mar), FLRY3 (mar), PSSA3 e BBDC3 (abr), CMIG4 (jun/dez/2027).
Regras aplicadas (fonte e data no caderno `conhecimento/tributario.md`): JCP com IR de 17,5% desde 01/01/2026 (Lei 9.249/95 art. 9 par. 2, LC 224/2025); dividendo de acao brasileira isento; rendimento de FII isento para PF quando o fundo cumpre as condicoes legais (cotas em bolsa, minimo de cotistas, PF com menos de 10% das cotas — condicao do fundo, nao confirmei fundo a fundo nesta rodada: nao confirmado).

## 3. Incorporacao LVBI11 -> HGLG11 (16/12/2026)
- Nao e venda: nao ha ganho, nao ha DARF. A baixa de 1 LVBI11 e a entrada de 0,73 HGLG11 aparecem no extrato B3 de movimentacao.
- Para a declaracao: LVBI11 sai de Bens e Direitos 07/03 (zerado) e o custo dele passa para o HGLG11. **O rateio exato do custo nao esta confirmado em fonte primaria nesta rodada.** O que li: a Receita (Orientacao Tributaria sobre fundos, pergunta 25, base Lei 14.754/2023 art. 30) diz que a incorporacao entre fundos do mesmo regime nao gera IRRF; o texto veio cortado e a regra do custo nao apareceu. Recomendo o dono guardar o fato relevante da fusao e o informe do administrador e eu so fecho o numero do custo quando houver essa fonte.
- Fracao: o livro mostra HGLG11 com 1,73 cota. Se o administrador pagar em dinheiro a fracao, isso seria alienacao (pequena). **Nao confirmado**; olhar o extrato de janeiro.

## 4. O que o dono precisa guardar para a declaracao (IRPF 2027, ano-base 2026)
1. Informe de rendimentos do BTG (CNPJ do banco/corretora, posicao em 31/12, dividendos, JCP e IRRF) e do Tesouro Direto (CNPJ do banco/corretora no informe).
2. Extrato anual da B3 (area do investidor) — fecha com o `proventosB3` e traz as compras com data e preco.
3. Notas de negociacao e os prints dos eventos de preco medio do BTG (PM de KLBN4 etc.); as 4 compras de 21/12 foram lancadas "pelo print do app", sem nota: pedir a nota de corretagem desse dia.
4. Conta internacional (SPHQ, VOO): extrato anual, comprovante do dividendo de 23/12, e a PTAX das datas de compra e de pagamento (a base ja guarda `cambio`). Dividendo de ETF do exterior vai em Bens e Direitos (quadro Aplicacao Financeira), nao em rendimentos tributaveis de PF/Exterior; o imposto de 15% e apurado na declaracao anual pela Lei 14.754 (DARF 0211 conforme meu caderno). Aliquota retida nos EUA: **nao confirmada** (o dono informou so o liquido).
5. BTC: 0,0002158 BTC; abaixo de R$ 5.000 do mesmo tipo pode ficar fora de Bens e Direitos (Ajuda IRPF 2026 p.189); mesmo assim guarde o historico das compras de 21/10.
6. Pendencias no modulo (nao bloqueiam o mes): faltam CNPJ de GPUS11, GOLD11, MUND11 (60.832.345/0001-33, 37.985.763/0001-49, 69.122.962/0001-10 no meu caderno) e de CDII11, JURO11, IFRI11 (48.973.783/0001-16, 42.730.834/0001-00, 53.556.099/0001-79) em `proventos_cadastro.json` — nao editei (fora do meu escopo). Os CNPJs de BBAS3, EGIE3 e ALUP4 ja estao corretos hoje. `imposto_renda.js` ainda tem ETF da B3 como candidato 07/06 (confirmado nos regulamentos de GPUS11 e MUND11; GOLD11 a conferir): o CEO aplica quando o Fisco confirmar.
7. Testes do modulo: `node --test testes/imposto_renda.test.js` = 20 de 20 passam (rodado hoje).

## 5. Efeito tributario por classe (informativo, sem ordem)
- Acoes: lucro em venda isento ate R$ 20 mil vendidos no mes; acima, 15% (DARF 6015). Dividendo isento; JCP 17,5% exclusivo na fonte.
- FIIs: rendimento isento (PF, condicoes do fundo); ganho na venda 20% sem isencao, DARF 6015. Fusao LVBI11/HGLG11 sem imposto.
- ETFs da B3 (GPUS11, GOLD11, MUND11): ganho 15% sem isencao dos R$ 20 mil, DARF 6015; sem come-cotas (regulamentos, itens 11.8-11.10 e 13.8-13.10). Como o aporte e so compra, hoje o efeito e zero.
- Exterior (SPHQ, VOO): 15% anual na declaracao (Lei 14.754), sem isencao; vender para rebalancear teria custo e a politica ja proibe.
- Renda fixa (Tesouro): IR regressivo na venda/vencimento, retido pelo banco, nada a fazer em dezembro. BTC: isento ate R$ 35 mil vendidos no mes.

## 6. Nao confirmado
Fundamentos de todos os ativos (fora do meu escopo); condicao de isencao de cada FII; rateio de custo e eventual fracao em dinheiro da fusao LVBI11/HGLG11; aliquota retida nos EUA no dividendo do VOO; JCP bruto x liquido na linha 10; "Caixa BTG" em 06/01; GOLD11 em 07/06; ETF no exterior 07/99 x 04/99; valor real do credito de ABEV3 em 30/12.

```json
{
  "agente": "tributario",
  "data": "2026-12-26",
  "ir_dezembro": {
    "vendas": 0,
    "darfDevido": 0,
    "darfCodigo": "6015 (nao se aplica este mes)",
    "recebidoLiquido": 12.02,
    "fiisIsentos": 10.40,
    "dividendoAcaoIsento": 1.21,
    "jcpBruto": 0.09,
    "jcpLiquido": 0.07,
    "exteriorVOO_RS": 0.34,
    "aReceberAte31_12": { "ABEV3_dividendo": 0.94, "ABEV3_jcp_liquido_estimado": 0.94 },
    "fontes": ["proventos_carteira.js sobre proventos_eventos.json e premissas.json (26/12/2026)", "gov.br/receitafederal noticia dez/2025 Lei 15.270", "gov.br/receitafederal orientacao tributaria fundos, pergunta 25 (Lei 14.754 art. 30)"]
  },
  "ativos": [
    { "ticker": "LVBI11", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); fusao em HGLG11 sem imposto, custo a confirmar", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "extrato B3 de movimentacao 18/11-18/12/2026", "naoConfirmado": ["rateio do custo", "fracao em dinheiro"] },
    { "ticker": "HGLG11", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); rendimento 14/12 R$ 1,17 isento", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "extrato B3", "naoConfirmado": ["fundamentos", "condicao de isencao do fundo"] },
    { "ticker": "PETR4", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); dividendo R$ 1,21 isento em 23/12", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "proventos_eventos.json (oficial)", "naoConfirmado": ["fundamentos"] },
    { "ticker": "BBDC3", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); JCP R$ 0,09 bruto, IR 17,5%", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "extrato B3", "naoConfirmado": ["fundamentos"] },
    { "ticker": "ABEV3", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); credito em 30/12", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "proventos_eventos.json (oficial)", "naoConfirmado": ["fundamentos", "valor liquido real do JCP"] },
    { "ticker": "VOO", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); dividendo US$ 0,06 liquido, 15% anual na declaracao", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "informado pelo dono 26/12/2026; BCB PTAX 23/12/2026", "naoConfirmado": ["aliquota retida nos EUA"] },
    { "ticker": "GPUS11", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); IR 15% no ganho, 07/06 confirmado no regulamento", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "Fundos.NET doc 912181", "naoConfirmado": ["CNPJ no cadastro do app"] },
    { "ticker": "MUND11", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); IR 15% no ganho, 07/06 confirmado no regulamento", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "Fundos.NET doc 1321024", "naoConfirmado": ["CNPJ no cadastro do app"] },
    { "ticker": "GOLD11", "recomendacao": "SEM RECOMENDACAO (fora da cobertura); 07/06 ainda a conferir", "tetoPct": null, "precoMax": null, "fundamentos": null, "fonte": "regulamento BNP vigente 18/06/2025 (omisso)", "naoConfirmado": ["codigo 07/06", "CNPJ no cadastro do app"] }
  ]
}
```

## FIM DO PARECER
