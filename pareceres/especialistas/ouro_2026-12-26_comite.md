# Parecer do Especialista de Ouro (Quilate): Comitê do dia 25, rodada de 26/12/2026

**Cobertura:** GOLD11 (peso **fixo** de 12% do Internacional, decisão do dono de 21/12/2026; acompanho e alerto, não mudo o peso). **Radar:** nenhum ativo de ouro com saldo R$ 0,00 na base. GOLX11, GLDX11, BIAU39 e AURO11 são só dica de olho (fora da carteira, nunca entram no plano).
**Base desta rodada:** meu estudo de hoje (`ouro_2026-12-26.md`, com a 2ª passada) e o que a base usa hoje (`premissas.json`). Ouro não tem LPA, VPA, DPA, ROE, dívida nem payout: não gera caixa e não paga proventos. Os campos que valem são preço, cota patrimonial, ágio/deságio, taxa, rastreamento, liquidez, risco e gatilho.

## 1. O que mudou desde a última rodada (e onde a base está errada)
1. **A taxa deixou de ser pendência.** A base (`premissas.json`, GOLD11, campos `porque` e `consenso.racional`) ainda diz "taxa divergente (0,55% × 0,75–0,95% + performance × 1,05%, não confirmado)". **Valor certo: taxa global 0,30% a.a., sem performance; custo total 0,55% (0,30% + 0,25% do IAU); teto contratual 0,57%.** Fonte: regulamento vigente desde 03/06/2026, itens 5.1 a 5.4 (https://filemanager-cdn.mziq.com/published/05b6efd8-3a6d-4365-bca7-bd9eee6572eb/b4b1bd83-aa7d-4d68-b76e-a3836882e0e3_37985763000149-REG03062026V01-001211948.pdf) e ANBIMA Data de 20/05/2026 (https://data.anbima.com.br/fundos/transparencia-de-taxas-de-fundos/37985763000149). A faixa "0,75–0,95% com performance" é resto de modelo de FII na página da XP (https://www.xpasset.com.br/fundos/gold11/, 26/12/2026) e **não vale**. O "1,05%" foi refutado: a alteração de regulamento de 12/03/2026 foi só de links (comunicado do BNP Paribas de 13/03/2026).
2. **Preço da base:** `preco` 21,14 (23/12, Yahoo). O fechamento de 23/12 foi **R$ 21,18** no site da XP (última atualização 23/12 19:32) e R$ 21,20 no Yahoo; a **cota patrimonial oficial de 24/12/2026 é R$ 21,24**. A diferença é de centavos e não muda a conta, mas vale o `valuation.ps1` usar R$ 21,18 a R$ 21,24. Fonte: https://www.xpasset.com.br/fundos/gold11/ (26/12/2026).
3. **Texto "a 27,3% da máxima de 12m":** continua certo para 23/12 (meu cálculo, Yahoo). Não alterar.
4. Posição do dono (base, dataBase 25/12/2026): 5 cotas, PM R$ 21,34, saldo R$ 106,00. O Comitê precisa conferir: 5 × R$ 21,24 = R$ 106,20. Diferença de R$ 0,20, ruído de preço.

## 2. Fundamentos do GOLD11 (tudo com fonte primária)
| Item | Valor | Fonte e data |
|---|---|---|
| CNPJ / nome | 37.985.763/0001-49, Trend ETF LBMA Ouro, classe de índice no exterior, responsabilidade limitada | CVM `registro_fundo_classe` (26/12/2026) |
| Gestor / administrador-custodiante / auditor | XP Allocation Asset Management / BNP Paribas Brasil / KPMG | CVM; ANBIMA Data |
| Preço | R$ 21,18 (23/12/2026, fechamento B3) | XP Asset, 26/12/2026 |
| Cota patrimonial | R$ 21,24 (24/12/2026); R$ 21,17 (23/12) | XP Asset |
| Ágio/deságio | média **−0,19%** em 7 pregões (11 a 23/12), faixa −0,46% a +0,05% | XP Asset (cota) × B3/Yahoo (preço); cálculo nosso |
| Patrimônio líquido | R$ 1.762.828.270,51 (24/12/2026) | XP Asset |
| Carteira | 4.578.942 cotas do IAU = 99,98% (R$ 1.762.940.867,94); XP CASH B1 0,01% | XP Asset, 24/12/2026 |
| Taxa | **0,30% a.a.** + 0,25% do IAU = **0,55%**; máxima global 0,57%; sem performance | regulamento 03/06/2026; ANBIMA 20/05/2026; 10-K do IAU (SEC) |
| Custodiante do ativo-alvo | JPMorgan Chase Bank N.A., filial de Londres (IAU) | 10-K do iShares Gold Trust, exercício 2025 (https://www.sec.gov/Archives/edgar/data/1278680/000143774926006055/iau20251231_10k.htm) |
| Rastreamento | −0,36 ponto/ano desde 11/12/2020 (13,27% a.a. contra 13,63% do IAU × PTAX) | Yahoo, BCB SGS 1; cálculo nosso |
| Liquidez | R$ 12 a 36 mi/dia em dezembro (Yahoo, volume × fechamento); média de 6 meses R$ 30,55 mi | B3 Bora Investir 23/12/2026; Yahoo |
| Proventos | não paga | regulamento/B3 |
| Retorno | 12m −18,2%; no ano −14,4%; desde o início 13,27% a.a. contra CDI 11,37% e Ibovespa (preço) 6,33% a.a. | Yahoo; BCB SGS 12; cálculo nosso, 26/12/2026 |
| Correlação com Ibovespa (semanal) | −0,20 em 3 anos, −0,33 em 5 anos | cálculo nosso |
| Tributação | 15% sobre ganho de capital, sem a isenção de R$ 20 mil das ações (página da XP Asset diz 15%; **conferência na lei fica com Leão e Fisco**) | XP Asset |

## 3. Motores do preço do ouro hoje (resumo; detalhes no estudo de hoje)
- Ouro **US$ 3.646,70 (24/12/2026, futuro COMEX)**, −31,4% desde a máxima de 29/01/2026 (US$ 5.318). Juro real americano de 10 anos **2,86%** (FRED `DFII10`, 26/12/2026), Fed em 4,00–4,25% e subindo, dólar amplo +7,9% no ano. Contra: bancos centrais compraram **321 t no 3T26** (+42% a/a, WGC 03/11/2026) e compram mais quando o preço cai.
- O GOLD11 entrega **ouro mais dólar**. Os ETFs de ouro de futuro da B3 (GOLX11, GOLB11, GLDI11, OURO11) **não carregam o dólar** (medido de 23/10 a 30/11/2026: dólar +10,1%; GOLD11 +0,8% contra −9% deles). Não substituem o GOLD11 no mandato.

## 4. Pares (Brasil e mundo)
| Veículo | Estrutura | Taxa | Tamanho | Fonte |
|---|---|---|---|---|
| **GOLD11** | IAU (ouro físico) × dólar | 0,30% + 0,25% = 0,55% | R$ 1,76 bi | acima |
| GLDX11 (Investo) | OUNZ (ouro físico) × dólar | 0,55% (Fayh 05/11/2026) | R$ 37,3 mi (CVM 22/12/2026) | não reconferi |
| GOLX11 / GOLB11 / GLDI11 / OURO11 | futuro B3 + Selic, **sem dólar** | 0,20% / 0,40% / 0,33–0,40% / 0,20% | R$ 0,98 bi / 0,67 bi / 0,22 bi / 0,09 bi | Fayh; CVM |
| BIAU39 (BDR do IAU) | 1 IAU : 4 BDR, com dólar | 0,25% do IAU + custo do depositário **não confirmado** | liquidez mediana ~R$ 3,2 mi/dia em dez/2026, irregular | B3 (programa BRBIAUBDR008); Yahoo |
| IAU (NY) | ouro físico | 0,25% | US$ 53,8 bi | iShares 24/12/2026 |
| GLDM (NY) | ouro físico | 0,10% | US$ 28,2 bi | SSGA 24/12/2026 |
| GLD (NY) | ouro físico | 0,40% | US$ 121,4 bi | SSGA 24/12/2026 |

**Ativo de fora melhor que o nosso? Não hoje.** O GOLD11 é o único da B3 com ouro físico **e** dólar, líquido (R$ 30 mi/dia), 150 vezes maior que o GLDX11 e sem ágio relevante. O BIAU39 seria 0,30 ponto por ano mais barato **só se** o custo do depositário do BDR for pequeno e a liquidez melhorar; hoje nenhum dos dois está provado. Fica como dica de olho.

## 5. Recomendação convicta
**CHEGOU A HORA DE COMPRAR GOLD11 PORQUE** (1) a taxa foi **confirmada em 0,30%** e o custo total de 0,55% é o menor da B3 entre os ETFs de ouro que carregam dólar; (2) o preço cola na cota patrimonial (deságio médio −0,19%), então não se paga ágio; (3) a posição do dono está abaixo do peso fixo (R$ 106 = 1,8% do patrimônio contra alvo de 3,0%; 8,2% da classe contra 12%); (4) o ouro caiu 31% em dólar e 27% em reais desde janeiro, enquanto os bancos centrais **aceleraram** a compra na queda; (5) ele é o único ativo da carteira com correlação negativa com o Ibovespa (−0,20). **Compra parcelada pelo aporte mensal**: juro real alto e Fed subindo seguem contra no curto prazo, e o motor já direciona aporte para ele.
- **Teto de exposição sugerido:** consenso 10 na escala 0–10 (sem restrição); **alvo de 3,0% do patrimônio** (12% da classe × 25%), que é o peso fixo do dono. Não sugiro mudar o peso.
- **Preço até onde vale comprar:** ouro não tem valuation (sem DCF, Bazin ou Graham; `02_PHILOSOPHY.md` trata o ETF assim). A regra que sugiro é de **execução**, não de valor: **comprar a no máximo ~0,5% acima da cota patrimonial do dia** (hoje cota R$ 21,24, então até cerca de **R$ 21,35**); acima disso, esperar o ágio fechar. A medição mostrou ágio zero ou negativo, então a regra quase nunca trava. É julgamento meu, não número de fonte.
- **Risco do `consenso`:** `temporario` (juro real). Muda para `baixo` se o Fed parar de subir, o juro real cair abaixo de 2,0% e o dólar amplo ficar abaixo de 100.
- **Gatilhos de piora:** juro real 10a > 3,5% sustentado; bancos centrais < 150 t/tri por 2 trimestres ou vendedores líquidos; **fato relevante ou assembleia sobre a taxa do GOLD11**; rastreamento pior que −1,0 ponto/ano em 12 meses; troca do ativo-alvo/incorporação/encerramento; PL < R$ 500 mi.

## 6. Textos que a base deve trocar (valor certo, com fonte)
- `porque`: "Peso fixo do dono 12%. Hedge de ouro (ouro + dólar) a 27,3% da máxima de 12m; custo total 0,55% (taxa 0,30% confirmada no regulamento de 03/06/2026 + 0,25% do IAU); sem performance; ágio/deságio médio −0,19%; ouro sem fluxo de caixa."
- `consenso.racional`: "Hedge de ouro com dólar, peso fixo de 12% da classe por decisão do dono. Taxa **resolvida**: 0,30% (regulamento 03/06/2026), custo total 0,55%. Risco restante é de preço (juro real 2,86%, Fed subindo), não de estrutura. Peso não alterado." `consenso.divergencia`: "Taxa conferida no regulamento; pendência do 06 encerrada."

## 7. O que NÃO foi confirmado
- Custo do depositário do BIAU39 (Descritivo Operacional do Banco B3 não abriu); liquidez do ABGD39; taxas do IAUM e do SGOL.
- Série diária completa da cota patrimonial (só 10 cotas lidas; o site da XP bloqueia robô).
- Série oficial do LBMA (usei o futuro COMEX); reservas de ouro do Banco Central do Brasil em 2026; custo de produção das mineradoras (AISC) em 2026; Outlook 2027 do WGC.
- Tributação na lei (conferir com Leão e Fisco).

## 8. Fontes
Regulamento do GOLD11 (03/06/2026) e comunicados do administrador de 13/03 e 18/06/2026 (links no parecer da 2ª passada) · ANBIMA Data (20/05/2026) · XP Asset https://www.xpasset.com.br/fundos/gold11/ (26/12/2026) · B3 Bora Investir https://borainvestir.b3.com.br/cotacoes/etfs/GOLD11/ (23/12/2026) · B3 programa BDR BIAU39 https://finservices.b3.com.br/documents/823983/1006460/Programa_BRBIAUBDR008.pdf · SEC 10-K do iShares Gold Trust (exercício 2025) · SSGA GLD https://www.ssga.com/us/en/intermediary/etfs/spdr-gold-shares-gld e GLDM (24/12/2026) · iShares IAU (24/12/2026) · WGC Gold Demand Trends 3T26 (03/11/2026) e Gold ETF Flows nov/2026 · FRED `DFII10`, `DFEDTARU`, `DTWEXBGS` (26/12/2026) · BCB SGS 1 e 12 · CVM Dados Abertos · Yahoo Finance (cálculos nossos).

```json
{
  "especialista": "ouro",
  "codinome": "Quilate",
  "data": "2026-12-26",
  "tipo": "comite dia 25",
  "ativos": [
    {
      "ticker": "GOLD11",
      "recomendacao": "COMPRAR",
      "porque": "CHEGOU A HORA DE COMPRAR GOLD11 PORQUE a taxa foi confirmada em 0,30% (regulamento 03/06/2026; custo total 0,55%), o preco cola na cota patrimonial (desagio medio -0,19%), a posicao esta abaixo do peso fixo (1,8% do patrimonio contra alvo de 3,0%), o ouro caiu 27% em reais desde janeiro com bancos centrais comprando mais na queda (321 t no 3T26) e e o unico ativo com correlacao negativa com o Ibovespa. Compra parcelada pelo aporte mensal.",
      "tetoPct": 3.0,
      "tetoExposicaoPct": 10,
      "pesoFixoClasse": 12,
      "precoMax": 21.35,
      "precoMaxRegra": "no maximo ~0,5% acima da cota patrimonial do dia (cota 24/12/2026 = R$ 21,24); regra de execucao, sem valuation; julgamento do especialista",
      "risco": "temporario",
      "consenso": {
        "tetoExposicaoPct": 10,
        "risco": "temporario",
        "racional": "Hedge de ouro com dolar, peso fixo de 12% da classe por decisao do dono. Taxa resolvida: 0,30% no regulamento de 03/06/2026, custo total 0,55%. Risco restante e de preco (juro real 2,86%, Fed subindo), nao de estrutura. Peso nao alterado."
      },
      "dados": {
        "preco": 21.18,
        "precoData": "2026-12-23",
        "cotaPatrimonial": 21.24,
        "cotaPatrimonialData": "2026-12-24",
        "agioDesagioMedioPct": -0.19,
        "agioDesagioFaixaPct": "-0,46 a +0,05 (7 pregoes, 11 a 23/12/2026)",
        "plCVM": 1762828270.51,
        "plData": "2026-12-24",
        "taxaGlobalPct": 0.30,
        "taxaAtivoAlvoIAUPct": 0.25,
        "custoTotalPct": 0.55,
        "taxaMaximaGlobalPct": 0.57,
        "taxaPerformance": "nao ha",
        "rastreamentoPpAno": -0.36,
        "liquidezDiaria6mReais": 30550000,
        "retorno12mPct": -18.21,
        "retornoAnoPct": -14.41,
        "retornoAnualDesdeInicioPct": 13.27,
        "cdiAnualMesmoPeriodoPct": 11.37,
        "correlSemanalIbov3a": -0.20,
        "custodianteIAU": "JPMorgan Chase Bank N.A., London branch",
        "lpa": null, "vpa": null, "dpa": null, "roe12m": null, "roe5a": null, "divida": null, "payout": null,
        "naoAplicavel": "ouro nao gera caixa: sem LPA, VPA, DPA, ROE, divida, payout, DCF, Bazin ou Graham"
      },
      "baseErrada": [
        { "campo": "premissas.json GOLD11 porque e consenso.racional", "estaDizendo": "taxa divergente 0,55% / 0,75-0,95% / 1,05%, nao confirmado", "valorCerto": "taxa global 0,30%, sem performance, custo total 0,55%, teto 0,57%", "fonte": "Regulamento 03/06/2026 item 5; ANBIMA Data 20/05/2026" },
        { "campo": "preco", "estaDizendo": "21,14 (23/12 Yahoo)", "valorCerto": "21,18 (fechamento B3 23/12, XP Asset); cota patrimonial 21,24 em 24/12", "fonte": "https://www.xpasset.com.br/fundos/gold11/ 26/12/2026" }
      ],
      "gatilho": "Piora: juro real 10a > 3,5% sustentado; bancos centrais < 150 t/tri por 2 trimestres ou vendedores liquidos; fato relevante ou assembleia sobre a taxa; rastreamento pior que -1,0 p.p./ano em 12m; troca de ativo-alvo/incorporacao/encerramento; PL < R$ 500 mi. Melhora (risco vira baixo): Fed sinaliza fim das altas, juro real < 2,0%, DXY < 100.",
      "fontes": "Regulamento GOLD11 03/06/2026; ANBIMA Data 20/05/2026; XP Asset 26/12/2026; SEC 10-K iShares Gold Trust 2025; WGC GDT 3T26 03/11/2026; FRED DFII10 26/12/2026; BCB SGS 1 e 12; CVM registro_fundo_classe; B3 Bora Investir 23/12/2026; Yahoo (calculo nosso)",
      "naoConfirmado": [
        "custo do depositario do BIAU39; liquidez do ABGD39; taxas de IAUM e SGOL",
        "serie diaria completa da cota patrimonial (site da XP bloqueia robo)",
        "serie oficial LBMA; reservas do BCB 2026; AISC das mineradoras 2026; Outlook 2027 do WGC",
        "tributacao na lei (conferir com Leao/Fisco)"
      ]
    }
  ],
  "foraDaCarteiraObservar": [
    { "ticker": "BIAU39", "motivo": "BDR do IAU, paridade 1:4: mesmo ouro fisico sem a camada local de 0,30%, mas liquidez mediana ~R$ 3,2 mi/dia e irregular, e custo do depositario nao confirmado. Levar ao dono se liquidez mediana > R$ 5 mi/dia por 3 meses e custo total do BDR confirmado <= 0,30%.", "fonte": "B3 programa BRBIAUBDR008; Yahoo BIAU39.SA 02-23/12/2026" },
    { "ticker": "GOLX11", "motivo": "ETF de ouro mais barato da B3 (0,20%) mas via futuro SEM dolar (medido 23/10-30/11/2026). Nao substitui o GOLD11 no mandato da classe Internacional.", "fonte": "Marcelo Fayh 05/11/2026; Yahoo; ficha B3 do futuro GLD" }
  ],
  "naoConfirmado": [
    "custo do depositario do BIAU39; taxas de IAUM e SGOL",
    "serie diaria completa da cota patrimonial do GOLD11",
    "serie oficial LBMA; reservas do BCB 2026; AISC 2026; Outlook 2027 WGC",
    "tributacao de ETF de ouro na lei (Leao/Fisco)"
  ]
}
```

## FIM DO PARECER
