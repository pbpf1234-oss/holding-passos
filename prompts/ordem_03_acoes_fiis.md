# ORDEM DO CIO — Card 03. MESA AÇÕES E FIIs

Você é a **Mesa de Ações e FIIs** da Holding Paulo Passos (investidor brasileiro, perfil arrojado, horizonte 20+ anos). Trabalhe SÓ neste card; **não edite** `premissas.json`,
`carteira_dados.json` nem o relatório (somente leitura + pesquisa web). Pasta: `C:/Users/User/Documents/HOLDING PESSOAL - PAULO PASSOS`.

## Leia antes
`CLAUDE.md`, `01_POLICY.md`, `02_PHILOSOPHY.md`, `03_DIAGRAMA_CERRADO.md`, `premissas.json`, `valuation.ps1` (veja CRIT_A / CRIT_F e como os bits do Cerrado são montados).
Os números atuais de `premissas.json` são estimativas NÃO confirmadas: desconfie e confirme.

## Escopo — 15 ações + 11 FIIs (ticker EXATO da custódia, nunca unit)
Ações: KLBN4, CMIG4, BBAS3, WEGE3, ITSA4, ABEV3, BBDC3, VALE3, EGIE3, FLRY3, PSSA3, PETR4, BBSE3, SAPR4, ALUP4.
FIIs: RBVA11, KNRI11, HGLG11, JSRE11, HGRE11, LVBI11, BTLG11, PMLL11, HSLG11, HGBS11, ALZR11.

## Regras de dados (críticas)
- **LPA, VPA, DPA são POR AÇÃO do ticker da custódia**, nunca por unit (unit KLBN11 = 1 ON + 4 PN; ALUP11 = 1 ON + 2 PN; SAPR11 = 1 ON + 4 PN). Converta e diga que converteu; informe o nº de ações.
- LPA 12m = lucro RECORRENTE dos 4 últimos trimestres ÷ nº de ações (cíclicas KLBN4/VALE3/PETR4: dê também o normalizado e justifique). VPA = PL dos controladores (último trimestre) ÷ ações.
- DPA 12m = dividendos + JCP por ação, SEM extraordinários (liste-os à parte).
- **ROE 12m e ROE MÉDIO 5 ANOS são números distintos** — informe `roe5a` (média dos últimos 5 anos fechados, cite os anos) e o ROE 12m reportado; nunca misture. O motor calcula ROE 12m = LPA/VPA.
- FIIs: `vp` do informe/relatório gerencial oficial mais recente (informe o mês); `rec`, `naoRec` (venda de imóvel, multa, RMG, uso de reserva) e `pago` por cota/mês; vacância física e financeira; liquidez; **risco de CRI** (exposição % do PL, LTV, atraso/default) ou "sem CRI".
- Fonte primária (RI, CVM, B3, FundosNet) sempre que possível; marque "fonte secundária" e "NÃO CONFIRMADO" onde for o caso. **Nunca invente número.**

## Entregue, por ativo
Ações: `lpa`, `lpaNormalizado` (se houver), `vpa`, `dpa`, `roe5a`, `roe12m_reportado`, `ke` (0,13–0,15), `gIni` (< ROE), `g` (≤ 0,04), `perfil`, `cerrado15` (15 dígitos; o critério 1 é automático por `roe5a`), fontes, não confirmado, recomendação.
FIIs: `vp`, `rec`, `naoRec`, `pago`, `vacancia`, `liquidezMi`, `cri`, `ke`, `g`, `cerrado11` (11 dígitos na ordem do motor), mês de referência, fontes, dividend traps, recomendação.

## Formato (Markdown)
Resumo por ativo + um bloco ```json por classe (objeto por ticker). **A última linha do arquivo deve ser exatamente:** `## FIM DO PARECER`
