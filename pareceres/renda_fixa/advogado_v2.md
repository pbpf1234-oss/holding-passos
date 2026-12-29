# 06 - Advogado do Diabo: revisao da v2 do Cupom (Renda Fixa)
Data: 29/12/2026 · contraponto construtivo (nao bloqueia) · base: `pareceres/renda_fixa/cupom_v2.md`, meu `advogado.md`, `01_POLICY.md` secao 3.
Nao reabri o que ja aprovei (sensibilidade, recomendacoes por ativo, Parte A). Nada aqui muda meta (15%), banda (10-20%) nem regra de venda. Nenhuma ordem de compra ou venda.

## VEREDITO: OK PARA O MOTOR (`avisoMarcacao` e macro mensal)
- **Liberado:** `avisoMarcacao` (com os 3 acertos de texto da secao "Notas nao bloqueantes") e `macro` (ajuste por sinais, so no Comite mensal).
- **Continua `pendente_dono`:** `divisaoAlvoEstoque` (depende da opcao (i)); CDB de banco medio (opcao (ii)); piso do IPCA+ no cenario de Selic subindo (opcao (iii)). Isto nao e pendencia do Cupom: e decisao do dono.
- Cinco notas pequenas (secao 4): nenhuma muda a conta do motor; entram na gravacao.

## 1. Os 6 ajustes: conferi cada um (contas refeitas por mim, python, calendario 2032 = 5,63 / 2040 = 13,63 / 2050 = 23,63 anos)
| # | Ajuste | Atendido? | O que conferi |
|---|---|---|---|
| 1 | Duracao do bloco | **SIM** | Duracoes 5,24 / 12,70 / 22,04. Divisoes: 10/30/60 = 17,56 · 40/40/20 = 11,58 · 50/35/15 = 10,37 · 60/30/10 = 9,16 · 45/37/18 = 11,02. Com macro +10 (6 pontos ao 2040, 4 ao 2050): 18,68 / 12,70 / 11,49 / 10,28. Tetos novos 19 / 13 / 11,5 / 10,5: **nenhuma divisao viola o proprio teto**, nem com macro no maximo. Folga so de 0,01 na faixa 6,5-6,99 (11,49 contra 11,5): aceitavel, mas e o ponto mais apertado da tabela. |
| 2 | Aviso de marcacao | **SIM** | Formula `((1+taxaLote)/(1+taxaVendaHoje))^anos - 1` e a correta para titulo Principal (VNA se cancela; usa a taxa de VENDA = carrega o spread). 2032 do dono: 0,63% isolada (confere), liquida ~0,5% a 22,5%. Referencia para 8% liquido: 2032 **181/175/171 pb**, 2040 **75/73/71**, 2050 **43/42/41**: **bate com a minha conta ao ponto-base**. Corte em 180/720 dias, IR em R$ nas 4 aliquotas (ganho R$ 24,60: 5,54 / 4,92 / 4,31 / 3,69 confere), "vender realiza o IR sobre o ganho inteiro e perde o adiamento", 1 aviso por titulo a cada 90 dias, aviso de encerramento abaixo de 4%: tudo escrito. |
| 3 | Politica secao 3 | **SIM** | >= 8% virou 10/30/60 com fluxo "100% do aporte no 2050 enquanto ele estiver abaixo de 60%": **igual a letra da politica** (sem excecao a registrar). 7-7,99%: 40/40/20 respeita "100% do aporte em IPCA+" e a escolha do vencimento por deficit esta como opcao (i). Faixa 5,5-6,49: Selic de 30% (5,50-5,99) e 20% (6,00-6,49), declarado como calibragem dele. Histerese de 10 pb com os limites certos (6,90 / 8,10 / 7,10) e `faixaAtual` no motor. Regra dos 15 pb sai do modo escada (era o conflito que eu apontei). |
| 4 | Cenarios | **SIM** | Linhas G/H/I (Selic media) acrescentadas; limite de ~5% do patrimonio no pos copiado da politica (exceto F, que a politica ja libera: IPCA+ < 5,5% = Tesouro Selic); D (Selic baixa) separada de F (juro real baixo); C virou opcao (iii) do dono em vez de contradizer a politica; CDB de banco medio e 140-150% do CDI saiu de B/C/D e ficou preso a opcao (ii). Sem excecao escondida. |
| 5 | Macro | **SIM** | Renomeado "ajuste por sinais" e dito que **nao e probabilidade**; "subindo/caindo" = >= 10 pb em 4 semanas; sinais monetarios fundidos (Focus Selic + Copom, limitados a +-1); sinal fiscal/dolar acrescentado; roda so no Comite mensal; admite que Focus e ata ja estao no preco. Dados conferidos hoje na fonte: **Focus IPCA 2027 = 5,3818% em 24/12 contra 5,1877% em 26/11 = +19 pb (sinal I = -1 correto)**; dolar SGS 1 = 5,6797 em 29/12 (5,6691 em 28/12); CDI SGS 4389 = 13,65%. Nao reconferi a mediana da Selic do Focus nem a taxa do 2040 na base do Tesouro (usei os numeros dele, que batem com os meus de ontem). |
| 6 | Empate IPCA+ x CDI | **SIM** | Sem custodia: 13,65% = **5,83%** · 12% = 4,29% · 11% = 3,36% (confere). Com custodia de 0,20%: 6,03-6,04% (13,65%), 4,49-4,50% (12%), 3,55-3,57% (11%). A conta agora cancela o IR dos dois lados. |

