# Ordem do CEO: histórico de resultados das ações (pedido do dono, 28/12/2026)

Regra nova, gravada em `especialistas/README.md` ("Histórico de resultados sempre lido"). Nas palavras do dono:

> "pode fazer uma regra também de ler os últimos resultados de todas as ações [...] podia ler os 3 últimos trimestres aí de cada ação [...] A seguradora tem que ler lá o negócio que ela solta todo mês [...] se tiver alguma outra empresa que solta também, fora os documentos que ela soltar, né, tudo e tal, no RI."

## O que fazer, para cada ação que você cobre (`especialistas/org.json` → `cobertura`)
1. Leia o seu papel, a sua memória (`conhecimento/<id>.md`) e `analises/<TICKER>.json → pdfsLidos`. **O que já está em pdfsLidos não se relê**: use o que a memória guardou.
2. Leia **inteiros**, no RI oficial da empresa, os resultados do **1T26, 2T26 e 3T26** que faltam: release, e o ITR quando o release não basta. Use `python -I pdf_oficial.py <TICKER> <url https> <TICKER>_<1T26>` e leia cada parte com Read, sem o parâmetro pages. O RAD da CVM pode pedir verificação de robô: **não contorne**, use o PDF do RI.
3. Leia também os **relatórios periódicos oficiais** que faltam:
   - BB Seguridade: informativo mensal. Porto: reporte setorial mensal (Susep). Nos dois, os 3 últimos meses e o mesmo mês do ano anterior.
   - Vale e Petrobras: relatório de produção e vendas dos 3 trimestres.
   - Qualquer outro relatório periódico que a empresa publicar no RI.
4. Feche cada ação com `pareceres/especialistas/resultados_hist/<TICKER>_evolucao.md`, em linguagem simples:
   - receita, lucro (dos controladores), margem, dívida, caixa e dividendo, trimestre a trimestre e contra o mesmo trimestre de 2025;
   - **o que a empresa prometeu contra o que entregou**;
   - **furos em destaque**, com a página do PDF;
   - conclusão: a empresa está bem de verdade ou não, e por quê;
   - nas primeiras linhas, um resumo de 3 a 5 linhas para o celular.
5. Grave em `analises/<TICKER>.json` o campo `evolucaoTrimestres` = `{ "data": "2026-12-28", "autor": "<codinome>", "resumo": "<3 a 5 linhas>", "texto": "<até 4.000 caracteres>", "furos": ["<furo com página>"], "fontes": [{ "titulo", "url", "data" }] }` e acrescente em `pdfsLidos` cada PDF lido. Atualize `conhecimento/<id>.md` com o aprendizado (fonte e data).

## Proibido
- Mexer em `premissas.json`, `carteira_dados.json`, `resultados.json`, `proventos_*.json` e no app.
- Mudar `lpa`, `vpa`, `dpa`, nota, teto, consenso ou plano. Se algo mudaria, escreva o que e por quê, marcado "LEVAR AO COMITÊ".
- `git commit` ou `push`.
- Estimar número: sem fonte, escreva "não encontrado (procurado em ...)".
- Instalar programa.

Ao fechar cada ação, avise: `maestri ask "01. CEO — ORQUESTRADOR & CONSOLIDADOR" "<Codinome>: <TICKER> pronto, trimestres lidos, maior furo"`.
