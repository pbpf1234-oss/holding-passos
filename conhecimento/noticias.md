# Memória do Arauto (varredor de notícias)

Criado em 26/12/2026 (ordem do dono: um só busca, os especialistas analisam). Registrar aqui, por data, o que já foi visto e repassado (ativo, fato, fonte), para não repassar duas vezes.

## Auditoria de acesso aos sites de RI e gestoras (26/12/2026, ordem do dono)
Teste feito com User-Agent honesto `HoldingPP-leitor-pdf/1.0`, só leitura, sem contornar nada. "ok" = a página abriu (200) e, onde marcado, o PDF oficial baixou. Reexecutar antes de confiar: bloqueio de robô muda.

| Ticker | Site de RI / gestora | Página de documentos (resultados/comunicados) | Acesso | Obs. |
|---|---|---|---|---|
| KLBN4 | ri.klabin.com.br | /divulgacoes-e-resultados/central-de-resultados/ e /aviso-comunicados-e-fatos-relevantes/ | ok | transcrição oficial das teleconferências em PDF (ver "Entrevistas") |
| CMIG4 | ri.cemig.com.br | /divulgacao-e-resultados/central-de-resultados e /avisos-comunicados-e-fatos-relevantes | ok (PDF do release baixou) | o caminho /informacoes-financeiras/... dá 404 (caminho errado, não é bloqueio) |
| BBAS3 | ri.bb.com.br | /informacoes-financeiras/central-de-resultados/ | ok com curl; **Python urllib falha no certificado** | ver alerta abaixo |
| WEGE3 | ri.weg.net | /informacoes-financeiras/central-de-resultados/ | ok | |
| ITSA4 | ri.itausa.com.br | /informacoes-financeiras/central-de-resultados/ | ok com curl; **Python urllib falha no certificado** | ver alerta abaixo |
| ABEV3 | ri.ambev.com.br | /informacoes-aos-acionistas/ (a página de resultados não foi localizada: /informacoes-financeiras/... dá 404) | ok (home e acionistas) | achar o caminho dos resultados na navegação do site |
| BBDC3 | www.bradescori.com.br | /informacoes-ao-mercado/central-de-resultados/ | ok | |
| VALE3 | vale.com/pt/investidores | /pt/comunicados-resultados-apresentacoes-e-relatorios | ok | |
| EGIE3 | www.engie.com.br/investidores (ri.engie.com.br não existe) | página e PDF do release (/wp-content/uploads/...Release-de-Resultados-3T26.pdf) | **recusado (403)** | home, /investidores e o PDF; não contornado. Pedir o PDF ao dono ou usar a CVM |
| FLRY3 | ri.fleury.com.br | /informacoes-financeiras-e-apresentacoes/central-de-resultados/ | ok | |
| PSSA3 | ri.portoseguro.com.br | /informacoes-aos-acionistas/central-de-resultados/ e /atas-assembleias-e-comunicados/ | ok | |
| PETR4 | www.investidorpetrobras.com.br | /resultados-e-comunicados/central-de-resultados/ | ok | |
| BBSE3 | www.bbseguridaderi.com.br | /informacoes-ao-mercado/central-de-resultados e /comunicados-e-fatos-relevantes | ok (PDF baixou) | |
| SAPR4 | ri.sanepar.com.br | /informacoes-financeiras/central-de-resultados/ (tem "Apresentações – Transcrição") | ok (PDF baixou) | |
| ALUP4 | ri.alupar.com.br | /pt/info-financeira/central-de-resultados | ok | muitos caminhos redirecionam; use o link da navegação |
| RBVA11 | riobravo.com.br (Rio Bravo) | /fundos/fii-rio-bravo-renda-varejo/ | ok | |
| KNRI11, KNSC11, KNCR11 | kinea.com.br | /fundos/fundo-imobiliario-kinea-<fundo>/ | ok | |
| HGLG11, HGRE11, HGRU11, PMLL11, HGCR11 | realestate.patria.com | /tijolo/<fundo>/ e /papel/hgcr11/ | ok | |
| JSRE11 | safra.com.br (Safra Asset) | /safra-asset/fundo-imobiliario/js-real-estate.htm | ok | jsre.com.br e js.com.br não existem |
| LVBI11 | sem site da gestora que abra (vbi.com.br está à venda; lvbi11.com.br e vbirealestate.com não resolvem) | só Fundos.NET | n/d | fundo em incorporação pelo HGLG11; último relatório gerencial 10/12/2026 segundo agregador (confirmar no Fundos.NET) |
| BTLG11 | btgpactual.com | página do fundo não localizada | **recusado (403)** em btgpactual.com e /asset-management | usar Fundos.NET |
| HSLG11 | hslg.hsifii.com -> www.hsinvest.com.br/fundos-listados/hsi-logistica/ | mesma página | ok | hsi.com.br tem certificado vencido (problema do site deles) |
| HGBS11 | hedgeinvest.com.br | /fundos/hgbs/ | ok | |
| ALZR11 | alzr11.alianza.com.br | página do fundo | ok | |
| XPML11 | xpasset.com.br (XP Asset) | página do fundo não localizada | **instável**: abriu na 1ª tentativa, depois 403 "Acesso Bloqueado" | usar Fundos.NET |
| AFHI11 | afhi11.com.br | /documentos (relatórios gerenciais em PDF) | ok | |
| CDII11, JURO11 | sparta.com.br | /sparta-cdii11/ e /sparta-fi-infra/ | ok | |
| IFRI11 | Itaú Asset (carta mensal em assetfront.arquivosparceiros.cloud.itau.com.br/FND/IFRI11-carta-mensal.pdf) | idem | ok (PDF) | itau.com.br/asset-management dá 404 |
| GPUS11, MUND11 | investoetf.com (Investo) | /etf/gpus11/ e /etf/mund11/ | ok | |
| GOLD11 | gestora não confirmada por mim (nota da B3 em b3.com.br/pt_br/noticias/negociacao-...) | idem | ok (B3) | a especialista de ouro confirma a gestora |
| SPHQ | invesco.com/us (ficha do ETF) | idem | ok | |
| VOO | investor.vanguard.com + fund-docs.vanguard.com (PDFs) | idem | ok | |
| Todos | CVM RAD (rad.cvm.gov.br) e Fundos.NET (fnet.bmfbovespa.com.br) | consulta pública | abrem (200) | download no RAD pode pedir verificação (regra do `pdf_oficial.py`: não contorna) |
| Tesouro | tesourotransparente.gov.br | | 503 "em manutenção" em 26/12 | tentar de novo |

