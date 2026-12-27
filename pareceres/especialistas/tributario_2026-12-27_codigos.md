# Parecer tributário (Leao) — códigos de Bens e Direitos: ETF da B3, ETF no exterior, Fiagro e FI-Infra

Data: 27/12/2026 · Edição: IRPF 2026 (ano-calendário 2025) · Pedido do CEO: confirmação independente (não li pareceres do Fisco nem `tributario-conferente_*`).
Print do Investidor10 (07/06 e 07/99): tratado só como pista, nunca como fonte.

## Fontes oficiais usadas (todas baixadas e lidas em 27/12/2026)
| Sigla | Documento | Onde |
|---|---|---|
| **TB** | `tipoBens.xml` do Programa IRPF 2026 v1.5 (arquivo de uma linha só: **linha 1**; atributo `COL4` = grupo, `COL1` = código; `VIGENCIA="20260305"`) | `IRPF2026-1.5.zip` → `IRPF2026/lib/resources/tipoBens.xml` · https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip |
| **AJ** | `AjudaIRPF.pdf` (425 págs.; "N de 425" no rodapé = página citada) | mesmo zip → `IRPF2026/help/AjudaIRPF.pdf` |
| **P&R** | Perguntas e Respostas IRPF 2026 v1.00 de 23/04/2026 | https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf |
| **OFF** | P&R Offshores (Receita/SRT, abril/2024) | https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2024/abril/receita-federal-e-secretaria-da-reforma-tributaria-lancam-atualizacao-do-perguntas-e-respostas-sobre-tributacao-de-rendimentos-no-exterior/perguntas-e-respostas-offshores-lei-14-754-e-in-rfb-2-180.pdf |
| **L14754** | Lei 14.754/2023 | https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm (lida em 27/12/2026) |
| **L12431** | Lei 12.431/2011 (redação da Lei 14.801/2024) | https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12431.htm (lida em 27/12/2026) |
| **CMN** | Resolução CMN 5.111, de 21/12/2023 | https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=5111 |
| **CVM** | Cadastro de classes de fundos (dados abertos) | https://dados.cvm.gov.br/dados/FI/CAD/DADOS/registro_fundo_classe.zip (`registro_classe.csv`, baixado 27/12/2026) |
| **FNET** | Fundos.NET (B3) — regulamentos e comunicados | https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=<id> |

## Tabela oficial do Grupo 07 – Fundos (TB, linha 1; AJ p.184 e p.192; AJ p.361 repete a lista)
07/01 FI sujeitos à tributação periódica (come-cotas) · 07/02 **Fiagro** (Lei 8.668/1993) · 07/03 FII · 07/04 FI Ações / FMP-FGTS · **07/06 "FIP - Entidade de investimento, FIDC - Entidade de investimento sem tributação periódica (come-cotas), ETF - Entidade de investimento - Lei 14.754/2023"** · 07/07 FIP-IE e FIP-PD&I (Lei 11.478) · 07/08 ETF de Renda Fixa (Lei 13.043, art. 2º) · **07/10 "Fundos de Infraestrutura, FIDC e outros Fundos de Investimento (alíquota 0%) - Lei 12.431/2011 arts. 2º e 3º"** · 07/12 FIEE · 07/13 multimercado (art. 25 c/c art. 40) · **07/99 "Fundos de Investimento no Exterior - Lei 14.754/2023, arts. 2º a 14"**.
AJ p.184 (e p.192, coluna "Negociados em Bolsa?"): para os códigos 07/02, 07/03, 07/04, 07/06, 07/07, 07/08, 07/10, 07/12, 07/13 e 07/99 informa-se também o **Código de Negociação** quando "Negociados em Bolsa = Sim".

---

## 1. ETF de renda variável negociado na B3 (GPUS11, GOLD11, MUND11) → **Grupo 07 / Código 06**, mas só se a classe for "entidade de investimento"

