# Conhecimento — Especialista Tributário (Imposto de Renda e DARF) (Leao)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
imposto_renda.js e testes/imposto_renda.test.js (dono do módulo), aba Imposto de Renda e DARFs do app

## Mapa do setor (ciclo, motores, pares globais)
_(a preencher no primeiro estudo)_

## Nossos ativos x pares
_(a preencher)_

## Fora da carteira que vale ficar de olho
_(a preencher)_

## Gatilhos e indicadores a monitorar
_(a preencher)_

## Onde estão os códigos OFICIAIS (aprendido em 26/12/2026)
- O P&R IRPF NÃO traz a tabela de códigos de ações/FII/ETF/Tesouro (só cripto, pergunta 473). A fonte oficial completa é a
  **Ajuda do Programa IRPF** (`help/AjudaIRPF.pdf`) e a tabela `lib/resources/tipoBens.xml`, ambas DENTRO do programa oficial
  multiplataforma (zip): https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip
  (lista de versões: https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/download/pgd/dirpf). Basta baixar, extrair
  (PowerShell Expand-Archive) e ler; nada precisa ser executado. Ajuda 2026: tabela de Bens p.190-192 e p.360-361; Isentos p.75-113;
  Exclusiva p.114-120; exterior p.217-224; renda variável e FII (DARF 6015) p.307-324.
- `tipoRendIsento.xml` do programa está velho (versão interna 20200917, "26 - Outros"); a Ajuda 2026 usa "99 - Outros". Vale o texto da Ajuda.
- CNPJ: ações pelo código CVM em https://dados.cvm.gov.br/dados/CIA_ABERTA/CAD/DADOS/cad_cia_aberta.csv; fundos (FII, ETF,
  FI-Infra) em https://dados.cvm.gov.br/dados/FI/CAD/DADOS/registro_fundo_classe.zip (traz também o campo `Entidade_Investimento`).
  ETF: a B3 GetListFunds com typeFund "ETF" devolve ticker → nome; o CNPJ vem do nome + administrador na CVM.

## Códigos (edição 2026 = ano-calendário 2025; CONFERIR DE NOVO na edição 2027)
- Bens: ações 03/01 · FII 07/03 · ETF RF 07/08 · Tesouro Direto **04/02** (mudou; tabelas antigas falam em 04/01) · BTC 08/01 ·
  conta corrente 06/01 (exterior sem juros também 06/01, com país 249 = EUA) · BDR 04/04 · JCP a receber 99/07.
- A CONFERIR: ETF de renda variável da B3 (GPUS11/GOLD11/MUND11): candidato 07/06 ("ETF - Entidade de investimento", Lei 14.754 art.18 II),
  ou 07/01 se não for entidade de investimento (art.26); o campo da CVM está em branco. ETF nos EUA (SPHQ/VOO): candidato 07/99
  ("Fundos de Investimento no Exterior"), mas a Ajuda p.221 manda entidade não controlada para 04/99. Os códigos "07/09" de guias de corretora não existem mais.
- Isentos: dividendos 09 · FII 99 (via bem 07/03) · venda de ações até R$ 20 mil no mês 20 · bonificação 18. Exclusiva: JCP 10 · aplicações 06 ·
  renda variável 05 (o programa transporta) · exterior Lei 14.754 linha 12 (o programa transporta a partir do quadro "Aplicação Financeira" do bem).
- DARF: 6015 (ações, ETF da B3 e FII) · exterior sem DARF mensal (15% na declaração anual, DARF 0211) · cripto no Brasil com vendas acima de R$ 35 mil no mês: 4600.
- JCP: 17,5% a partir de 01/01/2026 (Lei 9.249 art.9 §2, redação da LC 224/2025). O P&R 2026 ainda fala em 15% porque trata de 2025.
  Se o JCP vai líquido na linha 10: não achei texto oficial (A CONFERIR).
