# Parecer — Fisco (Conferente Tributário) — 26/12/2026

**Pedido do dono:** deixar certos todos os códigos do Imposto de Renda usados em `imposto_renda.js`.
**Como trabalhei:** levantamento independente, sem ler o trabalho do Leao. Usei só fonte oficial. Tudo foi baixado e lido em 26/12/2026, nada veio de memória. Blog e corretora não entram como fonte.

## Fontes oficiais usadas (consultadas em 26/12/2026)

| # | Documento | Onde | Observação |
|---|---|---|---|
| F1 | **Programa IRPF 2026 v1.5** (Receita Federal), arquivo multiplataforma `IRPF2026-1.5.zip`. Dentro dele: `lib/resources/tipoBens.xml` (tabela oficial de grupos/códigos de Bens e Direitos, `VIGENCIA="20260305"`) | https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip (link da página oficial https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/download/pgd/dirpf) | É a tabela que o próprio programa usa |
| F2 | **Ajuda do Programa IRPF 2026** (`IRPF2026/help/AjudaIRPF.pdf`, 425 p.), dentro do mesmo zip | idem F1 | Página citada no formato "p. X de 425" |
| F3 | **Perguntas e Respostas IRPF 2026**, v1.00 de 23/04/2026 | https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf | A página oficial de edições (consultada em 26/12/2026) **não tem P&R IRPF 2027 nem versão mais nova que a v1.00** |
| F4 | Lei nº 14.754/2023 (Planalto) | https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm | arts. 2º, 3º, 18, 22 e 26 |
| F5 | CVM, Dados Abertos: cadastro de companhias abertas `cad_cia_aberta.csv` (Last-Modified 25/12/2026) | https://dados.cvm.gov.br/dados/CIA_ABERTA/CAD/DADOS/cad_cia_aberta.csv | CNPJ das 15 ações |
| F6 | CVM, Dados Abertos: informe mensal de FII 2026 (`inf_mensal_fii_geral_2026.csv`, referência 11/2026) | https://dados.cvm.gov.br/dados/FII/DOC/INF_MENSAL/DADOS/inf_mensal_fii_2026.zip | CNPJ × ISIN dos FIIs |
| F7 | CVM, Dados Abertos: registro de fundos e classes (RCVM 175) | https://dados.cvm.gov.br/dados/FI/CAD/DADOS/registro_fundo_classe.zip | ETFs e FI-Infra |
| F8 | B3, Fundos Listados (API pública do site da B3): `fundsListedProxy/Search/GetListFunds` + `GetDetailFund` | https://sistemaswebb3-listados.b3.com.br/fundsListedPage/ | ticker → CNPJ, conferido contra F6/F7 |

**Edição usada:** a declaração de 2027 (ano-base 2026) ainda não tem programa nem P&R publicados (eles saem por volta de março de 2027). Usei o **programa IRPF 2026 v1.5 e o P&R IRPF 2026 v1.00**, que tratam do ano-calendário 2025. **Quando sair o IRPF 2027, conferir de novo:** a Lei 15.270/2025 mudou a tributação de dividendos a partir de 2026 (P&R 2026, perguntas 144 e 176, p. 86 e 98), e a tabela pode ganhar linhas novas.

## 1. Bens e Direitos

