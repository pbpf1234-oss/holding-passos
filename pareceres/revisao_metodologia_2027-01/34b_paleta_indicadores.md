# 34b — Aba Indicadores da página do ativo: desenho (Paleta, 02/01/2027)

Ordem do plano: `20_plano_da_noite.md`, seção "Indicadores na página do ativo". Implementa o Rigel (`indicadores/<T>.json` + `Indicadores.precoDia`); o CEO integra `app.js`/`styles.css`/`sw.js`. Este arquivo não altera nenhum deles. Nada vai ao ar sem Comitê e sim do dono. Regras do plano respeitadas: fonte oficial primeiro; sem dado = "a empresa não informa (procurei em X)" ou "sem dado"; o valuation do Comitê (`val`) continua na Visão geral e nunca é gravado por esta aba; a trava P/VP > 1,00 do Papel não muda.

## 0. O que já existe (lido hoje em `pagina_acao.js`, 849 linhas)

- `abaInd` (ação): 4 grupos (Valuation, Rentabilidade, Endividamento, Dividendos) + gráfico "por ano". Usa `F(a)` (Comitê) e `f.ltm` (CVM). Faltam: EV/EBITDA, dív. líq./patrimônio, liquidez corrente, CAGR 5 anos, margem bruta. Banco só esconde EV/EBIT e dívida; **não tem** Basileia, inadimplência, eficiência, sinistralidade, índice combinado.
- `abaIndFii`: lista plana "Indicadores do Comitê" (`pa-kv`) + gráficos. Faltam: vacância financeira, alavancagem, cap rate; papel sem LTV, spread, inadimplência.
- O botão "i" abre `sheet()` com `explicacoes.json` (o que é, como ler, por que importa, fórmula). **Achado:** 28 ids usados no código não existem em `explicacoes.json` (ex.: `pvpFii`, `dyFii`, `ffo`, `pffo`, `wault`, `vacanciaFisica`, `coberturaRendimento`, `vpCota`, `indexadorCri`, `liquidezDiaria`, `cotistas`, `cotacao`, `gordonRecorrente`). Hoje quem toca no "i" do FII lê "Explicação ainda não escrita". Isso some com o desenho abaixo (a folha passa a montar o texto do próprio item), mas a mesa 03/04 deve escrever os textos de FII.
- O `.pa-row` atual mostra só nome + "i" + valor. Não diz se é bom ou ruim, nem de qual documento veio.

## 1. Princípios (o que decide o visual)

1. **Número primeiro e inteiro** (nunca cortado). Leitura (bom/atenção/ruim) é segunda camada, nunca substitui o número.
2. **Leitura só existe com régua escrita e com fonte.** Sem régua = "sem referência" (cinza). Proibido colorir por palpite. Isso é a regra "fonte oficial primeiro" aplicada à cor.
3. **Cor nunca sozinha.** Todo estado tem símbolo + palavra (daltonismo; WCAG 1.4.1). Por isso respondi ao Rigel: **chip com texto, não bolinha**.
4. **Três origens de número, três rótulos**, para o dono nunca confundir com o Comitê: "do balanço" (CVM/Fundos.NET, muda quando sai resultado), "de hoje HH:MM" (preço × balanço, muda com a cotação), "do Comitê" (fica na Visão geral, vem do `valuation.ps1`).
5. **Bom/ruim é leitura do indicador, não recomendação.** A aba não diz comprar ou vender; a frase fixa no rodapé da folha é: "Leitura do indicador. A decisão de aporte é do Comitê."

## 2. Estados de cada linha (contrato de `leitura`)

| `leitura` | Chip (símbolo + texto) | Quando | Cor (tema claro, sobre branco) |
|---|---|---|---|
| `bom` | ✓ Bom | dentro da faixa "boa" da régua | texto `#0a7d57` (5,14:1) fundo `#e6f4ee` |
| `atencao` | ! Atenção | faixa intermediária | texto `#a16207` (4,92:1) fundo `#fbf1dc` |
| `ruim` | ✗ Ruim | faixa "ruim" | texto `#c62f3f` (5,41:1) fundo `#fbe9eb` |
| `semRef` | ◌ Sem referência | valor existe, mas ninguém escreveu a régua com fonte | texto `--mut` (5,98:1) fundo neutro |
| `semDado` | — Sem dado | valor não existe | texto "sem dado" (`.pa-sd` existente) |
| `naoInforma` | — Não informa | a fonte oficial não publica (procurei em X) | idem, com a frase "procurei em" na folha |
| `naoSeAplica` | — Não se aplica | conceito não vale no setor (EBITDA em banco) | idem, cinza claro, linha recolhida |

