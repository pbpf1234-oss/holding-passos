# Especificação de design — Página do FII (Paleta, 26/12/2026)

Pedido do dono: página do FII no mesmo jeito da página da ação. Este documento **herda** `pareceres/design_pagina_acao_2026-12-26.md` (tokens, "i", "sem dado", rodapé "Fonte", gráficos SVG, orçamento de rolagem). Aqui só está o que **muda ou é novo**. Referência visual externa = só layout; nenhum texto, número ou marca de terceiros. Não edito código; o CEO integra. Primeiro FII: **BTLG11**.

## 0. O que existe hoje e o que reaproveitar (lido em `pagina_acao.js`, 316 linhas)

| Peça atual | Reaproveitar como está | Mudar para FII |
|---|---|---|
| `abrir(a, H, abaIni)`, cabeçalho, faixa `.pa-abas`, lazy por aba, hash | sim | `ABAS` próprio do FII (seção 1); o `abrir` escolhe `ABAS_ACAO` ou `ABAS_FII` por `a.classe === 'fiis'` |
| `linhaSVG`, `barrasSVG`, `escala`, `reduzir`, `donutSVG` (do app.js) | sim, sem alteração | barras ganham modo **mensal** (12–36 barras: rótulo só no toque) |
| `serie`, `indiceAcum`, `retornoPeriodo`, rentabilidade com chave de inflação, "R$ 100" | sim | "R$ 100" vira "**R$ 1.000 há X anos**" (seção 6); a série vem de `cotacoes_longas.json → fiis` (hoje **não existe**, ver 9) |
| `.pa-tile`, `iBtn`, `fonteHTML`, `sd()` ("sem dado"), `norm`/`normCot` | sim | tiles de FII (seção 2.1); `explicacoes.json` ganha as chaves de FII (seção 8) |
| `abaCheck` (Cerrado) | sim | Cerrado **13** critérios em vez de 17; sem bloco Buffett |
| `abaProv` | parcial | barras **mensais** + total 1/3/6/12 meses (seção 4); sem payout |
| `abaSobre`, `perfilHTML`, comunicados de `resultados.json` | sim | filtro por **CNPJ do fundo / ticker** no Fundos.NET |
| `abaConversa` | sim | sem "DCF em 5 passos": no FII vira "**Gordon recorrente em frases**" (seção 7.2) |
| `abaRes`, `abaRec`, `abaLxc` (DRE, receitas por segmento, lucro×cotação) | **não usar** | substituídos por Indicadores/Portfólio/Histórico dos imóveis |
| Folha (`sheet`) | sim | folha do imóvel e do CRI (seções 5.3 e 5.5) |

Regra herdada: o app só lê. Sem dado = "sem dado". Nada estimado. Nada de imagem guardada no repositório público.

## 1. Abas (ordem fixa, igual para todos os FIIs)

`Visão geral · Indicadores · Proventos · Comparadores · Portfólio · Histórico dos imóveis · Sobre/Comunicados · Checklist · Conversa do analista`

- Para **FII de Papel** a aba **Portfólio** vira **Carteira de CRIs** e a **Histórico dos imóveis** vira **Histórico da carteira** (movimentos de compra/venda de CRI), mesma posição na faixa (seção 5.4).
- Aba sem dado continua na faixa e abre um cartão único "sem dado ainda"; nunca some (a ordem é igual nos 19 fundos).
- O dono pediu Checklist **depois** de Sobre/Comunicados, antes da Conversa. Diferente da ação (Checklist na 3ª); mantida como pedido.

## 2. Visão geral

### 2.1 Tiles (grade 2×3 + faixa de 2)
| Tile | Linha pequena | Campo |
|---|---|---|
| **Cotação** | "preço-base do Comitê (data)" | `a.preco` |
| **DY 12m** | "recorrente x% · pago y%" (os dois `dyRec`/`dyPago`) | `a.val.dyRec`, `a.val.dyPago` |
| **P/VP** | "VP por cota R$ x (mês/ano do relatório)" | `a.val.pvp`, `a.vp` |
| **Liquidez diária** | "R$ x mi/dia (média 3 meses)" | `a.val.liquidezMi` |
| **Cotistas** | "variação em 12m: +x%" | `fundamentos/<FII>.json → cotistas {n, data}` |
| **Vacância** (tijolo) / **Spread** (papel) | "física / financeira" | `a.val.vacancia` / `a.val.cri.spread` |

