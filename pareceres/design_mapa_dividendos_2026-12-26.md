# Desenho — "Vem aí" e Mapa de dividendos (aba Proventos) — Paleta, 26/12/2026

Pedido do dono, repassado pelo CEO. Entrega: estrutura HTML, classes CSS prontas para colar, estados vazios. Não edito `app.js`/`styles.css`/`sw.js`. Tokens do `styles.css` (nenhuma cor nova, nenhum `rgba(255,255,255,…)` fixo): funciona nos temas claro e escuro sem ramo `data-theme`. Sem `backdrop-filter`, sem `content-visibility`.

Lido no repositório antes de desenhar (26/12/2026): `proventos_carteira.js` já separa `status: 'recebido' | 'a_receber' | 'anunciado'` (anunciado = data-com ainda não passou, fora do total a receber) e devolve `anunciadoLista` ordenada por `dataCom`; campos da linha do livro: `papel`, `classe`, `tipo`, `dataCom`, `pagamento`, `liquido`, `status`. Classes já existentes que reaproveito: `.card`, `.chip`, `.seg`, `.ptag`, `.ag-r` (linha da agenda), `.sheet-b`, `.pa-sd` ("sem dado").

---

## 1. Bloco "VEM AÍ"

### 1.1 Onde fica
Na aba Proventos, **acima** de "A receber" e **separado** dele (outro card, outra cor). Anunciado **nunca** entra no total de "A receber" nem no "Recebido".

### 1.2 Regras de conteúdo
- Entra: linha com `status === 'anunciado'` (data-com **ainda não passou ou é hoje**). Passou a data-com e ainda não pagou → sai daqui e vai para "A receber" (já é assim no livro).
- Ordem: data-com mais próxima primeiro. Agrupado por data-com (cabeçalho de data), porque o dono precisa de **uma data de ação**: "tenha as ações no fim do dia 28/12".
- Texto por data (sugestão do CEO, mantida): **"Vem aí: para receber, tenha as ações no fim do dia 28/12"**. Para FII: "…tenha as cotas no fim do dia…". Misto no mesmo dia: "tenha os ativos".
- **Hoje é a data-com:** cabeçalho vira "**Último dia: é hoje**" (chip `warn`) e a frase fica "tenha as ações no fim do dia de hoje".
- **Amanhã:** "amanhã". Demais: `DD/MM` + dia da semana ("seg, 28/12").
- Usa **só `dataCom`**. Se o evento tiver apenas `dataEx` e não tiver data-com confirmada, **não deriva a data** (nunca estimar): linha com "data-com: sem dado" e sem a frase de ação.
- Valor por linha: **líquido** (JCP já com −17,5%) = valor por ação × quantidade que o dono tem **hoje**; marcado "≈ com a quantidade de hoje" porque a quantidade que vale é a do **fim do dia da data-com**. Subtotal do dia e total do bloco em linha separada "Total anunciado (não garantido)".
- Aviso fixo no topo do card (uma frase, sempre visível, não recolhida): "**Anunciado ainda não é garantido.** Só recebe quem tiver os ativos no fim do dia da data-com, e a empresa ou o fundo pode mudar ou cancelar o valor."
- Botão "i" (folha): explica data-com × data ex (o preço costuma cair o valor do provento no dia seguinte à data-com) e que **comprar só para pegar provento não faz parte da política da casa** (horizonte 20+ anos; o plano de aporte decide). Texto redigido por nós, em linguagem simples.
- Sem nenhum item: **o card não é desenhado** (nada de "vazio" ocupando tela). Só fica, dentro do Mapa, o contador "0 anunciados".

### 1.3 HTML

```html
<section class="card vi" aria-labelledby="vi-t">
  <div class="vi-h">
    <h2 id="vi-t">Vem aí <button class="pa-i" data-i="vemAi" aria-label="O que é data-com">i</button></h2>
    <span class="chip warn">não garantido</span>
  </div>
  <p class="vi-av">Anunciado ainda não é garantido. Só recebe quem tiver os ativos no fim do dia da data-com, e a empresa ou o fundo pode mudar ou cancelar o valor.</p>

  <div class="vi-dia">
    <div class="vi-dh">
      <b>seg, 28/12</b>
      <span class="chip warn">em 2 dias</span>            <!-- "hoje" => <span class="chip bad">último dia: é hoje</span> -->
    </div>
    <p class="vi-ac">Vem aí: para receber, tenha as ações no fim do dia 28/12</p>

    <div class="vi-r">                                      <!-- 1 linha por ativo -->
      <span class="vi-lg"><!-- logoHTML(papel,'sm') --></span>
      <div class="vi-n"><b>ITSA4</b><small>JCP · paga em 15/01/2027</small></div>
      <div class="vi-v"><b>≈ R$ 12,30</b><small>líquido, qtd de hoje</small></div>
    </div>
    <div class="vi-r"> … </div>

    <div class="vi-sub"><span>Subtotal do dia</span><b>≈ R$ 41,20</b></div>
  </div>

  <div class="vi-tot"><span>Total anunciado <small>(não garantido)</small></span><b>≈ R$ 120,00</b></div>
</section>
```

