# Revisão da metodologia — Prumo (matemático): motor de aporte, pontos 1 e 5 da crítica

Data: 01/01/2027 · Papel: só PROPOSTA + SIMULAÇÃO. Nada foi alterado em `premissas.json`, `valuation.ps1`, `motor_aporte.js` nem `carteira_dados.json` (conferido com `git status`: sem mudança nesses quatro). O protótipo vive numa cópia (`motor_prumo.js`), gerada por `patch.js` a partir do motor atual, em `saida/revisao_2027-01_prumo/` (pasta ignorada pelo git) e na pasta de scratch da sessão.

Base dos números: `carteira_dados.json` com `dataBase` 29/12/2026 (preços do Comitê; `precoVivo` está vazio neste retrato) + `oportunidade.json` (mesmo arquivo que o `simular_dia25.ps1` lê). Aporte R$ 50.000, modos normal e estrito. Acrescentei aportes de R$ 5.000 e R$ 10.000 (ver 3.4: é o tamanho realista de um aporte mensal).

## 0. Resumo em 8 linhas

1. **Fator de preço `g` (contínuo, sem degraus, nunca zero):** `g = 1` até o preço-teto; acima dele cai de forma suave até 0,25 no preço justo e continua caindo (piso 0,05, que não bloqueia). Vale só de cima para baixo: abaixo do teto quem premia é o `opMult` (oportunidade), então não há dupla contagem com ele.
2. **A crítica acerta o diagnóstico, mas o efeito é menor do que parece.** Com `g`, o dinheiro de ações **acima do preço justo** cai **28%** (R$ 10.088 → R$ 7.212) no aporte de R$ 50.000 e **40%** (R$ 1.805 → R$ 1.091) no de R$ 10.000. Não zera, porque a meta da classe Ações (35%) precisa de R$ 18 mil e só **1 das 15 ações** (BBDC3) está no teto ou abaixo dele hoje.
3. **Premissa corrigida: o motor NÃO usa a Nota Final nos pesos** (`nfOf` está definida e nunca é chamada). O peso usa Buffett + Cerrado. A dupla contagem real é menor e é outra: o Cerrado tem 2 critérios de preço (16 e 17 de 17) e o Buffett tem o pilar `precoValor`. Proposta: **qualidade pura** (sem esses itens). Efeito nas compras: pequeno (±R$ 5 no total, rearranja dentro das classes).
4. **Exceção de rebalanceamento: recomendo NÃO criar no nível do ativo.** O rebalanceamento por classe já está protegido por construção: `g` só redistribui dentro da classe (gasto por classe muda ≤ R$ 10 de R$ 18.302). Deixei o botão (`reb`) desligado no protótipo; ligado, devolve ~1/3 do efeito.
5. **Expoente: manter 3.** Trocar por 2 reduz a concentração só 2% (HHI 795 → 776 a R$ 10 mil). Quem de fato domina a dispersão dos pesos é o `fRisco` (teto calibrado 1%–7% ⇒ fator 0,1–0,7, dispersão de 7×), não a nota ao cubo (máx. ~5×).
6. **FIIs: por ora só P/VP** (como pedido). Achado: **0 de 20 FIIs estão abaixo do teto Gordon** (todos entre 1,05× e 1,90× o teto; HGLG11 1,76×). O Gordon com Ke 14% não serve de âncora de preço hoje: usar P/VP até a mesa 04 propor o método.
7. **0× acima do justo = bloqueio** ⇒ **DECISÃO DO DONO** (simulado como "corte"; ver 4). Não recomendo como padrão; modo "moderado" opcional.
8. **Comentário enganoso de `pesosNivel` corrigido só na proposta** (texto em 6). Protótipo com o botão desligado reproduz o motor atual **ao centavo** (testado).

## 1. Fatos conferidos no código (Prumo refez a leitura, linha a linha)

