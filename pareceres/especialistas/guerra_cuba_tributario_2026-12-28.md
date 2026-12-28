# Ataque dos EUA a Cuba (28/12/2026): o que muda de imposto para a carteira — Leão (Tributário)

**Resposta curta:** o evento **não muda nenhuma regra de imposto**. Imposto só aparece se o dono **vender** (ou sacar/remeter). Se ele não vender nada, nada muda: não há DARF, não há imposto sobre ganho "no papel" (cambial ou de preço) e a declaração de 2027 continua sendo pelo **custo de compra**.

Fontes consultadas hoje (28/12/2026), só oficiais: Lei 14.754/2023 (Planalto), Decreto 12.499/2025 (Planalto), MP 1.303/2025 (Planalto, página com anotação de vigência), Ajuda do Programa IRPF 2026 v1.5 (Receita, estudada em 26-27/12/2026, ver `conhecimento/tributario.md`). Dólar de referência: PTAX venda 24/12/2026 = R$ 5,6779 (BCB SGS 1, em `precos_guerra_cuba_2026-12-28.md`); hoje o dólar quase não se mexeu (+0,05% offshore).

## 1. Dólar mais alto e o ganho cambial no exterior (SPHQ, VOO, conta no exterior) — Lei 14.754/2023
- ETF nos EUA é "aplicação financeira no exterior" (art. 3º, §1º, I). O "rendimento" inclui a **variação cambial** (art. 3º, §1º, II).
- **Quando é tributado:** só na **realização** — alienação, resgate, amortização, vencimento ou liquidação (art. 3º, §2º). Dividendo é tributado quando recebido. Alíquota **15% no ajuste anual** (art. 2º, §1º), sem isenção mensal e sem DARF mensal.
- **Conversão:** custo pela cotação de venda do BC na data da compra; venda pela cotação de venda do BC na data da venda (art. 15). Ou seja: se o dólar sobe e o dono **vende**, o ganho cambial entra na base dos 15%. **Se não vende, a alta do dólar não gera imposto.** Pessoa física com aplicação direta não tem tributação de ganho não realizado (a regra de 31/12 é só para controladas, art. 5º, que o dono não tem).
- **Conta corrente no exterior sem juros:** a variação cambial **não é tributada** (art. 2º, §3º), desde que em instituição autorizada pelo regulador local.
- **Dólar em espécie:** ganho cambial isento até venda equivalente a US$ 5.000 no ano (art. 2º, §§4º-5º).
- Lembrete prático: SPHQ e VOO estão **abaixo do custo** na base (`premissas.json`: investido 58 x saldo 53,95; 28 x 24,45) e são posições pequenas. Venda hoje geraria prejuízo, não imposto (regra exata de compensação desse prejuízo não conferida no texto da lei nesta sessão). Não é recomendação de venda: são "sem novos aportes" por decisão do dono.

## 2. IOF de câmbio e remessa — situação oficial
- **Decreto 12.499, de 11/06/2025** (texto do Planalto, sem alteração posterior anotada), art. 15-B do Decreto 6.306/2007:
  - remessa para **investimento** no exterior: **1,10%** (inciso XXI-A);
  - transferência para disponibilidade própria no exterior (sem finalidade de investimento): **3,5%** (XXI);
  - compra de moeda em espécie: **3,5%** (XX); cartão internacional/pré-pago: **3,5%** (X);
  - ingressos residuais: 0,38% (XXV).
- A página do Planalto traz "Vide" ao Decreto Legislativo 176/2025 e à ADC 96 no STF; o **resultado do STF não foi confirmado em fonte oficial nesta sessão** (o portal do STF recusou o acesso automático). A página do decreto não mostra revogação nem alteração.
- **Não há mudança de IOF por causa do evento.** Para o dono, isso só importa se ele voltar a remeter dinheiro — e a decisão de 21/12/2026 já foi parar de remeter (aportes pequenos demais; Internacional agora pelos ETFs da B3, sem IOF de câmbio).

