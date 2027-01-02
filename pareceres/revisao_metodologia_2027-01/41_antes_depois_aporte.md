# 41 — Motor de aporte v2 publicado: ANTES × DEPOIS (Prumo, 02/01/2027)

**Ordem:** CEO, 02/01/2027, "o dono deu o SIM" (40_plano_publicacao.md, item 3 e 4). **Sem commit** (o CEO integra). Este parecer fecha com `## FIM DO PARECER`.

## 0. O que foi feito (arquivos)
| Arquivo | O que mudou |
|---|---|
| `motor_aporte_v1.js` | **cópia exata** do motor que estava no ar (volta atrás: copiar `motor_aporte_v1.js` por cima de `motor_aporte.js`). |
| `motor_aporte.js` | passa a usar as regras do item 3 **lendo `a.val.v2`**. **Sem `val.v2` válido em NENHUM ativo (nenhum, ou todos nulos/NaN), o plano é idêntico ao do v1 (fallback GLOBAL: o v2 liga ou desliga para a carteira inteira)** (teste automático, carteira sintética e a real, 900 e 5.000, normal e estrito). |
| `testes/motor_aporte_v2.test.js` | 8 testes novos (casos feitos à mão). `TZ=UTC node --test testes/*.test.js`: **626 testes, 611 passam, 0 falham** (15 "todo" que já existiam). |
| `saida/revisao_2027-01_prumo/pub/` (fora do git) | `antes_depois.js`, `tab.js`, `ad_out.json`: reproduzem a tabela abaixo. |

### Regras do v2 no motor (item 3 do 40)
1. **Qualidade pura³**: sem P/L, P/VP nem preço-valor (preço não conta duas vezes).
2. **Curva de preço g** (ações): 1 até o teto; 0,25 no preço justo; **piso 0,10** acima do justo; monotônica; **nunca > 1 (sem prêmio)**. Fórmula: x = ln(P/T) / max(0,10; ln(J/T)); g = exp(−ln4·x) até x = 1; depois max(0,10; 0,25·exp(−ln4·(x−1))). Conferido à mão no teste (T=10, J=40: g(20)=0,5; g(40)=0,25; g(160)=0,10).
3. **Confiança do dado** (ações): cf = 0,5 + 0,5·confiança/100 (independe do preço, não quebra a monotonicidade).
4. **Em revisão** (`emRevisao`: BBAS3, KLBN4, SAPR4): **teto 0**, g neutro = **mediana** do g das ações com dado (nunca 1,0) e **peso × 0,5**.
5. **FIIs**: fator de spread do card 04 (`val.v2.fator`, 0,30 a 1,00; Papel e neutros já vêm prontos) × trava suave de P/VP do Tijolo. "Abaixo do teto" do FII no modo estrito = P/VP ≤ 1,00 **e** spread ≥ 1 p.p. A trava **P/VP > 1,00 do Papel não foi tocada**.
6. **LVBI11 fora** (`val.v2.fora`, ou LVBI11 sem posição): sai do plano e da auditoria.
7. **Modo estrito + última gota**: a regra da última gota (25/12/2026) não mudou; o estrito segue só com ação abaixo do teto v2 e FII com P/VP ≤ 1 e spread ≥ 1 p.p. (ver §3 sobre a sobra).
8. Teto 10%/ativo (MUND11 e Tesouro 2032 isentos), 15%/setor, Papel ≤ 40%, metas e bandas das classes, oportunidade: **sem mudança**.
Auditoria: `planoAporte(...).auditoria.v2` lista g, cf, q e multiplicador por ação/FII (o app pode mostrar).

