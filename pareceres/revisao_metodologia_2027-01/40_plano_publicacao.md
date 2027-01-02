# Publicação do motor novo (02/01/2027, manhã) — despacho do CEO

Ordem do dono (02/01/2027, 06:14): "Vamos botar pro app aí um novo motor. E vambora. Você me fala aqui o que mudou pra eu dar um confere."
= **sim do dono** para publicar. O 06 já revisou (36_advogado.md); as escolhas abaixo seguem a recomendação das mesas e do 06 e vão ao dono em lista curta para ele conferir (ele pode trocar depois).

## Escolhas aplicadas (recomendação do Comitê; o dono confere)
1. **Teto das ações = valuation_v2** (método por setor, Ke pela NTN-B do dia + prêmio, faixa 13,5%–18%, faixa pessimista/base/otimista em ordem, confiança). O método antigo continua calculado e aparece como "método anterior".
2. **FIIs:** sai da tela o Gordon bruto; entra o **preço de conforto** (retorno real líquido = NTN-B líquida + 2 p.p.) e o fator de spread do 31. Trava P/VP > 1,00 do Papel **fica**.
3. **Motor de aporte = motor_v2** com: curva de preço monotônica (piso 0,10, sem prêmio), fator de spread dos FIIs, qualidade pura (sem contar preço duas vezes), ativo **EM REVISÃO com peso × 0,5** (BBAS3, KLBN4, SAPR4), LVBI11 fora. Curva por retorno implícito (irr) **continua em estudo** (Prumo: rodar em paralelo 2 Comitês).
4. **Modo estrito:** continua opção do dono; o que não couber em ação abaixo do teto segue a regra da **última gota** (25/12/2026): vai para as outras classes/Tesouro/BTC dentro das travas, nunca fica parado sem motivo.
5. **Peso de cada ativo:** vale o que o motor faz (qualidade³ × fator de risco do consenso); o CLAUDE.md é corrigido para dizer isso; a Nota Final segue exibida.
6. **Registro de mudanças** (ponto 10): `governanca/mudancas.jsonl` a partir de hoje (quem, fonte, antes → depois, motivo, impacto). **Veto suspensivo do 06: vai ao Comitê** (não entra hoje).
7. Metas de classe, teto 10% por ativo (MUND11 e Tesouro 2032 isentos), 15% por setor, Papel ≤ 40%: **sem mudança**.

## Quem faz
| Quem | Entrega |
|---|---|
| 03 (+04 para FIIs) | `valuation_v2_aplicar.js`: grava `val.v2` no `carteira_dados.json` (ações: teto, faixa, justo, margem, confiança, veredito, resumo da memória de cálculo; FIIs: preço de conforto, retorno real implícito, fator, confiança). Chamado no fim do `valuation.ps1` (sem mexer nos campos antigos que o validador confere). Testes. |
| Prumo | `motor_aporte.js` passa a usar as regras do item 3 lendo `val.v2`; cópia do atual em `motor_aporte_v1.js` para voltar atrás; tabela ANTES × DEPOIS de compras com R$ 900 / 5.000 / 50.000 (carteira de hoje); testes. |
| CEO | `app.js`: card mostra teto v2 + faixa + confiança, "método anterior" recolhido; FIIs com preço de conforto; `sw.js` nova versão; validador; publicação. |
| Esquadro | confere 03/04/Prumo (texto por mensagem ao CEO). |
| 06 | olhada final no resultado integrado antes do push. |
