# Especificação de design — Página da ação (Paleta, 26/12/2026)

Pedido do dono: página de cada ação no app com a TELA do Investidor10 como referência visual (só o desenho das telas; nada de texto, número ou marca deles), gráficos, e no fim a análise do agente em português simples. KLBN4 primeiro, depois as outras 14. Números só de fonte oficial (CVM, RI, B3, BCB); sem fonte = fica de fora.
Este documento não altera código. O CEO integra `app.js`/`styles.css`/`sw.js`.

## 0. Princípios (valem para todas as abas)

1. **Número inteiro, sem reticências.** Valor que não cabe reduz a fonte um degrau (`--t-md` → `--t-sm`) ou quebra a linha. Nunca corta.
2. **Sem dado = fica de fora ou diz "sem dado". Nunca estimado, nunca zero.** Regras na seção 13.
3. **Todo bloco tem rodapé "Fonte"** (`<small class="fonte">`): nome do documento oficial + data. Texto `--t-xs`, cor `--mut`, uma linha, quebra se precisar. Toque abre o link quando existir.
4. **O app só lê.** Nenhum indicador é recalculado no navegador (regra da casa). Os gráficos desenham dados já prontos nos JSON; o único cálculo de apresentação permitido é de escala de eixo, posição de ponto e "se tivesse investido R$ 100" **a partir de série de preços oficial já gravada** (regra 6.3 abaixo). Valuation (Graham, Bazin, DCF, margem, notas) vem de `a.val`, exatamente igual aos outros telas.
5. **Tokens existentes, nada de cor nova.** Barras = `--bar` (primária) e `--bar2` (bronze translúcido, comparação); positivo `--ok`, negativo `--bad`; alerta `--warn`; links/“i” `--info`. Texto `--tx/--mut`. Fundo de card `--card`, interno `--card2`. Sombra `--sh-2`. Raio `--r-lg` nos cards, `--r-md` nos blocos internos. Espaços `--s2…--s5`. Nada de `rgba(255,255,255,…)` fixo: sobreposição usa `rgb(var(--fg-rgb) / .08)`. Funciona nos dois temas sem ramo `if dark`.
6. **Fluidez.** SVG inline, sem biblioteca. Sem `backdrop-filter`, sem `content-visibility`, sem fundo fixo, sem sombra animada, sem `filter`. Cada gráfico ≤ 150 nós; série longa é reduzida antes (seção 6.2). Abas são trocadas por `hidden` (não recria o DOM já montado); gráfico só é desenhado na primeira vez que a aba abre (lazy por aba).
7. **Cor nunca é o único sinal.** Alta/baixa levam sinal (+/−) e seta; barras negativas ficam abaixo da linha-zero; fatias de rosca têm rótulo na lista.
8. **Alvo de toque ≥ 44×44 px** (abas, “i”, períodos, linhas da tabela). O “i” pode ter 20 px visíveis com área de toque de 44 px (`padding` / `::after` inset −12px).

## 1. Estrutura da página (mobile 360–412 px)

```
┌ cabeçalho fixo (sticky, 56 px) ──────────┐  ‹  [logo] KLBN4  Klabin S.A. ⋯
│ preço grande  R$ 3,66   ▲ +1,2% hoje      │  (lido de a.preco/precoVivo; "mercado fechado" quando for o caso)
├ chips: setor · "Você tem 14,5% da carteira" · Nível do Comitê
├ faixa de abas (scroll horizontal, snap) ──┤  Visão geral | Indicadores | Checklist | Proventos | Resultados | Receitas | Comparadores | Lucro×Cotação | Sobre | Conversa
├ conteúdo da aba ──────────────────────────┤
└ (sem rodapé próprio; a navegação inferior do app continua)
```

- **Cabeçalho:** reaproveita o padrão do card aberto (logo `logos/*.svg` ou iniciais, ticker, nome). Botão voltar = `history.pushState` já usado em Alocação. O cabeçalho encolhe para 1 linha ao rolar (só troca de classe, sem animação de layout).
- **Faixa de abas:** `display:flex; overflow-x:auto; scroll-snap-type:x proximity; scrollbar-width:none`. Item: `padding:10px 14px`, `font-size:var(--t-sm)`, `font-weight:650`, `color:var(--mut)`; ativo: `color:var(--tx)` + sublinhado bronze 2 px (`--gold`). A aba ativa é centralizada com `scrollIntoView({inline:'center'})` ao trocar. Gradiente nas bordas só com `mask-image` (barato), não com sobreposição.
- **Ordem das abas (fixa, como o dono pediu):** Visão geral · Indicadores · Checklist · Proventos · Resultados · Receitas · Comparadores · Lucro × Cotação · Sobre/Comunicados · **Conversa do analista**. Como são 10 e a regra "máx. 4 visíveis sem rolar" (conhecimento/design-app.md) não vale para faixa deslizante, ficam todas na faixa; **Conversa do analista** também recebe um botão flutuante “Análise do analista ↓” no fim da Visão geral (atalho, não substitui a aba).
- **URL/estado:** aba na hash (`#acao=KLBN4&aba=indicadores`) para o voltar do celular funcionar entre abas.
- **Aba sem nenhum dado** continua na faixa, mas abre um único cartão `Sem dado ainda` (seção 13). Nunca some, para a ordem ser igual em todas as 15 ações.

## 2. Componentes comuns

### 2.1 Cartão de bloco
`.card` existente + `h2` + (opcional) `h3` bronze + conteúdo + `<small class="fonte">`. Espaço entre blocos `--s3`.

