# Parecer do Comitê do dia 25 — Turbina (Bens de Capital e Indústria) — 26/12/2026

**Cobertura:** WEGE3 (única ação da minha cobertura; sem FIIs).
**Fase:** 1a, revisão completa dos fundamentos para balizar o próximo aporte.
**Base:** meu estudo de hoje (1ª e 2ª passadas, em `pareceres/especialistas/acoes-industria_2026-12-26.md` e `conhecimento/acoes-industria.md`), mais a cotação conferida de novo hoje. Não li parecer de outro especialista nem das mesas.
**Marcação:** [P] = li o documento original da empresa ou do governo; [S] = fonte secundária; "conta minha" = cálculo sobre dado com fonte.

## 1. Veredito em 4 linhas
1. **AGUARDAR WEGE3, teto de exposição de 5%** (peso atual 4,8%). Sem venda e sem prioridade de aporte.
2. **O que mudou desde o último Comitê:** nada no preço (R$ 47,09 em 23/12/2026, última cotação disponível). A novidade é de certeza: ROIC, DPA, JCP e calendário agora têm fonte primária; tarifas dos EUA estão mapeadas.
3. **A base (`premissas.json`) está certa** em preço, LPA, VPA e ROIC. Dois pontos pedem decisão da mesa: o DPA de 0,40 (só JCP de 2026, ano anômalo) e o texto de `fontes` que cita ROIC de 23,5% (Fundamentus) ao lado do `roic` = 33 (método da WEG).
4. **Preço até onde vale comprar:** R$ 14,27 pelo motor da casa (DCF com margem de 15%). Ponto em que eu reveria o teto para cima: P/L de 12m abaixo de 22x, perto de R$ 33 (conta minha: 22 × 1,49).