Os hex de texto são os substitutos já medidos por mim em 26/12/2026 (todos > 4,5:1 sobre branco). No tema escuro, trocar para os tokens existentes (`--ok` 8,63:1). O CEO deve criar 3 tokens novos `--lei-bom-*`, `--lei-at-*`, `--lei-ruim-*` (texto + fundo), em vez de usar `--ok/--warn/--bad` atuais, porque `--ok` (3,39:1) e `--warn` (3,40:1) falham em texto pequeno.

Verde/vermelho do **valor** não é usado: o valor fica sempre `--tx`. A cor mora só no chip (o verde/vermelho do app continua reservado a alta/baixa de preço, regra do dono).

## 3. De onde vem a régua (o ponto mais delicado)

Três réguas, em ordem de autoridade. O chip mostra qual foi usada ("régua da casa", "régua do setor", "vs. histórico da própria empresa"):

1. **Régua da casa** (já decidida pelo dono, `03_DIAGRAMA_CERRADO.md`): ROE médio 5a > 15%; margem líquida > 10% (banco: eficiência < 45%); dív. líq./EBITDA < 2,5x (banco/seguradora: Basileia > 13%); DY médio 5a ≥ 5%; P/L < 15 e P/VP < 2 (Graham); FII: vacância física < 10%, WAULT > 5 anos, cobertura ≥ 100%, P/VP ≤ 1,00, LTV < 20%, PL > R$ 1 bi, taxa ≤ 1% a.a. Fonte da régua: o documento da casa. Já existe hoje, pode acender já.
2. **Régua do setor**: faixa escrita pelo especialista do setor (Basalto, Apólice, Tensão, etc.) no JSON do indicador: `faixa:{bom, atencao, ruim, regra, fonte, data, grupoSetor}`. Enquanto o especialista não escrever, fica `semRef`. **Não invento faixa setorial aqui.** Exemplo do que o especialista precisa entregar: "Dív. líq./EBITDA em elétrica: até 3,5x = bom, 3,5 a 4,5x = atenção, > 4,5x = ruim; fonte: covenant típico das debêntures e relatório ANEEL; data".
3. **Contra a própria história** (calculável por nós, sem fonte externa): valor de hoje × mediana dos últimos 5 anos da mesma empresa (de `anos[]` da CVM). Chip vira "vs. a própria empresa: acima/abaixo da mediana". Serve para P/L, margens, ROE. É o que mais vale em setor cíclico (KLBN4, VALE3, PETR4), onde a régua fixa engana.

Regra de desempate: se houver régua do setor, ela manda; senão a da casa; senão a história. Na folha, a régua usada aparece escrita. Quando casa e setor divergem (ex.: cíclica com margem líquida < 10% em ponto baixo do ciclo), a folha mostra as duas linhas e o chip segue a do setor.

## 4. Anatomia da aba (mobile 360 px)

```
┌────────────────────────────────────────────┐
│ Indicadores                                │
│ [Todos] [Preço] [Balanço]   ← filtro de origem (chips, 44 px) │
│ Balanço: 3T26 (ITR, entregue 11/11/2026)   │
│ Cotação de hoje 14:32 · 15 min de atraso   │
├────────────────────────────────────────────┤
│ ▾ Valuation                      (6)  ▸ resumo: 1 ✓ 2 ! 0 ✗ │
│   P/L  ⓘ                 31,7   [! Atenção]│
│   de hoje 14:32 · 3T26                      │
│   ...                                       │
│ ▾ Rentabilidade                             │
│ ▸ Margens                                   │
│ ▸ Endividamento                             │
│ ▸ Dividendos                                │
│ ▸ Crescimento (5 anos)                      │
├────────────────────────────────────────────┤
│ gráfico "por ano" (já existe)               │
└────────────────────────────────────────────┘
```