### 2.2 Botão “i” (explicação)
Círculo 20 px, borda `--line2`, letra “i” `--info`, `aria-label="O que é <indicador>"`. Toque abre **bottom sheet** (padrão `.sheet-b` já existente): título, frase de uma linha “o que é”, “como ler” em 1–2 frases, “Por que importa para a nossa carteira” e a fórmula **só em texto**. Mesmo texto para as 15 ações (dicionário único `explicacoes`, lista na seção 14). Nenhum texto copiado de terceiros: redigido por nós em linguagem simples.

### 2.3 Seletor de período (chips)
`.seg` existente, horizontal, 3–5 botões (`1A · 5A · 10A`, ou `1M · 6M · 1A · 5A · 10A`). Período sem dado (série mais curta que o pedido) fica **desabilitado** (`aria-disabled`, `--mut2`, sublinhado tracejado) com legenda `Série começa em MM/AAAA`. Não estica nem repete dado.

### 2.4 Tabela compacta
`display:grid`, 1ª coluna fixa à esquerda (mesmo padrão de Posições), linhas de 44 px, zebra por `--card2`/transparente, números alinhados à direita com `font-variant-numeric: tabular-nums`. Rolagem horizontal só dentro da tabela.

### 2.5 Escala e eixo dos gráficos
- Largura = largura do card (≈ 312–380 px), altura 160 px (linha/barras), 120 px (mini). `viewBox` fixo `0 0 320 160`, `preserveAspectRatio="none"` nunca; só `width:100%;height:auto`.
- Eixo Y: 3 marcas (mín, meio, máx) em `--t-xs`, sem linhas verticais. Linhas horizontais `--line`. Eixo X: 4–5 rótulos (ano ou mês).
- Linha: `stroke-width:1.75`, `stroke-linejoin:round`, sem pontos. Área sob a linha com `fill: rgb(var(--em-rgb) / .08)` (um só `<path>`).
- Interação: toque/arraste no gráfico = linha-guia vertical + bolha com data e valor (um único `<g>` movido por `pointermove`, throttled com `requestAnimationFrame`). Em barras, toque na barra mostra o valor. Soltar mantém o último ponto até tocar fora.
- **Acessibilidade:** `role="img"` + `aria-label` resumindo (“Cotação de KLBN4 em 5 anos: de R$ X a R$ Y”) e a mesma série em tabela dentro de `<details>` “Ver os números” (o mesmo padrão `details.more` do app), que também serve para leitor de tela.

---

## 3. ABA 1 — Visão geral

Ordem dos blocos:

### 3.1 Quadro de 6 indicadores (com “i”)
Grade 2×3 de “tiles” (`--card2`, raio `--r-md`, 12 px de padding). Cada tile: rótulo `--t-xs --mut` + “i”, valor `--t-lg` peso 700, linha pequena abaixo (contexto). Escolha dos 6 (os que respondem “está barata? é boa? paga bem?”):

| # | Indicador | Linha pequena | Campo |
|---|---|---|---|
| 1 | **Preço** | “Dados de DD/MM” (dataBase) | `a.preco`, `a.val` data-base |
| 2 | **P/L** (preço ÷ lucro por ação) | “LPA 12m R$ x” | `a.val.pl`, `premissas.lpa` |
| 3 | **P/VP** | “VPA R$ x” | `a.val.pvp` |
| 4 | **Dividend Yield 12m** | “DPA 12m R$ x” | `a.val.dy` / `a.d12` |
| 5 | **ROE 12m** (= LPA/VPA) | “média 5 anos x%” (`roe5a`) | `a.val` roe12m / `roe5a` |
| 6 | **Dívida líq. / EBITDA** | “ROIC x%” | `fundamentos/<T>.json` → `divLiqEbitda`, `roic` |

(Banco e seguradora: tile 6 vira **Índice de Basileia/Solvência** ou **Margem líquida**; a escolha por setor fica em `cadastro.tilesPorSetor` no JSON, a ser preenchida pelas mesas 02/03; sem isso, mostra os 6 padrão e o que faltar vira “sem dado”.)

Valor absurdo (ex.: P/L de milhares por LPA próximo de zero) **não é escondido nem estimado**: mostra o valor oficial calculado pelo motor com selo `fora da escala` em `--warn` e a linha pequena “lucro quase zero: múltiplo perde sentido” (texto vindo do Comitê, não do app). Ver 13.3.
Fonte: “Release do 3T26 (CVM/RAD, DD/MM/AAAA) · cotação B3 DD/MM”.

### 3.2 Gráfico de cotação
- Linha de fechamento, período `1A · 5A · 10A` (padrão 1A). Cabeçalho do card: preço do último ponto e variação do período (`+x,x%` com sinal e seta, verde/vermelho só aqui).
- Dados: `cotacoes_longas.json` → `series.KLBN4.d` (datas) e `.c` (fechamento ajustado por proventos? **não**: fechamento simples; ver 15.2 sobre ajuste). O app reduz para ≤ 140 pontos (seção 6.2).
- Linha tracejada fina `--gold` com a **média do período** é opcional e fica desligada; o preço do Comitê (`a.preco` / `precoMaxCompra`) aparece como **marca horizontal** “Preço máximo do Comitê R$ x” quando existir e estiver dentro da faixa do eixo (a reta do Graham/Bazin entra na 3.5, não aqui).
- Fonte: “Fechamento B3 via <fonte oficial/cotação gravada>, DD/MM/AAAA”.

