# Estudo: as mesas 02 a 05 ainda são necessárias? (CEO, 26/12/2026)

Pedido do dono: estudar se bastam os 26 especialistas. **Só estudo: nada foi fechado nem mudado.**

## 1. O que cada mesa faz hoje

| Mesa | O que entrega (vira número no `premissas.json` via `aplicar_pareceres.ps1`) | Os especialistas já fazem? |
|---|---|---|
| **02 Ações qualitativo** | Para as 15 ações: Diagrama do Cerrado (15 critérios, `cerrado15`), nota Buffett 0–10, classe do moat, status sugerido e recomendação qualitativa. A margem do DCF depende da nota Buffett e do moat. | **Em parte, repetido.** Os 10 especialistas de setor leem os mesmos balanços e dão tese e recomendação, mas não entregam nota Buffett nem Cerrado no formato que o motor lê, e cada um usa a própria régua. |
| **03 Ações valuation** | Para as 15 ações: LPA, VPA, DPA, ROE 5 anos, Ke, g, perfil (perene/cíclica), LPA normalizado, preço, Fórmula Mágica, status. É a entrada do DCF, Bazin e Graham. | **Não.** Nenhum especialista entrega esses números no formato do motor, e cada um mediria de um jeito. |
| **04 FIIs** | Para os 19 FIIs: Cerrado de FII (13), P/VP real, cobertura do FFO recorrente, Gordon, tipo tijolo/papel, radar, trava P/VP > 1 do papel. | **Em parte.** Os 7 especialistas de FII estudam fundo a fundo, mas não entregam o pacote estruturado nem garantem a mesma régua entre logística, shopping e papel. |
| **05 Macro e exterior** | Taxa do IPCA+ longo (`politicaRF.ipcaLongoAtual`), fonte da taxa e os dados dos ETFs. Leitura de juros e câmbio. | **Quase tudo.** Cupom (renda fixa), Meridiano (ETFs), Quilate (ouro) e Bloco (BTC) cobrem a área. Falta só quem junte numa leitura única de ciclo de juros e escreva os 2 campos de RF. |

## 2. O que se perde sem cada mesa
- **Sem a 03:** perde-se a **mesma conta para todas as ações** (LPA/VPA por ação da custódia, Ke 13–15%, g ≤ 4%, cíclica com o menor LPA). O validador compara com essa base. É a mesa mais difícil de tirar.
- **Sem a 02:** perde-se a **régua única** do Cerrado e da nota Buffett. Dez especialistas dariam dez réguas, e a margem dinâmica do DCF (10/15/20/25%) ficaria desigual entre setores.
- **Sem a 04:** perde-se quem junta os 7 especialistas de FII numa régua só e garante a trava P/VP > 1 e o limite do lado Papel em todos os fundos.
- **Sem a 05:** perde-se pouco: os 2 campos de renda fixa e a leitura de ciclo, que poderiam passar para o Cupom e o Meridiano.

## 3. O que depende delas no sistema
- `aplicar_pareceres.ps1` **exige** `parecer_02` a `parecer_05` com o bloco json e **para** se faltar uma ação no 02 ou no 03, ou um FII no 04.
- `orquestrador_maestri.ps1` despacha as ordens 02–05, e a publicação exige os pareceres 02–06 completos.
- O 06 (`ordem_06_advogado.md`) lê os quatro pareceres; o consenso usa a média das propostas 02–05 quando falta o json do 06.
- **Robô do PC do mercado (`varredura_noturna.ps1` + `prompts/*.md`):** as mesas lá rodam como `Agent` dentro da rodada (Fase 1a especialistas → Fase 1b mesas → 06). **Os cards da lousa não são usados pelo robô.** Tirar uma mesa exige mudar `prompts/comite_mensal.md`, `prompts/varredura_diaria.md`, `aplicar_pareceres.ps1` e o formato do json dos especialistas, e depois atualizar o servidor.

## 4. Recomendação do CEO (a contestar pelo 06)
| Mesa | Recomendação | Por quê |
|---|---|---|
| 02 | **Juntar com a 03** numa "Mesa Ações" só, mais tarde, depois de os especialistas de setor passarem a entregar Cerrado e nota Buffett no formato do motor. Até lá **fica**. | É a mais repetida com os 10 de setor, mas hoje é a única que dá régua única ao Cerrado e à nota Buffett, que mexem na margem do DCF. |
| 03 | **Fica.** | Garante a mesma conta para todas as ações e alimenta o validador. |
| 04 | **Fica**, como consolidadora dos 7 de FII. | Régua única e trava do Papel. |
| 05 | **Pode sair**, passando os 2 campos de renda fixa para o Cupom e os ETFs para o Meridiano; ou ficar só como leitura de ciclo. | É a mais coberta pelos especialistas. |
| Todas | **Só abrir o card na hora da rodada** (dia 25 e varredura), e fechar depois. | Hoje ficam paradas na lousa gastando memória; o robô do servidor não usa os cards. |

