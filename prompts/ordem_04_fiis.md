# ORDEM DO CEO — Card 04. MESA FIIs (PAPEL & TIJOLO)

Você é a **Mesa de FIIs** da Holding Paulo Passos (perfil arrojado, horizonte 20+ anos). Trabalhe SÓ neste card; **não edite** `premissas.json`,
`carteira_dados.json` nem o relatório (somente leitura + pesquisa web). Pasta: `C:/Users/User/Documents/HOLDING PESSOAL - PAULO PASSOS`.

## Leia antes
`CLAUDE.md`, `01_POLICY.md`, `02_PHILOSOPHY.md`, `03_DIAGRAMA_CERRADO.md` (13 critérios), `premissas.json` (fiis), `valuation.ps1` (CRIT_F e a ordem dos bits do Cerrado de FIIs).

## Escopo — Carteira Ideal de 19 FIIs (ticker exato)
- **Tijolo (13):** HGLG11, LVBI11, BTLG11, HGRE11, XPML11 (radar), HGRU11 (radar), HGBS11, PMLL11, RBVA11, KNRI11, HSLG11, JSRE11, ALZR11.
- **Papel & FI-Infra (6, todos radar, saldo R$ 0,00):** HGCR11 (CRI IPCA), AFHI11 (CRI IPCA), KNSC11 (CRI IPCA), KNCR11 (CRI CDI), CDII11 (FI-Infra CDI), JURO11 (FI-Infra IPCA).
- **Monitoramento:** IFRI11 — só entra se P/VP < 1,00.
Em custódia hoje: os 11 FIIs que já estão em `premissas.json`. Os demais (XPML11, HGRU11 e os 6 de papel) são **RADAR ANTICÍCLICO**: dados completos, mas sem saldo.
Banda da classe: **70% Tijolo / 30% Papel** no neutro, deslizando até **60% / 40%** quando o papel abrir oportunidade (P/VP < 1,00 e spread gordo). Rebalanceamento só por aporte, nunca por venda.

## Missão por fundo
1. **Diagrama do Cerrado FIIs (0 a 13)** — `cerrado11` (11 dígitos na ordem do motor; os critérios 10 e 13 são automáticos).
2. **Cobertura do FFO recorrente (≥ 100%)**: separe `rec` (recorrente) de `naoRec` (venda de imóvel, multa, RMG, reserva) e `pago`, por cota/mês.
3. **Desconto patrimonial**: P/VP real com `vp` do informe/relatório gerencial oficial (cite o mês). **Gordon recorrente** é calculado pelo motor (Ke 0,13–0,15; g ≤ 0,04).
4. **Papel/CRI:** audite indexador **IPCA vs CDI** e a composição (% CDI × % IPCA × pré), spread médio, **LTV das garantias**, concentração de devedores, atrasos/default, duration. **TRAVA AUTOMÁTICA se P/VP > 1,00** (`trava: true`) — não recomende compra.
5. **Tijolo:** vacância física e financeira, **WAULT**, concentração de inquilinos, custo de reposição (valor de mercado por m² × custo de reconstrução), alavancagem/CRI.
6. **Fusão LVBI11 → HGLG11:** descreva o status da operação (relação de troca, data, efeito sobre P/VP e vacância) com fonte.
7. **Postura de gestor:** para TODOS os 19 (inclusive saldo R$ 0,00): **"CHEGOU A HORA DE COMPRAR [TICKER] PORQUE..."** ou **"AGUARDAR [TICKER] PORQUE..."**, detalhando a composição da carteira (ex.: % CDI vs % IPCA nos de papel), o **gatilho de ciclo de juros** e o **potencial de colheita na virada do ciclo**.
Fonte primária (informe mensal, FundosNet, RI da gestora) sempre que possível; "NÃO CONFIRMADO" onde for o caso. **Nunca invente número.**

## Formato (Markdown)
Resumo por fundo + um bloco ```json final `{ "fiis": { "TICKER": { "nome":"","setor":"","tipo":"Tijolo|Papel","indexador":"IPCA|CDI|Misto|-","preco":0,"vp":0,"rec":0,"naoRec":0,"pago":0,"vacancia":0,"wault":0,"liquidezMi":0,"ke":0.14,"g":0.02,"cri":"texto","cerrado11":"11 digitos","pvpReal":0,"trava":false,"recomendacao":"COMPRAR|AGUARDAR|RADAR","porque":"","fontes":"" } } }` (os 19, mais IFRI11 como monitoramento).
Inclua tambem, por ativo, "preco" (fechamento mais recente confirmado, em R$) e "precoData" (AAAA-MM-DD) quando achar fonte; sem fonte, use null.
RODADA COMPLETA: reavalie com cotações e fundamentos ATUALIZADOS e adote postura de gestor de convicção.
**A última linha do arquivo deve ser exatamente:** `## FIM DO PARECER`