- **Grupos recolhíveis** (`<details>`): Valuation e Rentabilidade abertos; o resto fechado. Cabeçalho do grupo mostra a contagem de chips (`1 ✓ · 2 ! · 0 ✗`) para o dono decidir se abre sem abrir. O estado aberto/fechado fica em `localStorage` (`hpp_ind_grp`).
- **Linha** (altura mínima 52 px, alvo de toque inteiro, não só o "i"): 
  - 1ª linha: nome + ⓘ à esquerda; valor à direita, fonte 16 px, em `--tx`, nunca cortado (se faltar espaço, o nome quebra em 2 linhas, o valor não).
  - 2ª linha (12 px, `--mut`): origem e período: "de hoje 14:32 · balanço 3T26" ou "balanço 3T26 · ITR" e, à direita, o chip de leitura.
  - Tocar em qualquer parte da linha abre a folha (seção 6). O "i" continua abrindo só a explicação curta (compatível com hoje).
- **Filtro de origem** (Todos / Preço / Balanço): esconde linhas, não grupos vazios; grupo sem linha some. Padrão: Todos.
- **Ordem dos grupos** (ações): 1 Valuation · 2 Rentabilidade · 3 Margens · 4 Endividamento · 5 Dividendos · 6 Crescimento (5 anos). Razão da ordem: primeiro o que o dono pergunta ("está caro?"), depois se o negócio é bom, depois se aguenta, depois o que paga, por último a trajetória.
- **Rodapé** da aba: fonte (`fonteHTML`) com o nome do documento e a data de entrega do mais recente; botão "Como ler esta aba" que abre uma folha com os 7 estados da seção 2.

## 5. Conteúdo por tipo de ativo

Origem: **P** = preço × balanço (muda com a cotação, selo "de hoje"), **B** = só balanço, **D** = derivado de série anual. Régua: **Casa** (Cerrado), **Set** (especialista escreve), **Hist** (vs. a própria empresa).

### 5.1 Ações (não financeiras): WEGE3, KLBN4, PETR4, VALE3, EGIE3, CMIG4, ALUP4, SAPR4, ABEV3, FLRY3 e as do radar

| Grupo | Indicador | Origem | Régua | Observação de desenho |
|---|---|---|---|---|
| Valuation | P/L | P | Casa (< 15 com P/VP < 2) + Hist | LPA 12m dos controladores (`ttm.lpa`); P/L fora da escala (lucro ≈ 0 ou negativo, KLBN4): mostrar "sem sentido hoje" com a frase de `pa-sd`, nunca 3.000x |
| | P/VP | P | Casa (< 2) + Hist | VPA = patrimônio dos controladores ÷ ações |
| | EV/EBITDA | P | Set + Hist | EV = valor de mercado + dívida líquida (+ não controladores); se `acoes` nulo = sem dado |
| | EV/EBIT | P | Set + Hist | |
| | P/Receita (PSR) | P | Hist | só consulta |
| | Valor de mercado | P | — | sem chip (informativo) |
| Rentabilidade | ROE 12m | B | Casa (> 15% na média de 5a) | ROE 12m separado do 5a (regra do validador) |
| | ROE média 5a | D | Casa | hoje aparece "não confirmada" (`roe5a` de premissas); manter o selo |
| | ROIC | B | Set + Hist | método do Rigel: EBIT × (1 − 34%) ÷ (PL + dív. líq.), já no JSON; a folha mostra essa conta |
| | ROA | B | Hist | já existe na Fórmula Mágica do livro |
| Margens | Bruta, EBITDA, EBIT, Líquida | B | Casa (líquida > 10%) + Set + Hist | líquida dos controladores; consolidada só na folha |
| Endividamento | Dív. líq./EBITDA | B | Casa (< 2,5x) + Set | mostrar também o "ajustado" quando existir (`divLiqEbitdaAjustado`); dívida líquida negativa = "caixa líquido" (chip ✓, texto "empresa com caixa líquido") |
| | Dív. líq./patrimônio | B | Set + Hist | |
| | Liquidez corrente | B | Set | **falta dado**: a CVM DFP tem ativo/passivo circulante (contas 1.01 e 2.01) mas `fundamentos.js` não grava; pedir ao Rigel |
| | Cobertura de juros (EBIT ÷ despesa financeira) | B | Set | opcional, só se Rigel gravar; elétrica e saneamento dependem dele |
| Dividendos | Dividend yield 12m | P | Casa (DY 5a ≥ 5%) | DPA 12m por data-com (do Comitê) ÷ preço de hoje; rótulo "de hoje" |
| | DPA 12m | B | — | |
| | Payout | B | Set + Hist | payout > 100% = chip ! com frase "pagou mais do que lucrou" |
| | JCP líquido | — | — | fica em Proventos, não aqui |
| Crescimento 5a | CAGR da receita | D | Hist + Set | 5 anos fechados (DFP); se faltar ano, "sem dado" (nunca encurtar a janela em silêncio) |
| | CAGR do lucro | D | Hist | lucro negativo no início = "não calculável" (CAGR de base negativa não existe) |

