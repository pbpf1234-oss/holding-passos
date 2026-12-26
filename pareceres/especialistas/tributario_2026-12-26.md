# Parecer do especialista Tributário (Leao): códigos do IRPF e CNPJs da carteira

**Data:** 26/12/2026 · **Pedido do dono:** deixar certos todos os códigos do Imposto de Renda · **Para:** Fisco (conferente) → CEO (aplica só o que os dois confirmarem)
**Não editei** `imposto_renda.js`, testes, app nem dados. Este parecer é só leitura e pesquisa.

## 0. De onde veio cada código (fontes oficiais, todas baixadas e lidas em 26/12/2026)

| Sigla | Documento oficial | Link | Observação |
|---|---|---|---|
| **AJUDA** | **Ajuda do Programa IRPF 2026** (`help/AjudaIRPF.pdf`, 425 p.), dentro do programa oficial IRPF2026 v1.5 (multiplataforma) | https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip (página de download: https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/download/pgd/dirpf) | Exercício 2026, ano-calendário 2025. Traz a "Tabela de Códigos de Bens e Direitos" (p. 190-193 e p. 360) e as linhas de cada ficha. |
| **TAB** | Tabela de códigos do próprio programa: `lib/resources/tipoBens.xml` (versão interna **20260305**) | mesmo zip acima | É a lista que o programa mostra na tela. Confere 1 a 1 com a AJUDA. |
| **P&R** | Perguntas e Respostas IRPF 2026, v1.00 de 23/04/2026 | https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf | É a mesma fonte que o módulo já cita. É a única edição 2026 publicada (lista da Receita consultada em 26/12/2026). |
| **L14754** | Lei 14.754/2023 (Planalto) | https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm | arts. 2º, 3º, 18, 21, 22, 23, 26. |
| **L9249** | Lei 9.249/1995, norma atualizada (Câmara dos Deputados) | https://www2.camara.leg.br/legin/fed/lei/1995/lei-9249-26-dezembro-1995-349062-normaatualizada-pl.pdf | art. 9º, § 2º, com a redação da LC 224/2025 (JCP 17,5% a partir de 1º/1/2026). |
| **CVM-CIA** | Cadastro de companhias abertas, dados abertos da CVM | https://dados.cvm.gov.br/dados/CIA_ABERTA/CAD/DADOS/cad_cia_aberta.csv | CNPJ por código CVM. |
| **CVM-FI** | Registro de fundos e classes (CVM 175), dados abertos da CVM | https://dados.cvm.gov.br/dados/FI/CAD/DADOS/registro_fundo_classe.zip | CNPJ, nome, administrador e campo `Entidade_Investimento` de cada classe. |
| **B3** | APIs públicas de fundos listados da B3 (`GetListFunds`, `GetListedSupplementFunds`) | https://sistemaswebb3-listados.b3.com.br/ | Ticker → nome do fundo e administrador (não devolve CNPJ de ETF). |

**ATENÇÃO, edição 2027:** a declaração do ano-base 2026 (exercício 2027) ainda não tem programa nem P&R (o programa costuma sair em março). Tudo abaixo vem da **edição 2026** (ano-calendário 2025). **Conferir de novo quando sair a edição 2027**, principalmente: (a) a tabela de Bens e Direitos; (b) a ficha de lucros e dividendos, porque a Lei 15.270/2025 criou retenção de 10% sobre dividendos acima de R$ 50 mil por mês de uma mesma empresa e o imposto mínimo das altas rendas a partir de 2026 (P&R 2026, p. 85 e pergunta 176). Para o tamanho da carteira do dono isso não gera imposto, mas a ficha pode mudar de lugar ou ganhar campos.

## 1. Bens e Direitos (grupo e código)