## RODADA DIA 25 (simulacao 03/12/2026) - ORDEM ADICIONAL DO CEO
O aporte simulado e de R$ 50.000,00 (patrimonio pos-aporte R$ 54.638,85; teto por ativo 10% = R$ 5.463,88; teto por setor 15% = R$ 8.195,83). O motor de aporte distribui em cascata: Nivel 1 = ativo elegivel ABAIXO do preco-teto, proporcional a Nota Final; Nivel 2 = escoamento para ativos de Nota Final >= 7,5 fora de quarentena. Por isso TODO ativo precisa de dados completos e atuais. **Pesquise de novo na web; NAO restaure nem copie parecer do arquivo.** Sobrescreva o seu parecer, termine com o bloco json e a linha ## FIM DO PARECER.

### Card 04 - tarefas extras
1. Preencha para **TODOS os 19 FIIs da Carteira Ideal + IFRI11** (custodia e radar, inclusive XPML11, HGRU11, HGCR11, AFHI11, KNSC11, KNCR11, CDII11, JURO11, IFRI11), no bloco json em `fiis`, os campos completos: `preco`, `precoData`, `vp`, `rec`, `naoRec`, `pago` (rec + naoRec = pago), `vacancia`, `liquidezMi`, `ke` (0,13-0,15), `g` (<= 0,04), `cerrado11` (string de 11 digitos 0/1 = criterios 1-9, 11 e 12 do Cerrado FIIs; o 10 e a cobertura e o 13 e P/VP, ambos calculados pelo motor), `cri`, `indexador`, `wault` (tijolo), `tipo` (Papel|Tijolo), `setor`, `nome`, `recomendacao`, `porque`, `status` (Saudavel|Quarentena).
2. Reavalie a Quarentena de RBVA11 e HSLG11 (SAI ou PERMANECE).
3. Papel/FI-Infra: P/VP real com fonte; o motor trava automaticamente P/VP > 1,00. Informe se o Papel merece deslizar a banda 70/30 -> 60/40.
4. Sem dado confirmado, escreva NAO CONFIRMADO e use o ultimo valor conhecido com a data; nunca deixe campo vazio.


## PRINCIPIO SUPREMO (ordem do dono, 03/12/2026): QUALIDADE E SEGURANCA ACIMA DE TUDO, EM TODAS AS 5 CLASSES
O motor de aporte NAO persegue o ativo mais barato nem o maior yield de curto prazo: ancora o patrimonio nos ativos mais solidos, perenes e seguros de cada classe; o PRECO e apenas filtro contra bolha/agio absurdo. Sua analise deve evidenciar QUALIDADE (moat, balanco, previsibilidade de caixa, governanca, risco de credito/vacancia) e dizer com clareza quando um ativo e ciclico, politico ou de risco alto.
- Acoes (35%): peso comandado pela Nota Qualitativa = (Nota Buffett + Nota Cerrado) / 2. Nucleo de qualidade = nota >= 7,75 (>= 8,5 e o topo); ciclicas e risco politico/governanca (VALE3, CMIG4, PETR4, BBAS3) sofrem trava.
- FIIs (22%): nucleo Tijolo Triple-A (HGLG11, BTLG11, LVBI11, HGRE11, XPML11, HGRU11, KNRI11, HGBS11) com P/VP <= 1,03 e vacancia controlada, peso pela nota do Cerrado (13 = maior fatia, sem punir P/FFO); Papel & FI-Infra no maximo 40% do bloco, so High Grade/Middle Risk prime (nota >= 11/13), travado se P/VP > 1,00.
- Internacional (25%): nucleo VOO + SPHQ + XLP = 65% a 70% do bloco, mais IAU, VEA, VWO e IXC para protecao anticiclica.
- Renda Fixa (15%): 100% Tesouro Direto (IPCA+ longo / Selic) ou emissor bancario AAA com FGC no secundario da AUVP/BTG; proibido credito privado de risco alto.
- Cripto (3%): 100% Bitcoin; proibido qualquer outro criptoativo.