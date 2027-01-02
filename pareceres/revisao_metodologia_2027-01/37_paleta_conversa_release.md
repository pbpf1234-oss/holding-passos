# 37 — Conversa do analista no estilo release (Paleta, 02/01/2027)

Pedido do dono (02/01/2027): "na conversa do analista no app... podia ser um negócio mais visual, com gráfico, mostrando o que ele está falando... como se fosse um release mesmo, que as empresas costumam fazer. Visualmente eu gosto."

Entregas deste arquivo: (1) o desenho da aba; (2) o formato que o especialista escreve em `analises/<T>.json`; (3) dois pilotos, `37_piloto_BBAS3_release.json` e `37_piloto_HGLG11_release.json` (mesma pasta); (4) o acordo de implementação com o Rigel; (5) o CSS pronto para o CEO. Não alterei `app.js`, `styles.css`, `sw.js`, `pagina_acao.js` nem qualquer `analises/<T>.json`. Regras do plano da noite valem: nada no ar sem Comitê e sim do dono; fonte oficial primeiro; sem dado = cartão "sem dado"; a aba não recalcula valuation nem grava em `val`.

## 0. O que existe hoje e por que não basta

Lido em `pagina_acao.js` (`abaConversa`, `abaConversaFii`, `abaConversaX`) e em `analises/BBAS3.json` e `analises/HGLG11.json`:

- A aba é uma **pilha de balões de texto** (`pa-msg`): o que faz, como ganha dinheiro, último resultado, o que está bom, o que preocupa, "os números em palavras", o que não confirmei. Os números ficam **escondidos dentro de frases** (ex.: o "último resultado" do BBAS3 tem 1.500 caracteres com 12 números).
- Os gráficos existem, mas **em outras abas** (Resultados, Receitas, Lucro × Cotação, Histórico). Quem lê a conversa não vê o gráfico do que está sendo dito.
- Os números comparativos (3T26 × 2T26 × 3T25) estão **em texto livre** no campo `evolucaoTrimestres.texto` do BBAS3. O app não consegue desenhar nada a partir disso.

O que o dono quer: abrir com números em destaque e variação, e ter cada gráfico junto do trecho que explica.

## 1. Conceito: "release do analista"

Um release de empresa tem sempre a mesma espinha, e é isso que o dono gosta:
1. **Capa**: título-manchete, período, veredito, um parágrafo de resumo.
2. **Faixa de destaques**: 3 a 4 números grandes, cada um com a variação contra o trimestre anterior (t/t) e contra o mesmo trimestre do ano passado (a/a).
3. **Seções curtas**: título + 1 a 3 parágrafos curtos + **o gráfico que prova o trecho**, sempre colados.
4. **Fecho**: o que fazer (do Comitê), o que muda a tese, o que não foi confirmado.
5. **Rodapé de cada gráfico**: fonte, documento, página ou conta, período. (Igual ao "Fonte:" dos releases.)

Diferença essencial para um release de empresa: o nosso é **crítico e honesto**. Cada seção tem um marcador de leitura ("o que está bom / o que preocupa") e os números sem fonte oficial ficam fora ou marcados.

## 2. Anatomia da tela (mobile 360–390 px)

```
┌─────────────────────────────────────────────┐
│ [BB] BBAS3 · 3T26          análise 28/12/26 │  capa
│ Banco do Brasil, 3T26: o lucro caiu mais    │
│ de metade e o agro segue pesando            │
│ [AGUARDAR · do Comitê]                      │
│ resumo em 2–3 linhas                        │
├─────────────────────────────────────────────┤
│ ◀ Lucro dos acionistas ─ Receita ─ NPL ▶    │  faixa rolável lateral
│ ┌────────────┐ ┌────────────┐               │
│ │R$ 981,7 mi │ │R$ 81,9 bi  │               │
│ │▼ −59,1% t/t│ │▼ −0,5% t/t │               │
│ │▼ −56,1% a/a│ │▼ −3,4% a/a │               │
│ │3T26 · CVM  │ │3T26 · CVM  │               │
│ └────────────┘ └────────────┘               │
├─────────────────────────────────────────────┤
│ ① O resultado do trimestre                  │  seção
│ texto curto com {{números}} em negrito      │
│ ┌─ Lucro dos controladores por trimestre ─┐ │
│ │  ▮ ▮ ▮▮ ▮ ▮ ▮ ▮ ▮ ▮ ▮ ▮(destaque)        │ │  gráfico
│ └─ Fonte: CVM, DFP/ITR, 3T26 (ITR entregue 11/11) ┘│
│ ▸ Ver os números (tabela)                   │
├─────────────────────────────────────────────┤
│ ② …  ③ …  ④ …                              │
├─────────────────────────────────────────────┤
│ O que fazer (do Comitê) · gatilhos          │  fecho
│ ▸ O que eu não consegui confirmar           │
│ ▸ Fontes da análise                         │
└─────────────────────────────────────────────┘
```

