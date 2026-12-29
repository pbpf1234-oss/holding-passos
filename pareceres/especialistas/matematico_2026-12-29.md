# Prumo — motor de aporte por oportunidade (29/12/2026)

Ordem: `pareceres/motor_oportunidade/ORDEM.md` (pedido do dono: aporte olhando preço e oportunidade, mantendo só o teto por setor e por ativo). Sem commit; o CEO integra.

## O que foi feito (arquivos)
- `motor_aporte.js` (único motor do app e da simulação): verba por classe agora é **piso → meta → oportunidade**; peso do ativo × `(1 + 3 × força)`; campo `motivo` em cada compra; `auditoria.bandas` e `auditoria.oportunidade`; `rank[...].oportunidade`; opção `inp.semOportunidade`.
- `oportunidade_dados.js` → `oportunidade.json` (novo): lucro dos controladores 4 trimestres × 4 anteriores (CVM, trimestres seguidos), EBIT na mesma janela, fechamento de 12 meses atrás (cotação e ajustado por proventos). Ajuste oficial opcional em `oportunidade_ajustes.json` (recorrente do release; prevalece).
- `simular_dia25.ps1`: injeta `oportunidade.json`, coluna Motivo, `-SemOportunidade`.
- `testes/motor_oportunidade.test.js`: 12 testes (piso, oportunidade, banda máxima, jacaré e falsos sinais, travas, Papel, ETFs fixos, estrito, equivalência sem oportunidade, invariantes em carteira sintética e real, janela do `oportunidade_dados`). `node --test testes/`: 501 testes, 486 passam, 15 `todo` (já existiam), 0 falhas.
- Simulação antes × depois com R$ 50.000 e R$ 5.000: `pareceres/motor_oportunidade/simulacao.md`.

## Antes × depois (o que mudou de comportamento)
| Ponto | Antes | Depois |
|---|---|---|
| Verba por classe | proporcional à falta até a meta | piso da banda primeiro; resto completa a meta; classe com oportunidade pode passar da meta até o máximo da banda |
| Peso do ativo | qualidade³ × fator de risco | × `1 + 3 × força` (desconto ou boca de jacaré) |
| Motivo da compra | nenhum | `motivo` (piso da banda / oportunidade: … / completar a meta / sobra do aporte) |
| Quantidade fracionada (Tesouro/BTC) | `toFixed` (podia gastar até R$ 0,08 a mais que a verba) | arredonda para baixo; nunca gasta mais que a verba |
| Hoje, R$ 5.000 | Ações 34,95 / FIIs 21,94 / Intl 25,07 | Ações 35,54 / FIIs 23,14 / Intl 23,90 (todas dentro da banda) |

Oportunidades de hoje: boca de jacaré em BBDC3, EGIE3 e PSSA3; desconto forte em JSRE11 (P/VP 0,58), RBVA11, HSLG11, HGRE11. Falso sinal barrado: BBAS3, SAPR4, KLBN4, VALE3 (cotação cai, lucro cai).

## Para o CEO integrar no app (não toquei em `app.js`, `sw.js`, workflows)
1. `app.js` linha 194: passar `oportunidade: <conteúdo de oportunidade.json>` em `MotorAporte.planoAporte({...})`. Sem o arquivo = sem boca de jacaré (desconto ainda funciona, vem de `a.teto`/`val.pvp`). Adicionar `'oportunidade.json'` em `DADOS` do `sw.js`.
2. Mostrar `compra.motivo` (e `compra.oportunidade.texto`) na tela do plano.
3. Rodar `node oportunidade_dados.js` depois de `fundamentos.js` (por ex. no `fundamentos.yml`, mensal, e antes do robô noturno) para atualizar `oportunidade.json`; as cotações vêm de `cotacoes_longas.json` e o motor usa o preço ao vivo na comparação.

