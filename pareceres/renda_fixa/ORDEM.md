# Ordem: diversificar o Tesouro entre vencimentos, com regra anticiclica e macro (pedido do dono, 29/12/2026)

Palavras do dono (resumo fiel): diversificar o Tesouro entre os vencimentos (hoje tudo vai para o IPCA+ 2032); regra anticiclica: conforme a taxa estiver melhor, alongar; o estudo macro (probabilidade de os juros subirem ou cairem) pesa na escolha, para aproveitar tambem a marcacao a mercado ("a renda fixa pode ser usada tambem nesse sentido... rentabilidade muito acima com a marcacao a mercado").

**Nao muda:** meta da classe (15%, banda 10-20%), RF so Tesouro/AAA com FGC, rebalanceamento so por aporte (venda e decisao do dono; nenhum agente envia ordem). O teto de 10% por ativo continua para 2040/2050 (so o 2032 e isento, decisao do dono 26/12).

Dado do dono (prints do BTG, hoje 13h19): IPCA+ 2032 7,39% PU 3.225,59; 2040 7,32% PU 1.845,39; 2050 7,23% PU 933,31. Confirmar na fonte oficial (Tesouro Transparente / pagina do Tesouro Direto). Hoje: `politicaRF` manda 100% ao vertice de maior taxa; `premissas.json` -> `pesoRF` = 1 no 2032 e 0 nos demais; o 2050 nao esta cadastrado.

## Parte A (URGENTE: o dono pode aportar hoje)
No plano de R$ 900 de hoje o Tesouro recebe R$ 247,09. Diga em qual(is) vencimento(s) vai, com fracao que o Tesouro Direto aceita (minimo 1% do titulo e o valor minimo de compra), e o porque em 3 linhas.

## Parte B (regra completa)
1. Divisao-alvo entre vencimentos (ex.: % 2032 / 2040 / 2050) e como ela desliza com a taxa: quando alonga, quando encurta, com limites (duracao maxima).
2. Ajuste macro LIMITADO, so com fonte oficial (Copom/ata, Focus, curva do Tesouro, IPCA do IBGE): probabilidade de juros subir/cair, quanto isso move a divisao (no maximo X pontos) e o que faria mudar de ideia. Previsao de juro erra: dizer o risco.
3. Marcacao a mercado: sensibilidade de preco por vencimento (+-1 ponto de juro real), e um AVISO ao dono quando o ganho de marcacao ficar grande (com IR regressivo e custo B3), dizendo que vender e decisao dele. Comparar com a conta da outra sessao: +1 ponto = -5,1% (2032), -11,9% (2040), -19,7% (2050); -1 ponto = +5,4%, +13,6%, +24,8%.
4. Bloco ```json para o motor: `pesoRF` por titulo (somando 1) e, se precisar, cadastro do IPCA+ 2050 (ticker, vencimento, preco do Tesouro Transparente).

Gravar `pareceres/renda_fixa/cupom.md` (fonte e data em cada numero, o que nao foi confirmado), terminando com `## FIM DO PARECER`. Depois o 06 revisa e o CEO aplica.

## Complemento (dono, 29/12/2026 13h25): a regra anticiclica vale para a renda fixa TODA
Palavras do dono (resumo fiel): olhar tambem prefixado e pos-fixado; com a Selic muito baixa, aproveitar pos-fixado que pague 140%-150% do CDI; quando a expectativa for de queda da taxa, aproveitar a marcacao a mercado.

Regras ja anotadas do dono para casar (`01_POLICY.md` secao 3 e radar de RF): pos-fixado (Tesouro Selic ou CDB >= 100% do CDI) para reserva e caixa de oportunidade; prefixado com Selic no topo ou caindo, prazo maximo 5-7 anos; IPCA+ >= 6% bom e >= 7% janela rara (alongar); premio minimo 110% do CDI em CDB e 1,5-2 pontos acima do Tesouro de prazo parecido em IPCA+ privado; so emissor com FGC.

Acrescentar na Parte B:
5. **Regra anticiclica completa** (pos x pre x IPCA+) por cenario, com uma **tabela simples para o dono**: cenario de Selic e juro real (ex.: Selic alta e caindo / alta e parada / baixa / subindo) x o que comprar (indexador, prazo, taxa minima a exigir).
6. Cuidados: comparar sempre a **taxa final liquida de IR e contra a inflacao** (150% de um CDI baixo pode render pouco); taxa muito acima do normal costuma vir de banco menor (emissor, FGC e limite, prazo, liquidez); pos-fixado quase nao ganha com queda de juros (marcacao vem do pre e do IPCA+); CDB vendido antes do prazo depende do banco.
7. Oferta de CDB/LCI/LCA no BTG: dizer se ha fonte publica que a casa consegue ler sozinha ou se depende de print do dono.
