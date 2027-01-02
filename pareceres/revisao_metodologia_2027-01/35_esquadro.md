# 35 — Esquadro (Codex): conferência independente da revisão (02/01/2027)

Gravado pelo CEO a partir das mensagens do Esquadro (o card dele não grava arquivo sem autorização). Texto do Esquadro, sem edição de conteúdo.

## Conferência do 33_motor_v2.md (Prumo)
- Curva g: monotonicidade e piso de 0,10 **confirmados algebricamente**.
- Fatores dos FIIs alinhados ao 31_fiis_v2.md; HGBS11 0,54 × 0,55 é arredondamento.
- Divisão proporcional: as linhas arredondadas somam R$ 4.974 contra R$ 4.972 declarados (R$ 2 de arredondamento).
- HHI: explicado pelos dois retratos da carteira (R$ 6.498,28 e R$ 6.796,85); o retrato anterior não foi reaberto.
- HGLG11 (fração 0,73 em leilão): evidências citadas nos arquivos locais; os documentos primários não foram reabertos pelo Esquadro.
- Limite: não executou o motor_v2.js; recalculou a curva, os fatores e os totais a partir das fórmulas e tabelas dos pareceres 31 e 33.


## Parecer A — ações (30_acoes_v2.md, valuation_v2.js, saída p0.04_j10), recebido em 02/01/2027 de manhã
Refez a equação documentada de FCFE/lucro residual e os tetos **sem executar** o valuation_v2.js. Tetos e bases conferem com a saída p0.04_j10, exceto BBAS3.

| Ticker | pessimista | base | otimista | teto v2 |
|---|---|---|---|---|
| KLBN4 | 0,06 | 1,99 | 2,27 | 1,15 |
| CMIG4 | 7,20 | 9,01 | 10,29 | 7,21 |
| BBAS3 (saída padrão v2) | 9,02 | 7,42 | 6,43 | 5,00 |
| WEGE3 | 8,78 | 12,83 | 15,66 | 10,91 |
| ITSA4 | 9,70 | 10,78 | 11,47 | 9,16 |
| ABEV3 | 5,58 | 7,30 | 8,57 | 6,21 |
| BBDC3 | 13,59 | 14,07 | 14,46 | 11,26 |
| VALE3 | 28,89 | 42,50 | 48,66 | 31,88 |
| EGIE3 | 10,43 | 13,08 | 14,98 | 10,46 |
| FLRY3 | 7,21 | 8,91 | 10,16 | 7,13 |
| PSSA3 | 26,93 | 29,55 | 31,26 | 25,12 |
| PETR4 | 47,01 | 28,44 | 32,23 | 21,33 |
| BBSE3 | 22,33 | 24,98 | 26,11 | 21,23 |
| SAPR4 | 6,39 | 8,14 | 9,40 | 6,51 |
| ALUP4 | 4,94 | 5,85 | 6,45 | 4,68 |

- **BBDC3:** teto 11,26 abaixo do pessimista 13,59 não é erro aritmético: teto = base 14,07 − margem de 20%; cenário e teto com margem são medidas distintas.
- **PETR4:** a faixa fora de ordem reproduz as premissas (o "pessimista" conserva o lucro corrente alto); falha de desenho/rótulo, não de conta.
- **BBAS3:** duas contas misturadas no material: saída padrão do valuation_v2.js (teto 5,00; base 7,42; faixa 9,02/7,42/6,43) × cenário sustentável do card 30 (faixa 9,95/16,03/24,55; teto 12,02). O card 32 é a referência contábil (lucro sustentável ~R$ 17,7 bi; teto indicativo 13–15). A chave "lair" aponta à conta CVM 3.07 (lucro líquido das operações continuadas), não é lucro antes do imposto; o pré-imposto é a 3.05.
- **ITSA4 critério 17:** rótulo desatualizado, não bug: a implementação usa margem dinâmica de 15% (limite R$ 13,17) e 12,90 passa.

**Nota do CEO:** esta conferência é da versão da noite. O card 03 já corrigiu depois (30b_memoria_calculo.md): faixas sempre em ordem (PETR4 12,48/28,50/37,84, teto 19,95), pessimista de banco cortando lucro (BBDC3 teto 12,09 dentro de 10,68–18,21) e BBAS3 conciliado com o 02 (teto 12,95, lucro antes do imposto pela conta 3.05). A versão corrigida passa por nova conferência antes da publicação.