Faixa extra: **Patrimônio líquido** e **cotas emitidas** (`fundamentos → pl`, `cotas`), com data do informe mensal. P/VP > 1,00 em FII de Papel ganha selo `trava: sem aporte` (`--warn`), vindo de `a.val.trava`, nunca calculado no app.

### 2.2 Gráfico de cotação
Igual ao da ação (1A/5A/10A, mensal). **Fundo com menos de 5/10 anos**: chip do período desabilitado com "Série começa em MM/AAAA" (regra 2.3 do desenho da ação).

### 2.3 Rentabilidade com chave de inflação
Igual à da ação (1M…10A, CDI e IPCA nas linhas de baixo), com **duas linhas para o fundo**: **preço** e **preço + proventos** (proventos recebidos somados, **não reinvestidos**, só nos meses em que `proventos_eventos.json` cobre o período todo; senão a linha 2 some e o rodapé diz "proventos de MM/AAAA em diante"). Chave "Descontar a inflação" idêntica.

### 2.4 "Número mágico" (cartão próprio)
Pergunta: **quantas cotas rendem, num mês, o bastante para comprar mais 1 cota?**
- Frase de apresentação: "Com **N cotas**, o rendimento de um mês paga **1 cota nova**."
- Valor: `N = preço da cota ÷ rendimento por cota do mês` (o app **não calcula**: `fundamentos/<FII>.json → numeroMagico {n, base, rendimentoCota, preco, mes, fonte}`; a regra de arredondamento é **para cima** e vem escrita no campo `base`).
- Visual: barra de progresso "Você tem **X** de **N** cotas (Y%)" usando `a.qtd` (só leitura) e "Faltam **Z** cotas". Abaixo, mini-texto: "Usei o rendimento de **MM/AAAA** (R$ x por cota) e o preço de **DD/MM** (R$ y)".
- Variação: segunda linha com a **média dos últimos 12 meses** como alternativa ("com a média: M cotas"). Ambas vêm do JSON.
- "i": explica que muda todo mês, não é promessa de rendimento futuro, e que **não considera imposto** (rendimento de FII é isento para pessoa física nas condições da lei; texto aprovado pelo Fisco antes de entrar).
- Sem rendimento do mês confirmado → cartão "sem dado: aguardando o rendimento de MM/AAAA".

### 2.5 Selo do Comitê
Idêntico ao da ação: Nível/Veredito, `consenso.tetoExposicaoPct`, risco, racional recolhido. Para FII de Papel mostra ainda a **trava** em linguagem humana: "Papel só recebe aporte com P/VP até 1,00; hoje 1,017" (texto de `a.val.trava`).

## 3. Indicadores

### 3.1 VP por cota × preço ao longo do tempo (gráfico principal)
Duas linhas mensais: **VP por cota** (`--gold`, degraus: valor só muda quando sai relatório) e **cotação** (`--em`). Entre as duas, **faixa de ágio/desconto** (área `fill` ≈ `--ok` quando preço < VP, `--bad` quando >, opacidade .10). Legenda: "Abaixo do valor patrimonial = desconto". Toque mostra mês, VP, preço e **P/VP do mês** (vindo pronto da série: `fundamentos → serieVP[] {mes, vp, pvp}`; o app não divide). Período 1A/3A/5A/máx.
Segundo gráfico pequeno: **P/VP ao longo do tempo** com linha de referência em 1,00 (e 0,90/1,10 em tracejado leve).

