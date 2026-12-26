# Carteira recomendada: Ações de Dividendos (26/12/2026)

**Só para olhar.** Não muda metas, plano de aporte nem a carteira do dono, e não é ordem de compra.

## Como montei (régua da casa, sem lista de site)
- **Ponto de partida:** as 15 ações da carteira (`carteira_dados.json`, base 25/12/2026, com DCF, Bazin e nota do motor) e os estudos de 25–26/12/2026 em `conhecimento/` (seguros, bancos, elétricas, petróleo, mineração, consumo, olheiro de ações).
- **Régua:** (1) dividendo recorrente de ação brasileira; (2) payout sustentável, sem pagar mais do que o negócio gera; (3) DY sobre o preço atual de pelo menos ~7% (Bazin de 6% para perenes); (4) qualidade pelo Cerrado e pela Nota Final; (5) sem dividend trap; (6) histórico de 10 anos sem corte grave.
- **Regra Suprema:** ninguém foi zerado por indicador isolado. O risco temporário vira peso menor, explicado em linguagem simples.

## Resultado: 6 ativos passaram, e eu montei só com eles
**BBSE3, PSSA3, BBDC3, TAEE11, CPFE3 e CMIG4.** São 3 do financeiro (seguros e banco) e 3 de energia elétrica (2 de rede regulada e 1 estadual).

| Ticker | Peso | Risco | Por que entrou |
|---|---|---|---|
| BBSE3 | 20% | médio | Seguradora asset-light que distribui ~100% do lucro; DY 12,8% e abaixo do valor justo do motor. |
| PSSA3 | 18% | médio | Seguradora líder, payout de ~68%, DY 7,4% e nota 8,8. Está acima do preço-teto. |
| TAEE11 | 18% | médio | Transmissão pura, margem de 85,6% e payout de 100% do lucro regulatório. Fora do motor. |
| CPFE3 | 18% | médio | Elétrica de ROE alto (24,7%) e dividendo de 90% do lucro caixa. Preço cheio (P/VP 2,04). |
| BBDC3 | 14% | médio | Banco em recuperação: DY 9%, P/VP 0,78, e o preço está abaixo do teto do motor. |
| CMIG4 | 12% | médio | DY 7%, mas lucro inflado por itens únicos, controle estatal e preço acima do teto. |

- O risco geral é **médio**. Nenhum dos seis tem "o bicho pegou". Nenhum é risco baixo, porque cada um tem um ponto de atenção real.
- **Concentração:** 52% em financeiro e 48% em energia. O teto setorial de 15% da casa vale sobre o patrimônio total do dono, não sobre esta lista; quem olhar a carteira deve checar o que já tem em Bancos e Seguros.
- **Preço:** só BBSE3 (abaixo do justo) e BBDC3 (abaixo do teto) estão em preço de compra pelo motor. PSSA3, CMIG4, TAEE11 e CPFE3 são boas pagadoras com preço cheio, então o peso delas assume aporte aos poucos.

## Quem ficou de fora e por quê
| Ticker | Motivo (resumo) |
|---|---|
| PETR4 | Paga bem hoje (DY ~9%, 45% do caixa livre). Mas o histórico de 10 anos tem corte grave: sem dividendos nos exercícios de 2015 e 2016 (histórico público, **não reconferido nesta rodada**). Também tem risco político (imposto de exportação, preço do diesel) e dividendo atrelado ao Brent. |
| VALE3 | Cíclica, com dividendos suspensos em 2015–2016 e após Brumadinho (histórico público, **não reconferido**). A própria Vale diz que o extraordinário é menos provável com dívida acima de US$ 15 bi. |
| BBAS3 | Payout cortado de 30% para 25% e guidance de lucro cortado pela metade. É o oposto de recorrente. |
| ITSA4, EGIE3, ABEV3, B3SA3, SAPR4, FLRY3, WEGE3, KLBN4 | DY recorrente abaixo de ~5%, ou dividendo em queda. |
| ISAE4 | P/VP 0,76 e DY 7,9% parecem bons, mas o lucro caiu 40% no 4T25 e 32% no 2T26, e **não confirmei o payout contra o lucro** (risco de dividend trap). Fica no radar até a leitura do release. |
| CXSE3 | Bancassurance boa (ROE 69,6%, payout 91,3%), mas tem menos de 10 anos de bolsa (listada em 2021). |
| TIMS3 | Paga 108% a 111% do lucro normalizado (com recompra) e tem ROE médio de 5 anos de 11,8%. O dividendo declarado até 23/12 rende só 3,3%. |
| CURY3, DIRR3 | Cíclicas, com poucos anos de histórico (Cury) ou dividendo que oscila muito (Direcional: R$ 2,64 em 2025 e R$ 0,50 em 2026). |