### 3.3 “Se você tivesse investido R$ 100”
Cartão com 3 linhas (1A, 5A, 10A): “R$ 100 viraram **R$ xxx,xx**” e, abaixo, mini-barra horizontal (largura proporcional) comparando **a ação**, **CDI** e **IPCA** no mesmo período (três barras empilhadas, cores `--bar`, `--gold`, `--mut2`). Mostrar **dois valores por linha**: “sem proventos” e “com proventos reinvestidos?” — **não**: só o que temos oficialmente. Regra: preço sem proventos e, quando `proventos_eventos.json` cobre todo o período, uma segunda barra “com proventos recebidos (não reinvestidos)”; se o histórico de proventos não cobre o período inteiro, essa segunda barra **não aparece** (e o rodapé diz “proventos de MM/AAAA em diante”).
- Cálculo: `100 × fechamentoFinal / fechamentoInicial` com a mesma série da 3.2. CDI e IPCA: índices acumulados de `historico.json` (`cdi`, `ipca`) ou da série longa BCB gravada em `cotacoes_longas.json` → `indices`. Linha sem série suficiente: some (não mostra “R$ 100”).
- Texto de apoio em português simples: “Se em DD/MM/AAAA você tivesse colocado R$ 100 na Klabin, hoje teria R$ xxx. No CDI teria R$ yyy.”

### 3.4 Rentabilidade 1m–10a (com chave de inflação)
- Tabela de uma linha: colunas `1M · 6M · 1A · 3A · 5A · 10A`, valores `±x,x%` com cor. Segunda linha em `--mut`: **CDI** e terceira **IPCA**. Colunas sem série suficiente: `—` com “sem dado”.
- **Chave “Descontar a inflação”** (toggle 44 px, estado em `hpp_acao_infl` no aparelho). Ligada: troca os valores para o retorno **real** `((1+r)/(1+ipca)-1)` com rótulo “acima da inflação”; o texto do cartão muda de “Rentabilidade” para “Rentabilidade acima da inflação”. É a única conta no app e usa só séries oficiais gravadas.
- Gráfico mini ao lado (barras verticais 1M…10A, uma por período, sinal positivo/negativo).
- Fonte: preços B3, IPCA (IBGE/BCB SGS 433), CDI (BCB SGS 12), DD/MM.

### 3.5 Graham e Bazin do Comitê, com a diferença
Dois cartões lado a lado em 360 px (empilhados abaixo de 340):
| | Graham | Bazin |
|---|---|---|
| Valor | `a.graham` | `a.bazin` |
| Preço hoje | `a.preco` | `a.preco` |
| Diferença | `(valor ÷ preço − 1)` como “**x% acima do preço**” (verde) ou “**x% abaixo**” (vermelho) | idem |
O que estiver **nulo ou inválido** (LPA/VPA ≤ 0, DY mínimo ausente) mostra “sem cálculo: lucro/patrimônio por ação não positivo” e some a diferença. Para valores com sentido contrário ao esperado (ex.: DCF R$ 0,02), a diferença é exibida com o selo `fora da escala` e remetida à Conversa do analista (não escondida).
Barra de “termômetro” abaixo: eixo horizontal com **preço** (marca preta), **Bazin**, **Graham**, **preço máximo** (`precoMaxCompra`) e **teto** (`teto`) numa mesma régua, rótulos alternados acima/abaixo para não colidirem; valores fora da faixa do eixo são ancorados na borda com seta “→ R$ x”. Tudo em um `<svg>` de ≈ 40 nós.
Texto: “O Comitê calcula assim: Graham = √(22,5 × lucro por ação × patrimônio por ação). Bazin = dividendo por ação ÷ 6%.” (6% perene / 8% cíclica, do `a.val`).

### 3.6 Selo do Comitê
Linha final: chip de Nível/Veredito (`a.val.veredito`, `a.badge`), `consenso.tetoExposicaoPct` e `consenso.risco` + `racional` recolhido em `details`. Idêntico aos cards já existentes (mesmo componente), nada recalculado.

---

## 4. ABA 2 — Indicadores

### 4.1 Grade de indicadores (agrupada, com “i”)
Grupos recolhíveis (`details`, aberto o primeiro): **Valuation** (P/L, P/VP, P/EBIT, EV/EBITDA, EV/EBIT, PSR, P/Ativo), **Rentabilidade** (ROE 12m, ROE 5a, ROIC, margem bruta, líquida, EBITDA), **Endividamento** (dív. líq./EBITDA, dív. líq./PL, dív. bruta/PL, liquidez corrente, cobertura de juros), **Eficiência/Crescimento** (CAGR de receita e lucro 5a), **Dividendos** (DY 12m, payout, DPA).
Cada linha: rótulo + “i” à esquerda, valor à direita, **menor linha** “atual vs média de 5 anos” só quando existir média oficial. Formato 2 colunas a partir de 400 px, 1 coluna abaixo (linhas de 44 px).
Indicador que não se aplica ao setor (EV/EBIT de banco, dív. líq./EBITDA de seguradora) **fica fora** com a nota única “Não se aplica a bancos/seguradoras” no fim do grupo (regra da casa), nunca “0”.
Campos: `a.val.*` (os do motor) + `fundamentos/<T>.json` → `indicadores.<nome>` (`valor`, `data`, `fonte`, `media5a`).

