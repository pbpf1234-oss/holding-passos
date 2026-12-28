# Prumo (matemático) — Pesos da carteira por ativo, classe e canal de risco — 28/12/2026

Pedido do CEO: quanto da carteira está em cada canal de risco, no dia do ataque dos EUA a Cuba. **Só contas, sem opinião.**

## Base e método (igual ao app)
- Valor da posição = `vAt` do `app.js` (linha 115): **qtd × preço × dólar (se o ativo é em US$)**, com `px(a)` = cotação ao vivo se houver, senão preço-base do Comitê.
- Arquivo: `carteira_dados.json` (versão 2026-12-27 15:46 -03:00, `dataBase` 26/12/2026), idêntico ao `origin/main` conferido hoje às 06:48 (Brasília).
- **Ações, FIIs, ETFs da B3, SPHQ/VOO e Tesouro:** preço-base do Comitê. A B3 não abriu hoje ainda (06:48) e o último `cotacoes.json` (25/12 22:01Z, fechamentos de 23/12 na B3 e 24/12 nos EUA) é **mais velho que a base**; pela regra do app (linha 3024) a base prevalece. Para ações e FIIs a base é igual ao fechamento de 23/12, exceto PSSA3 (base 40,41 × 40,32 no `cotacoes.json`).
- **Dólar e Bitcoin:** o app busca sempre na fonte. Busquei agora na mesma fonte (AwesomeAPI): **USD-BRL 5,6483** (28/12 05:00) e **BTC-BRL 275.564** (28/12 06:42, −2,9% no dia).
- Tesouro IPCA+ 2032: PU-base 3.197,1304 (PU oficial de venda de 23/12 = 3.197,12, Tesouro Transparente).
- Caixa BTG = R$ 0,00; Proventos em trânsito = R$ 10,84.

**Patrimônio total: R$ 5.669,28** (o resumo da base, com dólar 5,6487 e BTC 282.252, dá R$ 5.673,10; a diferença de R$ 3,82 é o BTC de hoje e o dólar).