**Alerta técnico (para o CEO):** o `pdf_oficial.py` usa `urllib` do Python, que **não valida a cadeia de certificado de ri.bb.com.br e ri.itausa.com.br** (erro SSL), embora o Windows/curl abram os dois normalmente. Não desliguei a verificação de certificado (seria contornar). Opções que dependem do CEO/dono: usar `curl` (já no PC) para baixar esses dois PDFs ou pedir o PDF ao dono.

## Entrevistas, teleconferências e legenda de vídeo (26/12/2026)
- **Texto oficial das teleconferências existe e baixa:** a Klabin publica a transcrição em PDF de cada call no RI (arquivos em api.mziq.com, abriram com o UA honesto): 1T26 (07/05/2026, 17 págs.), 2T26 (06/08/2026, 19 págs.), 3T25 e 3T24. A do **3T26 (call de 29/10/2026) não apareceu nas buscas**: o especialista de papel e celulose procura na Central de Resultados da Klabin. Sanepar, Cemig e BB Seguridade também têm bloco "Transcrição" nas centrais de resultados. É a melhor fonte para "o que o CEO falou", porque é oficial e já vem em texto.
- **Podcast do CEO da Klabin citado pelo dono: não localizei** (busca por texto, nada de dezembro/2026). Achei: página oficial de podcasts da Klabin (klabin.com.br/reputacao/centro-de-midia/podcasts), entrevista à CNN Brasil sobre o 2T26 (citada em post do CEO no LinkedIn; imprensa, confirmar no oficial) e entrevistas antigas à Exame (COP26, 2021). Peço ao dono o nome do programa ou o link.
- **Legenda de vídeo do YouTube neste PC, sem instalar nada:** a página do vídeo abre e **lista as faixas de legenda** (testei num vídeo público: pt-BR, en e legenda automática existem), mas o endereço do texto da legenda (`/api/timedtext`) **devolve vazio** com requisição simples: o YouTube hoje exige uma prova de navegador (token) para entregar a fala. Não insisti nem tentei burlar. **Conclusão: não consigo obter a fala em texto do YouTube daqui.** O que falta, nesta ordem: (1) o dono colar a **transcrição do próprio YouTube** (menu "..." do vídeo > "Mostrar transcrição") num arquivo, ou o link de um site que já publique o texto; (2) ou autorizar instalar `yt-dlp` (gratuito, código aberto, roda local, não manda dado para fora) e, para vídeo sem legenda, um transcritor de áudio como `whisper` (gratuito, roda local, baixa modelo de ~150 MB a 1,5 GB) mais `ffmpeg`; hoje não há `yt-dlp`, `ffmpeg` nem `youtube_transcript_api` instalados (`pypdf` e Python 3.12 sim). Mesmo com yt-dlp, o YouTube pode recusar sem login; se recusar, não contornamos.

