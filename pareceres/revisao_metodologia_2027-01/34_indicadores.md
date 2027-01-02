# 34 — Indicadores da página do ativo (Rigel, engenheiro de dados) — 02/01/2027

Pedido do dono: indicadores no estilo do Investidor10 (P/L etc.) **calculados dentro do app a partir dos documentos oficiais e das nossas análises**, não pegos de fora.
Regras do plano (20_plano_da_noite.md) respeitadas: nada muda no ar sem Comitê e sim do dono; nenhum arquivo proibido alterado (`premissas.json`, `valuation.ps1`, `motor_aporte.js`, `carteira_dados.json`, `app.js`, `styles.css`, `sw.js` ficaram como estavam); o valuation do Comitê (P/L, P/VP, Graham, Bazin, DCF de `val`) segue vindo do `valuation.ps1` e **nada aqui grava em `val`**.

## O que foi entregue (arquivos novos, exceto `pagina_acao.js`)
| Arquivo | O que é |
|---|---|
| `indicadores.js` | Módulo (Node e navegador). `gerar()` monta o arquivo de cada ativo; `precoDia(json, preço, hora)` refaz só os indicadores de cotação com o preço do dia (rótulo "de hoje HH:MM"); linha de comando `node indicadores.js [TICKER…]` grava `indicadores/<T>.json` (lê a CVM pelo `fundamentos.js`; `FUND_CACHE=<pasta>` reaproveita os zips). |
| `indicadores/<T>.json` (35 arquivos: 15 ações, 20 FIIs) | Cada item: `id, nome, grupo, valor, unidade, leitura, conta` (texto montado com os números), `insumos[{rotulo, valor, doc, conta, periodo, entregue}]`, `doc, periodo, entregue, faixa, naoInforma{procurei}, tipo (balanco\|preco), origemPreco`. É o esquema combinado com a Paleta. |
| `indicadores_faixas.json` | **Única** fonte de "bom/atenção/ruim": só entra regra com `fonte` escrita. Hoje só as regras da casa (`03_DIAGRAMA_CERRADO.md`: P/L < 15 e P/VP < 2 [crit. 16], ROE 5a > 15% [1], margem líquida > 10% [2], dív. líq./EBITDA < 2,5x [3]; FII: P/VP ≤ 1,00 [13], vacância física < 10% [5]). Faixa por setor: o especialista do setor acrescenta uma entrada com `tipos`/`setorGrupo` e fonte; sem fonte o módulo ignora. |
| `testes/indicadores.test.js` | 10 testes (fixtures sintéticas, arquivos gerados, tela). |
| `pagina_acao.js` (único arquivo de tela que eu podia mexer) | Aba **Indicadores** de ações e FIIs lê `indicadores/<T>.json`; sem o arquivo, a tela antiga continua como estava. |

## Como cada indicador é calculado (tudo "nosso")
- **Ações (industrial/elétrica/saneamento):** P/L, P/VP, EV/EBITDA, EV/EBIT (preço × ações em circulação + dívida líquida + não controladores), LPA, VPA, ROE 12m, ROE médio 5a, ROIC, margens bruta/EBITDA/EBIT/líquida (controladores), dív. líq./EBITDA, dív. líq./patrimônio, dívida líquida, **liquidez corrente (novo: 1.01 ÷ 2.01 do BPA/BPP, lidos da CVM em `indicadores.js`, sem mexer no `fundamentos.js`)**, DY 12m, proventos por ação, payout, CAGR de receita e de lucro em 5 anos (lucro ≤ 0 num extremo = "sem dado" com o motivo).
- **Bancos:** P/L, P/VP, LPA, VPA, ROE, DY, payout, CAGR do lucro + **eficiência simplificada** e **custo do crédito** (contas 3.03, 3.04.01–04 da DRE da CVM, TTM = DFP + ITR − ITR do ano anterior; rótulo diz que **não é** o índice do release do banco). EBITDA, EV, dívida, liquidez, ROIC, margens = **"não se aplica"** (diferente de "sem dado").
- **Seguradora (PSSA3) / BBSE3 / ITSA4:** mesmo conjunto financeiro; BBSE3 e ITSA4 (holdings) sem EV/EBITDA/ROIC/margens (não se aplica); sinistralidade de BBSE3 = não se aplica (não subscreve risco).
- **FIIs:** P/VP e yield 12m (preço), rendimentos por cota 12m (Fundos.NET), VP por cota, cobertura pelo resultado contábil do trimestre (não é o "recorrente"), vacância física ponderada pela área, % da receita com contrato vencendo em 12 meses, maior imóvel na receita, passivos ÷ ativo, cotistas; papel: composição por indexador (relatório gerencial, `fii_indexadores.json`) e vacância/cap rate = "não se aplica".
- **Indicador de cotação:** o arquivo grava o preço-base do Comitê (29/12/2026); o app, com `precoVivo`, chama `Indicadores.precoDia` e troca o rótulo para "de hoje HH:MM". Só em memória da tela.