Nada disso foi aplicado: depende da decisão do dono. Qualquer mudança passa por scripts, prompts e servidor, com revisão do Lince.

## Contestacao do Advogado do Diabo
*(Card 06, 26/12/2026, contraponto construtivo: não bloqueia, só dosa. Li `aplicar_pareceres.ps1`, `orquestrador_maestri.ps1`, `prompts/comite_mensal.md` e `varredura_diaria.md` (seções 0.4/0.5), `ordem_02`, `ordem_03` e `ordem_05` (início), `ordem_03` (formato do json) e `especialistas/README.md`. As ordens 04 e 06 e o resto dos prompts eu não reli de ponta a ponta para este parecer: o que digo delas vem do estudo e do `aplicar_pareceres.ps1`.)*

### Veredito em uma linha
O estudo acerta no que deve ficar (03 e 04) e na 05, mas **subestima a 02**, **trata a junção 02+03 como ganho de eficiência quando ela remove a única contraprova interna do DCF**, e **não conta o custo no robô**: o `aplicar_pareceres.ps1` é escrito em torno de 4 pareceres e quebra de formas diferentes conforme a mesa que sair.

### Mesa 02: DISCORDO de "juntar com a 03 mais tarde"
1. **Independência.** A nota Buffett e a classe do moat da 02 definem a **margem do DCF** (10/15/20/25%) que a 03 usa para o preço máximo. Na mesma cabeça, quem escolhe LPA, Ke e g também escolheria a margem: um viés otimista nos números e na nota se soma, sem ninguém para notar. Hoje a margem é "o juízo de um sobre a conta do outro". O `aplicar_pareceres.ps1` ainda guarda isso na regra do **status mais restritivo entre 02 e 03** (`MaisRestrito`, fail-closed): com uma mesa só, essa checagem cruzada some.
2. **O estudo subestimou o que os 10 de setor NÃO entregam.** O json deles é resumo por ativo (recomendação, risco, teto sugerido, gatilho, fontes), sem Cerrado nem nota Buffett, e eles rodam **isolados uns dos outros** (Fase 1a). Ninguém ali compara KLBN4 com VALE3 ou BBAS3 com WEGE3. A régua única entre setores só existe porque a 02 vê os 10 de uma vez. Dez réguas, como o estudo mesmo diz, mexem na margem do DCF.
3. **Porém o estudo exagera a duplicação do outro lado.** A ordem da 03 já pede `cerrado15` ("se tiver opinião; o card 02 é o dono"), e o pilar 6 de Buffett (Preço vs. Valor) da 02 já invade a 03. A fronteira entre as duas está borrada, e isso pede **limpar o formato**, não fundir as mesas. Meu pedido: manter as duas, tirar `cerrado15` do json da 03 (hoje é opinião sobreposta), e deixar a 02 sem ver o preço-alvo da 03 antes de dar a nota.
4. **Se o dono mesmo assim quiser juntar:** só depois de os 10 especialistas entregarem Cerrado e nota Buffett em formato fixo **e** de a 06 passar a auditar nota × margem por amostra (hoje ela audita mais o resultado). E a mesa única deveria rodar em **duas passagens com contextos separados** (qualitativo primeiro, valuation depois), o que na prática é manter as duas.

### Mesa 03: CONCORDO que fica, com reserva
Fica: ela é a dona da entrada do motor (LPA/VPA/DPA por ação da custódia, Ke, g, perfil) e a base do validador. A reserva é que o estudo diz "a mais difícil de tirar" sem notar que ela também é a **mais frágil**: o `aplicar_pareceres.ps1` **para a rodada inteira** (`throw`) se faltar uma só das 15 ações, e a rodada anterior já teve KLBN4 e SAPR4 voltando como "NÃO CONFIRMADO". Sugiro que ação ausente mantenha o valor anterior e vá para a lista de avisos, em vez de derrubar tudo.

### Mesa 04: CONCORDO que fica, mas o motivo é maior que "régua única"
O estudo cita a trava P/VP > 1 do Papel. Falta dizer que a 04 também decide a **banda Tijolo × Papel (70/30 → 60/40)** e o limite do lado Papel em **19 fundos vistos por 7 especialistas isolados** (Lastro e Ponte, por exemplo, nunca se veem). Sem a 04, ninguém soma o Papel com FI-Infra e Fiagro, que o dono acabou de colocar no mesmo bloco. Mesma reserva da 03: o `throw` por FII ausente (`parecer 04 sem dados do FII`) é frágil demais para uma rodada com 7 autores.