- Exterior: custo pela PTAX de venda do dia da compra (P&R 474); imposto pago lá fora pela cotação de compra do dia do pagamento (Ajuda p.222); sem isenção de R$ 35 mil desde 2024 (P&R 641).
- Dispensa (Ajuda p.189): ações de uma mesma empresa com custo abaixo de R$ 1.000, conta com saldo de até R$ 140 e cripto de um mesmo tipo abaixo de R$ 5.000 podem ficar fora de Bens e Direitos.

## Erros encontrados no repositório (26/12/2026)
- `proventos_cadastro.json` perdeu zeros à esquerda: BBAS3 "191" (certo 00000000000191), EGIE3 "2474103000119" (certo 02474103000119),
  ALUP4 "8364948000138" (certo 08364948000138). O app só formata quando tem 14 dígitos, então mostra o CNPJ errado na aba IR.
- Faltam no cadastro: GPUS11 60.832.345/0001-33 · GOLD11 37.985.763/0001-49 · MUND11 69.122.962/0001-10 · CDII11 48.973.783/0001-16 ·
  JURO11 42.730.834/0001-00 · IFRI11 53.556.099/0001-79 (CVM registro_fundo_classe × B3).
- O módulo usa um código só para a classe `etfs`, mas ETF da B3 e ETF no exterior têm códigos diferentes: é preciso separar.

## Resolvido na 2ª passada (26/12/2026) — acrescenta e, onde diverge, SUPERA a seção "Códigos" acima
- ETF de renda variável da B3 = **07/06** CONFIRMADO para GPUS11 (regulamento Fundos.NET doc 912181, itens 11.8-11.10) e MUND11 (doc 1321024, itens 13.8-13.10): "não sendo aplicável ... Come-Cotas"; classe deve ser entidade de investimento (Lei 14.754 art. 18 II/23/24/26; Resolução CMN 5.111/2023 art. 2). GOLD11: regulamento BNP (vigência 18/06/2025) não trata do tema → fechar com o informe do administrador.
- ETF no exterior (SPHQ/VOO): segue A CONFERIR entre 07/99 (nome exato "Fundos de Investimento no Exterior", Ajuda p.184/192; MIR) e 04/99 (Ajuda p.221, "entidades no exterior não controladas"). Imposto igual. A lista de CNPJ obrigatório (Ajuda p.183) vale só para **bens no Brasil**: bem no exterior não leva CNPJ.
- JCP a receber = Bens **99/07**, nome oficial na Ajuda p.193: "Juros Sobre Capital Próprio **Creditado, mas não Pago**" (o `tipoBens.xml` diz "a receber"). Critério = crédito até 31/12 e pagamento depois, NÃO data-com. CNPJ obrigatório, um item por pagadora. Valor bruto/líquido: não confirmado.
- Dividendo a receber de ação brasileira: **não há código oficial** (99/99 é residual, Ajuda p.193); 05/99 só para controlada no exterior (p.228-229). Não inventar.
- Dividendo de ETF no exterior NÃO vai em "Rendimentos Tributáveis Recebidos de PF e do Exterior": Ajuda p.51, p.87 (item 3) e p.219 mandam para o Bens e Direitos (quadro Aplicação Financeira). A tela do Investidor10 estava errada para esse caso.
- Imposto retido nos EUA: há reciprocidade (P&R Offshores Receita/SRT, abril/2024, pergunta 23, p.16-17: "tais como há com os Estados Unidos da América, Reino Unido e Alemanha"); compensável até o IRPF devido sobre o mesmo rendimento (Ajuda p.222).
- Tesouro 04/02: CNPJ = o do banco/corretora do informe (site do Tesouro Direto, página Declaração | Imposto de Renda; Ajuda p.191 "CNPJ da pessoa jurídica emissora").
- Segue NÃO CONFIRMADO: JCP líquido ou bruto na linha 10 (Ajuda p.118 e MIR dizem "juros recebidos"; só as linhas 05, 06 e 99 dizem "líquido"); "Caixa BTG" em 06/01; GOLD11 em 07/06 pelo texto do fundo.
- Método que funcionou: baixar o zip do programa e extrair o PDF da Ajuda com `pypdf` (pip install pypdf) para texto, e o P&R do gov.br por `curl`; o Planalto não responde ao `curl` daqui, mas o `firecrawl_scrape` lê a lei. Regulamentos de fundos: Fundos.NET `downloadDocumento?id=...` pelo `firecrawl_scrape`.
- Fontes novas: manual "Meu Imposto de Renda" (gov.br/receitafederal/.../manual-mir/patrimonio/eventos-do-patrimonio, .../bens-financeiros, .../rendimentos/rendimentos-do-capital) — lista os tipos de bem e rendimento do sistema online e confere nomes.