## O que NÃO consegui (resposta à pergunta da Paleta) — tudo aparece como "sem dado" com "procurei em X"
1. **Basileia e inadimplência (bancos):** não estão nos dados estruturados da CVM. Tentei o **IF.data do Banco Central** (Olinda, relatórios 5 e 8): a API respondeu **erro 500 em todas as chamadas em 02/01/2027**. Fica "sem dado" (com essa tentativa escrita). Alternativa real: ler o release do banco (PDF) — fora do escopo desta noite.
2. **Sinistralidade e índice combinado (PSSA3):** a DRE da CVM (IFRS 17) junta sinistros e comissões em "Despesa de contrato de seguro" (3.04.05.11); não separa. Precisa do reporte do segmento de seguros da Porto ou da SUSEP/SES — não lidos nesta rodada.
3. **FIIs:** vacância financeira, WALT exato, cap rate, rendimento recorrente e, no papel, spread, LTV e inadimplência não estão nos informes estruturados da CVM; estão no **relatório gerencial** (PDF). JURO11, CDII11, IFRI11 (FI-Infra) não têm informe na CVM: ficam sem VP por cota, sem P/VP e sem os dados de informe (só o rendimento de 12m, quando há). Isto pede a leitura do PDF pelos especialistas (`pdf_oficial.py`), não mais código meu.
4. **Faixa "bom/ruim por setor":** só existem as regras da casa. Faixa setorial precisa de fonte; deixei o arquivo pronto para os especialistas preencherem.

## Achados de dados (para o Comitê/Prumo/Esquadro, não resolvi sozinho)
- **Proventos:** a base `proventos_eventos.json` está **incompleta** (coleta da B3 com erro 403). Soma 12m × Comitê (`d12`): WEGE3 R$ 0,40 × 1,21; BBAS3 0,57 × 0,40; PETR4 5,11 × 3,89; SAPR4 0,11 × 0,09; KLBN4 nenhum evento. Regra que adotei: diferença > 25% ⇒ DY/DPA/payout ficam **"sem dado"** com as duas cifras na folha (um DY que pode estar errado pela metade é pior que nenhum). 10 de 15 ações mostram DY normalmente; 5 ficam sem (WEGE3, BBAS3, PETR4, SAPR4, KLBN4).
- **EV/EBIT nosso × Comitê (`a.evebit`):** KLBN4 18,7 × 9,5; VALE3 11,8 × 5,0; WEGE3 25,0 × 22; CMIG4 6,3 × 5,5; demais perto. Provável causa: EBIT 12m da CVM × EBIT "ajustado" do Comitê e a inclusão dos não controladores no EV (Vale e Klabin têm muito). Pedido ao **Esquadro**: conferir qual definição vale antes de qualquer uso no motor. Nada disso afeta o valuation (o app mostra o nosso com a conta escrita).
- **P/VP nosso × Comitê:** bate (WEGE3 9,94 × 9,96; CMIG4 1,01; EGIE3 1,74; SAPR4 0,80). VALE3 1,15 × 1,20 e BBDC3 0,70 × 0,73: diferença de preço-base/VPA, pequena.
- **Ações ON+PN:** o EV usa o preço da classe cotada para todas as ações (aproximação); o texto da conta avisa quando há duas classes.
- **Bancos — eficiência:** BBAS3 26,9% e custo do crédito 71,9% do resultado bruto (provisões de R$ 73,6 bi em 12m) são cálculo nosso da DRE da CVM; o custo do crédito alto é fato da DRE, mas a leitura (pico de ciclo?) é dos especialistas.

## Como foi testado
- `node --test testes/indicadores.test.js` → 10 de 10 (P/L, P/VP, EV, DY, payout com as contas à mão; banco "não se aplica" × "sem dado"; faixa sem fonte vira "sem referência"; CAGR com lucro negativo; base de proventos incompleta; `precoDia` não muda o arquivo original e muda só o rótulo/valor de preço; FII com P/VP, vacância, cobertura, prazo, papel; todos os 35 arquivos: todo valor tem conta e insumo, todo "sem dado" diz onde procurou, todo bom/ruim tem faixa com fonte; WEGE3 bate com a CVM; tela renderiza chips e folha).
- Suíte inteira `node --test testes/`: 550 passam, 0 falham (15 "todo" já existentes em `proventos_regras.test.js`).
- Conferência manual: P/VP da WEGE3 (R$ 47,29 ÷ 4,76 = 9,94) e do HGLG11 (149,72 ÷ 166,91 = 0,90) batem com o Comitê.

## Trecho pronto para o CEO integrar (não mexi em `app.js`, `styles.css`, `sw.js`)
1. **`sw.js`:** incluir no cache `indicadores.js` e a pasta `indicadores/*.json` (mesma política de `fundamentos/*.json`: rede primeiro). `pagina_acao.js` carrega `indicadores.js` sob demanda por `<script>` e, se falhar, mostra os números com o preço-base do Comitê (não quebra).
2. **Robô:** rodar `node indicadores.js` depois do `fundamentos.js`/`fundamentos_fii.js` (no `fundamentos.yml` mensal) e também quando `proventos_eventos.json` mudar (é o que alimenta DY e rendimento). Sugiro acrescentar `node indicadores.js` ao final do job de proventos. Custo: baixa 3 zips da CVM (cache), ~1 min.
3. **`styles.css` (opcional, só acabamento):** as linhas usam `.pa-row` e `.chip ok|warn|bad|mut`, que já existem; o botão leva estilo inline de reset. Se a Paleta quiser refinar: `.pa-ind small{display:block}` e contraste do `.chip.warn` no tema claro (ela apontou < 4,5:1; o texto + símbolo já cobre o daltonismo).
4. **`app.js`:** nada obrigatório. Opcional: passar `precoVivoEm` no objeto do ativo (o módulo lê `a.precoVivoEm` se existir para o rótulo "de hoje HH:MM").

## Riscos
- Se o dono abrir o app sem rede, `indicadores.js` não carrega e o rótulo fica "base do Comitê" (comportamento seguro).
- DY sem dado em 5 ações enquanto a coleta da B3 estiver fora do ar; volta sozinho quando a base fechar com o Comitê (diferença ≤ 25%).
- Eficiência/custo do crédito dos bancos são contas simplificadas; só valem com o rótulo que escrevi e sem faixa (chip "sem referência").

## FIM DO PARECER
