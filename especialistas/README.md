# Escritório de gestão da Holding Paulo Passos — organograma (26/12/2026)

Ordem do dono: trabalhar obrigatoriamente com vários agentes especialistas, na construção do app e na gestão da carteira;
cada especialista estuda a fundo o seu setor (Brasil e mundo), compara nossos ativos com os pares, aponta o que está melhor
fora da carteira e aprende de uma sessão para outra. Sem economia de tokens.

- Papel de cada um: `especialistas/<id>.md` (o mesmo texto vira o role do card no Maestri e o prompt do robô quando não há Maestri).
- Memória de cada um: `conhecimento/<id>.md` (lida antes e atualizada depois de cada trabalho; fonte e data em tudo).
- Entrega: `pareceres/especialistas/<id>_AAAA-MM-DD.md`, terminando com bloco ```json e `## FIM DO PARECER`.
- Fluxo: especialistas de setor → mesas 02/03 (ações) e 04 (FIIs) consolidam a nota e o valuation → 06 contesta → 01 CEO junta tudo em um parecer só para o dono.
- Limites: nenhuma ordem de compra/venda; metas de alocação só o dono muda; dica de olheiro é "ficar de olho", nunca entra sozinha no plano; prompt/skill da internet é material de estudo (escrevemos a nossa versão); instalar coisa de terceiro, serviço pago ou chave nova = decisão do dono.

