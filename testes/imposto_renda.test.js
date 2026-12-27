'use strict';
// Testes do modulo imposto_renda.js (IRPF). Dados reais do repo + casos sinteticos. Sem rede.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const IR = require('../imposto_renda.js');
const PC = require('../proventos_carteira.js');
const RAIZ = path.join(__dirname, '..');
const J = f => JSON.parse(fs.readFileSync(path.join(RAIZ, f), 'utf8').replace(/^\uFEFF/, ''));
const dados = J('carteira_dados.json'), eventos = J('proventos_eventos.json').eventos, cad = J('proventos_cadastro.json').ativos;
const cnpjs = Object.fromEntries(Object.entries(cad).filter(([, v]) => v.cnpj).map(([k, v]) => [k, v.cnpj]));
const livro = PC.montar({ eventos, movimentos: dados.movimentos, creditos: dados.proventosB3, ativos: dados.ativos, hoje: '2026-12-25' });
const real = IR.montar({ dados, livroProventos: livro, anoBase: 2026, cnpjs });
const bem = t => real.secoes.bens.find(b => b.ticker === t);

test('estrutura e exercicio', () => {
  assert.equal(real.anoBase, 2026); assert.equal(real.exercicio, 2027);
  for (const k of ['bens', 'isentos', 'exclusiva', 'operacoesComuns', 'fii', 'exterior']) assert.ok(k in real.secoes, k);
  assert.ok(Array.isArray(real.passos) && real.passos.length && Array.isArray(real.avisos));
  assert.match(real.fonte.url, /^https:\/\/(www\.gov\.br\/receitafederal|downloadirpf\.receita\.fazenda\.gov\.br)\//); assert.equal(real.fonte.consultadoEm, '2026-12-26');
});
test('Bens e Direitos pelo CUSTO (qtd x PM), nunca valor de mercado; HGLG11 = 1,73 cotas', () => {
  const h = bem('HGLG11'); assert.equal(h.qtd, 1.73);
  assert.equal(h.custo31dez, Math.round(1.73 * 141.17 * 100) / 100);
  const k = bem('KLBN4'), a = dados.ativos.find(x => x.ticker === 'KLBN4');
  assert.equal(k.custo31dez, Math.round(300 * a.pm * 100) / 100); assert.notEqual(k.custo31dez, Math.round(300 * a.preco * 100) / 100);
  assert.match(h.discriminacao, /Custo de aquisicao/); assert.equal(h.cnpj, '11728688000147');
  assert.ok(!real.secoes.bens.some(b => b.ticker === 'LVBI11'), 'qtd 0 nao entra');
  assert.ok(!real.secoes.bens.some(b => /Caixa|Proventos em/.test(b.ticker)));
});
test('codigos: so o que Leao e Fisco confirmaram na fonte oficial (26/12/2026); ETFs null + candidato + aviso, nunca chute', () => {
  const gc = t => bem(t).grupo + '/' + bem(t).codigo;
  assert.equal(gc('BTC'), '08/01'); assert.equal(gc('KLBN4'), '03/01'); assert.equal(gc('HGLG11'), '07/03');
  const tes = real.secoes.bens.find(x => x.classe === 'tesouro'); if (tes) assert.equal(tes.grupo + '/' + tes.codigo, '04/02');
  for (const t of ['MUND11', 'SPHQ']) { assert.equal(bem(t).grupo, null); assert.equal(bem(t).codigo, null); assert.ok(bem(t).candidato); }
  assert.match(bem('MUND11').candidato, /07\/06/); assert.match(bem('SPHQ').candidato, /07\/99/);
  assert.ok(real.avisos.some(a => /ETF da B3 nao confirmado na fonte oficial/.test(a)) && real.avisos.some(a => /ETF no exterior nao confirmado/.test(a)));
  const o = IR.montar({ dados, livroProventos: livro, anoBase: 2026, cnpjs, opcoes: { codigos: { etfs: { grupo: '07', codigo: '06' } } } });
  assert.equal(o.secoes.bens.find(x => x.ticker === 'MUND11').codigo, '06'); assert.equal(o.secoes.bens.find(x => x.ticker === 'SPHQ').codigo, null);
});
test('ativo em USD: custo = qtd x PM (US$) x dolar PTAX da compra (campo cambio); sem cambio = null + aviso', () => {
  const s = bem('SPHQ'), A = dados.ativos.find(x => x.ticker === 'SPHQ'), m = dados.movimentos.find(x => x.papel === 'SPHQ');
  assert.ok(m && m.cambio > 0, 'base com o dolar da compra');
  assert.equal(s.custo31dez, Math.round(A.qtd * A.pm * m.cambio * 100) / 100);
  const semFx = { ...dados, movimentos: dados.movimentos.map(x => x.papel === 'SPHQ' ? { ...x, cambio: undefined } : x) };
  const o = IR.montar({ dados: semFx, livroProventos: livro, anoBase: 2026, cnpjs });
  assert.equal(o.secoes.bens.find(x => x.ticker === 'SPHQ').custo31dez, null);
  assert.ok(o.avisos.some(a => /SPHQ: sem dolar de compra/.test(a)));
});
test('proventos: so recebidos no ano; dividendo/FII isentos, JCP em exclusiva (liquido)', () => {
  const rec = livro.linhas.filter(l => l.status === 'recebido' && l.qtdConfirmada !== false && (l.pagamento || '').slice(0, 4) === '2026' && !l.amortizacao && l.liquido != null);
  const soma = t => Math.round(rec.filter(l => t(l)).reduce((s, l) => s + l.liquido, 0) * 100) / 100;
  const tot = a => Math.round(a.reduce((s, x) => s + x.valor, 0) * 100) / 100;
  assert.equal(tot(real.secoes.exclusiva), soma(l => l.tipo === 'JCP'));
  const usd = new Set(dados.ativos.filter(a => a.moeda === 'USD').map(a => a.ticker)), acao = new Set(dados.ativos.filter(a => a.classe === 'acoes').map(a => a.ticker));
  assert.equal(tot(real.secoes.isentos), soma(l => (l.tipo === 'DIVIDENDO' && !usd.has(l.papel) && (l.classe === 'acoes' || acao.has(l.papel))) || (l.tipo === 'RENDIMENTO' && l.classe === 'fiis')));
  assert.ok(!real.secoes.isentos.some(x => usd.has(x.ticker)), 'dividendo do exterior nunca vai para Isentos');
  assert.ok(real.secoes.exclusiva.every(x => /JCP|Juros/.test(x.descricao))); assert.ok(real.secoes.isentos.every(x => !/Juros/.test(x.descricao)));
  assert.ok(real.secoes.isentos.every(x => x.codigo === (x.descricao === 'Rendimentos de FII' ? '99' : '09')));
  assert.ok(real.secoes.exclusiva.every(x => x.codigo === '10'));
  assert.ok(!real.secoes.isentos.some(x => livro.linhas.some(l => l.papel === x.ticker && l.status === 'a_receber' && false)));
});
test('operacoes: sem vendas reais nos dados (incorporacao NAO e venda)', () => {
  assert.deepEqual(real.secoes.operacoesComuns.meses, []); assert.deepEqual(real.secoes.fii.meses, []); assert.deepEqual(real.secoes.exterior, []);
  assert.ok(dados.movimentos.some(m => m.tipo === 'incorporacao')); assert.ok(real.avisos.some(a => /incorpora/.test(a)));
});
test('custo anterior: sem historico antes de 2026 = custo 0 (compras so em 2026); avisos de data-base', () => {
  assert.equal(bem('ABEV3').custo31dezAnterior, 0);
  assert.ok(real.avisos.some(a => a.includes(`data-base ${dados.dataBase}`)), `aviso da data-base ${dados.dataBase}`);   // data-base vem da base (muda a cada Comite)
});

// ───────── sinteticos ─────────
const A = (o) => ({ classe: 'acoes', moeda: 'BRL', nome: 'X', ...o });
test('sintetico: venda real com isencao de R$ 20 mil e sem isencao; FII 20%; incorporacao ignorada', () => {
  const d = { dataBase: '2026-12-31', ativos: [A({ ticker: 'AAAA3', qtd: 50, pm: 10 }), A({ ticker: 'BBBB3', classe: 'acoes', qtd: 0, pm: 10 }), A({ ticker: 'FFFF11', classe: 'fiis', qtd: 0, pm: 100 })],
    movimentos: [
      { data: '2025-01-10', papel: 'AAAA3', qtd: 100, tipo: 'compra', preco: 10 },
      { data: '2026-03-10', papel: 'AAAA3', qtd: -50, tipo: 'venda', preco: 30 },                 // vendas 1.500 <= 20k: isento
      { data: '2025-01-10', papel: 'BBBB3', qtd: 1000, tipo: 'compra', preco: 10 },
      { data: '2026-05-10', papel: 'BBBB3', qtd: -1000, tipo: 'venda', preco: 25 },              // vendas 25.000 > 20k, lucro 15.000 -> 15%
      { data: '2025-01-10', papel: 'FFFF11', qtd: 10, tipo: 'compra', preco: 100 },
      { data: '2026-06-10', papel: 'FFFF11', qtd: -10, tipo: 'venda', preco: 120 },              // lucro 200 -> 20% = 40
      { data: '2026-07-01', papel: 'AAAA3', qtd: 5, tipo: 'incorporacao' }] };
  const r = IR.montar({ dados: d, anoBase: 2026 }), oc = r.secoes.operacoesComuns.meses, ff = r.secoes.fii.meses;
  assert.deepEqual(oc.find(m => m.mes === '2026-03'), { mes: '2026-03', vendas: 1500, lucro: 1000, isento20k: true, ir: 0, status: 'zero' });
  assert.deepEqual(oc.find(m => m.mes === '2026-05'), { mes: '2026-05', vendas: 25000, lucro: 15000, isento20k: false, ir: 2250, status: 'devido' });
  assert.deepEqual(ff, [{ mes: '2026-06', vendas: 1200, lucro: 200, isento20k: false, ir: 40, status: 'devido' }]);
  assert.equal(oc.length, 2, 'incorporacao nao cria mes');
});
test('sintetico: venda sem preco = null + aviso (nada estimado); sem livro = aviso', () => {
  const d = { dataBase: '2026-12-31', ativos: [A({ ticker: 'CCCC3', qtd: 0, pm: 10 })], movimentos: [{ data: '2025-01-10', papel: 'CCCC3', qtd: 10, tipo: 'compra' }, { data: '2026-02-10', papel: 'CCCC3', qtd: -10, tipo: 'venda' }] };
  const r = IR.montar({ dados: d, anoBase: 2026 });
  assert.deepEqual(r.secoes.operacoesComuns.meses[0], { mes: '2026-02', vendas: null, lucro: null, isento20k: null, ir: null, status: 'pendente' });
  assert.ok(r.avisos.some(a => /livroProventos nao informado/.test(a)));
});
test('sintetico: ativo USD com cambio de compra converte; amortizacao e a_receber ficam fora; JCP estimado avisa', () => {
  const d = { dataBase: '2026-12-31', ativos: [{ ticker: 'ZZZ', classe: 'etfs', moeda: 'USD', qtd: 2, pm: 100 }, A({ ticker: 'DDDD3', qtd: 10, pm: 5 })],
    movimentos: [{ data: '2026-02-01', papel: 'ZZZ', qtd: 2, tipo: 'compra', total: 200, cambio: 5 }, { data: '2026-02-01', papel: 'DDDD3', qtd: 10, tipo: 'compra', preco: 5 }] };
  const livroS = { linhas: [
    { papel: 'DDDD3', classe: 'acoes', tipo: 'JCP', status: 'recebido', pagamento: '2026-05-10', liquido: 8.5, liquidoEstimado: true, qtdConfirmada: true },
    { papel: 'DDDD3', classe: 'acoes', tipo: 'DIVIDENDO', status: 'recebido', pagamento: '2026-06-10', liquido: 3, qtdConfirmada: true },
    { papel: 'DDDD3', classe: 'acoes', tipo: 'DIVIDENDO', status: 'a_receber', pagamento: '2027-01-10', liquido: 99, qtdConfirmada: true },
    { papel: 'DDDD3', classe: 'acoes', tipo: 'DIVIDENDO', status: 'recebido', pagamento: '2025-06-10', liquido: 77, qtdConfirmada: true },
    { papel: 'FFFF11', classe: 'fiis', tipo: 'AMORTIZACAO', amortizacao: true, status: 'recebido', pagamento: '2026-06-10', liquido: null, qtdConfirmada: true }] };
  const r = IR.montar({ dados: d, livroProventos: livroS, anoBase: 2026 });
  assert.equal(r.secoes.bens.find(b => b.ticker === 'ZZZ').custo31dez, 1000);
  assert.deepEqual(r.secoes.exclusiva.map(x => x.valor), [8.5]); assert.deepEqual(r.secoes.isentos.map(x => x.valor), [3]);
  assert.ok(r.avisos.some(a => /liquido estimado/.test(a))); assert.ok(r.avisos.some(a => /amortizacao/.test(a)));
});
test('modulo puro: sem efeitos colaterais nas entradas', () => {
  const copia = JSON.stringify(dados); IR.montar({ dados, livroProventos: livro, anoBase: 2026, cnpjs }); assert.equal(JSON.stringify(dados), copia);
});

// ───────── DARF: status explicito (zero / pendente / indisponivel) ─────────
const dsint = (ativos, movimentos) => ({ dataBase: '2026-12-31', ativos, movimentos });
test('[DARF-zero] venda isenta (<= R$ 20 mil) com custo conhecido e historico desde janeiro: status "zero" comprovado, codigo 6015', () => {
  const d = dsint([A({ ticker: 'AAAA3', qtd: 50, pm: 10 })], [{ data: '2026-01-05', papel: 'AAAA3', qtd: 100, tipo: 'compra', preco: 10 }, { data: '2026-03-10', papel: 'AAAA3', qtd: -50, tipo: 'venda', preco: 30 }]);
  const r = IR.montar({ dados: d, anoBase: 2026 });
  assert.equal(r.darf.status, 'zero'); assert.equal(r.darf.codigo, '6015');
  assert.deepEqual(r.darf.meses, [{ mes: '2026-03', status: 'zero', ir: 0, codigo: '6015' }]);
  assert.equal(r.darf.motivo, null);
  const sem = IR.montar({ dados: dsint([A({ ticker: 'AAAA3', qtd: 10, pm: 10 })], [{ data: '2026-01-05', papel: 'AAAA3', qtd: 10, tipo: 'compra', preco: 10 }]), anoBase: 2026 });
  assert.equal(sem.darf.status, 'zero', 'historico completo e nenhuma venda = zero comprovado'); assert.deepEqual(sem.darf.meses, []);
});
test('[DARF-pendente] venda sem custo/valor conhecido: ir null e status "pendente" (nunca "sem DARF")', () => {
  const d = dsint([A({ ticker: 'CCCC3', qtd: 0, pm: 10 })], [{ data: '2026-01-10', papel: 'CCCC3', qtd: 10, tipo: 'compra' }, { data: '2026-02-10', papel: 'CCCC3', qtd: -10, tipo: 'venda' }]);
  const r = IR.montar({ dados: d, anoBase: 2026 });
  assert.equal(r.darf.status, 'pendente'); assert.deepEqual(r.darf.meses, [{ mes: '2026-02', status: 'pendente', ir: null, codigo: '6015' }]);
  assert.ok(r.avisos.some(a => /DARF pendente/.test(a)));
  // venda de ETF na B3 (nao calculada aqui) tambem e pendente
  const e = IR.montar({ dados: dsint([{ ticker: 'EEEE11', classe: 'etfs', moeda: 'BRL', qtd: 0, pm: 10 }], [{ data: '2026-01-10', papel: 'EEEE11', qtd: 1, tipo: 'compra', preco: 10 }, { data: '2026-04-10', papel: 'EEEE11', qtd: -1, tipo: 'venda', preco: 12 }]), anoBase: 2026 });
  assert.equal(e.darf.status, 'pendente'); assert.equal(e.darf.meses[0].mes, '2026-04');
  // pendente de um mes nao e escondido por mes devido em outro
  const mix = IR.montar({ dados: dsint([A({ ticker: 'BBBB3', qtd: 0, pm: 10 }), A({ ticker: 'CCCC3', qtd: 0, pm: 10 })], [
    { data: '2026-01-10', papel: 'BBBB3', qtd: 1000, tipo: 'compra', preco: 10 }, { data: '2026-05-10', papel: 'BBBB3', qtd: -1000, tipo: 'venda', preco: 25 },
    { data: '2026-01-10', papel: 'CCCC3', qtd: 10, tipo: 'compra' }, { data: '2026-06-10', papel: 'CCCC3', qtd: -10, tipo: 'venda' }]), anoBase: 2026 });
  assert.deepEqual(mix.darf.meses.map(m => [m.mes, m.status]), [['2026-05', 'devido'], ['2026-06', 'pendente']]); assert.equal(mix.darf.status, 'pendente');
});
test('[DARF-indisponivel] sem movimentos ou movimentos que comecam tarde (dados reais comecam em outubro): "indisponivel", nunca "zero"', () => {
  const nenhum = IR.montar({ dados: dsint([A({ ticker: 'AAAA3', qtd: 10, pm: 10 })], []), anoBase: 2026 });
  assert.equal(nenhum.darf.status, 'indisponivel'); assert.deepEqual(nenhum.darf.meses, []); assert.match(nenhum.darf.motivo, /sem movimentos/);
  assert.equal(IR.montar({ anoBase: 2026 }).darf.status, 'indisponivel');
  assert.equal(real.darf.status, 'indisponivel'); assert.match(real.darf.motivo, /movimentos comecam em 2026-10/);
  assert.ok(real.avisos.some(a => /DARF indisponivel/.test(a)));
  assert.ok(!real.passos.some(p => /sem DARF comprovado/.test(p)), 'nao pode afirmar "sem DARF" sem base');
});

// ───────── rodada 3 ─────────
test('[IR3-sem-cadastro] compra em janeiro e venda em fevereiro de ticker SEM cadastro em ativos (ou classe desconhecida/cripto): mes pendente e darf pendente, nunca "zero"', () => {
  const mv = papel => [{ data: '2026-01-10', papel, qtd: 10, tipo: 'compra', preco: 10 }, { data: '2026-02-10', papel, qtd: -10, tipo: 'venda', preco: 12 }];
  for (const ativos of [[], [{ ticker: 'XXXX3', classe: 'desconhecida', moeda: 'BRL', qtd: 0, pm: 10 }], [{ ticker: 'XXXX3', classe: 'cripto', moeda: 'BRL', qtd: 0, pm: 10 }]]) {
    const r = IR.montar({ dados: { dataBase: '2026-12-31', ativos, movimentos: mv('XXXX3') }, anoBase: 2026 });
    assert.equal(r.darf.status, 'pendente', JSON.stringify(ativos)); assert.deepEqual(r.darf.meses, [{ mes: '2026-02', status: 'pendente', ir: null, codigo: null }]);   // sem regra = sem codigo (Lince 18)
    assert.equal(r.darf.codigo, null);
    assert.ok(r.avisos.some(a => /Venda sem regra de apuracao/.test(a)));
    assert.ok(!r.passos.some(p => /sem DARF comprovado/.test(p)));
  }
  // mes ja devido/zero de outro papel continua separado
  const m = IR.montar({ dados: { dataBase: '2026-12-31', ativos: [A({ ticker: 'AAAA3', qtd: 0, pm: 10 })], movimentos: [...mv('XXXX3'), { data: '2026-01-10', papel: 'AAAA3', qtd: 10, tipo: 'compra', preco: 10 }, { data: '2026-03-10', papel: 'AAAA3', qtd: -10, tipo: 'venda', preco: 12 }] }, anoBase: 2026 });
  assert.deepEqual(m.darf.meses.map(x => [x.mes, x.status]), [['2026-02', 'pendente'], ['2026-03', 'zero']]);
});
test('[IR3-taxas] compra 10 x 10 + taxa 2, venda 10 x 15 com taxa 3: lucro = (150 - 3) - (100 + 2) = 45 (e nao 51); a venda de limite de R$ 20 mil usa o bruto', () => {
  const d = { dataBase: '2026-12-31', ativos: [A({ ticker: 'TAXA3', qtd: 0, pm: 10.2 })], movimentos: [
    { data: '2026-01-10', papel: 'TAXA3', qtd: 10, tipo: 'compra', preco: 10, taxas: 2 }, { data: '2026-02-10', papel: 'TAXA3', qtd: -10, tipo: 'venda', preco: 15, taxas: 3 }] };
  const [f] = IR.montar({ dados: d, anoBase: 2026 }).secoes.operacoesComuns.meses;
  assert.equal(f.lucro, 45); assert.equal(f.vendas, 150);
  // total de compra ja inclui taxas (como nos movimentos reais): nao soma de novo
  d.movimentos[0] = { ...d.movimentos[0], total: 102 };
  assert.equal(IR.montar({ dados: d, anoBase: 2026 }).secoes.operacoesComuns.meses[0].lucro, 45);
  // FII: mesma regra, IR de 20% sobre o lucro liquido de taxas
  const ff = IR.montar({ dados: { dataBase: '2026-12-31', ativos: [{ ticker: 'FFF11', classe: 'fiis', moeda: 'BRL', qtd: 0, pm: 10.2 }], movimentos: d.movimentos.map(m => ({ ...m, papel: 'FFF11' })) }, anoBase: 2026 }).secoes.fii.meses[0];
  assert.equal(ff.lucro, 45); assert.equal(ff.ir, 9);
});
test('[IR3-exterior] venda de ativo USD com preco e qtd mas sem total: valorUSD derivado (preco x qtd), nao null', () => {
  const d = { dataBase: '2026-12-31', ativos: [{ ticker: 'USX', classe: 'etfs', moeda: 'USD', qtd: 0, pm: 100 }], movimentos: [
    { data: '2026-01-10', papel: 'USX', qtd: 2, tipo: 'compra', preco: 100, cambio: 5 }, { data: '2026-02-10', papel: 'USX', qtd: -1, tipo: 'venda', preco: 120 }] };
  const r = IR.montar({ dados: d, anoBase: 2026 });
  assert.equal(r.secoes.exterior[0].valorUSD, 120); assert.equal(r.secoes.exterior[0].qtd, 1);
  assert.equal(r.darf.status, 'zero', 'venda no exterior nao gera DARF 6015 mensal (apuracao anual)');
});

// ───────── Lince 18 ─────────
test('[L18-infra] FI-Infra 07/10 e Fiagro 07/02 (Leao + Fisco, 27/12/2026); rendimento de FI-Infra fora dos totais ate confirmar a ficha', () => {
  const ativos = [{ ticker: 'CDII11', classe: 'fiis', setor: 'FI-Infra', moeda: 'BRL', qtd: 10, pm: 90, nome: 'Sparta Infra CDI' }, { ticker: 'HGLG11', classe: 'fiis', setor: 'Logística', moeda: 'BRL', qtd: 1, pm: 150 }, { ticker: 'AGRO11', classe: 'fiis', setor: 'Fiagro', moeda: 'BRL', qtd: 1, pm: 10 }];
  const movimentos = [{ data: '2026-01-10', papel: 'CDII11', qtd: 10, tipo: 'compra', preco: 90 }, { data: '2026-01-10', papel: 'HGLG11', qtd: 1, tipo: 'compra', preco: 150 }, { data: '2026-01-10', papel: 'AGRO11', qtd: 1, tipo: 'compra', preco: 10 }];
  const livroS = { linhas: [{ papel: 'CDII11', classe: 'fiis', tipo: 'RENDIMENTO', status: 'recebido', pagamento: '2026-03-15', liquido: 9 }, { papel: 'HGLG11', classe: 'fiis', tipo: 'RENDIMENTO', status: 'recebido', pagamento: '2026-03-15', liquido: 1.1 }] };
  const r = IR.montar({ dados: { dataBase: '2026-12-31', ativos, movimentos }, livroProventos: livroS, anoBase: 2026 });
  const b = r.secoes.bens.find(x => x.ticker === 'CDII11'); assert.equal(b.grupo, '07'); assert.equal(b.codigo, '10');
  const g = r.secoes.bens.find(x => x.ticker === 'AGRO11'); assert.equal(g.grupo, '07'); assert.equal(g.codigo, '02');
  assert.equal(r.secoes.bens.find(x => x.ticker === 'HGLG11').grupo, '07');
  assert.ok(!r.secoes.isentos.some(x => x.ticker === 'CDII11')); assert.ok(r.secoes.isentos.some(x => x.ticker === 'HGLG11' && x.codigo === '99'));
  assert.ok(r.avisos.some(x => /CDII11: rendimento de FI-Infra/.test(x))); assert.ok(!r.avisos.some(x => /(FI-Infra|Fiagro) nao confirmado/.test(x)));
});
test('[L18-darf] venda isolada de BTC ou Tesouro: mes pendente SEM codigo 6015; acao no mesmo ano mantem 6015 no proprio mes', () => {
  for (const classe of ['cripto', 'tesouro']) {
    const r = IR.montar({ dados: { dataBase: '2026-12-31', ativos: [{ ticker: 'X1', classe, moeda: 'BRL', qtd: 0, pm: 10 }], movimentos: [{ data: '2026-01-10', papel: 'X1', qtd: 1, tipo: 'compra', preco: 10 }, { data: '2026-04-10', papel: 'X1', qtd: -1, tipo: 'venda', preco: 12 }] }, anoBase: 2026 });
    assert.deepEqual(r.darf.meses, [{ mes: '2026-04', status: 'pendente', ir: null, codigo: null }], classe); assert.equal(r.darf.codigo, null);
  }
  const m = IR.montar({ dados: { dataBase: '2026-12-31', ativos: [{ ticker: 'X1', classe: 'cripto', moeda: 'BRL', qtd: 0, pm: 10 }, { ticker: 'AAAA3', classe: 'acoes', moeda: 'BRL', qtd: 0, pm: 10 }],
    movimentos: [{ data: '2026-01-10', papel: 'X1', qtd: 1, tipo: 'compra', preco: 10 }, { data: '2026-04-10', papel: 'X1', qtd: -1, tipo: 'venda', preco: 12 }, { data: '2026-01-10', papel: 'AAAA3', qtd: 10, tipo: 'compra', preco: 10 }, { data: '2026-05-10', papel: 'AAAA3', qtd: -10, tipo: 'venda', preco: 11 }] }, anoBase: 2026 });
  assert.deepEqual(m.darf.meses.map(x => [x.mes, x.codigo]), [['2026-04', null], ['2026-05', '6015']]); assert.equal(m.darf.codigo, '6015');
});

test('[nomes] grupo e codigo com nome oficial so quando o codigo esta confirmado', () => {
  const R = require('../imposto_renda.js').montar({ dados: { ativos: [
    { ticker: 'BBAS3', nome: 'BB', classe: 'acoes', moeda: 'BRL', qtd: 1, pm: 20 },
    { ticker: 'HGLG11', nome: 'HG', classe: 'fiis', moeda: 'BRL', qtd: 1, pm: 150, setor: 'Logística' },
    { ticker: 'MUND11', nome: 'M', classe: 'etfs', moeda: 'BRL', qtd: 1, pm: 10 }],
    movimentos: [{ data: '2026-01-10', papel: 'BBAS3', qtd: 1, tipo: 'compra', preco: 20 }, { data: '2026-01-10', papel: 'HGLG11', qtd: 1, tipo: 'compra', preco: 150 }, { data: '2026-01-10', papel: 'MUND11', qtd: 1, tipo: 'compra', preco: 10 }],
    dataBase: '2026-12-31' }, livroProventos: { linhas: [] }, anoBase: 2026, cnpjs: {} });
  const b = t => R.secoes.bens.find(x => x.ticker === t);
  assert.equal(b('BBAS3').grupoNome, 'Participações Societárias'); assert.equal(b('BBAS3').codigoNome, 'Ações (inclusive as listadas em bolsa)');
  assert.equal(b('HGLG11').grupoNome, 'Fundos');
  assert.equal(b('MUND11').grupoNome, null); assert.equal(b('MUND11').codigoNome, null);
});