| Item | Achado | Onde |
|---|---|---|
| Peso na classe Ações | `qualidade³ × fRisco × opMult`, qualidade = (Buffett + nota Cerrado)/2 | `motor_aporte.js` `qOf` (l.64), `pesosNivel` (l.226) |
| Peso nos FIIs | `nota³ × fRisco × opMult`, normalizado por grupo Tijolo 70 / Papel 30; a nota do FII é em pontos 0–13, não 0–10 | l.222–225 |
| Nota Final nos pesos | **Não entra.** `nfOf` (l.70) nunca é usada; `notaFinal` só aparece no relatório e no `score` do ranking | grep |
| Preço no peso | só por (a) `opMult` (cotação ≤ 95% do teto, jacaré, FII P/VP ≤ 0,90) e (b) **dentro da qualidade**: Cerrado critério 16 "P/L < 15 e P/VP < 2 (auto)" e 17 "Preço ≤ DCF × 0,80 (auto)", e Buffett pilar `precoValor` | `carteira_dados.json` → `val.criterios`, `val.buffett.pilares` |
| Nível 1/2 | só rótulo; o peso não muda (o comentário dizia que penalizava) | l.220 |
| `g` no modo estrito | sem efeito por construção (estrito só compra ≤ teto) | l.241 |
| Teto das ações | `a.teto` = min(Bazin, DCF×(1−margem)). Em **ITSA4, SAPR4 e ALUP4** o teto é o **Bazin** (R$ 5,85 / 1,49 / 3,67), muito abaixo do teto pelo DCF (`precoMaxCompra` R$ 13,17 / 6,62 / 5,46) | `val.precoMaxCompra` × `a.teto` |
| Ações com preço justo suspeito | `dcfValido=false`: KLBN4 (justo R$ 0,02). Preço/justo > 2: **BBAS3 2,8×, WEGE3 2,8×** (P/VP 9,96 no WEGE3, 0,47 no BBAS3): DCF provavelmente inconsistente, passa na regra de "DCF < 10% do preço" | `a.justo` |

Sobre o exemplo da crítica (BBSE3): teto R$ 35,22; base R$ 37,52 (1,07× o teto, 0,91× o justo de R$ 41,44). Hoje recebe R$ 1.914 (de R$ 50 mil) e com `g` (0,58) passa a R$ 2.776, **porque os concorrentes acima do justo caem mais**. A compra acima do teto não some; ela é reclassificada para "menos barata que os outros".

## 2. Proposta

### 2.1 Fator de atratividade de preço `g` (ação)

Seja `P` a cotação usada pelo motor (`precoVivo`, senão `preco`), `T` o preço-teto e `J` o preço justo (DCF).

```
x  = ln(P/T) / max(0,10 ; ln(J/T))        # 0 no teto, 1 no preço justo (distância em log)
gRaw = 1                           se P ≤ T
gRaw = max(0,05 ; exp(−ln4 · x))   se P > T        # 0,25 em x=1; continua caindo; piso 0,05
conf = clamp( (4 − P/J) / 2 ; 0 ; 1 )              # confiança no J: 1 até 2× o justo, 0 a partir de 4×
g    = 1 − conf · (1 − gRaw)
g    = 1 (neutro, "vai à mesa 03")  se DCF inválido, J ≤ T ou T ≤ 0
```

- **Contínua e sem degraus** (varredura de preço do BBSE3, Prumo, 01/01/2027, aporte R$ 50 mil): R$ 30 → 1,00 · R$ 35,22 (teto) → 1,00 · R$ 36 → 0,83 · R$ 37,52 → 0,58 · R$ 39 → 0,42 · R$ 41,44 (justo) → 0,25 · R$ 44 → 0,15 · R$ 48 → 0,07 · R$ 55 → 0,05. A compra em reais segue o `g` sem saltos até cair no teto de exposição.
- **Pontos-âncora iguais aos da crítica** (1,00 no teto; 0,25 no justo), mas **sem os degraus de 1,50/1,25/1,00**. **Não** adoto o prêmio 1,50× / 1,25× abaixo do teto: o `opMult` (1 + 3 × força) já premia desconto ≥ 5% sobre o teto, e somar os dois seria contar o mesmo sinal duas vezes (e passaria por cima do passo de 2/3 que o dono definiu em 29/12/2026).
- **Nunca zero** (REGRA SUPREMA). Acima do justo o fator é ≤ 0,25 e tende ao piso 0,05 (mesmo piso do `fRisco`).
- **Confiança no preço justo (`conf`)** existe porque, com `g` cru, BBAS3 e WEGE3 (2,8× o justo) iriam ao piso por um DCF que a crítica (ponto 2) aponta como suspeito. O fator suaviza (não é corte): se o justo é irreal, o preço deixa de pesar, e o caso **vai à mesa 03** (ponto 2 da crítica), não é decidido aqui.
- **Âncora alternativa `ancora = DCF`** (usar `precoMaxCompra` = DCF×(1−margem) no lugar de `a.teto`): recomendo como **LEVAR AO COMITÊ**. Motivo: em ITSA4, SAPR4 e ALUP4 o teto é o Bazin, um critério de renda que a própria crítica (ponto 3) diz não servir para holding/crescimento; com o Bazin, SAPR4 (R$ 6,57, 0,79× o justo) leva `g` = 0,30 por estar 4,4× um teto Bazin de R$ 1,49. Com a âncora DCF, ITSA4 e SAPR4 ficam em `g = 1` (preço ≤ teto pelo DCF). Defeito do Bazin fica na mesa 03; aqui só disponibilizo a chave.

