# Conferência independente do parecer do Prumo

Data: 02/01/2027  
Escopo: curva do fator de preço `g`, uso da Nota Final, reconstrução da qualidade sem preço, simulações e reprodução do motor atual pelo protótipo. Leitura dos arquivos e scripts temporários fora do repositório; nenhuma alteração em código ou dados.

## Resultado executivo

- **`nfOf` não participa dos pesos atuais.** No `motor_aporte.js`, `nfOf` é declarada, mas não há chamada. O peso de ações e FIIs usa `qOf(a)^3 × fRisco(a) × opMult(a)`; o comentário “pesos por Nota Final” em `pesosNivel` está errado/desatualizado.
- **A proposta de qualidade pura remove os critérios de preço descritos.** Para ações, exclui os critérios Cerrado 16 e 17 e calcula a parcela Buffett sem o pilar `precoValor`; para FIIs, exclui o critério Cerrado de P/VP. A implementação da cópia do Prumo corresponde a essa definição.
- **`g` acerta os pontos de referência, mas não é monotônico em toda a faixa.** Fica em 1 até o teto e vale 0,25 exatamente no justo. O `gRaw` tem piso 0,05, porém a confiança `conf` faz o `g` final subir depois de aproximadamente 2× o justo e retornar a 1 em 4× o justo. Isso é consequência explícita da fórmula de confiança, mas contradiz a descrição de que o fator “continua caindo” e tende ao piso.
- **A queda de compras acima do justo se confirma aproximadamente em R$ 50 mil, mas a cifra de R$ 10 mil e os HHI publicados não reproduzem exatamente com os arquivos atuais.** A direção do efeito e a elevação de concentração se mantêm.
- **O protótipo reproduz o plano atual ao centavo quando as opções `prumo` ficam desligadas.** Confirmei usando uma cópia temporária do `motor_aporte.js` atual como `motor_base.js`; `run.js` informou `identico sem flags: true` comparando ativo, unidade e valor arredondado a centavos.
- **ITSA4: o código do valuation usa a margem dinâmica; o erro está no rótulo do critério.** A condição usa limite de R$ 13,17 (15% de margem), não R$ 12,39 (20%). Com preço R$ 12,90, o critério 17 deve ser verdadeiro segundo o código atual.

## 1. Fator `g`

A cópia `saida/revisao_2027-01_prumo/motor_prumo.js` implementa, para ações acima do teto, `x = ln(P/T) / max(0,10; ln(J/T))`, `gRaw = max(0,05; exp(−ln4 × x))`, `conf = clamp((4 − P/J)/2; 0; 1)` e `g = 1 − conf × (1 − gRaw)`. `P` é o preço, `T` o teto e `J` o justo.

| Posição | g final | Conferência |
|---|---:|---|
| P ≤ T | 1,00 | A ramificação retorna 1 antes de calcular `x`. |
| P = J | 0,25 | `x=1`, `gRaw=0,25`, `conf=1`. |
| P=2J, exemplo T=100/J=150 | 0,05 | `gRaw` já bate o piso e `conf=1`. |
| P=3J, mesmo exemplo | 0,525 | `conf=0,5`; o g final sobe apesar de `gRaw=0,05`. |
| P=4J, mesmo exemplo | 1,00 | `conf=0`; preço fica neutro. |

Assim, a curva é contínua e os pontos teto/justo estão certos, mas **não é uma curva final monotônica**. O recuo da penalidade acima de 2× justo pode fazer uma ação muito mais cara receber peso maior que outra menos cara. Se essa neutralização é intencional por suspeita de DCF, o parecer precisa descrevê-la como retorno à neutralidade por baixa confiança, e não como queda contínua até o piso. Se o objetivo for penalizar todo preço acima do justo, a fórmula precisa mudar; isso é decisão metodológica, não correção aritmética.

Nos FIIs, a proposta não aplica o teto Gordon: usa P/VP, retorna 1 até P/VP 1,00 e reduz acima disso com piso em `gRaw`. É compatível com o despacho de 02/01 para simular FIIs somente por P/VP. A nota do Prumo de que o Gordon atual é uma âncora inadequada permanece uma hipótese de metodologia para a mesa 04, não algo demonstrado pela simulação do motor.

## 2. Nota Final e qualidade pura

A busca no motor atual encontrou a declaração `const nfOf = ...`, mas nenhuma chamada `nfOf(...)`. Os pesos de ações e FIIs em `pesosNivel` são calculados com `qOf(a) ** 3`, risco e oportunidade. Portanto, a afirmação de que a Nota Final não entra nos pesos está **confirmada**; o comentário da função está obsoleto.

A qualidade pura na cópia do Prumo usa:

- **Ações:** média entre a média dos cinco pilares Buffett `competencia`, `moat`, `roe_roic`, `ownerEarnings` e `gestao`, e a nota Cerrado recalculada com os critérios restantes de 1 a 15. Os critérios 16 (P/L e P/VP) e 17 (preço em relação ao DCF) saem do denominador e do numerador.
- **FIIs:** nota proporcional aos critérios restantes após remover o critério P/VP ≤ 1,00. A nota continua na escala 0–13.

