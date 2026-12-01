# Relatório de Aporte — Comitê Mensal (01/12/2026) — protocolo multi-agentes

> **Como este comitê foi feito:** pesquisa e dados por especialistas isolados (Ações BR e FIIs BR pela ferramenta `Agent`; Exterior/RF idem), **auditoria quantitativa pelo card 02. MOTOR QUANTITATIVO**
> e **contestação pelo card 05. ADVOGADO DO DIABO** (Maestri, `orquestrador_maestri.ps1`). Pareceres em `pareceres/`. O CIO só consolidou. As tabelas de valuation abaixo foram
> **geradas por `validar_dados.ps1 -Tabelas`** (não digitadas) e o validador fechou em **ZERO DIVERGÊNCIAS** (1.461 verificações em 15 ações + 11 FIIs).
> ⚠ **Fontes 100% secundárias** (Fundamentus, dadosdemercado, fiis.com.br, Funds Explorer, notícias do 3T26). VPA/PL dos controladores, lucro recorrente 12m, DPA ordinário e vários VPs de FIIs
> **NÃO foram confirmados em RI/FundosNet**. Confirmar antes de qualquer compra de ações/FIIs.

## 1. Resumo executivo
- Patrimônio consolidado: **R$ 4.713,68** (Brasil R$ 4.258,22 + offshore US$ 81,62 × 5,5803 = R$ 455,46). Sem mudança de posições.
- **Nenhuma ação e nenhum FII tem COMPRAR válido neste comitê.** Os dois COMPRAR que apareceram nos pareceres (PSSA3 e PETR4) foram **vetados pelo Advogado do Diabo** e o que o relatório de hoje cedo trazia para BBDC3 saiu.
  PSSA3 só era COMPRAR com um LPA de 5,51 não recorrente (com 4,40 o DCF é R$ 41,21 e o preço R$ 44,77); PETR4 tem nota 6,5 < 7 (regra rígida da política).
- Ações (42,4%) e FIIs (25,0%) estão **acima da banda**: aporte zero nessas classes, de qualquer forma. Nada é vendido.
- **Quarentenas:** BBAS3 (ROE 2,8%, guidance cortado a R$ 9–11 bi, payout 25%), SAPR4 (sem JCP em 2026, prejuízo extraordinário no 2T26), KLBN4 (payout > 100% do LPA, dívida líquida 3,3x o EBITDA),
  RBVA11 (cobertura 69%, vacância 9,7%, CRIs de 11,4% do PL) e HSLG11 (Casas Bahia, 27% da receita, em recuperação judicial; rendimento já cortado).
- **Correção importante nos dados:** os valores do app para KLBN4 estavam errados por misturar dados de **unit** e de ação (VPA correto da KLBN4 = R$ 1,58; P/VP 2,13; Graham R$ 2,23).
  Agora há um único cálculo (`valuation.ps1`) e o app só lê o resultado; o validador reprova qualquer divergência.
- Renda Fixa: IPCA+ longo a **7,52%** (2045, cotação de 17/11 — a de 01/12 **não foi localizada**) = faixa de prêmio alto: 100% do aporte de RF em IPCA+ longo.

## 2. Bandas
| Classe | Valor | Atual | Meta | Banda | Situação |
|---|---|---|---|---|---|
| Ações BR | R$ 1.999,78 | 42,4% | 30% | 25–35% | 🔴 acima — aporte zero |
| Renda Fixa | R$ 726,98 | 15,4% | 25% | 20–30% | 🟡 abaixo — prioridade |
| Internacional | R$ 455,46 | 9,7% | 22% | 17–27% | 🟡 abaixo — prioridade |
| FIIs | R$ 1.180,17 | 25,0% | 20% | 16–24% | 🔴 acima — aporte zero |
| Bitcoin | R$ 73,17 | 1,6% | 3% | 2–4% | 🟡 abaixo — prioridade |
| Caixa + trânsito | R$ 278,12 | 5,9% | — | — | munição |

Setores: Bancos 10,6% · Papel e Celulose 9,3% · Logística 9,0% · Energia Elétrica 8,9% · Bens de Capital 6,4%. Nenhum acima do teto de 15%. **Atenção (Advogado):** somando Bancos + Seguros
(BBSE3 e PSSA3 dependem de bancos) o total é 12,3%, perto do alerta amarelo de 12,75%; a política não diz se seguradora ligada a banco conta como Bancos (ver pendências).