Linha sem data de pagamento: "paga em: a definir" (nunca inventar). Linha sem valor líquido confirmado: `<b class="pa-sd">valor a confirmar</b>`.

### 1.4 CSS (colar em `styles.css`, depois do bloco `.ptag`)

```css
/* VEM AÍ — Paleta 26/12/2026 */
.vi { border-color: rgb(var(--gold-rgb) / .45); background: linear-gradient(0deg, rgb(var(--gold-rgb) / .05), rgb(var(--gold-rgb) / .05)), var(--surface); }
.vi-h { display: flex; align-items: center; justify-content: space-between; gap: var(--s2); }
.vi-h h2 { margin: 0; display: flex; align-items: center; gap: 6px; }
.vi-av { margin: var(--s2) 0 var(--s3); font-size: var(--t-sm); color: var(--tx); line-height: 1.45; padding: 8px 10px; border-left: 3px solid var(--gold); border-radius: 0 var(--r-sm) var(--r-sm) 0; background: rgb(var(--fg-rgb) / .035); }
.vi-dia { padding: var(--s2) 0; border-top: 1px solid var(--line); }
.vi-dh { display: flex; align-items: center; justify-content: space-between; gap: var(--s2); }
.vi-dh b { font-size: var(--t-md); font-weight: 700; }
.vi-ac { margin: 4px 0 var(--s2); font-size: var(--t-sm); font-weight: 600; color: var(--gold-d); }
:root[data-theme=dark] .vi-ac { color: var(--gold); }
.vi-r { display: flex; align-items: center; gap: 10px; min-height: 52px; padding: 6px 0; border-bottom: 1px solid var(--line); }
.vi-n { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.vi-n b { font-size: var(--t-md); }
.vi-n small, .vi-v small { font-size: var(--t-xs); color: var(--mut); }
.vi-v { text-align: right; display: flex; flex-direction: column; font-variant-numeric: tabular-nums; }
.vi-v b { font-size: var(--t-md); font-weight: 700; color: var(--tx); }       /* sem verde: verde = dinheiro já recebido */
.vi-sub, .vi-tot { display: flex; justify-content: space-between; align-items: baseline; gap: var(--s2); padding-top: var(--s2); font-size: var(--t-sm); color: var(--mut); font-variant-numeric: tabular-nums; }
.vi-sub b { color: var(--tx); }
.vi-tot { border-top: 1px solid var(--line2); margin-top: var(--s2); font-weight: 650; color: var(--tx); }
.vi-tot b { font-size: var(--t-lg); }
.vi-tot small { font-weight: 500; color: var(--mut); }
```

Convenção de cor (vale para o app todo): **verde = já recebido; bronze = anunciado; cinza tracejado = estimativa.** Valor anunciado **nunca** em verde.

---

## 2. MAPA DE DIVIDENDOS

### 2.1 Desenho geral (390 px)
Um card com 4 camadas, nesta ordem:
1. **Controles:** janela (`Próximos 12 meses` | `Ano-calendário` + `‹ 2026 ›`), modo da célula (`Marcas` | `Valores`), legenda.
2. **Totais por mês, em cima:** mini-barras empilhadas **alinhadas às colunas**, **Ações** (`--bar`) e **FIIs** (`--gold`) em séries separadas, mais a linha numérica "Ações / FIIs" por mês no modo Valores; **mês fraco** destacado.
3. **Grade 12 meses × ativo** (linhas = ativos da carteira, ações primeiro, depois FIIs; rolagem horizontal **dentro** da grade, coluna do ticker fixa).
4. **Extraordinários** (lista separada) e **rodapé "Fonte"**.

Como cabem 12 colunas em 390 px: card 390 − 2×12 de margem − 2×16 de padding ≈ 334 px; coluna do ticker 72 px → sobram 262 px para 12 meses = 21 px por mês: pequeno demais para tocar. Solução: **coluna do mês = 32 px** (modo Marcas) / **48 px** (modo Valores); a grade rola na horizontal com o ticker fixo (`position:sticky; left:0`) e **abre rolada para o mês atual** (`scrollLeft` ao montar). Altura de linha 40 px (alvo 32×40, acima do mínimo AA 24×24 do WCAG 2.5.8).