## Diário (data · o que mudou · fonte)
- 26/12/2026 · Primeiro estudo completo dos códigos do IRPF e dos CNPJs. Parecer em `pareceres/especialistas/tributario_2026-12-26.md`
  (vai para o Fisco conferir; o CEO aplica só o que os dois confirmarem). Fontes: Ajuda IRPF 2026 e tipoBens.xml (programa IRPF2026 v1.5),
  P&R IRPF 2026 v1.00, Lei 14.754/2023, Lei 9.249/1995 atualizada, dados abertos da CVM, APIs da B3. Na sessão de 25/12 eu (ou o CEO)
  procurei os códigos só no P&R e não achei; o erro foi não olhar a Ajuda do programa, que é onde ficam as tabelas.
- 26/12/2026 (2ª passada) · Resolvi com fonte primária o ETF da B3 (07/06 confirmado para GPUS11 e MUND11 pelos regulamentos; GOLD11 segue a conferir), o CNPJ do Tesouro (banco/corretora), a reciprocidade com os EUA (P&R Offshores, pergunta 23) e o 99/07 de JCP (critério é o crédito, não a data-com). Pistas do Investidor10: (a) 99/07 confirmada; (b) 99/99 para dividendo a receber NÃO confirmada; (c) dividendo do VOO em "Rendimentos tributáveis recebidos de PF/Exterior" REFUTADA (Ajuda p.51, 87, 219). Segue não confirmado: ETF no exterior 07/99 x 04/99, JCP bruto x líquido, Caixa BTG. Erro meu na 1ª passada: escrevi "data-com até 31/12" para o 99/07; o certo é "creditado e não pago em 31/12". Não li o parecer do Fisco Codex (conferência independente). Parecer: seção "Atualização (2ª passada, 26/12/2026)" em `pareceres/especialistas/tributario_2026-12-26.md`.
- 28/12/2026 · Ataque dos EUA a Cuba: nenhuma regra muda; Lei 14.754 art. 3 §2 tributa exterior (cambial incluido) so na realizacao, 15% anual; conta sem juros sem tributo cambial (art. 2 §3); IOF Decreto 12.499/2025: investimento 1,10%, disponibilidade 3,5% (resultado ADC 96 no STF nao confirmado, portal recusa acesso); MP 1.303/2025 com "Vigencia encerrada" no Planalto (ADC 67); custodia do BTC nao confirmada. Parecer `pareceres/especialistas/guerra_cuba_tributario_2026-12-28.md`.
- 26/12/2026 (Comite do dia 25) · IR de dezembro: sem vendas, DARF R$ 0,00; recebido liquido R$ 12,02 (FIIs R$ 10,40 isentos, PETR4 R$ 1,21 dividendo, BBDC3 JCP R$ 0,09 bruto/R$ 0,07 liquido, VOO R$ 0,34); ABEV3 credita em 30/12 (R$ 0,94 dividendo + JCP R$ 1,14 bruto, liquido estimado R$ 0,94). Fusao LVBI11->HGLG11 (16/12) nao e venda; rateio do custo e fracao de 0,73 cota NAO confirmados (Orientacao Tributaria sobre fundos, pergunta 25, Lei 14.754 art. 30: sem IRRF; texto cortado). Lei 15.270/2025: retencao de 10% so acima de R$ 50 mil/mes por pagadora, vale desde 01/01/2026 (Receita, nota dez/2025); nao atinge o dono. Fonte do livro: `proventos_carteira.js` (26/12/2026). Pendente no app: CNPJ de GPUS11, GOLD11, MUND11, CDII11, JURO11, IFRI11 em `proventos_cadastro.json`; BBAS3/EGIE3/ALUP4 ja corrigidos. Testes do modulo 20/20. Fora do meu escopo: fundamentos por ativo (nao estimei). Parecer: `pareceres/especialistas/tributario_2026-12-26_comite.md`.

