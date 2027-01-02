# Conhecimento — Designer do App (interface e experiência) (Paleta)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
visual e usabilidade de todas as telas do PWA (index.html, styles.css, app.js de apresentação)

## Mapa do setor (ciclo, motores, pares globais)
### 26/12/2026: primeiro estudo
**O "setor" aqui é o design de apps de investimento para celular.** O que os bons apps fazem e o que vale para o nosso:

1. **O número vem primeiro e inteiro.** Patrimônio, resultado e variação do dia aparecem completos, sem reticências. Quando o espaço é pouco, os bons apps reduzem a fonte ou quebram a linha. Nunca cortam o valor.
2. **Disciplina de alertas.** Contador vermelho só para o que é novo e pede ação. Estado permanente (classe acima da banda por meses, ativo acima do teto) aparece no lugar dele (Resumo, Cerrado) e não conta como notificação. Quando tudo vira alerta, o dono deixa de olhar o contador.
3. **Hierarquia no detalhe do ativo:** posição e resultado em cima, gráfico ou indicadores no meio, texto descritivo ("Sobre") por último ou recolhido.
4. **Privacidade:** botão de olho para esconder valores. É padrão nos apps brasileiros de banco e corretora, útil para abrir o app em público. Só apresentação: não mexe em dado. *Fonte: conhecimento de uso, não reconferido hoje.*
5. **Navegação rasa:** de 4 a 5 destinos no rodapé e no máximo 4 abas internas visíveis sem rolar. Aba escondida fora da tela é aba que o usuário não descobre.
6. **Gráfico de rosca com até 6–7 fatias.** Acima disso, só a legenda lista tudo. Cada cor precisa de contraste de pelo menos 3:1 com o fundo (WCAG 1.4.11).

**Normas usadas como régua** (consulta de 26/12/2026):
- WCAG 2.2: contraste de texto 4,5:1 (texto grande 3:1, 1.4.3) e de elemento gráfico 3:1 (1.4.11). Alvo de toque mínimo de 24×24 px no nível AA (2.5.8) e 44×44 px no AAA (2.5.5). Fonte: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Apple: controles com pelo menos 44×44 pt. Fonte: https://developer.apple.com/design/tips
- Material (Google): 48×48 dp. *Conhecimento, não reconferido hoje.*

## Nossos ativos x pares
### 26/12/2026: estado do app medido (Edge headless, viewport 360×780, escala 2, servidor local só leitura, commit 601e1ba)
**Contraste (WCAG) dos tokens do tema claro, sobre card branco:**

| Token | Uso | Contraste | Situação |
|---|---|---|---|
| `--ok` #0e9f6e | alta | 3,39 | falha AA para texto pequeno |
| `--warn` #c27c0e | atenção | 3,40 | falha AA para texto pequeno |
| `--mut2` #858e9c | texto secundário | 3,31 | 3,06 sobre `--card2` e 2,90 sobre o fundo |
| `--gold` #a07c48 | títulos h3 e rótulos | 3,84 | 3,55 sobre `--card2` |
| "Sem classificação" #cbd2dc | fatia neutra | 1,52 | quase invisível |
| `--tx` | texto principal | 16,3 | ok |
| `--mut` | texto secundário | 5,98 | ok |
| `--bad` | baixa | 4,53 | no limite |
| `--info` | informação | 4,98 | ok |

- O tema escuro passa em tudo (`--mut2` 4,82, `--ok` 8,63). Os cartões escuros (hero) também passam (`--hero-mut` 6,06).
- **Exceção:** na aba Proventos, o "A receber" do hero usa `--gold` sobre fundo escuro (3,43). O certo é `--hero-gold` (7,62), que o Resumo já usa.
- **Substitutos testados, todos acima de 4,5 sobre branco:** `--ok` #0a7d57 (5,14), `--warn` #a16207 (4,92), `--mut2` #6b7380 (4,78), texto bronze `--gold-d` #85643a (5,41), `--bad` #c62f3f (5,41).

