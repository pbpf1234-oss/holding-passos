# Leao (Tributario, Claude) — conferencia do estudo do IR e 3 duvidas — 29/12/2026

Ordem: `pareceres/ir_pdf/ORDEM.md` (pedido do dono, 29/12/2026 17h17). Sem CPF nem dado pessoal. Nada em app.js nem em imposto_renda.js (abaixo, so descrevo o que mudar).

## Fontes lidas hoje (todas oficiais, exceto onde marcado)
- Programa IRPF 2026 v1.5 (zip oficial, baixado hoje): `AjudaIRPF.pdf` (425 p.) e `tipoBens.xml`. https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip
- Perguntas e Respostas IRPF 2026 v1.00 (23/04/2026, 340 p.): https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf
- **IRPF 2027 (ano-calendario 2026): NAO saiu.** Busca de hoje no gov.br/Receita nao achou programa nem P&R de 2027; so materia de 22/12/2026 dizendo que calendario e regras ainda nao foram divulgados. Tudo abaixo vale pela edicao 2026 e **precisa ser conferido de novo quando o programa 2027 sair** (normalmente marco).
- Fonte NAO oficial (so pista, marcada): fiis.com.br / Patria (incorporacao LVBI11→HGLG11).

## Resposta curta ao dono
O estudo esta **certo no que foi fechado** e **honesto no que deixou aberto**. O que da para declarar com seguranca hoje: ações, FIIs, Tesouro, Bitcoin, conta, dividendos e FII isentos, JCP. O que **nao** da para cravar ainda: o codigo dos 3 ETFs da B3 (07/06 so se o fundo for "entidade de investimento") e dos 2 ETFs americanos (07/99 provavel). Isso so fecha com o **informe de rendimentos do administrador/corretora**, que sai em fevereiro. Nada disso impede o dono de declarar: so impede a equipe de preencher esses 5 papeis agora.

## 1. O que esta fechado — continua valendo? SIM (conferido hoje no texto oficial)
| Item | Codigo | Conferido em | Situacao |
|---|---|---|---|
| Ações | Bens 03/01 "Ações (inclusive as listadas em bolsa)" | `tipoBens.xml`; Ajuda p.184 | confirmado |
| FII | Bens 07/03 | `tipoBens.xml`; Ajuda p.184/192 | confirmado |
| Tesouro Direto | Bens 04/02 | `tipoBens.xml` (04/02 "Títulos públicos e privados sujeitos à tributação (Tesouro Direto, CDB, RDB...)") | confirmado |
| Bitcoin | Bens 08/01 "Criptoativo Bitcoin - BTC" | `tipoBens.xml` | confirmado |
| Conta corrente | Bens 06/01 | Ajuda p.219 (exterior tambem 06/01) | confirmado |
| Dividendos | Isentos 09 "Lucros e dividendos recebidos" | Ajuda p.87 | confirmado (ver ressalva 2026 abaixo) |
| Rendimento de FII | Isentos 99 "Outros" (via bem 07/03) | Ajuda texto de 2026 | confirmado |
| JCP | Tributação Exclusiva 10 "Juros sobre capital próprio" | Ajuda p.118 | confirmado |

**Ressalvas que nao mudam codigo:** (a) a Ajuda 2026 diz que o 09 e para lucros/dividendos "distribuidos em 2025"; a edicao 2027 deve repetir a regra para 2026. (b) Lei 15.270/2025: retencao de 10% so acima de R$ 50 mil por mes por pagadora (P&R 2026, perg. 176 e pg. 7093 do texto) — **nao atinge o dono**, mas o programa 2027 pode trazer campos novos; olhar quando sair. (c) JCP: 17,5% desde 01/01/2026 (Lei 9.249 art. 9 §2, redacao da LC 224/2025); o P&R 2026 (perg. 320) ainda diz 15% porque trata de 2025 — nao e erro do app. (d) "JCP na linha 10 bruto ou liquido": **continua nao confirmado**; Ajuda p.118 diz "juros recebidos", sem a palavra "liquido" (as linhas 05, 06 e 99 usam "liquido"). Hoje o app mostra os dois valores; manter assim ate o programa 2027 ou o informe da fonte pagadora (o informe de rendimentos da corretora traz o numero pronto e e o que vale).

