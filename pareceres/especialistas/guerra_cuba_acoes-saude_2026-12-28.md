# Ataque dos EUA a Cuba: efeito no FLRY3 (Pulso, Especialista de Saúde, 28/12/2026)

Base de fatos: ficha do Arauto (`noticias_guerra_cuba_2026-12-28.md`) e quadro de preços do Rigel (`precos_guerra_cuba_2026-12-28.md`, coleta 06h41–06h43 BRT). Não busquei notícias. Fontes oficiais lidas hoje: **Formulário de Referência 2026 do Fleury** (FRE, seções 1.4 "insumos", 2.2 "câmbio e juros", 4.1 "fornecedores", 4.3 "riscos de mercado") e **Earnings Release 3T26** (05/11/2026), ambos baixados do RI pelo `pdf_oficial.py` em 26/12/2026; dívida e custo vêm da minha memória (`conhecimento/acoes-saude.md`, release 3T26).

**Resposta curta:** o ataque, do jeito que foi (isolado, sem bloqueio naval, petróleo e dólar parados), **quase não muda nada no Fleury**. A empresa fatura 100% no Brasil, não tem dívida em dólar e protege com derivativo o pouco que compra em moeda estrangeira. O único caminho que importa é indireto: **se a crise crescer e empurrar dólar e juros para cima no Brasil**, o corte da Selic demora e isso pesa no lucro e no preço da ação. Hoje esse caminho não está acionado.

Posição do dono (base de 23/12): **2 ações**, R$ 21,87 cada (≈ R$ 43,74). Recomendação vigente: **AGUARDAR**, consenso `tetoExposicaoPct` 3%, risco temporário; preço-teto do motor R$ 8,76, DCF R$ 10,95 (`carteira_dados.json`).

## FLRY3 (Fleury, medicina diagnóstica)

### 1. Efeito
**Quase não muda** no cenário base. Atrapalha um pouco só no cenário de escalada (via juros e dólar).

### 2. Caminhos (com o número oficial)
| Caminho | Fato oficial | Leitura |
|---|---|---|
| **Exposição a Cuba/Caribe/EUA** | Receita 100% Brasil (FRE 2026, item 1.7, já conferido em 26/12/2026) | Nenhuma. Não existe canal direto. |
| **Dólar nos insumos** (reagentes, kits, filmes, equipamentos) | FRE 2026, 2.2(c): "uma **parcela pequena** de nossos desembolsos decorre de custos e despesas com insumos que apresentam, em sua maioria, exposição direta ao dólar"; o resto do efeito é **indireto** (fornecedores nacionais que importam parte do que fabricam). Passivos em moeda estrangeira = **0,05% do passivo circulante** e ativos em moeda estrangeira = 0,31% do contas a receber (31/12/2025). FRE 1.4(e): insumos comprados "em sua maioria de fornecedores brasileiros". | Pequeno. A linha inteira "Materiais diretos e intermediação de exames" foi **R$ 1.452,9 mi = 20,7% da receita líquida nos 9M26** (release 3T26, p. 10), mas ela mistura material com exame terceirizado; a fatia dolarizada **não é informada**. Conta de régua: cada R$ 100 mi de insumo atrelado ao dólar × 10% de alta = R$ 10 mi/ano antes de IR (≈ 0,8% do lucro 12m de R$ 783,7 mi depois de IR). Dólar offshore hoje: **+0,05%** (Rigel). |
| **Hedge (proteção)** | FRE 2026, 2.2(c) e 4.3: derivativos "para proteger as exposições à variação de moeda estrangeira de certos fornecedores de insumos"; saldo desses passivos em 31/12/2025 = R$ 5.599 mil, derivativo líquido R$ 53 mil; "não contratamos derivativos para especulação". | Exposição direta já é pequena e coberta. |
| **Juros e dívida** | Dívida líquida 30/09/2026 **R$ 2.275,5 mi** (1,0x EBITDA), sem arrendamento; custo **CDI + 0,68%**, prazo 3,7 anos, AAA.br (release 3T26). FRE 2.2(c): dívidas "em sua maioria reajustadas com base no CDI". Resultado financeiro 9M26: **despesa de R$ 348,3 mi** (release 3T26, p. 6). Selic 13,75% (BCB SGS 432). | É o canal que mais pesa, mas **só se a crise mexer na Selic**. Conta: 1 p.p. de CDI ≈ R$ 23 mi/ano antes de IR ≈ R$ 15 mi depois de IR ≈ **2% do lucro 12m**. Além disso, ação doméstica de crescimento sente juro futuro mais alto no preço (desconto maior). |
| **Logística de importação** | FRE 2026, 4.1(e): risco de atraso por "greves nas alfândegas, portos, aeroportos"; insumos importados por fornecedores. | Bloqueio no Caribe não toca as rotas que abastecem o Brasil (fato: nenhum bloqueio anunciado). Quase nulo. |
| **Demanda** | Receita de operadoras de planos, empresas e particulares, reajuste anual pelo IPCA (FRE 2.2(c)); 53,2 milhões de beneficiários em 2025 (FRE 2.2(b)). | Exame é gasto de saúde, pouco sensível a evento externo. Só cairia com recessão/desemprego no Brasil, o que exige escalada grande e longa. |