### 3.2 Indicadores (grade agrupada com "i", como a da ação)
- **Valor e preço:** P/VP, VP/cota, DY 12m recorrente e pago, P/FFO, rendimento mensal (R$/cota).
- **Cobertura e resultado:** FFO recorrente por cota, **cobertura do rendimento** (recorrente ÷ distribuído), resultado acumulado não distribuído (reserva), rendimento por cota vs. FFO.
- **Tijolo:** vacância física e financeira, **WAULT/WALT**, inadimplência, nº de imóveis, nº de inquilinos, **maior inquilino (% da receita)**, ABL total, receita por m².
- **Papel:** indexador (IPCA×CDI×prefixado, `fii_indexadores.json`), **spread médio sobre a curva**, LTV médio, duration, % de CRIs com garantia real, **inadimplência/ativos em risco**, maior devedor (% do PL), concentração top 5.
- **Estrutura:** taxa de administração e de gestão (%a.a. do PL/valor de mercado, do regulamento), gestora, administradora, nº de cotistas, cotas emitidas, PL, alavancagem (passivo ÷ ativo).
Indicador que não se aplica (vacância em papel, spread em tijolo) **fica fora** com nota única; nunca "0".

### 3.3 Dados do fundo (cartão cadastro)
CNPJ, ticker, **segmento/classificação** (ANBIMA/B3), **tipo de gestão** (ativa/passiva), **público-alvo**, prazo (indeterminado), início (data de constituição/IPO), **taxa de administração e performance**, auditor, administrador, gestor, número de cotistas, site de RI do gestor. Cada linha com `fonte` (regulamento, informe mensal) e data; sem fonte = linha ausente.

## 4. Proventos

- **Barras mensais** (últimos 12/24/36 meses, chip) e **anuais** (até 10 anos), alternadas por `.seg` "Mensal / Anual". Empilhar **rendimento** (`--bar`) e **amortização/outros** (`--bar2`, só quando existir; amortização **não** entra em DY). Linha de **média móvel de 12 meses** opcional (chip). Toque mostra mês, valor por cota, data-com e pagamento.
- **Total por período (1/3/6/12 meses):** 4 tiles `R$ x por cota` + `x% sobre o preço de hoje`; soma vinda do JSON (`proventos_eventos.json` agregado por `proventos_carteira.js`); sem mês completo → tile "sem dado".
- **Tabela:** Tipo · Data-com · Pagamento · Valor/cota · "Você recebeu" (só onde o livro de proventos fecha, selo `B3 ✓`). 12 linhas e "ver mais".
- **Cartões:** "Último rendimento", "Próximo anunciado" (ou "sem anúncio"), **DY mês/ano**, **sequência de meses sem queda** (vinda pronta).
- **Cobertura:** barras **rendimento distribuído × FFO recorrente** por mês (quando o relatório gerencial traz) com linha em 100%; abaixo de 100% ganha selo `distribuiu mais que o recorrente` (`--warn`), sem julgar (o julgamento está na Conversa).
Fonte: comunicados de rendimento (Fundos.NET) e extrato B3, com data.

## 5. Portfólio (tijolo) · Carteira de CRIs (papel)

### 5.1 Tijolo — rosca por estado
- `donutSVG` com até 6 fatias por **UF** (+ "Outros"), centro = "**N imóveis · x mil m²**" (ABL). Alternância `.seg`: **Por estado / Por segmento / Por inquilino (top)**. Peso = **% da ABL** (padrão) ou **% da receita** (chip), conforme o relatório; a base é escrita no rodapé ("% da ABL, relatório de nov/2026").
- Legenda abaixo com cor, UF, %, nº de imóveis; toque numa UF filtra a lista (5.2).

### 5.2 Lista de imóveis
Linha de 56 px: nome do imóvel (como no relatório) · cidade/UF · ABL (m²) · **% da receita** · chip de **situação** (`Locado / Parcialmente vago / Vago / Em obra / Vendido`). Ordenação: % da receita (padrão) ou ABL. Máx. 10 linhas + "ver mais". Imóvel vendido **não** aparece aqui (vai ao Histórico, aba 6).