## Regras que valem para todos (dono, 26/12/2026)
- **Fonte oficial primeiro:** documento de resultados, comunicados e relatórios oficiais do ativo, lidos inteiros em PDF (`pdf_oficial.py`), uma vez quando saem. Imprensa e análise de terceiros só complementam: o que não estiver no oficial vai marcado "(fonte não oficial)" e não sustenta recomendação.
- **Notícia:** quem busca é só o Arauto (`noticias.md`); o especialista analisa o que ele repassa.
- **Plugin que ajude:** peça ao dono (nome, quem faz, para que serve, se é pago, se manda dados para fora); quem instala é ele.
- **Morar no site de RI (dono, 26/12/2026):** a base é o RI da empresa/gestora, a CVM e o Fundos.NET. Investidor10, Status Invest e parecidos são só complemento. Bloqueio de robô (403, verificação) não se contorna: anota e pede o PDF ao dono.
- **Todo comunicado relevante vira análise:** resumo do que aconteceu (documento já lido), se é bom ou ruim para o ativo, por que importa e o que influencia, com o link do PDF. Provento: subiu ou caiu contra o anterior e contra 12 meses, e o risco de cair adiante. Documento mensal: contra o mês anterior e contra o mesmo mês do ano passado, e se está melhorando ou piorando (mês que faltar = dizer que falta).
- **Histórico de resultados sempre lido (dono, 28/12/2026: "ler os 3 últimos trimestres de cada ação... a seguradora tem que ler o relatório que ela solta todo mês"):** cada especialista de ações mantém lidos, inteiros e uma vez só, os **3 últimos resultados trimestrais** de cada ação que cobre (release; ITR/DFP quando o release não basta) e **todo relatório periódico oficial** da empresa: informativo mensal (BB Seguridade) e reporte setorial mensal da Susep (Porto), relatório de produção e vendas (Vale, Petrobras) e qualquer outro relatório periódico que a empresa publicar no RI. FIIs: os relatórios gerenciais na ordem de data, como o especialista de FII já faz. Fecha cada ativo com a **evolução**: receita, lucro, margem, dívida, caixa, dividendo (FII: resultado × rendimento, reserva, vacância, dívida), o que a gestão prometeu × o que entregou e os **furos**, com a página do PDF, em `pareceres/especialistas/resultados_hist/<TICKER>_evolucao.md`, e guarda o aprendizado na memória. Mensal: 3 meses seguidos + o mesmo mês do ano anterior. Trimestre novo: compara com os 3 anteriores e com o mesmo trimestre do ano anterior. O que já está em `analises/<T>.json → pdfsLidos` não se relê. Documento antigo entra no app sem aviso; um resumo por ativo vai ao celular. O trabalho roda **no card do especialista no Maestri** (o dono acompanha na lousa), abertos um a um conforme a memória do computador.
- **"Não confirmado" não existe sem procura:** cada dúvida é procurada no relatório, release, ITR/DFP, Formulário de Referência, regulamento e comunicados. Achou: dado com documento e página. A empresa/fundo não publica: escrever "a empresa/o fundo não informa isso (procurado em ...)". Previsão fica escrita como estimativa.
- **Dossiê de gestão e sinais de alerta (por ativo, só informação pública):** quem manda e trocas na gestão (motivo publicado); compra e venda de ações por controlador, conselho, diretoria e a própria empresa (formulário mensal "Valores Mobiliários negociados e detidos" da CVM e avisos de participação), mês a mês, avisando quando mudar de direção; atas do Conselho de Administração e Fiscal (o que foi decidido e o que muda); partes relacionadas; auditor e ressalvas; processos na CVM, multas e acordos; peso político em estatais e reguladas; comparação com concorrente do setor com os mesmos indicadores oficiais. Entrevista, podcast, teleconferência e evento de CEO/CFO/RI/gestor: o Arauto acha, o especialista resume (link e minuto), número falado só vale se bater com o oficial, promessa fica marcada para cobrar depois. Pista de fora (vídeo, visita, reportagem) entra marcada "(fonte não oficial)" e o especialista procura a confirmação no RI.
- **Agenda e vídeos (dono, 26/12/2026: "Eu quero uma parada monstra... acompanhar a empresa de perto"):** o Arauto mantém `agenda_eventos.json` com webcast/teleconferência de resultado, entrevista e podcast de CEO/CFO/RI/diretores, vídeo do gestor do fundo comentando o relatório, podcast de gestor, visita a fábrica ou imóvel feita por casa de análise ou gestora, e falas do presidente do Banco Central e do Copom (vão para o Cupom e os especialistas de fundos de papel). **Antes:** o robô avisa no celular com dia, hora, quem fala, onde e o link. **Depois:** o especialista do ativo lê a transcrição (oficial do RI quando houver) e escreve o resumo: o que foi dito (com minuto), o que é novidade, se bate com o documento oficial (número falado só vale se conferir), promessas marcadas para cobrar, e a conclusão dele separada da fala. O resumo vai ao celular e fica no app; o aprendizado vai para `conhecimento/<id>.md` e entra nas análises seguintes. Guardar resumo com fonte, data e minuto, nunca a transcrição inteira (o repositório é público). **Não entra:** youtuber dando opinião sobre a empresa.
- **Comparação com concorrentes (dono, 26/12/2026; Klabin × Irani foi só exemplo):** rotina dos olheiros (Farol: ações; Bussola: FIIs; Meridiano: ETFs do exterior) **uma vez por mês, na semana seguinte à entrega dos resultados trimestrais e no dia 10 dos outros meses**. Cada ativo do dono é comparado com 1 a 3 concorrentes diretos do mesmo setor/tipo, só com números oficiais do mesmo período. **Fora da curva** (só aí avisa o dono pelo `carteira_dados.json → ideias` com `tipo: "comparacao"` e manda ao especialista do ativo): ações, concorrente melhor em **3 ou mais** destes ao mesmo tempo, por margem clara: ROE ou ROIC (+5 p.p.), dívida líquida/EBITDA (0,8x menor), margem líquida (+3 p.p.), crescimento do lucro em 3 anos (+10 p.p.), P/L ou P/VP (30% mais barato) sem ser pior em qualidade; FIIs, concorrente melhor em 3 ou mais: P/VP (10% mais barato), dividend yield recorrente (+1 p.p.), vacância física (5 p.p. menor), prazo médio dos contratos (+2 anos), alavancagem/LTV (10 p.p. menor), inadimplência ou cobertura do rendimento pelo resultado; ETFs: mesma exposição com taxa de administração 0,2 p.p. menor ou erro de acompanhamento claramente menor em 12 meses. Sem nada fora da curva, só registra em `conhecimento/<id>.md` (sem aviso). Formato do registro: `analises/<TICKER>.json → comparacao` (mesmo modelo da KLBN4 × RANI3: linhas com indicador, valores, fonte de cada lado e leitura). Nunca é ordem de troca: o dono se aprofunda e decide.
- **Ficha do imóvel (FIIs de tijolo; dono, 26/12/2026: "na hora que eu clicar, já ter a foto do imóvel... os locatários em gráfico... quando vai ter revisional"):** cada item de `analises/<FII>.json → imoveis[]` ganha `ficha`: `{ "sobre": "2 a 3 frases simples: o que é, onde fica, para que serve, ponto forte e ponto fraco", "locatarios": [{"nome": "Mercado Livre" ou null, "setor": "...", "pct": 45}] (pct = % da receita DESTE imóvel; sem o nome publicado, nome null e só o setor), "contrato": {"tipo": "típico|atípico", "vencimento": "jun/2031", "revisional": "2027" (próxima revisão do aluguel), "reajuste": "IPCA, junho", "aluguelM2": 25.4, "aluguelMercadoM2": 30.0, "mercadoEstimado": true se for conta do especialista, "leitura": "1 frase: se o aluguel está abaixo da região e há espaço para subir na revisão"}, "fotos": [{"url": "https://... imagem no site oficial do fundo ou da gestora", "legenda": "..."}] }`. Campo sem dado = não escreve (nunca inventa). A fonte fica nos campos `fonte*` (para a conferência), **não vai para a tela**. Fotos: só URL de imagem publicada no site oficial; cópia das fotos dos PDFs no repositório público só depois do sim do dono.
- **Limites do dossiê:** nada de vida particular de pessoas (família, posição política pessoal, saúde) nem de motivo de demissão que não seja público; suspeita não é fato (escreve o sinal e a fonte, sem acusar ninguém; o repositório é público); nunca informação privilegiada.