### Contrato que o motor lê (para o 03 e o 04 conferirem)
- **Ações** (`val.v2` do `valuation_v2_aplicar.js`): `teto`, `justo`, `confianca` (0–100), `emRevisao` (o motor também aceita `conf` e `revisao`). Ação só entra no v2 se `teto > 0` e `justo > 0` (ou `emRevisao`); **senão o ativo é tratado como "dado inválido" dentro de um plano v2 (caso MISTO: o v2 já está ligado por outros ativos): mantém teto/justo antigos para elegibilidade, recebe **g = piso (0,10), confiança mínima (cf 0,5)** e qualidade pura, ou seja, multiplicador 0,05: **nunca pesa mais que um válido no piso, qualquer que seja a mediana ou a confiança** (decisão do CEO, 02/01/2027). NÃO volta ao motor v1 só para ele; o fallback "comportamento anterior" só vale quando TODOS os ativos são inválidos).
- **FIIs** (`fiis_v2_aplicar.js`, 04): `fator` (0,30–1,00), `neutro` (bool), `spreadLiquidoPp` (Tijolo; o motor aceita também `spreadPP`). Sem esses campos o FII fica neutro (fator 1,0).
- **Qualquer ativo**: `fora: true` tira do plano.
- Regra do motor: o v2 só liga se **algum** ativo trouxer `val.v2` válido.

## 1. Insumos desta tabela (val.v2 REAL do 03 e do 04)
**Por que a soma é R$ 5.010,84 e não R$ 5.000:** o motor investe o aporte digitado **mais o caixa liberado** (`investível = aporte + caixa`); hoje há R$ 10,84 de "Proventos em trânsito" no `carteira_dados.json` (Caixa BTG está zerado). Portanto R$ 900 → gasto R$ 910,84 e R$ 5.000 → R$ 5.010,84 (e R$ 50.000 → ≈ R$ 50.010,84 menos a sobra de centavos). Vale para ANTES e DEPOIS; não é diferença do v2.

A tabela usa o **`val.v2` que já está gravado no `carteira_dados.json`** (02/01/2027): ações do `valuation_v2_aplicar.js` (03) e FIIs do `fiis_v2_aplicar.js` (04). Conferência: o motor novo, alimentado com o `val.v2` que eu havia montado em memória a partir do 30/31/32, **reproduz ao centavo (diferença máxima R$ 0,0000) o protótipo `motor_v2.js`** nos 6 cenários (900/5.000/50.000 × normal/estrito), ou seja, a lógica do motor é a mesma que o Esquadro já conferiu no 33.
- **Aviso sobre a confiança das ações:** o `val.v2.confianca` do 03 é a do 03 sozinha (WEGE3 75, ITSA4 60, SAPR4 40, BBAS3 30…). No 33 eu usava o **mínimo** entre o 03 e a auditoria do 02 (32 §5: WEGE3 80, EGIE3 60, SAPR4 25…). O efeito é pequeno (o peso usa 0,5 + 0,5·conf/100; no 33 medi no máximo R$ 138 por ativo em R$ 50.000), mas se o CEO quiser o mínimo, é o 03 que grava `confianca` = mínimo.
- **Aviso sobre FIIs:** o motor lê `fator`, `neutro` e `spreadLiquidoPp` (Tijolo) do `val.v2` do 04; Papel não traz spread (só a trava P/VP, que **não mudou**). HGLG11, CDII11, JURO11, IFRI11 vêm `neutro` (fator 1,0).
- **§1.1 Caso misto (decisão do CEO, 02/01/2027):** o ativo inválido pesa g 0,10 × cf 0,5 = 0,05, o **menor multiplicador possível** de uma ação válida (válido no piso com confiança 0 também dá 0,05). Garantia geral, sem depender da mediana. Substitui a versão anterior (g = mediana, cf 0,75), que só garantia isso quando a mediana era ≤ ~0,133. Os números da tabela ANTES × DEPOIS não mudam (hoje todas as ações têm `val.v2` válido).
- Em revisão (`emRevisao`: BBAS3, KLBN4, SAPR4): o 03 grava teto e justo, mas o motor **zera o teto deles** e pesa × 0,5.
- Para reproduzir: `node saida/revisao_2027-01_prumo/pub/antes_depois.js` (lê a carteira de hoje; `... provisorio` usa o val.v2 montado em memória).

## 2. ANTES × DEPOIS — compras por ativo, carteira de hoje (preços de `carteira_dados.json` de 02/01/2027; LVBI11 compra R$ 0 nos dois lados)
ANTES = `motor_aporte_v1.js` (o que está no ar). DEPOIS = `motor_aporte.js` novo lendo o `val.v2` real. Valores em R$; cota inteira nos ativos de B3 (por isso diferenças de centavos entre as classes).