## 2. Abertos — o que falta para fechar
**GPUS11 / MUND11 / GOLD11 (ETF da B3): 07/06 provavel, nao fechado.**
- O unico codigo da tabela que cita ETF de renda variavel e `07/06 "FIP - Entidade de investimento, FIDC ... , ETF - Entidade de investimento - Lei 14.754/2023"` (Ajuda p.184/192/361; `tipoBens.xml`). O `07/08` e so ETF de **renda fixa** (nao serve). Se o ETF **nao** for entidade de investimento, o enquadramento muda (07/01, art. 26 da Lei 14.754) — nao ha codigo "ETF comum".
- Regulamentos (conferidos na sessao de 26-27/12): GPUS11 (Fundos.NET doc 912181) e MUND11 (doc 1321024) adotam regime "sem come-cotas" e **condicionam** a ser entidade de investimento, sem declarar. GOLD11 (docs 1211948/1143186/1224055) **nao informa**. Campo `Entidade_Investimento` da CVM em branco nos tres.
- **O que falta:** uma frase no informe de rendimentos do administrador/gestora de cada ETF dizendo se a classe e "entidade de investimento" (eles emitem em fevereiro) — ou resposta do canal do administrador. **Nao ha como fechar so por lei.**
- Pratico para o dono: ate la, o app mostra "07/06 sugerido, a confirmar". A discriminacao, o CNPJ e o valor (custo) ja estao prontos; so o codigo fica esperando.

**SPHQ / VOO (ETF nos EUA): 07/99 e o melhor candidato; 04/99 e a alternativa; nao fechado por texto nominal.**
- Hoje reli a Ajuda p.221: "aplicações financeiras no exterior" inclui expressamente "**cotas de fundos de investimento**, com exceção daqueles tratados como entidades controladas". Como o dono tem fracao ínfima dos ETFs, nao e controlador: o ETF e **aplicação financeira no exterior**, tributada a 15% (Lei 14.754 arts. 3 e 4). Isso **fortalece 07/99** (nome oficial: "Fundos de Investimento no Exterior - Lei 14.754/2023, arts. 2º a 14", exatamente os artigos da aplicação financeira).
- O que enfraquece: o quadro "Atenção" da p.221 manda **"entidades no exterior que não sejam controladas"** para `04/99`, e a p.224 diz que "entidades" incluem fundos. Nenhum texto oficial (Ajuda, P&R 2026, P&R Offshores) fala **ETF** pelo nome.
- Imposto e igual nos dois (15% anual, quadro "Aplicação Financeira"). O risco de errar o codigo e de **forma**, nao de valor.
- **O que falta para fechar:** (i) a Ajuda/P&R 2027 citar ETF/fundo no exterior; ou (ii) resposta oficial (Fale Conosco / Orientacao). Sem CNPJ: bem no exterior nao leva CNPJ (lista da p.183 vale so para bens no Brasil).
- Recomendacao: usar **07/99** com a discriminacao "ETF SPHQ/VOO — cotas de fundo de índice listado nos EUA; aplicação financeira no exterior (Lei 14.754)" e manter o aviso "sugerido". O Fisco precisa confirmar de forma independente antes de o app tirar o "a confirmar".

