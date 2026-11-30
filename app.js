'use strict';
(() => {
const KEY = 'hpp_state_v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 2) => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const brl = v => 'R$ ' + nf(v);
const pc = v => nf(v, 1) + '%';
const fin = (v, d = 4) => (v == null || !Number.isFinite(v)) ? '' : Number(v).toLocaleString('pt-BR', { maximumFractionDigits: d, useGrouping: false });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const iso = d => { if (!d) return null; const m = String(d).match(/^\d{4}-\d{2}-\d{2}/); if (m) return m[0]; const x = new Date(d); return isNaN(x) ? null : x.toISOString().slice(0, 10); };
const addMonths = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 10); };
const dBR = s => s && s !== '—' ? s.split('-').reverse().join('/') : '—';
const daysTo = s => Math.round((new Date(s + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5);
const pvEf = a => isFII(a) && a.vp > 0 && a.preco > 0 ? a.preco / a.vp : (a.pvp ?? a.pvpAuto ?? null); // FII: P/VP real = cotação ÷ VP oficial
const isAcao = a => a.classe === 'acoes', isFII = a => a.classe === 'fiis';
// Bazin/Barsi: SÓ ações. Perenes 6–7% a.a. (padrão 6), cíclicas 8%+ (padrão 8). FIIs nunca usam Bazin.
const perfilOf = a => a.perfil || (a.setor === 'Commodity' ? 'ciclica' : 'perene');
const yAlvo = a => perfilOf(a) === 'ciclica' ? S.settings.bazinCic : S.settings.bazinPer;
const bazinOf = a => isAcao(a) && a.d12 > 0 ? a.d12 / (yAlvo(a) / 100) : null;
const tetoEf = a => a.teto ?? bazinOf(a);
const grahamMg = a => isAcao(a) && a.graham > 0 && a.preco > 0 ? (a.graham - a.preco) / a.graham * 100 : null;
// FIIs: recorrência + duplo P/VP
const rendPago = a => a.rendPago ?? (a.divs && a.divs[0] ? a.divs[0].v : null);
const yRec = a => a.rec > 0 && a.preco > 0 ? a.rec * 12 / a.preco * 100 : null;
const pFFO = a => a.rec > 0 && a.preco > 0 ? a.preco / (a.rec * 12) : null;
const cobertura = a => a.rec > 0 && rendPago(a) > 0 ? a.rec / rendPago(a) : null;
const highGrade = a => a.nota != null && a.nota / (a.notaMax || 13) >= 11 / 13;
const tipoFII = a => a.tipoF || (a.setor === 'Papel' ? 'Papel' : 'Tijolo');
function num(s) {
  if (typeof s === 'number') return Number.isFinite(s) ? s : null;
  s = String(s ?? '').replace(/[R$US\s%]/g, '');
  if (!s) return null;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}
const ST = ['Saudável', 'Quarentena', 'Perda de Fundamento — Avaliar Venda'];
const stCls = s => s === ST[1] ? 'st-q' : s === ST[2] ? 'st-p' : '';
const COR = { acoes: '#60A5FA', fiis: '#A78BFA', tesouro: '#2DD4BF', etfs: '#F472B6', cripto: '#FB923C' };

// ───────────────────────── ESTADO INICIAL ─────────────────────────
const SPH = 55.27, VOOv = 25.55; // valores em US$ informados
const FX0 = 449.33 / (SPH + VOOv); // câmbio implícito que reproduz R$ 449,33 nos ETFs
function mk(ticker, classe, setor, qtd, valor, nota, notaMax = 10, ex = {}) {
  return { id: ticker, ticker, classe, setor, qtd, preco: qtd ? valor / qtd : null, nota, notaMax, teto: null, pvp: null, status: ST[0], moeda: 'BRL', pm: null, prev: null, pvpAuto: null, bazin: null, graham: null, justo: null, dy: null, divs: [], ...ex };
}
function seed() {
  const acoes = [['ITSA4', 'Financeiro', 10, 6, 84.54], ['ABEV3', 'Consumo', 9, 5, 81.30], ['PSSA3', 'Financeiro', 8.9, 1, 43.65], ['WEGE3', 'Industrial', 8.7, 6, 299.22],
    ['BBDC3', 'Financeiro', 8.6, 5, 72.55], ['FLRY3', 'Saúde', 8.3, 2, 48.60], ['EGIE3', 'Energia', 7.7, 2, 52.90], ['CMIG4', 'Energia', 6.5, 30, 339.60],
    ['PETR4', 'Commodity', 6.3, 1, 42.14], ['VALE3', 'Commodity', 6.0, 1, 57.19], ['KLBN4', 'Commodity', 6.0, 130, 436.80], ['ALUP4', 'Energia', 5.3, 2, 22.26],
    ['BBSE3', 'Financeiro', 5.3, 1, 37.34], ['BBAS3', 'Financeiro', 5.0, 11, 185.90], ['SAPR4', 'Saneamento', 4.7, 5, 34.15]];
  const fiis = [['RBVA11', 'Renda Urbana', null, 20, 163.00], ['KNRI11', 'Híbrido', null, 1, 151.72], ['HGLG11', 'Logística', 13, 1, 146.30], ['JSRE11', 'Lajes', 11, 2, 119.10],
    ['HGRE11', 'Lajes', 13, 1, 116.71], ['LVBI11', 'Logística', 13, 1, 104.00], ['PMLL11', 'Shopping', 12, 1, 100.67], ['BTLG11', 'Logística', 13, 1, 97.80],
    ['HSLG11', 'Logística', 11, 1, 78.26], ['HGBS11', 'Shopping', 12, 4, 71.24], ['ALZR11', 'Renda Urbana', null, 4, 39.56]];
  const at = [
    ...acoes.map(a => mk(a[0], 'acoes', a[1], a[3], a[4], a[2], 10)),
    ...fiis.map(a => mk(a[0], 'fiis', a[1], a[3], a[4], a[2], 13)),
    mk('XPML11', 'fiis', 'Shopping', 0, 0, 13, 13, { alvo: true }), mk('HGRU11', 'fiis', 'Renda Urbana', 0, 0, 13, 13, { alvo: true }),
    mk('Tesouro IPCA+ 2032', 'tesouro', '—', 0.23, 730.45, null, 10, { id: 'TD-IPCA2032' }),
    mk('SPHQ', 'etfs', '—', 0.67, SPH, null, 10, { moeda: 'USD' }), mk('VOO', 'etfs', '—', 0.04, VOOv, null, 10, { moeda: 'USD' }),
    mk('BTC', 'cripto', '—', 1, 72.20, null, 10, { nota1: true })
  ];
  return {
    v: 1, fx: FX0,
    classes: [
      { id: 'acoes', nome: 'Ações BR', meta: 35, min: 30, max: 40 }, { id: 'fiis', nome: 'FIIs', meta: 22, min: 18, max: 26 },
      { id: 'tesouro', nome: 'Tesouro Direto', meta: 15, min: 12, max: 18 }, { id: 'etfs', nome: 'ETFs Internacionais', meta: 25, min: 20, max: 30 },
      { id: 'cripto', nome: 'Criptomoedas', meta: 3, min: 2, max: 4 }],
    ativos: at, pareceres: [], custom: [], notified: {}, proventos: [], eventos: [],
    lembretes: [{ id: 'l1', texto: 'Conferir notas BTG', dia: 5, ult: null }],
    settings: { capSetor: 15, minNota: 7, aporte: 1000, url: '', key: '', token: '', bazinPer: 6, bazinCic: 8 }
  };
}
let S;
function load() {
  try { const r = localStorage.getItem(KEY); if (r) { const j = JSON.parse(r); if (j && j.classes && j.ativos) return j; } } catch (e) {}
  return seed();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400); }

// ───────────────────────── CÁLCULOS ─────────────────────────
const vAt = a => (a.qtd || 0) * (a.preco || 0) * (a.moeda === 'USD' ? S.fx : 1);
const pBRL = a => (a.preco || 0) * (a.moeda === 'USD' ? S.fx : 1);
const nNorm = a => a.nota == null ? null : a.nota / (a.notaMax || 10) * 10;
function resumo() {
  const classes = S.classes.map(c => ({ c, val: 0, pct: 0, st: '' }));
  const byId = Object.fromEntries(classes.map(x => [x.c.id, x]));
  const setores = {}; let total = 0;
  for (const a of S.ativos) {
    const v = vAt(a); total += v;
    if (byId[a.classe]) byId[a.classe].val += v;
    if (a.setor && a.setor !== '—') setores[a.setor] = (setores[a.setor] || 0) + v;
  }
  for (const x of classes) { x.pct = total ? x.val / total * 100 : 0; x.st = x.pct < x.c.min ? 'abaixo' : x.pct > x.c.max ? 'acima' : 'dentro'; }
  return { total, classes, setores, byId };
}
const stColor = st => st === 'dentro' ? 'ok' : st === 'abaixo' ? 'warn' : 'bad';
const stTxt = st => st === 'dentro' ? 'dentro da banda' : st === 'abaixo' ? 'abaixo da banda' : 'acima da banda';

function fill(list, w, lim, rem) {
  let act = list.filter(x => w(x) > 0 && lim(x) - x.got > 0.005), g = 0;
  while (rem > 0.005 && act.length && g++ < 60) {
    const sw = act.reduce((s, x) => s + w(x), 0); let sp = 0;
    for (const x of act) { const s = Math.min(rem * w(x) / sw, lim(x) - x.got); x.got += s; sp += s; }
    rem -= sp; act = act.filter(x => lim(x) - x.got > 0.005);
  }
  return rem;
}
function magicRanks() { // Greenblatt: ROIC alto + EV/EBIT baixo (entre ações com os dois dados)
  const l = S.ativos.filter(a => isAcao(a) && a.roic > 0 && a.evebit > 0); if (l.length < 3) return {};
  const rE = [...l].sort((x, y) => x.evebit - y.evebit).map(a => a.id), rR = [...l].sort((x, y) => y.roic - x.roic).map(a => a.id);
  const comb = l.map(a => ({ id: a.id, v: rE.indexOf(a.id) + rR.indexOf(a.id) })).sort((x, y) => x.v - y.v), out = {};
  comb.forEach((c, k) => out[c.id] = { pos: k + 1, n: l.length, bonus: (1 - k / (l.length - 1)) * 10 }); return out;
}
function scoreAcao(a, mr) {
  let v = nNorm(a) * 10; const gm = grahamMg(a), pv = pvEf(a), t = tetoEf(a);
  if (gm != null) v += clamp(gm / 2, -15, 15);                       // Graham: margem de segurança
  if (pv != null) v += clamp((1.5 - pv) * 10, -15, 10);              // Graham: P/VP
  if (t) v += clamp((t - a.preco) / t * 20, 0, 10);                  // Bazin/Barsi: folga sob o teto
  v += { Forte: 8, 'Médio': 3, Fraco: -8 }[a.fisher] || 0;           // Fisher: moat/gestão
  v += mr[a.id] ? mr[a.id].bonus : 0;                                // Greenblatt
  return v;
}
function scoreFII(a) {
  let v = nNorm(a) * 10; const pv = pvEf(a), y = yRec(a), c = cobertura(a);
  if (pv != null) v += clamp((1.05 - pv) * 40, -20, 15);             // P/VP real
  if (y != null) v += clamp((y - 8) * 2, -10, 10); else v -= 5;      // yield recorrente
  if (c != null) v += c >= 1 ? 10 : -20;                             // dividendo coberto pelo recorrente
  if (highGrade(a)) v += 10;                                         // High Grade (≥ 11/13)
  return v;
}
function escolas(a) {
  const o = [];
  if (isAcao(a)) { const g = grahamMg(a); if (g != null) o.push('Graham ' + nf(g, 0) + '%'); const t = tetoEf(a); if (t) o.push('teto ' + (a.teto == null ? 'Bazin ' : '') + nf(t)); if (a.fisher) o.push('moat ' + a.fisher); if (a.roic && a.evebit) o.push('ROIC ' + nf(a.roic, 0) + '%/EV-EBIT ' + nf(a.evebit, 1)); }
  else if (isFII(a)) { const y = yRec(a), c = cobertura(a); o.push((highGrade(a) ? 'High Grade ' : '') + tipoFII(a)); if (a.vp > 0) o.push('P/VP real ' + nf(pvEf(a))); if (y != null) o.push('yield rec. ' + nf(y, 1) + '%'); if (pFFO(a)) o.push('P/FFO ' + nf(pFFO(a), 1)); if (c != null) o.push('cobertura ' + nf(c * 100, 0) + '%'); }
  return o.join(' · ');
}
function plan(A) {
  const R = resumo(), T = R.total, Tn = T + A;
  const cl = R.classes.map(x => ({ ...x, need: Math.max(0, x.c.meta / 100 * Tn - x.val), cap: Math.max(0, x.c.max / 100 * Tn - x.val), got: 0 }));
  let rem = A; const mr = magicRanks();
  const wn = x => x.need, ln = x => Math.min(x.need, x.cap);
  rem = fill(cl.filter(x => x.pct < x.c.min), wn, ln, rem);
  rem = fill(cl.filter(x => x.pct >= x.c.min && x.pct <= x.c.max), wn, ln, rem);
  rem = fill(cl, x => x.c.meta, x => x.cap, rem); // só o que ainda mantém a classe ≤ banda máx. pós-aporte
  const compras = [], rank = {}, notas = [], secAdd = {};
  const capS = S.settings.capSetor / 100 * Tn;
  for (const x of cl) {
    x.compras = [];
    const ats = S.ativos.filter(a => a.classe === x.c.id);
    const lot = x.c.id === 'acoes' || x.c.id === 'fiis';
    if (lot) {
      const rk = ats.map(a => {
        const r = { a, score: 0, reasons: [] }, nn = nNorm(a);
        if (a.status !== ST[0]) r.reasons.push(a.status === ST[1] ? 'em quarentena' : 'perda de fundamento');
        if (nn == null) r.reasons.push('sem nota do Cerrado');
        else if (nn < S.settings.minNota) r.reasons.push('nota ' + nf(nn, 1) + ' < mínimo ' + nf(S.settings.minNota, 1));
        if (!(a.preco > 0)) r.reasons.push('sem preço atual');
        else if (isAcao(a)) {
          if (!tetoEf(a)) r.reasons.push('sem Preço-Teto (Bazin precisa de dividendos 12m — atualize cotações ou informe o teto)');
          else if (a.preco > tetoEf(a)) r.reasons.push('acima do Preço-Teto' + (a.teto == null ? ' Bazin ' + nf(yAlvo(a), 0) + '%' : '') + ' (' + nf(tetoEf(a)) + ')');
        } else if (isFII(a)) {
          if (a.teto && a.preco > a.teto) r.reasons.push('acima do preço-teto (' + nf(a.teto) + ')');
          const c = cobertura(a); if (c != null && c < 1) r.reasons.push('dividendo não coberto pelo recorrente (' + nf(c * 100, 0) + '%)');
        }
        r.ok = !r.reasons.length; if (r.ok) r.score = isAcao(a) ? scoreAcao(a, mr) : scoreFII(a);
        return r;
      }).sort((p, q) => (q.ok - p.ok) || (q.score - p.score));
      rank[x.c.id] = rk;
    }
    if (x.got < 0.005) continue;
    if (lot) {
      const rk = rank[x.c.id];
      const el = rk.filter(r => r.ok); let budget = x.got; const bv = {};
      for (let i = 0; i < 300; i++) {
        let best = null;
        for (const r of el) {
          const pr = r.a.preco;
          if (pr > budget + 1e-9) continue;
          if (r.a.setor && r.a.setor !== '—' && (R.setores[r.a.setor] || 0) + (secAdd[r.a.setor] || 0) + pr > capS + 1e-9) { r.capped = true; continue; }
          const eff = r.score - 40 * ((bv[r.a.id] || 0) / x.got);
          if (!best || eff > best.eff) best = { r, eff };
        }
        if (!best) break;
        const a = best.r.a; budget -= a.preco; bv[a.id] = (bv[a.id] || 0) + a.preco;
        secAdd[a.setor] = (secAdd[a.setor] || 0) + a.preco;
        let c = x.compras.find(k => k.a.id === a.id); if (!c) x.compras.push(c = { a, un: 0, valor: 0 });
        c.un++; c.valor += a.preco;
      }
      x.sobra = budget;
      el.filter(r => r.capped).forEach(r => notas.push(`${r.a.ticker}: aporte bloqueado pelo teto de ${S.settings.capSetor}% do setor ${r.a.setor}.`));
      if (!el.length) notas.push(`${x.c.nome}: nenhum ativo elegível — o valor ficou como sobra. Preencha notas/preços na aba 3.`);
    } else {
      const its = ats.filter(a => a.preco > 0).map(a => ({ a, got: 0, need: 0 }));
      if (its.length) {
        const cv = its.reduce((s, i) => s + vAt(i.a), 0);
        its.forEach(i => i.need = Math.max(0, (cv + x.got) / its.length - vAt(i.a)));
        const r = fill(its, i => i.need, i => i.need, x.got);
        its.forEach(i => i.got += r / its.length);
        for (const i of its) if (i.got > 0.005) x.compras.push({ a: i.a, valor: i.got, un: i.got / pBRL(i.a), frac: true });
        if (x.c.id === 'tesouro' && x.got < 30) notas.push('Tesouro Direto: aporte abaixo do mínimo de R$ 30,00 da plataforma — acumule para o próximo mês.');
      }
      x.sobra = 0;
    }
    x.compras.forEach(c => compras.push({ ...c, classe: x.c.nome }));
  }
  const sobra = rem + cl.reduce((s, x) => s + (x.sobra || 0), 0);
  const gasto = A - sobra;
  const pos = cl.map(x => ({ ...x, apl: x.got - (x.sobra || 0), posPct: Tn ? (x.val + x.got - (x.sobra || 0)) / (T + A) * 100 : 0 }));
  return { A, T, Tn, cl: pos, compras, rank, notas, sobra, gasto };
}

// ───────────────────────── ALERTAS ─────────────────────────
function gerarAlertas() {
  const R = resumo(), out = [];
  for (const x of R.classes) {
    if (x.st === 'abaixo') out.push({ id: 'b-' + x.c.id, n: 'warn', t: `${x.c.nome} em ${pc(x.pct)} — abaixo da banda de ${x.c.min}%`, d: `Prioridade de aporte (meta ${x.c.meta}%).` });
    if (x.st === 'acima') out.push({ id: 'a-' + x.c.id, n: 'danger', t: `${x.c.nome} em ${pc(x.pct)} — acima da banda de ${x.c.max}%`, d: 'Segurar aporte nesta classe.' });
  }
  const cap = S.settings.capSetor;
  for (const [s, v] of Object.entries(R.setores)) {
    const p = v / R.total * 100;
    if (p > cap) out.push({ id: 's-' + s, n: 'danger', t: `Setor ${s} em ${pc(p)} — ultrapassa o teto de ${cap}%`, d: 'Não aportar mais neste setor.' });
    else if (p > cap * 0.85) out.push({ id: 's-' + s, n: 'info', t: `Setor ${s} em ${pc(p)} — perto do teto de ${cap}%`, d: '' });
  }
  for (const a of S.ativos) {
    if (a.status === ST[2]) out.push({ id: 'f-' + a.id, n: 'danger', t: `${a.ticker}: Perda de Fundamento — Avaliar Venda`, d: 'Peça parecer Bull vs Bear ao Comitê.' });
    else if (a.status === ST[1]) out.push({ id: 'q-' + a.id, n: 'warn', t: `${a.ticker} em Quarentena`, d: 'Sem novos aportes até revisão.' });
    if (tetoEf(a) && a.preco > tetoEf(a)) out.push({ id: 't-' + a.id, n: 'warn', t: `${a.ticker} acima do preço-teto`, d: `Preço ${nf(a.preco)} > teto ${nf(tetoEf(a))}. Não comprar.` });
    if (isFII(a) && a.qtd > 0 && cobertura(a) != null && cobertura(a) < 1) out.push({ id: 'c-' + a.id, n: 'warn', t: `${a.ticker}: dividendo não coberto pelo recorrente (${nf(cobertura(a) * 100, 0)}%)`, d: 'Parte do rendimento é não recorrente (ganho de capital/giro de CRI).' });
    if (a.nota == null && (a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis'))) out.push({ id: 'n-' + a.id, n: 'info', t: `${a.ticker}: sem Nota do Cerrado`, d: 'Preencha na aba 3 para entrar no ranking.' });
  }
  const PV = provCalc();
  for (const i of PV.items) { const dd = daysTo(i.pag); if (dd >= 0 && dd <= 3) out.push({ id: 'p-' + i.ticker + i.pag, n: 'ok', notif: dd === 0, t: `${i.ticker}: ${i.tipo.toLowerCase()} ${dd === 0 ? 'cai hoje' : 'em ' + dd + ' dia(s)'} — ${brl(i.total)}`, d: i.st }); }
  if (PV.conf.length) out.push({ id: 'p-conf', n: 'info', t: `${PV.conf.length} provento(s) a confirmar`, d: 'Aba 2 → confirme o que caiu no BTG.' });
  for (const ev of S.eventos) { const dd = daysTo(ev.data); if (dd >= 0 && dd <= 7) out.push({ id: 'e-' + ev.id, n: dd <= 2 ? 'warn' : 'info', notif: dd <= 2, t: `${ev.ticker}: ${ev.titulo || 'Balanço'} ${dd === 0 ? 'hoje' : 'em ' + dd + ' dia(s)'}`, d: 'Aba 5 → Abrir Webcast.' }); }
  const d = new Date().getDate();
  for (const l of S.lembretes) out.push({ id: 'l-' + l.id, n: d === l.dia ? 'warn' : 'info', notif: d === l.dia, t: `Lembrete: ${l.texto}`, d: d === l.dia ? 'É hoje!' : `Todo dia ${l.dia} do mês.` });
  const rk = { danger: 0, warn: 1, info: 2, ok: 3 };
  return out.sort((a, b) => rk[a.n] - rk[b.n]);
}

// ───────────────────────── UI BASE ─────────────────────────
const TABS = [
  ['Carteira', 'M4 20V10M10 20V4M16 20v-8M22 20H2'],
  ['Proventos', 'M12 3v18M16 7.5c0-1.7-1.8-2.5-4-2.5s-4 1-4 2.8 1.8 2.4 4 3 4 1.3 4 3.2-1.8 2.9-4 2.9-4-.9-4-2.5'],
  ['Aporte', 'M12 5v14M5 12h14'],
  ['Cerrado', 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6'],
  ['Alertas', 'M6 9a6 6 0 0 1 12 0c0 6 3 7 3 7H3s3-1 3-7M10 20a2 2 0 0 0 4 0']];
let tab = 0;
function buildNav() {
  $('#nav').innerHTML = TABS.map((t, i) => `<button data-i="${i}" class="${i === tab ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="${t[1]}"/></svg>${i + 1}. ${t[0]}<span class="bd" hidden></span></button>`).join('');
  $$('#nav button').forEach(b => b.onclick = () => go(+b.dataset.i));
}
function go(i) {
  tab = i; try { localStorage.setItem('hpp_tab', i); } catch (e) {}
  $$('.tab').forEach((s, k) => s.hidden = k !== i); $$('#nav button').forEach((b, k) => b.classList.toggle('on', k === i));
  window.scrollTo(0, 0); renderTab(i);
}
function renderTab(i) { [r1, rProv, r2, r3, r4][i](); }
function refreshHeader() {
  const R = resumo(); $('#hTotal').textContent = brl(R.total);
  const n = gerarAlertas().filter(a => a.n === 'danger' || a.n === 'warn').length + S.custom.length;
  const bd = $$('#nav .bd')[4]; if (bd) { bd.hidden = !n; bd.textContent = n; }
}
function sheet(title, body, onSave) {
  const el = $('#sheet');
  el.innerHTML = `<div class="sheet-bg" data-x></div><div class="sheet-box"><div class="sheet-h"><b>${esc(title)}</b><button class="x" data-x>✕</button></div><div class="sheet-b">${body}</div><div class="sheet-f"><button class="btn ghost" data-x>Cancelar</button><button class="btn" data-save>Salvar</button></div></div>`;
  el.hidden = false;
  const close = () => { el.hidden = true; el.innerHTML = ''; };
  $$('[data-x]', el).forEach(b => b.onclick = close);
  $('[data-save]', el).onclick = () => { if (onSave(el) !== false) close(); };
  return el;
}
const changed = () => { save(); renderTab(tab); refreshHeader(); pushAlertsToSW(); };

// ───────────────────────── ABA 1 ─────────────────────────
function donut(R) {
  let off = 0, seg = '';
  for (const x of R.classes) {
    const p = R.total ? x.val / R.total * 100 : 0;
    seg += `<circle r="15.9155" cx="21" cy="21" fill="none" stroke="${COR[x.c.id] || '#888'}" stroke-width="6" stroke-dasharray="${Math.max(0, p - .4)} ${100 - Math.max(0, p - .4)}" stroke-dashoffset="${-off}"/>`;
    off += p;
  }
  return `<div class="donut"><svg viewBox="0 0 42 42"><circle r="15.9155" cx="21" cy="21" fill="none" stroke="#0E1424" stroke-width="6"/>${seg}</svg><div><span>Total</span><b>${brl(R.total)}</b></div></div>`;
}
function r1() {
  const R = resumo(), cap = S.settings.capSetor, AX = 50;
  const ext = R.byId.etfs ? R.byId.etfs.pct : 0;
  const bars = R.classes.map(x => {
    const col = stColor(x.st), c = x.c;
    return `<div class="bar"><div class="bh"><b>${esc(c.nome)}</b><span class="chip ${col}">${pc(x.pct)} · ${stTxt(x.st)}</span></div>
    <div class="track"><div class="band" style="left:${c.min / AX * 100}%;width:${(c.max - c.min) / AX * 100}%"></div><div class="fill c-${col}" style="width:${clamp(x.pct / AX * 100, 0, 100)}%"></div><div class="meta" style="left:${c.meta / AX * 100}%"></div></div>
    <div class="bf"><span>${c.min}% – <b style="color:#fff">meta ${c.meta}%</b> – ${c.max}%</span><span>${brl(x.val)}</span></div></div>`;
  }).join('');
  const sets = Object.entries(R.setores).map(([s, v]) => [s, v / R.total * 100]).sort((a, b) => b[1] - a[1]);
  const sbars = sets.map(([s, p]) => `<div class="bar" style="margin-bottom:8px"><div class="bh"><span>${esc(s)}</span><span class="chip ${p > cap ? 'bad' : p > cap * .85 ? 'warn' : 'ok'}">${pc(p)}</span></div>
    <div class="track" style="height:10px"><div class="fill ${p > cap ? 'c-bad' : p > cap * .85 ? 'c-warn' : 'c-ok'}" style="top:2px;bottom:2px;width:${clamp(p / 20 * 100, 0, 100)}%"></div><div class="cap" style="left:${cap / 20 * 100}%"></div></div></div>`).join('');
  const over = sets.filter(s => s[1] > cap);
  const dia = diaRet(R.total);
  $('#t1').innerHTML = `
  ${over.map(([s, p]) => `<div class="alert danger"><div><b>⚠ Setor ${esc(s)} em ${pc(p)} — acima do teto de ${cap}%</b><span>Não aportar mais neste setor.</span></div></div>`).join('')}
  <div class="card"><div class="row sp"><div class="sm mut">Saldo total</div><span class="chip ${dia.v >= 0 ? 'ok' : 'bad'}">Hoje ${dia.v >= 0 ? '+' : ''}${brl(dia.v)} (${dia.v >= 0 ? '+' : ''}${nf(dia.p, 2)}%)</span></div>
    <div style="font-size:28px;font-weight:800;color:var(--ok)">${brl(R.total)}</div>
    <button class="btn block" id="qGo" style="margin-top:10px">🔄 Atualizar Cotações Agora</button>
    <p class="sm mut" id="qSt" style="margin:8px 0 0">${S.ultCot ? 'Cotações de ' + new Date(S.ultCot.ts).toLocaleString('pt-BR') + ' — ' + esc(S.ultCot.msg) : 'Cotações ainda não atualizadas (cole o token em ⚙).'}${navigator.onLine === false ? ' · <b style="color:var(--warn)">offline — usando cache</b>' : ''}</p></div>
  <div class="card"><div class="row sp"><h2>Alocação atual</h2><span class="chip info">BR ${pc(100 - ext)} · Exterior ${pc(ext)}</span></div>
    <div class="donutw">${donut(R)}<div class="leg">${R.classes.map(x => `<div><i style="background:${COR[x.c.id]}"></i>${esc(x.c.nome)}<b>${pc(x.pct)}</b></div>`).join('')}</div></div></div>
  <div class="card"><h2>Atual vs. Banda <small class="mut">(escala 0–50%)</small></h2>${bars}
    <div class="sm mut">▮ faixa clara = banda · linha branca = meta · 🟢 dentro · 🟡 abaixo (priorizar aporte) · 🔴 acima (segurar)</div></div>
  <div class="card"><h2>Exposição por setor <small class="mut">(teto ${cap}% · linha vermelha)</small></h2>${sbars}</div>
  <div class="card"><h2>Atualizar após compra</h2><div class="row"><button class="btn ghost sm" id="qBtc">BTC: qtd real</button>${S.classes.map(c => `<button class="btn ghost sm" data-ed="${c.id}">✎ ${esc(c.nome)}</button>`).join('')}</div>
    <h3>Backup</h3><div class="row"><button class="btn sm" id="bExp">⬇ Exportar JSON</button><button class="btn ghost sm" id="bImp">⬆ Importar JSON</button><button class="btn ghost sm" id="bRst">Restaurar padrão</button></div>
    <input type="file" id="fImp" accept="application/json,.json" hidden>
    <p class="sm mut">Dados ficam só neste aparelho (localStorage). Exporte o backup de vez em quando.</p></div>`;
  $$('[data-ed]').forEach(b => b.onclick = () => editClass(b.dataset.ed));
  $('#qGo').onclick = () => atualizarPrecos(true);
  $('#qBtc').onclick = () => { const q = num(prompt('Quantidade real de BTC que você possui (ex.: 0,0002):')); const a = S.ativos.find(k => k.ticker === 'BTC'); if (!(q > 0) || !a) return; a.preco = vAt(a) / q; a.qtd = q; a.nota1 = false; changed(); toast('BTC ajustado — agora atualiza sozinho'); };
  $('#qBtc').onclick = () => { const q = num(prompt('Quantidade real de BTC que você possui (ex.: 0,0002):')); const a = S.ativos.find(k => k.ticker === 'BTC'); if (!(q > 0) || !a) return; a.preco = vAt(a) / q; a.qtd = q; a.nota1 = false; changed(); toast('BTC ajustado — agora atualiza sozinho'); };
  $('#bExp').onclick = exportar; $('#bImp').onclick = () => $('#fImp').click();
  $('#fImp').onchange = e => importar(e.target.files[0]);
  $('#bRst').onclick = () => { if (confirm('Restaurar a carteira inicial? Isso apaga suas alterações e pareceres.')) { S = seed(); changed(); toast('Carteira restaurada'); } };
}
function exportar() {
  const b = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }), u = URL.createObjectURL(b), a = document.createElement('a');
  a.href = u; a.download = `holding-pp-backup-${today()}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000);
  toast('Backup exportado');
}
function importar(f) {
  if (!f) return; const r = new FileReader();
  r.onload = () => { try { const j = JSON.parse(r.result); if (!Array.isArray(j.classes) || !Array.isArray(j.ativos)) throw 0; if (!confirm('Substituir os dados atuais pelo backup?')) return; S = { ...seed(), ...j }; changed(); toast('Backup importado'); } catch (e) { toast('Arquivo inválido'); } };
  r.readAsText(f);
}
function editClass(id) {
  const c = S.classes.find(k => k.id === id), usd = S.ativos.some(a => a.classe === id && a.moeda === 'USD');
  const sym = a => a.moeda === 'USD' ? 'US$' : 'R$';
  const rows = () => S.ativos.filter(a => a.classe === id).map(a => `<div class="erow" data-id="${esc(a.id)}"><div class="et"><b>${esc(a.ticker)}</b><small>${esc(a.setor)}</small>${a.alvo || true ? `<button class="del" data-del title="Remover">🗑</button>` : ''}</div>
    <div class="eg"><label>Qtd<input inputmode="decimal" data-f="qtd" value="${fin(a.qtd, 8)}"></label><label>Preço unit. (${sym(a)})<input inputmode="decimal" data-f="preco" value="${fin(a.preco, 4)}"></label><label>Valor total (${sym(a)})<input inputmode="decimal" data-f="valor" value="${fin((a.qtd || 0) * (a.preco || 0), 2)}"></label></div><label style="margin-top:6px">Preço médio pago (${sym(a)}) — p/ Yield on Cost<input inputmode="decimal" data-f="pm" value="${fin(a.pm, 4)}"></label></div>`).join('');
  const body = `<div class="g3"><label>Meta %<input inputmode="decimal" id="cM" value="${c.meta}"></label><label>Banda mín %<input inputmode="decimal" id="cMin" value="${c.min}"></label><label>Banda máx %<input inputmode="decimal" id="cMax" value="${c.max}"></label></div>
    ${usd ? `<label style="margin-top:8px">Câmbio US$ → R$<input inputmode="decimal" id="cFx" value="${fin(S.fx, 4)}"></label>` : ''}
    <h3>Posições</h3><div id="rows">${rows()}</div>
    <h3>Adicionar ativo</h3><div class="g2"><label>Ticker<input id="nT"></label><label>Setor<input id="nS" placeholder="${usd || id === 'tesouro' || id === 'cripto' ? '—' : 'ex.: Logística'}"></label></div>
    <div class="g2" style="margin-top:6px"><label>Qtd<input inputmode="decimal" id="nQ"></label><label>Preço unit.<input inputmode="decimal" id="nP"></label></div>`;
  sheet('Editar — ' + c.nome, body, el => {
    const meta = num($('#cM', el).value), mi = num($('#cMin', el).value), ma = num($('#cMax', el).value);
    if ([meta, mi, ma].some(v => v == null) || !(mi <= meta && meta <= ma)) { toast('Meta/banda inválidas (mín ≤ meta ≤ máx)'); return false; }
    c.meta = meta; c.min = mi; c.max = ma;
    const fx = $('#cFx', el); if (fx) { const f = num(fx.value); if (f > 0) S.fx = f; }
    for (const r of $$('.erow', el)) {
      if (!r.dataset.dirty) continue;
      const a = S.ativos.find(k => k.id === r.dataset.id); if (!a) continue;
      const q = num($('[data-f=qtd]', r).value) ?? 0, p = num($('[data-f=preco]', r).value), v = num($('[data-f=valor]', r).value);
      a.qtd = Math.max(0, q); const pmv = num($('[data-f=pm]', r).value); if (pmv != null) a.pm = pmv;
      if (r.dataset.last === 'valor' && v != null && q > 0) a.preco = v / q; else if (p != null) a.preco = p;
    }
    for (const id2 of (el._del || [])) S.ativos = S.ativos.filter(a => a.id !== id2);
    const t = $('#nT', el).value.trim().toUpperCase();
    if (t) {
      if (S.ativos.some(a => a.id === t)) { toast('Ticker já existe'); return false; }
      S.ativos.push(mk(t, id, ($('#nS', el).value.trim() || '—'), num($('#nQ', el).value) || 0, 0, null, id === 'fiis' ? 13 : 10, { preco: num($('#nP', el).value), moeda: usd ? 'USD' : 'BRL' }));
    }
    changed(); toast('Carteira atualizada');
  });
  const el = $('#sheet'); el._del = [];
  $('#rows', el).addEventListener('input', e => {
    const r = e.target.closest('.erow'); if (!r) return; const f = e.target.dataset.f; r.dataset.dirty = 1; r.dataset.last = f;
    const q = num($('[data-f=qtd]', r).value) || 0, p = num($('[data-f=preco]', r).value) || 0, v = num($('[data-f=valor]', r).value) || 0;
    if (f === 'valor') { if (q > 0) $('[data-f=preco]', r).value = fin(v / q, 4); } else $('[data-f=valor]', r).value = fin(q * p, 2);
  });
  $('#rows', el).addEventListener('click', e => {
    if (!e.target.matches('[data-del]')) return; const r = e.target.closest('.erow');
    if (confirm('Remover ' + r.dataset.id + ' da carteira?')) { el._del.push(r.dataset.id); r.remove(); }
  });
}

// ───────────────────────── ABA 2 ─────────────────────────
let lastPlan = null;
function r2() {
  $('#t3').innerHTML = `<div class="card"><h2>Motor de Aporte (Simulador CIO)</h2>
    <label>Aporte do mês (R$)<input id="aIn" inputmode="decimal" value="${nf(S.settings.aporte)}" style="font-size:20px;font-weight:700"></label>
    <div class="g2" style="margin:8px 0"><label>Nota mínima p/ comprar (0–10)<input id="aMin" inputmode="decimal" value="${fin(S.settings.minNota, 1)}"></label><label>Teto por setor (%)<input id="aCap" inputmode="decimal" value="${fin(S.settings.capSetor, 1)}"></label></div>
    <button class="btn block" id="aGo">Calcular distribuição</button></div><div id="aOut"></div>`;
  $('#aGo').onclick = calcular; calcular();
}
function calcular() {
  const A = num($('#aIn').value);
  if (A == null || A < 0) { $('#aOut').innerHTML = '<div class="alert warn"><div><b>Digite um valor de aporte válido.</b></div></div>'; return; }
  S.settings.aporte = A; S.settings.minNota = num($('#aMin').value) ?? 7; S.settings.capSetor = num($('#aCap').value) ?? 15; save();
  const P = lastPlan = plan(A);
  const clRows = P.cl.map(x => `<tr><td>${esc(x.c.nome)}</td><td>${pc(x.pct)}</td><td style="color:var(--${stColor(x.st) === 'ok' ? 'ok' : stColor(x.st)})">${x.st === 'dentro' ? 'ok' : x.st}</td><td><b>${brl(x.apl)}</b></td><td>${pc(x.posPct)}</td></tr>`).join('');
  const comp = P.compras.length ? P.compras.map(c => {
    const a = c.a, sym = a.moeda === 'USD' ? 'US$' : 'R$', qtxt = a.nota1 ? brl(c.valor) : (c.frac ? nf(c.un, 4) : c.un) + ' un.';
    return `<div class="buy"><div><b>${esc(a.ticker)}</b> <span class="mut sm">${esc(c.classe)}${a.setor !== '—' ? ' · ' + esc(a.setor) : ''}</span><div class="sm mut">${a.nota != null ? 'Nota ' + nf(a.nota, 1) + '/' + a.notaMax : ''}${pvEf(a) != null ? ' · P/VP ' + nf(pvEf(a)) : ''}${tetoEf(a) ? ' · teto ' + nf(tetoEf(a)) : ''}${escolas(a) ? '<br>' + escolas(a) : ''}</div></div>
      <div style="text-align:right"><b>${qtxt}</b><div class="sm mut">${c.frac || a.nota1 ? '' : '@ ' + sym + ' ' + nf(a.preco) + ' = '}${a.nota1 ? '' : brl(c.valor)}</div></div></div>`;
  }).join('') : '<p class="mut">Nenhuma compra sugerida.</p>';
  const rk = ['acoes', 'fiis'].map(id => {
    const r = P.rank[id]; if (!r) return '';
    const nm = S.classes.find(c => c.id === id).nome;
    return `<h3>Ranking — ${nm}</h3>` + r.slice(0, 8).map((x, i) => `<div class="sm" style="padding:2px 0">${x.ok ? `<b>${i + 1}. ${esc(x.a.ticker)}</b> — score ${nf(x.score, 0)} (nota ${nf(nNorm(x.a), 1)}${pvEf(x.a) != null ? ', P/VP ' + nf(pvEf(x.a)) : ''})${escolas(x.a) ? ' — ' + escolas(x.a) : ''}` : `<span class="mut">✕ ${esc(x.a.ticker)} — ${esc(x.reasons.join('; '))}</span>`}</div>`).join('');
  }).join('');
  $('#aOut').innerHTML = `
  <div class="card"><div class="kpi"><div><small>Patrimônio atual</small><b>${brl(P.T)}</b></div><div><small>Pós-aporte</small><b>${brl(P.Tn)}</b></div><div><small>Distribuído</small><b style="color:var(--ok)">${brl(P.gasto)}</b></div><div><small>Sobra (carregar)</small><b style="color:${P.sobra > .5 ? 'var(--warn)' : 'inherit'}">${brl(P.sobra)}</b></div></div></div>
  <div class="card"><h2>Distribuição por classe</h2><table><tr><th>Classe</th><th>Hoje</th><th>Banda</th><th>Aporte</th><th>Depois</th></tr>${clRows}</table></div>
  <div class="card"><h2>Compras sugeridas</h2>${comp}${P.notas.map(n => `<div class="alert warn" style="margin-top:8px"><div><span>${esc(n)}</span></div></div>`).join('')}${rk}</div>
  <div class="card"><div class="row"><button class="btn block" id="aCopy">📋 Copiar Resumo para o Maestri</button><button class="btn ghost block" id="aApply">✔ Registrei estas compras — atualizar carteira</button></div>
  <p class="sm mut"><b>Ações:</b> só abaixo do Preço-Teto (Bazin/Barsi: 6% perenes, 8% cíclicas; ou teto manual), ranqueadas por Nota + Graham (margem de segurança e P/VP) + Fisher (moat) + Fórmula Mágica (ROIC/EV-EBIT). <b>FIIs:</b> nunca Bazin; ranqueados por Nota (High Grade ≥ 11/13), P/VP real, yield recorrente e cobertura do dividendo pelo recorrente — fundo com dividendo não coberto fica de fora. Só ativos Saudáveis, respeitando o teto setorial.</p></div>`;
  $('#aCopy').onclick = copiarRelatorio; $('#aApply').onclick = aplicarCompras;
}
function relatorio() {
  const P = lastPlan || plan(S.settings.aporte), R = resumo(), al = gerarAlertas().filter(a => a.n !== 'info' || a.id.startsWith('s-'));
  const L = [];
  L.push('📊 RELATÓRIO PARA O CIO (MAESTRI) — Holding Paulo Passos');
  L.push(`Data: ${new Date().toLocaleDateString('pt-BR')} | Perfil Arrojado | Horizonte +20 anos | Meta ~75% BR / ~25% Exterior | Teto ${S.settings.capSetor}% por setor`);
  L.push(`Patrimônio: ${brl(P.T)} | Aporte do mês: ${brl(P.A)} | Pós-aporte: ${brl(P.Tn)}`, '');
  L.push('1) CARTEIRA vs BANDAS');
  for (const x of R.classes) L.push(`- ${x.c.nome}: ${pc(x.pct)} (${brl(x.val)}) | banda ${x.c.min}–${x.c.max}% | meta ${x.c.meta}% → ${x.st === 'dentro' ? '🟢 dentro' : x.st === 'abaixo' ? '🟡 ABAIXO (priorizar)' : '🔴 ACIMA (segurar)'}`);
  L.push('', '2) SETORES (maiores)');
  Object.entries(R.setores).sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([s, v]) => L.push(`- ${s}: ${pc(v / R.total * 100)}${v / R.total * 100 > S.settings.capSetor ? ' ⚠ ACIMA DO TETO' : ''}`));
  L.push('', '3) DISTRIBUIÇÃO SUGERIDA PELO APP');
  P.cl.forEach(x => L.push(`- ${x.c.nome}: ${brl(x.apl)} (${pc(x.pct)} → ${pc(x.posPct)})`));
  L.push('', '4) COMPRAS SUGERIDAS');
  if (!P.compras.length) L.push('- nenhuma');
  P.compras.forEach(c => { const a = c.a; L.push(`- ${a.ticker} (${c.classe}${a.setor !== '—' ? '/' + a.setor : ''}): ${a.nota1 ? '' : (c.frac ? nf(c.un, 4) : c.un) + ' un. '}≈ ${brl(c.valor)}${a.nota != null ? ` | Nota ${nf(a.nota, 1)}/${a.notaMax}` : ''}${pvEf(a) != null ? ` | P/VP ${nf(pvEf(a))}` : ''}${tetoEf(a) ? ` | Teto ${nf(tetoEf(a))}` : ''}${escolas(a) ? ' | ' + escolas(a) : ''}`); });
  L.push(`- Sobra não alocada: ${brl(P.sobra)}`);
  P.notas.forEach(n => L.push('  ⚠ ' + n));
  const fora = S.ativos.filter(a => a.status !== ST[0] || (tetoEf(a) && a.preco > tetoEf(a)));
  L.push('', '5) ATIVOS FORA DO RADAR');
  if (!fora.length) L.push('- nenhum'); fora.forEach(a => L.push(`- ${a.ticker}: ${a.status !== ST[0] ? a.status : 'acima do preço-teto'}`));
  const sn = S.ativos.filter(a => (a.classe === 'acoes' || a.classe === 'fiis') && a.nota == null);
  if (sn.length) L.push('', '6) SEM NOTA DO CERRADO: ' + sn.map(a => a.ticker).join(', '));
  if (S.pareceres.length) { L.push('', '7) ÚLTIMOS PARECERES (Bull vs Bear)'); S.pareceres.slice(0, 3).forEach(p => L.push(`- ${p.ticker}: ${p.concl || ''}\n  Bull: ${(p.bull || '').slice(0, 220)}\n  Bear: ${(p.bear || '').slice(0, 220)}`)); }
  { const PV = provCalc(); L.push('', 'PROVENTOS: recebido no mês ' + brl(PV.recMes) + ' | previsto a receber ' + brl(PV.previsto) + ' | renda média ' + brl(PV.media) + '/mês' + (PV.yoc != null ? ' | YoC ' + pc(PV.yoc) : '')); }
  L.push('', 'PEDIDO AO MAESTRI: valide a distribuição, confirme os rankings do Cerrado, aponte riscos (setor/liquidez) e diga se algum ativo deve entrar em Quarentena.');
  return L.join('\n');
}
async function copiarRelatorio() {
  const t = relatorio();
  try { await navigator.clipboard.writeText(t); toast('Relatório copiado ✔'); }
  catch (e) { sheet('Copie o relatório', `<textarea style="min-height:50vh" readonly>${esc(t)}</textarea>`, () => true); const ta = $('#sheet textarea'); ta.focus(); ta.select(); }
}
function aplicarCompras() {
  const P = lastPlan; if (!P || !P.compras.length) return toast('Nada a aplicar');
  if (!confirm(`Somar as ${P.compras.length} compras sugeridas às quantidades da carteira?\n(Use só depois de executar as ordens.)`)) return;
  for (const c of P.compras) { const a = S.ativos.find(k => k.id === c.a.id); if (a) a.qtd = +((a.qtd || 0) + c.un).toFixed(8); }
  changed(); toast('Carteira atualizada com o aporte');
}

// ───────────────────────── ABA 3 ─────────────────────────
let fq = '', fc = '';
function r3() {
  const opts = S.ativos.map(a => `<option>${esc(a.ticker)}</option>`).join('');
  $('#t4').innerHTML = `<div class="card"><h2>Comitê & Diagrama do Cerrado</h2><div class="g2"><input id="q" type="search" placeholder="🔎 Buscar ticker, setor, status…" value="${esc(fq)}"><select id="qc"><option value="">Todas as classes</option>${S.classes.map(c => `<option value="${c.id}" ${fc === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></div></div>
    <div id="list"></div>
    <div class="card"><h2>Pareceres Bull vs. Bear</h2>
    <div class="g2"><label>Ativo<select id="pT"><option>Geral / Carteira</option>${opts}</select></label><label>Conclusão<input id="pC" placeholder="Comprar / Manter / Evitar…"></label></div>
    <label style="margin-top:8px">🐂 Bull (cole do Maestri)<textarea id="pB"></textarea></label><label style="margin-top:8px">🐻 Bear (cole do Maestri)<textarea id="pR"></textarea></label>
    <button class="btn block" id="pS" style="margin-top:8px">Salvar parecer</button><div id="pL" style="margin-top:12px"></div></div>`;
  $('#q').oninput = e => { fq = e.target.value; lista(); }; $('#qc').onchange = e => { fc = e.target.value; lista(); };
  $('#pS').onclick = () => {
    const bull = $('#pB').value.trim(), bear = $('#pR').value.trim(); if (!bull && !bear) return toast('Cole o texto Bull e/ou Bear');
    S.pareceres.unshift({ id: Date.now(), ts: new Date().toISOString(), ticker: $('#pT').value, concl: $('#pC').value.trim(), bull, bear });
    save(); $('#pB').value = $('#pR').value = $('#pC').value = ''; pareceres(); toast('Parecer salvo');
  };
  lista(); pareceres();
}
function lista() {
  const q = fq.toLowerCase(), cn = id => S.classes.find(c => c.id === id)?.nome || id;
  const items = S.ativos.filter(a => (!fc || a.classe === fc) && (!q || [a.ticker, a.setor, a.status, cn(a.classe)].join(' ').toLowerCase().includes(q)));
  const I = (a, f, lb, d = 2, ph = '') => `<label>${lb}<input inputmode="decimal" data-f="${f}" placeholder="${ph}" value="${fin(a[f], d)}"></label>`;
  const SEL = (a, f, lb, opts, cur) => `<label>${lb}<select data-f="${f}">${opts.map(o => `<option value="${o[0]}" ${o[0] === cur ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></label>`;
  const stSel = a => SEL(a, 'status', 'Status de fundamento', ST.map(x => [x, x]), a.status);
  $('#list').innerHTML = items.map(a => {
    const t = tetoEf(a), over = t && a.preco > t, sym = a.moeda === 'USD' ? 'US$' : 'R$';
    let body = '', info = '';
    if (isAcao(a)) {
      const g = grahamMg(a), m = magicRanks()[a.id];
      body = `<div class="ag">${I(a, 'nota', 'Nota')}${I(a, 'notaMax', 'de', 0)}${I(a, 'teto', 'Preço-teto', 2, bazinOf(a) ? nf(bazinOf(a)) + ' (Bazin)' : '')}${I(a, 'pvp', 'P/VP', 2, a.pvpAuto != null ? nf(a.pvpAuto) : '')}</div>
      <div class="g2">${I(a, 'preco', 'Preço atual (' + sym + ')', 4)}${I(a, 'justo', 'Preço justo DCF (' + sym + ')')}</div>
      <div class="g3" style="margin-top:6px">${I(a, 'roic', 'ROIC % (Greenblatt)', 1)}${I(a, 'evebit', 'EV/EBIT', 1)}${SEL(a, 'fisher', 'Moat (Fisher)', [['', '—'], ['Forte', 'Forte'], ['Médio', 'Médio'], ['Fraco', 'Fraco']], a.fisher || '')}</div>
      <div class="g2" style="margin-top:6px">${SEL(a, 'perfil', 'Perfil (Bazin)', [['perene', 'Perene — DY ' + S.settings.bazinPer + '%'], ['ciclica', 'Cíclica — DY ' + S.settings.bazinCic + '%']], perfilOf(a))}${stSel(a)}</div>`;
      info = `Bazin ${bazinOf(a) ? nf(bazinOf(a)) + ' (' + nf(yAlvo(a), 0) + '%)' : '—'} · DY 12m ${a.dy != null ? nf(a.dy, 1) + '%' : '—'} · Graham ${a.graham ? nf(a.graham) : '—'}${g != null ? ' (margem ' + nf(g, 0) + '%)' : ''}${m ? ' · Mágica ' + m.pos + '/' + m.n : ''}${a.justo && a.preco ? ' · DCF ' + nf((a.justo / a.preco - 1) * 100, 0) + '%' : ''}`;
    } else if (isFII(a)) {
      const y = yRec(a), c = cobertura(a), nr = a.naoRec > 0;
      body = `<div class="ag">${I(a, 'nota', 'Nota')}${I(a, 'notaMax', 'de', 0)}${I(a, 'teto', 'Preço-teto', 2)}${I(a, 'pvp', 'P/VP (auto)', 2, a.pvpAuto != null ? nf(a.pvpAuto) : '')}</div>
      <div class="g2">${I(a, 'preco', 'Preço atual (R$)', 4)}${I(a, 'vp', 'VP/cota oficial (R$)', 2)}</div>
      <div class="g3" style="margin-top:6px">${I(a, 'rec', 'Recorrente /cota/mês', 3)}${I(a, 'naoRec', 'Não recorr. /cota/mês', 3)}${I(a, 'rendPago', 'Pago /cota/mês', 3, rendPago(a) != null ? nf(rendPago(a), 3) : '')}</div>
      <div class="g2" style="margin-top:6px">${SEL(a, 'tipoF', 'Tipo', [['Tijolo', 'Tijolo'], ['Papel', 'Papel']], tipoFII(a))}${stSel(a)}</div>`;
      info = `${highGrade(a) ? '<b style="color:var(--ok)">HIGH GRADE</b> · ' : ''}P/VP real ${a.vp > 0 ? nf(pvEf(a)) : '— (informe o VP)'} · P/FFO rec. ${pFFO(a) ? nf(pFFO(a), 1) : '—'} · Yield rec. ${y != null ? nf(y, 1) + '%' : '—'} <span class="mut">(≈ cap rate implícito, aproximação)</span> · Cobertura ${c != null ? '<b style="color:var(' + (c >= 1 ? '--ok' : '--bad') + ')">' + nf(c * 100, 0) + '%</b>' : '—'}${nr ? ' · não recorrente ' + nf(a.naoRec, 3) + '/cota' : ''}`;
    } else {
      body = `<div class="g2">${I(a, 'preco', 'Preço atual (' + sym + ')', 4)}${stSel(a)}</div>`;
    }
    return `<div class="acard ${stCls(a.status)} ${over ? 'over' : ''}" data-id="${esc(a.id)}"><div class="ah"><b>${esc(a.ticker)}</b><span class="mut sm">${esc(cn(a.classe))}${a.setor !== '—' ? ' · ' + esc(a.setor) : ''}${a.alvo ? ' · lista-alvo' : ''}</span><span class="val">${a.qtd ? brl(vAt(a)) : 'sem posição'}</span></div>
    ${body}${info ? `<div class="sm mut" style="margin:6px 0">${info}</div>` : ''}${over ? '<div class="sm" style="color:var(--warn)">⚠ Preço acima do teto</div>' : ''}</div>`;
  }).join('') || '<p class="mut">Nada encontrado.</p>';
  $$('#list [data-f]').forEach(inp => inp.onchange = () => {
    const a = S.ativos.find(k => k.id === inp.closest('.acard').dataset.id), f = inp.dataset.f;
    if (['status', 'perfil', 'tipoF'].includes(f)) a[f] = inp.value; else if (f === 'fisher') a.fisher = inp.value || null; else { const v = num(inp.value); if (f === 'notaMax') a.notaMax = v > 0 ? v : 10; else a[f] = v; }
    save(); lista(); refreshHeader(); pushAlertsToSW();
  });
}
function pareceres() {
  $('#pL').innerHTML = S.pareceres.map(p => `<div class="card" style="background:var(--card2)"><div class="row sp"><b>${esc(p.ticker)}</b><span class="sm mut">${new Date(p.ts).toLocaleDateString('pt-BR')} <button class="btn ghost sm" data-d="${p.id}">🗑</button></span></div>
    ${p.concl ? `<span class="chip info">${esc(p.concl)}</span>` : ''}${p.bull ? `<div class="bull">🐂 ${esc(p.bull)}</div>` : ''}${p.bear ? `<div class="bear">🐻 ${esc(p.bear)}</div>` : ''}</div>`).join('') || '<p class="mut sm">Nenhum parecer salvo ainda.</p>';
  $$('#pL [data-d]').forEach(b => b.onclick = () => { if (confirm('Apagar parecer?')) { S.pareceres = S.pareceres.filter(p => p.id != b.dataset.d); save(); pareceres(); } });
}

// ───────────────────────── ABA 4 ─────────────────────────
// ───────────────────────── PROVENTOS ─────────────────────────
const ehJCP = t => /JCP|JUROS/.test(t);
function diaRet(total) {
  let v = 0;
  for (const a of S.ativos) if (a.prev > 0 && a.preco > 0 && a.qtd) v += a.qtd * (a.preco - a.prev) * (a.moeda === 'USD' ? S.fx : 1);
  const base = total - v; return { v, p: base > 0 ? v / base * 100 : 0 };
}
function provCalc() {
  const t = today(), items = [], conf = [];
  const held = S.ativos.filter(a => a.qtd > 0 && a.divs && a.divs.length);
  const tot = (a, d) => a.qtd * d.v * (ehJCP(d.t) ? 0.85 : 1);
  for (const a of held) for (const d of a.divs) {
    if (d.pag >= t) items.push({ a, ticker: a.ticker, com: d.com, pag: d.pag, v: d.v, tipo: d.t, total: tot(a, d), st: 'Anunciado' });
    else if (d.pag >= addMonths(t, -2) && !S.proventos.some(p => p.ticker === a.ticker && p.data === d.pag)) conf.push({ a, ticker: a.ticker, pag: d.pag, v: d.v, tipo: d.t, total: tot(a, d) });
  }
  for (const a of held.filter(k => k.classe === 'fiis')) {
    const ds = a.divs.filter(d => d.pag < t).slice(0, 3);
    if (ds.length < 3 || items.some(i => i.ticker === a.ticker)) continue;
    const pag = addMonths(ds[0].pag, 1); if (pag < t) continue;
    const v = ds.reduce((s, d) => s + d.v, 0) / 3;
    items.push({ a, ticker: a.ticker, com: '—', pag, v, tipo: 'RENDIMENTO', total: a.qtd * v, st: 'Provisionado' });
  }
  items.sort((x, y) => x.pag.localeCompare(y.pag)); conf.sort((x, y) => y.pag.localeCompare(x.pag));
  const mes = t.slice(0, 7), lim = addMonths(t, -12);
  const rec = S.proventos.slice().sort((x, y) => y.data.localeCompare(x.data));
  const recMes = rec.filter(p => p.data.slice(0, 7) === mes).reduce((s, p) => s + p.total, 0);
  const r12 = rec.filter(p => p.data >= lim);
  const first = r12.length ? r12[r12.length - 1].data : t;
  const meses = clamp((+t.slice(0, 4) - +first.slice(0, 4)) * 12 + (+t.slice(5, 7) - +first.slice(5, 7)) + 1, 1, 12);
  const sum12 = r12.reduce((s, p) => s + p.total, 0), media = sum12 / meses;
  const comPM = S.ativos.filter(a => a.pm > 0 && a.qtd > 0), custo = comPM.reduce((s, a) => s + a.qtd * a.pm * (a.moeda === 'USD' ? S.fx : 1), 0);
  const tk = new Set(comPM.map(a => a.ticker));
  const rendPM = r12.filter(p => tk.has(p.ticker)).reduce((s, p) => s + p.total, 0) / meses * 12;
  return { items, conf, rec, recMes, previsto: items.reduce((s, i) => s + i.total, 0), media, meses, yoc: custo > 0 && rendPM > 0 ? rendPM / custo * 100 : null };
}
function rProv() {
  const P = provCalc(), t = today();
  const ms = []; for (let i = 11; i >= 0; i--) ms.push(addMonths(t.slice(0, 8) + '01', -i).slice(0, 7));
  const rv = Object.fromEntries(ms.map(m => [m, 0])); S.proventos.forEach(p => { const m = p.data.slice(0, 7); if (m in rv) rv[m] += p.total; });
  const pv = {}; P.items.forEach(i => { const m = i.pag.slice(0, 7); pv[m] = (pv[m] || 0) + i.total; });
  const mx = Math.max(1, ...ms.map(m => rv[m] + (m === t.slice(0, 7) ? pv[m] || 0 : 0)));
  const bars = ms.map(m => { const h = rv[m] / mx * 100, hp = (m === t.slice(0, 7) ? (pv[m] || 0) : 0) / mx * 100; return `<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%"><div style="width:100%;height:${hp}%;background:#60A5FA55;border-radius:3px 3px 0 0"></div><div style="width:100%;height:${h}%;background:var(--ok);border-radius:${hp ? 0 : '3px 3px'} 0 0;min-height:${rv[m] ? 2 : 0}px"></div><small style="font-size:9px;color:var(--mut);margin-top:3px">${m.slice(5)}</small></div>`; }).join('');
  const sem = S.ativos.some(a => a.qtd > 0 && a.divs && a.divs.length);
  const ag = P.items.map(i => `<div class="buy"><div><b>${esc(i.ticker)}</b> <span class="chip ${i.st === 'Anunciado' ? 'info' : 'ok'}">${i.st}</span><div class="sm mut">Com ${dBR(i.com)} · Pgto ${dBR(i.pag)} · ${esc(i.tipo)}${ehJCP(i.tipo) ? ' (líq. 15% IR)' : ''}</div></div><div style="text-align:right"><b>${brl(i.total)}</b><div class="sm mut">${nf(i.a.qtd, 0)} × ${nf(i.v, 4)}</div></div></div>`).join('');
  const cf = P.conf.map(i => `<div class="buy"><div><b>${esc(i.ticker)}</b> <span class="mut sm">pgto ${dBR(i.pag)} · ${esc(i.tipo)}</span></div><div style="text-align:right"><b>${brl(i.total)}</b> <button class="btn sm" data-cf="${esc(i.ticker)}|${i.pag}">✔ Recebi</button></div></div>`).join('');
  $('#t2').innerHTML = `<div class="card"><h2>Proventos</h2><div class="kpi"><div><small>Recebido no mês</small><b style="color:var(--ok)">${brl(P.recMes)}</b></div><div><small>Previsto a receber</small><b style="color:var(--info)">${brl(P.previsto)}</b></div><div><small>Renda média mensal (${P.meses}m)</small><b>${brl(P.media)}</b></div><div><small>Yield on Cost (a.a.)</small><b>${P.yoc != null ? pc(P.yoc) : '—'}</b></div></div>
    ${P.yoc == null ? '<p class="sm mut">YoC precisa do preço médio (aba 1 → ✎ classe) e de proventos registrados.</p>' : ''}</div>
  <div class="card"><h2>Agenda de dividendos previstos</h2>${ag || `<p class="mut sm">${sem ? 'Nenhum pagamento futuro anunciado.' : 'Sem dados: cole o token da Brapi em ⚙ e toque em “Atualizar Cotações” na aba 1.'}</p>`}
    <p class="sm mut">🔵 Anunciado = declarado pela empresa/fundo (Brapi). 🟢 Provisionado = estimativa pela média dos 3 últimos rendimentos do FII. Valores usam sua quantidade atual.</p></div>
  ${cf ? `<div class="card"><h2>A confirmar (já pagos)</h2>${cf}<button class="btn ghost block sm" id="cfAll" style="margin-top:8px">Confirmar todos</button></div>` : ''}
  <div class="card"><h2>Histórico recebido (12 meses)</h2><div style="display:flex;gap:3px;height:120px;align-items:flex-end">${bars}</div><p class="sm mut">Verde = recebido · azul = previsto no mês atual.</p>
    <h3>Registrar provento recebido (BTG)</h3><div class="g2"><label>Ativo<select id="vT">${S.ativos.map(a => `<option>${esc(a.ticker)}</option>`).join('')}</select></label><label>Data<input type="date" id="vD" value="${t}"></label></div>
    <div class="g2" style="margin-top:6px"><label>Valor líquido total (R$)<input id="vV" inputmode="decimal"></label><label>Tipo<select id="vK"><option>DIVIDENDO</option><option>JCP</option><option>RENDIMENTO</option></select></label></div>
    <button class="btn block" id="vS" style="margin-top:8px">Registrar</button>
    <h3>Últimos registros</h3>${P.rec.slice(0, 12).map(p => `<div class="row sp sm" style="padding:3px 0"><span>${dBR(p.data)} · <b>${esc(p.ticker)}</b> <span class="mut">${esc(p.tipo || '')}</span></span><span>${brl(p.total)} <button class="x" style="background:none;border:0;color:var(--mut)" data-pd="${p.id}">✕</button></span></div>`).join('') || '<p class="mut sm">Nenhum registro. O Maestri também pode enviar (aba 5).</p>'}</div>`;
  const reg = (a, data, total, tipo, fonte) => { if (!S.proventos.some(p => p.ticker === a && p.data === data && p.tipo === tipo)) S.proventos.push({ id: 'v' + Date.now() + Math.random().toString(36).slice(2, 6), ticker: a, data, total, tipo, fonte }); };
  $$('[data-cf]').forEach(b => b.onclick = () => { const [tk, d] = b.dataset.cf.split('|'), i = P.conf.find(x => x.ticker === tk && x.pag === d); reg(tk, d, +i.total.toFixed(2), i.tipo, 'brapi'); changed(); });
  const ca = $('#cfAll'); if (ca) ca.onclick = () => { P.conf.forEach(i => reg(i.ticker, i.pag, +i.total.toFixed(2), i.tipo, 'brapi')); changed(); toast('Proventos confirmados'); };
  $('#vS').onclick = () => { const v = num($('#vV').value), d = $('#vD').value; if (!(v > 0) || !d) return toast('Informe data e valor'); reg($('#vT').value, d, v, $('#vK').value, 'manual'); changed(); toast('Provento registrado'); };
  $$('[data-pd]').forEach(b => b.onclick = () => { S.proventos = S.proventos.filter(p => p.id !== b.dataset.pd); changed(); });
}

// ───────────────────────── ABA 5 ─────────────────────────
function r4() {
  const al = gerarAlertas(), perm = 'Notification' in window ? Notification.permission : 'unsupported';
  const ic = { danger: '🔴', warn: '🟡', info: '🔵', ok: '🟢' };
  const feed = [...S.custom.map(c => ({ ...c, custom: true })), ...al].map(a => `<div class="alert ${a.n}"><span style="font-size:14px">${ic[a.n] || '🔵'}</span><div><b>${esc(a.t)}</b>${a.d ? `<span>${esc(a.d)}</span>` : ''}${a.custom ? `<span style="font-size:11px">Maestri · ${new Date(a.ts).toLocaleString('pt-BR')}</span>` : ''}</div>${a.custom ? `<button class="x" data-c="${a.id}">✕</button>` : ''}</div>`).join('');
  const evs = S.eventos.filter(e => daysTo(e.data) >= -1).sort((a, b) => a.data.localeCompare(b.data));
  const evH = evs.map(e => `<div class="alert info"><div><b>${esc(e.ticker)} — ${esc(e.titulo || 'Balanço')}</b><span>${dBR(e.data)} (${daysTo(e.data) <= 0 ? 'hoje' : 'em ' + daysTo(e.data) + ' dias'})</span><div class="row" style="margin-top:6px"><button class="btn sm" data-w="${e.id}">▶ Abrir Webcast</button><button class="btn ghost sm" data-ed2="${e.id}">🗑</button></div></div></div>`).join('');
  $('#t5').innerHTML = `<div class="card"><h2>Feed de alertas</h2>${feed || '<p class="mut">Tudo em ordem.</p>'}</div>
  <div class="card"><h2>Calendário de balanços & webcasts</h2>${evH || '<p class="mut sm">Nenhum evento. Cadastre abaixo ou o Maestri envia em <code>eventos</code>.</p>'}
    <div class="g2" style="margin-top:8px"><label>Ticker<select id="eT">${S.ativos.map(a => `<option>${esc(a.ticker)}</option>`).join('')}</select></label><label>Data<input type="date" id="eD" value="${today()}"></label></div>
    <div class="g2" style="margin-top:6px"><label>Evento<input id="eN" value="Balanço 4T"></label><label>Link do webcast (opcional)<input id="eW" placeholder="https://…"></label></div>
    <button class="btn ghost block" id="eA" style="margin-top:8px">Adicionar evento</button>
    <p class="sm mut">A Brapi não fornece calendário de balanços. Sem link, o botão busca “webcast resultado” do ativo no Google.</p></div>
  <div class="card"><h2>Notificações no Android</h2><p class="sm mut">Status: <b>${perm === 'granted' ? '✅ ativadas' : perm === 'denied' ? '⛔ bloqueadas (libere nas configurações do site)' : perm === 'unsupported' ? 'não suportado neste navegador' : 'desativadas'}</b></p>
    <div class="row"><button class="btn" id="nOn">🔔 Ativar notificações</button><button class="btn ghost" id="nTest">Testar</button></div>
    <p class="sm mut">Com o app instalado: alertas críticos, proventos do dia e balanços próximos disparam ao abrir o app e, no Chrome Android, em verificações periódicas (o Android decide a frequência). Push de servidor exige servidor próprio com chaves VAPID — o service worker já tem o handler <code>push</code>.</p></div>
  <div class="card"><h2>Sincronizar com o Maestri</h2>
    <div class="row"><button class="btn" id="mF">⟳ Sincronizar agora</button><button class="btn ghost sm" id="mC">⚙ URL / chave</button></div>
    <p class="sm mut">${S.settings.url ? 'URL: ' + esc(S.settings.url.slice(0, 60)) : 'Nenhuma URL configurada.'}${S.ultSync ? '<br>Última sync: ' + new Date(S.ultSync.ts).toLocaleString('pt-BR') + ' — ' + esc(S.ultSync.msg) : ''}</p>
    <label>Ou cole aqui (JSON, CSV ou texto: uma linha = um alerta)<textarea id="mT" placeholder='{"ativos":[{"ticker":"ITSA4","qtd":8,"pm":9.8}],"proventos":[{"ticker":"HGLG11","data":"2026-12-14","total":1.2}],"eventos":[{"ticker":"ITSA4","data":"2027-02-10","titulo":"Balanço 4T","webcast":"https://…"}],"alertas":[{"titulo":"…","nivel":"warn"}]}'></textarea></label>
    <button class="btn block" id="mA" style="margin-top:8px">Aplicar</button></div>
  <div class="card"><h2>Lembretes mensais</h2>${S.lembretes.map(l => `<div class="row sp" style="margin-bottom:6px"><span>${esc(l.texto)} <span class="mut sm">· dia ${l.dia}</span></span><button class="btn ghost sm" data-l="${l.id}">🗑</button></div>`).join('')}
    <div class="g2" style="margin-top:8px"><input id="lT" placeholder="Novo lembrete"><input id="lD" inputmode="numeric" placeholder="Dia do mês (1–28)"></div><button class="btn ghost block" id="lA" style="margin-top:6px">Adicionar lembrete</button></div>`;
  $$('[data-c]').forEach(b => b.onclick = () => { S.custom = S.custom.filter(c => c.id != b.dataset.c); changed(); });
  $$('[data-w]').forEach(b => b.onclick = () => { const e = S.eventos.find(x => x.id === b.dataset.w); const u = /^https?:\/\//.test(e.webcast || '') ? e.webcast : 'https://www.google.com/search?q=' + encodeURIComponent(e.ticker + ' webcast teleconferência resultados RI'); window.open(u, '_blank', 'noopener'); });
  $$('[data-ed2]').forEach(b => b.onclick = () => { S.eventos = S.eventos.filter(x => x.id !== b.dataset.ed2); changed(); });
  $('#eA').onclick = () => { const d = $('#eD').value; if (!d) return toast('Informe a data'); S.eventos.push({ id: 'e' + Date.now(), ticker: $('#eT').value, data: d, titulo: $('#eN').value.trim() || 'Balanço', webcast: $('#eW').value.trim() }); changed(); };
  $('#nOn').onclick = ativarNotif; $('#nTest').onclick = () => notify('Teste — Holding Paulo Passos', 'Notificações funcionando ✔', 'teste', true);
  $('#mA').onclick = () => toast(aplicarMaestri($('#mT').value));
  $('#mF').onclick = () => sincronizar(true); $('#mC').onclick = configurar;
  $('#lA').onclick = () => { const t = $('#lT').value.trim(), d = Math.round(num($('#lD').value)); if (!t || !(d >= 1 && d <= 31)) return toast('Informe texto e dia (1–31)'); S.lembretes.push({ id: 'l' + Date.now(), texto: t, dia: d, ult: null }); changed(); };
  $$('[data-l]').forEach(b => b.onclick = () => { S.lembretes = S.lembretes.filter(l => l.id !== b.dataset.l); changed(); });
}
function configurar() {
  const st = S.settings;
  sheet('Configurações', `<label>Token Brapi (BRAPI_TOKEN)<input id="cTok" value="${esc(st.token || '')}" placeholder="cole o token grátis de brapi.dev"></label>
    <h3>Sincronização com o Maestri</h3><label>URL (Google Sheets publicado como CSV, JSON público ou Supabase REST)<input id="cUrl" value="${esc(st.url || '')}" placeholder="https://…"></label>
    <label style="margin-top:6px">Chave de API (opcional — ex.: Supabase anon key)<input id="cKey" value="${esc(st.key || '')}"></label>
    <h3>Parâmetros</h3><div class="g3"><label>Bazin perenes %<input id="cBp" inputmode="decimal" value="${fin(st.bazinPer, 2)}"></label><label>Bazin cíclicas %<input id="cBc" inputmode="decimal" value="${fin(st.bazinCic, 2)}"></label><label>Teto setor %<input id="cCap" inputmode="decimal" value="${fin(st.capSetor, 1)}"></label><label>Nota mín. (0–10)<input id="cMin" inputmode="decimal" value="${fin(st.minNota, 1)}"></label></div>
    <p class="sm mut">Token e chaves ficam só neste aparelho. Preço-teto Bazin (só ações) = dividendos 12m ÷ yield alvo.</p>`, el => {
    st.token = $('#cTok', el).value.trim(); st.url = $('#cUrl', el).value.trim(); st.key = $('#cKey', el).value.trim();
    st.bazinPer = num($('#cBp', el).value) > 0 ? num($('#cBp', el).value) : 6; st.bazinCic = num($('#cBc', el).value) > 0 ? num($('#cBc', el).value) : 8; st.capSetor = num($('#cCap', el).value) > 0 ? num($('#cCap', el).value) : 15; st.minNota = num($('#cMin', el).value) ?? 7;
    changed(); toast('Configurações salvas');
  });
}
function normStatus(s) { s = String(s || '').toLowerCase(); return s.includes('quarent') ? ST[1] : s.includes('perda') || s.includes('venda') ? ST[2] : ST[0]; }
function csvRows(t) {
  const first = t.split('\n')[0], dl = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',', rows = []; let r = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true; else if (ch === dl) { r.push(c); c = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; r.push(c); c = ''; if (r.some(x => x.trim())) rows.push(r); r = []; } else c += ch; }
  r.push(c); if (r.some(x => x.trim())) rows.push(r); return rows;
}
function csvToObj(t) {
  const rows = csvRows(t); if (rows.length < 2) return null;
  const h = rows[0].map(x => x.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, ''));
  if (!h.includes('ticker')) return null;
  const col = (...n) => h.findIndex(x => n.includes(x)); const out = { ativos: [], proventos: [] };
  const iT = col('ticker'), iQ = col('qtd', 'quantidade'), iP = col('pm', 'precomedio'), iPr = col('preco', 'cotacao'), iD = col('data', 'datapagamento'), iV = col('total', 'valortotal'), iC = col('valor', 'valorcota'), iK = col('tipo');
  for (const r of rows.slice(1)) {
    const g = i => i >= 0 ? (r[i] || '').trim() : '', tk = g(iT).toUpperCase(); if (!tk) continue;
    const kind = g(iK).toLowerCase();
    if (iD >= 0 && g(iD) && (g(iV) || g(iC)) && !/posi/.test(kind)) { let d = g(iD); const m = d.match(/^(\d{2})\/(\d{2})\/(\d{4})$/); if (m) d = `${m[3]}-${m[2]}-${m[1]}`; out.proventos.push({ ticker: tk, data: d, total: g(iV) || undefined, valorCota: g(iV) ? undefined : g(iC), qtd: g(iQ) || undefined, tipo: /dividendo|jcp|rendimento/.test(kind) ? kind : undefined }); }
    else out.ativos.push({ ticker: tk, qtd: g(iQ), pm: g(iP), preco: g(iPr) });
  }
  return out;
}
function aplicarObj(j) {
  let nA = 0, nT = 0, nP = 0, nE = 0;
  const addAl = (t, d, n) => { S.custom.unshift({ id: Date.now() + Math.random(), ts: new Date().toISOString(), t: String(t).slice(0, 200), d: String(d || '').slice(0, 600), n: ['danger', 'warn', 'info', 'ok'].includes(n) ? n : 'info' }); nA++; };
  if (Array.isArray(j)) { const o = { alertas: [], ativos: [], proventos: [], eventos: [] }; j.forEach(x => { if (x.titulo || x.t) o.alertas.push(x); else if (x.data && (x.total != null || x.valor != null) && x.ticker) o.proventos.push(x); else if (x.ticker && x.webcast !== undefined) o.eventos.push(x); else if (x.ticker) o.ativos.push(x); }); j = o; }
  (j.alertas || []).forEach(a => addAl(a.titulo || a.t || a.title || 'Atualização do Maestri', a.texto || a.d || a.text, a.nivel || a.n));
  for (const u of j.ativos || []) {
    const tk = String(u.ticker || '').toUpperCase(); if (!tk) continue;
    let a = S.ativos.find(k => k.ticker.toUpperCase() === tk);
    if (!a) { const cl = u.classe || (/11$/.test(tk) ? 'fiis' : 'acoes'); if (!S.classes.some(c => c.id === cl)) continue; S.ativos.push(a = mk(tk, cl, u.setor || '—', 0, 0, null, cl === 'fiis' ? 13 : 10)); }
    if (u.perfil) a.perfil = /c[ií]cl/i.test(u.perfil) ? 'ciclica' : 'perene'; if (u.fisher) a.fisher = /forte/i.test(u.fisher) ? 'Forte' : /m[eé]d/i.test(u.fisher) ? 'Médio' : /fraco/i.test(u.fisher) ? 'Fraco' : null;
    for (const f of ['qtd', 'pm', 'nota', 'notaMax', 'teto', 'pvp', 'preco', 'justo', 'roic', 'evebit', 'vp', 'rec', 'naoRec', 'rendPago']) if (u[f] !== undefined && u[f] !== '' && num(u[f]) != null) a[f] = num(u[f]);
    if (u.status) a.status = normStatus(u.status); nT++;
  }
  for (const p of j.proventos || []) {
    const tk = String(p.ticker || '').toUpperCase(), a = S.ativos.find(k => k.ticker.toUpperCase() === tk), d = iso(p.data);
    let tot = num(p.total ?? p.valorTotal); if (tot == null && num(p.valorCota ?? p.valor) != null) tot = num(p.valorCota ?? p.valor) * (num(p.qtd) ?? (a ? a.qtd : 0));
    if (!a || !d || !(tot > 0)) continue; const tipo = String(p.tipo || 'DIVIDENDO').toUpperCase();
    if (S.proventos.some(x => x.ticker === a.ticker && x.data === d && x.tipo === tipo)) continue;
    S.proventos.push({ id: 'v' + Date.now() + Math.random().toString(36).slice(2, 6), ticker: a.ticker, data: d, total: +tot.toFixed(2), tipo, fonte: 'maestri' }); nP++;
  }
  for (const e of j.eventos || []) { const d = iso(e.data), tk = String(e.ticker || '').toUpperCase(); if (!d || !tk || S.eventos.some(x => x.ticker === tk && x.data === d && x.titulo === (e.titulo || 'Balanço'))) continue; S.eventos.push({ id: 'e' + Date.now() + Math.random().toString(36).slice(2, 5), ticker: tk, data: d, titulo: e.titulo || 'Balanço', webcast: e.webcast || '' }); nE++; }
  changed(); return `${nT} ativo(s), ${nP} provento(s), ${nE} evento(s), ${nA} alerta(s)`;
}
function aplicarMaestri(txt) {
  txt = (txt || '').trim(); if (!txt) return 'Nada para aplicar';
  let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (j && typeof j === 'object') return aplicarObj(j);
  const c = csvToObj(txt); if (c) return aplicarObj(c);
  return aplicarObj({ alertas: txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => ({ titulo: l.slice(0, 120), texto: l.length > 120 ? l : '', nivel: /venda|perda|urgente|🔴/i.test(l) ? 'danger' : /quarent|atenç|🟡/i.test(l) ? 'warn' : 'info' })) });
}
async function sincronizar(manual) {
  let u = S.settings.url; if (!u) { if (manual) toast('Configure a URL em ⚙'); return; }
  const m = u.match(/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/);
  if (m && !/output=|export/.test(u)) u = `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=csv`;
  const hd = S.settings.key ? { apikey: S.settings.key, Authorization: 'Bearer ' + S.settings.key } : {};
  try {
    const r = await fetch(u, { cache: 'no-store', headers: hd }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const t = await r.text(); let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0;
    if (!manual && S.ultSync && S.ultSync.h === h) return;
    const msg = aplicarMaestri(t); S.ultSync = { ts: new Date().toISOString(), msg, h }; save(); if (manual) toast('Sync: ' + msg); if (tab === 4) r4();
  } catch (e) { if (manual) toast('Falha na sync (URL/CORS/chave): ' + e.message); }
}


// ───────────────────────── NOTIFICAÇÕES / PWA ─────────────────────────
async function notify(title, body, tag, force) {
  if (!('Notification' in window) || Notification.permission !== 'granted') { if (force) toast('Ative as notificações primeiro'); return false; }
  try {
    const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null;
    if (reg) await reg.showNotification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag }); else new Notification(title, { body });
    return true;
  } catch (e) { if (force) toast('Não foi possível notificar'); return false; }
}
async function ativarNotif() {
  if (!('Notification' in window)) return toast('Navegador sem suporte');
  const p = await Notification.requestPermission();
  if (p === 'granted') {
    toast('Notificações ativadas ✔');
    try { const reg = await navigator.serviceWorker.ready; if ('periodicSync' in reg) await reg.periodicSync.register('hpp-check', { minInterval: 12 * 3600 * 1000 }); } catch (e) {}
    pushAlertsToSW();
  } else toast('Permissão negada');
  r4();
}
function pushAlertsToSW() {
  try {
    const crit = gerarAlertas().filter(a => a.n === 'danger' || a.n === 'warn' || a.notif).map(a => a.t);
    if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: 'alerts', alerts: crit });
  } catch (e) {}
}
async function alertasAoAbrir() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const d = today(); let n = 0;
  for (const a of gerarAlertas()) {
    if (a.n !== 'danger' && !a.notif) continue;
    if (S.notified[a.id] === d || n >= 3) continue;
    if (await notify(a.t, a.d, a.id)) { S.notified[a.id] = d; n++; }
  }
  save();
}


