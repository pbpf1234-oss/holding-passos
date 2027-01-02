# Plano da noite (02/01/2027) — despacho do CEO

Pedido do dono (palavras dele, 02/01/2027): mandar TUDO da segunda crítica (10 pontos) para o trabalho da noite,
**reformar o motor de precificação para esse método** e ter na página de cada ativo **indicadores no estilo do
Investidor10 (P/L etc.) calculados dentro do app a partir dos documentos oficiais e das nossas análises**, não pegos de fora.

## Regras que valem para todos
- **Nada muda no ar** (preço-teto, recomendação, aporte) antes do Comitê e do sim do dono. O motor novo roda
  **em paralelo** (arquivos novos, ex.: `valuation_v2.*`, `motor_v2.js`), com o antes × depois de cada ativo.
- **Trava P/VP > 1,00 do Papel FICA** (decisão do dono, 02/01/2027).
- Premissa escolhida **pela fonte** (Tesouro, CVM, relatório) e registrada **antes** de ver o veredito.
- Fonte oficial primeiro; site de terceiros (Investidor10 etc.) só para comparar e achar erro nosso, nunca como dado.
- Sem dado = "a empresa não informa (procurei em X)" ou "sem dado", nunca estimado em silêncio.
- Cada card escreve o seu arquivo nesta pasta, termina com `## FIM DO PARECER` e avisa o CEO com `maestri ask`.
- CEO continua único integrador de `app.js`, `styles.css`, `sw.js`: quem precisar mexer neles entrega o trecho pronto.

## A segunda crítica (10 pontos) e como entram
1. **Método por setor** — bancos (lucro residual, ROE sustentável, capital regulatório), seguradoras (dividendos
   descontados/lucro residual), elétricas (DCF + concessões), saneamento (DCF + capex + regulação tarifária),
   commodities (fluxo normalizado pelo ciclo), indústria (FCL + ROIC), crescimento (FCL projetado + reinvestimento),
   holdings (soma das partes − obrigações; ITSA4). Caso-prova: KLBN4 com DCF R$ 0,02.
2. **Ke dinâmico e fundamentado** — Rf longo do dia (Tesouro IPCA+ e prefixado, data da consulta), prêmio de mercado,
   risco do setor, risco da empresa; inflação, moeda e crescimento coerentes; sem contar o mesmo risco duas vezes.
3. **Faixa de valor justo** — pessimista/base/otimista; margem de segurança também pela incerteza das projeções.
4. **Separar qualidade, risco, atratividade (preço) e confiança dos dados** — quatro números, não uma nota só.
5. **Auditoria contábil antes do valuation** — lucro não recorrente, venda de ativo, geração de caixa, dívida, diluição,
   dividendo pago com dívida, ROE inflado, contingências, parecer do auditor, partes relacionadas. Dado reprovado =
   "em revisão", sem teto. (Já achados: SAPR4 DPA de um semestre; HGLG11 rec estimado; JURO11 pago 0.)
6. **FIIs reformulados** — tijolo (NOI, vacância física e financeira, localização, concentração, vencimentos, cap rate,
   dívida, capex de manutenção, VP ajustado); papel (devedores, garantias, LTV, subordinação, inadimplência, duration,
   indexador, spread, amortização, retorno projetado). Gordon só complementar.
7. **Motor de aporte em hierarquia** — validar dados → impedimentos e riscos → retorno esperado e margem → concentração e
   rebalanceamento → aporte. Melhor retorno ajustado ao risco da carteira inteira, não "o mais barato".
8. **Custo de oportunidade** — comparar o retorno esperado com Tesouro IPCA+, prefixado, pós-fixado, ETFs e as outras
   opções elegíveis, considerando risco, IR, liquidez e horizonte.
9. **Testes históricos** — só com dado que existia em cada data; onde não existir, dizer que não dá. No mínimo:
   rodar o motor novo em paralelo com o atual e com um aporte proporcional simples (R$ 900, 5.000, 50.000).
10. **Governança** — cada troca de premissa registra quem, fonte, antes → depois, motivo, impacto e próxima revisão.
    Veto do Advogado do Diabo em risco grave: hoje o Nível 0 já bloqueia o grave e o resto calibra; **levar ao Comitê**.

## Correções do 06 que entram já (pareceres/revisao_metodologia_2027-01/06_advogado.md)
- Uma só base de Rf e inflação para ações e FIIs (03 usou 4,5% sem fonte e NTN-B de 04/12; 04 usou 4,0% e 28/12).
- BBAS3 não vira COMPRAR com regras misturadas (cíclica só no lucro, perene no Bazin e na margem).
- Curva do Prumo monotônica, piso 0,10 acima do justo, sem prêmio > 1 (o opMult já premia).
- FIIs: régua por spread bruta × líquida de IR decidida e declarada.
- Simulação COMBINADA (03 + 04 + motor) antes de qualquer proposta final.

## Quem faz o quê
| Card | Entrega (arquivo nesta pasta) |
|---|---|
| 03 Valuation (com os especialistas de ações) | pontos 1, 2, 3, 5 e 8 para ações; `valuation_v2` em paralelo; tabela das 15: teto atual × novo, faixa, confiança | `30_acoes_v2.md` |
| 04 FIIs (com os especialistas de FIIs) | ponto 6 e 8 para FIIs; mesma base de Rf do 03 | `31_fiis_v2.md` |
| 02 Qualitativo | ponto 5 (auditoria contábil por ação, com fonte) e ponto 4 (qualidade e risco separados) | `32_auditoria_contabil.md` |
| Prumo | pontos 4, 7, 8, 9: `motor_v2.js` em paralelo + simulação combinada + comparação com o atual e com o proporcional simples | `33_motor_v2.md` |
| Rigel + Paleta | indicadores da página do ativo (abaixo) | `34_indicadores.md` |
| Esquadro | confere as contas de 30, 31 e 33 | `35_esquadro.md` |
| 06 | revisa tudo no fim, ponto 10 incluso | `36_advogado.md` |

## Indicadores na página do ativo (pedido do dono)
- Ver antes o que `pagina_acao.js` (aba Indicadores) e `fundamentos/<T>.json` já têm; completar.
- **Ações:** P/L, P/VP, DY, payout, LPA, VPA, ROE, ROIC, margens bruta/EBITDA/líquida, EV/EBITDA, EV/EBIT,
  dívida líquida/EBITDA, dívida líquida/patrimônio, liquidez corrente, CAGR de receita e lucro em 5 anos.
- **Bancos e seguradoras:** conjunto próprio (Basileia, inadimplência, eficiência, sinistralidade, índice combinado), sem EBITDA nem dívida líquida.
- **FIIs:** P/VP, rendimento 12m, recorrente, cobertura, vacância física e financeira, prazo dos contratos, alavancagem,
  cap rate; Papel: indexador, spread, LTV, inadimplência.
- Cálculo **nosso**, a partir dos documentos oficiais (CVM DFP/ITR, informes e relatórios do Fundos.NET). Os de preço
  mudam com a cotação; os de balanço, quando sai resultado. Toque no indicador: o que é, se está bom ou ruim para o setor,
  a conta feita e de qual documento/trimestre veio. Sem dado = "a empresa não informa" ou "sem dado".
- Regra da casa: o valuation do Comitê (P/L, P/VP, Graham, Bazin, DCF do `val`) continua vindo do `valuation.ps1`;
  os indicadores de mercado podem usar a cotação do dia, rotulados como tal, e nunca gravam em `val`.
