# Ataque dos EUA a Cuba: efeito nos ETFs do exterior (Meridiano, `etfs-exterior`, 28/12/2026)

Pedido do dono (28/12/2026): estudar como o ataque desta madrugada afeta a carteira. Cobertura: **MUND11, GPUS11** (recebem aporte), **SPHQ, VOO** (mantidos, sem aporte) e o radar **XLP, VWO, VEA, IXC** (só referência). GOLD11 fica com o Quilate (ouro).

Base de fatos: ficha do Arauto (`noticias_guerra_cuba_2026-12-28.md`) e quadro de preços do Rigel (`precos_guerra_cuba_2026-12-28.md`, coleta 06h41–06h43 BRT). Não busquei notícias. Composição por dentro dos ETFs: `exterior_composicao.json` (Vanguard em 30/11/2026; Invesco em 24/12/2026). Posições: `carteira_dados.json` (dataBase 26/12/2026, dólar 5,6487). Histórico de 10 anos: `cotacoes_longas.json → sp500` (Yahoo ^GSPC) com o dólar **PTAX de fim de mês do Banco Central** (SGS 1). Uso a PTAX porque achei um erro na série de dólar do repositório (item 9).

**A divisão 20/12/68 (GPUS11/GOLD11/MUND11) é decisão do dono e não está em discussão aqui.**

## Resposta curta
**Para os ETFs do exterior, o ataque quase não muda nada.** A bolsa americana abriu os futuros em queda pequena: S&P 500 −0,51% e Nasdaq −1,01%. Parte dessa queda é da restrição de chips à China e começou antes do ataque. O dólar contra o real ficou parado (+0,05% no mercado de Londres). Pela minha conta ilustrativa, isso dá **cerca de −R$ 6 a −R$ 7** sobre os R$ 1.193 que o dono tem em ações do exterior, ou **0,1% do patrimônio**. Cuba não tem nenhuma empresa nesses índices. Energia e defesa somam juntas uns 5% a 10% de cada ETF, pequeno demais para o fundo andar diferente do mercado. **Nenhuma recomendação, teto ou plano muda.**

## 1. Quanto o dono tem e quanto cada movimento pesa (conta própria)
| Ativo | Posição (base de 26/12) | Em R$ |
|---|---|---|
| MUND11 | 6 cotas × R$ 104,03 | 624,18 |
| GPUS11 | 1 cota × R$ 126,25 | 126,25 |
| SPHQ | 0,6714 cota, saldo da base US$ 53,95 | ≈ 304,75 |
| VOO | 0,0381 cota, saldo da base US$ 24,45 | ≈ 138,11 |
| **Total de ações no exterior** | | **≈ 1.193,29 (21,0% de R$ 5.673,10)** |

- **Dólar:** cada 1% de alta ou queda do dólar contra o real mexe **≈ R$ 11,93** nesses quatro ETFs, para o mesmo lado do dólar.
- **Bolsa americana:** cada 1% do S&P 500 em dólar mexe **≈ R$ 9,58**. É a parte americana: GPUS11, SPHQ e VOO inteiros, mais 62,3% do MUND11. O SPHQ segue outro índice, então essa conta é aproximada.
- **Hoje (ilustrativo, nada medido; B3 abre às 10h e Nova York às 11h30):** −0,51% do S&P com o dólar +0,05% dá ≈ −0,46% na parte americana em reais. Na parte de fora dos EUA do MUND11 (≈ 38%), o MSCI de emergentes caiu −1% (Bloomberg, via Arauto). **Total ≈ −0,5% a −0,6%, ≈ −R$ 6 a −R$ 7.**

## 2. O "colchão" do dólar: funciona, mas não é garantido (fato histórico, conta própria)
Medi 119 meses, de fev/2017 a dez/2026 (dez/2026 parcial: PTAX até 24/12). A fonte é o S&P 500 do Yahoo contra a PTAX de fim de mês do Banco Central:
- A **correlação** entre o S&P em dólar e o dólar contra o real é **−0,36**. Na média, quando a bolsa americana cai, o dólar sobe contra o real e amortece a perda de quem é brasileiro.
- Nos **20 meses em que o S&P caiu mais de 3%**, o dólar subiu em 13. O S&P caiu em média **−6,21% em dólar**, o dólar subiu **+2,09%** e o S&P **em reais** caiu só **−4,31%**. O real absorveu cerca de 1/3 da queda.
- **Melhor exemplo, mar/2020 (pandemia):** S&P −12,5% em dólar e dólar +15,6%, então **+1,1% em reais**. Jun/2022: −8,4% em dólar e +1,5% em reais.
- **Contraexemplo, out/2018 (eleição no Brasil):** S&P −6,9% e dólar **−7,1%**, então **−13,6% em reais**. Quando o real se valoriza por motivo interno, o colchão vira um segundo tombo.
- **Hoje o colchão não foi acionado:** o dólar offshore está parado (5,6483 contra 5,6452). A PTAX de hoje só sai às 13h.

