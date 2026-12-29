# Prumo: aviso de boca de jacare (29/12/2026)

## O que foi feito
1. **Funcao pura exportada** `MotorAporte.avaliarJacare(o, preco)` em `motor_aporte.js`. A regra saiu de dentro de `oportunidade()` e o motor agora chama a funcao (nenhuma copia). Mesmos criterios e mesmas mensagens de descarte: lucro (por acao se houver) +10% ou mais, cotacao 12m -10% ou menos e ajustada negativa, veto parcial de janela, EBIT >= metade da alta (ou lucro recorrente oficial para banco/seguradora), ultimo trimestre nao negativo, forca = min(1,(lv-cv)/0,60) x penalidade. A porta de qualidade (Quarentena, risco alto, teto 0%) continua em quem chama. Retorno: `{aberta, forca, texto, lucro12m, cotacao12m, ebit, ultimoTrimestre, janela, recorrenteOficial, fonte}`, ou `{descarte}` (dado existe mas nao passa), ou `{semDado}`.
2. **`jacare_triagem.js`** (sem IA): `triar({oportunidade, cotacoes, carteira, anterior, hoje})` e CLI `node jacare_triagem.js` (le `oportunidade.json`, `cotacoes.json`, `carteira_dados.json`, `jacare.json` anterior; grava `jacare.json`).
   - Estado por ativo: `aberta-aguardando-especialista` -> `aberta-conferida` -> `fechada`; `abertaEm`, `fechadaEm`, `ciclo`, lucro 12m, cotacao 12m, janela, folga no teto do ativo (teto do consenso ou 10%) e do setor (15%), em R$ sobre o patrimonio atual.
   - **Conferencia do especialista:** ele grava `jacare.json -> ativos.<T>.conferencia = {veredito: "oportunidade"|"armadilha", porque (>= 20 caracteres), fontes: [links], cabeNasTravas, data}`. Sem os tres campos validos, nao promove a conferida e nao libera aviso. A conferencia fica presa ao ciclo: reabrir zera.
   - `avisar` = so eventos novos: `abriu` (no dia em que fica conferida) e `fechou` (so se o dono foi avisado da abertura). Cada evento carrega `id` (`TICKER|abriu|data`), texto, folga, conferencia e a frase "e so aviso". A triagem marca `avisos.abertura/fechamento` ao emitir: **o CEO precisa enviar a lista no mesmo passo da gravacao** (se o envio falhar, o evento nao reaparece; nesse caso apagar a marca em `avisos` do ativo reemite).
   - **Ideias dos olheiros** (`carteira_dados.json -> ideias`, ticker que o dono nao tem): entram com `ideia: true`, `olheiro`, e o aviso diz "voce nao tem; e ideia do olheiro, nao entra no motor". Nao passam pela porta de qualidade (nao tem consenso). Sem dado (hoje DIRR3, CURY3, B3SA3, TGMA3, RANI3) = fora, ate o Rigel cobrir em `oportunidade_dados.js`.
   - Sem dado = sem aviso. Quem estava aberto e ficou sem dado num dia continua aberto (`semDadoHoje`), nao fecha por falta de dado.
3. **Testes** `testes/jacare_triagem.test.js` (9): funcao pura, abre, continua aberta sem repetir, conferida libera um aviso so, conferencia incompleta, armadilha avisa, fecha (com e sem aviso previo) e reabre em ciclo 2, sem dado, porta de qualidade, ideia de olheiro. A paridade motor x funcao fica coberta pelos casos de `testes/motor_oportunidade.test.js`.

## Verificacao
`node --test testes/`: 527 testes, 512 passam, 0 falham (antes: 518 / 503; os 9 novos entram na conta, os 15 restantes sao suites/subtestes). Execucao real hoje: `jacare.json` com 1 aberta (BBDC3, lucro recorrente +10,3%, cotacao -17,2%, aguardando especialista), 0 avisos, 5 ideias sem dado.

## Nao confirmado / para o CEO
- `jacare.json` real foi gerado na pasta (nao commitei). Ligar ao workflow, a secao do robo das 18h30 (conferencia) e ao `resultados.js`/webpush fica com o CEO. Esquadro deve rodar os mesmos casos contra `avaliarJacare` e contra o motor.
- Folga usa o patrimonio atual (sem aporte); o motor usa pos-aporte. E informativa, nao trava.

## FIM DO PARECER
