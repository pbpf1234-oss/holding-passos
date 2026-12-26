# Correções de base dos FIIs de Papel (Lastro, 26/12/2026)

Pedido do CEO a partir da divergência achada pelo olheiro Bussola. Conferi cada número no documento oficial mais recente. Nada foi editado em `premissas.json`; sem git.

## Conclusão em três linhas
1. **DY 12m do KNSC11 (11,4% × 13,17%) e do KNCR11 (11,5% × 13,05%): a base está errada, o oficial vale.** A base guardou o "Último DY anualizado" (KNSC11 11,39%, KNCR11 11,53%), que é só o último mês anualizado. O "DY últimos 12 meses" da Kinea é outro número. Os dois aparecem lado a lado na Cota Diária da Kinea de 23/12/2026.
2. **Cobertura:** AFHI11 e KNCR11 do mês batem com a base (81% e 95%). O KNSC11 não bate (base 109%, oficial 100% no mês e 92,8% em 12 meses, ao centavo). Os "12 meses" da base (KNSC11 98,2%) eram cálculo do Comitê, sem documento.
3. **KNCR11 P/VP: a trava do Papel (> 1,00) continua valendo com qualquer VP oficial**: 1,0166 pelo informe CVM de 30/11 e 1,0074 pela Cota Diária de 23/12, mesmo dia do preço R$ 104,10. A decisão não muda; só o número 1,017 passa a ser 1,007 se a base trocar para a cota patrimonial de 23/12.

## Mapa de campos
`premissas.json` guarda `preco`, `vp` (= vpa), `rec`, `naoRec`, `pago`; o motor gera `val.dyPago`, `val.dyRec`, `val.cobertura` e `val.pvp`. Não há campo `dy12m` nem `dpa`: abaixo, `dy12m` é o DY dos últimos 12 meses (hoje a base só tem `dyPago` = último mês anualizado), `cobertura` é resultado ÷ distribuído no mês e `cobertura12m` é a mesma conta em 12 meses (campo novo sugerido).

## Tabela de correções