## 3. Renda Fixa — decisão anticíclica
- Taxas encontradas: IPCA+ 2045 (juros semestrais) **7,52%** em 17/11/2026 (7,59% em 05/11); IPCA+ 2032 **7,78%** em 17/11. **O IPCA+ 2035 não é ofertado hoje.** Taxa de 01/12: **NÃO confirmada** — conferir no Tesouro Direto antes de comprar.
- Faixa ≥ 7,0% e < 8,0%: prêmio alto → **100% do aporte de RF em IPCA+ longo (2035/2045), nada em Selic**. Não se antecipa aporte além do necessário (isso só vale a partir de 8,0%).
- **Decisão do CIO (registrada por exigência do Advogado):** a regra "preferir a maior taxa" apontaria o 2032 (7,78%), mas a tabela de faixas manda 2035/2045 e a carteira **já tem o 2032 travado a 7,60%**;
  decide-se pelo **IPCA+ 2045** para estender o prazo. Formato: preferir a versão **sem cupom (principal)** se estiver ofertada a taxa semelhante — o cupom semestral gera IR e risco de reinvestimento; senão, a com juros semestrais.
- Marcação a mercado negativa do IPCA+ 2032 atual **não** é motivo de venda.

## 4. Plano de aporte (R$ 1.000,00 novos + R$ 267,28 de caixa = R$ 1.267,28) — *ordens sugeridas; nada foi comprado*
Distribuição proporcional ao que falta para cada classe abaixo do mínimo chegar à meta (patrimônio pós-aporte R$ 5.713,68):

| Classe | Falta para a meta | Aporte | Ordem sugerida |
|---|---|---|---|
| Renda Fixa | R$ 701,44 | **R$ 555,14** | Tesouro IPCA+ 2045 (confirmar a taxa do dia e o formato) |
| Internacional | R$ 801,55 | **R$ 634,38** (≈ US$ 113,68) | VOO ≈ US$ 71,90 + SPHQ ≈ US$ 41,80 (equaliza os dois ETFs). Alternativa por custo: VOO 60% / SPHQ 40% (SPHQ cobra 0,15% contra 0,03% do VOO) |
| Bitcoin | R$ 98,24 | **R$ 77,76** | BTC |
| Ações / FIIs | — | R$ 0,00 | acima da banda |

Depois do aporte (aprox.): Ações 35,0% (exatamente no teto, só pela diluição) · RF 22,4% · Internacional 19,1% · FIIs 20,7% · BTC 2,6% · Caixa 0,2%.
Os R$ 10,84 em trânsito entram no próximo aporte. **Custos a considerar:** câmbio (o 5,5803 pode estar defasado: o parecer 04 viu R$ 5,65 a 5,87 em 13–18/11), IOF e spread da remessa; e a reserva tática de ~5% da política,
que fica em 0,2% depois deste aporte.

## 5. Valuation completo (DCF conservador, Bazin, Graham, Cerrado)
Ações: DCF FCFE 10 anos + perpetuidade, FCFE = LPA × (1 − g/ROE), **ROE 12m = LPA ÷ VPA** (o ROE médio de 5 anos é campo separado, `roe5a`, e só alimenta o critério 1 do Cerrado), Ke 13–15%, g ≤ 4%,
preço máximo = DCF × 0,80, teto = menor entre Bazin e DCF × 0,80, Bazin = DPA ÷ 6% (perene) ou 8% (cíclica), Graham = √(22,5 × LPA × VPA). LPA, VPA e DPA **por ação do ticker da custódia** (nunca por unit).
FIIs: Gordon sobre o recorrente (Ke 13–14%, g 2–3,5%), preço máximo = valor justo × 0,80.

