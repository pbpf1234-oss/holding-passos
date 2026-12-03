# Parecer 02 — Mesa Ações — Qualitativo (Buffett & Cerrado)
Data: 03/12/2026 · Escopo: 15 ações da custódia (tickers exatos, nunca units) · Somente leitura de `premissas.json`/`valuation.ps1`.

## Transparência sobre as fontes (leia primeiro)
- **Não houve confirmação em fonte primária (RI/CVM/B3) nesta rodada.** Os números de LPA, VPA, DPA, ROE 5a e preço vêm de `premissas.json` (estimativas **NÃO CONFIRMADAS**, base de preço do Comitê). Os fatos qualitativos (moat, governança, controle estatal, histórico de prejuízo/dividendos) vêm de conhecimento público consolidado até meados de 2026 (**fonte secundária / NÃO CONFIRMADO para 3T26**).
- Nenhum número novo foi inventado. Notas Buffett são **julgamento qualitativo** (0–10 por pilar) e devem ser lidas como tal; ROE por ano, ROIC, dívida líquida/EBITDA e Owner Earnings por ação **NÃO foram levantados** — ficam como pendência para o motor quantitativo/mesa de dados.
- Critérios 1, 16 e 17 do Cerrado são automáticos (motor). Os bits 2–15 abaixo foram **revisados contra o que já está em `premissas.json` (campo `cerrado`)**; não encontrei evidência para alterar nenhum bit, portanto `cerrado15` replica o vigente. Bit 1 coerente com `roe5a` em todos os casos (BBDC3 0,128, FLRY3 0,123 e SAPR4 0,149 = 0; demais = 1).
- Escala dos pilares: 0–10. `moatClasse`: Forte = moat ≥ 8; Médio = 6–7; Fraco ≤ 5.

## Resumo por ação

| Ticker | Setor / Subsetor | Compet. | Moat | ROE/ROIC | Owner Earn. | Gestão | Preço/Valor | **Nota Buffett** | Moat | Cerrado (bits 1–15) | Postura |
|---|---|---|---|---|---|---|---|---|---|---|---|
| WEGE3 | Bens de Capital / Motores e Automação | 9 | 8 | 9 | 8 | 9 | 3 | **7,7** | Forte | 111111011111111 | AGUARDAR |
| ABEV3 | Bebidas / Cervejas | 9 | 8 | 7 | 8 | 7 | 6 | **7,5** | Forte | 111111011111111 | AGUARDAR |
| ITSA4 | Bancos / Holding financeira | 8 | 7 | 7 | 7 | 8 | 7 | **7,3** | Médio | 111111111111111 | COMPRAR |
| PSSA3 | Seguros / Auto e Patrimonial | 8 | 7 | 7 | 7 | 8 | 7 | **7,3** | Médio | 101111111111111 | COMPRAR |
| BBSE3 | Seguros / Bancassurance | 8 | 8 | 9 | 8 | 5 | 6 | **7,3** | Forte | 111111111110111 | COMPRAR |
| EGIE3 | Energia Elétrica / Geração | 9 | 7 | 6 | 6 | 8 | 6 | **7,0** | Médio | 110111111111111 | AGUARDAR |
| VALE3 | Mineração / Minério de ferro | 8 | 6 | 7 | 7 | 5 | 8 | **6,8** | Médio | 111000111110100 | COMPRAR |
| SAPR4 | Saneamento / Estadual (PR) | 8 | 7 | 5 | 5 | 5 | 8 | **6,3** | Médio | 011111011110011 | COMPRAR |
| ALUP4 | Energia Elétrica / Transmissão | 7 | 7 | 6 | 6 | 6 | 6 | **6,3** | Médio | 110111010111011 | AGUARDAR |
| BBDC3 | Bancos / Varejo e Atacado | 8 | 5 | 5 | 6 | 6 | 7 | **6,2** | Fraco | 011011111111111 | AGUARDAR |
| FLRY3 | Saúde / Medicina Diagnóstica | 7 | 6 | 5 | 6 | 6 | 7 | **6,2** | Médio | 001111011111111 | AGUARDAR |
| KLBN4 | Papel e Celulose / Embalagens | 7 | 6 | 5 | 4 | 7 | 7 | **6,0** | Médio | 100001111111101 | AGUARDAR |
| CMIG4 | Energia Elétrica / Integrada (MG) | 6 | 5 | 7 | 6 | 5 | 7 | **6,0** | Fraco | 111111111000110 | AGUARDAR |
| BBAS3 | Bancos / Varejo, Agro e Governo | 7 | 5 | 6 | 5 | 4 | 8 | **5,8** | Fraco | 111011111110111 | AGUARDAR |
| PETR4 | Petróleo e Gás / Integrada | 6 | 5 | 6 | 7 | 3 | 8 | **5,8** | Fraco | 111000111110100 | AGUARDAR |