| Ativo | Campo | Valor na base | Valor oficial | Fonte (link) e data |
|---|---|---|---|---|
| KNSC11 | dy12m (`val.dyPago`) | 11,4% | **13,17%** (o oficial "Último DY anualizado" é 11,39%: é o que a base usou) | Kinea, Cota Diária, página KNSC11, base 23/12/2026: https://www.kinea.com.br/wp-content/uploads/2018/05/cota-diaria-kinea-CRI-1.pdf |
| KNCR11 | dy12m (`val.dyPago`) | 11,5% | **13,05%** (o oficial "Último DY anualizado" é 11,53%: é o que a base usou) | Mesma Cota Diária, página KNCR11, base 23/12/2026 |
| AFHI11 | dy12m (`val.dyPago`) | 12,5% | **12,98%** (R$ 12,00/cota em nov/25–out/26, sobre a cota de R$ 92,42 de 16/11; sobre R$ 93,49 de 23/12 dá 12,84%, cálculo do Lastro) | Relatório Gerencial AFHI11 out/2026, Fundos.NET id 1393357: https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1393357 (texto "Rendimentos", p. 7) |
| HGCR11 | dy12m (`val.dyPago`) | 13,5% | Distribuído em 12m R$ 180.391.840 ÷ 15.418.106 cotas = R$ 11,70/cota; ÷ R$ 88,87 = **13,2%** (cálculo do Lastro; o relatório não traz o DY 12m pronto, só a média de R$ 0,98/cota em 12 meses) | Relatório Gerencial HGCR11 nov/2026, Fundos.NET id 1407802: https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1407802 (DRE, acumulado 12M) |
| KNCR11 | cobertura (mês) | 95% | **95%** (resultado R$ 0,95 ÷ dividendo R$ 1,00 em nov/26; reserva acumulada R$ 0,25/cota). Confere | Carta do Gestor KNCR11 nov/2026 (= relatório gerencial, Fundos.NET id 1407672, entregue em 02/12/2026): https://www.kinea.com.br/wp-content/uploads/2026/12/KNCR_Carta-do-Gestor_11-2026.pdf |
| KNCR11 | cobertura12m (campo novo) | não há | **100,0%** (resultado R$ 13,58 ÷ dividendos R$ 13,58, dez/25–nov/26, ao centavo) | Mesma Carta, tabela Rendimentos Mensais |
| KNSC11 | cobertura (mês) | 109% (`rec` 0,087; `naoRec` −0,007) | **100%** (resultado R$ 0,08 ÷ dividendo R$ 0,08 em nov/26, ao centavo; reserva R$ 0,05/cota). O 0,087 da base não aparece em documento oficial lido | Carta do Gestor KNSC11 nov/2026 (Fundos.NET id 1407678, 02/12/2026): https://www.kinea.com.br/wp-content/uploads/2026/12/KNSC_Carta-do-Gestor_11-2026.pdf |
| KNSC11 | cobertura12m (campo novo; base dizia 98,2%) | 98,2% (cálculo do Comitê, não oficial) | **92,8%** (resultado R$ 1,03 ÷ dividendos R$ 1,11, dez/25–nov/26; valores em centavos, margem de erro de uns 3 pontos) | Mesma Carta KNSC11, tabela Rendimentos Mensais |
| AFHI11 | cobertura (mês) | 81% (`rec` 0,79; `pago` 0,97) | **81%** (lucro caixa out/26 R$ 4.177.721,63 = R$ 0,79/cota ÷ R$ 0,97). Confere. Mas com a reserva (R$ 0,21 de resultado acumulado e R$ 0,25 de correção monetária não distribuída) o resultado a distribuir era R$ 1,18/cota | Relatório Gerencial AFHI11 out/2026, id 1393357 (p. 7 e DRE caixa p. 13) |
| AFHI11 | cobertura12m (campo novo) | não há | **99,5%** no ano de 2026 (jan–out: resultado R$ 9,9324 ÷ rendimento R$ 9,98) e **99,1%** em 6 meses (R$ 5,9775 ÷ R$ 6,03). Meses: ago 97,4%, set 90,2%, out 81,4% | Mesmo relatório, DRE caixa (p. 13) |
| HGCR11 | cobertura (mês) | 96% | **96%** (distribuível R$ 0,96 ÷ R$ 1,00 em nov/26). Confere; 12m: R$ 180.603.851 ÷ R$ 180.391.840 = **100,1%** | Relatório Gerencial HGCR11 nov/2026, id 1407802 (DRE) |
| KNCR11 | vpa (`vp`) | R$ 102,40 (30/11) | Informe CVM 30/11: **R$ 102,3974** (confere). Cota patrimonial diária da Kinea em 23/12: **R$ 103,33** (a mesma data do preço R$ 104,10) | Informe mensal CVM, Fundos.NET id 1410966 (15/12/2026): https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1410966; Cota Diária de 23/12/2026 (link acima) |
| KNCR11 | pvp (`val.pvp`) | 1,017 | **1,0074** com VP de 23/12 (R$ 104,10 ÷ R$ 103,33; a Kinea mostra ágio de +0,74%) e 1,0166 com VP de 30/11. **Trava de Papel (> 1,00) vale nos dois** | Mesmas fontes |
| KNSC11 | vpa (`vp`) | R$ 8,873 (30/11) | Informe CVM 30/11: **R$ 8,8727** (confere). Cota patrimonial diária da Kinea em 23/12: **R$ 8,97**; mercado R$ 8,43; deságio de −6,03% | Informe mensal CVM id 1410951 (15/12/2026): https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1410951; Cota Diária de 23/12/2026 |
| KNSC11 | pvp (`val.pvp`) | 0,95 | **0,9397** com VP de 23/12 (0,950 com VP de 30/11) | Mesmas fontes |
| AFHI11 | vpa (`vp`) | R$ 96,49 | **R$ 96,4909** (confere): informe CVM nov/26 | Informe mensal CVM id 1409047 (11/12/2026): https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1409047 |
| HGCR11 | vpa (`vp`) | R$ 98,74 | **R$ 98,7374** (confere) | Informe mensal CVM id 1413833 (15/12/2026): https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=1413833 |