### 5.3 Folha do imóvel (toque na linha, `sheet`)
1. Título: nome e tipo (galpão logístico, laje corporativa…).
2. **Dados:** endereço oficial **como consta no relatório/RGI** (texto), cidade/UF, **área bruta locável (ABL) do fundo e do imóvel inteiro**, participação do fundo (%), data de aquisição, **situação**.
3. **Locatários:** lista com nome, **% da área** e **% da receita**, **vencimento do contrato** (mês/ano), tipo (típico/atípico), indexador de reajuste. Sem dado de um campo = "sem dado" individual.
4. Botão **"Abrir no Google Maps"**: link **construído só do endereço oficial** (`https://www.google.com/maps/search/?api=1&query=<endereço codificado>`). Regras: (a) se não houver endereço oficial completo (logradouro + cidade + UF) o botão **não aparece**; nunca usar coordenada estimada nem nome comercial como busca; (b) `rel="noopener noreferrer" target="_blank"`; (c) o link sai pronto no JSON (`mapsUrl`), o app só abre; (d) **nenhuma imagem de mapa, nenhum embed, nenhuma coordenada guardada** no repositório.
5. Botão **"Ver fotos no relatório"**: abre a **página do PDF oficial** (`relatorio.url` do Fundos.NET/RI) **com âncora de página** (`#page=N`) quando o JSON traz `relatorio.pagina`; sem página, abre o PDF e o rodapé do botão diz "veja nas primeiras páginas". **Nenhuma foto é salva no repositório** (é público, decisão do dono). Se o link do documento não existir → o botão não aparece.
6. Rodapé "Fonte": relatório gerencial (mês/ano, data de entrega) e RGI/ficha quando houver.

### 5.4 Papel — Carteira de CRIs (no lugar de imóveis)
- **Rosca** com padrão alternável: **Por indexador** (IPCA / CDI / Prefixado / IGP-M, de `fii_indexadores.json`), **Por segmento do devedor**, **Por garantia** (alienação fiduciária, cessão, fiança, sem garantia) e **Por devedor (top 5)**. Centro: "**N CRIs · x% do PL**".
- **Lista de CRIs:** linha de 56 px: **devedor / emissor**, **código do CRI** (ISIN ou código CETIP), **indexador + taxa** (ex.: "IPCA + 8,4%"; "CDI + 2,1%"; "110% do CDI"), **vencimento**, **% do PL**; chip de **risco** (`em dia / atenção / inadimplente`) conforme o relatório.
- **Folha do CRI (toque):** devedor, setor, **taxa de aquisição × taxa de emissão**, **duration**, **LTV**, **garantias** (descrição curta), **rating** (agência/nota, quando o relatório trouxer), **fluxo de pagamento** (mensal/bullet), **ações do gestor** em caso de atraso, **% do PL**, data de aquisição. Link para a **página do PDF oficial** do relatório (mesma regra 5.3-5); **sem imagem**.
- **Cartões:** "Concentração top 5 (% do PL)", "LTV médio", "Spread médio sobre a curva", "% do PL em CRI de **carteira pulverizada** × **corporativo**", "Caixa e cotas de outros fundos".
- Aviso permanente da casa (texto simples): "FII de Papel só recebe aporte com P/VP até 1,00 (regra do Comitê)". Vem de `a.val.trava`.

## 6. Comparadores

- **Linha contra CDI, IPCA, IFIX e IBOV** (base 100, 1A/3A/5A/máx., legenda tocável como na ação). **IFIX é série nova** (B3); sem ela a linha IFIX fica "sem dado" e as outras três seguem.
- **Tabela de retorno final** de cada linha no período, e frase "o fundo ganhou/perdeu do CDI por x pontos" (preço) e a mesma com **proventos** quando a linha 2 existe.
- **"R$ 1.000 há X anos"**: três linhas (1A, 3A, 5A, 10A conforme o fundo existir) "R$ 1.000 viraram **R$ x** (só cota) · **R$ y** (cota + rendimentos recebidos, não reinvestidos) · CDI **R$ z** · IPCA **R$ w**" + barras horizontais proporcionais. Cálculo: só aritmética sobre séries oficiais gravadas; linha sem série completa = some, rodapé explica.
- **Pares do mesmo subtipo no nosso cadastro:** tabela P/VP, DY, vacância/spread, cobertura, Nota Cerrado FII, **só dos 19 fundos da Carteira Ideal** (nada de terceiros). A linha do próprio fundo destacada.
Fonte: B3 (cotação, IFIX, IBOV), BCB SGS 12 (CDI) e 433 (IPCA), Fundos.NET (rendimentos).