Regras de layout:
- **Cada seção é um cartão só** (`.rel-sec`), com o texto em cima e o gráfico **imediatamente embaixo**, mesma largura. Em tela ≥ 720 px (tablet/desktop), o gráfico vai **ao lado** do texto (duas colunas 45/55). "Ao lado do trecho" no celular = colado ao trecho, sem nada no meio, numerado igual (① ② ③) para o olho ligar texto e gráfico.
- **Texto curto**: no máximo 3 parágrafos de até ~55 palavras por seção (hoje há balões de 1.500 caracteres). O resto vai em "Ler mais" (`<details>`).
- **Números no texto saem em negrito e em `--tx`**, vindos da base (seção 4). Nunca colorir o número; cor só no chip e no sinal ▲▼ da variação (verde/vermelho só alta/baixa, regra do dono).
- **Faixa de destaques**: 3 a 4 cartões de 150 px de largura com rolagem lateral (`scroll-snap`), valor em 22 px, duas linhas de variação. Cada cartão leva a origem ("3T26 · CVM" ou "3T26 · lido do PDF, p. 3").
- **Gráfico destaca o período do release** (barra mais escura + rótulo), os outros períodos ficam em tom neutro. Barras mostram o valor em cima só quando ≤ 8 barras.
- **Sem animação**; sem `backdrop-filter`, sem `content-visibility` (regra de fluidez).
- **Ordem das seções**: a que mais importa para a decisão primeiro (resultado → qualidade do lucro/risco → preço → dividendo → contratos). O especialista define a ordem; o módulo respeita.
- **Modo leitura**: botão "Texto corrido" no topo recolhe os gráficos e mostra só o texto (para quem quiser ler como hoje). Persistido em `hpp_conv_modo`.

## 3. Os dois gráficos-base e as variações

### 3.1 Tipos de gráfico (todos já existem em `pagina_acao.js`, menos os marcados)

| `tipo` | Desenho | Onde já existe |
|---|---|---|
| `barras` | barras por período, destaque no período do release | `barrasSVG` |
| `duas-linhas` | duas séries na mesma escala (VP × cotação) | `linhaSVG` |
| `linha` | uma série | `linhaSVG` |
| `barras-horizontais` | ranking curto (inquilinos, estados) | **novo** (SVG simples; aproveita o padrão `pa-bar`) |
| `rosca` | composição (índices, classes) | `donutSVG` (já passado por parâmetro) |
| `grade-de-linhas` | 3 minigráficos lado a lado com o mesmo eixo de períodos (NPL, cobertura, CET1) | **novo** (3 × `linhaSVG` pequenos) |

Regra: **no mínimo 3 pontos** para desenhar gráfico de linha ou barras (já é a regra de `linhaSVG`). Menos que isso = cartão "sem dado" com o motivo.

### 3.2 Variação t/t e a/a (decisão do Rigel, aceita)

- Só sai de `fundamentos/<T>.json` (`trimestres[]` para ações, `meses[]`/`trimestres[]` para FIIs). Onde a base não tem o período anterior, a linha da variação fica **"sem dado"**, nunca estimada.
- **t/t** = trimestre divulgado contra o imediatamente anterior; **a/a** = contra o mesmo trimestre do ano anterior. Para FIIs mensais: **m/m** e **a/a** (mesmo mês do ano anterior).
- Sinal e cor: ▲ verde para alta, ▼ vermelho para queda **do número**, independentemente de ser "bom". Para indicador em que subir é ruim (inadimplência, custo do crédito), o ▲ continua vermelho? **Decisão proposta:** a cor segue o **efeito sobre o acionista**, definido pelo especialista em `"sentido": "alta-boa" | "alta-ruim"` na métrica. Inadimplência ▲ sai vermelha. Sem `sentido` escrito, o app usa cinza neutro. Isso evita o engano de "verde = bom" sobre número ruim.
- Variação de percentual (NPL, CET1, cobertura) é em **pontos percentuais (p.p.)**, não %: "+0,47 p.p. t/t". Regra do módulo: unidade `%` na métrica ⇒ diferença em p.p.
- Base negativa ou zero (lucro que passou de prejuízo para lucro) = "não calculável" com frase ("o período anterior foi prejuízo"), nunca porcentagem enganosa.
- 4º trimestre de ação vem de `ano − 9 meses` (DFP menos ITR acumulado): o cartão leva "trimestre derivado" na origem.

