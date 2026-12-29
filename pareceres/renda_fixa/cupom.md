# Cupom (Tesouro e Renda Fixa) — diversificar vencimentos, regra anticiclica e macro
Data: 29/12/2026 · pedido do dono (ORDEM.md + Complemento de 13h25) · nenhuma ordem de compra ou venda: quem decide e o dono.

## Fontes e o que confere
- **Base oficial do Tesouro** (Tesouro Transparente, `PrecoTaxaTesouroDireto.csv`, baixada 29/12/2026): ultima data-base **28/12/2026**, taxa de compra da manha: IPCA+ 2032 **7,36%** (PU 3.228,98), 2040 **7,26%** (PU 1.858,47), 2050 **7,21%** (PU 936,93). Em 23/12: 7,39 / 7,22 / 7,16.
- **Pagina oficial do Tesouro Direto** (`/produtos/titulos/ipca-mais`, lida 29/12/2026): ofertados **2032, 2040 e 2050**; 2032 = IPCA + **7,39%**, investimento minimo **R$ 32,25** (1% do titulo). A pagina so detalhou o 2032 na leitura automatica.
- **Prints do BTG do dono (29/12, 13h19):** 2032 7,39% (PU 3.225,59) · 2040 7,32% (PU 1.845,39) · 2050 7,23% (PU 933,31). Bate com a pagina oficial no 2032; 2040 e 2050 so pelo print (a taxa muda no dia; usar o PU da tela de compra).
- Focus (BCB Olinda, consulta 29/12/2026, mediana, ultimo dado 24/12): Selic fim de 2027 **12,75%** (era 13,00% ate 17/12), 2028 11,00%; IPCA 2027 **5,38%** (5,32% em 15/12: subindo). Ata do Copom 283 (09/12/2026): Selic 13,75%, "assimetria altista", restricao "por mais tempo". IPCA 12m (IBGE) 4,82% em nov; IPCA-15 dez 5,08% em 12 meses. CDI 13,65% (BCB SGS 4389, 23/12). Detalhes e links em `conhecimento/renda-fixa.md`.
- **Nao confirmado:** minimo de compra do 2040 e do 2050 na pagina oficial (se e 1% = ~R$ 18,45 e ~R$ 9,33, ou piso de R$ 30; politica da casa diz "~R$ 30"); incremento de fracao (0,01 titulo?) — conferir na tela de compra; oferta de CDB/LCI/LCA do BTG (ver item 7).

## PARTE A — aporte de hoje: R$ 247,09 no Tesouro
**Tudo no Tesouro IPCA+ 2040: 0,13 titulo = R$ 239,90** (PU 1.845,39 do print; sobra R$ 7,19 que fica de caixa). Se o PU da tela for outro, a conta e valor ÷ PU, arredondando para baixo.
1. Hoje 100% da RF esta no 2032 (R$ 735,34 a mercado de 23/12). O 2040 paga so **7 pb a menos** (7,32 x 7,39): pela escada da politica ("empate tecnico → o mais longo"), alongar custa quase nada e diversifica vencimento, como o dono pediu.
2. O 2050 fica para a vez seguinte: paga **16 pb a menos** que o 2032 com duracao de 22 anos contra 5 (preco oscila -19,7% para +1 ponto de juro). Em aporte de R$ 250, dividir em 2 titulos so cria compras minusculas: **um titulo por mes**, o que tiver maior deficit contra a divisao-alvo.
3. Taxa >= 7% = faixa "premio alto" da politica (100% do aporte de RF em IPCA+ ofertado). Risco: marcacao a mercado pode ficar negativa por meses (em 2026 o IMA-B 5+ rendeu 10,9% contra CDI 12,8% ate 30/11, BB-BI); nao e motivo de venda, e o titulo e levado ao vencimento.