### 2.2 As três marcas + extraordinário (forma **e** cor, nunca só cor)

| Estado | Glifo | Fundo da célula | Traço | Leitura |
|---|---|---|---|---|
| **Recebido** | ● (cheio) | `rgb(var(--ok-rgb)/.16)` | sólido `--ok` | dinheiro que já caiu |
| **Já anunciado** | ◐ (meio) | hachura bronze (`repeating-linear-gradient`) | sólido `--gold` | tem data-com e valor oficial; ainda **não garantido** |
| **Costuma pagar** | ○ (vazio) | transparente | **tracejado** `--mut` | só **histórico**: pagou neste mês em ≥ 3 dos últimos 5 anos |
| **Extraordinário** | ★ no canto da célula | — | — | provento fora do padrão; **nunca entra** em "costuma pagar", média ou estimativa |
| Sem pagamento esperado | `·` (ponto cinza claro) | — | — | o ativo não costuma pagar neste mês |
| Sem histórico (linha inteira) | texto "sem histórico" | hachura cinza | — | menos de 2 anos de dados confirmados |

**Regras de precedência numa célula** (o que aparece quando há mais de um): `recebido` > `anunciado` > `costuma pagar`. Se o mês tem recebido **e** um anunciado ainda a vir (dois pagamentos), mostra ● e, no canto inferior, o ◐ pequeno (`.mp-seg`). A folha de toque lista tudo.

**"4 de 5 anos"**: o selo de "costuma pagar" mostra, no modo Valores, `4/5` em `--t-xs`; na folha, o texto completo: "Costuma pagar em março: pagou em 4 dos últimos 5 anos (2022, 2023, 2024, 2026)". O limiar (≥ 3 de 5) e a janela de 5 anos são regra do CEO/`proventos_carteira.js`; o app **só desenha** o que vier em `mapa.celulas[ym].historico {anos, de, lista}`. Ativo com menos de 5 anos: `de` = anos disponíveis ("2 de 3 anos") e só marca "costuma" se `de ≥ 3`; com `de < 2` a **linha toda** é "sem histórico".

**Estimativa (a mais delicada):** célula "costuma pagar" mostra, no modo Valores, **≈ R$ x** em **itálico `--mut`** (valor do mesmo mês do histórico × **quantidade de hoje**, líquido). Regras duras:
1. Estimativa **nunca** é somada a recebido nem a anunciado. Os totais têm **linhas separadas** (seção 2.3).
2. Toda estimativa leva "≈" e, na folha, o rótulo "**Estimativa** com a quantidade de hoje (N ações). Não é valor anunciado nem garantido."
3. A base da estimativa (último mesmo mês × média dos anos) é regra do CEO; o app escreve a base na folha ("média dos 4 anos em que pagou" / "valor do último ano"). Sem base → só ○, **sem valor**.
4. Sem quantidade hoje (ativo vendido) → linha não aparece (o mapa é só de quem o dono tem; radar fica de fora).

### 2.3 Totais em cima (separando ações e FIIs)
Por mês, **três faixas empilhadas verticalmente na barra** (do chão para cima), **uma série por classe** lado a lado dentro da coluna (duas barrinhas de 10 px):
- **Recebido** = preenchimento sólido (`--bar` ações, `--gold` FIIs);
- **Anunciado** = mesma cor com hachura;
- **Estimativa** = só contorno tracejado (sem preenchimento) e **desenhada acima de uma linha tracejada** que marca "daqui para cima é estimativa", para ninguém ler a barra como soma.
Abaixo das barras, uma linha de totais (modo Valores): `Ações R$ 1.234` / `FIIs R$ 567` (**garantido = recebido + anunciado, rotulado separado**: o texto "Recebido" e "Anunciado" são duas linhas distintas; a linha "Estimativa ≈" é a terceira, em itálico). **Não existe linha "Total" que some as três.** Se o CEO quiser um total mensal único, ele deve ser "Recebido + anunciado" e dizer isso no rótulo.
Toque na barra/coluna do mês abre a folha do mês (seção 2.5).

**Mês fraco:** mês em que **recebido + anunciado + estimativa** ficou abaixo de **50% da média dos 12 meses** (limiar sugerido; cálculo no `proventos_carteira.js` → `mapa.meses[ym].fraco`, **o app só lê o booleano**). Visual: cabeçalho da coluna com `▼ fraco` (texto, não só cor), fundo `rgb(var(--warn-rgb)/.10)` na coluna inteira (cabeçalho + células), sublinhado tracejado `--warn`. A folha do mês explica ("Em março entram R$ 40, 12% da média de R$ 330/mês") — frase vinda pronta do JSON.

