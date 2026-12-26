# Conferência independente dos códigos de IR usados pelo app

**Data:** 26/12/2026  
**Escopo:** leitura de `imposto_renda.js` e `proventos_cadastro.json`; nenhuma alteração nesses arquivos. Este parecer registra códigos do exercício 2026 (ano-calendário 2025), não antecipa códigos do IRPF 2027.

## 1. Levantamento oficial prévio

Antes de abrir o código, consultei a página de download do PGD IRPF 2026 (ano-calendário 2025), o P&R IRPF 2026 v1.00, publicado em 23/04/2026 e atualizado na página em 27/04/2026, e as páginas do Manual Meu Imposto de Renda mantidas pela Receita. A página oficial lista o programa IRPF 2026; o instalador/arquivo do programa não pôde ser inspecionado nesta sessão. Portanto, não atribuo ao conteúdo interno do XML ou do PDF do PGD confirmações que não pude verificar diretamente. [Download PGD DIRPF](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/download/pgd/dirpf/) · [P&R IRPF 2026 v1.00](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf/view) · [Manual MIR — Patrimônio e eventos](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/preenchimento/manual-mir/patrimonio/eventos-do-patrimonio).

| Item | Resultado da conferência oficial | Fonte, localização e data |
|---|---|---|
| Ações brasileiras | **Não confirmado nesta consulta**: a fonte oficial consultada não expôs o código de Bens e Direitos. | PGD 2026 listado pela Receita, mas arquivo interno não inspecionado; consulta 26/12/2026. |
| FII | **Não confirmado nesta consulta**: não consegui validar diretamente o código na lista do programa. | PGD 2026; consulta 26/12/2026. A isenção legal dos rendimentos de FII/Fiagro não determina por si só o código da ficha. |
| FI-Infra (Lei 12.431) | **Não confirmado** o código de Bens e Direitos e o código/ficha do rendimento recebido. Não inferir 07/10 ou 99 sem a lista/ajuda oficial aplicável ao produto e seu enquadramento. | Lei 12.431/2011, art. 3º, §1º, trata alíquota dos fundos qualificados, não fornece código da declaração: [texto legal](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7145&cod_modulo=420&nomeTitulo=codigo&numeroAto=00012431&orgao=NI&seqAto=000&tipo=LEI&valorAno=2011). Consultada em 26/12/2026. |
| Fiagro | **Não confirmado** código próprio de Bens e Direitos ou de rendimentos nesta consulta. A isenção legal para rendimentos distribuídos depende das condições legais e não confirma código da ficha. | Lei 11.033/2004, art. 3º, III, na redação da Lei 14.130/2021: [texto legal](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7145&cod_modulo=420&nomeTitulo=codigo&numeroAto=00011033&orgao=NI&seqAto=000&tipo=LEI&valorAno=2004). Consulta 26/12/2026. |
| ETF de renda variável negociado na B3 | **Não confirmado** o código de Bens e Direitos. A Receita classifica ETF de ações negociado em bolsa como renda variável; isso não resolve o código patrimonial nem valida uma eventual hipótese 07/06. | [Receita — Renda Variável](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel), atualizado em 04/06/2024; consultado 26/12/2026. |
| ETF no exterior (SPHQ/VOO) | **04/99 confirmado pelo Manual MIR atual** para “entidades no exterior não controladas”, enquadradas em aplicações e investimentos — outras aplicações e investimentos. Para ETF/fundo, a natureza concreta deve ser declarada no respectivo grupo/código; o Manual lista fundos de investimento no exterior como aplicação financeira. | [Manual MIR — Situações Específicas](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/preenchimento/manual-mir/situacoes-especificas), trecho “entidades no exterior que não sejam consideradas entidades controladas”; P&R IRPF 2026, pergunta 474, p. 222, define cotas de fundos como aplicações financeiras no exterior. Consultados 26/12/2026. A alternativa 07/99 não foi confirmada. |
| Tesouro Direto | **Não confirmado nesta consulta** o código patrimonial do programa. | PGD 2026 listado; conteúdo interno não inspecionado. Consulta 26/12/2026. |
| Bitcoin | **08/01 confirmado** para Bitcoin, quando custo de aquisição por tipo for igual ou superior a R$ 5.000. | P&R IRPF 2026, pergunta 473, p. 219: [PDF na p. 219](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=219). Consulta 26/12/2026. |
| Saldo em conta no exterior | **06/01 confirmado para conta corrente não remunerada**; contas com rendimento podem ser aplicação financeira no exterior e não devem ser automaticamente tratadas como saldo simples. | P&R IRPF 2026, pergunta 469, p. 217; para contas-correntes com rendimentos, pergunta 474, p. 222. [P&R IRPF 2026](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf). Consulta 26/12/2026. |
| Rendimentos: dividendos | **Código 09 não confirmado nesta consulta** por falta de acesso à Ajuda/PGD internamente. | PGD 2026 listado; conteúdo interno não inspecionado. Consulta 26/12/2026. |
| Rendimentos de FII | **Código 99 não confirmado nesta consulta** por falta de acesso à Ajuda/PGD internamente. Isenção legal não prova código. | Lei 11.033/2004, art. 3º, III (link acima); código da ficha não consta do texto legal. Consulta 26/12/2026. |
| Rendimentos de FI-Infra | **Não confirmado** código nem ficha. A regra de alíquota zero/isenção aplicável ao fundo não responde o código a informar pelo cotista. | Lei 12.431/2011, art. 3º, §1º (link acima); PGD não inspecionado. Consulta 26/12/2026. |
| JCP — Tributação Exclusiva | **Código 10 não confirmado nesta consulta** por falta de acesso à Ajuda/PGD internamente. | PGD 2026 listado; conteúdo interno não inspecionado. Consulta 26/12/2026. |
| DARF de operações em bolsa | **6015 confirmado** para ganhos líquidos de operações em bolsa; não implica que todo ativo financeiro ou toda venda tenha esse código. | P&R IRPF 2026, pergunta 730, p. 334: [PDF na p. 334](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=334). Também [Receita — cálculo e pagamento](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel/bolsa-de-valores-1/calculo-e-pagamento-do-imposto). Consultado 26/12/2026. |
| BTC ou Tesouro usam DARF 6015? | **Não** para operação comum: o 6015 é para ganho líquido em bolsa. BTC local segue regra própria de ganho de capital; ativo virtual custodiado/negociado no exterior pode ser aplicação financeira exterior, tributada na DAA. Tesouro Direto tem retenção/recolhimento próprio de renda fixa, não é operação de bolsa do contribuinte. | P&R IRPF 2026, perguntas 473 (p. 219), 474 (p. 222) e 730 (p. 334); Manual MIR acima. Consulta 26/12/2026. |

