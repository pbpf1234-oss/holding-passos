# Advogado do Diabo (06): motor de aporte por oportunidade, Fase 4, segunda conferência (29/12/2026)

Só apontei; não mudei código, premissas, nota, teto, consenso nem plano, e não fiz commit.

**O que fiz:** li `ORDEM.md` (Fases 3 e 4), `simulacao.md` refeita, `oportunidade_ajustes.json` e o trecho de `motor_aporte.js` que calcula a oportunidade (linhas 80 a 112); conferi `cobertura`, `pvp`, `risco` e `tetoExposicaoPct` dos FIIs em `carteira_dados.json`; rodei `node --test testes/motor_oportunidade.test.js` (**26 testes, 26 passam**). **Não rodei de novo** `simulacao_oportunidade.js` (ele reescreve `simulacao.md`) e **não li o motor inteiro**: os números de compra vêm da simulação gravada. "Conta minha" = aritmética minha sobre número oficial já gravado.

## Os cinco itens de "corrigir antes de publicar" (`advogado.md`)
| # | Item | Situação | Conferência |
|---|---|---|---|
| 1 | EGIE3, falso sinal | **Resolvido** | Recorrente oficial gravado: 9M26 R$ 2.199 mi contra R$ 2.118,4 mi = +3,8%; por ação, com o fator de 1,0668 da emissão, -2,7%; último trimestre -2,1%. A conta bate (2.199 ÷ 2.118,4 = 1,038; ÷ 1,0668 = 0,973). Sem sinal, sem compra de oportunidade. O 3T25 (~R$ 731 mi) sai do -2,1% oficial, não de tabela: está dito na fonte. |
| 2 | PSSA3 e BBDC3 pelo recorrente | **Resolvido** | PSSA3: R$ 2.560 mi contra R$ 2.544,3 mi = +0,6%; último trimestre -14,3%; sem sinal. BBDC3: R$ 20.970 mi contra R$ 18.136 mi = +15,6% (9M); força do jacaré 0,53 × 0,5 (crédito) = 0,27; com o desconto de 10,6% (0,35) dá 0,35 + 25% × 0,27 = **0,42**, como a simulação diz. Cada ajuste tem fonte e página. Ressalva: três números de 2025 do PSSA3 são "conta do especialista", declarados. |
| 3 | FII só pelo P/VP | **Resolvido pela metade** (ver furo 1 abaixo) | RBVA11 (cobertura 73%), HGBS11 (72%) e HGLG11 (89%) saíram; P/VP < 0,75 limita a 0,50; risco alto limita a 0,30 (HSLG11). Mas o campo `cobertura` do `carteira_dados.json` é o resultado total contra o rendimento pago, não o recorrente, e três fundos passam por ele. |
| 4 | Rótulo honesto | **Resolvido** | Teste passa; a auditoria lista "com oportunidade mas sem aumento": nenhuma (R$ 50.000) e HGRE11, PMLL11, XPML11 (R$ 5.000), todos agora com "completar a meta". |
| 5 | Gradual | **Resolvido, com limite** | BBDC3 sobe só 2/3 do espaço até o teto (R$ 1.254,72 = 2/3 de R$ 1.884 de espaço, conta minha). EGIE3 e PSSA3 não recebem mais. O passo ainda leva BBDC3 de R$ 65 para R$ 1.255 num aporte (19×), mas fica a 67% do teto de 3,5%. Aceitável. |

