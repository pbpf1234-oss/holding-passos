'use strict';
// Página completa da ação (pedido do dono, 26/12/2026; desenho da Paleta em pareceres/design_pagina_acao_2026-12-26.md).
// Referência só de TELA: o Investidor10. Números: CVM (fundamentos/<T>.json), cotações (cotacoes_longas.json),
// Comitê (carteira_dados.json → a.val) e a conversa do especialista (analises/<T>.json). O app só LÊ:
// nenhum indicador de valuation é recalculado aqui. Únicas contas de apresentação: escala dos gráficos,
// "se tivesse investido R$ 100" e rentabilidade a partir das séries gravadas. Sem dado = "sem dado", nunca estimado.
(function () {
  // app.js roda dentro de uma função fechada: as ferramentas dele chegam por parâmetro em abrir(a, H)
  let getJSON, nf, brl, esc, F, KV, KP, S, sheet, pgAbrir, logoHTML, perfilHTML, perfisCarregar, donutSVG, $, $$, navPush, comiteHTML;
  const ABAS = [['geral', 'Visão geral'], ['ind', 'Indicadores'], ['check', 'Checklist'], ['prov', 'Proventos'], ['res', 'Resultados'], ['rec', 'Receitas'], ['comp', 'Comparadores'], ['lxc', 'Lucro × Cotação'], ['sobre', 'Sobre'], ['com', 'Comunicados'], ['dossie', 'Dossiê'], ['comite', 'Comitê'], ['conversa', 'Conversa do analista']];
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
    cl.series = {}; for (const t of Object.keys(cl.acoes || {})) cl.series[t] = ser(cl.acoes[t]); for (const t of Object.keys(cl.fiis || {})) cl.series[t] = ser(cl.fiis[t]); if (cl.ibov) cl.series.IBOV = ser(cl.ibov);
    for (const t of Object.keys(cl.etfs || {})) { const m = mapaP(cl, t); if (m) cl.series[t] = ser(m); } { const m = mapaP(cl, 'BTC'); if (m) cl.series.BTC = ser(m); }
    cl.indices = { cdi: idx(cl.cdi), ipca: idx(cl.ipca) };
    cl.fechamentoAnual = {}; const todas = Object.assign({}, cl.fiis || {}, cl.acoes || {}); for (const t of Object.keys(todas)) { const o = {}; for (const k of Object.keys(todas[t] || {})) { const x = todas[t][k]; if (k.endsWith('-12') && x && num(x.c)) o[+k.slice(0, 4)] = x.c; } cl.fechamentoAnual[t] = o; }
    const F0 = cl.fonte || {}; cl.fonteTxt = 'Fechamento mensal: ' + (F0.acoes || F0.fiis ? 'Yahoo Finance (B3)' : 'cotações gravadas') + (cl.mesParcial ? '; ' + cl.mesParcial.split('-').reverse().join('/') + ' ainda em curso' : '');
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
  const ETF_USD = new Set(['SPHQ', 'VOO']);
  // ETF em US$ e S&P 500: preço × dólar (BRL=X) do mesmo mês; mês sem dólar fica fora (nunca estimado)
  function emReais(cl, o) { if (!o || !cl || !cl.dolar) return null; const out = {}; for (const k of Object.keys(o)) { const d = cl.dolar[k], x = o[k]; if (d && num(d.c) && d.c > 0 && x) out[k] = { c: num(x.c) ? x.c * d.c : null, a: num(x.a) ? x.a * d.c : null }; } return out; }
  function mapaP(cl, T) {
    if (!cl) return null;
    if (cl.acoes && cl.acoes[T]) return cl.acoes[T]; if (cl.fiis && cl.fiis[T]) return cl.fiis[T];
    if (cl.etfs && cl.etfs[T]) { if (!ETF_USD.has(T)) return cl.etfs[T]; cl._brl = cl._brl || {}; return cl._brl[T] || (cl._brl[T] = emReais(cl, cl.etfs[T])); }
    if (T === 'BTC' && cl.cripto) return cl.cripto.BTCBRL || null;
    return null;
  }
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
    h += blocoCot(ctx);
    // Graham e Bazin do Comitê
    const gb = (nome, id, val, mg, txtMg) => { if (!num(val)) return `<div class="pa-tile"><span>${nome} ${iBtn(id)}</span><b>${sd()}</b></div>`;
      if (val <= 0) return `<div class="pa-tile"><span>${nome} ${iBtn(id)}</span><b>${sd('sem cálculo')}</b><small>lucro, patrimônio ou dividendo por ação não positivo</small></div>`;
      return `<div class="pa-tile"><span>${nome} ${iBtn(id)}</span><b>${brl(val)}</b>${num(mg) ? `<small class="${mg >= 0 ? 'up' : 'dn'}">${txtMg(mg)}</small>` : '<small>diferença: sem dado</small>'}</div>`; };
    h += v2Card(a);
    h += `<div class="card"><div class="pa-h2">${a.val && a.val.v2 ? 'Graham e Bazin (referência)' : 'Preço justo pelo Comitê'}</div><div class="pa-tiles">${gb('Graham', 'graham', v.graham, v.margemGraham, m => 'margem de segurança ' + pctx(m, 1, 1))}${gb('Bazin', 'bazin', v.bazin, v.margemBazin, m => pctx(Math.abs(m), 1) + (m >= 0 ? ' acima' : ' abaixo') + ' do preço (' + Fm.preco + ')')}</div>
      <p class="sm mut">Graham = raiz de 22,5 × lucro por ação × patrimônio por ação. Bazin = dividendo por ação ÷ ${nfx(p.yBazin, 0)}%. ${a.val && a.val.v2 ? 'Método anterior, p' : 'P'}reço máximo de compra do Comitê: ${dcfValido(a) === true ? Fm.max : dcfValido(a) === false ? 'sem sentido hoje (ver a Conversa)' : 'sem dado'}.</p>${fonteHTML('valuation.ps1, Comitê de ' + dataBaseBR())}</div>`;
    h += `<div class="card"><div class="pa-h2">Comitê</div><div class="pa-chips"><span class="chip">${esc(v.veredito || '—')}</span>${v.consenso ? `<span class="chip">teto ${nf(v.consenso.tetoExposicaoPct, 1)}% · risco ${esc(v.consenso.risco || '—')}</span>` : ''}</div>${v.consenso && v.consenso.racional ? `<details class="more"><summary>Por quê</summary><p class="sm">${esc(v.consenso.racional)}</p></details>` : ''}
      <button class="btn" data-paaba="conversa">Ler a conversa do analista ↓</button></div>`;
    return h;
  }
  function blocoCot(ctx) {
    const { a, cl } = ctx, prov = a.classe === 'fiis' ? 'rendimentos' : a.classe === 'acoes' ? 'dividendos' : 'proventos', semAj = a.classe === 'cripto', refs = ctx.refs || []; let h = '';
    // gráfico de cotação (mês fechado; o mês corrente fica de fora das contas)
    const mp = mapaP(cl, a.ticker), pts = serie(cl, a.ticker), fimP = mp ? fimComum(cl, [[mp, 'p']]) : null;
    if (pts.length >= 3 && fimP) {
      const per = ctx.perCot || 1, n = per * 12, ini = mesAdd(fimP, -n), r = retPreco(mp, fimP, n);
      const t0 = r != null ? Date.parse(ini + '-01') : pts[0][0], t1 = Date.parse(fimP + '-01'), sub = pts.filter(q => q[0] >= t0 && q[0] <= t1);
      const svg = linhaSVG([{ pts: sub, cls: 'pa-l1' }], y => nf(y, y < 10 ? 2 : 0), 'Cotação de ' + a.ticker);
      h += `<div class="card"><div class="pa-h2">Cotação ${r != null ? `<b class="${r >= 0 ? 'up' : 'dn'}">${pctx(r, 1, 1)}</b>` : ''}</div>
        <div class="pa-seg">${[1, 5, 10].map(k => `<button class="${k === per ? 'on' : ''}" data-per="${k}" ${retPreco(mp, fimP, k * 12) != null ? '' : 'aria-disabled="true"'}>${k}A</button>`).join('')}</div>
        ${svg || ''}<p class="sm mut">${r != null ? `De ${mesBR(ini)} a ${mesBR(fimP)} (fim de cada mês).` : `Série desde ${mesBR(Object.keys(mp).sort()[0])}: ainda não cobre ${per} ano${per > 1 ? 's' : ''}.`}</p>
        ${ctx.notaCot ? `<p class="sm mut">${esc(ctx.notaCot)}</p>` : ''}${fonteHTML(ctx.fonteCot || cl.fonteTxt || 'cotações gravadas', null)}</div>`;
      const fim = fimComum(cl, [[mp, 'p'], [cl.cdi, 'i'], [cl.ipca, 'i']]);
      const lin = [1, 5, 10].map(k => { const ra = retPreco(mp, fim, k * 12); if (ra == null) return ''; const rA = semAj ? null : retPreco(mp, fim, k * 12, true), rc = retIndice(cl.cdi, fim, k * 12), ri = retIndice(cl.ipca, fim, k * 12);
        return `<li><b>${k} ano${k > 1 ? 's' : ''}:</b> R$ 100 viraram <b>${brl(100 * (1 + ra / 100))}</b> só com o preço${rA != null ? `, ou <b>${brl(100 * (1 + rA / 100))}</b> reinvestindo os ${prov}` : ''}${rc != null ? ` · no CDI, ${brl(100 * (1 + rc / 100))}` : ''}${ri != null ? ` · a inflação foi ${pctx(ri, 1)}` : ''}</li>`; }).join('');
      if (lin) h += `<div class="card"><div class="pa-h2">Se você tivesse investido R$ 100</div><ul class="pa-ul">${lin}</ul><p class="sm mut">Até ${mesBR(fim)}, último mês fechado com CDI e IPCA publicados.${semAj ? '' : ` "Reinvestindo os ${prov}" usa o preço ajustado por proventos do Yahoo Finance; não é extrato da corretora.`}</p>${fonteHTML((ctx.fonteCot || cl.fonteTxt || 'cotações') + ' · CDI e IPCA: Banco Central')}</div>`;
      let infl = false; try { infl = localStorage.getItem('hpp_acao_infl') === '1'; } catch (e) { }
      const per2 = [[1, '1M'], [6, '6M'], [12, '1A'], [36, '3A'], [60, '5A'], [120, '10A']];
      const real = (x, m) => { if (x == null) return null; if (!infl) return x; const ri = retIndice(cl.ipca, fim, m); return ri == null ? null : ((1 + x / 100) / (1 + ri / 100) - 1) * 100; };
      const cel = x => x == null ? '<td>—</td>' : `<td><span class="${x >= 0 ? 'up' : 'dn'}">${pctx(x, 1, 1)}</span></td>`;
      if (fim) h += `<div class="card"><div class="pa-h2">Rentabilidade${infl ? ' acima da inflação' : ''}</div><label class="pa-tg"><input type="checkbox" data-painfl ${infl ? 'checked' : ''}> Descontar a inflação</label>
        <div class="pa-tw"><table class="pa-tab"><tr><th></th>${per2.map(q => `<th>${q[1]}</th>`).join('')}</tr><tr><th>${esc(a.ticker)}</th>${per2.map(q => cel(real(retPreco(mp, fim, q[0]), q[0]))).join('')}</tr><tr><th>CDI</th>${per2.map(q => cel(real(retIndice(cl.cdi, fim, q[0]), q[0]))).join('')}</tr>${refs.filter(r => r.mapa).map(r => `<tr><th>${esc(r.rot)}</th>${per2.map(q => cel(real(retPreco(r.mapa, fim, q[0]), q[0]))).join('')}</tr>`).join('')}</table></div>
        <p class="sm mut">Até ${mesBR(fim)}. Só a variação do preço. "—" = a série não cobre o período.</p>${fonteHTML((ctx.fonteCot || cl.fonteTxt || 'cotações') + ' · IPCA e CDI: Banco Central')}</div>`;
    } else h += semDadoCard('Cotação, R$ 100 e rentabilidade', 'Falta a série longa de cotações.');
    return h;
  }
  const dcfValido = a => { const x = KV(a).dcfValido; return typeof x === 'boolean' ? x : null; };   // decidido pelo motor (valuation.ps1)

  // ───────── INDICADORES (02/01/2027, Rigel + Paleta): cálculo nosso a partir de documento oficial, vindo de indicadores/<T>.json ─────────
  // O app só LÊ e mostra; os de cotação são refeitos por Indicadores.precoDia (rótulo "de hoje"), nunca gravam em val nem mudam o Comitê.
  const LEITURA = { bom: ['ok', '✓ bom'], atencao: ['warn', '! atenção'], ruim: ['bad', '✗ ruim'], semRef: ['mut', '◌ sem referência'], semDado: ['mut', '◌ sem dado'], naoSeAplica: ['mut', '— não se aplica'] };
  const EXPL_ID = { dy12: 'dy', dpa12: 'dpa', roe12: 'roe', mLiquida: 'margemLiquida', mEbitda: 'margemEbitda', divEbitda: 'divLiqEbitda', divLiq: 'dividaLiquida' };
  function valorInd(i) {
    if (i.unidade === 'texto') return i.texto ? esc(i.texto) : '—';
    if (!num(i.valor)) return '—';
    switch (i.unidade) { case 'x': return nf(i.valor, 2) + 'x'; case '%': return nf(i.valor, 1) + '%'; case 'R$': return brl(i.valor); case 'R$ mi': return mi(i.valor); case 'n': return nf(i.valor, 0); default: return nf(i.valor, 2); }
  }
  // Ressalvas da auditoria (indicadores_ressalvas.json, do 32 do card 02 e do 36 do 06; 02/01/2027): no campo com ressalva o chip NUNCA é bom/ruim; o valor continua visível e a folha mostra o texto
  LEITURA.ressalva = ['warn', '! ressalva']; LEITURA.emRevisao = ['warn', '! em revisão'];
  function aplicarRessalvas(j, R, ticker) {
    const lista = R && R.ressalvas && R.ressalvas[ticker]; if (!j || !Array.isArray(j.itens) || !Array.isArray(lista) || !lista.length) return j;
    const itens = j.itens.map(i => {
      const ms = lista.filter(r => (r.campos || []).indexOf(i.id) >= 0); if (!ms.length) return i;
      const forte = ms.find(r => r.tipo === 'emRevisao') || ms.find(r => r.tipo === 'ressalva');
      const o = Object.assign({}, i, { ressalvas: ms.map(r => ({ tipo: r.tipo, texto: r.texto, fonte: r.fonte })) });
      if (forte && ['bom', 'atencao', 'ruim'].indexOf(i.leitura) >= 0) { o.leituraOriginal = i.leitura; o.leitura = forte.tipo; }
      return o;
    });
    return Object.assign({}, j, { itens });
  }
  const chipInd = l => { const c = LEITURA[l] || LEITURA.semDado; return `<span class="chip ${c[0]}">${c[1]}</span>`; };
  const selo = i => i.tipo === 'preco' && i.origemPreco ? `cotação ${esc(i.origemPreco)}` : [i.periodo, i.doc && String(i.doc).replace(/\.zip$/, '')].filter(Boolean).map(esc).join(' · ');
  function indicadoresHTML(ctx) {
    const j = ctx.indVivo || ctx.ind; if (!j || !Array.isArray(j.itens)) return '';
    const grupos = []; j.itens.forEach(i => { let g = grupos.find(x => x.n === (i.grupo || 'Outros')); if (!g) grupos.push(g = { n: i.grupo || 'Outros', l: [] }); g.l.push(i); });
    const cot = j.precoDia ? `Indicadores de preço com a cotação de hoje (${esc(j.precoDia.rotulo)}); os demais vêm do último documento oficial.` : `Indicadores de preço com o preço-base do Comitê (${esc(dataBaseBR())}); os demais vêm do último documento oficial.`;
    return `<div class="card"><div class="pa-h2">Indicadores calculados por nós</div><p class="sm mut">${cot} Toque numa linha para ver a conta, o documento e como ler.</p>` +
      grupos.map(g => `<details open><summary class="pa-h2">${esc(g.n)}</summary>${g.l.map(i => `<button type="button" class="pa-row pa-ind" data-paind2="${esc(i.id)}" style="background:none;border:0;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer"><span>${esc(i.nome)} <small class="mut">${selo(i)}</small></span><b>${i.leitura === 'naoSeAplica' ? '' : valorInd(i)} ${chipInd(i.leitura)}</b></button>`).join('')}</details>`).join('') +
      `${fonteHTML('Cálculo nosso: CVM (DFP/ITR), Fundos.NET e B3; gerado em ' + esc(String(j.geradoEm || '').slice(0, 10)))}</div>`;
  }
  function folhaIndicador(ctx, id) {
    const j = ctx.indVivo || ctx.ind, i = j && j.itens.find(x => x.id === id); if (!i) return;
    const ex = ctx.ex && (ctx.ex[id] || ctx.ex[EXPL_ID[id]]), L = (t, x) => x ? `<p><b>${t}</b> ${x}</p>` : '';
    const faixa = i.faixa ? `${esc(i.faixa.regra)} <small class="mut">(fonte: ${esc(i.faixa.fonte)})</small>` : 'Sem faixa escrita com fonte para este indicador: não classifico como bom ou ruim, só mostro o número.';
    const insumos = (i.insumos || []).length ? `<ul class="pa-ul">${i.insumos.map(x => `<li><b>${esc(x.rotulo)}:</b> ${esc(x.valor)}<br><small class="mut">${[x.doc, x.conta, x.periodo, x.entregue ? 'entregue em ' + x.entregue : ''].filter(Boolean).map(esc).join(' · ')}</small></li>`).join('')}</ul>` : '';
    const vivo = i.tipo === 'preco' ? `<p class="sm mut">Indicador de cotação (${esc(i.origemPreco || '')}); não é o valuation do Comitê, que continua na Visão geral.</p>` : '';
    const html = `<p>${chipInd(i.leitura)} <b>${i.leitura === 'naoSeAplica' ? '' : valorInd(i)}</b></p>` +
      (ex ? L('O que é:', esc(ex.oQueE || '')) : '') +
      (i.leitura === 'naoSeAplica' ? L('Por que não se aplica:', esc(i.conta || '')) : (L('A conta:', esc(i.conta || '')) + (i.leitura === 'semDado' && i.naoInforma ? L('Não informado:', 'procurei em ' + esc(i.naoInforma.procurei)) : ''))) +
      (i.valorAlternativo ? `<p class="sm mut">Valor da base incompleta (não usado): ${esc(nf(i.valorAlternativo.valor, 2))} — ${esc(i.valorAlternativo.fonte)}</p>` : '') +
      (i.aviso ? `<p class="sm"><b>Atenção:</b> ${esc(i.aviso)}</p>` : '') +
      (i.ressalvas || []).map(r => `<p class="sm" style="border-left:3px solid var(--warn,#b7791f);padding-left:8px"><b>${r.tipo === 'emRevisao' ? 'Em revisão' : r.tipo === 'ressalva' ? 'Ressalva' : 'Nota'} da auditoria:</b> ${esc(r.texto)}<br><small class="mut">Fonte: ${esc(r.fonte)}</small></p>`).join('') +
      (i.leituraOriginal ? `<p class="sm mut">A faixa escrita da casa diria "${esc((LEITURA[i.leituraOriginal] || [0, ''])[1].replace(/^\S+ /, ''))}", mas o dado está com ressalva: não classifico como bom ou ruim.</p>` : '') +
      (i.leitura !== 'naoSeAplica' ? L('Como ler no setor:', faixa) + (ex && ex.comoLer ? `<p class="sm mut">${esc(ex.comoLer)}</p>` : '') : '') +
      (insumos ? `<p><b>Números usados e de onde vêm:</b></p>${insumos}` : '') + vivo +
      `<p class="sm mut">Documento: ${esc([i.doc, i.periodo, i.entregue ? 'entregue em ' + i.entregue : ''].filter(Boolean).join(' · ') || 'cotação e contas acima')}</p>`;
    const el = sheet(i.nome, html);
    const tk = sheet.tok, aberta = () => !el.hidden && sheet.tok === tk;
    if (navPush) navPush(() => { if (aberta()) { const b = el.querySelector('[data-x]'); if (b) b.click(); } }, aberta);
  }
  // Conversa no estilo release (Paleta, 02/01/2027): módulo conversa_release.js sob demanda; sem o bloco "release" em analises/<T>.json, a tela antiga de balões continua
  const relH = () => ({ esc, logoHTML, linhaSVG, barrasSVG, donutSVG, tabelaNums, sheet, navPush, KV, dataBase: () => S && S.dados && S.dados.dataBase });
  function tentaRelease(ctx) { try { if (ctx.an && ctx.an.release && typeof window !== 'undefined' && window.ConversaRelease) return window.ConversaRelease.html(ctx, relH()); } catch (e) { } return null; }
  function libRel() {
    if (typeof window !== 'undefined' && window.ConversaRelease) return Promise.resolve(window.ConversaRelease);
    return new Promise(ok => { try { const sc = document.createElement('script'); sc.src = 'conversa_release.js?t=' + Math.floor(Date.now() / 300000); sc.onload = () => ok(window.ConversaRelease || null); sc.onerror = () => ok(null); document.head.appendChild(sc); } catch (e) { ok(null); } });
  }
  function libInd() {
    if (typeof window !== 'undefined' && window.Indicadores) return Promise.resolve(window.Indicadores);
    return new Promise(ok => { try { const sc = document.createElement('script'); sc.src = 'indicadores.js?t=' + Math.floor(Date.now() / 300000); sc.onload = () => ok(window.Indicadores || null); sc.onerror = () => ok(null); document.head.appendChild(sc); } catch (e) { ok(null); } });
  }

  function abaInd(ctx) {
    const { a, f } = ctx, v = KV(a), Fm = F(a), banco = /banc|segur|financ/i.test((a.setor || '') + ' ' + (KV(a).buffett && KV(a).buffett.subsetor || ''));
    const ltm = (f && f.ltm) || {}, ind = (f && f.indicadores) || {};
    const L = (lb, id, val) => `<div class="pa-row"><span>${esc(lb)} ${iBtn(id)}</span><b>${val}</b></div>`;
    const fv = (k, fmt) => { const x = campo(ltm, k) ?? campo(ind[k], 'valor'); return num(x) ? fmt(x) : sd(); };
    const novoInd = ctx.ind ? indicadoresHTML(ctx) : '';
    let h = novoInd || `<div class="card"><details open><summary class="pa-h2">Valuation</summary>${L('P/L', 'pl', Fm.pl)}${L('P/VP', 'pvp', Fm.pvp)}${banco ? '' : L('EV/EBIT', 'evEbit', num(a.evebit) ? nf(a.evebit, 1) : sd())}${L('LPA 12m', 'lpa', 'R$ ' + Fm.lpa)}${L('VPA', 'vpa', 'R$ ' + Fm.vpa)}</details>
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
    return h + cardMagicaLivro(ctx);
  }

  // Fórmula Mágica do livro (Greenblatt), só consulta (pedido do dono, 27/12/2026): números de formula_magica_livro.json
  // (Prumo, conferido pelo Esquadro); aqui só se lê e se ordena para mostrar. Não muda nota, recomendação nem a Mágica da Nota Final.
  function cardMagicaLivro(ctx) {
    const j = ctx.fm, A = j && j.ativos, x = A && A[ctx.a.ticker], tit = 'Fórmula Mágica do livro (Greenblatt)';
    if (!x) return semDadoCard(tit, 'O cálculo desta ação ainda não foi gravado.');
    const ROT = { 'passa': ['ok', '✓', 'Passa'], 'nao passa': ['bad', '✗', 'Não passa'], 'nao se aplica': ['nd', '◌', 'Não se aplica'], 'sem dado': ['nd', '◌', 'Sem dado'] };
    const rot = y => ROT[y.resultado] || ['nd', '◌', y.resultado || '—'];
    const dBR = d => /^\d{4}-\d{2}-\d{2}/.test(d || '') ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : '—';
    const pct = y => y.resultado !== 'sem dado' && num((y.roa || {}).v) ? nf(y.roa.v, 2) + '%' : '—', plTx = y => num((y.pl || {}).v) ? nf(y.pl.v, 1) : '—';
    const r = rot(x), roa = x.roa || {}, pl = x.pl || {}, plC = (KV(ctx.a) || {}).pl, nR = Array.isArray(j.ranking) ? j.ranking.length : 0;
    const mudou = num(plC) && num(pl.v) && Math.abs(plC - pl.v) >= 0.05;
    const vRoa = y => num((y.roa || {}).v) ? y.roa.v : -1e9;
    const lin = Object.values(A).filter(y => y && y.resultado !== 'nao se aplica').sort((p, q) => vRoa(q) - vRoa(p));
    const fora = Object.values(A).filter(y => y && y.resultado === 'nao se aplica').map(y => y.ticker);
    let h = `<div class="card"><div class="pa-h2">${tit} ${iBtn('magicaLivro')}</div><ul class="pa-check"><li class="${r[0]}"><span>${r[1]}</span><b>${esc(r[2])}</b></li></ul>`;
    if (x.resultado === 'passa' || x.resultado === 'nao passa') h += `<div class="pa-tiles"><div class="pa-tile"><span>Retorno sobre os ativos (ROA)</span><b>${num(roa.v) ? nf(roa.v, 2) + '%' : sd()}</b><small>mínimo do livro: 25% · 12 meses até ${esc(dBR(roa.dtFim))}</small></div><div class="pa-tile"><span>P/L</span><b>${num(pl.v) ? nf(pl.v, 1) : sd()}</b><small>do Comitê de ${esc(dBR(pl.dataBase))}${x.posicao ? ' · ' + x.posicao + 'º menor P/L entre as ' + nR + ' que passam' : ''}</small></div></div>`;
    h += `<p class="sm">${esc(x.motivo || '')}</p>`;
    if (x.desconfiar) h += `<p class="sm" style="border-left:3px solid var(--warn);padding-left:8px">P/L de 5 ou menos: o livro manda desconfiar e tirar da lista.</p>`;
    if (mudou) h += `<p class="sm mut">O P/L do Comitê mudou desde este cálculo (agora ${nf(plC, 1)}); o quadro atualiza na próxima rodada.</p>`;
    if (lin.length) h += `<details class="more"><summary>Como ficaram as suas ações</summary><div class="pa-tw"><table class="pa-tab"><tr><th>Ação</th><th>ROA</th><th>P/L</th><th>Resultado</th></tr>${lin.map(y => `<tr><th>${esc(y.ticker)}</th><td>${pct(y)}</td><td>${plTx(y)}</td><td>${esc(rot(y)[2])}</td></tr>`).join('')}</table></div>${fora.length ? `<p class="sm mut">Não se aplica (financeiras e utilidades públicas): ${esc(fora.join(', '))}.</p>` : ''}</details>`;
    h += `<p class="sm mut">Só consulta: não muda a nota nem a recomendação. A Fórmula Mágica que vale 10% da Nota Final continua a do Comitê (ROIC e EV/EBIT).</p>${fonteHTML('ROA: balanço consolidado na CVM; P/L: Comitê. Conta do Prumo, conferida pelo Esquadro')}</div>`;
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

  // Evolucao dos ultimos trimestres lida pelo especialista (regra do dono, 28/12/2026: 3 ultimos trimestres + relatorios periodicos do RI)
  function evolHTML(ctx) {
    const e = ctx.an && ctx.an.evolucaoTrimestres; if (!e || !e.texto) return '';
    const furos = Array.isArray(e.furos) && e.furos.length ? `<div class="pa-h2" style="margin-top:8px">Furos encontrados</div><ul class="sm">${e.furos.map(x => `<li>${esc(String(x))}</li>`).join('')}</ul>` : '';
    const fontes = Array.isArray(e.fontes) ? e.fontes.filter(f => f && (f.url || f.titulo)).map(f => link(f.url, (f.titulo || 'documento') + (f.data ? ' (' + f.data + ')' : ''))).join(' · ') : '';
    return `<div class="card"><div class="pa-h2">Evolução dos últimos trimestres (leitura do especialista)</div>${e.resumo ? `<p style="margin:6px 0"><b>${esc(String(e.resumo))}</b></p>` : ''}<div class="sm" style="white-space:pre-wrap">${esc(String(e.texto).replace(/\*\*/g, ''))}</div>${furos}${e.advogado ? `<p class="sm" style="margin:6px 0 0"><b>Advogado do Diabo:</b> ${esc(String(e.advogado))}</p>` : ''}${fontes ? `<small class="pa-fonte">Documentos oficiais lidos: ${fontes}</small>` : ''}<p class="sm mut" style="margin:6px 0 0">${esc(e.autor || 'Especialista')}, ${esc(e.data || '')}. Não muda nota, teto nem plano: o que mudaria vai ao Comitê.</p></div>`;
  }

  function abaRes(ctx) {
    const anos = anual(ctx.f), ev = evolHTML(ctx);
    if (anos.length < 2) return ev + semDadoCard('Resultados', 'Faltam os demonstrativos anuais da CVM (DFP).');
    const rec = r => campo(r, 'receitaLiquida', 'receita'), luc = r => campo(r, 'lucroLiquidoControlador', 'lucroControlador', 'lucroLiquido');
    const it = anos.slice(-10).map(r => ({ lab: String(r.ano).slice(2), v: rec(r), v2: luc(r) }));
    const linhas = [['Receita líquida', rec], ['Lucro bruto', r => campo(r, 'lucroBruto')], ['EBITDA', r => campo(r, 'ebitda')], ['EBIT', r => campo(r, 'ebit')], ['Lucro do acionista', luc], ['Lucro do grupo (consolidado)', r => campo(r, 'lucroLiquidoConsolidado', 'lucroConsolidado')], ['Margem líquida', r => campo(r, 'margemLiquida')], ['Dívida líquida', r => campo(r, 'dividaLiquida')], ['Caixa', r => campo(r, 'caixa')], ['Patrimônio do acionista', r => campo(r, 'patrimonioControlador', 'plControlador', 'patrimonio')]];
    const ult = anos.slice(-6).reverse();
    let h = `<div class="card"><div class="pa-h2">Receita × lucro do acionista</div><div class="pa-leg"><i class="pa-b1"></i>Receita <i class="pa-b2"></i>Lucro do acionista</div>${barrasSVG(it, mi, 'Receita e lucro por ano') || ''}${fonteHTML((ctx.f && ctx.f.fonte) || 'CVM — DFP')}</div>
      <div class="card"><div class="pa-h2">Tabela anual</div><div class="pa-tw"><table class="pa-tab"><tr><th></th>${ctx.f && ctx.f.ltm ? '<th>12 meses</th>' : ''}${ult.map(r => `<th>${esc(String(r.ano))}</th>`).join('')}</tr>
      ${linhas.map(([n, fn]) => { const cel = x => `<td>${num(x) ? (n.startsWith('Margem') ? nf(x, 1) + '%' : mi(x)) : '—'}</td>`; return `<tr><th>${esc(n)}</th>${ctx.f && ctx.f.ltm ? cel(fn(ctx.f.ltm)) : ''}${ult.map(r => cel(fn(r))).join('')}</tr>`; }).join('')}</table></div>
      <p class="sm mut">Lucro do acionista = parte do lucro que fica para quem tem a ação (sem a dos sócios minoritários das controladas).</p>${fonteHTML((ctx.f && ctx.f.fonte) || 'CVM — DFP e ITR')}</div>`;
    return ev + h;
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
    const { a, cl } = ctx, mp = mapaP(cl, a.ticker);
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
    const it = anos.slice(-10).map(r => ({ ano: r.ano, v: campo(r, 'lpa'), v2: fa && num(fa[r.ano]) ? fa[r.ano] : null }));
    // Linhas na mesma base (100 no 1º ano com lucro positivo e cotação): mostra quando andam juntas e quando abre a "boca de jacaré" (pedido do dono, 26/12/2026)
    const b = it.find(x => num(x.v) && x.v > 0 && num(x.v2) && x.v2 > 0);
    let graf = '', frase = '';
    if (b) {
      const ts = a => Date.UTC(a, 0, 1);   // ponto no rótulo do ano (valor = fim daquele ano)
      const L = it.filter(x => x.ano >= b.ano && num(x.v)).map(x => [ts(x.ano), x.v / b.v * 100]);
      const C = it.filter(x => x.ano >= b.ano && num(x.v2)).map(x => [ts(x.ano), x.v2 / b.v2 * 100]);
      if (L.length >= 2 && C.length >= 2) {
        graf = `<div class="pa-leg"><span><i class="pa-l1"></i>Cotação em 31/12</span><span><i class="pa-l2"></i>Lucro por ação do ano</span></div>${linhaSVG([{ pts: C, cls: 'pa-l1' }, { pts: L, cls: 'pa-l2' }], y => nf(y, 0), 'Lucro por ação e cotação, base 100') || ''}`;
        const u = it.filter(x => num(x.v) && num(x.v2)).slice(-1)[0];
        if (u && u.ano > b.ano) {
          const il = u.v / b.v * 100, ic = u.v2 / b.v2 * 100, gap = ic - il;
          frase = Math.abs(gap) < 20 ? `De ${b.ano} a ${u.ano} as duas linhas andaram juntas (cotação ${nf(ic, 0)}, lucro ${nf(il, 0)}, base 100 em ${b.ano}): o preço acompanhou o lucro.`
            : gap > 0 ? `Boca de jacaré aberta para cima: de ${b.ano} a ${u.ano} a cotação foi a ${nf(ic, 0)} e o lucro a ${nf(il, 0)} (base 100 em ${b.ano}). O preço subiu mais que o lucro, a ação ficou mais cara em relação ao que ganha.`
            : `Boca de jacaré aberta para baixo: de ${b.ano} a ${u.ano} o lucro foi a ${nf(il, 0)} e a cotação a ${nf(ic, 0)} (base 100 em ${b.ano}). O lucro subiu mais que o preço, a ação ficou mais barata em relação ao que ganha. Vale conferir na conversa do analista se esse lucro se sustenta.`;
        }
      }
    }
    return `<div class="card"><div class="pa-h2">Lucro por ação × cotação no fim do ano</div>${graf || '<p class="sm mut">Sem ano com lucro positivo e cotação para pôr as duas linhas na mesma base.</p>'}
      ${frase ? `<p class="sm"><b>${esc(frase)}</b></p>` : ''}<p class="sm mut">As duas linhas começam em 100 no primeiro ano com lucro positivo, para dar para comparar o caminho de cada uma. Leitura de gráfico, não é ordem de compra.</p>
      ${tabelaNums(['Ano', 'LPA', 'Cotação'], it.map(i => [String(i.ano), num(i.v) ? 'R$ ' + nf(i.v, 2) : '—', num(i.v2) ? 'R$ ' + nf(i.v2, 2) : '—']))}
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
    ['com', 'Comunicados', d => /comunicado/i.test(d.categoria)], ['ass', 'Assembleias e conselho', d => /assembl|conselho de administra|conselho fiscal/i.test(d.categoria + ' ' + d.tipo + ' ' + d.assunto)],
    ['neg', 'Quem comprou e vendeu', d => /valores mobili[aá]rios negociados|aquisi[cç][aã]o ou aliena[cç][aã]o de participa/i.test(d.categoria + ' ' + d.tipo + ' ' + d.assunto)]];
  // Link do documento oficial que abre no celular (dono, 26/12/2026: "dá um monte de letra e número embolado"):
  // o frmDownloadDocumento da CVM entrega o arquivo sem nome .pdf (o Android mostra o conteúdo cru e não abre o baixado),
  // então as ações abrem na página de visualização da própria CVM pelo protocolo. Fundos.NET: PDF com nome .pdf (download);
  // informe estruturado é XML, abre no visualizador e o botão não diz "PDF".
  function linkDoc(d) {
    const url = String(d.url || ''), m = /rad\.cvm\.gov\.br\/ENET\/frmDownloadDocumento\.aspx\?[^#]*numProtocolo=(\d+)/i.exec(url);
    if (m) return { u: 'https://www.rad.cvm.gov.br/ENET/frmExibirArquivoIPEExterno.aspx?NumeroProtocoloEntrega=' + m[1], rot: 'Ver documento' };
    const xml = /estruturado|informe (mensal|trimestral|anual)/i.test(String(d.tipo || '') + ' ' + String(d.categoria || ''));
    if (/^https:\/\/fnet\.bmfbovespa\.com\.br\//.test(String(d.urlDownload || '')) && !xml) return { u: d.urlDownload, rot: 'Ver PDF' };
    return /^https:\/\//.test(url) ? { u: url, rot: xml ? 'Ver documento' : 'Ver PDF' } : null;
  }
  const RUIDO = () => false;   // dono, 26/12/2026: quem comprou e vendeu também aparece
  function abaCom(ctx) {
    const c = ctx.co, L = c && Array.isArray(c.documentos) ? c.documentos.filter(d => d && d.data) : null;
    if (!L) return semDadoCard('Comunicados', 'Não foi possível ler a lista oficial de documentos agora. Abra de novo mais tarde.');
    if (!L.length) return semDadoCard('Comunicados', 'Nenhum documento oficial encontrado nos últimos 24 meses.');
    const g = GRUPOS.find(x => x[0] === ctx.comGrupo) || GRUPOS[0], base = g[0] === 'todos' ? L.filter(d => !RUIDO(d)) : L.filter(g[2]);
    const lim = ctx.comLim || 20, hoje = Date.now(), dt = s => new Date(s + 'T12:00').toLocaleDateString('pt-BR');
    const item = d => { const novo = hoje - Date.parse(d.data + 'T12:00') < 3 * 864e5, ld = linkDoc(d), u = ld && urlOk(ld.u);
      return `<li class="pa-doc"><div><small>${dt(d.data)}${d.hora ? ' · ' + esc(d.hora) : ''} · ${esc(d.categoria || '')}${novo ? ' <em class="chip ok">novo</em>' : ''}</small><b>${esc(d.assunto || d.tipo || d.especie || 'Documento')}</b>${d.assunto && d.tipo && !/^outros/i.test(d.tipo) ? `<small>${esc(d.tipo)}</small>` : ''}</div>${u ? `<a class="btn sm ghost" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${ld.rot}</a>` : '<small class="mut">sem link</small>'}</li>`; };
    return `<div class="card"><div class="pa-h2">Comunicados oficiais</div><div class="pa-seg pa-rola">${GRUPOS.map(x => `<button class="${x === g ? 'on' : ''}" data-pacg="${x[0]}">${esc(x[1])}</button>`).join('')}</div>
      ${base.length ? `<ul class="pa-docs">${base.slice(0, lim).map(item).join('')}</ul>${base.length > lim ? `<button class="btn ghost block" data-pacmais>Ver mais (${base.length - lim})</button>` : ''}` : '<p class="sm mut">Nenhum documento deste tipo nos últimos 24 meses.</p>'}
      <p class="sm mut">${g[0] === 'todos' ? 'Em "Todos" ficam de fora os avisos de compra e venda de ações por diretores (rotina da CVM). ' : ''}O PDF abre no site oficial${c.tipo === 'fii' || /fnet|fundos/i.test(String(c.fonte)) ? ' (Fundos.NET da B3)' : ' (CVM)'}.</p>
      ${fonteHTML((typeof c.fonte === 'string' ? c.fonte : 'CVM / Fundos.NET') + (c.geradoEm ? ', lido em ' + new Date(c.geradoEm).toLocaleDateString('pt-BR') : ''))}</div>`;
  }

  function abaConversa(ctx) {
    { const rl = tentaRelease(ctx); if (rl) return rl; }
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
  // ───────────── Página do FII (desenho da Paleta: pareceres/design_pagina_fii_2026-12-26.md) ─────────────
  const ABAS_FII = [['geral', 'Visão geral'], ['ind', 'Indicadores'], ['prov', 'Proventos'], ['comp', 'Comparadores'], ['port', 'Portfólio'], ['hist', 'Histórico'], ['com', 'Sobre e comunicados'], ['check', 'Checklist'], ['dossie', 'Dossiê'], ['comite', 'Comitê'], ['conversa', 'Conversa do analista']];
  const itensPort = an => an ? (Array.isArray(an.imoveis) && an.imoveis.length ? an.imoveis : Array.isArray(an.cris) ? an.cris : []).filter(Boolean) : [];
  const ehPapel = (a, an) => /papel|infra|cri/i.test(String(a.tipoF || '') + ' ' + String(a.setor || '')) || itensPort(an).some(i => i.codigo || i.devedor);
  const ultMes = f => f && Array.isArray(f.meses) && f.meses.length ? f.meses[f.meses.length - 1] : null;
  const txt = x => x == null ? '' : typeof x === 'string' ? x : typeof x === 'number' ? nf(x, 2) : Array.isArray(x) ? x.map(txt).filter(Boolean).join(', ') : typeof x === 'object' ? (x.texto || x.nome || Object.entries(x).filter(([, v]) => typeof v !== 'object').map(([k, v]) => k + ': ' + v).join(' · ')) : String(x);
  const urlDe = s => { const m = /https?:\/\/[^\s)"']+/.exec(String(s || '')); return m ? m[0] : null; };
  const fonteCurta = s => { const u = urlDe(s), r = String(s || '').replace(/https?:\/\/[^\s)"']+/, '').replace(/^\s*[(·,-]\s*/, '').replace(/[()]/g, '').trim(); return u ? link(u, r || 'documento oficial') : esc(r); };
  const pct1 = v => num(v) ? nf(v, 1) + '%' : sd();
  const tileF = (lb, id, val, sub, selo) => `<div class="pa-tile"><span>${esc(lb)} ${iBtn(id)}</span><b>${val}</b>${selo ? `<em class="chip warn">${selo}</em>` : ''}${sub ? `<small>${sub}</small>` : ''}</div>`;

  function abaGeralFii(ctx) {
    const { a, f, an } = ctx, v = KV(a), m = ultMes(f), papel = ehPapel(a, an);
    const ms = f && Array.isArray(f.meses) ? f.meses : [], cot = m && VV(m.cotistas), cot12 = ms.length > 12 ? VV(ms[ms.length - 13].cotistas) : null;
    let h = `<div class="card"><div class="pa-tiles">
      ${tileF('Cotação', 'cotacao', num(a.preco) && a.preco > 0 ? brl(a.preco) : sd(), 'preço-base do Comitê (' + esc(dataBaseBR()) + ')')}
      ${tileF('Dividend yield 12m', 'dyFii', pct1(v.dyRec), 'recorrente ' + pct1(v.dyRec) + ' · pago ' + pct1(v.dyPago))}
      ${tileF('P/VP', 'pvpFii', num(v.pvp) ? nf(v.pvp, 2) : sd(), 'valor patrimonial por cota ' + (num(a.vp) ? brl(a.vp) : 'sem dado'), papel && v.trava ? 'trava: sem aporte' : '')}
      ${tileF('Liquidez diária', 'liquidezDiaria', num(v.liquidezMi) ? 'R$ ' + nf(v.liquidezMi, 1) + ' mi' : sd(), 'média negociada por dia')}
      ${tileF('Cotistas', 'cotistas', num(cot) ? nf(cot, 0) : sd(), num(cot) && num(cot12) && cot12 > 0 ? 'em 12 meses: ' + pctx((cot / cot12 - 1) * 100, 1, 1) : (m ? 'informe de ' + mesBR(m.mes) : ''))}
      ${papel ? tileF('Indexador', 'indexadorCri', esc(v.indexador && v.indexador !== '-' ? v.indexador : 'ver Portfólio'), 'composição na aba Portfólio') : tileF('Vacância', 'vacanciaFisica', pct1(v.vacancia), 'dado do Comitê')}
    </div>${m && num(VV(m.patrimonio)) ? `<p class="sm mut">Patrimônio líquido ${mi(VV(m.patrimonio) / 1e6)} · ${num(VV(m.cotasEmitidas)) ? nf(VV(m.cotasEmitidas), 0) + ' cotas' : 'cotas sem dado'} (informe mensal da CVM de ${mesBR(m.mes)}).</p>` : ''}${fonteHTML('Comitê de ' + dataBaseBR() + (m ? ' · informe mensal CVM' : ''))}</div>`;
    h += blocoCot(ctx);
    h += v2Card(a);
    h += `<div class="card"><div class="pa-h2">Comitê</div><div class="pa-chips"><span class="chip">${esc(v.veredito || '—')}</span>${v.consenso ? `<span class="chip">teto ${nf(v.consenso.tetoExposicaoPct, 1)}% · risco ${esc(v.consenso.risco || '—')}</span>` : ''}${num(v.notaFinal) ? `<span class="chip">nota ${nf(v.notaFinal, 2)}</span>` : ''}</div>
      ${papel ? `<p class="sm">Regra da casa: fundo de papel só recebe aporte com P/VP até 1,00. Hoje: ${num(v.pvp) ? nf(v.pvp, 2) : 'sem dado'}${v.trava ? ' (trava ligada: sem aporte)' : ''}.</p>` : ''}
      ${v.consenso && v.consenso.racional ? `<details class="more"><summary>Por quê</summary><p class="sm">${esc(v.consenso.racional)}</p></details>` : ''}<button class="btn" data-paaba="conversa">Ler a conversa do analista ↓</button></div>`;
    return h;
  }

  function abaIndFii(ctx) {
    const { a, f, cl, an } = ctx, v = KV(a), ms = f && Array.isArray(f.meses) ? f.meses : [];
    let h = ctx.ind ? indicadoresHTML(ctx) : '';
    const vpPts = ms.map(m => [Date.parse(m.mes + '-01'), VV(m.vpCota)]).filter(p => num(p[1]) && p[1] > 0 && isFinite(p[0]));
    const t0 = vpPts.length ? vpPts[Math.max(0, vpPts.length - 60)][0] : 0, pr = serie(cl, a.ticker).filter(p => p[0] >= t0), vp = vpPts.filter(p => p[0] >= t0);
    if (vp.length >= 3 && pr.length >= 3) h += `<div class="card"><div class="pa-h2">Valor patrimonial × preço da cota ${iBtn('vpCota')}</div><div class="pa-leg"><span><i class="pa-l4"></i>Valor patrimonial por cota</span><span><i class="pa-l1"></i>Cotação</span></div>${linhaSVG([{ pts: vp, cls: 'pa-l4' }, { pts: pr, cls: 'pa-l1' }], y => nf(y, 0), 'Valor patrimonial e cotação') || ''}
      <p class="sm mut">Cotação abaixo da linha do valor patrimonial = o mercado paga menos do que os ativos valem nos livros (desconto). Últimos 5 anos, fim de cada mês.</p>${fonteHTML('Informe mensal da CVM (valor patrimonial) · ' + ((cl && cl.fonteTxt) || 'cotações'))}</div>`;
    else h += semDadoCard('Valor patrimonial × preço', 'Falta a série do informe mensal da CVM ou das cotações deste fundo.');
    const L = [['P/VP', 'pvpFii', num(v.pvp) ? nf(v.pvp, 2) : null], ['Valor patrimonial por cota', 'vpCota', num(a.vp) ? brl(a.vp) : null], ['Dividend yield recorrente 12m', 'dyFii', num(v.dyRec) ? pct1(v.dyRec) : null], ['Dividend yield pago 12m', 'dyFii', num(v.dyPago) ? pct1(v.dyPago) : null], ['P/FFO', 'pffo', num(v.pffo) ? nf(v.pffo, 1) : null], ['Rendimento pago por mês', 'rendimento', num(a.rendPago) ? 'R$ ' + nf(a.rendPago, 2) + ' por cota' : null], ['Resultado recorrente por mês', 'ffo', num(a.rec) ? 'R$ ' + nf(a.rec, 2) + ' por cota' : null], ['Cobertura do rendimento', 'coberturaRendimento', num(v.cobertura) ? nf(v.cobertura, 0) + '%' : null], ['Vacância', 'vacanciaFisica', ehPapel(a, an) ? 'não se aplica' : num(v.vacancia) ? pct1(v.vacancia) : null], ['Prazo médio dos contratos (WAULT)', 'wault', num(v.wault) ? nf(v.wault, 1) + ' anos' : null], ['Liquidez diária', 'liquidezDiaria', num(v.liquidezMi) ? 'R$ ' + nf(v.liquidezMi, 1) + ' mi' : null]];
    h += `<div class="card"><div class="pa-h2">Indicadores do Comitê</div>${L.map(([n, id, x]) => `<div class="pa-kv"><span>${esc(n)} ${iBtn(id)}</span><b>${x == null ? sd() : x}</b></div>`).join('')}${v.cri ? `<p class="sm mut">Dívida e CRIs: ${esc(txt(v.cri))}</p>` : ''}${fonteHTML('valuation.ps1, Comitê de ' + dataBaseBR())}</div>`;
    const tri = f && Array.isArray(f.trimestres) ? f.trimestres.slice(-12) : [];
    const R = q => num(VV(q.receitaAluguelFinanceiro)) ? VV(q.receitaAluguelFinanceiro) / 1e6 : null, D = q => num(VV(q.rendimentosDeclarados)) ? VV(q.rendimentosDeclarados) / 1e6 : null;
    const bar = tri.map(q => ({ lab: String(q.dtRef || '').slice(5, 7) + '/' + String(q.dtRef || '').slice(2, 4), v: R(q), v2: D(q) }));
    if (bar.filter(b => num(b.v) || num(b.v2)).length >= 2) h += `<div class="card"><div class="pa-h2">Aluguel recebido × rendimento declarado, por trimestre</div><div class="pa-leg"><i class="pa-b1"></i>Receita de aluguel (caixa) <i class="pa-b2"></i>Rendimentos declarados</div>${barrasSVG(bar, mi, 'Receita de aluguel e rendimentos por trimestre') || ''}
      ${tabelaNums(['Trimestre', 'Aluguel', 'Rendimentos', 'Por cota'], tri.slice().reverse().map(q => [String(q.dtRef || '').split('-').reverse().join('/'), mi(R(q)), mi(D(q)), num(VV(q.rendimentoCotaTrimestre)) ? 'R$ ' + nf(VV(q.rendimentoCotaTrimestre), 2) : '—']))}
      <p class="sm mut">"Por cota" = rendimentos declarados ÷ cotas do trimestre (conta do levantamento dos dados da CVM). Fundo de papel não tem aluguel: a barra fica vazia.</p>${fonteHTML('Informe trimestral da CVM (dados abertos)')}</div>`;
    const d = an && an.dadosFundo;
    if (d && typeof d === 'object') {
      const NOME = { nome: 'Nome', cnpj: 'CNPJ', segmento: 'Segmento', gestao: 'Gestão', inicioFuncionamento: 'Início', prazo: 'Prazo', gestora: 'Gestora', administrador: 'Administrador', taxaAdm: 'Taxa de administração', taxaPerformance: 'Taxa de performance', cotistas: 'Cotistas', cotasEmitidas: 'Cotas emitidas', vpCota: 'Valor patrimonial por cota', patrimonio: 'Patrimônio líquido', vacanciaFisica: 'Vacância física', vacanciaFinanceira: 'Vacância financeira', wault: 'Prazo médio dos contratos', imoveisABL: 'Imóveis e área', alavancagem: 'Dívida', publicoAlvo: 'Público-alvo', auditor: 'Auditor', dataBase: 'Data-base' };
      const fmt = (k, x) => k === 'patrimonio' && num(x) ? mi(x / 1e6) : k === 'vpCota' && num(x) ? brl(x) : typeof x === 'number' ? nf(x, 0) : esc(txt(x));
      const linhas = Object.entries(d).filter(([k, x]) => x != null && x !== '' && !/fonte|data$|valorAtivo|cotistasData/i.test(k) && typeof x !== 'object');
      if (linhas.length) h += `<div class="card"><div class="pa-h2">Dados do fundo</div>${linhas.map(([k, x]) => `<div class="pa-kv"><span>${esc(NOME[k] || k)}</span><b class="pa-kvt">${fmt(k, x)}</b></div>`).join('')}${d.fonte ? `<small class="pa-fonte">Fonte: ${fonteCurta(d.fonte)}</small>` : ''}</div>`;
    }
    return h;
  }

  function abaProvFii(ctx) {
    const { a, ev } = ctx, v = KV(a);
    const E = ev ? Object.values(ev.eventos || {}).filter(e => e && e.ticker === a.ticker && e.situacao !== 'substituido' && e.situacao !== 'cancelado' && !e.reserva) : [];
    let h = `<div class="card"><div class="pa-tiles">${tileF('Dividend yield 12m', 'dyFii', pct1(v.dyRec), 'recorrente · pago ' + pct1(v.dyPago))}${tileF('Último rendimento', 'rendimento', num(a.rendPago) ? 'R$ ' + nf(a.rendPago, 2) : sd(), 'por cota, por mês (Comitê)')}</div><p class="sm mut">Rendimento de FII é isento de IR para pessoa física nas condições da lei.</p>${fonteHTML('Comitê (premissas)')}</div>`;
    if (E.length) {
      const ord = E.sort((x, y) => String(y.dataCom || y.dataEx || '').localeCompare(String(x.dataCom || x.dataEx || '')));
      const dt = s => s ? new Date(s + 'T12:00').toLocaleDateString('pt-BR') : '—', chave = e => String(e.dataCom || (e.pagamento && e.pagamento.data) || '').slice(0, 7);
      const porMes = {}; for (const e of ord) { const k = chave(e); if (k && num(e.valor)) porMes[k] = (porMes[k] || 0) + e.valor; }
      const meses = Object.keys(porMes).sort().slice(-24), lim = ctx.provLim || 12;
      if (meses.length >= 3) h += `<div class="card"><div class="pa-h2">Rendimento por cota, mês a mês</div>${barrasSVG(meses.map(k => ({ lab: k.slice(5, 7) + '/' + k.slice(2, 4), v: porMes[k] })), y => 'R$ ' + nf(y, 2), 'Rendimento por cota por mês') || ''}<p class="sm mut">Mês da data-com (ou do pagamento, quando a data-com falta). Só anúncios oficiais registrados pelo robô de proventos.</p>${fonteHTML('comunicados de rendimento (Fundos.NET), robô de proventos')}</div>`;
      h += `<div class="card"><div class="pa-h2">Rendimentos anunciados</div><div class="pa-tw"><table class="pa-tab"><tr><th>Tipo</th><th>Data-com</th><th>Pagamento</th><th>Por cota</th></tr>${ord.slice(0, lim).map(e => `<tr><td>${esc(e.tipo || 'Rendimento')}</td><td>${e.dataCom ? dt(e.dataCom) : 'sem dado'}</td><td>${dt(e.pagamento && e.pagamento.data)}</td><td>${num(e.valor) ? 'R$ ' + nf(e.valor, 4) : 'sem dado'}</td></tr>`).join('')}</table></div>${ord.length > lim ? '<button class="btn ghost block" data-paprovmais>Ver mais</button>' : ''}${fonteHTML('comunicados de rendimento (Fundos.NET)')}</div>`;
    } else h += semDadoCard('Rendimentos anunciados', 'O robô de proventos ainda não tem anúncio oficial deste fundo.');
    return h;
  }

  function paresFii(ctx) {
    const a = ctx.a, ts = (S && S.dados && Array.isArray(S.dados.ativos) ? S.dados.ativos : []).filter(x => x.classe === 'fiis' && (x.tipoF || '') === (a.tipoF || ''));
    if (ts.length < 2) return '';
    const ord = ts.slice().sort((x, y) => (KV(y).notaFinal || 0) - (KV(x).notaFinal || 0)), pap = a.tipoF === 'Papel';
    return `<div class="card"><div class="pa-h2">Comparado aos fundos ${esc(String(a.tipoF || '').toLowerCase())} do nosso cadastro</div><div class="pa-tw"><table class="pa-tab"><tr><th>Fundo</th><th>P/VP</th><th>DY rec.</th><th>${pap ? 'Cobertura' : 'Vacância'}</th><th>Nota</th></tr>${ord.map(x => { const w = KV(x); return `<tr${x.ticker === a.ticker ? ' class="pa-eu"' : ''}><th>${esc(x.ticker)}</th><td>${num(w.pvp) ? nf(w.pvp, 2) : '—'}</td><td>${num(w.dyRec) ? nf(w.dyRec, 1) + '%' : '—'}</td><td>${pap ? (num(w.cobertura) ? nf(w.cobertura, 0) + '%' : '—') : (num(w.vacancia) ? nf(w.vacancia, 1) + '%' : '—')}</td><td>${num(w.notaFinal) ? nf(w.notaFinal, 1) : '—'}</td></tr>`; }).join('')}</table></div><p class="sm mut">Só os ${ord.length} fundos ${esc(String(a.tipoF || '').toLowerCase())} da carteira e do radar, com os números do Comitê de ${esc(dataBaseBR())}.</p></div>`;
  }
  function abaCompFii(ctx) {
    return abaComp(ctx) + `<p class="sm mut pa-nota">IFIX: sem série gratuita confiável ainda; a comparação usa Ibovespa, CDI e IPCA.</p>` + paresFii(ctx);
  }

  // imóvel / ativo do portfólio
  const nomeN = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  function imovelCVM(f, im, T) {
    const L = f && Array.isArray(f.imoveis) ? f.imoveis : []; if (!L.length || !im.nome) return null;
    const pre = nomeN(T.slice(0, 4)), alvo = nomeN(im.nome).replace(pre, '');
    return L.find(x => { const n = nomeN(x.nome).replace(pre, ''); return n && alvo && n === alvo; }) || null;   // só nome igual: casamento duvidoso não entra
  }
  const pctRec = im => [im.pctReceita, im.pctReceitaFundo, im.pctDaCarteiraRelatorio, im.pctDoPatrimonioImoveis, im.pctPL].find(num);
  const vacDe = im => { const x = [im.vacanciaPct, im.vacanciaFinanceiraPct].find(num); return x != null ? x : num(im.ocupacaoPct) ? 100 - im.ocupacaoPct : null; };
  function enderecoOficial(im, cvm) {
    const e = (typeof im.endereco === 'string' && im.endereco) || (cvm && VV(cvm.endereco));
    if (typeof e !== 'string') return null;
    const s = e.replace(/,\s*Sem Complemento/gi, '').replace(/,\s*Brasil\b/i, '').trim();
    if (s.length < 8 || !/\d|s\/n/i.test(s)) return null;   // precisa de logradouro com número (ou s/n)
    const cid = im.cidade && !nomeN(s).includes(nomeN(im.cidade)) ? ', ' + im.cidade + (im.uf ? ' - ' + im.uf : '') : '';   // cidade do mesmo relatório
    return s + cid;
  }
  function abaPort(ctx) {
    const { a, an } = ctx, papel = ehPapel(a, an), L = itensPort(an);
    if (!L.length) return semDadoCard(papel ? 'Carteira de ativos' : 'Portfólio', 'O especialista ainda não leu o relatório deste fundo.');
    let h = '';
    if (!papel) {
      let est = Array.isArray(an.porEstado) && an.porEstado.length ? an.porEstado.filter(e => e && e.uf).map(e => ({ k: e.uf, val: num(e.ablPct) ? e.ablPct : e.abl })) : null, base = '% da área, pelo relatório';
      if (!est || !est.length) { const o = {}; for (const im of L) if (im.uf && num(im.abl)) o[im.uf] = (o[im.uf] || 0) + im.abl; const tot = Object.values(o).reduce((s, x) => s + x, 0); est = tot ? Object.entries(o).map(([k, x]) => ({ k, val: x / tot * 100 })) : null; base = 'soma da área dos imóveis listados no relatório'; }
      if (est && est.length && est.every(x => num(x.val))) {
        est.sort((x, y) => y.val - x.val); const top = est.slice(0, 5), resto = est.slice(5).reduce((s, x) => s + x.val, 0); if (resto > 0) top.push({ k: 'Outros', val: resto });
        const cores = ['var(--bar)', 'var(--gold)', 'var(--info)', 'var(--ok)', 'var(--warn)', 'var(--mut2)']; top.forEach((x, i) => { x.cor = cores[i % cores.length]; });
        h += `<div class="card"><div class="pa-h2">Onde estão os imóveis</div><div class="pa-rosca">${donutSVG(top, L.length + ' imóveis')}<ul class="pa-ul">${top.map(x => `<li><i class="pa-dot" style="background:${x.cor}"></i>${esc(x.k)} <b>${nf(x.val, 1)}%</b></li>`).join('')}</ul></div><p class="sm mut">Base: ${esc(base)}.</p></div>`;
      }
    }
    const ord = L.slice().sort((x, y) => (num(pctRec(y)) ? pctRec(y) : -1) - (num(pctRec(x)) ? pctRec(x) : -1)), lim = ctx.portLim || 12;
    h += `<div class="card"><div class="pa-h2">${papel ? 'Ativos da carteira (devedores)' : 'Imóveis'} · ${L.length}</div><ul class="pa-docs">${ord.slice(0, lim).map(im => { const i = L.indexOf(im), p = pctRec(im), vc = vacDe(im);
      return `<li class="pa-doc pa-im" data-paim="${i}"><div><b>${esc(im.nome || im.devedor || im.codigo || 'Ativo')}</b><small>${papel ? esc([im.codigo, im.setor, txt(im.taxa)].filter(Boolean).join(' · ')) : esc([im.cidade, im.uf].filter(Boolean).join('/')) + (num(im.abl) ? ' · ' + nf(im.abl, 0) + ' m²' : '') + (num(vc) ? ' · vago ' + nf(vc, 1) + '%' : '')}${im.foto ? ' · 📷' : ''}</small></div><span class="pa-imp">${num(p) ? nf(p, 1) + '%' : ''}</span><span class="pa-seta">›</span></li>`; }).join('')}</ul>
      ${L.length > lim ? `<button class="btn ghost block" data-paportmais>Ver mais (${L.length - lim})</button>` : ''}<p class="sm mut">Toque para ver ${papel ? 'o devedor, a taxa e as garantias' : 'endereço, locatários, mapa e foto'}. % = peso pelo relatório do fundo.</p>${fonteHTML('relatório gerencial lido inteiro pelo especialista' + (an.autor ? ' (' + an.autor + ')' : ''))}</div>`;
    const lf = Array.isArray(an.locatariosFundo) ? an.locatariosFundo.filter(x => x && x.nome) : [];
    if (lf.length) h += `<div class="card"><div class="pa-h2">${papel ? 'Maiores devedores' : 'Quem paga o aluguel'}</div>${lf.slice(0, 15).map(x => `<div class="pa-bar"><span>${esc(x.nome)}</span><div><i style="width:${num(x.pctReceita) ? Math.min(100, x.pctReceita * 4) : 0}%"></i></div><b>${num(x.pctReceita) ? nf(x.pctReceita, 1) + '%' : '—'}</b></div>`).join('')}<p class="sm mut">% da receita do fundo${lf.length > 15 ? ' · os 15 maiores de ' + lf.length : ''}.</p>${lf[0].fonte ? `<small class="pa-fonte">Fonte: ${fonteCurta(lf[0].fonte)}</small>` : ''}</div>`;
    const c = an.contratos;
    if (c && typeof c === 'object' && !Array.isArray(c)) {
      const barras = (L2, rot) => Array.isArray(L2) && L2.length ? `<p class="sm"><b>${rot}</b></p>${L2.map(x => `<div class="pa-bar"><span>${esc(String(x.ano || x.indice || x.faixa || ''))}</span><div><i style="width:${num(x.pctReceita) ? Math.min(100, x.pctReceita) : 0}%"></i></div><b>${num(x.pctReceita) ? nf(x.pctReceita, 0) + '%' : '—'}</b></div>`).join('')}` : '';
      h += `<div class="card"><div class="pa-h2">Contratos ${iBtn('wault')}</div>${num(c.tipicoPct) || num(c.atipicoPct) ? `<p>Típicos <b>${pct1(c.tipicoPct)}</b> · atípicos <b>${pct1(c.atipicoPct)}</b> <small class="mut">(atípico = contrato longo, com multa alta para sair)</small></p>` : ''}${num(c.waultAnos) ? `<p>Prazo médio que falta: <b>${nf(c.waultAnos, 1)} anos</b>${c.waultObservacao ? ` <small class="mut">${esc(c.waultObservacao)}</small>` : ''}</p>` : ''}
        ${barras(c.vencimentos, 'Quando vencem (% da receita)')}${barras(c.revisionalPorAno, 'Revisão do aluguel (% da receita)')}${barras(c.indices, 'Índice de reajuste')}
        ${Object.entries(c).filter(([k, x]) => typeof x === 'string' && !/fonte|data|observacao/i.test(k)).map(([k, x]) => `<p class="sm"><b>${esc(k)}:</b> ${esc(x)}</p>`).join('')}
        ${c.fonte ? `<small class="pa-fonte">Fonte: ${fonteCurta(c.fonte)}${c.data ? ' · ' + esc(txt(c.data)) : ''}</small>` : ''}</div>`;
    }
    const aq = Array.isArray(an.imoveisEmAquisicao) ? an.imoveisEmAquisicao : [];
    if (aq.length) h += `<div class="card"><div class="pa-h2">Em compra</div><ul class="pa-ul">${aq.map(x => `<li><b>${esc(x.nome || '')}</b> ${esc([x.cidade, x.uf].filter(Boolean).join('/'))}${num(x.abl) ? ' · ' + nf(x.abl, 0) + ' m²' : ''}<br><small>${esc(txt(x.situacao))}</small></li>`).join('')}</ul></div>`;
    return h;
  }
  function relatorioUrl(an, im) {
    if (im && im.fotoRelatorio && urlOk(im.fotoRelatorio.url)) return { url: im.fotoRelatorio.url, pagina: im.fotoRelatorio.pagina };
    const pl = an && Array.isArray(an.pdfsLidos) ? (an.pdfsLidos.find(p => p && urlOk(p.url) && /gerencial|relat/i.test(String(p.documento || ''))) || an.pdfsLidos.find(p => p && urlOk(p.url))) : null;
    return pl ? { url: pl.url, pagina: im && im.foto && im.foto.pagina } : null;
  }
  // Ficha do imóvel (dono, 26/12/2026): fotos, "sobre" em linguagem simples, locatários em gráfico, contrato e revisional;
  // fonte fica guardada nos dados (conferência dos especialistas), não na tela. Campo padrão: imoveis[].ficha (ver especialistas/README.md).
  const pctN = x => { const n = typeof x === 'number' ? x : parseFloat(String(x == null ? '' : x).replace(',', '.')); return isFinite(n) ? n : null; };
  function locatariosDe(im, cvm) {
    const fi = im.ficha || {};
    if (Array.isArray(fi.locatarios) && fi.locatarios.length) return { L: fi.locatarios.map(l => ({ r: l.nome || l.setor || '—', s: l.nome && l.setor ? l.setor : '', p: pctN(l.pct) })), porSetor: fi.locatarios.every(l => !l.nome) };
    if (Array.isArray(im.locatarios) && im.locatarios.length) return { L: im.locatarios.map(l => typeof l === 'string' ? { r: l, p: null } : { r: l.nome || l.setor || '—', s: [l.setor, l.vencimento ? 'vence ' + l.vencimento : ''].filter(Boolean).join(' · '), p: pctN(l.pctReceitaDoAtivo != null ? l.pctReceitaDoAtivo : l.pctImovel) }), porSetor: false };
    if (typeof im.locatario === 'string' && im.locatario) return { L: [{ r: im.locatario, p: (im.numLocatarios === 1 || /mono/i.test(im.tipo || '')) ? 100 : null }], porSetor: false };
    if (typeof im.principaisLojistas === 'string' && im.principaisLojistas.trim()) return { L: [], porSetor: false, rot: 'Principais lojistas', texto: im.principaisLojistas };
    if (Array.isArray(im.principaisLojistas) && im.principaisLojistas.length) return { L: im.principaisLojistas.map(l => ({ r: typeof l === 'string' ? l : (l.nome || '—'), p: null })), porSetor: false, rot: 'Principais lojistas' };
    const set = Array.isArray(im.inquilinosPorSetor) && im.inquilinosPorSetor.length ? im.inquilinosPorSetor : cvm && Array.isArray(cvm.inquilinos) ? cvm.inquilinos.map(q => ({ setor: q.setor, pctReceitaImovel: num(q.pctReceitaImovel) ? q.pctReceitaImovel * 100 : null })) : [];
    if (set.length) return { L: set.map(q => ({ r: txt(q.setor || q.nome || q), p: pctN(q.pctReceitaImovel) })), porSetor: true };
    return { L: [], porSetor: false };
  }
  const NOME_CRI = { codigo: 'Código', devedor: 'Devedor', indexador: 'Indexador', taxa: 'Taxa', pctPl: '% do patrimônio do fundo', pctPL: '% do patrimônio do fundo', saldoMtmRMilhoes: 'Saldo (R$ milhões)', emissor: 'Emissor', risco: 'Situação', ltv: 'LTV (dívida ÷ garantia)', ltvPct: 'LTV (dívida ÷ garantia, %)', vencimento: 'Vencimento', setor: 'Setor', garantias: 'Garantias', tipo: 'Tipo', securitizadora: 'Securitizadora', duration: 'Prazo médio (anos)' };
  function folhaImovel(ctx, i) {
    const { a, an, f } = ctx, im = itensPort(an)[i]; if (!im) return;
    const papel = ehPapel(a, an), cvm = papel ? null : imovelCVM(f, im, a.ticker), end = papel ? null : enderecoOficial(im, cvm), fi = im.ficha || {};
    const rel = relatorioUrl(an, im), mapa = end ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(end) : null;
    const fp = im.foto && im.foto.pagina ? im.foto : im.fotoNaPagina && im.fotoNaPagina.pagina ? im.fotoNaPagina : null;
    let h = '';
    // 1. Fotos: só arquivos publicados no app (fotos/<TICKER>/...) ou imagem do site oficial (https); sem foto = botão para o relatório
    const fotos = (Array.isArray(fi.fotos) ? fi.fotos : []).filter(x => x && (/^fotos\/[A-Z0-9]+\/[\w.-]+\.(jpe?g|png|webp)$/i.test(x.src || '') || /^https:\/\//.test(x.url || '')));
    if (fotos.length) h += `<div class="pa-fotos">${fotos.map(x => `<figure><img src="${esc(x.src || x.url)}" alt="${esc(x.legenda || im.nome || '')}" loading="lazy" onerror="this.closest('figure').remove()">${x.legenda || x.credito ? `<figcaption>${esc(x.legenda || '')}${x.credito ? `<small>${esc(x.credito)}</small>` : ''}</figcaption>` : ''}</figure>`).join('')}</div>`;
    // 2. Sobre (texto do especialista; sem ele, frase montada só com os números do relatório)
    if (!papel) {
      const vac = pctN(im.vacanciaPct != null ? im.vacanciaPct : im.vacanciaFinanceiraPct), rec = pctN(im.pctReceita != null ? im.pctReceita : im.pctReceitaFundo);
      const auto = [im.tipo ? esc(String(im.tipo).replace(/\s*\([^)]*\)/g, '')) : 'Imóvel', num(im.abl) ? `de ${nf(im.abl, 0)} m²` : '', im.cidade ? `em ${esc(im.cidade)}${im.uf ? '/' + esc(im.uf) : ''}` : ''].filter(Boolean).join(' ') + '.' + (vac != null ? (vac === 0 ? ' Está 100% ocupado.' : ` Ocupação de ${nf(100 - vac, 1)}%.`) : '') + (rec != null ? ` Responde por ${nf(rec, rec < 10 ? 1 : 0)}% da receita do fundo.` : '');
      h += `<div class="pa-sobre">${fi.sobre ? esc(txt(fi.sobre)) : auto}</div>`;
      const tiles = [];
      if (num(im.abl)) tiles.push(['Área locável', nf(im.abl, 0) + ' m²']);
      if (vac != null) tiles.push(['Ocupação', nf(100 - vac, 1) + '%']);
      if (rec != null) tiles.push(['Peso na receita do fundo', nf(rec, rec < 10 ? 1 : 0) + '%']);
      if (num(im.valorAvaliacaoRS)) tiles.push(['Valor de avaliação', mi(im.valorAvaliacaoRS / 1e6)]);
      else if (num(im.aluguelMensal)) tiles.push(['Aluguel por mês', mi(im.aluguelMensal / 1e6)]);
      if (tiles.length) h += `<div class="pa-tiles">${tiles.map(([l, v]) => `<div class="pa-tile"><span>${l}</span><b>${v}</b></div>`).join('')}</div>`;
    }
    // 3. Locatários em gráfico
    if (!papel) {
      const lc = locatariosDe(im, cvm), comP = lc.L.filter(x => x.p != null);
      h += `<div class="pa-h2 pa-h2s">${lc.rot || (lc.porSetor ? 'Quem ocupa (por setor)' : 'Quem ocupa')}</div>`;
      if (lc.texto) h += `<p class="sm">${esc(lc.texto)}</p><p class="sm mut">O fundo não publica o peso de cada lojista.</p>`;
      else if (!lc.L.length) h += '<p class="sm mut">O fundo não divulga quem ocupa este imóvel.</p>';
      else {
        if (lc.porSetor) h += '<p class="sm mut">O fundo não divulga os nomes; o peso é por setor.</p>';
        h += lc.L.slice().sort((x, y) => (y.p || 0) - (x.p || 0)).map(x => `<div class="pa-bar pa-barl"><span>${esc(x.r)}${x.s ? `<small>${esc(x.s)}</small>` : ''}</span><div><i style="width:${x.p != null ? Math.max(2, Math.min(100, x.p)) : 0}%"></i></div><b>${x.p != null ? nf(x.p, 0) + '%' : ''}</b></div>`).join('');
        if (comP.length && comP.length < lc.L.length) h += '<p class="sm mut">Sem o peso de cada um no relatório.</p>';
        else if (!comP.length) h += '<p class="sm mut">O relatório não traz o peso de cada locatário neste imóvel.</p>';
      }
    }
    // 4. Contrato e revisional
    if (!papel) {
      const c = fi.contrato || {}, tipoC = c.tipo || im.tipoContrato || im.tipicidade || (typeof im.contrato === 'string' ? im.contrato : ''), venc = c.vencimento || im.terminoContrato || im.vencimento, rev = c.revisional || im.revisional, reaj = c.reajuste || im.reajuste;
      const alu = pctN(c.aluguelM2 != null ? c.aluguelM2 : im.aluguelRsM2), mer = pctN(c.aluguelMercadoM2), linhas = [];
      if (tipoC) linhas.push(['Tipo de contrato', esc(txt(tipoC))]);
      if (venc) linhas.push(['Vence', esc(txt(venc))]);
      if (rev) linhas.push(['Próxima revisão do aluguel', esc(txt(rev))]);
      if (reaj) linhas.push(['Reajuste', esc(txt(reaj))]);
      if (num(im.waleAnos || im.wale)) linhas.push(['Prazo médio que falta', nf(im.waleAnos || im.wale, 1) + ' anos']);
      if (alu != null) linhas.push(['Aluguel hoje', 'R$ ' + nf(alu, 2) + '/m²']);
      if (mer != null) linhas.push(['Na região', 'R$ ' + nf(mer, 2) + '/m²' + (c.mercadoEstimado ? ' <small class="mut">(estimativa do especialista)</small>' : '')]);
      h += '<div class="pa-h2 pa-h2s">Contrato e revisão do aluguel</div>';
      if (linhas.length) h += linhas.map(([l, v]) => `<div class="pa-kv"><span>${l}</span><b class="pa-kvt">${v}</b></div>`).join('');
      if (alu != null && mer != null) { const d = (mer / alu - 1) * 100; h += `<p class="sm ${d > 5 ? 'up' : ''}">${d > 5 ? `O aluguel está cerca de ${nf(d, 0)}% abaixo da região: há espaço para subir na próxima revisão.` : d < -5 ? `O aluguel está cerca de ${nf(-d, 0)}% acima da região: risco de baixar na revisão.` : 'O aluguel está perto do que se cobra na região.'}</p>`; }
      if (c.leitura) h += `<p class="sm">${esc(txt(c.leitura))}</p>`;
      if (!linhas.length && !c.leitura) {
        const ct = an && an.contratos, rp = ct && Array.isArray(ct.revisionalPorAno) ? ct.revisionalPorAno : null, vp = ct && Array.isArray(ct.vencimentos) ? ct.vencimentos : null;
        h += '<p class="sm mut">O relatório não abre contrato e revisão por imóvel. No fundo inteiro:</p>';
        const bar = (L, rot) => L && L.length ? `<p class="sm"><b>${rot}</b></p>${L.map(x => `<div class="pa-bar"><span>${esc(String(x.ano || ''))}</span><div><i style="width:${num(x.pctReceita) ? Math.min(100, x.pctReceita) : 0}%"></i></div><b>${num(x.pctReceita) ? nf(x.pctReceita, 0) + '%' : '—'}</b></div>`).join('')}` : '';
        h += bar(rp, 'Revisão do aluguel por ano (% da receita)') + bar(vp, 'Vencimento dos contratos (% da receita)') || '';
        if (!rp && !vp) h += '<p class="sm mut">Sem dado de revisão nem de vencimento.</p>';
      }
    }
    // 5. Endereço e botões; para o Papel, os dados do CRI
    if (papel) {
      const pula = /^(n|nome|fonte|data|foto|ficha)$|fonte|cvm|casamento|pagina|observ|diverg|nota/i;
      h += Object.entries(im).filter(([k, x]) => !pula.test(k) && x != null && x !== '' && typeof x !== 'object').map(([k, x]) => `<div class="pa-kv"><span>${esc(NOME_CRI[k] || rotK(k))}</span><b class="pa-kvt">${typeof x === 'number' ? nf(x, /pct|ltv/i.test(k) ? 1 : 2) + (/pct|ltv/i.test(k) ? '%' : '') : esc(x)}</b></div>`).join('');
    } else if (end) h += `<p class="sm" style="margin-top:12px"><b>Endereço:</b> ${esc(end)}</p>`;
    if (!papel && !fotos.length) h += '<p class="sm mut">O fundo não publicou foto deste imóvel.</p>';
    if (mapa) h += `<div class="pa-btns"><a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener noreferrer">Ver no mapa</a></div>`;
    const el = sheet((im.nome || im.devedor || im.codigo || 'Ativo') + (im.cidade ? ' · ' + im.cidade + (im.uf ? '/' + im.uf : '') : ''), h, null);
    const tk = sheet.tok, aberta = () => !el.hidden && sheet.tok === tk;
    if (navPush) navPush(() => { if (aberta()) { const b = el.querySelector('[data-x]'); if (b) b.click(); } }, aberta);
  }
  function abaHist(ctx) {
    const an = ctx.an, L = an ? (an.historicoImoveis || an['históricoImoveis'] || an.historicoCarteira || []) : [];
    if (!Array.isArray(L) || !L.length) return semDadoCard('Histórico', 'Não encontramos eventos com fonte oficial (compras, vendas, locações) no relatório lido.');
    const ord = L.filter(Boolean).slice().sort((x, y) => String(y.data || '').localeCompare(String(x.data || ''))); let ano = '', h = '<div class="card"><div class="pa-h2">Compras, vendas e mudanças</div><ul class="pa-tl">';
    for (const e of ord) { const y = String(e.data || '').slice(0, 4); if (y !== ano) { ano = y; h += `<li class="pa-tl-ano">${esc(y || 'sem data')}</li>`; }
      h += `<li><b>${esc(txt(e.evento || e.tipo || 'Evento'))}</b> · ${esc(txt(e.imovel || e.ativo || ''))}${e.valor ? ` <span class="mut">(${esc(txt(e.valor))})</span>` : ''}<br><small>${esc(String(e.data || ''))}${e.efeito ? ' · ' + esc(txt(e.efeito)) : ''}${e.fonte ? ' · ' + fonteCurta(typeof e.fonte === 'string' ? e.fonte : (e.fonte.url || '') + ' ' + (e.fonte.documento || '')) : ''}</small></li>`; }
    return h + '</ul></div>';
  }
  function abaSobreCom(ctx) { return (perfilHTML ? `<div class="card">${perfilHTML(ctx.a.ticker)}</div>` : '') + abaCom(ctx); }
  function abaCheckFii(ctx) {
    const v = KV(ctx.a), cr = Array.isArray(v.criterios) ? v.criterios : [], ok = cr.filter(c => c.ok === true).length;
    if (!cr.length) return semDadoCard('Checklist', 'Sem os critérios do Diagrama do Cerrado para FIIs.');
    return `<div class="card"><div class="pa-h2">Diagrama do Cerrado para FIIs ${iBtn('cerrado')}</div><p><b>${ok} de ${cr.length}</b> critérios atendidos · nota oficial do Comitê ${num(ctx.a.nota) ? nf(ctx.a.nota, 0) + ' de ' + (ctx.a.notaMax || cr.length) : '—'}</p>
      <div class="pa-seg17">${cr.map(c => `<i class="${c.ok === true ? 'ok' : c.ok === false ? 'bad' : 'nd'}"></i>`).join('')}</div>
      <ul class="pa-check">${cr.map(c => `<li class="${c.ok === true ? 'ok' : c.ok === false ? 'bad' : 'nd'}"><span>${c.ok === true ? '✓' : c.ok === false ? '✗' : '◌'}</span>${esc(c.c)}</li>`).join('')}</ul>${fonteHTML('Mesa 04 e motor do Comitê')}</div>`;
  }
  function abaConversaFii(ctx) {
    { const rl = tentaRelease(ctx); if (rl) return rl; }
    const an = ctx.an, a = ctx.a;
    if (!an || !an.conversa) return semDadoCard('Conversa do analista', 'A análise de ' + a.ticker + ' ainda não foi escrita pelo especialista.');
    const c = an.conversa, B = (tit, x) => x ? `<div class="pa-msg">${tit ? `<b>${tit}</b> ` : ''}${esc(txt(x))}</div>` : '';
    const lista = L => Array.isArray(L) && L.length ? `<ul>${L.map(x => `<li>${esc(txt(x))}</li>`).join('')}</ul>` : '';
    let h = `<div class="card"><div class="pa-autor"><span class="pa-av">${esc(String(an.autor || 'A').slice(0, 2).toUpperCase())}</span><div><b>${esc(an.autor || 'Especialista')}</b><small>análise de ${esc(an.data || '')}</small></div></div>
      ${c.oQueFazer ? `<div class="pa-msg pa-dest">${esc(txt(c.oQueFazer))}</div>` : ''}${B('O que o fundo tem.', c.oQueTem)}${B('De onde vem o rendimento.', c.comoVemORendimento)}${B('Caro ou barato?', c.caroOuBarato)}${B('Locatários e contratos.', c.locatariosEContratos)}
      ${Array.isArray(c.oQueEstaBom) && c.oQueEstaBom.length ? `<div class="pa-msg pa-bom"><b>O que está bom</b>${lista(c.oQueEstaBom)}</div>` : ''}
      ${Array.isArray(c.oQuePreocupa) && c.oQuePreocupa.length ? `<div class="pa-msg pa-preoc"><b>O que preocupa</b>${lista(c.oQuePreocupa)}</div>` : ''}
      ${Array.isArray(c.indicadores) && c.indicadores.length ? `<div class="pa-msg"><b>Os números em palavras</b><ul>${c.indicadores.map(i => `<li><b>${esc(i.nome || '')}${i.valor ? ' (' + esc(txt(i.valor)) + ')' : ''}:</b> ${esc(i.frase || '')}${i.fonte ? ` <small class="mut">— ${esc(txt(i.fonte))}</small>` : ''}</li>`).join('')}</ul></div>` : ''}
      <div class="pa-msg"><b>O que eu não consegui confirmar</b>${lista(an.naoConfirmado) || '<p>Nada pendente.</p>'}</div>
      ${Array.isArray(an.fontesNaoOficiais) && an.fontesNaoOficiais.length ? `<div class="pa-msg"><b>Fora do documento oficial (só complemento)</b>${lista(an.fontesNaoOficiais.map(x => typeof x === 'string' ? x : [x.trecho, x.fonte ? '(' + x.fonte + ')' : ''].filter(Boolean).join(' ')))}</div>` : ''}
      <p class="sm mut">Isto é análise do nosso Comitê, não ordem de compra ou venda; quem decide é você.</p></div>`;
    const g = c.gordonFrases || an.gordonFrases;
    if (Array.isArray(g) && g.length) h += `<div class="card"><div class="pa-h2">Preço justo pelo rendimento, em poucas frases ${iBtn('gordonRecorrente')}</div><ol class="pa-ol">${g.map(x => `<li>${esc(txt(x))}</li>`).join('')}</ol></div>`;
    const v = KV(a), P = v.premissas || {};
    h += `<div class="card"><details class="more"><summary>Ver todos os números do Comitê</summary><div class="pa-tw"><table class="pa-tab">${[['Preço-base', num(a.preco) ? brl(a.preco) : '—'], ['Valor patrimonial por cota', num(a.vp) ? brl(a.vp) : '—'], ['P/VP', num(v.pvp) ? nf(v.pvp, 2) : '—'], ['Recorrente por mês', num(a.rec) ? 'R$ ' + nf(a.rec, 2) : '—'], ['Pago por mês', num(a.rendPago) ? 'R$ ' + nf(a.rendPago, 2) : '—'], ['DY recorrente', pct1(v.dyRec)], ['DY pago', pct1(v.dyPago)], ['Cobertura', num(v.cobertura) ? nf(v.cobertura, 0) + '%' : '—'], ...(a.val && a.val.v2 ? [] : [['Preço justo (Gordon)', num(v.dcf) ? brl(v.dcf) : '—'], ['Preço máx. de compra', num(v.precoMaxCompra) ? brl(v.precoMaxCompra) : '—']]), ['Ke', num(P.ke) ? nf(P.ke * 100, 1) + '%' : '—'], ['g', num(P.g) ? nf(P.g * 100, 1) + '%' : '—'], ['Nota final', num(v.notaFinal) ? nf(v.notaFinal, 2) : '—'], ['Veredito', esc(v.veredito || '—')], ['Teto do consenso', v.consenso ? nf(v.consenso.tetoExposicaoPct, 1) + '%' : '—']].map(([k, x]) => `<tr><th>${k}</th><td>${x}</td></tr>`).join('')}</table></div>${v.metodo ? `<p class="sm mut">${esc(v.metodo)}</p>` : ''}</details></div>`;
    const pl = Array.isArray(an.pdfsLidos) ? an.pdfsLidos : [];
    if (pl.length) h += `<div class="card"><div class="pa-h2">Documentos oficiais lidos</div><ul class="pa-ul">${pl.map(p => `<li>${link(p.url, p.documento || p.url || 'documento')} <small>${esc(txt(p.data))}${p.paginasLidas ? ' · páginas lidas: ' + esc(txt(p.paginasLidas)) : ''}${p.naoConseguiLer ? ' · não deu para ler: ' + esc(txt(p.naoConseguiLer)) : ''}</small></li>`).join('')}</ul></div>`;
    if (Array.isArray(an.fontes) && an.fontes.length) h += `<div class="card"><div class="pa-h2">Fontes da análise</div><ul class="pa-ul">${an.fontes.map(fz => `<li>${link(fz.url, fz.nome || fz.url || '')} <small>${esc(txt(fz.data))}</small></li>`).join('')}</ul></div>`;
    return h;
  }
  const abaComite = ctx => comiteHTML ? `<div class="card"><div class="pa-h2">Comitê</div><p class="sm mut">O mesmo painel que ficava na aba do Comitê: pesos, valuation, checklist de Buffett, Diagrama do Cerrado e nota final, com os números do Comitê de ${esc(dataBaseBR())}.</p>${comiteHTML(ctx.a)}</div>` : semDadoCard('Comitê', 'Painel do Comitê indisponível.');
  // Dossiê de gestão e sinais de alerta (dono, 26/12/2026: "quase que sentado na mesa do conselho"); só informação pública, escrita pelo especialista.
  const NOMES_D = { quemManda: 'Quem manda', negociacoes: 'Quem comprou e vendeu', atas: 'Atas de conselho e assembleias', partesRelacionadas: 'Negócios com partes ligadas', auditor: 'Auditor', processos: 'Processos e reguladores', politica: 'Governo e política', entrevistas: 'Entrevistas e teleconferências' };
  const rotK = k => (k.charAt(0).toUpperCase() + k.slice(1)).replace(/([a-zà-ú])([A-Z])/g, '$1 $2').toLowerCase().replace(/^./, c => c.toUpperCase());
  function blocoD(v, nivel) {
    if (v == null || v === '') return '';
    if (typeof v !== 'object') { const s = String(v), u = /^https?:\/\//.test(s); return u ? link(s, 'abrir') : esc(s); }
    if (Array.isArray(v)) return v.length ? `<ul class="pa-ul">${v.map(x => `<li>${blocoD(x, nivel + 1)}</li>`).join('')}</ul>` : '';
    if (v.url && (v.nome || v.documento || v.titulo)) return `${link(v.url, v.nome || v.documento || v.titulo)}${v.data ? ` <small class="mut">${esc(String(v.data))}</small>` : ''}`;
    return Object.entries(v).filter(([, x]) => x != null && x !== '').map(([k, x]) => typeof x === 'object' ? `<div class="pa-dsub"><b>${esc(rotK(k))}</b>${blocoD(x, nivel + 1)}</div>` : `<div class="sm"><b>${esc(rotK(k))}:</b> ${blocoD(x, nivel + 1)}</div>`).join('');
  }
  // Agenda e vídeos (dono, 26/12/2026): webcast, entrevista, podcast, gestor, visita; antes = data e link; depois = resumo do especialista
  const TIPO_EV = { webcast: 'Webcast de resultado', teleconferencia: 'Teleconferência', entrevista: 'Entrevista', podcast: 'Podcast', gestor: 'Gestor comenta o relatório', visita: 'Visita', bcb: 'Banco Central', resultado: 'Divulgação de resultado', fed: 'Fed (juros dos EUA)' };
  function agendaHTML(ctx) {
    const L = ctx.ag && Array.isArray(ctx.ag.eventos) ? ctx.ag.eventos.filter(e => e && e.ticker === ctx.a.ticker) : [];
    if (!L.length) return `<div class="card"><div class="pa-h2">Agenda e vídeos</div><p class="sm mut">${ctx.ag ? 'Nenhum evento oficial anotado para este ativo ainda.' : 'A agenda de eventos ainda não foi publicada.'}</p></div>`;
    const agora = Date.now(), quando = e => { const d = Date.parse(e.inicio); if (!isFinite(d)) return esc(String(e.inicio || 'data a confirmar')); const s = new Date(d); return s.toLocaleDateString('pt-BR') + (/T\d/.test(e.inicio) ? ' às ' + s.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : ' (hora não publicada)'); };
    const fut = L.filter(e => e.status !== 'realizado' && !(Date.parse(e.inicio) < agora - 864e5)).sort((x, y) => String(x.inicio).localeCompare(String(y.inicio)));
    const pas = L.filter(e => !fut.includes(e)).sort((x, y) => String(y.inicio).localeCompare(String(x.inicio)));
    const li = e => { const r = e.resumo && typeof e.resumo === 'object' ? e.resumo : null, v = r ? String(r.veredito || '').toUpperCase() : '';
      return `<li class="pa-doc"><div><small>${esc(TIPO_EV[e.tipo] || e.tipo || 'Evento')} · ${quando(e)}${e.onde ? ' · ' + esc(e.onde) : ''}</small><b>${esc(e.titulo || '')}</b>${e.quem ? `<small>${esc(e.quem)}</small>` : ''}
        ${r && r.texto ? `<details class="more"><summary>${v ? `<span class="chip ${v === 'POSITIVO' ? 'ok' : v === 'NEGATIVO' ? 'bad' : 'info'}">${esc(v)}</span> ` : ''}Resumo do especialista</summary><div class="sm" style="white-space:pre-wrap">${esc(String(r.texto))}</div><small class="mut">${esc([r.autor, r.data].filter(Boolean).join(' · '))}</small></details>` : e.status === 'realizado' ? '<small class="mut">Resumo do especialista ainda não saiu.</small>' : ''}</div>
        <div class="pa-btns" style="margin:0;flex-direction:column">${urlOk(e.link) ? `<a class="btn sm ghost" href="${esc(e.link)}" target="_blank" rel="noopener noreferrer">${e.status === 'realizado' ? 'Ver' : 'Assistir'}</a>` : ''}${urlOk(e.gravacao) && e.gravacao !== e.link ? `<a class="btn sm ghost" href="${esc(e.gravacao)}" target="_blank" rel="noopener noreferrer">Gravação</a>` : ''}${urlOk(e.transcricaoOficial) ? `<a class="btn sm ghost" href="${esc(e.transcricaoOficial)}" target="_blank" rel="noopener noreferrer">Transcrição</a>` : ''}</div></li>`; };
    return `<div class="card"><div class="pa-h2">Agenda e vídeos</div>${fut.length ? `<p class="sm"><b>Próximos</b></p><ul class="pa-docs">${fut.map(li).join('')}</ul>` : ''}${pas.length ? `<p class="sm"><b>Já aconteceram</b></p><ul class="pa-docs">${pas.slice(0, 12).map(li).join('')}</ul>` : ''}
      <p class="sm mut">Só canais oficiais da empresa, da gestora, do Banco Central, ou visitas com fonte. O aviso no celular sai na véspera e cerca de 1 hora antes.</p></div>`;
  }
  function abaDossie(ctx) {
    const an = ctx.an, d = an && an.dossie, c = an && an.comparacao;
    let h = agendaHTML(ctx);
    if (!d && !c) return h + semDadoCard('Dossiê', 'O especialista ainda não montou o dossiê de gestão e sinais de alerta deste ativo.');
    if (d) {
      const GR = { alta: ['bad', 'alto'], media: ['warn', 'médio'], 'média': ['warn', 'médio'], baixa: ['info', 'baixo'] };
      const sin = Array.isArray(d.sinais) ? d.sinais.filter(Boolean).slice().sort((x, y) => ['alta', 'media', 'média', 'baixa'].indexOf(String(x.gravidade || '').toLowerCase()) - ['alta', 'media', 'média', 'baixa'].indexOf(String(y.gravidade || '').toLowerCase())) : [];
      h += `<div class="card"><div class="pa-h2">Sinais de alerta · ${sin.length}</div>${d.aviso ? `<p class="sm mut">${esc(txt(d.aviso))}</p>` : ''}${sin.length ? `<ul class="pa-docs">${sin.map(s => { const g = GR[String(s.gravidade || '').toLowerCase()] || ['info', s.gravidade || 'a ver']; return `<li class="pa-doc"><div><b>${esc(txt(s.sinal))}</b><small>${esc([s.data, typeof s.fonte === 'string' ? s.fonte : ''].filter(Boolean).join(' · '))}</small></div><span class="chip ${g[0]}">${esc(g[1])}</span></li>`; }).join('')}</ul>` : '<p class="sm">Nenhum sinal anotado.</p>'}
        <p class="sm mut">Sinal não é acusação: é o fato público e a fonte, para você acompanhar. ${esc(an.autor || 'Especialista')}, ${esc(String(d.data || an.data || ''))}.</p></div>`;
      for (const k of Object.keys(NOMES_D)) if (d[k] != null && d[k] !== '' && !(Array.isArray(d[k]) && !d[k].length))
        h += `<div class="card"><details class="more"${k === 'negociacoes' || k === 'quemManda' ? ' open' : ''}><summary><b>${NOMES_D[k]}</b></summary><div class="pa-dos">${blocoD(d[k], 0)}</div></details></div>`;
      if (Array.isArray(d.fontes) && d.fontes.length) h += `<div class="card"><details class="more"><summary><b>Fontes do dossiê · ${d.fontes.length}</b></summary>${blocoD(d.fontes, 0)}</details></div>`;
    }
    if (c && typeof c === 'object') {
      const L = Array.isArray(c.linhas) ? c.linhas : [], tk = Object.keys(L[0] || {}).filter(k => /^[A-Z]{4}\d{1,2}$/.test(k));
      h += `<div class="card"><div class="pa-h2">${esc(c.titulo || 'Comparação com concorrente')}</div>${c.avisoDoEucalipto || c.aviso ? `<p class="sm mut">${esc(c.avisoDoEucalipto || c.aviso)}</p>` : ''}${c.periodo ? `<p class="sm"><b>Período:</b> ${esc(txt(c.periodo))}</p>` : ''}
        ${tk.length ? `<ul class="pa-cmp">${L.map(r => `<li><b>${esc(r.indicador || '')}</b>${tk.map(x => `<div class="pa-kv"><span>${esc(x)}</span><b class="pa-kvt">${esc(txt(r[x]))}</b></div>`).join('')}${r.leitura && r.leitura !== '-' ? `<small>${esc(r.leitura)}</small>` : ''}</li>`).join('')}</ul>` : ''}
        ${c.leitura ? `<div class="pa-msg">${blocoD(c.leitura, 0)}</div>` : ''}${c.precos ? `<details class="more"><summary>Preços usados</summary>${blocoD(c.precos, 0)}</details>` : ''}
        <p class="sm mut">Só comparação dos números oficiais; trocar ou não é decisão sua.</p></div>`;
    }
    return h;
  }
  const RENDER_FII = { geral: abaGeralFii, ind: abaIndFii, prov: abaProvFii, comp: abaCompFii, port: abaPort, hist: abaHist, com: abaSobreCom, check: abaCheckFii, dossie: abaDossie, comite: abaComite, conversa: abaConversaFii };

  const RENDER = { geral: abaGeral, ind: abaInd, check: abaCheck, prov: abaProv, res: abaRes, rec: abaRec, comp: abaComp, lxc: abaLxc, sobre: abaSobre, com: abaCom, dossie: abaDossie, comite: abaComite, conversa: abaConversa };

  // ───────────── Página do ETF e do Bitcoin (pedido do dono, 26/12/2026) ─────────────
  // Conteúdo: Meridiano (ETFs) e Bloco (Bitcoin) em analises/<T>.json; composição em exterior_composicao.json;
  // séries em cotacoes_longas.json (Rigel). Aqui só se mostra: nenhuma nota, preço justo ou recomendação é calculada.
  const ABAS_ETF = [['geral', 'Visão geral'], ['compo', 'Composição'], ['cmp', 'Comparação'], ['sobre', 'Sobre'], ['conversa', 'Conversa do analista']];   // sem Comunicados: a lista oficial (CVM/Fundos.NET) ainda não cobre os ETFs
  const ABAS_BTC = [['geral', 'Visão geral'], ['ciclos', 'Halvings'], ['sobre', 'Sobre'], ['conversa', 'Conversa do analista']];
  const NOMES_FICHA = {
    gestora: 'Gestora', administrador: 'Administrador', indice: 'Índice que segue', taxaTotalAno: 'Taxa total ao ano', inicio: 'Início', patrimonio: 'Patrimônio',
    moedaExposicao: 'Moeda e câmbio', replicacao: 'Como replica', proventos: 'Proventos', numeroDeAtivos: 'Número de ativos', negociacaoMediaDia: 'Negociação média por dia',
    ofertaMaxima: 'Oferta máxima', emitidos: 'Já emitidos', proximoHalving: 'Próximo halving', recompensaPorBloco: 'Recompensa por bloco', hashrate: 'Poder de mineração (hashrate)',
    valorDeMercado: 'Valor de mercado', quedaMaxima: 'Maior queda da história'
  };
  const ORDEM_ETF = ['taxaTotalAno', 'indice', 'moedaExposicao', 'proventos', 'patrimonio', 'inicio', 'gestora', 'administrador', 'replicacao', 'numeroDeAtivos', 'negociacaoMediaDia'];
  const ORDEM_BTC = ['ofertaMaxima', 'emitidos', 'proximoHalving', 'recompensaPorBloco', 'hashrate', 'valorDeMercado', 'quedaMaxima'];
  const LINKS_ETF = [['linkRegulamento', 'Regulamento'], ['linkLamina', 'Lâmina']];
  // item da ficha: {valor, fonte, data, observacao} ou texto solto; valor pode vir como objeto ({valor, data})
  function itemFicha(k, x) {
    if (x == null || x === '') return '';
    const o = typeof x === 'object' && !Array.isArray(x) ? x : { valor: x };
    let v = o.valor; if (v && typeof v === 'object' && !Array.isArray(v)) v = [v.valor, v.data ? '(' + v.data + ')' : ''].filter(Boolean).join(' ') || txt(v);
    const val = v == null || v === '' ? sd() : esc(txt(v)), fz = o.fonte ? fonteCurta(txt(o.fonte)) : '';
    return `<div class="pa-tile pa-fic"><span>${esc(NOMES_FICHA[k] || rotK(k))}</span><b>${val}</b>${o.observacao ? `<small>${esc(txt(o.observacao))}</small>` : ''}${fz || o.data ? `<small class="pa-fonte">${fz ? 'Fonte: ' + fz : ''}${o.data ? (fz ? ' · ' : '') + esc(String(o.data)) : ''}</small>` : ''}</div>`;
  }
  function fichaHTML(an, ordem, titulo) {
    const fi = an && an.ficha && typeof an.ficha === 'object' ? an.ficha : null;
    if (!fi) return semDadoCard(titulo, 'O especialista ainda não escreveu a ficha deste ativo.');
    const ks = ordem.filter(k => fi[k] != null).concat(Object.keys(fi).filter(k => !ordem.includes(k) && !LINKS_ETF.some(l => l[0] === k)));
    const lk = LINKS_ETF.map(([k, n]) => { const x = fi[k], u = urlOk(x && typeof x === 'object' ? x.valor || x.url : x); return u ? `<a class="btn sm ghost" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${n}</a>` : ''; }).join('');
    return `<div class="card"><div class="pa-h2">${esc(titulo)}</div><div class="pa-tiles pa-fics">${ks.map(k => itemFicha(k, fi[k])).join('')}</div>${lk ? `<div class="pa-btns">${lk}</div>` : ''}
      <p class="sm mut">${esc(an.autor || 'Especialista')}, ${esc(String(an.data || ''))}. "sem dado" = não achado em fonte oficial.</p></div>`;
  }
  function refsDe(ctx) {
    const { a, cl } = ctx; if (!cl) return;
    const parc = cl.mesParcial ? '; ' + cl.mesParcial.split('-').reverse().join('/') + ' ainda em curso' : '';
    ctx.fonteCot = 'Fechamento mensal: ' + (a.classe === 'cripto' ? 'Yahoo Finance (BTC-USD) × dólar BRL=X' : ETF_USD.has(a.ticker) ? 'Yahoo Finance (Nova York, em US$) × dólar BRL=X' : 'Yahoo Finance (B3)') + '; S&P 500 (^GSPC) × dólar e Ibovespa: Yahoo Finance' + parc;
    const sp = cl.sp500 ? (cl._brl = cl._brl || {}, cl._brl.SP500 || (cl._brl.SP500 = emReais(cl, cl.sp500))) : null;
    if (a.classe === 'cripto') { ctx.refs = [{ rot: 'Bitcoin em US$', mapa: cl.cripto && cl.cripto.BTCUSD }, { rot: 'Ibovespa', mapa: cl.ibov }]; ctx.notaCot = (cl.derivados && cl.derivados['cripto.BTCBRL'] ? 'Em reais: fechamento do Bitcoin em US$ × dólar do mesmo mês (o Yahoo não publica BTC em reais). ' : '') + 'Preço do Bitcoin não tem emissor: a fonte é de mercado (Yahoo Finance), não oficial.'; }
    else { ctx.refs = [{ rot: 'S&P 500 em R$', mapa: sp }, { rot: 'Ibovespa', mapa: cl.ibov }]; if (ETF_USD.has(a.ticker)) ctx.notaCot = 'Negociado em US$ na bolsa de Nova York: a cotação foi convertida para reais pelo dólar do fim de cada mês, para comparar com o CDI.'; }
  }
  function abaGeralEtf(ctx) { return fichaHTML(ctx.an, ORDEM_ETF, 'Ficha do ETF') + blocoCot(ctx) + `<div class="card"><button class="btn" data-paaba="conversa">Ler a conversa do analista ↓</button></div>`; }
  function abaGeralBtc(ctx) { return fichaHTML(ctx.an, ORDEM_BTC, 'Ficha do Bitcoin') + blocoCot(ctx) + `<div class="card"><button class="btn" data-paaba="conversa">Ler a conversa do analista ↓</button></div>`; }
  function barraLista(L, fmtNome) {
    const mx = Math.max(...L.map(x => x[1]), 1);
    return `<ul class="pa-bl">${L.map(([n, v, sub]) => `<li><div class="pa-blt"><span>${fmtNome ? fmtNome(n) : esc(n)}${sub ? ` <small class="mut">${esc(sub)}</small>` : ''}</span><b>${nf(v, 2)}%</b></div><i style="width:${Math.max(1, v / mx * 100).toFixed(1)}%"></i></li>`).join('')}</ul>`;
  }
  function abaCompo(ctx) {
    const x = ctx.xc && ctx.xc.etfs && ctx.xc.etfs[ctx.a.ticker], NP = (ctx.xc && ctx.xc.paises) || {};
    if (!x) return semDadoCard('Composição', 'A composição oficial deste ETF ainda não foi levantada.');
    const nomeP = c => esc((NP[c] && NP[c].nome) || (c === 'OUTROS' ? 'Outros (caixa, derivativos e demais)' : c === 'OURO' ? 'Ouro físico' : c));
    const ps = Object.entries(x.paises || {}).filter(([, v]) => num(v) && v > 0).sort((p, q) => q[1] - p[1]);
    const emp = Array.isArray(x.empresas) ? x.empresas.filter(e => e && num(e.peso)) : [], lim = ctx.cmpLim || 15;
    let h = `<div class="card"><div class="pa-h2">${esc(x.nome || ctx.a.ticker)}</div><div class="pa-tiles">
      <div class="pa-tile"><span>Gestora</span><b>${esc(x.gestora || '—')}</b></div><div class="pa-tile"><span>Índice</span><b>${esc(x.indice || '—')}</b></div>
      ${x.subjacente ? `<div class="pa-tile"><span>Compra por dentro</span><b>${esc(x.subjacente)}</b></div>` : ''}${num(x.nEmpresas) && x.nEmpresas > 0 ? `<div class="pa-tile"><span>Empresas</span><b>${nf(x.nEmpresas, 0)}</b></div>` : ''}</div>
      ${x.obs ? `<p class="sm mut">${esc(x.obs)}</p>` : ''}${fonteHTML('carteira publicada em ' + (x.data || 'data não informada'), urlDe(x.fonte))}</div>`;
    if (ps.length) h += `<div class="card"><div class="pa-h2">Países</div>${barraLista(ps.map(([c, v]) => [c, v]), nomeP)}<p class="sm mut">Classificação de países pelo MSCI. Some 100% com caixa e outros.</p></div>`;
    if (emp.length) h += `<div class="card"><div class="pa-h2">Maiores empresas</div>${barraLista(emp.slice(0, lim).map(e => [e.nome || e.tk, e.peso, [e.tk, NP[e.pais] ? NP[e.pais].nome : e.pais].filter(Boolean).join(' · ')]))}
      ${emp.length > lim ? `<button class="btn ghost block sm" data-pacmpmais>Ver mais (${emp.length - lim})</button>` : ''}<p class="sm mut">${num(x.cobertura) ? `As empresas da lista somam ${nf(x.cobertura, 1)}% do fundo. ` : ''}Peso de cada empresa no ETF, pela carteira oficial.</p></div>`;
    return h;
  }
  function abaCmp(ctx) {
    const c = ctx.an && ctx.an.comparacao;
    if (!c || typeof c !== 'object') return semDadoCard('Comparação', 'O especialista não fez comparação para este ETF (só onde faz sentido).');
    const L = Array.isArray(c.linhas) ? c.linhas : [], tk = Object.keys(L[0] || {}).filter(k => /^[A-Z]{3,5}\d{0,2}$/.test(k) && !/^fonte/i.test(k));
    return `<div class="card"><div class="pa-h2">${esc(c.titulo || 'Comparação')}</div>${c.avisoDoMeridiano || c.aviso ? `<p class="sm mut">${esc(c.avisoDoMeridiano || c.aviso)}</p>` : ''}${c.periodo ? `<p class="sm"><b>Período:</b> ${esc(txt(c.periodo))}</p>` : ''}
      ${tk.length ? `<ul class="pa-cmp">${L.map(r => `<li><b>${esc(r.indicador || '')}</b>${tk.map(x => `<div class="pa-kv"><span>${esc(x)}</span><b class="pa-kvt">${esc(txt(r[x]))}</b></div>`).join('')}${r.leitura && r.leitura !== '-' ? `<small>${esc(r.leitura)}</small>` : ''}</li>`).join('')}</ul>` : ''}
      ${c.leitura ? `<div class="pa-msg">${blocoD(c.leitura, 0)}</div>` : ''}${c.precos ? `<details class="more"><summary>Preços usados</summary>${blocoD(c.precos, 0)}</details>` : ''}
      <p class="sm mut">Só comparação de números; a divisão do Internacional é decisão sua.</p></div>`;
  }
  function abaCiclos(ctx) {
    const an = ctx.an, c = an && an.ciclos, L = c && Array.isArray(c.halvings) ? c.halvings : [];
    const ph = an && an.ficha && an.ficha.proximoHalving;
    if (!L.length) return semDadoCard('Halvings', 'O especialista ainda não levantou os halvings.');
    const pv = p => p && typeof p === 'object' ? `${esc(txt(p.valor))}${p.fonte ? ` <small class="pa-fonte">${fonteCurta(txt(p.fonte))}</small>` : ''}` : esc(txt(p) || '—');
    return `<div class="card"><div class="pa-h2">Halvings: quando a emissão nova cai pela metade</div>${c.descricao ? `<p class="sm mut">${esc(c.descricao)}</p>` : ''}
      <ul class="pa-docs">${L.map(x => `<li class="pa-doc"><div><small>${esc(String(x.n || ''))}º halving · bloco ${num(x.bloco) ? nf(x.bloco, 0) : esc(String(x.bloco || '—'))}</small><b>${esc(x.data ? x.data.split('-').reverse().join('/') : '—')} · recompensa passou a ${esc(String(x.subsidioApos || '—'))}</b><small>Preço no dia: ${pv(x.precoDia)}</small></div></li>`).join('')}</ul>
      ${ph ? `<div class="pa-tiles">${itemFicha('proximoHalving', ph)}</div>` : ''}</div>`;
  }
  function abaConversaX(ctx) {
    { const rl = tentaRelease(ctx); if (rl) return rl; }
    const an = ctx.an, a = ctx.a;
    if (!an || !an.conversa) return semDadoCard('Conversa do analista', 'A análise de ' + a.ticker + ' ainda não foi escrita pelo especialista.');
    const c = an.conversa, B = (tit, t, cls) => t ? `<div class="pa-msg ${cls || ''}">${tit ? `<b>${tit}</b> ` : ''}${esc(txt(t))}</div>` : '';
    const lista = L => Array.isArray(L) && L.length ? `<ul>${L.map(x => `<li>${esc(txt(x))}</li>`).join('')}</ul>` : '';
    let h = `<div class="card"><div class="pa-autor"><span class="pa-av">${esc(String(an.autor || 'A').slice(0, 2).toUpperCase())}</span><div><b>${esc(an.autor || 'Especialista')}</b><small>análise de ${esc(an.data || '')}</small></div></div>
      ${an.aviso ? `<p class="sm mut">${esc(txt(an.aviso))}</p>` : ''}
      ${B('', c.oQueE)}${B('Por que tem valor.', c.porQueTemValor)}${B('Como ganha.', c.comoGanha)}${B('Para que serve na carteira.', c.paraQueServeNaCarteira, 'pa-dest')}
      ${Array.isArray(c.riscos) && c.riscos.length ? `<div class="pa-msg pa-preoc"><b>Riscos</b>${lista(c.riscos)}</div>` : ''}
      ${Array.isArray(c.oQueAcompanhar) && c.oQueAcompanhar.length ? `<div class="pa-msg"><b>O que acompanhar</b>${lista(c.oQueAcompanhar)}</div>` : ''}
      ${B('Custódia.', c.custodia)}
      <div class="pa-msg"><b>O que eu não consegui confirmar</b>${lista(an.naoConfirmado) || '<p>Nada pendente.</p>'}</div>
      <p class="sm mut">Isto é material de estudo do nosso Comitê, não ordem de compra ou venda; quem decide é você.</p></div>`;
    if (Array.isArray(an.fontes) && an.fontes.length) h += `<div class="card"><div class="pa-h2">Fontes da análise</div><ul class="pa-ul">${an.fontes.map(fz => `<li>${link(fz.url, fz.nome || fz.url || '')} <small>${esc(fz.data || '')}</small></li>`).join('')}</ul></div>`;
    if (Array.isArray(an.fontesNaoOficiais) && an.fontesNaoOficiais.length) h += `<div class="card"><details class="more"><summary><b>Fontes não oficiais · ${an.fontesNaoOficiais.length}</b></summary>${blocoD(an.fontesNaoOficiais, 0)}<p class="sm mut">Servem de pista; não sustentam recomendação.</p></details></div>`;
    return h;
  }
  const abaSobreX = ctx => (perfilHTML ? `<div class="card">${perfilHTML(ctx.a.ticker)}</div>` : semDadoCard('Sobre', 'Breve relato ainda não escrito.'));
  const RENDER_ETF = { geral: abaGeralEtf, compo: abaCompo, cmp: abaCmp, sobre: abaSobreX, conversa: abaConversaX };
  const RENDER_BTC = { geral: abaGeralBtc, ciclos: abaCiclos, sobre: abaSobreX, conversa: abaConversaX };

  // Motor novo (dono, 02/01/2027): leitura de a.val.v2 pelos campos que o app.js monta em F() (F2). Sem v2 = nada.
  function v2Card(a) {
    const m = a.val && a.val.v2; if (!m) return '';
    const Fm = F(a), tl = (k, x, sub) => `<div class="pa-tile"><span>${k}</span><b>${x}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
    const ver = String(m.veredito || '').replace(/^MANTER-OBS$/, 'MANTER — OBSERVAÇÃO').replace(/^EM REVISAO/, 'EM REVISÃO');
    let t;
    if (m.tipo === 'acao') t = tl('Preço-teto', Fm.tetoV2, m.emRevisao ? 'só a faixa vale até o Comitê' : 'antes: ' + Fm.tetoAnt) + tl('Valor justo', Fm.justoV2, 'margem ' + Fm.margemV2) + tl('Faixa', Fm.faixa, 'pessimista · base · otimista') + tl('Retorno implícito', Fm.rImp, 'Ke exigido ' + Fm.keV2) + tl('Confiança', Fm.conf, ver + (Fm.verAnt && Fm.verAnt !== ver ? ' (antes: ' + esc(Fm.verAnt) + ')' : ''));
    else t = tl('Preço de conforto', Fm.conforto, 'faixa ' + Fm.confFaixa) + tl(Fm.rImpLb, Fm.rImp, 'sobra sobre o Tesouro IPCA+ líquido ' + Fm.spread) + tl('Fator no aporte', Fm.fator) + tl('Confiança', Fm.conf);
    const av = [];
    if (m.emRevisao) av.push('Em revisão: o dado ainda não foi confirmado; o motor dá metade do peso até o Comitê aprovar.');
    if (m.travaPvp) av.push(m.trava || 'P/VP acima de 1,00: não recebe aporte (regra do dono).');
    if (m.neutro && m.motivoNeutro) av.push('Neutro: ' + m.motivoNeutro);
    if (m.notaProForma) av.push(m.notaProForma);
    return `<div class="card"><div class="pa-h2">${m.tipo === 'acao' ? 'Preço-teto do Comitê (método novo)' : 'Preço de conforto do Comitê (método novo)'}</div><div class="pa-tiles">${t}</div>${m.resumo ? `<p class="sm" style="margin:6px 0">${esc(m.resumo)}</p>` : ''}${av.map(x => `<p class="sm" style="color:var(--warn);margin:4px 0">${esc(x)}</p>`).join('')}${Array.isArray(m.motivosConfianca) && m.motivosConfianca.length ? `<details class="more"><summary>Por que essa confiança</summary><p class="sm">${esc(m.motivosConfianca.join('; '))}</p></details>` : ''}${fonteHTML('valuation_v2 (método por setor, Ke pelo Tesouro IPCA+ do dia), Comitê de ' + dataBaseBR())}</div>`;
  }
  async function abrir(a, H, abaIni) {
    ({ getJSON, nf, brl, esc, F, KV, KP, S, sheet, pgAbrir, logoHTML, perfilHTML, perfisCarregar, donutSVG, $, $$, navPush, comiteHTML } = H);
    const fii = a.classe === 'fiis', etf = a.classe === 'etfs', btc = a.classe === 'cripto', ABS = fii ? ABAS_FII : etf ? ABAS_ETF : btc ? ABAS_BTC : ABAS, REND = fii ? RENDER_FII : etf ? RENDER_ETF : btc ? RENDER_BTC : RENDER;
    pgAbrir(a.ticker + ' · página completa', async box => {
      box.innerHTML = `<div class="pa-top">${logoHTML(a.ticker, 'lg')}<div><b>${esc(a.ticker)}</b><small>${esc(a.nome || '')}${a.setor && a.setor !== '—' ? ' · ' + esc(a.setor) : ''}</small></div><div class="pa-px"><b>${(px => px ? (a.moeda === 'USD' ? 'US$ ' + nf(px, 2) : brl(px)) : sd())(num(a.precoVivo) && a.precoVivo > 0 ? a.precoVivo : num(a.preco) && a.preco > 0 ? a.preco : null)}</b>${a.pesos && num(a.pesos.carteiraAtual) ? `<small>você tem ${nf(a.pesos.carteiraAtual, 1)}% da carteira</small>` : ''}</div></div>
        <nav class="pa-abas" role="tablist">${ABS.map(([k, n]) => `<button role="tab" data-paaba="${k}">${esc(n)}</button>`).join('')}</nav><div class="pa-corpo"><p class="sm mut">Carregando…</p></div>`;
      const T = a.ticker;
      const [f, cl, an, ex, ev, co, ag, ind] = await Promise.all([carregar('fundamentos/' + T + '.json'), carregar('cotacoes_longas.json'), carregar('analises/' + T + '.json'), carregar('explicacoes.json'), carregar('proventos_eventos.json'), carregar('comunicados/' + T + '.json'), carregar('agenda_eventos.json'), (fii || (!etf && !btc)) ? carregar('indicadores/' + T + '.json') : null]);
      const xc = etf ? await carregar('exterior_composicao.json') : null;
      const fm = !fii && !etf && !btc ? await carregar('formula_magica_livro.json') : null;
      if (perfisCarregar) { try { perfisCarregar(); } catch (e) { } }
      const seguro = (fn, x) => { try { return fn(x); } catch (e) { return null; } };
      const ctx = { a, f: seguro(norm, f), cl: seguro(normCot, cl), an, ex, ev, co, ag, xc, fm, aba: abaIni || 'geral', perCot: 1, perComp: 5, indSel: 'lucro' };
      if (ind && Array.isArray(ind.itens)) { ctx.ind = ind; const lib = await libInd(); if (lib && num(a.precoVivo) && a.precoVivo > 0) ctx.indVivo = seguro(x => lib.precoDia(ind, a.precoVivo, a.precoVivoEm || null), 0); }
      if (ctx.ind) { const R = await carregar('indicadores_ressalvas.json'); if (R) { ctx.ind = seguro(x => aplicarRessalvas(ctx.ind, R, T), 0) || ctx.ind; if (ctx.indVivo) ctx.indVivo = seguro(x => aplicarRessalvas(ctx.indVivo, R, T), 0) || ctx.indVivo; } }
      if (an && an.release) await libRel();
      if (etf || btc) seguro(refsDe, ctx);
      const corpo = $('.pa-corpo', box), nav = $('.pa-abas', box), topo = box.closest('.addpg') && $('.add-top', box.closest('.addpg'));
      if (topo) nav.style.top = topo.offsetHeight + 'px';   // abas grudam logo abaixo do cabeçalho (não cobrem o Voltar)
      const pintar = () => {
        $$('[data-paaba]', nav).forEach(b => { const on = b.dataset.paaba === ctx.aba; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); if (on && b.scrollIntoView) b.scrollIntoView({ inline: 'center', block: 'nearest' }); });
        let h; try { h = (REND[ctx.aba] || REND.geral)(ctx); } catch (e) { h = semDadoCard('Esta aba', 'Erro ao montar: ' + e.message); }
        corpo.innerHTML = h;
      };
      box.onclick = e => {
        const t = e.target.closest('[data-paaba],[data-per],[data-pacomp],[data-paind],[data-pai],[data-pacg],[data-pacmais],[data-paim],[data-paportmais],[data-paprovmais],[data-pacmpmais],[data-paind2],[data-parel]'); if (!t) return;
        if (t.getAttribute('aria-disabled') === 'true') return;
        if (t.dataset.paaba) { ctx.aba = t.dataset.paaba; pintar(); box.parentElement && (box.parentElement.scrollTop = 0); return; }
        if (t.dataset.per) { ctx.perCot = +t.dataset.per; pintar(); return; }
        if (t.dataset.pacomp) { ctx.perComp = +t.dataset.pacomp; pintar(); return; }
        if (t.dataset.parel) { if (window.ConversaRelease && window.ConversaRelease.clique(ctx, relH(), t)) pintar(); return; }
        if (t.dataset.paind2) { folhaIndicador(ctx, t.dataset.paind2); return; }
        if (t.dataset.paind) { ctx.indSel = t.dataset.paind; pintar(); return; }
        if (t.dataset.pacg) { ctx.comGrupo = t.dataset.pacg; ctx.comLim = 20; pintar(); return; }
        if (t.dataset.paim != null) { folhaImovel(ctx, +t.dataset.paim); return; }
        if ('paportmais' in t.dataset) { ctx.portLim = (ctx.portLim || 12) + 20; pintar(); return; }
        if ('paprovmais' in t.dataset) { ctx.provLim = (ctx.provLim || 12) + 24; pintar(); return; }
        if ('pacmpmais' in t.dataset) { ctx.cmpLim = (ctx.cmpLim || 15) + 25; pintar(); return; }
        if ('pacmais' in t.dataset) { ctx.comLim = (ctx.comLim || 20) + 20; pintar(); return; }
        if (t.dataset.pai) { const x = ctx.ex && ctx.ex[t.dataset.pai]; const el = sheet(x ? x.titulo || t.dataset.pai : 'Explicação', x ? `<p><b>O que é:</b> ${esc(x.oQueE || '')}</p><p><b>Como ler:</b> ${esc(x.comoLer || '')}</p>${x.porQueImporta ? `<p><b>Por que importa para a carteira:</b> ${esc(x.porQueImporta)}</p>` : ''}${x.formula ? `<p class="sm mut">Conta: ${esc(x.formula)}</p>` : ''}` : '<p class="sm mut">Explicação ainda não escrita.</p>', null);
          const tk = sheet.tok, aberta = () => !el.hidden && sheet.tok === tk;   // voltar do celular fecha só a explicação
          if (navPush) navPush(() => { if (aberta()) { const b = el.querySelector('[data-x]'); if (b) b.click(); } }, aberta); }
      };
      box.onchange = e => { if (e.target.matches('[data-painfl]')) { try { localStorage.setItem('hpp_acao_infl', e.target.checked ? '1' : '0'); } catch (x) { } pintar(); } };
      pintar();
    });
  }
  window.PaginaAcao = { abrir, _t: { aplicarRessalvas, chipInd, tentaRelease, relH, indicadoresHTML, folhaIndicador, valorInd, ABAS_ETF, RENDER_ETF, ABAS_BTC, RENDER_BTC, mapaP, emReais, refsDe, linkDoc, ABAS_FII, RENDER_FII, enderecoOficial, imovelCVM, ehPapel, itensPort, linhaSVG, barrasSVG, retornoPeriodo, indiceAcum, serie, mi, norm, normCot, anual, mesAdd, fimComum, retPreco, retIndice, curvaPreco, curvaIndice, urlOk, ini: H => ({ getJSON, nf, brl, esc, F, KV, KP, S, sheet, pgAbrir, logoHTML, perfilHTML, perfisCarregar, donutSVG, $, $$ } = H) } };
})();