**Medições por tela (360 px de largura):**
- **Textos cortados com reticências:**
  - Hero: "Aplicado R$ 5.86…" e "Resultado −R$ 307…".
  - Cards da aba Posições: "R$ 2.28…" e "39,1% / …".
  - Legenda da Alocação: "dentro da ba…".
  - Proventos: a data-com perde o ano ("17/12/20…").
  - Países do Exterior: "Estados Uni…".
  - Título do topo: "Gestor Previ…".
- **Altura das telas:** Aporte 10.964 px, Alertas 8.353 px, Proventos 6.130 px, Cerrado 4.810 px, Rentabilidade 4.076 px, Exterior 3.860 px.
- **Contador de Alertas = 74** (43 "pedem sua atenção" e 31 informes do Comitê). Proventos = 3.
- **Alvos de toque abaixo de 44 px** (todos passam os 24 px da WCAG AA, nenhum chega aos 44 pt da Apple):
  - `.alert .x` 32×32, 31 por tela
  - "Ler tudo" 53×27, 25 por tela
  - `.btn.sm` 34 px
  - `.ibtn` 34×34
  - menu ⋮ da tabela 32×32
  - chips `.fil` 33 px
  - legenda da Rentabilidade 29 px
  - pílulas de classe 29–34 px
  - caixa "Modo estrito" no Aporte 20×20
- **Fontes menores que 12 px:**
  - 10 px: rótulo do topo, `.st`
  - 10,5 px: rótulos `.dkp`, `.clc-g small`, células do Cerrado (estilo inline)
  - 9–9,5 px: seta de ordenação, `lg-at.sm`
  - 11 px: rodapé de navegação
- **Abas internas da Carteira:** são 6 (Resumo, Posições, Rentabilidade, Patrimônio, Lançamentos, Mais). A 360 px só cabem 2,5: "Rentabil" aparece cortado e as outras 3 ficam fora da tela, sem nenhuma indicação.
- **Selos que se contradizem no Cerrado:** o mesmo card mostra "MANTER" no topo (veredito do valuation), "AGUARDAR" no corpo (selo do motor de aporte) e "MANTER — OBSERVAÇÃO" no Valuation. Os três estão corretos (vêm de fontes diferentes), mas não têm rótulo.
- **Card "Hoje" mostra "R$ 0,00 · 0,00%" quando nenhum ativo tem fechamento anterior.** Isso parece dado e na verdade é falta de dado (`diaRet`). Fere a regra "sem dado, nunca estimado".
- **Código:**
  - `var(--fg)` é usado 8 vezes no styles.css, mas o token não existe. Hoje funciona só por herança.
  - `rgba(var(--fg-rgb), .12)` no `.dn-abre` é sintaxe inválida e a borda some.
  - A legenda das bandas diz "traço branco = meta", mas no tema claro o traço é escuro.
- **Lançar venda:** o botão diz "Adicionar ativo" para compra e para venda (o ternário tem os dois ramos iguais).
- **O que já está bom:**
  - Tokens num lugar só.
  - `prefers-reduced-motion` respeitado.
  - Zoom liberado.
  - Rolagem sem `backdrop-filter` e sem `content-visibility`.
  - Voltar do celular empilhado.
  - Estados "sem dado" e "carregando" escritos em linguagem humana.
  - Tabelas com 1ª coluna fixa.
  - Folhas com `aria-modal`.

**Comparação com os pares** (de uso, não reconferido hoje):
- **Investidor10 e Kinvo:** cards de classe com valor e variação inteiros, abas internas com no máximo 4 visíveis, botão de olho.
- **BTG Trader:** detalhe da posição com os números no topo.
- **Nosso app** está à frente em transparência de fonte ("sem dado", composição oficial, origem do lançamento) e atrás em hierarquia (texto antes do número), disciplina de alertas e densidade de toque.

## Fora da carteira que vale ficar de olho
### 26/12/2026: padrões de outros apps, só como referência; quem decide é o dono
- **Modo privacidade** (olho que mascara R$ em todas as telas, guardado no aparelho).
- **Agrupar alertas recorrentes** num só ("6 ativos acima do preço-teto") e contar só o que é novo desde a última visita.
- **Rosca com "Outros"** quando passa de 7 fatias (a legenda continua completa e a soma continua conferida).
- **Indicador visual do "puxar para atualizar"** (hoje só aparece o toast depois de soltar).
- **Atalho do app** (manifest `shortcuts`) para "Lançar compra/venda" direto da tela inicial do Android.