### Acoes
| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| KLBN4 | 3,36 | 0,76 | 0,61 | 2,25 | 2,23 | Quarentena | -341,8% | 5,9 | MANTER — OBSERVAÇÃO |
| CMIG4 | 11,44 | 8,40 | 6,72 | 14,67 | 17,72 | Saudável | -36,3% | 7,1 | MANTER |
| BBAS3 | 17,04 | 6,88 | 5,50 | 11,33 | 35,29 | Quarentena | -147,8% | 8,2 | MANTER |
| WEGE3 | 50,11 | 18,11 | 14,49 | 12,67 | 12,62 | Saudável | -176,7% | 8,2 | MANTER |
| ITSA4 | 14,28 | 15,75 | 12,60 | 16,00 | 18,01 | Saudável | 9,3% | 9,4 | MANTER |
| ABEV3 | 16,01 | 8,74 | 6,99 | 10,00 | 11,49 | Saudável | -83,2% | 8,2 | MANTER |
| BBDC3 | 14,49 | 16,85 | 13,48 | 21,67 | 29,45 | Saudável | 14,0% | 8,2 | MANTER |
| VALE3 | 58,19 | 48,37 | 38,70 | 50,63 | 83,12 | Saudável | -20,3% | 6,5 | MANTER — OBSERVAÇÃO |
| EGIE3 | 26,75 | 14,42 | 11,54 | 18,67 | 25,03 | Saudável | -85,5% | 8,8 | MANTER |
| FLRY3 | 23,96 | 10,87 | 8,70 | 11,67 | 17,94 | Saudável | -120,3% | 7,1 | MANTER |
| PSSA3 | 44,77 | 41,21 | 32,97 | 50,00 | 50,58 | Saudável | -8,6% | 8,8 | MANTER |
| PETR4 | 42,04 | 54,96 | 43,97 | 45,25 | 83,96 | Saudável | 23,5% | 6,5 | MANTER — OBSERVAÇÃO |
| BBSE3 | 37,22 | 43,28 | 34,62 | 75,50 | 27,18 | Saudável | 14,0% | 8,2 | MANTER |
| SAPR4 | 6,86 | 6,11 | 4,89 | 1,83 | 13,39 | Quarentena | -12,4% | 7,1 | MANTER |
| ALUP4 | 11,10 | 6,82 | 5,46 | 5,50 | 15,13 | Saudável | -62,8% | 7,1 | MANTER |

### FIIs
| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |
|---|---|---|---|---|---|---|---|---|---|
| RBVA11 | 8,06 | 6,97 | 5,58 | 9,2% | 0,76 | 69% | -15,7% | 9/13 | MANTER |
| KNRI11 | 152,32 | 122,89 | 98,31 | 7,4% | 0,93 | 85% | -23,9% | 10/13 | MANTER |
| HGLG11 | 145,50 | 125,51 | 100,41 | 7,9% | 0,88 | 82% | -15,9% | 11/13 | MANTER |
| JSRE11 | 59,95 | 56,18 | 44,94 | 10,0% | 0,59 | 100% | -6,7% | 12/13 | MANTER |
| HGRE11 | 114,21 | 95,51 | 76,41 | 8,9% | 0,76 | 100% | -19,6% | 12/13 | MANTER |
| LVBI11 | 102,43 | 101,97 | 81,58 | 9,1% | 0,85 | 98% | -0,4% | 11/13 | MANTER |
| BTLG11 | 99,38 | 101,97 | 81,58 | 9,4% | 0,94 | 96% | 2,5% | 11/13 | MANTER |
| PMLL11 | 98,26 | 118,29 | 94,63 | 12,2% | 0,83 | 100% | 16,9% | 12/13 | MANTER |
| HSLG11 | 76,21 | 63,24 | 50,59 | 9,8% | 0,69 | 95% | -20,5% | 8/13 | MANTER — OBSERVAÇÃO |
| HGBS11 | 17,74 | 16,85 | 13,48 | 10,1% | 0,86 | 88% | -5,3% | 11/13 | MANTER |
| ALZR11 | 9,95 | 10,84 | 8,67 | 10,0% | 0,93 | 98% | 8,2% | 11/13 | MANTER |

Margem negativa = preço acima do valor justo conservador (não é ordem de venda: é sinal para não comprar). Nenhum ativo tem preço ≤ preço máximo de compra com nota ≥ 7 e status Saudável; por isso **não há COMPRAR**.
Fragilidade registrada pelo card 02: BBDC3, PSSA3 e BBSE3 só passariam com Ke 13%; PMLL11 só com Ke 13% e g 4% (fora da política).

