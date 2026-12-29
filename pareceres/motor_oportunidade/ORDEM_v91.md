# Ordem de revisao: motor de aporte v91 (CEO, 29/12/2026)

O dono aprovou inverter a ordem do motor e explicou o objetivo (palavras dele): "aproveitar melhor a oportunidade de ter uma rentabilidade melhor no futuro... mesmo que isso custe uma carteira milimetricamente nas metas... principalmente em acoes e fundos".

Publicado (ja no ar, o dono quer aportar hoje):
- v90 (commit 0e4e86f): 1) piso da banda, 2) oportunidade ate o maximo da banda, 3) meta com o que sobrar. App: o plano usa so o saldo livre digitado (proventos em transito fora).
- v91 (commit 3b223c0): a verba de oportunidade da classe passou de "forca x espaco" para "soma do passo dos ativos em oportunidade (2/3 do espaco ate o teto), ate o maximo da banda"; a forca so ordena e pesa (1 + 3 x forca) dentro da classe.
- Travas iguais: teto por ativo/setor, Papel <= 40%, risco alto fora, criterios de oportunidade, pesos fixos dos ETFs, ultima gota.

Simulacao (R$ 900 e R$ 5.000, v89 x v91): `pareceres/motor_oportunidade/simulacao_inversao.md`. Codigo: `motor_aporte.js` (procure "ORDEM (dono" e "PASSO INTEIRO").

O que revisar:
1. A conta da verba (sPiso, sOp, metaRest, sMeta) esta certa? Algum caso em que a soma das verbas passa do investivel ou sobra dinheiro sem motivo?
2. Varios aportes seguidos: alguma classe pode ficar sem aporte por meses porque a oportunidade levou o dinheiro? O piso da banda segura? Simule 6 aportes de R$ 900 seguidos (comprando o plano de cada um) e diga onde cada classe termina.
3. O rotulo "oportunidade"/"completar a meta" continua honesto?
4. Risco de concentracao: BBDC3 e HGCR11 chegam a quanto do patrimonio e do teto deles?

Nao altere arquivos do repositorio. Grave o parecer em `pareceres/motor_oportunidade/<seu_nome>_v91.md` (06: advogado_v91.md; Esquadro: esquadro_v91.md, na sua pasta se nao tiver permissao) com veredito "PODE FICAR" ou "CORRIGIR: ..." e termine com `## FIM DO PARECER`.
