# Mesa 03 (Valuation & Quant): ataque dos EUA a Cuba e o valuation das 15 ações (28/12/2026)

**Quem escreve:** card 03, MESA AÇÕES — VALUATION & QUANT. **Pedido do dono (28/12/2026):** como o ataque dos EUA a Cuba desta madrugada afeta a carteira; aqui só a parte de valuation das ações.
**Base:** ficha do Arauto (`noticias_guerra_cuba_2026-12-28.md`), quadro do Rigel (`precos_guerra_cuba_2026-12-28.md`, coleta 06h41-06h43 BRT), pesos do Prumo e do Esquadro, os 10 pareceres de ações (`guerra_cuba_acoes-*_2026-12-28.md`) e os números gravados pelo motor em `carteira_dados.json` (versão 27/12 15h46, `dataBase` 26/12) → `ativos[].val`. **Não recalculei valuation no lugar do motor**: as contas abaixo são só distância de preço (preço ÷ teto) e conferência da régua oficial da Petrobras. Não editei nada.

**Preços:** todos são do fechamento de **23/12/2026, antes do ataque** (B3 fechada em 24 e 25/12; abre hoje às 10h). Nenhum preço do quadro mede o efeito do evento.

## Resposta curta para o dono
1. **Nenhuma premissa de valuation muda.** O ataque não mexeu no petróleo (Brent fev/27 US$ 90,77, −0,03%), no dólar (R$ 5,6483, +0,05%) nem nos juros americanos (10 anos 5,04% em 24/12); a Selic segue 13,75%. Custo de capital (Ke), crescimento (g), lucro por ação (LPA) e dividendo por ação (DPA) ficam como estão.
2. **Três ações ficam perto ou abaixo do preço de compra da casa:** BBDC3 já está abaixo (−11,9%); PETR4 está a 0,8% e BBSE3 a 2,9% do teto. Uma queda de 5% a 10% na bolsa colocaria as duas abaixo do teto. Todo o resto precisaria cair 16% ou mais.
3. **Isso não vira compra automática hoje:** o caixa no BTG está em R$ 0,00, o próximo aporte é no dia 25 e a classe Ações está acima da meta (40,2% contra 35%). Pela conta do motor, o aporte só chega às ações se for maior que cerca de R$ 842 (com queda de 10% na bolsa, maior que cerca de R$ 419).

---

## 1. Alguma premissa de DCF, Bazin ou Graham deveria mudar por causa do evento?
**Não. Proposta da mesa 03: manter todas as premissas.**

| Premissa | Situação hoje (`carteira_dados.json`) | Muda? | Por quê |
|---|---|---|---|
| **Ke** (custo de capital, a taxa que desconta o lucro futuro; travado entre 0,13 e 0,15) | 0,13: WEGE3, ITSA4, ABEV3, PSSA3 · 0,14: CMIG4, BBDC3, EGIE3, FLRY3, BBSE3, ALUP4 · 0,15: KLBN4, BBAS3, VALE3, PETR4, SAPR4 | **Não** | O Ke da casa é uma taxa de longo prazo e não acompanha manchete. Os juros que o sustentam não andaram: Treasury 10a 5,04% (24/12, oficial), Selic 13,75%, curva DI sem pregão. Um ataque limitado de uma madrugada não muda o risco país. As cinco que já estão em 0,15 nem teriam para onde subir. |
| **g** (crescimento na perpetuidade, máx. 0,04) e **gIni** | sem alteração | **Não** | Nenhum canal de longo prazo foi afetado: nenhuma das 15 tem operação em Cuba (os 10 especialistas procuraram nos documentos oficiais; a única ligação achada é a JV desconsolidada da Ambev, no máximo 1,4% do EBITDA do 3T26, release Ambev 3T26). |
| **LPA** | sem alteração | **Não** | Nenhum resultado novo. O LPA das cíclicas já é normalizado (PETR4 7,91 = média 2024-25; VALE3 5,08 = mediana de 10 anos da DFP), justamente para não reagir a um pico de preço. |
| **DPA** (Bazin) | sem alteração | **Não** | Nenhum provento novo ligado ao evento. PETR4 em detalhe no item 3. |
| **VPA** (Graham) | sem alteração | **Não** | Patrimônio do último trimestre; não muda por evento externo. |

**Quando reabrir (gatilhos objetivos, cenário de escalada, não é o caso hoje):**
- Brent do contrato **mar/27** acima de US$ 100 por 5 pregões **e** sem reversão até a divulgação do 4T26: aí sim rever LPA/DPA normalizados de PETR4 e o custo de frete da VALE3 (no resultado, nunca na manchete).
- Juro longo do Brasil (DI jan/2029 ou NTN-B 2035) subindo mais de 0,50 ponto e ficando lá por um mês: rever se as de Ke 0,13 (WEGE3, ITSA4, ABEV3, PSSA3) continuam merecendo o piso.
- Sanção dos EUA que alcance empresa brasileira (hoje nenhuma, Arauto).

