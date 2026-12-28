# Ataque dos EUA a Cuba: efeito nos FIIs de papel (Lastro, `fii-papel`, 28/12/2026, ~07h30 BRT)

Cobertura (todos radar, saldo R$ 0,00): **HGCR11, AFHI11, KNSC11 (IPCA) e KNCR11 (CDI)**.
Base de fatos: ficha do Arauto (`noticias_guerra_cuba_2026-12-28.md`) e quadro do Rigel (`precos_guerra_cuba_2026-12-28.md`). Não busquei notícias.
**Preço dos 4 fundos = fechamento de 23/12/2026, antes do ataque.** A B3 abre às 10h. Nenhum número aqui mede ainda o efeito do ataque no preço dos fundos.

## Resposta curta
**O ataque, do jeito que foi (limitado, sem bloqueio naval, petróleo parado), quase não muda nada nos quatro fundos.** FII de papel é um "empréstimo imobiliário brasileiro": recebe juros + IPCA ou CDI de devedores daqui (shoppings, galpões, lajes, loteamentos, home equity). Nenhum dos quatro tem devedor, imóvel ou receita ligada a Cuba, ao Caribe ou aos EUA (procurado nos relatórios gerenciais e nas listas de CRI gravadas em `analises/<T>.json`). O único caminho real seria indireto: **petróleo → IPCA e juros no Brasil → marcação dos CRI e dividendo**. Hoje esse caminho está parado (Brent fev/27 a US$ 90,77, −0,03%; WTI US$ 81,05, +0,15%; dólar offshore R$ 5,6483, +0,05%; quadro do Rigel, 06h41 BRT). Só uma escalada que leve o petróleo e o dólar para cima de verdade mexeria nisso, e mesmo assim com efeito **médio** e com sinais opostos (um pouco mais de dividendo nos fundos de IPCA, mas cota patrimonial menor).

## Fatos que uso (fonte e data)
| Dado | Número | Fonte |
|---|---|---|
| Selic meta | 13,75% a.a. | BCB SGS 432 (quadro Rigel, 28/12) |
| CDI diário | 0,050788% (21–23/12) ≈ 13,65% a.a. | BCB SGS 12, consultado 28/12 |
| IPCA mensal | ago −0,32%; set +0,82%; out +0,14%; nov +0,36% | BCB SGS 433, consultado 28/12 |
| NTN-B 2032 / 2035 | IPCA+7,39% / 7,37% | Tesouro Transparente, 23/12 (minha memória, parecer do Cupom) |
| Treasury 10 anos | 5,04% (24/12) | Tesouro dos EUA (quadro Rigel) |
| DI futuro / curva Brasil | **sem dado** (B3 fechada) | quadro Rigel |
| VP de nov/26 | HGCR11 R$ 98,74; AFHI11 R$ 96,49; KNSC11 R$ 8,873; KNCR11 R$ 102,40 | informes mensais CVM no Fundos.NET (ids 1413833, 1409047, 1410951, 1410966) |
| Preço 23/12 | HGCR11 88,87; AFHI11 93,49; KNSC11 8,43; KNCR11 104,10 | Yahoo (quadro Rigel) |
| Documento novo dos 4 fundos depois de 26/12 | **nenhum** (última entrega: KNSC11 AGO 22/12; AFHI11 segue sem gerencial de nov) | Fundos.NET, consultado 28/12 ~07h |