## PARTE B — regra completa
### 1. Divisao-alvo entre vencimentos (estoque do bloco IPCA+; Tesouro Selic/pos fica a parte, ver secao 5)
| Taxa real do IPCA+ longo (2040) | 2032 | 2040 | 2050 | Duracao modificada maxima do bloco |
|---|---|---|---|---|
| >= 8,0% (premio excepcional) | 20% | 40% | 40% | 14 |
| **7,0% a 7,99% (hoje 7,32%)** | **40%** | **40%** | **20%** | **11** (neutro: 40/40/20 = 10,7) |
| 6,5% a 6,99% | 50% | 35% | 15% | 9,5 |
| 5,5% a 6,49% | 60% | 30% | 10% | 8 (resto em Tesouro Selic, politica secao 3) |
| < 5,5% | pos-fixado/Tesouro Selic e esperar | | | |
- **Como alonga:** taxa sobe → mais peso nos vencimentos longos (compra-se mais prazo quando o prazo paga mais). **Como encurta:** taxa cai → peso volta para o 2032 (e nao se compra mais longo quando o ganho de marcacao ja aconteceu).
- **Regra da curva:** se o 2050 pagar **15 pb ou mais abaixo** do 2040, tira 5 pontos do 2050 e poe no 2040 (hoje: -9 pb no print, -5 pb na base de 28/12; nao dispara). Se o 2050 pagar igual ou mais que o 2040, empate vai para o mais longo.
- **Duracoes (conta do Cupom, preco = (1+taxa)^-(du/252)):** 2032 = 5,2 · 2040 = 12,7 · 2050 = 22,0. Estoque em 29/12 e 100% 2032 (duracao 5,2); a divisao-alvo e atingida **por aportes** (nunca vendendo).
- **Ordem de enchimento (para o motor):** `pesoRF` do mes = 1 para o titulo com **maior deficit** (alvo x (estoque + aporte) − estoque); so divide em dois se o aporte de RF passar de ~R$ 600. Tetos: 2040 e 2050 seguem no teto de 10% por ativo; so o 2032 e isento (decisao do dono, 26/12).

### 2. Ajuste macro LIMITADO (so fonte oficial)
Tres sinais, cada um +1 (favorece alongar), 0 ou −1 (favorece o 2032 ate a duvida passar). **Efeito: 5 pontos de peso por ponto de saldo, no maximo ±10 pontos**, tirados do 2040 (60%) e do 2050 (40%) e levados ao 2032 (ou o contrario). Nunca ultrapassa a duracao maxima da tabela.
| Sinal | Regra | Hoje (29/12/2026) |
|---|---|---|
| a) Focus: Selic do fim do proximo ano contra a meta atual | <= −75 pb: +1 · entre −75 e 0: 0 · >= 0: −1 | 12,75 x 13,75 = −100 pb → **+1** |
| b) Focus: IPCA do proximo ano, tendencia de 4 semanas e nivel | acima do teto (4,5%) e subindo: −1 · caindo: +1 · demais: 0 | 5,38% e subindo → **−1** |
| c) Tom do Copom (ata/comunicado) | restricao "por mais tempo"/assimetria altista: −1 · neutro: 0 · inicio ou sinal de cortes: +1 | ata 283, altista → **−1** |
- **Saldo hoje = −1 → −5 pontos: divisao efetiva 45 (2032) / 37 (2040) / 18 (2050)** (duracao ~10,1). Isto muda pouco a decisao de hoje: o 2040 continua o titulo com maior deficit.
- **Probabilidade (honesta):** o mercado (Focus) espera Selic **caindo** de 13,75 para 12,75 em 2027 e 11,00 em 2028, mas com IPCA subindo e o BC dizendo que segura. Em outubro/2026 a taxa do IPCA+ 2035 foi de 6,86% para 8,02% em tres semanas (116 pb) por causa da eleicao: **previsao de juro erra, e o risco e fiscal/politico, nao so Copom**. Por isso o macro mexe no maximo 10 pontos.
- **O que me faria mudar de ideia:** Copom de 26–27/01/2027 com sinal de corte (sinal c vira +1: alongar); IPCA 12m acima de 5,5% ou Focus 2027 acima de 5,6% (sinal b segue −1 e mais forte: reduzir o 2050 a zero ate estabilizar); dolar acima de R$ 6 ou novo cancelamento de leilao do Tesouro (estresse: comprar em fatias menores, nao vender).