## Gatilhos e indicadores a monitorar
A cada auditoria, repetir as medições com a mesma ferramenta (viewport 360×780 e 390×844):
- Contraste de `--ok`, `--warn`, `--mut2` e do bronze de texto acima de 4,5:1 nos dois temas.
- Zero textos cortados em valores monetários e datas.
- Alvos de toque de no mínimo 40 px (meta: 44).
- Altura de cada tela. Alerta se Aporte ou Alertas passarem de 5.000 px.
- Contador de Alertas: deveria ficar perto de 0–5 num dia normal.
- Fontes: nenhum texto de dado abaixo de 11 px.
- Abas internas visíveis sem rolar.

**Gatilhos para nova auditoria:** tela nova no `app.js`, troca de token no `styles.css`, versão nova do `sw.js`.

**Método (lição de 26/12/2026):**
- A captura de página inteira do Edge com `captureBeyondViewport` desenha o topo fixo no meio da imagem. Para julgar o topo, usar captura só da área visível.
- A 1ª tentativa de abrir a folha de detalhe pela tabela não abriu a tempo. Esperar cerca de 1,5 s depois do clique.

## Diário (data · o que mudou · fonte)
- 26/12/2026 · Primeiro estudo completo do app:
  - O que foi feito: leitura de index.html, styles.css e app.js; 20 capturas e medições automáticas (Edge headless, 360 px, temas claro e escuro, servidor local só leitura); contraste WCAG calculado de todos os tokens.
  - Achados principais: valores cortados; 74 alertas no contador; verde de alta com 3,39:1; Aporte com 11 mil px; selos sem rótulo no Cerrado; "Hoje R$ 0,00" sem dado; 3 abas escondidas.
  - Saída: parecer em `pareceres/especialistas/design-app_2026-12-26.md` com 24 itens.
  - Fontes: WCAG 2.2 Understanding 2.5.8 (w3.org, consultado em 26/12/2026); Apple developer design tips (consultado em 26/12/2026); medições próprias (commit 601e1ba).

## 26/12/2026 (2): especificação da página da ação (pedido do dono)
- Entregue `pareceres/design_pagina_acao_2026-12-26.md`: 10 abas (Visão geral, Indicadores, Checklist, Proventos, Resultados, Receitas, Comparadores, Lucro×Cotação, Sobre/Comunicados, Conversa do analista), contrato de dados por bloco, padrão único de "sem dado" (5 estados).
- Achados medidos nos dados (carteira_dados.json, 26/12/2026): KLBN4 tem DCF R$ 0,02 e margem −12.978% (artefato do motor, LPA 0,011): a página deve ocultar e explicar, não exibir. Regra proposta: `val.dcfValido`/|margem|>100 só decide mostrar ou não.
- `historico.json` só tem ~61 dias (início 25/09/2026): gráficos de 5A/10A exigem `cotacoes_longas.json` (série semanal) que ainda não existe. Fundamentos anuais também não estão em JSON por ano.
- Erro a evitar: radar de Buffett com pilar faltando engana; trocar por barras.
- Referência visual do Investidor10 é só layout; nenhum texto/número/marca entra no repo.

## 26/12/2026 (3): especificação da página do FII
- Entregue `pareceres/design_pagina_fii_2026-12-26.md`: herda a spec da ação; abas Visão geral, Indicadores, Proventos, Comparadores, Portfólio (tijolo) / Carteira de CRIs (papel), Histórico, Sobre/Comunicados, Checklist (Cerrado 13), Conversa (Gordon em frases).
- Medido em `pagina_acao.js` (316 linhas, ABAS fixas de ação) e `cotacoes_longas.json`: só tem `acoes`, `ibov`, `cdi`, `ipca`; FIIs e IFIX não existem. Dados reais do BTLG11 não lidos: spec define contrato, não preenche.
- Regras do dono: foto de imóvel nunca no repositório (só link para a página do PDF oficial); Maps só com endereço oficial completo, sem endereço = sem botão.

