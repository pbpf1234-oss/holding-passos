# 01 — Política de Investimentos (IPS) da Holding Paulo Passos

## 1. Bandas de alocação
| Classe | Meta | Mínimo | Máximo | Ação quando fora da banda |
|---|---|---|---|---|
| Ações BR | 35% | 30% | 40% | Abaixo: prioridade de aporte. Acima: aporte zero na classe. |
| Renda Fixa | 15% | 10% | 20% | Idem — ver Política Anticíclica (seção 3). |
| Internacional (aportes só em GPUS11 20% / GOLD11 12% / MUND11 68%, na B3; SPHQ e VOO mantidos sem novos aportes) | 25% | 20% | 30% | Idem. |
| FIIs (19 fundos: 70% Tijolo / 30% Papel; até 60/40 se Papel abrir P/VP < 1,00) | 22% | 17% | 27% | Idem. |
| Bitcoin | 3% | 2% | 4% | Idem. Nunca acima de 4%. |

**Ordem de prioridade do aporte**: (1) classes abaixo do mínimo, proporcional à distância da meta;
(2) classes dentro da banda e abaixo da meta; (3) nenhuma classe pode passar do máximo após o aporte.
O que não couber fica em caixa para o mês seguinte.

**Rebalanceamento sem girar patrimônio**: não vendemos para rebalancear. Desvios se corrigem com
aportes novos e com o reinvestimento de proventos. Isso evita IR, custos e decisões emocionais.

## 2. Teto setorial de 15%
- Nenhum setor (ex.: Bancos, Energia Elétrica, Logística) pode passar de **15% do patrimônio total**.
- Ações e FIIs do mesmo setor somam juntos. Holdings contam no setor do ativo dominante (ITSA4 → Bancos).
- Setor acima de 15%: aporte bloqueado nele até voltar para baixo do teto pela diluição.
- Setor entre 12,75% e 15% (85% do teto): alerta amarelo.
- **Teto por ativo: 10% do patrimônio total** (ação ou FII individual; configurável em `premissas.json → settings.capAtivo` e no ⚙ do app). **Exceção: MUND11** (ETF global com milhares de empresas) é isento por decisão do dono em 21/12/2026; o limite dele é a meta da classe Internacional. Ativo acima do teto: aporte bloqueado nele;
  entre 8,5% e 10% (85% do teto): alerta amarelo. No app, Ações e FIIs aparecem em seções separadas por setor; o teto do setor continua somando Ações + FIIs do mesmo setor.

## 3. Política de Renda Fixa Anticíclica
A renda fixa da holding é **instrumento de longo prazo**, não estacionamento de caixa.

| Tesouro IPCA+ longo pagando… | Ação |
|---|---|
| **≥ IPCA + 8,0% a.a.** | Prêmio excepcional: 100% do aporte de RF em IPCA+ longo ofertado (o mais longo ofertado, hoje 2050). Pode antecipar aportes da classe até o máximo da banda (20%). |
| **≥ IPCA + 7,0% a.a.** | Prêmio alto: 100% do aporte de RF em IPCA+ longo ofertado (hoje 2032/2040/2050). |
| **≥ IPCA + 6,5% a.a.** | Prêmio bom: travar taxa real longa — IPCA+ ofertado (hoje 2032/2040/2050), em vez de pós-fixado. |
| **Entre IPCA + 5,5% e 6,5%** | Neutro: dividir entre IPCA+ ofertado e Tesouro Selic conforme a reserva tática. |
| **< IPCA + 5,5% a.a.** | Prêmio baixo: usar **Tesouro Selic / CDI** e esperar nova abertura de taxa. |

- **Não concentrar em pós-fixado** (Selic/CDI) enquanto IPCA+ pagar acima de 6,5% real: a Selic alta
  é temporária; a taxa real travada por 10–20 anos é o que protege a aposentadoria.
- **Selic/CDI só para**: (a) reserva tática (até ~5% do patrimônio para oportunidades/crises);
  (b) quando o IPCA+ cair abaixo de IPCA + 5,5% a.a.
- **Escada de vencimentos** (só títulos OFERTADOS no Tesouro Direto; em 26/12/2026: 2032, 2040 e 2050 — o 2035 e o 2045 de principal não são ofertados, Comitê de 26/12/2026): 2032 (curto/médio), 2040 (médio/longo), 2050 (longo). Preferir o vértice com
  maior taxa real; empate → o mais longo.
- Posição atual: Tesouro IPCA+ 2032 travado em **IPCA + 7,60% a.a.** — manter até o vencimento.
  Marcação a mercado negativa **não** é motivo de venda.
- Tesouro Direto: mínimo ~R$ 30 por compra; aportes menores acumulam em caixa.

## 4. Regras de compra (resumo — detalhes em 02 e 03)
Para **ações** (e **bloqueio de Papel**: FII de papel/FI-Infra só recebe aporte com P/VP confirmado ≤ 1,00; sem dado = travado): Nota do Cerrado ≥ 7/10, preço ≤ Preço-Teto (o **menor** entre Bazin e DCF × (1 − margem dinâmica); ver `02_PHILOSOPHY.md`),
status "Saudável" e setor abaixo do teto.
**FI-Infra e Fiagro (decisão do dono, 26/12/2026):** entram no **mesmo bloco dos FIIs**, dentro da meta de 22% e da banda 17%–27% (não ganham meta própria) e contam no lado **Papel** (Papel + FI-Infra + Fiagro de crédito ≤ 40% do bloco); valem a trava de P/VP > 1,00, o teto de 10% por ativo e os 15% por setor. **Teto próprio para o conjunto FI-Infra + Fiagro: não definido pelo dono** (pendência dele; até lá vale o limite do lado Papel). Fiagro só entra no plano depois de passar pelo Cerrado FIIs e pelo Comitê, como qualquer fundo; no Imposto de Renda continuam com código próprio, a conferir.
Para **FIIs**: nota ≥ 9/13 (≈ 7/10), P/VP real ≤ 1,05, dividendo coberto pelo resultado recorrente,
preço ≤ valor justo × 0,80, status "Saudável".

## 5. Status de fundamento e venda
| Status | Gatilho | Consequência |
|---|---|---|
| Saudável | padrão | pode receber aporte |
| Quarentena | fato relevante negativo, corte de dividendo, guidance ruim, nota cai abaixo de 7 | sem aporte até revisão no Comitê |
| Perda de Fundamento — Avaliar Venda | fraude, RJ, default, quebra de tese, 2 comitês seguidos em quarentena | parecer Bull vs. Bear; venda só com decisão explícita |

Queda de preço **sozinha** nunca é motivo de venda.

## 6. Governança e rotina
- **Diário (18:30, seg–sex)**: cobertura de notícias/fatos relevantes/proventos — sem refazer DCF.
- **Mensal (dia 25, ou sexta anterior)**: Comitê completo — DCF, Bazin, Graham, Cerrado, bandas, RF.
- **Intradiário (10h–17h)**: radar de crise na nuvem, apenas eventos graves.
- Toda mudança de número passa por `premissas.json` → `valuation.ps1` → commit.
