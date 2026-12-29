# 06 — Advogado do Diabo: revisao do parecer do Cupom (Renda Fixa)
Data: 29/12/2026 · contraponto construtivo (nao bloqueia) · base: `pareceres/renda_fixa/cupom.md`, `ORDEM.md`, `01_POLICY.md` secao 3.
Nada aqui muda meta (15%), banda (10-20%) nem regra de venda. Contas conferidas por mim de forma independente (python, calendario: 2032 = 5,63 anos, 2040 = 13,63, 2050 = 23,63; taxas do print do BTG 7,39 / 7,32 / 7,23).

## VEREDITO: APLICAR COM AJUSTES
- **Parte A (hoje) pode ser executada como esta:** 0,13 titulo do IPCA+ 2040 = R$ 239,90 (0,13 x 1.845,39 confere; minimo de 1% = ~R$ 18,45; sobra R$ 7,19). Esta na faixa "premio alto" (>= 7%) da politica e diversifica o vencimento, como o dono pediu. O unico cuidado e usar o PU da tela de compra.
- **Parte B (regra) so entra no motor depois dos 6 ajustes abaixo.** Sem eles ha erro de conta e conflito com a politica.

## Ajustes obrigatorios
1. **Duracao do bloco nao fecha com a propria tabela (erro de conta).** Duracao modificada ponderada (2032 = 5,24 · 2040 = 12,70 · 2050 = 22,03):
   | Divisao | Cupom diz | Conta correta | Teto da tabela |
   |---|---|---|---|
   | 20/40/40 (>= 8%) | — | **14,9** | 14 |
   | **40/40/20 (hoje, neutro)** | 10,7 | **11,6** | 11 |
   | 45/37/18 (hoje com macro −1) | ~10,1 | **11,0** | 11 |
   | 50/35/15 | — | 10,4 | 9,5 |
   | 60/30/10 | — | 9,2 | 8 |
   Ou seja, **todas as divisoes-alvo estouram o proprio limite** (o neutro de hoje fica 0,6 acima). Corrigir: ou subir os tetos para 15 / 12 / 10,5 / 9,5, ou reduzir o peso dos longos. O motor nao pode receber um teto que a propria tabela viola.
2. **Aviso de marcacao: a definicao escrita dispara em todo lote com 1 ano.** "Ganho liquido >= 8% do valor aplicado e > 360 dias" mede o ganho TOTAL, que inclui IPCA + juro real acumulados (~12-13% ao ano). Qualquer lote de 1 ano passaria de 8% **sem nenhuma marcacao** = ruido garantido. Prova: o 2032 do dono "ganhou ~3% a mercado" em 88 dias, mas ~3,0% e so carrego e a marcacao (7,60 → 7,39) vale ~1,1%. O proxy em pontos-base do proprio Cupom e o correto; o json (`avisoMarcacao`) tem que usar **marcacao isolada**: PU de mercado ÷ PU na curva da taxa de compra − 1, depois de IR e spread. Outros ajustes do aviso:
   - Os limiares de taxa nao entregam 8% liquido: 2032 com −150 pb = ~8,1% bruto → ~6,1% liquido (IR 17,5% e spread 0,6%). **Precisa de ~−200 pb no 2032** (8,4% liquido); 2040/2050 com −100 pb ja passam (~9,6% e ~19% liquido). Trocar 150 por 200 pb.
   - O corte de 360 dias e arbitrario; o IR so cai para 15% em **720 dias**. Usar: aviso a partir de 180 dias (acima de 180 o IR sai de 22,5%), e o texto mostra o IR em R$ nas faixas de 17,5% e 15%.
   - O aviso deve dizer que **vender realiza o IR sobre o ganho inteiro (inclusive inflacao) e perde o diferimento**; reaplicar em outro IPCA+ a 7,3% troca a taxa travada de 7,60% por menos. O texto atual so exige >= 6,5% na reaplicacao; para quem esta em 7,60% isso e baixo demais. Sugestao: exigir taxa nova >= taxa vendida − 0,25 ponto, ou deixar so o aviso informativo.
   - Utilidade: com ~R$ 1.000-5.000 em RF, o aviso e raro e vale (e o unico alerta de oportunidade que o dono nao teria sozinho). Mantem, desde que corrigido; limite de 1 aviso por titulo a cada 90 dias para nao virar ruido.