## 7. Conversa do analista e Checklist

### 7.1 Checklist — Cerrado FII (13)
Mesmo componente: barra segmentada de 13, ✓/✗/◌, "i" de cada critério, "X de Y avaliados · Z sem dado", nota oficial do Comitê ao lado. Critérios (de `a.val.criterios[]`): > 5 anos; PL > R$ 1 bi; liquidez > R$ 1 mi/dia; gestora de 1ª linha; vacância < 10%; > 5 imóveis; inquilino ≤ 25% da receita; atípicos/WALT > 5 a; imóveis AAA/A; recorrente cobre 100% (auto); taxa adm ≤ 1%; sem alavancagem/CRIs ok; P/VP ≤ 1,00 (auto). Critérios de tijolo que não se aplicam ao papel aparecem como `não se aplica` (nunca ✗). Sem bloco Buffett.

### 7.2 Conversa do analista (no fim)
Mesmo formato da ação (balões curtos, especialista da área, data, fontes inline, "não consegui confirmar" sempre presente) com a ordem: 1) recomendação convicta + gatilho (FII de papel: gatilho do **ciclo de juros** e P/VP ≤ 1,00; tijolo: preço × VP e vacância); 2) **o que o fundo tem** em 2–3 frases (imóveis/inquilinos ou devedores/indexador); 3) **3 números** com fonte; 4) o que preocupa / anima (tijolo: vencimentos, vacância, concentração; papel: inadimplência, spread, LTV); 5) **o que isso significa para a sua carteira** (% atual, teto do Comitê, lado Tijolo/Papel do bloco 70/30→60/40); 6) não confirmado.
Cartão **"Gordon recorrente em frases"** (no lugar do DCF): 1) "O fundo distribui R$ x por cota por mês (R$ y em 12 meses), **recorrente** (sem venda de imóvel)." 2) "Esperamos crescimento de g% ao ano (inflação dos contratos, **sem** crescimento por compra)." 3) "Exigimos retorno de k% ao ano (custo do dinheiro)." 4) "Valor pela conta = R$ y ÷ (k − g) = R$ ___ por cota." 5) "Com margem de segurança de 20% (piso dos FIIs), o **preço máximo** é R$ ___; hoje a cota custa R$ ___ e vale R$ ___ em patrimônio (VP)." Números de `a.val.dcf`, `precoMaxCompra`, premissas Ke/g. Se `k ≤ g` ou o valor perde o sentido, **não exibe a conta e explica** (mesma regra do DCF da ação).
"Números completos" recolhido: todos os campos de `a.val` com fonte/data.
Rodapé obrigatório: "Análise do Comitê, não ordem de compra ou venda; quem decide é você."

## 8. Histórico dos imóveis (e da carteira de CRIs)

Linha do tempo **vertical** (mais recente no topo), uma linha por evento, agrupada por ano (cabeçalho de ano sticky):
- Ícone + **tipo** (`Compra`, `Venda`, `Nova locação`, `Renovação`, `Rescisão/saída`, `Revisional`, `Obra concluída`), imóvel, mês/ano, **valor** (preço da transação ou aluguel, quando o fato relevante traz), **efeito** em uma frase ("+x mil m² de ABL", "vacância passou de x% para y%").
- Filtros em chips: **Tudo · Compras e vendas · Locações · Obras**. Máx. 10 eventos e "ver mais". Toque abre folha com o **texto literal do fato relevante/comunicado** (trecho, até 400 caracteres) e **link para o documento no Fundos.NET** (`fonte.url`, data de entrega).
- Cada evento exige fonte (fato relevante, relatório gerencial, ata). Evento sem fonte **não entra**.
- **Papel — Histórico da carteira:** aquisições e liquidações de CRI, eventos de pagamento antecipado, inadimplência/repactuação, com devedor, valor e fonte.
- Vazio = cartão "sem dado: não encontramos eventos com fonte desde MM/AAAA" (nunca "nenhuma mudança").