## 4. De onde vêm os números: três origens, um selo para cada

| Origem | O que é | Como entra | Selo no cartão/gráfico |
|---|---|---|---|
| **base** | `fundamentos/<T>.json`, `cotacoes_longas.json`, `proventos_eventos.json`, Comitê (`a.val`) | **por id de métrica**; o módulo lê o valor (Rigel, ponto b) | "CVM, 3T26" / "Yahoo, fim do mês" / "Comitê de DD/MM" |
| **analise** | arrays já estruturados no próprio `analises/<T>.json` (ex.: `contratos.vencimentos`, `locatariosFundo`, `porEstado`), cada um com `fonte` | por caminho `analise:"contratos.vencimentos"` | "Relatório gerencial nov/26, p. 15" (vem do campo `fonte` do array) |
| **pdf** (`fatos[]`) | número que a base não tem, **lido no PDF oficial pelo especialista** (ex.: CET1, inadimplência, Basileia, guidance) | por `fato:"cet1_3T26"`; cada fato **exige** `doc`, `pagina`, `url`, `entregue`, `lidoEm` | "lido no PDF oficial, p. 3 (Sumário 3T26)" com o ícone de documento |

Regras:
1. **Texto nunca tem número da base escrito à mão.** Usa o token `{{m:...}}`. Se a base for atualizada, o texto acompanha; se a base não tem o dado, o token vira "sem dado" e o validador avisa o especialista. (Acaba com o caso atual do BBAS3: o texto diz "R$ 981,7 milhões (CVM)" e o release diz R$ 1,216 bi, e ninguém sabe qual valor o app mostraria.)
2. **Número de `fatos` só vale com `pagina` e `url`**. Sem página: o módulo escreve "página a conferir" e o selo fica amarelo. (Vários fatos do piloto do BBAS3 têm "a conferir": o especialista não registrou a página no arquivo; é o estado real.)
3. **Fato estimado** (`estimado:true`, ex.: rendimento recorrente de R$ 1,04 do HGLG11) aparece com faixa "Estimativa do especialista, não número do documento" e **nunca entra como destaque nem como gráfico de fato**.
4. **Fonte não oficial** (Genial, Status Invest, imprensa) **não vira fato**. Se o especialista quiser citar, vai em texto com "(fonte não oficial)" e sem gráfico, como manda a casa.
5. Quando duas fontes oficiais divergem, **as duas aparecem com rótulo** (caso real do HGLG11: vacância física 2,45% no informe trimestral de 30/09 e 2,9% no relatório de novembro; e do BBAS3: lucro 3T26 de R$ 981,7 mi pela CVM × R$ 1,216 bi no release). O texto da seção diz a diferença de data/base.

### Sintaxe dos tokens no texto (especialista escreve, módulo resolve)

| Token | Resolve para | Exemplo |
|---|---|---|
| `{{m:<metrica>@<período>}}` | valor formatado da base | `{{m:lucroControladores@3T26}}` → "R$ 981,7 mi" |
| `{{m:<metrica>@<período>:tt}}` / `:aa` / `:mm` | variação contra o período anterior / mesmo período do ano anterior / mês anterior | "−59,1%" (ou "−0,5 p.p." se unidade %) |
| `{{m:cotacao@2026-12:vs:2026-09}}` | variação entre dois meses | "−37,4%" |
| `{{m:proventos12m}}`, `{{m:rendimentoPorData@12}}` | soma/lista dos proventos anunciados | — |
| `{{f:<idDoFato>}}` | valor do fato lido no PDF, com o selo de documento | "6,08% ⓓ" (toque abre documento e página) |

Token inexistente, período fora da base ou métrica sem valor ⇒ `sem dado` (chip cinza) e uma linha `avisos[]` no console do validador. **Nunca** string vazia, nunca zero.

## 5. Formato que o especialista escreve em `analises/<T>.json`

Nova chave `release` (irmã de `conversa`). **`conversa` continua existindo** (o app cai nela se `release` faltar ou falhar), então nada quebra e a migração é ativo por ativo.

