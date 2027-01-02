# 33 — Motor v2 (Prumo, matemático): simulação combinada, curva `g` corrigida, fração do HGLG11 (02/01/2027)

**Só PROPOSTA e SIMULAÇÃO, em paralelo.** Não alterei `motor_aporte.js`, `premissas.json`, `carteira_dados.json`, `app.js`, `styles.css` nem `sw.js` (o `app.js` já constava como modificado no `git status` antes desta rodada, por outro card; eu não o toquei). Arquivo novo no repositório: `motor_v2.js` (gerado do `motor_aporte.js` atual por `patch2.js`; sem `inp.v2` ele produz o mesmo plano do motor atual: conferido). Scripts e saídas: `saida/revisao_2027-01_prumo/v2/` (ignorada pelo git).

**O que muda no meu trabalho com `REGRAS_VIGENTES.md` (§4):** (1) o motor v2 só usa dado que passou na auditoria do 02: ação "em revisão" (BBAS3, KLBN4, SAPR4) fica **sem teto e sem prêmio de preço**, com fator neutro declarado; (2) tudo que entra na conta diz a fonte: tetos e faixas do 03 (`30_acoes_v2.md`, `saida/valuation_v2_acoes_p0.04_j10.json`), fatores de FII do 04 (`31_fiis_v2.md`), dado e confiança do 02 (`32_auditoria_contabil.md`); (3) qualidade, risco, preço e confiança do dado entram como quatro números separados (§2.3).

## 0. Resumo

1. **Curva `g` corrigida (06 e Esquadro): monotônica, ≤ 1, piso 0,10 acima do justo, sem prêmio.** Testada em 12 ações × 301 preços × 2 formas da cauda: **0 violações**; `g` máximo = 1,000; `g` mínimo acima do justo = 0,100. A "confiança" que fazia `g` subir acima de 2× o justo saiu da curva e virou um fator **separado do preço** (`cf = 0,5 + 0,5 × confiança/100`, que não depende da cotação, portanto não quebra a monotonicidade).
2. **Achado central: com os tetos v2 do 03, o fator de preço quase não muda para onde vai o dinheiro.** Nenhuma das 15 ações está ≤ teto v2 (a mais perto é SAPR4, 1,01×, em revisão; BBDC3 1,15×) e **11 das 12 ações com régua estão acima do preço justo do 03** (a exceção é BBDC3); 11 das 12 batem no piso 0,10 (as 3 em revisão herdam a mediana, também 0,10) e o fator vira praticamente uma constante, que a normalização do `waterfill` cancela. Tirar o `g` por inteiro muda no máximo R$ 593 por ativo em R$ 50 mil (é o BBDC3) e R$ 65 em R$ 5 mil. A verba de Ações (meta 35%) é decidida antes, por classe; com R$ 50 mil, R$ 18,3 mil vão para ações **nos dois motores**, R$ 15,9 mil delas acima do justo no v2 contra R$ 16,2 mil no atual.
3. **Quem trabalha é o FII (04) e a qualidade pura.** O fator de spread líquido zera o KNRI11 nos aportes de R$ 5 mil (R$ 159 → R$ 0), derruba AFHI11 a zero em R$ 50 mil (R$ 187 → R$ 0) e reduz o dinheiro para FIIs cujo retorno está abaixo da NTN-B líquida de R$ 1.270 para R$ 556 (R$ 50 mil) e de R$ 159 para R$ 0 (R$ 5 mil).
4. **O núcleo de 6 ações não perde fluxo (teste do 06 §9):** 74,5% → 74,6% das compras de ações (R$ 50 mil), 73,1% → 74,6% (R$ 5 mil), 76,0% → 83,3% (R$ 900). Gatilho de "perder um terço" não acionado.
5. **Concentração: +1,8% no HHI das compras** (666 → 678 em R$ 50 mil; 799 → 800 em R$ 5 mil; 1.387 → 1.390 em R$ 900). Maior posição em ação/FII: ITSA4 nos dois. Teto de 10% por ativo e 15% por setor: sem violação nova (KLBN4 acima de 10% do patrimônio em R$ 900 é **posição pré-existente**, sem compra).
6. **Modo estrito com os tetos v2 não compra nenhuma ação** (todas acima do teto) e deixa **R$ 16,5 mil de R$ 50 mil em caixa** (atual: R$ 14,7 mil, com R$ 1,8 mil em BBDC3). Isso é consequência dos tetos v2, não do motor: **DECISÃO DO DONO** sobre o que fazer quando toda a classe está acima do justo (§4.2).
7. **HHI divergente do Esquadro: explicado.** O `carteira_dados.json` foi substituído pelo robô de 01/01 (patrimônio R$ 6.498,28 → R$ 6.796,85) depois das minhas rodadas; a reexecução de hoje reproduz os números do Esquadro (769 → 822 em R$ 10 mil; 666,65 → 678,47 em R$ 50 mil). Detalhe e tabela em §5.
8. **Fração de 0,73 cota do HGLG11:** foi a **leilão**, não recebe como cota; o leilão ainda **não** foi realizado (previsto para "início de 2027", sem data publicada). Regra para o livro de proventos em §6, com documentos e datas.

## 1. Curva `g` v2 (o que mudou em relação ao `10_prumo_motor.md`)

Seja `P` a cotação (`precoVivo`, senão `preco`), `T` o teto v2 e `J` o preço justo (valor base do 03). `x = ln(P/T) / max(0,10; ln(J/T))` (0 no teto, 1 no justo).

```
g = 1                                              se P ≤ T
g = exp(−ln4 · x)                                  se T < P ≤ J       # 0,25 no justo
g = max(0,10 ; 0,25 · exp(−ln4 · (x − 1)))         se P > J           # curva "x" (correção mínima do 06)
g = max(0,10 ; 0,25 · (J/P)^1,32)                  se P > J           # curva "pj" (opcional): piso em 2× o justo
g = mediana do g das ações com dado                se em revisão, DCF inválido, sem teto ou J ≤ T   # nunca 1,0 (06 §5.1)
peso = qualidade pura³ × fRisco × opMult × g × cf                                 # ações
cf = 0,5 + 0,5 × min(confiança 03, confiança 02) / 100                           # 0,625 (conf. 25) a 0,90 (conf. 80)
```

- **Sem prêmio acima de 1:** `g` ≤ 1 sempre; desconto sobre o teto é do `opMult` (regra única, 06 §5.1 e §4 item 4).
- **Piso 0,10 acima do justo** (06: com cota inteira e aporte de R$ 900 a R$ 5 mil, 0,05 virava zero cota sem nunca ter sido decidido como bloqueio). No R$ 900 desta rodada, o motor v2 compra **15 ativos** contra 16 do atual; o piso não zera ninguém (todo `g` ≥ 0,10); quem muda de dono é a última cota: EGIE3 (R$ 26 → 0) e ALUP4 (R$ 11 → 0) saem, PSSA3 entra (R$ 0 → 41), porque com cota inteira de R$ 40 a R$ 160 uma diferença pequena de peso decide a cota.
- **Verificação (script `test_g.js`, Prumo 02/01/2027):** (a) sem `inp.v2` o plano é idêntico ao do motor atual; (b) varredura de preço de 0,5× o teto a 6× o justo em 301 passos para cada uma das 12 ações com régua: **0 violações de monotonicidade** nas duas curvas; (c) `g` máximo 1,000 e mínimo acima do justo 0,100; (d) inclinação máxima |Δg| ÷ (ΔP/P) = 7,7: **1% de variação no preço muda `g` em no máximo 0,077** (sem degrau; a inclinação é alta perto do teto quando a margem é de 15%).
- **Confiança do dado (`cf`)** entra como fator à parte, não na curva. Usei o **menor** entre a confiança do 03 e a do 02 (ex.: SAPR4 25, BBAS3 30, KLBN4 40, WEGE3 75). É julgamento dos dois cards (regra declarada no 03 §3, julgamento do 02 §5), não estatística. **Achado: o `cf` move pouco** (0,625 a 0,90): sem ele, nenhuma compra muda mais que R$ 138 por ativo em R$ 50 mil e R$ 41 em R$ 5 mil (ablação feita).
- **FIIs (04):** `f = 0,30 + 0,70 × (spread líquido + 1,0 p.p.)/3,0`, limitado a [0,30; 1,00], com o spread recalculado **ao vivo** pelo preço: `retorno real = (y(1+g)+g+1)/(1+IPCA) − 1`, `y = recorrente mensal × 12 ÷ preço`, IPCA longo 4,0%, NTN-B líquida real 5,55%, `g` do 04 (HGLG11 2,5%, HGRE11 2,3%, RBVA11 2,55%, demais 1,5%). **Reproduz a tabela do 04 (§4) em todos os 12 tijolos, com diferença ≤ 0,1 p.p.** (ex.: KNRI11 −1,27 contra −1,3; HGBS11 +0,05 contra +0,1). **Neutros (f = 1,0):** HGLG11 (recorrente é estimativa), CDII11, JURO11, IFRI11. **Papel com composição oficial:** HGCR11 1,00, KNSC11 0,81, AFHI11 0,30 (valores fixos do 04 em 29/12; **não** recalculam com o preço). `f` ainda multiplica um fator de P/VP só para Tijolo com P/VP > 1 (nenhum hoje). **Trava P/VP > 1,00 do Papel: intocada.**
- **Qualidade pura** (como no `10`): Cerrado sem os critérios 16 e 17 nas ações e sem P/VP nos FIIs; Buffett sem `precoValor`. Expoente 3 mantido (06 §5.2 e Esquadro).
- **Rótulo Nível 1 nos FIIs** (proposta do 04, §7 item 2): P/VP ≤ 1,00 **e** spread líquido ≥ +1,0 p.p. (só tijolo). Nas ações, Nível 1 = cotação ≤ teto v2. **Atenção: o modo estrito usa esse rótulo como filtro**, então ele muda o que o estrito compra (§4.2).