Observação sobre o VP: o informe mensal da CVM é de fim de mês (30/11); a Cota Diária da Kinea é da própria gestora e traz o VP de 23/12. Para P/VP com preço de 23/12 o mais coerente é o VP de 23/12, mas ele não é documento da CVM. KNCR11 e KNSC11 são os únicos dos quatro com VP diário publicado. HGCR11 e AFHI11 só têm o VP de 30/11.

## Achado extra (não pedido)
- KNCR11, campo `cri` da base ("CRI 77,2% do PL ... CDI ~93%"): está velho (carteira de maio). A Carta de nov/26 diz **91,7% em ativos-alvo, 1,5% em LCI, 6,8% em caixa; CRI em CDI = 91,3% do PL a CDI + 2,03% (MTM), prazo médio 3,9 anos**. A frase "99% do PL em CDI" do `porqueQual` também deve ser trocada por 91%.
- KNCR11 `rec` do mês: oficial R$ 0,95 (confere). O texto "resultado por cota caiu de 1,34 para 0,95 em 11 meses" confere com a Carta; a "queda sem explicação" tem explicação: a Selic passou de 15,00% para 13,75% no período e a 13ª emissão (R$ 1,66 bi) ainda está sendo alocada.
- KNSC11 `porqueQual`: "cobertura de 109% no mês e 98,2% em 12 meses" deve virar "100% no mês e 93% em 12 meses (arredondado ao centavo)"; a reserva de R$ 0,05/cota confere.

## O que muda na leitura (sem trocar recomendação)
- **KNCR11: AGUARDAR mantido.** Trava de Papel por P/VP 1,007–1,017. O rendimento de 12 meses é 13,05%, não 11,5%; mas o último mês anualizado (11,53%) é o que decide a renda daqui para frente.
- **KNSC11: AGUARDAR mantido.** P/VP 0,94 (não 0,95); a tese de "paga 90% do DI" fica por conta do último mês, e a cobertura em 12 meses é de uns 93%, não 98,2%, o que reforça o teto baixo (3%). O gatilho P/VP ≤ 0,92 fica a 2 pontos.
- **AFHI11: AGUARDAR mantido.** Cobertura de 81% é do mês; em 6 meses e no ano ela é de uns 99%, o que alivia a leitura de "distribui mais do que ganha". O gatilho "relatório de nov com cobertura ≥ 95%" depende do relatório gerencial de nov, ainda não publicado.
- **HGCR11:** sem divergência; 12 meses a 100,1% de cobertura.

## Limites
- Valores da Kinea em centavos (R$ 0,08 etc.) limitam a precisão das coberturas do KNSC11; a conta exata sai do informe trimestral/DRE, que a Kinea não abre por mês.
- "DY 12m" do HGCR11 e do AFHI11 sobre o preço de 23/12 são cálculos do Lastro; os oficiais são, respectivamente, não publicado em %, e 12,98% sobre R$ 92,42.

```json
{
  "KNSC11": {"dy12m": 13.17, "dyUltimoMesAnualizado": 11.39, "cobertura": 100, "cobertura12m": 92.8, "vpa": 8.97, "vpaInformeCVM30nov": 8.8727, "pvp": 0.9397},
  "KNCR11": {"dy12m": 13.05, "dyUltimoMesAnualizado": 11.53, "cobertura": 95, "cobertura12m": 100.0, "vpa": 103.33, "vpaInformeCVM30nov": 102.3974, "pvp": 1.0074, "travaPapelPvpMaior1": true},
  "AFHI11": {"dy12m": 12.98, "cobertura": 81, "cobertura6m": 99.1, "cobertura2026": 99.5, "vpa": 96.4909, "pvp": 0.969},
  "HGCR11": {"dy12m": 13.2, "cobertura": 96, "cobertura12m": 100.1, "vpa": 98.7374, "pvp": 0.9}
}
```

## FIM DO PARECER