### Modo normal

**Aporte R$ 900** — sobra: ANTES R$ 0,00 · DEPOIS R$ 0,00

| Classe | ANTES | DEPOIS | Δ |
|---|---:|---:|---:|
| Ações | 233,85 | 235,15 | 1,30 |
| FIIs | 260,79 | 260,79 | 0,00 |
| Internacional | 250,42 | 250,42 | 0,00 |
| Renda Fixa | 144,41 | 143,11 | -1,30 |
| Bitcoin | 21,37 | 21,37 | 0,00 |

| Ativo | Classe | ANTES (R$) | DEPOIS (R$) | Δ (R$) |
|---|---|---:|---:|---:|
| ITSA4 | Ações | 51,60 | 38,70 | -12,90 |
| WEGE3 | Ações | 47,29 | 47,29 | 0,00 |
| ABEV3 | Ações | 15,03 | 45,09 | 30,06 |
| BBDC3 | Ações | 25,80 | 38,70 | 12,90 |
| BBSE3 | Ações | 37,52 | 37,52 | 0,00 |
| EGIE3 | Ações | 26,26 | 0,00 | -26,26 |
| ALUP4 | Ações | 10,64 | 21,28 | 10,64 |
| SAPR4 | Ações | 19,71 | 6,57 | -13,14 |
| BTLG11 | FIIs | 197,20 | 197,20 | 0,00 |
| KNSC11 | FIIs | 25,89 | 25,89 | 0,00 |
| ALZR11 | FIIs | 19,70 | 19,70 | 0,00 |
| HGBS11 | FIIs | 18,00 | 18,00 | 0,00 |
| MUND11 | Internacional | 208,06 | 208,06 | 0,00 |
| GOLD11 | Internacional | 42,36 | 42,36 | 0,00 |
| Tesouro IPCA+ 2040 | Renda Fixa | 144,41 | 143,11 | -1,30 |
| BTC | Bitcoin | 21,37 | 21,37 | 0,00 |

**Aporte R$ 5.000** — sobra: ANTES R$ 0,00 · DEPOIS R$ 0,00

| Classe | ANTES | DEPOIS | Δ |
|---|---:|---:|---:|
| Ações | 1.669,54 | 1.679,61 | 10,07 |
| FIIs | 1.079,91 | 1.070,09 | -9,82 |
| Internacional | 1.358,21 | 1.358,21 | 0,00 |
| Renda Fixa | 758,81 | 758,56 | -0,25 |
| Bitcoin | 144,37 | 144,37 | 0,00 |

| Ativo | Classe | ANTES (R$) | DEPOIS (R$) | Δ (R$) |
|---|---|---:|---:|---:|
| ITSA4 | Ações | 361,20 | 309,60 | -51,60 |
| WEGE3 | Ações | 236,45 | 236,45 | 0,00 |
| BBSE3 | Ações | 187,60 | 225,12 | 37,52 |
| ABEV3 | Ações | 180,36 | 210,42 | 30,06 |
| BBDC3 | Ações | 129,00 | 193,50 | 64,50 |
| PSSA3 | Ações | 122,97 | 163,96 | 40,99 |
| EGIE3 | Ações | 131,30 | 105,04 | -26,26 |
| SAPR4 | Ações | 72,27 | 19,71 | -52,56 |
| FLRY3 | Ações | 65,07 | 43,38 | -21,69 |
| VALE3 | Ações | 54,84 | 54,84 | 0,00 |
| CMIG4 | Ações | 54,45 | 43,56 | -10,89 |
| PETR4 | Ações | 42,11 | 42,11 | 0,00 |
| ALUP4 | Ações | 31,92 | 31,92 | 0,00 |
| KNRI11 | FIIs | 158,50 | 0,00 | -158,50 |
| HGLG11 | FIIs | 149,72 | 149,72 | 0,00 |
| HGRE11 | FIIs | 111,89 | 111,89 | 0,00 |
| KNSC11 | FIIs | 103,56 | 86,30 | -17,26 |
| PMLL11 | FIIs | 0,00 | 100,24 | 100,24 |
| BTLG11 | FIIs | 98,60 | 98,60 | 0,00 |
| JURO11 | FIIs | 0,00 | 93,55 | 93,55 |
| XPML11 | FIIs | 92,35 | 92,35 | 0,00 |
| CDII11 | FIIs | 91,37 | 91,37 | 0,00 |
| HGCR11 | FIIs | 89,53 | 89,53 | 0,00 |
| ALZR11 | FIIs | 88,65 | 78,80 | -9,85 |
| JSRE11 | FIIs | 59,74 | 59,74 | 0,00 |
| HGBS11 | FIIs | 36,00 | 18,00 | -18,00 |
| MUND11 | Internacional | 936,27 | 936,27 | 0,00 |
| GPUS11 | Internacional | 252,50 | 252,50 | 0,00 |
| GOLD11 | Internacional | 169,44 | 169,44 | 0,00 |
| Tesouro IPCA+ 2040 | Renda Fixa | 758,81 | 758,56 | -0,25 |
| BTC | Bitcoin | 144,37 | 144,37 | 0,00 |

