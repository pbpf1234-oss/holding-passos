# Complemento do dono à revisão do motor de valuation (02/01/2027, texto colado pelo dono)

Diretriz: preservar tudo o que já foi pedido; **não reconstruir o sistema**; auditar o que já existe, implementar **só o que faltar**, evitar duplicidade e fazer testes matemáticos independentes antes de publicar. Priorizar teste e validação em vez de aumentar a complexidade.

1. **Crescimento sustentável:** g = ROE sustentável × (1 − payout) como **referência para validar** as projeções dos especialistas, sem virar regra obrigatória para todos os setores.
2. **Projeções individualizadas:** o Comitê pode configurar, ano a ano, taxa de crescimento, ROE sustentável, necessidade de reinvestimento e geração de caixa; sem premissa individual, fica a projeção automática.
3. **Auditoria matemática da perpetuidade:** coerência entre g perpétuo, retorno sobre capital e reinvestimento; desconto correto dos fluxos anuais e do valor terminal; **nenhuma taxa fixa escondida no código**; validação independente; premissas nominais e reais compatíveis (a NTN-B de 7,2% é real).
4. **Memória de cálculo por ativo:** ano, lucro projetado, g, ROE, reinvestimento, fluxo disponível, taxa e fator de desconto, valor presente de cada fluxo, valor terminal, VP da perpetuidade, preço justo, margem de segurança e preço-teto. No app, recolhida, com uma frase simples em cima.

Quem faz: card 03 (lista do que o `valuation_v2.js` já faz, o que falta, o que está errado; implementa só o que falta; tabela por ativo, começando por BBAS3 conciliado com o card 02) → Esquadro (item 3 de forma independente) → 06.