### 2.2 FIIs

`g = 1` para P/VP ≤ 1,00. Acima: `g = max(0,05 ; exp(−ln4 · (P/VP − 1)/0,15))` → P/VP 1,05 = 0,63 · 1,10 = 0,40 · 1,15 = 0,25 · 1,30 = 0,06. Só afeta Tijolo (Papel com P/VP > 1 já tem a trava do dono, intocada). Hoje o único FII com P/VP > 1 é o KNCR11 (1,02, Papel, travado: `g` = 0,83, irrelevante). **Gancho pronto** para o método da mesa 04: basta trocar a função `atrac` para FII; a curva contínua e o piso valem igual.

Motivo de não usar o teto Gordon: **0 de 20 FIIs estão no teto ou abaixo** (preço/teto de 1,05× no IFRI11 a 1,90× no HGRU11). Com `g` cru, todos os FIIs cairiam ao mesmo piso e o fator sumiria na normalização (ver 2.4), ou, pior, distorceria Tijolo × Papel. Isso é o sintoma que a crítica aponta nos parâmetros (Ke 14% / g 2%) e é matéria da mesa 04.

### 2.3 Qualidade pura (tirar o preço da qualidade)

- Ações: Buffett sem o pilar `precoValor` (média dos outros 5 pilares) e Cerrado sem os critérios 16 e 17 (nota = critérios ok / 15 × 10); `qualidade = (Buffett5 + Cerrado15)/2`.
- FIIs: Cerrado sem o critério "P/VP ≤ 1,00 (auto)" (critérios ok / 12 × 13).
- Efeito na participação dentro da classe (w³): WEGE3 9,6% → 11,9%; ABEV3 9,9% → 11,5%; BBSE3 9,4% → 10,4%; ITSA4 13,6% → 12,1%; BBDC3 6,8% → 5,2%; SAPR4 5,6% → 4,5%. Em FIIs a mudança é ≤ 0,6 ponto (KNCR11 3,7% → 4,8%, mas está travado).
- Achado lateral: **ITSA4 tem 17/17 no Cerrado, inclusive o critério 17 "Preço ≤ DCF × 0,80"**, com preço R$ 12,90 e DCF × 0,80 = R$ 12,39: deveria ser "não". É para o Esquadro/validador conferirem (pode ser a regra usar `precoMaxCompra` 13,17); **não confirmado**.

### 2.4 Propriedade-chave: `g` não mexe no dinheiro da classe

`g` multiplica o peso do ativo dentro da classe e o `waterfill` normaliza. Se **todos** os ativos da classe estiverem caros, `g` cai igual para todos e a distribuição não muda (invariância de escala); a verba de cada classe (piso da banda, oportunidade, meta) vem antes e não usa `g`. Conferido: gasto por classe no aporte de R$ 50 mil: Ações R$ 18.302 (atual) × R$ 18.293 (proposta); FIIs R$ 11.964 × R$ 11.973. **É por isso que o "rebalanceamento" da crítica já está garantido sem exceção.**

## 3. Simulação (mesmo `motor_aporte.js`, rodado em Node e conferido no `simular_dia25.ps1`/Edge numa cópia: diferença máxima R$ 0,00000000001 nos dois modos e também com o protótipo ligado)

### 3.1 Antes × depois por ação (aporte R$ 50.000, modo normal; proposta = `g` + qualidade pura + expoente 3, âncora Comitê)

