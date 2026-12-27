# Parecer curto da Mesa 03 — VALE3 (correção pontual, 27/12/2026)

Ordem do CEO: "lucro se olha no RI, fonte primária e oficial". Só a VALE3. Não editei `premissas.json`, `carteira_dados.json` nem `parecer_03_valuation.md`.

## 1. Qual LPA o motor deve usar: R$ 5,08 (normalizado de ciclo, mediana de 10 anos)

**Reconheço o erro da base:** o `lpaNormalizado` 6,13 era um trimestre anualizado (1,255 × 4), e o 7,29 era conversão cambial estimada. Os dois saem. A recomendação anterior (AGUARDAR) se mantém, mas com número honesto.

### O número contábil dos últimos 12 meses (fato, não serve de base para o motor)
| Item | Valor | Fonte e data |
|---|---|---|
| Lucro atribuível, 12m até 30/09/2026, em US$ | 2.352 + 4.523 − 6.196 = **US$ 679 mi** | Achado da Hematita, release Vale 3T26 p.5/24 e 4T25 p.3/4/20/24 (informado pelo CEO nesta ordem; **não reli o PDF**) |
| Lucro dos controladores, 12m até 30/09/2026, em R$ | **R$ 2,188 bi** (LPA **R$ 0,537**) | CVM dados abertos, `fundamentos/VALE3.json` → `ttm` (DFP 2025 v2 + ITR 3T26 v2, entregue em 29/10/2026) |

**Escolho o R$ 0,54 (CVM) e não o R$ 0,83 como o contábil de referência.** O 0,83 converte um fluxo de 12 meses pelo câmbio de um único dia (PTAX 30/09 = 5,1809). O da CVM já vem em reais, trimestre a trimestre, no documento oficial. A diferença entre os dois (R$ 2,19 bi contra US$ 679 mi × 5,18 = R$ 3,52 bi) vem dessa conversão e **não foi reconciliada**: registro como não confirmado.

### Por que o contábil NÃO entra no motor
1. **O motor quebra.** ROE 12m = LPA ÷ VPA = 0,54 ÷ 45,79 = 1,2%, menor que o `gIni` de 2%. O `valuation.ps1` (linha 45) lança erro "gIni >= ROE 12m" e a rodada inteira para. Com g de 3% o valor terminal também ficaria negativo.
2. **O lucro de 12m está distorcido por baixa contábil sem caixa.** O 4T25 (−US$ 3,844 bi) carrega impairment de US$ 3,5 bi no níquel e baixa de IR diferido de US$ 2,8 bi (4T25 p.4). Perda real de valor, mas não é o que a Vale ganha de caixa por ano.
3. O contábil de um trecho ruim do ciclo, tratado como lucro perene, daria P/L de 102 e Graham de R$ 23,59: leitura enganosa para o outro lado.

### Normalização feita direito: mediana de 10 anos do LPA oficial da DFP
Fonte: `fundamentos/VALE3.json` → `anos[].lpaReportado` (CVM, DFP 2016–2025, conta 3.99.01, R$ por ação, anual): 2016 2,58 · 2017 3,39 · 2018 4,95 · 2019 −1,29 · 2020 5,21 · 2021 24,18 · 2022 20,67 · 2023 9,15 · 2024 7,39 · 2025 3,24.

| Método | LPA | Por que sim ou não |
|---|---|---|
| Média 2021–2025 (sugestão do CEO) | 12,93 | **Descartada:** 2021 e 2022 (24,18 e 20,67) são o pico do minério a US$ 150+/t. Normalizar para cima não é conservador |
| Média simples 10 anos | 7,95 | Ainda puxada pelo pico |
| **Mediana 10 anos (2016–2025)** | **5,08** | **Escolhida.** Cobre um ciclo inteiro (fundo de 2016 e de 2019 com Brumadinho, topo de 2021–22) e o pico não pesa. Só número oficial, sem conversão de câmbio |
| Média de 8 anos sem 2021 e 2022 | 4,76 (lucro dos controladores ÷ 4.256 mi de ações) | Confere a ordem de grandeza |