### Justificativas (1–2 linhas por ação; fonte = `premissas.json` + conhecimento público secundário, NÃO CONFIRMADO)
- **WEGE3** — Compounder com ROE ~31% (LPA/VPA do arquivo), caixa líquido, receita >50% externa, gestão exemplar. Pilar fraco é só preço: P/L ~33,6x e P/VP ~10,5x deixam zero margem de segurança. DY médio <5% (bit 7 = 0).
- **ABEV3** — Marca e distribuição líder, caixa líquido, negócio previsível. Preço justo (P/L ~16x), DY ~3,7%; ROE 12m ~17% em queda vs. histórico. Bom ativo, sem desconto.
- **ITSA4** — Holding do Itaú com desconto (P/L ~8,7x, P/VP ~1,6x, DY ~6,7%); Cerrado 15/15, sem controle estatal, governança alta. Risco: dependência de um único ativo e ciclo de crédito.
- **PSSA3** — Líder em auto/residencial com ecossistema; ROE ~17% (12m), P/L ~10x. Margem líquida <10% é característica do setor (bit 2 = 0). Risco: sinistralidade de auto e queda de Selic reduzindo resultado financeiro.
- **BBSE3** — Canal exclusivo BB, ROE altíssimo (roe5a 78% é artefato de VPA pequeno por payout ~96%, não ROIC econômico). DPA 4,53/preço 37,22 = DY ~12%: **alerta de dividend trap** — payout ~96% e dependência contratual do BB (renovação de exclusividade e interferência política do controlador). Gestão nota 5 por ser braço de estatal.
- **EGIE3** — Contratos longos indexados a inflação, privada (Engie), gestão forte. ROE 12m ~12% (LPA/VPA) < 15% e alavancagem alta (bit 3 = 0); capex pesado reduz Owner Earnings. P/L ~14,5x sem desconto.
- **VALE3** — Custo baixo e escala em minério de alto teor, mas commodity cíclica e passivo de Mariana/Brumadinho (bits 6, 12, 15 = 0). P/L ~8x, DY ~7%. Compra tática, sujeita a ciclo da China.
- **SAPR4** — Monopólio regulado do Paraná, P/VP ~0,84x, P/L ~7x. Controle estatal (bit 12 = 0) e DPA 0,11 no arquivo **parece baixo e NÃO CONFIRMADO** (checar JCP/dividendos reais antes de qualquer aporte); alavancagem de capex alta.
- **ALUP4** — Transmissão com RAP indexada à inflação, sem risco de demanda; não é líder (bit 9 = 0), liquidez baixa (bit 13 = 0), DY ~3% (bit 7 = 0). Bom ativo defensivo, sem desconto relevante.
- **BBDC3** — Turnaround: ROE 12m ~13,6% < 15%, 5a 12,8%; P/VP ~0,86x. Moat fraco em varejo bancário comoditizado. Esperar evidência de ROE > 15% sustentável.
- **FLRY3** — Marca premium, mas ROE ~14%, P/L ~17x e DY ~2,9%; integração Hermes Pardini em andamento, margem <10% (bit 2 = 0).
- **KLBN4** — Integrada com custo baixo, mas commodity cíclica, alavancagem acima de 2,5x (bit 3 = 0), lucro instável (bits 4–5 = 0). P/L ~24x sobre LPA deprimido; Owner Earnings fracos por capex de expansão (Puma II).
- **CMIG4** — Estatal de MG (bit 12 = 0), governança N1 (bit 11 = 0), retorno dependente de política de dividendos. P/L ~8,8x, DY ~7,7%, mas sem moat próprio além da concessão. Risco de interferência/privatização é binário.
- **BBAS3** — Preço descontado (P/VP ~0,54x, P/L ~9,7x), porém lucro em queda com inadimplência do agro (bit 4 = 0), controle estatal e histórico de interferência política (bit 12 = 0). Gestão nota 4. Esperar estabilização do crédito rural e payout estável.
- **PETR4** — Custo de extração baixíssimo e DY ~8,6%, mas interferência política recorrente, prejuízos em 2015–16 (bits 4–6 = 0), commodity. Gestão nota 3. Dividendos altos sustentados por política, não por moat.

