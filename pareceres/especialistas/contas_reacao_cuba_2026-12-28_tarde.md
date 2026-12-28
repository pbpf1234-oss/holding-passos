# Prumo (matemático das contas): quanto a carteira mexeu hoje (ataque dos EUA a Cuba, 28/12/2026, ~12h)

**Pedido:** CEO. Só conta: nenhum preço novo buscado, nenhuma notícia lida.
**Script:** `C:/Users/User/AppData/Local/Temp/claude/s/213883140465/scratchpad/prumo_reacao.js` (código no fim). Saída bruta: `C:/Users/User/AppData/Local/Temp/claude/s/213883140465/scratchpad/prumo_ptax.txt`.

## Fontes e regra
- **Quantidades:** `premissas.json` (`acoes`, `fiis`, `outros`). O script confere ativo por ativo com `carteira_dados.json` e para se alguma divergir. Nenhuma divergiu (32 ativos com posição + caixa).
- **Preço-base (a "base anterior", R$ 5.673,10):** `carteira_dados.json` versão 2026-12-27T15:46:09-03:00, `dataBase` 26/12, dólar `fx` 5,6487. É a mesma base do estudo da manhã (Esquadro, 5.673,0954). Ações e FIIs pelo fechamento de 23/12 (exceto PSSA3 40,41 e GOLD11 21,18, ver abaixo); **SPHQ US$ 80,356 e VOO US$ 641,0327 = fechamento de 14/12** (preço velho, achado da manhã); BTC R$ 282.252,08; Tesouro IPCA+ 2032 PU R$ 3.197,1304.
- **Preço de hoje:** último bloco ```json do Rigel (`pareceres/especialistas/precos_reacao_cuba_2026-12-28_tarde.md`), B3 às ~12h02 (cerca de 15 min de atraso), NY às 12h16-12h17, BTC 276.866 (Mercado Bitcoin, 12h17). **Parciais: o pregão está aberto.**
- **Dólar de hoje:** PTAX intermediária do BCB das 12h08 = **5,6726** (fonte oficial; usada em todas as contas). Sensibilidade com o Yahoo (5,6766) no item 1.
- **Tesouro IPCA+ 2032:** a base do Tesouro Transparente ainda não tem 28/12; mantido o PU da base (R$ 3.197,13). Não estimei efeito do DI (que subiu 4 a 5 centésimos nos vencimentos longos).
- **Caixa:** igual (trânsito R$ 10,84; caixa BTG R$ 0,00).
- **Valor de cada ativo** = qtd × preço × dólar (se em US$), a mesma regra do `vAt` do app. Contas em precisão cheia; arredondamento **AwayFromZero, 2 casas, só na exibição**. Por isso uma soma de linhas pode diferir de 0,01 do total exibido (ex.: 24,45 + 0,01 = 24,46 por arredondamento).

## 1. Variação do patrimônio hoje
Separei a conta em quatro pedaços:

| Passo | O que é | R$ |
|---|---|---:|
| Base anterior | preços da base (SPHQ/VOO de 14/12), dólar 5,6487 | **5.673,10** |
| (A) Preço velho de SPHQ/VOO | SPHQ e VOO de 14/12 para o fechamento de 24/12, no mesmo dólar 5,6487 (SPHQ +15,91; VOO +8,54) | **+24,45** |
| (B) Diferença de base em 2 ativos | PSSA3 base 40,41 × fechamento 23/12 40,32 (−0,09); GOLD11 base 21,18 × fechamento 23/12 21,20 (+0,10) | +0,01 |
| Base corrigida | todos no último fechamento (B3 23/12, NY 24/12) | **5.697,55** |
| (C) Preço do dia | último preço de hoje × fechamento anterior (BTC: hoje × base), dólar parado em 5,6487 | −12,34 |
| (D) Câmbio | dólar 5,6487 → 5,6726 (PTAX) em SPHQ e VOO | +1,97 |
| **Patrimônio hoje (~12h)** | | **5.687,19** |

- **Efeito do dia (C + D): −R$ 10,36 = −0,18%** sobre a base corrigida. Para comparar: Ibovespa −0,43% no mesmo horário.
- **Contra a base anterior de R$ 5.673,10: +R$ 14,09 (+0,25%).** Esse "ganho" **não é do dia**: vem de SPHQ e VOO, que estavam com o preço de 14/12 (+R$ 24,45). Sem esse acerto o dia é negativo.
- Com o dólar do Yahoo (5,6766): patrimônio R$ 5.687,52; dia −R$ 10,03 (−0,18%); total +R$ 14,42. A conclusão não muda.
- **BTC:** a base (282.252,08) é de 26/12, então os −R$ 3,05 incluem o fim de semana. Contra a abertura da janela de 24 h do Mercado Bitcoin (284.180, campo do Rigel) seriam −R$ 4,14. Mantive a base, que é o número que o app mostrava.

## 2. Variação por classe
| Classe | Base (R$) | Base corrigida (R$) | Hoje (R$) | Preço velho / base (R$) | Efeito do dia (R$) | Var. dia % | Var. total (R$) | Var. total % | % do patrimônio hoje |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Ações BR | 2.280,41 | 2.280,32 | 2.277,42 | −0,09 | −2,90 | −0,13% | −2,99 | −0,13% | 40,04% |
| FIIs | 1.187,55 | 1.187,55 | 1.179,51 | 0,00 | −8,03 | −0,68% | −8,03 | −0,68% | 20,74% |
| Internacional | 1.299,19 | 1.323,74 | 1.327,35 | +24,55 | +3,62 | +0,27% | +28,16 | +2,17% | 23,34% |
| Renda Fixa | 735,34 | 735,34 | 735,34 | 0,00 | 0,00 (sem PU novo) | 0,00% | 0,00 | 0,00% | 12,93% |
| Bitcoin | 159,77 | 159,77 | 156,72 | 0,00 | −3,05 | −1,91% | −3,05 | −1,91% | 2,76% |
| Caixa / trânsito | 10,84 | 10,84 | 10,84 | 0,00 | 0,00 | 0,00% | 0,00 | 0,00% | 0,19% |
| **Total** | **5.673,10** | **5.697,55** | **5.687,19** | **+24,46** | **−10,36** | **−0,18%** | **+14,09** | **+0,25%** | **100,00%** |

- **Internacional:** do efeito do dia de +3,62, o preço deu +1,64 (MUND11 +1,92, GPUS11 +0,80, GOLD11 −0,40, SPHQ −0,09, VOO −0,58) e o câmbio +1,97.
- **FIIs** foram a classe que mais perdeu em R$ (−8,03): todos caíram, menos JSRE11 (+0,08).

## 3. Quem mais ajudou e quem mais atrapalhou hoje (R$)
Efeito do dia = (preço de hoje − fechamento anterior) × qtd, com o câmbio incluído para SPHQ/VOO; BTC contra a base.

| Ajudaram | R$ | Contribuição no patrimônio |
|---|---:|---:|
| MUND11 | +1,92 | +0,034 p.p. |
| SPHQ | +1,26 (câmbio +1,36; preço −0,09) | +0,022 p.p. |
| GPUS11 | +0,80 | +0,014 p.p. |
| WEGE3 | +0,66 | +0,012 p.p. |
| PETR4 | +0,29 | +0,005 p.p. |

| Atrapalharam | R$ | Contribuição no patrimônio |
|---|---:|---:|
| BTC | −3,05 | −0,054 p.p. |
| CMIG4 | −2,40 | −0,042 p.p. |
| RBVA11 | −1,60 | −0,028 p.p. |
| HGLG11 | −1,40 | −0,025 p.p. |
| HGRE11 | −1,01 | −0,018 p.p. |

Contando também o acerto do preço velho, os que mais "subiram" contra a base são SPHQ +17,17 e VOO +8,58; os 5 piores não mudam.
KLBN4 (o maior peso) ficou parada em R$ 2,81: efeito zero.

## 4. Peso da KLBN4 no patrimônio
| Situação | KLBN4 (R$) | Patrimônio (R$) | Peso |
|---|---:|---:|---:|
| Preços de hoje (~12h, PTAX 5,6726) | 843,00 | 5.687,19 | **14,82%** |
| Preços-base (23/12) com SPHQ/VOO corrigidos para o fechamento de 24/12 (US$ 84,55 / 680,68, dólar 5,6487) | 843,00 | 5.697,55 | **14,80%** |
| Base sem correção (para referência; estudo da manhã) | 843,00 | 5.673,10 | 14,86% |

O peso da KLBN4 só mexe pelo denominador; nas três contas fica perto de 14,8%, acima do teto de 10% por ativo e do teto calibrado do consenso (2%). Isso é só o número: não muda regra nenhuma (sem venda para rebalancear; o consenso já prevê "sem aporte novo").

## O que não foi confirmado
- Preços são **parciais** (pregão aberto); o fechamento pode ser outro.
- Tesouro IPCA+ 2032 sem PU de 28/12 (mantido o de 23/12).
- PTAX usada é a intermediária das 12h08; a PTAX final sai ~13h.
- De onde vieram SPHQ/VOO de 14/12 no preço-base continua em aberto (achado da manhã, não é arquivo meu).

## Script usado
```js
// Prumo - reacao do mercado ao ataque dos EUA a Cuba (28/12/2026, ~12h)
// Uso: node prumo_reacao.js "<pasta do repositorio>" [yahoo]
// Le: premissas.json (qtd), carteira_dados.json (preco-base, fx-base, classe, moeda),
//     pareceres/especialistas/precos_reacao_cuba_2026-12-28_tarde.md (ultimo bloco json do Rigel).
// Nao importa codigo da casa. Arredondamento AwayFromZero so na exibicao.
const fs = require('fs'), path = require('path');
const raiz = process.argv[2];
const P = JSON.parse(fs.readFileSync(path.join(raiz, 'premissas.json'), 'utf8'));
const D = JSON.parse(fs.readFileSync(path.join(raiz, 'carteira_dados.json'), 'utf8'));
const md = fs.readFileSync(path.join(raiz, 'pareceres/especialistas/precos_reacao_cuba_2026-12-28_tarde.md'), 'utf8');
const blocos = [...md.matchAll(/```json\s*([\s\S]*?)```/g)];
const R = JSON.parse(blocos[blocos.length - 1][1]);
const rg = Object.fromEntries(R.map(x => [x.ticker, x]));
const rnd = (x, c = 2) => { const f = 10 ** c; const s = Math.sign(x); return s * Math.round(Math.abs(x) * f + 1e-9) / f; };
const FX0 = D.fx;                       // dolar da base (26/12) = 5,6487
const PTAX = 5.6726;                    // PTAX intermediaria 28/12 12:08 (quadro do Rigel)
const FXT = process.argv[3] === 'yahoo' ? rg.USDBRL.preco : PTAX;
const qtdP = {};
for (const a of [...P.acoes, ...P.fiis, ...P.outros]) qtdP[a.id || a.ticker] = a.qtd;
const linhas = [];
for (const a of D.ativos) {
  if (!(a.qtd > 0)) continue;
  const q = qtdP[a.id] ?? qtdP[a.ticker];
  if (q !== a.qtd) throw new Error('qtd diverge ' + a.id);
  const usd = a.moeda === 'USD', r = rg[a.ticker] || rg[a.id], base = a.preco;
  let ant = base, hoje = base;
  if (r && r.preco != null) {
    hoje = r.preco;
    // fechamento anterior so vira "base corrigida" quando e fechamento de pregao (data AAAA-MM-DD)
    ant = /^\d{4}-\d{2}-\d{2}$/.test(r.dataFechamentoAnterior || '') ? r.fechamentoAnterior : base;
  }
  const f0 = usd ? FX0 : 1, fT = usd ? FXT : 1;
  const V0 = q * base * f0, V1 = q * ant * f0, V2 = q * hoje * f0, V3 = q * hoje * fT;
  linhas.push({ tk: a.ticker, classe: a.classe, usd, V0, V1, V2, V3,
    eVelho: V1 - V0, ePreco: V2 - V1, eFx: V3 - V2, eDia: V3 - V1, eTot: V3 - V0 });
}
// totais, classes, ranking e peso da KLBN4: somas de V0/V1/V3 e dos efeitos acima,
// arredondadas com rnd() so na hora de imprimir (versao completa, com as tabelas, no scratchpad).
```

## FIM DO PARECER