## 1. Por ativo (qtd > 0), do maior para o menor
| Ativo | Classe | Setor | Valor (R$) | % do patrimônio | Preço usado |
|---|---|---|---:|---:|---|
| KLBN4 | acoes | Papel e Celulose | 843,00 | 14,87% | 300 × 2,81 (base) |
| Tesouro IPCA+ 2032 | tesouro | — | 735,34 | 12,97% | 0,23 × 3.197,13 (PU-base) |
| MUND11 | etfs | — | 624,18 | 11,01% | 6 × 104,03 (base) |
| CMIG4 | acoes | Energia Elétrica | 326,10 | 5,75% | 30 × 10,87 (base) |
| SPHQ | etfs | — (EUA) | 304,73 | 5,38% | 0,6714 × US$ 80,356 (base) × 5,6483 |
| BBAS3 | acoes | Bancos | 288,80 | 5,09% | 20 × 14,44 (base) |
| WEGE3 | acoes | Bens de Capital | 282,54 | 4,98% | 6 × 47,09 (base) |
| HGLG11 | fiis | Logística | 257,29 | 4,54% | 1,73 × 148,72 (base) |
| KNRI11 | fiis | Híbrido | 157,96 | 2,79% | 1 × 157,96 (base) |
| BTC | cripto | — | 155,99 | 2,75% | 0,00056606 × 275.564 (ao vivo 28/12) |
| RBVA11 | fiis | Renda Urbana | 155,40 | 2,74% | 20 × 7,77 (base) |
| VOO | etfs | — (EUA) | 138,10 | 2,44% | 0,0381 × US$ 641,03 (base) × 5,6483 |
| GPUS11 | etfs | — | 126,25 | 2,23% | 1 × 126,25 (base) |
| JSRE11 | fiis | Lajes Corporativas | 118,54 | 2,09% | 2 × 59,27 (base) |
| HGRE11 | fiis | Lajes Corporativas | 110,89 | 1,96% | 1 × 110,89 (base) |
| GOLD11 | etfs | — | 105,90 | 1,87% | 5 × 21,18 (base) |
| PMLL11 | fiis | Shoppings | 98,60 | 1,74% | 1 × 98,60 (base) |
| BTLG11 | fiis | Logística | 98,00 | 1,73% | 1 × 98,00 (base) |
| HSLG11 | fiis | Logística | 79,99 | 1,41% | 1 × 79,99 (base) |
| ITSA4 | acoes | Bancos | 76,92 | 1,36% | 6 × 12,82 (base) |
| ABEV3 | acoes | Bebidas | 74,95 | 1,32% | 5 × 14,99 (base) |
| HGBS11 | fiis | Shoppings | 71,48 | 1,26% | 4 × 17,87 (base) |
| BBDC3 | acoes | Bancos | 65,35 | 1,15% | 5 × 13,07 (base) |
| VALE3 | acoes | Mineração | 55,10 | 0,97% | 1 × 55,10 (base) |
| EGIE3 | acoes | Energia Elétrica | 52,38 | 0,92% | 2 × 26,19 (base) |
| FLRY3 | acoes | Saúde | 43,74 | 0,77% | 2 × 21,87 (base) |
| PETR4 | acoes | Petróleo e Gás | 41,04 | 0,72% | 1 × 41,04 (base) |
| PSSA3 | acoes | Seguros | 40,41 | 0,71% | 1 × 40,41 (base) |
| ALZR11 | fiis | Renda Urbana | 39,40 | 0,69% | 4 × 9,85 (base) |
| BBSE3 | acoes | Seguros | 36,26 | 0,64% | 1 × 36,26 (base) |
| SAPR4 | acoes | Saneamento | 32,80 | 0,58% | 5 × 6,56 (base) |
| ALUP4 | acoes | Energia Elétrica | 21,02 | 0,37% | 2 × 10,51 (base) |
| Proventos em trânsito | caixa | — | 10,84 | 0,19% | saldo da base |
| **Total** | | | **5.669,28** | **100,00%** | |

(Cada % arredondado no centavo da porcentagem; a soma das linhas pode diferir 0,01 p.p. do total.)

## 2. Por classe
| Classe | Valor (R$) | % atual | Meta | Banda | Situação (só conta) |
|---|---:|---:|---:|---|---|
| Ações BR (`acoes`) | 2.280,41 | 40,22% | 35% | 30–40% | 0,22 p.p. acima do teto da banda |
| Internacional (`etfs`) | 1.299,16 | 22,92% | 25% | 20–30% | dentro, abaixo da meta |
| FIIs (`fiis`) | 1.187,55 | 20,95% | 22% | 17–27% | dentro, abaixo da meta |
| Renda Fixa (`tesouro`) | 735,34 | 12,97% | 15% | 10–20% | dentro, abaixo da meta |
| Bitcoin (`cripto`) | 155,99 | 2,75% | 3% | 2–4% | dentro, abaixo da meta |
| Caixa / Trânsito (`caixa`) | 10,84 | 0,19% | sem meta | — | munição |
| **Total** | **5.669,28** | **100%** | | | |

Fatos de teto (só conta, para o CEO): KLBN4 = 14,87% (teto de 10% por ativo); setor Papel e Celulose = 14,87% (teto setorial 15%: folga de 0,13 p.p.). MUND11 (11,01%) e Tesouro IPCA+ 2032 (12,97%) são isentos do teto por ativo (decisão do dono).