## 3. Energia, defesa e Caribe por dentro dos ETFs (`exterior_composicao.json`, conta própria)
A lista de empresas por setor fui eu que montei, pelo ticker. Pode faltar empresa pequena, e tirei dela homônimos que não são do setor (Schneider "SU", Torrent "TRP", Anglo American "AAL", PPL Corp).

| ETF (data da carteira) | Petróleo e gás | Defesa "pura" (LMT, RTX, NOC, GD, LHX, HII, LDOS, BAE, Rheinmetall) | Aeroespacial + defesa ampla (inclui GE, Boeing, Palantir, TransDigm, Howmet, Airbus, Safran) | Cruzeiros no Caribe (Royal Caribbean, Carnival, Norwegian) |
|---|---|---|---|---|
| GPUS11 (30/11) | 3,55% (Exxon 1,05; Chevron 0,66) | 1,02% | 2,68% | 0,20% |
| VOO (30/11) | 3,55% | 1,02% | 2,69% | 0,20% |
| SPHQ (24/12) | **4,86%** (ConocoPhillips 1,51; **refinarias** Valero 1,17 + Marathon 0,95 + Phillips 66 0,90 = 3,02%) | 1,19% (só Lockheed) | **5,59%** (GE 3,58; Lockheed 1,19; Howmet 0,82) | 0,00% |
| MUND11 (30/11; o arquivo cobre **75,8%** do peso) | ≥ 3,11% | ≥ 0,60% | ≥ 1,75% | ≥ 0,10% |

- **Cuba: 0%** em todos (não tem empresa listada). Brasil é 0,463% e México 0,198% do MUND11. O resto da América Latina é menor ainda.
- **Leitura:** petróleo e defesa juntos são de 5% a 10% de cada ETF. Se o petróleo subir 10%, a alta dessas ações compensa só uma fração pequena, e o resto do índice (tecnologia, consumo) sente mais os juros. **Não há "ganhador de guerra" escondido dentro dos ETFs do dono.**
- **SPHQ é o mais exposto a energia, pelas refinarias (3,02%).** O lucro delas depende da diferença entre o preço do diesel/gasolina e o do petróleo. Hoje o diesel de Nova York subiu +1,40% e o petróleo WTI +0,15% (Rigel), um leve vento a favor. Onde ficam as refinarias (Golfo do México) **não foi conferido**. A ficha do Arauto diz que não há efeito em refinaria ou porto do Golfo.

## 4. Ativo por ativo

### MUND11 (mundo todo; 68% do aporte do bloco)
1. **Efeito:** quase não muda (leve atrapalho hoje).
2. **Caminho:** bolsa global (62,3% EUA; 5,8% Japão; 3,2% Reino Unido; 11,9% emergentes, Vanguard 30/11) e dólar contra o real. O MSCI de emergentes fez −1% hoje (Bloomberg, via Arauto). Energia ≥ 3,11% e defesa ampla ≥ 1,75% nos 75,8% de peso que o arquivo cobre.
3. **Quanto pesa:** **pequeno** no cenário base (≈ −R$ 3 a −R$ 4 sobre R$ 624). **Médio** na escalada: com petróleo a US$ 110 e o Fed ainda subindo juros, Europa e Japão (importadores de petróleo) e emergentes sofrem. O dólar tende a subir e amortecer em reais.
4. **Recomendação/teto/plano:** **não muda.** CHEGOU A HORA DE COMPRAR MUND11 PORQUE é o mundo inteiro pela taxa mais baixa da B3 (0,22%) na divisão fixa do dono. Um ataque limitado não altera o lucro das 7 mil empresas. Isento do teto de 10% (decisão do dono).
5. **Oportunidade:** se a escalada derrubar a bolsa e o dólar não subir junto, o aporte de janeiro compra mais cotas mais baratas. A regra de comprar todo mês aproveita isso sozinha. **Risco:** na abertura (10h às 11h30, Nova York fechada), o formador de mercado precifica pelos futuros e o ágio sobre a cota pode passar de 0,5%.
6. **Vigiar:** ágio na B3 acima de 0,5% sobre a estimativa da cota no portal da Investo (regra: **preço máximo = estimativa × 1,005**); MSCI de emergentes −3% em um dia.
7. **Não confirmado:** 24,2% do peso que o arquivo da Vanguard não detalha; efeito real de hoje (B3 fechada na coleta).