```json
"release": {
  "versao": 1,
  "periodo": "3T26",                 // rótulo do release
  "tipo": "acao | acao-banco | acao-seguradora | fii-tijolo | fii-papel | etf | btc",
  "autor": "Basalto", "data": "2026-12-28",
  "capa": { "titulo": "...", "veredito": { "origem": "comite", "campo": "veredito" }, "resumo": "texto com tokens" },
  "destaques": [                      // 3 a 4 cartões
    { "metrica": "lucroControladores", "periodo": "3T26", "rotulo": "...", "var": ["tt","aa"], "sentido": "alta-boa" },
    { "fato": "npl90_3T26", "rotulo": "...", "var": ["tt","aa"], "comparar": {"tt":"npl90_2T26","aa":"npl90_3T25"}, "sentido": "alta-ruim" }
  ],
  "fatos": [ { "id":"cet1_3T26","valor":10.80,"unidade":"%","periodo":"3T26","doc":"...","pagina":"3","url":"https://...","entregue":"2026-11-13","lidoEm":"2026-12-26","estimado":false } ],
  "secoes": [
    { "id":"s1","titulo":"...","layout":"texto+grafico | grade-de-linhas | grade-de-numeros",
      "texto": ["parágrafo com tokens", "..."],
      "grafico": { "id":"g1","tipo":"barras","metrica":"lucroControladores","janela":"11T","destacar":"3T26","titulo":"...","fonte":"base" },
      "graficos": [ ... ],           // quando layout for grade
      "maisTexto": ["parágrafo longo em 'Ler mais'"] }
  ],
  "fecho": { "oQueFazer": {"origem":"analises","campo":"conversa.oQueFazer"}, "gatilhos": "texto", "naoConfirmado": {"origem":"analises","campo":"naoConfirmado"} }
}
```

Regras do formato (o validador do Rigel confere):
1. `metrica` só entre o **catálogo** (seção 6). Id fora do catálogo = erro, seção sem gráfico e aviso.
2. Todo `grafico` tem `fonte` = `base` | `analise` | `pdf`; os de `pdf` listam `fatos` com no mínimo 3 pontos.
3. `texto` ≤ 3 parágrafos por seção, cada um ≤ 400 caracteres (o resto em `maisTexto`). O validador só avisa; não recusa.
4. Todo token precisa resolver. Token sem resolver = aviso e a frase inteira ganha o selo "dado faltando".
5. `oQueFazer`, `naoConfirmado` e `fontes` **não se duplicam**: o `release` aponta para `conversa`/`fontes` que já existem (uma só verdade).
6. O especialista **não escreve** números que a base tem. Se escrever ("R$ 981,7 milhões") no lugar do token, o validador compara com a base e marca divergência (proteção contra número velho no texto).
7. Atualização: o release carrega `periodo` e `data`. Quando sai balanço novo, o robô de resultados (`analise_gh.js`) cria o `release` do período novo; o app mostra "release de 3T26" e guarda o anterior em `releaseAnterior` para o botão "ver o release anterior".

## 6. Catálogo de métricas (só o que a base já tem hoje, conferido em 02/01/2027)

**Ações** (`fundamentos/<T>.json → trimestres[]` e `anos[]`), seguindo o ponto (c) do Rigel:
`receita`, `lucroBruto`, `ebit`, `ebitda`, `lucroConsolidado`, `lucroControladores`, margens (`bruta`, `ebit`, `ebitda`, `liquida`, `liquidaControladores`) e os anuais `roe`, `roic`, `lpa`, `vpa`, `dpa`, `payout`, `dividendosPagos`, `divLiqEbitda` (ano/12m).
**Fora até existir na base:** LPA trimestral, dívida líquida trimestral (não existem em `trimestres[]`), Basileia, CET1, inadimplência, cobertura, eficiência, sinistralidade (só por `fatos`, lidos no PDF).
Também: `cotacao` (fechamento mensal, `cotacoes_longas.json`), `cotacaoAjustada`, `proventosPorData` e `proventos12m` (`proventos_eventos.json`), e métricas do Comitê (`comite.pl`, `comite.pvp`, `comite.dy`, rotuladas "do Comitê").
**FIIs** (`meses[]`): `vpCota`, `patrimonio`, `cotasEmitidas`, `cotistas`, `dyMes`, `rentabilidadeEfetivaMes`, `valorAtivo`; (`trimestres[]`): `receitaAluguelFinanceiro`, `receitaAluguelContabil`, `resultadoLiquidoFinanceiro`, `rendimentosDeclarados`, `rendimentoCotaTrimestre`, `nImoveis`, `areaTotalM2`, `vacanciaFisicaPonderada`, `vencimentoContratos`; derivada `pvp` (cotação do mês ÷ `vpCota` do mesmo mês; rótulo "preço do fim do mês ÷ valor patrimonial do informe do mesmo mês"); `cotacao`, `proventosPorData`.
FII de **papel** (KNCR11, HGCR11, JURO11, CDII11): `trimestres[]` sem aluguel/vacância; o release de papel usa `vpCota`, `patrimonio`, `cotistas`, `dyMes`, `rendimentosDeclarados`, `fii_indexadores.json` (composição) e `fatos` (spread, LTV, inadimplência, lidos do relatório gerencial).

