# Conferência independente: reação ao ataque dos EUA a Cuba (28/12/2026, tarde)

**Esquadro (conferente das contas).** Conta refeita por conta própria, sem ler arquivos `contas_*` de hoje nem scripts do Prumo/app.
**Entradas:** quantidades de `premissas.json`; preços-base do `carteira_dados.json` → `ativos` (o mesmo conjunto que fecha o `resumo.total` = R$ 5.673,10, câmbio 5,6487); preços de hoje = bloco ```json do Rigel (`precos_reacao_cuba_2026-12-28_tarde.md`, coleta às 12h17, **pregão parcial**). Nenhum preço ou notícia buscados por mim.
**Arredondamento:** AwayFromZero, 2 casas, por ativo (ativo em US$: qtd × preço arredondado em US$, depois × dólar). Total = soma dos ativos arredondados + caixa/trânsito (R$ 10,84).
**Câmbio:** base 5,6487 (AwesomeAPI 24/12 09h30, o do motor); hoje 5,6766 (Yahoo BRL=X 12h17, preço do bloco); conferência com a PTAX intermediária 5,6726 (12h08); item 3 com PTAX de fechamento 24/12 = 5,6779 (o quadro não traz outro).
**Tesouro IPCA+ 2032:** sem PU de 28/12 na base oficial → mantido o PU de 23/12 (R$ 3.197,13 no app; Rigel 3.197,12; a diferença some no arredondamento: R$ 735,34 nos dois).
**Bitcoin:** o "fechamento anterior" do Rigel é a abertura da janela de 24 h, não a base do app; a variação do BTC é contada inteira contra o preço-base do app (R$ 282.252,08).

## 1. Patrimônio hoje × base

| | R$ |
|---|---|
| Base (`resumo.total`, preços 23/12; SPHQ/VOO de 14/12; dólar 5,6487) | **5.673,10** (bate com o motor) |
| Hoje (preços do Rigel, dólar 5,6766) | **5.687,53** |
| Variação total | **+14,43 (+0,25%)** |
| Hoje com dólar PTAX 12h08 (5,6726) | 5.687,19 (variação +14,09) |

**De onde vem a variação (soma confere com +14,43):**
| Efeito | R$ | Explicação |
|---|---|---|
| Preço velho de SPHQ/VOO (14/12 → fechamento 24/12, no dólar da base 5,6487) | **+24,46** | Não é mercado de hoje: é o preço atrasado que o app não atualizou (SPHQ US$ 80,356 → 84,55; VOO US$ 641,03 → 680,68) |
| Dólar 5,6487 → 5,6766 sobre SPHQ/VOO | +2,30 | Contra a PTAX de hoje seria menos (dólar quase parado) |
| SPHQ/VOO hoje em US$ (24/12 → 28/12) | −0,67 | SPHQ −0,03%, VOO −0,40% |
| Ativos da B3 hoje (23/12 → 28/12) | −8,62 | Ações, FIIs e ETFs da B3 |
| Preço-base do app ≠ fechamento 23/12 do Rigel | +0,01 | PSSA3 base 40,41 × Rigel 40,32 (−0,09); GOLD11 base 21,18 × Rigel 21,20 (+0,10) |
| Bitcoin | −3,05 | R$ 282.252 → 276.866 |
| **Total** | **+14,43** | |

**Sem o efeito do preço velho, a reação do mercado hoje é −R$ 10,03 (−0,18%** sobre a base corrigida de R$ 5.697,56). Ou seja: o "ganho" de +0,25% é ilusão do preço atrasado de SPHQ/VOO; o dia em si é de leve queda.

SPHQ/VOO em detalhe:
| Ativo | Qtd | US$ 14/12 | US$ 24/12 | US$ hoje | R$ base (5,6487) | R$ 24/12 (5,6487) | R$ 24/12 (5,6766) | R$ hoje (5,6766) |
|---|---|---|---|---|---|---|---|---|
| SPHQ | 0,67138758 | 53,95 | 56,77 | 56,75 | 304,75 | 320,68 | 322,26 | 322,15 |
| VOO | 0,03814158 | 24,45 | 25,96 | 25,86 | 138,11 | 146,64 | 147,36 | 146,80 |

## 2. Variação por classe

| Classe | Base (R$) | Hoje (R$) | Var. R$ | Var. % | Leitura |
|---|---|---|---|---|---|
| Ações BR | 2.280,41 | 2.277,42 | −2,99 | −0,13% | dos −2,99, −0,09 é a base da PSSA3; mercado = −2,90 |
| FIIs | 1.187,55 | 1.179,51 | −8,04 | −0,68% | todos os 10 caem, menos JSRE11 (+0,08) |
| Internacional | 1.299,19 | 1.327,70 | +28,51 | +2,19% | +24,46 é preço velho de SPHQ/VOO; sem ele +4,05 (+0,31% sobre 1.323,65) |
| Renda Fixa | 735,34 | 735,34 | 0,00 | 0,00% | sem PU de 28/12 |
| Bitcoin | 159,77 | 156,72 | −3,05 | −1,91% | |
| Caixa / Trânsito | 10,84 | 10,84 | 0,00 | 0,00% | |
| **Total** | **5.673,10** | **5.687,53** | **+14,43** | **+0,25%** | |

Internacional por dentro: GPUS11 +0,80 · GOLD11 −0,30 (base +0,10, dia −0,40) · MUND11 +1,92 · SPHQ +17,40 · VOO +8,69.

## 3. Peso da KLBN4 (base 23/12, SPHQ/VOO no fechamento de 24/12 × PTAX 24/12 5,6779)

| | R$ |
|---|---|
| KLBN4 (300 × 2,81) | 843,00 |
| SPHQ (US$ 56,77 × 5,6779) + VOO (US$ 25,96 × 5,6779) | 322,33 + 147,40 = 469,73 (era 442,86 no preço de 14/12) |
| Patrimônio corrigido | **5.699,97** |
| **Peso da KLBN4** | **14,79%** (14,82% sem caixa/trânsito) |

Comparação: no `resumo` atual (SPHQ/VOO velhos) 843,00 ÷ 5.673,10 = 14,86%; com preços de hoje 843,00 ÷ 5.687,53 = 14,82%. Usando os fechamentos de 23/12 do Rigel em vez da base do app (PSSA3/GOLD11): patrimônio 5.699,98, peso igual (14,79%). Como Papel e Celulose = só KLBN4, o setor fica em 14,79%, **abaixo do teto setorial de 15%** por R$ 12,00 (15% de 5.699,97 = 855,00). Folga pequena: uma alta de ~1,7% da KLBN4 sem o resto subir encosta no teto.

## Não confirmado / limites
- Pregão parcial (~2 h de B3, ~45 min de NY; B3 com ~15 min de atraso): o fechamento pode ser outro.
- O câmbio da base (5,6487) não é a PTAX; usei-o só para reproduzir a base do motor. Contra a PTAX de hoje o efeito câmbio cai de +2,30 para cerca de +1,97.
- O efeito do preço velho (+24,46) difere em R$ 0,01 do que registrei na manhã (+24,45) só pelo caminho de arredondamento (por ativo em US$ antes de converter).

## Script
`C:/Users/User/AppData/Local/Temp/claude/s/213883140465/scratchpad/esquadro_reacao.js` (roda com `node esquadro_reacao.js "<pasta do repositório>"`; confere que a decomposição soma a variação total: `checaDecomp = true`). Cópia integral abaixo.

```js
// Esquadro - conferencia independente: reacao ao ataque dos EUA a Cuba (28/12/2026, tarde)
// Uso: node esquadro_reacao.js "<pasta do repositorio>"
// Le: premissas.json (posicoes), carteira_dados.json (precos-base do resumo R$ 5.673,10),
//     pareceres/especialistas/precos_reacao_cuba_2026-12-28_tarde.md (bloco json do Rigel).
// Nao importa nenhum script do Prumo nem do app.
const fs = require('fs'), path = require('path');
const REPO = process.argv[2];
const rd = f => fs.readFileSync(path.join(REPO, f), 'utf8');

