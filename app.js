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
const isAcao = a => a.classe === 'acoes', isFII = a => a.classe === 'fiis';
// ── CAMPOS CANÔNICOS ────────────────────────────────────────────────────────────────────────
// REGRA DA CASA: todo número de valuation (P/L, P/VP, DCF, preço máx., Bazin, Graham, DY, ROE, cobertura...) é calculado
// UMA ÚNICA VEZ pelo valuation.ps1 e lido daqui de carteira_dados.json (a.val). O frontend NUNCA recalcula nem sobrescreve
// esses campos (nem com cotações da Brapi). Ativo sem a.val (ex.: lista-alvo manual) mostra "—".
const KV = a => (a.val && typeof a.val === 'object') ? a.val : {};
const KP = a => KV(a).premissas || {};
const pvEf = a => KV(a).pvp ?? null;
const perfilOf = a => a.perfil || (a.setor === 'Commodity' ? 'ciclica' : 'perene');
const yAlvo = a => KP(a).yBazin ?? (perfilOf(a) === 'ciclica' ? S.settings.bazinCic : S.settings.bazinPer);
const bazinOf = a => isAcao(a) ? (KV(a).bazin ?? null) : null;
const tetoEf = a => a.teto ?? null;
const grahamMg = a => isAcao(a) ? (KV(a).margemGraham ?? null) : null;
// FIIs: recorrência + duplo P/VP (tudo vem pronto do motor)
const rendPago = a => a.rendPago ?? KP(a).pagoMensal ?? null;
const yRec = a => KV(a).dyRec ?? null;
const pFFO = a => KV(a).pffo ?? null;
const cobertura = a => KV(a).cobertura != null ? KV(a).cobertura / 100 : null;
const descoberto = a => KV(a).coberto === false;
// Preço: a.preco = base do Comitê (é o preço usado em TODO o valuation). a.precoVivo = cotação ao vivo, só p/ patrimônio e variação do dia.
const px = a => (a.precoVivo > 0 ? a.precoVivo : a.preco);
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
const COR = { acoes: '#60A5FA', fiis: '#A78BFA', tesouro: '#2DD4BF', etfs: '#F472B6', cripto: '#FB923C', caixa: '#94A3B8' };