## 2. Tabela por ação: preço x teto e o teste da queda de 5% a 10%
"Teto" = `val.teto` do motor (o menor entre Bazin e preço máximo do DCF). "Preço máx. DCF" = `val.precoMaxCompra` = DCF × (1 − margem dinâmica). "Queda até o teto" = quanto o preço de 23/12 precisa cair para chegar ao teto (conta: 1 − teto ÷ preço).

| Ação | Preço 23/12 | Teto do motor | Preço máx. DCF | Queda até o teto | Com −5% / −10% fica abaixo do teto? |
|---|---:|---:|---:|---:|---|
| **BBDC3** | 13,07 | 14,62 | 14,62 | **já abaixo (−11,9%)** | Já está; aprofunda a margem |
| **PETR4** | 41,04 | 40,73 | 40,73 | **0,8%** | **Sim** nas duas (38,99 / 36,94) |
| **BBSE3** | 36,26 | 35,22 | 35,22 | **2,9%** | **Sim** nas duas (34,45 / 32,63) |
| ITSA4 | 12,82 | 5,85 (Bazin) | 13,17 | 54,4% (já 2,7% abaixo do DCF) | Não pelo teto; já está abaixo do preço máx. DCF |
| SAPR4 | 6,56 | 1,49 (Bazin) | 6,62 | 77,3% (já 0,9% abaixo do DCF) | Não pelo teto; com −10% (5,90) entra no limite humano de R$ 6,00 do consenso |
| PSSA3 | 40,41 | 33,81 | 33,81 | 16,3% | Não |
| CMIG4 | 10,87 | 8,15 | 8,15 | 25,0% | Não |
| ABEV3 | 14,99 | 7,62 | 7,62 | 49,2% | Não |
| EGIE3 | 26,19 | 12,19 | 12,19 | 53,5% | Não |
| VALE3 | 55,10 | 24,23 | 24,23 | 56,0% | Não |
| FLRY3 | 21,87 | 8,76 | 8,76 | 59,9% | Não |
| ALUP4 | 10,51 | 3,67 (Bazin) | 5,46 | 65,1% (48,0% até o DCF) | Não |
| WEGE3 | 47,09 | 14,27 | 14,27 | 69,7% | Não |
| BBAS3 | 14,44 | 4,26 | 4,26 | 70,5% | Não (e o motor marca LPA/DPA defasados) |
| KLBN4 | 2,81 | 0,00 | 0,02 | sem teto (DCF inválido, LPA 0,011) | Não se aplica |

**Leitura de gestor:**
- **Oportunidade objetiva pela régua da casa:** só **PETR4** e **BBSE3** entram com uma queda plausível, e **BBDC3** já está dentro. Nas três o motivo da compra é o de antes (preço x valor), **não** a guerra. PETR4 tem um detalhe: ela tende a cair menos que a bolsa num susto com o petróleo firme, então é a menos provável de ganhar a margem por queda de mercado.
- **Uma queda de 5% a 10% já é cenário de estresse**, não o cenário base: até 06h45 os emergentes caíam 1% lá fora (Arauto, Bloomberg) e o futuro do S&P −0,5%, com parte da queda vinda dos chips antes do ataque.
- **Por que não vira ordem hoje (fato, regra da casa):** (i) caixa BTG R$ 0,00 (Esquadro); (ii) o Comitê não monta mais ordens, o dono digita caixa + aporte no dia 25 e o motor decide; (iii) a classe Ações está em 40,2% do patrimônio, acima da meta de 35% (e 0,2 ponto acima da banda de 40%). O motor só manda dinheiro para Ações se 35% de (patrimônio + aporte) passar do valor já investido em ações (`motor_aporte.js`, linha 167). Conta da mesa sobre os números do Esquadro (R$ 2.280,41 em ações, total R$ 5.673,10): **aporte mínimo de ~R$ 842** hoje; ~R$ 631 com ações −5%; ~R$ 419 com ações −10% (o resto parado). Abaixo disso, o aporte vai para FIIs, Internacional, RF e BTC.
- **Teto de exposição (consenso):** nenhuma das três está perto do limite: BBDC3 1,15% (teto 3,5%), PETR4 0,72% (teto 2%), BBSE3 0,64% (teto 5%).

## 3. PETR4: a régua oficial do Brent muda o DPA normalizado?
**Régua oficial** (Plano de Negócios 2027-31, pág. 20, "Sensibilidades", lida pelo Abismo): cada US$ 10/barril a mais no Brent ≈ US$ 6 bi a mais de caixa operacional (FCO) por ano. Pela política de 45% do caixa livre: US$ 6 bi × 45% = US$ 2,7 bi × R$ 5,6483 = R$ 15,25 bi ÷ 12.888,7 mi de ações = **R$ 1,18 por ação por ano** a cada US$ 10. **Conferi a conta do Abismo: está certa** (antes de imposto de exportação e intervenção no preço do combustível).