## 2. Insumos de cada card (o que entrou no `motor_v2.js`)

| Insumo | Valor usado | Fonte |
|---|---|---|
| Teto e preço justo das 12 ações com régua | `tetoV2` e `vBase` (prêmio 4,0 p.p., janela 10 anos) | `saida/valuation_v2_acoes_p0.04_j10.json` (03, 02/01/2027) |
| BBAS3, KLBN4, SAPR4 | **em revisão**: teto = 0 (sem Nível 1, sem oportunidade), `g` neutro = mediana das demais | `32_auditoria_contabil.md` §0 e §2 (02) |
| Confiança do dado | mínimo(03, 02) por ação | `30_acoes_v2.md` §3 e `32_auditoria_contabil.md` §5 |
| Fator FII tijolo e papel | spread líquido ao vivo; papel fixo do 04 | `31_fiis_v2.md` §2, §4, §5 |
| LVBI11 | **removido** de todas as rodadas (fundido no HGLG11 em 14/12/2026; 06 §9 item 13) | Fato Relevante 14/12/2026 |
| Núcleo de qualidade (teste do 06) | WEGE3, ABEV3, ITSA4, BBSE3, PSSA3, EGIE3 | `06_advogado.md` §9 (lista de quem "sai") |
| Risco e teto de exposição | os do `consenso` gravado (não alterei) | `carteira_dados.json` |

Limites: as premissas do 03 e do 04 seguem **em estudo** (nada gravado); se mudarem, o resultado muda. A folha macro é a única das duas mesas (Rf e IPCA longo 4,0%, 04/03).

## 3. Simulação combinada (aportes R$ 900, R$ 5.000 e R$ 50.000)

**Motores comparados**, todos sobre a mesma carteira (`carteira_dados.json` de 01/01/2027, patrimônio R$ 6.796,85 sem o LVBI11 extinto; `oportunidade.json` de 29/12/2026):
- **atual:** `motor_aporte.js` com os tetos de hoje. **atual + tetos v2:** mesmo motor com os tetos/justos v2 (só mostrado no modo estrito, porque no modo normal o motor atual **não usa o teto no peso**, exceto no `opMult`: o plano é idêntico ao "atual", conferido).
- **motor v2:** `motor_v2.js` (§1), curva "x" (correção mínima do 06).
- **proporcional simples** (linha de base ingênua pedida no ponto 9 do plano): verba por classe proporcional à **meta** (35/15/25/22/3), ações e FIIs com peso igual entre os elegíveis (mesma elegibilidade do motor atual: Nível 0 fora; FIIs 70% tijolo e 30% papel), ETFs 20/12/68, Tesouro igual entre os títulos que o dono já tem, Bitcoin todo; cota inteira por maior déficit; **sem** teto por ativo/setor e **sem** `consenso`. Serve para separar quanto do resultado vem do critério e quanto vem da mecânica.

**Como ler a faixa de preço:** "≤ teto v2", "teto–justo" e "> justo" usam **a mesma régua do 03 para os três motores** (a régua do motor atual não é a do 03). "Sem régua" = BBAS3, KLBN4, SAPR4 (em revisão). Risco b/t/a = baixo / temporário / alto do `consenso`, em R$ de ações + FIIs. "Retorno < NTN-B líq." = ações com `irr` do 03 abaixo da NTN-B líquida de 9,77% e FIIs de tijolo com spread líquido negativo (custo de oportunidade, ponto 8).

| Aporte | Motor | Gasto | Sobra | Ativos | HHI compras | HHI patrimônio | Maior posição | Ações | ≤ teto v2 | teto–justo | > justo | sem régua | Núcleo (6) % das ações | Risco b/t/a (R$) | Ações com retorno < NTN-B líq. | FIIs com retorno < NTN-B líq. |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| R$ 900 | atual | 911 | 0 | 16 | 1.387 | 593 | KLBN4 11.07% | 234 | 0 | 26 | 188 | 20 | 76,0 | 114/381/0 | 89 | 0 |
| R$ 900 | **motor v2** | 911 | 0 | 15 | 1.390 | 593 | KLBN4 11.07% | 234 | 0 | 26 | 195 | 13 | 83,3 | 116/378/0 | 77 | 0 |
| R$ 900 | proporcional simples | 875 | 25 | 22 | 946 | 601 | KLBN4 11.18% | 315 | 0 | 13 | 272 | 30 | 45,2 | 75/350/80 | 125 | 0 |
| R$ 5.000 | atual | 5.011 | 0 | 29 | 799 | 548 | Tesouro IPCA+ 2040 8.78% | 1.670 | 0 | 129 | 1.468 | 72 | 73,1 | 778/1.929/42 | 613 | 159 |
| R$ 5.000 | **motor v2** | 5.011 | 0 | 30 | 800 | 547 | Tesouro IPCA+ 2040 8.80% | 1.676 | 0 | 194 | 1.456 | 26 | 74,6 | 756/1.948/42 | 595 | 0 |
| R$ 5.000 | proporcional simples | 4.972 | 28 | 33 | 568 | 536 | KLBN4 8.16% | 1.748 | 0 | 116 | 1.290 | 342 | 41,8 | 363/2.144/332 | 606 | 159 |
| R$ 50.000 | atual | 50.011 | -0 | 38 | 666 | 607 | Tesouro IPCA+ 2040 10.00% | 18.344 | 0 | 1.174 | 16.176 | 994 | 74,5 | 8.727/20.890/687 | 7.020 | 1.270 |
| R$ 50.000 | **motor v2** | 50.010 | 0 | 37 | 678 | 617 | Tesouro IPCA+ 2040 10.00% | 18.352 | 0 | 1.767 | 15.950 | 634 | 74,6 | 8.764/20.838/701 | 7.036 | 556 |
| R$ 50.000 | proporcional simples | 49.981 | 19 | 39 | 555 | 536 | Tesouro IPCA+ 2040 7.09% | 17.498 | 0 | 1.161 | 12.861 | 3.476 | 40,2 | 3.501/21.395/3.590 | 5.856 | 1.350 |
| estrito R$ 5.000 | atual | 4.711 | 300 | 17 | 1.337 | 691 | Tesouro IPCA+ 2040 9.62% | 194 | 0 | 194 | 0 | 0 | 0,0 | 0/1.849/0 | 0 | 476 |
| estrito R$ 5.000 | atual + tetos v2 | 4.491 | 520 | 16 | 1.431 | 704 | Tesouro IPCA+ 2040 9.40% | 0 | 0 | 0 | 0 | 0 | 0,0 | 0/1.655/0 | 0 | 476 |
| estrito R$ 5.000 | **motor v2** | 4.497 | 514 | 15 | 1.412 | 702 | Tesouro IPCA+ 2040 9.39% | 0 | 0 | 0 | 0 | 0 | 0,0 | 0/1.661/0 | 0 | 0 |
| estrito R$ 50.000 | atual | 35.282 | 14.729 | 24 | 1.115 | 934 | Tesouro IPCA+ 2040 10.00% | 1.767 | 0 | 1.767 | 0 | 0 | 0,0 | 0/15.273/302 | 0 | 1.904 |
| estrito R$ 50.000 | atual + tetos v2 | 33.515 | 16.496 | 23 | 1.208 | 994 | Tesouro IPCA+ 2040 10.00% | 0 | 0 | 0 | 0 | 0 | 0,0 | 0/13.506/302 | 0 | 1.904 |
| estrito R$ 50.000 | **motor v2** | 33.516 | 16.495 | 20 | 1.241 | 1.017 | Tesouro IPCA+ 2040 10.00% | 0 | 0 | 0 | 0 | 0 | 0,0 | 0/13.398/412 | 0 | 0 |


### 3.1 Compras por ativo, aporte R$ 900 (cota inteira)