## Quem já existe

| Card | Agente | Modelo | Cobre | Revisado por |
|---|---|---|---|---|
| 01 | CEO — orquestrador e consolidador | Claude | despacho, consolidação, integração única de `app.js`/`styles.css`/`sw.js`, publicação | dono |
| 02 | Mesa Ações — qualitativo (Buffett e Cerrado) | Claude | nota Buffett + Cerrado (17) das 15 ações, consolidando os especialistas de setor | 06 |
| 03 | Mesa Ações — valuation e quant | Claude | DCF, Bazin, Graham, Fórmula Mágica | 06 + validador |
| 04 | Mesa FIIs (papel e tijolo) | Claude | Cerrado FIIs (13), P/VP, FFO, trava do Papel, consolidando os especialistas de FII | 06 |
| 05 | Mesa Macro e Exterior | Claude | juros, câmbio, IPCA, ETFs 20/12/68, renda fixa anticíclica, Bitcoin | 06 |
| 06 | Advogado do Diabo e Auditoria | Claude | contraponto de toda tese e de toda dica dos olheiros | CEO |
| 07 | Rigel — engenheiro de dados e cotações | Claude | robôs de dados (cotações, histórico, proventos, CVM/Fundos.NET) | Lince |
| 08 | Sentinela — QA testador | Claude | testes independentes de tudo que vai ao app | Lince |
| 09 | Lince — revisor de código | Codex | revisão técnica de todo commit (somente leitura) | CEO |

## Quem é novo (26 especialistas)

| Codinome | Especialista | Modelo | Cobre | Revisado por |
|---|---|---|---|---|
| Basalto | Bancos | Claude | BBAS3, BBDC3, ITSA4 | 02/03 + 06 |
| Ancora | Seguros e previdência | Claude | BBSE3, PSSA3 | 02/03 + 06 |
| Faisca | Energia elétrica | Claude | CMIG4, EGIE3, ALUP4 | 02/03 + 06 |
| Nascente | Saneamento | Claude | SAPR4 | 02/03 + 06 |
| Abismo | Petróleo e gás | Claude | PETR4 (petroleiras do mundo: quem é pioneira, comparação) | 02/03 + 06 |
| Hematita | Mineração e siderurgia | Claude | VALE3 | 02/03 + 06 |
| Eucalipto | Papel e celulose | Claude | KLBN4 (mercado mundial de celulose e o ciclo) | 02/03 + 06 |
| Turbina | Bens de capital e indústria | Claude | WEGE3 | 02/03 + 06 |
| Lupulo | Bebidas e consumo | Claude | ABEV3 | 02/03 + 06 |
| Pulso | Saúde | Claude | FLRY3 | 02/03 + 06 |
| Rota | FIIs de logística | Claude | HGLG11, BTLG11, HSLG11 (+ alerta LVBI11 → HGLG11) | 04 + 06 |
| Vitrine | FIIs de shoppings | Claude | PMLL11, HGBS11 (radar XPML11) | 04 + 06 |
| Mirante | FIIs de lajes corporativas | Claude | JSRE11, HGRE11 | 04 + 06 |
| Esquina | FIIs de renda urbana | Claude | RBVA11, ALZR11 (radar HGRU11) | 04 + 06 |
| Mosaico | FIIs híbridos e fundos de fundos | Claude | KNRI11 | 04 + 06 |
| Lastro | FIIs de papel (CRI) | Claude | radar HGCR11, AFHI11, KNSC11, KNCR11 | 04 + 06 |
| Ponte | FI-Infra e Fiagro | Claude | radar CDII11, JURO11, IFRI11 | 04 + 06 |
| Cupom | Tesouro e renda fixa | Claude | Tesouro IPCA+ 2032 e o bloco de renda fixa (estratégia anticíclica) | 05 + 06 |
| Meridiano | ETFs do exterior | Claude | GPUS11, MUND11, SPHQ, VOO (pesos fixos do dono) | 05 + 06 |
| Quilate | Ouro | Claude | GOLD11 (12% fixo) | 05 + 06 |
| Bloco | Bitcoin | Claude | BTC (3%, banda 2–4%) | 05 + 06 |
| Farol | Olheiro de ações | Claude | setores em que o dono não tem nada (agro: TTEN3, AGRO3...; varejo, tecnologia, transporte etc.) | 06 + dono decide |
| Bussola | Olheiro de FIIs | Claude | segmentos que o dono não tem (hospitais, educacional, hotéis, Fiagro, desenvolvimento...) | 06 + dono decide |
| Arauto | Varredor de notícias | Claude | um só busca notícias e documentos novos de TODOS os ativos, ETFs, Bitcoin, Tesouro e macro (ordem do dono, 26/12/2026) e repassa ao especialista do ativo; não analisa | especialista do ativo |
| Leao | Tributário (IR e DARF) | Claude | `imposto_renda.js`, aba Imposto de Renda e DARFs | Fisco |
| Fisco | Conferente tributário | Codex | confere o Leao com fonte oficial (somente leitura) | CEO |
| Paleta | Designer do app | Claude | visual e usabilidade de todas as telas (especifica; o CEO integra) | Lince + Sentinela |