## Agenda de eventos (26/12/2026) — `agenda_eventos.json`
- Primeira montagem: 34 agendados (27/12/2026 a 26/03/2027) e 16 realizados (27/10 a 26/12/2026).
- **Fonte que funciona e é oficial:** o "Calendário Anual de Eventos Corporativos" que cada empresa arquiva na CVM (`comunicados/<T>.json`; PDF baixa com curl e UA honesto; o download no RAD falha às vezes com "Stream has ended", repetir). Traz DFP/ITR e a "apresentação pública" (teleconferência), mas **sem hora**. Calendário HTML do RI abre sem JavaScript só em Cemig, BB, BB Seguridade; os demais (Klabin, WEG, Itaúsa, Ambev, Bradesco, Fleury, Porto, Petrobras, Sanepar, Vale) só carregam com JavaScript. Klabin deu para ler com o scraper do Firecrawl (já disponível aqui).
- Pendentes: Petrobras 4T26 (webcast e produção/vendas, ela avisa ~1 mês antes), call do 4T26 de Alupar/Cemig/Ambev/Bradesco/Itaúsa, transcrição da call 3T26 da Klabin, podcast do CEO da Klabin, podcast/entrevista do presidente do BC (não achei evento com data oficial), Copom de novembro/2026.
- FIIs e ETFs: nenhuma agenda de webcast publicada no site da gestora nem no Fundos.NET (buscas em 26/12). Pista: as cartas mensais do KNCR11 (Kinea) têm link de vídeo "Acompanhamento da carteira" e podcast; conteúdo não confirmado. BTG, XP Asset e Engie recusam leitura automática.
- Copom 2027 (Comunicado BCB 45.452): reuniões 26-27/01, 16-17/03, 27-28/04, 15-16/06, 03-04/08...; atas na terça seguinte às 8h (outubro na quarta). A agenda do site do BCB mostra um dia antes nas reuniões (25-26/01, 15-16/03): divergência, conferir. FOMC 2027: 26-27/01 e 16-17/03 (tentativas).
- Evento realizado de destaque: BB Investor Day 09/12/2026 11h ao vivo no YouTube oficial do BB (@bancodobrasil); Petrobras webcast do Plano de Negócios 2027-2031 em 24/11/2026 16h; Vale Day (01/12) e Fleury Investor Day (04/12), datas = protocolo da apresentação.

## 28/12/2026 — Ataque dos EUA a Cuba (pedido do dono)
- Ataque limitado dos EUA ao porto de Havana às 04h BRT, confirmado por EUA (Trump, Hegseth, Rubio, Pentágono) e reconhecido por Cuba (Min. Comunicações); sem baixas informadas até 06h45 BRT; mercado contido (Brent ~US$ 90,70, ouro -1%, BTC -3,2%). Fontes: AP (pbs.org/newshour, 28/12 05h35 BRT), CBS, NBC, Bloomberg (swissinfo). Ficha: `pareceres/especialistas/noticias_guerra_cuba_2026-12-28.md`. Itamaraty: só a Nota 398 (23/12, antes do ataque). Reuters, war.gov e The Standard recusam leitura automática (403). Vigiar: retaliação, bloqueio naval, aviso da FAA, nota do Itamaraty, abertura da B3.
- **Tarde 28/12 (até ~12h25 BRT):** sem revide armado nem novo ataque; 1 ferido (Díaz-Canel); **Cuba rompeu relações diplomáticas com os EUA ~11h33** e pediu reunião de emergência da ONU (NBC ao vivo, AP via Yahoo, Al Jazeera, APA); **Itamaraty Nota nº 400 (07h57) condena o ataque** (gov.br/mre); sem sanção nova nem bloqueio. Mercado: Ibovespa mínima −1,09% às 10h34 (Cuba + Focus), dólar R$ 5,675; Wall Street −0,3% a −0,6% (Cuba + lei de chips para a China); petróleo de volta a ~zero (o motor é Ormuz/Irã). cubaminrex.cu (DNS), misiones.cubaminrex.cu (certificado), granma.cu, EnergyNow, SpaceMoney e Daily Signal não abriram. Ficha: `pareceres/especialistas/noticias_reacao_cuba_2026-12-28_tarde.md`.

