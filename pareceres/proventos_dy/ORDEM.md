# Ordem: dividend yield da carteira hoje e Yield on Cost por classe (pedido do dono, 29/12/2026 16h37)

Palavras do dono (resumo fiel): o Yield on Cost aparece "parcial" porque a carteira tem so 3 meses; ele quer tambem o **dividend yield de acordo com a proporcao do que tem hoje**: se cada ativo mantiver o DY que tem, qual seria o **DY da carteira**; o mesmo **por classe** (principalmente acoes e fundos), e o **Yield on Cost por classe** ("muito importante"), sabendo que o real se forma com o tempo.

## PRUMO (dono de `proventos_carteira.js`)
1. **DY da carteira hoje (12 meses)**, ponderado pelo valor de hoje de cada ativo: soma(qtd de hoje x proventos por acao/cota dos ultimos 12 meses) / valor de hoje. Por classe (acoes, FIIs, acoes+FIIs) e carteira toda (Tesouro, BTC sem provento = 0; ETFs: SPHQ/VOO/GOLD11/MUND11/GPUS11 com o que pagam, se pagam; dizer).
2. **Yield on Cost por classe**: (a) o ja recebido (parcial, N meses) e (b) o projetado = mesmos proventos de 12 meses / custo (qtd x PM).
3. **Regra unica de janela** (data-com ou pagamento, ultimos 12 meses) escrita e usada em tudo; bruto e liquido do IR do JCP (dizer qual aparece).
4. FII: mostrar tambem o yield so do rendimento recorrente, quando houver dado oficial.
5. Toque na classe = lista por ativo com peso, DY e quanto contribui (diga ao CEO o formato; o CEO integra o `app.js`).
6. Testes. Texto na tela: "projecao do que foi pago nos ultimos 12 meses, nao promessa".

**Conta de referencia da outra sessao (para comparar; base 29/12 14:17, por data-com, bruto):** acoes R$ 86,91 / R$ 2.384,97 = 3,64% (custo R$ 2.597,98 = 3,35%); FIIs R$ 148,33 / R$ 1.375,14 = 10,79% (custo R$ 1.402,91 = 10,57%; recorrente 9,79%); acoes+FIIs 6,26% (custo 5,88%); carteira toda R$ 6.470,04 = 3,64% sem SPHQ/VOO.

**Pontos de dado a resolver na fonte oficial (RI / CVM), sem estimar:**
- **KLBN4** entra com 0% e pesa 35% das acoes: os R$ 0,1824 pagos em 2026 foram declarados em 15/12/2025 (fora da janela por data-com) e `proventos_historico.json` nao tem pagamento da Klabin em 2026. Achar no RI da Klabin o que foi pago e quando; com esse valor, acoes iriam a ~5,94% e a carteira a ~4,48%.
- `d12` da base x historico na mesma janela: **WEGE3** 1,2121 x ~0,40; **SAPR4** 0,0891 x ~0,225; **PETR4** 3,89 x ~5,11. Dizer qual esta certo, com fonte e pagina.
Se a correcao mudar `d12`/DY de valuation (Bazin, nota), **nao aplique**: escreva "LEVAR AO COMITE" com o antes e o depois.

Depois o **Esquadro** confere de forma independente. Grave `pareceres/proventos_dy/prumo.md` terminando com `## FIM DO PARECER`. Firecrawl proibido (use WebFetch/WebSearch).
