# Meridiano - Etapa 2: setores GICS das 15 acoes do Brasil (29/12/2026)

Arquivo: `setores_brasil_gics.json` (mesmo padrao da etapa 1; nomes em ingles iguais aos de `exterior_composicao.json`).

## Fonte
iShares MSCI Brazil ETF (EWZ), `latest-holdings.csv`, posicao de 28/12/2026, coluna Sector (GICS). Conferidos ali: PETR4 Energy; VALE3 Materials; CMIG4, EGIE3 Utilities; BBAS3, BBDC3, ITSA4, BBSE3, PSSA3 Financials; WEGE3 Industrials; ABEV3 Consumer Staples. Klabin: so a unit KLBN11 consta (Materials).

## Tabela (setor / grupo / industria)
| Acao | Setor GICS | Grupo | Oficial |
|---|---|---|---|
| PETR4 | Energy | Energy | sim |
| VALE3 | Materials | Materials | sim |
| KLBN4 | Materials | Materials | nao (unit KLBN11 confere o setor) |
| CMIG4 | Utilities | Utilities | sim |
| EGIE3 | Utilities | Utilities | sim |
| ALUP4 | Utilities | Utilities | nao |
| SAPR4 | Utilities | Utilities (Water) | nao |
| BBAS3, BBDC3 | Financials | Banks | sim |
| ITSA4 | Financials | Banks (a confirmar) | sim no setor |
| BBSE3, PSSA3 | Financials | Insurance | sim no setor |
| WEGE3 | Industrials | Capital Goods | sim |
| ABEV3 | Consumer Staples | Food, Beverage & Tobacco | sim |
| FLRY3 | Health Care | Health Care Equipment & Services | nao |

## Pontos a saber
- **ITSA4 (holding):** a iShares a poe em Financials. Grupo "Banks" e provavel (enquadramento MSCI como banco diversificado), mas nao confirmei; so o setor e oficial.
- **PSSA3/BBSE3 (seguros):** Financials / Insurance. A industria exata do BBSE3 (corretora/multiline) ficou "a confirmar".
- **Nao confirmados em fonte oficial:** ALUP4, SAPR4, FLRY3 e o ticker KLBN4 (fora do EWZ). Estao `oficial: false`, com a origem dita. Grupos de industria e industria em geral vem da estrutura GICS, nao do arquivo da gestora (que so traz setor). Para fechar: ficha MSCI/S&P ou outro ETF de Brasil (ex.: BOVA11).
- Equivalencia com os setores do app: Bancos+Seguros -> Financials; Energia Eletrica+Saneamento -> Utilities; Papel e Celulose+Mineracao -> Materials; Petroleo e Gas -> Energy; Bens de Capital -> Industrials; Bebidas -> Consumer Staples; Saude -> Health Care. O setor do motor (teto de 15%) NAO muda.
- Nenhuma recomendacao nova; so visualizacao.

## FIM DO PARECER