### 3. Marcacao a mercado (conta do Cupom; confere com a da outra sessao)
| Titulo | Duracao mod. | +1 ponto de juro | −1 ponto de juro | +0,5 | Custo de sair (spread compra x venda da base, 23/12: 12 pb de taxa) |
|---|---|---|---|---|---|
| 2032 | 5,2 | **−5,1%** | **+5,4%** | −2,6% | ~0,6% do preco |
| 2040 | 12,7 | **−11,9%** | **+13,6%** | −6,1% | ~1,5% |
| 2050 | 22,0 | **−19,7%** | **+24,8%** | −10,4% | ~2,6% |
- Numeros identicos aos da outra sessao. Exemplo em R$ do aporte de hoje (R$ 239,90 no 2040): −1 ponto = −R$ 28,5; +1 ponto = +R$ 32,6.
- **Descontos reais na saida:** IR regressivo sobre o **ganho** (22,5% ate 180 dias, 20% ate 360, 17,5% ate 720, 15% acima; B3), custodia B3 0,20% a.a., e o spread acima. Na base (28/12) o 2032 tem taxa de venda 12 pb acima da de compra.
- **AVISO ao dono (a ser disparado pelo robo, sem ordem):** quando o ganho de marcacao do lote, **depois de IR e spread**, passar de **8% do valor aplicado** (aprox.: taxa do titulo >= 100 pb abaixo da taxa em que o lote foi comprado, no 2040/2050; >= 150 pb no 2032) **e** o titulo tiver mais de 360 dias, ou seja, o ganho for muito maior do que o carrego de mais um ano. Texto: "Seu IPCA+ XXXX ganhou X% a mercado (liquido ~Y%). Vender e decisao sua; levar ao vencimento segue valido; se vender, reaplicar em IPCA+ so se a taxa nova pagar >= 6,5%". Venda antes de 180 dias = IR de 22,5%: o aviso diz isso. Eu **nunca** recomendo vender por marcacao negativa.
- Hoje: o 2032 do dono (7,60% de compra, 7,36–7,39% agora) ganhou ~3% a mercado: nao avisa.

### 4. Pacote para o motor (ver bloco json): `pesoRF` de hoje = 2040 → 1; 2032 e 2050 → 0. Cadastro do 2050 abaixo.

