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

## Diário (data · o que mudou · fonte)
- 26/12/2026 · Primeiro estudo completo dos códigos do IRPF e dos CNPJs. Parecer em `pareceres/especialistas/tributario_2026-12-26.md`
  (vai para o Fisco conferir; o CEO aplica só o que os dois confirmarem). Fontes: Ajuda IRPF 2026 e tipoBens.xml (programa IRPF2026 v1.5),
  P&R IRPF 2026 v1.00, Lei 14.754/2023, Lei 9.249/1995 atualizada, dados abertos da CVM, APIs da B3. Na sessão de 25/12 eu (ou o CEO)
  procurei os códigos só no P&R e não achei; o erro foi não olhar a Ajuda do programa, que é onde ficam as tabelas.