| Item | Grupo/Código | Fonte | Trecho literal (curto) | Status |
|---|---|---|---|---|
| Ações na B3 (KLBN4, CMIG4… ALUP4) | **03 / 01** | F1 `tipoBens.xml`; F2 p. 87 (Atenção 2), p. 118, p. 184 | `COL1="1" COL2="Ações (inclusive as listadas em bolsa)" … COL4="3" COL5="Participações Societárias"` | **CONFIRMADO** |
| Cotas de FII | **07 / 03** | F1; F2 p. 113 (Atenção 4), p. 184, p. 192 | `COL1="3" COL2="Fundos de Investimento Imobiliário (FII) - Lei 8.668/1993" COL4="7" COL5="Fundos"` | **CONFIRMADO** |
| ETF da B3 de ações/índice (MUND11, GPUS11, GOLD11) | **07 / 06** | F1; F2 p. 184 e p. 192; F4 art. 18, II e art. 22; F7 (os três registrados na CVM como tipo **FIIM**, Fundo de Investimento em Índice de Mercado) | `COL1="6" COL2="FIP - Entidade de investimento, FIDC - … ETF - Entidade de investimento - Lei 14.754/2023"` | **CONFIRMADO** (é o único código da tabela de 2026 para ETF que não é de renda fixa; o 07/08 é só para ETF de Renda Fixa da Lei 13.043). Ressalva: o código vale para ETF que é "entidade de investimento" (Lei 14.754 art. 18). Conferir no informe de rendimentos do administrador de cada ETF |
| ETF de renda fixa (não temos) | 07 / 08 | F1 | `Fundos de Índice de Renda Fixa (ETFs) - Lei 13.043/2014, art. 2º` | CONFIRMADO (só para referência) |
| ETF no exterior em conta no exterior (SPHQ, VOO) | **null** (pode ser 07/99 ou 04/99) | F1: `COL1="99" COL2="Fundos de Investimento no Exterior - Lei 14.754/2023, arts. 2º a 14" COL4="7"`; F2 p. 221: "As entidades no exterior que não sejam consideradas entidades controladas … devem ser incluídas no 'Grupo 04 - Aplicações e Investimentos', 'Código 99'"; F3 perg. 474 (p. 222): declarar "no respectivo Grupo e Código" | Os textos oficiais apontam dois caminhos e nenhum cita ETF estrangeiro pelo nome | **A CONFERIR**. Minha leitura: o mais provável é **07/99**, porque cota de fundo é "aplicação financeira" (F3 perg. 474) e o código 07/99 é o de fundo no exterior. Mas não tenho trecho oficial que diga isso com todas as letras. Em qualquer dos dois códigos o bem vai com País = EUA, valor em US$ e câmbio na Discriminação, e com o quadro "Aplicação Financeira (R$)" preenchido |
| Tesouro Direto (Tesouro IPCA+ 2032) | **04 / 02** | F1; F2 p. 117 (Atenção 1), p. 191 | `COL1="2" COL2="Títulos públicos e privados sujeitos à tributação (Tesouro Direto, CDB, RDB e Outros)" COL4="4"` | **CONFIRMADO** (o módulo hoje diz que o código "NÃO consta": consta) |
| Bitcoin | **08 / 01** | F1; F3 perg. 473 (p. 219); F2 p. 183 | `COL1="1" COL2="Criptoativo Bitcoin - BTC" COL4="8"`; P&R: "Grupo 08 – Criptoativos … Código 01 … Criptomoeda Bitcoin - BTC" | **CONFIRMADO**. Obs.: no Brasil só é obrigatório declarar quando o custo de aquisição for ≥ R$ 5.000,00 (F3 perg. 473). Com corretora (custódia de terceiro), o CNPJ do custodiante é obrigatório (F2 p. 183) |
| Saldo em conta-corrente/conta pagamento no Brasil | **06 / 01** | F1; F2 p. 183 e p. 191 | `COL1="1" COL2="Depósito em conta corrente ou conta pagamento" COL4="6"`; obrigatório se o saldo em 31/12 for "maior que R$ 140,00" | **CONFIRMADO** |
| Saldo parado na corretora (ex.: "Caixa BTG") | null | F1 tem 06/01 e 06/99 ("Outros depósitos à vista") | Nenhum texto oficial fala de saldo em corretora | **A CONFERIR**. O código depende do tipo de conta no extrato: conta-corrente/pagamento = 06/01 |
| Depósito não remunerado em conta no exterior | **06 / 01** + País | F3 perg. 469 (p. 217) | "deve ser informado na ficha de Bens e Direitos, no Grupo 06 – Depósito à Vista e Numerário e no Código 01" | **CONFIRMADO**. Se a conta render juros, vira aplicação financeira no exterior (F3 perg. 474) |
| FI-Infra (CDII11, JURO11, IFRI11; só radar, saldo 0) | 07 / 10 | F1 | `Fundos de Infraestrutura, FIDC e outros Fundos de Investimento (alíquota 0%) - Lei 12.431/2011 arts. 2º e 3º` | CONFIRMADO o texto da tabela. Só interessa se o dono comprar |
| JCP creditado e ainda não pago em 31/12 | 99 / 07 | F1; F2 p. 193 | `Juros Sobre Capital Próprio a receber` | CONFIRMADO (o módulo não usa) |

