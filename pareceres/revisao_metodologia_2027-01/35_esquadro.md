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