**Texto oficial.** O nome do código 07/06 inclui "ETF - Entidade de investimento - Lei 14.754/2023" (TB linha 1; AJ p.184, p.192). A Lei 14.754 explica a condição:
- art. 18, II: ficam no regime da Seção (sem come-cotas) "quando forem enquadrados como entidades de investimento e cumprirem os demais requisitos" os ETFs, **"com exceção dos ETFs de Renda Fixa"** (esses vão em 07/08);
- art. 23: entidade de investimento = fundo com gestão profissional discricionária, na forma regulamentada pelo CMN; art. 24: IRRF 15% só na distribuição, amortização ou resgate, sem tributação periódica;
- art. 26: ETF/FIP/FIDC que **não** for classificado como entidade de investimento fica sujeito ao IRRF de 15% nas datas do come-cotas → nesse caso o código correto seria **07/01** (tributação periódica);
- Resolução CMN 5.111, art. 2º e §1º: é entidade de investimento o fundo no país que (I) capta de um ou mais investidores, (II) é gerido de forma discricionária por prestador habilitado e (III) define no regulamento a estratégia de retorno; §2º lista o que **não** é (comitê de cotistas pessoas físicas majoritários decidindo a carteira etc.).

**Condição fica no fundo.** Procurei em cada um:

| ETF | O que o documento oficial diz | Fonte | Fecha? |
|---|---|---|---|
| **GPUS11** (INVESTO GP ETF S&P 500 FUNDO DE ÍNDICE, CNPJ 60.832.345/0001-33, adm. BTG Pactual) | Anexo I, itens 11.8–11.10: o tratamento do "ETF/Renda Variável" está na Lei 14.754 e **"não sendo aplicável a tributação periódica semestral (Come-Cotas)"**; para isso "a Classe deve (i) ser classificada como entidade de investimento … Resolução CMN 5.111 …, (ii) cumprir os requisitos de alocação … (iii) possuir cotas efetivamente negociadas em bolsa"; "o tratamento fiscal … pressupõe o atendimento dos requisitos". | FNET doc 912181, PDF p.30–31 | **Parcial.** O regulamento adota o regime sem come-cotas, mas **não declara** em frase própria "esta classe é entidade de investimento": descreve a condição. Equivale a 07/06 se a condição for cumprida (todos os requisitos objetivos do art. 2º CMN estão no regulamento de ETF). |
| **MUND11** (INVESTO FTSE GLOBAL ALL CAP FUNDO DE ÍNDICE, CNPJ 69.122.962/0001-10, adm. BTG Pactual) | Itens 13.2 e 13.8–13.10, texto idêntico ao do GPUS11. | FNET doc 1321024, PDF p.20–21 | **Parcial**, mesma leitura. |
| **GOLD11** (TREND ETF LBMA OURO CLASSE DE ÍNDICE INVESTIMENTO NO EXTERIOR, CNPJ 37.985.763/0001-49, adm. BNP Paribas) | Regulamento vigente (03/06/2026, doc 1211948) item 3.5 "Tributação aplicável": "buscarão manter a composição de carteira da Classe adequada à regra tributária vigente … Para maiores informações, consultar o website da Classe". **Não menciona entidade de investimento, come-cotas nem Lei 14.754.** O comunicado de 18/06/2026 (doc 1224055) só trata de "Taxa Máxima de Custódia". | FNET docs 1211948, 1143186, 1224055 | **Não informa.** Onde procurei: os 3 documentos acima e a lista inteira do Fundos.NET do CNPJ (1.719 documentos; os 33 que não são informes diários/balancetes/CDA são regulamentos, atos, assembleias e comunicados). O site da classe a que o regulamento remete **não foi localizado** — pendência. |

**CVM (dados abertos).** `Entidade_Investimento` está **em branco** para GPUS11, GOLD11 e MUND11 (CVM `registro_classe.csv`, 27/12/2026; o campo vem preenchido com "N" para JURO11, CDII11 e IFRI11, então o campo existe e simplesmente não foi preenchido para os ETFs). Logo a CVM **não** contradiz nem confirma.