### 4.2 Gráfico de barras por ano (do indicador escolhido)
Seletor horizontal (`.seg` rolável) com: **Receita, Lucro líquido, EBITDA, Margem líquida, ROE, Dív. líq./EBITDA, DPA, LPA, VPA, P/L, P/VP**. Padrão: Lucro líquido. Barras verticais anuais (até 10 anos), rótulo do valor no topo de cada barra quando couber (≤ 8 barras), senão só no toque. Barra negativa desce abaixo da linha-zero, em `--bad`; positiva `--bar`. Ano corrente parcial = barra com hachura (`pattern` SVG), legenda “12 meses até 3T26”.
Para indicador em % o eixo vai em %, para valores em R$ usa **escala legível** (R$ mil, mi, bi, nunca notação científica), com a unidade no título do eixo.
Campos: `fundamentos/<T>.json` → `anual[]` com `{ano, receita, lucroLiquido, ebitda, ...}`, `ltm`, `fonte`.
Fonte: DFP/ITR (CVM/RAD), com data de entrega e nº do protocolo/link.

---

## 5. ABA 3 — Checklist

Dois cartões, empilhados, cada um com **resumo no topo** (nota grande, texto de uma linha) e lista recolhida.

### 5.1 Cerrado (17 critérios)
- Topo: `Cerrado: X de 17` + barra segmentada de 17 pedaços (✓ `--ok`, ✗ `--bad`, “sem dado” cinza hachurado), + nota 0–10 (`a.nota`/`val.pontos`).
- Lista: ícone ✓ / ✗ / ◌ + critério (texto de `val.criterios[].c`) + **valor que decidiu** quando existir (ex.: “ROE 5a 8,1% (> 15%?)”). Toque abre o “i” do critério (explicação em 2 linhas, da 03_DIAGRAMA_CERRADO.md reescrita para linguagem simples).
- Critério sem dado **não é ✗**: é ◌ “sem dado” e não entra na contagem do denominador visível (“X de 15 avaliados · 2 sem dado”). Esse é o único ponto em que o número da tela difere do motor; o motor decide a nota oficial e o app mostra os dois (“nota oficial do Comitê X,X”).
- Campo: `a.val.criterios[]` `{c, ok, valor?, fonte?}`; `a.val.pontos`.

### 5.2 Buffett (6 pilares do nosso Comitê)
- Topo: `Nota Buffett X,X / 10` + chip de moat (`Fraco/Médio/Forte`) + recomendação qualitativa (`AGUARDAR`/`COMPRAR`) em chip.
- **Gráfico radar de 6 eixos** (SVG, 1 polígono + 1 grade; 6 pilares: competência, moat, ROE/ROIC, owner earnings, gestão/alocação, preço × valor). Em lista abaixo, **barra horizontal 0–10** por pilar (mesma cor, sem arco-íris), com o porquê em 1 linha e “i”. Radar é só decoração informativa: se faltar qualquer pilar, **troca o radar por barras** (um radar com eixo ausente engana).
- Texto `porque` do Comitê em `details.more`: “Por que o Comitê diz AGUARDAR”.
- Campo: `a.val.buffett` `{nota, moat, pilares{competencia,moat,roe_roic,ownerEarnings,gestao,precoValor}, recomendacaoQualitativa, porque}`.

---

## 6. ABA 4 — Proventos

### 6.1 Barras por ano
Barras anuais de **dividendos + JCP por ação** (empilhado: dividendo `--bar`, JCP `--bar2`, JCP **bruto** com legenda “bruto, antes do IR de 17,5%”). Até 10 anos. Linha do **DY do ano** em pontos pequenos sobre as barras (eixo direito `%`), opcional (liga/desliga em chip “Mostrar DY”).
Campo: `proventos_eventos.json` (agregado por ano pelo `proventos_carteira.js`, que já existe) → por papel: `{ano, dividendo, jcp, total}`.
### 6.2 Cartões-resumo
`DY 12m` · `Payout 12m` (distribuído ÷ lucro) · `Último provento` (valor, data-com, data de pagamento) · `Próximo anunciado` (se houver; senão “sem anúncio”). Payout acima de 100% ganha selo `acima do lucro` (`--warn`) com frase curta (“pagou mais do que lucrou no período”), sem julgamento (o julgamento fica na Conversa).
### 6.3 Tabela de proventos
Colunas: **Tipo** (Dividendo/JCP/Rendimento) · **Data-com** · **Pagamento** · **Valor por ação** · **Líquido** (JCP −17,5%). Mais recentes primeiro, 12 linhas e “ver mais”. A coluna “**Você recebeu**” (quantidade na data-com × valor) só aparece onde o livro de proventos (`proventos_carteira.js`, `movimentos`) fecha; senão não existe a coluna para aquela linha. Selo `B3 ✓` onde o extrato confirma.
### 6.4 Quanto o dono já recebeu
Total recebido na vida (livro de proventos) e nos últimos 12 meses, com a mesma regra “ativo cujo histórico não fecha fica fora dos totais”.
Fonte: comunicados da companhia (RAD/RI) e extrato B3, com data.

---

## 7. ABA 5 — Resultados