**Aporte R$ 50.000** — sobra: ANTES R$ 1,78 · DEPOIS R$ 2,57

| Classe | ANTES | DEPOIS | Δ |
|---|---:|---:|---:|
| Ações | 18.343,95 | 18.345,57 | 1,62 |
| FIIs | 11.958,21 | 11.955,83 | -2,38 |
| Internacional | 12.809,66 | 12.809,66 | 0,00 |
| Renda Fixa | 5.402,87 | 5.402,84 | -0,03 |
| Bitcoin | 1.494,37 | 1.494,37 | 0,00 |

| Ativo | Classe | ANTES (R$) | DEPOIS (R$) | Δ (R$) |
|---|---|---:|---:|---:|
| ITSA4 | Ações | 3.895,80 | 3.895,80 | 0,00 |
| ABEV3 | Ações | 2.750,49 | 2.314,62 | -435,87 |
| WEGE3 | Ações | 2.080,76 | 2.553,66 | 472,90 |
| BBSE3 | Ações | 1.913,52 | 2.101,12 | 187,60 |
| BBDC3 | Ações | 1.173,90 | 1.767,30 | 593,40 |
| PSSA3 | Ações | 1.557,62 | 1.516,63 | -40,99 |
| EGIE3 | Ações | 1.470,56 | 1.444,30 | -26,26 |
| FLRY3 | Ações | 629,01 | 737,46 | 108,45 |
| SAPR4 | Ações | 683,28 | 216,81 | -466,47 |
| CMIG4 | Ações | 653,40 | 577,17 | -76,23 |
| VALE3 | Ações | 493,56 | 438,72 | -54,84 |
| ALUP4 | Ações | 436,24 | 383,04 | -53,20 |
| PETR4 | Ações | 294,77 | 252,66 | -42,11 |
| KLBN4 | Ações | 221,52 | 116,44 | -105,08 |
| BBAS3 | Ações | 89,52 | 29,84 | -59,68 |
| BTLG11 | FIIs | 1.183,20 | 2.267,80 | 1.084,60 |
| HGLG11 | FIIs | 1.946,36 | 1.197,76 | -748,60 |
| HGCR11 | FIIs | 1.253,42 | 1.253,42 | 0,00 |
| XPML11 | FIIs | 923,50 | 1.015,85 | 92,35 |
| KNSC11 | FIIs | 897,52 | 785,33 | -112,19 |
| KNRI11 | FIIs | 792,50 | 317,00 | -475,50 |
| HGRE11 | FIIs | 671,34 | 783,23 | 111,89 |
| JSRE11 | FIIs | 657,14 | 776,62 | 119,48 |
| ALZR11 | FIIs | 719,05 | 758,45 | 39,40 |
| CDII11 | FIIs | 548,22 | 639,59 | 91,37 |
| PMLL11 | FIIs | 501,20 | 601,44 | 100,24 |
| HGRU11 | FIIs | 477,20 | 477,20 | 0,00 |
| JURO11 | FIIs | 374,20 | 374,20 | 0,00 |
| HGBS11 | FIIs | 360,00 | 234,00 | -126,00 |
| AFHI11 | FIIs | 187,04 | 0,00 | -187,04 |
| IFRI11 | FIIs | 171,64 | 171,64 | 0,00 |
| HSLG11 | FIIs | 157,52 | 157,52 | 0,00 |
| RBVA11 | FIIs | 137,16 | 144,78 | 7,62 |
| MUND11 | Internacional | 8.738,52 | 8.738,52 | 0,00 |
| GPUS11 | Internacional | 2.525,00 | 2.525,00 | 0,00 |
| GOLD11 | Internacional | 1.546,14 | 1.546,14 | 0,00 |
| Tesouro IPCA+ 2040 | Renda Fixa | 5.402,87 | 5.402,84 | -0,03 |
| BTC | Bitcoin | 1.494,37 | 1.494,37 | 0,00 |