## 7. Estados e "sem dado" (padrão único, igual ao resto da página)

| Situação | O que aparece |
|---|---|
| Ativo sem `release` | o layout atual de balões (`conversa`), com uma linha "Versão em formato de release ainda não escrita" |
| Ativo sem `release` nem `conversa` | cartão "Conversa do analista: ainda não escrita" (existente) |
| Métrica sem valor no período | cartão de destaque "sem dado" + motivo ("a base não tem o 2T26") |
| Gráfico com < 3 pontos | cartão "Gráfico indisponível: só N ponto(s) na base" |
| Fato sem página | selo amarelo "página a conferir" |
| Fato estimado | faixa "Estimativa do especialista" |
| Variação sem período anterior | "sem dado" na linha t/t ou a/a, o resto do cartão segue |
| Duas fontes oficiais divergem | as duas aparecem, com rótulo de data e base |
| Release de período velho | faixa "Este release é do 3T26; saiu o 4T26 em DD/MM e a análise nova ainda não foi escrita" |

## 8. Acessibilidade e fluidez (medir depois)

- Gráfico em `<svg role="img" aria-label="...">` com o texto da conclusão ("Lucro do 3T26 é o menor dos últimos 11 trimestres") e botão "Ver os números" (`tabelaNums` já existe). Quem usa leitor de tela lê a tabela.
- Variação **com símbolo e texto** (▲ "alta de 2,1% contra o trimestre anterior"), nunca só cor (WCAG 1.4.1). Contraste ≥ 4,5:1 com os mesmos tokens da aba Indicadores (`--lei-bom`, `--lei-ruim`, de `34b`).
- Alvos de toque ≥ 44 px (cartão de destaque inteiro é botão que abre a folha com a conta e o documento).
- Faixa de destaques: `overflow-x:auto; scroll-snap-type:x mandatory`, com indicação visual de que rola (último cartão cortado pela metade).
- Sem animação e sem fundo fixo. 11 gráficos SVG pequenos por tela são leves, mas o módulo só desenha a seção **quando entra na tela** (`IntersectionObserver`, sem `content-visibility`), para o BBAS3 não custar 11 SVGs de uma vez em CPU lenta.
- Ponto a medir com CPU 4× mais lenta: altura total da aba (BBAS3 piloto: 6 seções + faixa ≈ 4.200 px estimados; teto: 5.000 px).

## 9. Folha do destaque (toque no cartão ou no gráfico)

Reaproveita a folha da aba Indicadores (`34b`): valor em destaque, "a conta" com os números do trimestre (ex.: "R$ 981,7 mi ÷ R$ 2.397,6 mi − 1 = −59,1%"), documento, conta CVM ou página do PDF, data de entrega, e a frase "Leitura do indicador. A decisão de aporte é do Comitê." Para `fatos`, a folha mostra o link do PDF e a página.

## 10. Pilotos (o que foi provado e o que não deu)

