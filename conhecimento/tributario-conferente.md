# Conhecimento — Conferente Tributário (Codex) (Fisco)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
confere o trabalho do Leao no imposto_renda.js e na aba Imposto de Renda

## Mapa do setor (ciclo, motores, pares globais)
_(a preencher no primeiro estudo)_

## Nossos ativos x pares
_(a preencher)_

## Fora da carteira que vale ficar de olho
_(a preencher)_

## Gatilhos e indicadores a monitorar
_(a preencher)_

## Diário (data · o que mudou · fonte)

### 26/12/2026 — Levantamento independente dos códigos do IRPF (pedido do dono)
Parecer: `pareceres/especialistas/tributario-conferente_2026-12-26.md`.

**Onde estão as fontes oficiais (aprendizado de método):**
- O P&R IRPF não tem a tabela completa de códigos. A tabela oficial está **dentro do programa**: `IRPF2026-1.5.zip` → `IRPF2026/lib/resources/tipoBens.xml` (VIGENCIA 20260305), e a explicação por ficha está em `IRPF2026/help/AjudaIRPF.pdf` (425 p.). Download: https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip (link da página oficial de download do PGD DIRPF). Em 2027, trocar o ano no caminho e conferir de novo.
- Pegadinha: `tipoRendIsento.xml` do programa é antigo (VIGENCIA 20200917) e ainda traz "26 – Outros". A Ajuda 2026 (p. 76) e o P&R 2026 (perg. 469) usam **"99 – Outros"**. Vale a Ajuda.
- P&R IRPF 2026 v1.00 (23/04/2026) é a edição mais nova (página oficial conferida em 26/12/2026: não há 2027 nem v1.01).
- CNPJ: ações → CVM `cad_cia_aberta.csv` (dados.cvm.gov.br). FIIs → CVM `inf_mensal_fii_geral_AAAA.csv` (CNPJ × ISIN). ETFs/FI-Infra → CVM `registro_fundo_classe.zip`. Ticker → CNPJ pela API pública da B3: `fundsListedProxy/Search/GetListFunds/<base64 {"language":"pt-br","typeFund":"FII|ETF|FI-INFRA","pageNumber":1,"pageSize":20,"keyword":"SIGLA"}>` e depois `GetDetailFund/<base64 {"language":"pt-br","idFNET":"<id>","idCEM":"SIGLA","typeFund":"FII"}>`. Os três parâmetros são obrigatórios: sem eles a resposta vem vazia.

**CONFIRMADO (programa IRPF 2026 + Ajuda + P&R 2026, consultados em 26/12/2026):**
- Bens: ações 03/01 · FII 07/03 · ETF da B3 não-RF 07/06 (MUND11/GPUS11/GOLD11; a CVM registra os três como tipo FIIM; Lei 14.754 art. 18 II) · ETF de RF 07/08 · Tesouro Direto 04/02 · BTC 08/01 (P&R perg. 473 p. 219) · conta-corrente 06/01 · depósito não remunerado no exterior 06/01 + país (P&R perg. 469 p. 217) · FI-Infra 07/10 · JCP a receber 99/07.
- Isentos: dividendos 09 (Ajuda p. 87) · FII 99 – Outros, lançado pelo bem 07/03 (Ajuda p. 113, Atenção 4) · ações vendidas até R$ 20 mil/mês 20 · bonificação 18.
- Exclusiva: JCP 10 (Ajuda p. 118) · aplicações financeiras/Tesouro 06 · renda variável 05 (transportado) · exterior Lei 14.754 = 12 (transportado da ficha Bens e Direitos, quadro "Aplicação Financeira").
- DARF: 6015 para ações/ETF B3 (P&R perg. 730 p. 334) **e para FII** (Ajuda p. 325). Exterior: sem DARF mensal, 15% no ajuste anual (Lei 14.754 art. 2º §1º), pago na quota da DAA, código 0211 (Ajuda p. 34).
- Câmbio: custo no exterior pelo dólar **de venda** do BCB na data da compra (P&R perg. 474). O imposto pago no exterior usa o dólar **de compra** do dia do pagamento (Ajuda p. 222).
- Limites de obrigatoriedade: conta/fundos com saldo > R$ 140; ações com custo ≥ R$ 1.000 por empresa; cripto com custo ≥ R$ 5.000 (Brasil). No exterior, qualquer valor (Ajuda p. 180).

