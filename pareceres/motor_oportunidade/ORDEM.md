# Ordem do CEO: motor de aporte por oportunidade (pedido do dono, 29/12/2026)

## O que o dono pediu (palavras dele, resumidas sem mudar o sentido)
> "sempre que tiver um novo aporte, não levar em consideração somente o ideal daquela classe. A gente já botou uma banda inferior e superior [...] que a gente possa também fazer os aportes pensando em preço, em oportunidade de momento. A gente mantém somente ali a trava por setor e por ativo. [...] às vezes a boca de jacaré abriu demais, o lucro subindo e a cotação caindo. Então é uma oportunidade aqui [...] Eu queria mudar esse tipo de motor de aporte, levando muito em consideração essa oportunidade."

As metas e as bandas **não mudam**: Ações 35 (30–40), FIIs 22 (17–27), Internacional 25 (20–30), Renda Fixa 15 (10–20), Bitcoin 3 (2–4). Metas de alocação, só o dono muda.

## Regra proposta pelo CEO (o Prumo implementa; pode melhorar, mas explicando por quê)
1. **Piso primeiro.** Classe que, depois do aporte, ficaria abaixo do mínimo da banda recebe primeiro o que falta para chegar ao mínimo.
2. **Oportunidade dentro da banda.** O resto do aporte vai aos ativos com **oportunidade real**, podendo levar a classe acima da meta até o **máximo da banda**. Continuam valendo:
   - teto por ativo (10% ou o teto calibrado do `consenso`; MUND11 e Tesouro IPCA+ 2032 isentos);
   - teto de 15% por setor;
   - Papel até 40% do bloco de FIIs.
3. **O que é oportunidade.** Só com dado oficial já gravado; sem dado, não há oportunidade (nunca estimar).
   - **Desconto:** preço abaixo do preço máximo/teto do Comitê (`a.val`). FII de tijolo: P/VP abaixo de 1. Papel continua travado com P/VP > 1,00.
   - **Boca de jacaré:** lucro **recorrente** 12 meses subindo contra os 12 meses anteriores (fonte oficial, CVM/release; ganho não recorrente fora, para não virar falso sinal) **e** cotação caindo no mesmo período. Queda de preço com lucro caindo **não** é oportunidade.
   - A força da oportunidade aumenta o peso dentro do que hoje já é elegível (qualidade e fator de risco do `consenso`). Não reabre ativo bloqueado.
4. **Sem oportunidade real**, o motor faz como hoje: completa a meta da classe.
5. **Continua igual:**
   - Quarentena e "o bicho pegou" = R$ 0,00;
   - Papel com P/VP > 1,00 travado;
   - pesos fixos dos ETFs (GPUS11 20%, GOLD11 12%, MUND11 68%); SPHQ e VOO sem aporte;
   - "última gota" (usar o aporte até o fim, sem furar tetos nem banda);
   - modo estrito;
   - base pós-aporte.
6. **Cada compra diz por que entrou**, num campo `motivo`: "piso da banda", "oportunidade: <desconto x% / boca de jacaré: lucro +y%, cotação −z%>" ou "completar a meta". O CEO põe isso na tela do app.

## Papéis (cada um no próprio card)
- **Prumo (10):** implementa em `motor_aporte.js` (o app e a simulação usam o mesmo motor). O dado de oportunidade que o navegador não tem, como a série do lucro e da cotação, sai de um script em node a partir de `fundamentos/<T>.json` e `cotacoes_longas.json`, gravado num arquivo JSON lido pelo app. Escreva testes em `testes/motor_oportunidade.test.js` e rode `node --test testes/` com tudo verde.
  **Simulação antes × depois**, com o mesmo aporte e a mesma base: rode `simular_dia25.ps1` com R$ 50.000 (o padrão) e com R$ 5.000, e grave em `pareceres/motor_oportunidade/simulacao.md` o que muda por ativo e por classe e o motivo de cada compra.
- **Esquadro (11):** refaz as contas de forma independente e confere que nenhuma trava foi furada.
- **06 Advogado do Diabo:** tenta furar a regra (falso sinal, armadilha de valor, classe estourando a banda, ativo em quarentena entrando).
- **CEO:** integra a tela (`app.js`), valida, publica. O dono não confere conta.