**Campos obrigatórios (F2 p. 183–184):** o CNPJ é obrigatório em 03/01, 04/02, 06/01, 07/03, 07/06, 07/10 e 08/01 (quando não é autocustódia). Para 03/01, 07/03 e 07/06 negociados em bolsa, o programa pede também o **"Código de Negociação"** (o ticker).

## 2. Rendimentos Isentos e Não Tributáveis

| Item | Código | Fonte | Trecho literal | Status |
|---|---|---|---|---|
| Dividendos de ações da B3 | **09** | F2 p. 75 (lista) e p. 87 | "09 - Lucros e dividendos recebidos"; "É possível informar o valor do rendimento isento por intermédio da Ficha Bens e Direitos para o código 01 - Ações … do grupo 03" | **CONFIRMADO** |
| Rendimentos de FII | **99 – Outros** | F2 p. 76 (lista), p. 111–113 (Atenção 4); F3 perg. 469 (p. 217) mostra que o "99 – Outros" existe em 2026 | "É possível informar o valor do rendimento isento de fonte por intermédio da Ficha Bens e Direitos para os seguintes códigos do grupo 07 - Fundos: … 03 - Fundos de Investimento Imobiliário (FII)" (dentro do item 99 - Outros) | **CONFIRMADO**. Na prática, lança-se pelo botão de rendimento do próprio bem 07/03, que cai em "99 – Outros" com CNPJ do fundo. **Cuidado:** o arquivo `tipoRendIsento.xml` do programa é antigo (`VIGENCIA="20200917"`) e ainda traz "26 – Outros". A Ajuda de 2026 e o P&R 2026 usam **99**. Vale a Ajuda |
| Venda de ações até R$ 20.000,00 no mês (ganho isento) | 20 | F2 p. 76 | "20 - Ganhos líquidos em operações no mercado à vista de ações negociadas em bolsa de valores nas alienações realizadas até R$ 20.000,00" | CONFIRMADO (o módulo não preenche hoje) |
| Bonificação em ações | 18 | F2 p. 75 | "18 - Incorporação de reservas ao capital / Bonificações em ações" | CONFIRMADO (referência) |

## 3. Rendimentos Sujeitos à Tributação Exclusiva/Definitiva

| Item | Código | Fonte | Trecho literal | Status |
|---|---|---|---|---|
| JCP (valor líquido) | **10** | F2 p. 114 (lista) e p. 118; F1 `tipoRendTributExclusiva.xml` (`COL1="10" COL2="Juros sobre capital próprio"`) | "10 - Juros sobre capital próprio … informe o número de inscrição no CNPJ da fonte pagadora, o nome dela e o valor do rendimento" | **CONFIRMADO** |
| Tesouro Direto (juros em venda, resgate ou vencimento) | 06 | F2 p. 116–117 | "06 - Rendimentos de aplicações financeiras … Grupo 04 … Código 02 - Títulos públicos e privados sujeitos à tributação (Tesouro Direto…)" | CONFIRMADO (só se houver venda ou resgate no ano) |
| Ganhos líquidos em bolsa/FII | 05 (o programa transporta do Demonstrativo de Renda Variável) | F2 p. 116 | "Transportado pelo programa, ver Demonstrativo de Apuração de Ganhos - Renda Variável … e Operações em FII ou Fiagro" | CONFIRMADO |
| Exterior (Lei 14.754) | 12 (o programa transporta da ficha Bens e Direitos) | F2 p. 114 e p. 119 | "12 – Aplicações Financeiras e Lucros e Dividendos no Exterior (Lei 14.754/2023) — Transportado pelo programa … informados na ficha Bens e Direitos" | **CONFIRMADO** |