## 26/12/2026 (4): "Vem aí" e Mapa de dividendos (aba Proventos)
- Entregue `pareceres/design_mapa_dividendos_2026-12-26.md` (HTML, CSS `.vi-*`/`.mp-*`, estados vazios, contrato `PC.mapa`).
- Lido em `proventos_carteira.js`: o livro já separa status recebido/a_receber/anunciado e dá `anunciadoLista`. Decisões: verde = recebido, bronze hachurado = anunciado, cinza tracejado = estimativa (forma + cor); estimativa nunca soma ao garantido; só `dataCom` (nunca derivar de data ex); regras (3 de 5 anos, mês fraco <50% da média) ficam no motor, o app só lê.
- 12 colunas não cabem em 390 px com alvo de toque: grade rola na horizontal dentro do card, ticker fixo, abre no mês atual (coluna 32 px, 50 px no modo R$).
- Não testado em aparelho nem com dados reais.

## 02/01/2027: aba Indicadores (ação, banco/seguro, FII tijolo e papel)
- Entregue `pareceres/revisao_metodologia_2027-01/34b_paleta_indicadores.md`. Decisões: chip com símbolo+texto (não bolinha; cor sozinha falha em daltonismo e `--ok`/`--warn` atuais têm 3,4:1); leitura bom/ruim só com régua escrita e com fonte (casa = Cerrado; setor = especialista; história própria); senão "sem referência". Folha: o que é, régua usada, conta com insumos, documento/trimestre/entrega. Selo "de hoje HH:MM" nos indicadores de preço; Comitê fica na Visão geral.
- Achado: 28 ids de `iBtn` no `pagina_acao.js` não existem em `explicacoes.json` (pvpFii, dyFii, ffo, pffo, wault, vacanciaFisica, cotacao...): o "i" do FII diz "explicação ainda não escrita".
- Lacunas de dado: ativo/passivo circulante (liquidez corrente), Basileia/inadimplência/eficiência dos bancos, sinistralidade/índice combinado das seguradoras, vacância financeira/WAULT/LTV/spread dos FIIs (só no relatório gerencial). BBAS3/BBSE3/PSSA3 têm EBIT/EBITDA/dívida nulos no `fundamentos` (correto: não se aplica).
- Coordenado com o Rigel por `maestri ask` (ele propôs bolinha; eu pedi chip). Não testado em aparelho.

## 02/01/2027 (2): Conversa do analista no estilo release (pedido do dono)
- Entregue `pareceres/revisao_metodologia_2027-01/37_paleta_conversa_release.md` + pilotos `37_piloto_BBAS3_release.json` e `37_piloto_HGLG11_release.json`. Formato: chave `release` em `analises/<T>.json` (capa, destaques t/t e a/a, secoes texto+grafico, fatos com pagina); textos usam tokens `{{m:metrica@periodo:tt}}` (valor vem da base, nunca digitado). Implementa o Rigel em arquivo novo `conversa_release.js` + gancho de ~5 linhas em pagina_acao.js.
- Achado: `fundamentos/BBAS3.json` campo `lair` de banco vem da conta CVM 3.07 (lucro das operacoes continuadas = DEPOIS do imposto): 3T26 = +R$ 1.771 mi, enquanto o Basalto le no PDF -R$ 832 mi ANTES do imposto (p.17). Nao rotular `lair` como "antes do imposto" em banco.
- Achado: vacancia fisica HGLG11 2,45% (informe trimestral 30/09) x 2,9% (relatorio nov/26): mostrar as duas com data. Varios `fatos` do BBAS3 sem pagina registrada nos analises (marcados "a conferir").
- Numeros conferidos: lucro controladores BBAS3 3T26 R$ 981,7 mi (-59,1% t/t, -56,1% a/a); aluguel HGLG11 3T26 R$ 162,0 mi (-15,3% t/t, +36,5% a/a).
