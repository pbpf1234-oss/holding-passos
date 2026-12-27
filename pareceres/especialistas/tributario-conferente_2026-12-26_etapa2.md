<!-- Parecer recebido do card Fisco (Codex) por maestri ask em 26/12/2026 e gravado pelo CEO (o Fisco nao grava arquivos sem aprovacao do dono). Texto integral como chegou; a sintese JSON final veio cortada na transmissao. -->

# Fisco — parecer completo, segunda etapa (26/12/2026)
Conferência independente do IRPF 2026 v1.5 local; código e cadastro do app lidos em modo somente leitura. Nenhum arquivo foi gravado.

FONTES DO PGD INSPECIONADAS
Programa extraído em C:/Users/User/AppData/Local/Temp/claude/s/213883140465/scratchpad/irpf2026dl/x/IRPF2026: lib/resources/tipoBens.xml (VIGENCIA=20260305), help/AjudaIRPF.pdf (425 páginas), tipoRendIsento.xml e tipoRendTributExclusiva.xml. Referência oficial de download: https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/download/pgd/dirpf/ . Não comparei tamanho/hash do ZIP. O PGD e sua Ajuda são as referências específicas para os códigos de ficha.

CÓDIGOS CONFIRMADOS
• Ações: 03/01 — Grupo 03, Participações Societárias, código 01 “Ações (inclusive as listadas em bolsa)”. Ajuda p. 190; tipoBens.xml.
• FII: 07/03 — Grupo 07, Fundos, código 03. Ajuda pp. 184, 192; tipoBens.xml.
• Tesouro Direto: 04/02 — Grupo 04, código 02, denominação inclui expressamente Tesouro Direto, CDB, RDB e outros. Ajuda pp. 117 e 191; tipoBens.xml.
• Bitcoin: 08/01 — confirmado pelo P&R IRPF 2026, pergunta 473, p. 219; Ajuda p. 193/tipoBens.xml também traz Bitcoin no Grupo 08 código 01. P&R: https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=219
• Saldo de conta-corrente externa não remunerada: 06/01, P&R pergunta 469, p. 217; grupo 06 código 01 é depósito em conta corrente ou conta pagamento. Conta remunerada passa a ter natureza de aplicação financeira.
• Dividendos: Rendimentos Isentos 09 — Ajuda p. 87 “Lucros e dividendos recebidos”. A mesma página exclui rendimentos de capital no exterior sujeitos à Lei 14.754 da linha de isentos; devem ser reportados no próprio bem.
• Rendimento isento de FII: 99 — Ajuda p. 111 nomeia 99 “Outros”; p. 113, atenção 4, permite informar rendimento isento ligado ao bem nos códigos 07/02 Fiagro e 07/03 FII. Há pegadinha de versão: tipoRendIsento.xml ainda tem “26 - Outros” e VIGENCIA 20200917; para IRPF 2026 a Ajuda atual diz 99. Não usar 26.
• JCP: Tributação Exclusiva 10 — Ajuda p. 118 “Juros sobre capital próprio”; também item 10 em tipoRendTributExclusiva.xml.
• FI-Infra: bens em 07/10 quando o fundo se enquadra na descrição “Fundos de Infraestrutura, FIDC e outros Fundos de Investimento (alíquota 0%) - Lei 12.431/2011 arts. 2º e 3º”. Ajuda pp. 117 e 184; tipoBens.xml. Esse não é o código genérico de FII.
• Fiagro: bens em 07/02, tipoBens.xml e Ajuda pp. 113, 184, 192.
• ETF de renda variável negociado na B3: 07/06 apenas para “ETF - Entidade de investimento - Lei 14.754/2023”, conforme descrição exata de tipoBens.xml. Ajuda p. 184 lista 07/06 para ETFs de entidade de investimento; p. 117 também permite associação de rendimentos. O ticker ser ETF negociado em bolsa não elimina a qualificação legal de entidade de investimento. ETF de renda fixa está em código próprio 07/08 (Lei 13.043/2014), não 07/06. A Lei 14.754 art. 18 II exclui ETFs de renda fixa do regime dos ETFs não sujeitos à tributação periódica; art. 23 trata da qualificação entidade de investimento: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm
• SPHQ/VOO: adoto 07/99 para cotas de fundos/ETFs no exterior no PGD 2026, porque tipoBens.xml e Ajuda pp. 184, 192 especificam “Fundos de Investimento no Exterior - Lei 14.754/2023, arts. 2º a 14”. O Manual MIR web dá 04/99 genericamente para aplicações externas não controladas. Para estas cotas de fundos, a categoria específica do PGD 07/99 prevalece sobre o código residual “Outras aplicações e investimentos” 04/99; 04/99 cabe a aplicações sem categoria específica de fundo. Reconheço a divergência entre Manual MIR geral e a tabela específica PGD.
• DARF 6015: ganhos líquidos em operações em bolsa; Ajuda p. 325 e P&R pergunta 730 p. 334. Bitcoin e Tesouro não são operações em bolsa sujeitas ao código 6015: Tesouro tem regime próprio de renda fixa; BTC depende do enquadramento/localização do ativo e não usa esse código. P&R 2026 p. 334: https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=334

