# Parecer do Designer do App (Paleta) — 26/12/2026 — Primeiro estudo

**Escopo:** todas as telas do PWA (Carteira: Resumo, Posições, tabela, Rentabilidade, Patrimônio, Lançamentos, Mais; Proventos; Aporte; Cerrado; Alertas; folhas de detalhe; formulário Adicionar ativo; tema claro e escuro).
**Como foi feito:** leitura de `index.html`, `styles.css` (711 linhas) e `app.js` (3.215 linhas) no commit 601e1ba. O app foi aberto em Edge headless (viewport de celular 360×780, escala 2, servidor local só leitura, nenhum arquivo do repositório alterado), com 20 capturas de tela e medição automática de alvos de toque, textos cortados com reticências, fontes abaixo de 12 px e altura de cada tela. O contraste WCAG de todos os tokens dos dois temas foi calculado.
**Régua:**
- WCAG 2.2: texto 4,5:1, elemento gráfico 3:1, alvo de toque de 24 px (AA) e 44 px (AAA). Fonte: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html, consultado em 26/12/2026.
- Apple: controles com pelo menos 44×44 pt. Fonte: https://developer.apple.com/design/tips, consultado em 26/12/2026.
- Material: 48 dp. Conhecimento, **não reconferido hoje**.

**Comparação com os pares** (Investidor10, Kinvo, BTG Trader, apps de banco): vem do meu conhecimento de uso, **não confirmada hoje** com capturas desses apps.

**Regra da casa respeitada:** nenhuma proposta estima dado sem fonte nem recalcula valuation no frontend. Tudo abaixo é layout, texto, cor, ordem e agrupamento do que já existe. Onde falta dado, a proposta é escrever "sem dado".

**Limite da medição:** o servidor local não buscou cotações ao vivo. Por isso o aviso "30 sem cotação ao vivo" e o "Hoje R$ 0,00" aparecem nas capturas. O item A6 vale justamente para essa situação real (fim de semana, sem rede, robô atrasado).

---

## ALTO impacto

### A1 — Valores principais cortados com reticências
- **Tela:** Carteira, Resumo e Posições.
- **Problema:** medido a 360 px:
  - No cartão escuro do topo aparecem "Aplicado R$ 5.86…" e "Resultado −R$ 307…".
  - Nos cards de classe da aba Posições: "Valor R$ 2.28…" e "Atual/meta 39,1% / …".
  - Na legenda da Alocação: "dentro da ba…".

  O dono vê pela metade justamente o número mais importante da tela. Com patrimônio de 5 ou 6 dígitos piora: "R$ 123.456,78" não cabe em nenhum celular com a regra atual.
- **Proposta:**
  - `.kpis b` e `.clc-g b` deixam de usar `white-space:nowrap` com reticências. Usar `overflow-wrap:anywhere` e `font-size: clamp(12px, 3.4vw, 13px)`.
  - Abaixo de 380 px, a grade dos KPIs vira 2 colunas, e o terceiro KPI ("Hoje") vai para uma linha inteira embaixo.
  - Nos cards de classe, "Atual / meta" vai para uma segunda linha.
  - Na legenda, o status ("dentro da banda") vira um ponto colorido com o texto em `title` / `aria-label`, ou passa para a linha de baixo.
  - Valor monetário **nunca** termina em "…".
- **Onde:**
  - `styles.css:312` (`.kpis b`), `styles.css:509` (`.clc-g b`), `styles.css:340` (`.alr-n small`)
  - `app.js:1459-1463` (KPIs do Resumo), `app.js:840` (KPIs de Posições), `app.js:780` e `app.js:785` (cartões extras), `app.js:834` (cards de classe), `app.js:551` (legenda da Alocação)

### A2 — 74 alertas no contador: o vermelho perdeu o significado
- **Tela:** rodapé (Alertas) e aba Alertas.
- **Problema:** o contador mostra **74**: 43 "pedem sua atenção" e 31 informes do Comitê. A maior parte é estado permanente:
  - Ações acima da banda por meses (a política rebalanceia só com aportes, então isso vai durar).
  - Um alerta "preço esticado" para cada ativo acima do teto.
  - "Perto do teto" por setor e por ativo.
  - Informes antigos do Comitê.

  Contador alto e fixo ensina o dono a não olhar, e aí o alerta que importa (Quarentena, fato relevante) passa batido. A aba tem 8.353 px de altura.