| Item da carteira | Grupo / código | Fonte (ano, página/pergunta) | Trecho literal curto | Status |
|---|---|---|---|---|
| Ações na B3 (15 ações) | **03 / 01** | AJUDA 2026 p. 190 e p. 360-361; TAB | "Grupo 03 - Participações societárias … 01 Ações (inclusive as listadas em bolsa)" | **CONFIRMADO** |
| Cotas de FII (11 com posição + radar) | **07 / 03** | AJUDA 2026 p. 192 e p. 360-361; TAB | "03 Fundos de Investimento Imobiliário (FII) - Lei 8.668/1993" | **CONFIRMADO** |
| ETF de renda fixa da B3 (não há na carteira) | **07 / 08** | AJUDA 2026 p. 192; TAB | "08 Fundos de Índice de Renda Fixa (ETFs) - Lei 13.043/2014, art. 2º" | **CONFIRMADO** |
| ETF de renda variável da B3: **GPUS11, GOLD11, MUND11** | candidato **07 / 06** | TAB e AJUDA 2026 p. 192: única linha de ETF de renda variável na tabela. L14754 art. 18, II: o regime de "entidade de investimento" vale para "ETF, com exceção dos ETFs de Renda Fixa" | "06 FIP - Entidade de investimento, FIDC - …, ETF - Entidade de investimento - Lei 14.754/2023" | **A CONFERIR**. Motivo: pela L14754 art. 26, ETF que **não** for entidade de investimento cai no come-cotas (art. 17), e o código seria 07 / 01. No registro da CVM (CVM-FI), o campo `Entidade_Investimento` dos três ETFs está **em branco**. Fecha com o informe de rendimentos do administrador (BTG DTVM para GPUS11/MUND11, BNP Paribas para GOLD11) ou com o regulamento. Pista (não é fonte final): B3 Bora Investir, 26/03/2026, indica 07 / 06. Os códigos "07 / 09" que XP e Nubank ainda citam **não existem** na tabela 2026. |
| ETF no exterior em conta no exterior: **SPHQ, VOO** | candidato **07 / 99** com país **249 – Estados Unidos** | TAB e AJUDA 2026 p. 192 e p. 360-361 | "99 Fundos de Investimento no Exterior - Lei 14.754/2023, arts. 2º a 14" | **A CONFERIR**. Há um conflito na própria AJUDA, p. 221: "As entidades no exterior que não sejam consideradas entidades controladas … devem ser incluídas no 'Grupo 04 - Aplicações e Investimentos', 'Código 99 - Outras aplicações e investimentos'", e a p. 224 diz que entidades incluem "os fundos de investimento". O texto do código 07 / 99 é o mais específico. O Fisco precisa decidir entre 07 / 99 e 04 / 99. |
| Tesouro Direto (Tesouro IPCA+ 2032) | **04 / 02** | AJUDA 2026 p. 116 e p. 191; TAB | "02 Títulos públicos e privados sujeitos à tributação (Tesouro Direto, CDB, RDB e Outros)" | **CONFIRMADO**. Atenção: o código **mudou** em relação às tabelas antigas, então guias de 2022-2023 que ainda falam em 04 / 01 estão desatualizados. O CNPJ é obrigatório no código 04 / 02 (AJUDA p. 183), mas a Receita não diz se é o do Tesouro ou o da corretora: **A CONFERIR**. |
| Bitcoin (BTC) | **08 / 01** | P&R 2026 pergunta 473 (p. 219); AJUDA p. 192; TAB | "01 Criptoativo Bitcoin - BTC" | **CONFIRMADO** (bate com o módulo) |
| Conta corrente / conta pagamento no Brasil | **06 / 01** | AJUDA 2026 p. 191; TAB | "01 Depósito em conta corrente ou conta pagamento" | **CONFIRMADO** |
| Saldo parado na corretora no Brasil ("Caixa BTG") | candidato **06 / 01** | AJUDA p. 191 só fala em "conta corrente ou conta pagamento" | — | **A CONFERIR**: a fonte oficial não cita saldo em conta de corretora. Se o "Caixa BTG" for a conta corrente do Banco BTG, vale 06 / 01. |
| Conta corrente no exterior, sem remuneração | **06 / 01** + país | P&R 2026 pergunta 469; AJUDA p. 219 | "deve ser informado na ficha de Bens e Direitos, no Grupo 06 … Código 01 … Informar o País onde a conta está localizada" | **CONFIRMADO** (só se a conta **não** render juros; conta remunerada é aplicação financeira, L14754 art. 3º; ver P&R 474 e 642) |
| BDR (não há na carteira) | **04 / 04** | AJUDA 2026 p. 191; TAB | "04 Ativos negociados em bolsa no Brasil (BDRs, opções e outros - exceto ações e fundos)" | **CONFIRMADO** |
| MUND11, GPUS11, GOLD11 têm código próprio? | **Não.** São fundos de índice brasileiros (CNPJ na CVM), não BDRs. Vão no Grupo 07 (ver linha do ETF de renda variável acima) | CVM-FI; TAB | — | **CONFIRMADO** que não existe código específico. O código dentro do Grupo 07 segue **A CONFERIR** (07 / 06). |
| JCP declarado e ainda não pago em 31/12 | **99 / 07** | TAB; AJUDA p. 360 | "07 Juros Sobre Capital Próprio a receber" | **CONFIRMADO** (o código existe; o módulo hoje não usa) |