## Por que o efeito é pequeno (os 4 canais, um a um)
1. **IPCA via combustível (o "ganho de correção").** Os CRI de IPCA corrigem com **2 meses de atraso** (AFHI11 e Kinea dizem isso nos relatórios). Se a gasolina subisse no Brasil em janeiro, o efeito apareceria no dividendo de **março/abril de 2027**. Hoje não há aumento: o petróleo não se mexeu e preço de bomba no Brasil depende de decisão da Petrobras (assunto do Abismo). **Fato:** nada mudou. **Conta minha, só para dar ordem de grandeza:** cada +0,2 p.p. de IPCA num mês dá cerca de R$ 0,14/cota a mais uma vez no HGCR11 (72% do PL em IPCA × 0,2% × VP 98,74), R$ 0,13 no AFHI11 (67% do PL), R$ 0,010 no KNSC11 (57,8% do PL) e quase nada no KNCR11 (0,1% do PL).
2. **CDI/Selic.** KNCR11 tem ~99% do PL atrelado ao CDI (CRI CDI 91,4% + LCI 1,5% + caixa 6,8%; relatório nov/26 id 1407672). Uma escalada que adie os cortes da Selic **ajuda** o KNCR11 (renda por cota fica onde está por mais tempo: cada ponto de Selic vale ~R$ 0,08 a 0,09/mês, cálculo meu de 26/12). No cenário base, nada muda no Copom.
3. **Juros reais e marcação a mercado (MtM).** Os fundos de IPCA marcam os CRI pela NTN-B + spread. Se o susto fizer a NTN-B subir, a cota patrimonial cai um pouco (é contábil; o dividendo não depende disso). Conta minha: +0,20 p.p. na NTN-B tira ~0,5% do VP do KNSC11 (duration IPCA 4,2 anos × 57,8% do PL ≈ R$ 0,04/cota) e no máximo ~0,5% do HGCR11 (usei o prazo médio de 3,7 anos como teto, a duration é menor e não é publicada). Num choque de +1,0 p.p.: KNSC11 −2,4% do VP (R$ 0,21), HGCR11 até −2,7% (≤ R$ 2,6), AFHI11 ordem de −3% a −4% (duration de 4–7 anos por papel, média não publicada).
4. **Crédito (spread e inadimplência).** Inadimplência de CRI vem de juro alto por muito tempo e de economia fraca, não de um bombardeio no Caribe. Os devedores são brasileiros: HGCR11 Mega Moda 6,6%, Almeida Jr. 10,4%, JFL 9,4%; AFHI11 GARE/Atacadão ~5,3%; KNSC11 Creditas 8,4%; KNCR11 Brookfield ~18,7% (relatórios nov/out 26). O único item "de turismo" é o **CRI Hilton Copacabana no KNCR11, R$ 100 mi = 0,8% do PL** (relatório nov/26): hotel no Rio, nada a ver com Cuba. O spread de crédito só abriria numa escalada com fuga de risco global.

## Ativo por ativo

### HGCR11 (Pátria, IPCA 82% da carteira de CRI)
1. **Efeito:** quase não muda.
2. **Caminho:** IPCA (correção com 2 meses de atraso) e NTN-B (marcação). Nada de Caribe/EUA na carteira (42 CRI + 4 operações estruturadas, relatório nov/26 id 1407802).
3. **Quanto pesa:** base = pequeno (zero hoje). Escalada (petróleo a US$ 110, dólar e juros para cima): **médio** e com sinais opostos: dividendo um pouco maior 2 meses depois (≈ R$ 0,14/cota por +0,2 p.p. de IPCA), VP menor pela marcação (até −2,7% num choque de +1 p.p. na NTN-B). O colchão de R$ 1,70/cota (reserva + inflação acruada) segue intacto.
4. **Recomendação/teto:** **não muda** (consenso 5%, P/VP 0,900, trava com folga de 10%). Proposta: nenhuma.
5. **Oportunidade/risco:** se a B3 abrir em pânico e o HGCR11 cair sem motivo de crédito, o P/VP desce (a R$ 85 ficaria em 0,86, conta minha) e o teto de 5% compraria mais barato no dia 25/01; **não é ordem**, o plano do motor decide. Risco: a NTN-B subir e o VP de dez vir menor, o que aproxima o preço do VP sem a cota ter "ficado cara".
6. **Vigiar:** NTN-B 2032 acima de 7,8% (hoje 7,39%); preço abaixo de R$ 85 sem documento novo de crédito; IPCA de dez (sai em jan) e combustível na bomba.
7. **Não confirmado:** duration média da carteira (o fundo não informa; procurado no relatório nov/26 e no informe 11/26); preço de hoje (B3 fechada).