## 2. Comparação com o app

Referências de código abaixo são linhas de `imposto_renda.js` na versão lida em 26/12/2026.

| Item | Código fonte oficial | Código/comportamento do app | Status e cenário |
|---|---|---|---|
| Ações | Não confirmado nesta consulta | 03/01, linha 25 | **NÃO CONFIRMADO**: código do app não foi corroborado por fonte oficial acessível nesta conferência. |
| FII | Não confirmado nesta consulta | 07/03, linha 25 | **NÃO CONFIRMADO**: idem. A regra de isenção de rendimentos não valida o código patrimonial. |
| FI-Infra e Fiagro | Não confirmado | mapa `fiInfra` nulo, linha 29; `ehInfra` identifica por texto setor/tipo, linha 31 | **NÃO CONFIRMADO**: o app segrega da classe FII pelo rótulo cadastral, mas não tem código. Cenário: ativo `classe: fiis` com `setor` ou `tipo` contendo infra/fiagro. |
| ETF B3 | Não confirmado; ETF de ações é renda variável, mas código patrimonial não foi exposto na fonte consultada | nulo; candidato 07/06, linha 26 | **NÃO CONFIRMADO**; quando vendido, o app deixa apuração pendente e associa 6015, linhas 178–184. O código DARF é compatível com operação em bolsa, mas o cálculo do imposto não está implementado. |
| ETF exterior | Manual MIR indica 04/99 para aplicação/investimento exterior não controlado | nulo/candidatos 07/99 ou 04/99, linhas 27 e 107 | **DIVERGE**, linha 27 (e seleção na linha 107): SPHQ/VOO em USD continuam sem código apesar da orientação atual 04/99 do Manual MIR. |
| Tesouro Direto | Não confirmado nesta consulta | 04/02, linha 28 | **NÃO CONFIRMADO** quanto ao código patrimonial; evitar classificar como DARF 6015. Venda aparece como não classificada/pendente, sem 6015, linhas 185–189. |
| Bitcoin | 08/01, P&R pergunta 473 | 08/01, linha 28 | **CONFIRMADO** para BTC declarado como criptoativo, custo por tipo ≥ R$ 5.000. Ressalva: BTC em custódia/negociação no exterior pode também acionar regras de aplicação financeira no exterior (P&R pergunta 474). |
| Conta exterior | 06/01 para saldo de conta corrente não remunerada, P&R pergunta 469; remunerada é outra natureza | saldos `classe: caixa` são sempre ignorados, linha 88; aviso genérico aponta 06/01, linha 117 | **DIVERGE**, linhas 88 e 117: não há distinção entre caixa local e saldo externo, nem entre saldo remunerado e não remunerado. |
| Dividendos de ações | Código 09 não confirmado nesta consulta | 09, linha 32, usado para dividendos de ações, linha 137 | **NÃO CONFIRMADO** quanto ao número da ficha nesta consulta. A exclusão de dividendos de ativos USD (linha 136) é coerente com a tributação exterior, mas deve depender da classificação efetiva do ativo/rendimento. |
| Rendimentos de FII | Código 99 não confirmado nesta consulta | 99, linha 32, aplicado a todo rendimento `fiis`, linha 135 | **NÃO CONFIRMADO** quanto ao código; a regra legal de isenção tem requisitos. O app emite ressalva na linha 144, corretamente sem validar os requisitos do cotista/fundo. |
| Rendimentos FI-Infra/Fiagro | Não confirmado | excluídos dos totais, aviso na linha 134 | **NÃO CONFIRMADO**; prudente não os misturar com rendimento FII até classificar fonte e código, mas falta código confirmado para orientar o lançamento. |
| JCP | Código 10 não confirmado nesta consulta | 10, linha 32; acumula líquido, linha 133 | **NÃO CONFIRMADO** quanto ao número de ficha. |
| DARF 6015 | Confirmado para ganhos líquidos em bolsa, pergunta 730 | ações e FIIs são processados com código 6015, linhas 173–184 e 192; ETF B3 fica pendente | **CONFIRMADO com limite de escopo** para operações em bolsa abrangidas. BTC e Tesouro não recebem 6015 no app: ficam como pendentes, linhas 185–189. O aviso é conservador, mas mistura “não classificado” com pendência e não fornece regime correto. |