### 2.4 Estrutura HTML

```html
<section class="card mp" aria-labelledby="mp-t">
  <div class="mp-top">
    <h2 id="mp-t">Mapa de dividendos <button class="pa-i" data-i="mapaDiv" aria-label="Como ler o mapa">i</button></h2>
  </div>

  <div class="mp-ctl">
    <div class="seg mp-seg2" role="group" aria-label="Janela">
      <button class="on" data-j="prox">Próximos 12 meses</button><button data-j="ano">Ano 2026</button>
    </div>
    <div class="seg mp-seg2" role="group" aria-label="Mostrar">
      <button class="on" data-m="marcas">Marcas</button><button data-m="valores">R$</button>
    </div>
  </div>

  <ul class="mp-leg" aria-label="Legenda">
    <li><i class="mp-m rec">●</i> Recebido</li>
    <li><i class="mp-m anu">◐</i> Já anunciado</li>
    <li><i class="mp-m est">○</i> Costuma pagar <small>(histórico, não é garantido)</small></li>
    <li><i class="mp-m ext">★</i> Extraordinário</li>
  </ul>

  <div class="mp-wrap" tabindex="0" aria-label="Grade de 12 meses por ativo; role para o lado">
    <table class="mp-t" data-modo="marcas">
      <colgroup><col class="mp-c0"><col span="12"></colgroup>
      <thead>
        <tr class="mp-bars"><th class="mp-fix" scope="col"><span class="mp-lb">Total do mês</span></th>
          <td class="mp-b" data-ym="2027-01">
            <button class="mp-bt" aria-label="janeiro 2027: ver totais">
              <svg viewBox="0 0 28 48" width="28" height="48" aria-hidden="true">
                <!-- duas barras: ações (x=3) e FIIs (x=15); rec = rect sólido, anu = rect fill="url(#mp-h)", est = rect tracejado acima de <line class="mp-gl"> -->
              </svg>
            </button>
          </td> … ×12
        </tr>
        <tr class="mp-mes"><th class="mp-fix" scope="col">Ativo</th>
          <th scope="col" class="mp-mh" data-ym="2027-01">jan<small>27</small></th>
          <th scope="col" class="mp-mh fraco" data-ym="2027-03">mar<small>27</small><em>▼ fraco</em></th> …
        </tr>
        <tr class="mp-tot rec"><th class="mp-fix" scope="row">Recebido</th><td>R$ 0</td>…</tr>        <!-- só modo Valores -->
        <tr class="mp-tot anu"><th class="mp-fix" scope="row">Anunciado</th><td>—</td>…</tr>
        <tr class="mp-tot est"><th class="mp-fix" scope="row">Estimativa ≈</th><td>≈ R$ 40</td>…</tr>
      </thead>

      <tbody>
        <tr class="mp-g"><th class="mp-fix" colspan="13" scope="rowgroup">Ações <small>(8 com provento no período)</small></th></tr>

        <tr>
          <th class="mp-fix mp-tk" scope="row"><span class="mp-lg"><!-- logo sm --></span><b>ITSA4</b></th>
          <td><button class="mp-c rec" data-ym="2027-01" data-papel="ITSA4" aria-label="ITSA4, janeiro: recebido R$ 12,30"><i>●</i><em>12</em></button></td>
          <td><button class="mp-c anu" …><i>◐</i><em>12</em></button></td>
          <td><button class="mp-c est" …><i>○</i><em>≈12</em><sup>4/5</sup></button></td>
          <td><button class="mp-c rec ext" …><i>●</i><em>40</em><s class="mp-st">★</s></button></td>
          <td class="mp-n"><span aria-hidden="true">·</span></td>
          …
        </tr>

        <tr class="mp-sh">                                       <!-- ativo sem histórico -->
          <th class="mp-fix mp-tk" scope="row"><b>CMIG4</b></th>
          <td colspan="12"><span class="pa-sd">sem histórico (menos de 2 anos de dados confirmados)</span></td>
        </tr>

        <tr class="mp-g"><th class="mp-fix" colspan="13" scope="rowgroup">FIIs <small>(…)</small></th></tr>
        …
      </tbody>
    </table>
  </div>

  <h3>Extraordinários <small>(fora do mapa e da estimativa)</small></h3>
  <div class="mp-ex">
    <div class="ag-r"> … ticker · tipo (ex.: bonificação, rendimento extraordinário) · data-com · pagamento · R$ </div>
  </div>
  <p class="sm mut mp-nx">Nenhum provento extraordinário nos 12 meses.</p>          <!-- estado vazio -->

  <small class="fonte">Fonte: anúncios oficiais (CVM/Fundos.NET/RI) e extrato B3 · quantidade na data-com pelo livro de proventos · atualizado DD/MM</small>
</section>
```