### 7.1 Receita × lucro (barras agrupadas)
Por ano (ou por trimestre, chip “Anual / Trimestral”): duas barras por período, **Receita líquida** (`--bar`) e **Lucro líquido** (`--gold`), uma linha fina de **margem líquida** (%) em eixo secundário opcional. Últimos 10 anos / 12 trimestres. Lucro negativo desce da linha-zero.
### 7.2 Tabela anual (rolagem horizontal com 1ª coluna fixa)
Linhas: Receita líquida, Lucro bruto, EBITDA, EBIT, Lucro líquido (controlador), Margem líquida, Dívida líquida, Caixa, Fluxo de caixa operacional, Capex. Colunas = anos. Valores em R$ mi (unidade no título), variação anual em linha pequena abaixo (`+x,x%` cor). Célula sem dado: `—` (nunca 0).
### 7.3 Último resultado
Cartão destacado com “**3T26**, divulgado em DD/MM” (de `resultados.json` → `itens`), 3–4 números do documento e o **link do PDF/RAD**. O texto da “primeira leitura” do robô só aparece como lido do documento (literal), com o selo `lido do documento`. Análise completa do analista (`analisesResultados`) vai recolhida: “Análise do trimestre”.
Campo: `fundamentos/<T>.json` → `anual[]`, `trimestral[]`; `resultados.json`/`analisesResultados`.
Fonte: DFP/ITR (CVM/RAD) com protocolo.

---

## 8. ABA 6 — Receitas

### 8.1 Roscas
Duas roscas (usa `donutSVG` existente, `app.js:529`) com legenda ao lado, máx. 6 fatias + “Outros”:
- **Por negócio/segmento** (ex.: Klabin: Papéis, Celulose, Embalagem…);
- **Por país/região** (Brasil, Exterior; abertura por país só quando o ITR/Formulário de Referência trouxer).
Centro da rosca: receita total do período e o período. Fatia → toque destaca a linha na legenda e mostra % + valor em R$.
### 8.2 Evolução do mix
Barras 100% empilhadas por ano (3–5 anos) quando houver ≥ 2 anos de segmentação comparável; senão não aparece (nota “mix de anos anteriores não comparável”).
Cores: sequência fixa de 6 tons do tema (`--bar`, `--gold`, `--info`, `--ok`, `--warn`, `--mut2`) na ordem de tamanho, **a mesma cor para o mesmo negócio** nas duas roscas e nas barras. 7ª+ = “Outros” em `--mut2`.
Campo: `fundamentos/<T>.json` → `receitas.segmentos[]` `{nome, valor, pct, ano, fonte}`, `receitas.geografia[]`.
Fonte: nota explicativa “Informações por segmento” (ITR/DFP).

---

## 9. ABA 7 — Comparadores

### 9.1 Linha contra IBOV, CDI e IPCA
Gráfico de **retorno acumulado base 100** (ou %) de 4 linhas: ação (`--em`), IBOV (`--gold`), CDI (`--mut`), IPCA (`--mut2`, tracejado). Período `1A · 3A · 5A · 10A` (só os que a série cobre). Legenda em chips tocáveis (liga/desliga cada linha, mínimo 1 ativa). Rótulo final de cada linha à direita (`+x%`). Tabela abaixo com o retorno final de cada uma no período e “**a ação ganhou/perdeu do CDI por x pontos**”.
Campo: `cotacoes_longas.json` → `series.KLBN4`, `series.IBOV`, `indices.cdi`, `indices.ipca` (mesma data-base).
### 9.2 Pares (opcional, só se houver dado)
Tabela dos pares do mesmo setor **que estão no Comitê** (carteira ou radar): P/L, P/VP, DY, ROE, dív./EBITDA, Nota do Comitê. Sem terceiros fora do nosso cadastro nesta versão (tela só do que o app já sabe). Linha da própria ação destacada em `--card2` e topo.
Fonte: preços B3, BCB.

---

## 10. ABA 8 — Lucro × Cotação

Dois eixos no mesmo gráfico anual (até 10 anos): **barras = lucro líquido por ação (LPA)** e **linha = cotação de fechamento do fim do ano** (ou preço médio do ano, a escolher na integração, mas igual para as 15). Abaixo, a leitura em uma frase vinda do Comitê (“Em 2024 o lucro caiu e a ação caiu junto” — só se estiver escrita em `analises/<T>.json → lucroXCotacao`; o app **não** escreve frase sozinho).
Cartão complementar: **P/L ao fim de cada ano** (cotação ÷ LPA, vindo calculado do JSON, não do app) em barras pequenas.
Ano com lucro ≤ 0: barra negativa; P/L desse ano `—` (“sem sentido com lucro ≤ 0”).
Campo: `fundamentos/<T>.json → anual[].lpa`; `cotacoes_longas.json → fechamentoAnual`.

---

## 11. ABA 9 — Sobre / Comunicados

### 11.1 Sobre
Do `perfis.json` (`oQueFaz`, `comoGanha`, `setor`, `pais`, `curiosidade`) em cartão com 3 blocos curtos (títulos bronze: “O que faz”, “Como ganha dinheiro”, “Curiosidade”), chips de setor e país, e **fontes com link e data** (`fontes[]`, `data`). Sem perfil: “ainda não escrito” (padrão já usado).
### 11.2 Cadastro
Razão social, CNPJ, site de RI, ações em circulação (`ações` do `premissas`), governança/segmento B3 — **só os que têm fonte** (RI, B3). Sem fonte = linha não existe.
### 11.3 Comunicados e resultados
Lista de `resultados.json` → `itens` filtrada pela ação, mais recentes primeiro: ícone do tipo (Release, DFP/ITR, Fato Relevante, Comunicado), título, data, **botão “Abrir documento”** (link RAD/RI, abre fora do app). Selo `novo` por 3 dias. Linha abre detalhe com a primeira leitura literal + “Análise do analista” (de `analisesResultados`). 8 itens e “ver mais”. Sem itens: “Nenhum documento novo desde a primeira varredura (25/12/2026)”.
Fonte: CVM/RAD e Fundos.NET (robô de resultados), data da última varredura.

