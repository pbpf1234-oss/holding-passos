# 06. Advogado do Diabo & Auditoria: ataque dos EUA a Cuba (28/12/2026)

**Pedido do dono (28/12/2026):** resumão de como o ataque desta madrugada afeta a carteira. **Meu papel:** contraponto construtivo (Regra Suprema). Não bloqueio, eu doso. Não editei premissas, dados, código, cadastro nem relatório.
**O que li:** os 33 pareceres de hoje em `pareceres/especialistas/`: Arauto (fatos), Rigel (preços), 26 especialistas, Prumo/Esquadro, Leão/Fisco e mesas 02, 03, 04 e 05. Também consultei só para leitura `carteira_dados.json` (27/12 15h46), `premissas.json` e `cotacoes_longas.json`.
**O que conferi na fonte oficial:** federalreserve.gov (decisão de 09/12/2026) e portaldalegislacao.presidencia.gov.br (Lei 15.588/2026).
**Validador** (`validar_dados.ps1 -SemRelatorio`, rodado agora, só leitura): `1674 verificacoes em 15 acoes + 20 FIIs` / avisos de ROE 12m × ROE 5a em KLBN4, BBAS3, VALE3, EGIE3 e BBSE3 (antigos, sem relação com o ataque) / **`RESULTADO: ZERO DIVERGENCIAS`**.

## Resposta curta para o dono
1. **Concordo com a conclusão da casa no cenário de hoje:** nenhum teto, consenso ou recomendação muda por causa de um ataque limitado a um estaleiro. Isso vale também para a **regra de nunca vender por medo**.
2. **Discordo do tom de "a carteira já está protegida".** Ele saiu de três apoios frágeis:
   - preços de **antes** do ataque (a B3 estava fechada desde 23/12);
   - futuros negociados numa semana de feriado, com metade do volume;
   - uma conta de "dólar compensa juros" que **não vale num pânico em que o real não cede**.
3. **Na minha conta de estresse** (seção 1.2), uma escalada leva a carteira a cair de **6% a 7%, cerca de R$ 350 a R$ 410**. A conta mecânica do Prumo dava **+1,1%**.
   - **O que fazer:** nada, além de não vender.
   - **Por quê:** horizonte de 20 anos, rebalanceamento só por aporte e a política trata taxa alta como compra.
   - **O risco real:** o dono se assustar com um extrato vermelho que ninguém avisou que podia vir.
4. **Dois riscos pesam mais que Cuba e já existiam antes do ataque:**
   - **concentração:** a KLBN4 é 14,9% do patrimônio, contra o teto de 10% por ativo, e o setor está a 0,13 ponto do teto de 15%;
   - **74% do patrimônio é risco Brasil** (Ações BR + FIIs + Renda Fixa).

---

## 1. Complacência: onde a casa pode estar subestimando o risco

### 1.1 O "mercado não reagiu" ainda não foi testado
- **Fato (Rigel):** todo preço de ação, FII e ETF da B3 nos pareceres é de 23/12. Só futuros, câmbio offshore e cripto negociaram depois do ataque. A Bloomberg (Cudmore, via Arauto) alerta para "risco de exagero quando os mercados abrirem com volume".
- **Leitura:** a conclusão "quase nada muda" é **provisória**. O primeiro teste é hoje (B3 às 10h, Nova York às 11h30). O primeiro teste com volume normal é a semana de **04/01/2027**. O fim de semana de **02 e 03/01** é a janela clássica de "segunda onda", com o BTC negociando sozinho.
- **O que falta nos pareceres:** um aviso explícito ao dono de que a leitura vale "até a primeira semana com volume", e não "para sempre".

### 1.2 O "dólar compensa juros" (Prumo e mesa 05) não vale num pânico qualquer
Quatro problemas:
- **(a) O próprio dado da casa desmente a garantia.** O Meridiano mediu 119 meses:
  - correlação S&P em dólar × dólar em reais de só **−0,36**;
  - nos 20 meses de S&P −3%, o dólar **não subiu em 7**;
  - em **out/2018**, o real se valorizou e a perda virou **−13,6% em reais**.