**Campos obrigatórios** (AJUDA p. 183-184 e p. 190-192): CNPJ é obrigatório nos Grupos 03, 04 (01, 02, 03, 99), 06 (01, 99) e 07 (todos). "Negociados em Bolsa? Código de Negociação" vale para 03 / 01, 04 / 04 e 07 / 02, 03, 04, 06, 07, 08, 10, 12, 13, 99. País: 105 = Brasil, 249 = Estados Unidos (tabela `paises.xml` do programa). Discriminação no Grupo 07: "CNPJ do fundo / Instituição financeira administradora do fundo, quantidade de quotas".
**Dispensa** (AJUDA p. 189): pode ficar fora de Bens e Direitos o conjunto de ações de uma mesma empresa com custo abaixo de R$ 1.000,00, conta com saldo de até R$ 140,00 e criptoativo de um mesmo tipo com custo abaixo de R$ 5.000,00 (p. 192; P&R 473). É dispensa, não proibição: declarar mesmo assim é permitido.
**Conversão do exterior** (P&R 474; AJUDA p. 219-222): custo pela "cotação de fechamento da moeda estrangeira divulgada para venda pelo Banco Central do Brasil, para a data do fato gerador (aquisição)". O repositório já usa PTAX de venda do dia da compra (SPHQ/VOO, 5,2238 em 02/10/2026): **correto**. Imposto pago lá fora: cotação **de compra** do dia do pagamento (AJUDA p. 222).

## 2. Rendimentos Isentos e Não Tributáveis

| Item | Linha (código) | Fonte | Trecho literal curto | Status |
|---|---|---|---|---|
| Dividendos de ações brasileiras | **09** | AJUDA 2026 p. 87 | "09 - Lucros e dividendos recebidos" | **CONFIRMADO** (também pode ser lançado de dentro do bem 03 / 01, AJUDA p. 87) |
| Rendimentos de FII | **99 – Outros** | AJUDA 2026 p. 111-113 | "É possível informar o valor do rendimento isento … por intermédio da Ficha Bens e Direitos para os seguintes códigos do grupo 07 - Fundos: … 03 - Fundos de Investimento Imobiliário (FII)" (dentro da linha 99 - Outros) | **CONFIRMADO**. A isenção vale com as condições do P&R 738, VII (cotas negociadas só em bolsa/balcão organizado e Lei 11.033, art. 3º, parágrafo único). |
| Ganho em venda de ações com vendas de até R$ 20 mil no mês | **20** | AJUDA 2026 p. 103 | "20 - Ganhos líquidos em operações no mercado à vista de ações … até R$ 20.000,00" | **CONFIRMADO**. Não vale para ETF (mesma página: "às negociações de cotas dos fundos de investimento em índice de ações"). |
| Bonificação em ações | **18** | AJUDA 2026 p. 101 | "18 - Incorporação de reservas ao capital / Bonificações em ações" | **CONFIRMADO** |
| Variação cambial de conta não remunerada no exterior | **99** | AJUDA 2026 p. 112 e p. 219 | "deve ser informado no código '99 - Outros' da ficha Rendimentos Isentos" | **CONFIRMADO** |

Para o Fisco conferir: o arquivo interno `tipoRendIsento.xml` do programa ainda traz "26 - Outros" (versão interna 20200917), mas a AJUDA 2026 lista "99 - Outros", 27 e 28. Considerei a **AJUDA** porque é o texto vigente. Vale abrir o programa e olhar a lista de linhas na tela.

## 3. Rendimentos Sujeitos à Tributação Exclusiva/Definitiva