### 10.1 BBAS3 (`37_piloto_BBAS3_release.json`), tipo `acao-banco`
- **Capa** com o veredito do Comitê (AGUARDAR, teto 1%) vindo de `a.val`, não digitado.
- **Destaques (4):** lucro dos acionistas, receita de intermediação (ambos da base, com t/t e a/a), inadimplência 90 dias e capital principal (ambos `fatos` lidos do PDF, com `comparar` para o 2T26 e o 3T25).
- **Seções (6):** ① resultado (barras de 11 trimestres) · ② receita × custo do crédito · ③ o lucro só existe por causa do imposto (3 barras do imposto, de `fatos`) · ④ crédito e capital (grade de 3 linhas: NPL, cobertura, CET1 do 1T26 ao 3T26) · ⑤ a cotação reagiu com atraso (24 meses) · ⑥ dividendos no mínimo (proventos por data-com). 
- **Números reais conferidos na base hoje** (`fundamentos/BBAS3.json`, trimestres CVM): lucro dos controladores 3T26 **R$ 981,7 mi**; 2T26 R$ 2.397,6 mi (**−59,1% t/t**); 3T25 R$ 2.237,3 mi (**−56,1% a/a**). Receita de intermediação 3T26 R$ 81,9 bi (−0,5% t/t; −3,4% a/a). Cotação: R$ 23,07 (set/26) → R$ 14,44 (dez/26); o robô de proventos tem 8 eventos registrados do BBAS3 (JCP e um rendimento pequeno; a soma de 12 meses é calculada pelo módulo, não digitada aqui).
- **O que não deu e fica "sem dado":** custo do crédito e margem financeira por trimestre (estão só no texto do Basalto; faltam documento e página por trimestre); resultado antes do imposto de 1T26 e 2T26 (só o 3T26 está registrado); LPA trimestral e dívida (não existem em `trimestres[]`). A seção ② sai sem gráfico de custo do crédito até o Basalto cadastrar os `fatos`.
- **Achado que pede correção de dado (para o Rigel e o Basalto):** em `fundamentos/BBAS3.json` o campo `lair` de banco vem da conta CVM **3.07** ("Lucro ou Prejuízo das Operações Continuadas"), que é o resultado **depois** do imposto. Ele mostra +R$ 1.771 mi no 3T26. O Basalto lê o PDF e diz **−R$ 832 mi antes do imposto** (p. 17 do 3T26). Se a aba rotular `lair` como "resultado antes do imposto", **vai contradizer o Basalto**. Proposta: o catálogo de métricas **não expõe `lair`** para banco até o Rigel renomear ou mapear a conta certa do layout bancário (3.05/3.06 conforme o plano de contas do BACEN/CVM; a conferir). Pelo mesmo motivo, o gráfico do imposto usa `fatos` do PDF.

### 10.2 HGLG11 (`37_piloto_HGLG11_release.json`), tipo `fii-tijolo`
- **Destaques (4):** VP por cota (informe mensal), P/VP derivado, cotistas, vacância física (informe trimestral).
- **Seções (7):** ① preço × patrimônio (duas linhas, 60 meses) · ② aluguel por trimestre (barras, 9 trimestres) · ③ rendimento por cota por data-com (barras 12 meses) · ④ maiores locatários (barras horizontais, de `locatariosFundo`) · ⑤ contratos (vencimentos e índice: barras e rosca, de `contratos`) · ⑥ estados (barras horizontais, de `porEstado`) · ⑦ vacância e risco.
- **Números reais conferidos hoje** (`fundamentos/HGLG11.json`): VP/cota nov/26 **R$ 166,91**, out/26 R$ 165,02 (**+1,1% m/m**), nov/25 R$ 165,79 (**+0,7% a/a**); cotistas 631.025 (−0,4% m/m; **+22,2% a/a**, de 516.205); cotas 46.729.643 (42.404.675 um ano antes, **+10,2%**); receita de aluguel 3T26 **R$ 162,0 mi**, 2T26 R$ 191,2 mi (**−15,3% t/t**), 3T25 R$ 118,6 mi (**+36,5% a/a**); vacância física (informe) 3T26 **2,45%**, 2T26 2,41%, 3T25 2,91%; imóveis 37 → 36 no 3T26.
- **Divergência real a mostrar, não esconder:** vacância física 2,45% (informe de 30/09) × 2,9% (relatório de novembro, p. 5). As duas aparecem na seção ⑦, com data e fonte.
- **Fica "sem dado":** cap rate e NOI (não estão na base), vacância financeira por mês (só o valor de novembro e o do mês anterior, em `fatos`), composição consolidada depois da fusão com o LVBI11 (sai no relatório de dezembro). O "recorrente de R$ 1,04" é `estimado` e não vira destaque nem gráfico.
- A 1ª barra da série de aluguel (2T26 = R$ 191 mi) é um pico. O piloto **não afirma** que foi não recorrente; diz que o documento da CVM não explica e o especialista não confirmou.

### 10.3 O que os pilotos provam
O mesmo módulo atende banco (métricas da base + fatos do PDF) e FII de tijolo (métricas mensais/trimestrais + arrays do `analises`). O que a base não tem vira "sem dado" em vez de número estimado. Papel e seguradora seguem o mesmo molde, mudando só o catálogo e os `fatos`.

## 11. Implementação: quem faz, quando, sem colisão