| Ativo | Preço | Teto | Justo | P/teto · P/justo | g | Antes (R$) | Depois (R$) | Δ |
|---|---|---|---|---|---|---|---|---|
| KLBN4 | 2,84 | 0 | 0,02 | n/d (DCF inválido) | 1,00 | 224 | 275 | +51 |
| CMIG4 | 10,89 | 8,15 | 10,19 | 1,34× · 1,07× | 0,17 | 643 | 566 | −76 |
| BBAS3 | 14,92 | 4,26 | 5,33 | 3,50× · 2,80× | 0,43 | 90 | 224 | +134 |
| WEGE3 | 47,29 | 14,27 | 16,79 | 3,31× · 2,82× | 0,44 | 2.081 | 2.506 | +426 |
| ITSA4 | 12,90 | 5,85 | 15,49 | 2,21× · 0,83× | 0,32 | 3.870 | 3.870 | 0 |
| ABEV3 | 15,03 | 7,62 | 8,96 | 1,97× · 1,68× | 0,05 | 2.735 | 661 | **−2.074** |
| BBDC3 | 12,90 | 14,62 | 18,27 | 0,88× · 0,71× | 1,00 | 1.200 | 1.806 | +606 |
| VALE3 | 54,84 | 24,23 | 32,30 | 2,26× · 1,70× | 0,05 | 494 | 165 | −329 |
| EGIE3 | 26,26 | 12,19 | 15,24 | 2,15× · 1,72× | 0,05 | 1.444 | 446 | −998 |
| FLRY3 | 21,69 | 8,76 | 10,95 | 2,48× · 1,98× | 0,05 | 629 | 217 | −412 |
| PSSA3 | 40,99 | 33,81 | 39,78 | 1,21× · 1,03× | 0,19 | 1.558 | 2.213 | +656 |
| PETR4 | 42,11 | 40,73 | 54,31 | 1,03× · 0,78× | 0,85 | 337 | 1.053 | +716 |
| BBSE3 | 37,52 | 35,22 | 41,44 | 1,07× · 0,91× | 0,58 | 1.914 | 2.776 | +863 |
| SAPR4 | 6,57 | 1,49 | 8,27 | 4,41× · 0,79× | 0,30 | 670 | 1.301 | +631 |
| ALUP4 | 10,64 | 3,67 | 6,82 | 2,90× · 1,56× | 0,09 | 415 | 213 | −202 |

FIIs: a soma das diferenças absolutas é R$ 284 de R$ 11,97 mil (só a parte da qualidade pura; `g` = 1 em todos). Maior movimento de FII: HGLG11 e HGCR11 sem mudança; BTLG11 −R$ 98 / IFRI11 −R$ 86 nas variantes com expoente 2.

### 3.2 Onde cai o dinheiro das ações (faixa de preço, R$)

| Aporte | Variante | ≤ teto | teto–justo | > justo | HHI das compras | HHI do patrimônio pós | Maior ação/FII pós |
|---|---|---|---|---|---|---|---|
| 50.000 | **atual** | 1.200 | 6.791 | **10.088** | 666 | 609 | ITSA4 6,99% |
| 50.000 | g + qualidade pura + expo 3 | 1.806 | 9.000 | **7.212** | 678 | 619 | ITSA4 6,99% |
| 50.000 | idem, âncora DCF | 7.332* | 3.829* | 6.856* | 681 | 622 | ITSA4 6,99% |
| 10.000 | atual | 271 | 1.329 | 1.805 | 742 | 560 | ITSA4 5,24% |
| 10.000 | g + qPura + expo 3 | 400 | 1.914 | 1.091 | 795 | 581 | ITSA4 5,79% |
| 10.000 | g + qPura + expo 2 | 400 | 1.928 | 1.078 | 776 | 573 | KLBN4 5,16% |
| 10.000 | g + qPura + expo 3 + `reb` | 297 | 1.676 | 1.431 | 765 | 569 | ITSA4 5,32% |
| 10.000 | **corte > justo** (DECISÃO DO DONO) | 400 | 2.481 | 520 | 842 | 597 | ITSA4 6,96% |
| 5.000 | atual | 155 | 637 | 825 | 736 | 536 | KLBN4 7,41% |
| 5.000 | g + qPura + expo 3 | 232 | 898 | 485 | 795 | 546 | KLBN4 7,41% |

*\*a linha "âncora DCF" usa `precoMaxCompra` como teto, então as faixas não são comparáveis linha a linha com as demais (o ponto é: com a âncora DCF, R$ 7,3 mil ficam ≤ teto porque ITSA4/SAPR4 deixam de ser "caros" pelo Bazin).* Não classificados como "neutro": KLBN4 (DCF inválido) fica fora das faixas (R$ 224–275).