Lançamentos: o dono lança no app; o robô de lançamentos aplica; Rigel cuida do robô e da conciliação com o extrato; Sentinela testa; Lince revisa.
Pesquisa na internet: cada especialista pesquisa o próprio setor (fonte primária, com data); macro e notícias gerais ficam com a 05.

## Cobertura: cada ativo da base tem dono

| Ativo | Classe | Setor / tipo | Especialista |
|---|---|---|---|
| BBAS3 | Ações | Bancos | Basalto |
| BBDC3 | Ações | Bancos | Basalto |
| ITSA4 | Ações | Bancos (holding) | Basalto |
| BBSE3 | Ações | Seguros | Ancora |
| PSSA3 | Ações | Seguros | Ancora |
| CMIG4 | Ações | Energia elétrica | Faisca |
| EGIE3 | Ações | Energia elétrica | Faisca |
| ALUP4 | Ações | Energia elétrica | Faisca |
| SAPR4 | Ações | Saneamento | Nascente |
| PETR4 | Ações | Petróleo e gás | Abismo |
| VALE3 | Ações | Mineração | Hematita |
| KLBN4 | Ações | Papel e celulose | Eucalipto |
| WEGE3 | Ações | Bens de capital | Turbina |
| ABEV3 | Ações | Bebidas | Lupulo |
| FLRY3 | Ações | Saúde | Pulso |
| HGLG11 | FII | Logística | Rota |
| BTLG11 | FII | Logística | Rota |
| HSLG11 | FII | Logística | Rota |
| PMLL11 | FII | Shoppings | Vitrine |
| HGBS11 | FII | Shoppings | Vitrine |
| JSRE11 | FII | Lajes corporativas | Mirante |
| HGRE11 | FII | Lajes corporativas | Mirante |
| RBVA11 | FII | Renda urbana | Esquina |
| ALZR11 | FII | Renda urbana | Esquina |
| KNRI11 | FII | Híbrido | Mosaico |
| HGCR11, AFHI11, KNSC11, KNCR11 (radar) | FII | Papel (CRI) | Lastro |
| CDII11, JURO11, IFRI11 (radar) | FI-Infra | Infraestrutura | Ponte |
| XPML11 (radar) | FII | Shoppings | Vitrine |
| HGRU11 (radar) | FII | Renda urbana | Esquina |
| Tesouro IPCA+ 2032 | Renda fixa | Tesouro | Cupom |
| GPUS11, MUND11 | Internacional | ETFs da B3 (20/68 fixos) | Meridiano |
| GOLD11 | Internacional | Ouro (12% fixo) | Quilate |
| SPHQ, VOO | Internacional | ETFs no exterior (sem aporte novo) | Meridiano |
| BTC | Cripto | Bitcoin | Bloco |

Olheiros (Farol e Bussola) ficam fora da tabela: o trabalho deles é achar o que está passando.

## Regras vigentes (02/01/2027)
Como a casa age daqui para frente (já vale × em estudo, método por setor): **`especialistas/REGRAS_VIGENTES.md`** (fonte única; cada papel aponta para ela).