---

## 12. ABA 10 — Conversa do analista (no fim)

### 12.1 Formato “conversa”
Cartão tipo mensagem, avatar do analista (iniciais + fundo `--em`), nome do especialista do setor (ex.: “Eucalipto · papel e celulose”) e **data da análise**. Texto em **português simples**, primeira pessoa, 4–7 balões curtos (máx. 3 linhas cada), na ordem fixa:
1. **Em uma frase**: a recomendação convicta (“AGUARDAR KLBN4 porque…” ou “CHEGOU A HORA DE COMPRAR…”) + o gatilho que muda a tese.
2. **O que a empresa faz hoje e como vai**: 1–2 balões.
3. **Os números que importam** (3 no máximo, cada um com fonte e data inline).
4. **O que me preocupa / o que me anima**.
5. **O que isso significa para a sua carteira** (percentual atual, teto do Comitê, “sem aporte e sem venda”).
6. **O que eu não consegui confirmar** (sempre presente, mesmo vazio: “Nada pendente” — no padrão dos pareceres).
Rodapé: “Isto é análise do nosso Comitê, não ordem de compra ou venda; quem decide é você.”
Texto vem **inteiro** de `analises/<T>.json → conversa[]` (`{quem, texto, fonte?}`); o app não escreve nem resume.

### 12.2 DCF simples em frases
Cartão `DCF em 5 passos` (lista numerada, uma frase por passo, com os números do motor):
1. “Projetamos o caixa livre dos próximos 10 anos partindo de R$ x e crescendo y% ao ano.”
2. “Trazemos cada ano a valor de hoje com taxa de desconto de z% (custo do dinheiro que exigimos).”
3. “Somamos o valor depois do 10º ano (perpetuidade, crescimento de g%): isso é w% do total.”
4. “Subtraímos a dívida líquida e dividimos pelas N ações: dá R$ ___ por ação.”
5. “Exigimos margem de segurança de m%: o **preço máximo de compra** fica em R$ ___; o preço hoje é R$ ___.”
Números de `a.val.dcf`, `pvFluxos`, `pvTerminal`, `pesoTerminal`, `premissas`, `margemExigida`, `precoMaxCompra`. Gráfico opcional minúsculo: barras empilhadas “fluxos × valor terminal” (2 segmentos) e um semáforo `Preço hoje × preço máximo`.
**Quando o DCF não tem sentido** (caso real: Klabin DCF R$ 0,02 por LPA próximo de zero, `margem` −12.978%): o cartão **não exibe o valor do DCF nem o termômetro**; mostra o selo `DCF sem sentido hoje` e **a frase do Comitê** (`val.motivos`/`consenso.divergencia`: “o DCF de R$ 0,02 é artefato do motor, não valor justo”). Exibir −12.978% numa tela de investidor é pior que não exibir; a regra é: **se `dcf.valido === false` ou `|margem| > 100`, oculta e explica** (campo novo `val.dcfValido` na integração; até existir, o limite 100% no app só decide **mostrar ou não**, nunca altera número).

### 12.3 Números completos (recolhido)
`details` “Ver todos os números do Comitê”: tabela com **todos** os campos de `a.val` (preço, LPA, VPA, DPA, PL, PVP, Graham, Bazin, DCF e suas premissas Ke/g/gIni, margem dinâmica, notas por método, peso na classe e na carteira, teto, consenso) com fonte/data de cada um (`val.fontes`, `naoConfirmado`). Fechado por padrão. É onde mora o que não cabe na conversa.
Campo: `analises/<T>.json` + `carteira_dados.json → ativos[].val`.

---

## 13. Como mostrar “sem dado” (padrão único)

Cinco estados, sempre os mesmos:

| Estado | Quando | Como aparece |
|---|---|---|
| **Sem dado (célula)** | indicador sem fonte oficial | `—` em `--mut2` + `title`/“i” com “Sem fonte oficial confirmada”. Nunca 0, nunca “N/D” solto. |
| **Sem dado (tile/linha)** | idem, mas o rótulo é importante | valor `sem dado` em `--t-sm --mut2` |
| **Sem dado (gráfico)** | série ausente ou < 3 pontos | o card inteiro vira cartão tracejado (`border:1px dashed var(--line2)`) com ícone ◌, título do bloco, “Ainda não temos este dado de fonte oficial” e **o que falta** (“Faltam as DFPs de 2016 a 2021”). Altura fixa de 96 px para a página não pular. |
| **Parcial** | série cobre só parte do período | desenha o que há; o trecho sem dado não é interpolado; legenda “dados a partir de MM/AAAA”; chip do período mais longo fica desabilitado |
| **Fora da escala** | valor oficial, mas sem sentido (múltiplo com lucro ≈ 0, margem −12.978%) | mostra o valor do motor com selo `fora da escala` (`--warn`) **ou** oculta e explica (DCF, seção 12.2); o critério é regra do Comitê, não do app |

Nunca: interpolar, “arredondar para cima”, copiar do ano anterior, usar fonte de terceiros (Investidor10 incluso) como substituto.
Sem **nenhum** dado na aba: cartão único “Sem dado ainda — esta aba será preenchida quando a análise de <TICKER> sair” (o robô/especialista preenche `fundamentos/<T>.json`).

## 14. “i” — dicionário de explicações (redigido por nós)