## Parecer B — FIIs (31_fiis_v2.md), recebido em 02/01/2027 de manhã
Recalculou f = clip(0,30; 1; 0,30 + 0,70 × (spread + 1)/3) pelos spreads líquidos declarados no 31.

| FII | spread (p.p.) | fator pela fórmula | fator usado no 33 |
|---|---|---|---|
| RBVA11 | +3,3 | 1,00 | 1,00 |
| HSLG11 | +3,1 | 1,00 | 1,00 |
| PMLL11 | +2,6 | 1,00 | 1,00 |
| JSRE11 | +2,4 | 1,00 | 1,00 |
| BTLG11 | +1,8 | 0,953 | 0,95 |
| ALZR11 | +1,8 | 0,953 | 0,95 |
| HGRE11 | +1,8 | 0,953 | 0,95 |
| XPML11 | +1,4 | 0,860 | 0,87 |
| HGLG11 | +1,3 | 0,837 | 1,00 (neutro) |
| HGBS11 | +0,1 | 0,557 | 0,54 |
| HGRU11 | −0,4 | 0,440 | 0,44 |
| KNRI11 | −1,3 | 0,30 | 0,30 |

- Em geral confere. XPML11 (0,86 × 0,87) e HGBS11 (0,56 × 0,54) podem vir de spreads internos não arredondados: registrar os spreads com mais casas para reproduzir. HGLG11 é exceção neutra declarada no 31 (recorrente incerto).
- Papel: HGCR11 1,00, KNSC11 0,81, AFHI11 0,30; KNCR11 ≈ 0,33 mas travado pela regra P/VP; CDII11/JURO11/IFRI11 neutros por falta de composição confirmada. Coerente com o 31.
- NTN-B líquida: (1 + 7,2%)(1 + 4%) − 1 = 11,488% nominal bruto; com 15% de IR ≈ 9,765% nominal líquido; deflacionado a 4% ≈ 5,54% real líquido. Os 5,55% do parecer são arredondamento.

## Parecer — item 3, perpetuidade (22_complemento_dono.md), recebido em 02/01/2027 de manhã
Conferiu por leitura da equação (sem executar) as funções FCFE e lucro residual do valuation_v2.js.
- **FCFE:** fluxo = LPA × (1 − g/ROE), descontado por (1 + Ke)^t; terminal = fluxo de N+1 ÷ (Ke − g), descontado por (1 + Ke)^N. Calendário e desconto corretos; exige Ke > g (garantido pelos limites).
- **Erro no lucro residual:** o terminal usa (ROE_T − Ke) × B_N ÷ (Ke − g) ÷ (1 + Ke)^N; o lucro residual de N+1 é (ROE_T − Ke) × B_N × (1 + g). **Falta (1 + g) no numerador**: o terminal fica ~3,85% abaixo com g = 4%. Divergência matemática.
- **Taxas fixas:** explícitas no código mas globais e pouco visíveis na saída: prêmio 4 p.p.; Ke 13,5–18%; ajustes setoriais; spreads de moat 10/5/2 p.p.; inflação 4%; g máximo 4%; horizonte 10 anos com transição a partir do ano 5. Não estão escondidas, mas precisam aparecer como premissas.
- **Real × nominal:** sem mistura direta (7,2% real + 4% IPCA = 11,488% nominal no Ke; o hurdle líquido aplica IR no nominal e depois deflaciona). Depende de gIni e g serem nominais: declarar essa base junto aos dados.
- Na versão conferida, a saída não trazia a memória anual pedida pelo dono.

**Nota do CEO:** erro do lucro residual enviado ao card 03 para correção antes da publicação; a memória anual já foi acrescentada pelo 03 no `val.v2.memoria` (30b).

## Parecer — seção 10 do 33_motor_v2.md, recebido em 02/01/2027 de manhã
Executou em memória o valuation_v2.js (gravações desligadas), validou a curva irr por fórmula e os cinco retratos da carteira por `git show`.
- **10.1:** reproduz 12/15 acima do justo (janela 10 anos) e 11/15 (7 anos) nos 6 cenários de prêmio 3/4/5 p.p.; abaixo da NTN-B líquida (9,7648% nominal) sempre WEGE3, ABEV3, EGIE3 e FLRY3. Sem divergência material.
- **Curva irr:** monotônica não crescente (prova algébrica); amostras BBDC3 0,89, ITSA4 0,59, CMIG4 0,41 batem com a tabela. Os 3 em revisão ficam no piso (não testam a função). Não repetiu a varredura 3.311 × 11 do Prumo.
- **10.2(a):** os 5 retratos existem (03/12, 10/12, 17/12, 21/12 e o commit de 28/12 com data-base 26/12 — defasagem a explicitar). Os retornos históricos até 30/12 **não foram conferidos** (exigiriam reconstruir a carteira de compras em cada retrato).
- **10.4:** valores de SAPR4/KLBN4/BBAS3 compatíveis com cotas inteiras × preço; a seleção e os pesos do motor **não foram reproduzidos** de forma independente.