### 5.2 Bancos e seguradoras: BBAS3, BBDC3, ITSA4 (holding), BBSE3, PSSA3

Regra da casa: sem EBITDA, EV/EBIT nem dívida líquida (linhas mostradas como "Não se aplica", recolhidas em "Não se aplica a bancos e seguradoras (ver por quê)"). Grupos próprios:

| Grupo | Indicador | Origem | Régua | Dado hoje |
|---|---|---|---|---|
| Valuation | P/L, P/VP, DY 12m, LPA, VPA | P/B | Casa + Hist | CVM tem lucro e patrimônio: **ok** |
| Rentabilidade | ROE 12m, ROE média 5a | B/D | Casa (> 15%; BBAS3 ≈ 2,8% no 3T26 = ✗) | **ok** |
| Capital (banco) | Índice de Basileia, CET1 | B | Casa (Basileia > 13%) | **não está na CVM DFP**: vem do release/Pilar 3 do banco; 1º pedido ao Rigel/Basalto, com `doc` e página |
| Qualidade do crédito (banco) | Inadimplência 90 dias, cobertura da inadimplência, custo do crédito ÷ margem financeira | B | Set | release trimestral; BBAS3 agro ≠ total: mostrar "carteira total" e "agro" separados quando o doc separa |
| Eficiência (banco) | Índice de eficiência | B | Casa (< 45%) | release; a definição varia por banco: **a folha deve dizer qual definição o banco usou** |
| Seguradora | Índice combinado, sinistralidade, índice de despesas, resultado financeiro ÷ lucro | B | Set | BBSE3 (informativo mensal) e PSSA3 (reporte setorial Porto): exigem documento próprio; SUSEP é a fonte setorial. Sem documento = "não informa (procurei em X)" |
| Seguradora (solvência) | Solvência regulatória (suficiência de capital) | B | Casa ("solvência folgada") | SUSEP/release |
| Dividendos | DY, DPA, payout | P/B | Casa + Set | BBAS3 payout mínimo 25%: frase explicativa, chip ! |
| Crescimento 5a | CAGR do lucro, da carteira de crédito (banco), dos prêmios (seguradora) | D | Hist | receita de banco vem como "Receitas de Intermediação Financeira" (CVM 3.01): rotular "receita de intermediação", não "receita" |
| ITSA4 (holding) | Desconto da holding (valor de mercado × soma das partes), dividendos recebidos das investidas | P/B | Set | é o caso do ponto 1 da crítica (soma das partes); só entra depois que o 03 entregar o método; até lá, linha "em revisão" |

Motivo de separar em grupos próprios: um banco com 5 linhas "não se aplica" no meio de um grupo de ações comuns parece página quebrada. Melhor mostrar a lista própria e uma linha única explicando o que foi omitido.

### 5.3 FIIs de tijolo: HGLG11, LVBI11, BTLG11, HGRE11, XPML11, HGRU11, HGBS11, PMLL11, RBVA11, KNRI11, HSLG11, JSRE11, ALZR11