## 29/12/2026 (18h30) — varredura completa
- Repassado (ficha `pareceres/especialistas/noticias_2026-12-29.md`): BBAS3 fato relevante (indicação de Rossano Maranhão, CVM 1605321) e atas 1605054/1605020; BBDC3 ata JCP complementar R$ 3,9 bi (1605374, ex em 29/12) e ata de conselho (1605223); SAPR4 atas 1605390/1605389 (6x1, acordo trabalhista, JCP); RBVA11 fato relevante venda Cogna São Luís (FNET 1423049); HGBS11 fato relevante reavaliação +2,03% VP (FNET 1423153) e informes jul/ago/set; BTLG11 AGE retificada, compra de imóveis da parte relacionada BTG (FNET 1421822); HGRE11 liberação de negociação de oferta (FNET 1422665); macro: 6x1 em vigor, fechamento Ibovespa 168.224,93, dólar R$ 5,6778.
- Não repassar de novo: os protocolos acima. Pendente para a próxima: leitura completa dos PDFs (especialistas), quórum/prazo da AGE do BTLG11, volume/preço da oferta do HGRE11, Brent/ouro/BTC de 29/12 com fonte datada (não achei).
- Ferramentas: neste PC não há `node` nem `python` no PATH (só PowerShell); a varredura usou ConvertFrom-Json. `agenda_eventos.json`: 4 eventos macro vencidos passaram a "realizado" (FOMC 28/10, FOMC e Copom 09/12, ata 15/12), janela atualizada; nenhum evento realizado tem resumo ou transcrição ainda.

## 31/12/2026 — varredura (desde 29/12 18h30)
- Repassado (ficha `pareceres/especialistas/noticias_2026-12-31.md`): HGLG11 fato relevante coinvestimento em SPEs built to suit, CADE (FNET 1423302, 29/12 23h33); KNRI11 compra dos 30% restantes da Torre Crystal, R$ 294,81 mi (FNET 1425166, 30/12); PETR4 Argonauta/Jubarte (RAD 1605921), subvenções R$ 14,8 bi (1605832), Braskem crédito R$ 2,35 bi (1605973); avisos de rendimento de 30/12 de 12 FIIs (só HSLG11 com valor lido: R$ 0,65, pgto 15/01/2027); HGRE11 liberação de negociação (FNET 1423860); macro: Ibovespa 168.104,04 (+4,33% em 2026), dólar ~R$ 5,73, ata do Fed (imprensa).
- Não repassar de novo: os protocolos acima e os de 29/12. Pendente: valor por cota dos 11 avisos restantes; Brent/ouro/BTC de 30/12; texto oficial da ata do Fed; B3 volta em 04/01/2027; HSLG11 teve dois avisos (1423645 e 1423986), conferir se o segundo é retificação.
- Radar de crise: nenhum alerta novo (último 28/12, Cuba). Ferramentas: sem node/python no PATH; leitura via PowerShell.

## 01/01/2027 (18h30, feriado) - varredura
- Nada novo: comunicados/*.json sem documento datado de 31/12 ou 01/01; resultados.json sem item depois de 31/12 00h56 UTC; radar de crise sem alerta (ultimo 28/12). Ficha: pareceres/especialistas/noticias_2027-01-01.md (novidades vazias).
- Macro (imprensa, confirmar no oficial): dolar R$ 5,705 e Brent US$ 88,99 em 31/12. B3 volta 04/01/2027. Copom 26-27/01.
- Continua pendente: CDII11/IFRI11/JURO11 sem lista no comunicados; valor por cota de 11 avisos de 30/12; ata do Fed oficial.