## 9. Sobre / Comunicados

- **Sobre** (de `perfis.json`: `oQueFaz`, `comoGanha`, `setor`, `curiosidade`) + dados da gestora e da administradora; fontes com link e data.
- **Comunicados:** `resultados.json → itens` filtrados por ticker/CNPJ (relatório gerencial, informe mensal, fato relevante, rendimentos, assembleia). Ícone do tipo, título, data, botão "Abrir documento" (Fundos.NET). Selo `novo` 3 dias. Linha abre a primeira leitura literal + "Análise do documento" (`analisesResultados`).
- **Resumo do último relatório gerencial** (cartão): mês, 3–4 números lidos do documento e o link.

## 10. Contrato de dados

### 10.1 Arquivos
| Bloco | Arquivo → campo | Fonte oficial | Gerado por |
|---|---|---|---|
| Tiles, selo, checklist, Gordon | `carteira_dados.json → ativos[].preco/.vp/.val` (`dyRec, dyPago, pvp, pffo, cobertura, vacancia, liquidezMi, wault, indexador, cri, criterios, dcf, precoMaxCompra, trava, consenso`) | Fundos.NET, B3 | `valuation.ps1` + mesa 04 |
| Cotação, rentabilidade, R$ 1.000, comparadores | `cotacoes_longas.json → fiis.<T> {d[], c[]}` **(novo)**, `ifix` **(novo)**, `ibov`, `cdi`, `ipca` | B3, BCB SGS 12 e 433 | ampliar `fundamentos.js`/robô de cotações; **hoje só existe `acoes` e `ibov`** |
| VP×preço, cotistas, PL, cotas, número mágico, indicadores, dados do fundo | `fundamentos/<FII>.json` (esquema 10.2) | Informe Mensal e Trimestral (CVM, dados abertos), relatório gerencial (Fundos.NET) | **Rigel** (dados CVM) |
| Proventos | `proventos_eventos.json` + `proventos_carteira.js` | Fundos.NET, extrato B3 | robôs existentes |
| Portfólio, Histórico, CRIs | `fundamentos/<FII>.json → portfolio`, `historico`, `cris` | relatório gerencial, fatos relevantes, RGI | especialista do segmento (Lastro para Papel) |
| Indexador | `fii_indexadores.json` | relatório gerencial | Lastro |
| Sobre / Comunicados | `perfis.json`, `resultados.json`, `analisesResultados` | RI/CVM | existentes |
| Conversa e Gordon | `analises/<FII>.json` | parecer do especialista | especialista da área + 06 |
| Explicações "i" | `explicacoes.json` (chaves FII abaixo) | texto próprio | Paleta/mesa 04 |

