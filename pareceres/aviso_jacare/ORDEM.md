# Ordem: aviso de boca de jacare no celular (pedido do dono, 29/12/2026: "Sim, quero o aviso")

Objetivo do dono: nao depender do dia do aporte. Sempre que abrir uma boca de jacare (lucro recorrente subindo, cotacao caindo) num ativo dele ou dos olheiros, chega um aviso no celular, ja conferido pelo especialista do setor. So aviso: nenhuma ordem no banco, nao muda metas, tetos nem o motor.

## Regras
- Mesmo criterio do motor (`motor_aporte.js` -> funcao `oportunidade`, parte da boca de jacare), sem afrouxar: lucro recorrente 12m (janela de 12 meses obrigatoria) +10% ou mais, EBIT acompanhando (ou lucro recorrente oficial gravado para banco/seguradora), por acao, ultimo trimestre nao negativo, cotacao 12m -10% ou menos e ajustada tambem negativa. Qualidade continua sendo a porta: Quarentena, risco alto no consenso e teto 0% ficam fora.
- **Uma fonte so da regra:** exportar do `motor_aporte.js` uma funcao pura (ex.: `MotorAporte.avaliarJacare(ativo, dadoOportunidade, preco)`) usada pelo motor E pelo aviso. Nada de copia da regra.
- **Triagem sem IA (robo):** `jacare_triagem.js`, rodando nos dias uteis depois do fechamento (junto do `historico.yml`, 22h40 UTC, ou do `cotacoes.yml`), le `oportunidade.json` + preco do dia (`cotacoes.json`) e grava `jacare.json`: por ativo, estado `aberta-aguardando-especialista` / `aberta-conferida` / `fechada`, data de abertura, lucro 12m, cotacao 12m, folga no teto do ativo e do setor.
- **Conferencia do especialista antes do aviso:** ativo que entrou na triagem vai para o especialista do setor (robo das 18h30, `prompts/varredura_diaria.md`, nova secao; e pelo GitHub quando o secret do Claude existir). Ele grava em `jacare.json` -> `conferencia`: oportunidade ou armadilha, por que (2-4 frases, fonte oficial com pagina), e se cabe nas travas.
- **Aviso:** uma vez quando abre (ja com a conferencia) e uma vez quando fecha; nunca todo dia. Canal: o mesmo do `resultados.js` (Web Push do app + ntfy de reserva). Texto: ativo, lucro recorrente +X% (janela), cotacao -Y%, opiniao do especialista (oportunidade/armadilha e por que), cabe ou nao nas travas de ativo e setor, e "e so aviso".
- **Olheiros:** ticker de `carteira_dados.json` -> `ideias` que o dono nao tem entra como **ideia** (aviso diz "voce nao tem; e ideia do olheiro, nao entra no motor"). Para isso o `fundamentos.js`/`oportunidade_dados.js` precisam cobrir os tickers das ideias (CVM + cotacao mensal).
- Sem dado = sem aviso (nunca estimado). Topico ntfy e publico: so o resumo.

## Quem faz
- **Prumo:** funcao pura exportada do motor + `jacare_triagem.js` + testes em `testes/` (abre, continua aberta sem repetir aviso, fecha, sem dado, olheiro como ideia).
- **Rigel:** cobertura de dados das ideias dos olheiros em `fundamentos.js` / `oportunidade_dados.js`.
- **Esquadro:** confere que a regra do aviso e a mesma do motor (mesmos casos, mesmo resultado).
- **CEO:** workflow, secao do robo, `resultados.js`/canal de aviso, app (Alertas), sw, publicacao.

Gravar pareceres em `pareceres/aviso_jacare/<nome>.md`, terminando com `## FIM DO PARECER`.