## Conferência do motor de aporte v2 (41_antes_depois_aporte.md), recebida em 02/01/2027 de manhã
Sem executar o motor nem os testes do Prumo (caminho independente).
1. **Curva g:** x = ln(P/T) ÷ max(0,10; ln(J/T)); g = exp(−ln4·x) até x = 1; depois max(0,10; 0,25·exp(−ln4·(x−1))). Exemplo T = 10, J = 40: P = 10 → 1; 20 → 0,5; 40 → 0,25; 160 → piso 0,10. Confere e é monotônica não crescente.
2. **Em revisão:** com os campos reais, 11 das 12 ações com dado dão g = 0,10 e ITSA4 ≈ 0,668 (mediana 0,10). Multiplicadores g × confiança × revisão: SAPR4 0,035; KLBN4 0,03875; BBAS3 0,0325. A regra × 0,5 confere.
3. **R$ 5.000 normal:** ações R$ 1.679,61; FIIs R$ 1.070,09; Internacional R$ 1.358,21; RF R$ 758,56; BTC R$ 144,37 = R$ 5.010,84 (o motor investe aporte + caixa existente de R$ 10,84; explicar sempre). SAPR4 72,27 → 19,71; KNRI11 158,50 → 0; entram PMLL11 100,24 e JURO11 93,55. Não recalculou a alocação fina (exigiria portar o waterfill/última gota).
4. **Estrito R$ 50.000:** nenhuma das 15 ações abaixo do teto v2 → nenhuma ação elegível. Compras não acionárias R$ 33.517,93; sobra R$ 16.492,91 (fecha com os R$ 50.010,84). Travas conferem: FIIs no limite da banda de 27%, Internacional 20/12/68, Tesouro IPCA+ 2040 no teto de 10%, BTC na meta de 3%. A sobra é consequência das travas, não dinheiro perdido.
5. **Sem val.v2:** plano semanticamente idêntico ao v1 quando nenhum ativo tem val.v2 válido.

**Divergência de contrato:** "val.v2 inválido cai no comportamento anterior daquele ativo" só vale se TODOS forem inválidos (v2Auto é global). Num caso misto, o ativo inválido recebe g = mediana, confiança padrão 0,75 e qualidade pura — não o peso v1. Os testes de NaN não cobrem o caso misto. Sugere documentar o fallback global ou proteger por ativo.

**Nota do CEO:** hoje todos os 34 ativos têm val.v2 válido (conferido no carteira_dados.json), então o caso misto não ocorre no plano publicado; pedido ao Prumo corrigir o texto e acrescentar o teste do caso misto.

## Reconferência da versão gravada (val.v2.memoria), 02/01/2027 de manhã — pedida pelo 06
Amostra confere: PV dos 10 fluxos + PV do valor terminal = justo; VT = fluxo terminal ÷ (Ke − g), descontado 10 anos.
- BBDC3: fluxo terminal 3,1014; VT 25,24; VP VT 5,83 + VP fluxos 9,28 = justo 15,11; teto 12,09.
- PETR4: fluxo 4,0435; VT 29,98; 6,80 + 21,70 = 28,50; teto 19,95; faixa 12,48/28,50/37,84.
- WEGE3: fluxo 1,9139; VT 16,96; 4,09 + 7,31 = 11,40; teto 9,69.
- CMIG4: fluxo 1,5192; VT 12,21; 2,91 + 6,18 = 9,09; teto 7,27.

Convenção coerente: lucro = ROE × PL do fim; reinvestimento = PL fim − PL início; FCFE = lucro − reinvestimento; Ke nominal. No terminal, lucro(N+1) = ROE × B_N × (1 + g) e Ke remunera B_N, logo RI(N+1) = B_N × (ROE(1 + g) − Ke), como o 03 corrigiu; paridade com o FCFE conceitualmente correta. **O erro do item 3 fica resolvido.** (O Esquadro datou a mensagem 04/02/2027 por engano; recebida em 02/01/2027.)