## 3. `proventos_cadastro.json`: CNPJs

Validei matematicamente os dígitos verificadores dos CNPJs preenchidos, sem alterar o cadastro. **32 de 32 CNPJs não nulos têm DV válido**: 15 companhias e 17 FIIs. A consistência matemática não prova vínculo atual entre CNPJ e ticker. Os registros já identificam como fonte B3/CVM, mas não reconsultei nesta rodada os endpoints/listas oficiais que deram origem a cada linha; portanto, vínculo cadastral de cada um fica **não confirmado independentemente** neste parecer.

**Sem CNPJ:** CDII11 (`proventos_cadastro.json:448`), JURO11 (`:461`) e IFRI11 (`:474`). As observações do próprio cadastro explicam que o detalhe B3 não retornou o fundo e o ISIN não foi cruzado com Fundos.NET (`:456`, `:469`, `:482`). Assim, não transportar esses registros para a discriminação fiscal como CNPJ confirmado. Ações/FIIs individualizados estão nos registros iniciados em `:6` e seguintes; códigos verificadores válidos para todos os valores não nulos.

## Conclusão operacional

- **Confirmado nesta conferência:** Bitcoin 08/01 (com limite de custo), conta corrente externa não remunerada 06/01, ETF/fundo não controlado no exterior 04/99 pelo Manual MIR, e DARF 6015 para ganhos líquidos em operações em bolsa.
- **Divergências de comportamento identificadas:** ETF exterior sem código apesar do Manual MIR 04/99 (`imposto_renda.js:27,107`); conta exterior tratada como caixa ignorada sem distinção de natureza (`:88,117`).
- **Não confirmado:** códigos 03/01, 07/03, 04/02, 09, 99, 10 e FI-Infra/Fiagro. Motivo comum: não foi possível inspecionar diretamente a lista/ajuda que acompanha o PGD 2026 nesta sessão. Não converter anotações anteriores em evidência independente.
- **CNPJs:** 32 DVs válidos; três FI-Infra sem CNPJ; vínculo B3/CVM não revalidado independentemente nesta rodada.