| Grupo | Indicador | Origem | Régua | Fonte/estado |
|---|---|---|---|---|
| Preço e rendimento | P/VP | P | Casa (≤ 1,00) | preço de hoje ÷ VP/cota do informe mensal; o Comitê fica na Visão geral |
| | Dividend yield 12m (pago) e recorrente | P | Hist + Set | "recorrente" só com o relatório gerencial; **HGLG11 teve recorrente estimado (achado do plano)**: se for estimado, chip "estimado" e sem bom/ruim |
| | Rendimento por cota/mês | B | — | informativo |
| | Cobertura do rendimento (recorrente ÷ distribuído) | B | Casa (≥ 100%) | relatório gerencial; cobertura 70–100% = ! (regra suprema: calibra, não bloqueia) |
| | P/FFO | P | Hist | |
| Imóveis | Vacância física | B | Casa (< 10%) | informe trimestral (`vacanciaFisicaPonderada`) ou relatório |
| | Vacância financeira | B | Set | relatório gerencial; **não está no informe CVM** → pedir documento; sem ele "não informa (procurei no informe trimestral)" |
| | Prazo dos contratos (WAULT) | B | Casa (> 5 anos) | relatório gerencial |
| | Concentração (maior inquilino, maior imóvel, por estado) | B | Casa (inquilino ≤ 25%) | `locatariosFundo`, `porEstado` em `analises/`; informe CVM dá só setor do inquilino, não o nome |
| | Vencimentos dos contratos (% por ano) | B | Set | `vencimentoContratos` (informe) |
| | Cap rate implícito (NOI anualizado ÷ valor do imóvel a mercado) | P/B | Set | precisa de NOI do relatório; até existir, "sem dado" |
| Risco | Alavancagem (dívida ÷ ativo) | B | Casa (LTV < 20%) | informe mensal/relatório |
| | Liquidez diária | P | Casa (> R$ 1 mi) | média negociada |
| | Patrimônio líquido, nº de cotistas | B | Casa (PL > R$ 1 bi) | informe mensal |
| | Taxa de administração + gestão | B | Casa (≤ 1% a.a.) | regulamento/relatório |

### 5.4 FIIs de papel e FI-Infra: HGCR11, AFHI11, KNSC11, KNCR11, CDII11, JURO11 (+ IFRI11 monitorado)

| Grupo | Indicador | Origem | Régua | Observação |
|---|---|---|---|---|
| Preço e rendimento | P/VP | P | **Casa (≤ 1,00, trava)** | é a trava que fica. Chip ✗ "Acima de 1,00: sem aporte (regra da casa)". Este é o único chip da aba que dita uma consequência; fica com esse texto literal por decisão do dono de 02/01/2027 |
| | DY 12m pago/recorrente, cobertura | P/B | Casa (cobertura ≥ 95% no papel) | JURO11 teve "pago 0" (achado): o chip vira "dado em revisão", sem bom/ruim |
| Carteira de crédito | Indexador (% IPCA / CDI / prefixado / IGP-M) | B | — | de `fii_indexadores.json`; barra empilhada, **sempre com base** ("sobre 87,8% do PL, exclui caixa e cotas de FII") |
| | Spread médio sobre a NTN-B / CDI | B | Set | precisa de taxa média da carteira (relatório) **e** do Rf do dia (mesma base do 03/04, ponto da correção do 06) |
| | LTV médio e LTV máximo | B | Casa (< 20%) | relatório gerencial |
| | Garantias (alienação fiduciária, fiança, cota) | B | Set | relatório; texto, sem número |
| | Concentração em devedores (top 5) e em setores | B | Set | relatório |
| | Inadimplência (CRIs em atraso ÷ carteira) e CRIs em recuperação | B | Set | relatório; "nenhum CRI em atraso" só com a frase do documento |
| | Duration | B | Set | relatório (nem todos publicam: "não informa") |
| | Subordinação (cotas sênior/mezanino) | B | Set | texto |
| Risco | Alavancagem, liquidez, PL, cotistas | B/P | Casa | igual ao tijolo |

Papel **não tem** vacância, WAULT nem cap rate: as linhas ficam "Não se aplica" e recolhidas (hoje o app mostra "não se aplica" só na vacância; estender).

### 5.5 Fora do escopo desta aba
ETFs (GPUS11, MUND11, GOLD11, SPHQ, VOO) e Bitcoin têm abas próprias (Composição, Halvings); ficam como estão.

## 6. A folha que abre no toque (o centro do pedido)

Usar o `sheet()` que já existe. Estrutura fixa, da cima para baixo; cada bloco some se não tem conteúdo (nunca "—" órfão):