| Ativo | Classe | Fator v2 | Atual (R$) | v2 (R$) | Proporcional simples (R$) |
|---|---|---|---|---|---|
| WEGE3 | acoes | g 0,10 · conf 75 | 47 | 47 | 47 |
| PSSA3 | acoes | g 0,10 · conf 65 | 0 | 41 | 41 |
| ITSA4 | acoes | g 0,10 · conf 60 | 52 | 39 | 13 |
| BBSE3 | acoes | g 0,10 · conf 75 | 38 | 38 | 0 |
| ABEV3 | acoes | g 0,10 · conf 75 | 15 | 30 | 15 |
| BBDC3 | acoes | g 0,43 · conf 65 | 26 | 26 | 13 |
| SAPR4 | acoes | g 0,10 (neutro) · conf 25 | 20 | 13 | 7 |
| KLBN4 | acoes | g 0,10 (neutro) · conf 40 | 0 | 0 | 9 |
| CMIG4 | acoes | g 0,10 · conf 60 | 0 | 0 | 11 |
| BBAS3 | acoes | g 0,10 (neutro) · conf 30 | 0 | 0 | 15 |
| VALE3 | acoes | g 0,10 · conf 55 | 0 | 0 | 55 |
| EGIE3 | acoes | g 0,10 · conf 60 | 26 | 0 | 26 |
| FLRY3 | acoes | g 0,10 · conf 75 | 0 | 0 | 22 |
| PETR4 | acoes | g 0,10 · conf 55 | 0 | 0 | 42 |
| ALUP4 | acoes | g 0,10 · conf 55 | 11 | 0 | 0 |
| BTLG11 | fiis | f 0,95 · 1,8 pp | 197 | 197 | 0 |
| KNSC11 | fiis | f 0,81 | 26 | 26 | 52 |
| ALZR11 | fiis | f 0,95 · 1,8 pp | 20 | 20 | 20 |
| HGBS11 | fiis | f 0,54 · 0,1 pp | 18 | 18 | 36 |
| RBVA11 | fiis | f 1,00 · 3,3 pp | 0 | 0 | 23 |
| JSRE11 | fiis | f 1,00 · 2,4 pp | 0 | 0 | 60 |
| MUND11 | etfs |  | 208 | 208 | 208 |
| GOLD11 | etfs |  | 42 | 42 | 0 |
| Tesouro IPCA+ 2040 | tesouro |  | 144 | 145 | 68 |
| Tesouro IPCA+ 2032 | tesouro |  | 0 | 0 | 68 |
| BTC | cripto |  | 21 | 21 | 27 |

### 3.2 Compras por ativo, aporte R$ 5.000

| Ativo | Classe | Fator v2 | Atual (R$) | v2 (R$) | Proporcional simples (R$) |
|---|---|---|---|---|---|
| ITSA4 | acoes | g 0,10 · conf 60 | 361 | 310 | 116 |
| WEGE3 | acoes | g 0,10 · conf 75 | 236 | 236 | 142 |
| BBSE3 | acoes | g 0,10 · conf 75 | 188 | 225 | 113 |
| ABEV3 | acoes | g 0,10 · conf 75 | 180 | 210 | 105 |
| BBDC3 | acoes | g 0,43 · conf 65 | 129 | 194 | 116 |
| PSSA3 | acoes | g 0,10 · conf 65 | 123 | 164 | 123 |
| EGIE3 | acoes | g 0,10 · conf 60 | 131 | 105 | 131 |
| VALE3 | acoes | g 0,10 · conf 55 | 55 | 55 | 110 |
| CMIG4 | acoes | g 0,10 · conf 60 | 54 | 44 | 109 |
| FLRY3 | acoes | g 0,10 · conf 75 | 65 | 43 | 108 |
| PETR4 | acoes | g 0,10 · conf 55 | 42 | 42 | 126 |
| SAPR4 | acoes | g 0,10 (neutro) · conf 25 | 72 | 26 | 112 |
| ALUP4 | acoes | g 0,10 · conf 55 | 32 | 21 | 106 |
| KLBN4 | acoes | g 0,10 (neutro) · conf 40 | 0 | 0 | 111 |
| BBAS3 | acoes | g 0,10 (neutro) · conf 30 | 0 | 0 | 119 |
| HGLG11 | fiis | f 1,00 | 150 | 150 | 150 |
| HGRE11 | fiis | f 0,95 · 1,8 pp | 112 | 112 | 112 |
| PMLL11 | fiis | f 1,00 · 2,6 pp | 0 | 100 | 100 |
| BTLG11 | fiis | f 0,95 · 1,8 pp | 99 | 99 | 99 |
| JURO11 | fiis | f 1,00 | 0 | 94 | 0 |
| XPML11 | fiis | f 0,87 · 1,4 pp | 92 | 92 | 0 |
| CDII11 | fiis | f 1,00 | 91 | 91 | 91 |
| HGCR11 | fiis | f 1,00 | 90 | 90 | 90 |
| ALZR11 | fiis | f 0,95 · 1,8 pp | 89 | 89 | 0 |
| KNSC11 | fiis | f 0,81 | 104 | 78 | 52 |
| JSRE11 | fiis | f 1,00 · 2,4 pp | 60 | 60 | 60 |
| HGBS11 | fiis | f 0,54 · 0,1 pp | 36 | 18 | 0 |
| RBVA11 | fiis | f 1,00 · 3,3 pp | 0 | 0 | 8 |
| KNRI11 | fiis | f 0,30 · -1,3 pp | 159 | 0 | 159 |
| HSLG11 | fiis | f 1,00 · 3,0 pp | 0 | 0 | 79 |
| AFHI11 | fiis | f 0,30 | 0 | 0 | 94 |
| MUND11 | etfs |  | 936 | 936 | 832 |
| GPUS11 | etfs |  | 253 | 253 | 253 |
| GOLD11 | etfs |  | 169 | 169 | 148 |
| Tesouro IPCA+ 2040 | tesouro |  | 759 | 761 | 375 |
| Tesouro IPCA+ 2032 | tesouro |  | 0 | 0 | 375 |
| BTC | cripto |  | 144 | 144 | 150 |

### 3.3 Compras por ativo, aporte R$ 50.000

| Ativo | Classe | Fator v2 | Atual (R$) | v2 (R$) | Proporcional simples (R$) |
|---|---|---|---|---|---|
| ITSA4 | acoes | g 0,10 · conf 60 | 3.896 | 3.896 | 1.161 |
| WEGE3 | acoes | g 0,10 · conf 75 | 2.081 | 2.554 | 1.182 |
| ABEV3 | acoes | g 0,10 · conf 75 | 2.750 | 2.315 | 1.157 |
| BBSE3 | acoes | g 0,10 · conf 75 | 1.914 | 2.101 | 1.163 |
| BBDC3 | acoes | g 0,43 · conf 65 | 1.174 | 1.767 | 1.161 |
| PSSA3 | acoes | g 0,10 · conf 65 | 1.558 | 1.435 | 1.189 |
| EGIE3 | acoes | g 0,10 · conf 60 | 1.471 | 1.392 | 1.182 |
| FLRY3 | acoes | g 0,10 · conf 75 | 629 | 716 | 1.171 |
| CMIG4 | acoes | g 0,10 · conf 60 | 653 | 555 | 1.165 |
| VALE3 | acoes | g 0,10 · conf 55 | 494 | 384 | 1.152 |
| SAPR4 | acoes | g 0,10 (neutro) · conf 25 | 683 | 381 | 1.156 |
| ALUP4 | acoes | g 0,10 · conf 55 | 436 | 351 | 1.160 |
| PETR4 | acoes | g 0,10 · conf 55 | 295 | 253 | 1.179 |
| KLBN4 | acoes | g 0,10 (neutro) · conf 40 | 222 | 193 | 1.156 |
| BBAS3 | acoes | g 0,10 (neutro) · conf 30 | 90 | 60 | 1.164 |
| BTLG11 | fiis | f 0,95 · 1,8 pp | 1.183 | 2.268 | 690 |
| HGLG11 | fiis | f 1,00 | 1.946 | 1.347 | 599 |
| HGCR11 | fiis | f 1,00 | 1.164 | 1.253 | 537 |
| XPML11 | fiis | f 0,87 · 1,4 pp | 1.016 | 924 | 646 |
| JSRE11 | fiis | f 1,00 · 2,4 pp | 657 | 836 | 657 |
| ALZR11 | fiis | f 0,95 · 1,8 pp | 719 | 808 | 621 |
| KNSC11 | fiis | f 0,81 | 889 | 785 | 570 |
| HGRE11 | fiis | f 0,95 · 1,8 pp | 671 | 783 | 671 |
| CDII11 | fiis | f 1,00 | 548 | 640 | 548 |
| PMLL11 | fiis | f 1,00 · 2,6 pp | 501 | 601 | 601 |
| JURO11 | fiis | f 1,00 | 374 | 374 | 561 |
| KNRI11 | fiis | f 0,30 · -1,3 pp | 793 | 317 | 634 |
| HGRU11 | fiis | f 0,44 · -0,4 pp | 477 | 239 | 716 |
| HSLG11 | fiis | f 1,00 · 3,0 pp | 158 | 236 | 630 |
| HGBS11 | fiis | f 0,54 · 0,1 pp | 360 | 216 | 612 |
| IFRI11 | fiis | f 1,00 | 172 | 172 | 515 |
| RBVA11 | fiis | f 1,00 · 3,3 pp | 145 | 152 | 617 |
| AFHI11 | fiis | f 0,30 | 187 | 0 | 561 |
| MUND11 | etfs |  | 8.739 | 8.739 | 8.530 |
| GPUS11 | etfs |  | 2.525 | 2.525 | 2.525 |
| GOLD11 | etfs |  | 1.546 | 1.546 | 1.440 |
| Tesouro IPCA+ 2040 | tesouro |  | 5.403 | 5.403 | 3.750 |
| Tesouro IPCA+ 2032 | tesouro |  | 0 | 0 | 3.750 |
| BTC | cripto |  | 1.494 | 1.494 | 1.500 |

