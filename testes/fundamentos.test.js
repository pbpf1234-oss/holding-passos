'use strict';
// Testes do fundamentos.js: leitor de zip/CSV, regras de TTM/trimestre/EBITDA, lucro dos controladores x consolidado, e conferencia
// dos arquivos gerados (KLBN4 contra o release) quando eles existem. Sem rede.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const R = path.join(__dirname, '..');
const F = require(path.join(R, 'fundamentos.js'));

// ── zip minimo para teste ──
function crc32(b) { let c, t = crc32.t; if (!t) { t = crc32.t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } } c = 0xFFFFFFFF; for (const x of b) c = t[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zip(arqs) {
  const loc = [], cen = []; let off = 0;
  for (const [nome, dado, met] of arqs) {
    const nb = Buffer.from(nome, 'latin1'), comp = met === 0 ? dado : zlib.deflateRawSync(dado), h = Buffer.alloc(30); const crc = crc32(dado);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(met, 8); h.writeUInt32LE(crc, 14); h.writeUInt32LE(comp.length, 18); h.writeUInt32LE(dado.length, 22); h.writeUInt16LE(nb.length, 26);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(met, 10); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(dado.length, 24); c.writeUInt16LE(nb.length, 28); c.writeUInt32LE(off, 42);
    loc.push(h, nb, comp); cen.push(c, nb); off += 30 + nb.length + comp.length;
  }
  const cd = Buffer.concat(cen), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(arqs.length, 8); e.writeUInt16LE(arqs.length, 10); e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(off, 16);
  return Buffer.concat([...loc, cd, e]);
}

test('FUN-01 leitor de zip (deflate e sem compressao) e CSV da CVM em ISO-8859-1 filtrando por CNPJ', () => {
  const csv = Buffer.from('CNPJ_CIA;DT_REFER;DS_CONTA;VL_CONTA\r\n89.637.490/0001-45;2025-12-31;Receita de Venda de Bens e/ou Serviços;1000\r\n11.111.111/0001-11;2025-12-31;Outra;5\r\n', 'latin1');
  const z = F.lerZip(zip([['a.csv', csv, 8], ['b.txt', Buffer.from('oi'), 0]]));
  assert.deepStrictEqual(z.nomes, ['a.csv', 'b.txt']);
  assert.strictEqual(z.ler('b.txt').toString(), 'oi');
  const l = F.lerCsv(z.ler('a.csv'), new Set(['89.637.490/0001-45']));
  assert.strictEqual(l.length, 1); assert.strictEqual(l[0].DS_CONTA, 'Receita de Venda de Bens e/ou Serviços'); assert.strictEqual(l[0].VL_CONTA, '1000');
});

// ── empresa sintetica ──
const ARQ = 'x.csv', ZIP = 'z.zip';
function linha(stm, o) { return { zip: ZIP, arq: ARQ, base: 'con', dtRefer: o.dtRefer || o.fim, versao: 1, ultimo: o.ultimo !== false, ini: o.ini || '', fim: o.fim, conta: o.conta, ds: o.ds || '', col: o.col || '', v: o.v }; }
function empresaSintetica({ dreZerada = false } = {}) {
  const e = { dre: [], bpa: [], bpp: [], dfc: [], dmpl: [], cap: [], docs: [] };
  const doc = dt => e.docs.push({ zip: ZIP, dtRefer: dt, versao: 1, dtReceb: '2026-01-01', idDoc: '1', link: '', nome: 'TESTE S.A.', cdCvm: '000001' });
  const per = (ini, fim, k) => {   // k: multiplicador para variar os periodos
    const d = (conta, ds, v) => e.dre.push(linha('dre', { ini, fim, conta, ds, v: v * k }));
    d('3.01', 'Receita', 1000); d('3.02', 'Custo', -600); d('3.03', 'Resultado Bruto', 400); d('3.05', 'EBIT', 200); d('3.06', 'Resultado Financeiro', -50); d('3.07', 'LAIR', 150); d('3.08', 'IR', -30);
    d('3.11', 'Lucro Consolidado', 120);
    d('3.11.01', 'Controladora', dreZerada ? 0 : 100); d('3.11.02', 'Nao controladores', dreZerada ? 0 : 20);
    e.dfc.push(linha('dfc', { ini, fim, conta: '6.01.01.02', ds: 'Depreciação e amortização', v: 50 * k }));
    e.dmpl.push(linha('dmpl', { ini, fim, conta: '5.05.01', col: 'Patrimônio Líquido', v: 100 * k }), linha('dmpl', { ini, fim, conta: '5.05.01', col: 'Participação dos Não Controladores', v: 20 * k }), linha('dmpl', { ini, fim, conta: '5.05.01', col: 'Patrimônio Líquido Consolidado', v: 120 * k }));
  };
  // ano cheio 2025 (k=4), 9m de 2025 (k=3), 9m de 2026 (k=2): trimestre = k de 1 a 4 por construcao (cada trimestre vale "1" + diferenca)
  per('2024-01-01', '2024-12-31', 3); per('2025-01-01', '2025-12-31', 4); per('2025-01-01', '2025-03-31', 1); per('2025-01-01', '2025-06-30', 2); per('2025-01-01', '2025-09-30', 3);
  per('2026-01-01', '2026-03-31', 1); per('2026-01-01', '2026-06-30', 2); per('2026-01-01', '2026-09-30', 2.5);
  for (const dt of ['2024-12-31', '2025-12-31', '2026-09-30']) {
    doc(dt);
    const b = (stm, conta, ds, v) => e[stm].push(linha(stm, { fim: dt, conta, ds, v }));
    b('bpa', '1', 'Ativo Total', 5000); b('bpa', '1.01.01', 'Caixa', 300); b('bpa', '1.01.02', 'Aplicacoes', 100);
    b('bpp', '2.01.04', 'Empréstimos e Financiamentos', 200); b('bpp', '2.02.01', 'Empréstimos e Financiamentos', 800);
    b('bpp', '2.03', 'Patrimônio Líquido Consolidado', 1500); b('bpp', '2.03.09', 'Participação dos Acionistas Não Controladores', 500);
    e.cap.push({ zip: ZIP, arq: ARQ, dtRefer: dt, versao: 1, on: 600, pn: 500, tesOn: 50, tesPn: 50 });
  }
  return e;
}
const cfg = { cnpj: 'x', cdCvm: '000001', tipo: 'industrial' };
const montar = e => F.montarEmpresa('TEST3', cfg, e, { zips: [{ arquivo: ZIP, baixadoEm: 'hoje' }] });

test('FUN-02 lucro dos controladores e consolidado ficam separados; patrimonio dos controladores = consolidado - nao controladores', () => {
  const o = montar(empresaSintetica()), a = o.anos.find(x => x.ano === 2025);
  assert.strictEqual(a.lucroConsolidado.v, 480); assert.strictEqual(a.lucroControladores.v, 400); assert.strictEqual(a.lucroNaoControladores.v, 80);
  assert.strictEqual(a.patrimonioConsolidado.v, 1500); assert.strictEqual(a.patrimonioNaoControladores.v, 500); assert.strictEqual(a.patrimonioControladores.v, 1000);
  assert.ok(Math.abs(a.roe.v - 0.4) < 1e-9);
});

test('FUN-03 DRE zerada nos dados abertos: lucro dos controladores vem da DMPL (e e dito); nunca vira 0 falso', () => {
  const o = montar(empresaSintetica({ dreZerada: true })), a = o.anos.find(x => x.ano === 2025);
  assert.strictEqual(a.lucroControladores.v, 400); assert.match(a.lucroControladores.f, /DMPL/);
  assert.ok(o.avisos.some(x => /DMPL/.test(x)));
});

test('FUN-04 EBITDA = EBIT + D&A; TTM = ano anterior + acumulado atual - acumulado anterior; 4T = ano - 9 meses', () => {
  const o = montar(empresaSintetica()), a = o.anos.find(x => x.ano === 2025);
  assert.strictEqual(a.ebitda.v, a.ebit.v + a.da.v); assert.strictEqual(a.ebit.v, 800);
  const t = o.ttm;   // 2025 (k4) + 9m2026 (k2,5) - 9m2025 (k3) = k 3,5
  assert.strictEqual(t.dtFim, '2026-09-30'); assert.strictEqual(t.receita.v, 1000 * 3.5); assert.strictEqual(t.lucroControladores.v, 100 * 3.5);
  assert.strictEqual(t.ebitda.v, t.ebit.v + t.da.v);
  assert.match(t.receita.f, /2025.*9m2026.*9m2025/s);
  const q4 = o.trimestres.find(x => x.trimestre === '4T25'); assert.strictEqual(q4.receita.v, 1000 * (4 - 3));
  const q2 = o.trimestres.find(x => x.trimestre === '2T25'); assert.strictEqual(q2.receita.v, 1000 * (2 - 1));
});

test('FUN-05 acoes em circulacao = capital - tesouraria; LPA/VPA por acao; escala em milhares corrigida pelo LPA da DRE', () => {
  const e = empresaSintetica(); const o = montar(e), a = o.anos.find(x => x.ano === 2025);
  assert.strictEqual(a.acoes.total, 1000); assert.strictEqual(a.acoes.on, 550); assert.strictEqual(a.acoes.pn, 450);
  assert.ok(Math.abs(a.lpa.v - 0.4) < 1e-9); assert.ok(Math.abs(a.vpa.v - 1) < 1e-9);
  // empresa que entrega as quantidades em MILHARES: o LPA publicado (0,40) revela a escala
  for (const r of e.dre) if (r.fim === '2025-12-31' && r.conta === '3.11.01') r.v = 400;   // 400 de lucro
  e.dre.push(linha('dre', { ini: '2025-01-01', fim: '2025-12-31', conta: '3.99.01.02', ds: 'LPA PN', v: 0.4 }));
  for (const r of e.cap) { r.on /= 1000; r.pn /= 1000; r.tesOn /= 1000; r.tesPn /= 1000; }
  const a2 = montar(e).anos.find(x => x.ano === 2025);
  assert.ok(Math.abs(a2.acoes.total - 1000) < 1e-6, 'acoes ' + a2.acoes.total);
});

test('FUN-06 sem dado = null (nunca estimado); banco nao ganha EBITDA/divida; toda metrica tem fonte', () => {
  const e = empresaSintetica(); e.dfc = [];
  const o = montar(e), a = o.anos.find(x => x.ano === 2025);
  assert.strictEqual(a.da, null); assert.strictEqual(a.ebitda, null); assert.strictEqual(a.margens.ebitda, null);
  const b = F.montarEmpresa('BANK3', { ...cfg, tipo: 'banco' }, empresaSintetica(), { zips: [] }).anos.find(x => x.ano === 2025);
  assert.strictEqual(b.ebit, null); assert.strictEqual(b.ebitda, null); assert.strictEqual(b.dividaBruta, null); assert.strictEqual(b.roic, null);
  for (const k of ['receita', 'lucroConsolidado', 'lucroControladores', 'patrimonioControladores', 'dividaBruta', 'caixa']) assert.ok(typeof o.anos[0][k] === 'object', k);
  for (const x of o.anos) for (const [k, m] of Object.entries(x)) if (m && typeof m === 'object' && 'v' in m && k !== 'acoes') assert.ok(typeof m.f === 'string' && m.f.length > 5, 'sem fonte: ' + k);
});

test('FUN-06b divida liquida/EBITDA (estrito e ajustado), DPA e payout so quando a fonte (DVA) fecha', () => {
  const e = empresaSintetica();
  for (const [c, ds, v] of [['7.08.04', 'Remuneração de Capitais Próprios', 480], ['7.08.04.01', 'Juros sobre o Capital Próprio', 40], ['7.08.04.02', 'Dividendos', 100], ['7.08.04.03', 'Lucros Retidos', 340]])
    e.dva = (e.dva || []).concat(linha('dva', { ini: '2025-01-01', fim: '2025-12-31', conta: c, ds, v }));
  const a = montar(e).anos.find(x => x.ano === 2025);
  assert.strictEqual(a.divLiqEbitda.v, Math.round(a.dividaLiquida.v / a.ebitda.v * 1e6) / 1e6); assert.match(a.divLiqEbitda.f, /divida liquida 600/);
  assert.strictEqual(a.proventosDeclarados.v, 140); assert.ok(Math.abs(a.dpa.v - 0.14) < 1e-9); assert.ok(Math.abs(a.payout.v - 0.35) < 1e-9);
  e.dva[3].v = 5e6;   // DVA que nao fecha
  const b = montar(e).anos.find(x => x.ano === 2025);
  assert.ok(!b.proventosDeclarados, "prov "+JSON.stringify(b.proventosDeclarados && b.proventosDeclarados.v)); assert.ok(!("dpa" in b) && !("payout" in b), "dpa/payout");
  assert.ok(!('divLiqEbitdaAjustado' in a));   // sem exaustao/biologico: nao inventa
  assert.ok(montar(empresaSintetica()).ttm.divLiqEbitda.v > 0);
});

test('FUN-07 todas as acoes das premissas tem CNPJ cadastrado e o ticker e o da custodia (nunca unit)', () => {
  const P = JSON.parse(fs.readFileSync(path.join(R, 'premissas.json'), 'utf8').replace(/^﻿/, ''));
  for (const a of P.acoes) { assert.ok(F.EMPRESAS[a.ticker], 'sem CNPJ: ' + a.ticker); assert.match(F.EMPRESAS[a.ticker].cnpj, /^\d\d\.\d{3}\.\d{3}\/\d{4}-\d\d$/); }
  assert.strictEqual(Object.keys(F.EMPRESAS).length, P.acoes.length);
  assert.ok(!('KLBN11' in F.EMPRESAS));
  assert.strictEqual(F.mesBRT(Date.UTC(2017, 0, 1, 2) / 1000), '2017-01');   // barra do Yahoo no horario de verao (02:00Z)
  assert.strictEqual(F.mesBRT(Date.UTC(2017, 2, 1, 3) / 1000), '2017-03');
});

// ── arquivos gerados (so rodam se existirem) ──
const arqKlbn = path.join(R, 'fundamentos', 'KLBN4.json');
test('FUN-08 KLBN4 gerada: bate com o release (12m ate 3T26) e esclarece os numeros confusos', { skip: !fs.existsSync(arqKlbn) }, () => {
  const o = JSON.parse(fs.readFileSync(arqKlbn, 'utf8')), t = o.ttm, near = (x, y, tol) => assert.ok(Math.abs(x - y) <= tol, `${x} vs ${y}`);
  assert.strictEqual(o.cnpj, '89.637.490/0001-45'); assert.strictEqual(t.dtFim, '2026-09-30');
  near(t.lucroControladores.v, 69.4e6, 0.5e6);                      // release: ~R$ 69,4 mi
  near(t.lucroConsolidado.v, 451e6, 1e6);                           // release: ~R$ 451-477 mi
  near(t.ebitda.v, 5.03e9, 0.02e9);                                 // EBITDA 12m ~5,03 bi
  near(t.patrimonioControladores.v, 9.88e9, 0.02e9);                // "9,9 bi" = dos controladores em set/26
  const a25 = o.anos.find(x => x.ano === 2025); near(a25.patrimonioConsolidado.v, 14.4e9, 0.02e9);   // "14,4 bi" = consolidado em dez/25
  near(o.trimestres.find(x => x.trimestre === '4T25').receita.v, 5.17e9, 0.01e9);                    // "5,17 bi" = 4T25 isolado
  assert.ok(a25.ebitda.v > 6e9 && a25.ebitda.v < 7e9);              // EBIT + D&A estrito (o "ajustado" do release e outra conta)
  assert.ok(t.lucroControladores.v < t.lucroConsolidado.v);
  assert.ok(o.esclarecimentos.length >= 3);
  assert.match(t.lucroControladores.f, /DMPL/);
});
test('FUN-09 arquivos gerados: identidades contabeis e fonte em cada numero', () => {
  const dir = path.join(R, 'fundamentos'); if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter(x => /^[A-Z0-9]+\.json$/.test(x))) {
    const o = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); if (o.tipo === 'FII') continue;   // FIIs: FII-03
    for (const p of [...o.anos, o.ttm, ...o.trimestres].filter(Boolean)) {
      if (p.ebitda && p.ebit && p.da) assert.strictEqual(p.ebitda.v, p.ebit.v + p.da.v, f);
      for (const [k, m] of Object.entries(p)) if (m && typeof m === 'object' && 'v' in m && k !== 'acoes') assert.ok(typeof m.f === 'string' && m.f.length > 5, `${f} ${p.ano || p.trimestre || 'ttm'} ${k}`);
      if (p.patrimonioConsolidado && p.patrimonioNaoControladores && p.patrimonioControladores) assert.strictEqual(p.patrimonioControladores.v, p.patrimonioConsolidado.v - p.patrimonioNaoControladores.v, f);
    }
  }
});
const arqCot = path.join(R, 'cotacoes_longas.json');
test('FUN-10 cotacoes_longas.json: 15 acoes, IBOV, CDI e IPCA mensais; 10 anos sem buracos', { skip: !fs.existsSync(arqCot) }, () => {
  const c = JSON.parse(fs.readFileSync(arqCot, 'utf8')), P = JSON.parse(fs.readFileSync(path.join(R, 'premissas.json'), 'utf8').replace(/^﻿/, ''));
  for (const a of P.acoes) { const s = c.acoes[a.ticker]; assert.ok(s, 'sem ' + a.ticker); const ms = Object.keys(s).sort(); assert.ok(ms.length >= 100, a.ticker + ' ' + ms.length); for (const m of ms) { assert.ok(s[m].c > 0 && s[m].a > 0, a.ticker + m); } }
  const ms = Object.keys(c.acoes.KLBN4).sort(), cont = []; for (let [y, m] = ms[0].split('-').map(Number); `${y}-${String(m).padStart(2, '0')}` <= ms[ms.length - 1]; m === 12 ? (y++, m = 1) : m++) cont.push(`${y}-${String(m).padStart(2, '0')}`);
  assert.deepStrictEqual(ms, cont);
  assert.ok(Object.keys(c.ibov).length >= 100 && Object.keys(c.cdi).length >= 100 && Object.keys(c.ipca).length >= 100);
  assert.ok(c.cdi['2020-06'] > 0 && c.cdi['2020-06'] < 1);   // CDI de jun/2020: ~0,21% a.m.
});