## Proibido
- Mudar meta, banda, teto por ativo/setor, nota, consenso ou premissas.
- Recalcular valuation no frontend.
- Commit (o CEO publica).
- Instalar programa.

O Prumo avisa ao terminar: `maestri ask "01. CEO — ORQUESTRADOR & CONSOLIDADOR" "Prumo: motor pronto, <resumo>"`, com os arquivos gravados **antes** do aviso.

## Fase 2 (29/12/2026): conferência do motor do Prumo
O Prumo terminou e não fez commit. Arquivos para conferir:
- `motor_aporte.js` (diferença contra o HEAD: `git diff motor_aporte.js`);
- `oportunidade_dados.js` → `oportunidade.json`;
- `simular_dia25.ps1`;
- `testes/motor_oportunidade.test.js`;
- `pareceres/motor_oportunidade/simulacao.md`;
- `pareceres/especialistas/matematico_2026-12-29.md`.

**Esquadro (11):** refaça as contas sem usar o código do Prumo, com R$ 50.000 e R$ 5.000 na mesma base. Confira:
- a força de cada oportunidade em `oportunidade.json`, contra `fundamentos/<T>.json` e `cotacoes_longas.json`;
- que nenhuma compra fura o teto por ativo, o teto por setor, Papel ≤ 40% dos FIIs ou o máximo da banda;
- que Nível 0 não recebe nada;
- a divisão 20/12/68 dos ETFs;
- a soma do aporte (sobra igual a zero).

Grave em `pareceres/motor_oportunidade/esquadro.md` os itens que batem e os que não batem, com os números.

**06 (Advogado do Diabo):** tente furar a regra. Use as contestações que você mesmo já fez nos relatórios. Pontos a atacar:
- HSLG11, JSRE11 e RBVA11 marcados como "desconto forte" só pelo P/VP: P/VP baixo de tijolo é sinal de oportunidade ou de armadilha (VP que não reflete a recuperação judicial da Casas Bahia)?
- EGIE3 com crédito único de R$ 144 milhões: o filtro de EBIT pega isso?
- PSSA3 e BBDC3 sem EBIT;
- a FII-classe passando da meta enquanto a Renda Fixa fica abaixo da meta;
- o rótulo "oportunidade" em ativo cuja compra caiu.

Grave em `pareceres/motor_oportunidade/advogado.md`, com uma lista curta de "corrigir antes de publicar" e outra de "pode ir assim".

Nenhum dos dois altera código: só aponta. Grave o arquivo **antes** de avisar o CEO.

## Fase 3 (29/12/2026): correções pedidas ao Prumo
Leia `advogado.md` e `esquadro.md` nesta pasta e corrija o motor. Não mude meta, banda, teto, nota, consenso nem premissas.

1. **Falso sinal no lucro (EGIE3).** O lucro da CVM sobe +29,7% por causa de R$ 1.268 milhões que não se repetem (UBP); sem eles, cai 12,1%. O EBIT subiu só 2,3% e mesmo assim passou no filtro. Endureça o filtro: o EBIT precisa acompanhar o lucro, não basta ser positivo. Meça por ação, por causa da emissão de 24% de ações.
2. **Lucro recorrente oficial em `oportunidade_ajustes.json`.** Grave para EGIE3, PSSA3 e BBDC3, e para qualquer outra ação que dispare o sinal, sempre com fonte e página. Tire o número dos releases que os especialistas já leram (`analises/<T>.json` → `evolucaoTrimestres` e `pareceres/especialistas/resultados_hist/<T>_evolucao.md`).
   - PSSA3: sem a reversão de imposto de R$ 185 milhões, o lucro sobe +9,1%, abaixo do corte.
   - BBDC3: o recorrente sobe cerca de 15%, e não 22,7%.
3. **FII só pelo P/VP vira armadilha.**
   - Exija cobertura oficial do rendimento pelo resultado recorrente.
   - Limite a força quando o P/VP estiver abaixo de 0,75 ou o `consenso.risco` for alto. Casos: JSRE11 (0,58), HSLG11 (VP de antes da recuperação judicial da Casas Bahia) e RBVA11 (cobertura de cerca de 75%).
   - Use o que o especialista de FII já gravou. Sem dado, não há oportunidade.
