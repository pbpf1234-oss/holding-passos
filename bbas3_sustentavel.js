'use strict';
// BBAS3: lucro sustentavel por cenario (estudo em paralelo, 02/01/2027). Fonte: CVM DFP/ITR em fundamentos/BBAS3.json. Nao grava nada no cadastro.
const V = x => (x && typeof x === 'object' && 'v' in x) ? x.v : x;
const F = require('./fundamentos/BBAS3.json'), P = require('./premissas.json').acoes.find(a => a.ticker === 'BBAS3');
const roes = F.anos.filter(y => y.ano >= 2019).map(y => V(y.roe)), roeTtm = V(F.ttm.roe);
const mn = Math.min(...roes), media = roes.reduce((a, b) => a + b, 0) / roes.length;
const KE = +(process.argv[2] || 0.158), B0 = V(F.ttm.vpa), G = 0.035, PRECO = P.preco, MARGEM = 0.25;
// trajetoria do ROE: comeca no ROE 12m da CVM e converge em 'anos' ate o ROE sustentavel; depois fica nele
function valor(roeSust, anos) {
  let B = B0, pv = 0;
  for (let t = 1; t <= 10; t++) {
    const w = Math.min(1, t / anos), roe = roeTtm + (roeSust - roeTtm) * w;
    pv += (roe - KE) * B / Math.pow(1 + KE, t); B *= 1 + G;   // crescimento do PL = g (capital limitado pelo CET1 e payout de 25%)
  }
  return B0 + pv + (roeSust - KE) * B / (KE - G) / Math.pow(1 + KE, 10);
}
const cen = {
  'ruim (agro/credito nao melhora: ROE = pior ano 2019-25)': { roe: mn, anos: 1 },
  'base (meio entre pior ano e media 2019-25; volta em 5 anos)': { roe: (mn + media) / 2, anos: 5 },
  'bom (ROE = media 2019-25; volta em 3 anos)': { roe: media, anos: 3 },
  'cadastro (roe5a 18,3%, nao reproduzido pela CVM)': { roe: 0.183, anos: 3 }
};
console.log('ROE CVM 2019-25:', roes.map(r => (r * 100).toFixed(1)).join(' '), '| ttm', (roeTtm * 100).toFixed(1), '| min', (mn * 100).toFixed(1), 'media', (media * 100).toFixed(1), 'VPA CVM', B0.toFixed(2), 'Ke', KE);
for (const [k, c] of Object.entries(cen)) { const v = valor(c.roe, c.anos); console.log(k.padEnd(62), 'ROE', (c.roe * 100).toFixed(1).padStart(5), '| lucro/acao no ano 5', (c.roe * B0 * Math.pow(1 + G, 4)).toFixed(2), '| valor', v.toFixed(2), '| teto (margem 25%)', (v * (1 - MARGEM)).toFixed(2), '| preco/valor', (PRECO / v).toFixed(2)); }
const lucroImplicito = (V(F.ttm.lucroControladores) / 1e9);
console.log('Lucro 12m CVM R$', lucroImplicito.toFixed(1), 'bi | LPA CVM', V(F.ttm.lpa).toFixed(2), '| ROE que o PRECO paga (valor=preco):');
for (let r = 0.06; r <= 0.20; r += 0.01) if (valor(r, 3) >= PRECO) { console.log('  ROE sustentavel minimo para justificar R$ ' + PRECO + ':', (r * 100).toFixed(0) + '%'); break; }