## Furos novos ou que sobraram
1. **`cobertura` não é recorrente para HGRE11, JSRE11 e HSLG11.** Valores gravados: HGRE11 **100%**, JSRE11 **106%**, HSLG11 **114%**. Pelos pareceres que já li: HGRE11 gera R$ 0,76 a 0,81 recorrente contra R$ 0,85 pago (~89% a 95%); JSRE11 tem resultado de fev/26 inflado pela multa da NCR e não informa recorrente; HSLG11 vai de R$ 0,74 para ~R$ 0,65 quando a Casas Bahia devolver São José dos Pinhais em 31/01/2027 (114% vira ~100%, conta minha). Pela regra do próprio motor ("cobertura pelo resultado recorrente ≥ 90%"), HGRE11 ficaria no limite e JSRE11 sem dado. Valor em jogo no aporte de R$ 50.000: **R$ 332,67 + R$ 296,35 + R$ 159,98 ≈ R$ 789** a mais que o plano sem oportunidade (1,6% do aporte), todos dentro do teto do consenso (1,8%, 1,8% e 0,57%). Não bloqueia; vale gravar a cobertura recorrente nesses três em `oportunidade_ajustes.json`, como já foi feito para as ações.
2. **Degrau em 90%.** HGLG11 (cobertura 89%) fica totalmente fora e PMLL11 (90%) entra com força × 0,5. Uma diferença de 1 ponto liga e desliga o sinal. Suavizar a faixa (por exemplo, força proporcional entre 85% e 95%) evita decisão por arredondamento.
3. **ETFs no aporte de R$ 5.000 saem da divisão fixa em até 2,0 pontos.** Fica GPUS11 18,89%, GOLD11 11,09% e MUND11 70,03% (alvos 20, 12 e 68). É consequência da cota inteira com a classe recebendo menos (R$ 1.337,03 contra R$ 1.358,21 antes: o GOLD11 perde uma cota de R$ 21,18). O "✅" da auditoria compara com o maior ETF do grupo (R$ 126,25, ou 9,4% da classe) e passa quase sempre: o teste é frouxo. Não é violação (o dono fixou os pesos para aportes novos, e cota inteira não fecha), mas o dono deveria saber, e o critério pede dizer o desvio em pontos percentuais.
4. **Rótulo "não compra mais" (KNRI11 a R$ 0,00 no aporte de R$ 5.000, R$ 157,96 antes).** O preço da cota é R$ 157,96: é a cota inteira que não coube, não uma decisão sobre o fundo. Com R$ 50.000 o mesmo KNRI11 recebe R$ 631,84. O texto "não compra mais" sugere rebaixamento; melhor "não coube a cota inteira".
5. **Origem do dinheiro da oportunidade:** a frase para o dono está correta e mais modesta que antes: Renda Fixa 15,00% → 14,57% (-R$ 240,71) e Bitcoin 3,00% → 2,91% (R$ 50.000); no aporte de R$ 5.000, Renda Fixa 14,98% e Internacional 24,87%. Renda Fixa, Bitcoin e Internacional continuam sem sinal próprio; o dono já deve ter ciência (nota anterior).
6. **Cenário do piso.** Agora existe (Renda Fixa multiplicada por 0,4, hipotético): a classe recebe R$ 310,09 e o motivo diz "piso da banda (10%)". O teste do piso passa. O cenário é só ilustrativo e nada é gravado, como o próprio texto avisa.

## O que continua firme (pode ir assim)
- Quarentena e Nível 0 sem compra; KNCR11 (Nível 0) fora do plano.
- Tetos por ativo e por setor: maior ativo 6,91% (ITSA4, teto 7%), maior setor 9,98% (limite 15%); nenhum excesso novo por compra. Banda máxima respeitada; Papel dentro dos FIIs 27,68% (R$ 50.000) e 18,76% (R$ 5.000), abaixo de 40%. Sobra zero nos quatro cenários.
- Falsos sinais barrados: BBAS3, SAPR4, KLBN4, VALE3, CMIG4; EGIE3 e PSSA3 agora também.
- Cotação ajustada por proventos exigida; último trimestre não pode ser negativo; por ação com diluição.
- Os tetos de exposição pós-aporte continuam abaixo do consenso para as compras por oportunidade (BBDC3 ~2,4% contra 3,5%; HGRE11 e JSRE11 ~1,8% contra 3%).
- 26 testes passam, incluindo rótulo, gradual, piso e auditoria dos níveis, do Papel e dos ETFs.

## Veredito
As correções pedidas foram feitas e nenhuma abriu risco de violar teto, banda, Papel, Nível 0 ou divisão dos ETFs. Os furos que sobraram são de calibragem e de texto, e pesam pouco em reais (R$ 789 em R$ 50.000 no pior caso, dentro dos tetos). Sugiro publicar e tratar os itens 1 a 4 da seção "Furos novos" na próxima rodada, sem esperar.

**PODE PUBLICAR**