ETF B3, FUNDO POR FUNDO
• GPUS11: B3 identifica “INVESTO GP ETF S&P 500 FUNDO DE ÍNDICE”, CNPJ 60.832.345/0001-33; índice S&P 500, carteira de ações, não ETF de renda fixa. Portanto 07/08 não se aplica; 07/06 se o fundo cumprir o enquadramento de entidade de investimento da Lei 14.754/2023. Página B3: https://sistemaswebb3-listados.b3.com.br/fundsListedPage/funds-main/19834/GPUS/ETF
• GOLD11: B3 identifica “TREND ETF LBMA OURO CLASSE DE ÍNDICE INVESTIMENTO NO EXTERIOR”, CNPJ 37.985.763/0001-49; a B3 informa que investe no ETF estrangeiro iShares Gold Trust (IAU). Não é ETF de índice de renda fixa; 07/08 não se aplica. 07/06 é o candidato PGD se satisfeita a qualificação de entidade de investimento, que não concluo só pelo nome/ticker. B3: https://sistemaswebb3-listados.b3.com.br/fundsListedPage/funds-main/5484/GOLD/ETF ; anúncio B3 sobre exposição via IAU: https://www.b3.com.br/pt_br/noticias/negociacao-8AE490C97640023D01766C932F6A4000.htm
• MUND11: B3 identifica “INVESTO FTSE GLOBAL ALL CAP FUNDO DE ÍNDICE”, CNPJ 69.122.962/0001-10; índice global de ações, não ETF de renda fixa. 07/08 não se aplica; 07/06 se confirmado como entidade de investimento. B3: https://sistemaswebb3-listados.b3.com.br/fundsListedPage/funds-main/28198/MUND/ETF
Conclusão comum: nenhum dos três é ETF de renda fixa (logo não 07/08). Os três são fundos de índice expostos a ações (GPUS, MUND) ou ouro/ETF de ouro (GOLD), e não fundos de índice de títulos de renda fixa. O código patrimonial específico a testar é 07/06, mas a condição fiscal “entidade de investimento” deve ser verificada no regulamento/documento do fundo ou declaração do administrador de cada CNPJ; o tipoBens não certifica individualmente essa condição. Assim, B3 deixa `etfs` nulo, uma omissão para os que se enquadram, mas não se deve gravar 07/06 sem confirmar o status por fundo. B3 descreve GPUS como ETF de ações; suas fichas de listagem confirmam que os três são fundos de índice.

AINDA A CONFERIR
• Rendimento de FI-Infra em Rendimentos Isentos: código patrimonial 07/10 está confirmado, mas Ajuda p. 113 menciona associação de rendimentos isentos somente para bens 07/02 Fiagro e 07/03 FII, sem listar 07/10. Não confirmado que se use 99 para distribuição de FI-Infra; conferir informe do administrador/Receita. App corretamente não inclui na soma sem confirmação (imposto_renda.js:134).
• Qualificação como entidade de investimento (Lei 14.754 art. 23/Resolução CMN 5.111) para GPUS11, GOLD11 e MUND11. Fontes B3 confirmam os fundos e sua exposição, não substituem evidência da qualificação fiscal individual.
• CNPJs: na primeira etapa, 32 não nulos passaram nos dígitos verificadores; CDII11, JURO11 e IFRI11 continuam sem CNPJ; não houve revalidação independente do vínculo de cada CNPJ com o fundo/companhia na CVM/B3 nesta segunda etapa.

COMPARAÇÃO DO APP — imposto_renda.js
• Confirmado sem divergência: ações 03/01 (:25); FII 07/03 (:25); Tesouro 04/02 (:28); BTC 08/01 (:28); dividendos 09 e FII 99 (:32, :135, :137); JCP 10 (:32, :133).
• DIVERGE ETF B3: `etfs` está null com candidato 07/06 (:26). Para GPUS11/GOLD11/MUND11, 07/08 está descartado; código 07/06 é condicional à confirmação de entidade de investimento por fundo.
• DIVERGE FI-Infra/Fiagro: `fiInfra` null (:29); `ehInfra` agrupa por palavras `infra|fiagro` (:31). O PGD separa FI-Infra 07/10 de Fiagro 07/02, então Fiagro rotulado assim no cadastro é direcionado à chave errada. Para CDII11, JURO11 e IFRI11 o mapeamento 07/10 ainda requer confirmar enquadramento dos fundos concretos.
• DIVERGE ETF exterior: null/candidatos 07/99 ou 04/99 (:27, :107); escolher 07/99 para cotas de fundos SPHQ/VOO pela classificação específica PGD, embora Manual MIR web tenha orientação geral 04/99.
• DIVERGE conta externa: classe caixa é ignorada genericamente (:88) e recebe aviso genérico 06/01 (:117), sem distinguir conta exterior não remunerada de aplicação remunerada.
• DARF: código 6015 para ganhos em bolsa confirmado; código não deve ser aplicado a BTC/Tesouro. O app deixa ativos sem regra como pendentes (:185-189), sem computar DARF para eles.

SÍNTESE JSON
{itens:[
{item:Ações

(sintese JSON cortada na transmissao; os itens acima sao o conteudo completo)

## FIM DO PARECER