Para ações, "g 0,10" é o piso (preço > justo); "neutro" = em revisão (mediana). `conf` = mínimo entre 03 e 02. Para FIIs, "f" é o fator do 04 e o "pp" é o spread líquido sobre a NTN-B líquida.

## 4. Leitura dos resultados

### 4.1 O que o fator de preço faz e não faz
- **Não faz:** tirar dinheiro de ação cara para ação barata, porque **não há ação barata** pela régua do 03. Com `g` no piso em 11 das 12 ações com régua (e na mediana, também 0,10, nas 3 em revisão), a distribuição dentro da classe segue qualidade pura × risco × `cf` (a diferença entre o atual e o v2 nas ações vem de qualidade pura e confiança, não de preço). BBDC3 (0,92× o justo do 03) é a única com `g` acima do piso (0,43) e sobe de R$ 1.174 para R$ 1.767 (R$ 50 mil) e de R$ 129 para R$ 194 (R$ 5 mil).
- **Curva "pj" (cauda por P/J):** abre gradiente entre ações de 1,2× e 2× o justo e reduz o dinheiro para ações com retorno abaixo da NTN-B (R$ 5,6 mil contra R$ 7,0 mil em R$ 50 mil; R$ 462 contra R$ 613 em R$ 5 mil), sem mudar núcleo (73,3%) nem HHI (678). É a que eu **recomendo** implantar; a "x" é a correção mínima que o 06 pediu e fica disponível (`inp.v2.curva`).
- **Limite estrutural:** a meta de 35% de Ações exige ~R$ 18,3 mil de R$ 50 mil; só o teto de exposição do `consenso` (soma das 15 ações = 54% do patrimônio pós-aporte) limita. Se a classe inteira está acima do justo, **o preço não pode redirecionar a verba sem mexer nas metas de classe**, que são do dono.

### 4.2 Modo estrito e o que fazer quando a classe inteira está cara (DECISÃO DO DONO)
Estrito atual: R$ 35,3 mil distribuídos, R$ 14,7 mil em caixa, ações só BBDC3 (R$ 1,8 mil). Com os tetos v2 (motor atual ou v2): **0 ação**, R$ 16,5 mil em caixa. Opções, todas do dono: (a) manter o normal (compra acima do justo, com fator de preço e peso por consenso); (b) estrito (caixa espera o preço); (c) um "moderado" (Nível 2 só até o justo), que com os tetos v2 também compraria ~zero ação (só BBDC3, 0,92× o justo; BBAS3 e SAPR4 estão em revisão). Não recomendo (b) nem (c) como padrão: a Regra Suprema proíbe bloqueio por indicador isolado e o Comitê já decidiu que o aporte vai para "o que a classe precisa". Mostrei os números para a decisão ser informada.

### 4.3 FII (04)
O fator do 04 é o que muda o plano: **KNRI11** (spread −1,3 p.p., f 0,30): R$ 793 → R$ 317 (R$ 50 mil) e R$ 159 → R$ 0 (R$ 5 mil); **HGRU11** (f 0,44): R$ 477 → R$ 239; **HGBS11** (f 0,54): R$ 360 → R$ 216; **AFHI11** (f 0,30): R$ 187 → R$ 0. Sobe BTLG11 (R$ 1.183 → R$ 2.268), PMLL11, JSRE11, HGRE11. **HGLG11** cai de R$ 1.946 para R$ 1.347, **sem** ter fator de preço (é neutro): cai porque os vizinhos ganham peso na normalização do grupo Tijolo e por qualidade pura. Risco de leitura: o 04 marca BTLG11 com confiança "média" e o fator de 0,95; um fator que dobra a compra (BTLG11) vem da normalização, não de um prêmio (o 06 exigiu fator ≤ 1).

### 4.4 Risco e núcleo (pedido do 06 §9)
Por faixa de risco (R$ 50 mil, ações + FIIs): atual 8.727/20.890/687 (baixo/temporário/alto), v2 8.764/20.838/701. O dinheiro do "alto" (PETR4, BBAS3 e os demais de risco alto no consenso) é praticamente o mesmo: **o `fRisco` e o teto de exposição do consenso já freiam**, e o fator de preço não os desfaz. Núcleo (6 ações): 74,5% → 74,6% do dinheiro de ações. **O temor do 06 (value trap por Ke maior + `g`) não se confirma com os números de hoje**, porque o `g` está no piso em quase todas e o peso é decidido pelo `consenso`.

### 4.5 Custo de oportunidade (ponto 8) e hierarquia do motor (ponto 7)
- Dinheiro para ações cujo retorno implícito do 03 (`irr`) é **menor que a NTN-B líquida de 9,77%**: **R$ 7,0 mil de R$ 18,3 mil** no atual e no v2 (R$ 50 mil); R$ 613 → R$ 595 (R$ 5 mil). Para FIIs de tijolo com spread líquido negativo: R$ 1.270 → R$ 556 (R$ 50 mil) e R$ 159 → R$ 0 (R$ 5 mil). **Implementei como medida e rótulo, não como peso**: somar o `irr` ao `g` contaria duas vezes a mesma informação (preço contra valor). O que o ponto 8 pede de verdade ("melhor retorno ajustado ao risco da carteira inteira") exige retorno esperado também do Tesouro, dos ETFs e do Bitcoin, **que não tenho com fonte**. **LEVAR AO COMITÊ.**
- **Hierarquia:** o motor já segue, na ordem do código: (1) dado (ação em revisão = sem teto e `g` neutro); (2) impedimentos e risco (Nível 0, trava do Papel, `fRisco`, teto de exposição); (3) retorno e margem (`g`, `f`, `opMult`); (4) concentração e rebalanceamento (verba por classe, teto de 10% e 15%, Papel ≤ 40%); (5) aporte (`waterfill`, cota inteira, última gota). Não reescrevi em portões sequenciais: a estrutura atual já é nessa ordem e reescrever mudaria a última gota e as cotas, sem ganho medido. O `auditoria.v2` do `motor_v2.js` lista, por ativo, `g`, `cf`, qualidade e multiplicador final, para a tela "Por que entrou".
- **"Divisão proporcional simples" vs. motor:** o proporcional tem HHI menor (946 / 568 / 555 contra 1.390 / 800 / 678), mas **R$ 3.476 (R$ 50 mil) vão para ações em revisão** (BBAS3 R$ 1.164, KLBN4 R$ 1.156, SAPR4 R$ 1.156), **R$ 3.590 para ativos de risco "alto"**, núcleo com 40,2% contra 74,6%, e ignora o teto de exposição do consenso. **Nenhum resultado do motor (atual ou v2) é pior que o proporcional em qualidade do dado; o proporcional ganha só em pulverização.**

## 5. Por que o HHI publicado divergiu do retrato atual (Esquadro, 11, §3)

1. **O arquivo de dados mudou entre as duas rodadas.** `carteira_dados.json` foi gravado em 01/01/2027 22:33 (pull do commit `1752eb4`, "Robo CIO: Cobertura diária 01/01/2027"); as minhas rodadas de R$ 5 mil e R$ 10 mil (10_prumo_motor.md §3.2) foram feitas **antes disso**, sobre o retrato de 29/12 (patrimônio **R$ 6.498,28**, `git show b068a08`). Hoje o patrimônio é **R$ 6.796,85**. Aportes grandes quase não sentem (R$ 298 em R$ 56,5 mil); aportes pequenos sentem, porque a cota inteira e o saldo por ativo mudam quem recebe a última cota.
2. **Prova:** reexecutei hoje o mesmo protótipo do `10` sobre o retrato novo e obtive exatamente os números do Esquadro: HHI das compras em R$ 10.000 **769 → 822** (publicado por mim: 742 → 795; Esquadro: 769,37 → 821,59); em R$ 50.000 **667 → 678** (publicado: 666 → 678; Esquadro: 666,65 → 678,47). Ações acima do justo em R$ 50 mil: 10.161 → 7.258 (Esquadro 10.161,16 → 7.258,46; meu `10`: 10.088 → 7.212).
3. **Definições iguais:** HHI = Σ (participação)² × 10.000; "compras" = participação de cada compra no total comprado; "patrimônio" = participação de cada ativo (sem caixa) no patrimônio pós-aporte. Nenhuma divergência de definição.
4. **Correção do que publiquei:** os números de R$ 5.000 e R$ 10.000 do `10_prumo_motor.md` (HHI, faixas de preço) **pertencem ao retrato de 29/12** e devem ser lidos como tal; os de R$ 50.000 permanecem válidos (diferença ≤ 1 ponto de HHI). As tabelas deste parecer usam o retrato de 01/01/2027, sem o LVBI11.

