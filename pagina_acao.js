'use strict';
// Página completa da ação (pedido do dono, 26/12/2026; desenho da Paleta em pareceres/design_pagina_acao_2026-12-26.md).
// Referência só de TELA: o Investidor10. Números: CVM (fundamentos/<T>.json), cotações (cotacoes_longas.json),
// Comitê (carteira_dados.json → a.val) e a conversa do especialista (analises/<T>.json). O app só LÊ:
// nenhum indicador de valuation é recalculado aqui. Únicas contas de apresentação: escala dos gráficos,
// "se tivesse investido R$ 100" e rentabilidade a partir das séries gravadas. Sem dado = "sem dado", nunca estimado.
(function () {
  // app.js roda dentro de uma função fechada: as ferramentas dele chegam por parâmetro em abrir(a, H)
  let getJSON, nf, brl, esc, F, KV, KP, S, sheet, pgAbrir, logoHTML, perfilHTML, perfisCarregar, donutSVG, $, $$, navPush;
  const ABAS = [['geral', 'Visão geral'], ['ind', 'Indicadores'], ['check', 'Checklist'], ['prov', 'Proventos'], ['res', 'Resultados'], ['rec', 'Receitas'], ['comp', 'Comparadores'], ['lxc', 'Lucro × Cotação'], ['sobre', 'Sobre'], ['com', 'Comunicados'], ['conversa', 'Conversa do analista']];
  const cache = {};
  async function carregar(u) {
    if (cache[u] !== undefined) return cache[u];
    try { const j = await getJSON(u + (u.includes('?') ? '&' : '?') + 't=' + Math.floor(Date.now() / 300000), 15000); if (j && typeof j === 'object') cache[u] = j; return j || null; } catch (e) { return null; }   // falha não fica guardada: abrir de novo tenta outra vez
  }
  const num = v => typeof v === 'number' && isFinite(v);
  const dataBaseBR = () => { const d = S && S.dados && S.dados.dataBase; return d ? new Date(d + 'T12:00').toLocaleDateString('pt-BR') : ''; };
  const sd = (t = 'sem dado') => `<span class="pa-sd">${t}</span>`;
  const nfx = (v, d = 2) => num(v) ? nf(v, d) : '—';
  const pctx = (v, d = 1, sinal) => num(v) ? (sinal && v > 0 ? '+' : '') + nf(v, d) + '%' : '—';
  // valores em R$ milhões (CVM) → texto legível
  function mi(v) {
    if (!num(v)) return '—';
    const a = Math.abs(v);
    if (a >= 1000) return 'R$ ' + nf(v / 1000, 2) + ' bi';
    return 'R$ ' + nf(v, a >= 100 ? 0 : 1) + ' mi';
  }
  const urlOk = u => typeof u === 'string' && /^https?:\/\//i.test(u.trim()) ? u.trim() : null;   // só http(s): nada de javascript:/data:
  const link = (u, txt) => { const x = urlOk(u); return x ? `<a href="${esc(x)}" target="_blank" rel="noopener noreferrer">${esc(txt)}</a>` : esc(txt); };
  const fonteHTML = (txt, url) => txt ? `<small class="pa-fonte">Fonte: ${url ? link(url, txt) : esc(txt)}</small>` : '';
  const semDadoCard = (titulo, falta) => `<div class="card pa-vazio"><b>◌ ${esc(titulo)}</b><p class="sm mut">Ainda não temos este dado de fonte oficial.${falta ? ' ' + esc(falta) : ''}</p></div>`;
  const iBtn = id => `<button class="pa-i" data-pai="${esc(id)}" aria-label="O que é isto">i</button>`;

  // ───────── Gráficos (SVG inline, sem biblioteca) ─────────
  const W = 320, H = 160, PL = 40, PR = 8, PT = 10, PB = 22;
  function escala(min, max) { if (min === max) { min -= 1; max += 1; } const pad = (max - min) * 0.06; return [min - pad, max + pad]; }
  function reduzir(pts, n = 140) { if (pts.length <= n) return pts; const passo = pts.length / n, out = []; for (let i = 0; i < n; i++) out.push(pts[Math.floor(i * passo)]); out.push(pts[pts.length - 1]); return out; }
  // series: [{pts:[[x(ms), y]], cls, rot}]; fmtY: rótulo do eixo
  function linhaSVG(series, fmtY, aria) {
    const all = series.flatMap(s => s.pts); if (all.length < 3) return null;
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs); const [y0, y1] = escala(Math.min(...ys), Math.max(...ys));
    const X = x => PL + (x - x0) / ((x1 - x0) || 1) * (W - PL - PR), Y = y => PT + (1 - (y - y0) / ((y1 - y0) || 1)) * (H - PT - PB);
    const ticks = [y0 + (y1 - y0) * 0.06 / 1.12, (y0 + y1) / 2, y1 - (y1 - y0) * 0.06 / 1.12];
    let g = ticks.map(t => `<line x1="${PL}" x2="${W - PR}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" class="pa-grid"/><text x="${PL - 4}" y="${(Y(t) + 3).toFixed(1)}" class="pa-ax" text-anchor="end">${esc(fmtY(t).replace('R$ ', ''))}</text>`).join('');
    const anos = [...new Set(xs.map(x => new Date(x).getFullYear()))]; const passo = Math.max(1, Math.ceil(anos.length / 5));
    if (anos.length > 1) g += anos.filter((_, i) => i % passo === 0).map(a => { const x = X(Date.UTC(a, 0, 1)); return x >= PL && x <= W - PR ? `<text x="${x.toFixed(1)}" y="${H - 6}" class="pa-ax" text-anchor="middle">${a}</text>` : ''; }).join('');
    else { const m = all[0][0], n = all[all.length - 1][0]; g += `<text x="${PL}" y="${H - 6}" class="pa-ax">${new Date(m).toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' })}</text><text x="${W - PR}" y="${H - 6}" class="pa-ax" text-anchor="end">${new Date(n).toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' })}</text>`; }
    const paths = series.map(s => { const p = reduzir(s.pts); return `<path d="${p.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('')}" class="pa-ln ${s.cls || ''}"/>`; }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="pa-svg" role="img" aria-label="${esc(aria || '')}">${g}${paths}</svg>`;
  }
  // barras: itens [{lab, v, v2?, parcial?}] (v2 = segunda barra agrupada)
  function barrasSVG(itens, fmtY, aria, rotulos) {
    const ok = itens.filter(i => num(i.v) || num(i.v2)); if (ok.length < 2) return null;
    const vals = ok.flatMap(i => [i.v, i.v2]).filter(num); let mn = Math.min(0, ...vals), mx = Math.max(0, ...vals); if (mn === mx) mx = 1;
    const Y = y => PT + (1 - (y - mn) / (mx - mn)) * (H - PT - PB), bw = (W - PL - PR) / ok.length, dois = ok.some(i => num(i.v2));
    let g = [mn, (mn + mx) / 2, mx].map(t => `<line x1="${PL}" x2="${W - PR}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" class="pa-grid"/><text x="${PL - 4}" y="${(Y(t) + 3).toFixed(1)}" class="pa-ax" text-anchor="end">${esc(fmtY(t).replace('R$ ', ''))}</text>`).join('');
    g += `<line x1="${PL}" x2="${W - PR}" y1="${Y(0).toFixed(1)}" y2="${Y(0).toFixed(1)}" class="pa-zero"/>`;
    ok.forEach((it, i) => {
      const x = PL + i * bw, larg = dois ? bw * 0.36 : bw * 0.62;
      [[it.v, 'pa-b1', 0], [it.v2, 'pa-b2', 1]].forEach(([v, cls, k]) => {
        if (!num(v)) return; const xx = x + (dois ? bw * 0.12 + k * larg : bw * 0.19), y = Math.min(Y(v), Y(0)), h = Math.max(1, Math.abs(Y(v) - Y(0)));
        g += `<rect x="${xx.toFixed(1)}" y="${y.toFixed(1)}" width="${larg.toFixed(1)}" height="${h.toFixed(1)}" class="${cls}${v < 0 ? ' pa-neg' : ''}${it.parcial ? ' pa-parc' : ''}"><title>${esc(it.lab)}: ${esc(fmtY(v))}</title></rect>`;
        if (rotulos && ok.length <= 8 && !dois) g += `<text x="${(xx + larg / 2).toFixed(1)}" y="${(v < 0 ? y + h + 9 : y - 3).toFixed(1)}" class="pa-ax" text-anchor="middle">${esc(fmtY(v))}</text>`;
      });
      if (ok.length <= 12 && (ok.length <= 6 || i % 2 === 0)) g += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 6}" class="pa-ax" text-anchor="middle">${esc(it.lab)}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" class="pa-svg" role="img" aria-label="${esc(aria || '')}">${g}</svg>`;
  }
  const tabelaNums = (cab, linhas) => `<details class="more pa-nums"><summary>Ver os números</summary><div class="pa-tw"><table class="pa-tab"><tr>${cab.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${linhas.map(l => `<tr>${l.map((c, i) => i ? `<td>${c}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div></details>`;

  // ───────── Adaptadores dos arquivos (contrato: Rigel/Paleta) ─────────
  // fundamentos/<T>.json do Rigel (dados abertos da CVM): valores {v, f} em R$ e razões em fração → linhas em R$ mi e %
  const VV = x => x && typeof x === 'object' && 'v' in x ? x.v : x;
  function linhaCVM(r) {
    if (!r) return null; const m = k => num(VV(r[k])) ? VV(r[k]) / 1e6 : null, p = x => num(VV(x)) ? VV(x) * 100 : null, mg = r.margens || {};
    return { ano: r.ano, periodo: r.trimestre || r.ano, dtFim: r.dtFim, receitaLiquida: m('receita'), lucroBruto: m('lucroBruto'), ebit: m('ebit'), ebitda: m('ebitda'),
      lucroLiquidoControlador: m('lucroControladores'), lucroLiquidoConsolidado: m('lucroConsolidado'), dividaLiquida: m('dividaLiquida'), caixa: m('caixa'), patrimonioControlador: m('patrimonioControladores'),
      margemLiquida: p(mg.liquidaControladores), margemLiquidaConsolidada: p(mg.liquida), margemEbitda: p(mg.ebitda), margemBruta: p(mg.bruta),
      roe: p(r.roe), roic: p(r.roic), lpa: num(VV(r.lpa)) ? VV(r.lpa) : null, vpa: num(VV(r.vpa)) ? VV(r.vpa) : null, dpa: num(VV(r.dpa)) ? VV(r.dpa) : null,
      divLiqEbitda: num(VV(r.divLiqEbitda)) ? VV(r.divLiqEbitda) : null, divLiqEbitdaAjustado: num(VV(r.divLiqEbitdaAjustado)) ? VV(r.divLiqEbitdaAjustado) : null, payout: p(r.payout),
      proventosDeclarados: m('proventosDeclarados'), dividendosPagos: m('dividendosPagos') };
  }
  function norm(f) {
    if (!f || f._n) return f;
    if (Array.isArray(f.anos)) { f.anual = f.anos.map(linhaCVM).filter(Boolean); f.ltm = linhaCVM(f.ttm); f.trimestral = Array.isArray(f.trimestres) ? f.trimestres.map(linhaCVM) : [];
      f.fonte = 'CVM — dados abertos (DFP e ITR consolidados' + (f.geradoEm ? ', lidos em ' + new Date(f.geradoEm).toLocaleDateString('pt-BR') : '') + ')'; f.url = 'https://dados.cvm.gov.br/dataset/cia_aberta-doc-dfp'; }
    else if (f.fonte && typeof f.fonte === 'object') f.fonte = f.fonte.site || 'CVM';
    f._n = true; return f;
  }
  function normCot(cl) {
    if (!cl || cl._n || cl.series) return cl;
    const ser = o => { const ks = Object.keys(o || {}).sort(); return { d: ks, c: ks.map(k => o[k] ? o[k].c : null), a: ks.map(k => o[k] ? o[k].a : null) }; };
    const idx = o => { const ks = Object.keys(o || {}).sort(); return { m: ks, pct: ks.map(k => o[k]) }; };
    cl.series = {}; for (const t of Object.keys(cl.acoes || {})) cl.series[t] = ser(cl.acoes[t]); if (cl.ibov) cl.series.IBOV = ser(cl.ibov);
    cl.indices = { cdi: idx(cl.cdi), ipca: idx(cl.ipca) };
    cl.fechamentoAnual = {}; for (const t of Object.keys(cl.acoes || {})) { const o = {}; for (const k of Object.keys(cl.acoes[t] || {})) { const x = cl.acoes[t][k]; if (k.endsWith('-12') && x && num(x.c)) o[+k.slice(0, 4)] = x.c; } cl.fechamentoAnual[t] = o; }
    const F0 = cl.fonte || {}; cl.fonteTxt = 'Fechamento mensal: ' + (F0.acoes ? 'Yahoo Finance (B3)' : 'cotações gravadas') + (cl.mesParcial ? '; ' + cl.mesParcial.split('-').reverse().join('/') + ' ainda em curso' : '');
    cl._n = true; return cl;
  }
  function anual(f) { return f && Array.isArray(f.anual) ? f.anual.filter(r => r && num(+r.ano)).sort((a, b) => a.ano - b.ano) : []; }
  const campo = (r, ...ks) => { for (const k of ks) if (r && num(r[k])) return r[k]; return null; };
  function serie(cl, t, aj) { const s = cl && cl.series && cl.series[t]; if (!s || !Array.isArray(s.d) || !Array.isArray(s.c)) return []; if (aj && !Array.isArray(s.a)) return []; const col = aj ? s.a : s.c; const out = []; for (let i = 0; i < s.d.length; i++) { const v = col[i], d = Date.parse(s.d[i] + (s.d[i].length === 7 ? '-01' : '')); if (num(v) && v > 0 && isFinite(d)) out.push([d, v]); } return out; }
  function indiceAcum(cl, k) { // série acumulada (base 1) de CDI ou IPCA mensal em %
    const s = cl && cl.indices && cl.indices[k]; if (!s) return [];
    const ds = s.d || s.m, vs = s.pct || s.v; if (!Array.isArray(ds) || !Array.isArray(vs)) return [];
    let acc = 1; const out = []; for (let i = 0; i < ds.length; i++) { if (!num(vs[i])) continue; acc *= 1 + vs[i] / 100; const d = Date.parse(ds[i].length === 7 ? ds[i] + '-01' : ds[i]); if (isFinite(d)) out.push([d, acc]); } return out;
  }
  // Retornos por mês fechado: preço do fim do mês M contra o do fim do mês M-n; CDI/IPCA somam os meses M-n+1..M.
  // Todos os números de uma tabela usam o MESMO mês final (o último fechado em todas as séries usadas); mês faltando = sem dado.
  const mesAdd = (k, n) => { let y = +k.slice(0, 4), m = +k.slice(5, 7) + n; y += Math.floor((m - 1) / 12); m = ((m - 1) % 12 + 12) % 12 + 1; return y + '-' + String(m).padStart(2, '0'); };
  const mesBR = k => k ? k.slice(5, 7) + '/' + k.slice(0, 4) : '';
  const vPreco = (o, k, aj) => { const x = o && o[k]; const v = x && (aj ? x.a : x.c); return num(v) && v > 0 ? v : null; };
  const vIdx = (o, k) => o && num(o[k]) ? o[k] : null;
  function fimComum(cl, mapas) { let fim = null; for (const [o, tipo] of mapas) { if (!o) return null; const ks = Object.keys(o).filter(k => k !== cl.mesParcial && (tipo === 'i' ? vIdx(o, k) != null : vPreco(o, k) != null)).sort(); if (!ks.length) return null; const u = ks[ks.length - 1]; if (fim == null || u < fim) fim = u; } return fim; }
  function retPreco(o, fim, n, aj) { if (!fim) return null; const a = vPreco(o, fim, aj), b = vPreco(o, mesAdd(fim, -n), aj); return a && b ? (a / b - 1) * 100 : null; }
  function retIndice(o, fim, n) { if (!fim) return null; let acc = 1; for (let i = 0; i < n; i++) { const p = vIdx(o, mesAdd(fim, -i)); if (p == null) return null; acc *= 1 + p / 100; } return (acc - 1) * 100; }
  function curvaPreco(o, ini, fim) { const out = []; const b = vPreco(o, ini); if (!b) return []; for (let k = ini; k <= fim; k = mesAdd(k, 1)) { const v = vPreco(o, k); if (!v) return []; out.push([Date.parse(k + '-01'), (v / b - 1) * 100]); } return out; }
  function curvaIndice(o, ini, fim) { const out = [[Date.parse(ini + '-01'), 0]]; let acc = 1; for (let k = mesAdd(ini, 1); k <= fim; k = mesAdd(k, 1)) { const p = vIdx(o, k); if (p == null) return []; acc *= 1 + p / 100; out.push([Date.parse(k + '-01'), (acc - 1) * 100]); } return out; }
  function retornoPeriodo(pts, anos) { // [inicio, fim, r%] sobre a série, ou null se não cobre (meses de calendário: 1A = mesmo mês do ano anterior)
    if (pts.length < 2) return null; const fim = pts[pts.length - 1], d = new Date(fim[0]);
    const alvo = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - Math.round(anos * 12), d.getUTCDate()) + 864e5;
    if (pts[0][0] > alvo + 62 * 864e5) return null;
    let ini = pts[0]; for (const p of pts) { if (p[0] <= alvo) ini = p; else break; }
    return { ini, fim, r: (fim[1] / ini[1] - 1) * 100 };
  }


  // ───────── Abas ─────────
  function abaGeral(ctx) {
    const { a, cl, f } = ctx, v = KV(a), p = KP(a), Fm = F(a), fora = num(v.pl) && (v.pl > 200 || v.pl < 0);
    const ult = anual(f).slice(-1)[0], ltm = f && f.ltm;
    const dl = campo(ltm, 'divLiqEbitda') ?? campo(f && f.indicadores && f.indicadores.divLiqEbitda, 'valor'), dlA = campo(ltm, 'divLiqEbitdaAjustado');
    const t = (lb, id, val, sub, selo) => `<div class="pa-tile"><span>${esc(lb)} ${iBtn(id)}</span><b>${val}</b>${selo ? `<em class="chip warn">${selo}</em>` : ''}${sub ? `<small>${sub}</small>` : ''}</div>`;
    let h = `<div class="card"><div class="pa-tiles">
      ${t('Preço', 'cotacao', Fm.preco, 'preço-base do Comitê (' + esc(dataBaseBR()) + ')')}
      ${t('P/L', 'pl', Fm.pl, 'LPA 12m R$ ' + Fm.lpa, fora ? 'fora da escala' : '')}
      ${t('P/VP', 'pvp', Fm.pvp, 'VPA R$ ' + Fm.vpa)}
      ${t('Dividend yield 12m', 'dy', Fm.dy, 'DPA 12m R$ ' + Fm.dpa)}
      ${t('ROE 12m', 'roe', Fm.roe12, 'média 5 anos ' + Fm.roe5 + (p.roe5a != null ? ' (não confirmada)' : ''))}
      ${t('Dív. líq./EBITDA 12m', 'divLiqEbitda', num(dl) ? nf(dl, 2) + 'x' : sd(), (num(dlA) ? 'ajustado ' + nf(dlA, 2) + 'x · ' : '') + (num(a.roic) ? 'ROIC ' + nf(a.roic, 1) + '%' : ''))}
    </div>${fora ? `<p class="sm mut">P/L fora da escala: o lucro do acionista em 12 meses está quase zero, então o múltiplo perde o sentido (ver a Conversa do analista).</p>` : ''}${fonteHTML('Comitê de ' + dataBaseBR() + ' (premissas com fonte nos pareceres)')}</div>`;
    // gráfico de cotação (mês fechado; o mês corrente fica de fora das contas)
    const mp = cl && cl.acoes && cl.acoes[a.ticker], pts = serie(cl, a.ticker), fimP = mp ? fimComum(cl, [[mp, 'p']]) : null;
    if (pts.length >= 3 && fimP) {
      const per = ctx.perCot || 1, n = per * 12, ini = mesAdd(fimP, -n), r = retPreco(mp, fimP, n);
      const t0 = r != null ? Date.parse(ini + '-01') : pts[0][0], t1 = Date.parse(fimP + '-01'), sub = pts.filter(q => q[0] >= t0 && q[0] <= t1);
      const svg = linhaSVG([{ pts: sub, cls: 'pa-l1' }], y => nf(y, y < 10 ? 2 : 0), 'Cotação de ' + a.ticker);
      h += `<div class="card"><div class="pa-h2">Cotação ${r != null ? `<b class="${r >= 0 ? 'up' : 'dn'}">${pctx(r, 1, 1)}</b>` : ''}</div>
        <div class="pa-seg">${[1, 5, 10].map(k => `<button class="${k === per ? 'on' : ''}" data-per="${k}" ${retPreco(mp, fimP, k * 12) != null ? '' : 'aria-disabled="true"'}>${k}A</button>`).join('')}</div>
        ${svg || ''}<p class="sm mut">${r != null ? `De ${mesBR(ini)} a ${mesBR(fimP)} (fim de cada mês).` : `Série desde ${mesBR(Object.keys(mp).sort()[0])}: ainda não cobre ${per} ano${per > 1 ? 's' : ''}.`}</p>
        ${fonteHTML(cl.fonteTxt || 'cotações gravadas', null)}</div>`;
      const fim = fimComum(cl, [[mp, 'p'], [cl.cdi, 'i'], [cl.ipca, 'i']]);
      const lin = [1, 5, 10].map(k => { const ra = retPreco(mp, fim, k * 12); if (ra == null) return ''; const rA = retPreco(mp, fim, k * 12, true), rc = retIndice(cl.cdi, fim, k * 12), ri = retIndice(cl.ipca, fim, k * 12);
        return `<li><b>${k} ano${k > 1 ? 's' : ''}:</b> R$ 100 viraram <b>${brl(100 * (1 + ra / 100))}</b> só com o preço${rA != null ? `, ou <b>${brl(100 * (1 + rA / 100))}</b> reinvestindo os dividendos` : ''}${rc != null ? ` · no CDI, ${brl(100 * (1 + rc / 100))}` : ''}${ri != null ? ` · a inflação foi ${pctx(ri, 1)}` : ''}</li>`; }).join('');
      if (lin) h += `<div class="card"><div class="pa-h2">Se você tivesse investido R$ 100</div><ul class="pa-ul">${lin}</ul><p class="sm mut">Até ${mesBR(fim)}, último mês fechado com CDI e IPCA publicados. "Reinvestindo os dividendos" usa o preço ajustado por proventos do Yahoo Finance; não é extrato da corretora.</p>${fonteHTML((cl.fonteTxt || 'cotações') + ' · CDI e IPCA: Banco Central')}</div>`;
      let infl = false; try { infl = localStorage.getItem('hpp_acao_infl') === '1'; } catch (e) { }
      const per2 = [[1, '1M'], [6, '6M'], [12, '1A'], [36, '3A'], [60, '5A'], [120, '10A']];
      const real = (x, m) => { if (x == null) return null; if (!infl) return x; const ri = retIndice(cl.ipca, fim, m); return ri == null ? null : ((1 + x / 100) / (1 + ri / 100) - 1) * 100; };
      const cel = x => x == null ? '<td>—</td>' : `<td><span class="${x >= 0 ? 'up' : 'dn'}">${pctx(x, 1, 1)}</span></td>`;
      if (fim) h += `<div class="card"><div class="pa-h2">Rentabilidade${infl ? ' acima da inflação' : ''}</div><label class="pa-tg"><input type="checkbox" data-painfl ${infl ? 'checked' : ''}> Descontar a inflação</label>
        <div class="pa-tw"><table class="pa-tab"><tr><th></th>${per2.map(q => `<th>${q[1]}</th>`).join('')}</tr><tr><th>${esc(a.ticker)}</th>${per2.map(q => cel(real(retPreco(mp, fim, q[0]), q[0]))).join('')}</tr><tr><th>CDI</th>${per2.map(q => cel(real(retIndice(cl.cdi, fim, q[0]), q[0]))).join('')}</tr></table></div>
        <p class="sm mut">Até ${mesBR(fim)}. Só a variação do preço. "—" = a série não cobre o período.</p>${fonteHTML((cl.fonteTxt || 'cotações') + ' · IPCA e CDI: Banco Central')}</div>`;
    } else h += semDadoCard('Cotação, R$ 100 e rentabilidade', 'Falta a série longa de cotações.');
    // Graham e Bazin do Comitê
    const gb = (nome, id, val, mg, txtMg) => { if (!num(val)) return `<div class="pa-tile"><span>${nome} ${iBtn(id)}</span><b>${sd()}</b></div>`;
      if (val <= 0) return `<div class="pa-tile"><span>${nome} ${iBtn(id)}</span><b>${sd('sem cálculo')}</b><small>lucro, patrimônio ou dividendo por ação não positivo</small></div>`;
      return `<div class="pa-tile"><span>${nome} ${iBtn(id)}</span><b>${brl(val)}</b>${num(mg) ? `<small class="${mg >= 0 ? 'up' : 'dn'}">${txtMg(mg)}</small>` : '<small>diferença: sem dado</small>'}</div>`; };
    h += `<div class="card"><div class="pa-h2">Preço justo pelo Comitê</div><div class="pa-tiles">${gb('Graham', 'graham', v.graham, v.margemGraham, m => 'margem de segurança ' + pctx(m, 1, 1))}${gb('Bazin', 'bazin', v.bazin, v.margemBazin, m => pctx(Math.abs(m), 1) + (m >= 0 ? ' acima' : ' abaixo') + ' do preço (' + Fm.preco + ')')}</div>
      <p class="sm mut">Graham = raiz de 22,5 × lucro por ação × patrimônio por ação. Bazin = dividendo por ação ÷ ${nfx(p.yBazin, 0)}%. Preço máximo de compra do Comitê: ${dcfValido(a) === true ? Fm.max : dcfValido(a) === false ? 'sem sentido hoje (ver a Conversa)' : 'sem dado'}.</p>${fonteHTML('valuation.ps1, Comitê de ' + dataBaseBR())}</div>`;
    h += `<div class="card"><div class="pa-h2">Comitê</div><div class="pa-chips"><span class="chip">${esc(v.veredito || '—')}</span>${v.consenso ? `<span class="chip">teto ${nf(v.consenso.tetoExposicaoPct, 1)}% · risco ${esc(v.consenso.risco || '—')}</span>` : ''}</div>${v.consenso && v.consenso.racional ? `<details class="more"><summary>Por quê</summary><p class="sm">${esc(v.consenso.racional)}</p></details>` : ''}
      <button class="btn" data-paaba="conversa">Ler a conversa do analista ↓</button></div>`;
    return h;
  }
  const dcfValido = a => { const x = KV(a).dcfValido; return typeof x === 'boolean' ? x : null; };   // decidido pelo motor (valuation.ps1)

  function abaInd(ctx) {
    const { a, f } = ctx, v = KV(a), Fm = F(a), banco = /banc|segur|financ/i.test((a.setor || '') + ' ' + (KV(a).buffett && KV(a).buffett.subsetor || ''));
    const ltm = (f && f.ltm) || {}, ind = (f && f.indicadores) || {};
    const L = (lb, id, val) => `<div class="pa-row"><span>${esc(lb)} ${iBtn(id)}</span><b>${val}</b></div>`;
    const fv = (k, fmt) => { const x = campo(ltm, k) ?? campo(ind[k], 'valor'); return num(x) ? fmt(x) : sd(); };
    let h = `<div class="card"><details open><summary class="pa-h2">Valuation</summary>${L('P/L', 'pl', Fm.pl)}${L('P/VP', 'pvp', Fm.pvp)}${banco ? '' : L('EV/EBIT', 'evEbit', num(a.evebit) ? nf(a.evebit, 1) : sd())}${L('LPA 12m', 'lpa', 'R$ ' + Fm.lpa)}${L('VPA', 'vpa', 'R$ ' + Fm.vpa)}</details>
      <details open><summary class="pa-h2">Rentabilidade</summary>${L('ROE 12m', 'roe', Fm.roe12)}${L('ROE média 5 anos', 'roe5a', Fm.roe5 + ' (não confirmada)')}${L('ROIC', 'roic', num(a.roic) ? nf(a.roic, 1) + '%' : sd())}${L('Margem líquida', 'margemLiquida', fv('margemLiquida', x => nf(x, 1) + '%'))}${banco ? '' : L('Margem EBITDA', 'margemEbitda', fv('margemEbitda', x => nf(x, 1) + '%'))}</details>
      ${banco ? '<p class="sm mut">Bancos e seguradoras: EV/EBIT e dívida/EBITDA não se aplicam (regra da casa).</p>' : `<details open><summary class="pa-h2">Endividamento</summary>${L('Dív. líq./EBITDA 12m', 'divLiqEbitda', fv('divLiqEbitda', x => nf(x, 2) + 'x'))}${num(ltm.divLiqEbitdaAjustado) ? L('Dív. líq./EBITDA ajustado 12m', 'divLiqEbitda', nf(ltm.divLiqEbitdaAjustado, 2) + 'x') : ''}${L('Dívida líquida', 'dividaLiquida', fv('dividaLiquida', mi))}</details>`}
      <details open><summary class="pa-h2">Dividendos</summary>${L('Dividend yield 12m', 'dy', Fm.dy)}${L('DPA 12m', 'dpa', 'R$ ' + Fm.dpa)}${L('Payout', 'payout', fv('payout', x => nf(x, 0) + '%'))}</details>
      ${fonteHTML((f && f.fonte) || 'Comitê (premissas) e CVM', null)}</div>`;
    const anos = anual(f);
    if (anos.length >= 2) {
      const opc = [['lucro', 'Lucro líquido', r => campo(r, 'lucroLiquidoControlador', 'lucroControlador', 'lucroLiquido'), mi], ['receita', 'Receita', r => campo(r, 'receitaLiquida', 'receita'), mi], ['ebitda', 'EBITDA', r => campo(r, 'ebitda'), mi], ['margem', 'Margem líquida', r => campo(r, 'margemLiquida'), x => nf(x, 1) + '%'], ['roe', 'ROE', r => campo(r, 'roe'), x => nf(x, 1) + '%'], ['lpa', 'LPA', r => campo(r, 'lpa'), x => 'R$ ' + nf(x, 2)], ['dpa', 'DPA', r => campo(r, 'dpa'), x => 'R$ ' + nf(x, 2)], ['divLiqEbitda', 'Dív. líq./EBITDA', r => campo(r, 'divLiqEbitda'), x => nf(x, 1) + 'x']];
      if (banco) for (let i = opc.length - 1; i >= 0; i--) if (opc[i][0] === 'ebitda' || opc[i][0] === 'divLiqEbitda') opc.splice(i, 1);   // bancos/seguradoras: sem EBITDA nem dívida/EBITDA (regra da casa)
      const sel = opc.find(o => o[0] === ctx.indSel) || opc[0];
      const it = anos.slice(-10).map(r => ({ lab: String(r.ano).slice(2), v: sel[2](r) }));
      const svg = barrasSVG(it, sel[3], sel[1] + ' por ano', true);
      h += `<div class="card"><div class="pa-h2">${esc(sel[1])} por ano</div><div class="pa-seg pa-rola">${opc.map(o => `<button class="${o === sel ? 'on' : ''}" data-paind="${o[0]}">${esc(o[1])}</button>`).join('')}</div>${svg || semDadoCard(sel[1], '')}${tabelaNums(['Ano', sel[1]], anos.slice(-10).map(r => [String(r.ano), num(sel[2](r)) ? sel[3](sel[2](r)) : '—']))}${fonteHTML((f && f.fonte) || 'CVM — DFP', null)}</div>`;
    } else h += semDadoCard('Indicadores por ano', 'Faltam os demonstrativos anuais da CVM (DFP).');
    return h;
  }

  function abaCheck(ctx) {
    const v = KV(ctx.a), cr = Array.isArray(v.criterios) ? v.criterios : [], ok = cr.filter(c => c.ok === true).length, b = v.buffett;
    let h = `<div class="card"><div class="pa-h2">Diagrama do Cerrado ${iBtn('cerrado')}</div><p><b>${ok} de ${cr.length}</b> critérios atendidos${v.pontos != null ? ` · nota oficial do Comitê ${nfx(ctx.a.nota, 1)}` : ''}</p>
      <div class="pa-seg17">${cr.map(c => `<i class="${c.ok === true ? 'ok' : c.ok === false ? 'bad' : 'nd'}"></i>`).join('')}</div>
      <ul class="pa-check">${cr.map(c => `<li class="${c.ok === true ? 'ok' : c.ok === false ? 'bad' : 'nd'}"><span>${c.ok === true ? '✓' : c.ok === false ? '✗' : '◌'}</span>${esc(c.c)}${c.valor ? ` <small>(${esc(c.valor)})</small>` : ''}</li>`).join('')}</ul>${fonteHTML('Mesa 02 e motor do Comitê')}</div>`;
    if (b && b.pilares) {
      const P = [['competencia', 'Círculo de competência'], ['moat', 'Vantagem competitiva (moat)'], ['roe_roic', 'Retorno sobre o capital'], ['ownerEarnings', 'Lucro do dono (owner earnings)'], ['gestao', 'Alocação de capital'], ['precoValor', 'Preço x valor']];
      h += `<div class="card"><div class="pa-h2">Buffett ${iBtn('buffett')}</div><p><b>Nota ${nfx(b.nota, 1)} de 10</b> · moat ${esc(b.moat || '—')} · ${esc(b.recomendacaoQualitativa || '')}</p>
        ${P.map(([k, n]) => { const x = b.pilares[k]; return `<div class="pa-bar"><span>${esc(n)}</span><div><i style="width:${num(x) ? x * 10 : 0}%"></i></div><b>${num(x) ? nf(x, 0) : '—'}</b></div>`; }).join('')}
        ${b.porque ? `<details class="more"><summary>Por que o Comitê diz ${esc(b.recomendacaoQualitativa || '')}</summary><p class="sm">${esc(b.porque)}</p></details>` : ''}${fonteHTML('Mesa 02 (Buffett e Cerrado)')}</div>`;
    } else h += semDadoCard('Buffett', 'Sem a nota dos 6 pilares.');
    return h;
  }

  function abaProv(ctx) {
    const { a, ev } = ctx, v = KV(a), Fm = F(a);
    const E = ev ? Object.values(ev.eventos || {}).filter(e => e && e.ticker === a.ticker && e.situacao !== 'substituido' && e.situacao !== 'cancelado' && !e.reserva) : [];
    let h = `<div class="card"><div class="pa-tiles"><div class="pa-tile"><span>Dividend yield 12m ${iBtn('dy')}</span><b>${Fm.dy}</b><small>DPA 12m R$ ${Fm.dpa} (por data-com, sem extraordinário)</small></div></div>${fonteHTML('Comitê (premissas)')}</div>`;
    if (E.length) {
      const ord = E.sort((x, y) => String(y.dataCom || y.dataEx || '').localeCompare(String(x.dataCom || x.dataEx || '')));
      const dt = s => s ? new Date(s + 'T12:00').toLocaleDateString('pt-BR') : '—';
      h += `<div class="card"><div class="pa-h2">Proventos anunciados</div><div class="pa-tw"><table class="pa-tab"><tr><th>Tipo</th><th>Data-com</th><th>Pagamento</th><th>Valor</th></tr>${ord.slice(0, 12).map(e => `<tr><td>${esc(e.tipo || '—')}</td><td>${e.dataCom ? dt(e.dataCom) : 'sem dado'}</td><td>${dt(e.pagamento && e.pagamento.data)}</td><td>${num(e.valor) ? 'R$ ' + nf(e.valor, 4) : 'sem dado'}</td></tr>`).join('')}</table></div><p class="sm mut">JCP é bruto: sai 17,5% de IR na fonte.</p>${fonteHTML('comunicados da companhia (robô de proventos)')}</div>`;
    } else h += semDadoCard('Proventos anunciados', 'O robô de proventos ainda não tem anúncio oficial desta ação.');
    const anos = anual(ctx.f).filter(r => num(r.proventosDeclarados) || num(r.dividendosPagos));
    if (anos.length >= 2) h += `<div class="card"><div class="pa-h2">Proventos por ano: declarados × pagos</div><div class="pa-leg"><i class="pa-b1"></i>Declarados sobre o lucro do ano <i class="pa-b2"></i>Pagos em dinheiro no ano</div>${barrasSVG(anos.slice(-10).map(r => ({ lab: String(r.ano).slice(2), v: r.proventosDeclarados, v2: r.dividendosPagos })), mi, 'Proventos declarados e pagos por ano') || ''}
      ${tabelaNums(['Ano', 'Declarados', 'Por ação', 'Payout', 'Pagos no ano'], anos.slice(-10).reverse().map(r => [String(r.ano), mi(r.proventosDeclarados), num(r.dpa) ? 'R$ ' + nf(r.dpa, 3) : '—', num(r.payout) ? nf(r.payout, 0) + '%' : '—', mi(r.dividendosPagos)]))}
      <p class="sm mut">"Declarados" vem da DVA (dividendos + JCP sobre o lucro do ano) e dá o payout; "pagos" vem do fluxo de caixa (DFC) e inclui o que saiu de reservas de anos anteriores. Quando os dois diferem muito, o payout sozinho engana.</p>${fonteHTML((ctx.f && ctx.f.fonte) || 'CVM')}</div>`;
    return h;
  }

  function abaRes(ctx) {
    const anos = anual(ctx.f);
    if (anos.length < 2) return semDadoCard('Resultados', 'Faltam os demonstrativos anuais da CVM (DFP).');
    const rec = r => campo(r, 'receitaLiquida', 'receita'), luc = r => campo(r, 'lucroLiquidoControlador', 'lucroControlador', 'lucroLiquido');
    const it = anos.slice(-10).map(r => ({ lab: String(r.ano).slice(2), v: rec(r), v2: luc(r) }));
    const linhas = [['Receita líquida', rec], ['Lucro bruto', r => campo(r, 'lucroBruto')], ['EBITDA', r => campo(r, 'ebitda')], ['EBIT', r => campo(r, 'ebit')], ['Lucro do acionista', luc], ['Lucro do grupo (consolidado)', r => campo(r, 'lucroLiquidoConsolidado', 'lucroConsolidado')], ['Margem líquida', r => campo(r, 'margemLiquida')], ['Dívida líquida', r => campo(r, 'dividaLiquida')], ['Caixa', r => campo(r, 'caixa')], ['Patrimônio do acionista', r => campo(r, 'patrimonioControlador', 'plControlador', 'patrimonio')]];
    const ult = anos.slice(-6).reverse();
    let h = `<div class="card"><div class="pa-h2">Receita × lucro do acionista</div><div class="pa-leg"><i class="pa-b1"></i>Receita <i class="pa-b2"></i>Lucro do acionista</div>${barrasSVG(it, mi, 'Receita e lucro por ano') || ''}${fonteHTML((ctx.f && ctx.f.fonte) || 'CVM — DFP')}</div>
      <div class="card"><div class="pa-h2">Tabela anual</div><div class="pa-tw"><table class="pa-tab"><tr><th></th>${ctx.f && ctx.f.ltm ? '<th>12 meses</th>' : ''}${ult.map(r => `<th>${esc(String(r.ano))}</th>`).join('')}</tr>
      ${linhas.map(([n, fn]) => { const cel = x => `<td>${num(x) ? (n.startsWith('Margem') ? nf(x, 1) + '%' : mi(x)) : '—'}</td>`; return `<tr><th>${esc(n)}</th>${ctx.f && ctx.f.ltm ? cel(fn(ctx.f.ltm)) : ''}${ult.map(r => cel(fn(r))).join('')}</tr>`; }).join('')}</table></div>
      <p class="sm mut">Lucro do acionista = parte do lucro que fica para quem tem a ação (sem a dos sócios minoritários das controladas).</p>${fonteHTML((ctx.f && ctx.f.fonte) || 'CVM — DFP e ITR')}</div>`;
    return h;
  }

  function abaRec(ctx) {
    const an = ctx.an, seg = (an && an.receitaPorNegocio) || (ctx.f && ctx.f.receitas && ctx.f.receitas.segmentos) || [], geo = (an && an.receitaPorPais) || (ctx.f && ctx.f.receitas && ctx.f.receitas.geografia) || [];
    const cores = ['var(--bar)', 'var(--gold)', 'var(--info)', 'var(--ok)', 'var(--warn)', 'var(--mut2)'];
    const rosca = (titulo, L, nomeK) => { const ok = L.filter(x => num(x.pct)); if (!ok.length) return semDadoCard(titulo, 'Sem a abertura no documento oficial.');
      const segs = ok.slice(0, 6).map((x, i) => ({ k: x[nomeK] || x.nome || x.pais, v: x.pct, c: cores[i], label: x[nomeK] || x.nome || x.pais }));
      let svg = ''; try { svg = donutSVG(segs.map(s => ({ k: s.k, val: s.v, cor: s.c })), `<b>${esc(ok[0].periodo || (String(ok[0].fonte || '').match(/\b[1-4]T\d\d\b/) || [''])[0])}</b>`) } catch (e) { svg = ''; }
      return `<div class="card"><div class="pa-h2">${esc(titulo)}</div><div class="pa-rosca">${svg}<ul class="pa-ul">${segs.map(s => `<li><i style="background:${s.c}"></i>${esc(s.label)} <b>${nf(s.v, 1)}%</b></li>`).join('')}</ul></div>${fonteHTML(ok[0].fonte || '')}</div>`; };
    return rosca('Receita por negócio', seg, 'nome') + rosca('Receita por origem', geo, 'pais');
  }

  function abaComp(ctx) {
    const { a, cl } = ctx, mp = cl && cl.acoes && cl.acoes[a.ticker];
    if (!mp || serie(cl, a.ticker).length < 3) return semDadoCard('Comparadores', 'Falta a série longa de cotações.');
    const usa = [[mp, 'p'], [cl.ibov, 'p'], [cl.cdi, 'i'], [cl.ipca, 'i']].filter(x => x[0]), fim = fimComum(cl, usa);
    const per = ctx.perComp || 5, ini = mesAdd(fim, -per * 12);
    if (retPreco(mp, fim, per * 12) == null) return semDadoCard('Comparadores', 'A série de ' + a.ticker + ' não cobre ' + per + ' anos até ' + mesBR(fim) + '.');
    const S2 = [{ pts: curvaPreco(mp, ini, fim), cls: 'pa-l1', n: a.ticker }, { pts: cl.ibov ? curvaPreco(cl.ibov, ini, fim) : [], cls: 'pa-l2', n: 'Ibovespa' }, { pts: curvaIndice(cl.cdi, ini, fim), cls: 'pa-l3', n: 'CDI' }, { pts: curvaIndice(cl.ipca, ini, fim), cls: 'pa-l4', n: 'IPCA' }];
    const faltam = S2.filter(s => s.pts.length < 2).map(s => s.n), ok = S2.filter(s => s.pts.length >= 2), fimR = s => s.pts[s.pts.length - 1][1];
    return `<div class="card"><div class="pa-h2">${esc(a.ticker)} contra Ibovespa, CDI e inflação</div><div class="pa-seg">${[1, 3, 5, 10].map(n => `<button class="${n === per ? 'on' : ''}" data-pacomp="${n}" ${retPreco(mp, fim, n * 12) != null ? '' : 'aria-disabled="true"'}>${n}A</button>`).join('')}</div>
      ${linhaSVG(ok, y => nf(y, 0) + '%', 'Retorno acumulado') || ''}<div class="pa-leg">${ok.map(s => `<span><i class="${s.cls}"></i>${esc(s.n)} <b class="${fimR(s) >= 0 ? 'up' : 'dn'}">${pctx(fimR(s), 1, 1)}</b></span>`).join('')}</div>
      <p class="sm mut">De ${mesBR(ini)} a ${mesBR(fim)}, todos no mesmo período. Só a variação do preço (sem dividendos).${faltam.length ? ' Sem dado completo no período: ' + esc(faltam.join(', ')) + '.' : ''}</p>${fonteHTML((cl.fonteTxt || 'cotações') + ' · CDI e IPCA: Banco Central')}</div>`;
  }

  function abaLxc(ctx) {
    const anos = anual(ctx.f).filter(r => num(campo(r, 'lpa'))), fa = ctx.cl && ctx.cl.fechamentoAnual && ctx.cl.fechamentoAnual[ctx.a.ticker];
    if (anos.length < 2) return semDadoCard('Lucro × Cotação', 'Faltam o lucro por ação de cada ano (CVM) e as cotações de fim de ano.');
    const it = anos.slice(-10).map(r => ({ lab: String(r.ano).slice(2), v: campo(r, 'lpa'), v2: fa && num(fa[r.ano]) ? fa[r.ano] : null }));
    return `<div class="card"><div class="pa-h2">Lucro por ação × cotação no fim do ano</div><div class="pa-leg"><i class="pa-b1"></i>Lucro por ação <i class="pa-b2"></i>Cotação em 31/12</div>${barrasSVG(it, x => 'R$ ' + nf(x, 2), 'Lucro por ação e cotação') || ''}
      ${tabelaNums(['Ano', 'LPA', 'Cotação'], it.map(i => ['20' + i.lab, num(i.v) ? 'R$ ' + nf(i.v, 2) : '—', num(i.v2) ? 'R$ ' + nf(i.v2, 2) : '—']))}
      ${ctx.an && ctx.an.lucroXCotacao ? `<p class="sm">${esc(ctx.an.lucroXCotacao)}</p>` : ''}${fonteHTML(((ctx.f && ctx.f.fonte) || 'CVM') + ' · ' + ((ctx.cl && ctx.cl.fonteTxt) || 'cotações'))}</div>`;
  }

  function abaSobre(ctx) {
    let h = perfilHTML ? `<div class="card">${perfilHTML(ctx.a.ticker)}</div>` : '';
    return h;
  }

  // Comunicados oficiais (comunicados.js: CVM IPE para ações, Fundos.NET para FIIs), mais novos primeiro, com "Ver PDF"
  const GRUPOS = [['todos', 'Todos', () => true], ['fato', 'Fatos relevantes', d => /fato relevante/i.test(d.categoria + ' ' + d.tipo)],
    ['res', 'Resultados', d => /econ[oô]mico-financeiros|relat[oó]rio gerencial|informe (mensal|trimestral|anual)|demonstra/i.test(d.categoria + ' ' + d.tipo)],
    ['prov', 'Proventos', d => /aviso aos acionistas|proventos|rendimento|amortiza/i.test(d.categoria + ' ' + d.tipo + ' ' + d.assunto)],
    ['com', 'Comunicados', d => /comunicado/i.test(d.categoria)], ['ass', 'Assembleias', d => /assembl/i.test(d.categoria + ' ' + d.tipo)]];
  const RUIDO = d => /valores mobili[aá]rios negociados|instr\. cvm n[ºo] 358/i.test(d.categoria);
  function abaCom(ctx) {
    const c = ctx.co, L = c && Array.isArray(c.documentos) ? c.documentos.filter(d => d && d.data) : null;
    if (!L) return semDadoCard('Comunicados', 'Não foi possível ler a lista oficial de documentos agora. Abra de novo mais tarde.');
    if (!L.length) return semDadoCard('Comunicados', 'Nenhum documento oficial encontrado nos últimos 24 meses.');
    const g = GRUPOS.find(x => x[0] === ctx.comGrupo) || GRUPOS[0], base = g[0] === 'todos' ? L.filter(d => !RUIDO(d)) : L.filter(g[2]);
    const lim = ctx.comLim || 20, hoje = Date.now(), dt = s => new Date(s + 'T12:00').toLocaleDateString('pt-BR');
    const item = d => { const novo = hoje - Date.parse(d.data + 'T12:00') < 3 * 864e5, u = urlOk(d.url);
      return `<li class="pa-doc"><div><small>${dt(d.data)}${d.hora ? ' · ' + esc(d.hora) : ''} · ${esc(d.categoria || '')}${novo ? ' <em class="chip ok">novo</em>' : ''}</small><b>${esc(d.assunto || d.tipo || d.especie || 'Documento')}</b>${d.assunto && d.tipo && !/^outros/i.test(d.tipo) ? `<small>${esc(d.tipo)}</small>` : ''}</div>${u ? `<a class="btn sm ghost" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Ver PDF</a>` : '<small class="mut">sem link</small>'}</li>`; };
    return `<div class="card"><div class="pa-h2">Comunicados oficiais</div><div class="pa-seg pa-rola">${GRUPOS.map(x => `<button class="${x === g ? 'on' : ''}" data-pacg="${x[0]}">${esc(x[1])}</button>`).join('')}</div>
      ${base.length ? `<ul class="pa-docs">${base.slice(0, lim).map(item).join('')}</ul>${base.length > lim ? `<button class="btn ghost block" data-pacmais>Ver mais (${base.length - lim})</button>` : ''}` : '<p class="sm mut">Nenhum documento deste tipo nos últimos 24 meses.</p>'}
      <p class="sm mut">${g[0] === 'todos' ? 'Em "Todos" ficam de fora os avisos de compra e venda de ações por diretores (rotina da CVM). ' : ''}O PDF abre no site oficial${c.tipo === 'fii' || /fnet|fundos/i.test(String(c.fonte)) ? ' (Fundos.NET da B3)' : ' (CVM)'}.</p>
      ${fonteHTML((typeof c.fonte === 'string' ? c.fonte : 'CVM / Fundos.NET') + (c.geradoEm ? ', lido em ' + new Date(c.geradoEm).toLocaleDateString('pt-BR') : ''))}</div>`;
  }

  function abaConversa(ctx) {
    const an = ctx.an, a = ctx.a;
    if (!an || !an.conversa) return semDadoCard('Conversa do analista', 'A análise de ' + a.ticker + ' ainda não foi escrita pelo especialista.');
    const c = an.conversa, B = (t, cls) => t ? `<div class="pa-msg ${cls || ''}">${esc(t)}</div>` : '';
    const lista = L => Array.isArray(L) && L.length ? `<ul>${L.map(x => `<li>${esc(typeof x === 'string' ? x : x.texto || '')}</li>`).join('')}</ul>` : '';
    let h = `<div class="card"><div class="pa-autor"><span class="pa-av">${esc(String(an.autor || 'A').slice(0, 2).toUpperCase())}</span><div><b>${esc(an.autor || 'Especialista')}</b><small>análise de ${esc(an.data || '')}</small></div></div>
      ${c.oQueFazer ? `<div class="pa-msg pa-dest">${esc(typeof c.oQueFazer === 'string' ? c.oQueFazer : (c.oQueFazer.texto || JSON.stringify(c.oQueFazer)))}</div>` : ''}
      ${B(c.oQueFaz)}${B(c.comoGanhaDinheiro)}${c.ultimoResultado ? `<div class="pa-msg"><b>Último resultado.</b> ${esc(typeof c.ultimoResultado === 'string' ? c.ultimoResultado : (c.ultimoResultado.texto || ''))}</div>` : ''}
      ${Array.isArray(c.oQueEstaBom) && c.oQueEstaBom.length ? `<div class="pa-msg pa-bom"><b>O que está bom</b>${lista(c.oQueEstaBom)}</div>` : ''}
      ${Array.isArray(c.oQuePreocupa) && c.oQuePreocupa.length ? `<div class="pa-msg pa-preoc"><b>O que preocupa</b>${lista(c.oQuePreocupa)}</div>` : ''}
      ${Array.isArray(c.indicadores) && c.indicadores.length ? `<div class="pa-msg"><b>Os números em palavras</b><ul>${c.indicadores.map(i => `<li><b>${esc(i.nome)}${i.valor ? ' (' + esc(i.valor) + ')' : ''}:</b> ${esc(i.frase || '')}${i.fonte ? ` <small class="mut">— ${esc(i.fonte)}</small>` : ''}</li>`).join('')}</ul></div>` : ''}
      <div class="pa-msg"><b>O que eu não consegui confirmar</b>${lista(an.naoConfirmado) || '<p>Nada pendente.</p>'}</div>
      <p class="sm mut">Isto é análise do nosso Comitê, não ordem de compra ou venda; quem decide é você.</p></div>`;
    const d = an.dcfSimples;
    if (d && Array.isArray(d.frases) && d.frases.length) h += `<div class="card"><div class="pa-h2">Preço justo pelo fluxo de caixa, em poucas frases ${iBtn('dcf')}</div>${dcfValido(a) === false ? '<span class="chip warn">DCF sem sentido hoje</span>' : ''}<ol class="pa-ol">${d.frases.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div>`;
    const v = KV(a), p = KP(a), Fm = F(a);
    h += `<div class="card"><details class="more"><summary>Ver todos os números do Comitê</summary><div class="pa-tw"><table class="pa-tab">
      ${[['Preço-base', Fm.preco], ['LPA 12m', 'R$ ' + Fm.lpa], ['VPA', 'R$ ' + Fm.vpa], ['DPA 12m', 'R$ ' + Fm.dpa], ['P/L', Fm.pl], ['P/VP', Fm.pvp], ['Graham', Fm.graham], ['Bazin', Fm.bazin], ['DCF', dcfValido(a) === false ? Fm.dcf + ' (sem sentido hoje)' : Fm.dcf], ['Preço máx. de compra', Fm.max], ['Margem', dcfValido(a) === false ? Fm.margem + ' (DCF sem sentido hoje)' : Fm.margem], ['Ke', Fm.ke], ['g', Fm.g], ['gIni', Fm.gIni], ['ROE 12m', Fm.roe12], ['ROE 5a', Fm.roe5 + ' (não confirmada)'], ['Nota final', nfx(v.notaFinal, 2)], ['Veredito', esc(v.veredito || '—')], ['Teto do consenso', v.consenso ? nf(v.consenso.tetoExposicaoPct, 1) + '%' : '—']].map(([k, x]) => `<tr><th>${k}</th><td>${x}</td></tr>`).join('')}
      </table></div>${v.fontes ? `<p class="sm mut">${esc(String(v.fontes)).slice(0, 600)}</p>` : ''}</details></div>`;
    if (Array.isArray(an.fontes) && an.fontes.length) h += `<div class="card"><div class="pa-h2">Fontes da análise</div><ul class="pa-ul">${an.fontes.map(fz => `<li>${link(fz.url, fz.nome || fz.url || '')} <small>${esc(fz.data || '')}</small></li>`).join('')}</ul></div>`;
    return h;
  }
  const RENDER = { geral: abaGeral, ind: abaInd, check: abaCheck, prov: abaProv, res: abaRes, rec: abaRec, comp: abaComp, lxc: abaLxc, sobre: abaSobre, com: abaCom, conversa: abaConversa };

  async function abrir(a, H, abaIni) {
    ({ getJSON, nf, brl, esc, F, KV, KP, S, sheet, pgAbrir, logoHTML, perfilHTML, perfisCarregar, donutSVG, $, $$, navPush } = H);
    pgAbrir(a.ticker + ' · página completa', async box => {
      box.innerHTML = `<div class="pa-top">${logoHTML(a.ticker, 'lg')}<div><b>${esc(a.ticker)}</b><small>${esc(a.nome || '')}${a.setor && a.setor !== '—' ? ' · ' + esc(a.setor) : ''}</small></div><div class="pa-px"><b>${num(a.precoVivo) && a.precoVivo > 0 ? brl(a.precoVivo) : num(a.preco) && a.preco > 0 ? brl(a.preco) : sd()}</b>${a.pesos && num(a.pesos.carteiraAtual) ? `<small>você tem ${nf(a.pesos.carteiraAtual, 1)}% da carteira</small>` : ''}</div></div>
        <nav class="pa-abas" role="tablist">${ABAS.map(([k, n]) => `<button role="tab" data-paaba="${k}">${esc(n)}</button>`).join('')}</nav><div class="pa-corpo"><p class="sm mut">Carregando…</p></div>`;
      const T = a.ticker;
      const [f, cl, an, ex, ev, co] = await Promise.all([carregar('fundamentos/' + T + '.json'), carregar('cotacoes_longas.json'), carregar('analises/' + T + '.json'), carregar('explicacoes.json'), carregar('proventos_eventos.json'), carregar('comunicados/' + T + '.json')]);
      if (perfisCarregar) { try { perfisCarregar(); } catch (e) { } }
      const seguro = (fn, x) => { try { return fn(x); } catch (e) { return null; } };
      const ctx = { a, f: seguro(norm, f), cl: seguro(normCot, cl), an, ex, ev, co, aba: abaIni || 'geral', perCot: 1, perComp: 5, indSel: 'lucro' };
      const corpo = $('.pa-corpo', box), nav = $('.pa-abas', box), topo = box.closest('.addpg') && $('.add-top', box.closest('.addpg'));
      if (topo) nav.style.top = topo.offsetHeight + 'px';   // abas grudam logo abaixo do cabeçalho (não cobrem o Voltar)
      const pintar = () => {
        $$('[data-paaba]', nav).forEach(b => { const on = b.dataset.paaba === ctx.aba; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); if (on && b.scrollIntoView) b.scrollIntoView({ inline: 'center', block: 'nearest' }); });
        let h; try { h = RENDER[ctx.aba](ctx); } catch (e) { h = semDadoCard('Esta aba', 'Erro ao montar: ' + e.message); }
        corpo.innerHTML = h;
      };
      box.onclick = e => {
        const t = e.target.closest('[data-paaba],[data-per],[data-pacomp],[data-paind],[data-pai],[data-pacg],[data-pacmais]'); if (!t) return;
        if (t.getAttribute('aria-disabled') === 'true') return;
        if (t.dataset.paaba) { ctx.aba = t.dataset.paaba; pintar(); box.parentElement && (box.parentElement.scrollTop = 0); return; }
        if (t.dataset.per) { ctx.perCot = +t.dataset.per; pintar(); return; }
        if (t.dataset.pacomp) { ctx.perComp = +t.dataset.pacomp; pintar(); return; }
        if (t.dataset.paind) { ctx.indSel = t.dataset.paind; pintar(); return; }
        if (t.dataset.pacg) { ctx.comGrupo = t.dataset.pacg; ctx.comLim = 20; pintar(); return; }
        if ('pacmais' in t.dataset) { ctx.comLim = (ctx.comLim || 20) + 20; pintar(); return; }
        if (t.dataset.pai) { const x = ctx.ex && ctx.ex[t.dataset.pai]; const el = sheet(x ? x.titulo || t.dataset.pai : 'Explicação', x ? `<p><b>O que é:</b> ${esc(x.oQueE || '')}</p><p><b>Como ler:</b> ${esc(x.comoLer || '')}</p>${x.porQueImporta ? `<p><b>Por que importa para a carteira:</b> ${esc(x.porQueImporta)}</p>` : ''}${x.formula ? `<p class="sm mut">Conta: ${esc(x.formula)}</p>` : ''}` : '<p class="sm mut">Explicação ainda não escrita.</p>', null);
          const tk = sheet.tok, aberta = () => !el.hidden && sheet.tok === tk;   // voltar do celular fecha só a explicação
          if (navPush) navPush(() => { if (aberta()) { const b = el.querySelector('[data-x]'); if (b) b.click(); } }, aberta); }
      };
      box.onchange = e => { if (e.target.matches('[data-painfl]')) { try { localStorage.setItem('hpp_acao_infl', e.target.checked ? '1' : '0'); } catch (x) { } pintar(); } };
      pintar();
    });
  }
  window.PaginaAcao = { abrir, _t: { linhaSVG, barrasSVG, retornoPeriodo, indiceAcum, serie, mi, norm, normCot, anual, mesAdd, fimComum, retPreco, retIndice, curvaPreco, curvaIndice, urlOk, ini: H => ({ getJSON, nf, brl, esc, F, KV, KP, S, sheet, pgAbrir, logoHTML, perfilHTML, perfisCarregar, donutSVG, $, $$ } = H) } };
})();