## 3. Agrupamentos (somas simples)
| Grupo | Ativos | Valor (R$) | % do patrimônio |
|---|---|---:|---:|
| (a) Exportadoras / commodities | KLBN4, WEGE3, VALE3, PETR4 | 1.221,68 | 21,55% |
| (b) Dólar / exterior | MUND11, SPHQ, BTC, VOO, GPUS11, GOLD11 | 1.455,14 | 25,67% |
| (c) Sensíveis a juros longos | 10 FIIs (1.187,55) + Tesouro IPCA+ 2032 (735,34) + CMIG4, EGIE3, ALUP4 (399,50) + SAPR4 (32,80) | 2.355,19 | 41,54% |
| (d) Bancos e seguros | BBAS3, ITSA4, BBDC3, PSSA3, BBSE3 | 507,74 | 8,96% |
| (e) Consumo / saúde | ABEV3, FLRY3 | 118,69 | 2,09% |
| Caixa / trânsito | — | 10,84 | 0,19% |
| **Soma** | (grupos não se sobrepõem) | **5.669,28** | **100%** |

Dentro do (b): em US$ direto (SPHQ + VOO) = R$ 442,83 (7,81%); ETFs da B3 lastreados no exterior (MUND11 + GPUS11 + GOLD11) = R$ 856,33 (15,10%); BTC = R$ 155,99 (2,75%).

## 4. Sensibilidade mecânica — conta de "e se", NÃO é previsão
Hipóteses de conta: cada choque aplicado só ao grupo indicado, todo o resto parado; no (i) os ETFs da B3 lastreados no exterior e o BTC andam 1 para 1 com o dólar (simplificação: na vida real o preço deles em US$ também se mexe).

| Cenário | Base do choque (R$) | Variação do patrimônio (R$) | Variação do patrimônio (%) | Patrimônio depois (R$) |
|---|---:|---:|---:|---:|
| (i) Dólar +5% (grupo b, BTC incluído) | 1.455,14 | +72,76 | +1,28% | 5.742,04 |
| (ii) Grupo (a) +5% | 1.221,68 | +61,08 | +1,08% | 5.730,36 |
| (iii) Grupo (c) −3% | 2.355,19 | −70,66 | −1,25% | 5.598,62 |
| Os três juntos (soma simples) | — | +63,19 | +1,11% | 5.732,47 |

Leitura de régua: cada 1% de movimento no grupo (b) mexe R$ 14,55 no patrimônio; no (a), R$ 12,22; no (c), R$ 23,55.

## Não confirmado / observação de dado (para o CEO e a mesa 05)
- **SPHQ e VOO com preço-base abaixo do último fechamento conhecido:** base US$ 80,356 e US$ 641,03; `cotacoes.json` de 24/12 traz US$ 84,55 e US$ 680,68. O app mostra a base porque a cotação de 24/12 é mais velha que a versão da base. Pelo fechamento de 24/12, os dois somariam **+R$ 24,44** (SPHQ +15,90; VOO +8,54) e o patrimônio iria a R$ 5.693,72; o grupo (b) a R$ 1.479,58 (25,99%). Não corrigi nada (não é arquivo meu): fica para quem cuida do preço-base conferir de onde vieram 80,356 e 641,03.
- Ações e FIIs: sem pregão hoje até esta conta (06:48); nenhum preço de 28/12 entrou. Quando a B3 abrir, os pesos mudam.
- O BTC usado é a cotação de agora (AwesomeAPI); o app tenta primeiro a CoinGecko, então o valor no celular pode diferir alguns reais.

```json
{
  "data": "2026-12-28",
  "especialista": "matematico",
  "patrimonioTotal": 5669.28,
  "fx": 5.6483,
  "btcBRL": 275564,
  "classes": {"acoes": 2280.41, "etfs": 1299.16, "fiis": 1187.55, "tesouro": 735.34, "cripto": 155.99, "caixa": 10.84},
  "grupos": {"a_exportadoras": 1221.68, "b_dolar_exterior": 1455.14, "c_juros_longos": 2355.19, "d_bancos_seguros": 507.74, "e_consumo_saude": 118.69},
  "sensibilidade": {"dolar_mais5": 72.76, "grupoA_mais5": 61.08, "grupoC_menos3": -70.66},
  "observacao": "SPHQ/VOO preco-base abaixo do fechamento de 24/12 (+R$ 24,44 se usado)"
}
```

## FIM DO PARECER