## 3. As tres duvidas
### (a) JCP / dividendo com data-com em 2026 e pagamento em 2027
**JCP:** o criterio **nao e a data-com**, e o **credito**. Se a empresa creditou o JCP (deliberou e creditou na conta do acionista na contabilidade) ate 31/12/2026 e paga so em 2027, o dono declara em **Bens e Direitos, grupo 99, codigo 07 "Juros Sobre Capital Próprio Creditado, mas não Pago"** (nome oficial na Ajuda p.193; o `tipoBens.xml` ainda diz "a receber"). Exige CNPJ da pagadora; um item por empresa; tipos diferentes = itens separados. **Valor bruto ou liquido: nao confirmado em texto oficial** (nao inventar; usar o valor que consta do informe da pagadora). No ano em que for **pago (2027)**, entra na linha 10 da Tributação Exclusiva (declaracao de 2028), e o item 99/07 e baixado.
- Correcao ao Leao antigo: a ordem cita "99/07 para JCP a receber em 26/12" — certo, mas so vale se o JCP foi **creditado** ate 31/12; JCP so "declarado com data-com" mas ainda **sem credito** nao entra. Conferir no comunicado da empresa se diz "creditado" ou "a creditar".
**Dividendo de ação brasileira:** **nao existe codigo oficial** para "dividendo a receber" de ação nacional. A Ajuda (p.228-229, 6950-7000 do texto) trata "lucros e dividendos a receber" **so de controlada no exterior** (05/99). `99/99` e codigo residual e **nao foi confirmado** para isso. Regra pratica: dividendo so entra na ficha **Isentos 09 no ano em que e recebido** (ex.: declarado em dez/2026, pago em fev/2027 → declaracao de 2028). Nao criar bem 99/99 sem fonte; levar a duvida ao Fisco e, se o dono quiser. A ABEV3 que credita em 30/12/2026 e paga dentro de 2026 entra normalmente em 2026 (so vale o que e pago ate 31/12).
**FII:** rendimento de FII e **caixa**: vale o ano do pagamento (isento linha 99). Sem "a receber".

### (b) Dividendo de SPHQ e VOO (Lei 14.754)
- **Nao** vai em "Rendimentos Tributaveis Recebidos de PF/Exterior" (Ajuda p.51, 87 item 3 e p.219 mandam para Bens e Direitos). E o dividendo do ETF **e rendimento da aplicação financeira**: entra no quadro **"Aplicação Financeira (R$)" do proprio bem** (07/99), campo **"Rendimento ou Perda"** (Ajuda p.222-223), convertido em reais pela **PTAX de venda do dia do recebimento**. A Ajuda diz que esse campo e so para o que sera tributado no ano.
- **Ha imposto anual:** **15%** sobre o total anual de rendimentos e ganhos da aplicacao financeira no exterior (dividendos recebidos + ganho/variação cambial na venda), sem deducoes (Lei 14.754 art. 3; Ajuda p.219). O imposto sai no calculo da propria declaracao (codigo de DARF 0211 segundo minha nota de 26/12; **nao reconferi hoje**). Nao ha isencao dos R$ 35 mil desde 2024 (P&R perg. 641). O **imposto retido nos EUA** (30% padrao, 15% com W-8BEN) pode ser **compensado** ate o limite do IRPF devido sobre o mesmo rendimento (reciprocidade com EUA: P&R Offshores 2024, perg. 23; Ajuda p.222), campo "Imposto pago no Exterior", convertido pela PTAX de **compra** do dia do pagamento. O excedente nao sobra para outros anos.
- Prejuizo/perda de uma aplicacao compensa ganho de outra aplicacao financeira **no exterior no mesmo ano** (Ajuda p.223, Atencao 3).
- No ano-calendario 2026 o dono so tem os dividendos (compra em 02/10/2026; sem venda): o valor sera pequeno (US$ 0,34 do VOO em dez), mas **entra** e gera imposto de 15% mesmo pequeno. Nota: a Ajuda tambem pede o saldo do bem em reais em 31/12 (PTAX de venda do dia da compra para o **custo**; para 31/12 o programa pede o valor em reais "existente em 31/12" — **ha leve ambiguidade** entre custo e valor de mercado; a Ajuda p.222 fala em "valor em reais ... ajustado a cada aplicação" = **custo**, nao cotacao de 31/12. Confirmar no programa 2027).