// Arredondamento AwayFromZero, 2 casas (trabalha em centavos inteiros para fugir do erro binario)
function rnd(x) { const s = x < 0 ? -1 : 1; const c = Math.abs(x) * 100; const r = Math.floor(c + 0.5 + 1e-9); return s * r / 100; }
const pct = (a, b) => rnd((a / b) * 100);

const P = JSON.parse(rd('premissas.json'));
const D = JSON.parse(rd('carteira_dados.json'));
const md = rd('pareceres/especialistas/precos_reacao_cuba_2026-12-28_tarde.md');
const blocos = [...md.matchAll(/```json\s*([\s\S]*?)```/g)];
const R = JSON.parse(blocos[blocos.length - 1][1]);
const rig = Object.fromEntries(R.map(x => [x.ticker, x]));

const FX_BASE = D.fx;              // 5,6487 (AwesomeAPI 24/12 09:30, base do resumo)
const FX_HOJE = rig.USDBRL.preco;  // 5,6766 (Yahoo BRL=X 12h17)
const FX_HOJE_PTAX = 5.6726;       // PTAX intermediaria 28/12 12h08 (texto do Rigel)
const FX_PTAX_2412 = 5.6779;       // PTAX fechamento 24/12 (texto do Rigel)

// Posicoes: quantidade de premissas.json; preco-base do carteira_dados.json (ativos)
const qtdPrem = {};
for (const a of P.acoes) qtdPrem[a.ticker] = a.qtd;
for (const a of P.fiis) qtdPrem[a.ticker] = a.qtd;
for (const a of P.outros) qtdPrem[a.ticker] = a.qtd;