Mediana: ordenados −1,29; 2,58; 3,24; 3,39; 4,95; **5,21**; 7,39; 9,15; 20,67; 24,18 → (4,95 + 5,21) ÷ 2 = **5,08**. Mais conservadora que o 6,13 anterior e menos fantasiosa que o 7,29. Os LPAs antigos usam mais ações que as 4.256 mi de hoje (recompras), o que também joga a favor da prudência.

**Como gravar para o `aplicar_pareceres` (usa o menor dos dois em cíclica):** `lpa` = `lpaNormalizado` = 5,08, com o contábil de 0,54 explicado em `fontes`. Se o CEO preferir gravar `lpa` 0,54, o motor para por erro (ponto 1): **não recomendo**.

## 2. Efeito esperado quando o motor recalcular (conta reproduzida fora do motor com a mesma fórmula)
| Campo | Base atual (6,13) | Esperado (5,08) |
|---|---|---|
| P/L (preço R$ 55,10) | 9,0 | **10,8** |
| ROE 12m (LPA ÷ VPA) | 13,4% | **11,1%** (acima do `gIni` 2%, o motor roda) |
| DCF (ke 15%, gIni 2%, g 3%) | R$ 40,88 | **≈ R$ 32,30** |
| Preço máximo (DCF × 0,75, cíclica) | R$ 30,66 | **≈ R$ 24,22** |
| Bazin 8% (DPA 2,03; não muda) | R$ 25,37 | R$ 25,37 |
| **Teto do motor (menor dos dois)** | R$ 25,37 | **≈ R$ 24,22** (passa a ser o DCF) |
| Graham = √(22,5 × LPA × VPA) | R$ 79,47 | **≈ R$ 72,34** |

- Critério 16 do Cerrado (P/L < 15 e P/VP < 2): continua passando (P/L 10,8, P/VP 1,20). Critério 17 (preço ≤ preço máximo): continua falhando (R$ 55,10 contra R$ 24,22). **A nota do Cerrado não muda.**
- O ROE 12m cai para 11,1%: o motor roda e o DCF fica mais baixo, mas só por uma fração (o `gIni` de 2% é muito menor).
- Preço atual 127% acima do teto do motor. Recomendação **continua AGUARDAR**.
- O `roe5a` 0,327 da base **não foi tocado** e vai cair quando 2021–22 saírem da janela de 5 anos. Mantenho como NÃO CONFIRMADO (não recalculei o ROE médio nesta ordem).

## 3. O que NÃO foi confirmado
- Os números em US$ do release (3T26 e 4T25) vêm da Hematita via ordem do CEO. Não abri o PDF nesta correção; os de R$ são da CVM, lidos no arquivo.
- Reconciliação entre R$ 2,188 bi (CVM) e US$ 679 mi × câmbio (R$ 3,52 bi).
- O LPA recorrente do release (4T25 proforma US$ 1,464 bi → 12m ≈ US$ 5,99 bi ≈ R$ 7,3 por ação): continua sendo estimativa de conversão, **sem fonte oficial confirmada nesta rodada**. Não sustenta recomendação.
- Preço R$ 55,10 de 23/12/2026 (Yahoo). Cotação dos dias 24–26/12 não confirmada.
- A mediana de 10 anos é julgamento da mesa; o piso de 25% de margem de cíclica já cobre o risco.

## 4. Recomendação

**AGUARDAR VALE3 PORQUE o lucro que a Vale realmente entregou em 12 meses é pequeno (R$ 0,54 por ação pela CVM, com impairment de níquel no 4T25), a normalização honesta de ciclo (mediana de 10 anos da DFP) é R$ 5,08 por ação, e com ela o preço máximo da casa é cerca de R$ 24,22 (DCF R$ 32,30 com 25% de margem; Bazin 8% R$ 25,37) contra R$ 55,10 de cotação: P/VP 1,20 sem margem de segurança, dividendo menor (DY 3,7%) e dívida expandida de US$ 16,4 bi acima da linha de US$ 15 bi do extraordinário.** Não é Quarentena: o lucro é positivo, o fluxo de caixa é positivo e a dívida está dentro da faixa de US$ 10–20 bi. Gatilho: preço próximo de R$ 24 pelo motor. Leitura humana para o Comitê: a qualidade (cobre, minério de alto teor) justifica acompanhar, mas **não comprar acima do teto**. O teto de exposição de 3% (consenso) segue valendo.