### 10.2 `fundamentos/<FII>.json` (novo esquema; ausente = "sem dado"; `null` = confirmado inexistente; zero só se a fonte disser zero)
```json
{
  "ticker": "BTLG11", "tipo": "fii", "subtipo": "tijolo|papel|hibrido|fiinfra|fiagro",
  "cnpj": "", "geradoEm": "2026-12-26", "moeda": "BRL", "fonte": "Informe Mensal (CVM) + relatório gerencial (Fundos.NET)",
  "cadastro": { "segmento": "", "gestao": "ativa", "publico": "", "inicio": "AAAA-MM-DD",
                "gestor": "", "administrador": "", "auditor": "",
                "taxaAdm": {"pct": 0, "base": "PL|valor de mercado", "fonte": ""}, "taxaPerformance": {"texto": "", "fonte": ""} },
  "mensal": [ { "mes": "2026-11", "vp": 0, "pl": 0, "cotas": 0, "cotistas": 0,
                "rendimentoCota": 0, "amortizacaoCota": 0, "ffoRecorrenteCota": 0, "resultadoCota": 0,
                "vacanciaFisica": 0, "vacanciaFinanceira": 0, "inadimplencia": 0, "wault": 0,
                "ltv": 0, "alavancagem": 0, "fonte": "informe/relatório id", "data": "2026-12-10" } ],
  "serieVP": [ {"mes": "2026-11", "vp": 0, "pvp": 0} ],
  "numeroMagico": { "n": 0, "base": "preço ÷ rendimento do mês, arredondado para cima", "rendimentoCota": 0, "preco": 0, "mes": "2026-11", "media12": 0, "fonte": "" },
  "portfolio": { "base": "% da ABL", "data": "2026-11-30", "relatorio": {"url": "", "pagina": 0, "documento": ""},
    "imoveis": [ { "id": "", "nome": "", "tipo": "", "cidade": "", "uf": "", "enderecoOficial": "", "mapsUrl": "",
                   "ablFundoM2": 0, "ablImovelM2": 0, "participacaoPct": 0, "pctReceita": 0, "pctAbl": 0,
                   "situacao": "Locado", "aquisicao": "AAAA-MM", 
                   "locatarios": [ {"nome": "", "pctArea": 0, "pctReceita": 0, "vencimento": "AAAA-MM", "tipo": "tipico|atipico", "indice": ""} ],
                   "fotosRelatorio": {"url": "", "pagina": 0} } ] },
  "cris": [ { "codigo": "", "devedor": "", "setor": "", "indexador": "IPCA", "taxa": "IPCA + 8,4%", "taxaPct": 0, "vencimento": "AAAA-MM",
              "pctPL": 0, "ltv": 0, "duration": 0, "garantias": "", "rating": "", "risco": "em dia|atencao|inadimplente",
              "fluxo": "", "aquisicao": "AAAA-MM", "pagina": 0 } ],
  "historico": [ { "data": "AAAA-MM", "tipo": "compra|venda|locacao|renovacao|rescisao|obra|cri_compra|cri_liquidacao|repactuacao",
                   "imovel": "", "valor": 0, "efeito": "", "trecho": "", "fonte": {"documento": "", "url": "", "entregue": "AAAA-MM-DD"} } ],
  "naoConfirmado": []
}
```
Observações de conformidade: `enderecoOficial` e `mapsUrl` só se o relatório/RGI trouxer endereço completo; **nenhum campo guarda foto, imagem, base64 ou coordenada**; `fotosRelatorio.url` é link, não arquivo.

### 10.3 `analises/<FII>.json` (mesma forma de `analises/KLBN4.json`)
`ticker`, `data`, `autor` (especialista), `recomendacao` (`COMPRAR|AGUARDAR`), `gatilho`, `conversa[]` (`{quem, texto, fonte}`), `gordonFrases[]` (substitui `dcfSimples`), `composicao` (papel: `{IPCA, CDI, prefixado}` com fonte e data), `cicloJuros` (papel: "o que mudaria a tese"), `riscos[]`, `fontes[]`, `naoConfirmado[]`.

### 10.4 Chaves novas em `explicacoes.json` (FII)
`pvpFii`, `vpCota`, `dyFii`, `ffo`, `pffo`, `coberturaRendimento`, `vacanciaFisica`, `vacanciaFinanceira`, `wault`, `abl`, `inadimplenciaFii`, `ltv`, `spreadCri`, `duration`, `indexadorCri`, `concentracaoTop5`, `taxaAdm`, `amortizacao`, `numeroMagico`, `gordonRecorrente`, `ifix`, `cotistas`, `liquidezDiaria` + 13 critérios do Cerrado FII. Texto simples (2 frases + "como ler"); o do rendimento isento passa pelo **Fisco** antes de entrar.