**Conclusão do item 1.** **07/06**, com a ressalva escrita: é o único código oficial que cita "ETF" renda variável, os regulamentos de GPUS11 e MUND11 adotam expressamente o regime "sem come-cotas" da Lei 14.754 (que só existe para entidade de investimento), e GOLD11 não diz nada. A pergunta de fato (o administrador classifica a classe como entidade de investimento?) deve ser fechada **no informe de rendimentos anual do BTG/BNP** (documento que o administrador entrega para a DAA). Se algum dos três vier como "não é entidade de investimento", o código passa a **07/01**. Não achei texto oficial que diga o contrário para nenhum dos três.

---

## 2. ETF comprado no exterior (SPHQ e VOO, conta nos EUA, Lei 14.754) → **07/99 é o código mais específico, mas o texto oficial NÃO fecha entre 07/99 e 04/99**

**O que o texto oficial diz (e onde):**
- A lei: L14754 art. 3º, §1º, I: aplicações financeiras no exterior incluem **"cotas de fundos de investimento, com exceção daqueles tratados como entidades controladas no exterior"** e "títulos de renda variável". O mesmo texto está na AJ p.221 (item 4, primeiro bloco de bullets).
- O código 07/99 chama-se **"Fundos de Investimento no Exterior - Lei 14.754/2023, arts. 2º a 14"** (TB linha 1; AJ p.184, p.192, p.361); os arts. 2º a 14 são justamente o regime das aplicações financeiras no exterior (alíquota de 15% no ajuste anual: art. 2º §1º; AJ p.219).
- **Mas** a mesma AJ p.221, caixa "Atenção", diz: "As entidades no exterior que não sejam consideradas entidades controladas são consideradas aplicações financeiras no exterior … Na Declaração de Bens e Direitos, devem ser incluídas no **Grupo 04 – Aplicações e Investimentos, Código 99 – Outras aplicações e investimentos**". E a AJ p.224 define "entidades no exterior" como "as sociedades e as demais entidades, personificadas ou não, **incluídos os fundos de investimento** e as fundações".
- P&R IRPF 2026: **não trata** de ETF nem de fundo no exterior (busquei ETF, "fundos de investimento no exterior", código 99, entidade de investimento nas págs. 1–340: só aparecem criptoativos/exchange e FII/Fiagro/FI-Infra na parte de alíquotas). P&R Offshores (2024): trata do lucro de fundo controlado (perg. 29), sem indicar o código de Bens para cota de ETF não controlado.

**Leitura.** As duas frases oficiais se sobrepõem: um ETF dos EUA é "cota de fundo de investimento" (bullet) e também "entidade no exterior" não controlada (Atenção). Como existe um código **dedicado e nominalmente "Fundos de Investimento no Exterior" (07/99)** e o 04/99 é o residual "Outras aplicações e investimentos", a leitura mais coerente é **07/99**. **Não encontrei texto oficial que diga "ETF no exterior = 07/99"** (nem "= 04/99"). A tributação é a mesma nos dois (15% sobre o rendimento anual, quadro "Aplicação Financeira (R$)": AJ p.219, p.222–223). Mantenha o rótulo **"sugerido, a confirmar"** no app (como já está) até a Receita responder (canal oficial: Fale Conosco/e-CAC) ou sair a Ajuda 2027.
Observação adicional: bem **no exterior não leva CNPJ** (a lista de CNPJ obrigatório, AJ p.183, vale para bens no Brasil); a AJ p.184 pede "Código de Negociação" só para bens negociados em bolsa **no Brasil** (para os códigos listados), por isso SPHQ/VOO não entram nessa exigência.

---

## 3. Fiagro e FI-Infra (separados)

### 3a. Fiagro → **Grupo 07 / Código 02** (CONFIRMADO)
- Nome oficial: "Fundos de Investimento nas Cadeias Produtivas Agroindustriais (Fiagro) - Lei 8.668/1993" (TB linha 1; AJ p.184, p.192). Informar Código de Negociação se negociado em bolsa (AJ p.184).
- Distinto do FII (07/03): mesmo regime de 20% sobre ganho de capital e rendimento (AJ p.316, "Os ganhos de capital e rendimentos auferidos na alienação ou no resgate de quotas dos FII ou dos Fiagro … 20%"; AJ p.299 e p.310–311: Fiagro negociado em bolsa vai na apuração "Operações em FII ou Fiagro"; AJ p.324–325: 20% sobre a base e DARF código 6015). Dividendos de Fiagro/FII negociado em bolsa: isenção na fonte e na DAA do PF quando cumpridas as condições da lei (P&R IRPF 2026 p.337, inciso VII; AJ p.317 sobre os requisitos de cotistas e de negociação).
- Condição: nenhuma específica do fundo além de ser Fiagro regulado pela Lei 8.668 (o mesmo bloco de condições do FII, p.316–317).