**Proposta da mesa 03: o DPA normalizado de R$ 3,89 não muda.** Motivos:
1. **O Brent não mexeu** (fev/27 −0,03%; mar/27 +0,18%). A régua serve para cenário, não para o dia de hoje.
2. **O DPA de 3,89 não carrega prêmio de guerra para cima.** É o dividendo ordinário de 2026 sem o extraordinário de R$ 1,2104, e fica **abaixo** do ritmo do próprio Plano, que usa Brent de US$ 74 em 2027 e US$ 70 depois: US$ 55-60 bi de dividendos ordinários em 5 anos ≈ US$ 11-12 bi/ano ≈ **R$ 4,8 a 5,3 por ação/ano** ao câmbio de 5,6483 (conta da mesa; o valor de US$ 55-60 bi vem da memória do Abismo com fonte Agência Brasil/InfoMoney, **a conferir no PDF do Plano**). Ou seja, o 3,89 já é conservador mesmo com o petróleo voltando para US$ 70-74. Somar prêmio de Brent seria contar com um petróleo que EIA e IEA veem caindo em 2027.
3. **O Bazin nem é o limite que manda hoje.** Bazin = 3,89 ÷ 8% = R$ 48,63; o teto de R$ 40,73 vem do DCF (LPA normalizado 7,91, margem 25%). O Bazin só passaria a mandar se o DPA caísse abaixo de **R$ 3,26** (40,73 × 8%), uma perda de R$ 0,63 por ação; pela régua, isso equivale a ~US$ 5 de Brent a menos de forma permanente, com o resto igual (conta da mesa, só ordem de grandeza).
4. **O LPA normalizado de 7,91** (média 2024-25) também já tira o pico de 2026: o LPA reportado em 12 meses é 10,89 (Brent médio do 2T26 US$ 104,52 e do 3T26 US$ 97,00, Relatório 3T26). Fica como está.

**Uso proposto da régua:** registrar como gatilho, não como número: Brent mar/27 abaixo de US$ 80 por um trimestre inteiro → a mesa 03 revisa o DPA para baixo; acima de US$ 100 por um trimestre → **não** sobe o DPA (o governo captura parte: imposto de exportação custou R$ 9.970 mi em 9M26, Relatório 3T26), só reconfere o LPA no resultado.

## 4. VALE3: o LPA normalizado de 5,08 continua?
**Sim, continua (proposta).** É a mediana de 10 anos do LPA da DFP (2016-2025), aceito pelo 06 em 27/12. Um evento de um dia não muda uma mediana de 10 anos, e a Hematita confirma que a Vale não tem exposição a Cuba (nenhuma menção a Cuba/Caribe/Sherritt no release 3T26, no release 4T25 e no FRE 2026) e que ~67% do combustível de navio de 2027 está travado a US$ 78/barril (release 3T26, pág. 2 e 13). Teto R$ 24,23, DCF R$ 32,30, consenso 3%, AGUARDAR: sem mudança. O preço de 23/12 (R$ 55,10) precisaria cair 56% para chegar ao teto.
Observação lateral (não é por causa do evento): o VPA de 45,79 foi convertido pela PTAX de 30/09 (R$ 5,1809); com o dólar de hoje seria maior. Atualizar só no 4T26, como sempre.