```
┌─ P/L ───────────────────────────── ✕ ┐
│ 31,7                    [! Atenção]   │
│ de hoje 14:32 · balanço 3T26          │
│                                       │
│ O que é                               │
│ Quantos anos de lucro você paga ao    │
│ comprar a ação hoje.                  │
│                                       │
│ Bom ou ruim para o setor              │
│ Régua do setor (elétricas): até 12 =  │
│ ✓ · 12 a 18 = ! · acima = ✗           │
│ Fonte: Tensão, 20/12/2026, RI da CMIG │  ← ou "Sem régua do setor escrita.
│ Régua da casa: P/L < 15 (Cerrado 16)  │     Usando a da casa e o histórico."
│ Contra a própria empresa: mediana de  │
│ 5 anos = 9,4 → hoje está 3,4x acima   │
│                                       │
│ A conta                               │
│ R$ 47,29 ÷ LPA R$ 1,49 = 31,7        │
│  • R$ 47,29: cotação de hoje 14:32    │
│  • R$ 1,49: lucro dos controladores   │
│    12m ÷ ações (ver abaixo)           │
│                                       │
│ De onde veio                          │
│ ITR 3T26 (30/09/2026), entregue em    │
│ 11/11/2026 · DRE consolidada, conta   │
│ 3.11.01 · [abrir na CVM]              │
│                                       │
│ ▸ Histórico (10 anos)  ← gráfico pequeno │
│                                       │
│ Leitura do indicador. A decisão de    │
│ aporte é do Comitê.                   │
└───────────────────────────────────────┘
```

Regras da folha:
1. **"A conta" mostra os números reais com os rótulos das entradas**, cada entrada com seu documento, conta CVM, período e data de entrega (vem de `insumos[]`). O exemplo do Rigel ("R$ 47,29 / LPA 1,49 = 31,7") entra assim. Se um insumo é o preço, ele leva a hora da cotação; se é do Comitê, "do Comitê de DD/MM".
2. **"Bom ou ruim para o setor"** sempre diz qual das 3 réguas mandou e cita a fonte. Ausência de régua do setor é dita em palavras (não esconder a seção).
3. **"De onde veio"** tem link só `http(s)` (mesma função `urlOk` que já existe). Campo `entregue` mostra a data de entrega do documento, porque revisão de balanço muda número (CVM: "versão 2").
4. **Ação técnica especial**: 
   - *Sem dado*: a folha abre e diz "Sem dado. Procurei em: [lista de documentos]. O que falta: [o que]." Nunca abre vazia.
   - *Não se aplica*: "Este indicador não vale para bancos (o EBITDA não existe em instituição financeira; o que o substitui é ...)" com link para o indicador substituto.
   - *Estimado*: se um especialista estimou (ex.: recorrente do HGLG11), a folha tem faixa amarela no topo "Estimativa do especialista, não número do documento" e o chip não é bom/ruim.
   - *Revisado pela auditoria contábil (ponto 5 do plano)*: dado reprovado pelo 02 vira "em revisão" e a folha diz o porquê; sem régua aplicada.
5. **Tamanho**: a folha rola por dentro; cabeçalho (nome, valor, chip) fixo.
6. **Acessibilidade**: `role="dialog" aria-modal`, foco volta à linha ao fechar, o chip tem `aria-label="Leitura: atenção. Régua do setor"`. Alvo de toque das linhas ≥ 48 px.

## 7. Selo "de hoje" e o Comitê (regra da casa)

- Indicador de preço (P/L, P/VP, DY, EV/EBITDA, P/FFO, cap rate, liquidez) usa a cotação de `precoVivo` e mostra "de hoje HH:MM" na segunda linha. Pregão fechado: "último fechamento, DD/MM". Cotação atrasada (> 40 min em pregão): o selo fica amarelo com "cotação de HH:MM (atrasada)".
- Se o valor de hoje difere do Comitê em mais de 5%, a folha mostra as duas linhas lado a lado: "de hoje 31,7 · do Comitê (26/12) 29,9". Isso evita o susto de "por que o P/L mudou?" e reforça que o Comitê só muda na rodada.
- **Nada aqui grava em `val`.** `Indicadores.precoDia` refaz só os de preço, em memória.
- Indicador "do Comitê" (Graham, Bazin, DCF, preço máximo) **não aparece nesta aba**; continua na Visão geral. Só P/L, P/VP, DY e LPA/VPA repetem, para comparação.

## 8. Contrato de dados que peço ao Rigel (combinado por mensagem)

Item em `indicadores/<T>.json`:

```json
{ "id": "pl", "nome": "P/L", "grupo": "valuation", "origem": "preco|balanco|serie",
  "valor": 31.7, "unidade": "x|%|R$|anos|texto",
  "leitura": "bom|atencao|ruim|semRef|semDado|naoInforma|naoSeAplica",
  "reguaUsada": "casa|setor|historia|nenhuma",
  "faixa": { "bom": "<=12", "atencao": "12-18", "ruim": ">18", "regra": "texto", "fonte": "...", "data": "2026-12-20", "grupoSetor": "eletricas" },
  "historia": { "mediana5a": 9.4, "n": 5 },
  "conta": "R$ 47,29 ÷ LPA R$ 1,49",
  "insumos": [ { "rotulo": "LPA 12m", "valor": 1.49, "doc": "ITR 3T26", "contaCvm": "3.11.01", "periodo": "2026-09-30", "entregue": "2026-11-11", "url": "https://..." } ],
  "estimado": false,
  "naoInforma": { "procurei": ["relatório gerencial nov/2026", "informe trimestral"] },
  "aviso": "texto curto opcional" }
```

- `leitura` é calculada pelo Rigel a partir da `faixa`; o app só pinta. Se `faixa` falta, `semRef`.
- `precoDia(json, preco, horaCotacao)` devolve os itens de origem "preco" refeitos, com `insumos` atualizados.
- Os textos de "o que é" e "como ler" continuam em `explicacoes.json`; a folha usa esse texto e **cai para um texto mínimo gerado do próprio item** se o id não existir (corrige os 28 ids faltantes).

### Lacunas de dado que esta aba depende de fechar (não são de desenho)
1. Ativo e passivo circulantes (liquidez corrente): CVM DFP 1.01 e 2.01; Rigel grava.
2. Basileia, CET1, inadimplência, cobertura, eficiência dos bancos: release/Pilar 3 (RI de BB, Bradesco, Itaú); só o Basalto com `doc`.
3. Índice combinado, sinistralidade, solvência (BBSE3, PSSA3): informativo mensal da BB Seguridade e reporte setorial da Porto; SUSEP. Sem documento, "não informa".
4. Vacância financeira, WAULT, NOI/cap rate, LTV, inadimplência, spread, duration dos FIIs: relatório gerencial (Fundos.NET); hoje só o informe CVM está em `fundamentos/<FII>.json`. JURO11 e KNCR11 têm `trimestres` sem aluguel/vacância (papel): correto, mas o app deve dizer "não se aplica" e não "sem dado".
5. Réguas do setor (seção 3, item 2): uma por indicador × setor, escrita pelo especialista com fonte e data. Sem elas a aba funciona, mas cinza.
6. Uma só base de Rf e inflação para ações e FIIs (correção 1 do 06): o spread e o prêmio do papel dependem disso.

## 9. Entrega ao CEO (trecho para integrar; não altero `app.js`/`styles.css`)

**CSS novo** (tokens + classes, mesmo padrão `pa-`):

```css
:root{--lei-bom:#0a7d57;--lei-bom-bg:#e6f4ee;--lei-at:#a16207;--lei-at-bg:#fbf1dc;--lei-ruim:#c62f3f;--lei-ruim-bg:#fbe9eb}
[data-tema=escuro]{--lei-bom:#4ade9c;--lei-bom-bg:#12382b;--lei-at:#f2c34b;--lei-at-bg:#3a2e10;--lei-ruim:#ff8a94;--lei-ruim-bg:#3d1a1f} /* conferir contraste ≥4,5:1 ao integrar */
.ind-lin{display:grid;grid-template-columns:1fr auto;gap:2px 8px;min-height:52px;padding:8px 0;border-bottom:1px solid var(--line);align-items:center;cursor:pointer}
.ind-lin .ind-v{font-size:16px;font-weight:600;color:var(--tx);text-align:right;white-space:nowrap}
.ind-lin .ind-m{grid-column:1/-1;display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--mut)}
.ind-chip{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
.ind-chip.bom{color:var(--lei-bom);background:var(--lei-bom-bg)}
.ind-chip.at{color:var(--lei-at);background:var(--lei-at-bg)}
.ind-chip.ruim{color:var(--lei-ruim);background:var(--lei-ruim-bg)}
.ind-chip.sem{color:var(--mut);background:rgba(var(--fg-rgb),.06)}
.ind-grp>summary{display:flex;justify-content:space-between;min-height:48px;align-items:center}
.ind-sel{font-size:12px;color:var(--mut)}   /* "de hoje HH:MM" */
.ind-sel.velha{color:var(--lei-at)}
```