## Pontos de atenção (para o 06 e o Esquadro atacarem)
- Cortes calibrados por mim: lucro ≥ +10%, cotação ≤ −10%, ajustada < 0, EBIT > 0, desconto ≥ 5%, força = desconto ÷ 30% ou (lucro − cotação) ÷ 60%, multiplicador 3×. Nenhum vem do dono.
- **Recorrente:** a CVM não separa; o filtro é EBIT subindo (industrial). Banco/seguradora (BBDC3, PSSA3) não têm EBIT: só o lucro. Pedir ao Banco/Seguros o recorrente do release e gravar em `oportunidade_ajustes.json`.
- FIIs com P/VP < 1 são quase todos: a força da classe usa média ponderada para o bloco não ganhar extra sozinho.
- Piso primeiro muda a repartição só quando a verba é menor que a falta até a meta.
- Nenhuma meta, banda, teto, nota, consenso ou premissa foi alterado.

---

# Fase 3 (29/12/2026): correções pedidas pelo 06 e pelo Esquadro

Arquivos: `motor_aporte.js`, `oportunidade_dados.js`, `oportunidade_ajustes.json` (novo), `oportunidade.json` (regerado), `simulacao_oportunidade.js` (novo), `simular_dia25.ps1`, `testes/motor_oportunidade.test.js` (26 testes; `node --test testes/` com 0 falhas), `pareceres/motor_oportunidade/simulacao.md` (refeita). Nenhuma meta, banda, teto, nota, consenso ou premissa foi tocada.

| # | Pedido | Antes × depois |
|---|---|---|
| 1 | Falso sinal do EGIE3 | Antes: jacaré +29,7% (CVM, com R$ 1.268 mi de ganho único), EBIT +2,3% passava; compra R$ 2.436 (4,47% do teto de 4,5%). Depois: o EBIT precisa subir pelo menos metade do lucro e ser positivo; lucro por ação quando há diluição; ajustado oficial 9M26 +3,8% e por ação −2,7%: sem sinal. |
| 2 | Recorrente oficial | `oportunidade_ajustes.json`: EGIE3 (R$ 2.199 mi × ~2.118 mi, ajustado), PSSA3 (~2.560 × ~2.544, recorrente, +0,6%, último trimestre −14,3%), BBDC3 (20.970 × 18.136, +15,6%), cada um com fonte e páginas. Janela de 9 meses porque o 4T25/4T24 recorrente não está nos relatórios lidos (não estimei). PSSA3 e EGIE3 saem; BBDC3 fica. |
| 3 | FII só pelo P/VP | P/VP ≤ 0,90 e cobertura oficial ≥ 90% (`val.cobertura`), força × (cobertura − 80)/20; P/VP < 0,75 limita a 0,50; risco alto limita a 0,30; sem cobertura = sem oportunidade. JSRE11 1,00 → 0,50; HGRE11 0,87 → 0,50; HSLG11 0,90 → 0,30; RBVA11 0,90 → fora (cobertura 73%); HGLG11 (89%) e HGBS11 (72%) saem; HGCR11 0,27, XPML11 0,30, PMLL11 0,30. |
| 4 | Rótulo honesto | Rótulo "oportunidade" só se a compra subiu contra o mesmo plano sem oportunidade (calculado dentro do motor, campo `oportunidadeAumentou` e `deltaOportunidade`). Antes 19 FIIs rotulados sem mudar; depois só os que subiram. |
| 5 | Gradual | Passo: no máximo 2/3 do espaço até o teto por aporte, nunca abaixo do que compraria sem oportunidade (o motivo diz "passo do aporte"). BBDC3: R$ 1.882 (3,50% do teto de 3,5%) → R$ 1.255; o resto no aporte seguinte. |
| 6 | Pontos do Esquadro | BBDC3: força = maior(desconto 0,35; jacaré 0,27) + 25% da menor = 0,42 (a fórmula aparece em `oportunidade.formula`). ETFs: auditoria `etfsDivisao` mostra fatia real × alvo; a diferença fica abaixo de UMA cota do maior ETF do grupo (a regra da meia cota vale só na última gota); no aporte de R$ 5.000 o desvio de R$ 6,20 apontado vinha de cota inteira. Auditoria expõe `niveis` por ativo (0/1/2/sem aporte) e `papel` (subtotal e % dos FIIs: 26,9% com R$ 50.000). Piso: cenário hipotético com a Renda Fixa abaixo do mínimo e aporte de R$ 300 (a classe sobe de 5,6% para 10,9%). |
| 7 | Para o dono | "O dinheiro da oportunidade sai da folga das classes que ficam abaixo da meta, mas dentro da banda (Renda Fixa, Bitcoin e Internacional)." (frase na `simulacao.md` e em `auditoria.origemOportunidade`, que entra em `notas` do plano). |

