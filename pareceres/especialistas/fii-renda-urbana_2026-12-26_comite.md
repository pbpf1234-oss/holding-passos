# Parecer do Comitê do dia 25 — Esquina (FIIs de Renda Urbana e Varejo) — 26/12/2026
**Cobertura:** RBVA11, ALZR11 (carteira) e HGRU11 (radar, saldo R$ 0,00). **Base de leitura:** `premissas.json` (preço-base de 23/12/2026) conferido contra o Fundos.NET (gerenciais de nov/26, informes de 11/2026, fatos relevantes de dez/26). "FNET n" = https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=n. "Cálculo do Esquina" = conta minha sobre número oficial. O estudo completo está em `conhecimento/fii-renda-urbana.md` e em `pareceres/especialistas/fii-renda-urbana_2026-12-26.md` (mesmo dia). Esta rodada é a revisão de fundamentos pedida para balizar o aporte; reconferi preços e notícias do dia e **não apareceu documento novo depois de 23/12 que mude a tese** (último fato lido: HGRU11/Rede D'Or, FNET 1420579, 23/12).

## 1. Preço e data
| | RBVA11 | ALZR11 | HGRU11 (radar) |
|---|---|---|---|
| Preço-base | R$ 7,77 (23/12/2026) | R$ 9,85 (23/12/2026; fechamento +3,03% no dia, mín. 52 sem. R$ 9,15, máx. R$ 10,85, Yahoo) | R$ 118,19 (23/12/2026) |
| VP/cota (informe 11/2026) | R$ 10,59 (FNET 1413162) | R$ 10,54 (FNET 1419963) | R$ 127,39 (FNET 1413220) |
| P/VP | 0,73 | 0,93 | 0,93 |
| Pago em nov/26 | R$ 0,09 | R$ 0,085 | R$ 0,95 |
| Recorrente (resultado sem extraordinário) | ~R$ 0,066 (nov 0,065) | média jul–nov ~R$ 0,082 (nov 0,068) | nov 0,77; pós-compras de dez ~0,85 (estimativa minha) |
| Cobertura do FFO recorrente | ~73% | ~97% (nov isolado 80%) | ~81% hoje; ~85% pós-compras |
| Yield recorrente sobre o preço | ~10,2% | ~10,0% | ~8,6% (pós-compras) |
| Vacância | física 9,0% (FNET 1416818) | ~0% | 0,8% |
| Inadimplência | PBKids quitou em 27/11; Fan Foods em negociação (FNET 1414814) | nenhuma reportada | nenhuma reportada |
| LTV / alavancagem | CRIs 11,32% do PL; indexador/LTV por CRI **não confirmado** | passivo/ativo 18%; caixa 22% do PL; CRI da FEMSA quitado em 16/12 (FNET 1414672) | 5,6% → ~14,9% em dez/26 (FNET 1418395) |
| Indexador | contratos majoritariamente IPCA/INPC | contratos atípicos IPCA/IGP-M | contratos IPCA; dívida nova IPCA+8,25% e CDI+1,70% |
| WAULT | 6,2 anos | 9,3 anos | 8,8 → 10,1 anos |
| Maior inquilino | Cogna 27,3%; Caixa 18,5% (33,9% da receita vence em 2029) | DuPont ~14% (maior ativo) | Carrefour 23% → 40% |

## 2. Onde a base está errada (valor certo e fonte)
1. **RBVA11, campo `riscos`:** "Fechamento de agências bancárias (Santander)". O Santander é só 3,1% da receita; o risco é **Cogna 27,3%, Caixa 18,5% (contratos típicos) e 33,9% da receita vencendo em 2029** (gerencial nov/26, FNET 1414814). Sugiro trocar o texto.
2. **RBVA11, `consenso.racional`/`porqueQual`:** a "vacância de 9%" está certa (física 9,0%), mas a "locação de 5 anos com a Secretaria de PE" vale R$ 0,0004/cota/mês e o Liberdade (SP) +10% real sobre ~2,7% da receita = R$ 0,0023/cota/mês (FNET 1406802 e 1416818): são boas relocações, **não mudam a cobertura**. Não use como argumento para elevar o peso.
3. **ALZR11, `rec` 0,0679 (e `porqueQual` "cobertura de 80%"):** é o número **de novembro isolado**, afetado por reclassificação contábil de um FII da carteira (explicada pela gestora no gerencial, FNET 1416339). A **média jul–nov é ~R$ 0,082** contra 0,084–0,085 pagos (~97%). Sugiro gravar a média de 5 meses como `rec` de referência e deixar o 0,068 como "mês atípico". O lucro de ~R$ 0,105/cota da venda da FEMSA (R$ 140 mi, 12% acima do laudo, concluída 16/12, FNET 1414672) entra em **dezembro**; ele cobre o buraco do semestre, mas **não é recorrente**.
4. **ALZR11, critério 7 do Cerrado (0):** o maior ativo é ~14% (DuPont) e não há sinal de locatário acima de 25%; a % por locatário consolidado **não foi confirmada**. Pode ser 1 se a gestora confirmar.
5. **RBVA11, critério 12 (CRI/alavancagem):** está 0 com CRIs de 11,3% do PL e sem default, enquanto HGRU11 tem 1 com 5,6% (e ~15% depois de dezembro). Régua desigual; a Mesa 04 decide.
6. **HGRU11, campo `cri`:** "+R$ 0,23/cota/mês" do Atacadão é **receita bruta**. Depois dos juros do CRI de R$ 455 mi (IPCA+8,25% sobre R$ 275 mi e CDI+1,70% sobre R$ 180 mi) o ganho distribuível é ~R$ 0,08 a 0,10/cota/mês (cálculo do Esquina com FNET 1418395). `rec` 0,77 em nov está correto; o ~0,85 pós-dezembro é minha estimativa, **não está auditado**.

## 3. Comparação com pares (Brasil e mundo)
- **Contra a NTN-B de 5 anos (7,49% real):** ALZR11 ~2,5 p.p. acima, com IPCA nos contratos e WALE de 9,3 anos; RBVA11 ~2,7 p.p., mas com corte provável e vacância; HGRU11 só ~1,1 p.p. depois de triplicar a dívida; GARE11 ~4,6 p.p. (DY de 12,0% da própria gestora, FNET 1416486).
- **Desconto do segmento:** IFIX Renda Urbana a 0,78x o VP (Patria, FNET 1409266); imóveis vendidos **acima do laudo** (HGRU11 +42%, ALZR11 +12%). O desconto é do juro, não do tijolo.
- **Mundo:** a Realty Income (EUA) só compra com spread de ~1,8 p.p. sobre o custo de capital (yield 6,8% contra ~5%; 3T26, comunicado de 3T26 da empresa via finviz.com). O ALZR11 fez o padrão equivalente (pagou a Carandá a ~9,6% com caixa da venda da FEMSA, sem dívida); o HGRU11 comprou o Atacadão a 9,15% real com dívida a 8,25–8,7% real (spread ~0,5–0,9 p.p.), padrão mais arriscado.
- **Taxa:** RBVA11 0,651% e HGRU11 0,7% são competitivos; ALZR11 cobra 1,00% (acima de pares de qualidade similar) e não conseguiu emitir.
- **Fora da carteira (só para ficar de olho):** GARE11 tem hoje o melhor balanço do segmento (P/VP 0,84; vacância 0%; WAULT 8,66 anos; alavancagem líquida −7%; ~R$ 862 mi em caixa; FNET 1416486 e 1415776), mas a 8ª emissão é a R$ 9,00, **abaixo do VP de R$ 9,83**, só para profissionais (FNET 1409006): quem não subscreve é diluído. TRXF11 é armadilha de yield (dívida/ativo 31,77%, recorrente de out 0,63 contra 0,93 pago; FNET 1402479 e 1419241): evitar. Nenhum dos dois é melhor que o ALZR11 com o risco que o dono aceita hoje.

## 4. Recomendações convictas (com teto e preço)
**CHEGOU A HORA DE COMPRAR ALZR11 PORQUE** gera ~R$ 0,082/cota de recorrente na média do semestre (cobertura ~97%; os 80% de novembro foram ajuste contábil de um mês), tem 94% de contratos atípicos IPCA, WALE de 9,3 anos, vacância perto de zero, 22% do PL em caixa e acaba de provar o valor do imóvel (FEMSA 12% acima do laudo, lucro de R$ 0,105/cota em dezembro que reconstrói a reserva). Yield recorrente de ~10% paga ~2,5 p.p. sobre a NTN-B e a gestora recompra a R$ 9,57. **Teto de exposição 5%** (4% na base; risco temporário). **Preço máximo R$ 10,30** (P/VP 0,98; yield recorrente ≥ 9,5% = NTN-B + 2 p.p.). Hoje em R$ 9,85 está abaixo do preço máximo. **Gatilho que muda a tese:** dezembro com o 0,105 lançado e guidance do 1S27 ≥ 0,082 → sobe a 6%; guidance < 0,080, Carandá não fechada (previsão ~13/01/2027) ou emissão abaixo do VP → volta a 4%. Divirjo do 06 (4%): ele contou o mês ruim, não a média.

**AGUARDAR RBVA11 PORQUE** paga R$ 0,09 e gera ~R$ 0,066 (73%); o resultado acumulado do semestre já está negativo (−R$ 0,028/cota) e a distribuição só se sustenta com multa rescisória e venda de imóvel, o que torna provável um guidance menor no 1S27 (gerencial de dez/26, meados de jan/27). Há concentração (Cogna, Caixa, GPA em recuperação extrajudicial) e 33,9% da receita vencendo em 2029. Não é Quarentena: CRIs de 11% do PL a IPCA+4,5–8,2%, sem default, 18 relocações bem-sucedidas e imóvel barato (~R$ 4.850/m², cap implícito ~10,9%). **Teto 1%, risco alto** (igual à base). **Preço máximo R$ 7,00** (P/VP 0,66; yield recorrente ~11,3%, que já embute o corte esperado); hoje em R$ 7,77 está **acima** do preço máximo. **Gatilho:** venda de R$ 88,7 mi concluída com lucro + guidance 1S27 ≥ 0,075 com recorrente ≥ 0,070 → COMPRAR com 2–3%; vacância física > 12%, atraso de GPA/Cogna ou recorrente < 0,060 → candidato a Perda de Fundamento.

**AGUARDAR HGRU11 PORQUE** é o fundo de maior qualidade do segmento (vacância 0,8%, WAULT 10,1 anos, Atacadão AAA, gestão que vende 42% acima do laudo), mas o preço já paga isso: o recorrente pós-dezembro fica perto de R$ 0,85 (yield ~8,6%, só ~1,1 p.p. sobre a NTN-B), o R$ 1,00 prometido para o 1S27 depende da reserva (0,41) e de ganho de venda, a dívida foi de 5,6% para ~15%, o Carrefour para 40% e há R$ 223 mi a pagar em dez/27. **Teto 3%, risco temporário** (a base tem 5%, que contou os +0,23 como resultado). **Preço máximo R$ 106** (yield recorrente ~9,6% sobre 0,85). Hoje em R$ 118,19: acima. **Gatilho:** recorrente ≥ R$ 0,90 nos gerenciais de dez/26–jan/27 → COMPRAR com 5%; alavancagem > 15% ou R$ 223 mi pagos com emissão abaixo do VP → 2%.

**Soma dos tetos propostos:** 5 + 1 + 3 = 9% da carteira, abaixo do teto setorial de 15% (Renda Urbana, só a parte FIIs; somar o setor das ações pelo motor).

## 5. O que NÃO foi confirmado
- Guidance do 1S27 de RBVA11 e ALZR11 (saem nos gerenciais de dez/26, em jan/27).
- Conclusão e lucro por cota da venda de R$ 88,7 mi do RBVA11; vacância financeira do RBVA11; LTV e indexador de cada CRI do RBVA11.
- Fechamento da Carandá (ALZR11); encerramento e volume final da 9ª emissão do ALZR11; % de receita por locatário consolidado do ALZR11.
- Encerramento e volume da 7ª emissão do HGRU11; recorrente efetivo com o Atacadão rodando (meu ~0,85 é ordem de grandeza).
- Rating atual do GPA e da Cogna; impacto da recuperação extrajudicial do GPA sobre contratos de locação.
- Custo de reposição de loja de atacarejo e de agência em R$/m² (sem fonte primária).

```json
{
  "especialista": "fii-renda-urbana",
  "codinome": "Esquina",
  "data": "2026-12-26",
  "rodada": "comite-dia-25",
  "ativos": [
    {
      "ticker": "ALZR11",
      "preco": 9.85,
      "precoData": "2026-12-23",
      "vp": 10.54,
      "pvp": 0.93,
      "rendimentoRecorrenteMensal": 0.082,
      "rendimentoRecorrenteObs": "media jul-nov/26; novembro isolado 0.068 por reclassificacao contabil",
      "pagoMensal": 0.085,
      "coberturaFFOPct": 97,
      "vacanciaPct": 0,
      "inadimplencia": "nenhuma reportada",
      "ltv": "passivo/ativo 18%; CRI da FEMSA quitado em 16/12",
      "indexador": "IPCA/IGP-M (contratos atipicos)",
      "wault": 9.3,
      "recomendacao": "COMPRAR",
      "tetoPct": 5,
      "risco": "temporario",
      "precoMax": 10.30,
      "gatilho": "Dezembro com o 0,105 lancado e guidance 1S27 >= 0,082 -> 6%; guidance < 0,080, Caranda nao fechada ou emissao abaixo do VP -> 4%.",
      "baseErrada": "rec 0,0679 e o mes isolado; media jul-nov ~0,082 (FNET 1416339). Criterio 7 do Cerrado pode ser 1 se % por locatario confirmar.",
      "fontes": [
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1416339",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1419963",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1414672",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1411076",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1362927",
        "https://query1.finance.yahoo.com/v8/finance/chart/ALZR11.SA?range=5d&interval=1d"
      ],
      "naoConfirmado": [
        "guidance 1S27",
        "fechamento da Caranda",
        "volume final da 9a emissao",
        "% por locatario consolidado"
      ]
    },
    {
      "ticker": "RBVA11",
      "preco": 7.77,
      "precoData": "2026-12-23",
      "vp": 10.59,
      "pvp": 0.73,
      "rendimentoRecorrenteMensal": 0.066,
      "rendimentoRecorrenteObs": "calculo do Esquina: (resultado 2S ate nov R$ 69,67 mi - multa rescisoria R$ 11,98 mi - venda de imoveis R$ 3,19 mi) / 5 meses / 165,27 mi cotas",
      "pagoMensal": 0.09,
      "coberturaFFOPct": 73,
      "vacanciaPct": 9.0,
      "inadimplencia": "PBKids quitou em 27/11; Fan Foods em negociacao",
      "ltv": "CRIs 11,32% do PL; LTV e indexador por CRI nao confirmados",
      "indexador": "IPCA/INPC nos contratos",
      "wault": 6.2,
      "recomendacao": "AGUARDAR",
      "tetoPct": 1,
      "risco": "alto",
      "precoMax": 7.00,
      "gatilho": "Venda de R$ 88,7 mi concluida com lucro + guidance 1S27 >= 0,075 com recorrente >= 0,070 -> COMPRAR 2-3%; vacancia fisica > 12%, atraso de GPA/Cogna ou recorrente < 0,060 -> Perda de Fundamento.",
      "baseErrada": "riscos cita Santander (3,1% da receita); o risco real e Cogna 27,3%, Caixa 18,5% e 33,9% da receita vencendo em 2029 (FNET 1414814). Criterio 12 do Cerrado com regua desigual frente ao HGRU11.",
      "fontes": [
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1414814",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1413162",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1406802",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1416818",
        "https://capitalaberto.com.br/empresas/2026/10/justica-homologa-recuperacao-extrajudicial-do-gpa",
        "https://fiis.com.br/noticias/bom-dia-fiis-181226/"
      ],
      "naoConfirmado": [
        "guidance 1S27",
        "conclusao e lucro da venda de R$ 88,7 mi",
        "vacancia financeira",
        "LTV e indexador de cada CRI",
        "rating atual de GPA e Cogna"
      ]
    },
    {
      "ticker": "HGRU11",
      "radar": true,
      "preco": 118.19,
      "precoData": "2026-12-23",
      "vp": 127.39,
      "pvp": 0.93,
      "rendimentoRecorrenteMensal": 0.77,
      "rendimentoRecorrenteObs": "nov/26 oficial; pos-compras de dezembro ~0,85 e estimativa do Esquina, nao auditada",
      "pagoMensal": 0.95,
      "coberturaFFOPct": 81,
      "vacanciaPct": 0.8,
      "inadimplencia": "nenhuma reportada",
      "ltv": "5,6% -> ~14,9% em dez/26; R$ 223 mi do Atacadao a pagar em dez/27",
      "indexador": "IPCA nos contratos; CRI IPCA+8,25% e CDI+1,70%",
      "wault": 10.1,
      "recomendacao": "AGUARDAR",
      "tetoPct": 3,
      "risco": "temporario",
      "precoMax": 106,
      "gatilho": "Recorrente >= 0,90 nos gerenciais de dez/26-jan/27 -> COMPRAR 5%; alavancagem > 15% ou R$ 223 mi pagos com emissao abaixo do VP -> 2%.",
      "baseErrada": "campo cri trata +R$ 0,23/cota/mes como ganho; e receita bruta, distribuivel ~0,08-0,10 apos juros do CRI de R$ 455 mi (FNET 1418395). Teto da base (5%) assume o ganho bruto.",
      "fontes": [
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1407807",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1413220",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1418395",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1408940",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1420579",
        "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1300068"
      ],
      "naoConfirmado": [
        "recorrente efetivo com o Atacadao rodando",
        "volume final da 7a emissao",
        "guidance 1S27"
      ]
    }
  ],
  "foraDaCarteira": [
    { "ticker": "GARE11", "leitura": "Melhor balanco do segmento (P/VP 0,84; DY 12%; vacancia 0%; WAULT 8,66; alavancagem liquida -7%), mas 8a emissao a R$ 9,00 abaixo do VP de R$ 9,83, so para profissionais. Ficar de olho; nunca entra sozinho.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1416486", "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1409006"] },
    { "ticker": "TRXF11", "leitura": "Armadilha de yield: divida/ativo 31,77%, recorrente 0,63 contra 0,93 pago, ajustes de preco futuros sobre R$ 2,35 bi. Evitar.", "fontes": ["https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1402479", "https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1419241"] }
  ]
}
```
## FIM DO PARECER
