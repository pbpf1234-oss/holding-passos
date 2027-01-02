# Revisão da metodologia de precificação — despacho do CEO (01/01/2027)

Pedido do dono: "AJUSTE PARA FICAR MAIS ACERTIVO", sobre uma crítica externa à metodologia (resumo abaixo).
**Nada vai ao ar sem o Comitê e o sim do dono.** Cada card entrega PROPOSTA + SIMULAÇÃO; ninguém altera
`premissas.json`, `valuation.ps1` ou `motor_aporte.js` no repositório principal.

## O que o CEO conferiu no código (fatos, não opinião)
1. `motor_aporte.js` → `rodarClasse`: no modo normal, `base` = todos os elegíveis; o peso é
   `qualidade³ × fRisco × opMult`. **O preço acima do teto não reduz o peso** (o comentário em `pesosNivel`
   diz "nivel 2 penaliza a distância acima do teto", mas o código não penaliza). Nível 1/2 é só rótulo.
   Só o modo estrito (`-Estrito`) exige preço ≤ teto.
2. Para FII, `abaixoTeto` = P/VP ≤ 1,00 **ou** preço ≤ teto Gordon. Ex.: HGLG11 conta como "abaixo do teto"
   (P/VP 0,90) com preço R$ 149,72 e teto Gordon R$ 84,86.
3. O preço entra no peso só pela Nota Final (0,20 Valuation + 0,15 Bazin, calculados sobre o preço-base)
   e pelo `opMult` (oportunidade: cotação ≤ 95% do teto, boca de jacaré, FII P/VP ≤ 0,90 com cobertura ≥ 90%).
4. `valuation.ps1`: Ke travado 0,13–0,15 e g ≤ 0,04 para ações e FIIs; teto da ação = min(Bazin, DCF×(1−margem))
   para todos os perfis; DCF < 10% do preço → `dcfValido=false` (página oculta e explica; o motor não é avisado).
5. FIIs: Gordon com Ke 14% e g 2% (HGLG11) sobre rendimento nominal. Um g nominal abaixo da inflação implica
   renda real caindo; Ke 14% nominal contra NTN-B longa + prêmio precisa de justificativa escrita.

## Crítica externa (resumo dos pontos)
1. Motor compra acima do preço-teto (BBSE3: teto R$ 35,22, base R$ 37,52, justo R$ 41,44). Sugere fator de preço:
   ≤80% do teto 1,50×; 80–95% 1,25×; 95–100% 1,00×; acima do teto até o justo 0,25×; acima do justo 0×;
   exceção explícita para compra de rebalanceamento.
2. DCF: Ke por ativo (juro longo + risco setor + alavancagem + risco específico); ROE normalizado/sustentável na
   perpetuidade; cíclicas com lucro normalizado de ciclo; DCF < 10% do preço = "valuation inconsistente" que
   bloqueia aporte até revisão; 3 cenários (pessimista/base/otimista).
3. Bazin como teto só para maduras pagadoras; crescimento = DCF predominante; cíclicas com dividendo normalizado.
   Graham só referência.
4. FIIs: método por segmento (logística: Gordon+VP+cap rate; shopping: fluxo e crescimento operacional; lajes:
   fluxo, vacância, qualidade; papel: VP, crédito, spread, duration; híbrido: por segmento). Questiona a trava
   automática P/VP > 1,00 do Papel.
5. qualidade³ concentra (nota 9 ≈ 2,13× nota 7). Propõe Peso = Qualidade × Atratividade de preço × Risco ×
   Necessidade de rebalanceamento, sem contar o valuation duas vezes.
6. Manter: separação cotação × valor intrínseco, Comitê, validador, tetos, margem dinâmica, quarentena, bandas,
   Advogado do Diabo. Acrescentar veredito operacional pela cotação do dia (sem recalcular o intrínseco).

## Limites do dono que valem para a proposta
- REGRA SUPREMA: sem guilhotina de planilha; bloqueio total (R$ 0,00) só quando "o bicho pegou".
  Um multiplicador 0× por preço é bloqueio: se proposto, vai como decisão explícita do dono.
- Trava P/VP > 1,00 do Papel é regra do dono: pode ser discutida, não removida pelo Comitê.
- Metas de classe, bandas, divisão fixa 20/12/68 dos ETFs, MUND11 e IPCA+ 2032 sem teto: não mexer.
- "Oportunidade dentro da banda" (29/12/2026) e "última gota" (25/12/2026) continuam.

## Adendo do CEO (02/01/2027) — vale para os três cards
1. **Prumo:** o fator de preço dos FIIs fica PENDENTE do método da mesa 04. Não aplique fator sobre o teto Gordon
   atual (Ke 14%, g 2%): cortaria o bloco de tijolo por premissa, não por preço. Para FIIs, simule só com P/VP.
2. **Prumo:** um fator só de atratividade de preço. Se ele entrar, o `opMult` (oportunidade) e a parte de preço da
   Nota Final (0,20 Valuation + 0,15 Bazin) precisam ser fundidos ou retirados do peso; diga qual e por quê.
3. **Prumo:** simule a última gota: para onde vai a sobra quando o fator reduz os ativos caros, e se os tetos por
   ativo e por setor ainda deixam gastar o aporte todo (quanto sobra em caixa).
4. **Prumo:** acima do preço justo, proponha um PISO pequeno (ex.: 0,10×) em vez de 0× (Regra Suprema: sem
   guilhotina). O 0× só como alternativa para o dono decidir.
5. **Prumo:** simule também com aporte pequeno (R$ 900 e R$ 5.000), não só R$ 50.000: com cota inteira o resultado muda.
6. **Mesas 03 e 04:** escolha cada premissa pela fonte (Tesouro, CVM, relatório) e registre ANTES de olhar o
   veredito resultante. Proibido calibrar premissa para fazer aparecer COMPRAR ou AGUARDAR.
