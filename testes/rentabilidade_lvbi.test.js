'use strict';
// Regressao (v106 fix): incorporacao LVBI11 -> HGLG11 nao pode virar ganho na serie da CLASSE. Vai para testes/ (requer ../rentabilidade.js).
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const R = require(process.env.RENT_JS || '../rentabilidade.js');
const RAIZ = process.env.REPO_ROOT || path.join(__dirname, '..');
const DIAS = ['2026-10-01', '2026-10-02', '2026-10-05', '2026-10-06', '2026-10-07'];
const hist = precos => ({ dias: DIAS, precos: { IBOV: [100, 100, 100, 100, 100], ...precos }, cdi: {}, ipca: {} });
const ativo = (ticker, qtd, pm, classe = 'acoes') => ({ ticker, classe, qtd, pm, moeda: 'BRL' });
const perto = (a, b, tol = 1e-5) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);
const ret = c => c.cota[c.cota.length - 1] / c.cota[0] - 1;

test('[RT-CTR-2] incorporacao: o valor recebido NAO vira ganho; classe FII = so a valorizacao (+10%)', () => {
  const h = hist({ XXX11: [10, 10, 10, 10, 10], YYY11: [12.5, 12.5, 12.5, 13.75, 13.75] });
  const movs = [{ data: '2026-10-02', papel: 'XXX11', qtd: 10, tipo: 'compra', preco: 10 }, { data: '2026-10-05', papel: 'XXX11', qtd: -10, tipo: 'incorporacao' }, { data: '2026-10-05', papel: 'YYY11', qtd: 8, tipo: 'incorporacao' }];
  const r = R.calcular({ historico: h, movimentos: movs, ativos: [ativo('YYY11', 8, 12.5, 'fiis')] });
  perto(ret(r.porClasse.fiis), 0.10); perto(r.cota[r.cota.length - 1] / r.cota[0] - 1, 0.10);
});
test('[RT-CTR-3] carteira real: FII sem proventos nao herda a incorporacao como ganho; classes continuam fechando com o valor total', () => {
  const Hh = JSON.parse(fs.readFileSync(path.join(RAIZ, 'historico.json'), 'utf8')), Dd = JSON.parse(fs.readFileSync(path.join(RAIZ, 'carteira_dados.json'), 'utf8').replace(/^\uFEFF/, ''));
  const r = R.calcular({ historico: Hh, movimentos: Dd.movimentos, ativos: Dd.ativos.filter(a => a.classe !== 'caixa' && a.qtd > 0), proventos: [] });
  const f = r.porClasse.fiis, n = f.cotaSem.length; assert.ok(f.cotaSem[n - 1] / f.cotaSem[0] - 1 < 0.02, 'FII sem proventos: ' + (f.cotaSem[n - 1] / f.cotaSem[0] - 1));
  const soma = Object.values(r.porClasse).reduce((a, c) => a + c.valor[c.valor.length - 1], 0); perto(soma, r.valor[r.valor.length - 1], 0.02 * 5);
  const h = r.porAtivo.find(x => x.papel === 'HGLG11'); assert.ok(h && h.rentSem < 10, 'HGLG11 investido inclui o custo transferido do LVBI11');
});
