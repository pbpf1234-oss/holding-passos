# 02 — Filosofia de Investimento

Quatro escolas, uma regra de ouro: **só compramos com margem de segurança**. Cada método é uma
lente; quando discordam, vale o **mais conservador**.

## 1. Bazin / Barsi — renda (só ações)
- **Preço-Teto Bazin = Dividendos por ação dos últimos 12 meses ÷ DY alvo.**
- DY alvo: **6%** para empresas perenes (energia, bancos, seguros, saneamento, consumo);
  **8%** para cíclicas (petróleo, mineração, papel e celulose) — o dividendo delas oscila com a commodity.
- Usar dividendo **recorrente** (excluir extraordinários pontuais quando identificáveis).
- FIIs **nunca** usam Bazin (o rendimento deles é obrigatório e mistura receitas não recorrentes).

## 2. Graham — valor patrimonial e lucro
- **Valor de Graham = √(22,5 × LPA × VPA)** (equivale a P/L 15 × P/VP 1,5).
- Margem Graham = (Graham − Preço) ÷ Graham. Positiva = preço abaixo do valor intrínseco simplificado.
- Critério do Cerrado: P/L < 15 **e** P/VP < 2.
- Limitação: subestima empresas de alto ROE e pouco ativo (WEG, BB Seguridade). Por isso é lente, não veredito.

## 3. Fórmula Mágica (Greenblatt) — qualidade + preço
- Ranking combinado: **ROIC alto** (qualidade) + **EV/EBIT baixo** (barato). Soma das posições.
- Bancos e seguradoras ficam de fora (EV/EBIT não se aplica).
- No app, o 1º do ranking ganha até +10 pontos no score de aporte.

## 4. DCF Conservador — OBRIGATÓRIO para recomendar compra
Fluxo de caixa ao acionista por ação, em **R$ nominais**, horizonte explícito de 10 anos + perpetuidade.

| Premissa | Regra |
|---|---|
| Custo de capital (Ke/WACC) | **mínimo 13% a.a.**; 14% para risco médio (regulação, alavancagem); **15%** para estatais, cíclicas e risco político. Nunca abaixo de 13%. |
| Crescimento anos 1–5 (`gIni`) | conservador, ≤ crescimento histórico; converge linearmente para `g` nos anos 6–10. |
| Perpetuidade (`g`) | **máximo 4,0% a.a.** (≈ inflação de longo prazo, crescimento real ~zero). |
| Capex e capital de giro | **descontados integralmente**: FCFE = Lucro × (1 − g ÷ ROE). A fração g/ROE é o reinvestimento (capex líquido + capital de giro) necessário para crescer g. |
| Lucro-base | normalizado (meio de ciclo para commodities; sem não recorrentes). |

- **Valor justo (DCF)** = Σ FCFE descontados (anos 1–10) + valor terminal descontado.
- **Margem de segurança dinâmica (ações), vigente desde 03/12/2026:** 10% se Nota Buffett ≥ 8,5 e moat Forte; 15% se Nota 7,0–8,4 (moat não Fraco); 25% se cíclica; 20% nos demais (sem moat / nota < 7). **Preço máximo de compra = DCF × (1 − margem)**. FIIs mantêm o piso de 20%. Quem decide a margem é o motor (`valuation.ps1`), nunca o analista.
- **Preço-Teto do app** (`teto`) = **menor** entre Bazin e DCF × (1 − margem dinâmica).
- Vereditos:
  - **Comprar** — preço ≤ teto, nota ≥ 7, saudável.
  - **Manter** — empresa boa, mas preço acima do teto (não vender, não comprar).
  - **Manter — Observação** — nota < 7 ou tese sob revisão.
  - **Quarentena / Avaliar venda** — ver `01_POLICY.md` seção 5.
- Um Ke de 13–15% com o IPCA+ travado a 7,6% real é proposital: a ação precisa pagar bem mais que
  o título público para justificar o risco. Por isso muitas ações boas aparecem como "Manter".

## 5. Fisher — qualidade do negócio
Moat (Forte/Médio/Fraco): marca, custo, rede, regulação, escala, cultura de gestão.
Entra no score (+8 Forte, +3 Médio, −8 Fraco) e nos critérios 9, 10 e 15 do Cerrado.

## 6. FIIs — renda imobiliária com lupa no recorrente
| Indicador | Como ler |
|---|---|
| **DY Recorrente** | rendimento recorrente mensal × 12 ÷ preço. Recorrente = aluguéis + juros de CRIs adimplentes − despesas. **Não recorrente** = ganho na venda de imóveis, multas rescisórias, RMG, lucro na venda de cotas/CRIs. |
| **Cobertura** | recorrente ÷ distribuído. < 100% = o fundo paga mais do que gera → corte provável. |
| **P/VP Real** | cotação ÷ valor patrimonial oficial (informe mensal). > 1,05 = caro; < 0,90 = desconto (checar se há motivo: vacância, laudo inflado). |
| **P/FFO Recorrente** | preço ÷ (recorrente × 12). Equivalente ao P/L do FII. |
| **Vacância** | física e financeira. Lajes > 15% = alerta. |
| **Liquidez** | média diária negociada. < R$ 1 mi/dia = alerta. |
| **CRIs** | LTV, garantias, inadimplência, devedor concentrado. Qualquer CRI em default = Quarentena. |

**Valor justo FII (Gordon sobre o recorrente)**: Justo = Rec × 12 × (1 + g) ÷ (Ke − g), com
Ke ≥ 13% (13% tijolo high grade; 14% demais) e g ≤ 4% (3,5% para lajes e shoppings).
Compra exige preço ≤ Justo × 0,80 **e** P/VP ≤ 1,05.

## 7. ETFs internacionais e Bitcoin
- ETFs (GPUS11, GOLD11, MUND11, na B3): aporte passivo em divisão fixa 20/12/68 (decisão do dono, 21/12/2026), sem valuation individual; SPHQ e VOO ficam sem novos aportes; exposição cambial é desejada (diversificação).
- Bitcoin: alocação fixa de 3%, rebalanceada por aporte; nunca acima de 4%. Sem valuation.