const pos = D.ativos.filter(a => (a.qtd || 0) > 0 && a.classe !== 'caixa').map(a => ({
  t: a.ticker, classe: a.classe, moeda: a.moeda || 'BRL', qtd: qtdPrem[a.ticker], qtdDados: a.qtd, pBase: a.preco
}));
const caixa = D.ativos.filter(a => a.classe === 'caixa').reduce((s, a) => s + (a.qtd || 0) * (a.preco || 0), 0);

const conf = [];
for (const p of pos) if (p.qtd !== p.qtdDados) conf.push(`qtd ${p.t}: premissas ${p.qtd} x dados ${p.qtdDados}`);

function valor(p, preco, fx) { return rnd(p.moeda === 'USD' ? rnd(p.qtd * preco) * fx : p.qtd * preco); }

// ---------- (1) patrimonio hoje x base ----------
const linhas = [];
for (const p of pos) {
  const r = rig[p.t];
  const vBase = valor(p, p.pBase, FX_BASE);
  let pHoje = r && r.preco != null ? r.preco : p.pBase; // Tesouro sem dado de 28/12 -> PU de 23/12
  const vHoje = valor(p, pHoje, p.moeda === 'USD' ? FX_HOJE : 1);
  const vHojePtax = valor(p, pHoje, p.moeda === 'USD' ? FX_HOJE_PTAX : 1);
  linhas.push({ ...p, r, pHoje, vBase, vHoje, vHojePtax, fechAnt: r ? r.fechamentoAnterior : null });
}
const soma = (arr, k) => rnd(arr.reduce((s, x) => s + x[k], 0));
const totBase = rnd(soma(linhas, 'vBase') + caixa);
const totHoje = rnd(soma(linhas, 'vHoje') + caixa);
const totHojePtax = rnd(soma(linhas, 'vHojePtax') + caixa);