- **Proposta** (só apresentação: a lista e a gravidade continuam vindo de `gerarAlertas`):
  1. O contador conta **só o que é novo desde a última visita** à aba Alertas. Guardar os ids vistos no aparelho, no mesmo padrão de `notifLidas`.
  2. Agrupar os recorrentes num cartão só: "6 ativos acima do preço-teto: KLBN4, CMIG4…", com "ver lista". O mesmo vale para "perto do teto".
  3. Classe acima ou abaixo da banda vira **status** (já aparece no Resumo e nas bandas) e sai do contador. No feed, o tom passa a ser "Atenção" (amarelo), não "Risco" (vermelho), porque não pede ação além de "segure o aporte".
  4. Informes do Comitê com mais de 7 dias recolhidos em "Anteriores".
- **Onde:**
  - `app.js:493-497` (`refreshHeader`, contagem do contador)
  - `app.js:2660-2663` (grupos do feed em `r4`)
  - `app.js:382-404` (gravidade dos itens `a-`, `t-`, `s-`, `ca-` em `gerarAlertas`)
  - `app.js:447-470` (`manchete`)

### A3 — Contraste do tema claro abaixo da WCAG nos textos de alta, atenção e secundários
- **Tela:** todas, no tema claro.
- **Problema:** contraste sobre card branco, medido em 26/12/2026:
  - `--ok` #0e9f6e: **3,39:1**. É a cor de toda variação positiva em 12–13 px, e cai para 3,02 dentro do chip verde.
  - `--warn` #c27c0e: **3,40**.
  - `--mut2` #858e9c: **3,31**, que cai para 3,06 no `--card2` e 2,90 no fundo. É usado em legendas, eixos e subtítulos de 10,5–12 px.
  - Bronze `--gold` #a07c48 como texto: **3,84** (3,55 no `--card2`). É usado nos títulos h3 em caixa alta de 12 px e nos rótulos `.dkp` de 10,5 px.

  O mínimo para texto pequeno é 4,5:1. O tema escuro passa em tudo.
- **Proposta:** no `:root` (tema claro) apenas, todos testados acima de 4,5 sobre branco:
  - `--ok` #0a7d57 (5,14)
  - `--warn` #a16207 (4,92)
  - `--mut2` #6b7380 (4,78)
  - `--bad` #c62f3f (5,41; hoje está em 4,53, no limite)
  - Para texto bronze, criar `--gold-tx` = #85643a (5,41) e usá-lo em `.card h3`, `.dkp > div > span`, `.top small` e `.add-tk em`. O `--gold` original fica para barras, traços e bordas, que exigem só 3:1.

  Verde e vermelho continuam só para alta e baixa (padrão aprovado pelo dono).
- **Onde:**
  - `styles.css:13` (`--mut2`), `styles.css:16` (`--gold`), `styles.css:17-18` (`--ok`, `--warn`, `--bad` e os `-rgb` correspondentes)
  - `styles.css:92`, `styles.css:394`, `styles.css:414`, `styles.css:72`, `styles.css:634` (troca para `--gold-tx`)

### A4 — Tela de Aporte com 10.964 px e texto espremido numa coluna fina
- **Tela:** Aporte.
- **Problema:**
  - Cada compra sugerida (`.buy`) põe o racional inteiro do consenso (escolas, Buffett, P/VP, teto, texto do Comitê) na coluna da esquerda. A coluna da direita ("1 un. @ R$ … = R$ …") é `nowrap` e come a largura: o texto vira uma tira de 3–4 palavras por linha, com 15 a 20 linhas por ativo.
  - A tabela "Distribuição por classe" quebra o "R$" numa linha e o número em outra.
  - O ranking completo e o parágrafo da "Regra de ouro" ficam sempre abertos.

  É a tela que o dono usa todo dia 25 para montar as ordens, e hoje é a mais difícil de ler.
- **Proposta:**
  - Cada compra vira um cartão compacto. Linha 1: logo, ticker, quantidade e valor total. Linha 2: classe, setor e um chip de nível ("Nível 1 · abaixo do teto"). O racional vai para um `<details>` "Por que este ativo" (o texto é o mesmo, só recolhido).
  - Ranking por classe e "Regra de ouro" em `<details>` fechados.
  - Valores da tabela com `white-space:nowrap`.
  - Bloco de resumo (Pós-aporte, Distribuído, Sobra) fixo no topo do resultado, com o botão "Copiar resumo" logo abaixo dele.
- **Onde:**
  - `app.js:2160` (linhas da tabela), `app.js:2161-2165` (cartão da compra), `app.js:2167-2171` (ranking), `app.js:2173-2177` (KPIs e regra)
  - `styles.css:269-271` (`.buy`)