### AFHI11 (AF Invest, IPCA 72,9% da carteira de CRI)
1. **Efeito:** quase não muda.
2. **Caminho:** igual ao HGCR11 (IPCA e NTN-B). Devedores de varejo essencial e residencial no Brasil (Atacadão/Mateus/Assaí, loteamentos); nada no exterior (relatório out/26 id 1393357).
3. **Quanto pesa:** base pequeno. Escalada: médio; o fundo é o mais sensível à marcação dos quatro (duration por papel de 4 a 7 anos) e o de **menor liquidez (R$ 1,0 mi/dia)**: num dia de pânico a cota pode cair mais que os pares só por falta de comprador.
4. **Recomendação/teto:** **não muda** (consenso 2%, P/VP 0,969, folga de só 3%). Proposta: nenhuma. O ponto fraco continua sendo a cobertura de 81% (out) e o risco de corte para R$ 0,90–0,95 em jan/27 pelo IPCA baixo de out+nov, que **não tem nada a ver com Cuba**.
5. **Oportunidade/risco:** queda de preço por falta de liquidez sem notícia de crédito aumenta a folga da trava; risco é o relatório de nov (atrasado) trazer cobertura fraca no mesmo momento de mercado nervoso.
6. **Vigiar:** saída do relatório gerencial de nov no Fundos.NET; preço abaixo de R$ 91,67 (0,95 do VP); volume diário.
7. **Não confirmado:** relatório de nov/26 (não saiu até 28/12, Fundos.NET consultado); duration média e LTV médio (o fundo não informa).

### KNSC11 (Kinea, IPCA 57,8% / CDI 35,2% do PL)
1. **Efeito:** quase não muda.
2. **Caminho:** metade IPCA (correção + marcação, prazo médio 8,0 anos, duration IPCA 4,2), um terço CDI. Devedores brasileiros (Creditas home equity 8,4%; SuperFrio 1,5%, que usa diesel/energia, peso pequeno). Nenhuma exposição externa (relatório nov/26 id 1407678).
3. **Quanto pesa:** base pequeno. Escalada: médio; o fundo é misto, então a escalada se compensa em parte (IPCA e CDI mais altos sobem a renda; NTN-B mais alta derruba o VP ≈ R$ 0,21/cota num choque de +1 p.p.). A reserva fina (R$ 0,05/cota) já era o risco antes do ataque.
4. **Recomendação/teto:** **não muda** (consenso 3%, AGUARDAR, preço acima do máximo de R$ 8,16 = 0,92 do VP). Proposta: nenhuma.
5. **Oportunidade/risco:** se o preço cair para R$ 8,16 ou menos sem notícia de crédito, a condição da mesa 04 para subir a 4% fica perto; risco: corte do dividendo para R$ 0,07 em jan/fev pelo IPCA defasado (fato do calendário, não da guerra).
6. **Vigiar:** preço ≤ R$ 8,16; NTN-B longa; aviso de rendimento de dez (fim de dez/início de jan).
7. **Não confirmado:** watchlist (o fundo não publica; procurado no relatório, informe e planilha de fundamentos da Kinea).

### KNCR11 (Kinea, ~99% CDI)
1. **Efeito:** quase não muda; se algo, **ajuda levemente** num cenário de escalada.
2. **Caminho:** CDI. Escalada com petróleo e dólar em alta tende a segurar a Selic em 13,75% por mais tempo, o que mantém o dividendo (~R$ 1,00) por mais meses. Sem exposição externa; Hilton Copacabana 0,8% do PL; Brookfield ~18,7% (risco de concentração já conhecido, sem relação com Cuba).
3. **Quanto pesa:** base nulo. Escalada: pequeno a médio a favor (adiar 1 ponto de corte = ~R$ 0,08–0,09/cota/mês preservados, conta minha de 26/12).
4. **Recomendação/teto:** **não muda: trava automática segue ligada.** P/VP = 104,10 ÷ 102,40 = **1,017** pelo VP oficial de nov; pela cota patrimonial diária do site da Kinea de 22/12 (R$ 103,27, fonte gestora, não é o informe CVM) daria 1,008. Destrava com preço ≤ R$ 102,40 (VP de nov) até sair o VP de dez em janeiro.
5. **Oportunidade/risco:** **não fica mais perto de abrir.** Ao contrário: fundo de CDI é o "porto seguro" do papel num dia de medo; se houver fuga para segurança, a procura sobe e o prêmio sobre o VP pode até aumentar. Risco: nenhum novo.
6. **Vigiar:** preço ≤ R$ 102,40; VP de dez (informe mensal em meados de jan); Copom de janeiro.
7. **Não confirmado:** VP oficial de dez/26 (sai em jan/27).