- **(b) A mesa 05 dá o motivo para o colchão falhar justamente nesta crise.** Ela escreve que o Brasil "exporta petróleo e paga juro real de ~7,9%", e que isso "segura o real". Numa escalada por petróleo, o real pode **não** ceder. Aí o exterior cai inteiro em reais, sem amortecedor.
- **(c) A conta do Prumo põe as exportadoras a +5%** (grupo a), justo no cenário de saída de emergentes. A KLBN4, a VALE3 e a PETR4 caem junto com o Ibovespa num "pacote Brasil" (o Abismo e a Hematita dizem isso). A soma de +R$ 63 é otimista por construção.
- **(d) O cenário de estagflação ficou mais provável.** **Confirmado no site do Fed:** o FOMC **subiu** o juro em 09/12/2026 para 4,00–4,25%, por 12 a 0. O CPI está em 3,73% e o Treasury de 10 anos em 5,04%. Com petróleo mais caro, bolsa e títulos podem cair **juntos**, como em 2022. A "fuga para o Treasury que derruba juros" fica menos disponível.

**Minha conta de estresse** (ilustrativa, não é previsão; base: valores do Prumo, R$ 5.669,28):

| Bloco | Choque | Cenário A: real cede (dólar +5%) | Cenário B: real segura (dólar 0%) |
|---|---|---:|---:|
| Ações BR (R$ 2.280,41) | −10% (saída de emergentes, todas juntas) | −R$ 228,04 | −R$ 228,04 |
| FIIs (R$ 1.187,55) | −5% (NTN-B +0,5 p.p., régua da mesa 04) | −R$ 59,38 | −R$ 59,38 |
| Tesouro IPCA+ 2032 (R$ 735,34) | +50 pb (conta do Cupom) | −R$ 18,98 | −R$ 18,98 |
| ETFs de ações (R$ 1.193,29) | S&P −6% em US$ | −R$ 15,51 | −R$ 71,60 |
| GOLD11 (R$ 105,90) | ouro parado em US$ | +R$ 5,30 | R$ 0,00 |
| BTC (R$ 155,99) | −20% | −R$ 31,20 | −R$ 31,20 |
| **Total** | | **−R$ 347,81 (−6,1%)** | **−R$ 409,20 (−7,2%)** |

**Leitura:**
- Não é motivo para mexer em nada: perda de preço, renda contratada intacta e nenhuma empresa perto de "o bicho pegou".
- É motivo para **o CEO não escrever ao dono que "a carteira já tem proteção natural"**. O certo é: "numa escalada pode cair 6% a 7%; a regra é não vender e o aporte compra mais barato".

### 1.3 Juro no Brasil pode SUBIR, e não só "deixar de cair"
- Quase todos os pareceres tratam a escalada como "Copom adia cortes". A ata 283 já fala em "restrição maior e por mais tempo".
- **O Copom de 04/11 interrompeu os cortes e subiu as projeções** (XPML11, FNET 1403671). O precedente de out/2026 mostra o IPCA+ 2035 abrindo 116 pb em 3 semanas.
- **Quem sofre de verdade se a Selic subir:**
  - HGBS11: 74% da dívida em CDI;
  - HGRE11: R$ 462 mi a pagar em 2027, sem fonte divulgada;
  - HSLG11: 47% em CDI e Casas Bahia em recuperação judicial;
  - HGRU11: R$ 180 mi em CDI;
  - FLRY3, CMIG4 e EGIE3: dívida em CDI e valuation longo.
- Todos esses já estão com teto de 2% a 4,5% e quase todos em AGUARDAR. **A dosagem atual já cobre isso:** não proponho cortar.

### 1.4 Vetores de escalada pouco explorados
- **Petroleiros russos:** um bloqueio ou "quarentena" naval que intercepte navio russo rumo a Cuba é o vetor mais plausível de choque. A Rússia já mandou seus cidadãos estocarem mantimentos (Arauto).
- **Soma com Irã/Ormuz:** o Brent já está em US$ 88 a 91 por causa de Irã/Ormuz. Um segundo choque de oferta se soma ao primeiro, não começa do zero.
- **Brasil × EUA (canal que ninguém cobriu):**
  - o Itamaraty já repudiou as ameaças (Nota 398, 23/12) e, até 06h45, não tinha nota pós-ataque;
  - já existem a Seção 301 de 25% sobre o Brasil (WEGE3) e a tarifa proposta sobre aviões (Embraer, fora da carteira);
  - uma nota dura do Brasil pode atrair retaliação comercial. Pesa na WEGE3, na KLBN4 (sacos industriais exportados aos EUA já caíram 21%) e no humor sobre Brasil;
  - peso: pequeno a médio, só na escalada.

## 2. Ambev e a Bucanero (Cuba)

**Fatos (achado do Lupulo, documentos oficiais):**
- O 20-F de 2025 diz: "joint venture em Cuba, na qual o governo de Cuba é nosso sócio indireto".
- A operação foi desconsolidada em jan/2026 e virou coligada (ITR 1T26, nota 5.1).
- Os R$ 2.017,1 mi de caixa preso em Cuba saíram do consolidado.
- O "escopo" que saiu da base pesa no máximo 1,4% do EBITDA do 3T26.