## 6. Fração de 0,73 cota do HGLG11 (fusão LVBI11): rendimento ou leilão?

**Resposta: foi a leilão (ainda pendente), não recebe rendimento como cota; o rendimento de dezembro, por documento, só é certo para a cota inteira.**

Fatos (fonte, data):
- **Fato Relevante de 14/12/2026** (Fundos.NET, HGLG11, id 1411895, publicado em 15/12 às 08:15): a incorporação foi efetivada no fechamento de 14/12; relação de troca **0,73155207316 cota de HGLG11 para 1 cota de LVBI11**, na abertura de 17/12. *"As frações de cotas do HGLG11 eventualmente recebidas pelos cotistas do LVBI11 em razão da Incorporação serão objeto de leilão a ser realizado na B3 […], em data a ser oportunamente informada, e os valores líquidos apurados nesse leilão serão creditados nas contas dos respectivos titulares das frações."* O IR sobre o ganho de capital do leilão é apurado pelo cotista (valor líquido − custo de aquisição atribuído à fração).
- **Material de apoio do Patria** (Comunicado ao Mercado de 15/12/2026, id 1413691): "Fração de cotas que serão leiloadas na B3 e amortizadas em dinheiro"; *"Por questões operacionais, o leilão deve ser realizado no início de 2027. Informaremos sobre os próximos passos via Fato Relevante."* Custo atribuído ao HGLG11 recebido = custo do LVBI11 ÷ fator de proporção; não há IR sobre a conversão, só sobre o ganho das frações leiloadas.
- **Posição do dono** (`premissas.json` → `movimentos`): 1 cota de LVBI11 (compra 02/10/2026, R$ 97,01) → 0,73155 cota de HGLG11 (extrato de movimentação B3, 16/12/2026, registrado como 0,73). **Zero cota inteira recebida: 100% da conversão é fração.** A cota inteira de HGLG11 que o dono já tinha (compra 02/10/2026, R$ 147,11) não entra no leilão.
- **Aviso de rendimento de 30/12/2026** (Fundos.NET, id 1424357, XML): R$ 1,17 por cota, data-base 30/12/2026, pagamento 15/01/2027, isento de IR; **não menciona fração**.
- **Lista oficial do Fundos.NET (gerada em 01/01/2027 04:00 UTC):** nenhum aviso de leilão até 30/12/2026.

Não confirmado: data e preço do leilão; se a administradora/a B3 pagam o rendimento de 30/12 sobre a fração (**nenhum documento diz que pagam**). Confirma-se pelo extrato da B3 no crédito de **15/01/2027**.

Como o livro de proventos trata hoje: `qtdEm(movimentos, 'HGLG11', '2026-12-30')` = **1,73** (soma 1 + 0,73), então mostra 1,73 × R$ 1,17 = **R$ 2,02**. Certo por documento: 1 × R$ 1,17 = **R$ 1,17**; os outros R$ 0,86 (0,73 × 1,17) são **não confirmados**.

**Regra proposta (Prumo, dono das contas; implementação é do CEO junto com o Esquadro):**
1. **Fração em leilão não é cota para rendimento.** Enquanto o leilão não ocorrer, `movimentos` ganha um marcador `tipo:"incorporacao"` com `fracao:true` e a quantidade de rendimento do HGLG11 usa só as **cotas inteiras** (1). Os R$ 0,86 ficam como "fração, a confirmar no extrato B3 de 15/01/2027" (campo separado, nunca somado ao total). Se a B3 creditar, o extrato prevalece ("B3 ✓", regra já vigente) e a regra vira "a fração paga".
2. **O leilão é venda, não provento.** Quando sair o Fato Relevante e o crédito, lançar `tipo:"venda"` da fração ao preço líquido do leilão, com o **custo atribuído à fração**: como 100% da conversão é fração, custo = **R$ 97,01** (o custo integral do LVBI11), não R$ 141,17/cota. Resultado = crédito líquido − R$ 97,01; ganho de capital tributável pelo dono (20%), **fora** de Proventos e do yield. Exemplo numérico só para ordem de grandeza, **não confirmado**: 0,73155 × preço ~R$ 149,72 ≈ R$ 109,5, ganho ~R$ 12,5.
3. **Preço médio do HGLG11:** enquanto a fração existe, o PM de 141,17 (média de 1,73 cotas com R$ 244,12 de custo) **mistura** uma cota real e uma fração a ser vendida. Depois do leilão, o PM do HGLG11 volta a **R$ 147,11** (1 cota). Sugestão: já separar os dois lotes na linha do tempo do card.
4. **Patrimônio e motor:** a fração vale hoje ~R$ 109 do patrimônio (0,73 × cotação); ao sair, o patrimônio não muda no dia (vira caixa), mas a quantidade do HGLG11 cai de 1,73 para 1,00 e o teto/peso do motor mudam **levemente** (≈ R$ 110 em R$ 56,8 mil).
5. **Divergência pequena a corrigir:** o extrato registra 0,73, a relação exata dá 0,73155207316; a diferença (0,00155 cota ≈ R$ 0,23) é arredondamento do extrato e some no leilão.

## 7. Outros pontos

- **Comentário enganoso de `pesosNivel`:** já corrigido no `motor_v2.js`; o do `motor_aporte.js` segue como está (não alterei). Texto: "pesos = qualidade³ (Buffett+Cerrado; NÃO a Nota Final) × fator de risco do consenso × oportunidade (× fator de preço no v2). FIIs normalizados por grupo Tijolo 70 / Papel 30. O 'nível' (1/2) é só rótulo: não muda o peso".
- **`CLAUDE.md` × motor (06 §10.1 item 14):** o CLAUDE.md diz "Peso-Alvo na Classe = Nota Final ÷ Σ notas"; o motor pesa por `qualidade³ × fRisco`. **Ação do CEO**: corrigir a documentação ou o motor; a escolha é do dono.
- **ITSA4, critério 17 do Cerrado:** o Esquadro já fechou (é rótulo "× 0,80" desatualizado; a regra usa a margem dinâmica de 15%, limite R$ 13,17). Mantenho como fechado.

## 8. LEVAR AO COMITÊ, DECISÃO DO DONO e não confirmado

**LEVAR AO COMITÊ**
1. Curva `g` monotônica com piso 0,10 e sem prêmio (recomendo a cauda "pj"; "x" é a correção mínima).
2. Qualidade pura (ações e FIIs) e fator `cf` de confiança do dado (fonte: menor entre 03 e 02).
3. `g` neutro = mediana da classe para dado em revisão (no lugar de 1,0).
4. Fator de spread líquido dos FIIs (04) com recálculo ao vivo pelo preço; Papel com fator fixo do 04 até haver recálculo; Nível 1 de FII por spread ≥ +1,0 p.p.
5. Medidas de custo de oportunidade (R$ para ativos com retorno abaixo da NTN-B líquida) como rótulo na tela.
6. Regra do livro de proventos para a fração do HGLG11 (§6).

**DECISÃO DO DONO**
1. O que fazer quando a classe inteira está acima do justo (normal, estrito ou "moderado"): §4.2.
2. Retorno esperado do Tesouro/ETF/Bitcoin como critério de alocação entre classes (ponto 8 completo): exige fonte e mexe nas metas.
3. Confirmar se a fração do HGLG11 paga rendimento (só o extrato B3 de 15/01/2027 decide, e isso define a regra de proventos).

**Não confirmado**
- Data e preço do leilão da fração do HGLG11; se a fração recebe o rendimento de 30/12/2026.
- O efeito em aportes pequenos depende do retrato do dia (cota inteira). Reexecutar com `precoVivo` quando houver.
- Tetos v2 e fatores de FII seguem **em estudo** (03 e 04); o Papel do 04 (HGCR11 1,00, KNSC11 0,81, AFHI11 0,30) é fixo de 29/12, não recalcula com preço.
- Confiança do dado (`cf`) é julgamento dos cards 02 e 03, não medida estatística.
- A proporção da "divisão proporcional simples" é a minha definição (§3); outra definição (ex.: proporcional ao valor de mercado) mudaria os números dela.

## 9. Roteiro para o Esquadro (independente, sem usar o meu código)