### 5. Regra anticiclica completa — tabela simples para o dono
Referencias da casa: "Selic alta" >= 11%; "media" 8–11%; "baixa" < 8%. Hoje: **Selic 13,75% parada, Focus espera cortes em 2027**. IPCA+ >= 7% = janela rara.
| Cenario | IPCA+ (Tesouro) | Prefixado | Pos-fixado | Taxa minima a exigir |
|---|---|---|---|---|
| **A. Selic alta e caindo** (cortes em curso ou sinalizados pelo Copom) | **Principal**: alongar (2040/2050), marcacao ajuda | Ate 5–7 anos, so se pre >= Selic + 1 ponto **e** inflacao implicita >= 6,5% | So reserva e caixa de oportunidade | IPCA+ >= 6,5% (>= 7% = janela) |
| **B. Selic alta e parada / incerta (HOJE)** | **Escada 2032/2040/2050 (secao 1)**, um titulo por mes | Aguardar: hoje pre 2032 = 13,79% contra Selic 13,75% (+0,04) | Reserva (Tesouro Selic ou CDB >= 110% do CDI) | IPCA+ >= 7,0% para alongar; pos >= 110% do CDI |
| **C. Selic alta e subindo** | Compra em fatias, mais no 2032; duracao do bloco <= 8 | Nao | Pos-fixado ganha e vira "caixa de guerra" para comprar IPCA+ depois | Pos >= 110% (banco medio >= 120%); IPCA+ so se >= 7,5% |
| **D. Selic baixa e caindo / juro real baixo (< 5,5%)** | Nao alongar; manter o que tem ate o vencimento | So se pre >= IPCA esperado + 4 pontos; prazo <= 5 anos | **Aqui entram os 140–150% do CDI** (CDB banco medio com FGC, ate o limite), porque o CDI e baixo | Taxa liquida de IR >= IPCA esperado + 3,5 pontos |
| **E. Selic baixa e subindo** | Esperar a taxa abrir; comprar em fatias ao chegar >= 6,5% | Nao | Pos-fixado (sobe junto) | Pos >= 110% |
**Regras de prazo:** pre nunca acima de 5–7 anos (regra do dono); pos nao ganha com queda de juros (marcacao vem do pre e do IPCA+, nao do pos).
**Pre e pos hoje (conta do Cupom, 29/12/2026):** pre 2032 a 13,79% = inflacao implicita **5,96%** contra Focus de 4,0–4,1% em 2028–2030: o prefixado cobra ~1,5–2 pontos de risco de inflacao e **nao esta aberto** (so +0,04 acima da Selic). Pos: 110% do CDI = 15,0% bruto = ~12,8% liquido (IR 15%). **IPCA+ 7,39% empata com 100% do CDI liquido quando o IPCA medio for ~6,0%** (conta: (1,0739×(1+i)−1)×0,85−0,2 = 13,65×0,85); como o Focus ve IPCA em 4–5,4% e Selic caindo para 10–11%, o IPCA+ vence no longo; a Selic alta so favorece o pos no curtissimo prazo.

### 6. Cuidados (valem para todo CDB/LCI/LCA que o dono ver)
1. Comparar sempre a **taxa liquida de IR** (CDB 15% acima de 720 dias; LCI/LCA emitidos ate 31/12/2026 isentos, a partir de 01/01/2027 com 5% na fonte; Lei 15.588, texto do Planalto lido em 26/12) e **contra a inflacao**: 150% de um CDI de 6% rende 9% bruto, pouco acima da inflacao + custo; o numero de %CDI sozinho engana.
2. **Taxa muito acima do normal costuma vir de banco menor:** checar emissor, **FGC (R$ 250 mil por CPF por instituicao; teto global R$ 1 milhao em 4 anos; CMN endureceu em 2026)**, limite por emissor (uma instituicao por vez, nunca estourar R$ 250 mil de principal + juros), prazo e liquidez. So emissor com FGC (politica).
3. **Pos-fixado quase nao ganha com a queda de juros**: o CDB de 150% do CDI paga menos quando o CDI cai; a marcacao a mercado vem do pre e do IPCA+.
4. **CDB vendido antes do prazo depende do banco** (volta a mercado so se houver liquidez diaria ou recompra; muitos so pagam no vencimento).
5. Em IPCA+ privado exigir **1,5 a 2 pontos acima do Tesouro de prazo parecido** (regra do dono); na minha conta de 26/12 o CDB so empata com o Tesouro com ~0,20 ponto abaixo, mas banco medio precisa de premio de credito; a oferta mais forte vista (Agibank IPCA+7,75% dez/2029, 04/12) ficou +0,40 abaixo do premio exigido.

### 7. Ofertas de CDB/LCI/LCA no BTG
**A casa nao consegue ler sozinha a vitrine do BTG nem o secundario**: exigem login. O que ja li: ofertas do BTG so por agregadores (ex.: BTG IPCA+7,21% dez/2031 em 09/12 e +7,01% em 22/12 esgotado; fontes secundarias). **Depende de print do dono** (taxa, prazo, emissor, minimo, "so no vencimento"?). Pedido: o dono manda o print e o Cupom confere o emissor/FGC e o equivalente liquido contra o Tesouro do mesmo prazo.