### A5 — Card do Cerrado: grade de 4 colunas quebrando e selos sem rótulo que parecem se contradizer
- **Tela:** Cerrado (e folha Detalhes da posição).
- **Problema:**
  - A grade inline de 4 colunas, com rótulo de 10,5 px, quebra "R$" numa linha e o número em outra ("R$ / 2,81"). Também quebra os rótulos ("Preço / (base / Comitê)") e faz "Saudável" vazar da borda.
  - No mesmo card de KLBN4 aparecem **MANTER** (topo, veredito do valuation), **AGUARDAR** (corpo, selo do motor de aporte) e **MANTER — OBSERVAÇÃO** (Valuation do Comitê). Os três estão certos, porque vêm de fontes diferentes, mas sem rótulo o dono lê como contradição. A folha de detalhe mostra só "AGUARDAR".
- **Proposta:**
  - Grade com classe CSS própria: 2 colunas abaixo de 420 px e 4 acima. Valores com `white-space:nowrap`. Rótulo com no mínimo 11 px.
  - Selos sempre com rótulo curto: "Veredito: MANTER" e "Aporte agora: AGUARDAR".
  - No topo do card fechado, mostrar o selo de **aporte** (é o que muda a ação do mês). O veredito completo fica no "Valuation do Comitê".
  - Mesma regra na folha de detalhe.
- **Onde:**
  - `app.js:2266-2267` (`cell` e `grid` inline)
  - `app.js:2283-2285` (`ver` e `badgeHTML` no card)
  - `app.js:719` (selo na folha de detalhe)
  - `app.js:2239-2240` (`badgeHTML`)

### A6 — "Hoje R$ 0,00 · 0,00%" quando não há fechamento anterior (parece dado, é falta de dado)
- **Tela:** Carteira, Resumo e Posições (cartão escuro).
- **Problema:** `diaRet` soma só os ativos com `prev > 0`. Quando nenhum tem (fim de semana sem cotação, sem rede, robô atrasado), o cartão mostra "R$ 0,00 · 0,00%" em vez de "sem dado". Isso fere a regra da casa ("sem dado, nunca estimado"). A folha de detalhe já faz certo ("sem variação do dia").
- **Proposta:**
  - `diaRet` devolve também quantos ativos tinham fechamento anterior. Com zero, o KPI mostra "sem dado" e a linha pequena mostra "sem fechamento anterior".
  - Com cobertura parcial, mostrar "x de y ativos".
- **Onde:** `app.js:2347-2350` (`diaRet`), `app.js:1462` e `app.js:840` (KPI "Hoje").

### A7 — Abas internas da Carteira: 3 das 6 ficam escondidas fora da tela
- **Tela:** Carteira (abas no topo).
- **Problema:** a 360 px cabem Resumo, Posições e "Rentabil…" cortado. **Patrimônio, Lançamentos e Mais ficam fora da tela, sem nenhum sinal de que existem.** O "Mais" guarda IR, DARF, Agenda, Metas, Ideias e Calculadora.
- **Proposta:**
  1. Reduzir para 4 abas. "Lançamentos" fica acessível pelo botão "+" e por um atalho em Posições. "Mais" passa a ser aberto pela engrenagem do topo, que leva a uma página Mais com Configurações dentro.
  2. Abaixo de 420 px, esconder os ícones das abas (economiza cerca de 25 px por aba).
  3. Degradê na borda direita (`mask-image`) quando houver aba fora da tela.
- **Onde:**
  - `app.js:734` (`SUBC`), `app.js:748-750` (`subNavHTML`)
  - `index.html:24` (engrenagem), `app.js:3189` (`$('#gear').onclick`)
  - `styles.css:464-469` (`.stw`, `.stabs`)

## MÉDIO impacto

### M1 — Datas e textos de linha cortados (data-com perde o ano)
- **Tela:** Proventos (A receber, Histórico), Rentabilidade (por ativo), Patrimônio → Exterior (países).
- **Problema:** `.at-s` usa `nowrap` com reticências. Em "Pagamento 30/12/2026 · data-com 17/12/20…" a data-com perde o ano. Na Rentabilidade, o "investido R$ … · proventos R$ …" fica cortado. Nos países aparece "Estados Uni…".
- **Proposta:** variante `.at-s.wrap` (quebra normal). Na linha de provento, pagamento e data-com vão em duas linhas. Nome do país sem corte (`overflow-wrap:anywhere`).
- **Onde:** `styles.css:368` (`.at-s`), `app.js:2517` (`provLinha`), `app.js:1436` (`rentAtivos`), `app.js:1301` (países).