Notas de montagem:
- `<table>` semântico (leitor de tela lê linha/coluna); `aria-label` em cada botão com ativo, mês, estado e valor.
- `<i>` = glifo (aria-hidden), `<em>` = valor curto (só no modo Valores), `<sup>` = "4/5" (só modo Valores e só em `est`), `<s class="mp-st">` = estrela de extraordinário (não é tachado: o `s` é só por brevidade; usar `<span>` se preferir).
- O modo Valores troca `data-modo` na tabela e as colunas passam de 32 para 48 px; **o conteúdo não é recriado**, só o CSS muda (rápido).
- ≤ 34 linhas × 12 células = ≤ 410 botões: aceitável sem virtualização; **delegar o clique** num único listener em `.mp-t` (`closest('.mp-c')`), não 410 listeners.
- `mp-wrap` abre com `scrollLeft` para colocar o mês atual na 2ª coluna visível.

### 2.5 Toque

**Célula** → folha (`sheet`) com título "ITSA4 · março/2027":
- Estado em chip (`Recebido` verde / `Já anunciado` bronze / `Costuma pagar` cinza tracejado) e o texto de uma linha do que isso quer dizer.
- **Data-com** e **data de pagamento** (formato `DD/MM/AAAA`; sem dado = "sem dado"), **valor por ação**, **quantidade**, **valor líquido** (JCP já −17,5%, com linha "bruto R$ x"), tipo (Dividendo/JCP/Rendimento).
- Recebido: selo `B3 ✓` quando o extrato confirma.
- Anunciado: a frase "Para receber, tenha as ações no fim do dia DD/MM" + o aviso de que não é garantido.
- Costuma pagar: "Pagou em março em **4 dos últimos 5 anos** (2022 · 2023 · 2024 · 2026)", lista dos anos com o valor por ação de cada um, a base da estimativa e "≈ R$ x com a quantidade de hoje (N). **Estimativa: não é anunciado nem garantido.**"
- Extraordinário: tipo, motivo e "não entra na estimativa".
- Várias linhas no mesmo mês: lista empilhada, uma por evento.

**Coluna do mês / barra** → folha "março/2027": tabela **Ações × FIIs** com três linhas (Recebido · Anunciado · Estimativa ≈, cada uma separada), lista dos ativos que entram, frase do mês fraco quando houver.
**Ticker** → abre a página do ativo (aba Proventos) — já existente.

### 2.6 CSS (colar em `styles.css`)