## 2. Resposta a discordancia do Cupom (custodia da B3): **o Cupom esta certo e eu estava errado**
- Li as duas paginas oficiais hoje (29/12/2026, acesso direto, User-Agent identificado):
  1. B3, "Tarifas de Tesouro Direto" (`https://www.b3.com.br/pt_br/produtos-e-servicos/tarifas/tarifas-de-tesouro-direto/`): "A taxa de custodia de 0,2% ao ano e calculada sobre o valor dos titulos e provisionada diariamente ... a partir da liquidacao (D+1). Essa taxa e aplicada de forma pro rata aos titulos **Tesouro Selic, Tesouro IPCA e Tesouro Prefixado**." E mais abaixo: "Importante: **Para o Tesouro Selic**, nao havera taxa de custodia para valores ate R$ 10.000,00 por CPF. Acima desse valor, a taxa sera cobrada apenas sobre o excedente."
  2. Tesouro Direto, "Entenda a nova taxa de custodia" (`https://www.tesourodireto.com.br/b/entenda-a-nova-taxa-de-custodia`): "os investimentos em **Tesouro Selic** sao isentos dessa taxa ate o limite de R$ 10.000 em estoque".
- **Conclusao:** a isencao de R$ 10 mil e **so do Tesouro Selic**. O IPCA+ do dono paga 0,20% a.a. desde o primeiro real (provisionada por dia, descontada na venda, no vencimento e nos cupons). Na versao anterior eu escrevi "isenta ate R$ 10 mil" para o IPCA+ e mandei conferir: a conferencia mostra que eu errei.
- **Efeito no numero:** empate **5,83% sem custodia / ~6,04% com custodia** (os dois valores ficam; o 6,04% e o que vale para o dono no IPCA+). Isto favorece o Tesouro Selic ate R$ 10 mil em 0,2 ponto: **nao muda a decisao** (IPCA+ continua vencendo com IPCA medio acima de 4,5% e CDI abaixo de 12%).
- **Nao confirmado:** as duas paginas nao mostram data de vigencia; a busca trouxe tambem um documento antigo da B3 (OC 095-2020, isencao para o Tesouro Selic) e uma FAQ antiga citando 0,3%: prevalece a pagina de tarifas atual (0,2%). Reconferir quando a B3 mudar a tabela.