## 3. ETFs da B3 (GPUS11, MUND11, GOLD11) e Bitcoin — vender por medo custa imposto
- **ETF de renda variável na B3:** ganho na venda tributado a **15%** (operação comum), **sem a isenção de R$ 20 mil/mês** (essa isenção é só para venda de **ações** à vista), DARF **6015** até o último dia útil do mês seguinte (Ajuda IRPF 2026, renda variável, p.307-324; regra já codificada em `imposto_renda.js`). Day trade: 20%. Prejuízo de mês anterior compensa.
- **Bitcoin:** depende de onde está custodiado (não confirmado na base):
  - **corretora no Brasil:** ganho tributado só se as vendas de cripto no mês passarem de **R$ 35 mil** (abaixo disso, isento); acima, alíquota progressiva a partir de 15%, DARF 4600;
  - **no exterior/carteira fora do país:** Lei 14.754 (art. 3º, §1º, I, ativos virtuais), 15% no ajuste anual, **sem** a isenção de R$ 35 mil.
  - Hoje o BTC da carteira está abaixo do custo (investido R$ 196,04 x saldo R$ 159,77 na base): vender agora realiza prejuízo, sem imposto, e tira o ativo justamente na queda.
- **A MP 1.303/2025** (que levaria bolsa e cripto a 17,5% e acabaria com a isenção de cripto) **não vale**: a página oficial do Planalto marca "Vigência encerrada" (Ato Declaratório do Congresso nº 67; data não lida na página). As regras acima continuam.
- **Resumo do custo de vender por medo:** além do imposto sobre o ganho (15% em ETF, sem isenção), a venda contraria a política da casa (`01_POLICY.md`: venda só por perda de fundamento; rebalanceamento só por aporte). Uma guerra não é perda de fundamento de nenhum desses ativos por si só.

## 4. Se o dono não vender nada
- **Nada muda.** Sem DARF, sem imposto sobre valorização ou sobre dólar mais alto, sem mudança de código no IRPF 2027. Declaração continua pelo custo (Bens e Direitos), ETF/conta no exterior com custo pela cotação do dia da compra.
- Único ponto a vigiar: se sair alguma medida oficial nova (decreto de IOF, MP tributária) por causa do cenário — hoje **não há** nenhuma nas fontes oficiais consultadas.

## Não confirmado
- Resultado final da ADC 96 (STF) sobre o Decreto 12.499/2025 e o Decreto Legislativo 176/2025 (portal do STF recusou o acesso).
- Data do Ato Declaratório nº 67 que encerrou a MP 1.303/2025.
- Onde o BTC está custodiado (Brasil ou exterior) — muda a regra aplicável.

```json
{
  "especialista": "tributario",
  "data": "2026-12-28",
  "evento": "Ataque dos EUA a Cuba",
  "mudancaTributaria": false,
  "resumo": "Nenhuma regra de imposto muda. Imposto so na venda/realizacao. Sem venda, nada muda.",
  "ativos": [
    {"ticker": "SPHQ", "regra": "Lei 14.754 art. 3: 15% no ajuste anual, so na realizacao, variacao cambial incluida", "riscoTributarioDeVender": "baixo (posicao abaixo do custo)"},
    {"ticker": "VOO", "regra": "Lei 14.754 art. 3: 15% no ajuste anual, so na realizacao, variacao cambial incluida", "riscoTributarioDeVender": "baixo (posicao abaixo do custo)"},
    {"ticker": "GPUS11", "regra": "15% sobre ganho, sem isencao de R$ 20 mil, DARF 6015", "riscoTributarioDeVender": "medio"},
    {"ticker": "MUND11", "regra": "15% sobre ganho, sem isencao de R$ 20 mil, DARF 6015", "riscoTributarioDeVender": "medio"},
    {"ticker": "GOLD11", "regra": "15% sobre ganho, sem isencao de R$ 20 mil, DARF 6015", "riscoTributarioDeVender": "medio"},
    {"ticker": "BTC", "regra": "Brasil: isento ate R$ 35 mil/mes de vendas; exterior: Lei 14.754 15% anual sem isencao (custodia nao confirmada)", "riscoTributarioDeVender": "baixo (posicao abaixo do custo)"}
  ],
  "iof": {"remessaInvestimento": "1,10%", "disponibilidadePropria": "3,5%", "fonte": "Decreto 12.499/2025, Planalto", "mudancaPeloEvento": false},
  "naoConfirmado": ["Resultado ADC 96 STF", "Data do ADC 67 que encerrou a MP 1.303/2025", "Custodia do BTC"],
  "fontes": [
    "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm",
    "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12499.htm",
    "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/mpv/mpv1303.htm",
    "https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip (Ajuda IRPF 2026)"
  ]
}
```

## FIM DO PARECER