Combinado com o Rigel por `maestri ask` hoje (02/01/2027):
1. **Arquivo novo `conversa_release.js`**: módulo sob demanda, recebe por parâmetro `linhaSVG, barrasSVG, donutSVG, norm, anual, esc, nf, fonteHTML, sheet, KV, KP, F`, como os outros módulos. **Quem implementa: o Rigel** (ele conhece os adaptadores `linhaCVM`/`serie`). O módulo não toca `pagina_acao.js`.
2. **Gancho em `pagina_acao.js`** (~5 linhas em `abaConversa`, `abaConversaFii`, `abaConversaX`): `if (an.release) return ConversaRelease.html(ctx, helpers)`; senão, o layout atual. **Rigel faz depois que receber este 37 e os pilotos**; ele já liberou o arquivo (terminou a aba Indicadores: `indicadoresHTML`/`folhaIndicador`/`libInd`, `data-paind2`).
3. **Eu (Paleta)**: entrego este desenho, os dois pilotos e o CSS (seção 12). Não edito `pagina_acao.js`.
4. **CEO**: integra o CSS em `styles.css`, o registro do módulo em `sw.js` (lista de arquivos do cache) e decide a hora de publicar. Só publica depois do Comitê e do sim do dono.
5. **Especialistas**: o Basalto escreve o `release` do BBAS3 e o de logística o do HGLG11, a partir dos pilotos; os demais migram ativo a ativo. O validador (`analise_gh.js gravar`) passa a conferir o bloco `release` (tokens resolvem, fatos com página, métricas no catálogo).
6. **Ordem de implementação sugerida ao Rigel:** (a) resolvedor de tokens e variações; (b) faixa de destaques + capa; (c) gráficos `barras`/`linha` da base; (d) `fatos` e selo de documento; (e) `analise:` (barras horizontais, rosca); (f) grade de linhas; (g) modo "texto corrido"; (h) validador.
7. **Testes** a cargo do Esquadro/Prumo: cada variação t/t e a/a recalculada à mão contra a base (os números do 10.1 e 10.2 servem de caso de teste) e o 4º trimestre derivado.

## 12. CSS pronto para o CEO (tokens do `34b` reaproveitados)

```css
.rel-capa{padding:14px 0 6px}
.rel-capa h2{font-size:20px;line-height:1.25;margin:6px 0}
.rel-dest{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 10px;-webkit-overflow-scrolling:touch}
.rel-card{flex:0 0 156px;scroll-snap-align:start;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;min-height:132px;cursor:pointer}
.rel-card .v{font-size:22px;font-weight:700;color:var(--tx);line-height:1.15;white-space:nowrap}
.rel-card .r{font-size:12px;color:var(--mut);margin-bottom:4px}
.rel-var{display:flex;gap:6px;font-size:12px;margin-top:4px;align-items:center}
.rel-var.bom{color:var(--lei-bom)} .rel-var.ruim{color:var(--lei-ruim)} .rel-var.neutro{color:var(--mut)}
.rel-card .o{font-size:11px;color:var(--mut);margin-top:6px}
.rel-sec{padding:14px 0;border-top:1px solid var(--line)}
.rel-sec h3{font-size:16px;margin:0 0 6px}
.rel-sec p{font-size:14px;line-height:1.5;margin:6px 0}
.rel-sec .n{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--gold-d,#85643a);color:#fff;font-size:12px;margin-right:6px}
.rel-graf{margin:8px 0;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--card)}
.rel-graf .t{font-size:13px;font-weight:600}
.rel-graf .f{font-size:11px;color:var(--mut);margin-top:4px}   /* fonte e período, embaixo */
.rel-graf .docsel{font-size:11px;padding:1px 6px;border-radius:999px;background:rgba(var(--fg-rgb),.06)}
.rel-graf .docsel.amar{color:var(--lei-at);background:var(--lei-at-bg)}
.rel-graf .est{font-size:12px;color:var(--lei-at);background:var(--lei-at-bg);padding:4px 8px;border-radius:8px}
.rel-trio{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
@media(min-width:720px){.rel-sec.duas{display:grid;grid-template-columns:45% 55%;gap:16px;align-items:start}}
@media(min-width:720px){.rel-card{flex-basis:200px}}
```
(`--card`, `--line`, `--tx`, `--mut`, `--fg-rgb` existem hoje; `--gold-d` e os `--lei-*` vêm do 34b; conferir nomes ao integrar.)

## 13. Decisões que dependem do dono (e riscos para o 06)