Um texto por indicador, 2 frases + fórmula em palavras + “como ler para nossa carteira”. Lista mínima: P/L, P/VP, LPA, VPA, DPA, DY, payout, ROE, ROIC, margem bruta/líquida/EBITDA, dív. líq./EBITDA, dív. líq./PL, liquidez corrente, cobertura de juros, EV/EBITDA, EV/EBIT, PSR, CAGR, Graham, Bazin, DCF, margem de segurança, Cerrado (cada um dos 17), cada pilar de Buffett. Arquivo sugerido: `explicacoes.json` (chave = id do indicador), escrito pela mesa 03 com revisão da Paleta (linguagem) e do Fisco para o que envolve tributo (JCP 17,5%). O app só renderiza.

## 15. Dados esperados por bloco (contrato)

### 15.1 Resumo por bloco
| Bloco/aba | Arquivo → campo | Fonte oficial | Gerado por |
|---|---|---|---|
| Cabeçalho, 6 indicadores (preço, P/L, P/VP, DY, ROE) | `carteira_dados.json → ativos[].preco/.val.*`; `cotacoes.json` (ao vivo) | cotação B3; release e DFP (CVM/RAD) | `valuation.ps1`; robô de cotações |
| Dív. líq./EBITDA, ROIC, demais indicadores | `fundamentos/<T>.json → indicadores.<nome> {valor, data, fonte, media5a}` | DFP/ITR (CVM/RAD) | especialistas do setor + mesa 03 |
| Gráfico de cotação, “R$ 100”, rentabilidade, comparadores | `cotacoes_longas.json → series.<T> {d[], c[]}`, `series.IBOV`, `indices.cdi`, `indices.ipca`, `fechamentoAnual` | B3 (fechamentos), BCB SGS 12 (CDI) e 433 (IPCA) | extensão do robô `historico.js` (atual cobre só ~61 dias desde 25/09/2026: **insuficiente** para 5A/10A) |
| Graham/Bazin/DCF/margem/preço máximo | `ativos[].graham`, `.bazin`, `.val.dcf/.precoMaxCompra/.margem/.teto` | cálculo do Comitê sobre dados oficiais | `valuation.ps1` |
| Cerrado (17) | `ativos[].val.criterios[]`, `.pontos`, `.nota` | idem | `valuation.ps1` + mesa 02 |
| Buffett (6 pilares) | `ativos[].val.buffett` | idem | mesa 02 |
| Barras por ano (receita, lucro, etc.), resultados, tabela anual | `fundamentos/<T>.json → anual[]`, `ltm`, `trimestral[]` | DFP/ITR (CVM/RAD), protocolo/link por ano | mesas 02/03 + especialista do setor |
| Proventos | `proventos_eventos.json` + `proventos_carteira.js` (livro) | anúncios CVM/RI; extrato B3 | robôs de proventos (existentes) |
| Receitas (negócio e país) | `fundamentos/<T>.json → receitas.segmentos[]`, `.geografia[]` | nota “Informações por segmento” do ITR/DFP; Formulário de Referência | especialista do setor |
| Lucro × Cotação | `fundamentos/<T>.json → anual[].lpa`; `cotacoes_longas.json → fechamentoAnual`; `analises/<T>.json → lucroXCotacao` | DFP + B3 | idem |
| Sobre | `perfis.json → perfis.<T>` | RI/Wikipedia (com link e data) | `perfis_montar.js` |
| Comunicados | `resultados.json → itens[]` + `carteira_dados.json → analisesResultados` | CVM/RAD, Fundos.NET | `resultados.js` + varredura 18h30 |
| Conversa do analista | `analises/<T>.json → conversa[]`, `dcfFrases[]`, `dataAnalise`, `analista` | parecer do especialista com fonte e data | especialista + Advogado do Diabo (06) |
| Números completos | `ativos[].val.*`, `val.fontes`, `val.naoConfirmado` | idem | `valuation.ps1` |

### 15.2 Esquemas propostos (para as mesas preencherem; o app só lê)

`fundamentos/<T>.json`
```json
{
  "ticker": "KLBN4", "moeda": "BRL", "unidade": "R$ mi", "atualizadoEm": "2026-12-26",
  "indicadores": { "pl": {"valor": 0, "data": "2026-09-30", "fonte": "ITR 3T26 (CVM/RAD) protocolo ...", "media5a": 0} },
  "anual": [ {"ano": 2025, "receitaLiquida": 0, "lucroBruto": 0, "ebitda": 0, "ebit": 0,
              "lucroLiquidoControlador": 0, "lpa": 0, "vpa": 0, "dpa": 0, "dividaLiquida": 0,
              "caixa": 0, "fco": 0, "capex": 0, "fonte": "DFP 2025 ... link", "data": "2026-03-xx"} ],
  "trimestral": [ {"periodo": "3T26", "...": 0, "fonte": "..."} ],
  "receitas": { "segmentos": [ {"nome": "", "valor": 0, "pct": 0, "ano": 2025, "fonte": ""} ],
                "geografia":  [ {"nome": "Brasil", "valor": 0, "pct": 0, "ano": 2025, "fonte": ""} ] },
  "naoConfirmado": ["texto do que falta"]
}
```
Regra: campo ausente = “sem dado”; `null` explícito = “confirmado inexistente/não se aplica”; **número zero só quando a fonte diz zero**.