## O que **não** consegui confirmar (dizer "não sei" é parte da régua)
- **Histórico de 10 anos sem corte grave:** não confirmei em fonte primária para nenhum dos seis. Para a BBSE3, só vi 2023 a 2025. A seleção é **provisória** nesse item.
- **TAEE11 e CPFE3 não passaram pelo motor** (DCF, margem de segurança e nota da casa). Tudo deles vem do release da empresa ou de agregador.
- **Os DYs de TAEE11 e CPFE3 vêm do Investidor10 (agregador)**, de 25/12/2026. Não conferi no RI.
- **ISAE4:** DY de 7,9% ou 6,6% conforme a fonte. Por isso ficou fora.

## Riscos desta carteira como um todo
1. **Selic em 13,75%** (Copom, 09/12/2026) e primeiro corte só no 2º semestre de 2027: renda fixa concorre com DY de 7%.
2. **Lucro de seguradora e banco perto do pico:** BBSE3 e PSSA3 têm prêmio/lucro em queda, e o BBDC3 ainda tem inadimplência de 4,6%.
3. **Risco político:** CMIG4 (controle estadual) e a relação do BBSE3 com o BB (contrato até 2033).
4. **Carteira nova de 6 ativos** = concentrada. A ordem do dono vale mais: não use como lista de compra.

