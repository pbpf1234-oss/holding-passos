# Ordem v3: renda fixa pela estrategia anticiclica (decisoes do dono, 29/12/2026 16h18)

Le antes: `ORDEM.md`, `cupom_v2.md`, `advogado_v2.md`, `01_POLICY.md` secao 3.

## O que o dono decidiu (resumo fiel das palavras dele)
1. **Vencimento do Tesouro:** NAO e "o que mais falta na divisao" nem "o de maior taxa". E o que, naquele momento, a casa acredita ser o melhor para a estrategia anticiclica, pelo macro: pegar o titulo **mais volatil ou menos volatil** conforme o ponto do ciclo em que achamos que o mercado esta. A sugestao de divisao fixa entre vencimentos **nao vale**.
2. **CDB com FGC: aceito.** O dono diz que nunca vai ter R$ 250 mil num banco, entao a garantia nao e problema para ele. **Nao** adotou limite de 25% por banco.
3. **Pos-fixado anticiclico:** taxas de 140%-150% do CDI aparecem quando a Selic esta muito baixa ("ninguem quer pos-fixado"). E a hora de pegar e segurar, porque a Selic e ciclica. Exemplo dele: Selic 8%, 150% do CDI = 12%; quando a Selic chegar a 13%, o mesmo titulo paga 19,5%. **O vencimento precisa passar da alta esperada:** se a casa acha que a Selic sobe dentro de 3 anos, CDB de 5 anos. Nao serve um que vence antes da alta.
4. **Corte do IPCA+ (6,5%, 7,5% ou meio-termo): o dono NAO escolheu.** Nao registre como decidido. Proponha como ele sairia desta mesma logica anticiclica.

**Nao muda:** meta da classe (15%, banda 10-20%), RF so Tesouro/AAA com FGC, rebalanceamento so por aporte, nenhuma compra feita por agente, metas e limites so o dono muda.

## O que entregar (`pareceres/renda_fixa/cupom_v3.md`)
A. **Regra reescrita** com as 4 decisoes acima: em cada compra dizer (a) em que ponto do ciclo achamos que estamos, (b) por que (so fonte oficial: Copom/ata, Focus, curva do Tesouro, IBGE), (c) o que faria mudar de ideia, (d) o que acontece se a previsao errar (perda de marcacao, custo de oportunidade).
B. **Escolha do vencimento pelo ciclo:** tabela simples para o dono: ponto do ciclo x titulo (mais ou menos volatil: Selic, pre curto/longo, IPCA+ 2032/2040/2050) x por que.
C. **Pos-fixado/CDB:** como achar o vencimento que passa da alta esperada; comparar o CDB com o Tesouro de prazo parecido, **ja com IR**; mostrar liquidez e saude do banco (fonte publica: Banco Central / balanco); CDB vendido antes do prazo depende do banco.
D. **Corte do IPCA+:** proposta derivada da logica anticiclica (nao decidida), com o porque.
E. **Limites da politica:** a secao 3 do `01_POLICY.md` diz "Selic/CDI so para reserva tatica (ate ~5% do patrimonio)" e "nao concentrar em pos-fixado enquanto IPCA+ pagar acima de 6,5%". **Diga se isso trava a estrategia do item 3 e o que precisaria mudar** — sem mudar nada: mudar a politica e decisao do dono.
F. O que ja estava pronto no v2 (aviso de marcacao, custodia, faixas de empate) continua; diga so o que muda.
G. Bloco ```json so se algo mudar para o motor; senao diga "sem mudanca no motor".

Fonte e data em cada numero, o que nao foi confirmado, e terminar com `## FIM DO PARECER`. Depois o 06 (Advogado do Diabo) revisa antes de entrar no motor. Firecrawl proibido: use WebFetch/WebSearch.