### GPUS11 (S&P 500 na B3; 20% do aporte do bloco)
1. **Efeito:** quase não muda (leve atrapalho hoje).
2. **Caminho:** S&P 500 (futuro −0,51%) e dólar contra o real (parado). Juro americano: Treasury de 10 anos a 5,02% (−0,01 p.p., Bloomberg via Arauto). Energia 3,55% e defesa pura 1,02% (Vanguard 30/11).
3. **Quanto pesa:** **pequeno** no cenário base (≈ −R$ 0,60 sobre R$ 126). **Médio** na escalada, por dois motivos. O Fed subiu juro em 09/12 para 4,00–4,25% com "inflation remains elevated" ([Fed](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm)), e petróleo caro empurra a inflação, com risco de mais alta de juro. E o prêmio da bolsa americana sobre o Treasury já é curto (+0,9 p.p., minha memória de 26/12). Juro mais alto bate direto no preço.
4. **Recomendação/teto/plano:** **não muda.** CHEGOU A HORA DE COMPRAR GPUS11 PORQUE é o S&P 500 em reais pela estrutura irlandesa (15% de imposto no dividendo, e não 30%), na divisão fixa do dono. Nada do que aconteceu hoje mexe no lucro das 500 empresas.
5. **Oportunidade:** a mesma do MUND11 (aporte mensal em queda). **Risco:** o Nasdaq −1% é mais chip/China do que Cuba. Se a restrição de chips se espalhar, NVIDIA, Broadcom e Microsoft pesam mais no GPUS11 que qualquer guerra.
6. **Vigiar:** Treasury de 10 anos acima de 5,25% (hoje 5,02–5,04%); S&P à vista fechando −3% num dia; ágio na B3 acima de 0,5%.
7. **Não confirmado:** queda real de hoje no à vista; estimativa da cota de hoje no portal da Investo (não consultei).

### SPHQ (S&P 500 Quality, conta no exterior; sem aporte)
1. **Efeito:** quase não muda. É o que tem um pouco mais de "proteção" setorial.
2. **Caminho:** bolsa americana e dólar. Tem **4,86% em petróleo** (3,02% em refinarias), **1,19% em Lockheed Martin** e 3,58% em GE (motores de avião, civil e militar; a divisão de receita **não foi conferida**). Quase não tem Mag 7 (só Apple, 4,8%), por isso sente menos a queda dos chips.
3. **Quanto pesa:** **pequeno** (base). **Pequeno a médio** (escalada): refinarias e Lockheed ajudam um pouco. Visa e Mastercard (9,8% juntas) sentem se o consumo global esfriar.
4. **Recomendação/teto/plano:** **não muda.** AGUARDAR SPHQ (sem aporte) PORQUE está mantido por decisão do dono. Não se vende para rebalancear (`01_POLICY.md`), e um ataque limitado não é perda de fundamento.
5. **Oportunidade/risco:** nenhum para agir. Risco de medição: a base ainda usa US$ 80,356 por cota (saldo US$ 53,95). O fechamento de 24/12 é US$ 84,55 (US$ 56,77): diferença de ≈ R$ 16 no patrimônio, já avisada em 26/12.
6. **Vigiar:** margem das refinarias (diesel de Nova York contra WTI); ação da Lockheed só se houver escalada.
7. **Não confirmado:** % de defesa na receita da GE; local das refinarias.

### VOO (S&P 500, conta no exterior; sem aporte)
1. **Efeito:** quase não muda. Mesmo miolo do GPUS11 (energia 3,55%, defesa pura 1,02%).
2. **Caminho:** S&P 500 e dólar. Dividendo retido em 30% nos EUA (não muda com o evento).
3. **Quanto pesa:** **pequeno** (base; ≈ −R$ 0,60 sobre R$ 138). **Médio** (escalada), como no GPUS11.
4. **Recomendação/teto/plano:** **não muda.** AGUARDAR VOO (sem aporte) PORQUE está mantido por decisão do dono e o ataque não mexe no fundamento.
5. **Risco de medição:** a base usa US$ 641,03 por cota (saldo US$ 24,45), contra o fechamento de 24/12 de US$ 680,68 (US$ 25,96).
6. **Vigiar:** o mesmo do GPUS11.
7. **Não confirmado:** queda real de hoje.