**Onde a dosagem da mesa 02 está certa:** o custo financeiro é pequeno. A baixa total do investimento daria cerca de 0,3% do valor da empresa. A ABEV3 é 1,32% do patrimônio e não recebe aporte, porque o preço é quase o dobro do teto de R$ 7,62.

**Onde está subestimada:**
- **(a) O risco não é só a baixa contábil.** É jurídico e de governança. A Helms-Burton (Título III, ativo desde 2019) permite processar nos EUA quem "trafica" bens confiscados, com indenização que pode ser múltipla do valor do bem. **Não verificado** se a fábrica ou o sócio têm reclamação de confisco. O Lupulo não leu o fator de risco inteiro (SEC recusou com 403) e a mesa 02 não buscou processos.
- **(b) Três vínculos não foram conferidos:**
  - se o sócio cubano (Coralsa) aparece na **Cuba Restricted List** do Departamento de Estado;
  - se é ligado ao conglomerado militar GAESA;
  - qual parte de residência nos EUA (ADR na NYSE, controladora AB InBev com Anheuser-Busch) cai sob as regras da OFAC.
- **(c) O contexto mudou.** Num governo que bombardeia Cuba e puniu 11 empresas cubanas em 19/12, sanção secundária a sócios estrangeiros do Estado cubano deixa de ser hipótese remota.
- **(d) Uma pista sem confirmação:** a desconsolidação em jan/2026 coincide com o bloqueio de petróleo. Se foi perda de controle, o valor de R$ 681 mi pode já estar em risco.

**Calibragem proposta (proporcional; hoje não muda número):**
- Hoje: manter teto 5%, risco "baixo", Buffett 8,0 e moat Forte.
- Gravar **já** no cadastro o texto da mesa 02 (`analises/ABEV3.json` e `perfis/ABEV3.json`).
- **Gatilho com dose definida, mais firme que o da mesa 02:** se sair sanção, inclusão na lista ou processo Helms-Burton citando a Bucanero, a Coralsa ou sócios estrangeiros do Estado cubano, ou baixa (impairment) no 4T26 (18/02/2027), a dose é:
  - **teto 5 → 4**;
  - **risco baixo → temporario**;
  - **pilar gestão 8 → 7**.
- Por que cortar o teto, e não só o pilar: o tamanho de um passivo Helms-Burton é desconhecido e não cabe no "0,3%".
- Não é Quarentena: caixa líquido de R$ 19,2 bi.

## 3. Concentração: o evento agrava?

**KLBN4: R$ 843,00 = 14,87% (Prumo) / 14,86% (Esquadro).** Teto por ativo de 10%. Setor Papel e Celulose também em 14,87%, a 0,13 ponto do teto de 15%.
- **Agrava a chance de cruzar 15%, não o fundamento.** Nos dois rumos da crise o peso relativo da KLBN4 tende a subir:
  - escalada com dólar alto: exportadora sobe;
  - queda geral da B3 com a Klabin segurando melhor: o resto cai mais.
  - Bastam cerca de 1% de diferença (em 23/12 ela subiu 3,69% sozinha).
- **Pela política:** setor acima de 15% bloqueia aporte no setor, e a Klabin já está sem aporte (teto 2%). **Não há venda:** rebalanceamento só por aporte e nenhuma perda de fundamento. Concordo com a mesa 02. O aviso tem de ser humano, para não repetir o falso alarme de 17/12.
- **O que eu acrescento:**
  - (1) O racional do consenso em `premissas.json` ainda diz "posição já é 14,5%" (o Eucalipto também). O número certo é **14,9%**: corrigir o texto.
  - (2) Numa escalada, o risco próprio da Klabin pesa mais que o de outras: 83% da dívida em moeda estrangeira (com hedge contábil), alavancagem de 3,3x, caldeira parada e choque de químicos e frete que já custou R$ 70 mi no 3T26. **Mantenho teto 2%, risco temporario, sem Quarentena.**
  - (3) Régua para o dono: são precisos cerca de **R$ 2.760 de aportes em outros ativos** para a KLBN4 voltar a 10% (conta da mesa 02, conferida: R$ 843 ÷ 0,10 − R$ 5.669).

**Ações BR em 40,2% (acima do teto da banda de 40%):**
- O evento não agrava, e pode até corrigir sozinho: numa saída de emergentes, Ações BR caem mais e voltam para dentro da banda. Pela conta da mesa 03, o aporte volta a chegar às ações a partir de cerca de R$ 419 com a bolsa −10%.
- Mesmo com SPHQ e VOO no preço correto, Ações ficam em **40,02%**: ainda acima.