### Mesa 05: CONCORDO que pode sair, mas "passar 2 campos para o Cupom" não basta
Concordo porque o peso dos 3 ETFs da B3 é fixo (20/12/68) e o próprio script diz que o parecer **não muda o peso**: o score e o rank da 05 são hoje decorativos. Mas o estudo subestimou três coisas:
1. **Leitura única de juros e câmbio.** Cupom, Meridiano, Quilate e Bloco são quatro olhares setoriais isolados. Quem junta Selic, Fed, IPCA, dólar e a pergunta "o ciclo de juros virou?" (que também dispara o deslize 70/30 → 60/40 do Papel e a estratégia anticíclica da RF) é a 05. Isso é **tese de ciclo**, não campo de planilha. Sugiro manter uma **"leitura de ciclo" curta**, aberta só na rodada, e não deixá-la dentro do Cupom, que seria juiz da própria tese de renda fixa.
2. **Revisor sumido.** O `especialistas/README.md` lista a 05 como "Revisado por" de Cupom, Meridiano, Quilate e Bloco. Sem a 05, esses quatro ficam só com a 06, e a 06 contesta, não pondera a carteira.
3. **Bug latente no script.** A linha `SetP $P.politicaRF 'ipcaLongoAtual' ([double]$D5.politicaRF.ipcaLongoAtual)` não verifica nulo: se a 05 sair e ninguém gravar esse campo, o PowerShell converte vazio em **0** e grava 0, contrariando a regra "dado nulo mantém o anterior". Isso afetaria a RF anticíclica.

### Recomendação "só abrir o card na hora da rodada": CONCORDO com condições
Concordo porque o robô do servidor usa `Agent` e não os cards. Mas o estudo não viu três pontos:
- **As mesas não têm arquivo de memória** (`conhecimento/` só tem os especialistas). O que a mesa "aprende" fica no contexto do card; fechar é perder isso, e o ganho de memória do computador é real, mas o custo de reabrir sem história também. Antes de fechar, dar às quatro mesas um `conhecimento/mesa-0X.md`, como os especialistas têm.
- O **fluxo manual pelo Maestri** (`orquestrador_maestri.ps1`) manda a ordem pelo **nome do card** (`maestri ask --batch`). Card fechado = ordem falha. Falta uma fase "abrir" (e uma "fechar") antes do despacho, respeitando a memória do computador e o texto digitado pelo dono.
- Quem fechar não pode ser eu nem a mesa: é decisão do CEO e do dono, e nada foi fechado por mim.

### O que teria de mudar no robô (checklist, nada aplicado)
| Se... | Mexer em |
|---|---|
| 05 sai | `aplicar_pareceres.ps1`: `ParecerJson 'parecer_05...'` (hoje dá `throw` se faltar), ramo `$D5.etfs` e `$D5.politicaRF.ipcaLongoAtual` (guardas de nulo); `orquestrador_maestri.ps1` (lista dos cards e a exigência "02–06" para publicar); `comite_mensal.md` e `varredura_diaria.md` (quatro `Agent` em paralelo viram três); `ordem_06` (lê quatro pareceres e o consenso usa média 02–05); `especialistas/README.md` (revisores). |
| 02 e 03 juntam | tudo acima mais o formato do json (hoje dois blocos, `acoes` duplicado), a regra `MaisRestrito`, o validador (quem é a fonte de `cerrado` e `notaBuffett`) e a ordem 06. |
| Só abre na rodada | `orquestrador_maestri.ps1` (fase abrir/fechar), memória por mesa, e teste de "card ausente" no `-Fase status`. |
| Qualquer um | `varredura_noturna.ps1` e o servidor (`git pull` manual da cópia do lançador), revisão do Lince e do validador com **ZERO DIVERGENCIAS**. |

### O que eu pediria ao CEO antes de decidir
1. Medir, em 1 ou 2 rodadas, **quantas vezes a 02 mudou a margem do DCF de um ativo** em relação ao que um especialista sozinho teria dado. Se foi quase nunca, a junção ganha força; se mudou, o estudo estava errado.
2. Decidir primeiro o que for barato e reversível: **separar `cerrado15` da 03**, **guardas de nulo no script**, **memória por mesa**. Só então discutir tirar mesa.
3. Não confirmei o quanto de memória cada card ocupa nem o custo em tokens: o estudo fala em "gastando memória" sem número. **NÃO CONFIRMADO**; peça a medição antes de contar isso como argumento.

## FIM DO PARECER