Leitura honesta:
- O dinheiro acima do teto **não some**: a classe precisa completar a meta de 35% e só BBDC3 está ≤ teto (teto de exposição calibrado de 3,5% do patrimônio pós-aporte). `g` reordena; não substitui uma decisão sobre o que fazer com a verba que sobra quando quase tudo está caro.
- **Concentração sobe um pouco** (HHI das compras +1,8% a +8%; maior posição em ação ou FII pós-aporte de 5,24% para 5,79% a R$ 10 mil), todas dentro do teto de 10% e do de 15% por setor (violações 0 em todas as simulações; maior setor Bancos 10,1% → 11,4% no de R$ 50 mil; `nivel0Comprado` 0).
- **Modo estrito não muda** (R$ 35.423 distribuídos, R$ 14.587 de sobra, HHI 1.107 nos dois): `g` = 1 para tudo que o estrito deixa passar.
- Sobra (não alocado) fica entre R$ 0 e R$ 5 em todas as variantes normais (última gota intacta).

### 3.3 Exceção de rebalanceamento (teste)

Com `reb` = 0,5 (expoente do `g` cai pela metade quando a classe está abaixo do piso da banda): R$ 10 mil: acima do justo sobe de 1.091 para 1.431. Hoje **toda classe está abaixo do piso da banda** (o patrimônio atual é R$ 6.498 contra um aporte de R$ 50 mil), então a exceção ficaria ligada sempre e devolveria um terço do efeito. Conclusão em 5.

### 3.4 Limites da simulação (não confirmado)

- **Regime de construção inicial:** patrimônio de R$ 6.498 (posições de 1 a 300 cotas) e aporte de R$ 50.000. O efeito de `g` é mais nítido nos aportes de R$ 5–10 mil; reexecutar quando houver base maior.
- Preços = `preco` do Comitê de 29/12/2026 (`precoVivo` vazio no retrato). Só testei cotação ao vivo de forma sintética (varredura do BBSE3).
- Teto e justo são os do `valuation.ps1` atual. Se a mesa 03 mudar Ke, ROE, Bazin ou o tratamento de cíclicas, **`g` muda junto**: a proposta é a forma da curva, não o resultado numérico.
- "Acima do teto" para FII = P/VP > 1 (único critério acordado até a mesa 04 falar).

## 4. Ponto a ponto da crítica (1 e 5)

| # | Ponto | Veredito | Por quê | Marca |
|---|---|---|---|---|
| 1 | Motor compra acima do teto; criar fator de preço | **ACEITO, com curva própria** | Fato confirmado (l.226: preço fora do peso, salvo `opMult`). Curva contínua, 1,00 no teto, 0,25 no justo, piso 0,05. Sem prêmio abaixo do teto (já há `opMult`). | **LEVAR AO COMITÊ** (muda compra por ativo) |
| 1a | Degraus 1,50/1,25/1,00/0,25/0 | **REJEITADO** | Degrau faz o aporte saltar por R$ 0,01 de cotação e empilha com o `opMult`. | — |
| 1b | 0× acima do justo | **NÃO RECOMENDO; simulado** | É bloqueio por indicador isolado (REGRA SUPREMA). Simulado ("corte"): acima do justo R$ 10.088 → R$ 2.760 (R$ 50 mil), mas R$ 2,2 mil ficam em caixa e o HHI das compras sobe 13%. Hoje o piso 0,05 dá ~95% do efeito sem bloquear. Se quiser "modo moderado" (Nível 2 só até o justo), é escolha do dono. | **DECISÃO DO DONO** |
| 1c | Exceção de rebalanceamento | **REJEITADO no nível do ativo** | Rebalancear é por classe e já está garantido (2.4). Exceção por ativo recompraria o que está caro só para "encher" peso-alvo, o oposto do objetivo. Chave `reb` disponível e desligada. | **LEVAR AO COMITÊ** (se quiserem a chave) |
| 1d | Âncora do teto | **PROPONHO trocar para o teto pelo DCF** nos pesos | ITSA4/SAPR4/ALUP4 têm teto = Bazin (ponto 3 da crítica). | **LEVAR AO COMITÊ** (mesa 03) |
| 5 | qualidade³ concentra | **MANTER 3** | Expo 2 vs 3: HHI 776 vs 795 (−2%), mesmos vencedores. Dispersão de verdade vem do `fRisco` (7×). Trocar só se a qualidade pura mudar de escala. Nota: a crítica cita 9 vs 7 = 2,13×; confere (9/7)³ = 2,126. | — (reavaliar após 3 aportes reais) |
| 5a | Peso = Qualidade × Atratividade × Risco × Necessidade | **ACEITO parcialmente** | Qualidade × Atratividade × Risco × Oportunidade: sim. "Necessidade de rebalanceamento" já é a verba de classe (piso → oportunidade → meta), não multiplica o ativo. | **LEVAR AO COMITÊ** |
| 5b | Dupla contagem do valuation | **ACEITO, com correção do fato** | A Nota Final não entra no peso do motor (só no ranking/relatório). A dupla contagem está dentro da qualidade (Cerrado 16 e 17; Buffett `precoValor`) e no `abaixoTeto` do Nível 1 (P/VP do FII). Qualidade pura resolve. | **LEVAR AO COMITÊ** |