## 11. Como mostrar "sem dado" no FII
Mesmos 5 estados da ação (célula `—`, tile, gráfico tracejado com "o que falta", parcial, fora da escala). Exemplos FII: sem relatório gerencial do mês = "sem dado: aguardando relatório de MM/AAAA" (o gráfico mostra até o último mês confirmado); imóvel sem locatário listado = "locatários: sem dado neste relatório"; CRI sem rating = linha ausente; **IFIX sem série = linha omitida** com nota no rodapé. Nunca interpolar mês faltante nem repetir o último valor como se fosse do mês seguinte.

## 12. Orçamento de rolagem
Igual ao da ação: aba monta ao abrir; ≤ 600 nós por aba; `contain: layout paint`; sem `content-visibility`/`backdrop-filter`; lista de imóveis/CRIs com **máx. 10 linhas + "ver mais"** (fundos com 40 CRIs não montam 40 linhas); folha monta ao tocar. Mapa e relatório **abrem fora do app** (nenhum iframe).

## 13. Aceitação
1. 360/390/412 px sem valor cortado e sem rolagem horizontal da página; tema claro e escuro (tokens do `styles.css`).
2. BTLG11 (referência): 13 critérios do Cerrado, número mágico com base escrita, rosca por UF com soma = 100% da base declarada, folha de imóvel com Maps só do endereço oficial e "Ver fotos no relatório" abrindo o PDF na página.
3. KNCR11 (papel com P/VP 1,017): selo de trava, carteira de CRIs com devedor, indexador, taxa e % do PL; Gordon em frases sem exibir valor insensato.
4. Nenhum arquivo de imagem novo no repositório; nenhum texto de terceiros.
5. Todo bloco sem fonte oficial cai em "sem dado" padrão.

## 14. O que NÃO confirmei (fica explícito)
- **Dados reais do BTLG11** (imóveis, locatários, endereços, números mágicos): não li o relatório gerencial/Informe nesta tarefa; a especificação define o contrato, não preenche números. Quem preenche é o Rigel/especialista, com fonte e data.
- **Série de preços dos FIIs e do IFIX**: `cotacoes_longas.json` hoje só traz `acoes`, `ibov`, `cdi`, `ipca` (conferido em 26/12/2026). Fonte do IFIX e dos fechamentos de FII = decisão do CEO.
- **Tratamento tributário do rendimento** no texto do "i" do número mágico: depende do Fisco/Leão.
- **`#page=N` em PDF do Fundos.NET** (abre na página em todos os navegadores móveis?): não testado; se falhar, o botão abre o documento sem âncora.
- **Endereço oficial no relatório:** nem todo relatório traz logradouro completo; a regra é "sem endereço completo, sem botão do mapa".
- Cotistas e liquidez: o app lê; a fonte de liquidez média (B3) não foi conferida para os 19 fundos.

## Bloco de resumo (lido pelo CEO)

```json
{
  "especialista": "design-app",
  "data": "2026-12-26",
  "entregavel": "pareceres/design_pagina_fii_2026-12-26.md",
  "recomendacoes": [
    {"ticker": "BTLG11", "recomendacao": "AGUARDAR dados: o desenho esta pronto, a pagina depende de fundamentos/BTLG11.json (portfolio, locatarios, enderecos oficiais) e de fiis/ifix em cotacoes_longas.json", "risco": "dados", "tetoExposicaoPct": 0, "gatilho": "fundamentos/BTLG11.json preenchido com fonte e data", "fontes": ["pagina_acao.js (26/12/2026)", "carteira_dados.json ativos[BTLG11].val", "cotacoes_longas.json (sem FIIs/IFIX)", "pareceres/design_pagina_acao_2026-12-26.md"]}
  ],
  "dependencias": ["fundamentos/<FII>.json novo esquema", "analises/<FII>.json (gordonFrases)", "cotacoes_longas.json -> fiis e ifix", "explicacoes.json chaves FII", "ABAS_FII em pagina_acao.js"],
  "naoConfirmado": ["dados reais do BTLG11", "fonte do IFIX", "texto tributario do 'i' do numero magico", "ancora #page=N no PDF do Fundos.NET", "endereco oficial completo em cada relatorio"]
}
```

## FIM DO PARECER
