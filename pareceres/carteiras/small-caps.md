# Carteira recomendada: Small Caps (26/12/2026)

**Só para olhar.** Não muda metas, plano de aporte nem a carteira do dono, e não é ordem de compra.

## Corte de tamanho usado
- **Small cap = valor de mercado abaixo de R$ 10 bilhões.** O corte é meu: a casa não define um.
- **Como medi:** patrimônio líquido × P/VP, da tabela geral do Fundamentus de 23/12/2026 (conta minha, não é o valor de mercado oficial). Resultado dos cinco escolhidos: TGMA3 R$ 2,04 bi, POMO4 R$ 3,88 bi, LEVE3 R$ 4,34 bi, DIRR3 R$ 4,87 bi e CURY3 R$ 8,24 bi.
- **Liquidez:** exigi mais de R$ 10 mi por dia (critério 13 do Cerrado). Todas passam: TGMA3 R$ 15,0 mi, LEVE3 R$ 22,9 mi, POMO4 R$ 88,7 mi, DIRR3 R$ 122,1 mi e CURY3 R$ 129,9 mi (Fundamentus, 23/12/2026).

## Como montei (régua da casa, sem lista de site)
- **Ponto de partida:** varredura de ~756 papéis da tabela do Fundamentus (23/12/2026), filtrados por valor de mercado abaixo de R$ 10 bi, P/L até 13, ROE de 12 meses de pelo menos 15%, liquidez e dívida baixa. Depois usei o estudo do olheiro de ações de 26/12/2026 (`conhecimento/olheiro-acoes.md`), que já calculou DCF (fórmula do `valuation.ps1`), Bazin e Graham para cada uma.
- **Régua:** qualidade (ROIC/ROE altos, dívida baixa, caixa), desconto contra o DCF com margem de segurança e o Bazin, e risco calibrado (Regra Suprema: ninguém zerado por indicador isolado).
- **Aviso honesto:** pelo Cerrado **nenhuma passa de 7,6 com o que confirmei**, e o olheiro marcou todas como AGUARDAR. Elas entram como "para olhar", com peso menor pelo risco, não como compra.

## Resultado: 5 ativos passaram, e eu montei só com eles
**CURY3, TGMA3, LEVE3, DIRR3 e POMO4.** Três delas estão perto do preço-teto ou abaixo dele (CURY3, DIRR3 e POMO4); a TGMA3 e a LEVE3 estão um pouco acima.

| Ticker | Peso | Risco | Por que entrou |
|---|---|---|---|
| CURY3 | 25% | médio | Construtora de baixa renda com ROIC de 40%, caixa líquido e preço abaixo do DCF com margem. |
| TGMA3 | 22% | médio | Logística de veículos com caixa líquido, ROIC de 27,8% e DY de 7,1%. Está 19% acima do teto. |
| LEVE3 | 20% | médio | Autopeças com ROE de 60%, dívida baixa e DY de 9,5%. Preço colado no teto. |
| DIRR3 | 18% | alto | Construtora com preço abaixo do DCF com margem e dívida baixa. Dividendo recorrente não confirmado. |
| POMO4 | 15% | alto | Ônibus barato (P/L 3,7, P/VP 0,91), mas com lucro em queda livre (-43% no 3T26). |

- **Concentração:** 43% em construção (CURY3 e DIRR3) e 100% em cíclicas: o risco comum é a Selic em 13,75% e o ciclo de habitação e de veículos.
- **Atenção ao plano do dono:** Ações BR estão acima da meta de 35% (39,1% em 26/12/2026), então qualquer ideia daqui **não tem pressa** pela política da casa.

## Quem ficou de fora e por quê
| Ticker | Motivo (resumo) |
|---|---|
| TEND3 | Prejuízo de 2021 a 2023 (reprova o critério 5 do Cerrado). |
| CYRE3 | Barata, mas dívida líquida/EBITDA de 2,2x e lucro -21% no 3T26. Tem R$ 8,5 bi de valor de mercado, mas a qualidade não passou. |
| INTB3 | Preço de R$ 15,80 acima do DCF com margem (R$ 12,71); lucro maior que o EBIT por incentivo fiscal (peso não confirmado). |
| FIQE3 | P/L de 12,5 e P/VP de 2,26: sem desconto. |
| LREN3 | Lucro recorrente -24,5% no 3T26, e a empresa abandonou as metas de crescimento 2026-2030. |
| VIVA3 | Lucro em queda (-30% no 1T26 e queda no 3T26); histórico de governança com o fundador não confirmado. |
| GRND3, MDNE3, PLPL3 | DY inflado por extraordinário (GRND3 e MDNE3) ou queda de 68% sem motivo confirmado (PLPL3). |
| SEER3, RANI3 | ROE médio de 5 anos de -0,2% (SEER3) e ROE de 12 meses de 9,8% (RANI3). |
| JHSF3, WIZC3, RIAA3, VTRU3, MILS3, TFCO4, LAVV3, PINE4 | Passam no filtro numérico, mas **não foram estudadas** pela casa. Ficam no radar, sem nota. |