```css
/* MAPA DE DIVIDENDOS — Paleta 26/12/2026 */
.mp { --mp-w: 32px; --mp-c0: 78px; --mp-h: 40px; }
.mp:has(.mp-t[data-modo=valores]) { --mp-w: 50px; }                 /* :has() só altera a largura; se o navegador não tiver, use a classe .mv no .mp */
.mp .mp-top h2 { margin: 0 0 var(--s2); display: flex; align-items: center; gap: 6px; }
.mp-ctl { display: flex; flex-wrap: wrap; gap: var(--s2); margin-bottom: var(--s2); }
.mp-seg2 { grid-template-columns: repeat(2, auto); margin-top: 0; flex: 1 1 150px; }
.mp-seg2 button { min-height: 40px; padding: 6px 10px; }
.mp-leg { display: flex; flex-wrap: wrap; gap: 4px 14px; list-style: none; margin: 0 0 var(--s2); padding: 0; font-size: var(--t-xs); color: var(--mut); }
.mp-leg li { display: inline-flex; align-items: center; gap: 5px; }
.mp-leg small { color: var(--mut2); }
.mp-m { font-style: normal; font-size: 13px; line-height: 1; }
.mp-m.rec { color: var(--ok); } .mp-m.anu { color: var(--gold); } .mp-m.est { color: var(--mut); } .mp-m.ext { color: var(--tx); }

/* rolagem horizontal só dentro da grade */
.mp-wrap { overflow-x: auto; overscroll-behavior-x: contain; margin: 0 calc(-1 * var(--s2)); padding: 0 var(--s2) 4px; contain: layout paint; scrollbar-width: thin; -webkit-overflow-scrolling: touch; }
.mp-wrap:focus-visible { outline: 2px solid var(--info); outline-offset: 2px; border-radius: var(--r-sm); }
.mp-t { border-collapse: separate; border-spacing: 0; table-layout: fixed; width: calc(var(--mp-c0) + 12 * var(--mp-w)); font-variant-numeric: tabular-nums; }
.mp-t col:first-child, .mp-c0 { width: var(--mp-c0); }
.mp-t td, .mp-t th { padding: 0; text-align: center; font-weight: 500; }

/* coluna fixa (ticker) — precisa de fundo próprio para não ficar transparente na rolagem */
.mp-fix { position: sticky; left: 0; z-index: 2; background: var(--surface); text-align: left !important; padding-right: 6px !important; box-shadow: 1px 0 0 var(--line); font-size: var(--t-xs); color: var(--mut); }
.mp-lb { font-size: var(--t-xs); color: var(--mut); }
.mp-tk { display: flex; align-items: center; gap: 6px; height: var(--mp-h); }
.mp-tk b { font-size: var(--t-sm); color: var(--tx); font-weight: 650; }
.mp-lg { display: inline-flex; flex: none; width: 20px; height: 20px; }
.mp-lg > * { width: 20px; height: 20px; }

/* grupos Ações / FIIs */
.mp-g th { height: 30px; font-size: var(--t-xs); font-weight: 650; text-transform: uppercase; letter-spacing: .08em; color: var(--gold); background: var(--card2) !important; padding-left: 4px !important; }
.mp-g small { text-transform: none; letter-spacing: 0; font-weight: 500; color: var(--mut); }

/* cabeçalho de meses e barras */
.mp-mh { height: 32px; font-size: var(--t-xs); font-weight: 650; color: var(--tx); line-height: 1.1; vertical-align: bottom; padding-bottom: 4px !important; }
.mp-mh small { display: block; font-weight: 500; color: var(--mut2); font-size: 10px; }
.mp-mh em { display: block; font-style: normal; font-size: 10px; font-weight: 700; color: var(--warn); }
.mp-mh.fraco, .mp-b.fraco, .mp-c.fraco-col { background: rgb(var(--warn-rgb) / .10); }
.mp-mh.fraco { border-bottom: 2px dashed var(--warn); }
.mp-b { height: 56px; }
.mp-bt { display: block; width: 100%; height: 56px; background: none; border: 0; padding: 4px 0 0; cursor: pointer; color: inherit; }
.mp-bt svg { display: block; margin: 0 auto; overflow: visible; }
.mp-bt .a { fill: var(--bar); } .mp-bt .f { fill: var(--gold); }                  /* ações / FIIs, recebido sólido */
.mp-bt .anu { fill: url(#mp-h); stroke-width: 1; }                                  /* anunciado: hachura (pattern no <defs> do SVG) */
.mp-bt .est { fill: none; stroke-width: 1.25; stroke-dasharray: 3 2; }              /* estimativa: só contorno tracejado */
.mp-bt .est.a { stroke: var(--bar); } .mp-bt .est.f { stroke: var(--gold); }
.mp-bt .mp-gl { stroke: var(--mut2); stroke-width: 1; stroke-dasharray: 2 2; }       /* linha "daqui para cima é estimativa" */
.mp-tot th, .mp-tot td { height: 22px; font-size: 10.5px; color: var(--mut); border-top: 1px solid var(--line); }
.mp-tot.rec td { color: var(--ok); font-weight: 650; } .mp-tot.anu td { color: var(--gold-d); font-weight: 650; }
:root[data-theme=dark] .mp-tot.anu td { color: var(--gold); }
.mp-tot.est td { font-style: italic; }
.mp-t[data-modo=marcas] .mp-tot { display: none; }                                  /* linhas numéricas só no modo R$ */

/* células */
.mp-t tbody tr:not(.mp-g) > * { border-bottom: 1px solid var(--line); }
.mp-c { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; width: calc(var(--mp-w) - 2px); height: calc(var(--mp-h) - 4px); margin: 2px 1px; padding: 0; border: 1px solid transparent; border-radius: 8px; background: none; color: var(--tx); font: inherit; cursor: pointer; }
.mp-c i { font-style: normal; font-size: 15px; line-height: 1; }
.mp-c em { display: none; font-style: normal; font-size: 10.5px; font-weight: 650; line-height: 1.1; margin-top: 1px; }
.mp-t[data-modo=valores] .mp-c em { display: block; }
.mp-t[data-modo=valores] .mp-c i { font-size: 11px; }
.mp-c sup { display: none; position: absolute; left: 3px; top: 1px; font-size: 9px; color: var(--mut); line-height: 1; }
.mp-t[data-modo=valores] .mp-c.est sup { display: block; }

.mp-c.rec { background: rgb(var(--ok-rgb) / .16); border-color: rgb(var(--ok-rgb) / .38); } .mp-c.rec i { color: var(--ok); }
.mp-c.anu { background: repeating-linear-gradient(135deg, rgb(var(--gold-rgb) / .20) 0 4px, rgb(var(--gold-rgb) / .06) 4px 8px); border-color: rgb(var(--gold-rgb) / .6); } .mp-c.anu i { color: var(--gold-d); }
:root[data-theme=dark] .mp-c.anu i { color: var(--gold); }
.mp-c.est { background: none; border: 1px dashed var(--line2); color: var(--mut); } .mp-c.est i { color: var(--mut); } .mp-c.est em { font-style: italic; font-weight: 500; }
.mp-c.ext .mp-st, .mp-st { position: absolute; right: 2px; top: 0; font-size: 10px; line-height: 1; color: var(--tx); text-decoration: none; }
.mp-c .mp-seg { position: absolute; right: 3px; bottom: 2px; font-size: 9px; color: var(--gold); }       /* 2º evento no mesmo mês */
.mp-n { color: var(--mut2); font-size: 14px; height: var(--mp-h); opacity: .55; }
.mp-c:active { transform: scale(.94); }
.mp-c:focus-visible, .mp-bt:focus-visible { outline: 2px solid var(--info); outline-offset: 1px; }

/* linha sem histórico */
.mp-sh td { height: var(--mp-h); text-align: left; padding-left: 6px; background: repeating-linear-gradient(135deg, rgb(var(--fg-rgb) / .045) 0 5px, transparent 5px 10px); }
.mp-sh .pa-sd { font-size: var(--t-xs); }

/* extraordinários */
.mp-ex .ag-r:last-child { border-bottom: 0; }
.mp-nx { margin: 4px 0 0; }
```