## 5. Recomendação final (o que eu implementaria, se aprovado)

1. `g` nas ações (2.1) + `g` por P/VP nos FIIs (2.2), **âncora DCF** sujeita à mesa 03 (se não aprovada, usar `a.teto`).
2. Qualidade pura (2.3). Expoente 3.
3. **Sem** exceção de rebalanceamento por ativo; **sem** 0×.
4. Auditoria do motor expõe `auditoria.atratividade` (ticker, g, x, motivo) e a tela "Por que entrou" ganha a frase do fator (ex.: "cotação 107% do teto, 39% do caminho até o justo: fator 0,58").
5. Testes (em `testes/`, feitos à mão, antes de publicar): (a) com a chave desligada o plano é idêntico ao atual (já verificado ao centavo no protótipo); (b) invariância de escala: multiplicar todos os `g` de uma classe por k não muda as compras da classe; (c) continuidade: |g(P) − g(P + R$ 0,01)| < 0,01 para todo ativo e todo P de 0,5× a 3× o teto; (d) piso: `g` ≥ 0,05 e nenhum ativo sai do Nível 1/2 por `g`; (e) estrito idêntico ao atual; (f) soma das compras por classe igual ao atual ± R$ 10.
6. Antes de publicar: o Esquadro refaz por outro caminho e o 06 revisa o Nível 0 (nada novo é bloqueado).

## 6. Comentário enganoso de `pesosNivel` (só na proposta)

Atual (l.220): `// pesos por Nota Final (FIIs: normalizados por grupo Tijolo 70 / Papel 30); nivel 2 penaliza a distancia acima do teto`

Proposto: `// pesos = qualidade^3 (Buffett+Cerrado, nao a Nota Final) x fator de risco do consenso x oportunidade; FIIs normalizados por grupo Tijolo 70 / Papel 30. O nivel (1/2) e so rotulo: nao muda o peso. Com o fator de preco aprovado: x g(preco) (1 no teto, 0,25 no justo, piso 0,05).`

Aplicado na cópia (`motor_prumo.js`); o motor do repositório continua com o texto antigo até a aprovação.

## 7. Roteiro para o Esquadro refazer de forma independente

Sem usar o `motor_prumo.js`. Entradas: `carteira_dados.json` (`dataBase` 29/12/2026) e `oportunidade.json`, aporte R$ 50.000 e R$ 10.000, modo normal.
1. Calcule `g` por ação com a fórmula de 2.1 e compare com a coluna `g` da tabela 3.1 (tolerância 0,005). KLBN4 deve sair neutro (`g`=1); BBAS3 e WEGE3 dependem da `conf`.
2. Recalcule a qualidade pura de 2.3 para as 15 ações (lista na 2.3) e para 2 FIIs à escolha.
3. Rode o `simular_dia25.ps1` numa cópia com o motor protótipo (`saida/revisao_2027-01_prumo/motor_prumo.js`, chave `prumo: {preco:true, qPura:true, expo:3}`) e confira as colunas "Depois" da tabela 3.1 (tolerância R$ 1 por ativo, já que há cotas inteiras) e a soma por classe.
4. Pergunte-se: a definição do HHI (Σ de quadrados das participações) e a de "acima do justo" (P > J, ação com DCF válido) estão claras? Se divergirem, explique e o CEO decide.
5. Confirme o ponto aberto do ITSA4 (critério 17 do Cerrado, 2.3).

Arquivos do protótipo (fora do commit): `saida/revisao_2027-01_prumo/` → `patch.js` (gera o protótipo a partir do motor atual, aborta se o motor mudar), `motor_prumo.js`, `motor_prumo.diff` (89 linhas), `run.js`, `cmp.js`, `det.js`, `ext.js`, `sens.js`.

## FIM DO PARECER
