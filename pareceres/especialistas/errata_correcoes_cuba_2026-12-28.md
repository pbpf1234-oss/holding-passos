# Ata do CEO — correções de dado do estudo de Cuba (28/12/2026)

Autorização do dono: "Pode corrigir" e "Aplica e publica" (28/12/2026). Só correção de dado: nenhuma nota, teto, consenso, recomendação ou plano de aporte mudou.

| # | Correção | Preparou | Conferiu |
|---|---|---|---|
| 1 | SPHQ/VOO: saldo US$ 53,95 → 56,77 e US$ 24,45 → 25,96 (qtd × fechamento de 24/12/2026, Yahoo, fonte não oficial, uma fonte só); `precoData` 2026-12-24. Fonte corrigida: modelo de json da ordem 05 passa a levar `preco`/`precoData` de SPHQ/VOO; `aplicar_pareceres.ps1` só grava saldo com preço **e** data, arredonda AwayFromZero e não apaga score/rank/recomendação/porque ausentes. | Rigel | Lince (cópia: valuation + validador ZERO), Prumo e Esquadro (contas) |
| 2 | Séries mensais `cotacoes_longas.json` → `dolar` e `cripto`: rótulo do mês pelo fuso da própria bolsa (`meta.exchangeTimezoneName`); antes BRL=X (Londres) e BTC-USD (UTC) caíam no mês anterior. Teste ETF-05. | Rigel | Lince |
| 3 | Cadastro ABEV3 (`perfis/ABEV3.json`, `analises/ABEV3.json`): JV Cervecería Bucanero (50%, 20-F 2025 anexo 8.1; desconsolidada desde jan/2026, ITR 1T26 nota 5.1; ~1,4% da receita do 3T26), arbitragem CCI (ITR 3T26 nota 12.2) e gatilho de vigilância (sanção, Cuba Restricted List ou processo Helms-Burton citando Bucanero/Coralsa, ou impairment no 4T26; válido até 31/03/2027). A arbitragem aberta pela própria Ambev não dispara o gatilho. | Lupulo | Mesa 02 (3 ajustes de redação aplicados) |
| 4 | Gatilhos do Brent: todos os de hoje em fev/27 (mesa 05 gatilho 4, mesa 04 gatilho 3, Abismo, Faisca, Meridiano, Bloco, Bussola; implícitos Farol e Mirante) passam ao **Brent ICE mar/27 (BZH27)**, > US$ 100 por 5 pregões, ref. US$ 88,38 (28/12), contando até o último pregão (29/01/2027) e depois abr/27 (BZJ27), recontando os pregões no contrato novo. Erratas nas memórias; pareceres assinados não reescritos. **Correção do texto do 06 e da mesa 02:** o Brent ICE fev/27 para de negociar em 30/12/2026 (31/12 é a liquidação) [P ICE, expiry, 28/12/2026]. | Abismo | Mesa 02 |
| 5 | KLBN4: texto do consenso e do "porquê" de "14,5%" → "cerca de 14,8% (23/12/2026)" (Prumo 14,80%, Esquadro 14,79%, com SPHQ/VOO corrigidos). | Prumo / Esquadro | um ao outro |

Fora (decisão do dono ou do Comitê, não é correção de dado):
- ITSA4: motor usa teto R$ 5,85 (Bazin), consenso do 06 diz compra até R$ 13,17. Unificar exige campo de limite humano no motor e muda a recomendação do app (AGUARDAR → COMPRAR).
- Dose da ABEV3 se o gatilho disparar (06: teto 5→4, risco baixo→temporario, pilar gestão 8→7; mesa 02 propôs dose menor).
- Achado do Rigel: `historico.js` com USDBRL deslocado um dia entre 25/09 e 23/10 (mexe em rentabilidade passada: Prumo e Esquadro antes).

## FIM DO PARECER