```json
{
  "acoes": {
    "VALE3": {
      "lpa": 5.08,
      "lpaNormalizado": 5.08,
      "vpa": 45.79,
      "dpa": 2.03,
      "roe5a": 0.327,
      "ke": 0.15,
      "gIni": 0.02,
      "g": 0.03,
      "perfil": "ciclica",
      "margemExigida": 0.25,
      "magicaRank": 3,
      "magicaScore": 9,
      "evebit": 4.76,
      "roic": 16.53,
      "cerrado15": null,
      "recomendacao": "AGUARDAR",
      "preco": 55.1,
      "precoData": "2026-12-23",
      "status": "Saudavel",
      "porque": "AGUARDAR VALE3 PORQUE o lucro contabil de 12 meses e minusculo (R$ 0,54 por acao pela CVM, com impairment de niquel no 4T25) e a normalizacao de ciclo pela mediana de 10 anos da DFP e R$ 5,08; com ela o preco maximo da casa e cerca de R$ 24,22 (DCF cerca de R$ 32,30, margem 25% de ciclica; Bazin 8% R$ 25,37) contra R$ 55,10, P/VP 1,20 sem margem de seguranca, dividendo menor (DY 3,7%) e divida expandida de US$ 16,4 bi acima da linha de US$ 15 bi. Nao e Quarentena: lucro e caixa positivos, divida dentro de US$ 10-20 bi. Gatilho: preco proximo de R$ 24 pelo motor.",
      "fontes": "CVM dados abertos (fundamentos/VALE3.json): lucro dos controladores 12m ate 30/09/2026 R$ 2,188 bi, LPA contabil R$ 0,537 (DFP 2025 v2 entregue 12/03/2026 + ITR 3T26 v2 entregue 29/10/2026); LPA reportado DFP 2016-2025 (conta 3.99.01): 2,58; 3,39; 4,95; -1,29; 5,21; 24,18; 20,67; 9,15; 7,39; 3,24, mediana 5,08 = lpa e lpaNormalizado (o contabil de 12m NAO entra: ROE 1,2% fica abaixo do gIni e o motor para; media 2021-2025 de 12,93 descartada por embutir o pico do minerio). Release Vale 3T26 e 4T25 (achado da Hematita, lido pelo CEO, nao reaberto pela mesa 03 nesta correcao): lucro atribuivel US$ mi 3T26 1.255, 9M26 4.523, 9M25 6.196, 4T25 -3.844 (impairment US$ 3,5 bi no niquel + US$ 2,8 bi de IR diferido), ano 2025 2.352, 12m US$ 679 mi. 6-K 3T26 (SEC, 29/10/2026): PL dos acionistas US$ 37,618 bi, divida liquida expandida US$ 16,4 bi; PTAX BCB 30/09/2026 R$ 5,1809; VPA 45,79 = US$ 8,84 x 5,18; acoes 4.255,8 mi; DPA 2,03 = 1,5687 JCP + 0,4620 dividendo (ex 12/08/2026, Yahoo/B3); preco Yahoo 23/12/2026; EV/EBIT e ROIC Fundamentus 23/12/2026. Removidos: lpa 7,29 (estimativa de conversao cambial) e lpaNormalizado 6,13 (um trimestre anualizado). NAO CONFIRMADO: reconciliacao entre R$ 2,188 bi (CVM) e US$ 679 mi x cambio (R$ 3,52 bi); roe5a 0,327 da base (cai com 2021-22 saindo da janela); politica formal de dividendos; cotacao de 24-26/12."
    }
  }
}
```

## FIM DO PARECER