## Postura de gestor (ponto de vista qualitativo)
- **CHEGOU A HORA DE COMPRAR ITSA4 PORQUE** Cerrado perfeito, sem estatal, nota Buffett 7,3 e preço com desconto de holding (P/L ~8,7x). Sujeito ao teto setorial de Bancos (15%) com BBAS3/BBDC3.
- **CHEGOU A HORA DE COMPRAR PSSA3 PORQUE** negócio previsível, ROE ~17% e P/L ~10x; lucro se beneficia de juros altos, risco é a queda da Selic.
- **CHEGOU A HORA DE COMPRAR BBSE3 PORQUE** qualidade operacional máxima (ROE e margem altos, caixa gerado) e DY alto; **ressalva**: payout ~96% e dependência do BB. Compra pequena, o Advogado do Diabo deve contestar.
- **CHEGOU A HORA DE COMPRAR VALE3 PORQUE** P/L ~8x e DY ~7% com custo baixo; compra tática e pequena, sem tese de moat forte.
- **CHEGOU A HORA DE COMPRAR SAPR4 PORQUE** monopólio regulado, P/VP ~0,84x e P/L ~7x — **condicionada** a confirmar DPA/JCP real (arquivo mostra 0,11, suspeito) e ao risco estatal.
- **AGUARDAR WEGE3 PORQUE** melhor qualidade da lista, mas P/L ~33,6x e P/VP ~10,5x não oferecem margem de segurança.
- **AGUARDAR ABEV3 PORQUE** negócio excelente a preço justo (P/L ~16x, DY ~3,7%); sem desconto.
- **AGUARDAR EGIE3 PORQUE** ROE ~12% e P/L ~14,5x; esperar preço menor ou ROE maior.
- **AGUARDAR ALUP4 PORQUE** defensiva mas sem desconto (P/L ~10,7x, DY ~3%), liquidez baixa.
- **AGUARDAR BBDC3 PORQUE** turnaround ainda não comprovado (ROE 12m < 15%); desconto de P/VP já está no preço.
- **AGUARDAR FLRY3 PORQUE** ROE < 15%, P/L ~17x e integração em andamento.
- **AGUARDAR KLBN4 PORQUE** lucro deprimido, alavancagem alta e Owner Earnings fraco.
- **AGUARDAR CMIG4 PORQUE** risco estatal binário e moat fraco; DY alto não compensa sem governança.
- **AGUARDAR BBAS3 PORQUE** inadimplência do agro ainda pressiona o lucro e há risco de interferência política; barato por razão.
- **AGUARDAR PETR4 PORQUE** gestão e política de dividendos sob influência do controlador; DY alto pode ser cortado.

## Pendências (NÃO CONFIRMADO)
1. ROE por ano (5 anos), ROIC e dívida líquida/EBITDA por ação (Basileia para bancos/seguradoras) — não levantados.
2. Owner Earnings por ação (D&A, capex de manutenção, capital de giro) — não calculado.
3. DPA de SAPR4 (0,11) e KLBN4 (0,18) e roe5a de BBSE3 (0,782): conferir com RI/CVM.
4. Liquidez média diária (bit 13) para SAPR4 e ALUP4 e nível de governança de CMIG4/SAPR4: conferir B3.
5. Setores agregados: Bancos (ITSA4+BBAS3+BBDC3) e Energia Elétrica (CMIG4+EGIE3+ALUP4) concentram risco contra o teto de 15% por setor — conferir no plano de aporte (card 04).