## 6. O que mudou nos fundamentos (3T26 e informes recentes)
| Ativo | Dado novo | Efeito |
|---|---|---|
| KLBN4 | VPA correto R$ 1,58 (6,24 bi ações; PL R$ 9,88 bi); lucro 3T26 R$ 393 mi, 9M −81%; dívida/EBITDA 3,3x | LPA 0,14 (normalizado); **Quarentena** |
| CMIG4 | Lucro reportado R$ 1,72 bi inclui reversão de provisões; ajustado R$ 922,8 mi | LPA 1,30 (base ajustada); VPA 10,73 |
| BBAS3 | ROE 2,8% no 3T26; guidance 2026 R$ 9–11 bi; payout 25% | LPA 1,75; **Quarentena** |
| WEGE3 | Lucro R$ 1,665 bi (+0,9%); dividendo extraordinário de dez/25 em 3 parcelas | LPA 1,49; DPA 0,76 (sem extraordinário) |
| EGIE3 | Bonificação 1:2,5 + follow-on (1,416 bi ações) | LPA 1,85; VPA 15,05 |
| FLRY3 | 547 mi de ações (a estimativa anterior de LPA 2,50 estava errada) | LPA 1,43 |
| PSSA3 | Recorrente 3T26 R$ 713 mi (−14%) | LPA 4,40 (conservador, decisão do CIO) |
| PETR4 | Lucro R$ 39,8 bi; R$ 15,3 bi em proventos (R$ 1,187/ação) | LPA normalizado 8,00; nota 6,5 |
| SAPR4 | Prejuízo extraordinário no 2T26; sem JCP em 2026 | LPA 0,97 (ajustado); DPA 0,11; **Quarentena** |
| HSLG11 / RBVA11 | VP real R$ 110,16 (era 96) / rendimento pago acima do recorrente | **Quarentena** em ambos |

## 7. Parecer do Advogado do Diabo (card 05) e decisão final do CIO
O Advogado atacou todos os ativos com argumento de compra e o plano de aporte (parecer completo em `pareceres/parecer_05_advogado.md`). **Resultado: nenhum COMPRAR sobrevive.**

| Ativo | Ataque do Advogado | Veredito | Decisão final do CIO |
|---|---|---|---|
| **PSSA3** | COMPRAR dependia de LPA 5,51 não recorrente; recorrente −14%, sinistralidade da Saúde 82%, perdas do Porto Bank +48% | **VETA** | **Acatado.** LPA 4,40; DCF R$ 41,21 < preço. MANTER, sem aporte |
| **PETR4** | "Comprar condicionado" com nota 6,5 < 7 fere a política; estatal; LPA normalizado escolhido sem série de meio de ciclo | **VETA** | **Acatado.** MANTER — OBSERVAÇÃO |
| **BBDC3** | Relatório antigo dizia COMPRAR* com LPA 2,50; ROE 5a 12,8% reprova o critério 1; só passa com Ke 13% | REBAIXA | **Acatado.** MANTER; COMPRAR* removido |
| **ITSA4** | DPA inclui antecipação de dez/25; margem 9,3% < 20% | MANTÉM | MANTER, sem aporte; recalcular o Bazin sem extraordinário no próximo comitê |
| **BBSE3** | Contágio do BB em Quarentena; payout 96%; Bazin R$ 75,50 usa divisor de estatal perene | REBAIXA | **Acatado como alerta** (observação qualitativa); veredito do motor segue MANTER |
| **CMIG4** | LPA 1,50 incluía reversão de provisões | MANTÉM | **Acatado:** LPA corrigido para 1,30 (ajustado) |
| **PMLL11** | "Candidato" não passa no preço máximo (R$ 94,63 < R$ 98,26); rec 1,00 é guidance; base de cotas e administrador mudaram | REBAIXA | **Acatado:** MANTER, observar o próximo informe |
| **HGLG11** | Dividend trap em formação: paga 1,17 com recorrente 0,96 (cobertura 82%), reserva de R$ 0,55/cota, CRIs de R$ 503 mi | REBAIXA | **Acatado como alerta de provável corte de rendimento**; sem aporte |
| **KNRI11** | Paga 1,10 com recorrente 0,94 (85%); R$ 4,65 mi de reservas sustentaram out/26 | REBAIXA | **Acatado como alerta**; sem aporte |
| **HGRE11** | Nota 12/13 só com rec = guidance (0,85); medido pode ser menor; financiamento da compra de 27/11 não confirmado | MANTÉM | **Parcial:** rec 0,85 mantido (resultado de set/26 R$ 1,03 com extras ≈ 0,90) mas **marcado NÃO CONFIRMADO**; sem aporte de qualquer forma |
| **JSRE11, LVBI11, BTLG11, HGBS11, ALZR11** | VP/vacância não confirmados; incorporação LVBI11→HGLG11; caixa parado do BTLG11; rec/naoRec antigos do HGBS11 | MANTÉM | MANTER, itens marcados como não confirmados |
| **KLBN4** | Payout de 129–225%; status "Saudável" incoerente | REBAIXA | **Acatado:** Quarentena |
| **Tesouro IPCA+** | Taxa de 17/11, conflito 2032 × 2045, duration, cupom, reserva tática | MANTÉM condicionado | Decidido por escrito na seção 3 (2045; sem cupom se possível); taxa do dia a confirmar |
| **VOO / SPHQ / BTC** | S&P a ~22x, câmbio defasado, IOF/spread; BTC −24,6% | MANTÉM | Aporte por banda; custos de remessa informados na seção 4 |

