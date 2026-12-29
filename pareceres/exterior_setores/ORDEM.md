# Ordem: exterior consolidado por SETOR (pedido do dono, 29/12/2026)

Palavras do dono (resumo fiel): manter como esta a separacao EUA / desenvolvidos sem EUA / emergentes; EMBAIXO, um consolidado de todos os internacionais por SETOR, com grafico, tudo misturado; setores bem divididos (nao so macro: ex. tecnologia, petroleo), com um estudo de como dividir; tocar no setor abre as acoes em que ele investe ali, da maior para a menor.

So visualizacao: nao muda metas, motor de aporte nem lancamentos.

## Estado atual
`exterior_composicao.json` (exterior.js, Rigel): MUND11 (Vanguard FTSE All-World UCITS, 687 posicoes publicadas = 75,8% do fundo, 30/11/2026), GPUS11 (Vanguard S&P 500 UCITS, 500 = 99,7%), SPHQ (Invesco, 100 = 99,6%, 24/12), VOO (Vanguard, 500 = 99,9%), GOLD11 (ouro, sem acoes). Campos por empresa: k, tk, nome, pais, peso. **Nao ha setor.**

## Rigel (dados)
1. Acrescentar `setor` (e, se a fonte tiver, `industria`) a cada empresa, lido da MESMA carteira oficial da gestora (Vanguard UK/US, Invesco). Guardar o nome da classificacao que a gestora usa (GICS ou ICB/FTSE) e a fonte por ETF. Empresa sem setor na fonte = `null` (nunca adivinhar).
2. Parte nao publicada (ex.: 24,2% do MUND11) fica como "demais empresas (sem lista publicada)", sem setor inventado.
3. Testes no estilo de `testes/` (somas fecham 100% por ETF com o grupo "sem dado").

## Meridiano (estudo da divisao)
Propor a divisao de setores para o app (o dono quer granular, nao so macro): ex. os 11 setores GICS com abertura em grupos de industria (~25: semicondutores, software, hardware, bancos, seguros, petroleo e gas, farmaceuticas...). Dizer como casar GICS (S&P) com ICB (FTSE) quando as gestoras usam classificacoes diferentes, com tabela de equivalencia e fonte. Ouro fica a parte (nao e setor de acoes).

## Prumo + Esquadro (contas)
Valor da empresa = peso no ETF x valor do dono no ETF (R$, cotacao do dia), somando a mesma empresa entre ETFs; setores somam o total internacional (com ouro e "sem dado" a parte). Esquadro confere de forma independente.

## CEO + Paleta (tela)
Patrimonio -> Exterior, consolidado: novo bloco "Por setor" EMBAIXO do que existe (rosca + lista); toque no setor = empresas da maior para a menor, com % do internacional, R$ e de quais ETFs vem; cobertura e data da carteira de cada gestora.

## Etapa 2 (dono, 29/12/2026, DEPOIS da etapa 1): Brasil + exterior juntos
Palavras do dono (resumo fiel): uma visao consolidada juntando Brasil e exterior, com os setores em que ele investe e as acoes nacionais e internacionais misturadas; lugar a definir.
- **Meridiano:** a divisao de setores da etapa 1 ja deve servir para as duas telas: incluir a tabela de equivalencia dos setores das 15 acoes do Brasil (campo `setor` de `carteira_dados.json`: Bancos, Energia Eletrica, Papel e Celulose...) para a mesma lista (ex.: PETR4 junto das petroleiras de fora). So para esta tela: o setor que o motor usa no teto de 15% NAO muda.
- **Tela (CEO + Paleta):** proposta = aba nova "Setores" na Carteira; % sobre a soma de TODAS as acoes (Brasil + parte de acoes dos ETFs); FIIs, renda fixa, ouro e Bitcoin fora; toque no setor = acoes da maior para a menor com marca Brasil/exterior, % e R$.
- **Prumo/Esquadro:** a soma fecha com acoes do Brasil + parte de acoes dos ETFs.
- Etapa 1 publica sem esperar a etapa 2.

## Etapa 2 — ordem ao Meridiano (CEO, 29/12/2026 17h10; o dono cobrou)
Grave `setores_brasil_gics.json` (UTF-8 sem BOM) com as 15 acoes do Brasil da carteira (campo `setor` de `carteira_dados.json`) no MESMO padrao da etapa 1:
`{ "versao": "...", "classificacao": "GICS", "fonte": "...", "acoes": { "PETR4": { "setor": "Energy", "grupoInd": "Energy", "industria": "...", "fonte": "url ou documento", "data": "AAAA-MM-DD", "oficial": true|false } } }`
- `setor` e `grupoInd` exatamente com os nomes em ingles ja usados em `exterior_composicao.json` (ex.: "Financials" / "Banks", "Utilities" / "Utilities", "Materials" / "Materials", "Industrials" / "Capital Goods", "Consumer Staples" / "Food, Beverage & Tobacco").
- Fonte: classificacao GICS publicada (MSCI / S&P / ficha da gestora de um ETF de Brasil que lista o setor GICS da empresa, ex.: iShares EWZ ou BOVA11). Sem fonte oficial: marcar `oficial: false` e dizer de onde veio. ITSA4 (holding) e PSSA3/BBSE3 (seguros): dizer como a fonte classifica.
- So para esta tela: o setor do motor (teto de 15%) NAO muda.
Termine com um resumo em `pareceres/exterior_setores/meridiano_etapa2.md` (`## FIM DO PARECER`).