### 3b. FI-Infra (CDII11, JURO11; IFRI11 só monitorada) → **Grupo 07 / Código 10** (CONFIRMADO pelo nome e pela lei; ficha de rendimento NÃO fechou)
- Nome oficial: "Fundos de Infraestrutura, FIDC e outros Fundos de Investimento (alíquota 0%) - Lei 12.431/2011 arts. 2º e 3º" (TB linha 1; AJ p.184, p.192, p.361).
- Base legal lida: L12431 art. 3º, caput e §1º, I, "b": fundos que aplicam no mínimo 85% nos ativos do art. 2º (debêntures de projetos prioritários de infraestrutura) e os **fundos de investimento em cotas que detenham, no mínimo, 95% em cotas desses fundos** têm alíquota **0% para pessoa física** (redação da Lei 14.801/2024).
- Enquadramento de cada fundo (CVM `registro_classe.csv`, 27/12/2026): **JURO11** = "SPARTA INFRA FI EM COTAS DE FUNDOS INCENTIVADOS DE INVESTIMENTO EM INFRAESTRUTURA RENDA FIXA"; **CDII11** = "SPARTA INFRA CDI FI FINANCEIRO EM COTAS DE FUNDOS INCENTIVADOS DE INVESTIMENTO EM INFRAESTRUTURA RF"; **IFRI11** = "ITAÚ FIC DE FUNDOS INCENTIVADOS DE INVEST FINANCEIRO EM INFRAESTR CDI RF CRÉD PRIV". São **FIC de FI-Infra** (classe FIF, Renda Fixa, Entidade_Investimento = "N") → caem no §1º do art. 3º. **Não é 07/07** (FIP-IE e FIP-PD&I, Lei 11.478, outro tipo de fundo).
- **Não fechou:** (a) em qual ficha o rendimento de 07/10 é declarado para o PF (a AJ p.117 lista 07/10 entre os códigos de que a ficha "Tributação Exclusiva/Definitiva" aceita o vínculo do rendimento via Bens; a AJ p.95 lista, para Isentos, só os códigos 04/01 e 04/03; o texto não diz expressamente "alíquota 0% vai em X"); (b) se o informe do administrador de cada FIC-FI-Infra declara cumprir os 95% / 85% (pedir o informe de rendimentos do administrador). Tratar como "A conferir" no módulo.

---

## O que NÃO fechou (resumo honesto)
1. **ETF da B3**: 07/06 é o código correto **se** a classe for entidade de investimento; GPUS11/MUND11 só condicionam (regulamento), GOLD11 não informa; CVM em branco. Fecha com o informe anual do administrador.
2. **ETF no exterior**: texto oficial ambíguo entre 07/99 e 04/99; nenhum documento oficial cita "ETF" nominalmente para esse caso. Recomendo 07/99 "sugerido, a confirmar".
3. **FI-Infra**: código 07/10 firme; local do rendimento (isento × exclusiva) e condição de 95%/85% por fundo não confirmados.
4. Site da classe do GOLD11 (BNP) não localizado.

## Fim — bloco de resumo