1. **Cor da variação quando subir é ruim** (inadimplência, custo do crédito): proposta = cor pelo efeito sobre o acionista, com `sentido` escrito pelo especialista. O dono aprova ou prefere cor só pelo sinal do número?
2. **Gráficos de `fatos` lidos do PDF pelo especialista** (CET1, NPL, cobertura): o dono disse "só dados oficiais que já estão na base". Eles são oficiais (PDF do RI/CVM), mas **não estão na base estruturada**. Proponho aceitar com o selo "lido no PDF, p. X" e exigir página; sem página, o gráfico sai com selo amarelo. Se o dono preferir só base, a seção ④ do BBAS3 vira texto sem gráfico até o Rigel extrair Basileia/NPL para o `fundamentos`.
3. **Risco (06):** um gráfico bonito dá aparência de certeza. Mitigações escritas acima: fonte embaixo de cada gráfico, selo de estimativa, as duas fontes quando divergem, "sem dado" no lugar de número, e o veredito sempre vindo do Comitê.
4. **Não testado em aparelho nem com dados reais no app**: o desenho foi feito lendo `pagina_acao.js`, os JSONs da base e os dois `analises`; os números dos pilotos foram recalculados hoje direto dos arquivos.

## Fontes
- `pagina_acao.js` (`abaConversa`, `abaConversaFii`, `abaConversaX`, `linhaSVG`, `barrasSVG`, `tabelaNums`), lido em 02/01/2027.
- `fundamentos/BBAS3.json` (trimestres 1T24–3T26, conta 3.01, 3.07, 3.11.01), `fundamentos/HGLG11.json` (meses até 2026-11, trimestres até 2026-09-30), `cotacoes_longas.json`, `proventos_eventos.json`, `analises/BBAS3.json` e `analises/HGLG11.json` (textos e `evolucaoTrimestres`, `contratos`, `locatariosFundo`, `porEstado`).
- Documentos citados pelos especialistas nos `analises` (BB: Análise do Desempenho 1T26, 2T26, 3T26 e Sumário 3T26, RAD/CVM; HGLG11: relatório gerencial nov/26, Fundos.NET 1407904). Páginas marcadas "a conferir" nos pilotos são as que os `analises` não registram.
- Desenho do release inspirado no formato de divulgação de resultados de empresas; nenhum texto, número ou marca de terceiros foi copiado.

## 14. Adendo (02/01/2027, à noite): retorno do Rigel sobre o `conversa_release.js`

1. **`locatariosFundo` mistura duas listas** (7 locatários por nome + "Outros 62%" + 7 setores sem `nome`). Regra de desenho: **barra de "Outros" nunca entra no ranking**, porque 62% esmaga os 7 nomes; ela vira **legenda embaixo** ("os demais somam 62%"). Setor é **outro gráfico**. Novos campos do gráfico (pedidos ao Rigel): `somenteComCampo` (`nome` ou `setor`, serve enquanto a lista estiver misturada), `excluirRotulos[]` e `legendaResto`. O piloto do HGLG11 já usa os dois gráficos (g4 e g4b). **Ao especialista de logística:** separar o array em `locatariosFundo` (só nomes) e `locatariosPorSetor`; quando existir, trocar `somenteComCampo` por `analise: "locatariosPorSetor"`.
2. **Cor da variação (`sentido`)**: coloquei `sentido` nos destaques dos dois pilotos: BBAS3 lucro, receita e CET1 = `alta-boa`; inadimplência = `alta-ruim`; HGLG11 VP por cota = `alta-boa`, vacância = `alta-ruim`. **P/VP e cotistas ficam sem `sentido`** (cinza): subir o P/VP tanto pode ser valorização quanto ficar mais caro, e mais cotistas não é bom nem ruim por si. Isso só liga a cor se o dono aprovar a decisão 1 da seção 13; sem o sim dele, basta o Rigel ignorar `sentido` (tudo cinza).

```json
{
  "pareceres": [
    {"ticker": "BBAS3", "recomendacao": "AGUARDAR BBAS3 (o release só apresenta o veredito do Comitê; não muda o teto de 1%)", "risco": "gráfico de fatos lidos do PDF sem página; campo lair de banco rotulado como antes do imposto", "tetoExposicaoPct": 1, "gatilho": "Basalto registrar fatos com página; Rigel corrigir o mapa de contas do lair de banco", "fontes": ["fundamentos/BBAS3.json", "analises/BBAS3.json", "pagina_acao.js"]},
    {"ticker": "HGLG11", "recomendacao": "Sem nova recomendação; a conversa do especialista de logística continua valendo (COMPRAR com peso pequeno, teto 6%, do Comitê)", "risco": "vacância do informe (2,45%) × relatório (2,9%) e recorrente estimado", "tetoExposicaoPct": 6, "gatilho": "relatório gerencial de dezembro com a carteira consolidada pós-fusão", "fontes": ["fundamentos/HGLG11.json", "analises/HGLG11.json", "pagina_acao.js"]}
  ]
}
```

## FIM DO PARECER