| Item | Linha (código) | Fonte | Trecho literal curto | Status |
|---|---|---|---|---|
| Juros sobre capital próprio (JCP) | **10** | AJUDA 2026 p. 114 e p. 118 | "10 - Juros sobre capital próprio" | **CONFIRMADO** |
| Alíquota do JCP pago a partir de 1º/1/2026 | **17,5%** | L9249 art. 9º, § 2º (redação da LC 224/2025) | "alíquota de 17,5% … produzindo efeitos a partir de 1º/1/2026" | **CONFIRMADO** (o P&R 2026, pergunta 320, ainda fala em 15% porque trata de 2025) |
| JCP lançado pelo valor líquido? | — | A AJUDA da linha 10 diz só "o valor do rendimento". A linha 06 diz "valores líquidos (rendimentos menos imposto)" | — | **A CONFERIR**. O módulo usa o líquido. A prática do mercado e o informe da fonte pagadora usam o líquido, mas não achei frase oficial específica para o JCP. |
| Rendimentos de aplicações financeiras (Tesouro, ETF RF) | **06** | AJUDA 2026 p. 116 | "06 - Rendimentos de aplicações financeiras" (pode ser lançado do bem 04 / 02) | **CONFIRMADO** |
| Ganho líquido em renda variável (ações tributadas, FII, ETF) | **05** (o programa transporta) | AJUDA 2026 p. 115 | "Transportado pelo programa, ver Demonstrativo de Apuração de Ganhos - Renda Variável" | **CONFIRMADO** |
| Exterior (Lei 14.754) | **12** (o programa transporta) | AJUDA 2026 p. 119 | "12 - Aplicações Financeiras e Lucros e Dividendos no Exterior (Lei 14.754/2023) — Transportado … dos rendimentos líquidos informados na ficha Bens e Direitos" | **CONFIRMADO** |

## 4. Exterior (SPHQ, VOO): onde vão dividendos e ganho de venda

- **Dividendos dos ETFs americanos e ganho na venda:** são lançados **dentro do próprio bem** em Bens e Direitos, no quadro "Aplicação Financeira (R$)", campo "Rendimento ou Perda". O programa calcula 15% e transporta para a Exclusiva, linha 12. Fontes: P&R 2026 pergunta 474 ("No campo 'Rendimento ou Perda' informe o valor do rendimento ou da perda … à alíquota de 15%"); AJUDA p. 119 e p. 222; L14754 art. 2º e art. 3º. **CONFIRMADO.**
- **Não vão na ficha de Isentos:** AJUDA p. 87, item 3 ("não inclua nessa ficha os rendimentos do capital aplicado no exterior … Esses rendimentos devem ser informados na declaração de bens e direitos"). **CONFIRMADO.**
- **Não há isenção de R$ 35 mil nem de R$ 20 mil no exterior** desde 2024: P&R 2026 pergunta 641. **CONFIRMADO.**
- **Perdas** compensam ganhos do exterior no mesmo ano, e o que sobrar vai para os anos seguintes: P&R 474 e 476. **CONFIRMADO.**
- **Imposto retido nos EUA (dividendos):** só abate se houver acordo ou reciprocidade (P&R 474; AJUDA p. 222). Se os EUA se enquadram na reciprocidade é **A CONFERIR** (não achei ato oficial nesta pesquisa).

## 5. DARF

| Situação | Código | Fonte | Status |
|---|---|---|---|
| Ganho líquido em bolsa: ações (vendas acima de R$ 20 mil no mês) e ETF da B3 (sem isenção) | **6015** | P&R 2026 pergunta 730 ("O código … é 6015"); pergunta 707 (ETF de índice sem a isenção de R$ 20 mil); AJUDA p. 307-308 | **CONFIRMADO** (bate com o módulo) |
| Venda de cotas de FII (20%) | **6015** | AJUDA 2026 p. 318-324 (Demonstrativo "Operações em FII ou Fiagro": "o código de recolhimento é 6015") | **CONFIRMADO** |
| Exterior (SPHQ, VOO, Lei 14.754) | **sem DARF mensal**: o imposto entra no saldo da declaração anual; quota ou parcela com **DARF 0211** | P&R 474 e 640 (apuração na DAA); AJUDA p. 34 ("Preenchimento do Darf … O programa informa o Código 0211", quotas do IRPF) | **CONFIRMADO** |
| Bitcoin em corretora no Brasil, vendas acima de R$ 35 mil no mês | **4600** (ganho de capital) | P&R 2026 pergunta 653, item 2 | **CONFIRMADO** |
| Bitcoin em corretora no exterior | regra do exterior (15% na DAA, sem isenção) | P&R 2026 pergunta 653, item 1 | **CONFIRMADO** |
| Tesouro Direto e ETF de renda fixa | IR retido na fonte, sem DARF do investidor | AJUDA p. 116 (linha 06) | **CONFIRMADO** |

## 6. CNPJs das fontes pagadoras e emissoras (conferidos em 26/12/2026)

Ações: CNPJ pelo **código CVM** que já está em `proventos_cadastro.json`, cruzado com CVM-CIA (todas com situação ATIVO). FIIs: CNPJ do repositório procurado em CVM-FI (fundo e classe). ETFs e FI-Infra: ticker → nome e administrador na B3 → mesmo nome e mesmo administrador em CVM-FI.