```json
{
 "id": "acoes-dividendos",
 "titulo": "Ações de Dividendos",
 "tema": "Ações brasileiras que pagam dividendo recorrente e sustentável, com DY de 7% ou mais sobre o preço atual.",
 "regua": "Régua da casa: dividendo recorrente (Bazin 6% para perenes), payout sustentável, DY sobre o preço de 23-25/12/2026 de pelo menos ~7%, qualidade pelo Cerrado/Nota Final do motor, sem dividend trap e histórico de 10 anos sem corte grave (este último item NÃO confirmado em fonte primária). Passaram 6 ativos.",
 "data": "2026-12-26",
 "itens": [
  {
   "ticker": "BBSE3",
   "nome": "BB Seguridade",
   "peso": 20,
   "motivo": "Seguradora que não precisa de capital para crescer e por isso distribui quase todo o lucro; o conselho aprovou 100% do lucro de 2026 em dividendos. O preço está abaixo do valor justo do motor.",
   "risco": "O prêmio da Brasilseg cai (guidance de -15% a -11%) e o lucro de 2027 deve refletir isso, então o dividendo futuro tende a ser menor que o dos últimos 12 meses. O contrato com o BB vai até 2033.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 36,26; DPA 12m R$ 4,64; DY 12,8%; payout ~98% (DPA 4,64 / LPA 4,73); valor justo (DCF do motor) R$ 41,44; teto R$ 35,22; nota 8,2; P/L ~7,7. Lucro recorrente 9M26 R$ 6,804 bi (+0,1%). Payout de 96,7% em 2025 e 81,7% em 2024 (imprensa).",
   "fonte": "carteira_dados.json (motor, 25/12/2026); Fundamentus 23/12/2026; MD&A 3T26 da BB Seguridade (04/11/2026); Fato Relevante 18/12/2026; Investidor10/Suno (payout 2024-25)",
   "dataDado": "2026-12-25"
  },
  {
   "ticker": "PSSA3",
   "nome": "Porto Seguro",
   "peso": 18,
   "motivo": "Seguradora líder, com ROAE de 17,6% e dividendo equivalente a cerca de dois terços do lucro. A Nota Final é 8,8, a mais alta da lista.",
   "risco": "O lucro recorrente caiu 14,3% no 3T26, a Saúde tem sinistralidade de 82% e o Bank teve guidance revisto para pior. O preço está acima do teto do motor.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 40,32; DPA 12m R$ 3,00; DY 7,4%; payout ~68% (3,00 / LPA 4,41); Bazin R$ 50,00; valor justo R$ 39,78; teto R$ 33,81 (preço 19% acima); nota 8,8. Lucro recorrente 3T26 R$ 712,7 mi, ROAE 17,6%.",
   "fonte": "carteira_dados.json (motor, 25/12/2026); Fundamentus 23/12/2026; Investidor10/Visno Invest (3T26)",
   "dataDado": "2026-12-25"
  },
  {
   "ticker": "TAEE11",
   "nome": "Taesa (unit)",
   "peso": 18,
   "motivo": "Transmissora de energia com receita regulada e margem de 85,6%; distribui 100% do lucro regulatório. É renda previsível e longa.",
   "risco": "A dívida líquida subiu 19,7% no trimestre após a compra de R$ 2,4 bi em ativos, o lucro regulatório do 9M26 caiu 4,7% e o preço já embute um prêmio (P/VP 1,63). Fora do motor da casa.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 38,88; DY 12m 8,04%; P/L 8,14; P/VP 1,63; ROE 20,01%. Ebitda regulatório 9M26 R$ 1.826,5 mi (margem 85,6%); lucro regulatório 9M26 R$ 763,2 mi (-4,7%); dívida líquida R$ 12.472,7 mi. Dividendos 2026: R$ 0,90 (abril) e R$ 1,0561 por unit (data-com 16/11/2026).",
   "fonte": "Release 3T26 da Taesa (11/11/2026) via conhecimento/acoes-eletricas.md; Investidor10 (agregador, 25/12/2026); Suno/MeusDividendos (proventos 2026)",
   "dataDado": "2026-12-25"
  },
  {
   "ticker": "CPFE3",
   "nome": "CPFL Energia",
   "peso": 18,
   "motivo": "Elétrica com ROE de 24,7% e dívida controlada, que pagou 90% do lucro caixa de 2025 em dividendos. Boa pagadora de qualidade.",
   "risco": "O preço está cheio (P/VP 2,04), o lucro do 3T26 caiu 6,4% por efeito contábil da renovação das concessões e não confirmei o dividendo por ação de 2026. Fora do motor da casa.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 42,37; DY 12m 8,81%; P/L 8,27; P/VP 2,04; ROE 24,70%. Lucro 3T26 R$ 1,289 bi (-6,4%); 9M26 R$ 4,6 bi (+11,0%); dívida líquida/Ebitda 2,46x (limite 3,75x). Dividendos de R$ 4,3 bi sobre o resultado de 2025 (90% do lucro caixa).",
   "fonte": "Investidor10 (agregador, 25/12/2026); release 3T26 da CPFL via Cenário Energia (13/11/2026); BB Investalk (nov/2026)",
   "dataDado": "2026-12-25"
  },
  {
   "ticker": "BBDC3",
   "nome": "Bradesco (ON)",
   "peso": 14,
   "motivo": "Banco em recuperação real, com ROAE acima de 15% por quatro trimestres seguidos e DY de 9%. O preço está abaixo do teto do motor.",
   "risco": "A inadimplência acima de 90 dias é de 4,6% e as provisões subiram 24%. O aumento de capital de R$ 10 bi em out/2026 dilui o acionista.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 13,07; DPA 12m R$ 1,18; DY 9,0%; payout ~52% (1,18 / LPA 2,29); teto R$ 13,48; valor justo R$ 16,85; P/VP 0,78; nota 7,6. ROAE 3T26 16,1%; Basileia 16,0%; cobertura 142,6%.",
   "fonte": "carteira_dados.json (motor, 25/12/2026); Fundamentus 23/12/2026; imprensa 3T26 (parecer 03 de 09/12/2026); meusdividendos/Seu Dinheiro (JCP, 25/12/2026)",
   "dataDado": "2026-12-25"
  },
  {
   "ticker": "CMIG4",
   "nome": "Cemig (PN)",
   "peso": 12,
   "motivo": "Elétrica com DY de 7%, dívida em 2,43x e concessões de Emborcação e Nova Ponte prorrogadas por 30 anos. O peso é menor por prudência.",
   "risco": "Controle estatal (risco político), lucro contábil inflado por itens únicos e preço acima do teto do motor. A regra de prorrogação das usinas ainda precisa ser confirmada.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 10,87; DPA 12m R$ 0,76; DY 7,0%; payout ~54% (0,76 / LPA recorrente 1,41); valor justo R$ 10,19; teto R$ 8,15 (preço 33% acima); nota 7,1; P/VP 1,01. Lucro ajustado 3T26 R$ 922,8 mi (+18,0%); dívida líquida/Ebitda 2,43x.",
   "fonte": "carteira_dados.json (motor, 25/12/2026); Fundamentus 23/12/2026; release 3T26 da Cemig via conhecimento/acoes-eletricas.md",
   "dataDado": "2026-12-25"
  }
 ],
 "semNada": null,
 "naoConfirmado": [
  "Histórico de 10 anos de proventos sem corte grave: não confirmado em fonte primária para nenhum dos 6 ativos; para BBSE3 só vi 2023-2025.",
  "TAEE11 e CPFE3 não passaram pelo motor da casa (DCF, margem de segurança, Cerrado): sem preço-teto oficial.",
  "DY de TAEE11 e CPFE3 vêm de agregador (Investidor10, 25/12/2026); dividendo por ação de 2026 da CPFE3 não confirmado.",
  "LPA recorrente do CMIG4 (1,41) e do PSSA3 (4,41, anualizado do 3T26) são estimativas do motor, ainda sem o release primário.",
  "Corte de dividendos da PETR4 e da VALE3 em 2015-2016: histórico público, não reconferido nesta rodada.",
  "ISAE4: payout contra lucro e DY (7,9% ou 6,6% conforme a fonte) não confirmados; fica de fora até ler o release."
 ]
}
```

## FIM DO PARECER