// ───────────────────────── FIIs (fundamentos_fii.js) ─────────────────────────
const FII = require('../fundamentos_fii.js');
const C0 = '11.839.593/0001-09';
const L = (extra) => Object.assign({ CNPJ_Fundo_Classe: C0, Versao: '1', __zip: 'inf_x_2026.zip', __arq: 'inf_x.csv' }, extra);
function fiiSintetico() {
  return {
    mensal: {
      geral: [L({ Data_Referencia: '2026-01-01', Versao: '2', Data_Entrega: '2026-02-10', Segmento_Atuacao: 'Logistica', Nome_Administrador: 'ADM' })],
      complemento: [L({ Data_Referencia: '2026-01-01', Valor_Patrimonial_Cotas: '100', Patrimonio_Liquido: '1000', Cotas_Emitidas: '10', Total_Numero_Cotistas: '55', Percentual_Dividend_Yield_Mes: '0.008' }),
        L({ Data_Referencia: '2026-01-01', Versao: '2', Valor_Patrimonial_Cotas: '101', Patrimonio_Liquido: '1010', Cotas_Emitidas: '10', Total_Numero_Cotistas: '56', Percentual_Dividend_Yield_Mes: '0.009' })],
      ativo_passivo: []
    },
    tri: {
      geral: [L({ Data_Referencia: '2026-03-31', Data_Entrega: '2026-05-10', Quantidade_Cotas_Emitidas: '10' })],
      resultado_contabil_financeiro: [L({ Data_Referencia: '2026-03-31', Rendimentos_Declarados: '25', Resultado_Liquido_Total_Financeiro: '30' })],
      imovel: [L({ Data_Referencia: '2026-03-31', Nome_Imovel: 'A', Endereco: 'Rua A', Area: '100', Percentual_Vacancia: '0.1', Percentual_Receitas_FII: '0.6', Classe: 'Imoveis para renda acabados' }),
        L({ Data_Referencia: '2026-03-31', Nome_Imovel: 'B', Endereco: 'Rua B', Area: '300', Percentual_Vacancia: '0', Percentual_Receitas_FII: '0.4' })],
      imovel_renda_acabado_inquilino: [L({ Data_Referencia: '2026-03-31', Nome_Imovel: 'A', Setor_Atuacao: 'Varejo', Percentual_Receita_Imovel: '1', Percentual_Receitas_FII: '0.6' })],
      imovel_renda_acabado_contrato: [], complemento: []
    }
  };
}
test('FII-01 usa a ultima versao do informe, cada numero com fonte, vacancia ponderada por area e ocupacao = 1 - vacancia', () => {
  const o = FII.montarFii('BTLG11', FII.FIIS.BTLG11, fiiSintetico());
  assert.strictEqual(o.meses.length, 1); const m = o.meses[0];
  assert.strictEqual(m.mes, '2026-01'); assert.strictEqual(m.vpCota.v, 101); assert.strictEqual(m.cotistas.v, 56); assert.strictEqual(m.dyMes.v, 0.009);
  assert.match(m.vpCota.f, /versao 2/); assert.match(m.vpCota.f, /entregue em 2026-02-10/);
  const t = o.trimestres[0]; assert.ok(Math.abs(t.vacanciaFisicaPonderada.v - 0.025) < 1e-9);   // (100x0,1 + 300x0)/400
  assert.strictEqual(t.rendimentoCotaTrimestre.v, 2.5); assert.match(t.rendimentoCotaTrimestre.f, /calculado/);
  assert.strictEqual(o.imoveis.length, 2); assert.strictEqual(o.imoveis[0].nome, 'A');   // ordenado por peso na receita
  assert.ok(Math.abs(o.imoveis[0].ocupacao.v - 0.9) < 1e-9); assert.match(o.imoveis[0].endereco.f, /Data_Referencia 2026-03-31/);
  assert.strictEqual(o.imoveis[0].inquilinos[0].setor, 'Varejo');
  assert.ok(!('rendimentoCota' in m), 'rendimento mensal em R$ nao existe nos dados abertos: nao se inventa');
  assert.ok(o.naoConfirmado.some(x => /rendimentoCota/.test(x)));
});
test('FII-02 sem area ou sem vacancia: nao calcula a vacancia ponderada (nunca estima); FI-Infra sem informe vai para naoConfirmado', () => {
  const d = fiiSintetico(); d.tri.imovel[1].Area = '';
  const o = FII.montarFii('BTLG11', FII.FIIS.BTLG11, d);
  assert.ok(!o.trimestres[0].vacanciaFisicaPonderada); assert.ok(o.avisos.some(a => /vacancia ponderada nao calculada/.test(a)));
  const j = FII.montarFii('JURO11', FII.FIIS.JURO11, fiiSintetico());
  assert.strictEqual(j.meses.length, 0); assert.ok(j.naoConfirmado.length >= 1);
});
test('FII-03 os 20 FIIs da carteira ideal estao cadastrados (CNPJ ou motivo) e os arquivos gerados tem fonte em cada numero', () => {
  const dados = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'carteira_dados.json'), 'utf8').replace(/^﻿/, ''));
  const tick = dados.ativos.filter(a => a.classe === 'fiis').map(a => a.ticker);
  for (const t of tick) assert.ok(FII.FIIS[t], t + ' sem cadastro em fundamentos_fii.js');
  let n = 0;
  for (const t of tick) {
    const arq = path.join(__dirname, '..', 'fundamentos', t + '.json'); if (!fs.existsSync(arq)) continue;
    const o = JSON.parse(fs.readFileSync(arq, 'utf8')); n++;
    assert.strictEqual(o.ticker, t);
    if (!FII.FIIS[t].cnpj) { assert.strictEqual(o.meses.length, 0); assert.ok(o.naoConfirmado.length); continue; }
    assert.ok(o.meses.length > 12, t + ' poucos meses');
    const meses = o.meses.map(m => m.mes); assert.deepStrictEqual(meses, [...new Set(meses)].sort(), t + ' meses repetidos ou fora de ordem');
    for (const m of o.meses) for (const [k, x] of Object.entries(m)) if (k !== 'mes') { assert.ok(x && x.f && x.v != null, `${t} ${m.mes} ${k} sem fonte`); assert.match(x.f, /inf_mensal_fii_/); }
    for (const tr of o.trimestres) for (const [k, x] of Object.entries(tr)) if (k !== 'dtRef') assert.ok(x && x.f, `${t} ${tr.dtRef} ${k} sem fonte`);
    for (const im of o.imoveis) { assert.ok(im.endereco.f); if (im.vacancia) assert.ok(Math.abs(im.ocupacao.v + im.vacancia.v - 1) < 1e-6); }
    const ult = o.trimestres.filter(x => x.vacanciaFisicaPonderada).pop(); if (ult) assert.ok(ult.vacanciaFisicaPonderada.v >= 0 && ult.vacanciaFisicaPonderada.v <= 1);
  }
  assert.ok(n === 0 || n >= 17, 'arquivos de FII incompletos: ' + n);
});
test('FII-04 BTLG11 gerado bate com o informe da CVM (VP da cota, cotas, cotistas, area dos imoveis)', () => {
  const arq = path.join(__dirname, '..', 'fundamentos', 'BTLG11.json'); if (!fs.existsSync(arq)) return;
  const o = JSON.parse(fs.readFileSync(arq, 'utf8')), m = o.meses.find(x => x.mes === '2026-10');
  assert.ok(Math.abs(m.vpCota.v - 106.142381) < 1e-6); assert.strictEqual(m.cotasEmitidas.v, 70951195); assert.strictEqual(m.cotistas.v, 547067);
  assert.strictEqual(o.imoveis.length, 33); assert.ok(Math.abs(o.imoveis.reduce((s, i) => s + i.areaM2.v, 0) - 1575284.35) < 0.01);
  assert.strictEqual(o.cnpj, '11.839.593/0001-09');
});
test('FII-05 cotacoes_longas.json: bloco fiis{} no formato das acoes; IFIX sem serie confiavel fica registrado em falhas', () => {
  const c = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'cotacoes_longas.json'), 'utf8'));
  if (!c.fiis) return;
  assert.ok(Object.keys(c.fiis).length >= 17); const b = c.fiis.BTLG11; const ks = Object.keys(b);
  assert.ok(ks.length >= 100); for (const k of ks) { assert.match(k, /^\d{4}-\d{2}$/); assert.ok(b[k].c > 0 && b[k].a > 0); }
  assert.ok(c.ifix || c.falhas.some(f => /^IFIX/.test(f)));
  assert.ok(c.acoes.KLBN4 && c.ibov && c.cdi && c.ipca, 'o bloco de acoes nao pode ser perdido');
});