1. **Curva g:** para as 12 ações com régua, com `T`, `J` do `saida/valuation_v2_acoes_p0.04_j10.json` e cotação do `carteira_dados.json`, recalcule `g` pela fórmula do §1 (curva "x") e confira a coluna "Fator v2" de §3.3 (tolerância 0,005). Confira **monotonicidade** em P/J de 0,5 a 6 e `g` ≥ 0,10 acima do justo.
2. **FII:** refaça o spread líquido e o `f` dos 12 tijolos (fórmula do §1) e compare com `31_fiis_v2.md` §4 (tolerância 0,1 p.p.) e com a coluna "Fator v2".
3. **Divisão proporcional simples:** recompute pela definição do §3 para R$ 5.000 e compare ativo a ativo (tolerância R$ 1 por cota inteira).
4. **Rodar o motor:** `motor_v2.js` em cópia com o `simular_dia25.ps1` trocando `MotorAporte.planoAporte` por `planoAporte` do `motor_v2.js` e `v2:` como em `sim_v2.js`; conferir "Gasto", "Sobra", HHI de compras em R$ 5.000 e R$ 50.000.
5. **Fração do HGLG11:** abrir o Fato Relevante (id 1411895), o material de apoio (id 1413691) e o aviso (id 1424357) e confirmar as citações e datas do §6.
6. **HHI:** confirmar que a reexecução do protótipo do `10` sobre o retrato de hoje reproduz os seus números (§5).

Arquivos (fora do commit, exceto `motor_v2.js`): `saida/revisao_2027-01_prumo/v2/` → `patch2.js`, `sim_v2.js`, `test_g.js`, `frag.js`, `sim_v2_out.json`; `motor_v2.js` na raiz do repositório.

## 10. Rodada 2 (pedidos do 06 em `36_advogado.md`, 02/01/2027): assimetria, teste histórico, LVBI11 e ativos em revisão

Só PROPOSTA e SIMULAÇÃO. Nenhum arquivo de produção alterado; o `motor_v2.js` ganhou duas chaves opcionais (`inp.v2.curva = 'irr'` e `inp.v2.revMult`), desligadas por padrão (o teste "sem `inp.v2` = motor atual" continua verdadeiro). Scripts: `saida/revisao_2027-01_prumo/v2/` (`sim3.js`, `hist.js`, `hist2.js`, `sec10.js`).

### 10.1 Teste de assimetria: o método v2 é pessimista; ele é freio, não seletor

**Contagem.** Com as cotações de hoje e o valor base do 03, **12 das 15 ações** estão acima do justo (abaixo: BBDC3, SAPR4 e BBAS3; as duas últimas com dado em revisão). O 06 contou 13 de 15 (87%): a diferença é o BBAS3, cujo valor base numérico do arquivo do 03 fica acima da cotação, mas que o próprio 03 publica como "em estudo". **Pelo arquivo: 80% (12/15); pela regra do 06 (BBAS3 fora): 87%.** O limiar proposto pelo 06 ("mais de 80%") fica exatamente na fronteira pelo arquivo.

**Sensibilidade (refiz o `valuation_v2.js` do 03 em cópia, só lendo o repositório; os arquivos de sensibilidade de `saida/` tinham sido apagados; o caso 4,0 p.p./10 anos reproduz o arquivo que está lá: vBase, tetoV2 e irr iguais nas 15 ações):**

| Prêmio | Janela | Ações acima do justo | Acima do teto | Retorno implícito mediano | Ke mediano | Com retorno < NTN-B líq. (9,76%) |
|---|---|---|---|---|---|---|
| 3,0% | 7 anos | 11 de 15 | 12 de 15 | 12,9% | 14,7% | 4 |
| 3,0% | 10 anos | 12 de 15 | 13 de 15 | 11,7% | 14,7% | 4 |
| 4,0% | 7 anos | 11 de 15 | 14 de 15 | 12,9% | 15,7% | 4 |
| 4,0% | 10 anos | 12 de 15 | 15 de 15 | 11,7% | 15,7% | 4 |
| 5,0% | 7 anos | 11 de 15 | 14 de 15 | 13,0% | 16,7% | 4 |
| 5,0% | 10 anos | 12 de 15 | 15 de 15 | 11,7% | 16,7% | 4 |

**Leitura:** em **todos os seis cenários** 11 a 12 ações ficam acima do justo e 12 a 15 acima do teto; o retorno implícito mediano (11,7% a 13,0%) fica **abaixo do Ke mediano (14,7% a 16,7%) e acima da NTN-B líquida (9,76%)**; 4 ações em todos os cenários (no caso 4,0 p.p. / 10 anos, pelo arquivo do 03: WEGE3 6,7%, ABEV3 9,0%, FLRY3 9,0% e EGIE3 9,7%) prometem menos que a NTN-B líquida; não conferi se são as mesmas nos outros cenários. **Divergência com o 06 §2:** ele lista BBAS3 no lugar de EGIE3; no arquivo, BBAS3 tem retorno implícito de 17,6% (dado em revisão) e EGIE3 de 9,7%; ele cita o 30 §6, que não reconferi linha a linha. Ou seja, o resultado "quase tudo caro" **não depende de prêmio nem de janela**, como o 03 §5 e o 06 já diziam. O que o teste **acrescenta**: a mediana do retorno implícito (11,7% a 13,0%) fica só **0,2 a 1,5 p.p. acima da NTN-B nominal bruta** (11,49%) e 1,9 a 3,2 p.p. acima da líquida (9,76%): o mercado paga à ação **bem menos que os 4,0 p.p. de prêmio** que o método exige. Ou o prêmio exigido está alto, ou o crescimento nominal (g ≤ 4%, crescimento real zero) está baixo, ou o mercado está caro; **as três explicações merecem uma linha escrita do Comitê** (06 §2 item 2).

**Freio ou seletor?** Medi quanto do dinheiro de ações troca de ativo por causa do `g` (distância entre o plano com e sem `g`, em % do dinheiro de ações):

| Aporte | Dinheiro de ações que muda de lugar por causa do `g`: curva x | curva pj | curva irr | HHI compras: sem `g` → x → irr | Núcleo (6): sem `g` → x → irr | Ações com retorno < NTN-B líq. (R$): sem `g` → x → irr |
|---|---|---|---|---|---|---|
| R$ 900 | 17,6% | 19,8% | 28,3% | 1.390 → 1.399 → 1.483 | 83,3% → 72,2% → 83,1% | 77 → 92 → 47 |
| R$ 5.000 | 11,5% | 19,4% | 37,7% | 801 → 800 → 930 | 77,5% → 74,6% → 77,6% | 747 → 595 → 280 |
| R$ 50.000 | 3,5% | 12,5% | 15,2% | 680 → 678 → 676 | 77,2% → 74,6% → 69,7% | 7.372 → 6.976 → 5.686 |

- **Curva x (a do 33 §1, correção mínima do 06):** é **freio**, não seletor. Em R$ 50 mil só 3,5% do dinheiro de ações muda de lugar por causa do `g`; em R$ 5 mil, 11,5% (cota inteira). Quem ganha é o BBDC3 (o único abaixo do justo); quem perde é o que tem `cf`/qualidade pior. Ele protege (ativo de dado ruim não sobe), mas **não ordena** o universo "acima do justo".
- **Curva pj:** desloca 12,5% (R$ 50 mil) a 19,8% (R$ 900): já abre gradiente, sem mudar o núcleo.
- **Curva irr (proposta do 06 §2 item 4, em estudo):** `g = clamp((r(P) − h) / (r(T) − h), 0,10, 1)`, com `h` = NTN-B líquida (9,76%), `r(P)` = retorno implícito ao preço `P` pelo Gordon (`r(P) = g_nominal + (r₀ − g_nominal) × P₀/P`, com `r₀`, `P₀` e `g_nominal` do 03 no preço-base do Comitê) e `r(T)` o retorno no teto. Vale 1 no teto, cai com o retorno implícito e bate no piso 0,10 quando o retorno encosta na NTN-B líquida. **Substitui** a curva de preço acima do justo (não soma). PETR4 (janela) e os três em revisão ficam neutros (mediana). **Monotônica: 3.311 preços × 11 ações (0,5× a 6× o teto), 0 violações, máximo 1,000.** Desloca 15,2% (R$ 50 mil) a 37,7% (R$ 5 mil): **é seletor de verdade**.

**O que a curva irr faz no plano (R$ 5.000 e R$ 50.000, valores em R$ por ação):**