## O que **não** consegui confirmar (dizer "não sei" é parte da régua)
- **Cerrado:** só os itens que confirmei. Fundação há mais de 20 anos, liderança no setor, segmento de listagem e histórico de 10 anos estão em aberto para as cinco.
- **DCF:** é o indicativo do olheiro, não o oficial da mesa 03. O motor ainda não tem margem dinâmica para estes ativos.
- **DIRR3:** dividendo recorrente. Foi R$ 2,64 por ação em 2025 e só R$ 0,50 em 2026 (data-com 28/12/2026); o DY é 0,0% na tabela do Fundamentus de 23/12/2026.
- **LEVE3:** peso da reposição (aftermarket) na receita e segmento de listagem.
- **TGMA3:** quem vendeu a participação relevante comunicada em 19/11/2026; o LPA normalizado tira R$ 29 mi de crédito tributário.
- **Valor de mercado:** é conta minha (PL × P/VP), não o valor de mercado oficial da B3.

## Riscos desta carteira como um todo
1. **Selic em 13,75%** (Copom, 09/12/2026) e primeiro corte só no 2º semestre de 2027, pesa em construção, veículos e consumo.
2. **Cíclicas com lucro no pico ou em queda:** o lucro de 12 meses pode estar acima do normal.
3. **Eleição e fim da escala 6x1:** o Congresso de 2027 é mais à direita, mas o custo de mão de obra deve subir. Impacto por empresa: **não confirmado**.
4. **Liquidez menor que a das grandes:** TGMA3 negocia ~R$ 15 mi por dia.