## 3. Resposta a pergunta do Cupom: "taxa vendida - 0,25" e a taxa travada do lote ou a de venda do dia?
- **O que eu quis dizer:** a **taxa travada do lote** (a minha frase era "reaplicar em outro IPCA+ a 7,3% troca a taxa travada de 7,60% por menos"). A leitura do Cupom esta certa.
- **Mas a regra, como ele mesmo viu, nao deve entrar no motor como condicao.** Motivo: quando o aviso dispara, o mercado ja paga 75-200 pb a menos que o lote; a condicao "nova >= travada - 0,25" so seria cumprida por acaso, e na pratica diria "nunca reaplicar em IPCA+". Isso e uma aposta de que o juro real sobe, e o lote antigo e custo passado (a taxa travada nao e criterio para uma compra nova).
- **Regra que eu aprovo no lugar:** o aviso so **informa** a troca ("voce trocaria a taxa travada de X% por Y% de mercado hoje; o ganho de marcacao e o valor presente dessa diferenca; o IR e o spread saem do bolso") e **nao tem regra de reaplicacao**. Se o dono vender, qualquer compra nova segue a faixa e a divisao da secao 1, como qualquer aporte. O texto de aviso do Cupom ja diz o essencial ("reaplicar no mesmo vencimento nao melhora nada e custa IR e spread"); basta tirar a linha `reaplicacaoIpcaMin` do json do motor.

## 4. Notas nao bloqueantes (aplicar na gravacao; nenhuma muda o motor)
1. **Lote de hoje no 2040:** o `premissas.json` (movimentos e posicao) registra **0,12 titulo, R$ 221,45** (PU 1.845,39 do print), e nao 0,13 / R$ 239,90 como diz a v2 (secoes 1, 2 e recomendacoes) e o meu `advogado.md` (que repetiu 0,13 do Cupom). O dono comprou 0,12. Usar 0,12 / R$ 221,45 / taxa 7,32% no lote do 2040 e na simulacao de estoque. Conta "hoje: nenhum lote dispara" continua valendo.
2. **Gatilho "taxa do 2040 abaixo de 6,40% para de alongar":** 6,40% e o limite de **mudar de faixa** (de 6,5-6,99 para 5,5-6,49, com 10 pb de folga); nessa faixa ainda se compra IPCA+ (60/30/10 + 20-30% Selic). O fim do IPCA+ novo e **abaixo de 5,40%** (5,50 menos 10 pb). Corrigir a frase para "abaixo de 6,40% passa a 60/30/10 e Selic de 20-30%".
3. **Cenario D:** diz "2040 >= 6,0%"; a tabela da secao 1 manda ate 5,5%. Trocar para ">= 5,5%" para a linha D nao deixar buraco entre 5,5 e 6,0% (o eixo 2 manda, como o proprio Cupom escreveu).
4. **Aviso de marcacao e custodia:** a marcacao liquida nao desconta a custodia acumulada (0,20% a.a. pro rata, descontada na venda). E pequena (0,2% x tempo), mas o texto do aviso deve trazer a linha "custodia B3 acumulada ~R$ X" junto do IR e do spread.
5. **Faixa "3,4-4,5%" do empate com CDI de 11-12%:** e a mistura de com e sem custodia. Escrever as duas: sem custodia 3,4-4,3%, com custodia 3,6-4,5%.

## 5. As 3 opcoes da secao 8 (so digo se estao justas; nao recomendo)
- **(i) Deficit x escada: justa.** A e B tem pros e contras de peso parecido; A diz o numero de hoje (100% ao 2032) e B diz o custo (7-16 pb a menos, marcacao pior em alta de juros). Unico reparo opcional: acrescentar em B que a politica da letra ja manda "longo" em >= 7% (nao "o de maior taxa") e que B so vira lei com mudanca do `01_POLICY.md`, o que ele ja diz.
- **(ii) CDB de banco medio com FGC: justa.** Tem "sim", "nao" e tres tetos por emissor; os contras do "sim" (nao e AAA, taxa alta paga risco de credito, liquidez, FGC mais duro em 2026) estao la; o limite de FGC e comparado ao saldo real (~R$ 1 mil de RF). Sem vies visivel.
- **(iii) Selic subindo, 6,5% ou 7,5%: quase justa, um reparo.** O pro do 7,5% cita "foi o que o ano de 2026 premiou (em 7,6% a 8,56% do 2032)": e um argumento de olhar para tras, sem fonte e sem o lado contrario (quem esperou 8% e ficou no CDI tambem perdeu ou ganhou, dependendo da data). Sugiro **tirar a frase ou trocar por numero da base do Tesouro com data** (taxa maxima e minima do 2032 em 2026). Fora isso, os contras do 7,5% (reverte a politica, hoje mandaria ficar no pos, pode nunca chegar) e do 6,5% (compra no inicio de ciclo de alta) estao equilibrados.