## 4. Exterior (SPHQ, VOO): onde declarar rendimentos e ganhos

- **CONFIRMADO (F4 art. 2º, §1º; F3 perg. 474, p. 222; F2 p. 221–222):** dividendos, ganho na venda e variação cambial **não** vão nas fichas Isentos/Exclusiva digitados à mão. Eles entram **na ficha Bens e Direitos do próprio ETF**, no quadro **"Aplicação Financeira (R$)"**, campos **"Rendimento ou Perda"** e **"Imposto pago no Exterior"** (o imposto retido nos EUA só é dedutível dentro das regras de acordo ou reciprocidade, IN RFB 2.180/2024 art. 12). O programa leva o total para a linha 12 da Exclusiva e aplica **15% no ajuste anual**.
  - Lei 14.754, art. 2º §1º: "ficarão sujeitos à incidência do IRPF, no ajuste anual … à alíquota de 15%".
  - P&R perg. 474: "variação cambial … dividendos e ganhos em negociações no mercado secundário, inclusive ganhos na venda de ações … em bolsa de valores no exterior".
- Custo em reais pelo dólar **de venda** (PTAX) do BCB da data da compra (F3 perg. 474: "cotação de fechamento da moeda estrangeira divulgada para venda pelo BCB … para a data do fato gerador (aquisição)"). **Divergência possível no módulo:** a CLAUDE.md descreve o campo `cambio` como "dólar PTAX da compra" sem dizer se é a cotação de compra ou a de venda. A regra oficial é a cotação de **venda**. Já o imposto pago no exterior usa a cotação de **compra** (F2 p. 222). Vale checar no código.
- Perdas no exterior compensam só rendimentos do exterior (F3 perg. 474 / perg. 476).

## 5. DARF

| Item | Código | Fonte | Trecho literal | Status |
|---|---|---|---|---|
| Ganho em ações/ETF na B3 (venda mensal) | **6015** | F3 perg. 730 (p. 334); F2 p. 308 | "O código a ser utilizado no … (Darf) para pagamento desse tributo é 6015" | **CONFIRMADO** |
| Ganho na venda de cotas de FII (20%) | **6015** (o mesmo) | F2 p. 324–325 ("Operações em FII ou Fiagro") | "O imposto vence no último dia útil do mês subsequente … e o código de recolhimento é 6015" | **CONFIRMADO** |
| Exterior (Lei 14.754) | **sem DARF mensal**. O imposto é apurado na declaração e pago na quota/saldo da DAA, **código 0211** | F4 art. 2º §1º ("no ajuste anual"); F2 p. 34 ("Código da Receita — O programa informa o Código 0211") | — | **CONFIRMADO** |
| Ganho de capital de bem no exterior que não é aplicação financeira | 8523 (não se aplica à carteira) | F2 p. 199 | "código 8523 - Ganho de Capital de bens ou direitos e/ou aplicações financeiras adquiridos em moeda estrangeira" | Referência |

## 6. CNPJs da carteira (conferidos em 26/12/2026)

As ações vêm da CVM (F5, só companhias com SIT = ATIVO). Os FIIs vêm da B3 (F8) e batem com o CNPJ do informe mensal da CVM de 11/2026 (F6). ETFs e FI-Infra vêm da B3 (F8) e batem com o registro de fundos da CVM (F7). **Ação ON e PN da mesma empresa têm um CNPJ só** (KLBN4, SAPR4 e ALUP4 usam o CNPJ da companhia).