| Ticker | CNPJ conferido | Fonte | Diverge do repositório? |
|---|---|---|---|
| KLBN4 | 89.637.490/0001-45 | CVM-CIA (cód. 12653, KLABIN S.A.) | não |
| CMIG4 | 17.155.730/0001-64 | CVM-CIA (2453) | não |
| **BBAS3** | **00.000.000/0001-91** | CVM-CIA (1023, BANCO DO BRASIL S.A.) | **SIM**: no repo está `"191"` (zeros à esquerda perdidos) |
| WEGE3 | 84.429.695/0001-11 | CVM-CIA (5410) | não |
| ITSA4 | 61.532.644/0001-15 | CVM-CIA (7617) | não |
| ABEV3 | 07.526.557/0001-00 | CVM-CIA (23264) | não |
| BBDC3 | 60.746.948/0001-12 | CVM-CIA (906) | não |
| VALE3 | 33.592.510/0001-54 | CVM-CIA (4170) | não |
| **EGIE3** | **02.474.103/0001-19** | CVM-CIA (17329, ENGIE BRASIL ENERGIA S.A.) | **SIM**: no repo está `"2474103000119"` (13 dígitos) |
| FLRY3 | 60.840.055/0001-31 | CVM-CIA (21881) | não |
| PSSA3 | 02.149.205/0001-69 | CVM-CIA (16659) | não |
| PETR4 | 33.000.167/0001-01 | CVM-CIA (9512) | não |
| BBSE3 | 17.344.597/0001-94 | CVM-CIA (23159) | não |
| SAPR4 | 76.484.013/0001-45 | CVM-CIA (18627) | não |
| **ALUP4** | **08.364.948/0001-38** | CVM-CIA (21490, ALUPAR INVESTIMENTO S/A) | **SIM**: no repo está `"8364948000138"` (13 dígitos) |
| RBVA11 | 15.576.907/0001-70 | CVM-FI | não |
| KNRI11 | 12.005.956/0001-65 | CVM-FI | não |
| HGLG11 | 11.728.688/0001-47 | CVM-FI | não |
| JSRE11 | 13.371.132/0001-71 | CVM-FI | não |
| HGRE11 | 09.072.017/0001-29 | CVM-FI | não |
| LVBI11 | 30.629.603/0001-18 | CVM-FI | não (incorporado ao HGLG11, quantidade 0) |
| BTLG11 | 11.839.593/0001-09 | CVM-FI | não |
| PMLL11 | 26.499.833/0001-32 | CVM-FI | não |
| HSLG11 | 32.903.621/0001-71 | CVM-FI | não |
| HGBS11 | 08.431.747/0001-06 | CVM-FI | não |
| ALZR11 | 28.737.771/0001-85 | CVM-FI | não |
| XPML11 | 28.757.546/0001-00 | CVM-FI | não (radar) |
| HGRU11 | 29.641.226/0001-53 | CVM-FI | não (radar) |
| HGCR11 | 11.160.521/0001-22 | CVM-FI | não (radar) |
| AFHI11 | 36.642.293/0001-58 | CVM-FI | não (radar) |
| KNSC11 | 35.864.448/0001-38 | CVM-FI | não (radar) |
| KNCR11 | 16.706.958/0001-32 | CVM-FI | não (radar) |
| **GPUS11** | **60.832.345/0001-33** | B3: GPUS = "INVESTO GP ETF S&P 500 FUNDO DE ÍNDICE", administrador BTG Pactual DTVM → CVM-FI com o mesmo nome e administrador | **SIM, falta**: ETFs não estão no `proventos_cadastro.json` (o módulo avisa "CNPJ não informado") |
| **GOLD11** | **37.985.763/0001-49** | B3: GOLD = "TREND ETF LBMA OURO CLASSE DE ÍNDICE INVESTIMENTO NO EXTERIOR", administrador BNP Paribas → CVM-FI com o mesmo nome e administrador | **SIM, falta** |
| **MUND11** | **69.122.962/0001-10** | B3: MUND = "INVESTO FTSE GLOBAL ALL CAP FUNDO DE ÍNDICE", administrador BTG Pactual DTVM → CVM-FI com o mesmo nome e administrador | **SIM, falta** |
| CDII11 | 48.973.783/0001-16 | B3 (FI-Infra "SPARTA INFRA CDI FIC FI INFRA RENDA FIXA CP") → CVM-FI (Sparta Infra CDI FIC, BTG DTVM); o mesmo CNPJ está no relatório do gestor citado em `fii_indexadores.json` | **SIM, falta**: está `null` no cadastro (radar, quantidade 0) |
| JURO11 | 42.730.834/0001-00 | B3 ("SPARTA INFRA FIC FI INFRA RENDA FIXA CP") → CVM-FI (Sparta Infra FIC); o mesmo CNPJ está em `fii_indexadores.json` | **SIM, falta**: `null` (radar) |
| IFRI11 | 53.556.099/0001-79 | B3 ("ITAÚ FIC FI INVEST FINAN INFRA CDI RF CRED PRIV") → CVM-FI (Itaú FIC … Infraestr CDI, Intrag); o mesmo CNPJ está em `fii_indexadores.json` | **SIM, falta**: `null` (monitorado) |
| SPHQ, VOO | sem CNPJ (fundos americanos) | — | não se aplica. No exterior a Receita não pede CNPJ: pede país e discriminação. |
| Tesouro IPCA+ 2032 / BTC | **A CONFERIR**: a Receita não diz qual CNPJ usar no Tesouro (Tesouro Nacional ou corretora custodiante). No BTC pede o CNPJ da empresa onde está custodiado. | AJUDA p. 183 e p. 192 | — |

