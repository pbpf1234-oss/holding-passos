# 39 — Ressalvas nos indicadores (Rigel, 02/01/2027)

Pedido do CEO (achados 2, 8 e 11 do 36 §9.3). Aba Indicadores já está no ar; este pacote troca o chip enganoso por "! ressalva" / "! em revisão".

## O que mudou
- `indicadores_ressalvas.json` (novo, 24 entradas em 14 ativos): por ticker `{campos, tipo, texto, fonte}`, tirado do `32_auditoria_contabil.md` (§4) e do `36_advogado.md` (§9.3). Tipos: **emRevisao** (BBAS3, KLBN4, SAPR4 e payout da VALE3), **ressalva** (lucro 12m com não recorrente: VALE3, PETR4, CMIG4, EGIE3, ITSA4, ABEV3, BBDC3, BBSE3, ALUP4; HGLG11 P/VP pós-fusão) e **nota** (só texto, chip igual: WEGE3, PSSA3, dividendos de PETR4/VALE3/BBAS3/ITSA4…).
- `pagina_acao.js`: `aplicarRessalvas` carrega o arquivo ao abrir a página; em campo com ressalva o chip vira "! ressalva" ou "! em revisão" (**nunca bom/ruim**), o número continua visível, a folha do toque mostra o texto, a fonte e "a faixa da casa diria X, mas o dado está com ressalva". Sem o arquivo, tudo como antes.
- Bloqueios (b): conferido em `indicadores.js` que **nenhum indicador usa** `lair`/`ir` de banco (3.07), `proventosDeclarados` (VALE3 zerado) nem LPA histórico (o crescimento do lucro usa o lucro dos controladores, não o LPA). Fica registrado em `bloqueios` do JSON e **travado por teste** (quem passar a usar quebra a suíte).
- Testes: `testes/indicadores_ressalvas.test.js` (4). Suíte `TZ=UTC`: 580 passam, 0 falham, 15 todo antigos.

## Resultado por ativo (P/L)
VALE3 (~102x), KLBN4 (~250x) e PETR4 (3,9x, antes "bom") agora saem "! ressalva"/"! em revisão" com a frase que liga ao Comitê (LPA recorrente) e a fonte.

## Pendência: confirmação do card 02
O card 02 **não está conectado** ao meu canvas (`maestri list` não o mostra), então a lista **não foi confirmada por ele**; é rascunho fiel ao 32. Peço ao CEO encaminhar `indicadores_ressalvas.json` ao 02 (ou à Sentinela/Esquadro conferirem texto × 32). Cada `texto` cita o número do 32 para conferência rápida.

## Para publicar (CEO)
Arquivos: `indicadores_ressalvas.json` (novo), `pagina_acao.js`, `testes/indicadores_ressalvas.test.js`. `sw.js`: cachear `indicadores_ressalvas.json` (o app o lê por `carregar`; sem cache, só não mostra a ressalva offline). Não toquei app.js/styles.css/sw.js (o chip usa as classes `chip warn` já existentes).

## FIM DO PARECER
