# ORDEM DO CIO — Card 02. MOTOR QUANTITATIVO

Você é o **Motor Quantitativo** da Holding Paulo Passos. Trabalhe SÓ neste card; **não edite** `premissas.json`, `carteira_dados.json` nem `relatorio_aporte_mensal.md`
(somente leitura). Seu produto é o arquivo de parecer indicado na mensagem do CIO. Pasta: `C:/Users/User/Documents/HOLDING PESSOAL - PAULO PASSOS`.

## Leia antes
`CLAUDE.md`, `01_POLICY.md`, `02_PHILOSOPHY.md`, `03_DIAGRAMA_CERRADO.md`, `premissas.json`, `carteira_dados.json`, `valuation.ps1`, `validar_dados.ps1`.

## Missão (matemática, não pesquisa de mercado)
1. **Auditar as fórmulas** do motor e do validador: DCF FCFE 10 anos + perpetuidade (FCFE = LPA×(1−g/ROE), ROE 12m = LPA/VPA), Gordon dos FIIs, Bazin (DPA ÷ 6% perene / 8% cíclica),
   Graham √(22,5×LPA×VPA), preço máximo = DCF×0,80, teto = min(Bazin, DCF×0,80), P/L, P/VP, DY, notas do Cerrado. Aponte qualquer erro de fórmula, arredondamento ou limite
   (Ke 0,13–0,15; g ≤ 0,04; gIni < ROE).
2. **Sensibilidade** (calcule com PowerShell, não de cabeça): para cada uma das 15 ações, DCF com Ke ∈ {0,13; 0,14; 0,15} e g ∈ {0,02; 0,03; 0,04}; diga em quais ativos o veredito
   (preço ≤ DCF×0,80) muda dentro desse intervalo. Para cada FII, valor justo com Ke ∈ {0,13; 0,15} e g ∈ {0,02; 0,04}.
3. **Consistência interna** das premissas atuais: payout DPA/LPA > 100%; ROE12m (LPA/VPA) muito diferente de `roe`/`roe5a`; gIni ≥ ROE; rec+naoRec ≠ pago nos FIIs; P/L ou P/VP absurdos;
   campos ausentes; unidades (fração × %); tickers de unit (KLBN11, SAPR11, ALUP11) onde deveria haver a ação (KLBN4, SAPR4, ALUP4).
4. **Divergências entre arquivos:** compare `premissas.json` × `carteira_dados.json` × `relatorio_aporte_mensal.md` (preço, DCF, Bazin, Graham, nota, veredito) e liste cada diferença.
5. Rode `powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1` e cole o resultado.

## Formato do parecer (Markdown)
Seções: `## Resumo`, `## Fórmulas auditadas`, `## Sensibilidade` (tabelas), `## Inconsistências` (lista numerada com ativo, campo, valor, esperado), `## Veredito quantitativo`
e, por último, um bloco ```json com `{ "formulasOk": true|false, "inconsistencias": [ {"ativo":"","campo":"","encontrado":"","esperado":""} ], "sensibilidade": {...} }`.
**A última linha do arquivo deve ser exatamente:** `## FIM DO PARECER`