### Modo ESTRITO (só abaixo do teto + última gota)

**Aporte R$ 900** — sobra: ANTES R$ 0,00 · DEPOIS R$ 0,00

| Classe | ANTES | DEPOIS | Δ |
|---|---:|---:|---:|
| Ações | 38,70 | 0,00 | -38,70 |
| FIIs | 331,61 | 261,27 | -70,34 |
| Internacional | 376,67 | 480,70 | 104,03 |
| Renda Fixa | 142,49 | 147,50 | 5,01 |
| Bitcoin | 21,37 | 21,37 | 0,00 |

| Ativo | Classe | ANTES (R$) | DEPOIS (R$) | Δ (R$) |
|---|---|---:|---:|---:|
| BBDC3 | Ações | 38,70 | 0,00 | -38,70 |
| BTLG11 | FIIs | 98,60 | 197,20 | 98,60 |
| HGLG11 | FIIs | 149,72 | 0,00 | -149,72 |
| ALZR11 | FIIs | 39,40 | 29,55 | -9,85 |
| KNSC11 | FIIs | 25,89 | 34,52 | 8,63 |
| HGBS11 | FIIs | 18,00 | 0,00 | -18,00 |
| MUND11 | Internacional | 208,06 | 312,09 | 104,03 |
| GPUS11 | Internacional | 126,25 | 126,25 | 0,00 |
| GOLD11 | Internacional | 42,36 | 42,36 | 0,00 |
| Tesouro IPCA+ 2040 | Renda Fixa | 142,49 | 147,50 | 5,01 |
| BTC | Bitcoin | 21,37 | 21,37 | 0,00 |

**Aporte R$ 5.000** — sobra: ANTES R$ 300,33 · DEPOIS R$ 518,61

| Classe | ANTES | DEPOIS | Δ |
|---|---:|---:|---:|
| Ações | 193,50 | 0,00 | -193,50 |
| FIIs | 1.655,08 | 1.656,33 | 1,25 |
| Internacional | 1.860,09 | 1.860,09 | 0,00 |
| Renda Fixa | 857,47 | 831,44 | -26,03 |
| Bitcoin | 144,37 | 144,37 | 0,00 |

| Ativo | Classe | ANTES (R$) | DEPOIS (R$) | Δ (R$) |
|---|---|---:|---:|---:|
| BBDC3 | Ações | 193,50 | 0,00 | -193,50 |
| KNRI11 | FIIs | 475,50 | 0,00 | -475,50 |
| BTLG11 | FIIs | 197,20 | 394,40 | 197,20 |
| HGLG11 | FIIs | 299,44 | 299,44 | 0,00 |
| XPML11 | FIIs | 92,35 | 184,70 | 92,35 |
| ALZR11 | FIIs | 98,50 | 128,05 | 29,55 |
| HGRU11 | FIIs | 0,00 | 119,30 | 119,30 |
| HGRE11 | FIIs | 111,89 | 111,89 | 0,00 |
| KNSC11 | FIIs | 103,56 | 77,67 | -25,89 |
| PMLL11 | FIIs | 0,00 | 100,24 | 100,24 |
| CDII11 | FIIs | 91,37 | 91,37 | 0,00 |
| HGCR11 | FIIs | 89,53 | 89,53 | 0,00 |
| JSRE11 | FIIs | 59,74 | 59,74 | 0,00 |
| HGBS11 | FIIs | 36,00 | 0,00 | -36,00 |
| MUND11 | Internacional | 1.248,36 | 1.248,36 | 0,00 |
| GPUS11 | Internacional | 378,75 | 378,75 | 0,00 |
| GOLD11 | Internacional | 232,98 | 232,98 | 0,00 |
| Tesouro IPCA+ 2040 | Renda Fixa | 857,47 | 831,44 | -26,03 |
| BTC | Bitcoin | 144,37 | 144,37 | 0,00 |

