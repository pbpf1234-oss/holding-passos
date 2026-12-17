# Tributação de proventos (pessoa física residente) — regras usadas pelo Holding PP

Pesquisa de 09/12/2026, feita em fonte primária (Planalto) e implementada em `proventos_regras.js` (`TRIBUTACAO` e `brutoLiquido`).
O app e o robô mostram **valores por ação ou cota**. Não calculam imposto sobre o total recebido, porque não conhecem a posição na data-com.

| Tipo | Alíquota PF | Quando o imposto incide / condição | Norma | Vigência |
|---|---|---|---|---|
| JCP | 15% | pagamento ou crédito até 31/12/2025 | Lei 9.249/1995, art. 9º, §2º | até 2025 |
| JCP | **17,5%** | pagamento ou crédito a partir de 01/01/2026 | LC 224/2025, art. 8º | 01/01/2026 |
| Dividendo | isento por ação | retenção de 10% sobre o **total do mês** só se a mesma empresa pagar mais de R$ 50 mil no mês à mesma PF | Lei 9.250/1995, art. 6º-A (Lei 15.270/2025) | 01/01/2026 |
| Dividendo de lucros até 2025 | isento | aprovado até 31/12/2025 (a liminar do STF nas ADIs 7912/7914 estendeu o prazo para 31/01/2026; o plenário não decidiu: NÃO CONFIRMADO) | art. 6º-A, §3º | transição |
| Rendimento de FII | isento | cotas só em bolsa, pelo menos 100 cotistas, investidor com menos de 10%, pessoas ligadas com menos de 30% | Lei 11.033/2004, art. 3º, III | em vigor |
| IRPFM (imposto mínimo anual) | 0% a 10% | renda anual acima de R$ 600 mil; acerto na declaração | Lei 9.250/1995, art. 16-A | declaração 2027 |
| ETF dos EUA | 30% retido nos EUA; 15% no Brasil, com abatimento do imposto pago lá | declaração anual | Lei 14.754/2023 | desde 2024 |

## Como o sistema aplica

- **Data do fato gerador:** a data do pagamento ou do crédito. Sem pagamento confirmado, o líquido do JCP aparece como **"estimado"**, com a alíquota usada.
- **JCP aprovado em 2025 e pago em 2026:** a alíquota depende da data do crédito, que as fontes não informam. O sistema mostra só o **bruto** e explica que o imposto pode ser de 15% ou de 17,5%.
- **Valor líquido informado pela fonte:** é usado como está, sem aplicar o imposto uma segunda vez.
- **Dividendo e FII:** são mostrados como isentos **por ação**. A retenção de 10% acima de R$ 50 mil por mês depende da posição do investidor e não é estimada.
- **Projetos de lei** que elevariam o JCP para 20% e tributariam dividendos em 15% (PL 5.854/5.855 de 2026): NÃO CONFIRMADOS e não estão em vigor. Não foram aplicados.