`cotacoes_longas.json`
```json
{ "versao": 1, "geradoEm": "", "fonte": "B3/Yahoo (fechamento) + BCB SGS",
  "series": { "KLBN4": {"d": ["2016-12-30", "..."], "c": [0, 0], "ajusteProventos": false, "inicio": "2016-12-30"},
              "IBOV": {"d": [], "c": []} },
  "indices": { "cdi": {"d": [], "acum": []}, "ipca": {"m": ["2016-12"], "pct": []} },
  "fechamentoAnual": { "KLBN4": {"2025": 0} }, "falhas": [] }
```
Tamanho: 10 anos × 252 pregões × 15 ações ≈ 38 mil pontos; guardar em **semanal** (≈ 520 pontos por ativo e por índice) para o arquivo ficar < 400 KB e o app não gastar CPU; o diário dos últimos 12 meses fica em `historico.json`. O app **não faz** downsampling pesado: lê já em semanal e só reduz para ≤ 140 pontos por *max-min por balde*.
Observação: sem proventos reinvestidos (preço puro). O cartão “R$ 100” diz “sem proventos” e usa o livro de proventos só onde cobre.

`analises/<T>.json`
```json
{ "ticker": "KLBN4", "analista": "Eucalipto · papel e celulose", "dataAnalise": "2026-12-26",
  "recomendacao": "AGUARDAR", "gatilho": "…",
  "conversa": [ {"quem": "analista", "texto": "…", "fonte": "Release 3T26 Anexo 1, 24/11/2026"} ],
  "dcfFrases": ["passo 1…", "passo 5…"],
  "lucroXCotacao": "…", "naoConfirmado": ["…"], "advogado": "…" }
```

## 16. Rolagem leve — orçamento
- Página aberta: ≤ 600 nós SVG/DOM por aba (a aba só monta ao abrir); imagens = só o logo.
- `contain: layout paint` em cada `.card` do corpo (barato, mantém a rolagem); **sem** `content-visibility`.
- Pointer events com `passive: true` fora do gráfico; dentro do gráfico `touch-action: pan-y` (rolar a página) e arrastar horizontal para a linha-guia, sem tirar o scroll vertical.
- Fonte Inter já local (`fonts/`). Sem `@import`.
- Teste de aceitação: CPU 4× mais lenta (padrão da casa) rola a Visão geral sem soltar quadros perceptíveis; aba trocada < 100 ms.

## 17. Aceitação (para a Paleta conferir depois da integração)
1. 360, 390 e 412 px: nenhum valor cortado, sem rolagem horizontal da página (só faixa de abas e tabelas).
2. Tema claro e escuro: contraste ≥ 4,5:1 texto, ≥ 3:1 gráfico (tokens já medidos em `conhecimento/design-app.md`).
3. KLBN4: DCF “sem sentido” oculto e explicado; P/L “fora da escala”; posição 14,5% (acima do teto 10%) aparece como estado permanente do Comitê, não como alerta novo.
4. Qualquer bloco sem fonte oficial: estado “sem dado” padrão, nunca número.
5. Todos os textos do app em português do Brasil, vírgula decimal, R$ com separador de milhar.
6. Nenhum texto, número ou marca do Investidor10 em arquivo do repositório.

## 18. Riscos e pontos que dependem de outros
- **Histórico de preços de 5–10 anos não existe hoje** (`historico.json` começa em 25/09/2026). Sem `cotacoes_longas.json` as abas Visão geral (gráfico, R$ 100, rentabilidade), Comparadores e Lucro × Cotação ficam em “sem dado”. Fonte candidata: B3 (séries históricas) / arquivo de fechamentos que o robô `historico.js` passe a gravar; decisão de fonte é do CEO/Lastro, não minha.
- **Fundamentos anuais** (DFP/ITR) não estão estruturados em JSON por ano; a página depende das mesas 02/03 + especialistas do setor preencherem `fundamentos/<T>.json` (KLBN4 primeiro).
- **Ajuste por proventos/desdobramentos** na série de preço: definir se o fechamento é ajustado; recomendação da Paleta = **não ajustado + proventos separados** (evita número que o dono não reconhece na corretora).
- **Banco/seguradora/elétrica** pedem tiles e indicadores setoriais diferentes (seção 3.1 e 4.1); a especificação cobre os padrões, o conteúdo é das mesas.
- Peso do `app.js`: sugiro módulo novo `pagina_acao.js` (carregado sob demanda no primeiro toque numa ação) para não inflar o carregamento inicial.

## Bloco de resumo (lido pelo CEO)

```json
{
  "especialista": "design-app",
  "data": "2026-12-26",
  "recomendacoes": [
    {"ticker": "KLBN4", "recomendacao": "AGUARDAR KLBN4 PORQUE: para a PÁGINA o dado crítico é DCF sem sentido (R$ 0,02, margem -12.978%) e P/L fora da escala; a tela deve ocultar e explicar, não exibir", "risco": "temporario", "tetoExposicaoPct": 2, "gatilho": "fundamentos/KLBN4.json e cotacoes_longas.json preenchidos com fonte; dcfValido no motor", "fontes": ["carteira_dados.json ativos[KLBN4].val (26/12/2026)", "historico.json (início 25/09/2026)", "conhecimento/design-app.md"]}
  ],
  "entregavel": "pareceres/design_pagina_acao_2026-12-26.md",
  "dependencias": ["cotacoes_longas.json", "fundamentos/<T>.json", "analises/<T>.json", "explicacoes.json", "campo val.dcfValido"],
  "naoConfirmado": ["tiles setoriais para banco/seguradora/elétrica (definir com mesas 02/03)", "fonte oficial das séries de 10 anos (B3 ou outra) para cotacoes_longas.json"]
}
```

## FIM DO PARECER