// ───────────────────────── ESTADO INICIAL ─────────────────────────
// Fallback offline: posição BTG de 01/12/2026. Ao abrir online, carteira_dados.json (gerado pelo valuation.ps1) sobrescreve tudo.
const SPH = 55.84, VOOv = 25.78; // valores em US$
const FX0 = 5.5803;
function mk(ticker, classe, setor, qtd, valor, nota, notaMax = 10, ex = {}) {
  return { id: ticker, ticker, classe, setor, qtd, preco: qtd ? valor / qtd : null, nota, notaMax, teto: null, pvp: null, status: ST[0], moeda: 'BRL', pm: null, prev: null, pvpAuto: null, bazin: null, graham: null, justo: null, dy: null, divs: [], ...ex };
}
function seed() {
  const acoes = [['KLBN4', 'Papel e Celulose', 130, 436.80, 3.52], ['CMIG4', 'Energia Elétrica', 30, 343.20, 9.99], ['BBAS3', 'Bancos', 20, 340.80, 16.92], ['WEGE3', 'Bens de Capital', 6, 300.66, 46.13],
    ['ITSA4', 'Bancos', 6, 85.68, 14.66], ['ABEV3', 'Bebidas', 5, 80.05, 15.59], ['BBDC3', 'Bancos', 5, 72.45, 16.71], ['VALE3', 'Mineração', 1, 58.19, 61.80],
    ['EGIE3', 'Energia Elétrica', 2, 53.50, 29.80], ['FLRY3', 'Saúde', 2, 47.92, 23.98], ['PSSA3', 'Seguros', 1, 44.77, 48.29], ['PETR4', 'Petróleo e Gás', 1, 42.04, 52.70],
    ['BBSE3', 'Seguros', 1, 37.22, 41.20], ['SAPR4', 'Saneamento', 5, 34.30, 6.70], ['ALUP4', 'Energia Elétrica', 2, 22.20, 10.77]];
  const fiis = [['RBVA11', 'Renda Urbana', 20, 161.20, 8.59], ['KNRI11', 'Híbrido', 1, 152.32, 156.06], ['HGLG11', 'Logística', 1, 145.50, 147.17], ['JSRE11', 'Lajes Corporativas', 2, 119.90, 62.52],
    ['HGRE11', 'Lajes Corporativas', 1, 114.21, 117.79], ['LVBI11', 'Logística', 1, 102.43, 97.05], ['BTLG11', 'Logística', 1, 99.38, 99.38], ['PMLL11', 'Shoppings', 1, 98.26, 105.00],
    ['HSLG11', 'Logística', 1, 76.21, 83.02], ['HGBS11', 'Shoppings', 4, 70.96, 18.19], ['ALZR11', 'Renda Urbana', 4, 39.80, 9.95]];
  const cic = new Set(['KLBN4', 'VALE3', 'PETR4']);
  const at = [
    ...acoes.map(a => mk(a[0], 'acoes', a[1], a[2], a[3], null, 10, { pm: a[4], perfil: cic.has(a[0]) ? 'ciclica' : 'perene' })),
    ...fiis.map(a => mk(a[0], 'fiis', a[1], a[2], a[3], null, 13, { pm: a[4] })),
    mk('Tesouro IPCA+ 2032', 'tesouro', '—', 0.23, 726.98, null, 10, { id: 'TD-IPCA2032', pm: 713.05 / 0.23 }),
    mk('SPHQ', 'etfs', '—', 0.67138758, SPH, null, 10, { moeda: 'USD', pm: 58 / 0.67138758 }), mk('VOO', 'etfs', '—', 0.03814158, VOOv, null, 10, { moeda: 'USD', pm: 28 / 0.03814158 }),
    mk('BTC', 'cripto', '—', 0.0002158, 73.17, null, 10, { pm: 97.03 / 0.0002158 }),
    mk('Caixa BTG', 'caixa', '—', 1, 267.28, null, 10, { id: 'CAIXA' }), mk('Proventos em trânsito', 'caixa', '—', 1, 10.84, null, 10, { id: 'TRANSITO' })
  ];
  return {
    v: 1, fx: FX0,
    classes: [
      { id: 'acoes', nome: 'Ações BR', meta: 30, min: 25, max: 35 }, { id: 'tesouro', nome: 'Renda Fixa', meta: 25, min: 20, max: 30 },
      { id: 'etfs', nome: 'Internacional', meta: 22, min: 17, max: 27 }, { id: 'fiis', nome: 'FIIs', meta: 20, min: 16, max: 24 },
      { id: 'cripto', nome: 'Bitcoin', meta: 3, min: 2, max: 4 }, { id: 'caixa', nome: 'Caixa / Trânsito', meta: 0, min: 0, max: 10 }],
    ativos: at, pareceres: [], custom: [], notified: {}, proventos: [], eventos: [],
    lembretes: [{ id: 'l1', texto: 'Conferir notas BTG', dia: 5, ult: null }],
    settings: { capSetor: 15, capAtivo: 10, minNota: 7, aporte: 1000, url: '', key: '', token: '', bazinPer: 6, bazinCic: 8 }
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
const vAt = a => (a.qtd || 0) * (px(a) || 0) * (a.moeda === 'USD' ? S.fx : 1);
const pBRL = a => (px(a) || 0) * (a.moeda === 'USD' ? S.fx : 1);
const nNorm = a => a.nota == null ? null : a.nota / (a.notaMax || 10) * 10;
function resumo() {
  const classes = S.classes.map(c => ({ c, val: 0, pct: 0, st: '' }));
  const byId = Object.fromEntries(classes.map(x => [x.c.id, x]));
  const setores = {}, det = { acoes: {}, fiis: {} }; let total = 0;
  for (const a of S.ativos) {
    const v = vAt(a); total += v;
    if (byId[a.classe]) byId[a.classe].val += v;
    if (a.setor && a.setor !== '—') setores[a.setor] = (setores[a.setor] || 0) + v;
    if ((a.classe === 'acoes' || a.classe === 'fiis') && a.setor && a.setor !== '—' && v > 0) {   // detalhe por classe → setor → ativos (Ações e FIIs NUNCA misturados na exibição)
      const g = det[a.classe][a.setor] || (det[a.classe][a.setor] = { val: 0, ativos: [] });
      g.val += v; g.ativos.push({ a, v });
    }
  }
  for (const x of classes) { x.pct = total ? x.val / total * 100 : 0; x.st = x.pct < x.c.min ? 'abaixo' : x.pct > x.c.max ? 'acima' : 'dentro'; }
  return { total, classes, setores, byId, det };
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
function nivelTxt(n, a) { return n === 1 ? (a && a.classe === 'fiis' ? 'Nível 1 (P/VP ≤ 1,00)' : 'Nível 1 (Abaixo do Teto)') : n === 2 ? 'Nível 2 (Qualidade Plausível)' : 'Bloqueio total (Nível 0)'; }
function consTxt(a) { const c = a.val && a.val.consenso; return c && c.racional ? `Comitê: teto ${nf(c.tetoExposicaoPct != null ? c.tetoExposicaoPct : (S.settings.capAtivo || 10), 1)}% — ${c.racional}` : ''; }
function plan(A) { // fonte unica: motor_aporte.js (pos-aporte, cascata Nivel 0/1/2); o app so renderiza
  return MotorAporte.planoAporte({ ativos: S.ativos, classes: S.classes, fx: S.fx, settings: S.settings, aporte: A, estrito: !!S.settings.estrito });
}
// ───────────────────────── ALERTAS ─────────────────────────
// Texto do aviso de provento: yield sobre a cotação do momento e sobre o preço médio (Yield on Cost).
function detalheProv(i) {
  const a = i.a, preco = px(a), mo = a.moeda === 'USD' ? 'US$ ' : 'R$ ';
  const partes = [`${mo}${nf(i.v, 4)} por cota/ação (${i.st}${ehJCP(i.tipo) ? '; JCP: líquido de 15% de IR no total' : ''})`];
  const fii = a.classe === 'fiis' || i.tipo === 'RENDIMENTO';
  if (preco > 0) {
    const y = i.v / preco * 100;
    partes.push(`Dividend yield: ${nf(y, 2)}% sobre a cotação atual de ${mo}${nf(preco)}` + (fii ? ` (≈ ${nf(y * 12, 1)}% a.a. se mantido)` : ''));
  }
  if (a.pm > 0) {
    const yc = i.v / a.pm * 100;
    partes.push(`Yield on Cost: ${nf(yc, 2)}% sobre o seu preço médio de ${mo}${nf(a.pm)}` + (fii ? ` (≈ ${nf(yc * 12, 1)}% a.a.)` : ''));
  } else partes.push('Yield on Cost indisponível: informe o preço médio (aba 1).');
  return partes.join('\n');
}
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
  const capA = S.settings.capAtivo > 0 ? S.settings.capAtivo : 100;
  for (const a of S.ativos) {
    if ((a.classe === 'acoes' || a.classe === 'fiis') && R.total > 0) {
      const p = vAt(a) / R.total * 100;
      if (p > capA) out.push({ id: 'ca-' + a.id, n: 'danger', t: `${a.ticker} em ${pc(p)} — acima do teto de ${capA}% por ativo`, d: 'Não aportar mais neste ativo.' });
      else if (p > capA * 0.85) out.push({ id: 'ca-' + a.id, n: 'info', t: `${a.ticker} em ${pc(p)} — perto do teto de ${capA}% por ativo`, d: '' });
    }
    if (a.status === ST[2]) out.push({ id: 'f-' + a.id, n: 'danger', t: `${a.ticker}: Perda de Fundamento — Avaliar Venda`, d: 'Peça parecer Bull vs Bear ao Comitê.' });
    else if (a.status === ST[1]) out.push({ id: 'q-' + a.id, n: 'warn', t: `${a.ticker} em Quarentena`, d: 'Bloqueio total: risco real (quebra, fraude, prejuízo crônico ou governança terminal) até o Comitê revisar.' });
    if (tetoEf(a) && a.preco > tetoEf(a)) out.push({ id: 't-' + a.id, n: 'warn', t: `${a.ticker} acima do preço-teto`, d: `Preço ${nf(a.preco)} > teto ${nf(tetoEf(a))}. Não comprar.` });
    if (isFII(a) && a.qtd > 0 && descoberto(a)) out.push({ id: 'c-' + a.id, n: 'warn', t: `${a.ticker}: dividendo não coberto pelo recorrente (${nf(cobertura(a) * 100, 0)}%)`, d: 'Parte do rendimento é não recorrente (ganho de capital/giro de CRI).' });
    if (a.nota == null && (a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis'))) out.push({ id: 'n-' + a.id, n: 'info', t: `${a.ticker}: sem Nota do Cerrado`, d: 'Preencha na aba 3 para entrar no ranking.' });
  }
  const PV = provCalc();
  // Anúncio de provento (dividendo, JCP ou rendimento): avisa UMA vez, assim que aparece, sem esperar o pagamento
  for (const i of PV.items) { if (i.st !== 'Anunciado') continue; const id = 'an-' + i.ticker + '-' + i.pag + '-' + i.v; if (S.notified[id]) continue; const dd = daysTo(i.pag); out.push({ id, n: 'ok', notif: true, t: `${i.ticker}: ${i.tipo.toLowerCase()} anunciado — ${brl(i.total)}, paga ${dd <= 0 ? 'hoje' : 'em ' + dd + ' dia(s)'}`, d: detalheProv(i) }); }
  for (const i of PV.items) { const dd = daysTo(i.pag); if (dd >= 0 && dd <= 3) out.push({ id: 'p-' + i.ticker + i.pag, n: 'ok', notif: dd === 0, t: `${i.ticker}: ${i.tipo.toLowerCase()} ${dd === 0 ? 'cai hoje' : 'em ' + dd + ' dia(s)'} — ${brl(i.total)}`, d: detalheProv(i) }); }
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
// Exposição por setor, SEPARADA por classe (Ações × FIIs). Toque no setor para ver os ativos e as porcentagens.
// Dois limites: teto do SETOR (capSetor, % do patrimônio total; a política soma Ações+FIIs do mesmo setor) e teto por ATIVO (capAtivo, % do patrimônio total).
function setorCard(R, cls, titulo) {
  const capS = S.settings.capSetor, capA = S.settings.capAtivo > 0 ? S.settings.capAtivo : 100, T = R.total || 1;
  const cor = (p, lim) => p > lim ? 'bad' : p > lim * .85 ? 'warn' : 'ok';
  const bar = (p, lim, max) => `<div class="track" style="height:10px"><div class="fill c-${cor(p, lim)}" style="top:2px;bottom:2px;width:${clamp(p / max * 100, 0, 100)}%"></div><div class="cap" style="left:${clamp(lim / max * 100, 0, 100)}%"></div></div>`;
  const classe = R.classes.find(x => x.c.id === cls), totCl = classe ? classe.val : 0;
  const lista = Object.entries(R.det[cls]).sort((x, y) => y[1].val - x[1].val);
  const body = lista.map(([s, g]) => {
    const pS = (R.setores[s] || g.val) / T * 100;          // regra da política: soma de Ações + FIIs do mesmo setor
    const pCl = g.val / T * 100;                            // só desta classe
    const nota = Math.abs(pS - pCl) > 0.05 ? ` <span class="mut sm">(com a outra classe: ${pc(pS)})</span>` : '';
    const ativos = g.ativos.slice().sort((x, y) => y.v - x.v).map(({ a, v }) => {
      const p = v / T * 100;
      return `<div style="padding:6px 0;border-top:1px solid rgba(255,255,255,.06)"><div class="row sp sm"><span><b>${esc(a.ticker)}</b> <span class="mut">${brl(v)} · ${pc(v / g.val * 100)} do setor</span></span><span class="chip ${cor(p, capA)}">${pc(p)} <small>/ teto ${capA}%</small></span></div>${bar(p, capA, Math.max(capA * 1.6, p * 1.1))}</div>`;
    }).join('');
    return `<details style="margin-bottom:8px"><summary style="cursor:pointer;list-style:none"><div class="bar" style="margin:0"><div class="bh"><span>${esc(s)} <small class="mut">· ${g.ativos.length} ativo(s) ▾</small></span><span class="chip ${cor(pS, capS)}">${pc(pCl)} <small>/ teto ${capS}%</small></span></div>${bar(pS, capS, 20)}</div></summary>
      <div style="margin:6px 0 2px 6px">${ativos}<div class="sm mut" style="margin-top:6px">Setor: ${brl(g.val)} (${pc(pCl)} do patrimônio total)${nota}</div></div></details>`;
  }).join('');
  return `<div class="card"><div class="row sp"><h2>${titulo}</h2><span class="chip info">${brl(totCl)} · ${pc(totCl / T * 100)}</span></div>
    <div class="sm mut" style="margin-bottom:8px">Teto do setor ${capS}% · teto por ativo ${capA}% do patrimônio · linha = teto · toque no setor para ver os ativos</div>${body || '<p class="mut sm">Sem posições.</p>'}</div>`;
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
  ${setorCard(R, 'acoes', 'Ações BR por setor')}
  ${setorCard(R, 'fiis', 'FIIs por setor')}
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
    <label class="sm" style="display:flex;gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="aStr" ${S.settings.estrito ? 'checked' : ''}> Modo estrito da política (sem Nível 2 acima do teto; a sobra fica em caixa)</label><button class="btn block" id="aGo">Calcular distribuição</button></div><div id="aOut"></div>`;
  $('#aGo').onclick = calcular; calcular();
}
function calcular() {
  const A = num($('#aIn').value);
  if (A == null || A < 0) { $('#aOut').innerHTML = '<div class="alert warn"><div><b>Digite um valor de aporte válido.</b></div></div>'; return; }
  S.settings.estrito = !!$('#aStr').checked; S.settings.aporte = A; S.settings.minNota = num($('#aMin').value) ?? 7; S.settings.capSetor = num($('#aCap').value) ?? 15; save();
  const P = lastPlan = plan(A);
  const clRows = P.cl.map(x => `<tr><td>${esc(x.c.nome)}</td><td>${pc(x.pct)}</td><td style="color:var(--${stColor(x.st) === 'ok' ? 'ok' : stColor(x.st)})">${x.st === 'dentro' ? 'ok' : x.st}</td><td><b>${brl(x.apl)}</b></td><td>${pc(x.posPct)}</td></tr>`).join('');
  const comp = P.compras.length ? P.compras.map(c => {
    const a = c.a, sym = a.moeda === 'USD' ? 'US$' : 'R$', qtxt = a.nota1 ? brl(c.valor) : (c.frac ? nf(c.un, 4) : c.un) + ' un.';
    return `<div class="buy"><div><b>${esc(a.ticker)}</b> <span class="mut sm">${esc(c.classe)}${a.setor !== '—' ? ' · ' + esc(a.setor) : ''} · ${nivelTxt(c.nivel, a)}</span><div class="sm mut">${a.nota != null ? 'Nota ' + nf(a.nota, 1) + '/' + a.notaMax : ''}${pvEf(a) != null ? ' · P/VP ' + nf(pvEf(a)) : ''}${tetoEf(a) ? ' · teto ' + nf(tetoEf(a)) : ''}${escolas(a) ? '<br>' + escolas(a) : ''}${consTxt(a) ? '<br><i>' + esc(consTxt(a)) + '</i>' : ''}</div></div>
      <div style="text-align:right"><b>${qtxt}</b><div class="sm mut">${c.frac || a.nota1 ? '' : '@ ' + sym + ' ' + nf(px(a)) + ' = '}${a.nota1 ? '' : brl(c.valor)}</div></div></div>`;
  }).join('') : '<p class="mut">Nenhuma compra sugerida.</p>';
  const rk = ['acoes', 'fiis'].map(id => {
    const r = P.rank[id]; if (!r) return '';
    const nm = S.classes.find(c => c.id === id).nome;
    return `<h3>Ranking — ${nm}</h3>` + r.map((x, i) => `<div class="sm" style="padding:2px 0">${x.ok ? `<b>${i + 1}. ${esc(x.a.ticker)}</b> — ${nivelTxt(x.nivel, x.a)} · teto ${nf(x.tetoPct, 1)}% · Nota Final ${nf(x.score, 2)} (Cerrado ${nf(nNorm(x.a), 1)}${pvEf(x.a) != null ? ', P/VP ' + nf(pvEf(x.a)) : ''})${escolas(x.a) ? ' — ' + escolas(x.a) : ''}` : `<span class="mut">✕ ${esc(x.a.ticker)} — ${esc(x.reasons.join('; '))}</span>`}</div>`).join('');
  }).join('');
  $('#aOut').innerHTML = `
  <div class="card"><div class="kpi"><div><small>Patrimônio atual</small><b>${brl(P.T)}</b></div><div><small>Pós-aporte</small><b>${brl(P.Tn)}</b></div><div><small>Caixa liberado</small><b>${brl(P.caixa)}</b></div><div><small>Distribuído</small><b style="color:var(--ok)">${brl(P.gasto)}</b></div><div><small>Sobra (carregar)</small><b style="color:${P.sobra > .5 ? 'var(--warn)' : 'inherit'}">${brl(P.sobra)}</b></div></div></div>
  <div class="card"><h2>Distribuição por classe</h2><table><tr><th>Classe</th><th>Hoje</th><th>Banda</th><th>Aporte</th><th>Depois</th></tr>${clRows}</table></div>
  <div class="card"><h2>Compras sugeridas</h2>${comp}${P.notas.map(n => `<div class="alert warn" style="margin-top:8px"><div><span>${esc(n)}</span></div></div>`).join('')}${rk}</div>
  <div class="card"><div class="row"><button class="btn block" id="aCopy">📋 Copiar Resumo para o Maestri</button><button class="btn ghost block" id="aApply">✔ Registrei estas compras — atualizar carteira</button></div>
  <p class="sm mut"><b>Regra de ouro:</b> metas, teto por ativo (10%) e por setor (15%) usam o patrimônio <b>pós-aporte</b> (atual + aporte; o caixa/trânsito é liberado para investir). <b>Comitê humanizado:</b> bloqueio total (R$ 0,00) só quando &quot;o bicho pegou&quot; (Quarentena por risco real de quebra, fraude ou prejuízo crônico) ou Papel com P/VP &gt; 1,00. Todo o resto é elegível e recebe peso proporcional à qualidade × risco, com <b>teto de exposição calibrado</b> pelo consenso dos especialistas (ex.: 2% ou 4% em vez de 10%). Nível 1 = ações abaixo do preço-teto ou FIIs com P/VP ≤ 1,00; Nível 2 (Qualidade Plausível) = acima do teto, mas de qualidade. Os números vêm do motor (valuation.ps1); o app só distribui.</p></div>`;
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
  P.compras.forEach(c => { const a = c.a; L.push(`- ${a.ticker} (${c.classe}${a.setor !== '—' ? '/' + a.setor : ''}) [${nivelTxt(c.nivel, a)}]: ${a.nota1 ? '' : (c.frac ? nf(c.un, 4) : c.un) + ' un. '}≈ ${brl(c.valor)}${a.nota != null ? ` | Nota ${nf(a.nota, 1)}/${a.notaMax}` : ''}${pvEf(a) != null ? ` | P/VP ${nf(pvEf(a))}` : ''}${tetoEf(a) ? ` | Teto ${nf(tetoEf(a))}` : ''}${escolas(a) ? ' | ' + escolas(a) : ''}${consTxt(a) ? ' | ' + consTxt(a) : ''}`); });
  L.push(`- Sobra não alocada: ${brl(P.sobra)}`);
  P.notas.forEach(n => L.push('  ⚠ ' + n));
  const comprados = new Set(P.compras.map(c => c.a.id)), motivoRank = {}; Object.values(P.rank).forEach(r => r.forEach(x => { motivoRank[x.a.id] = x.reasons; }));
  const fora = S.ativos.filter(a => ['acoes', 'fiis', 'etfs'].includes(a.classe) && !comprados.has(a.id));   // so quem realmente ficou SEM compra neste plano
  L.push('', '5) ATIVOS FORA DO RADAR (compra R$ 0,00)');
  if (!fora.length) L.push('- nenhum'); fora.forEach(a => L.push(`- ${a.ticker}: ${(motivoRank[a.id] && motivoRank[a.id].length) ? motivoRank[a.id].join('; ') : (a.status !== ST[0] ? a.status : 'classe sem verba ou teto calibrado de exposição atingido')}`));
  const sn = S.ativos.filter(a => (a.classe === 'acoes' || a.classe === 'fiis') && a.nota == null);
  if (sn.length) L.push('', '6) SEM NOTA DO CERRADO: ' + sn.map(a => a.ticker).join(', '));
  if (S.pareceres.length) { L.push('', '7) ÚLTIMOS PARECERES (Bull vs Bear)'); S.pareceres.slice(0, 3).forEach(p => L.push(`- ${p.ticker}: ${p.concl || ''}\n  Bull: ${(p.bull || '').slice(0, 220)}\n  Bear: ${(p.bear || '').slice(0, 220)}`)); }
  { const PV = provCalc(); L.push('', 'PROVENTOS: recebido no mês ' + brl(PV.recMes) + ' | previsto a receber ' + brl(PV.previsto) + ' | renda média ' + brl(PV.media) + '/mês' + (PV.yoc != null ? ' | YoC ' + pc(PV.yoc) : '')); }
  L.push('', 'PEDIDO AO MAESTRI: valide a distribuição, confirme os rankings do Cerrado, aponte riscos (setor/liquidez) e diga se algum ativo corre risco real de quebra/fraude (Quarentena) ou se o peso-alvo calibrado de algum ativo deve subir/descer.');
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
// Badges e pesos vêm prontos do motor (a.badge, a.pesos): o frontend só LÊ — nenhuma conta aqui.
const BADGE_CLS = { 'COMPRAR': 'ok', 'AGUARDAR': 'warn', 'RADAR ANTICICLICO': 'info', 'TRAVADO P/VP > 1': 'bad' };
const badgeHTML = a => a.badge ? `<span class="chip ${BADGE_CLS[a.badge] || 'info'}">${esc(a.badge)}</span>` : '';
const pesosHTML = a => {
  const p = a.pesos; if (!p) return '';
  const x = v => v == null ? '—' : nf(v, 1) + '%';
  return `<div class="sm" style="margin:2px 0 6px"><b>Peso na Classe:</b> ${x(p.classeAtual)} atual / ${x(p.classeAlvo)} alvo &nbsp;|&nbsp; <b>Peso na Carteira:</b> ${x(p.carteiraAtual)} atual / ${x(p.carteiraAlvo)} alvo</div>`;
};
const PIL = { competencia: 'Círculo de Competência', moat: 'Moat / Fosso Econômico', roe_roic: 'ROE > 15% e ROIC sem alavancagem', ownerEarnings: 'Owner Earnings / Caixa Livre', gestao: 'Alocação de Capital da Gestão', precoValor: 'Preço vs. Valor' };
function buffettHTML(v) {
  const b = v.buffett; if (!b || b.nota == null) return '';
  const pil = b.pilares ? Object.keys(PIL).filter(k => b.pilares[k] != null).map(k => `<div style="color:var(${b.pilares[k] >= 7 ? '--ok' : b.pilares[k] >= 5 ? '--warn' : '--bad'})">${b.pilares[k] >= 7 ? '✔' : b.pilares[k] >= 5 ? '◐' : '✕'} ${PIL[k]}: <b>${nf(b.pilares[k], 1)}</b>/10</div>`).join('') : '';
  return `<div class="sm" style="margin-top:6px"><b>Checklist de Warren Buffett — Nota ${nf(b.nota, 1)}/10 · Moat ${esc(b.moat || '—')}</b>${b.subsetor ? ` · ${esc(b.subsetor)}` : ''}<div style="columns:1;margin-top:2px">${pil}</div>${b.porque ? `<div class="mut" style="margin-top:2px">${esc(b.porque)}</div>` : ''}</div>`;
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
    const canon = (isAcao(a) || isFII(a)) && a.val && !a.radar;
    if (canon) {
      // Topo + linha de resumo leem os MESMOS campos canônicos (F) do bloco "Valuation do Comitê". Sem inputs e sem cálculo local.
      const f = F(a), m = isAcao(a) ? magicRanks()[a.id] : null;
      const cell = (lb, v) => `<div style="background:var(--card2);border-radius:8px;padding:6px 8px"><small class="mut" style="display:block;font-size:10px">${lb}</small><b style="font-size:13px">${v}</b></div>`;
      const grid = cs => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0">${cs.join('')}</div>`;
      if (isAcao(a)) {
        body = grid([cell('Nota', f.nota), cell('Preço (base Comitê)', f.preco), cell('Preço-teto', f.teto), cell('P/VP', f.pvp)])
          + grid([cell('DCF (justo)', f.dcf), cell('Máx. compra', f.max), cell('Graham', f.graham), cell('Bazin', f.bazin)])
          + grid([cell('Moat (Fisher)', esc(a.fisher || '—')), cell('ROIC', a.roic != null ? nf(a.roic, 1) + '%' : '—'), cell('EV/EBIT', a.evebit != null ? nf(a.evebit, 1) : '—'), cell('Status', esc(a.status))]);
        info = `P/L ${f.pl} · P/VP ${f.pvp} · Bazin ${f.bazin} (${f.yb}) · Graham ${f.graham} (margem ${f.mgraham}) · DY 12m ${f.dy} · ROE 12m ${f.roe12} · ROE médio 5a ${f.roe5} · margem DCF ${f.margem}${m ? ' · Mágica ' + m.pos + '/' + m.n : ''}`;
      } else {
        body = grid([cell('Nota', f.nota), cell('Preço (base Comitê)', f.preco), cell('Preço-teto', f.teto), cell('P/VP real', f.pvp)])
          + grid([cell('VP/cota (oficial)', f.vp), cell('Valor justo', f.dcf), cell('Máx. compra', f.max), cell('Cobertura', f.cob)])
          + grid([cell('Recorrente/mês', f.rec), cell('Não recorr./mês', f.naoRec), cell('Pago/mês', f.pago), cell('Status', esc(a.status))]);
        info = `${highGrade(a) ? '<b style="color:var(--ok)">HIGH GRADE</b> · ' : ''}${tipoFII(a)} · P/VP real ${f.pvp} · P/FFO rec. ${f.pffo} · Yield rec. ${f.dyRec} · Yield pago ${f.dyPago} · Cobertura ${f.cob} · vacância ${f.vac} · margem DCF ${f.margem}`;
      }
      if (a.precoVivo > 0 && Math.abs(a.precoVivo - a.preco) > 0.004) info += `<br><span class="mut">Cotação ao vivo ${brl(a.precoVivo)} — todo o valuation acima usa o preço-base do Comitê (${brl(a.preco)}${S.dados && S.dados.dataBase ? ', ' + dBR(S.dados.dataBase) : ''}).</span>`;
    } else {
      body = a.radar ? `<div class="sm mut">Radar anticíclico — sem saldo. ${a.val && a.val.info ? esc(a.val.info) : ''}</div>` : `<div class="g2">${I(a, 'preco', 'Preço atual (' + sym + ')', 4)}${stSel(a)}</div>`;
    }
    return `<div class="acard ${stCls(a.status)} ${over ? 'over' : ''}" data-id="${esc(a.id)}"><div class="ah"><b>${esc(a.ticker)}</b><span class="mut sm">${esc(cn(a.classe))}${a.setor !== '—' ? ' · ' + esc(a.setor) : ''}${a.alvo ? ' · lista-alvo' : ''}</span><span class="val">${a.qtd ? brl(vAt(a)) : 'sem posição'}</span></div>
    <div style="margin:-2px 0 6px">${badgeHTML(a)}</div>${pesosHTML(a)}${body}${info ? `<div class="sm mut" style="margin:6px 0">${info}</div>` : ''}${over ? '<div class="sm" style="color:var(--warn)">⚠ Preço acima do teto</div>' : ''}${valHTML(a)}</div>`;
  }).join('') || '<p class="mut">Nada encontrado.</p>';
  $$('#list [data-f]').forEach(inp => inp.onchange = () => {
    const a = S.ativos.find(k => k.id === inp.closest('.acard').dataset.id), f = inp.dataset.f;
    if (['status', 'perfil', 'tipoF'].includes(f)) a[f] = inp.value; else if (f === 'fisher') a.fisher = inp.value || null; else { const v = num(inp.value); if (f === 'notaMax') a.notaMax = v > 0 ? v : 10; else a[f] = v; }
    save(); lista(); refreshHeader(); pushAlertsToSW();
  });
}
// Painel do Comitê (dados de carteira_dados.json → a.val)
const verCls = v => /^COMPRAR/.test(v || '') ? 'ok' : /OBSERVA|QUARENT|VENDA/i.test(v || '') ? 'warn' : 'info';
const pp = v => v == null ? '—' : nf(v * 100, 1) + '%';
const lis = (t, arr) => (arr = Array.isArray(arr) ? arr : arr ? [arr] : []).length ? `<div class="sm" style="margin-top:6px"><b>${t}</b><ul style="margin:2px 0 0 18px;padding:0">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
// Formatação ÚNICA dos números canônicos: topo, linha de resumo e bloco do Comitê usam esta função → não há como divergir.
function F(a) {
  const v = KV(a), p = KP(a);
  const n = (x, d = 2) => x == null ? '—' : nf(x, d), r = x => x == null ? '—' : brl(x), q = (x, d = 1) => x == null ? '—' : nf(x * 100, d) + '%', pt = (x, d = 1) => x == null ? '—' : nf(x, d) + '%';
  return {
    nota: a.nota == null ? '—' : nf(a.nota, 1) + '/' + (a.notaMax || 10), preco: r(a.preco), teto: r(a.teto), pvp: n(v.pvp), pl: n(v.pl, 1),
    dcf: r(v.dcf), max: r(v.precoMaxCompra), margem: pt(v.margem), bazin: r(v.bazin), yb: pt(p.yBazin, 0), graham: r(v.graham), mgraham: pt(v.margemGraham, 0),
    lpa: n(p.lpa), vpa: n(p.vpa), dpa: n(p.dpa), dy: pt(v.dy), roe12: q(p.roe12m), roe5: q(p.roe5a), ke: q(p.ke), g: q(p.g), gIni: q(p.gIni),
    terminal: v.pesoTerminal == null ? '—' : nf(v.pesoTerminal, 0) + '%',
    vp: r(p.vp), dyRec: pt(v.dyRec), dyPago: pt(v.dyPago), cob: v.cobertura == null ? '—' : nf(v.cobertura, 0) + '%', pffo: n(v.pffo, 1), vac: v.vacancia == null ? '—' : nf(v.vacancia, 1) + '%', liq: n(v.liquidezMi, 1),
    rec: n(p.recMensal, 3), naoRec: n(p.naoRecMensal, 3), pago: n(p.pagoMensal, 3)
  };
}
function valHTML(a) {
  const v = a.val; if (!v) return '';
  if (a.radar) return `<details style="margin-top:6px" open><summary class="sm" style="cursor:pointer">📡 Radar anticíclico ${badgeHTML(a)}</summary><div class="sm" style="margin-top:6px">${v.tese ? `<b>Parecer:</b> ${esc(v.tese)}` : ''}${v.cri ? `<br><b>Composição/risco:</b> ${esc(v.cri)}` : ''}${v.fontes ? `<br><span class="mut">Fontes: ${esc(v.fontes)}</span>` : ''}${v.motivos && v.motivos.length ? `<br><span style="color:var(--warn)">${esc(v.motivos.join('; '))}</span>` : ''}</div></details>`;
  const ver = v.veredito ? `<span class="chip ${verCls(v.veredito)}">${esc(v.veredito)}</span>` : '';
  const crit = v.criterios ? `<div class="sm" style="margin-top:6px"><b>Diagrama do Cerrado — ${v.pontos}/${v.criterios.length}</b><div style="columns:2;column-gap:12px;margin-top:2px">${v.criterios.map(c => `<div style="color:var(${c.ok ? '--ok' : '--mut'})">${c.ok ? '✔' : '✕'} ${esc(c.c)}</div>`).join('')}</div></div>` : '';
  let nums = '';
  if (isAcao(a)) {
    const f = F(a);
    nums = `<div class="sm"><b>DCF conservador:</b> ${f.dcf} · Ke ${f.ke} · g 1–5a ${f.gIni} → perpetuidade ${f.g} · ROE 12m ${f.roe12} (= LPA ÷ VPA) · reinvestimento = g/ROE · valor terminal ${f.terminal} do total</div>
      <div class="sm"><b>Preço máx. de compra (DCF × (1 − margem exigida ${nf(v.margemExigida, 0)}%)):</b> ${f.max} · margem atual ${f.margem}</div>
      <div class="sm"><b>Nota Final ${nf(v.notaFinal, 2)}/10</b> = 0,30 Buffett + 0,25 Cerrado + 0,20 Valuation (${nf(v.scoreVal, 1)}) + 0,15 Bazin (${nf(v.scoreBazin, 1)}) + 0,10 Mágica (${nf(v.scoreMagica, 1)})</div>
      <div class="sm"><b>Bazin</b> (DPA ${f.dpa} ÷ ${f.yb}): ${f.bazin} · <b>Graham</b> √(22,5×${f.lpa}×${f.vpa}): ${f.graham} (margem ${f.mgraham}) · P/L ${f.pl} · P/VP ${f.pvp}</div>
      <div class="sm"><b>Qualidade:</b> ROE 12m ${f.roe12} · ROE médio 5a ${f.roe5} (critério do Cerrado: &gt; 15%) · DY 12m ${f.dy}</div>`;
  } else if (isFII(a)) {
    const f = F(a);
    nums = `<div class="sm"><b>Valor justo (Gordon s/ recorrente):</b> ${f.dcf} · Ke ${f.ke} · g ${f.g} · <b>máx. compra</b> ${f.max} (margem ${f.margem})</div>
      <div class="sm">Recorrente ${f.rec}/mês · não recorrente ${f.naoRec}/mês · pago ${f.pago}/mês · VP/cota ${f.vp}</div>
      <div class="sm">DY recorrente ${f.dyRec} · DY pago ${f.dyPago} · cobertura ${f.cob} · P/VP real ${f.pvp} · P/FFO ${f.pffo} · vacância ${f.vac} · liquidez R$ ${f.liq} mi/dia</div>
      ${v.cri ? `<div class="sm"><b>CRIs/alavancagem:</b> ${esc(v.cri)}</div>` : ''}`;
  } else {
    nums = `<div class="sm">${esc(v.info || '')}${v.investido != null ? ` · investido ${brl(v.investido)} → saldo ${brl(v.saldo)}` : ''}</div>`;
  }
  return `<details style="margin-top:6px"><summary class="sm" style="cursor:pointer">📑 Valuation do Comitê ${ver}</summary>
    <div style="margin-top:6px">${v.alertaDados ? `<div class="sm" style="color:var(--bad);margin-bottom:6px"><b>⚠ Dado defasado:</b> ${esc(v.alertaDados)}</div>` : ''}${v.naoConfirmado ? `<div class="sm mut" style="margin-bottom:6px">⚠ Dados não confirmados em RI/CVM (fonte: ${esc(v.fontes || 'secundária')}). Confirmar antes de comprar.</div>` : ''}${nums}${v.tese ? `<div class="sm" style="margin-top:6px"><b>Tese:</b> ${esc(v.tese)}</div>` : ''}${lis('Catalisadores', v.catalisadores)}${lis('Riscos', v.riscos)}${buffettHTML(v)}${crit}
    ${v.motivos && v.motivos.length ? `<div class="sm" style="margin-top:6px;color:var(--warn)">Por que não comprar agora: ${esc(v.motivos.join('; '))}</div>` : ''}${v.obs ? `<div class="sm" style="margin-top:4px;color:var(--warn)">${esc(v.obs)}</div>` : ''}</div></details>`;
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
  for (const a of S.ativos) if (a.prev > 0 && px(a) > 0 && a.qtd) v += a.qtd * (px(a) - a.prev) * (a.moeda === 'USD' ? S.fx : 1);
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
  ${S.dados && S.dados.aReceber && S.dados.aReceber.length ? `<div class="card"><h2>Valores em trânsito (BTG)</h2>${S.dados.aReceber.map(r => `<div class="row sp sm" style="padding:3px 0"><span>${esc(r.mes.split('-').reverse().join('/'))}</span><b>${brl(r.valor)}</b></div>`).join('')}<p class="sm mut">Proventos já provisionados pelo BTG, ainda não creditados.</p></div>` : ''}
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
  const D = S.dados || {}, B = D.boletim, RF = D.politicaRF;
  const bol = `<div class="card"><div class="row sp"><h2>Boletim do Robô CIO</h2><button class="btn ghost sm" id="dRe">⟳ Recarregar</button></div>
    ${B ? `<div class="sm mut">${esc(B.tipo === 'mensal' ? 'Comitê Mensal' : B.tipo === 'diario' ? 'Cobertura diária 18:30' : 'Boletim')} · ${esc(B.data || '')}</div><div style="white-space:pre-wrap;margin-top:6px">${esc(B.texto || '')}</div>${lis('Destaques', B.itens)}` : '<p class="mut sm">Nenhum boletim ainda — o robô das 18:30 publica aqui.</p>'}
    ${RF ? `<div class="alert info" style="margin-top:8px"><div><b>Renda Fixa anticíclica: IPCA+ ${nf(RF.ipcaLongoAtual, 2)}% a.a.</b><span>${esc(RF.regraAtual || '')}</span></div></div>` : ''}
    <p class="sm mut">${D.versao ? 'Dados do Comitê: ' + esc(D.versao.replace('T', ' ')) + (D.aviso ? ' — ' + esc(D.aviso) : '') : 'carteira_dados.json ainda não carregado.'}</p></div>`;
  $('#t5').innerHTML = `${bol}<div class="card"><h2>Feed de alertas</h2>${feed || '<p class="mut">Tudo em ordem.</p>'}</div>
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
  $('#mF').onclick = () => sincronizar(true); $('#mC').onclick = configurar; $('#dRe').onclick = () => carregarDados(true);
  $('#lA').onclick = () => { const t = $('#lT').value.trim(), d = Math.round(num($('#lD').value)); if (!t || !(d >= 1 && d <= 31)) return toast('Informe texto e dia (1–31)'); S.lembretes.push({ id: 'l' + Date.now(), texto: t, dia: d, ult: null }); changed(); };
  $$('[data-l]').forEach(b => b.onclick = () => { S.lembretes = S.lembretes.filter(l => l.id !== b.dataset.l); changed(); });
}
function configurar() {
  const st = S.settings;
  sheet('Configurações', `<label>Token Brapi (BRAPI_TOKEN)<input id="cTok" value="${esc(st.token || '')}" placeholder="cole o token grátis de brapi.dev"></label>
    <h3>Sincronização com o Maestri</h3><label>URL (Google Sheets publicado como CSV, JSON público ou Supabase REST)<input id="cUrl" value="${esc(st.url || '')}" placeholder="https://…"></label>
    <label style="margin-top:6px">Chave de API (opcional — ex.: Supabase anon key)<input id="cKey" value="${esc(st.key || '')}"></label>
    <h3>Parâmetros</h3><div class="g3"><label>Bazin perenes %<input id="cBp" inputmode="decimal" value="${fin(st.bazinPer, 2)}"></label><label>Bazin cíclicas %<input id="cBc" inputmode="decimal" value="${fin(st.bazinCic, 2)}"></label><label>Teto setor %<input id="cCap" inputmode="decimal" value="${fin(st.capSetor, 1)}"></label><label>Teto por ativo %<input id="cCapA" inputmode="decimal" value="${fin(st.capAtivo, 1)}"></label><label>Nota mín. (0–10)<input id="cMin" inputmode="decimal" value="${fin(st.minNota, 1)}"></label></div>
    <p class="sm mut">Token e chaves ficam só neste aparelho. Preço-teto Bazin (só ações) = dividendos 12m ÷ yield alvo.</p>`, el => {
    st.token = $('#cTok', el).value.trim(); st.url = $('#cUrl', el).value.trim(); st.key = $('#cKey', el).value.trim();
    st.bazinPer = num($('#cBp', el).value) > 0 ? num($('#cBp', el).value) : 6; st.bazinCic = num($('#cBc', el).value) > 0 ? num($('#cBc', el).value) : 8; st.capSetor = num($('#cCap', el).value) > 0 ? num($('#cCap', el).value) : 15; st.capAtivo = num($('#cCapA', el).value) > 0 ? num($('#cCapA', el).value) : 10; st.minNota = num($('#cMin', el).value) ?? 7;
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
// carteira_dados.json — gerado por valuation.ps1 e atualizado pelos robôs (18:30 / Comitê Mensal)
async function carregarDados(manual) {
  try {
    const j = await getJSON('carteira_dados.json?t=' + Date.now(), 12000);
    if (!j || !Array.isArray(j.ativos)) throw new Error('formato inválido');
    if (!manual && S.dadosV === j.versao) return;
    aplicarDados(j); if (manual) toast('Dados do Comitê aplicados (' + String(j.versao).replace('T', ' ') + ')');
  } catch (e) { if (manual) toast('Falha ao carregar carteira_dados.json: ' + e.message); }
}
function aplicarDados(j) {
  if (j.fx > 0) S.fx = j.fx;
  if (Array.isArray(j.classes) && j.classes.length) S.classes = j.classes.map(c => ({ id: c.id, nome: c.nome, meta: +c.meta, min: +c.min, max: +c.max }));
  if (j.settings) for (const k of ['capSetor', 'capAtivo', 'bazinPer', 'bazinCic', 'minNota']) if (j.settings[k] != null) S.settings[k] = +j.settings[k];
  const ids = new Set();
  for (const u of j.ativos) {
    const id = u.id || u.ticker; ids.add(id);
    let a = S.ativos.find(k => k.id === id) || S.ativos.find(k => k.ticker === u.ticker);
    if (!a) { a = mk(u.ticker, u.classe, u.setor || '—', 0, 0, null, u.notaMax || 10); S.ativos.push(a); }
    const keep = { divs: a.divs, prev: a.prev };
    // Campos legados (Brapi) nunca sobrevivem: o JSON do Comitê é a única fonte dos números de valuation.
    for (const k of ['graham', 'pvpAuto', 'dy', 'd12', 'justo', 'bazin', 'pvp']) delete a[k];
    Object.assign(a, u, { id });
    a.precoVivo = null; // dado novo do Comitê substitui a cotação ao vivo antiga
    a.divs = u.divs || keep.divs || []; a.prev = keep.prev ?? null;
  }
  S.ativos = S.ativos.filter(a => ids.has(a.id) || (a.alvo && !(a.qtd > 0))); // posições fora do arquivo saem; lista-alvo fica
  const arr = x => Array.isArray(x) ? x : x ? [x] : [];
  for (const al of arr(j.alertas)) {
    const key = 'robo-' + (al.id || (al.data || '') + (al.titulo || ''));
    if (S.custom.some(c => c.key === key)) continue;
    S.custom.unshift({ id: Date.now() + Math.random(), key, ts: al.data || new Date().toISOString(), t: String(al.titulo || 'Robô CIO').slice(0, 200), d: String(al.texto || '').slice(0, 600), n: ['danger', 'warn', 'info', 'ok'].includes(al.nivel) ? al.nivel : 'info' });
  }
  S.custom = S.custom.slice(0, 60);
  for (const e of arr(j.eventos)) { const d = iso(e.data), tk = String(e.ticker || '').toUpperCase(); if (!d || !tk || S.eventos.some(x => x.ticker === tk && x.data === d && x.titulo === (e.titulo || 'Balanço'))) continue; S.eventos.push({ id: 'e' + Date.now() + Math.random().toString(36).slice(2, 5), ticker: tk, data: d, titulo: e.titulo || 'Balanço', webcast: e.webcast || '' }); }
  if (j.boletim && j.boletim.itens) j.boletim.itens = arr(j.boletim.itens);
  j.aReceber = arr(j.aReceber);
  S.dados = { versao: j.versao, dataBase: j.dataBase, aviso: j.aviso, politicaRF: j.politicaRF, aReceber: j.aReceber, boletim: j.boletim, resumo: j.resumo, contas: j.contas };
  S.dadosV = j.versao;
  changed();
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
    const anuncio = a.id.startsWith('an-');
    if (anuncio ? S.notified[a.id] : (S.notified[a.id] === d || n >= 3)) continue;
    if (await notify(a.t, a.d, a.id)) { S.notified[a.id] = anuncio ? true : d; if (!anuncio) n++; }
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
  // Cotação ao vivo: SÓ patrimônio, variação do dia e agenda de proventos. NUNCA grava preco/P-VP/Graham/Bazin/DY (campos canônicos do Comitê).
  a.precoVivo = p; const pv = num(q.regularMarketPreviousClose); a.prev = pv > 0 ? pv : null;
  const cd = (q.dividendsData && q.dividendsData.cashDividends) || [];
  if (cd.length) {
    a.divs = cd.map(d => ({ t: String(d.label || d.type || 'DIVIDENDO').toUpperCase(), com: iso(d.lastDatePrior), pag: iso(d.paymentDate), v: num(d.rate) })).filter(d => d.pag && d.v > 0).sort((x, y) => y.pag.localeCompare(x.pag)).slice(0, 40);
  }
}
async function atualizarPrecos(manual) {
  if (atualizarPrecos.run) return; atualizarPrecos.run = true;
  const ok = [], fail = [], btn = $('#qGo'); if (btn) { btn.disabled = true; btn.textContent = '⏳ Atualizando…'; }
  try {
    if (navigator.onLine === false) { if (manual) toast('Offline — mantendo o último cache'); return; }
    // 1) cotacoes.json do servidor (Yahoo via GitHub Actions, mesmo dominio, sem CORS/token). So vai para precoVivo/prev (nunca para o valuation).
    const cobertos = new Set(); let cotTxt = '';
    try {
      const cj = await getJSON('cotacoes.json?t=' + Date.now(), 10000);
      if (cj && cj.versao && Date.now() - new Date(cj.versao) < 36 * 3600 * 1000) {
        if (cj.fx > 0) { S.fx = cj.fx; cobertos.add('__fx'); ok.push('dólar'); }
        const b = S.ativos.find(a => a.ticker === 'BTC');
        if (b && !b.nota1 && cj.btcBRL > 0) { b.preco = cj.btcBRL; cobertos.add('BTC'); ok.push('BTC'); }
        for (const a of S.ativos) {
          const q = cj.cotacoes && cj.cotacoes[a.ticker]; if (!q || !(q.p > 0) || (a.classe !== 'etfs' && a.classe !== 'acoes' && a.classe !== 'fiis')) continue;
          a.precoVivo = q.p; a.prev = q.prev > 0 ? q.prev : null; cobertos.add(a.ticker); ok.push(a.ticker);
        }
        const d = new Date(cj.versao); cotTxt = 'cotações de ' + String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      }
    } catch (e) { /* sem cotacoes.json: segue para os fallbacks */ }
    if (!cobertos.has('__fx')) try { let j; try { j = await getJSON('https://economia.awesomeapi.com.br/json/last/USD-BRL'); } catch (e) { j = await getJSON('https://economia.awesomeapi.com.br/last/USD-BRL'); } const fx = parseFloat(j.USDBRL.bid); if (!(fx > 0)) throw 0; S.fx = fx; ok.push('dólar'); } catch (e) { fail.push('dólar'); }
    const btc = S.ativos.find(a => a.ticker === 'BTC');
    if (btc && !btc.nota1 && !cobertos.has('BTC')) {
      try { let p; try { p = (await getJSON('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl')).bitcoin.brl; } catch (e) { p = parseFloat((await getJSON('https://economia.awesomeapi.com.br/json/last/BTC-BRL')).BTCBRL.bid); } if (!(p > 0)) throw 0; btc.preco = p; ok.push('BTC'); } catch (e) { fail.push('BTC'); }
    }
    for (const a of S.ativos.filter(k => k.classe === 'etfs' && !cobertos.has(k.ticker))) {
      try {
        const j = await getJSON('https://corsproxy.io/?' + encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${a.ticker}`), 12000);
        const m = j.chart.result[0].meta, c = num(m.regularMarketPrice); if (!(c > 0)) throw 0;
        a.precoVivo = c; const pv = num(m.chartPreviousClose ?? m.previousClose); a.prev = pv > 0 ? pv : null; ok.push(a.ticker); // preço em US$; o saldo em R$ = qtd × US$ × USD-BRL (S.fx)
      } catch (e) {
        try { const t = await (await fetch(`https://stooq.com/q/l/?s=${a.ticker.toLowerCase()}.us&f=sd2t2ohlcv&h&e=csv`, { cache: 'no-store' })).text(); const c = parseFloat(t.split('\n')[1].split(',')[6]); if (!(c > 0)) throw 0; a.precoVivo = c; ok.push(a.ticker + ' (Stooq)'); } catch (e2) { fail.push(a.ticker + ' (manual)'); }
      }
    }
    const tok = S.settings.token;
    if (!tok) { const nc = S.ativos.filter(k => (k.classe === 'acoes' || k.classe === 'fiis') && !/\s/.test(k.ticker) && !cobertos.has(k.ticker)); if (nc.length) fail.push('B3 (' + nc.length + ' sem cotação; falta token Brapi em ⚙)'); }
    else {
      // com token a Brapi complementa (proventos/dividendos); preço ja vindo do cotacoes.json nao e sobrescrito
      const list = S.ativos.filter(k => (k.classe === 'acoes' || k.classe === 'fiis') && !/\s/.test(k.ticker)); let stop = null;
      for (let i = 0; i < list.length && !stop; i += 10) {
        if (i) await new Promise(r => setTimeout(r, 1200));
        const lote = list.slice(i, i + 10);
        try {
          const res = await brapiBatch(lote.map(a => a.ticker), tok), by = {}; res.forEach(q => by[String(q.symbol).toUpperCase()] = q);
          for (const a of lote) { const q = by[a.ticker.toUpperCase()]; try { if (!q) throw 0; if (cobertos.has(a.ticker)) { const pv0 = a.precoVivo, pr0 = a.prev; aplicarQuote(a, q); a.precoVivo = pv0; a.prev = pr0; } else { aplicarQuote(a, q); ok.push(a.ticker); } } catch (e) { fail.push(a.ticker); } }
        } catch (e) { if (e.message === 'limite' || e.message === 'token') stop = e.message; else lote.forEach(a => fail.push(a.ticker)); }
      }
      if (stop === 'limite') fail.push('limite da Brapi atingido — tente depois');
      if (stop === 'token') fail.push('token Brapi inválido');
    }
  } finally {
    atualizarPrecos.run = false;
    const msg = `${ok.length} atualizados` + (cotTxt ? ' · ' + cotTxt : '') + (fail.length ? ` · falhas: ${fail.slice(0, 6).join(', ')}${fail.length > 6 ? '…' : ''}` : '');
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
  carregarDados(false).finally(() => { if (!S.ultCot || Date.now() - new Date(S.ultCot.ts) > 30 * 60 * 1000) setTimeout(() => atualizarPrecos(false), 1500); });
  if (S.settings.url) { sincronizar(false); setInterval(() => sincronizar(false), 15 * 60 * 1000); }
  window.__hpp = { get S() { return S; }, resumo, plan, gerarAlertas, relatorio, carregarDados };
}
init();
})();
