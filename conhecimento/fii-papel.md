# Conhecimento — Especialista de FIIs de Papel (CRI) (Lastro)

Memória do especialista entre sessões. Cada entrada com data e fonte. Não apagar: acrescentar.

## Cobertura
radar: HGCR11, AFHI11, KNSC11 (IPCA), KNCR11 (CDI)

## Mapa do setor (ciclo, motores, pares globais)
_(a preencher no primeiro estudo)_

## Nossos ativos x pares
_(a preencher)_

## Fora da carteira que vale ficar de olho
_(a preencher)_

## Gatilhos e indicadores a monitorar
_(a preencher)_

## Diário (data · o que mudou · fonte)

### 26/12/2026 · Composição por indexador dos 7 fundos de papel / FI-Infra (gravada em `fii_indexadores.json`)
Pedido do CEO. Só números que o documento oficial publica; o que ele não traz ficou "não confirmado".
- **HGCR11** (Pátria Recebíveis, CNPJ 11.160.521/0001-22). Relatório gerencial nov/2026, Fundos.NET id 1407802, entregue em 10/12/2026. Base: carteira de CRI + Op. Estruturadas (87,8% do PL). IPCA 81,9% (IPCA + 9,4%), CDI 15,6% (CDI + 2,8%), pré 2,4% (14,0%), IGP-M 0,2%; soma 100,1% por arredondamento. Fora dessa base: FII 6,7% do PL e caixa 5,5% do PL. Outros números do mesmo relatório: PL R$ 1.522,3 mi, VP R$ 98,74, P/VP 0,93x (cota a R$ 91,50), spread médio de 0,9% a.a. sobre o título público, resultado acumulado mais inflação acruada de R$ 1,70/cota.
- **AFHI11** (AF Invest CRI, CNPJ 36.642.293/0001-58). Último relatório gerencial no Fundos.NET é o de **out/2026** (id 1393357, entregue em 26/11/2026); nov/2026 ainda não saiu em 26/12/2026. Gráfico "Por indexador" (carteira de CRI): IPCA 72,88%, CDI 26,11%, pré 1,01%. Em % do PL: IPCA 67,19%, pré 0,93%, CDI 24,07%, caixa e compromissadas 7,81% (89% do CDI). O PDF só extrai texto com `pdftotext -layout`, e as colunas saem desalinhadas.
- **KNSC11** (Kinea Securities, CNPJ 35.864.448/0001-38). Relatório gerencial nov/2026, id 1407678. Em % do PL: CRI IPCA 57,8% (IPCA + 9,87% MTM, prazo médio de 8,0 anos), CRI CDI 33,6% (CDI + 2,95%, 2,7 anos), LCI 1,6% (95% do CDI), caixa 7,0%. CDI total de 35,2%, igual ao gráfico.
- **KNCR11** (Kinea Rendimentos, CNPJ 16.706.958/0001-32). Relatório gerencial nov/2026, id 1407672. Em % do PL: CRI CDI 91,4% (CDI + 2,03% MTM), IPCA 0,1%, pré 0,2%, LCI 1,5%, caixa 6,8%. O gráfico (CDI 92,9 / IPCA 0,2 / SELIC 6,7) e o texto (CDI 91,3%) divergem por arredondamento; usei a tabela.
- **CDII11** (Sparta Infra CDI FIC FI-Infra, CNPJ 48.973.783/0001-16). Relatório mensal nov/2026 no site da Sparta (`sparta.com.br/uploads/CDII11_RelatorioMensal_2026_11.pdf`). **Não publica % por indexador**: tem hedge total do risco de mercado, carrego de CDI + 1,5%, spread de crédito de 1,5%, duration de crédito de 5,4 anos; debêntures 92% e caixa 8% do PL; compromissadas reversas de -10,8%. Cota a R$ 90,60 contra VP de R$ 97,42 (cerca de 7% de deságio), PL R$ 2,7 bi, -1,0% no mês por marcação de crédito.
- **JURO11** (Sparta Infra FIC FI-Infra, CNPJ 42.730.834/0001-00). Relatório mensal nov/2026 (`.../JURO11_RelatorioMensal_2026_11.pdf`). **Não publica % por indexador**: meta de IMA-B 5 + 2%, carrego de IPCA + 9,3%, duration de 3,0 anos; debêntures 93% e caixa 7%; compromissadas reversas de -15,0%. **Não distribuiu rendimento referente a nov/2026** (R$ 0,00, pago em 14/12) por falta de reserva. Cota a R$ 93,05 contra VP de R$ 100,10.
- **IFRI11** (Itaú FIC FI-Infra CDI, CNPJ 53.556.099/0001-79). Carta do gestor nov/2026 (`assetfront.arquivosparceiros.cloud.itau.com.br/FND/IFRI11-carta-mensal.pdf`, link fixo que é sobrescrito todo mês). **Não publica % por indexador**: todas as taxas são CDI+ já com o derivativo. Crédito 95,37% do PL, caixa 3,79%, margem 1,93%, spread MTM de CDI + 1,98%, duration de 5,25 anos. Cota patrimonial -1,48% no mês, rendimento de R$ 1,00 (108,7% do CDI).
- **Lição.** FI-Infra "hedgeado" (CDII11, IFRI11) e FI-Infra de IMA-B 5 (JURO11) não publicam carteira por indexador, porque o indexador econômico é o do hedge (CDI) ou o do benchmark (IPCA). Para o app, não tratar isso como % por indexador sem documento. Os FI-Infra **não estão no Fundos.NET** (consulta por CNPJ volta vazia): a fonte é o site da gestora.
- **Como consultar o Fundos.NET.** `pesquisarGerenciadorDocumentosDados?...&tipoFundo=1&cnpjFundo=<CNPJ>` lista os documentos e `downloadDocumento?id=` baixa o PDF (às vezes em base64), mesma rotina do `resultados.js`. O site da Sparta exige User-Agent de navegador: com UA genérico o Mod_Security responde "Not Acceptable".