// Decomposicao
let efBaseDif = 0;   // preco-base do app diferente do fechamento de 23/12 do Rigel (ativos em R$)
let efDiaBRL = 0;    // movimento do dia 23/12 -> 28/12 (ativos em R$)
let efVelho = 0, efCambio = 0, efDiaUSD = 0;
const usd = [];
for (const l of linhas) {
  if (l.moeda === 'USD') {
    const u14 = rnd(l.qtd * l.pBase), u24 = rnd(l.qtd * l.fechAnt), u28 = rnd(l.qtd * l.pHoje);
    const v14 = rnd(u14 * FX_BASE), v24b = rnd(u24 * FX_BASE), v24h = rnd(u24 * FX_HOJE), v28 = rnd(u28 * FX_HOJE);
    efVelho += v24b - v14; efCambio += v24h - v24b; efDiaUSD += v28 - v24h;
    usd.push({ t: l.t, u14, u24, u28, v14, v24b, v24h, v28 });
  } else if (l.t !== 'BTC' && l.r && l.r.preco != null) {
    const vAnt = rnd(l.qtd * l.fechAnt);
    efBaseDif += vAnt - l.vBase; efDiaBRL += l.vHoje - vAnt;
  }
}
// BTC: base do app e preco de 28/12 (Rigel nao tem fechamento do mesmo dia da base) -> efeito inteiro no "dia"
// (o fechamentoAnterior do Rigel = abertura da janela 24 h, nao a base do app)

// ---------- (2) por classe ----------
const classes = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'];
const porClasse = classes.map(c => {
  const ls = linhas.filter(l => l.classe === c);
  const b = soma(ls, 'vBase'), h = soma(ls, 'vHoje');
  return { c, b, h, d: rnd(h - b), p: pct(h - b, b) };
});
porClasse.push({ c: 'caixa', b: rnd(caixa), h: rnd(caixa), d: 0, p: 0 });

// ---------- (3) peso KLBN4: base 23/12 + SPHQ/VOO no fechamento de 24/12 x PTAX 24/12 ----------
function cenario3(usarRigel2312) {
  let tot = caixa, klbn = 0;
  for (const l of linhas) {
    let v;
    if (l.moeda === 'USD') v = rnd(rnd(l.qtd * l.fechAnt) * FX_PTAX_2412);
    else if (usarRigel2312 && l.r && l.r.dataFechamentoAnterior === '2026-12-23') v = rnd(l.qtd * l.fechAnt);
    else v = l.vBase;
    tot += v; if (l.t === 'KLBN4') klbn = v;
  }
  tot = rnd(tot);
  return { tot, klbn, peso: pct(klbn, tot), pesoSemCaixa: pct(klbn, rnd(tot - caixa)) };
}
const c3 = cenario3(false), c3r = cenario3(true);
const klbnHoje = linhas.find(l => l.t === 'KLBN4').vHoje;

const out = {
  fx: { FX_BASE, FX_HOJE, FX_HOJE_PTAX, FX_PTAX_2412 }, conf,
  totBase, totHoje, totHojePtax, varTot: rnd(totHoje - totBase), varTotPct: pct(totHoje - totBase, totBase),
  varTotPtax: rnd(totHojePtax - totBase),
  decomposicao: { efVelho: rnd(efVelho), efCambio: rnd(efCambio), efDiaUSD: rnd(efDiaUSD), efBaseDif: rnd(efBaseDif), efDiaBRL: rnd(efDiaBRL),
    btc: rnd(linhas.find(l => l.t === 'BTC').vHoje - linhas.find(l => l.t === 'BTC').vBase) },
  varSemVelho: rnd(totHoje - totBase - efVelho), varSemVelhoPct: pct(totHoje - totBase - efVelho, totBase + efVelho),
  usd, porClasse, c3, c3r, klbnHoje, pesoKlbnHoje: pct(klbnHoje, totHoje),
  linhas: linhas.map(l => ({ t: l.t, classe: l.classe, qtd: l.qtd, pBase: l.pBase, fechAnt: l.fechAnt, pHoje: l.pHoje, vBase: l.vBase, vHoje: l.vHoje, d: rnd(l.vHoje - l.vBase) }))
};
const d = out.decomposicao;
out.checaDecomp = rnd(d.efVelho + d.efCambio + d.efDiaUSD + d.efBaseDif + d.efDiaBRL + d.btc) === out.varTot;
console.log(JSON.stringify(out, null, 1));
```

## FIM DO PARECER