4. **Rótulo honesto.** Escreva "oportunidade" só onde a oportunidade aumentou a compra. Compra que caiu ou ficou igual leva "completar a meta".
5. **Gradual.** A oportunidade não leva o ativo a 100% do teto de uma vez (hoje isso acontece com BBDC3, PSSA3 e EGIE3). Defina um passo por aporte e explique.
6. **Pontos do Esquadro.**
   - Explicite como a força do BBDC3 combina desconto e boca de jacaré.
   - Mostre por que os ETFs saem da divisão 20/12/68 por até R$ 6,20 no aporte de R$ 5.000 (regra da meia cota?).
   - Exponha na auditoria o nível de cada ativo e o subtotal do Papel dentro dos FIIs.
   - Inclua na simulação um cenário em que o piso da banda age.
7. **Para o dono.** Escreva em uma frase de onde sai o dinheiro da oportunidade. Hoje ele sai da Renda Fixa, do BTC e do Internacional, que ficam abaixo da meta, mas dentro da banda.

Atualize os testes, rode `node --test testes/` e refaça a `simulacao.md`, com R$ 50.000 e R$ 5.000, antes e depois. Grave tudo **antes** de avisar: `maestri ask "01. CEO — ORQUESTRADOR & CONSOLIDADOR" "Prumo: correcoes prontas, <resumo>"`.

## Fase 4 (29/12/2026): segunda conferência
O Prumo corrigiu o motor (Fase 3). Arquivos: `motor_aporte.js`, `oportunidade_dados.js`, `oportunidade_ajustes.json`, `oportunidade.json`, `simulacao_oportunidade.js`, `simular_dia25.ps1`, `testes/motor_oportunidade.test.js`, `simulacao.md`.

- **Esquadro:** confira de novo, de forma independente, os seis pontos de `esquadro.md`. Grave `esquadro2.md` na sua pasta gravável (o CEO copia de lá).
- **06:** confira se os cinco itens de "corrigir antes" de `advogado.md` foram resolvidos e se a correção abriu furo novo. Grave `advogado2.md`.

Cada um termina com uma linha: **PODE PUBLICAR** ou **NÃO PUBLICAR: <motivo>**.

## Fase 5 (29/12/2026): últimos ajustes antes de publicar
Resultado da segunda conferência: o 06 liberou ("PODE PUBLICAR", com ressalvas) e o Esquadro barrou ("NAO PUBLICAR"). Decisão do CEO: corrigir pelo lado conservador, com a regra de sempre (sem dado oficial, não há oportunidade).

1. **Janela de 12 meses obrigatória para a boca de jacaré.** Um ajuste de lucro recorrente só vale se cobrir 12 meses contra 12 meses (4 trimestres contra 4). Comparação de 9 meses (9M26 × 9M25) não dispara jacaré. Com isso, o BBDC3 fica só com o desconto sobre o preço-teto. Se os releases que já estão no repositório tiverem o 4T25 e o 4T24 recorrentes, com fonte e página, pode completar os 12 meses; senão, não há jacaré.
2. **Cobertura de FII tem de ser recorrente e oficial.**
   - O campo `cobertura` do `carteira_dados.json` mede o resultado total, não o recorrente.
   - Só conta cobertura recorrente gravada pelo especialista de FII com fonte. Se ainda não existir, crie o campo em `oportunidade_ajustes.json`, com fonte e página, e preencha apenas o que estiver nos relatórios já lidos (`pareceres/especialistas/resultados_hist/<FII>-fii-*.json`, `analises/<FII>.json`).
   - Cobertura estimada ou "piso do guidance" não conta (XPML11).
   - Sem cobertura recorrente oficial, o FII fica sem oportunidade.
3. **Auditoria dos ETFs.** Documente em uma linha da `simulacao.md` que o orçamento da classe vem antes da meia cota.

Rode os testes, refaça a `simulacao.md` e grave **antes** de avisar: `maestri ask "01. CEO — ORQUESTRADOR & CONSOLIDADOR" "Prumo: fase 5 pronta, <resumo>"`. Não faça commit.