| Ação | Retorno implícito (03) | `g` pela curva irr | 5k: sem `g` | 5k: curva x | 5k: curva irr | 50k: sem `g` | 50k: curva x | 50k: curva irr |
|---|---|---|---|---|---|---|---|---|
| SAPR4 | 18,2% | 0,10 | 39 | 26 | 20 | 394 | 381 | 263 |
| BBDC3 | 17,7% | 0,89 | 129 | 194 | 194 | 1.174 | 1.767 | 1.767 |
| BBAS3 | 17,6% | 0,10 | 0 | 0 | 0 | 60 | 60 | 45 |
| ITSA4 | 14,6% | 0,59 | 297 | 310 | 722 | 3.896 | 3.896 | 3.896 |
| CMIG4 | 13,4% | 0,41 | 54 | 44 | 76 | 577 | 555 | 1.590 |
| VALE3 | 13,0% | 0,31 | 55 | 55 | 55 | 439 | 384 | 877 |
| PSSA3 | 12,9% | 0,39 | 123 | 164 | 246 | 1.476 | 1.435 | 2.213 |
| KLBN4 | 11,7% | 0,10 | 0 | 0 | 0 | 204 | 193 | 136 |
| PETR4 | 11,2% | 0,10 | 0 | 42 | 0 | 211 | 253 | 168 |
| ALUP4 | 10,4% | 0,10 | 32 | 21 | 11 | 372 | 351 | 245 |
| BBSE3 | 10,2% | 0,10 | 188 | 225 | 75 | 2.176 | 2.101 | 1.463 |
| EGIE3 | 9,7% | 0,10 | 158 | 105 | 26 | 1.444 | 1.392 | 972 |
| FLRY3 | 9,0% | 0,10 | 65 | 43 | 22 | 759 | 716 | 477 |
| ABEV3 | 9,0% | 0,10 | 240 | 210 | 90 | 2.615 | 2.315 | 1.683 |
| WEGE3 | 6,7% | 0,10 | 284 | 236 | 142 | 2.554 | 2.554 | 2.554 |

**Efeitos (5k → 50k):** ações com retorno implícito abaixo da NTN-B líquida: R$ 595 → R$ 280 (5k) e R$ 6.976 → R$ 5.686 (50k) em relação à curva x; HHI das compras **800 → 930 em R$ 5 mil (+16%)** e 678 → 676 em R$ 50 mil; núcleo de 6: 74,6% → 77,6% (5k) e 74,6% → 69,7% (50k): **não perde um terço** (gatilho do 06 §9 não acionado). **Risco de leitura:** em R$ 5 mil o ITSA4 recebe R$ 722 de R$ 1.678 (43% do dinheiro de ações) e o BBDC3 R$ 194; são as duas ações cujo retorno implícito tem a **dúvida de dado mais forte** (ITSA4: holding avaliada por participação, preço do ITUB4 datado, 06 A10; BBDC3: LPA × VPA pendente, 06 §9.3). O retorno implícito só é tão bom quanto o DCF do 03.

**Recomendação (LEVAR AO COMITÊ; decisão de desenho):**
1. **Adotar o teste de assimetria a cada Comitê** (% de ações acima do justo e mediana do retorno implícito contra a NTN-B líquida; gatilho do 06: > 80% por dois Comitês seguidos). Teste pronto em `sim3.js` (bloco "A. assimetria").
2. **Dizer no `REGRAS_VIGENTES.md` o que o valuation v2 é no motor:** freio de confiança do dado e régua de convicção; **não seleciona** ação quando a classe inteira está acima do justo; a verba da classe é a meta do dono (06 §2 item 3; concordo).
3. **Curva irr: manter em estudo, não como substituta da curva x por enquanto.** Ela é a única que seleciona, mas concentra R$ 5 mil em ITSA4 e BBDC3 **antes** do 02 e do 03 fecharem as pendências dessas duas. Proposta de ordem: (a) ligar a curva **x** (freio) quando o Comitê aprovar o v2; (b) rodar a **irr** em paralelo por dois Comitês, mostrando "com/sem" na tela "Por que entrou", e só depois decidir; (c) se adotada, com **teto de concentração de um ativo dentro da classe Ações** (ex.: nenhum ativo passa de 25% do dinheiro de ações no aporte; limite a definir pelo Comitê, **não testei**).

### 10.2 Ponto 9: teste histórico. O que deu, o que não dá

**Em uma linha: o teste histórico completo NÃO dá; o que deu é um teste de estabilidade, não de desempenho.** Motivos, por falta de dado da época:
1. **A carteira existe desde 02/10/2026 (12 semanas).** Três meses de mercado não validam critério de longo prazo (20+ anos); qualquer diferença de retorno abaixo é ruído.
2. **Só existe retrato versionado do motor a partir de 01/12/2026** (`git log` de `carteira_dados.json` começa no dia 01/12). De 02/10 a 30/11 **não há** nota, teto, consenso nem premissa da época: só cotações (`historico.json`, desde 25/09) e posições (`movimentos`).
3. **O motor v2 não pode ser rodado com dado da época:** os tetos/justos v2 (03) e os fatores de FII (04) dependem de fundamentos **com data de entrega** (ITR/DFP por data de recebimento na CVM). **Não confirmei que `fundamentos/<T>.json` preserva a data de recebimento** (o 06 M9 já pedia isso); sem ela, usar o lucro de 2025 para decidir em outubro é viés de antevisão. Por isso o v2 só aparece no teste (b) abaixo, **com a régua de hoje**, e isso **não é** um teste histórico do v2.
4. **O radar e os ETFs de referência não têm série de cotação** em `historico.json` (15 tickers: XPML11, HGRU11, AFHI11, KNCR11, CDII11, JURO11, IFRI11, VEA, IXC, IAU, XLP, VWO e Tesouro IPCA+ 2035/2045/2050); ficam fora do universo dos replays, que é portanto menor que o de hoje (34 a 35 ativos contra 50).
5. **Oportunidade desligada** (`oportunidade.json` é de hoje, sem histórico); LVBI11 **fora** (pedido do CEO, item 3), e a fração de 0,73 cota do HGLG11 fora (sem rendimento confirmado).

**(a) Com o retrato que existia (git), só motor atual × proporcional** (datas de 03/12 a 28/12; retorno = variação de preço das compras do dia até 30/12, em R$, **sem proventos** e com dólar do dia; 5 datas × 2 aportes):

| Data (commit) | Aporte | Patrimônio pós | HHI das compras: atual / proporcional | Retorno das compras até 30/12: atual / proporcional | Maiores compras do motor atual |
|---|---|---|---|---|---|
| 03/12/2026 (510428c) | R$ 900 | R$ 5.389 | 1.921 / 880 | 0,37% / -0,89% | VOO 394, SPHQ 224, KNRI11 148 |
| 03/12/2026 (510428c) | R$ 5.000 | R$ 9.489 | 862 / 661 | -0,05% / -0,58% | VOO 804, ITSA4 669, SPHQ 634 |
| 10/12/2026 (d06861d) | R$ 900 | R$ 5.267 | 1.924 / 934 | 3,94% / 2,05% | VOO 387, SPHQ 218, ITSA4 165 |
| 10/12/2026 (d06861d) | R$ 5.000 | R$ 9.367 | 848 / 660 | 3,18% / 2,36% | VOO 797, ITSA4 662, SPHQ 628 |
| 17/12/2026 (cbe5804) | R$ 900 | R$ 5.261 | 1.910 / 929 | 2,94% / 2,96% | VOO 381, ITSA4 203, BTLG11 189 |
| 17/12/2026 (cbe5804) | R$ 5.000 | R$ 9.361 | 845 / 660 | 2,83% / 3,15% | VOO 791, ITSA4 672, BTLG11 566 |
| 21/12/2026 (4dae81b) | R$ 900 | R$ 5.663 | 2.664 / 1.066 | 1,93% / 1,30% | MUND11 517, GPUS11 252, BTC 115 |
| 21/12/2026 (4dae81b) | R$ 5.000 | R$ 9.763 | 860 / 684 | 1,55% / 1,22% | MUND11 931, ITSA4 696, BTLG11 580 |
| 28/12/2026 (d736eab) | R$ 900 | R$ 6.591 | 1.660 / 1.068 | 0,21% / 0,31% | Tesouro IPCA+ 2032 256, MUND11 210, BTLG11 98 |
| 28/12/2026 (d736eab) | R$ 5.000 | R$ 10.691 | 804 / 693 | 0,24% / 0,27% | Tesouro IPCA+ 2032 866, MUND11 840, ITSA4 373 |

**(b) Posições e cotações de cada data, mas com nota/teto/consenso de HOJE e o v2 com a régua de hoje** (de 05/10 a 21/12; **é uma sensibilidade, não história**: o "atual" aqui usa premissas que não existiam):

| Data | Aporte | Patrimônio pós | HHI das compras: atual / v2 / proporcional | Retorno das compras até 30/12: atual / v2 / proporcional |
|---|---|---|---|---|
| 05/10/2026 | R$ 900 | R$ 3.334 | 976 / 921 / 829 | -9,16% / -9,16% / -8,06% |
| 05/10/2026 | R$ 5.000 | R$ 7.434 | 640 / 651 / 721 | -8,00% / -7,87% / -7,29% |
| 26/10/2026 | R$ 900 | R$ 4.107 | 1.667 / 1.666 / 1.067 | -2,83% / -3,14% / -3,03% |
| 26/10/2026 | R$ 5.000 | R$ 8.207 | 882 / 877 / 687 | -2,52% / -2,78% / -3,20% |
| 12/11/2026 | R$ 900 | R$ 5.037 | 3.921 / 3.921 / 1.123 | -4,40% / -4,40% / -2,24% |
| 12/11/2026 | R$ 5.000 | R$ 9.137 | 966 / 963 / 707 | -2,32% / -2,45% / -2,11% |
| 03/12/2026 | R$ 900 | R$ 5.111 | 3.808 / 3.808 / 1.081 | -1,29% / -1,29% / -0,88% |
| 03/12/2026 | R$ 5.000 | R$ 9.211 | 953 / 944 / 691 | -0,96% / -1,03% / -0,75% |
| 21/12/2026 | R$ 900 | R$ 5.278 | 3.690 / 3.690 / 1.066 | 1,68% / 1,68% / 1,30% |
| 21/12/2026 | R$ 5.000 | R$ 9.378 | 1.028 / 1.033 / 684 | 1,33% / 1,32% / 1,22% |