3. **Conflito com a politica (secao 3).** Para o motor ficar com uma lei so, o CEO precisa decidir e registrar:
   - Politica: >= 8% = "100% do aporte no IPCA+ mais longo ofertado (hoje 2050)"; >= 7% = 100% em IPCA+ longo. O Cupom: >= 8% = 20/40/40 (2032 ainda com 20%). A divisao nao e a da politica. Alinhar (sugestao: >= 8% com 2050 como maior fatia, ex. 10/30/60) **ou** registrar a excecao como decisao do dono.
   - Politica: "preferir o vertice de maior taxa; empate → o mais longo". Pela taxa pura o 2032 (7,39) ganha. O Cupom usa a "regra de 15 pb" para empate e, por ela, 2040 (−7 pb) e 2050 (−16 pb) comeriam so o mais longo do empate = **o 2050 seria o escolhido no empate 2040 x 2050 (−9 pb)**, nao o 2040. A escolha do 2040 vem do deficit da divisao-alvo, nao da escada. Escrever uma regra unica: "diversificacao por deficit da divisao-alvo substitui a escada de maior taxa enquanto a tabela da secao 1 estiver em vigor" e levar isso para o `01_POLICY.md` (pedido do dono de 29/12, que e a base legal).
   - Faixa 5,5–6,49%: politica manda dividir IPCA+ e Tesouro Selic; a tabela mostra 60/30/10 = 100% IPCA+ com "resto em Selic". Dizer o percentual de Selic (ex.: 20-30% do aporte de RF).
   - Histerese: as faixas cortam em 8,0 / 7,0 / 6,5 / 5,5 pela taxa do 2040. Taxa oscilando em 7,00 muda a divisao-alvo em 10 pontos de um dia para o outro (em outubro o 2035 andou 116 pb em tres semanas). Exigir 10 pb de folga para voltar de faixa.
4. **Tabela por cenario (secao 5) contradiz a politica em pontos e tem buraco.**
   - **Buraco:** "Selic media" (8–11%) esta definida mas nao tem linha. E justamente o cenario do Focus para 2027–2028 (12,75% → 11,00%). Acrescentar "G. Selic media e caindo" (IPCA+ principal; pre ate 5 anos so com abertura; pos a reserva) e "H. media e parada".
   - **Cenario C (Selic subindo): "IPCA+ so se >= 7,5%"** reverte a politica (>= 7% = premio alto, >= 6,5% = travar, "nao concentrar em pos-fixado enquanto IPCA+ > 6,5%"). Em C com IPCA+ a 7,0–7,49% a tabela manda ir para pos; a politica manda IPCA+. Voltar para 6,5–7,0% em fatias menores, ou o dono aprovar a mudanca.
   - **Cenarios B, C e D falam em "CDB banco medio ate o limite do FGC", "banco medio >= 120%" e "140–150% do CDI".** A regra da casa e "RF so Tesouro/AAA com FGC". CDB de banco medio nao e AAA; 140–150% do CDI vem de emissor menor (o proprio Cupom avisa na secao 6). Precisa de decisao explicita do dono: ou entra "CDB com FGC, limite por emissor, ate X% da RF" ou sai das linhas B/C/D. O 150% do CDI em Selic baixa foi pedido do dono: registrar como excecao dele, com teto por emissor.
   - **Pos-fixado na politica tem teto**: reserva tatica ~5% do patrimonio. O cenario C ("pos vira caixa de guerra") nao diz o limite; copiar o limite da politica.
   - Mistura de eixos: D junta "Selic baixa e caindo" com "juro real < 5,5%" (sao coisas diferentes: Selic baixa com IPCA+ a 7% e janela de compra). Separar.