**A concentração que importa nesta crise:** **74,1% do patrimônio é risco Brasil** (Ações BR R$ 2.280,41 + FIIs R$ 1.187,55 + RF R$ 735,34 = R$ 4.203,30 de R$ 5.669,28). Numa crise de emergentes, esses blocos andam juntos.
- **A mitigação já está na regra:** Internacional em 22,9% (meta 25%) e RF em 13,0% (meta 15%) estão abaixo da meta e recebem o aporte primeiro. Nada a mudar; só dizer ao dono que a diversificação real dele hoje são os 25,7% de dólar.

## 4. Contradições e erros de dado

| # | Onde | O problema | Status da fonte | Correção proposta |
|---|---|---|---|---|
| 1 | **Contrato do Brent** | **Usam fev/27:** mesa 05 (gatilho 4), Abismo, Faisca, Meridiano, Bússola e Bloco. **Usam mar/27:** mesas 02 e 03, Basalto e Hematita. | O Brent ICE de **fev/27 vence em 31/12/2026**. O mar/27 vence em **29/01/2027**. Diferença de hoje: ~US$ 2,40 (90,77 × 88,38). | Gatilho único no **mar/27 (BZH27)** até 29/01/2027, depois abr/27. **Gatilho em fev/27 morre em 3 dias.** |
| 2 | **Limites diferentes** | Brent: 95/3 pregões, 100/5 pregões, 100/2 semanas, 110/1 semana. Dólar: 5,85 / 5,90 / 5,97 / 6,00. IPCA+ 2032: 7,60 (Rota) / 7,70 (mesa 04) / 7,80 (Lastro; Mosaico no 2035). Referência de juro: 7,37 / 7,39 / 7,43 (2035) / 7,49 (NTN-B 5a da Patria). | Não é erro, é falta de padrão. | Painel único (seção 6). Cada especialista guarda só o gatilho **da própria empresa** (ex.: R$ 5,97 da Klabin, R$ 3,50/gal do diesel da PETR4). |
| 3 | **"27% em FIIs"** | O Bússola diz que o bloco está "no teto de 27%". Veio da coluna "Atual na ordem" do CLAUDE.md, que está velha (43/17/11/27/2). | Real: **20,95%** (Prumo/Esquadro), abaixo da meta de 22%. | Corrigido pela mesa 04. Sugiro ao CEO apagar ou atualizar essa coluna do CLAUDE.md (não editei). |
| 4 | **PETR4** | Limite pessoal do Abismo de R$ 42,00 × motor R$ 40,73. | Vale o motor. | Já julgado. A mesa 02 acerta em **não subir o teto de 2%** mesmo com Brent a US$ 110 (o risco de intervenção cresce junto com o lucro). |
| 5 | **ITSA4** | O Basalto escreve "COMPRAR até R$ 13,17". O motor usa teto **R$ 5,85** (Bazin) e o app mostra AGUARDAR. | A contradição está dentro da casa: o **próprio consenso do 06** em `premissas.json` diz que o Bazin "não deve valer como teto" e "mantém a compra até R$ 13,17", mas o motor usa o menor dos dois. | Criar campo de **limite humano** no motor (como o R$ 6,00 da SAPR4). Até lá, app e parecer dizem coisas opostas ao dono. A margem real hoje é de só 2,7% abaixo de R$ 13,17. |
| 6 | **BBDC3 e ITSA4 "no plano do dia 25"** | A classe está acima da banda. | Só recebem com aporte acima de cerca de R$ 842 (mesa 03). | Não prometer compra ao dono. |
| 7 | **SAPR4** | Três limites: Bazin R$ 1,49 (motor/app), DCF R$ 6,62, limite humano R$ 6,00. | Mesma causa do item 5. | Mesmo campo de limite humano. |
| 8 | **SPHQ e VOO** | Preço-base de **14/12** (US$ 80,356 e 641,03) contra o fechamento de 24/12 (84,55 e 680,68). O consenso diz "saldo corrigido", mas `premissas.json` segue com 53,95 e 24,45, `precoData` 2026-12-14. | Confirmado por Prumo, Esquadro e Meridiano: **+R$ 24,44** no patrimônio (Internacional 23,2%). | `valuation.ps1` atualizar SPHQ/VOO junto com os demais, ou gravar a data real do preço. |
| 9 | **`cotacoes_longas.json` → `dolar` e `cripto.BTCUSD`** | Deslocados em um mês. | **Conferi:** `dolar["2026-11"]` = 5,6452, que é o fechamento de **24/12** (BRL=X, Rigel), não o de novembro. `ibov` e `sp500` estão certos. | Rigel corrige `mesBRT` para câmbio e cripto (rótulo do mês em UTC). Hoje erram as páginas de SPHQ/VOO/BTC em R$ e qualquer correlação feita com essa série. |
| 10 | **"Fed voltou a subir"** | Aparece em Meridiano, Quilate, mesa 05 e relatório 3T26 do Bradesco. | **CONFIRMADO** em federalreserve.gov: alta de 1/4 em 09/12/2026, para 4 a 4,25%, voto 12 a 0. O "10/12" do Quilate é a data de vigência. | Nada a corrigir. |
| 11 | **"Lei 15.588/2026"** | Só o Fisco cita; o Leão não. | **CONFIRMADO** no portal da legislação: lei de 15/12/2026 (DOU de 16/12, **retificada em 17/12**, retificação não lida). Art. 36: IRRF de 5% sobre LCI/LCA/CRI/CRA/LIG para pessoa física e, **no parágrafo único, sobre o que FII e Fiagro ganham com esses títulos, de forma definitiva**. Art. 38: só títulos emitidos a partir de 2027. Art. 40, IV: efeitos a partir de 01/01/2027. | **Não é Cuba, mas pesa mais que Cuba para o Papel:** reduz aos poucos o rendimento líquido de HGCR11, AFHI11, KNSC11, KNCR11 e dos Fiagros, conforme a carteira for rolando. Lastro e mesa 04 não consideraram; deve entrar **antes** de qualquer deslize 70/30 → 60/40. Leão e Fisco conferem a retificação juntos. |
| 12 | **Risco de GOLD11 e MUND11** | `premissas.json` → consenso = **temporario** (06 + mesa 05). `carteira_dados.json` → `val.consenso` = **baixo** ("Divisão fixa decidida pelo dono"; o `valuation.ps1` troca o consenso dos ETFs de peso fixo). O Quilate escreveu "baixo". | Sem efeito no peso (teto 10 e divisão fixa), mas o app mostra um risco diferente do consenso. | Motor preservar o `risco`/`racional` do consenso e só fixar o peso. |
| 13 | **KLBN4 "14,5%"** | Eucalipto e racional do consenso. | Real: 14,87%. | Corrigir o texto (seção 3). |
| 14 | **Parecer do Ponte (FI-Infra) sem bloco ```json** | Termina sem json; Rigel e Esquadro também não têm. | Quebra o formato que o `aplicar_pareceres.ps1` lê (hoje sem efeito, porque nada muda). | Exigir o json nas próximas rodadas. |
| 15 | **Tesouro IPCA+ 2050** | A política manda 100% do aporte de RF para ele se bater 8,0%, mas ele **não está** em `carteira_dados.json` → `ativos` (só 2032/2035/2040/2045). | O motor não o colocaria no plano. | Cadastrar o TD-IPCA2050 no radar antes de precisar. |
| 16 | PSSA3 R$ 40,41 (base) × R$ 40,32 (fechamento) | — | Sem efeito na decisão. | Conferir na próxima rodada do motor. |
| 17 | Brent AP US$ 88,23 × Bloomberg US$ 90,70 (Arauto) | — | Explicado pela troca de contrato (Rigel). | Nenhuma. |

## 5. Cobertura

- **Com posição (32 linhas, `qtd > 0`):** todas cobertas.
  - 15 ações: Eucalipto, Faisca, Basalto, Turbina, Lupulo, Hematita, Pulso, Ancora, Abismo e Nascente.
  - 10 FIIs: Rota, Mosaico, Mirante, Esquina e Vitrine.
  - Tesouro IPCA+ 2032: Cupom.
  - MUND11, GPUS11, SPHQ e VOO: Meridiano. GOLD11: Quilate. BTC: Bloco.
  - Caixa/trânsito (R$ 10,84) não precisa.
- **Radar:**
  - LVBI11 (extinto, incorporado ao HGLG11 em 14/12; retirar do radar após o leilão das frações);
  - XPML11, HGRU11, os 4 de papel e os 3 FI-Infra;
  - XLP, VWO, VEA e IXC;
  - TD 2035, 2040 e 2045.
- **Faltou:**
  - (a) **IAU** (radar de ETFs na base) não foi tratado como ativo próprio, só como lastro do GOLD11. Irrelevante para a decisão.
  - (b) **Canal Brasil × EUA** (nota do Itamaraty e retaliação comercial): ninguém tratou fora do Olheiro (Embraer).
  - (c) **Selic subindo**, e não só "adiando cortes", ficou sem número: só seguros e Vitrine mencionam.
  - (d) **Estresse integrado da carteira** num cenário de correlação alta: só a conta "cada bloco sozinho" do Prumo. Feito na seção 1.2.

## 6. Veredito por bloco

| Bloco | Veredito | Com o quê |
|---|---|---|
| **Ações BR** | **MANTER** os 15 tetos e recomendações | Três ajustes que não mudam número hoje: (1) ABEV3, gatilho com dose (teto 5 → 4, risco baixo → temporario) e cadastro da Bucanero já; (2) PETR4, não subir o teto de 2% com petróleo alto; (3) KLBN4, corrigir o racional para 14,9% e aviso humano se o setor cruzar 15% por preço, sem venda. Pendência antiga: limite humano no motor para ITSA4 e SAPR4. |
| **FIIs** | **MANTER** os 19 tetos + IFRI11 | Sem antecipar a 1ª parcela do CDII11 (concordo com a mesa 04: esperar o VP de dez/26). Lei 15.588 entra na conta do Papel antes de qualquer deslize 70/30 → 60/40. KNCR11 segue travado (P/VP 1,017). Na escalada com Selic subindo, o primeiro a rever é o HGBS11 e depois o HGRE11 (funding 2027): rever **preço de compra**, não teto. |
| **Exterior, ouro e BTC** | **MANTER** (divisão 20/12/68 do dono não se reabre; SPHQ e VOO sem aporte não é perda de fundamento) | (1) Parar de vender o "dólar compensa" como garantia. (2) Execução em dia de estresse: não comprar ETF da B3 entre 10h e 11h30 (NY fechada, ágio sobre a cota) e nunca com ágio acima de 0,5%. (3) BTC: teto 3, risco alto. GOLD11: segue "temporario" no consenso (corrigir o app). (4) Corrigir o preço-base de SPHQ/VOO. |
| **Renda Fixa** | **MANTER** | COMPRAR IPCA+ 2032 (maior taxa ofertada); levar ao vencimento, marcação não é motivo de venda. Com qualquer IPCA+ ofertado ≥ 8,0%, a política permite antecipar até cerca de R$ 399; **quem decide é o dono**. Cadastrar o TD-IPCA2050 antes de precisar. |

**Quarentena:** nenhuma. Nada do que aconteceu é "o bicho pegou".

## 7. Lista única de gatilhos (máximo 8)
1. **Brent ICE mar/27 (BZH27)** fechando acima de **US$ 100 por 5 pregões** (referência US$ 88,38 em 28/12). Válido até 29/01/2027; depois, abr/27. → Cenário de escalada: reabrir PETR4 (sem subir teto), o custo de VALE3 e KLBN4 e o Copom.
2. **PTAX de venda do BCB acima de R$ 6,00 por 5 dias úteis** (referência R$ 5,6779 em 24/12). Válido até 31/01/2027. → Saída de emergentes: conferir se o colchão do dólar funcionou. O aporte segue igual.
3. **Tesouro IPCA+ 2032** (taxa de compra, Tesouro Transparente) **≥ 7,70% por 3 pregões** (referência 7,39% em 23/12). → Rever **preços de compra** de FIIs e elétricas, não tetos. **Qualquer IPCA+ ofertado ≥ 8,00%** → prêmio excepcional (o dono decide se antecipa). Válido até 31/01/2027.
4. **DI futuro jan/2028 (DI1F28, B3) +0,50 p.p.** sobre o ajuste de 23/12 por 5 pregões, **ou** comunicado do Copom de 26–27/01/2027 sinalizando **alta** da Selic. → Rever HGBS11, HGRE11, HSLG11, HGRU11, FLRY3, EGIE3 e CMIG4 (preço de compra e gatilhos de cobertura). Válido até 29/01/2027. O ajuste de 23/12 é sem dado nos pareceres: o Rigel registra na abertura.
5. **Treasury 10 anos** (home.treasury.gov, Daily Par Yield) **acima de 5,25% por 3 dias** (referência 5,04% em 24/12). → Estagflação: bolsa e títulos caindo juntos; pesa em GPUS11, ouro e BTC. Válido até 31/01/2027.
6. **Escalada confirmada pelo Arauto:** retaliação cubana, segunda onda dos EUA, bloqueio ou quarentena naval, incidente com navio ou petroleiro russo, sanção nova da OFAC ou do Departamento de Estado, ou nota do Itamaraty seguida de medida comercial dos EUA contra o Brasil. → Reabrir este estudo em até 24 horas. Válido até 31/01/2027.
7. **ABEV3:** sanção, inclusão na Cuba Restricted List ou processo Helms-Burton citando a Bucanero, a Coralsa ou sócios estrangeiros do Estado cubano, ou baixa (impairment) no 4T26 (18/02/2027). → Teto 5 → 4, risco baixo → temporario, pilar gestão 8 → 7. Válido até 31/03/2027.
8. **Setor Papel e Celulose acima de 15,0%** em `resumo.setores` do motor. → Aviso humano ao dono: "subiu de preço, nada a vender, o aporte vai para os outros". Com a KLBN4 acima de 16%, o CEO reporta ao dono. Válido até o Comitê de 25/01/2027.

## Pontos que o CEO deve corrigir antes de publicar o resumão
1. Não escrever "a carteira já tem proteção natural". Usar a faixa de −6% a −7% numa escalada, com "não vender".
2. Trocar todo gatilho de Brent fev/27 por mar/27 (a mesa 05 também).
3. Gravar no cadastro a Bucanero (ABEV3) e o gatilho com dose.
4. Corrigir o texto de 14,5% → 14,9% no racional da KLBN4.
5. Encaminhar ao Rigel e ao CEO:
   - preço de SPHQ/VOO;
   - série de dólar e BTC deslocada;
   - consenso dos ETFs de peso fixo no app;
   - cadastro do TD-IPCA2050.
6. Encaminhar a Lei 15.588 ao Lastro, à mesa 04 e a Leão + Fisco (conferir a retificação de 17/12).
7. Deixar claro ao dono que tudo foi escrito **antes** da abertura da B3: a leitura vale até a primeira semana com volume (04/01/2027).

```json
{
  "data": "2026-12-28",
  "card": "06-advogado",
  "evento": "ataque dos EUA a Cuba (porto de Havana, 04h BRT)",
  "validador": "ZERO DIVERGENCIAS (1674 verificacoes; avisos antigos de ROE 12m x 5a em KLBN4, BBAS3, VALE3, EGIE3, BBSE3)",
  "quarentenas": {},
  "vereditos": {
    "acoes": { "veredito": "MANTER", "calibrar": [
      "ABEV3: gatilho com dose (teto 5->4, risco baixo->temporario, pilar gestao 8->7) se sancao/Cuba Restricted List/Helms-Burton citar Bucanero/Coralsa ou impairment no 4T26; cadastrar a JV ja",
      "PETR4: nao subir teto de 2% mesmo com Brent alto",
      "KLBN4: racional 14,5% -> 14,9%; aviso humano se setor cruzar 15% por preco; sem venda; teto 2 temporario mantido",
      "ITSA4/SAPR4: limite humano no motor (pendencia antiga)"
    ] },
    "fiis": { "veredito": "MANTER", "calibrar": [
      "CDII11: nao antecipar 1a parcela (esperar VP dez/26)",
      "Lei 15.588/2026 (IRRF 5% em CRI/CRA/LCI/LCA/LIG emitidos a partir de 2027, inclusive dentro de FII/Fiagro) entra na conta do Papel antes de deslizar 70/30 -> 60/40",
      "Escalada com Selic subindo: rever preco de compra de HGBS11 e HGRE11 primeiro, nao tetos"
    ] },
    "exteriorOuroBtc": { "veredito": "MANTER", "calibrar": [
      "nao tratar o colchao do dolar como garantia (correlacao -0,36; falhou em 7 de 20 meses ruins; out/2018)",
      "nao comprar ETF da B3 entre 10h e 11h30 em dia de estresse; agio maximo 0,5%",
      "corrigir preco-base SPHQ/VOO (+R$ 24,44) e o risco de GOLD11/MUND11 no app (temporario no consenso)"
    ] },
    "rendaFixa": { "veredito": "MANTER", "calibrar": [
      "COMPRAR IPCA+ 2032; IPCA+ ofertado >= 8,0% = premio excepcional (dono decide antecipar ate ~R$ 399)",
      "cadastrar TD-IPCA2050 no radar"
    ] }
  },
  "estresseIlustrativo": { "base": 5669.28, "cenarioA_realCede": { "rs": -347.81, "pct": -6.1 }, "cenarioB_realSegura": { "rs": -409.20, "pct": -7.2 }, "contaPrumoMecanica": { "rs": 63.19, "pct": 1.11 } },
  "gatilhos": [
    { "n": 1, "ativoReferencia": "Brent ICE mar/27 (BZH27)", "condicao": "fechamento > US$ 100 por 5 pregoes", "referencia": "US$ 88,38 (28/12/2026)", "acao": "cenario de escalada: PETR4 sem subir teto, custo VALE3/KLBN4, Copom", "validade": "2027-01-29 (depois abr/27)" },
    { "n": 2, "ativoReferencia": "PTAX venda BCB (SGS 1)", "condicao": "> R$ 6,00 por 5 dias uteis", "referencia": "R$ 5,6779 (24/12/2026)", "acao": "conferir colchao do dolar; aporte igual", "validade": "2027-01-31" },
    { "n": 3, "ativoReferencia": "Tesouro IPCA+ 2032 (taxa de compra, Tesouro Transparente)", "condicao": ">= 7,70% por 3 pregoes; qualquer IPCA+ ofertado >= 8,00%", "referencia": "7,39% (23/12/2026)", "acao": "rever precos de compra de FIIs/eletricas, nao tetos; >= 8% premio excepcional (dono decide antecipar)", "validade": "2027-01-31" },
    { "n": 4, "ativoReferencia": "DI futuro jan/2028 (DI1F28, B3) ou comunicado do Copom 26-27/01/2027", "condicao": "+0,50 p.p. sobre o ajuste de 23/12 por 5 pregoes, ou Copom sinalizando alta", "referencia": "ajuste de 23/12/2026 (Rigel registra; sem dado nos pareceres)", "acao": "rever HGBS11, HGRE11, HSLG11, HGRU11, FLRY3, EGIE3, CMIG4", "validade": "2027-01-29" },
    { "n": 5, "ativoReferencia": "Treasury 10 anos (home.treasury.gov Daily Par Yield)", "condicao": "> 5,25% por 3 dias", "referencia": "5,04% (24/12/2026)", "acao": "estagflacao: bolsa e titulos juntos; GPUS11, ouro, BTC", "validade": "2027-01-31" },
    { "n": 6, "ativoReferencia": "ficha do Arauto", "condicao": "retaliacao cubana, segunda onda, bloqueio/quarentena naval, incidente com navio russo, sancao nova OFAC/Estado, ou nota do Itamaraty seguida de medida comercial dos EUA contra o Brasil", "referencia": "nenhum ate 06h45 de 28/12/2026", "acao": "reabrir este estudo em 24 h", "validade": "2027-01-31" },
    { "n": 7, "ativoReferencia": "ABEV3", "condicao": "sancao / Cuba Restricted List / processo Helms-Burton citando Bucanero, Coralsa ou socios estrangeiros do Estado cubano; ou impairment no 4T26 (18/02/2027)", "referencia": "JV no 20-F 2025; coligada desde jan/2026", "acao": "teto 5->4, risco baixo->temporario, pilar gestao 8->7", "validade": "2027-03-31" },
    { "n": 8, "ativoReferencia": "setor Papel e Celulose (resumo.setores do motor) / KLBN4", "condicao": "setor > 15,0%; KLBN4 > 16%", "referencia": "14,87% (28/12/2026)", "acao": "aviso humano sem venda; acima de 16% o CEO reporta ao dono", "validade": "2027-01-25" }
  ],
  "contradicoesPrincipais": [
    "Brent fev/27 vence 31/12/2026: usar mar/27",
    "ITSA4 teto motor 5,85 x consenso 06 'compra ate 13,17'",
    "SPHQ/VOO com preco de 14/12 na base",
    "cotacoes_longas dolar e BTCUSD deslocados 1 mes (2026-11 = fechamento de 24/12)",
    "GOLD11/MUND11: consenso temporario x app baixo",
    "KLBN4 14,5% x 14,87%",
    "FIIs 27% (CLAUDE.md velho) x 20,95%",
    "Ponte (FI-Infra) sem bloco json",
    "TD-IPCA2050 fora do cadastro"
  ],
  "fontesConfirmadasPeloAdvogado": [
    "federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm: alta de 1/4 para 4-4,25%, 09/12/2026, 12-0",
    "portaldalegislacao.presidencia.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm: Lei 15.588 de 15/12/2026, arts. 36, 38, 40 IV (retificacao de 17/12 nao lida)"
  ],
  "naoConfirmado": [
    "Coralsa na Cuba Restricted List ou ligacao com GAESA",
    "existencia de processo Helms-Burton contra Ambev/AB InBev",
    "motivo da desconsolidacao da Bucanero",
    "ajuste do DI1F28 de 23/12/2026",
    "reacao real da B3 (abre 10h de 28/12)"
  ]
}
```
## FIM DO PARECER