**O que o teste mostra (e não mostra):**
- **Retorno:** nas dez comparações de (a) o motor atual ganha do proporcional em 6, perde em 2 e empata em 2 (diferença < 0,05 p.p.), com diferenças de até 1,89 p.p. (10/12, R$ 900) e em 8 das 10 abaixo de 1,3 p.p.; em (b) as diferenças entre atual e v2 são ≤ 0,3 p.p. e o proporcional às vezes ganha, às vezes perde. **Não há base para dizer que um motor "acerta mais"**: 12 semanas, um único regime de mercado, e boa parte da diferença vem da fração em ETFs do exterior (VOO/SPHQ nos primeiros retratos), que é câmbio e bolsa americana, não critério.
- **Estabilidade (o que dá para afirmar):** o motor atual **não quebrou** em nenhum dos 10 retratos reais (todas as ações com `consenso`), gastou o aporte (sobra ≤ R$ 310 em R$ 5.000 e ≤ R$ 4,37 em R$ 900) e o plano v2 de (b) é quase igual ao atual em datas passadas (HHI idêntico em 4 de 10 e até 6% de diferença nas demais; retorno das compras com diferença ≤ 0,31 p.p.), o que confirma o achado do §4.1 (`g` quase não muda o plano).
- **Concentração em aporte pequeno:** em R$ 900 o HHI das compras do atual vai de 976 a 3.921 (acima de 1.600 em 9 dos 10 retratos das duas tabelas) contra 829 a 1.123 do proporcional; o motivo não é critério de qualidade, é a **classe Internacional** muito abaixo da meta (11% contra 25%): uma ou duas cotas de MUND11/GPUS11 (R$ 100 a R$ 500) já concentram o aporte. Isso é decisão do dono (metas), não do motor.
- **Se o Comitê quiser o teste longo:** precisa (i) data de recebimento de cada ITR/DFP em `fundamentos/`, (ii) série de cotação dos ativos do radar, (iii) `premissas.json` com data por versão (o git tem desde 01/12/2026). Com isso dá para refazer de 2021 em diante; **sem isso é melhor registrar "não dá"**, como o 06 pediu.

### 10.3 LVBI11 fora de todas as estatísticas

- **Já estava fora** de todas as tabelas do §3 (removido do universo, fusão em 14/12/2026). Conferi de novo: nenhuma tabela, HHI, faixa ou percentual deste parecer inclui o LVBI11, **nem os replays do §10.2**.
- **No motor em produção:** `carteira_dados.json` ainda traz o ativo LVBI11, com `qtd = 0`; rodei o `motor_aporte.js` atual com ele presente (aporte de R$ 5.000): **compra R$ 0,00 de LVBI11**. O ativo só atrapalha estatística se alguém contar "fundos no universo" (51 com ele, 50 sem). **Ação do CEO:** tirar da lista de FIIs das telas e do `premissas.json` só depois do leilão (regra do 06), mas excluir das estatísticas agora (já é o que faço).

### 10.4 Quanto entraria em SAPR4, KLBN4 e BBAS3 (em revisão no 02) hoje

O 06 citou SAPR4 R$ 381, KLBN4 R$ 193 e BBAS3 R$ 60 como se fossem o motor **atual**; **são do motor v2** (teto 0, `g` neutro). O motor **atual** (o que está no ar) compra **mais**. Valores em R$ (cota inteira; cotas: SAPR4 R$ 6,57, KLBN4 R$ 2,84, BBAS3 R$ 14,92):

| Aporte | Ativo | Cota (R$) | Motor atual (R$) | Motor v2 (teto 0, `g` neutro) | v2 com peso × 0,5 (proposta do 06) | v2 com peso ≈ 0 |
|---|---|---|---|---|---|---|
| R$ 900 | SAPR4 | 6,57 | 20 | 26 | 7 | 7 |
| R$ 900 | KLBN4 | 2,84 | 0 | 0 | 0 | 0 |
| R$ 900 | BBAS3 | 14,92 | 0 | 0 | 0 | 0 |
| R$ 900 | **soma** | | **20** (2,2%) | **26** (2,9%) | **7** (0,7%) | **7** |
| R$ 5.000 | SAPR4 | 6,57 | 72 | 26 | 13 | 0 |
| R$ 5.000 | KLBN4 | 2,84 | 0 | 0 | 0 | 0 |
| R$ 5.000 | BBAS3 | 14,92 | 0 | 0 | 0 | 0 |
| R$ 5.000 | **soma** | | **72** (1,4%) | **26** (0,5%) | **13** (0,3%) | **0** |
| R$ 50.000 | SAPR4 | 6,57 | 683 | 381 | 197 | 7 |
| R$ 50.000 | KLBN4 | 2,84 | 222 | 193 | 99 | 0 |
| R$ 50.000 | BBAS3 | 14,92 | 90 | 60 | 30 | 0 |
| R$ 50.000 | **soma** | | **994** (2,0%) | **634** (1,3%) | **326** (0,7%) | **7** |

- **Motor atual, R$ 50 mil:** R$ 994 nos três, 5,4% do dinheiro de ações (R$ 18.344) e 2,0% do aporte. Em R$ 5 mil só SAPR4 (R$ 72); em R$ 900, SAPR4 R$ 20 (3 cotas).
- **O v2 reduz, mas não tira** (R$ 634 em R$ 50 mil): sem Nível 1 e com `g` neutro, o peso ainda é qualidade × `fRisco` × `cf`. Isso **confirma o 06 §5.1**: "em revisão" sem regra única continua comprando.
- **Com a proposta do 06 (peso × 0,5):** R$ 326 (0,65% do aporte). Não simulei o segundo pedaço da regra ("não passa de uma cota ou de 1/3 do passo, o que for maior"), então o valor real fica entre R$ 326 e R$ 634. Peso ≈ 0 deixa só a cota mínima (R$ 7): seria bloqueio na prática, e a Regra Suprema o proíbe (**DECISÃO DO DONO** se quiser).
- **Só informar:** a mudança é do Comitê. **Em modo estrito** nenhum dos três entra em nenhum aporte (teto 0).

### 10.5 Pendências e testes desta rodada
- **Rodei:** `sim3.js` (assimetria, curvas, revisão), `hist.js` e `hist2.js` (replays); `test_g.js` (monotonicidade da curva x: 0 violações; sem `inp.v2` idêntico ao atual); monotonicidade da curva irr (3.311 preços, 0 violações).
- **Testes propostos (j)–(l), a entrar em `testes/` se o Comitê adotar:** (j) assimetria: % acima do justo e mediana do retorno implícito por Comitê (alarme > 80% duas vezes seguidas); (k) ativo em revisão nunca recebe Nível 1 nem `opMult` e a compra fica abaixo do limite definido pelo Comitê; (l) curva irr monotônica em P e nunca > 1.
- **Não confirmado:** data de recebimento dos fundamentos na CVM (§10.2, item 3); o valor real da regra do 06 "uma cota ou 1/3 do passo"; tetos de concentração dentro da classe (§10.1, item 3c); o efeito em `carteira_dados.json` se um dia a `qtd` de LVBI11 sair da lista.
- **Para o Esquadro conferir (sem usar meu código):** (1) contagem 12/15 e a tabela de sensibilidade, rodando o `valuation_v2.js` do 03 com prêmios 0,03/0,04/0,05 e janelas 7/10 (saída em pasta temporária); (2) a curva irr: `g = clamp((r(P) − 9,76%)/(r(T) − 9,76%), 0,10, 1)` com `r(P) = g_nominal + (r₀ − g_nominal) × P₀/P`; (3) `git show <commit>:carteira_dados.json` de cada data da tabela (a) e o retorno das compras até 30/12; (4) as compras de SAPR4/KLBN4/BBAS3 da tabela do §10.4.

## 11. Nota de 02/01/2027 (publicação do motor)
O motor publicado (`motor_aporte.js`, ver `41_antes_depois_aporte.md`) tem **fallback global**: sem `val.v2` válido em NENHUM ativo o plano é idêntico ao do v1 (`motor_aporte_v1.js`); com v2 ligado, o ativo de `val.v2` inválido (NaN/nulo) **não volta ao v1**: recebe g = piso 0,10, confiança mínima (cf 0,5) e qualidade pura (decisão do CEO, 02/01/2027; nunca pesa mais que válido no piso). Onde este parecer diz que "sem `inp.v2` o plano é idêntico", vale para o protótipo `motor_v2.js` com `inp.v2` ausente, igual ao critério global acima.

## FIM DO PARECER