(`--line` e `--fg-rgb` existem hoje; conferir o nome exato do token de linha ao integrar. Tokens do tema escuro são proposta, não medidos.)

**Renderização** (pseudo-JS, só apresentação): `grupos.map(g => <details class="ind-grp"> ... linhas.map(l => ind-lin) )`; `data-paind2="<id>"` no clique da linha abre `sheet()` com os blocos da seção 6; chip = `símbolo + texto` por `leitura`; valor via a `F()` única (nunca recalcular nada).

## 10. Verificação que faço depois que o Rigel entregar (gatilhos)
Medir em 360×780 e 390×844 (Edge headless): zero valor cortado; alvo de toque ≥ 48 px na linha; contraste dos 3 chips ≥ 4,5:1 nos dois temas; uma ação de cada setor (WEGE3, KLBN4, BBAS3, BBSE3, CMIG4), um FII de tijolo (HGLG11), um de papel (KNCR11) e um sem trimestres (JURO11); conferir que nenhuma linha colorida tem `faixa.fonte` vazia.

## 11. Divergências e pontos abertos
- **Com o Rigel:** concordo com grupos recolhíveis, folha, selo de hoje e sem dado. Divergi em bolinha → chip com texto (seção 2). Pedi a forma da `faixa` e `insumos[]` (seção 8). Resposta dele ainda pendente quando fechei este arquivo (a mensagem foi enviada ao card e o `maestri ask` ficou bloqueado até ele terminar; não reenviei).
- **Para o dono decidir:** (a) se a aba pode mostrar chip "Ruim" em ativo que o Comitê mantém (ex.: BBAS3 ROE 2,8% ✗ e veredito "MANTER"); proponho sim, com a frase "Leitura do indicador; a decisão é do Comitê", para não contradizer a Regra Suprema (nenhuma trava cega); (b) se o chip do grupo (contagem ✓ ! ✗) deve existir: risco de virar "nota" disfarçada; recomendo mostrar só a contagem, nunca somar em nota.
- **Para o Advogado do Diabo (06):** o risco principal é chip verde dar conforto indevido; por isso `bom` exige régua com fonte e a folha sempre mostra a régua e a história.
- **Não testado em aparelho nem com dados reais** (o desenho foi feito lendo o código e os JSONs de hoje).

## Fontes
- `pagina_acao.js` (849 linhas), `explicacoes.json`, `fundamentos/{BBAS3,BBSE3,PSSA3,WEGE3,KLBN4,SAPR4,EGIE3,ITSA4,PETR4,HGLG11,KNCR11,HGCR11}.json`, `fii_indexadores.json`, `analises/{HGLG11,BBAS3}.json`, lidos em 02/01/2027.
- `03_DIAGRAMA_CERRADO.md` (réguas da casa), `conhecimento/acoes-bancos.md` (placar 3T26; números da imprensa marcados [I] lá, não usados aqui como régua).
- Contrastes WCAG: `conhecimento/design-app.md` (medidos por mim em 26/12/2026); WCAG 2.2 critérios 1.4.1, 1.4.3, 1.4.11, 2.5.8 (w3.org).
- Nenhum número de setor foi inventado neste arquivo; os exemplos de faixa (elétricas) na seção 6 e 8 são **ilustração de formato**, não régua: a régua real vem do especialista.

```json
{
  "pareceres": [
    {"ticker": "GERAL", "recomendacao": "AGUARDAR: desenho pronto; implementar atras do Rigel sem ligar cor ate haver regua com fonte", "risco": "chip verde dar conforto sem regua; banco/seguro sem Basileia/sinistralidade nos dados", "tetoExposicaoPct": null, "gatilho": "Rigel entregar indicadores/<T>.json com faixa.fonte e insumos[]; especialistas entregarem reguas do setor", "fontes": ["pagina_acao.js", "explicacoes.json", "fundamentos/*.json", "03_DIAGRAMA_CERRADO.md"]}
  ]
}
```

## FIM DO PARECER