// ───────────────────────── COTAÇÕES ─────────────────────────
async function getJSON(u, ms = 15000) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(u, { cache: 'no-store', signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } finally { clearTimeout(t); } }
// Lote: /api/quote/T1,T2,...,T10 (1 requisição por até 10 tickers)
async function brapiBatch(tks, tok) {
  const base = 'https://brapi.dev/api/quote/' + tks.map(encodeURIComponent).join(','), tk = 'token=' + encodeURIComponent(tok);
  let err;
  for (const q of ['modules=summaryProfile,defaultKeyStatistics&dividends=true&', 'dividends=true&', '']) {
    try {
      const r = await fetch(base + '?' + q + tk, { cache: 'no-store' });
      if (r.status === 429) throw new Error('limite');
      if (r.status === 401 || r.status === 403) throw new Error('token');
      if (!r.ok) { err = new Error('HTTP ' + r.status); continue; }
      const j = await r.json(); if (Array.isArray(j.results) && j.results.length) return j.results;
    } catch (e) { if (e.message === 'limite' || e.message === 'token') throw e; err = e; }
  }
  throw err || new Error('sem dados');
}
async function brapiQuote(t, tok) {
  const base = 'https://brapi.dev/api/quote/' + encodeURIComponent(t), tk = 'token=' + encodeURIComponent(tok);
  let err;
  for (const q of ['modules=summaryProfile,defaultKeyStatistics&dividends=true&', 'dividends=true&', '']) {
    try {
      const r = await fetch(base + '?' + q + tk, { cache: 'no-store' });
      if (r.status === 429) throw new Error('limite');
      if (r.status === 401 || r.status === 403) throw new Error('token');
      if (!r.ok) { err = new Error('HTTP ' + r.status); continue; }
      const j = await r.json(); if (j.results && j.results[0]) return j.results[0];
    } catch (e) { if (e.message === 'limite' || e.message === 'token') throw e; err = e; }
  }
  throw err || new Error('sem dados');
}
function aplicarQuote(a, q) {
  const p = num(q.regularMarketPrice); if (!(p > 0)) throw new Error('preço inválido');
  a.preco = p; const pv = num(q.regularMarketPreviousClose); a.prev = pv > 0 ? pv : null;
  const ks = q.defaultKeyStatistics || {}, pb = num(ks.priceToBook); if (pb > 0) a.pvpAuto = pb;
  const eps = num(ks.trailingEps ?? q.earningsPerShare), bv = num(ks.bookValue) ?? (pb > 0 ? p / pb : null);
  a.graham = eps > 0 && bv > 0 ? Math.sqrt(22.5 * eps * bv) : null;
  const cd = (q.dividendsData && q.dividendsData.cashDividends) || [];
  if (cd.length) {
    const ds = cd.map(d => ({ t: String(d.label || d.type || 'DIVIDENDO').toUpperCase(), com: iso(d.lastDatePrior), pag: iso(d.paymentDate), v: num(d.rate) })).filter(d => d.pag && d.v > 0).sort((x, y) => y.pag.localeCompare(x.pag)).slice(0, 40);
    a.divs = ds; const lim = addMonths(today(), -12), s12 = ds.filter(d => d.pag >= lim && d.pag <= today()).reduce((s, d) => s + d.v, 0);
    a.dy = s12 > 0 ? s12 / p * 100 : null; a.d12 = s12;
  }
}
async function atualizarPrecos(manual) {
  if (atualizarPrecos.run) return; atualizarPrecos.run = true;
  const ok = [], fail = [], btn = $('#qGo'); if (btn) { btn.disabled = true; btn.textContent = '⏳ Atualizando…'; }
  try {
    if (navigator.onLine === false) { if (manual) toast('Offline — mantendo o último cache'); return; }
    try { let j; try { j = await getJSON('https://economia.awesomeapi.com.br/json/last/USD-BRL'); } catch (e) { j = await getJSON('https://economia.awesomeapi.com.br/last/USD-BRL'); } const fx = parseFloat(j.USDBRL.bid); if (!(fx > 0)) throw 0; S.fx = fx; ok.push('dólar'); } catch (e) { fail.push('dólar'); }
    const btc = S.ativos.find(a => a.ticker === 'BTC');
    if (btc && !btc.nota1) {
      try { let p; try { p = (await getJSON('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl')).bitcoin.brl; } catch (e) { p = parseFloat((await getJSON('https://economia.awesomeapi.com.br/json/last/BTC-BRL')).BTCBRL.bid); } if (!(p > 0)) throw 0; btc.preco = p; ok.push('BTC'); } catch (e) { fail.push('BTC'); }
    }
    for (const a of S.ativos.filter(k => k.classe === 'etfs')) {
      try {
        const j = await getJSON('https://corsproxy.io/?' + encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${a.ticker}`), 12000);
        const m = j.chart.result[0].meta, c = num(m.regularMarketPrice); if (!(c > 0)) throw 0;
        a.preco = c; const pv = num(m.chartPreviousClose ?? m.previousClose); a.prev = pv > 0 ? pv : null; ok.push(a.ticker); // preço em US$; o saldo em R$ = qtd × US$ × USD-BRL (S.fx)
      } catch (e) {
        try { const t = await (await fetch(`https://stooq.com/q/l/?s=${a.ticker.toLowerCase()}.us&f=sd2t2ohlcv&h&e=csv`, { cache: 'no-store' })).text(); const c = parseFloat(t.split('\n')[1].split(',')[6]); if (!(c > 0)) throw 0; a.preco = c; ok.push(a.ticker + ' (Stooq)'); } catch (e2) { fail.push(a.ticker + ' (manual)'); }
      }
    }
    const tok = S.settings.token;
    if (!tok) fail.push('B3 (falta token Brapi em ⚙)');
    else {
      const list = S.ativos.filter(k => (k.classe === 'acoes' || k.classe === 'fiis') && !/\s/.test(k.ticker)); let stop = null;
      for (let i = 0; i < list.length && !stop; i += 10) {
        if (i) await new Promise(r => setTimeout(r, 1200));
        const lote = list.slice(i, i + 10);
        try {
          const res = await brapiBatch(lote.map(a => a.ticker), tok), by = {}; res.forEach(q => by[String(q.symbol).toUpperCase()] = q);
          for (const a of lote) { const q = by[a.ticker.toUpperCase()]; try { if (!q) throw 0; aplicarQuote(a, q); ok.push(a.ticker); } catch (e) { fail.push(a.ticker); } }
        } catch (e) { if (e.message === 'limite' || e.message === 'token') stop = e.message; else lote.forEach(a => fail.push(a.ticker)); }
      }
      if (stop === 'limite') fail.push('limite da Brapi atingido — tente depois');
      if (stop === 'token') fail.push('token Brapi inválido');
    }
  } finally {
    atualizarPrecos.run = false;
    const msg = `${ok.length} atualizados` + (fail.length ? ` · falhas: ${fail.slice(0, 6).join(', ')}${fail.length > 6 ? '…' : ''}` : '');
    if (ok.length) S.ultCot = { ts: new Date().toISOString(), msg }; else if (S.ultCot) S.ultCot.msg += ' (última tentativa falhou)';
    changed(); if (manual) toast(msg.slice(0, 140));
  }
}


// ───────────────────────── INIT ─────────────────────────
function init() {
  S = load(); S.settings = { ...seed().settings, ...S.settings }; S.custom = S.custom || []; S.proventos = S.proventos || []; S.eventos = S.eventos || [];
  S.ativos.forEach(a => { for (const [k, v] of Object.entries({ pm: null, prev: null, pvpAuto: null, bazin: null, graham: null, justo: null, dy: null })) if (a[k] === undefined) a[k] = v; if (!a.divs) a.divs = []; }); S.notified = S.notified || {}; S.lembretes = S.lembretes || [];
  buildNav(); $('#gear').onclick = configurar;
  let t = 0; try { t = +localStorage.getItem('hpp_tab') || 0; } catch (e) {}
  go(clamp(t, 0, 4)); refreshHeader();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(pushAlertsToSW).catch(() => {});
  setTimeout(alertasAoAbrir, 1500);
  if (!S.ultCot || Date.now() - new Date(S.ultCot.ts) > 30 * 60 * 1000) setTimeout(() => atualizarPrecos(false), 2500);
  if (S.settings.url) { sincronizar(false); setInterval(() => sincronizar(false), 15 * 60 * 1000); }
  window.__hpp = { get S() { return S; }, resumo, plan, gerarAlertas, relatorio };
}
init();
})();