Resultado R$ 50.000: Ações 34,89%, Renda Fixa 14,57%, Internacional 24,93%, FIIs 22,70%, Bitcoin 2,91%; sobra zero; Papel 26,9% dos FIIs; nenhuma violação de teto/setor/banda; Nível 0 sem compra. R$ 5.000: sobra zero, tudo dentro da banda. Conferido no Edge (`simular_dia25.ps1`, R$ 5.000): mesmos totais do node.

## Limites que continuam
- Janela de 9 meses para o recorrente; refazer com o 4T26 (fevereiro) e 12 meses.
- O corte de 90% de cobertura e o passo de 2/3 são calibragem minha para o 06/Esquadro atacarem; não vêm do dono.
- Não rodei `validar_dados.ps1` (não mexi em premissas nem valuation). `app.js` e `sw.js`: o CEO integra os campos novos (`motivo`, `oportunidadeAumentou`, `auditoria.niveis/papel/etfsDivisao/origemOportunidade`); o app só precisa servir `oportunidade.json` e `oportunidade_ajustes.json` não é lido pelo app.


## Fase 5 (29/12/2026): últimos ajustes (ordem do CEO)
**Antes × depois**
| Ponto | Antes | Depois |
|---|---|---|
| Janela do jacaré | ajuste de 9M26 × 9M25 disparava (BBDC3 força 0,42) | `janelaMeses = 12` obrigatório. Ajuste de 9 meses fica gravado, **não dispara** e só **veta** (EGIE3 −2,7% por ação, PSSA3 +0,6%). BBDC3: 4T25 e 4T24 recorrentes não estão nos relatórios lidos, então sem jacaré; fica só o desconto de 10,6% sobre o teto (força 0,35) |
| Cobertura de FII | campo `cobertura` do `carteira_dados.json` (resultado total) | só `oportunidade_ajustes.json → fiis[T].coberturaRecorrente` (%), com fonte e página; `null` = sem oportunidade |
| FIIs com oportunidade | JSRE11 0,50, HGRE11 0,50, PMLL11 0,30, XPML11 0,30, HGCR11 0,27, HSLG11 0,30 | só **HSLG11 114% (0,30, risco alto)** e **HGCR11 96% (0,27)** |
| Auditoria ETFs | — | linha na `simulacao.md`: o orçamento da classe vem antes da meia cota |

Cobertura recorrente gravada (fonte no JSON): HSLG11 114 (R$ 0,74 ÷ 0,65, nov/26); HGCR11 96 (0,96 ÷ 1,00, nov/26, p.2); HGLG11 88 (1,03 ÷ 1,17); HGRE11 89 (0,76 ÷ 0,85, p.8); PMLL11 86 (média 82/77/98, conta minha); HGBS11 84; RBVA11 75; XPML11 e JSRE11 `null` (piso de guidance / relatório não separa recorrente).
**Aporte de R$ 50.000:** sobem por oportunidade BBDC3 +R$ 287,54, HSLG11 +R$ 399,95, HGCR11 +R$ 533,22; Papel 27,34% dos FIIs; sobra R$ 0,00. **R$ 5.000:** BBDC3 +117,63 e HGCR11 +88,87; Papel 11,48%; sobra R$ 0,00. 28 testes de oportunidade verdes (`node --test testes/`: 502 passam, 0 falham). Dois testes novos (janela de 9 meses; FII só com cobertura recorrente).
**Limites:** HSLG11 114% cai para cerca de 100% após 31/01/2027 (devolução de São José dos Pinhais); HGCR11 usa o "distribuível" que o Lastro trata como recorrente (receita não recorrente de R$ 14,8 mi em 12 meses fica fora); página do HSLG11 não registrada pela Rota; PMLL11 86% é média minha. Refazer com 4T26 (fev/2027). Não rodei `validar_dados.ps1` (não mexi em premissas). `app.js` não alterado.

## FIM DO PARECER