## Recomendacoes (por ativo)
- **COMPRAR Tesouro IPCA+ 2040 AGORA** porque diversifica a RF (hoje 100% 2032) por apenas 7 pb de taxa, na faixa de premio alto (>= 7%). Gatilho que muda a tese: taxa real do 2040 abaixo de 6,5% (parar de alongar) ou aporte de RF acima de R$ 600 (dividir com 2050).
- **AGUARDAR Tesouro IPCA+ 2050** porque paga 16 pb menos que o 2032 com duracao 22; entra na vez seguinte se o 2040 ja tiver 25–30% do bloco e a curva do 2050 ficar a menos de 15 pb do 2040. Mais forte se a taxa >= 8%.
- **MANTER Tesouro IPCA+ 2032** (travado em 7,60%; nao vender; teto 10% isento por decisao do dono) porque e a ancora de duracao baixa.
- **AGUARDAR Prefixado** porque a curva nao esta aberta (+0,04 ponto sobre a Selic); gatilho: pre longo >= Selic + 1 ponto e implicita >= 6,5%.
- **AGUARDAR CDB/LCI/LCA** sem print do dono; so olhar com FGC e premio de 110% do CDI (pos) ou +1,5 a 2 pontos sobre o Tesouro (IPCA+).

## Erro que evitei / limites
Taxa da base (28/12) e de manha; a da tela do BTG e a do momento. Os pesos da secao 1 sao calibracao minha (julgamento), nao dado oficial; o 06 e o dono podem ajustar. Duracao e sensibilidade sao calculos meus a partir de taxa e prazo (nao do PU em fluxo de caixa com VNA).

```json
{
  "especialista": "Cupom",
  "data": "2026-12-29",
  "pesoRF": {"TD-IPCA2032": 0, "TD-IPCA2040": 1, "TD-IPCA2050": 0},
  "divisaoAlvoEstoque": {"neutro_7a8": {"2032": 0.40, "2040": 0.40, "2050": 0.20}, "hoje_com_macro_-1": {"2032": 0.45, "2040": 0.37, "2050": 0.18}},
  "macro": {"passoPontosPorSinal": 5, "maxPontos": 10, "sinaisHoje": {"focusSelic": 1, "focusIpca": -1, "copom": -1}},
  "duracaoMaxBloco": {"ge8": 14, "7a8": 11, "6_5a7": 9.5, "5_5a6_5": 8},
  "avisoMarcacao": {"ganhoLiquidoPctMin": 8, "diasMin": 360},
  "cadastroNovo": {
    "id": "TD-IPCA2050", "ticker": "Tesouro IPCA+ 2050", "classe": "tesouro", "qtd": 0, "investido": 0, "saldo": 0,
    "preco": 936.93, "precoData": "2026-12-28", "pesoRF": 0,
    "info": "NTN-B Principal - IPCA + 7,21% a.a. (taxa de compra da base de 28/12/2026; 7,23% no print do BTG de 29/12) - vencimento 15/08/2050 - PU de compra R$ 936,93 (Tesouro Transparente, 28/12/2026)",
    "fontePreco": "https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3"
  },
  "recomendacoes": [
    {"ticker": "TD-IPCA2040", "recomendacao": "COMPRAR", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "taxa do 2040 < 6,5% para de alongar; aporte de RF > R$ 600 divide com o 2050", "fontes": ["Tesouro Transparente 28/12/2026", "pagina oficial Tesouro Direto 29/12/2026", "print BTG do dono 29/12"]},
    {"ticker": "TD-IPCA2050", "recomendacao": "AGUARDAR", "risco": "medio", "tetoExposicaoPct": 10, "gatilho": "2040 com 25-30% do bloco e 2050 a menos de 15 pb do 2040; ou taxa >= 8%", "fontes": ["Tesouro Transparente 28/12/2026"]},
    {"ticker": "TD-IPCA2032", "recomendacao": "MANTER", "risco": "baixo", "tetoExposicaoPct": 10, "gatilho": "ganho liquido de marcacao >= 8% e > 360 dias gera so AVISO", "fontes": ["premissas.json movimentos", "Tesouro Transparente 23/12/2026"]}
  ]
}
```
## FIM DO PARECER