## 5. Contradições numéricas entre os especialistas
| # | Onde | O que está diferente | Proposta da mesa 03 |
|---|---|---|---|
| 1 | **ITSA4** (Basalto) | O parecer diz "COMPRAR até R$ 13,17, o preço já está abaixo do limite". No motor, o teto é **R$ 5,85** (Bazin), o veredito é MANTER e o selo do app é AGUARDAR; R$ 13,17 é só o preço máximo do DCF. O racional do consenso já diz que o Bazin não mede holding, mas o motor continua usando o menor dos dois. | O Comitê precisa decidir **um** limite e gravar no motor (ex.: um campo de limite humano, como o de R$ 6,00 da SAPR4). Até lá, app e parecer dizem coisas diferentes ao dono. |
| 2 | **BBDC3** (Basalto) | O parecer fala em "compra gradual que já está no plano do dia 25". O motor tem veredito COMPRAR, mas com a observação "classe acima da banda: sem aporte" (selo AGUARDAR). | Corrigir a leitura: BBDC3 só recebe se o aporte do dia 25 for maior que ~R$ 842 (ou a classe cair). Não é compra garantida. |
| 3 | **SAPR4** (Nascente) | Três limites convivem: Bazin R$ 1,49 (teto do motor), preço máx. DCF R$ 6,62 (o preço de R$ 6,56 já está abaixo) e limite humano R$ 6,00 do consenso. O app mostra R$ 1,49. | Mesmo ponto do item 1: gravar o limite humano no motor ou explicar no app. |
| 4 | **PETR4** (Abismo) | Limite pessoal de R$ 42,00 contra o preço máximo do motor de R$ 40,73. Divergência antiga, já julgada pelo 06 (vale R$ 40,73). Além disso, no Comitê de 26/12 o Abismo converteu o dividendo do Plano pelo câmbio de 5,17 (R$ 4,4-4,8) e hoje usa 5,6483 (que dá R$ 4,8-5,3). | Usar sempre o câmbio do dia da conta e dizer qual. Vale o R$ 40,73. |
| 5 | **Gatilho do Brent** (quatro pareceres) | Abismo: fev/27 > US$ 95 por 3 pregões; Hematita: mar/27 > US$ 100 por 2 semanas; Basalto: mar/27 > US$ 100 por 5 pregões; elétricas: fev/27 > US$ 100 por 5 pregões. Hoje fev/27 e mar/27 diferem ~US$ 2,40 e o fev/27 vence em semanas. | Gatilho único da casa: **Brent mar/27 (o próximo vencimento) acima de US$ 100 por 5 pregões**; o US$ 95 do Abismo fica como aviso só para PETR4. |
| 6 | **Gatilho do dólar** | Basalto R$ 5,85; WEGE3 e ALUP4 R$ 5,90; KLBN4 R$ 5,97 (piso dos ZCCs, número oficial); BBSE3 R$ 6,00. | Não é erro (cada um mede uma coisa), mas o CEO pode usar R$ 5,90 por uma semana como gatilho geral e deixar os outros por ativo. |
| 7 | **PSSA3** (preço) | Base do motor R$ 40,41; fechamento de 23/12 no Rigel e no `cotacoes.json` R$ 40,32 (o especialista de seguros usou 40,32: "19% acima"). | Diferença de R$ 0,09, sem efeito na decisão (16,1% x 16,3% até o teto). Conferir de onde veio o 40,41 na próxima rodada do motor. |
| 8 | **WEGE3 e FLRY3** (réguas próprias) | WEGE3: "rever teto com P/L < 22x (~R$ 33)"; FLRY3: "referência R$ 17,30 (P/L 12)". Não são a régua da casa (DCF/Bazin). | Aceitar só como **aviso para chamar a mesa 03**, nunca como preço de compra. |

**Conferidos e certos:** distâncias de CMIG4 (25%), EGIE3 (53%), ALUP4 (65% até o Bazin), VALE3 (56%, 2,27× o teto), BBSE3 (~3%), PSSA3 (~16%), FLRY3; pesos de Prumo e Esquadro (ações R$ 2.280,41 = 40,2%; a diferença de R$ 3,82 no total é só BTC/dólar ao vivo x base).

## O que não foi confirmado
- Reação real das ações ao ataque: a B3 só abre às 10h; todos os preços são de 23/12.
- Dividendos do Plano 2027-31 (US$ 55-60 bi): número vindo da memória do Abismo com fonte de imprensa; falta conferir no PDF do Plano.
- Curva de juros do Brasil hoje (DI/NTN-B): sem pregão na hora da coleta.
- O tamanho do aporte de janeiro (decide se Ações recebe dinheiro): só o dono sabe.

```json
{
  "data": "2026-12-28",
  "evento": "ataque dos EUA a Cuba",
  "card": "03",
  "mudaPremissas": false,
  "premissas": { "ke": "sem mudanca", "g": "sem mudanca", "lpa": "sem mudanca", "dpa": "sem mudanca", "vpa": "sem mudanca" },
  "abaixoDoTetoHoje": ["BBDC3"],
  "abaixoDoTetoComQueda5a10": ["PETR4", "BBSE3"],
  "aporteMinimoParaAcoesRS": { "base": 842, "acoesMenos5": 631, "acoesMenos10": 419 },
  "PETR4": { "dpaNormalizado": 3.89, "muda": false, "reguaBrent": "US$ 10/bbl = FCO US$ 6 bi/ano = ~R$ 1,18/acao/ano de dividendo (45% do FCL, cambio 5,6483)", "bazinPassaAMandarSeDpaAbaixoDe": 3.26 },
  "VALE3": { "lpaNormalizado": 5.08, "muda": false },
  "contradicoes": ["ITSA4 teto 5,85 x 13,17", "BBDC3 classe acima da banda", "SAPR4 tres limites", "PETR4 42,00 x 40,73 e cambio", "gatilho Brent fev x mar", "gatilho dolar", "PSSA3 40,41 x 40,32", "reguas proprias WEGE3/FLRY3"]
}
```

## FIM DO PARECER