| Ticker | CNPJ | Nome oficial | Fonte |
|---|---|---|---|
| KLBN4 | 89.637.490/0001-45 | KLABIN S.A. (CVM 12653) | F5 |
| CMIG4 | 17.155.730/0001-64 | CIA ENERG MINAS GERAIS - CEMIG (CVM 2453) | F5 |
| BBAS3 | 00.000.000/0001-91 | BANCO DO BRASIL S.A. (CVM 1023) | F5 |
| WEGE3 | 84.429.695/0001-11 | WEG SA (CVM 5410) | F5 |
| ITSA4 | 61.532.644/0001-15 | ITAUSA S.A. (CVM 7617) | F5 |
| ABEV3 | 07.526.557/0001-00 | AMBEV S.A. (CVM 23264) | F5 |
| BBDC3 | 60.746.948/0001-12 | BANCO BRADESCO S.A. (CVM 906) | F5 |
| VALE3 | 33.592.510/0001-54 | VALE S.A. (CVM 4170) | F5 |
| EGIE3 | 02.474.103/0001-19 | ENGIE BRASIL ENERGIA S.A. (CVM 17329) | F5 |
| FLRY3 | 60.840.055/0001-31 | FLEURY SA (CVM 21881) | F5 |
| PSSA3 | 02.149.205/0001-69 | PORTO SEGURO SA (CVM 16659) | F5 |
| PETR4 | 33.000.167/0001-01 | PETRÓLEO BRASILEIRO S.A. - PETROBRAS (CVM 9512) | F5 |
| BBSE3 | 17.344.597/0001-94 | BB SEGURIDADE PARTICIPAÇÕES S.A. (CVM 23159) | F5 |
| SAPR4 | 76.484.013/0001-45 | CIA. DE SANEAMENTO DO PARANÁ - SANEPAR (CVM 18627) | F5 |
| ALUP4 | 08.364.948/0001-38 | ALUPAR INVESTIMENTO S/A (CVM 21490) | F5 |
| HGLG11 | 11.728.688/0001-47 | PÁTRIA LOG - FII - RESP. LIMITADA | F8 = F6 |
| LVBI11 | 30.629.603/0001-18 | FII VBI LOGÍSTICO - RESP. LIMITADA (na B3 sem código de negociação ativo: incorporado ao HGLG11) | F8 = F6 |
| BTLG11 | 11.839.593/0001-09 | BTG PACTUAL LOGÍSTICA FII RL | F8 = F6 |
| HGRE11 | 09.072.017/0001-29 | PATRIA ESCRITÓRIOS - FII - RL | F8 = F6 |
| XPML11 | 28.757.546/0001-00 | XP MALLS FII | F8 = F6 |
| HGRU11 | 29.641.226/0001-53 | PÁTRIA RENDA URBANA - FII - RL | F8 = F6 |
| HGBS11 | 08.431.747/0001-06 | HEDGE BRASIL SHOPPING FII RL | F8 = F6 |
| PMLL11 | 26.499.833/0001-32 | PATRIA MALLS FII - RL (na CVM o ISIN ainda é o antigo, BRMALLCTF007) | F8 = F6 |
| RBVA11 | 15.576.907/0001-70 | RIO BRAVO RENDA VAREJO FII RL | F8 = F6 |
| KNRI11 | 12.005.956/0001-65 | KINEA RENDA IMOBILIÁRIA FII RL | F8 = F6 |
| HSLG11 | 32.903.621/0001-71 | HSI LOGÍSTICA FII RL | F8 = F6 |
| JSRE11 | 13.371.132/0001-71 | JS REAL ESTATE MULTIGESTÃO FII - RL | F8 = F6 |
| ALZR11 | 28.737.771/0001-85 | ALIANZA TRUST RENDA IMOBILIÁRIA - FII RL | F8 = F6 |
| HGCR11 | 11.160.521/0001-22 | PÁTRIA RECEBÍVEIS IMOBILIÁRIOS - FII - RL | F8 = F6 |
| AFHI11 | 36.642.293/0001-58 | AF INVEST CRI FII RECEBÍVEIS IMOBILIÁRIOS RL | F8 = F6 |
| KNSC11 | 35.864.448/0001-38 | KINEA SECURITIES FII RL | F8 = F6 |
| KNCR11 | 16.706.958/0001-32 | KINEA RENDIMENTOS IMOBILIÁRIOS FII RL | F8 = F6 |
| CDII11 | 48.973.783/0001-16 | SPARTA INFRA CDI FIC FI INFRA RF CP | F8 = F7 |
| JURO11 | 42.730.834/0001-00 | SPARTA INFRA FIC FI INFRA RF CP | F8 = F7 |
| IFRI11 | 53.556.099/0001-79 | ITAÚ FIC FI INVEST FINAN INFRA CDI RF CRED PRIV | F8 = F7 |
| GPUS11 | 60.832.345/0001-33 | INVESTO GP ETF S&P 500 FUNDO DE ÍNDICE (CVM: tipo FIIM) | F8 = F7 |
| GOLD11 | 37.985.763/0001-49 | TREND ETF LBMA OURO CLASSE DE ÍNDICE INVESTIMENTO NO EXTERIOR - RL (CVM: tipo FIIM) | F8 = F7 |
| MUND11 | 69.122.962/0001-10 | INVESTO FTSE GLOBAL ALL CAP FUNDO DE ÍNDICE (CVM: tipo FIIM) | F8 = F7 |
| SPHQ, VOO | não se aplica (fundo dos EUA, sem CNPJ) | — | — |
| Tesouro IPCA+ 2032 | **não confirmado**. Para o 04/02 o programa pede o "CNPJ da pessoa jurídica emissora" (F2 p. 191), e não achei em fonte oficial qual CNPJ usar para título do Tesouro | — | A CONFERIR |