Observações de CSS:
- O `<pattern id="mp-h">` fica **uma vez** no `<defs>` do primeiro SVG de barras (ou num `<svg width="0" height="0">` único no card): `<pattern id="mp-h" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="4" fill="currentColor" opacity=".5"/></pattern>`.
- `:has()` tem bom suporte em Chrome/Safari atuais; fallback = classe `.mv` no `.mp` quando o modo for Valores (mais simples e sem risco). **Recomendo a classe** em vez de `:has()`.
- Peso: ≤ 410 `<button>`, 0 imagens além dos logos já em cache, sem sombra nas células, sem animação além do `:active`. Rolagem testada pela régua da casa (CPU 4× mais lenta) é critério de aceitação.

---

## 3. Estados vazios e erros (textos prontos)

| Situação | Onde | Texto / visual |
|---|---|---|
| Nenhum anunciado | "Vem aí" | card não aparece; no cabeçalho do Mapa: chip `mut` "0 anunciados" |
| Data-com sem dado | linha do Vem aí | "data-com: sem dado" em `.pa-sd`; sem a frase de ação |
| Pagamento indefinido | linha | "paga em: a definir" |
| Valor líquido sem confirmação | linha/célula | `valor a confirmar` (`.pa-sd`) |
| Ativo com < 2 anos de histórico | linha do mapa | `.mp-sh`: "sem histórico (menos de 2 anos de dados confirmados)" |
| Mês sem pagamento esperado | célula | `·` cinza (`.mp-n`) |
| Estimativa sem base | célula `est` | só ○, sem valor; folha: "sem valor de referência confirmado" |
| Mapa inteiro sem dados (livro não carregou) | card | cartão tracejado: "Ainda não temos o histórico de proventos para montar o mapa" + botão "Tentar de novo" (o `carregarProventos(true)` que já existe) |
| Livro parcial (alguns ativos fora por histórico que não fecha) | rodapé | "N ativos ficam de fora porque o histórico de compras não fecha com a posição" (regra existente do livro) |
| Sem extraordinário | lista | "Nenhum provento extraordinário nos 12 meses." |
| Janela sem nenhum evento | grade | linhas aparecem só com `·`/○; o contador do topo diz "0 recebidos · 0 anunciados" |
| Falha de carga | card | `.alert.warn` padrão do app + "ver de novo" |

Nunca: preencher mês vazio com a média, repetir o valor do mês anterior, somar estimativa ao garantido, derivar data-com de data ex.

---

