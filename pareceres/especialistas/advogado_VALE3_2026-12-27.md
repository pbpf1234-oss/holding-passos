# Advogado do Diabo (06) — contraponto pontual na VALE3 (27/12/2026)

Ordem do CEO: atacar a proposta da Mesa 03 (LPA normalizado R$ 5,08 = mediana de 10 anos da DFP). Não é o Comitê inteiro. Não editei `premissas.json` nem `carteira_dados.json`; sem commit.

## Veredito: **ACEITO** o LPA de R$ 5,08 e o teto de exposição de 3%. **CALIBRA** dois trechos do texto da 03 (abaixo), sem mudar nenhum número.

## 1. A mediana de 10 anos é uma normalização honesta?
Refiz as contas a partir de `fundamentos/VALE3.json` (CVM, DFP 2016–2025) e do motor (`valuation.ps1`, função `DcfAcao`):
- Mediana dos 10 LPAs reportados = (4,95 + 5,21) ÷ 2 = **5,08**. Confere.
- Rodei o DCF do motor com LPA 5,08, VPA 45,79, ke 15%, gIni 2%, g 3%: **R$ 32,30**; × 0,75 = **R$ 24,22**; Graham = **R$ 72,34**. Confere com a tabela da 03.
- **O número é conservador, não generoso.** O LPA de cada ano foi calculado com o número de ações da época (mais de 5 bi nos primeiros anos; 4,256 bi hoje, depois das recompras). Pondo o lucro dos controladores de cada ano sobre as ações de hoje, a mediana sobe para ~R$ 6,15. Ou seja, a 03 deixou ~17% de folga.
- **Cobre/níquel:** o ciclo 2016–2025 é quase todo minério de ferro. O cobre cresce (guidance 2027: 385–405 kt), mas o níquel acabou de levar impairment de US$ 3,5 bi (4T25) e deu EBITDA de só US$ 98 mi no 3T26 (conhecimento da Hematita, release 3T26 lido inteiro). Não há razão para pôr um prêmio de cobre no LPA agora.
- **Samarco/Brumadinho:** a janela pega Brumadinho (2019, LPA −1,29) mas **não pega Mariana/Samarco (2015)**. Com 2015 (prejuízo grande), a mediana de 11 anos cairia para ~4,95. Efeito: teto de R$ 24,22 para ~R$ 23,43. Irrelevante para a decisão.
- **Fragilidade que aceito mesmo assim:** os dois últimos anos reportados já estão abaixo da mediana (7,39 em 2024; 3,24 em 2025, esse com o início do impairment no 4T25) e o minério está em US$ 87–89/t com Simandou chegando. Dá para argumentar que o "normal" de hoje é menor que 5,08. Mas o piso de 25% de margem de cíclica já cobre esse risco, e abaixo disso eu estaria inventando um número.
- **Teste de robustez (o ponto central):** com LPA 4,95 o preço máximo é R$ 23,43; com 5,08, R$ 24,22; com o 6,13 antigo, R$ 30,66; com o 7,29 "recorrente" (estimativa de câmbio), DCF R$ 50,35 e preço máximo ~R$ 37,76. **Em todos os cenários o preço máximo fica abaixo da cotação de R$ 55,10.** A recomendação AGUARDAR não depende da escolha entre 5,08 e 7,29. Por isso não vale brigar pelo número: aceito o mais conservador e documentado.
- A 03 também acertou em **não gravar o LPA contábil de R$ 0,54**: ROE 12m = 1,2% fica abaixo do `gIni` de 2% e o motor para por erro. E acertou em descartar a média 2021–2025 (R$ 12,93), que embute o pico do minério.

## 2. Dividend trap?
**Não é armadilha de dividendo, mas o texto da 03 conta a história errada.**
- A 03 escreve "dividendo menor (DY 3,7%)" e usa DPA R$ 2,03. Esse R$ 2,03 é **um semestre só** (JCP 1,5687 + dividendo 0,4620, ex 12/08/2026). A própria Hematita registrou em 26/12 (conhecimento, RI vale.com) que os dois últimos pagamentos somam **R$ 5,61 (≈10,2% de DY em 12 meses)**, porque o anterior foi de R$ 3,5818 (comunicado de 27/11/2025). O "3,7%" já foi marcado como subestimado por ela mesma.
- Em linguagem simples: o dividendo **caiu** de R$ 3,58 para R$ 2,03 por semestre, e isso é um sinal real (a empresa disse que extraordinário fica menos provável), mas o rendimento de 12 meses não é 3,7%.
- O que protege de trap: lucro e caixa positivos, dívida líquida comum 0,8x EBITDA, expandida US$ 16,4 bi dentro da faixa-alvo de US$ 10–20 bi, dividendos de US$ 1,68 bi no 3T26 (release/6-K). O que preocupa: pagar R$ 5,61 por ação em 12 meses com lucro contábil de R$ 0,54 por ação só é possível com caixa e não se repete. **Quem comprasse VALE3 por causa de 10% de DY estaria projetando um dividendo que a empresa já reduziu.** Não é razão para comprar nem para zerar.
- **Efeito no número:** nenhum. O Bazin com DPA de R$ 2,03 (R$ 25,37) fica mais baixo que o correto, mas o teto do motor é o menor entre Bazin e DCF × 0,75 (R$ 24,22), então o DCF manda e o teto não muda. Peço apenas que o texto pare de usar "DY 3,7%" como argumento.