**Aporte R$ 50.000** — sobra: ANTES R$ 14.727,75 · DEPOIS R$ 16.492,91

| Classe | ANTES | DEPOIS | Δ |
|---|---:|---:|---:|
| Ações | 1.767,30 | 0,00 | -1.767,30 |
| FIIs | 13.808,89 | 13.811,08 | 2,19 |
| Internacional | 12.809,66 | 12.809,66 | 0,00 |
| Renda Fixa | 5.402,87 | 5.402,82 | -0,05 |
| Bitcoin | 1.494,37 | 1.494,37 | 0,00 |

| Ativo | Classe | ANTES (R$) | DEPOIS (R$) | Δ (R$) |
|---|---|---:|---:|---:|
| BBDC3 | Ações | 1.767,30 | 0,00 | -1.767,30 |
| HGLG11 | FIIs | 3.144,12 | 2.844,68 | -299,44 |
| BTLG11 | FIIs | 1.281,80 | 2.662,20 | 1.380,40 |
| KNRI11 | FIIs | 1.426,50 | 0,00 | -1.426,50 |
| HGCR11 | FIIs | 1.163,89 | 1.253,42 | 89,53 |
| XPML11 | FIIs | 923,50 | 1.108,20 | 184,70 |
| KNSC11 | FIIs | 897,52 | 785,33 | -112,19 |
| JSRE11 | FIIs | 657,14 | 896,10 | 238,96 |
| ALZR11 | FIIs | 728,90 | 817,55 | 88,65 |
| HGRE11 | FIIs | 671,34 | 783,23 | 111,89 |
| CDII11 | FIIs | 548,22 | 639,59 | 91,37 |
| PMLL11 | FIIs | 501,20 | 601,44 | 100,24 |
| HGRU11 | FIIs | 477,20 | 477,20 | 0,00 |
| JURO11 | FIIs | 374,20 | 374,20 | 0,00 |
| HGBS11 | FIIs | 360,00 | 0,00 | -360,00 |
| HSLG11 | FIIs | 157,52 | 236,28 | 78,76 |
| AFHI11 | FIIs | 187,04 | 0,00 | -187,04 |
| IFRI11 | FIIs | 171,64 | 171,64 | 0,00 |
| RBVA11 | FIIs | 137,16 | 160,02 | 22,86 |
| MUND11 | Internacional | 8.738,52 | 8.738,52 | 0,00 |
| GPUS11 | Internacional | 2.525,00 | 2.525,00 | 0,00 |
| GOLD11 | Internacional | 1.546,14 | 1.546,14 | 0,00 |
| Tesouro IPCA+ 2040 | Renda Fixa | 5.402,87 | 5.402,82 | -0,05 |
| BTC | Bitcoin | 1.494,37 | 1.494,37 | 0,00 |

