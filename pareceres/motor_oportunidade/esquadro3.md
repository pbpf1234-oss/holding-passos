# Parecer do Esquadro — conferência final, Fase 5

Data: 29/12/2026. Conferi somente os dois pontos reprovados na Fase 4 e os limites pedidos na simulação Fase 5, sem usar o código do Prumo.

## 1. BBDC3 — janela recorrente de 12 meses

`oportunidade_ajustes.json` mantém o recorrente de BBDC3 como 9M26 contra 9M25 (R$ 20.970 mi contra R$ 18.136 mi; +15,63%) e declara `janelaMeses: 9`. Também registra que 4T25 e 4T24 recorrentes não constam dos relatórios lidos. Pela regra da Fase 5, essa série não dispara boca de jacaré. A simulação nova confirma: BBDC3 aparece somente por desconto ante teto (R$ 13,07 contra R$ 14,62; desconto 10,6%; força 0,35), sem sinal de jacaré. O ponto anterior foi corrigido.

## 2. XPML11 — cobertura recorrente oficial

O bloco `fiis` de `oportunidade_ajustes.json` registra `coberturaRecorrente: null` para XPML11 e explica que R$ 0,74 é piso de guidance, não resultado recorrente divulgado; a estimativa de R$ 0,65–0,70 também não conta como dado oficial. A simulação deixa XPML11 fora das oportunidades e mantém “completar a meta”; não há aumento atribuível a oportunidade. O ponto anterior foi corrigido.

## 3. Tetos, bandas, Papel e soma dos aportes

| Aporte nominal | Ações | Renda fixa | Internacional | FIIs | Bitcoin | Soma distribuída | Sobra |
|---:|---:|---:|---:|---:|---:|---:|---:|
| R$ 50.000 | R$ 17.212,88 (35,00%) | R$ 7.536,98 (14,85%) | R$ 12.559,24 (24,93%) | R$ 11.224,04 (22,28%) | R$ 1.477,70 (2,94%) | **R$ 50.010,84** | **R$ 0,00** |
| R$ 5.000 | R$ 1.470,00 (35,06%) | R$ 873,48 (15,04%) | R$ 1.337,03 (24,87%) | R$ 1.169,18 (22,03%) | R$ 161,15 (3,00%) | **R$ 5.010,84** | **R$ 0,00** |

As somas conferem com aporte nominal mais R$ 10,84 de caixa/trânsito liberado. As participações ficam nas bandas: Ações 30–40%, RF 10–20%, Internacional 20–30%, FIIs 17–27%, Bitcoin 2–4%.

| Aporte | Papel dentro dos FIIs | Teto | Resultado |
|---:|---:|---:|---|
| R$ 50.000 | R$ 3.393,25 / R$ 12.411,59 = **27,34%** | 40% | Dentro |
| R$ 5.000 | R$ 270,47 / R$ 2.356,73 = **11,48%** | 40% | Dentro |

A auditoria da simulação informa zero violação por compra nos tetos de ativo e setor. As maiores exposições informadas são ITSA4 6,93% e setor Bancos 9,97% no aporte de R$ 50 mil; KLBN4 7,88% e Bancos 8,74% no aporte de R$ 5 mil. Nenhuma classe supera a banda máxima. As somas por classe e as sobras fecham nos dois cenários.

**Conclusão:** os dois pontos anteriormente barrados foram corrigidos e os limites solicitados permanecem dentro do estabelecido na simulação Fase 5.

PODE PUBLICAR