**A CONFERIR (sem texto oficial explícito):**
- ETF dos EUA (SPHQ/VOO): 07/99 ("Fundos de Investimento no Exterior") ou 04/99 (Ajuda p. 221: "entidades no exterior não controladas" → 04/99). Inclino para 07/99, mas não está confirmado.
- Saldo parado em corretora (06/01 ou 06/99) e CNPJ do emissor para Tesouro Direto (04/02 pede CNPJ).
- JCP a 17,5% desde 2026 (citado na CLAUDE.md): não está no P&R 2026. Conferir a lei de origem.
- Para ano-base 2026 (declaração 2027), a Lei 15.270/2025 mudou dividendos (retenção de 10% acima de R$ 50 mil/mês da mesma PJ e imposto mínimo). Reconferir os códigos no programa IRPF 2027 (sai por volta de março de 2027).

**Achados no `imposto_renda.js` (para o Leao/CEO):** linha 26, `etfs` com um código só para B3 e EUA (é preciso separar) · linha 16/26, o Tesouro é 04/02 (o comentário diz "não consta") · linhas 131–132, dividendo de `etfs` (SPHQ/VOO) cai em Isentos 09, mas é rendimento do exterior a 15% · linha 107, o aviso de CNPJ não cobre `tesouro`/`cripto` · linhas 175–192, falta dizer que exterior não tem DARF mensal.

**CNPJs conferidos (38 ativos):** estão na tabela do parecer, com fonte CVM/B3. Observações: KLBN4/SAPR4/ALUP4 usam o CNPJ da companhia (ON e PN iguais) · PMLL11 tem na CVM o ISIN antigo BRMALLCTF007 · LVBI11 aparece na B3 sem código de negociação (incorporado ao HGLG11).

### 26/12/2026 (Codex) — Conferência independente dos códigos usados pelo app
Parecer: `pareceres/especialistas/tributario-conferente_2026-12-26_codex.md`.

- Nesta rodada, confirmei diretamente no P&R IRPF 2026: Bitcoin 08/01 (pergunta 473, p. 219), conta corrente externa não remunerada 06/01 (pergunta 469, p. 217) e DARF 6015 para ganhos líquidos em bolsa (pergunta 730, p. 334). O Manual MIR atual enquadra aplicações/fundos não controlados no exterior em 04/99; o app ainda deixa SPHQ/VOO sem código (`imposto_renda.js:27,107`). Fontes e links no parecer; consulta 26/12/2026.
- Não consegui inspecionar os arquivos internos (tabela/ajuda) do PGD 2026 nesta sessão. Por isso, códigos de ações, FII, Tesouro, dividendos, rendimento de FII e JCP ficam como não confirmados nesta conferência, ainda que haja candidatos/valores no app. FI-Infra e Fiagro seguem sem código confirmado; não misturar os rendimentos automaticamente com FII.
- Divergência de saldo externo: o app ignora genericamente `classe: caixa` (`imposto_renda.js:88`) e dá orientação genérica em `:117`, sem distinguir conta local/exterior ou conta remunerada. Bitcoin e Tesouro não devem ser tratados como DARF 6015; o app não lhes atribui esse código, mas deixa venda sem regra como pendente (`:185-189`).
- `proventos_cadastro.json`: os 32 CNPJs não nulos passaram na validação matemática dos dígitos verificadores; CDII11, JURO11 e IFRI11 permanecem sem CNPJ (`:448,461,474`). A validade dos dígitos não prova o vínculo CNPJ/ticker, e não reconsultei B3/CVM nesta rodada. Não alterei o cadastro.
## 28/12/2026 — ataque dos EUA a Cuba (parecer `pareceres/especialistas/guerra_cuba_tributario_conferente_2026-12-28.md`)
- Evento não muda imposto. Lei 14.754 (Planalto, compilado, consulta 28/12): variação cambial compõe rendimento (art. 3º §1º II), só tributada na realização (art. 3º §2º), 15% no ajuste (art. 2º §1º); conta não remunerada isenta de variação (art. 2º §3º); sem alteração 2024–2026 anotada.
- IOF câmbio: Decreto 12.499/2025 (art. 15-B: XXI-A investimento 1,10%; XXI e XXIV 3,5%; XXV entradas 0,38%); DLG 176/2025 sustou, STF (Moraes, ADC 96, 16/07/2025) restabeleceu menos risco sacado. Plenário depois: não confirmado.
- Lei 15.588, de 15/12/2026 (vigência 01/01/2027, art. 40 IV): IR 5% na fonte em LCI/LCA/CRI/CRA/LIG emitidos a partir de 2027 (art. 36), inclusive renda desses títulos dentro de FIIs (art. 36 par. único); emitidos até 31/12/2026 mantêm regra (art. 38). Não mexe em bolsa, FII venda, ETF, cripto, 14.754, JCP, IOF.
- Pendentes: custódia do BTC (Brasil x exterior); alíquota ETF B3 15% (IN 1.585) e BTC Brasil não reconferidas no texto hoje; lei de origem do JCP 17,5%.