## 4. Contrato de dados (o que o app precisa receber; o app não calcula)

Sugestão de função `PC.mapa(livro, { hoje, janela: 'prox'|'ano', ano, ativos, movimentos })` em `proventos_carteira.js` (onde já mora a regra "histórico não fecha = fora"):

```json
{
  "janela": {"de": "2026-12", "ate": "2027-11", "meses": ["2026-12", "..."]},
  "meses": { "2027-03": {"fraco": true, "frase": "Em março entram R$ 40, 12% da média de R$ 330/mês",
                          "acoes": {"rec": 0, "anun": 0, "est": 40}, "fiis": {"rec": 0, "anun": 0, "est": 0}} },
  "linhas": [ { "papel": "ITSA4", "classe": "acoes", "qtdHoje": 1200, "semHistorico": false, "anosHistorico": 5,
                "celulas": { "2027-01": { "rec": [ {"valor": 12.3, "bruto": 14.9, "tipo": "JCP", "dataCom": "2026-12-19", "pagamento": "2027-01-15", "b3": true} ],
                                          "anun": [], "extra": [],
                                          "est": {"valor": 12.3, "anos": 4, "de": 5, "lista": [2022,2023,2024,2026], "base": "média dos 4 anos em que pagou", "qtd": 1200} } } } ],
  "extras": [ {"papel": "", "tipo": "", "dataCom": "", "pagamento": "", "valor": 0, "motivo": ""} ],
  "vemAi": [ {"dataCom": "2026-12-28", "itens": [ {"papel": "", "tipo": "", "valorLiquido": 0, "pagamento": "2027-01-15"} ], "subtotal": 0} ],
  "fonte": "…"
}
```
Regras que ficam **no motor, não no app**: limiar de "costuma pagar" (≥ 3 de 5 anos), limiar de "mês fraco" (< 50% da média), base da estimativa, tratamento do JCP (−17,5%), exclusão de extraordinário e de amortização do histórico, quantidade na data-com. Mudou a regra → muda num lugar só.

## 5. Aceitação
1. 390 px: nenhum valor cortado; rolagem horizontal **só** dentro da grade; ticker fixo; abre no mês atual.
2. Tema claro e escuro: contraste do glifo ≥ 3:1 (gráfico) e texto ≥ 4,5:1 nos tokens (`--ok` #0a7d57 e `--gold-d` sobre fundo claro conferidos na régua do `design-app.md`; no escuro `--gold` #d6b47c).
3. As três marcas distinguíveis em **escala de cinza** (cheio / meio-hachurado / vazio-tracejado).
4. Nenhum total soma estimativa ao garantido; "Vem aí" nunca em verde e nunca dentro de "A receber".
5. Toque em qualquer célula abre a folha com data-com e pagamento; estimativa sempre rotulada.
6. Rolagem com CPU 4× mais lenta sem soltar quadros; trocar Marcas/R$ < 100 ms.

## 6. Não confirmei
- Limiares (≥ 3 de 5 anos; mês fraco < 50% da média) são **sugestão minha**; a regra é do CEO.
- Não rodei o mapa com dados reais da carteira: o desenho foi feito sobre o formato do livro lido em `proventos_carteira.js`, não sobre uma execução. A contagem de linhas (≤ 34) é a carteira + FIIs da política, a conferir.
- `:has()` e `position: sticky` dentro de `overflow-x:auto` em iOS antigo: não testados em aparelho; fallback descrito.
- Hachura por `repeating-linear-gradient` e `pattern` SVG: não medi o custo de pintura em CPU 4× mais lenta.

## Bloco de resumo

```json
{
  "especialista": "design-app",
  "data": "2026-12-26",
  "entregavel": "pareceres/design_mapa_dividendos_2026-12-26.md",
  "recomendacoes": [
    {"ticker": "PROVENTOS-UI", "recomendacao": "AGUARDAR dados do motor: PC.mapa() com celulas rec/anun/est, flag fraco e vemAi; desenho e CSS prontos para colar", "risco": "estimativa somada ao garantido (regra: nunca)", "tetoExposicaoPct": 0, "gatilho": "proventos_carteira.js devolver o contrato da secao 4", "fontes": ["proventos_carteira.js (status recebido/a_receber/anunciado, 26/12/2026)", "styles.css (tokens, .ptag, .ag-r, .seg, .pa-sd)", "conhecimento/design-app.md"]}
  ],
  "naoConfirmado": ["limiares do CEO (3 de 5 anos; mes fraco)", "teste em aparelho (sticky/overflow, :has)", "mapa com dados reais"]
}
```

## FIM DO PARECER