```json
{
  "data": "2026-12-27",
  "edicao": "IRPF 2026 (ano-calendario 2025), programa v1.5, tipoBens VIGENCIA 20260305",
  "codigos": {
    "etfB3": {
      "grupo": "07",
      "codigo": "06",
      "condicao": "Somente se a classe for entidade de investimento (Lei 14.754 art. 18 II, 23, 24; Res. CMN 5.111 art. 2). Se nao for, vale 07/01 (art. 26, come-cotas). GPUS11 e MUND11: regulamento adota regime sem come-cotas e condiciona a ser entidade de investimento, sem declarar; GOLD11: regulamento nao informa; campo Entidade_Investimento da CVM em branco para os tres. Fechar com o informe anual do administrador. ETF de renda fixa seria 07/08.",
      "fonte": "tipoBens.xml (linha 1) e AjudaIRPF.pdf do IRPF2026-1.5.zip; Lei 14.754; Res. CMN 5.111; Fundos.NET docs 912181 (GPUS11), 1321024 (MUND11), 1211948/1143186/1224055 (GOLD11); CVM registro_classe.csv",
      "pagina": "AjudaIRPF p.184 e p.192 (p.361 repete); regulamentos: GPUS11 pdf p.30-31, MUND11 pdf p.20-21, GOLD11 item 3.5 pdf p.14",
      "status": "provavel_confirmar_com_administrador"
    },
    "etfExterior": {
      "grupo": "07",
      "codigo": "99",
      "condicao": "Sugerido, a confirmar. 07/99 'Fundos de Investimento no Exterior - Lei 14.754/2023 arts. 2 a 14' e o codigo dedicado; mas a Ajuda p.221 (Atencao) manda entidade no exterior nao controlada para 04/99 'Outras aplicacoes e investimentos', e a p.224 inclui fundos no conceito de entidade. Nenhum texto oficial cita ETF nominalmente. Tributacao identica (15% anual, quadro Aplicacao Financeira). Bem no exterior nao leva CNPJ.",
      "fonte": "tipoBens.xml (linha 1) e AjudaIRPF.pdf do IRPF2026-1.5.zip; Lei 14.754 art. 2 e art. 3 par. 1 I; P&R IRPF 2026 e P&R Offshores 2024 (silentes sobre ETF)",
      "pagina": "AjudaIRPF p.184, p.192, p.361 (07/99); p.219, p.221, p.222-224 (aplicacoes financeiras no exterior; Atencao 04/99)",
      "status": "nao_fechado_por_texto_oficial"
    },
    "fiagro": {
      "grupo": "07",
      "codigo": "02",
      "condicao": "Fiagro (Lei 8.668/1993); informar Codigo de Negociacao se negociado em bolsa; ganho e rendimento de resgate/alienacao a 20% como FII; apuracao em Operacoes em FII ou Fiagro, DARF 6015.",
      "fonte": "tipoBens.xml (linha 1) e AjudaIRPF.pdf do IRPF2026-1.5.zip; P&R IRPF 2026",
      "pagina": "AjudaIRPF p.184, p.192 (codigo); p.299, p.310-311, p.316-317, p.324-325 (apuracao, 20% e DARF 6015); P&R IRPF 2026 p.337",
      "status": "confirmado"
    },
    "fiInfra": {
      "grupo": "07",
      "codigo": "10",
      "condicao": "Fundos de Infraestrutura (alíquota 0%) - Lei 12.431 arts. 2 e 3. CDII11, JURO11 e IFRI11 sao FIC de FI-Infra (CVM, classe FIF renda fixa) e cabem no art. 3 par. 1 (0% para pessoa fisica, minimo 95% em cotas de FI-Infra). Nao confundir com 07/07 (FIP-IE). Nao fechou: ficha do rendimento (isento x exclusiva; Ajuda p.117 lista 07/10 para exclusiva-via-bem, p.95 so 04/01 e 04/03 para isentos) e a declaracao de 85%/95% no informe do administrador.",
      "fonte": "tipoBens.xml (linha 1) e AjudaIRPF.pdf do IRPF2026-1.5.zip; Lei 12.431 art. 3 (redacao Lei 14.801/2024); CVM registro_classe.csv",
      "pagina": "AjudaIRPF p.184, p.192, p.361 (codigo); p.117 e p.95 (fichas de rendimento)",
      "status": "codigo_confirmado_ficha_do_rendimento_a_conferir"
    }
  },
  "naoFechou": [
    "ETF B3: classificacao como entidade de investimento so no informe do administrador (GOLD11 sem texto; site da classe nao localizado)",
    "ETF exterior: 07/99 x 04/99 sem texto oficial nominal",
    "FI-Infra: ficha do rendimento e 85%/95% por fundo"
  ]
}
```

## FIM DO PARECER