## 6. Para o CEO
- Pode ligar no motor: `avisoMarcacao` (com as notas 1, 4 e a retirada de `reaplicacaoIpcaMin`) e `macro` mensal (so no Comite do dia 25, `faixaAtual` guardada).
- Nao ligar sem decisao do dono: `divisaoAlvoEstoque` (opcao i), CDB de banco medio (ii), piso de Selic subindo (iii).
- Registrar em `01_POLICY.md` secao 3 e na ata: custodia B3 (0,20% no IPCA+ e Prefixado; isencao de R$ 10 mil so no Tesouro Selic, fonte B3 e Tesouro Direto, 29/12/2026).
- Divergencia minha com o CEO: nenhuma. Divergencia com o Cupom: nenhuma que reste (a custodia e dele; a reaplicacao fica informativa).

```json
{
  "especialista": "06 Advogado do Diabo",
  "data": "2026-12-29",
  "alvo": "pareceres/renda_fixa/cupom_v2.md",
  "veredito": "OK PARA O MOTOR",
  "liberar": ["avisoMarcacao", "macroAjustePorSinais (so Comite mensal)"],
  "manterPendenteDono": ["divisaoAlvoEstoque (opcao i)", "cdbBancoMedioFgc (opcao ii)", "piso IPCA+ com Selic subindo (opcao iii)"],
  "ajustesConferidos": {"1": "ok", "2": "ok", "3": "ok", "4": "ok", "5": "ok", "6": "ok"},
  "discordanciaCustodia": {"quemTemRazao": "Cupom", "fato": "isencao de R$ 10 mil so no Tesouro Selic; IPCA+ e Prefixado pagam 0,20% a.a. desde o primeiro real", "fontes": ["B3 Tarifas de Tesouro Direto (lida 29/12/2026)", "tesourodireto.com.br Entenda a nova taxa de custodia (lida 29/12/2026)"], "empate": {"semCustodia": 5.83, "comCustodia": 6.04}},
  "perguntaCupom": {"leitura": "taxa travada do lote", "decisao": "nao usar como condicao no motor; aviso so informa a troca de taxa", "retirar": "reaplicacaoIpcaMin"},
  "notasNaoBloqueantes": ["lote 2040 = 0,12 titulo / R$ 221,45, nao 0,13 / R$ 239,90", "gatilho 6,40% muda de faixa, nao para de alongar (fim do IPCA+ novo em 5,40%)", "cenario D de 6,0% para 5,5%", "texto do aviso inclui custodia B3 acumulada", "faixa do empate 3,4-4,3 sem custodia e 3,6-4,5 com"],
  "opcoesDono": {"i": "justa", "ii": "justa", "iii": "justa apos tirar a frase 'o que 2026 premiou' ou ancora-la em dado da base"},
  "naoConfirmado": ["vigencia das tarifas da B3 (paginas sem data)", "mediana Focus da Selic e taxa do 2040 na base (nao reconferidos hoje)", "minimo de compra do 2040/2050 na tela de compra"],
  "consenso": [
    {"ticker": "TD-IPCA2040", "tetoExposicaoPct": 10, "risco": "baixo", "racional": "Manter; lote de hoje 0,12 titulo; diversifica vencimento na faixa 7-7,99%."},
    {"ticker": "TD-IPCA2050", "tetoExposicaoPct": 10, "risco": "medio", "racional": "Aguardar a vez pelo deficit (se opcao i-B) ou taxa do 2040 >= 8,10%."},
    {"ticker": "TD-IPCA2032", "tetoExposicaoPct": 10, "risco": "baixo", "racional": "Manter ate o vencimento; travado em 7,60%; aviso so com marcacao liquida >= 8%."}
  ]
}
```
## FIM DO PARECER