### 3. Quanto pesa
- **Cenário base (ataque isolado, mercado contido, o que se vê até 06h45):** **pequeno, perto de zero.** Nenhum número do Fleury muda.
- **Cenário de escalada** (fato hipotético, não aconteceu: retaliação cubana, Rússia envolvida, bloqueio naval, petróleo a US$ 110, dólar acima de R$ 6,00): **médio**, e só pelo lado dos **juros no Brasil** — Copom segura ou adia cortes por inflação de combustível e câmbio; cada 1 p.p. a mais de CDI por um ano tira ~2% do lucro; o custo dos insumos sobe um pouco, com hedge e reajuste anual dos contratos pelo IPCA repassando parte com atraso. Não vejo canal "grande" para o Fleury em nenhum cenário plausível.

### 4. Recomendação / teto / plano
**Não muda (proposta).** AGUARDAR FLRY3 continua de pé, teto de exposição 3%. A tese de espera (preço já embute a virada do Pardini, ROE de 14,3% perto do custo de capital, jornada de 40 h pesando a folha) não tem nada a ver com Cuba. Sem proposta de mudança para a mesa 03 nem para o Comitê.

### 5. Oportunidade e risco concretos
- **Oportunidade:** só se a abertura da B3 derrubar ações domésticas "no atacado". Mesmo assim, o preço (R$ 21,87 em 23/12) está muito acima do teto do motor (R$ 8,76) e do meu múltiplo de referência (R$ 17,30 = P/L 12 × LPA 1,44): uma queda de 10%–15% não cria margem de segurança. **Não é hora de comprar por causa do susto.**
- **Risco:** juro futuro (DI) subir por inflação de petróleo/dólar e adiar o corte da Selic de 26–27/01/2027 — o Fleury é uma das empresas da carteira que mais se beneficiaria do corte, então é a que mais perde se ele atrasar. Efeito no lucro é pequeno (~2% por 1 p.p.); efeito no preço pode ser maior que isso.

### 6. O que vigiar (gatilhos objetivos)
1. **DI futuro jan/2028** subindo mais de 0,50 p.p. em relação a 23/12 e ficando assim por uma semana → risco de Selic alta por mais tempo; avisar a mesa 03.
2. **Dólar (PTAX) acima de R$ 6,00** por mais de 5 pregões (hoje R$ 5,6779 de 24/12) → custo de insumo começa a pesar; procurar a fatia dolarizada no ITR/DFP.
3. **Comunicado do Copom de 26–27/01/2027** citando petróleo/geopolítica para não cortar.
4. **FLRY3 abaixo de R$ 17,30** → pedir à mesa 03 nova leitura de preço (não é ordem de compra).
5. Qualquer **fato relevante do Fleury** sobre fornecedor ou importação (não espero nenhum).

### 7. O que não consegui confirmar e onde procurei
- **Quanto dos insumos é dolarizado em R$** (direta + indiretamente): FRE 2026 (1.4, 2.2, 4.1, 4.3) diz só "parcela pequena"; release 3T26 junta material com exame terceirizado. Não informa. Próximo lugar: notas explicativas da DFP 2025 e do ITR 3T26 (instrumentos financeiros), ainda não baixadas.
- **Valor nocional do hedge cambial em 2026**: só tenho o saldo de 31/12/2025 (FRE). Falta o ITR 3T26.
- **Quais fornecedores importam e de onde**: o FRE não nomeia fornecedores de reagentes nem país de origem; não vou citar nomes sem fonte.
- **Reação da B3 e do DI ao ataque**: sem pregão até a coleta (B3 abre 10h); preço do FLRY3 no quadro é de 23/12, antes do evento.

```json
{ "data": "2026-12-28", "especialista": "acoes-saude", "evento": "ataque_eua_cuba",
  "ativos": [
    { "ticker": "FLRY3", "efeito": "quase_nao_muda", "pesoBase": "pequeno", "pesoEscalada": "medio",
      "caminhoPrincipal": "juros Brasil (divida CDI+0,68%, divida liquida R$ 2.275,5 mi; 1 p.p. CDI ~ 2% do lucro 12m)",
      "dolar": "parcela pequena dos insumos, com derivativo; passivo em moeda estrangeira 0,05% do passivo circulante (FRE 2026, 31/12/2025)",
      "exposicaoCubaCaribe": "nenhuma (receita 100% Brasil, FRE 2026 item 1.7)",
      "recomendacao": "AGUARDAR", "propostaMudanca": null,
      "gatilhos": ["DI jan/28 +0,50 p.p. vs 23/12 por 1 semana", "PTAX > 6,00 por 5 pregoes", "Copom 26-27/01/2027 citando petroleo", "FLRY3 < 17,30"] }
  ] }
```
## FIM DO PARECER