5. **Macro ±10 pontos: honesto na forma, fraco na utilidade.**
   - **Fonte:** todas oficiais (Focus/BCB Olinda, ata do Copom, IBGE, base do Tesouro). OK. O Cupom disse que os pesos sao julgamento dele e que previsao de juro erra: transparente. Aprovo.
   - **Falhas:** (a) o prometido era "probabilidade de juros subir/cair"; o texto nao da probabilidade nenhuma (so 3 sinais). Chamar de "ajuste por sinais" ou trazer a probabilidade implicita da curva (DI da B3 / curva prefixada do Tesouro, fonte oficial). (b) Focus e ata ja estao **no preco da curva**; ajustar peso por consenso nao e vantagem informacional, e o risco dominante (fiscal/dolar/leilao cancelado, o que moveu 116 pb em outubro) **nao entra na pontuacao**: so aparece em "o que me faria mudar de ideia". Incluir um 4o sinal fiscal/dolar (ex.: dolar > R$ 6 ou taxa do 2040 subindo > 50 pb em 20 dias = −1) ou admitir que fica fora. (c) "Subindo" no sinal b ficou definido por 5,32 → 5,38 (+6 pb em duas semanas) = ruido. Exigir variacao de **>= 10 pb em 4 semanas**. (d) Os sinais "a" e "c" sao correlacionados (Copom altista e mediana de Selic caindo); o saldo pode contar duas vezes a mesma informacao. (e) Escala: 5 pontos sobre uma RF de ~R$ 1.000–5.000 e R$ 50–250, abaixo do lote minimo de R$ 18 por fracao e do ruido do preco. Pratico: o macro so deve rodar **no Comitê mensal**, nunca no diario, para nao gerar troca de alvo toda semana.
   - Para o horizonte de 20+ anos o macro e secundario; manter ±10 e aceitavel, mas **nao e motivo para mudar a decisao de hoje** (o proprio Cupom reconhece).
6. **Break-even IPCA+ x CDI com premissas erradas (conclusao certa, conta torta).** O Cupom usa "(1,0739×(1+i)−1)×0,85 − 0,2". Tesouro IPCA+ e CDB/Tesouro Selic pagam o mesmo IR regressivo sobre o ganho nominal, entao o IR se cancela; o ponto de empate e puramente nominal: (1+CDI)/1,0739 − 1 = **5,83% de IPCA medio** (nao ~6,0%) para CDI de 13,65% constante. O "−0,2" (custodia B3) **nao se aplica nesta carteira**: a B3 cobra 0,20% a.a. so sobre o saldo de Tesouro Direto acima de R$ 10 mil (isenta ate la; conferir o valor atual na tabela da B3 antes de gravar). Mais importante: o CDI de hoje nao dura 20 anos; com CDI medio de 11–12% o empate cai para IPCA de **3,4–4,3%**, o que reforca a conclusao do Cupom. Reescrever com esse calculo e a faixa, e dizer que e conta de ordem de grandeza.

## Pontos que conferi e estao certos
- Sensibilidade ±1 ponto de juro: 2032 −5,1% / +5,4%; 2040 −11,9% / +13,6%; 2050 −19,7% / +24,8%; ±0,5: −2,6 / −6,1 / −10,4 (bate com a conta da outra sessao e com a minha; titulos Principal = duracao do prazo ÷ (1+taxa)). O custo de sair (12 pb x duracao = 0,6 / 1,5 / 2,6%) tambem confere.
- Dif. de taxa 7 pb (2040) e 16 pb (2050) contra o 2032 pelos prints do BTG: confere; curva 2050 x 2040 = −9 pb (print) e −5 pb (base).
- Focus Selic fim 2027 = 12,75 contra 13,75 = −100 pb → sinal a = +1 coerente; ata 283 altista → c = −1 coerente.
- Recomendacoes de ativo (COMPRAR 2040, AGUARDAR 2050, MANTER 2032, AGUARDAR pre e CDB) coerentes com a politica; "nunca recomendar venda por marcacao negativa" esta alinhado a politica (queda de preco sozinha nunca e motivo de venda).