### Radar (só referência; sem aporte por decisão do dono, não reabrir)
- **IXC (energia global):** é o único que **ganharia** numa escalada com petróleo a US$ 110. **Não muda nada:** o dono decidiu não remeter aporte pequeno para fora, e a carteira já tem petróleo pela PETR4 (que é da mesa de ações). Último preço de referência: US$ 55,99 (24/12, minha memória).
- **XLP (consumo básico dos EUA):** defensivo, tende a cair menos numa escalada. Só referência.
- **VWO (emergentes):** os emergentes caíram −1% hoje (MSCI, via Arauto). Já estão dentro do MUND11 (11,9%). Só referência.
- **VEA (desenvolvidos sem EUA):** Europa e Japão importam petróleo e sofrem mais com petróleo caro. Já estão dentro do MUND11. Só referência.

## 5. Cenários (separados de fato)
- **Fato (até 06h45):** ataque limitado; futuros dos EUA −0,5%/−1%; dólar global +0,2–0,3% (DXY 106,36); dólar contra o real parado; Treasury de 10 anos estável em ~5,02%; Brent fev/27 a US$ 90,77 (−0,03%).
- **Cenário base (ataque isolado, minha opinião):** a bolsa americana devolve a queda em dias. Efeito nos ETFs do dono abaixo de 1%, menos de R$ 12.
- **Cenário de escalada (opinião, sem probabilidade):** retaliação cubana, bloqueio naval no Estreito da Flórida, navio russo envolvido, Brent acima de US$ 100–110. Canal principal: **juros** (inflação de petróleo com o Fed já subindo), mais do que energia ou defesa dentro dos ETFs. Pelo histórico do item 2, um mês ruim típico seria **S&P −6% em dólar, ≈ −4% em reais**, cerca de **−R$ 50** sobre R$ 1.193 (0,9% do patrimônio). Isso supõe que o real se desvaloriza como de costume. Se o real não ceder, seria ≈ −R$ 74.

## 6. O que vigiar (gatilhos objetivos)
1. **Brent fev/27 fechando acima de US$ 100** (hoje 90,77): aí o canal inflação → juros passa a pesar.
2. **Treasury de 10 anos acima de 5,25%** (hoje 5,02–5,04%) ou abaixo de 4,80% (fuga para segurança).
3. **S&P à vista fechando −3% num dia.**
4. **PTAX acima de R$ 5,97** (máxima de 2026, 23/11): o real virando válvula de escape. Só informativo, o aporte segue igual.
5. **Ágio de MUND11/GPUS11 na B3 acima de 0,5%** sobre a estimativa da cota da Investo, no dia de qualquer compra.
6. **Sinais de escalada** (o Arauto acompanha): aviso da FAA renovado depois das 16h BRT, bloqueio naval, navios russos, sanção nova.

## 7. Não confirmado e onde procurei
- Movimento real de hoje de GPUS11, MUND11, SPHQ e VOO: a B3 e a NYSE não tinham aberto na coleta do Rigel.
- VIX (índice de medo da bolsa americana): não está no quadro do Rigel; não medi.
- Composição do MUND11 além de 75,8% do peso (o arquivo da Vanguard de 30/11 lista 687 de 7.047 empresas).
- Divisão civil/militar da receita da GE e local das refinarias do SPHQ: não procurei no RI das empresas (fora do escopo e sem efeito na recomendação).
- Estimativa da cota de hoje no portal da Investo: não consultei; só vale no dia de compra.

## 8. Proposta para a mesa 05 e o Comitê
- **Nada a mudar** em recomendação, consenso, teto ou plano de aporte dos ETFs. Os motivos: o efeito é pequeno, Cuba não pesa em nenhum índice, energia e defesa são fatias pequenas, e a divisão é fixa por decisão do dono.
- Atualizar o preço de SPHQ e VOO na base (pendência de 26/12; ≈ R$ 16 + R$ 9 no patrimônio).

## 9. Achado lateral: erro na série de dólar e Bitcoin do repositório (para o Rigel e o Bloco; não editei nada)
- `cotacoes_longas.json → dolar` está **deslocado em um mês**. O valor gravado no mês M é o dólar do **fim do mês M+1**.
  - Prova: em 36 meses (jan/2024 a dez/2026), comparado com a PTAX de fim de mês do Banco Central (SGS 1), o erro médio é **2,32%** contra o mesmo mês e **0,46%** contra o mês seguinte. Exemplos: "2026-11" = 5,6452, que é o dólar de 24/12; "2020-02" = 5,1927, que é o nível de fim de março de 2020.