## 3. O teto de exposição de 3% continua certo?
**Sim, mantenho 3%** (o consenso atual). Fundamento: cíclica sem margem de segurança (preço 127% acima do teto do motor), lucro contábil 12m quase zero, dividendo reduzido, minério pressionado por Simandou e China fraca, conselho em turbulência (Previ, renúncias de jul e dez; dossiê da Hematita), tudo sem chegar a "o bicho pegou" (sem risco de insolvência, fraude ou prejuízo de caixa crônico). Hoje a posição é de 1 ação (PM R$ 61,80), então 3% é limite, não meta: o motor não deve comprar acima do teto de preço. Subir o teto seria premiar a qualidade (cobre, minério de alto teor) que o preço já embute. Zerar seria guilhotina de planilha: **não é Quarentena**.

## 4. O que está sem fonte oficial no parecer da 03
1. **Números em US$ do release 3T26/4T25:** vieram da Hematita; a 03 não reabriu o PDF. A Hematita registrou ter lido as páginas 3, 4, 5, 20 e 24 (e o 3T26 inteiro em 26/12), então tem origem oficial, mas **a 03 não verificou**. Aceitável porque não sustentam o LPA escolhido (que vem da CVM).
2. **"Dívida expandida acima da linha de US$ 15 bi do extraordinário":** a Hematita conferiu o release e **não achou essa linha** (o release diz que a dívida "segue rumo ao ponto médio" da faixa de US$ 10–20 bi; a política oficial é 30% do EBITDA ajustado menos investimento corrente). A frase vem de imprensa/Comitê: **fonte não oficial, não pode sustentar recomendação.** Peço remover dos campos `porque` e `consenso.racional`, ou marcar "(fonte não oficial)".
3. **EV/EBIT 4,76 e ROIC 16,53 (Fundamentus, 23/12):** fonte não oficial, só alimentam a Fórmula Mágica (10% da nota). Não afetam o teto. Marcar.
4. **Preço R$ 55,10 (Yahoo, 23/12)** e cotação de 24–26/12 não confirmada: já reconhecido pela 03.
5. **`roe5a` 0,327:** continua sem recálculo; vai cair com 2021–22 saindo da janela. O critério 1 do Cerrado (ROE 5a > 15%) provavelmente continua passando, mas a nota merece conferência na próxima rodada.
6. **Reconciliação R$ 2,188 bi (CVM) × US$ 679 mi × câmbio:** a 03 deixou como não confirmada. A Hematita já mostrou que as parcelas da CVM em R$ batem com o release (4T25: −R$ 21,05 bi ÷ −US$ 3,844 bi = 5,48 R$/US$); a diferença é só a conversão por um câmbio único. Posso aceitar esse esclarecimento como fechado.

## 5. Decisão
- **ACEITO** `lpa` = `lpaNormalizado` = 5,08 (mediana 10 anos, DFP/CVM). Efeito esperado: P/L 10,8; DCF ~R$ 32,30; preço máximo e teto ~R$ 24,22; Graham ~R$ 72,34; AGUARDAR (preço R$ 55,10).
- **MANTENHO** o consenso `tetoExposicaoPct` 3, risco "temporario".
- Pedido ao CEO ao gravar: trocar "DY 3,7%" por "dividendo caiu de R$ 3,58 para R$ 2,03 por semestre (12 meses: R$ 5,61, não repetível)" e tirar o "US$ 15 bi" como fundamento (ou marcar não oficial).
- Gatilho de revisão: se o preço se aproximar de R$ 24, ou se o 4T26 (fev/2027) mostrar lucro recorrente abaixo de ~US$ 4 bi anualizado, a 03 refaz o LPA normalizado.

```json
{
  "VALE3": {
    "consenso": {
      "tetoExposicaoPct": 3,
      "risco": "temporario",
      "racional": "Mineradora de classe mundial com cobre crescendo, mas ciclica e sem margem de seguranca: preco R$ 55,10 contra preco maximo de cerca de R$ 24 (LPA normalizado R$ 5,08, mediana de 10 anos da CVM). Dividendo caiu de R$ 3,58 para R$ 2,03 por semestre (12 meses R$ 5,61, nao repetivel), minerio perto de US$ 88/t com oferta nova do Simandou e conselho agitado. Lucro e caixa positivos, divida expandida US$ 16,4 bi dentro da faixa de US$ 10-20 bi: nao e Quarentena. 3% como limite, so compra perto do teto de preco."
    },
    "lpaAceito": 5.08
  }
}
```

## FIM DO PARECER