## Respostas diretas as 5 perguntas
1. **40/40/20 e tabela por faixa para 20+ anos e ~R$ 250/mes?** Razoavel como diversificacao e simples de operar (um titulo por mes, maior deficit). Mas para horizonte de 20+ anos e taxa >= 7% (janela rara), 40% em titulo de 5,6 anos gera risco de reinvestimento e **fica abaixo da propria politica** (>= 7% = longo; >= 8% = 100% no mais longo). Nao e erro; e uma escolha conservadora que precisa estar escrita como decisao. A duracao do bloco nao fecha (ajuste 1).
2. **Macro ±10 e honesto e so com fonte oficial?** Fonte sim; honestidade sim (ele diz que e julgamento). Utilidade limitada, falta sinal fiscal e a "probabilidade" prometida nao aparece (ajuste 5).
3. **Aviso de marcacao e util?** Util e raro, **mas como esta escrito dispara em todo lote com 1 ano** (carrego conta como ganho) e o limiar de 150 pb do 2032 nao entrega 8% liquido (ajuste 2).
4. **Duracao, sensibilidade e empate IPCA+ x CDI?** Sensibilidade certa; duracao do bloco errada (11,6 e nao 10,7); empate 5,83% e nao ~6,0% e sem custodia (ajuste 6).
5. **Tabela de cenarios casa com `01_POLICY.md` secao 3?** Nao totalmente: cenario C (7,5%), CDB de banco medio (B/C/D), falta "Selic media", faixas 5,5–6,49 e >= 8% (ajuste 3 e 4).

## Para o CEO
- Pode gravar hoje o aporte da Parte A (2040) e o cadastro do IPCA+ 2050 (R$ 936,93 base de 28/12; id `TD-IPCA2050`, saldo 0, `pesoRF` 0).
- Antes de ligar `divisaoAlvoEstoque`/`macro`/`avisoMarcacao` no motor: devolver ao Cupom com os ajustes 1, 2, 3, 4, 5 e 6; o robo de aviso nao deve rodar ate o ajuste 2.
- Decisoes do dono a registrar: (i) excecao a escada "maior taxa" em favor da divisao-alvo; (ii) CDB de banco medio com FGC (sim/nao e teto por emissor); (iii) cenario C: 6,5% ou 7,5%.

```json
{
  "especialista": "06 Advogado do Diabo",
  "data": "2026-12-29",
  "alvo": "pareceres/renda_fixa/cupom.md",
  "veredito": "APLICAR COM AJUSTES",
  "aplicarHoje": ["Parte A: TD-IPCA2040 0,13 titulo ~R$ 239,90", "cadastro TD-IPCA2050 saldo 0"],
  "bloquearAteAjuste": ["divisaoAlvoEstoque", "duracaoMaxBloco", "macro", "avisoMarcacao"],
  "ajustes": [
    {"n": 1, "tema": "duracao do bloco", "correcao": "40/40/20 = 11,6 (nao 10,7); 45/37/18 = 11,0; tetos 14/11/9,5/8 violados por todas as divisoes"},
    {"n": 2, "tema": "aviso de marcacao", "correcao": "medir marcacao isolada (PU mercado / PU curva), 2032 a -200 pb, corte em 180/720 dias, IR em R$, 1 aviso por 90 dias"},
    {"n": 3, "tema": "politica secao 3", "correcao": "alinhar >= 8% e escada de maior taxa; faixa 5,5-6,49 com % Selic; histerese 10 pb"},
    {"n": 4, "tema": "tabela de cenarios", "correcao": "linha Selic media; cenario C volta a 6,5-7,0%; CDB banco medio so por decisao do dono; limite do pos 5%"},
    {"n": 5, "tema": "macro", "correcao": "sinal fiscal/dolar, subindo = >= 10 pb em 4 semanas, rodar so no mensal, trazer probabilidade ou renomear"},
    {"n": 6, "tema": "empate IPCA+ x CDI", "correcao": "5,83% sem custodia (isenta ate R$ 10 mil, conferir); com CDI medio 11-12% empate em 3,4-4,3%"}
  ],
  "consenso": [
    {"ticker": "TD-IPCA2040", "tetoExposicaoPct": 10, "risco": "baixo", "racional": "Comprar hoje; diversifica vencimento na faixa de premio alto."},
    {"ticker": "TD-IPCA2050", "tetoExposicaoPct": 10, "risco": "medio", "racional": "Cadastrar com saldo 0; aguardar a vez seguinte."},
    {"ticker": "TD-IPCA2032", "tetoExposicaoPct": 10, "risco": "baixo", "racional": "Manter; ancora travada em 7,60%."}
  ]
}
```
## FIM DO PARECER