### (c) Custo do HGLG11 depois da incorporacao do LVBI11
- **Nao e venda** (fusao/incorporacao: nao gera DARF nem ganho de capital para quem recebe cotas; o app ja nao conta como venda).
- Fonte **nao oficial** (apresentacao Patria e imprensa de FIIs; **conferir no fato relevante do fundo no Fundos.NET**): relacao de troca **0,73155207316 cota de HGLG11 por cota de LVBI11** (patrimonio liquido por cota em 30/11/2026: LVBI11 R$ 122,10; HGLG11 R$ 166,91). Data da conversao: fontes divergem (fechamento de 14/12 x abertura de 17/12; a ordem diz 16/12) → **nao confirmado**, ler no fato relevante. Fracao de cota **nao vem em cota negociavel**: sera **leiloada e paga em dinheiro, no inicio de 2027** (fonte nao oficial).
- **Custo (regra pratica, a confirmar no fato relevante e com o Fisco):** o custo historico se preserva: custo total das cotas LVBI11 = custo total das cotas novas HGLG11 recebidas **mais** a parcela das fracoes (que sao vendidas). Custo por cota nova = custo por cota LVBI11 ÷ 0,73155 (≈ ×1,3669). A Lei 14.754 prevê, no evento de fusao/incorporacao de fundo, retencao na fonte sobre a diferenca positiva entre valor patrimonial e custo — **isso vale para fundos sujeitos a come-cotas; FII e regido pela Lei 8.668 e fica fora, mas nao achei texto oficial dizendo isso nominalmente: NAO CONFIRMADO**. O administrador informa no informe anual ou em comunicado. Se houver retencao, vai aparecer no informe, nao inventar.
- **Como declarar em 2027:** bem LVBI11 (07/03) vira "baixado" (valor em 31/12/2026 = 0) e HGLG11 (07/03) aumenta com o custo transferido; na Discriminacao: "Incorporação do LVBI11 pelo HGLG11 em dez/2026: X cotas LVBI11 → Y cotas HGLG11 (relação 0,73155207316); custo transferido R$ Z". **Pendente de mudanca no app** (abaixo). A fração de cota vendida em leilao em 2027 e **venda de FII** (ganho a 20%, DARF 6015 no mes do leilao, sem isencao de R$ 20 mil, que vale so para acoes) — valor irrisorio, mas e o unico evento tributavel da incorporacao.

## 6. O que esta FORA do app (o dono leva a mao) — conferido contra a ordem
1. **Operacoes antes de 02/10/2026** (o `movimentos` do app so comeca em 02/10/2026): **venda das KLBN11** (precisa de custo + preco de venda; se vendeu abaixo de R$ 20 mil no mes de venda de acoes, ganho **isento** na linha 20; senao ganho a 15% com DARF 6015; ETF/FII nao entram nessa isencao). O dono precisa do **extrato de negociacao da B3** (Area do Investidor) de 01/01 a 01/10/2026 e das notas da corretora.
2. **Dividendo de R$ 2,27 pago pela XP**: entra em Isentos 09 com o CNPJ da empresa pagadora (nao da XP; a XP e so a corretora). Pegar o informe de rendimentos da XP.
3. **Saldo em conta em 31/12/2026**: Bens 06/01 (conta corrente), um item por banco/corretora; **dispensa** para saldo ate R$ 140 (Ajuda p.189). Caixa BTG em 06/01: **nao confirmado** (Ajuda e MIR nao citam "caixa de corretora" nominalmente; informe de rendimentos do BTG diz o enquadramento).
4. **Informes de rendimentos de cada instituicao** (BTG, XP, administradores dos FIIs): servem de ponte para o CNPJ, saldo e valor de fechamento.
5. **Imposto retido nos EUA em dividendos de SPHQ/VOO** (extrato da corretora americana ou do BTG exterior).
6. **Leilao da fracao de cota do HGLG11 (inicio de 2027)** e qualquer rendimento pago so em 2027 (fica para a declaracao de 2028).
7. Itens fora do investimento: ja sao do dono (saude, dependentes, previdencia, etc.).

