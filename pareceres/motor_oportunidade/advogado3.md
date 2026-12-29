# Advogado do Diabo (06): motor de aporte por oportunidade, conferência final (Fase 5, 29/12/2026)

Só apontei; não mudei código, premissas, nota, teto, consenso nem plano, e não fiz commit.

**O que li:** `ORDEM.md` (Fase 5), `oportunidade_ajustes.json` inteiro, `simulacao.md` refeita, o trecho de oportunidade do `motor_aporte.js` (linhas 80 a 112) e o `consenso` do HSLG11 em `carteira_dados.json`. Rodei `node --test testes/motor_oportunidade.test.js`: **28 de 28 passam**. Não rodei de novo a simulação.

## 1. Boca de jacaré só com 12 meses: **resolvido**
- `oportunidade_ajustes.json` exige `janelaMeses = 12`; EGIE3, PSSA3 e BBDC3 estão gravados com 9 e **não disparam jacaré**. A nota do BBDC3 diz por quê (4T25 e 4T24 recorrentes não estão nos relatórios lidos).
- BBDC3 ficou só com o desconto sobre o preço-teto: força 0,35 e compra de R$ 1.254,72 com R$ 50.000 (R$ 967,18 antes). Passo de 2/3 do espaço mantido. Coerente.
- Quando o ajuste de 9 meses é ignorado, a base volta a ser a CVM de 12 meses. Isso não reabriu o falso sinal: EGIE3 e PSSA3 aparecem como "a alta não se confirma" (só vetam) e BBDC3 como "sem dado". Nenhuma ação tem jacaré na simulação.
- Pequena ressalva: a nota do "motivo" diz "janela de 12 meses completa ainda nao existe", o que é verdade e deve ficar até o 4T26 (fev/2027).

## 2. FII só com cobertura recorrente oficial: **resolvido, com um ponto de fonte**
- O motor agora lê `fiis.<TICKER>.coberturaRecorrente`; o campo `cobertura` do `carteira_dados.json` não conta mais. Sem número oficial = sem oportunidade.
- Saíram: JSRE11 e XPML11 (sem número oficial, como o Esquadro pediu), HGRE11 (89%), PMLL11 (86%), HGLG11 (88%), HGBS11 (84%), RBVA11 (75%). Isso fecha o furo 1 e o degrau do furo 2 da minha rodada anterior: nenhum FII passa por cobertura "total".
- Entram só HGCR11 (96%, p.2, Fundos.NET 1407802) e HSLG11 (114%).
- **Ponto de fonte do HSLG11:** a página está como "pagina nao registrada pela Rota". A ordem pede "fonte e página"; sem página, o número não pode ser conferido por terceiro. HGCR11 tem página; HSLG11 não.
- **Ponto menor:** o corte de 90% continua um degrau (HGRE11 89% e PMLL11 86% fora, HGCR11 96% dentro). Com dado recorrente real o efeito é aceitável; já não decide por arredondamento da cobertura total.

## 3. HSLG11 entrando como oportunidade (força 0,30) contradiz o que eu disse? **Sim, em parte**
O que eu disse (`HSLG11_advogado.json` e `advogado.md`): armadilha provável por P/VP sozinho; teto de 1 a 2%; o Comitê avalia se bloqueia. O que o motor faz agora: **multiplica por 3,5 a compra** (R$ 159,98 → R$ 559,93 com R$ 50.000; +R$ 399,95), com o rótulo "oportunidade".

- **Não fura teto.** Posição de hoje: 1 cota (R$ 79,99). Depois da compra fica em ~R$ 640 de R$ 55.698 pós-aporte (~1,15%), abaixo do teto de 2% do consenso. Em reais, não é grande (0,8% do aporte).
- **Mas contradiz o espírito do que o 06 e a 04 deixaram aberto:**
  1. O `consenso` do HSLG11 é **risco alto**, "evento binário até fev/27": 10,7% da ABL sai em 31/01/2027, Contagem (18% da ABL) tem a Casas Bahia em recuperação judicial, dívida de 20,5% do ativo, liquidez de R$ 1,2 mi/dia. O próprio consenso diz que cai a 1% se Contagem sair.
  2. A cobertura de **114%** (R$ 0,74 contra R$ 0,65) é de **antes** da devolução do imóvel; a ressalva gravada no ajuste admite que cai para ~100% a partir de 31/01/2027 (guidance R$ 0,60 a 0,65). O motor usa o número bom e ignora a ressalva que está no mesmo registro.
  3. O P/VP de 0,73 usa um valor patrimonial de antes da recuperação judicial do inquilino: o "desconto de 27%" é o que o Comitê ainda não testou.
  4. A regra nova diz "sem dado oficial conferível, sem oportunidade", e a página do dado não existe.
- A trava "risco alto limita a força a 0,30" trata o risco como um **dimmer**, mas aqui ele é um evento com data (31/01) e decisão pendente do Comitê. Usar o aporte de hoje para dobrar a posição antes dessa data é o oposto de "o Comitê avalia".

## Veredito
Os itens 1 e 2 estão resolvidos e nada abriu risco de teto, banda, Papel (27,3%), Nível 0 ou ETFs; a nota dos ETFs (orçamento da classe antes da meia cota) está na `simulacao.md`. O único furo que sobra é o HSLG11: pequeno em reais, mas **contradiz um item que o próprio Comitê deixou em aberto** e se apoia em número sem página. A correção é de uma linha: **HSLG11 fica de fora da oportunidade enquanto o consenso estiver em risco alto com evento até fev/27** (compra volta ao "completar a meta", ~R$ 160 com R$ 50.000), ou então só entra depois que o Comitê decidir e a Rota gravar a página. Os R$ 400 que sobram vão automaticamente para os outros ativos pelo motor; não precisa mexer em teto.

**NÃO PUBLICAR: HSLG11 (risco alto, evento binário em 31/01/2027, cobertura de 114% anterior à saída do imóvel e sem página) não pode entrar como oportunidade antes do Comitê decidir; tirando só esse ativo, o resto do motor pode ir.**