**Efeito prático das 3 divergências (BBAS3, EGIE3, ALUP4):** o `app.js` (função `irCnpjs`, linha ~1913) só formata quando há 14 dígitos. Então o app mostra "191", "2474103000119" e "8364948000138" do jeito que estão, e o dono copiaria um CNPJ errado para a declaração. A correção é na **fonte**: gravar os 14 dígitos como texto em `proventos_cadastro.json` (`00000000000191`, `02474103000119`, `08364948000138`) e, de preferência, o gerador (`saida/proventos_auditoria/gerar_cadastro.js`) completar com zeros à esquerda. Por regra, não mexi em nenhum desses arquivos.

## 7. Recomendações ao CEO (só depois do Fisco conferir)

1. Em `imposto_renda.js` → `CODIGOS`: acoes 03/01, fiis 07/03, tesouro 04/02, cripto 08/01. **Separar `etfs` em dois**, porque o mesmo código não serve para as duas coisas: ETF da B3 (BRL, candidato 07/06) e ETF no exterior (USD, candidato 07/99, país 249). Hoje o módulo usa um código só para a classe `etfs`.
2. `CODIGOS_RENDA`: dividendo 09, fii 99 ("Outros"), jcp 10. Acrescentar o caso de JCP a receber (Bens 99/07), se o livro de proventos tiver JCP com data-com até 31/12 e pagamento no ano seguinte.
3. Saldos em conta: 06/01 com o CNPJ da instituição. Conferir antes se o "Caixa BTG" é conta corrente do banco ou saldo na corretora.
4. Exterior: mostrar o rendimento ou ganho dentro do bem (quadro "Aplicação Financeira"), nunca em Isentos; sem DARF mensal (DARF 0211 junto com a declaração).
5. Comentário do módulo: trocar "dolar PTAX da compra" por "PTAX de venda do BCB na data da compra" (P&R 474). O dado já está certo, só a descrição pode confundir.
6. CNPJs: corrigir os 3 com zeros perdidos e cadastrar GPUS11, GOLD11, MUND11 (e CDII11/JURO11/IFRI11 para quando entrarem).