## 3ª passada — códigos de fundos (27/12/2026, confirmação independente a pedido do CEO)
Parecer: `pareceres/especialistas/tributario_2026-12-27_codigos.md`. Fonte: tipoBens.xml (linha 1, VIGENCIA 20260305) e AjudaIRPF p.184/192/361 do IRPF2026-1.5.zip.
- ETF B3 = 07/06 só se a classe for entidade de investimento (Lei 14.754 art.18 II/23/24; Res. CMN 5.111 art.2); senão 07/01 (art.26). GPUS11 (doc 912181 p.30-31) e MUND11 (doc 1321024 p.20-21): regulamento adota "sem come-cotas" e CONDICIONA, não declara. GOLD11 (docs 1211948/1143186/1224055): "não informa" (item 3.5); site da classe não localizado. CVM `Entidade_Investimento` em branco nos três ("N" nos FIC de FI-Infra). Fechar com informe anual do administrador.
- ETF exterior: 07/99 (código dedicado, nome "Fundos de Investimento no Exterior, arts. 2º a 14") x 04/99 (Ajuda p.221 Atenção; p.224 inclui fundos em "entidades"). Sem texto oficial nominal para ETF; P&R 2026 e P&R Offshores silentes. Manter "sugerido, a confirmar".
- Fiagro = 07/02 confirmado (Ajuda p.184/192; 20% e DARF 6015 p.316-317/324-325). FI-Infra (CDII11/JURO11/IFRI11 são FIC de FI-Infra, CVM classe FIF) = 07/10 (Lei 12.431 art.3 §1º: PF 0%, ≥95% em cotas de FI-Infra); ficha do rendimento (isento x exclusiva) não fechou (Ajuda p.117 x p.95).
- Aprendizado de método: planalto.gov.br recusa curl (conexão resetada): ler a lei por Firecrawl scrape; Fundos.NET lista por `pesquisarGerenciadorDocumentosDados?cnpjFundo=` com paginação `s=`; no Python com `-I` a variável PYTHONIOENCODING é ignorada (usar `sys.stdout.reconfigure`).

## 29/12/2026 · Conferencia do estudo do IR para o dono (ordem pareceres/ir_pdf/ORDEM.md) — parecer `pareceres/ir_pdf/leao.md`
- IRPF 2027 (ano-calendario 2026) NAO saiu em 29/12/2026 (Receita; materia de 22/12 diz calendario nao divulgado). Reconferir tudo em marco/2027.
- Reconfirmado no programa 2026 v1.5 (Ajuda + tipoBens.xml): 03/01, 07/03, 04/02, 08/01, 06/01, isentos 09/99, exclusiva 10, JCP creditado e nao pago 99/07. P&R 2026 perg. 320 (JCP 15%, ano 2025) e perg. 176 (Lei 15.270).
- ETF no exterior: Ajuda p.221 lista "cotas de fundos de investimento" (nao controlados) como aplicacao financeira no exterior => reforca 07/99 (nome cita arts. 2-14 da Lei 14.754); 04/99 segue como alternativa. Ainda sem texto nominal para ETF.
- Dividendo a receber: so existe tratamento para controlada no exterior (Ajuda p.228-229). Acao nacional: sem codigo; vale o ano do pagamento.
- LVBI11->HGLG11: relacao 0,73155207316 so de fonte NAO oficial (Patria/fiis.com.br); data 14/12 x 17/12 diverge; fracao leiloada no inicio de 2027. Ler Fundos.NET.
- Metodo: baixar zip em %LOCALAPPDATA%/HoldingPP/irpf2026 (fora do git), pypdf -> ajuda.txt/pr.txt. Erro meu hoje: um `find /` na raiz travou; usar buscas direcionadas.