### M2 — Detalhe da posição: texto "Sobre" antes dos números; fonte repetida
- **Tela:** folha Detalhes da posição.
- **Problema:**
  - A folha abre com logo, "Sobre" (6–8 linhas) e só depois Preço médio, Cotação e Investimento. Os números ficam abaixo da dobra. Nos apps de corretora o padrão é número primeiro.
  - As fontes aparecem repetidas ("ri.klabin.com.br, ri.klabin.com.br") porque só o domínio é mostrado.
- **Proposta:**
  - Ordem: cabeçalho, posição (pos-h, Investimento, Resultados), Valuation do Comitê e, por último, "Sobre" (ou "Sobre" em `<details>`).
  - Fontes: remover domínios repetidos, ou mostrar "ri.klabin.com.br (2)" com os links num toque.
- **Onde:** `app.js:719-722` (ordem do corpo em `abrirAtivo`), `app.js:1240` (fontes em `perfilHTML`).

### M3 — Alvos de toque pequenos (passam WCAG AA, ficam abaixo dos 44 pt da Apple)
- **Tela:** várias.
- **Problema:** medido:
  - "×" dos alertas 32×32 (31 por tela)
  - "Ler tudo" 53×27 (25 por tela)
  - `.btn.sm` 34 px
  - `.ibtn` 34×34
  - menu ⋮ da tabela 32×32
  - chips `.fil` 33 px
  - legenda da Rentabilidade 29 px
  - pílulas de classe 29–34 px
  - checkbox "Modo estrito" 20×20
- **Proposta:**
  - Altura mínima de 40 px (meta de 44 px) via padding. Nos ícones, área de toque invisível (`::after` com `inset:-6px`) sem mudar o desenho.
  - No "Modo estrito", trocar a checkbox pelo interruptor `.sw`, que já existe.
- **Onde:**
  - `styles.css:113` (`.btn.sm`), `styles.css:125` (checkbox), `styles.css:189` (`.al-more`), `styles.css:191` (`.alert .x`), `styles.css:307` (`.ibtn`), `styles.css:357` (`.fil button`), `styles.css:515` (`.cpills button`), `styles.css:531` (`.tb .mn button`), `styles.css:580` (`.rlg button`)
  - `app.js:2148` (checkbox do Aporte)

### M4 — Fontes de 9 a 10,5 px em dados
- **Tela:** topo, Cerrado, Posições, gráficos.
- **Problema:** rótulo do topo com 10 px; `.dkp` e `.clc-g small` com 10,5 px; células do Cerrado com 10,5 px inline; eixos dos gráficos com 10,5 px; seta de ordenação com 9 px; iniciais `lg-at.sm` com 9,5 px. A medição contou centenas de textos visíveis abaixo de 11 px nas abas Cerrado, Alertas e Proventos.
- **Proposta:** piso de 11 px para rótulo e de 12 px para número. Criar o token `--t-2xs: .6875rem` (11 px) e trocar os valores soltos por ele.
- **Onde:**
  - `styles.css:23` (escala), `styles.css:72`, `styles.css:349`, `styles.css:400`, `styles.css:414`, `styles.css:434`, `styles.css:447`, `styles.css:509`, `styles.css:523`
  - `app.js:2266` (estilo inline do Cerrado)

### M5 — Aba Alertas mistura avisos com configuração
- **Tela:** Alertas.
- **Problema:** depois do feed vêm Resultados, Boletim, formulário de Calendário, Notificações do Android, Sincronização com o Maestri (URL, JSON colado) e Lembretes. São ferramentas de ajuste no meio da tela de leitura.
- **Proposta:** Alertas fica com feed, Resultados, Boletim e Calendário (só a lista). O formulário de evento, Notificações, Sincronização com o Maestri e Lembretes vão para Configurações (página Mais).
- **Onde:** `app.js:2671-2686` (`r4`), `app.js:2697-2711` (`configurar`).