## 7. Achados no `imposto_renda.js` (somente leitura)

1. **`imposto_renda.js:26`**: `etfs` tem **um código só**, mas a classe junta ETF da B3 (MUND11/GPUS11/GOLD11, em BRL, 07/06) com ETF dos EUA (SPHQ/VOO, em USD: 07/99 ou 04/99, a conferir, mais o quadro "Aplicação Financeira"). Se alguém preencher `etfs` com 07/06, SPHQ e VOO saem com o código errado. É preciso separar por `moeda`/local (ex.: chave `etfsExterior`).
2. **`imposto_renda.js:26`** e comentário da **linha 16**: `tesouro` está `null` e o comentário diz que o código "NÃO consta". Consta: **04/02** (F1, F2 p. 191).
3. **`imposto_renda.js:29`**: `dividendo` = **'09'**, `fii` = **'99'** (Isentos, "Outros", lançado pelo bem 07/03), `jcp` = **'10'** (Exclusiva). Os três agora estão confirmados.
4. **`imposto_renda.js:26`**: `acoes` = **03/01** e `fiis` = **07/03**, os dois confirmados.
5. **`imposto_renda.js:107`**: o aviso de CNPJ faltando não cobre `tesouro` nem `cripto`, mas o programa também exige CNPJ para 04/02 e para 08/01 com custodiante (F2 p. 183). Melhoria pequena.
6. **`imposto_renda.js:131–132`**: provento de ETF da B3 ou de SPHQ/VOO (tipo DIVIDENDO com classe `etfs`) cai em "Lucros e dividendos recebidos" (Isentos 09). **Isso está errado para SPHQ/VOO:** dividendo do exterior é rendimento de aplicação financeira no exterior, tributado a 15% no ajuste (F4 art. 2º; F3 perg. 474; F2 p. 87 Atenção 3: "não inclua nessa ficha os rendimentos do capital aplicado no exterior"). Para ETF da B3 que distribui rendimento, o tratamento também não é dividendo de ação (lei e informe próprios do fundo). Filtrar por `classe === 'acoes'` antes de mandar para o código 09.
7. **`imposto_renda.js:175–192`**: o DARF 6015 está certo também para venda de FII (F2 p. 325). Para o exterior, o certo é dizer "sem DARF mensal; pago na DAA (0211)".
8. Informativo: para ano-base 2026, a **Lei 15.270/2025** criou retenção de 10% sobre dividendos acima de R$ 50 mil por mês da mesma empresa e um imposto mínimo para renda alta. Para a carteira de hoje o efeito prático é nulo, mas o código 09 precisa ser conferido de novo no programa IRPF 2027.
9. Fora do escopo e não conferido: a alíquota de **17,5% no JCP desde 2026** citada na CLAUDE.md. O P&R 2026 (ano-base 2025) não traz essa alíquota. Conferir a lei de origem antes de usar como regra.