- `cotacoes_longas.json → cripto.BTCUSD` tem o mesmo deslocamento. "2020-02" = US$ 6.438,64, que é o fechamento de março de 2020. "2021-10" = US$ 57.005, que é novembro. O `ibov` e o `sp500` estão certos ("2020-02" = 2.954,22, fim de fevereiro de 2020).
- **Causa provável:** `fundamentos_etf.js`/`fundamentos.js`, função `mesBRT(ts)`. O candle mensal de câmbio e de cripto do Yahoo começa às 00:00 UTC do dia 1. Convertido para o horário de Brasília, vira 21h do último dia do mês anterior e ganha o rótulo do mês errado.
- **Efeito:** nas páginas de SPHQ e VOO, o valor em R$ (fechamento × dólar "do mesmo mês") usa o dólar do mês seguinte. O BTC em R$ fica com o rótulo um mês adiantado. Eu mesmo errei com essa série nesta sessão: a primeira conta de correlação deu +0,04, e com a PTAX certa dá −0,36.
- **Proposta:** para símbolos de câmbio e cripto (`BRL=X`, `BTC-USD`), rotular o mês em UTC, ou usar o `gmtoffset`/`exchangeTimezoneName` que o Yahoo devolve, e regravar a série. Quem decide e corrige é o Rigel, integrado pelo CEO.

```json
{
  "especialista": "etfs-exterior",
  "data": "2026-12-28",
  "evento": "ataque dos EUA a Cuba (porto de Havana), 04h BRT",
  "ativos": [
    { "ticker": "MUND11", "efeito": "quase nao muda", "peso": "pequeno (base) / medio (escalada)", "recomendacao": "CHEGOU A HORA DE COMPRAR (sem mudanca)", "muda": false, "gatilho": "agio na B3 > 0,5% sobre a estimativa da cota; MSCI EM -3% num dia", "fontes": ["exterior_composicao.json (Vanguard 30/11/2026)", "precos_guerra_cuba_2026-12-28.md", "noticias_guerra_cuba_2026-12-28.md"] },
    { "ticker": "GPUS11", "efeito": "quase nao muda", "peso": "pequeno (base) / medio (escalada, via juros)", "recomendacao": "CHEGOU A HORA DE COMPRAR (sem mudanca)", "muda": false, "gatilho": "Treasury 10a > 5,25%; S&P a vista -3% num dia; Brent fev/27 > US$ 100", "fontes": ["exterior_composicao.json (Vanguard 30/11/2026)", "federalreserve.gov 09/12/2026"] },
    { "ticker": "SPHQ", "efeito": "quase nao muda", "peso": "pequeno", "recomendacao": "AGUARDAR (mantido sem aporte, sem mudanca)", "muda": false, "gatilho": "margem de refino (HO=F x CL=F)", "fontes": ["exterior_composicao.json (Invesco 24/12/2026)"] },
    { "ticker": "VOO", "efeito": "quase nao muda", "peso": "pequeno (base) / medio (escalada)", "recomendacao": "AGUARDAR (mantido sem aporte, sem mudanca)", "muda": false, "gatilho": "igual ao GPUS11", "fontes": ["exterior_composicao.json (Vanguard 30/11/2026)"] },
    { "ticker": "IXC", "efeito": "ganharia so na escalada", "recomendacao": "so referencia (decisao do dono)", "muda": false },
    { "ticker": "XLP", "efeito": "defensivo", "recomendacao": "so referencia", "muda": false },
    { "ticker": "VWO", "efeito": "leve atrapalho (MSCI EM -1%)", "recomendacao": "so referencia", "muda": false },
    { "ticker": "VEA", "efeito": "atrapalha na escalada (importadores de petroleo)", "recomendacao": "so referencia", "muda": false }
  ],
  "sensibilidade": { "baseRS": 1193.29, "porUmPctDolarRS": 11.93, "porUmPctSP500RS": 9.58, "efeitoIlustrativoHojeRS": "-6 a -7" },
  "historico10a": { "correlacaoSPxDolarBRL": -0.36, "mesesSPmenos3pct": 20, "dolarSubiuEm": 13, "mediaSPusd": -6.21, "mediaDolar": 2.09, "mediaSPbrl": -4.31, "fonte": "cotacoes_longas.json sp500 (Yahoo ^GSPC) x PTAX fim de mes BCB SGS 1, fev/2017-dez/2026" },
  "achadoLateral": "cotacoes_longas.json: series dolar e cripto.BTCUSD deslocadas 1 mes (mesBRT em candle 00:00 UTC); erro medio 2,32% vs PTAX do mesmo mes, 0,46% vs mes seguinte"
}
```

## FIM DO PARECER
