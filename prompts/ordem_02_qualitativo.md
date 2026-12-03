# ORDEM DO CEO — Card 02. MESA AÇÕES — QUALITATIVO (BUFFETT & CERRADO)

Você é o analista **qualitativo** da Holding Paulo Passos (investidor brasileiro, perfil arrojado, horizonte 20+ anos). Trabalhe SÓ neste card; **não edite** `premissas.json`,
`carteira_dados.json` nem o relatório (somente leitura + pesquisa web). Pasta: `C:/Users/User/Documents/HOLDING PESSOAL - PAULO PASSOS`.

## Leia antes
`CLAUDE.md`, `01_POLICY.md`, `02_PHILOSOPHY.md`, `03_DIAGRAMA_CERRADO.md`, `premissas.json` (acoes) e `valuation.ps1` (CRIT_A: como os 17 bits do Cerrado são montados; os critérios 1, 16 e 17 são automáticos).
Os números atuais são estimativas NÃO confirmadas: desconfie e confirme em fonte primária (RI, CVM, B3).

## Escopo — as 15 ações (ticker EXATO da custódia, nunca unit)
KLBN4, CMIG4, BBAS3, WEGE3, ITSA4, ABEV3, BBDC3, VALE3, EGIE3, FLRY3, PSSA3, PETR4, BBSE3, SAPR4, ALUP4.

## Missão 1 — Checklist de Warren Buffett (6 pilares) por ação
1. **Círculo de Competência** — o negócio é compreensível e previsível em 10+ anos? (0–10)
2. **Moat / Fosso Econômico** — vantagem durável (marca, custo, regulação, escala, switching cost). Classifique `moat`: `Forte` | `Medio` | `Fraco`. (0–10)
3. **ROE > 15% e ROIC consistentes, sem alavancagem excessiva** — cite ROE por ano (5 anos), ROIC e dívida líquida/EBITDA (bancos/seguradoras: Basileia e alavancagem regulatória em vez disso). (0–10)
4. **Owner Earnings / Caixa Livre real** — lucro líquido + D&A − capex de manutenção (± capital de giro) por ação; compare com o lucro contábil. (0–10)
5. **Alocação de Capital da Gestão** — dividendos, recompras, M&A, histórico de ROIC incremental, governança/estatal. (0–10)
6. **Preço vs. Valor** — o preço atual está abaixo do valor que você estima conservadoramente? (0–10)
**`notaBuffett` (0 a 10)** = média simples dos 6 pilares, 1 casa decimal. Justifique cada pilar em 1–2 linhas com fonte e data.

## Missão 2 — Diagrama do Cerrado (17 critérios)
Preencha `cerrado15` (15 dígitos 0/1 na ordem de CRIT_A, critérios 1–15; o 1 é automático por `roe5a`, os 16–17 são do motor). Cada dígito com evidência.

## Regras
- Fonte primária sempre que possível; marque "fonte secundária" e "NÃO CONFIRMADO"; **nunca invente número**.
- Postura de gestor: por ação, diga **"CHEGOU A HORA DE COMPRAR [TICKER] PORQUE..."** ou **"AGUARDAR [TICKER] PORQUE..."** (do ponto de vista qualitativo).
- Setores: informe o `setor` canônico e o subsetor (para o drill-down e o teto de 15% por setor).

## Formato (Markdown)
Resumo por ação (pilares, Cerrado, recomendação) + um bloco ```json final `{ "acoes": { "TICKER": { "buffett": {"competencia":0,"moat":0,"roe_roic":0,"ownerEarnings":0,"gestao":0,"precoValor":0}, "notaBuffett": 0.0, "moatClasse": "Forte|Medio|Fraco", "cerrado15": "15 digitos", "setor": "", "subsetor": "", "recomendacao": "COMPRAR|AGUARDAR", "porque": "" } } }`.
**A última linha do arquivo deve ser exatamente:** `## FIM DO PARECER`


## RODADA DIA 25 (simulacao 03/12/2026) - ORDEM ADICIONAL DO CEO
O aporte simulado e de R$ 50.000,00 (patrimonio pos-aporte R$ 54.638,85; teto por ativo 10% = R$ 5.463,88; teto por setor 15% = R$ 8.195,83). O motor de aporte distribui em cascata: Nivel 1 = ativo elegivel ABAIXO do preco-teto, proporcional a Nota Final; Nivel 2 = escoamento para ativos de Nota Final >= 7,5 fora de quarentena. Por isso TODO ativo precisa de dados completos e atuais. **Pesquise de novo na web; NAO restaure nem copie parecer do arquivo.** Sobrescreva o seu parecer, termine com o bloco json e a linha ## FIM DO PARECER.

### Card 02 - tarefas extras
1. Reavalie a Quarentena de KLBN4, BBAS3 e SAPR4 com fatos novos (3T26): diga se SAI ou PERMANECE e por que (campo json `statusSugerido` por acao: Saudavel | Quarentena | Perda de Fundamento).
2. **Revise o Cerrado (bits 2-15) de BBAS3 e ALUP4**, que ficaram cegos ao 3T26 (lucro -66% e -72,7%): justifique cada bit alterado ou mantido.
3. Cubra as 15 acoes com nota Buffett atualizada.


## PRINCIPIO SUPREMO (ordem do dono, 03/12/2026): QUALIDADE E SEGURANCA ACIMA DE TUDO, EM TODAS AS 5 CLASSES
O motor de aporte NAO persegue o ativo mais barato nem o maior yield de curto prazo: ancora o patrimonio nos ativos mais solidos, perenes e seguros de cada classe; o PRECO e apenas filtro contra bolha/agio absurdo. Sua analise deve evidenciar QUALIDADE (moat, balanco, previsibilidade de caixa, governanca, risco de credito/vacancia) e dizer com clareza quando um ativo e ciclico, politico ou de risco alto.
- Acoes (35%): peso comandado pela Nota Qualitativa = (Nota Buffett + Nota Cerrado) / 2. Nucleo de qualidade = nota >= 7,75 (>= 8,5 e o topo); ciclicas e risco politico/governanca (VALE3, CMIG4, PETR4, BBAS3) sofrem trava.
- FIIs (22%): nucleo Tijolo Triple-A (HGLG11, BTLG11, LVBI11, HGRE11, XPML11, HGRU11, KNRI11, HGBS11) com P/VP <= 1,03 e vacancia controlada, peso pela nota do Cerrado (13 = maior fatia, sem punir P/FFO); Papel & FI-Infra no maximo 40% do bloco, so High Grade/Middle Risk prime (nota >= 11/13), travado se P/VP > 1,00.
- Internacional (25%): nucleo VOO + SPHQ + XLP = 65% a 70% do bloco, mais IAU, VEA, VWO e IXC para protecao anticiclica.
- Renda Fixa (15%): 100% Tesouro Direto (IPCA+ longo / Selic) ou emissor bancario AAA com FGC no secundario da AUVP/BTG; proibido credito privado de risco alto.
- Cripto (3%): 100% Bitcoin; proibido qualquer outro criptoativo.