A conferência do texto dos critérios e das expressões de filtragem da cópia confirma que os itens removidos são os pretendidos. Isso evita levar esses sinais de preço para a qualidade; não remove o efeito de `opMult` quando a regra de oportunidade se aplica.

## 3. Simulações refeitas com os arquivos atuais

Reexecutei o motor atual e a cópia do Prumo em diretório temporário, com `carteira_dados.json`, `oportunidade.json`, modo normal e opções `preco:true, qPura:true, expo:3`. “Acima do justo” significa compras em ações com DCF válido e preço acima de `justo`, como definido no parecer. Valores abaixo são soma das compras dessas ações, não o total da classe.

| Aporte | Atual acima do justo | Proposta acima do justo | Queda refeita | Queda publicada |
|---:|---:|---:|---:|---:|
| R$ 50.000 | R$ 10.161,16 | R$ 7.258,46 | 28,57% | R$ 10.088 → R$ 7.212 (28,5%) |
| R$ 10.000 | R$ 1.845,57 | R$ 1.075,73 | 41,71% | R$ 1.805 → R$ 1.091 (39,6%) |

A conclusão de queda material é confirmada. Os valores absolutos do parecer não foram reproduzidos exatamente. A diferença é pequena em R$ 50 mil e mais perceptível no cenário de R$ 10 mil; deve ser reconciliada com o retrato de `carteira_dados.json`/`oportunidade.json` usado à época ou com a definição/classificação exata do bucket. Não afirmo que as cifras publicadas sejam as cifras da execução atual.

### HHI

Recalculei HHI como soma dos quadrados das participações percentuais, na escala ×10.000. Para HHI das compras, a participação é cada compra dividida pelo total comprado. Com os arquivos atuais:

| Aporte | HHI compras atual | HHI compras g + qualidade pura, expo 3 | HHI patrimônio atual* | HHI patrimônio proposta* |
|---:|---:|---:|---:|---:|
| R$ 50.000 | 666,65 | 678,47 | 607,26 | 617,57 |
| R$ 10.000 | 769,37 | 821,59 | 568,51 | 588,26 |

\* Patrimônio pós-aporte, participações por ativo, excluindo caixa e incluindo todas as classes investidas.

A maior concentração de compras e do patrimônio pós-aporte se confirma para expoente 3. O parecer registra para R$ 10 mil HHI de compras 742 → 795 e, para expoente 2, 776. Esses valores não batem com minha reexecução atual (769 → 822; expoente 2: 807). A comparação qualitativa continua: com expoente 2 o HHI cai em relação ao expoente 3, mas a mudança é modesta. Com os arquivos atuais, HHI compras no cenário de R$ 10 mil cai de 821,59 para 807,40 ao trocar expoente 3 por 2 (−1,7%). Os números exatos publicados devem ser mantidos identificados como pertencentes a outro retrato/cálculo até reconciliação.

## 4. Reprodução do motor pelo protótipo

Copiei temporariamente o `motor_aporte.js` atual para a pasta temporária como `motor_base.js` e rodei o `run.js` do protótipo, que compara o plano atual com o protótipo sem flags. Resultado: `identico sem flags: true`; total comprado R$ 50.009,06 nos dois; 38 linhas. A comparação do script é por id do ativo, unidades e valor arredondado a centavos. Isso confirma a reprodução do **plano de compras** ao centavo sob a configuração desligada, não identidade de todo campo auxiliar do objeto de resultado.

## 5. ITSA4 — critério 17

O rótulo fixo em `valuation.ps1` diz `Preco <= DCF x 0,80`, mas o código não testa literalmente 80%. Ele calcula `$ms = Marg $a`, define `$maxC = Rnd($d.justo, 2) × (1 − $ms)` e depois `$c17 = ($preco -le $maxC)`.

Para ITSA4, `notaBuffett=8` e `moatClasse=Forte`, perfil não cíclico, então `Marg` retorna 15% (a regra de 10% exige nota Buffett ≥ 8,5). Com DCF exibido de R$ 15,49, o limite é R$ 15,49 × 0,85 = R$ 13,1665, arredondado a R$ 13,17. O preço de R$ 12,90 está abaixo desse limite. Já R$ 12,39 é o resultado de aplicar 20% de margem, que não é a margem dinâmica deste ativo.

**Veredito: é rótulo desatualizado/impreciso, não bug da condição do `valuation.ps1`.** O critério deve exibir a margem aplicada (neste caso, preço ≤ DCF × 0,85, limite R$ 13,17) ou ter nome genérico que não prometa 0,80. O resultado 17/17 está coerente com a regra dinâmica do código e com os valores atuais.

## Limitações e recomendação de leitura

A comparação das simulações usa o retrato atual dos arquivos lidos nesta conferência. Os valores de 10 mil/HHI publicados não coincidem exatamente, logo não devem ser tratados como reproduzidos até se identificar o retrato ou cálculo original. A simulação não valida a qualidade econômica dos DCFs, nem decide se confiança deve neutralizar a penalidade a preços extremamente acima do justo. O ponto ITSA4 foi verificado pela lógica e pelos números gravados; não rodei `valuation.ps1`, pois ele grava `carteira_dados.json`.

## FIM DO PARECER