## 3. Leitura (o que mudou de verdade)
- **O dinheiro por classe quase não muda** (R$ 900: ações +1,30; R$ 5.000: ações +10,07, FIIs −9,82; R$ 50.000: ações +1,62, FIIs −2,38). Quem decide o total por classe continua sendo a meta da classe; o v2 **redistribui dentro** dela.
- **Ações, R$ 5.000:** SAPR4 72 → 20 (em revisão: ×0,5 e teto 0), ITSA4 361 → 310, EGIE3 131 → 105, FLRY3 65 → 43; sobem BBDC3 129 → 194, PSSA3 123 → 164, BBSE3 188 → 225, ABEV3 180 → 210.
- **Ações, R$ 50.000:** SAPR4 683 → 217, KLBN4 222 → 116, BBAS3 90 → 30 (em revisão: 994 → ~363); sobem BBDC3 1.174 → 1.767 e WEGE3 2.081 → 2.554; caem ABEV3 2.750 → 2.315 e VALE3 494 → 439.
- **FIIs:** o fator de spread tira de quem rende pouco sobre a NTN-B líquida: R$ 5.000, KNRI11 159 → 0 (entram PMLL11 0 → 100 e JURO11 0 → 94); R$ 50.000, BTLG11 1.183 → 2.268, HGLG11 1.946 → 1.198, KNRI11 793 → 317, AFHI11 (fator 0,30) 187 → 0, HGBS11 360 → 234.
- **Internacional e Bitcoin: iguais** (pesos fixos do dono e metas); Renda Fixa muda só o troco da cota.
- **Modo estrito (só abaixo do teto v2):** **nenhuma ação está abaixo do teto v2 hoje** (BBDC3 estava abaixo do teto antigo e sai: −38,70 / −193,50 / −1.767,30). O dinheiro das ações vai, pela última gota, para FIIs/Internacional/Renda Fixa. **Isto é consequência dos tetos do 03, não do motor.**
- **Sobra no estrito:** R$ 0,00 (900), **R$ 518,61** (5.000; ANTES 300,33) e **R$ 16.492,91** (50.000; ANTES 14.727,75). Motivo verificado: (a) nenhuma ação passa no filtro "abaixo do teto"; (b) FIIs já no máximo da banda (27%); (c) Internacional já em 25,3% com divisão fixa 20/12/68 (cota extra só a no máximo meia cota da divisão); (d) Tesouro IPCA+ 2040 bate o teto de 10% por ativo (2035/2045/2050 são radar sem posição e a última gota só compra título que já está na carteira); (e) BTC na meta de 3%. **São as travas, não esquecimento.** Se o dono quiser que o estrito use outro vencimento do Tesouro, é decisão dele (não mexi).

## 4. Limites e o que NÃO foi confirmado
- Às 06:17 o `val.v2` das ações estava com `teto/justo/ke = null` e texto "NaN"; o 03 regravou depois e agora está válido. **Se alguém regravar com NaN em TODAS as ações e FIIs, o motor volta inteiro ao comportamento do v1 (testado). Se só alguns vierem com NaN, o v2 continua ligado e cada ativo inválido recebe g = piso 0,10, confiança mínima e qualidade pura (testado, caso misto; ver §1.1); em qualquer dos dois casos o card do app ficaria sem o teto v2 desses ativos.**
- A tabela vale para o `val.v2` de hoje; se o 03/04 mudarem números, rodar o script de novo.
- Curva por retorno implícito (irr) **não** foi ligada (continua em estudo, 33 §10); só existe no protótipo.
- "Uma cota ou 1/3 do passo" do 06 para ativo em revisão **não** foi implementado (o peso ×0,5 segue o 40).
- Teste histórico do v2 (33 §10.2) continua parcial por falta de dado da época.
- Não rodei o app (`app.js` é do CEO): quem exibe `auditoria.v2` decide.

## 5. Pedido ao Esquadro (conferência independente)
Refazer, **sem usar meu código**, a partir de `carteira_dados.json`, `oportunidade.json` e das regras do §0: (1) g em três preços (10/20/40 com teto 10 e justo 40: 1; 0,5; 0,25); (2) peso relativo de uma ação em revisão (×0,5 e g neutro = mediana); (3) o total por classe do R$ 5.000 normal (ações ≈ 1.680, FIIs ≈ 1.070, Internacional 1.358, RF ≈ 759, BTC 144) e quem entra/sai (SAPR4 72 → 20; KNRI11 159 → 0); (4) o estrito R$ 50.000: nenhuma ação e sobra ≈ R$ 16,5 mil pelos motivos do §3.

## FIM DO PARECER
