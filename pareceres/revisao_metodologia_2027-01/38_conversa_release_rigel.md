# 38 — Conversa no estilo release: implementação (Rigel, 02/01/2027)

Implementa o desenho do 37 (Paleta). Nada no ar: o módulo só atua quando `analises/<T>.json` tiver o bloco `release`; hoje nenhum tem, então **a tela não muda até um especialista escrever o primeiro release** (e o Comitê e o dono liberarem). Não toquei `app.js`, `styles.css`, `sw.js`, `premissas.json`, `valuation.ps1`, `motor_aporte.js`, `carteira_dados.json` nem `analises/*.json`.

## Arquivos
- `conversa_release.js` (novo; módulo sob demanda): capa com veredito **do Comitê** (`KV(a)`, nunca digitado), faixa rolável de destaques com t/t, a/a ou m/m (▲▼ com texto; cor só se o especialista escreveu `sentido`, senão cinza), seções numeradas ①②… com texto + gráfico colado, fonte/período embaixo de cada gráfico, tabela "Ver os números", folha ao tocar no destaque (a conta, documento, página), botão "Texto corrido" (`hpp_conv_modo`), fecho (o que fazer, gatilhos, não confirmado, fontes). Gráficos: barras (destaque no período), linha, duas-linhas, barras horizontais, rosca, grade de linhas; de `base`, `analise` ou `pdf` (fatos).
- `pagina_acao.js`: gancho de 1 linha em `abaConversa`, `abaConversaFii`, `abaConversaX` (`tentaRelease`), `libRel()` carrega o módulo só se há release, clique `data-parel`. Sem release, sem módulo ou com erro ⇒ cai na tela antiga.
- `testes/conversa_release.test.js` (8 testes). Suíte inteira em UTC: 559 passam, 0 falham (15 "todo" antigos).
- CLI do validador: `node conversa_release.js validar TICKER [arquivo_com_release.json]` (exit 1 se houver erro).

## Conferido à mão contra a base (mesmos números do 37)
BBAS3 3T26: lucro R$ 981,7 mi, −59,1% t/t, −56,1% a/a; receita R$ 81,9 bi, −0,5% t/t, −3,4% a/a; cotação R$ 23,07 → R$ 14,44. HGLG11: VP/cota R$ 166,91 (+1,1% m/m, +0,7% a/a); cotistas +22,2% a/a; aluguel 3T26 R$ 162,0 mi (−15,3% t/t, +36,5% a/a); vacância 2,45% (+0,04 p.p. t/t, −0,45 p.p. a/a); proventos 12m R$ 13,55.

## Regras cumpridas
Token `{{m:…}}`/`{{f:…}}` lê da base; período ausente ⇒ "sem dado" + aviso, nunca zero; unidade % ⇒ p.p.; base negativa ⇒ "não calculável"; `lair` de banco **barrado** no catálogo (conta 3.07 é depois do imposto); fato estimado não vira destaque nem gráfico (erro do validador); fato sem página/url ⇒ selo amarelo "página a conferir"; gráfico com < 3 pontos ⇒ "indisponível"; texto da análise é escapado.

## Achados (para Paleta/especialistas)
1. Pilotos validam com **0 erros**; avisos = páginas que os especialistas não registraram (BBAS3: `imposto_1T26`, `imposto_2T26`, `guidance_2026_3T26`; HGLG11: `rend_mensal`, `recorrente_comite`, `taxa_adm`, `cotas_novas_fusao`).
2. `analises/HGLG11.json → locatariosFundo` **mistura duas listas** (7 locatários por nome + "Outros 62%" + 7 setores sem `nome`). O gráfico ignora os itens sem `nome` e avisa; o ideal é o especialista separar em `locatariosPorSetor`. Além disso "Outros 62%" domina as barras; sugestão: gráfico só dos 7 nomes.
3. Sem `sentido` nos destaques do piloto BBAS3/HGLG11 ⇒ variação em cinza. A decisão de cor (efeito sobre o acionista) continua com o dono (37, seção 13).

## Não feito (fica para outra rodada)
- Desenho **sob demanda** por `IntersectionObserver` (seção 8 do 37): hoje todos os SVGs da aba são desenhados de uma vez. Medir em CPU 4× mais lenta antes de decidir.
- Detecção de **número digitado à mão que diverge da base** (regra 6 do 37).
- Chamar o validador no `analise_gh.js gravar` (é só rodar `node conversa_release.js validar <T>`; deixo para o CEO/Lince por mexer no fluxo de gravação).
- `releaseAnterior`/botão "ver o release anterior".

## Para o CEO integrar
`sw.js`: cachear `conversa_release.js`. `styles.css`: o CSS da seção 12 do 37 (classes `rel-*`; o botão do destaque leva estilo inline de reset). Publicação só depois do Comitê e do sim do dono.

## FIM DO PARECER