## 2. WEGE3 — número a número (fonte e data)
| Indicador | Valor | Fonte e data |
|---|---|---|
| Preço e data | **R$ 47,09** em 23/12/2026 (+0,34% no dia; −5,43% no mês; −2,25% em 2026); faixa de 52 semanas R$ 41,57–53,66 | [Fundamentus](https://www.fundamentus.com.br/detalhes.php?papel=WEGE3), lido em 26/12/2026 (a data da última cotação continua 23/12). Não é fonte primária: cotação oficial da B3 **não confirmada** |
| Valor de mercado / ações | R$ 197,65 bi / 4.197,32 mi de ações | Fundamentus, 26/12/2026 |
| **LPA 12m** | **R$ 1,49** (lucro de 12m R$ 6.268,8 mi ÷ 4.197,32 mi de ações = R$ 1,4935; conta minha) | Fundamentus; lucro trimestral do [P] [release 3T26](https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/0d843d22-bfd2-85e7-70be-4cfd65c4b0c4?origin=2), 21/10/2026 (R$ 1.665,2 mi no 3T26). Soma de 12m: só no Fundamentus |
| **VPA** | **R$ 4,75** (patrimônio líquido R$ 19.956,8 mi ÷ 4.197,32 mi = R$ 4,7545; conta minha) | Fundamentus (balanço de 30/09/2026) |
| P/L / P/VP | 31,5 / 9,9 (47,09 ÷ 1,49 = 31,6; 47,09 ÷ 4,75 = 9,91; conta minha) | idem |
| **DPA 12m recorrente** | **Dois valores, a mesa 03 escolhe.** (a) **R$ 0,3993** = soma dos 4 JCP deliberados em 2026 (0,100121212 + 0,104424242 + 0,107212121 + 0,087575758), todos pagos em 10/03/2027; (b) **R$ 1,2121** = 2025 sem as 3 parcelas extraordinárias de R$ 0,412831673. Histórico: 2024 R$ 0,7558; 2023 R$ 0,6148; 2025 total R$ 2,4506 | [P] [RI WEG, tabela de dividendos](https://ri.weg.net/en/our-shares/dividends/), 26/12/2026. A base grava 0,40: **confere com (a)**, mas (a) é ano anômalo |
| Extraordinário (fora do recorrente) | 3 × R$ 0,412831673 (data-com 19/12/2025), pagos 12/08/2026, 11/08/2027, 16/08/2028 | idem; [P] release 3T26, p. 8 |
| Payout | 2025: **59,8%** (R$ 3,8157 bi); 2026 só JCP: 0,3993 ÷ 1,49 = **26,8%** (conta minha, anômalo) | [S] [brapi](https://brapi.dev/news/weg-propoe-r-3-8-bi-em-proventos-lucro-do-4t25-cai-98b2c401), fev/2026; conta minha |
| **ROE 12m** | **31,4%** (LPA ÷ VPA = 1,49 ÷ 4,75; conta minha, igual ao Fundamentus) | Fundamentus |
| **ROE médio 5 anos** | **31,2%** (valor gravado em `roe5a`). **Não reconferi nesta rodada** com as DFs de 2021–2025; a mesa 03 deve tratar como entrada da base | `premissas.json`, base atual |
| **ROIC** | **33,2%** em 12m no 3T26 (2T26: 33,6%; 3T25: 32,4%), método da WEG (NOPAT ÷ capital investido). **Fórmula e saldos não são publicados** no release nem no ITR. Fundamentus: 23,5% (método próprio) | [P] release 3T26, tabela 1 e p. 6, 21/10/2026; [P] [ITR 3T26](https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/14ddeec3-f628-4137-5047-864d8881b395?origin=2) |
| Dívida | Bruta R$ 3.754,5 mi; disponibilidades R$ 6.339,5 mi; **dívida líquida −R$ 2.585,0 mi (caixa líquido)**; dívida líquida/patrimônio −0,13 | Fundamentus (balanço de 30/09/2026); caixa líquido de cerca de R$ 2,6 bi no release 3T26 |
| Margens | Receita 3T26 R$ 10.860,8 mi (+5,7%); EBITDA R$ 2.345,2 mi, margem **21,6% (−0,6 p.p.)**; margem bruta 32,9% (−0,7 p.p.); lucro R$ 1.665,2 mi (+0,9%), 9M26 −2,2% | [P] release 3T26, 21/10/2026 |
| Receita externa | 62,5% da receita (recorde); América do Norte 54,7% da receita externa, +31,1% em US$ | [P] release 3T26 |
| Caixa operacional x lucro (9M26) | R$ 3.872,6 mi x R$ 4.681,0 mi | [P] release 3T26 |
| Capex | R$ 905,4 mi no 3T26; guidance de R$ 3,6 bi em 2026; 2027 acima disso segundo o Citi [S] | [P] release 3T26; [S] [Money Times](https://www.moneytimes.com.br/weg-wege3-projeta-crescimento-de-dois-digitos-em-2027-citi-mantem-recomendacao-de-compra-mlem/), 01/12/2026 |
| Posição do dono | 6 ações, PM R$ 46,13, peso 4,8% | `premissas.json` (base), conferido com o extrato da B3 |
| JCP a receber pelo dono | **R$ 0,5255 bruto / R$ 0,4335 líquido** em 10/03/2027 (6 × 0,087575758 e 6 × 0,07225). Não recebe as parcelas extraordinárias de 2027/2028 | [P] [Aviso aos Acionistas](https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/d276409a-0da7-32da-900e-06d27bbb6b56?origin=2), 15/12/2026 |
| Próximo resultado | **4T26 em 17/02/2027; teleconferência 18/02/2027**; AGO 20/04/2027; 1T27 em 22/04/2027 | [P] [Calendário de Eventos 2027](https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/d63c42fc-f275-0caa-7d48-b7ced5ca3b9a?origin=2) |

### Onde a base está certa e onde pede decisão
- **Certo:** preço R$ 47,09, LPA 1,49, VPA 4,75, `roic` 33, `dpa` 0,40 (como soma dos JCP de 2026), cerrado `111111011111111`.
- **Decisão da mesa 03:** o DPA que alimenta o Bazin. Com 6% de DY mínimo: R$ 0,3993 → **R$ 6,66**; R$ 1,2121 → **R$ 20,20** (conta minha). Nos dois casos, o Bazin fica muito abaixo de R$ 47,09. O dividendo complementar de fev/2027 só será conhecido com o 4T26 (não confirmado).
- **Padronização:** `roic` = 33 deve ser rotulado "ROIC WEG, release 3T26"; o 23,5% é do Fundamentus.
- **Buffett (sugestão à mesa 02):** `ownerEarnings` 7 (o caixa operacional do 9M26 ficou abaixo do lucro e o capex segue alto até 2027) e `precoValor` 3. Nota estimada em cerca de 7,8; a margem dinâmica do DCF continua 15% (faixa de 7,0 a 8,4). Decisão é da mesa 02.

## 3. Riscos e catalisadores (com fonte)
**Riscos**
- **Margem no curto prazo:** a diretoria disse que cobre (+40% em 12 meses), tarifas e custo de fábricas novas "vão continuar" [P] transcrição 3T26, 22/10/2026.
- **Tarifas dos EUA:**
  - Seção 301 do Brasil: 25% sobre produtos do Brasil desde 22/07/2026. Motores (8501) e transformadores (8504) aparecem só na lista de isenção de aeronave civil, não na lista geral. [P] [Federal Register, 20/07/2026](https://www.federalregister.gov/documents/2026/07/20/2026-14542/notice-of-action-brazils-acts-policies-and-practices-related-to-digital-trade-and-electronic-payment). Li por extração de texto do PDF; o Fisco (Codex) foi chamado para conferir no PDF original.
  - Sobretaxa de 12,5% (trabalho forçado) desde 24/07/2026 [P] [Federal Register, 28/07/2026](https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies). Se soma aos 25%: **não confirmado**.
  - Seção 232 sobre derivados de metal: 25%, ou 15% até 31/12/2027 para 8504.23 e 8504.34 [P] [Fact Sheet, 02/04/2026](https://www.whitehouse.gov/fact-sheets/2026/04/fact-sheet-president-donald-j-trump-strengthens-tariffs-on-steel-aluminum-and-copper-imports/); [P] [Anexo III](https://www.whitehouse.gov/wp-content/uploads/2026/06/Annex-III.pdf).
  - Alíquota efetiva por produto da WEG: **não confirmada**.
- **Preço:** P/L 31,5 e P/VP 9,9. O prêmio sobre os pares globais caiu a 4–10% [S] [InfoMoney, 27/07/2026](https://www.infomoney.com.br/?p=3426802), mas a régua da casa (Ke 13%) ainda não fecha.
- **ROIC sob pressão:** de 38,9% (1T24) para 33,2% com a rampa de capex [P] releases; a diretoria diz que fábricas novas pesam no curto prazo.
- **Real forte** reduz a receita em reais e a margem com defasagem.

**Catalisadores**
- 4T26 em 17/02/2027: guidance de capex de 2027 e eventual dividendo complementar.
- Fábricas de transformadores (México e Colômbia) entram no 1T27; geradores nos EUA a partir de abr/2027 [P] release 3T26.
- Direção projeta receita de dois dígitos em 2027 a câmbio constante, com 1T27 possivelmente mais lento [S] Citi via Money Times, 01/12/2026 (não é guidance publicado).
- Data centers e redes: pares reportaram pedidos de +40% a +70% (ABB Electrification +70%, margem 25,6%, [P] [ABB, 20/10/2026](https://library.e.abb.com/public/8954633d5ea54a4fb35da2ddbd1834f7/ABB-Q3-2026-press-release-English.pdf?x-sign=vbUAA2A1dQdBDNbk9ASRL7WTLlMijv8J3MLEKrqrlUq8tpbqkDRACeUsx09DVfKK)).
- Compra de 51% da V.J. Pamensky (Canadá), CAD 120,2 mi, 08/12/2026 [S] [Cenário Energia](https://cenarioenergia.com.br/2026/12/09/weg-adquire-51-da-distribuidora-canadense-v-j-pamensky-por-cad-1202-milhoes/). Risco baixo.
- Redefinição do grupo de controle (15/12/2026): 64,2% → 50,1%; famílias saem do bloco sem vender [S] [InfoMoney/Reuters](https://www.infomoney.com.br/business/weg-redefine-grupo-de-controle-com-saida-de-familiares-de-fundadores/). Efeito em free float e índices: não confirmado.

## 4. Comparação com pares do Brasil e do mundo
| Tema | Melhores do mundo | WEG | Veredito |
|---|---|---|---|
| Crescimento 3T26 | ABB +14% (Electrification +21%); Eaton +19% orgânico; Schneider +16,9% | +5,7% em R$; +13,4% no exterior em moeda local | **WEG atrás** |
| Margem | ABB Electrification 25,6% (+110 bps); ABB grupo 20,8% | EBITDA 21,6% (−0,6 p.p.) | **WEG atrás na direção** |
| Retorno sobre capital | ABB ROCE 29,9% (método próprio) | ROIC 33,2% (método próprio) | Mesma ordem; **WEG à frente em caixa líquido**. Não é comparação de mesma régua |
| Pedidos e carteira | ABB pedidos +40%, carteira US$ 32,3 bi (+35%) | Não divulga | **WEG atrás em transparência** |
| Brasil (margem 3T26) | EMBJ3 EBIT 10,9%; TUPY3 11,5%; RAPT4 12,7%; POMO4 12,0%; ROMI3 4,0% | EBITDA 21,6% | **Nenhuma industrial da B3 é melhor que a WEG** (margens de EBIT e EBITDA não são a mesma medida; conta indicativa) |

Fontes dos pares: [P] ABB (link acima); [P] [Eaton 8-K](https://www.sec.gov/Archives/edgar/data/0001551182/000155118226000037/etn09302026exhibit99.htm), 03/11/2026; [P] [Siemens](https://press.siemens.com/global/en/node/7496), 12/11/2026. Demais pares e industriais brasileiras: detalhe em `conhecimento/acoes-industria.md` (parte em fonte secundária). **P/L de dez/2026 dos pares: não confirmado.**

**Ativo de fora (só para ficar de olho, não entra no plano):** EMBJ3 (carteira recorde de US$ 35,7 bi; margem em alta; risco: proposta de tarifa de 10% sobre aviões, audiência em 14/01/2027). **Não é melhor que WEGE3.** Pares globais (ABB, Eaton, Schneider, GE Vernova) crescem mais que a WEG hoje, mas são acessíveis só pelos ETFs, cujos pesos são fixos do dono.

## 5. Recomendação convicta
**AGUARDAR WEGE3 PORQUE:**
- **Negócio:** é o melhor da carteira e está intacto: ROIC de 33,2%, caixa líquido de R$ 2,6 bi, ROE de 31,4%, 62,5% da receita no exterior.
- **Momento:** colhe o ciclo de data centers e redes um passo atrás dos pares (receita +5,7% contra +14% a +21%; margem caiu enquanto a dos pares sobe). A capacidade nova entra a partir do 1T27.
- **Preço:** P/L de 31,5; R$ 47,09 é 3,3x o máximo do motor (R$ 14,27). Nem crescimento de 30% ao ano por 5 anos fecha a conta com Ke de 13% (conta da 1ª passada).
- **Aporte:** com teto de 5% e peso de 4,8%, a ação não deve receber prioridade. Não há nada para vender: queda de margem por custo temporário não é perda de fundamento.

**Teto de exposição sugerido:** 5% do patrimônio. **Preço máximo de compra:** R$ 14,27 (motor da casa); referência de revisão do teto: R$ 33 (P/L 22x).

**Gatilhos:**
- **Para cima (teto de 6–7% e rever "CHEGOU A HORA"):** 4T26 e 1T27 com receita ≥ +10% e margem EBITDA ≥ 22%; **ou** P/L de 12m abaixo de 22x; **ou** a WEG passar a divulgar pedidos crescendo em linha com os pares.
- **Para baixo (teto de 3%):** margem EBITDA abaixo de 20% por 2 trimestres; **ou** ROIC abaixo de 25% (alerta já abaixo de 28%); **ou** escalada tarifária sobre os transformadores do México; **ou** corte de capex de data centers dos hyperscalers para 2027; **ou** M&A grande e caro.
- **Quarentena:** nenhum sinal. O bicho não pegou.

## 6. Não confirmado
- Cotação oficial da B3 (usei o Fundamentus, última cotação 23/12/2026).
- Lucro de 12m e ROE médio de 5 anos reconferidos nas DFs (usei Fundamentus e a base).
- Fórmula e saldos do ROIC da WEG.
- Guidance oficial de capex de 2027 e dividendo complementar de fev/2027 (saem em 17–18/02/2027).
- Alíquota efetiva dos EUA por produto da WEG; empilhamento 25% + 12,5%; tratamento do USMCA; fatia da venda aos EUA feita no Brasil.
- Valor do reembolso da IEEPA a receber.
- Pedidos da WEG nos leilões de baterias de dez/2026.
- Efeito da redefinição do controle em free float e índices.
- P/L de dez/2026 dos pares globais e das industriais brasileiras.

```json
{
  "especialista": "acoes-industria",
  "codinome": "Turbina",
  "data": "2026-12-26",
  "rodada": "comite-dia-25",
  "ativos": {
    "WEGE3": {
      "ticker": "WEGE3",
      "preco": 47.09,
      "dataPreco": "2026-12-23",
      "lpa12m": 1.49,
      "vpa": 4.75,
      "dpa12m": {"jcp2026": 0.3993, "recorrente2025SemExtraordinario": 1.2121, "obs": "escolha do DPA e da mesa 03; base grava 0,40 = soma dos JCP de 2026 (ano anomalo, extraordinario antecipado em 19/12/2025)"},
      "roe12m": 0.314,
      "roe5a": 0.312,
      "roe5aObs": "valor da base; nao reconferido nas DFs nesta rodada",
      "roic": 33.2,
      "roicObs": "ROIC WEG 12m 3T26 (release), metodo da empresa nao publicado; Fundamentus 23,5% e metodo proprio",
      "dividaLiquida": "-R$ 2.585,0 mi (caixa liquido)",
      "payout": {"2025": 0.598, "2026SoJcp": 0.268},
      "recomendacao": "AGUARDAR",
      "porque": "AGUARDAR WEGE3 PORQUE e o melhor negocio da carteira (ROIC 33,2%, caixa liquido, ROE 31,4%, 62,5% no exterior) mas colhe o ciclo de data centers e redes um passo atras dos pares (receita +5,7% contra +14 a +21%; margem EBITDA 21,6%, -0,6 p.p.) e o preco (P/L 31,5; R$ 47,09 = 3,3x o maximo de R$ 14,27) nao fecha nem com 30% de crescimento ao ano no DCF da casa.",
      "risco": "baixo",
      "tetoPct": 5.0,
      "tetoExposicaoPct": 5.0,
      "consenso": {
        "tetoExposicaoPct": 5.0,
        "risco": "baixo",
        "racional": "Negocio de primeira com caixa liquido; o risco e de preco e de margem no curto prazo (cobre, tarifas, fabricas novas ate o 1T27). Teto igual ao peso atual (4,8%): sem venda e sem prioridade de aporte. Sobe para 6-7% se a margem voltar a 22% com receita +10% ou se o P/L cair abaixo de 22x."
      },
      "precoMax": 14.27,
      "precoMaxObs": "motor da casa (DCF com margem dinamica de 15%); referencia de revisao do teto: R$ 33 = 22 x LPA 1,49 (conta minha)",
      "gatilho": "Para cima: 4T26/1T27 com receita >= +10% e margem EBITDA >= 22% ou P/L 12m < 22x (~R$ 33). Para baixo (teto 3%): margem EBITDA < 20% por 2 trimestres, ROIC < 25%, escalada da Secao 232 sobre transformadores do Mexico ou corte de capex de data centers em 2027.",
      "sugestoesMesas": {
        "buffett": {"competencia": 9, "moat": 9, "roe_roic": 10, "ownerEarnings": 7, "gestao": 9, "precoValor": 3},
        "cerrado15": "111111011111111"
      },
      "fontes": [
        "https://www.fundamentus.com.br/detalhes.php?papel=WEGE3 (cotacao 23/12/2026, lido em 26/12/2026; secundaria)",
        "https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/0d843d22-bfd2-85e7-70be-4cfd65c4b0c4?origin=2 (release 3T26, 21/10/2026)",
        "https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/14ddeec3-f628-4137-5047-864d8881b395?origin=2 (ITR 3T26)",
        "https://ri.weg.net/en/our-shares/dividends/ (tabela oficial de dividendos, 26/12/2026)",
        "https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/d276409a-0da7-32da-900e-06d27bbb6b56?origin=2 (aviso JCP 15/12/2026)",
        "https://api.mziq.com/mzfilemanager/v2/d/50c1bd3e-8ac6-42d9-884f-b9d69f690602/d63c42fc-f275-0caa-7d48-b7ced5ca3b9a?origin=2 (calendario 2027)",
        "https://www.federalregister.gov/documents/2026/07/20/2026-14542/notice-of-action-brazils-acts-policies-and-practices-related-to-digital-trade-and-electronic-payment (Secao 301, 20/07/2026)",
        "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies (12,5%, 28/07/2026)",
        "https://www.whitehouse.gov/fact-sheets/2026/04/fact-sheet-president-donald-j-trump-strengthens-tariffs-on-steel-aluminum-and-copper-imports/ (Secao 232, 02/04/2026)",
        "https://library.e.abb.com/public/8954633d5ea54a4fb35da2ddbd1834f7/ABB-Q3-2026-press-release-English.pdf (ABB 3T26, 20/10/2026)",
        "https://www.moneytimes.com.br/weg-wege3-projeta-crescimento-de-dois-digitos-em-2027-citi-mantem-recomendacao-de-compra-mlem/ (secundaria, 01/12/2026)"
      ],
      "naoConfirmado": ["cotacao oficial da B3 (usei Fundamentus, ultima cotacao 23/12/2026)", "lucro 12m e ROE medio 5 anos reconferidos nas DFs", "formula e saldos do ROIC da WEG", "guidance oficial de capex 2027 e dividendo complementar fev/2027 (saem em 17-18/02/2027)", "aliquota efetiva EUA por produto da WEG, empilhamento 25%+12,5%, USMCA e fatia da venda aos EUA feita no Brasil", "valor do reembolso da IEEPA", "pedidos WEG nos leiloes de baterias", "efeito da redefinicao do controle no free float e indices", "P/L dez/2026 dos pares"]
    }
  },
  "foraDaCarteira": [
    {"ticker": "EMBJ3", "nota": "ficar de olho: carteira recorde US$ 35,7 bi, margem em alta; risco: proposta de tarifa Secao 301 de 10% sobre avioes (audiencia 14/01/2027). Nao e melhor que WEGE3; nao entra no plano."}
  ]
}
```

## FIM DO PARECER