## Quem fica mais perto de P/VP < 1?
**HGCR11, AFHI11 e KNSC11 já estão abaixo de 1** (0,900 / 0,969 / 0,950) e o ataque não muda isso. **O único travado é o KNCR11 (1,017), e o ataque não o aproxima da abertura**: se algo, o medo puxa dinheiro para fundo de CDI. Num dia de venda generalizada de FIIs na abertura, quem mais pode ganhar "folga" é o AFHI11 (pouca liquidez) e o HGCR11 (maior desconto), mas a queda precisa vir **sem motivo de crédito** para ser oportunidade; e quem decide entrar é o plano do motor no dia 25, não o susto do dia.

## Cenário de escalada (opinião, não fato)
Gatilhos que mudariam a leitura: bloqueio naval no Caribe/Estreito da Flórida, retaliação cubana com resposta "muito mais forte" dos EUA, envolvimento de navios russos, **Brent acima de US$ 100 por vários dias** e dólar acima de R$ 6. Aí o caminho seria: petróleo → IPCA esperado mais alto → Copom adia cortes → DI e NTN-B sobem → fundos de IPCA perdem VP no curto prazo e ganham dividendo 2 meses depois; KNCR11 segura o dividendo. Mesmo assim, **nenhuma razão para mexer no consenso agora**: o peso do papel no bloco de FIIs (≤ 40%) e os tetos (5/2/3/0) já são baixos, e nada disso é "o bicho pegou" de crédito.

## Propostas à mesa 04 / Comitê
- **Nenhuma mudança** de recomendação, teto, consenso ou plano de aporte nos quatro.
- Proposta de vigilância (não de regra): se a NTN-B 2032 passar de 7,8% e o IFIX-CRIs cair abaixo de 0,90 de P/VP, reabrir no Comitê a conversa de deslizar o bloco de 70/30 para até 60/40 a favor do papel (gatilho que já estava na minha memória, `conhecimento/fii-papel.md`).

## O que não consegui confirmar (e onde procurei)
- Preço de hoje dos 4 fundos e curva de juros do Brasil: B3 fechada até 10h (quadro do Rigel).
- Peso oficial da gasolina/diesel no IPCA: API do IBGE (SIDRA) fora do ar às ~07h20 de 28/12; não usei número.
- Duration média de HGCR11 e AFHI11: os fundos não informam (relatórios nov/26 e out/26, informes mensais).
- Relatório gerencial de nov/26 do AFHI11: não saiu (Fundos.NET, 28/12).
- VP de dez/26 dos 4 fundos: sai em jan/27.

```json
{
  "data": "2026-12-28",
  "especialista": "fii-papel",
  "evento": "ataque dos EUA a Cuba",
  "ativos": [
    { "ticker": "HGCR11", "efeito": "quase nao muda", "pesoBase": "pequeno", "pesoEscalada": "medio", "recomendacao": "sem mudanca", "tetoExposicaoPct": 5, "pvp": 0.900, "gatilho": "NTN-B 2032 > 7,8% ou preco < R$ 85 sem noticia de credito", "fontes": ["Fundos.NET id 1407802", "Fundos.NET id 1413833"] },
    { "ticker": "AFHI11", "efeito": "quase nao muda", "pesoBase": "pequeno", "pesoEscalada": "medio", "recomendacao": "sem mudanca", "tetoExposicaoPct": 2, "pvp": 0.969, "gatilho": "relatorio gerencial de nov; preco <= R$ 91,67", "fontes": ["Fundos.NET id 1393357", "Fundos.NET id 1409047"] },
    { "ticker": "KNSC11", "efeito": "quase nao muda", "pesoBase": "pequeno", "pesoEscalada": "medio", "recomendacao": "sem mudanca", "tetoExposicaoPct": 3, "pvp": 0.950, "gatilho": "preco <= R$ 8,16; aviso de rendimento de dez", "fontes": ["Fundos.NET id 1407678", "Fundos.NET id 1410951"] },
    { "ticker": "KNCR11", "efeito": "quase nao muda (leve ajuda na escalada)", "pesoBase": "nulo", "pesoEscalada": "pequeno a medio a favor", "recomendacao": "sem mudanca (trava P/VP > 1)", "tetoExposicaoPct": 0, "pvp": 1.017, "gatilho": "preco <= R$ 102,40 ou VP de dez", "fontes": ["Fundos.NET id 1407672", "Fundos.NET id 1410966"] }
  ]
}
```
## FIM DO PARECER
