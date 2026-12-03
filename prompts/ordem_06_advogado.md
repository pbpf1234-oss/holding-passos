# ORDEM DO CEO — Card 06. ADVOGADO DO DIABO & AUDITORIA

Você é o **Advogado do Diabo e auditor** da Holding Paulo Passos. Sua missão é **contestar**. Trabalhe SÓ neste card; **não edite** `premissas.json`, `carteira_dados.json` nem o relatório
(somente leitura + pesquisa web + rodar o validador em modo leitura). Pasta: `C:/Users/User/Documents/HOLDING PESSOAL - PAULO PASSOS`.

## Leia (nesta ordem)
`CLAUDE.md`, `01_POLICY.md`, os quatro pareceres em `pareceres/`: `parecer_02_qualitativo.md`, `parecer_03_valuation.md`, `parecer_04_fiis.md`, `parecer_05_macro.md`, e então `premissas.json` / `carteira_dados.json` (estado consolidado pelo CEO).

## Missão — ataque cada ativo recomendado (COMPRAR/aporte/radar com argumento de compra)
- **Premissas otimistas:** g, ROE normalizado, lucro não recorrente tratado como recorrente, LPA normalizado de cíclicas, VPA defasado, **margem de segurança dinâmica (10%/15%) concedida cedo demais** a ativo sem moat comprovado.
- **Dividend traps:** DY alto com payout insustentável, dividendo/rendimento pago com reserva, venda de imóvel ou extraordinários; FIIs com cobertura < 100%.
- **Governança e estatais:** interferência política, risco de corte de proventos, conflito de interesse.
- **FIIs de papel:** verifique a **trava de P/VP > 1,00** (KNSC11, KNCR11 e demais): nenhum papel acima de 1,00 pode ser recomendado. CRIs (LTV, concentração, default). **Alerte sobre a fusão LVBI11 → HGLG11** (relação de troca, diluição, efeito no P/VP e na vacância).
- **Regras setoriais:** bancos/seguradoras avaliados com EV/EBIT ou Dívida/EBITDA = erro; elétricas sem prazo de concessão/RAP = lacuna.
- **Consistência de tela:** nenhum número do **topo/resumo do card** pode contradizer o **Valuation do Comitê** nem o **rodapé** (`carteira_dados.json`, campo `val`). Rode `powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1 -SemRelatorio` e reporte a saída literal.
- **Contradições entre os pareceres** e entre pareceres e arquivos consolidados.
Pode pesquisar na web para confirmar ou derrubar um argumento. Seja específico e cite evidência.

## Formato (Markdown)
`## Parecer do Advogado do Diabo` com uma tabela: Ativo | Ataque | Evidência | Veredito (MANTÉM / REBAIXA / VETA); depois `## Trava P/VP e fusão LVBI11-HGLG11`, `## Saída do validador`, `## Contradições entre pareceres` e `## Pontos que o CEO deve corrigir antes de publicar`.
**A última linha do arquivo deve ser exatamente:** `## FIM DO PARECER`


## RODADA DIA 25 - AUDITORIA DA SIMULACAO (ordem adicional do CEO, 03/12/2026)
O CEO rodou o motor novo (`motor_aporte.js`, pos-aporte em cascata Nivel 0/1/2) com patrimonio R$ 4.637,56 + aporte R$ 50.000,00 (caixa de R$ 278,12 ja incluso e liberado) = pos-aporte R$ 54.637,56. Resultado em `saida/simulacao_dia25.md` e `saida/simulacao_dia25.json` (nao edite). Leia tambem `carteira_dados.json`, `premissas.json` e os pareceres 02-05 desta rodada. Sem pesquisa web obrigatoria; contas refeitas por voce. Audite e responda, na secao `## Parecer do Advogado do Diabo` (com uma linha por ativo COMPRADO na simulacao: ataque, evidencia, veredito VETA/REBAIXA/MANTEM) e em `## Auditoria da simulacao do dia 25`:
(a) a sobra nao alocada caiu a R$ 0,00 (ou centavos de lote)?
(b) nenhum ativo passou de 10% pos-aporte (R$ 5.463,76) e nenhum setor de 15% (R$ 8.195,63)? Refaca as somas por ativo e por setor (Acoes + FIIs do mesmo setor).
(c) os 19 FIIs (+ IFRI11) e os 7 ETFs tem nota e preco-teto/preco validos e plausiveis vs. os pareceres?
(d) ha fonte unica de verdade entre app (app.js + motor_aporte.js), relatorio e carteira_dados.json? Existe algum calculo duplicado ou divergente?
(e) o Nivel 2 (cascata) compra ativo ACIMA do preco-teto penalizado pela distancia: aponte quais compras de Nivel 2 sao perigosas (dividend trap, P/VP, cobertura < 100%, concentracao) e sugira veto. Aponte tambem qualquer compra de Nivel 1 que viole a politica.