## O que mudar no codigo (so descrever; ninguem mexe agora)
1. `imposto_renda.js`: **manter** `etfs`/`etfsExterior` em "sugerido, a confirmar" (nao promover). Reforcar o texto do exterior: "fundo no exterior nao controlado = aplicação financeira (Ajuda p.221): 07/99 é o mais provável; 04/99 é a alternativa".
2. Adicionar um **aviso fixo de pendência**: "IRPF 2027 ainda não saiu; todos os códigos são da edição 2026 e serão conferidos de novo em março".
3. JCP: no card, explicar o criterio "creditado até 31/12 e pago em 2027 → 99/07", e que **dividendo de acao nacional nao tem codigo de 'a receber'**.
4. **Incorporacao LVBI11→HGLG11**: hoje o aviso (linha 158 do modulo) so diz que nao e venda. Sugiro um item "Incorporacao" com custo transferido = custo LVBI11 (soma) ÷ relacao de troca, baixa do LVBI11 e discriminacao pronta — **so depois de o fato relevante (Fundos.NET) confirmar a razao e o dia, e o Fisco confirmar**. Hoje a relacao 0,73155207316 vem de fonte nao oficial.
5. Aviso do dividendo do exterior: "entra no Rendimento ou Perda do bem 07/99, PTAX de venda do dia; imposto de 15% no ano; compensa o retido nos EUA" (e **nao** em Rendimentos Tributaveis PF/Exterior).
6. Nenhuma troca de codigo "confirmado".

## O que NAO foi confirmado (resumo)
JCP bruto x liquido na linha 10 · codigo exato de ETF B3 (07/06 so se entidade de investimento) e de ETF exterior (07/99 x 04/99) · "dividendo a receber" de ação nacional · DARF do imposto anual do exterior (0211 vem da minha nota de 26/12; nao reconferi hoje) · Caixa BTG em 06/01 · data e custo da incorporacao LVBI11→HGLG11 (fonte nao oficial) · tratamento de retencao na incorporacao de FII · cabimento de "valor em reais em 31/12" para o exterior (custo x mercado).

```json
{
  "parecer": "leao_ir_pdf_2026-12-29",
  "ano_programa": "IRPF 2026 v1.5 (2027 ainda nao publicado)",
  "ativos": [
    {"ticker": "GPUS11/MUND11/GOLD11", "recomendacao": "AGUARDAR informe do administrador; app mantem 07/06 sugerido", "risco": "medio", "tetoExposicaoPct": null, "gatilho": "informe de rendimentos diz se a classe e entidade de investimento", "fontes": ["AjudaIRPF 2026 p.184/192/361", "Fundos.NET docs 912181, 1321024, 1211948"]},
    {"ticker": "SPHQ/VOO", "recomendacao": "usar 07/99 (provavel), manter 'a confirmar'", "risco": "baixo no valor, medio na forma", "tetoExposicaoPct": null, "gatilho": "Ajuda/P&R 2027 citar ETF no exterior ou resposta oficial", "fontes": ["AjudaIRPF 2026 p.219-224", "P&R Offshores 2024 perg. 23"]},
    {"ticker": "HGLG11/LVBI11", "recomendacao": "AGUARDAR fato relevante e informe; so entao calcular custo", "risco": "baixo", "tetoExposicaoPct": null, "gatilho": "Fundos.NET confirmar razao 0,73155207316 e data; informe do administrador", "fontes": ["fonte nao oficial: Patria/fiis.com.br"]}
  ],
  "naoFechou": ["JCP bruto/liquido linha 10", "ETF B3 e ETF exterior (codigo)", "dividendo a receber de acao nacional", "DARF do exterior reconferir", "Caixa BTG 06/01", "retencao na incorporacao de FII"],
  "confirmadosHoje": ["acoes 03/01", "FII 07/03", "Tesouro 04/02", "BTC 08/01", "conta 06/01", "isentos 09 e 99", "JCP exclusiva 10", "JCP creditado e nao pago 99/07"]
}
```

## FIM DO PARECER