```json
{"codigosBens":{"acoes":{"grupo":"03","codigo":"01","fonte":"Ajuda do Programa IRPF 2026 (IRPF2026-1.5.zip, help/AjudaIRPF.pdf) p.190 e p.360 + lib/resources/tipoBens.xml v20260305; consultado 2026-12-26"},"fiis":{"grupo":"07","codigo":"03","fonte":"Ajuda IRPF 2026 p.192 e p.360 + tipoBens.xml v20260305"},"etfRendaFixaB3":{"grupo":"07","codigo":"08","fonte":"Ajuda IRPF 2026 p.192 + tipoBens.xml v20260305"},"etfRendaVariavelB3":{"grupo":null,"codigo":null,"candidato":"07/06 (ETF - Entidade de investimento - Lei 14.754/2023); alternativa 07/01 se o ETF nao for entidade de investimento (Lei 14.754 art.26)","fonte":"tipoBens.xml v20260305; Lei 14.754 art.18 II e art.26; CVM registro_classe campo Entidade_Investimento em branco para GPUS11/GOLD11/MUND11"},"etfExterior":{"grupo":null,"codigo":null,"candidato":"07/99 (Fundos de Investimento no Exterior - Lei 14.754/2023), pais 249; conflito com Ajuda p.221 (04/99)","fonte":"tipoBens.xml v20260305; Ajuda IRPF 2026 p.192, p.221, p.224"},"tesouro":{"grupo":"04","codigo":"02","fonte":"Ajuda IRPF 2026 p.116 e p.191 + tipoBens.xml v20260305 ('Titulos publicos e privados sujeitos a tributacao (Tesouro Direto, CDB, RDB e Outros)')"},"cripto":{"grupo":"08","codigo":"01","fonte":"P&R IRPF 2026 v1.00 pergunta 473 (p.219); Ajuda IRPF 2026 p.192; tipoBens.xml"},"contaCorrenteBrasil":{"grupo":"06","codigo":"01","fonte":"Ajuda IRPF 2026 p.191 + tipoBens.xml"},"contaCorrenteExteriorNaoRemunerada":{"grupo":"06","codigo":"01","fonte":"P&R IRPF 2026 pergunta 469; Ajuda IRPF 2026 p.219 (informar pais)"},"saldoCorretoraBrasil":{"grupo":null,"codigo":null,"candidato":"06/01","fonte":"nao citado na fonte oficial"},"bdr":{"grupo":"04","codigo":"04","fonte":"Ajuda IRPF 2026 p.191 + tipoBens.xml"},"jcpAReceber":{"grupo":"99","codigo":"07","fonte":"tipoBens.xml v20260305; Ajuda IRPF 2026 p.360"}},"codigosRenda":{"dividendo":{"ficha":"Rendimentos Isentos e Nao Tributaveis","codigo":"09","fonte":"Ajuda IRPF 2026 p.87"},"fii":{"ficha":"Rendimentos Isentos e Nao Tributaveis","codigo":"99","fonte":"Ajuda IRPF 2026 p.111-113 (linha 99 Outros, via bem 07/03); P&R 2026 pergunta 738 VII"},"jcp":{"ficha":"Rendimentos Sujeitos a Tributacao Exclusiva/Definitiva","codigo":"10","fonte":"Ajuda IRPF 2026 p.114 e p.118","aliquota2026":"17,5% (Lei 9.249 art.9 par.2, redacao LC 224/2025, efeitos 01/01/2026)","valorLiquido":null},"ganhoAcoesAte20mil":{"ficha":"Rendimentos Isentos e Nao Tributaveis","codigo":"20","fonte":"Ajuda IRPF 2026 p.103"},"bonificacao":{"ficha":"Rendimentos Isentos e Nao Tributaveis","codigo":"18","fonte":"Ajuda IRPF 2026 p.101"},"aplicacoesFinanceiras":{"ficha":"Rendimentos Sujeitos a Tributacao Exclusiva/Definitiva","codigo":"06","fonte":"Ajuda IRPF 2026 p.116"},"exteriorLei14754":{"ficha":"Bens e Direitos (quadro Aplicacao Financeira, campo Rendimento ou Perda) -> Exclusiva linha 12 transportada","codigo":"12","fonte":"P&R 2026 pergunta 474; Ajuda IRPF 2026 p.119 e p.222"}},"darf":{"rendaVariavelAcoesEtfB3":{"codigo":"6015","fonte":"P&R IRPF 2026 pergunta 730; pergunta 707; Ajuda p.307-308"},"fii":{"codigo":"6015","fonte":"Ajuda IRPF 2026 p.318-324 (Operacoes em FII ou Fiagro)"},"exterior":{"codigo":"0211","obs":"sem DARF mensal; imposto de 15% entra na declaracao anual (quota/parcela do IRPF)","fonte":"P&R 2026 perguntas 474 e 640; Ajuda IRPF 2026 p.34"},"criptoBrasilAcima35mil":{"codigo":"4600","fonte":"P&R IRPF 2026 pergunta 653 item 2"}},"cnpjs":{"KLBN4":{"cnpj":"89637490000145","fonte":"CVM cad_cia_aberta cod 12653"},"CMIG4":{"cnpj":"17155730000164","fonte":"CVM cad_cia_aberta cod 2453"},"BBAS3":{"cnpj":"00000000000191","fonte":"CVM cad_cia_aberta cod 1023","divergeRepo":"repo tem '191'"},"WEGE3":{"cnpj":"84429695000111","fonte":"CVM cad_cia_aberta cod 5410"},"ITSA4":{"cnpj":"61532644000115","fonte":"CVM cad_cia_aberta cod 7617"},"ABEV3":{"cnpj":"07526557000100","fonte":"CVM cad_cia_aberta cod 23264"},"BBDC3":{"cnpj":"60746948000112","fonte":"CVM cad_cia_aberta cod 906"},"VALE3":{"cnpj":"33592510000154","fonte":"CVM cad_cia_aberta cod 4170"},"EGIE3":{"cnpj":"02474103000119","fonte":"CVM cad_cia_aberta cod 17329","divergeRepo":"repo tem '2474103000119'"},"FLRY3":{"cnpj":"60840055000131","fonte":"CVM cad_cia_aberta cod 21881"},"PSSA3":{"cnpj":"02149205000169","fonte":"CVM cad_cia_aberta cod 16659"},"PETR4":{"cnpj":"33000167000101","fonte":"CVM cad_cia_aberta cod 9512"},"BBSE3":{"cnpj":"17344597000194","fonte":"CVM cad_cia_aberta cod 23159"},"SAPR4":{"cnpj":"76484013000145","fonte":"CVM cad_cia_aberta cod 18627"},"ALUP4":{"cnpj":"08364948000138","fonte":"CVM cad_cia_aberta cod 21490","divergeRepo":"repo tem '8364948000138'"},"RBVA11":{"cnpj":"15576907000170","fonte":"CVM registro_fundo_classe"},"KNRI11":{"cnpj":"12005956000165","fonte":"CVM registro_fundo_classe"},"HGLG11":{"cnpj":"11728688000147","fonte":"CVM registro_fundo_classe"},"JSRE11":{"cnpj":"13371132000171","fonte":"CVM registro_fundo_classe"},"HGRE11":{"cnpj":"09072017000129","fonte":"CVM registro_fundo_classe"},"LVBI11":{"cnpj":"30629603000118","fonte":"CVM registro_fundo_classe"},"BTLG11":{"cnpj":"11839593000109","fonte":"CVM registro_fundo_classe"},"PMLL11":{"cnpj":"26499833000132","fonte":"CVM registro_fundo_classe"},"HSLG11":{"cnpj":"32903621000171","fonte":"CVM registro_fundo_classe"},"HGBS11":{"cnpj":"08431747000106","fonte":"CVM registro_fundo_classe"},"ALZR11":{"cnpj":"28737771000185","fonte":"CVM registro_fundo_classe"},"XPML11":{"cnpj":"28757546000100","fonte":"CVM registro_fundo_classe"},"HGRU11":{"cnpj":"29641226000153","fonte":"CVM registro_fundo_classe"},"HGCR11":{"cnpj":"11160521000122","fonte":"CVM registro_fundo_classe"},"AFHI11":{"cnpj":"36642293000158","fonte":"CVM registro_fundo_classe"},"KNSC11":{"cnpj":"35864448000138","fonte":"CVM registro_fundo_classe"},"KNCR11":{"cnpj":"16706958000132","fonte":"CVM registro_fundo_classe"},"GPUS11":{"cnpj":"60832345000133","fonte":"B3 GetListFunds (GPUS = INVESTO GP ETF S&P 500 FUNDO DE INDICE, adm BTG DTVM) x CVM registro_fundo_classe","divergeRepo":"ausente no cadastro"},"GOLD11":{"cnpj":"37985763000149","fonte":"B3 GetListFunds (GOLD = TREND ETF LBMA OURO, adm BNP Paribas) x CVM registro_fundo_classe","divergeRepo":"ausente no cadastro"},"MUND11":{"cnpj":"69122962000110","fonte":"B3 GetListFunds (MUND = INVESTO FTSE GLOBAL ALL CAP FUNDO DE INDICE, adm BTG DTVM) x CVM registro_fundo_classe","divergeRepo":"ausente no cadastro"},"CDII11":{"cnpj":"48973783000116","fonte":"B3 GetListFunds FI-Infra x CVM registro_fundo_classe x relatorio do gestor (fii_indexadores.json)","divergeRepo":"null no cadastro"},"JURO11":{"cnpj":"42730834000100","fonte":"B3 GetListFunds FI-Infra x CVM registro_fundo_classe x relatorio do gestor (fii_indexadores.json)","divergeRepo":"null no cadastro"},"IFRI11":{"cnpj":"53556099000179","fonte":"B3 GetListFunds FI-Infra x CVM registro_fundo_classe x relatorio do gestor (fii_indexadores.json)","divergeRepo":"null no cadastro"},"TESOURO":{"cnpj":null,"fonte":"Receita nao define (Tesouro Nacional x corretora)"}}}
```

## FIM DO PARECER
