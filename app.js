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
const today = () => new Date().toISOString().slice(0, 10);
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
  return { id: ticker, ticker, classe, setor, qtd, preco: qtd ? valor / qtd : null, nota, notaMax, teto: null, pvp: null, status: ST[0], moeda: 'BRL', ...ex };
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
    ativos: at, pareceres: [], custom: [], notified: {},
    lembretes: [{ id: 'l1', texto: 'Conferir notas BTG', dia: 5, ult: null }],
    settings: { capSetor: 15, minNota: 7, aporte: 1000, url: '' }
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
function score(a) {
  const nv = nNorm(a) * 10;
  const pv = a.pvp != null ? clamp((1.2 - a.pvp) * 20, -20, 20) : 0;
  const tm = a.teto ? clamp((a.teto - a.preco) / a.teto * 20, 0, 10) : 0;
  return nv + pv + tm;
}
function plan(A) {
  const R = resumo(), T = R.total, Tn = T + A;
  const cl = R.classes.map(x => ({ ...x, need: Math.max(0, x.c.meta / 100 * Tn - x.val), cap: Math.max(0, x.c.max / 100 * Tn - x.val), got: 0 }));
  let rem = A;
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
        else if (a.teto && a.preco > a.teto) r.reasons.push('acima do preço-teto (' + nf(a.teto) + ')');
        r.ok = !r.reasons.length; if (r.ok) r.score = score(a);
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
    if (a.teto && a.preco > a.teto) out.push({ id: 't-' + a.id, n: 'warn', t: `${a.ticker} acima do preço-teto`, d: `Preço ${nf(a.preco)} > teto ${nf(a.teto)}. Não comprar.` });
    if (a.nota == null && (a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis'))) out.push({ id: 'n-' + a.id, n: 'info', t: `${a.ticker}: sem Nota do Cerrado`, d: 'Preencha na aba 3 para entrar no ranking.' });
  }
  const d = new Date().getDate();
  for (const l of S.lembretes) out.push({ id: 'l-' + l.id, n: d === l.dia ? 'warn' : 'info', t: `Lembrete: ${l.texto}`, d: d === l.dia ? 'É hoje!' : `Todo dia ${l.dia} do mês.` });
  const rk = { danger: 0, warn: 1, info: 2, ok: 3 };
  return out.sort((a, b) => rk[a.n] - rk[b.n]);
}

// ───────────────────────── UI BASE ─────────────────────────
const TABS = [
  ['Carteira', 'M4 20V10M10 20V4M16 20v-8M22 20H2'],
  ['Aportar', 'M12 2v20M17 6.5C17 4.6 14.8 4 12 4S7 5 7 7.5 9.5 11 12 12s5 1.5 5 4.5S14.8 20 12 20s-5-.9-5-3'],
  ['Comitê', 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6'],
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
function renderTab(i) { [r1, r2, r3, r4][i](); }
function refreshHeader() {
  const R = resumo(); $('#hTotal').textContent = brl(R.total);
  const n = gerarAlertas().filter(a => a.n === 'danger' || a.n === 'warn').length + S.custom.length;
  const bd = $$('#nav .bd')[3]; if (bd) { bd.hidden = !n; bd.textContent = n; }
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
  $('#t1').innerHTML = `
  ${over.map(([s, p]) => `<div class="alert danger"><div><b>⚠ Setor ${esc(s)} em ${pc(p)} — acima do teto de ${cap}%</b><span>Não aportar mais neste setor.</span></div></div>`).join('')}
  <div class="card"><div class="row sp"><h2>Alocação atual</h2><span class="chip info">BR ${pc(100 - ext)} · Exterior ${pc(ext)}</span></div>
    <div class="donutw">${donut(R)}<div class="leg">${R.classes.map(x => `<div><i style="background:${COR[x.c.id]}"></i>${esc(x.c.nome)}<b>${pc(x.pct)}</b></div>`).join('')}</div></div></div>
  <div class="card"><h2>Atual vs. Banda <small class="mut">(escala 0–50%)</small></h2>${bars}
    <div class="sm mut">▮ faixa clara = banda · linha branca = meta · 🟢 dentro · 🟡 abaixo (priorizar aporte) · 🔴 acima (segurar)</div></div>
  <div class="card"><h2>Exposição por setor <small class="mut">(teto ${cap}% · linha vermelha)</small></h2>${sbars}</div>
  <div class="card"><h2>Cotações automáticas</h2><div class="row"><button class="btn" id="qGo">🔄 Atualizar preços agora</button><button class="btn ghost sm" id="qBtc">BTC: informar qtd real</button></div>
    <label style="margin-top:8px">Token brapi.dev (grátis) — ações e FIIs<input id="qTok" value="${esc(S.settings.token || '')}" placeholder="cole o token aqui"></label>
    <p class="sm mut" id="qSt">${S.ultCot ? 'Última atualização: ' + new Date(S.ultCot.ts).toLocaleString('pt-BR') + ' — ' + esc(S.ultCot.msg) : 'Ainda não atualizado.'}</p>
    <p class="sm mut">Automático: ações/FIIs (brapi), câmbio US$ e BTC (AwesomeAPI). <b>Manual:</b> Tesouro e preço em US$ dos ETFs (SPHQ/VOO).</p></div>
  <div class="card"><h2>Atualizar após compra</h2><div class="row">${S.classes.map(c => `<button class="btn ghost sm" data-ed="${c.id}">✎ ${esc(c.nome)}</button>`).join('')}</div>
    <h3>Backup</h3><div class="row"><button class="btn sm" id="bExp">⬇ Exportar JSON</button><button class="btn ghost sm" id="bImp">⬆ Importar JSON</button><button class="btn ghost sm" id="bRst">Restaurar padrão</button></div>
    <input type="file" id="fImp" accept="application/json,.json" hidden>
    <p class="sm mut">Dados ficam só neste aparelho (localStorage). Exporte o backup de vez em quando.</p></div>`;
  $$('[data-ed]').forEach(b => b.onclick = () => editClass(b.dataset.ed));
  $('#qGo').onclick = () => atualizarPrecos(true);
  $('#qTok').onchange = e => { S.settings.token = e.target.value.trim(); save(); };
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
    <div class="eg"><label>Qtd<input inputmode="decimal" data-f="qtd" value="${fin(a.qtd, 8)}"></label><label>Preço unit. (${sym(a)})<input inputmode="decimal" data-f="preco" value="${fin(a.preco, 4)}"></label><label>Valor total (${sym(a)})<input inputmode="decimal" data-f="valor" value="${fin((a.qtd || 0) * (a.preco || 0), 2)}"></label></div></div>`).join('');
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
      a.qtd = Math.max(0, q);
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
  $('#t2').innerHTML = `<div class="card"><h2>Motor de Aporte (Simulador CIO)</h2>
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
    return `<div class="buy"><div><b>${esc(a.ticker)}</b> <span class="mut sm">${esc(c.classe)}${a.setor !== '—' ? ' · ' + esc(a.setor) : ''}</span><div class="sm mut">${a.nota != null ? 'Nota ' + nf(a.nota, 1) + '/' + a.notaMax : ''}${a.pvp != null ? ' · P/VP ' + nf(a.pvp) : ''}${a.teto ? ' · teto ' + nf(a.teto) : ''}</div></div>
      <div style="text-align:right"><b>${qtxt}</b><div class="sm mut">${c.frac || a.nota1 ? '' : '@ ' + sym + ' ' + nf(a.preco) + ' = '}${a.nota1 ? '' : brl(c.valor)}</div></div></div>`;
  }).join('') : '<p class="mut">Nenhuma compra sugerida.</p>';
  const rk = ['acoes', 'fiis'].map(id => {
    const r = P.rank[id]; if (!r) return '';
    const nm = S.classes.find(c => c.id === id).nome;
    return `<h3>Ranking — ${nm}</h3>` + r.slice(0, 8).map((x, i) => `<div class="sm" style="padding:2px 0">${x.ok ? `<b>${i + 1}. ${esc(x.a.ticker)}</b> — score ${nf(x.score, 0)} (nota ${nf(nNorm(x.a), 1)}${x.a.pvp != null ? ', P/VP ' + nf(x.a.pvp) : ''})` : `<span class="mut">✕ ${esc(x.a.ticker)} — ${esc(x.reasons.join('; '))}</span>`}</div>`).join('');
  }).join('');
  $('#aOut').innerHTML = `
  <div class="card"><div class="kpi"><div><small>Patrimônio atual</small><b>${brl(P.T)}</b></div><div><small>Pós-aporte</small><b>${brl(P.Tn)}</b></div><div><small>Distribuído</small><b style="color:var(--ok)">${brl(P.gasto)}</b></div><div><small>Sobra (carregar)</small><b style="color:${P.sobra > .5 ? 'var(--warn)' : 'inherit'}">${brl(P.sobra)}</b></div></div></div>
  <div class="card"><h2>Distribuição por classe</h2><table><tr><th>Classe</th><th>Hoje</th><th>Banda</th><th>Aporte</th><th>Depois</th></tr>${clRows}</table></div>
  <div class="card"><h2>Compras sugeridas</h2>${comp}${P.notas.map(n => `<div class="alert warn" style="margin-top:8px"><div><span>${esc(n)}</span></div></div>`).join('')}${rk}</div>
  <div class="card"><div class="row"><button class="btn block" id="aCopy">📋 Copiar Relatório para o CIO (Maestre)</button><button class="btn ghost block" id="aApply">✔ Registrei estas compras — atualizar carteira</button></div>
  <p class="sm mut">Critério: classes abaixo da banda primeiro; dentro de Ações/FIIs → maior Nota do Cerrado + menor P/VP, só ativos Saudáveis, abaixo do preço-teto e respeitando o teto setorial. Ativos sem nota/preço ficam fora do ranking.</p></div>`;
  $('#aCopy').onclick = copiarRelatorio; $('#aApply').onclick = aplicarCompras;
}
function relatorio() {
  const P = lastPlan || plan(S.settings.aporte), R = resumo(), al = gerarAlertas().filter(a => a.n !== 'info' || a.id.startsWith('s-'));
  const L = [];
  L.push('📊 RELATÓRIO PARA O CIO (MAESTRE) — Holding Paulo Passos');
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
  P.compras.forEach(c => { const a = c.a; L.push(`- ${a.ticker} (${c.classe}${a.setor !== '—' ? '/' + a.setor : ''}): ${a.nota1 ? '' : (c.frac ? nf(c.un, 4) : c.un) + ' un. '}≈ ${brl(c.valor)}${a.nota != null ? ` | Nota ${nf(a.nota, 1)}/${a.notaMax}` : ''}${a.pvp != null ? ` | P/VP ${nf(a.pvp)}` : ''}${a.teto ? ` | Teto ${nf(a.teto)}` : ''}`); });
  L.push(`- Sobra não alocada: ${brl(P.sobra)}`);
  P.notas.forEach(n => L.push('  ⚠ ' + n));
  const fora = S.ativos.filter(a => a.status !== ST[0] || (a.teto && a.preco > a.teto));
  L.push('', '5) ATIVOS FORA DO RADAR');
  if (!fora.length) L.push('- nenhum'); fora.forEach(a => L.push(`- ${a.ticker}: ${a.status !== ST[0] ? a.status : 'acima do preço-teto'}`));
  const sn = S.ativos.filter(a => (a.classe === 'acoes' || a.classe === 'fiis') && a.nota == null);
  if (sn.length) L.push('', '6) SEM NOTA DO CERRADO: ' + sn.map(a => a.ticker).join(', '));
  if (S.pareceres.length) { L.push('', '7) ÚLTIMOS PARECERES (Bull vs Bear)'); S.pareceres.slice(0, 3).forEach(p => L.push(`- ${p.ticker}: ${p.concl || ''}\n  Bull: ${(p.bull || '').slice(0, 220)}\n  Bear: ${(p.bear || '').slice(0, 220)}`)); }
  L.push('', 'PEDIDO AO MAESTRE: valide a distribuição, confirme os rankings do Cerrado, aponte riscos (setor/liquidez) e diga se algum ativo deve entrar em Quarentena.');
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
  $('#t3').innerHTML = `<div class="card"><h2>Comitê & Diagrama do Cerrado</h2><div class="g2"><input id="q" type="search" placeholder="🔎 Buscar ticker, setor, status…" value="${esc(fq)}"><select id="qc"><option value="">Todas as classes</option>${S.classes.map(c => `<option value="${c.id}" ${fc === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></div></div>
    <div id="list"></div>
    <div class="card"><h2>Pareceres Bull vs. Bear</h2>
    <div class="g2"><label>Ativo<select id="pT"><option>Geral / Carteira</option>${opts}</select></label><label>Conclusão<input id="pC" placeholder="Comprar / Manter / Evitar…"></label></div>
    <label style="margin-top:8px">🐂 Bull (cole do Maestre)<textarea id="pB"></textarea></label><label style="margin-top:8px">🐻 Bear (cole do Maestre)<textarea id="pR"></textarea></label>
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
  $('#list').innerHTML = items.map(a => {
    const over = a.teto && a.preco > a.teto, sym = a.moeda === 'USD' ? 'US$' : 'R$';
    return `<div class="acard ${stCls(a.status)} ${over ? 'over' : ''}" data-id="${esc(a.id)}"><div class="ah"><b>${esc(a.ticker)}</b><span class="mut sm">${esc(cn(a.classe))}${a.setor !== '—' ? ' · ' + esc(a.setor) : ''}${a.alvo ? ' · lista-alvo' : ''}</span><span class="val">${a.qtd ? brl(vAt(a)) : 'sem posição'}</span></div>
    <div class="ag"><label>Nota<input inputmode="decimal" data-f="nota" value="${fin(a.nota, 2)}"></label><label>de<input inputmode="decimal" data-f="notaMax" value="${fin(a.notaMax, 0)}"></label><label>Preço-teto<input inputmode="decimal" data-f="teto" value="${fin(a.teto, 2)}"></label><label>P/VP<input inputmode="decimal" data-f="pvp" value="${fin(a.pvp, 2)}"></label></div>
    <div class="g2"><label>Preço atual (${sym})<input inputmode="decimal" data-f="preco" value="${fin(a.preco, 4)}"></label><label>Status de fundamento<select data-f="status">${ST.map(s => `<option ${s === a.status ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>${over ? '<div class="sm" style="color:var(--warn);margin-top:6px">⚠ Preço acima do teto</div>' : ''}</div>`;
  }).join('') || '<p class="mut">Nada encontrado.</p>';
  $$('#list [data-f]').forEach(inp => inp.onchange = () => {
    const a = S.ativos.find(k => k.id === inp.closest('.acard').dataset.id), f = inp.dataset.f;
    if (f === 'status') a.status = inp.value; else { const v = num(inp.value); if (f === 'notaMax') a.notaMax = v > 0 ? v : 10; else a[f] = v; }
    save(); lista(); refreshHeader(); pushAlertsToSW();
  });
}
function pareceres() {
  $('#pL').innerHTML = S.pareceres.map(p => `<div class="card" style="background:var(--card2)"><div class="row sp"><b>${esc(p.ticker)}</b><span class="sm mut">${new Date(p.ts).toLocaleDateString('pt-BR')} <button class="btn ghost sm" data-d="${p.id}">🗑</button></span></div>
    ${p.concl ? `<span class="chip info">${esc(p.concl)}</span>` : ''}${p.bull ? `<div class="bull">🐂 ${esc(p.bull)}</div>` : ''}${p.bear ? `<div class="bear">🐻 ${esc(p.bear)}</div>` : ''}</div>`).join('') || '<p class="mut sm">Nenhum parecer salvo ainda.</p>';
  $$('#pL [data-d]').forEach(b => b.onclick = () => { if (confirm('Apagar parecer?')) { S.pareceres = S.pareceres.filter(p => p.id != b.dataset.d); save(); pareceres(); } });
}

// ───────────────────────── ABA 4 ─────────────────────────
function r4() {
  const al = gerarAlertas(), perm = 'Notification' in window ? Notification.permission : 'unsupported';
  const ic = { danger: '🔴', warn: '🟡', info: '🔵', ok: '🟢' };
  const feed = [...S.custom.map(c => ({ ...c, custom: true })), ...al].map(a => `<div class="alert ${a.n}"><span style="font-size:14px">${ic[a.n] || '🔵'}</span><div><b>${esc(a.t)}</b>${a.d ? `<span>${esc(a.d)}</span>` : ''}${a.custom ? `<span style="font-size:11px">Maestre · ${new Date(a.ts).toLocaleString('pt-BR')}</span>` : ''}</div>${a.custom ? `<button class="x" data-c="${a.id}">✕</button>` : ''}</div>`).join('');
  $('#t4').innerHTML = `<div class="card"><h2>Feed de alertas</h2>${feed || '<p class="mut">Tudo em ordem.</p>'}</div>
  <div class="card"><h2>Notificações no Android</h2><p class="sm mut">Status: <b>${perm === 'granted' ? '✅ ativadas' : perm === 'denied' ? '⛔ bloqueadas (libere nas configurações do site)' : perm === 'unsupported' ? 'não suportado neste navegador' : 'desativadas'}</b></p>
    <div class="row"><button class="btn" id="nOn">🔔 Ativar notificações</button><button class="btn ghost" id="nTest">Testar</button></div>
    <p class="sm mut">Funciona com o app instalado (Chrome → ⋮ → “Instalar app”). Alertas críticos disparam ao abrir o app e, no Chrome Android, em verificações periódicas em segundo plano (o Android decide a frequência). Push do servidor exige um servidor próprio com chaves VAPID — o app já está pronto para receber (<code>push</code> no service worker).</p></div>
  <div class="card"><h2>Atualizações do Maestre</h2>
    <label>Cole aqui (texto livre, uma linha = um alerta; ou JSON)<textarea id="mT" placeholder='{"alertas":[{"titulo":"…","texto":"…","nivel":"warn"}],"ativos":[{"ticker":"ITSA4","nota":9.5,"teto":11,"pvp":1.1,"status":"Quarentena"}]}'></textarea></label>
    <button class="btn block" id="mA" style="margin-top:8px">Aplicar atualização</button>
    <h3>Webhook / URL de atualização (GET JSON)</h3><div class="row" style="flex-wrap:nowrap"><input id="mU" placeholder="https://… (precisa permitir CORS)" value="${esc(S.settings.url)}"><button class="btn ghost sm" id="mF">Buscar</button></div>
    <p class="sm mut">O app consulta a URL ao abrir e a cada 15 min enquanto aberto. Um navegador não recebe webhook direto — publique o JSON numa URL e o app busca.</p></div>
  <div class="card"><h2>Lembretes mensais</h2>${S.lembretes.map(l => `<div class="row sp" style="margin-bottom:6px"><span>${esc(l.texto)} <span class="mut sm">· dia ${l.dia}</span></span><button class="btn ghost sm" data-l="${l.id}">🗑</button></div>`).join('')}
    <div class="g2" style="margin-top:8px"><input id="lT" placeholder="Novo lembrete"><input id="lD" inputmode="numeric" placeholder="Dia do mês (1–28)"></div><button class="btn ghost block" id="lA" style="margin-top:6px">Adicionar lembrete</button></div>`;
  $$('[data-c]').forEach(b => b.onclick = () => { S.custom = S.custom.filter(c => c.id != b.dataset.c); changed(); });
  $('#nOn').onclick = ativarNotif; $('#nTest').onclick = () => notify('Teste — Holding Paulo Passos', 'Notificações funcionando ✔', 'teste', true);
  $('#mA').onclick = () => { const n = aplicarMaestre($('#mT').value); toast(n); };
  $('#mF').onclick = () => buscarURL(true);
  $('#mU').onchange = e => { S.settings.url = e.target.value.trim(); save(); };
  $('#lA').onclick = () => { const t = $('#lT').value.trim(), d = Math.round(num($('#lD').value)); if (!t || !(d >= 1 && d <= 31)) return toast('Informe texto e dia (1–31)'); S.lembretes.push({ id: 'l' + Date.now(), texto: t, dia: d, ult: null }); changed(); };
  $$('[data-l]').forEach(b => b.onclick = () => { S.lembretes = S.lembretes.filter(l => l.id !== b.dataset.l); changed(); });
}
function normStatus(s) { s = String(s || '').toLowerCase(); return s.includes('quarent') ? ST[1] : s.includes('perda') || s.includes('venda') ? ST[2] : ST[0]; }
function aplicarMaestre(txt) {
  txt = (txt || '').trim(); if (!txt) return 'Nada para aplicar';
  let nA = 0, nT = 0;
  const addAl = (t, d, n) => { S.custom.unshift({ id: Date.now() + Math.random(), ts: new Date().toISOString(), t: String(t).slice(0, 200), d: String(d || '').slice(0, 600), n: ['danger', 'warn', 'info', 'ok'].includes(n) ? n : 'info' }); nA++; };
  let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (j && typeof j === 'object') {
    const als = Array.isArray(j) ? j : j.alertas || [];
    als.forEach(a => addAl(a.titulo || a.t || a.title || 'Atualização do Maestre', a.texto || a.d || a.text, a.nivel || a.n));
    (j.ativos || []).forEach(u => {
      const a = S.ativos.find(k => k.ticker.toUpperCase() === String(u.ticker || '').toUpperCase()); if (!a) return;
      for (const f of ['nota', 'notaMax', 'teto', 'pvp', 'preco']) if (u[f] != null && num(u[f]) != null) a[f] = num(u[f]);
      if (u.status) a.status = normStatus(u.status); nT++;
    });
  } else txt.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => addAl(l.slice(0, 120), l.length > 120 ? l : '', /venda|perda|urgente|🔴/i.test(l) ? 'danger' : /quarent|atenç|🟡/i.test(l) ? 'warn' : 'info'));
  changed(); return `${nA} alerta(s) e ${nT} ativo(s) atualizados`;
}
async function buscarURL(manual) {
  const u = ($('#mU') && $('#mU').value.trim()) || S.settings.url; if (!u) { if (manual) toast('Informe a URL'); return; }
  S.settings.url = u; save();
  try { const r = await fetch(u, { cache: 'no-store' }); if (!r.ok) throw 0; const t = await r.text(); const key = 'hpp_last_remote'; if (!manual && localStorage.getItem(key) === t) return; localStorage.setItem(key, t); toast(aplicarMaestre(t)); }
  catch (e) { if (manual) toast('Falha ao buscar (URL/CORS)'); }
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
    const crit = gerarAlertas().filter(a => a.n === 'danger' || a.n === 'warn').map(a => a.t);
    if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: 'alerts', alerts: crit });
  } catch (e) {}
}
async function alertasAoAbrir() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const d = today(); let n = 0;
  for (const a of gerarAlertas()) {
    if (a.n !== 'danger' && !(a.n === 'warn' && a.id.startsWith('l-'))) continue;
    if (S.notified[a.id] === d || n >= 3) continue;
    if (await notify(a.t, a.d, a.id)) { S.notified[a.id] = d; n++; }
  }
  save();
}


// ───────────────────────── COTAÇÕES ─────────────────────────
async function getJSON(u) { const r = await fetch(u, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
async function atualizarPrecos(manual) {
  const ok = [], fail = [];
  const set = (a, p) => { if (p > 0 && Number.isFinite(p)) { a.preco = p; ok.push(a.ticker); } else fail.push(a.ticker); };
  const tok = S.settings.token;
  try {
    const j = await getJSON('https://economia.awesomeapi.com.br/json/last/USD-BRL,BTC-BRL');
    const fx = parseFloat(j.USDBRL && j.USDBRL.bid); if (fx > 0) { S.fx = fx; ok.push('câmbio'); } else fail.push('câmbio');
    const btc = S.ativos.find(a => a.ticker === 'BTC'), pb = parseFloat(j.BTCBRL && j.BTCBRL.bid);
    if (btc && !btc.nota1) set(btc, pb);
  } catch (e) { fail.push('câmbio/BTC'); }
  if (!tok) fail.push('ações/FIIs (falta token brapi)');
  else for (const a of S.ativos.filter(k => k.classe === 'acoes' || k.classe === 'fiis')) {
    try { const j = await getJSON(`https://brapi.dev/api/quote/${encodeURIComponent(a.ticker)}?token=${encodeURIComponent(tok)}`); set(a, j.results && j.results[0] && j.results[0].regularMarketPrice); }
    catch (e) { fail.push(a.ticker); }
  }
  const msg = `${ok.length} atualizados` + (fail.length ? ` · falhas: ${fail.join(', ')}` : '');
  S.ultCot = { ts: new Date().toISOString(), msg }; changed();
  if (manual) toast(msg.slice(0, 120));
}

// ───────────────────────── INIT ─────────────────────────
function init() {
  S = load(); S.settings = { ...seed().settings, ...S.settings }; S.custom = S.custom || []; S.notified = S.notified || {}; S.lembretes = S.lembretes || [];
  buildNav();
  let t = 0; try { t = +localStorage.getItem('hpp_tab') || 0; } catch (e) {}
  go(clamp(t, 0, 3)); refreshHeader();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(pushAlertsToSW).catch(() => {});
  setTimeout(alertasAoAbrir, 1500);
  if (!S.ultCot || Date.now() - new Date(S.ultCot.ts) > 30 * 60 * 1000) setTimeout(() => atualizarPrecos(false), 2500);
  if (S.settings.url) { buscarURL(false); setInterval(() => buscarURL(false), 15 * 60 * 1000); }
  window.__hpp = { get S() { return S; }, resumo, plan, gerarAlertas, relatorio };
}
init();
})();