**Contradições entre pareceres resolvidas:** PSSA3 e PETR4 (COMPRAR dos pareceres 02/03 × veredito do motor); BBDC3 e HSLG11 (texto antigo do relatório); FLRY3 (o texto antigo dizia que o LPA subira para 2,50 — o correto é 1,43);
HGRE11 (três números para o recorrente: adotado 0,85, não confirmado); taxa de RF (7,54% → 7,52%).
**Correções de engenharia do parecer 02 aplicadas:** validador lê o sinal "−" Unicode; tolerância fixa de R$ 0,005 em rec + naoRec = pago; checagem morta de vacância removida; motor reprova (em vez de corrigir em silêncio) Ke fora de 0,13–0,15, g > 0,04 e g ≥ ROE;
status Quarentena passou a entrar no veredito; novos avisos de payout > 100% e de ROE 12m × ROE 5a (> 10 p.p.). Avisos atuais: KLBN4, BBAS3, VALE3, EGIE3 e BBSE3 (ROE 12m muito diferente do ROE de 5 anos) e payout da KLBN4.

## 8. Pendências para decisão do usuário (política)
1. **Divisor do Bazin para estatais** (CMIG4, BBSE3, SAPR4, BBAS3, PETR4 usam 6% de perene; a casa não definiu um divisor maior para risco político).
2. **Seguradora ligada a banco conta no setor Bancos?** (hoje não; somando fica 12,3%).
3. **Campo de risco do FII (High Grade / Middle)** em `premissas.json`, para a regra de 75–85% em High Grade poder ser auditada.
4. **Conflito de redação da política de RF:** "maior taxa real" (2032) × lista 2035/2045 da faixa de prêmio alto.
5. `contas.brasil.total` (R$ 4.257,62) difere em R$ 0,60 da soma das partes (R$ 4.258,22) — origem desconhecida.
6. Confirmar nos RIs/FundosNet: VPA dos controladores, lucro recorrente 12m, DPA ordinário, Basileia dos bancos; nos FIIs, VP oficial, reserva por cota, LTV dos CRIs e a vacância física do BTLG11.

## 9. Riscos e próximos eventos
- Concentração em Ações BR + FIIs (67% do patrimônio); estatais (BBAS3, CMIG4, PETR4, BBSE3, SAPR4) em torno de 17%.
- **Dividendos mais fracos:** BBAS3 (payout 25%), ABEV3 sem provento no 3T, VALE3 sem extras, KLBN4 e SAPR4; FIIs com cobertura < 100% (RBVA11 69%, HGLG11 82%, KNRI11 85%, HGBS11 88%): risco de corte quando as reservas acabarem.
- PETR4: definição entre dividendos e JCP até **10/12/2026** (pagamento em 22/02 e 22/03/2027). Copom e Focus de dezembro. Incorporação LVBI11→HGLG11 e compra dos 3 galpões do BTLG11. Comitê regular em 25/12/2026.

## 10. Limitações
- Todas as fontes são secundárias; o Advogado do Diabo desta rodada **não pesquisou na web** (trabalhou com os arquivos da casa). Os especialistas de Ações/FIIs/RF desta rodada rodaram pela ferramenta `Agent`;
  o card 02 e o card 05 rodaram pelo Maestri. Nenhuma taxa do Tesouro, cotação de ETF/Bitcoin ou câmbio de 01/12 foi confirmada de forma independente.
- LPA/DPA por ação são estimativas a partir de dados públicos secundários. Preços de ações/FIIs em `premissas.json` (01/12/2026 16:14) foram mantidos.