```json
{
  "acoes": {
    "KLBN4": {"buffett": {"competencia": 7, "moat": 6, "roe_roic": 5, "ownerEarnings": 4, "gestao": 7, "precoValor": 7}, "notaBuffett": 6.0, "moatClasse": "Medio", "cerrado15": "100001111111101", "setor": "Papel e Celulose", "subsetor": "Papel e Embalagens", "recomendacao": "AGUARDAR", "porque": "Lucro deprimido, alavancagem alta e Owner Earnings fracos por capex de expansao; commodity ciclica."},
    "CMIG4": {"buffett": {"competencia": 6, "moat": 5, "roe_roic": 7, "ownerEarnings": 6, "gestao": 5, "precoValor": 7}, "notaBuffett": 6.0, "moatClasse": "Fraco", "cerrado15": "111111111000110", "setor": "Energia Elétrica", "subsetor": "Integrada (MG)", "recomendacao": "AGUARDAR", "porque": "Controle estatal de MG com risco binario de interferencia e moat fraco; DY alto nao compensa governanca."},
    "BBAS3": {"buffett": {"competencia": 7, "moat": 5, "roe_roic": 6, "ownerEarnings": 5, "gestao": 4, "precoValor": 8}, "notaBuffett": 5.8, "moatClasse": "Fraco", "cerrado15": "111011111110111", "setor": "Bancos", "subsetor": "Varejo, Agro e Governo", "recomendacao": "AGUARDAR", "porque": "Inadimplencia do agro pressiona o lucro e ha risco de interferencia politica; barato por razao."},
    "WEGE3": {"buffett": {"competencia": 9, "moat": 8, "roe_roic": 9, "ownerEarnings": 8, "gestao": 9, "precoValor": 3}, "notaBuffett": 7.7, "moatClasse": "Forte", "cerrado15": "111111011111111", "setor": "Bens de Capital", "subsetor": "Motores e Automacao", "recomendacao": "AGUARDAR", "porque": "Melhor qualidade da lista, mas P/L ~33,6x e P/VP ~10,5x sem margem de seguranca."},
    "ITSA4": {"buffett": {"competencia": 8, "moat": 7, "roe_roic": 7, "ownerEarnings": 7, "gestao": 8, "precoValor": 7}, "notaBuffett": 7.3, "moatClasse": "Medio", "cerrado15": "111111111111111", "setor": "Bancos", "subsetor": "Holding Financeira", "recomendacao": "COMPRAR", "porque": "Cerrado perfeito, sem estatal e desconto de holding (P/L ~8,7x); respeitar teto setorial de Bancos."},
    "ABEV3": {"buffett": {"competencia": 9, "moat": 8, "roe_roic": 7, "ownerEarnings": 8, "gestao": 7, "precoValor": 6}, "notaBuffett": 7.5, "moatClasse": "Forte", "cerrado15": "111111011111111", "setor": "Bebidas", "subsetor": "Cervejas", "recomendacao": "AGUARDAR", "porque": "Negocio excelente a preco justo (P/L ~16x, DY ~3,7%); sem desconto."},
    "BBDC3": {"buffett": {"competencia": 8, "moat": 5, "roe_roic": 5, "ownerEarnings": 6, "gestao": 6, "precoValor": 7}, "notaBuffett": 6.2, "moatClasse": "Fraco", "cerrado15": "011011111111111", "setor": "Bancos", "subsetor": "Varejo e Atacado", "recomendacao": "AGUARDAR", "porque": "Turnaround nao comprovado: ROE 12m abaixo de 15% e moat fraco."},
    "VALE3": {"buffett": {"competencia": 8, "moat": 6, "roe_roic": 7, "ownerEarnings": 7, "gestao": 5, "precoValor": 8}, "notaBuffett": 6.8, "moatClasse": "Medio", "cerrado15": "111000111110100", "setor": "Mineração", "subsetor": "Minerio de Ferro", "recomendacao": "COMPRAR", "porque": "P/L ~8x e DY ~7% com custo baixo; compra tatica e pequena por ciclo de commodity e passivo de barragens."},
    "EGIE3": {"buffett": {"competencia": 9, "moat": 7, "roe_roic": 6, "ownerEarnings": 6, "gestao": 8, "precoValor": 6}, "notaBuffett": 7.0, "moatClasse": "Medio", "cerrado15": "110111111111111", "setor": "Energia Elétrica", "subsetor": "Geracao", "recomendacao": "AGUARDAR", "porque": "ROE 12m ~12% e P/L ~14,5x; esperar preco menor ou ROE maior."},
    "FLRY3": {"buffett": {"competencia": 7, "moat": 6, "roe_roic": 5, "ownerEarnings": 6, "gestao": 6, "precoValor": 7}, "notaBuffett": 6.2, "moatClasse": "Medio", "cerrado15": "001111011111111", "setor": "Saúde", "subsetor": "Medicina Diagnostica", "recomendacao": "AGUARDAR", "porque": "ROE abaixo de 15%, P/L ~17x e integracao Hermes Pardini em andamento."},
    "PSSA3": {"buffett": {"competencia": 8, "moat": 7, "roe_roic": 7, "ownerEarnings": 7, "gestao": 8, "precoValor": 7}, "notaBuffett": 7.3, "moatClasse": "Medio", "cerrado15": "101111111111111", "setor": "Seguros", "subsetor": "Auto e Patrimonial", "recomendacao": "COMPRAR", "porque": "Negocio previsivel, ROE ~17% e P/L ~10x; risco e queda da Selic e sinistralidade de auto."},
    "PETR4": {"buffett": {"competencia": 6, "moat": 5, "roe_roic": 6, "ownerEarnings": 7, "gestao": 3, "precoValor": 8}, "notaBuffett": 5.8, "moatClasse": "Fraco", "cerrado15": "111000111110100", "setor": "Petróleo e Gás", "subsetor": "Integrada", "recomendacao": "AGUARDAR", "porque": "Interferencia politica do controlador e dividendos sujeitos a corte; DY alto nao compensa governanca."},
    "BBSE3": {"buffett": {"competencia": 8, "moat": 8, "roe_roic": 9, "ownerEarnings": 8, "gestao": 5, "precoValor": 6}, "notaBuffett": 7.3, "moatClasse": "Forte", "cerrado15": "111111111110111", "setor": "Seguros", "subsetor": "Bancassurance", "recomendacao": "COMPRAR", "porque": "Qualidade operacional maxima e DY alto; ressalva de payout ~96% e dependencia do BB (compra pequena, sujeita ao Advogado do Diabo)."},
    "SAPR4": {"buffett": {"competencia": 8, "moat": 7, "roe_roic": 5, "ownerEarnings": 5, "gestao": 5, "precoValor": 8}, "notaBuffett": 6.3, "moatClasse": "Medio", "cerrado15": "011111011110011", "setor": "Saneamento", "subsetor": "Estadual (PR)", "recomendacao": "COMPRAR", "porque": "Monopolio regulado com P/VP ~0,84x e P/L ~7x; condicionada a confirmar DPA real (arquivo mostra 0,11, NAO CONFIRMADO) e risco estatal."},
    "ALUP4": {"buffett": {"competencia": 7, "moat": 7, "roe_roic": 6, "ownerEarnings": 6, "gestao": 6, "precoValor": 6}, "notaBuffett": 6.3, "moatClasse": "Medio", "cerrado15": "110111010111011", "setor": "Energia Elétrica", "subsetor": "Transmissao", "recomendacao": "AGUARDAR", "porque": "Defensiva, mas sem desconto (P/L ~10,7x, DY ~3%) e com liquidez baixa."}
  }
}
```

## FIM DO PARECER