## Recomendação
Tributário não dá ordem de compra nem de venda. **Recomendação ao CEO:** preencher em `opcoes.codigos`/`CODIGOS` só os códigos CONFIRMADOS do json abaixo. Deixar `etfsExterior`, `caixaCorretora` e o CNPJ do Tesouro como `null` com aviso até haver texto oficial. E separar ETF B3 × ETF exterior antes de preencher `etfs`.

```json
{
  "fonte": {
    "programa": "IRPF 2026 v1.5 (tipoBens.xml VIGENCIA 20260305 + AjudaIRPF.pdf) - https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip",
    "perguntasRespostas": "P&R IRPF 2026 v1.00 (23/04/2026) - https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
    "consultadoEm": "2026-12-26",
    "anoCalendarioCoberto": 2025,
    "observacao": "IRPF 2027 (ano-base 2026) ainda nao publicado: reconferir quando sair."
  },
  "codigosBens": {
    "acoes": { "grupo": "03", "codigo": "01", "fonte": "tipoBens.xml; Ajuda p.87/118/184" },
    "fiis": { "grupo": "07", "codigo": "03", "fonte": "tipoBens.xml; Ajuda p.113/184/192" },
    "etfs": { "grupo": "07", "codigo": "06", "fonte": "tipoBens.xml; Ajuda p.184/192; Lei 14.754 art.18 II; CVM tipo FIIM", "aplicaA": ["MUND11", "GPUS11", "GOLD11"], "ressalva": "so ETF da B3; conferir informe do administrador (entidade de investimento)" },
    "etfsExterior": { "grupo": null, "codigo": null, "aplicaA": ["SPHQ", "VOO"], "candidatos": ["07/99", "04/99"], "fonte": "tipoBens.xml 07/99; Ajuda p.221 (04/99); P&R perg.474" },
    "tesouro": { "grupo": "04", "codigo": "02", "fonte": "tipoBens.xml; Ajuda p.117/191" },
    "cripto": { "grupo": "08", "codigo": "01", "fonte": "tipoBens.xml; P&R perg.473 p.219" },
    "contaBrasil": { "grupo": "06", "codigo": "01", "fonte": "tipoBens.xml; Ajuda p.191" },
    "contaExteriorNaoRemunerada": { "grupo": "06", "codigo": "01", "fonte": "P&R perg.469 p.217" },
    "caixaCorretora": { "grupo": null, "codigo": null, "candidatos": ["06/01", "06/99"] },
    "fiInfra": { "grupo": "07", "codigo": "10", "fonte": "tipoBens.xml", "aplicaA": ["CDII11", "JURO11", "IFRI11"] },
    "jcpAReceber": { "grupo": "99", "codigo": "07", "fonte": "tipoBens.xml; Ajuda p.193" }
  },
  "codigosRenda": {
    "dividendo": { "ficha": "isentos", "codigo": "09", "fonte": "Ajuda p.75/87", "restricao": "so acoes de empresa no Brasil (nao exterior)" },
    "fii": { "ficha": "isentos", "codigo": "99", "fonte": "Ajuda p.76/111-113 (Atencao 4); P&R perg.469", "obs": "lancar pelo bem 07/03; tipoRendIsento.xml antigo diz 26, vale 99" },
    "jcp": { "ficha": "exclusiva", "codigo": "10", "fonte": "Ajuda p.114/118; tipoRendTributExclusiva.xml" },
    "acoesVendasAte20mil": { "ficha": "isentos", "codigo": "20", "fonte": "Ajuda p.76" },
    "bonificacaoAcoes": { "ficha": "isentos", "codigo": "18", "fonte": "Ajuda p.75" },
    "tesouroResgateVenda": { "ficha": "exclusiva", "codigo": "06", "fonte": "Ajuda p.116-117" },
    "rendaVariavelGanhos": { "ficha": "exclusiva", "codigo": "05", "fonte": "Ajuda p.116", "obs": "transportado pelo programa" },
    "exteriorLei14754": { "ficha": "exclusiva", "codigo": "12", "fonte": "Ajuda p.119; Lei 14.754 art.2 par.1; P&R perg.474", "obs": "transportado da ficha Bens e Direitos (quadro Aplicacao Financeira); 15% no ajuste anual" }
  },
  "darf": {
    "acoesEtfB3": { "codigo": "6015", "fonte": "P&R perg.730 p.334; Ajuda p.308" },
    "fii": { "codigo": "6015", "fonte": "Ajuda p.325" },
    "exteriorLei14754": { "codigo": "0211", "obs": "sem DARF mensal; imposto apurado na DAA e pago na quota/saldo da declaracao", "fonte": "Lei 14.754 art.2 par.1; Ajuda p.34" }
  },
  "cnpjs": {
    "KLBN4": "89.637.490/0001-45", "CMIG4": "17.155.730/0001-64", "BBAS3": "00.000.000/0001-91", "WEGE3": "84.429.695/0001-11",
    "ITSA4": "61.532.644/0001-15", "ABEV3": "07.526.557/0001-00", "BBDC3": "60.746.948/0001-12", "VALE3": "33.592.510/0001-54",
    "EGIE3": "02.474.103/0001-19", "FLRY3": "60.840.055/0001-31", "PSSA3": "02.149.205/0001-69", "PETR4": "33.000.167/0001-01",
    "BBSE3": "17.344.597/0001-94", "SAPR4": "76.484.013/0001-45", "ALUP4": "08.364.948/0001-38",
    "HGLG11": "11.728.688/0001-47", "LVBI11": "30.629.603/0001-18", "BTLG11": "11.839.593/0001-09", "HGRE11": "09.072.017/0001-29",
    "XPML11": "28.757.546/0001-00", "HGRU11": "29.641.226/0001-53", "HGBS11": "08.431.747/0001-06", "PMLL11": "26.499.833/0001-32",
    "RBVA11": "15.576.907/0001-70", "KNRI11": "12.005.956/0001-65", "HSLG11": "32.903.621/0001-71", "JSRE11": "13.371.132/0001-71",
    "ALZR11": "28.737.771/0001-85", "HGCR11": "11.160.521/0001-22", "AFHI11": "36.642.293/0001-58", "KNSC11": "35.864.448/0001-38",
    "KNCR11": "16.706.958/0001-32", "CDII11": "48.973.783/0001-16", "JURO11": "42.730.834/0001-00", "IFRI11": "53.556.099/0001-79",
    "GPUS11": "60.832.345/0001-33", "GOLD11": "37.985.763/0001-49", "MUND11": "69.122.962/0001-10",
    "SPHQ": null, "VOO": null, "Tesouro IPCA+ 2032": null
  }
}
```

## FIM DO PARECER