```json
{
 "id": "small-caps",
 "titulo": "Small Caps",
 "tema": "Empresas brasileiras de menor valor de mercado (abaixo de R$ 10 bi) com retorno alto sobre o capital, dívida baixa e preço perto ou abaixo do teto da casa.",
 "regua": "Valor de mercado abaixo de R$ 10 bi (PL x P/VP, Fundamentus 23/12/2026; conta minha), liquidez acima de R$ 10 mi por dia, ROE de 12 meses de pelo menos 15%, dívida baixa e desconto contra DCF (margem) e Bazin pela régua da casa. Passaram 5 ativos; nenhum passa de 7,6 no Cerrado com o que foi confirmado, por isso o peso é calibrado pelo risco.",
 "data": "2026-12-26",
 "itens": [
  {
   "ticker": "CURY3",
   "nome": "Cury Construtora",
   "peso": 25,
   "motivo": "Construtora de baixa renda com retorno altíssimo e caixa líquido, e o preço está abaixo do DCF com margem de segurança. É a de melhor qualidade da lista.",
   "risco": "Os distratos (vendas desfeitas) subiram para 15% das vendas brutas no 3T26 e o setor depende do orçamento do FGTS/MCMV e da Selic. Acima de 20% de distratos é alerta.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 26,75; P/L 7,1; P/VP 4,6; ROE 65,1% (5a: 55,9%); ROIC 40,2%; margem líquida 17,6%; caixa líquido; DY 2026 8,4% (R$ 2,24). DCF indicativo R$ 34,81 (com margem R$ 27,84; com LPA médio de 3a R$ 21,96); Bazin R$ 28,00; Graham R$ 22,09. Lucro 3T26 R$ 313,9 mi (+23%). Valor de mercado ~R$ 8,24 bi.",
   "fonte": "Fundamentus (23/12/2026); olheiro de ações (26/12/2026); Investidor10 (10/11/2026, resultado 3T26)",
   "dataDado": "2026-12-23"
  },
  {
   "ticker": "TGMA3",
   "nome": "Tegma",
   "peso": 22,
   "motivo": "Logística de veículos novos, com caixa líquido, retorno alto e dividendo de 60% do lucro. Ótima empresa, só que o preço já passou do teto.",
   "risco": "O negócio depende das vendas de veículos (cíclico), a margem EBITDA caiu 1,4 ponto no 3T26 e a empresa integrou duas aquisições (Transcopa e ABC Cargas) em novembro.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 30,97; P/L 7,0; P/VP 1,97; ROE 28,1% (5a: 23,1%); ROIC 27,8%; margem líquida 11,1%; caixa líquido; DY 2026 7,1% (R$ 2,21). DCF indicativo R$ 32,46 (com margem R$ 25,97, com LPA sem o crédito tributário); Bazin R$ 27,62; Graham R$ 37,45. Lucro 3T26 R$ 117 mi (+46,5%, com R$ 29 mi de crédito tributário). Valor de mercado ~R$ 2,04 bi.",
   "fonte": "Fundamentus (23/12/2026); release 3T26 da Tegma (04/11/2026) via olheiro de ações (26/12/2026)",
   "dataDado": "2026-12-23"
  },
  {
   "ticker": "LEVE3",
   "nome": "Mahle Metal Leve",
   "peso": 20,
   "motivo": "Autopeças de motor com retorno sobre o capital altíssimo, dívida baixa e dividendo alto. O preço está colado no teto.",
   "risco": "Vive de motor a combustão: risco de longo prazo para quem tem horizonte de 20 anos ou mais. O peso da reposição na receita não foi confirmado.",
   "nivelRisco": "medio",
   "numeros": "Preço R$ 32,06; P/L 6,5; P/VP 3,9; ROE 59,9% (5a: 58,5%); ROIC 34,5%; margem líquida 12,5%; dívida líquida/EBITDA 0,8x; DY 2026 9,5% (R$ 3,05). DCF indicativo R$ 38,80 (com margem R$ 31,04); Bazin R$ 38,07; Graham R$ 30,17. Valor de mercado ~R$ 4,34 bi.",
   "fonte": "Fundamentus (23/12/2026); olheiro de ações (26/12/2026); Investidor10 (histórico 2016-2025, 26/12/2026)",
   "dataDado": "2026-12-23"
  },
  {
   "ticker": "DIRR3",
   "nome": "Direcional Engenharia",
   "peso": 18,
   "motivo": "Construtora de baixa renda com retorno alto e pouca dívida, e o preço está abaixo do DCF com margem. É a mais perto de virar compra pela régua.",
   "risco": "O dividendo recorrente não está confirmado (R$ 2,64 em 2025 contra R$ 0,50 em 2026), o lucro caiu 12,6% no 3T26 e a compra de 30% da Pacaembu dá 10,5% da empresa aos sócios dela.",
   "nivelRisco": "alto",
   "numeros": "Preço R$ 9,38; P/L 5,9; P/VP 1,94; ROE 32,9% (5a: 23,7%); ROIC 10,2%; margem líquida 17,1%; dívida líquida/EBITDA 0,5x. DCF indicativo R$ 13,65 (com margem R$ 10,92); Bazin R$ 6,25; Graham R$ 13,15. Lucro 3T26 R$ 200,7 mi (-12,6% a/a). Valor de mercado ~R$ 4,87 bi.",
   "fonte": "Fundamentus (23/12/2026); olheiro de ações (26/12/2026); Times Brasil e Investidor10 (3T26 e Pacaembu, 08/12/2026)",
   "dataDado": "2026-12-23"
  },
  {
   "ticker": "POMO4",
   "nome": "Marcopolo (PN)",
   "peso": 15,
   "motivo": "Fabricante de carrocerias de ônibus muito barata pelo lucro e pelo patrimônio, com dívida baixa e retorno bom. O desconto é grande mesmo com o lucro menor.",
   "risco": "O lucro do 3T26 caiu 43%, a produção caiu 25% e a empresa anunciou PDV; o governo cancelou a compra de 7,5 mil ônibus. Se o LPA de 12 meses ficar abaixo de R$ 0,60, a tese de preço cai.",
   "nivelRisco": "alto",
   "numeros": "Preço R$ 3,11; P/L 3,7; P/VP 0,91; ROE 25,0% (5a: 22,4%); ROIC 15,9%; margem líquida 12,0%; dívida líquida/EBITDA 1,3x; DY 2026 6,9% (R$ 0,295). DCF indicativo R$ 6,42 (com margem R$ 5,13; com LPA R$ 0,60: R$ 4,27 e R$ 3,42); Bazin R$ 3,69; Graham R$ 8,08. Lucro 3T26 R$ 186,5 mi (-43%). Valor de mercado ~R$ 3,88 bi.",
   "fonte": "Fundamentus (23/12/2026); olheiro de ações (26/12/2026); DGABC e Investidor10 (3T26, 03/11/2026)",
   "dataDado": "2026-12-23"
  }
 ],
 "semNada": null,
 "naoConfirmado": [
  "Corte de R$ 10 bi: é escolha minha (a casa não define); o valor de mercado vem de PL x P/VP do Fundamentus, não do valor oficial.",
  "Cerrado: itens de fundação há mais de 20 anos, liderança, segmento de listagem e histórico de 10 anos em aberto para as 5; a nota confirmada fica entre 5,9 e 6,5 (máxima 7,6 a 9,4).",
  "DCF indicativo do olheiro, não o oficial da mesa 03; sem margem dinâmica do motor para estes ativos.",
  "DIRR3: dividendo recorrente (R$ 2,64 em 2025, R$ 0,50 em 2026, data-com 28/12/2026) não confirmado.",
  "LEVE3: peso da reposição na receita e segmento de listagem não confirmados.",
  "TGMA3: identidade de quem vendeu a participação relevante (comunicado de 19/11/2026) não confirmada.",
  "Efeito do fim da escala 6x1 sobre as cinco empresas: não confirmado.",
  "JHSF3, WIZC3, RIAA3, VTRU3, MILS3, TFCO4, LAVV3 e PINE4 passam no filtro numérico, mas não foram estudadas pela casa."
 ]
}
```

## FIM DO PARECER