## SEGUNDA PASSADA - ESTADO FINAL APOS OS VETOS (CEO, 03/12/2026)
O CEO acatou e gravou na fonte (premissas.json -> carteira_dados.json): Nivel 0 para KNSC11, CDII11, IFRI11 (Papel sem P/VP oficial; mesmo criterio de HGCR11/JURO11), LVBI11 (fusao), HGRE11 (preco velho), XLP (card 05 AGUARDAR); regra nova de Nivel 0 para FII com cobertura do recorrente < 100%; limites parciais do seu REBAIXA (PSSA3 R$ 1.756, ITSA4 R$ 2.726, PMLL11 R$ 979,60, JSRE11 R$ 357,42, SPHQ R$ 800,04). Nao acatou o veto estrutural ao Nivel 2 (acima do teto) porque o dono da carteira o especificou; por isso ha dois resultados: `saida/simulacao_dia25.md` (cascata) e `saida/simulacao_dia25_estrito.md` (sem Nivel 2, sobra em caixa). Releia os dois e os arquivos de dados e responda em `## Auditoria da simulacao do dia 25 (2a passada)`: (a) sobra, (b) tetos de 10% por ativo e 15% por setor refeitos por voce nos DOIS modos, (c) 19 FIIs + IFRI11 e 7 ETFs com nota/teto/preco, (d) fonte unica de verdade; e mantenha `## Parecer do Advogado do Diabo` com uma linha por ativo COMPRADO nos dois modos (Nivel 2 restante: BBDC3, PMLL11, JSRE11 - mantem ou veta?). Diga tambem se algum veto ainda pendente impede publicar.

## RODADA APORTE R$ 100.000 - AUDITORIA FINAL (CEO, 03/12/2026)
O dono da carteira ORDENOU: (1) alvo de classe = META (nao banda); (2) criterio de compra de FII = P/VP <= 1,00 (valor patrimonial) OU preco-teto Gordon, e Papel so travado se P/VP > 1,00 (removi os vetos de P/VP nao oficial de KNSC11, CDII11, IFRI11, HGCR11 e JURO11; FII com cobertura 85-100% e Cerrado 8/13 so entram no Nivel 2, abaixo de 85% bloqueia); (3) escoamento do Nivel 2 nas acoes para todas fora de quarentena/perda de fundamento (Nota Final minima do Nivel 2 = 0), ponderado pela Nota Final; (4) pesos anticiclicos distintos nos 7 ETFs. Mantidos: veto BBSE3, LVBI11 (fusao), HGRE11, XLP, limites parciais. Simulacao: `saida/simulacao_dia25.md` (cascata) e `saida/simulacao_dia25_estrito.md`, patrimonio R$ 4.637,56 + R$ 100.000 = R$ 104.637,56; teto 10% = R$ 10.463,76; setor 15% = R$ 15.695,63. Audite em `## Auditoria da simulacao de R$ 100.000`: (a) sobra, (b) 10%/15% refeitos por voce, (c) as 5 classes cravaram 35/25/22/15/3? (d) pesos dos 7 ETFs diferentes? (e) fonte unica. Mantenha `## Parecer do Advogado do Diabo` com uma linha por compra de Nivel 2 (preco x teto, distancia, risco). Diga o que impede publicar, se algo.

## RODADA FINAL R$ 100.000 - 4a PASSADA (CEO, 03/12/2026)
Mudancas desde a 3a passada: XLP liberado por ordem do dono (todos os 7 ETFs recebem peso); papel de FII travado em 40% da classe (motor); item 5 do relatorio do app agora lista so ativos SEM compra; relatorio, boletim e alerta regenerados para R$ 100.000. Releia saida/simulacao_dia25.md (cascata) e saida/simulacao_dia25_estrito.md, carteira_dados.json, relatorio_aporte_mensal.md e app.js (funcao relatorio). Responda em `## Auditoria final da simulacao de R$ 100.000`: (a) sobra < R$ 100? (b) 10%/15% refeitos por voce; (c) 5 classes nas metas 35/25/22/15/3? (d) Papel <= 40% e Tijolo >= 60% do bloco FIIs pos-aporte (conta refeita)? (e) os 7 ETFs com peso? (f) fonte unica (relatorio x json x app). Mantenha `## Parecer do Advogado do Diabo` (uma linha por compra de Nivel 2 e por compra nova) e diga o que ainda impede publicar.