### M6 — Roscas com muitas fatias e cores fracas; "sem classificação" invisível
- **Tela:** Alocação por classe, Patrimônio (Consolidado, Ações, FIIs), Proventos por ativo.
- **Problema:**
  - Até 32 fatias numa rosca.
  - Na paleta `PAL_AT`, #e2a46b (2,15:1), #9aa7c7 (2,41), #c9a227 (2,42), #3fb3a5 (2,56) e #e08a1e (2,68) ficam abaixo de 3:1 no tema claro.
  - Há laranjas vizinhos difíceis de separar (#e08a1e, #c77d3a, #e2a46b).
  - O cinza de "Sem classificação" (#cbd2dc) tem 1,52 sobre branco.
- **Proposta:**
  - Na **rosca**, mostrar as 7 maiores e uma fatia "Outros (n)". A **legenda** continua listando todos, e a soma continua conferida com o total (é só desenho).
  - Reordenar a paleta para alternar matizes e trocar as 5 cores fracas por tons mais escuros no tema claro.
  - "Sem classificação" passa a #8b95a3 (3,03) com hachura.
- **Onde:** `app.js:527` (`PAL_AT`), `app.js:998-1004` (`dnMontar`), `app.js:1110` (#cbd2dc), `app.js:1154` (`IX_COR`), `app.js:1250` (`EXT_GC`).

### M7 — Botão do formulário diz "Adicionar ativo" também na venda
- **Tela:** Adicionar ativo (Compra/Venda).
- **Problema:** o ternário tem os dois ramos iguais: na venda o botão continua "Adicionar ativo". No lançamento repetido o texto também não muda; a confirmação só aparece em toast.
- **Proposta:** "Registrar compra" ou "Registrar venda". Com lançamento repetido detectado, o botão passa a "Confirmar mesmo assim" e o aviso fica acima dele (já existe em `addAviso`). O título da tela muda para "Lançar compra" ou "Lançar venda".
- **Onde:** `app.js:1703` (botão), `app.js:1691` (título).

### M8 — Modo privacidade (botão de olho)
- **Tela:** topo e cartões escuros.
- **Problema:** o app mostra patrimônio, proventos e resultado sempre abertos, inclusive no topo fixo. Abrir o app em público expõe os valores. É recurso comum nos apps de banco e corretora brasileiros (não reconferido hoje).
- **Proposta:** botão de olho no cartão Patrimônio. Ligado, `brl()` devolve "R$ •••••" nas telas de resumo (topo, cartões escuros, KPIs, cards de classe). O estado fica no aparelho (`hpp_privado`). Só apresentação: nenhum número muda.
- **Onde:** `app.js:8` (`brl`), `app.js:1457` (cabeçalho do cartão), `app.js:494` (`#hTotal`), `index.html:24`.

### M9 — Topo: título cortado e patrimônio repetido
- **Tela:** topo fixo.
- **Problema:** a 360 px aparece "Gestor Previ…". O patrimônio do topo repete o do cartão escuro logo abaixo.
- **Proposta:** abaixo de 400 px, esconder o `h1` e deixar a marca pequena com o total. Opcional: o total do topo só aparece quando o cartão escuro sai da tela, o que libera altura no Resumo.
- **Onde:** `index.html:23-24`, `styles.css:72-76`.

### M10 — Hero de Proventos com bronze de baixo contraste
- **Tela:** Proventos (cartão escuro).
- **Problema:** "A receber" usa `var(--gold)` sobre o fundo escuro do cartão: 3,43:1 no tema claro. O Resumo usa `--hero-gold` (7,62).
- **Proposta:** trocar por `var(--hero-gold)`.
- **Onde:** `app.js:2589`.

## BAIXO impacto

### B1 — Token inexistente e sintaxe inválida no CSS
- **Problema:**
  - `var(--fg)` aparece 8 vezes, mas o token não existe. Hoje funciona só por herança e quebra se o elemento mudar de pai.
  - `rgba(var(--fg-rgb), .12)` é inválido, porque `--fg-rgb` usa espaços, e a borda da lista aberta some.
- **Proposta:** trocar por `var(--tx)` e `rgb(var(--fg-rgb) / .12)`.
- **Onde:** `styles.css:620`, `625`, `628`, `629`, `637`, `649`, `658`, `666`, `706`.

### B2 — Legenda das bandas desatualizada
- **Problema:** o texto diz "traço branco = meta", mas no tema claro o traço é escuro (`var(--tx)`).
- **Proposta:** escrever "traço = meta".
- **Onde:** `app.js:1467`.

### B3 — Toast some no tema escuro
- **Problema:** fundo fixo #1f2533 sobre o fundo escuro #0f1115 (1,23:1), sem borda.
- **Proposta:** regra no escuro com `background: var(--card3); border: 1px solid var(--line2)`.
- **Onde:** `styles.css:261`.

### B4 — "Puxar para atualizar" sem indicador
- **Problema:** só aparece o toast depois de soltar. Não há sinal enquanto o dedo puxa.
- **Proposta:** pequeno indicador (seta e "solte para atualizar") que acompanha o dedo depois de 40 px.
- **Onde:** `app.js:3208-3210`.

### B5 — Logos fora do cache do service worker
- **Problema:** `logos/*.svg` não estão no `SHELL`. Offline, na 1ª abertura, aparece um quadrado vazio, sem iniciais, porque o `LOGOS` diz que existe logo.
- **Proposta:** pré-cachear os 36 SVGs, ou mostrar as iniciais atrás da imagem (iniciais no `span` e logo por cima).
- **Onde:** `sw.js:3`, `app.js:56`.

### B6 — Affordance e cor no tema escuro
- **Problema:** "Ver bandas de cada classe" parece texto comum no tema claro (grafite, sem seta). No escuro, o botão primário e a aba ativa viram azul-lavanda (#8aa8ff), saindo da identidade grafite + bronze.
- **Proposta:** seta de abrir no `summary` (como em `.more-card`). No escuro, avaliar o primário em bronze (`--gold` #d6b47c tem 8,77:1), sujeito à aprovação do dono.
- **Onde:** `styles.css:352`, `styles.css:38` e `styles.css:42`.

### B7 — Folha só de leitura com dois botões de fechar
- **Problema:** as folhas sem `onSave` têm o "×" no topo e um rodapé "Fechar" de cerca de 70 px, que toma espaço da leitura.
- **Proposta:** nas folhas só de leitura, remover o rodapé. O "×", tocar fora e o voltar do celular já fecham.
- **Onde:** `app.js:502` (`sheet`).

---

## O que já está bom (manter)
- Tokens num lugar só e tema escuro que passa na WCAG.
- `prefers-reduced-motion` respeitado e zoom liberado.
- Rolagem leve: sem `backdrop-filter` nem `content-visibility`, com `contain`.
- Voltar do celular empilhado.
- Tabela com 1ª coluna fixa e ordenação com `aria-sort`.
- Estados "sem dado", "carregando" e "falhou, tentar de novo" escritos em linguagem humana.
- Fonte e data em toda composição (Exterior, indexadores, perfis).
- Folhas com `role=dialog` e `aria-modal`.

## Ordem sugerida para o CEO integrar
Correções de CSS de baixo risco num só commit: A3, A1, M1, M3, M4, B1, B3. Depois A6 e M10 (texto), A5 e A2 (agrupamento), A4 e A7 (estrutura) e, por último, M8 (recurso novo, pedir aprovação do dono). Bump do `sw.js` a cada publicação.

## Não confirmado
- Comportamento real em iPhone/Safari (só testado em Edge/Chromium headless).
- Leitor de tela (TalkBack) não testado.
- Comparação com Investidor10, Kinvo e BTG feita de memória, sem captura atual.
- Desempenho de rolagem com CPU 4× mais lenta não remedido nesta rodada.

```json
{
  "especialista": "design-app",
  "codinome": "Paleta",
  "data": "2026-12-26",
  "commit": "601e1ba",
  "metodo": "leitura do codigo + Edge headless 360x780 (claro e escuro), medicao de alvos, cortes, fontes e contraste WCAG",
  "fontes": ["https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (26/12/2026)", "https://developer.apple.com/design/tips (26/12/2026)", "medicoes proprias 26/12/2026"],
  "itens": [
    { "id": "A1", "tela": "Carteira > Resumo/Posicoes", "impacto": "alto", "problema": "Valores principais cortados com reticencias (Aplicado R$ 5.86..., Resultado -R$ 307..., Valor R$ 2.28..., 39,1% / ...)", "proposta": "Tirar nowrap+ellipsis de .kpis b e .clc-g b, fonte clamp, grade 2 colunas abaixo de 380 px; valor monetario nunca com reticencias", "arquivoLinha": "styles.css:312, styles.css:509, styles.css:340, app.js:1459-1463, app.js:840, app.js:780, app.js:785, app.js:834, app.js:551" },
    { "id": "A2", "tela": "Rodape/Alertas", "impacto": "alto", "problema": "Contador com 74 alertas (43 + 31), maioria estado permanente; aba com 8.353 px", "proposta": "Contar so os novos desde a ultima visita; agrupar recorrentes (acima do teto, perto do teto); banda vira status e tom Atencao; informes do Comite com mais de 7 dias recolhidos", "arquivoLinha": "app.js:493-497, app.js:2660-2663, app.js:382-404, app.js:447-470" },
    { "id": "A3", "tela": "Todas (tema claro)", "impacto": "alto", "problema": "Contraste abaixo de 4,5:1: --ok 3,39, --warn 3,40, --mut2 3,31, bronze texto 3,84", "proposta": "--ok #0a7d57, --warn #a16207, --mut2 #6b7380, --bad #c62f3f, novo --gold-tx #85643a para texto; --gold so para barras", "arquivoLinha": "styles.css:13, styles.css:16-18, styles.css:72, styles.css:92, styles.css:394, styles.css:414, styles.css:634" },
    { "id": "A4", "tela": "Aporte", "impacto": "alto", "problema": "Tela com 10.964 px; racional de cada compra espremido em coluna fina; R$ quebrando na tabela", "proposta": "Cartao compacto por compra (ticker, qtd, valor, nivel) com racional em details; ranking e regra de ouro recolhidos; nowrap nos valores", "arquivoLinha": "app.js:2160-2177, styles.css:269-271" },
    { "id": "A5", "tela": "Cerrado / Detalhe", "impacto": "alto", "problema": "Grade inline de 4 colunas quebra R$ e rotulos; selos MANTER/AGUARDAR/MANTER-OBSERVACAO sem rotulo parecem contradicao", "proposta": "Classe CSS com 2 colunas abaixo de 420 px e nowrap; selos rotulados 'Veredito:' e 'Aporte agora:'; topo do card mostra o de aporte", "arquivoLinha": "app.js:2266-2267, app.js:2283-2285, app.js:719, app.js:2239-2240" },
    { "id": "A6", "tela": "Carteira > Resumo/Posicoes", "impacto": "alto", "problema": "KPI Hoje mostra R$ 0,00 / 0,00% quando nenhum ativo tem fechamento anterior (falta de dado vira numero)", "proposta": "diaRet devolve cobertura; com zero ativos mostrar 'sem dado', com cobertura parcial 'x de y ativos'", "arquivoLinha": "app.js:2347-2350, app.js:1462, app.js:840" },
    { "id": "A7", "tela": "Carteira (abas internas)", "impacto": "alto", "problema": "A 360 px so 2,5 das 6 abas aparecem; Patrimonio, Lancamentos e Mais escondidos sem sinal", "proposta": "Reduzir para 4 abas (Lancamentos no + e em Posicoes; Mais pela engrenagem), esconder icones abaixo de 420 px, degrade na borda", "arquivoLinha": "app.js:734, app.js:748-750, app.js:3189, index.html:24, styles.css:464-469" },
    { "id": "M1", "tela": "Proventos / Rentabilidade / Exterior", "impacto": "medio", "problema": ".at-s com nowrap corta a data-com (perde o ano), o 'investido · proventos' e nomes de paises", "proposta": "Variante .at-s.wrap; pagamento e data-com em duas linhas; pais sem corte", "arquivoLinha": "styles.css:368, app.js:2517, app.js:1436, app.js:1301" },
    { "id": "M2", "tela": "Folha Detalhes da posicao", "impacto": "medio", "problema": "Texto Sobre antes dos numeros (posicao abaixo da dobra); fonte de dominio repetida", "proposta": "Ordem: cabecalho, posicao, valuation, Sobre (ou Sobre em details); remover dominios repetidos", "arquivoLinha": "app.js:719-722, app.js:1240" },
    { "id": "M3", "tela": "Varias", "impacto": "medio", "problema": "Alvos de 20 a 34 px (x dos alertas 32, Ler tudo 27, btn.sm 34, menu 32, chips 29-33, checkbox 20)", "proposta": "Minimo de 40 px (meta 44) via padding ou area invisivel; checkbox do modo estrito vira .sw", "arquivoLinha": "styles.css:113, styles.css:125, styles.css:189, styles.css:191, styles.css:307, styles.css:357, styles.css:515, styles.css:531, styles.css:580, app.js:2148" },
    { "id": "M4", "tela": "Topo / Cerrado / Posicoes / graficos", "impacto": "medio", "problema": "Textos de dados com 9 a 10,5 px", "proposta": "Piso de 11 px para rotulo e 12 px para numero; token --t-2xs", "arquivoLinha": "styles.css:23, styles.css:72, styles.css:349, styles.css:400, styles.css:414, styles.css:434, styles.css:447, styles.css:509, styles.css:523, app.js:2266" },
    { "id": "M5", "tela": "Alertas", "impacto": "medio", "problema": "Formularios de configuracao (evento, notificacoes, sync Maestri, lembretes) no meio da tela de avisos", "proposta": "Mover configuracao para Configuracoes/Mais; Alertas fica com feed, resultados, boletim e lista do calendario", "arquivoLinha": "app.js:2671-2686, app.js:2697-2711" },
    { "id": "M6", "tela": "Roscas (Alocacao, Patrimonio, Proventos)", "impacto": "medio", "problema": "Ate 32 fatias; 5 cores com menos de 3:1; laranjas vizinhos; 'Sem classificacao' com 1,52:1", "proposta": "Rosca com 7 maiores + Outros (legenda completa, soma conferida); paleta reordenada e escurecida; cinza #8b95a3 com hachura", "arquivoLinha": "app.js:527, app.js:998-1004, app.js:1110, app.js:1154, app.js:1250" },
    { "id": "M7", "tela": "Adicionar ativo", "impacto": "medio", "problema": "Botao diz 'Adicionar ativo' tambem na venda (ternario com ramos iguais); duplicado so avisa por toast", "proposta": "'Registrar compra' ou 'Registrar venda'; 'Confirmar mesmo assim' no duplicado; titulo 'Lancar compra/venda'", "arquivoLinha": "app.js:1703, app.js:1691" },
    { "id": "M8", "tela": "Topo / cartoes escuros", "impacto": "medio", "problema": "Sem modo privacidade: valores sempre visiveis, inclusive no topo fixo", "proposta": "Botao de olho; brl() mascara 'R$ •••••' nas telas de resumo; estado no aparelho; so apresentacao (pedir aprovacao do dono)", "arquivoLinha": "app.js:8, app.js:1457, app.js:494, index.html:24" },
    { "id": "M9", "tela": "Topo fixo", "impacto": "medio", "problema": "Titulo cortado ('Gestor Previ...') e patrimonio repetido logo abaixo", "proposta": "Esconder h1 abaixo de 400 px; total do topo so quando o cartao escuro sai da tela (opcional)", "arquivoLinha": "index.html:23-24, styles.css:72-76" },
    { "id": "M10", "tela": "Proventos (cartao escuro)", "impacto": "medio", "problema": "A receber em var(--gold) sobre fundo escuro: 3,43:1", "proposta": "Usar var(--hero-gold) (7,62:1), igual ao Resumo", "arquivoLinha": "app.js:2589" },
    { "id": "B1", "tela": "CSS (Adicionar ativo, Mais, Patrimonio)", "impacto": "baixo", "problema": "var(--fg) inexistente (8 usos) e rgba(var(--fg-rgb), .12) invalido", "proposta": "Trocar por var(--tx) e rgb(var(--fg-rgb) / .12)", "arquivoLinha": "styles.css:620, styles.css:625, styles.css:628, styles.css:629, styles.css:637, styles.css:649, styles.css:658, styles.css:666, styles.css:706" },
    { "id": "B2", "tela": "Resumo > bandas", "impacto": "baixo", "problema": "Legenda diz 'traco branco = meta' mas no tema claro o traco e escuro", "proposta": "Escrever 'traco = meta'", "arquivoLinha": "app.js:1467" },
    { "id": "B3", "tela": "Toast (tema escuro)", "impacto": "baixo", "problema": "Fundo #1f2533 sobre #0f1115 (1,23:1), sem borda", "proposta": "No escuro, background var(--card3) e borda var(--line2)", "arquivoLinha": "styles.css:261" },
    { "id": "B4", "tela": "Todas (puxar para atualizar)", "impacto": "baixo", "problema": "Sem indicador durante o gesto; so toast depois de soltar", "proposta": "Indicador 'solte para atualizar' que acompanha o dedo", "arquivoLinha": "app.js:3208-3210" },
    { "id": "B5", "tela": "Logos (offline)", "impacto": "baixo", "problema": "logos/*.svg fora do SHELL; offline na 1a abertura aparece quadrado vazio sem iniciais", "proposta": "Pre-cachear os 36 SVGs ou iniciais por tras da imagem", "arquivoLinha": "sw.js:3, app.js:56" },
    { "id": "B6", "tela": "Resumo / tema escuro", "impacto": "baixo", "problema": "'Ver bandas' sem cara de toque; primario azul-lavanda no escuro foge do grafite + bronze", "proposta": "Seta no summary; avaliar primario bronze no escuro (8,77:1) com aprovacao do dono", "arquivoLinha": "styles.css:352, styles.css:38, styles.css:42" },
    { "id": "B7", "tela": "Folhas so de leitura", "impacto": "baixo", "problema": "Botao x e rodape 'Fechar' (cerca de 70 px) duplicados", "proposta": "Remover o rodape nas folhas sem onSave", "arquivoLinha": "app.js:502" }
  ],
  "naoConfirmado": ["Safari/iPhone", "TalkBack", "comparacao com Investidor10/Kinvo/BTG feita de memoria", "rolagem com CPU 4x mais lenta nao remedida"]
}
```

## FIM DO PARECER