```json
{"itens":[
  {"item":"Ações — Bens e Direitos","codigoFonte":"não confirmado","codigoApp":"03/01","status":"NAO CONFIRMADO","fonte":"PGD IRPF 2026 listado pela Receita, conteúdo interno não inspecionado; consulta 26/12/2026"},
  {"item":"FII — Bens e Direitos","codigoFonte":"não confirmado","codigoApp":"07/03","status":"NAO CONFIRMADO","fonte":"PGD IRPF 2026 listado pela Receita, conteúdo interno não inspecionado; consulta 26/12/2026"},
  {"item":"FI-Infra/Fiagro — Bens e rendimentos","codigoFonte":"não confirmado","codigoApp":"null; segregado por ehInfra","status":"NAO CONFIRMADO","fonte":"Lei 12.431/2011 art. 3º §1º e Lei 11.033/2004 art. 3º III não definem código da ficha; consulta 26/12/2026"},
  {"item":"ETF renda variável B3 — Bens e Direitos","codigoFonte":"não confirmado","codigoApp":"null; candidato 07/06","status":"NAO CONFIRMADO","fonte":"Receita, página Renda Variável; classificação não define código patrimonial; consulta 26/12/2026"},
  {"item":"ETF no exterior (SPHQ/VOO)","codigoFonte":"04/99","codigoApp":"null; candidatos 07/99 ou 04/99","status":"DIVERGE","fonte":"Manual MIR — Situações Específicas; P&R 2026 pergunta 474 p.222; consulta 26/12/2026"},
  {"item":"Tesouro Direto — Bens e Direitos","codigoFonte":"não confirmado","codigoApp":"04/02","status":"NAO CONFIRMADO","fonte":"PGD IRPF 2026 listado pela Receita, conteúdo interno não inspecionado; consulta 26/12/2026"},
  {"item":"Bitcoin — Bens e Direitos","codigoFonte":"08/01","codigoApp":"08/01","status":"CONFIRMADO","fonte":"P&R IRPF 2026 pergunta 473 p.219; consulta 26/12/2026"},
  {"item":"Saldo em conta exterior não remunerada","codigoFonte":"06/01","codigoApp":"ignora classe caixa; aviso 06/01 genérico","status":"DIVERGE","fonte":"P&R IRPF 2026 pergunta 469 p.217; consulta 26/12/2026"},
  {"item":"Dividendos — Rendimentos Isentos","codigoFonte":"não confirmado","codigoApp":"09","status":"NAO CONFIRMADO","fonte":"PGD/Ajuda IRPF 2026 listado pela Receita, conteúdo interno não inspecionado; consulta 26/12/2026"},
  {"item":"Rendimento FII — Rendimentos Isentos","codigoFonte":"não confirmado","codigoApp":"99","status":"NAO CONFIRMADO","fonte":"Lei 11.033/2004 art.3º III confirma isenção condicionada, não código da ficha; consulta 26/12/2026"},
  {"item":"Rendimento FI-Infra","codigoFonte":"não confirmado","codigoApp":"fora dos totais","status":"NAO CONFIRMADO","fonte":"Lei 12.431/2011 art.3º §1º; não informa código IRPF; consulta 26/12/2026"},
  {"item":"JCP — Tributação Exclusiva","codigoFonte":"não confirmado","codigoApp":"10","status":"NAO CONFIRMADO","fonte":"PGD/Ajuda IRPF 2026 listado pela Receita, conteúdo interno não inspecionado; consulta 26/12/2026"},
  {"item":"DARF ganhos líquidos em bolsa","codigoFonte":"6015","codigoApp":"6015","status":"CONFIRMADO","fonte":"P&R IRPF 2026 pergunta 730 p.334; consulta 26/12/2026"},
  {"item":"BTC/Tesouro sujeitos a DARF 6015","codigoFonte":"não; regra não é ganhos líquidos em bolsa","codigoApp":"sem código 6015, venda pendente","status":"CONFIRMADO","fonte":"P&R IRPF 2026 perguntas 473, 474 e 730; consulta 26/12/2026"},
  {"item":"CNPJs do cadastro","codigoFonte":"32 DVs válidos; 3 ausentes; vínculo não revalidado","codigoApp":"32 valores e CDII11/JURO11/IFRI11 null","status":"NAO CONFIRMADO","fonte":"Validação matemática local de proventos_cadastro.json; conferência 26/12/2026"}
]}
```
## FIM DO PARECER
