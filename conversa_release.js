'use strict';
// CONVERSA DO ANALISTA NO ESTILO RELEASE (pedido do dono, 02/01/2027; desenho da Paleta em pareceres/revisao_metodologia_2027-01/37_paleta_conversa_release.md).
// Módulo sob demanda (como indicadores.js): pagina_acao.js chama ConversaRelease.html(ctx, H) quando analises/<T>.json tem o bloco "release";
// sem o bloco (ou se der erro) a tela antiga de balões continua. O módulo NÃO calcula valuation nem grava em val: só lê
//   fundamentos/<T>.json (trimestres/meses/anos), cotacoes_longas.json, proventos_eventos.json, o Comitê (KV) e o próprio analises/<T>.json.
// Regras: número da base entra por TOKEN ({{m:metrica@periodo[:tt|aa|mm]}}, {{f:idDoFato}}), nunca digitado no texto; o que a base não tem vira
// "sem dado" (nunca zero, nunca estimado); fato lido no PDF exige página e url; fato estimado nunca vira destaque nem gráfico; fonte embaixo de cada gráfico.
//   node conversa_release.js validar TICKER [arquivo_com_release.json]   -> erros e avisos do bloco release
(function (root) {
  const num = v => typeof v === 'number' && isFinite(v);
  const unw = x => x && typeof x === 'object' && !Array.isArray(x) && 'v' in x ? x.v : x;
  const noFmt = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const MENOS = '\u2212';
  const sg = (v, txt) => (v > 0 ? '+' : v < 0 ? MENOS : '') + txt;
  const caminho = (o, p) => String(p || '').split('.').reduce((x, k) => x == null ? x : x[k], o);
  const urlOk = u => typeof u === 'string' && /^https?:\/\//i.test(u.trim()) ? u.trim() : null;
  const RED = '①②③④⑤⑥⑦⑧⑨⑩';
  const dtP = p => /^\d{4}-\d\d$/.test(p) ? Date.parse(p + '-01') : /^(\d)T(\d\d)$/.test(p) ? Date.UTC(2000 + +p.slice(2), (+p[0] - 1) * 3, 1) : /^\d{4}$/.test(p) ? Date.UTC(+p, 0, 1) : NaN;

  // ───────── catálogo: só o que a base TEM (conferido em 02/01/2027). lair de banco NÃO entra (conta 3.07 = depois do imposto) ─────────
  const CAT = {
    // ações: fundamentos/<T>.json → trimestres[]
    receita: { src: 'tri', c: 'receita', u: 'R$' }, lucroBruto: { src: 'tri', c: 'lucroBruto', u: 'R$' }, ebit: { src: 'tri', c: 'ebit', u: 'R$' }, ebitda: { src: 'tri', c: 'ebitda', u: 'R$' },
    lucroConsolidado: { src: 'tri', c: 'lucroConsolidado', u: 'R$' }, lucroControladores: { src: 'tri', c: 'lucroControladores', u: 'R$' },
    margemBruta: { src: 'tri', c: 'margens.bruta', u: '%f' }, margemEbit: { src: 'tri', c: 'margens.ebit', u: '%f' }, margemEbitda: { src: 'tri', c: 'margens.ebitda', u: '%f' },
    margemLiquida: { src: 'tri', c: 'margens.liquida', u: '%f' }, margemLiquidaControladores: { src: 'tri', c: 'margens.liquidaControladores', u: '%f' },
    // ações: anos[] (só variação a/a)
    roeAnual: { src: 'ano', c: 'roe', u: '%f' }, roicAnual: { src: 'ano', c: 'roic', u: '%f' }, lpaAnual: { src: 'ano', c: 'lpa', u: 'R$c' }, vpaAnual: { src: 'ano', c: 'vpa', u: 'R$c' },
    dividendosPagosAnual: { src: 'ano', c: 'dividendosPagos', u: 'R$' },
    // FIIs: meses[]
    vpCota: { src: 'mes', c: 'vpCota', u: 'R$c' }, patrimonio: { src: 'mes', c: 'patrimonio', u: 'R$' }, cotasEmitidas: { src: 'mes', c: 'cotasEmitidas', u: 'n' }, cotistas: { src: 'mes', c: 'cotistas', u: 'n' },
    dyMes: { src: 'mes', c: 'dyMes', u: '%f' }, rentabilidadeEfetivaMes: { src: 'mes', c: 'rentabilidadeEfetivaMes', u: '%f' }, valorAtivo: { src: 'mes', c: 'valorAtivo', u: 'R$' },
    // FIIs: trimestres[] (dtRef)
    receitaAluguelFinanceiro: { src: 'tri', c: 'receitaAluguelFinanceiro', u: 'R$' }, receitaAluguelContabil: { src: 'tri', c: 'receitaAluguelContabil', u: 'R$' },
    resultadoLiquidoFinanceiro: { src: 'tri', c: 'resultadoLiquidoFinanceiro', u: 'R$' }, rendimentosDeclarados: { src: 'tri', c: 'rendimentosDeclarados', u: 'R$' },
    rendimentoCotaTrimestre: { src: 'tri', c: 'rendimentoCotaTrimestre', u: 'R$c' }, nImoveis: { src: 'tri', c: 'nImoveis', u: 'n' }, areaTotalM2: { src: 'tri', c: 'areaTotalM2', u: 'm2' },
    vacanciaFisicaPonderada: { src: 'tri', c: 'vacanciaFisicaPonderada', u: '%f' },
    // derivadas e mercado
    pvp: { src: 'pvp', u: 'x' }, cotacao: { src: 'cot', u: 'R$c' }, cotacaoAjustada: { src: 'cotAj', u: 'R$c' },
    proventosPorData: { src: 'prov', u: 'R$c' }, proventos12m: { src: 'prov12', u: 'R$c' }, rendimentoPorData: { src: 'prov12', u: 'R$c' },
    'comite.pl': { src: 'comite', c: 'pl', u: 'x' }, 'comite.pvp': { src: 'comite', c: 'pvp', u: 'x' }, 'comite.dy': { src: 'comite', c: 'dy', u: '%' }
  };
  const NOMES = { tt: 't/t', aa: 'a/a', mm: 'm/m' };
  const EXT = { tt: 'o trimestre anterior', aa: 'o mesmo período do ano passado', mm: 'o mês anterior' };

  // ───────── formatação ─────────
  function fmt(v, u) {
    if (!num(v)) return null;
    switch (u) {
      case 'R$': { const a = Math.abs(v), s = v < 0 ? MENOS : ''; return a >= 1e10 ? `${s}R$ ${noFmt(a / 1e9, 1)} bi` : a >= 1e6 ? `${s}R$ ${noFmt(a / 1e6, 1)} mi` : `${s}R$ ${noFmt(a, 2)}`; }
      case 'R$c': return (v < 0 ? MENOS : '') + 'R$ ' + noFmt(Math.abs(v), 2);
      case '%f': return noFmt(v * 100, 2) + '%';
      case '%': return noFmt(v, 2) + '%';
      case 'x': return noFmt(v, 2) + 'x';
      case 'n': return noFmt(v, 0);
      case 'm2': return noFmt(v, 0) + ' m²';
      default: return noFmt(v, 2);
    }
  }
  function fmtFato(f) {
    const v = f.valor, u = f.unidade;
    if (typeof v === 'string') return v;
    if (!num(v)) return null;
    if (u === '%') return noFmt(v, 2) + '%';
    if (u === 'R$ mi') return (v < 0 ? MENOS : '') + 'R$ ' + noFmt(Math.abs(v), 0) + ' mi';
    if (u === 'R$ bi') return (v < 0 ? MENOS : '') + 'R$ ' + noFmt(Math.abs(v), 2) + ' bi';
    if (u === 'R$') return fmt(v, 'R$c');
    return noFmt(v, 2) + (u && u !== 'texto' ? ' ' + u : '');
  }

  // ───────── séries da base ─────────
  const trimLabel = dt => { const m = +dt.slice(5, 7); return `${Math.ceil(m / 3)}T${dt.slice(2, 4)}`; };
  function anoAntes(p) {
    let m;
    if ((m = /^(\d)T(\d\d)$/.exec(p))) return `${m[1]}T${String(+m[2] - 1).padStart(2, '0')}`;
    if ((m = /^(\d{4})-(\d\d)$/.exec(p))) return `${+m[1] - 1}-${m[2]}`;
    if ((m = /^(\d{4})$/.exec(p))) return String(+m[1] - 1);
    return null;
  }
  function serieDe(D, id) {
    const cat = CAT[id]; if (!cat) return null;
    const f = D.f || {};
    const linhas = (arr, chave, rot) => (Array.isArray(arr) ? arr : []).map(r => {
      const x = cat.c ? caminho(r, cat.c) : null, p = rot(r);
      return { p, v: unw(x), f: x && typeof x === 'object' ? x.f : null };
    }).filter(r => r.p);
    let s;
    if (cat.src === 'tri') s = linhas(f.trimestres, null, r => r.trimestre || (r.dtRef ? trimLabel(r.dtRef) : null));
    else if (cat.src === 'mes') s = linhas(f.meses, null, r => r.mes);
    else if (cat.src === 'ano') s = linhas(f.anos, null, r => r.ano != null ? String(r.ano) : null);
    else if (cat.src === 'cot' || cat.src === 'cotAj') {
      const cl = D.cl || {}, t = D.ticker, o = (cl.acoes && cl.acoes[t]) || (cl.fiis && cl.fiis[t]) || (cl.etfs && cl.etfs[t]) || null;
      if (!o) return [];
      s = Object.keys(o).sort().map(k => ({ p: k, v: cat.src === 'cot' ? o[k] && o[k].c : o[k] && o[k].a, f: 'Yahoo Finance (B3), fechamento do mês' + (cl.mesParcial === k ? ' (mês em curso)' : '') }));
    } else if (cat.src === 'pvp') {
      const cot = serieDe(D, 'cotacao') || [], vp = serieDe(D, 'vpCota') || [];
      s = vp.map(r => { const c = cot.find(x => x.p === r.p); return { p: r.p, v: c && num(c.v) && num(r.v) && r.v > 0 ? c.v / r.v : null, f: 'preço do fim do mês ÷ valor patrimonial do informe do mesmo mês' }; });
    } else return null;
    return s.filter(r => num(r.v)).sort((a, b) => a.p < b.p ? -1 : a.p > b.p ? 1 : 0);
  }
  // Tri. do ano ordena como string "1T24"<"2T24"<"1T25"? Não: ordena por ano depois trimestre
  function ordena(s) { return s.slice().sort((a, b) => ordKey(a.p) < ordKey(b.p) ? -1 : ordKey(a.p) > ordKey(b.p) ? 1 : 0); }
  function ordKey(p) { const m = /^(\d)T(\d\d)$/.exec(p); return m ? `20${m[2]}-${m[1]}` : p; }

  // variação: tt (período anterior na série), mm (idem, mensal), aa (mesmo período do ano anterior)
  function variacao(D, id, periodo, kind) {
    const cat = CAT[id], s0 = serieDe(D, id); if (!cat || !s0) return { ok: false, motivo: 'métrica fora do catálogo' };
    const s = ordena(s0), i = s.findIndex(r => r.p === periodo), cur = s[i];
    if (!cur) return { ok: false, motivo: `a base não tem ${periodo}` };
    let prev = null;
    if (kind === 'aa') prev = s.find(r => r.p === anoAntes(periodo));
    else if (kind === 'tt' || kind === 'mm') {
      if ((kind === 'tt' && cat.src !== 'tri') || (kind === 'mm' && cat.src !== 'mes' && cat.src !== 'cot' && cat.src !== 'pvp')) return { ok: false, motivo: `${NOMES[kind]} não se aplica a esta série` };
      prev = i > 0 ? s[i - 1] : null;
      if (prev && cat.src === 'tri' && !consecutivo(prev.p, cur.p)) prev = null;
    } else return { ok: false, motivo: 'variação desconhecida' };
    if (!prev) return { ok: false, motivo: `a base não tem o período de comparação (${NOMES[kind]})` };
    return comparar(cur.v, prev.v, cat.u, kind, cur, prev);
  }
  function consecutivo(a, b) { const A = /^(\d)T(\d\d)$/.exec(a), B = /^(\d)T(\d\d)$/.exec(b); if (!A || !B) return true; return (+B[2] * 4 + +B[1]) - (+A[2] * 4 + +A[1]) === 1; }
  function comparar(cur, prev, u, kind, rc, rp) {
    const ehPct = u === '%f' || u === '%';
    let txt, cls = 'neutro', dir = cur > prev ? 1 : cur < prev ? -1 : 0, ext;
    if (ehPct) { const d = u === '%f' ? (cur - prev) * 100 : cur - prev; txt = sg(d, noFmt(Math.abs(d), 2)) + ' p.p.'; ext = `${dir > 0 ? 'alta' : dir < 0 ? 'queda' : 'estável'} de ${noFmt(Math.abs(d), 2)} pontos percentuais`; }
    else {
      if (!(prev > 0)) return { ok: false, naoCalc: true, motivo: prev === 0 ? 'o período de comparação foi zero' : 'o período de comparação foi negativo (prejuízo)', cur, prev, kind, rc, rp };
      const d = (cur / prev - 1) * 100; txt = sg(d, noFmt(Math.abs(d), 1)) + '%'; ext = `${dir > 0 ? 'alta' : dir < 0 ? 'queda' : 'estável'} de ${noFmt(Math.abs(d), 1)}%`;
    }
    const seta = dir > 0 ? '▲' : dir < 0 ? '▼' : '■';
    return { ok: true, txt, seta, dir, kind, ext: `${ext} contra ${EXT[kind]}`, cur, prev, rc, rp, conta: ehPct ? `${fmt(cur, u)} − ${fmt(prev, u)}` : `${fmt(cur, u)} ÷ ${fmt(prev, u)} − 1` };
  }
  function entrega(f) { const d = [...String(f || '').matchAll(/entregue em (\d{4}-\d\d-\d\d)/g)].map(m => m[1]).sort(); return d.length ? d[d.length - 1] : null; }
  const dBR = iso => iso ? iso.split('-').reverse().join('/') : '';

  // proventos anunciados (B3/Fundos.NET) nos 12 meses até a data-base
  function proventos(D) {
    const base = D.dataBase || new Date().toISOString().slice(0, 10), lim = new Date(new Date(base).getTime() - 365 * 864e5).toISOString().slice(0, 10);
    const ev = D.ev && Array.isArray(D.ev.eventos) ? D.ev.eventos : [];
    return ev.filter(e => e.ticker === D.ticker && e.situacao === 'aprovado' && e.dataCom && e.dataCom > lim && e.dataCom <= base && num(e.valor)).sort((a, b) => a.dataCom < b.dataCom ? -1 : 1);
  }

  // ───────── resolvedor de tokens ─────────
  function valorMetrica(D, id, periodo) {
    if (id === 'proventos12m' || id === 'rendimentoPorData') {
      const p = proventos(D); if (!p.length) return { ok: false, motivo: 'sem provento aprovado nos 12 meses' };
      const soma = p.reduce((s, e) => s + e.valor, 0);
      return { ok: true, txt: id === 'proventos12m' ? fmt(soma, 'R$c') : `${p.length} anúncios, soma ${fmt(soma, 'R$c')}`, fonte: 'B3/Fundos.NET (proventos_eventos.json)' };
    }
    const cat = CAT[id]; if (!cat) return { ok: false, motivo: `métrica ${id} fora do catálogo` };
    if (cat.src === 'comite') { const v = D.comite && D.comite[cat.c]; return num(v) ? { ok: true, txt: fmt(v, cat.u), fonte: 'Comitê' } : { ok: false, motivo: 'sem dado no Comitê' }; }
    const s = serieDe(D, id); if (!s) return { ok: false, motivo: `série de ${id} indisponível` };
    const r = s.find(x => x.p === periodo); if (!r) return { ok: false, motivo: `a base não tem ${id} em ${periodo}` };
    return { ok: true, txt: fmt(r.v, cat.u), v: r.v, fonte: r.f };
  }
  function resolver(texto, D, fatos, avisos, semHtml) {
    const esc = D.esc || (s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
    const pedacos = String(texto == null ? '' : texto).split(/(\{\{[mf]:[^}]+\}\})/g);
    let faltou = false;
    const html = pedacos.map(pc => {
      const m = /^\{\{([mf]):([^}]+)\}\}$/.exec(pc); if (!m) return esc(pc);
      let r;
      if (m[1] === 'f') {
        const f = fatos[m[2]];
        if (!f) r = { ok: false, motivo: `fato ${m[2]} não existe` };
        else { const t = fmtFato(f); r = t == null ? { ok: false, motivo: `fato ${m[2]} sem valor` } : { ok: true, txt: t, fato: f }; }
      } else {
        const partes = m[2].split(':'), [id, per] = partes[0].split('@'), k = partes[1];
        if (!k) r = valorMetrica(D, id, per);
        else if (k === 'vs') {
          const a = valorMetrica(D, id, per), b = valorMetrica(D, id, partes[2]);
          if (a.ok && b.ok && num(a.v) && num(b.v) && b.v > 0) { const d = (a.v / b.v - 1) * 100; r = { ok: true, txt: sg(d, noFmt(Math.abs(d), 1)) + '%' }; } else r = { ok: false, motivo: `a base não tem ${id} em ${per} e ${partes[2]}` };
        } else { const v = variacao(D, id, per, k); r = v.ok ? { ok: true, txt: v.txt } : { ok: false, motivo: v.motivo }; }
      }
      if (!r.ok) { faltou = true; avisos.push(`token {{${m[1]}:${m[2]}}}: ${r.motivo}`); return '<span class="pa-sd">sem dado</span>'; }
      return `<b>${esc(r.txt)}</b>` + (r.fato ? selo(r.fato, esc) : '');
    }).join('');
    return { html: semHtml ? html.replace(/<[^>]+>/g, '') : html, faltou };
  }
  function pagOk(f) { return f && f.pagina && !/conferir/i.test(String(f.pagina)) && urlOk(f.url); }
  function selo(f, esc) {
    const est = f.estimado ? ' <span class="est" title="Estimativa do especialista, não número do documento">estimativa</span>' : '';
    if (!pagOk(f)) return ` <span class="docsel amar" title="${esc(f.doc || '')}">ⓓ página a conferir</span>${est}`;
    return ` <a class="docsel" href="${esc(urlOk(f.url))}" target="_blank" rel="noopener noreferrer" title="${esc((f.doc || '') + ', p. ' + f.pagina + ', entregue em ' + dBR(f.entregue))}">ⓓ p.${esc(f.pagina)}</a>${est}`;
  }

  // ───────── montagem ─────────
  function montar(rel, D, H) {
    const avisos = [], erros = [], esc = H.esc;
    D.esc = esc;
    const fatos = {}; (rel.fatos || []).forEach(f => { fatos[f.id] = f; });
    const banco = /banco/.test(rel.tipo || '') || (D.f && D.f.tipo === 'banco');
    const checaMetrica = (id, onde) => { if (banco && id === 'lair') { erros.push(`${onde}: lair de banco não é exposto (conta 3.07 da CVM é DEPOIS do imposto)`); return false; } if (!CAT[id]) { erros.push(`${onde}: métrica "${id}" fora do catálogo`); return false; } if (banco && id === 'lair') { erros.push(`${onde}: lair de banco não é exposto (conta 3.07 da CVM é DEPOIS do imposto)`); return false; } return true; };
    const T = (t) => resolver(t, D, fatos, avisos, false).html;

    // capa
    const v = D.comite || {}, cp = rel.capa || {};
    const ver = cp.veredito && cp.veredito.origem === 'comite' ? v[cp.veredito.campo || 'veredito'] : null;
    let h = `<div class="card rel"><div class="rel-capa">${H.logoHTML ? H.logoHTML(D.ticker, 'lg') : ''}<small class="mut">${esc(D.ticker)} · ${esc(rel.periodo || '')}${rel.data ? ' · análise ' + esc(dBR(rel.data)) : ''}${rel.autor ? ' · ' + esc(rel.autor) : ''}</small>
      <h2>${esc(cp.titulo || '')}</h2>${ver ? `<div class="pa-chips"><span class="chip">${esc(ver)} · do Comitê</span>${v.consenso && num(v.consenso.tetoExposicaoPct) ? `<span class="chip">teto ${noFmt(v.consenso.tetoExposicaoPct, 1)}%</span>` : ''}</div>` : ''}
      ${cp.resumo ? `<p>${T(cp.resumo)}</p>` : ''}</div>`;
    // release velho
    const tri = D.f && Array.isArray(D.f.trimestres) ? D.f.trimestres.map(t => t.trimestre).filter(Boolean) : [];
    if (/^\dT\d\d$/.test(rel.periodo || '') && tri.length && ordKey(tri[tri.length - 1]) > ordKey(rel.periodo)) h += `<p class="sm mut">Este release é do ${esc(rel.periodo)}; a base já tem o ${esc(tri[tri.length - 1])} e a análise nova ainda não foi escrita.</p>`;
    let modo = 'graficos'; try { modo = (root.localStorage && root.localStorage.getItem('hpp_conv_modo')) || 'graficos'; } catch (e) { }
    h += `<button class="btn" data-parel="modo">${modo === 'texto' ? 'Mostrar os gráficos' : 'Texto corrido'}</button></div>`;

    // destaques
    const cards = [];
    (rel.destaques || []).forEach((d, i) => {
      const c = cartao(d, D, fatos, H, avisos, erros, checaMetrica); cards.push(c);
    });
    D._cards = cards;
    if (cards.length) h += `<div class="rel-dest" role="list">${cards.map((c, i) => `<button type="button" class="rel-card" role="listitem" data-parel="card" data-i="${i}" style="text-align:left;font:inherit;color:inherit"><div class="r">${esc(c.rotulo)}</div><div class="v">${c.valor ? esc(c.valor) : '<span class="pa-sd">sem dado</span>'}</div>${c.vars.map(x => `<div class="rel-var ${x.cls}" title="${esc(x.ext || '')}">${x.ok ? `${x.seta} ${esc(x.txt)} ${NOMES[x.kind]}` : `<span class="pa-sd">sem dado ${NOMES[x.kind]}</span>`}</div>`).join('')}<div class="o">${esc(c.origem)}</div></button>`).join('')}</div>`;

    // seções
    (rel.secoes || []).forEach((s, idx) => {
      const textos = Array.isArray(s.texto) ? s.texto : s.texto ? [s.texto] : [];
      if (textos.length > 3) avisos.push(`seção ${s.id}: mais de 3 parágrafos`);
      textos.forEach(t => { if (String(t).length > 400) avisos.push(`seção ${s.id}: parágrafo com mais de 400 caracteres (mover o resto para maisTexto)`); });
      const grafs = Array.isArray(s.graficos) ? s.graficos : s.grafico ? [s.grafico] : [];
      const gh = modo === 'texto' ? '' : grafs.map(g => grafico(g, D, fatos, H, avisos, erros, checaMetrica, s.id)).join('');
      const trio = s.layout === 'grade-de-linhas' && grafs.length >= 2;
      h += `<section class="rel-sec card ${grafs.length === 1 ? 'duas' : ''}"><div><h3><span class="n">${RED[idx] || idx + 1}</span>${esc(s.titulo || '')}</h3>${textos.map(t => `<p>${T(t)}</p>`).join('')}${(s.maisTexto || []).length ? `<details class="more"><summary>Ler mais</summary>${s.maisTexto.map(t => `<p>${T(t)}</p>`).join('')}</details>` : ''}${s.selo && /^estimado/.test(s.selo) ? '<p class="est">Contém estimativa do especialista, não número do documento.</p>' : ''}${s.nota ? `<p class="sm mut">${esc(s.nota)}</p>` : ''}</div>${gh ? (trio ? `<div class="rel-trio">${gh}</div>` : `<div>${gh}</div>`) : ''}</section>`;
    });

    // fecho
    const fc = rel.fecho || {}, an = D.an || {};
    const txtAny = x => Array.isArray(x) ? x.map(e => typeof e === 'string' ? e : (e && (e.texto || e.item)) || '').filter(Boolean) : x ? [typeof x === 'string' ? x : (x.texto || '')] : [];
    const pega = ref => ref && typeof ref === 'object' && ref.origem === 'analises' ? caminho(an, ref.campo) : ref;
    const oq = txtAny(pega(fc.oQueFazer)), nc = txtAny(pega(fc.naoConfirmado));
    h += `<div class="card">${oq.length ? `<div class="pa-h2">O que fazer (do Comitê)</div>${oq.map(t => `<p>${esc(t)}</p>`).join('')}` : ''}${fc.gatilhos ? `<div class="pa-h2">O que muda a tese</div><p>${T(fc.gatilhos)}</p>` : ''}
      ${nc.length ? `<details class="more"><summary>O que eu não consegui confirmar</summary><ul>${nc.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : ''}
      ${Array.isArray(an.fontes) && an.fontes.length ? `<details class="more"><summary>Fontes da análise · ${an.fontes.length}</summary><ul class="pa-ul">${an.fontes.map(fz => `<li>${urlOk(fz.url) ? `<a href="${esc(urlOk(fz.url))}" target="_blank" rel="noopener noreferrer">${esc(fz.nome || fz.url)}</a>` : esc(fz.nome || '')} <small>${esc(fz.data || '')}</small></li>`).join('')}</ul></details>` : ''}
      <p class="sm mut">Leitura dos documentos oficiais e da base; a decisão de aporte é do Comitê e sua.</p></div>`;
    // fatos: conferências
    (rel.fatos || []).forEach(f => { if (!pagOk(f)) avisos.push(`fato ${f.id}: sem página/url do documento (${f.pagina || 'sem página'})`); });
    return { html: h, avisos, erros };
  }

  function cartao(d, D, fatos, H, avisos, erros, checa) {
    const c = { rotulo: d.rotulo || '', valor: null, vars: [], origem: '', sentido: d.sentido, folha: null };
    const kinds = Array.isArray(d.var) ? d.var : [];
    const cor = v => (!d.sentido || H.usarSentido !== true) ? 'neutro' : (v.dir === 0 ? 'neutro' : ((v.dir > 0) === (d.sentido === 'alta-boa') ? 'bom' : 'ruim'));
    if (d.metrica) {
      if (!checa(d.metrica, 'destaque')) { c.origem = 'métrica fora do catálogo'; return c; }
      const cat = CAT[d.metrica], s = serieDe(D, d.metrica) || [], r = s.find(x => x.p === d.periodo);
      c.valor = r ? fmt(r.v, cat.u) : null; if (!r) avisos.push(`destaque ${d.metrica}@${d.periodo}: a base não tem o período`);
      c.origem = r ? `${d.periodo} · ${cat.src === 'cot' ? 'Yahoo' : cat.src === 'comite' ? 'Comitê' : 'CVM'}${entrega(r.f) ? ' · entregue ' + dBR(entrega(r.f)) : ''}` : 'sem dado';
      kinds.forEach(k => { const v = variacao(D, d.metrica, d.periodo, k); c.vars.push(Object.assign({ kind: k }, v, { cls: v.ok ? cor(v) : 'neutro' })); });
      c.folha = { nome: d.rotulo, valor: c.valor, doc: r && r.f, vars: c.vars, unidade: cat.u };
    } else if (d.fato) {
      const f = fatos[d.fato];
      if (!f) { erros.push(`destaque: fato ${d.fato} não existe`); return c; }
      if (f.estimado) { erros.push(`destaque: fato ${d.fato} é estimado e não pode ser destaque`); return c; }
      c.valor = fmtFato(f); c.origem = `${f.periodo} · lido no PDF${pagOk(f) ? ', p. ' + f.pagina : ', página a conferir'}`;
      kinds.forEach(k => { const o = d.comparar && fatos[d.comparar[k]]; if (!o || !num(o.valor) || !num(f.valor)) { c.vars.push({ kind: k, ok: false, cls: 'neutro', motivo: 'sem o fato de comparação' }); return; } const v = comparar(f.valor, o.valor, f.unidade === '%' ? '%' : 'n', k); c.vars.push(Object.assign({ kind: k }, v, { cls: v.ok ? cor(v) : 'neutro' })); });
      c.folha = { nome: d.rotulo, valor: c.valor, fato: f, vars: c.vars };
    }
    return c;
  }

  function fonteBase(id, ultimo) { const c = CAT[id]; return c && c.src === 'cot' ? 'Yahoo Finance (B3), fechamento de cada mês' : c && c.src === 'pvp' ? 'cotação (Yahoo) ÷ valor patrimonial (informe mensal da CVM), mesmo mês' : c && c.src === 'mes' ? 'CVM, informe mensal de FII' : c && c.src === 'tri' && /receitaAluguel|rendimento|nImoveis|area|vacancia|resultadoLiquido/.test(id) ? 'CVM, informe trimestral de FII' : 'CVM, DFP/ITR consolidados'; }
  function recorte(s, janela) { const m = /^(\d+)([TM])$/.exec(janela || ''); return m ? s.slice(-(+m[1])) : s; }
  const labelP = p => /^\d{4}-\d\d$/.test(p) ? p.slice(5) + '/' + p.slice(2, 4) : p;
  const fmtEixo = (u) => v => { const a = Math.abs(v); if (u === 'R$') return a >= 1e9 ? noFmt(v / 1e9, 1) + ' bi' : a >= 1e6 ? noFmt(v / 1e6, 0) + ' mi' : noFmt(v, 0); if (u === '%f') return noFmt(v * 100, 1) + '%'; if (u === 'x') return noFmt(v, 2); if (u === 'R$c') return noFmt(v, v < 10 ? 2 : 0); return noFmt(v, a < 10 ? 1 : 0); };
  const vazio = (msg) => `<div class="rel-graf"><p class="sm mut">${msg}</p></div>`;
  const moldura = (titulo, corpo, fonte, H, tab) => `<figure class="rel-graf" style="margin:8px 0"><div class="t">${H.esc(titulo || '')}</div>${corpo}<div class="f">${fonte}</div>${tab || ''}</figure>`;

  function grafico(g, D, fatos, H, avisos, erros, checa, sid) {
    const esc = H.esc, aria = g.titulo || 'gráfico';
    try {
      // 1) fatos lidos no PDF
      if (Array.isArray(g.fatos)) {
        const fs = g.fatos.map(id => fatos[id]);
        if (fs.some(f => !f)) { erros.push(`gráfico ${g.id}: fato inexistente`); return vazio('Gráfico indisponível: fato não encontrado.'); }
        if (fs.some(f => f.estimado)) { erros.push(`gráfico ${g.id}: fato estimado não pode virar gráfico`); return vazio('Gráfico indisponível: há estimativa no meio.'); }
        if (fs.length < 3) { erros.push(`gráfico ${g.id}: menos de 3 fatos`); return vazio(`Gráfico indisponível: só ${fs.length} ponto(s) na base.`); }
        const u = fs[0].unidade, tab = H.tabelaNums(['Período', g.titulo || 'Valor', 'Documento'], fs.map(f => [f.periodo, esc(fmtFato(f)), esc((f.doc || '') + (pagOk(f) ? ', p. ' + f.pagina : ', página a conferir'))]));
        const fx = v => noFmt(v, 1), corpo = g.tipo === 'linha' ? H.linhaSVG([{ pts: fs.map((f, i) => [isFinite(dtP(f.periodo)) ? dtP(f.periodo) : Date.UTC(2000, i * 3, 1), f.valor]), cls: 'pa-l1' }], fx, aria) : H.barrasSVG(fs.map(f => ({ lab: f.periodo, v: f.valor })), fx, aria, true);
        const docs = [...new Set(fs.map(f => f.doc).filter(Boolean))].join('; ');
        return moldura(g.titulo, corpo || vazio('sem dado'), `Fonte: ${esc(docs)} · lido no PDF oficial${fs.every(pagOk) ? '' : ' <span class="docsel amar">página a conferir</span>'}${g.aviso ? ' · ' + esc(g.aviso) : ''}`, H, tab);
      }
      // 2) arrays do próprio analises/<T>.json
      if (g.analise) {
        const arr = caminho(D.an, g.analise);
        if (!Array.isArray(arr) || !arr.length) return vazio('Gráfico indisponível: a análise não traz esta lista.');
        const excl = new Set((g.excluirRotulos || []).map(x => String(x).toLowerCase())), cf = g.somenteComCampo || g.campoRotulo;
        const itens = arr.filter(x => x && x[cf] != null && String(x[cf]).trim() && !excl.has(String(x[g.campoRotulo]).toLowerCase())).map(x => ({ r: String(x[g.campoRotulo]), v: +x[g.campoValor] })).filter(x => num(x.v));
        if (!g.somenteComCampo && itens.length < arr.length) avisos.push(`gráfico ${g.id}: ${arr.length - itens.length} item(ns) de "${g.analise}" sem o campo "${g.campoRotulo}" foram ignorados (a lista mistura outro recorte; separar em outra chave)`);
        if (itens.length < 3 && g.tipo !== 'rosca') return vazio(`Gráfico indisponível: só ${itens.length} ponto(s) na base.`);
        const fonte = (arr.find(x => x && x.fonte) || {}).fonte || caminho(D.an, g.analise.split('.')[0] + '.fonte') || (D.an && D.an.data ? 'análise de ' + D.an.data : 'análise do especialista');
        const tab = H.tabelaNums(['Item', '%'], itens.map(x => [x.r, noFmt(x.v, 1) + '%']));
        let corpo;
        if (g.tipo === 'rosca' && H.donutSVG) { const cores = ['#85643a', '#6b7a8f', '#a3b18a', '#c08552', '#8e9aaf', '#b5838d']; corpo = `<div class="pa-rosca">${H.donutSVG(itens.map((x, i) => ({ k: x.r, val: x.v, cor: cores[i % cores.length] })), '')}<ul class="pa-ul">${itens.map((x, i) => `<li><i class="pa-dot" style="background:${cores[i % cores.length]}"></i>${esc(x.r)} <b>${noFmt(x.v, 0)}%</b></li>`).join('')}</ul></div>`; }
        else if (g.tipo === 'barras-horizontais') { const mx = Math.max(...itens.map(x => x.v)) || 1; corpo = itens.map(x => `<div class="pa-bar"><span>${esc(x.r)}</span><div><i style="width:${(x.v / mx * 100).toFixed(0)}%"></i></div><b>${noFmt(x.v, 0)}%</b></div>`).join(''); }
        else corpo = H.barrasSVG(itens.map(x => ({ lab: x.r, v: x.v })), v => noFmt(v, 0) + '%', aria, true);
        return moldura(g.titulo, corpo || vazio('sem dado'), `Fonte: ${esc(String(fonte).replace(/https?:\/\/\S+/g, '').trim() || 'relatório do fundo')} · análise do especialista${g.legendaResto ? `<br>${esc(g.legendaResto)}` : ''}`, H, tab);
      }
      // 3) base (fundamentos, cotações, proventos)
      const ids = g.metricas || (g.metrica ? [g.metrica] : []);
      if (!ids.every(id => checa(id, 'gráfico ' + g.id))) return vazio('Gráfico indisponível: métrica fora do catálogo.');
      if (ids[0] === 'proventosPorData') {
        const p = proventos(D); if (p.length < 3) return vazio(`Gráfico indisponível: só ${p.length} ponto(s) na base.`);
        const tab = H.tabelaNums(['Data-com', 'Valor (R$)', 'Tipo'], p.map(e => [dBR(e.dataCom), noFmt(e.valor, 4), esc(e.tipoFonte || '')]));
        return moldura(g.titulo, H.barrasSVG(p.map(e => ({ lab: e.dataCom.slice(8) + '/' + e.dataCom.slice(5, 7), v: e.valor })), v => noFmt(v, 2), aria, true) || vazio('sem dado'), 'Fonte: B3/Fundos.NET (proventos anunciados, bruto)', H, tab);
      }
      const cat = CAT[ids[0]];
      const series = ids.map(id => recorte(ordena(serieDe(D, id) || []), g.janela));
      if (series.some(s => s.length < 3)) return vazio(`Gráfico indisponível: só ${Math.min(...series.map(s => s.length))} ponto(s) na base.`);
      const dt = dtP;
      const fx = fmtEixo(cat.u), ult = series[0][series[0].length - 1];
      let corpo, tab;
      if (g.tipo === 'duas-linhas' && series.length === 2) {
        corpo = `<div class="pa-leg"><span><i class="pa-l4"></i>${esc(NOME_CURTO[ids[0]] || ids[0])}</span><span><i class="pa-l1"></i>${esc(NOME_CURTO[ids[1]] || ids[1])}</span></div>` + H.linhaSVG(series.map((s, i) => ({ pts: s.map(r => [dt(r.p), r.v]), cls: i ? 'pa-l1' : 'pa-l4' })), fx, aria);
        tab = H.tabelaNums(['Período', NOME_CURTO[ids[0]] || ids[0], NOME_CURTO[ids[1]] || ids[1]], series[0].map(r => { const o = series[1].find(x => x.p === r.p); return [labelP(r.p), fmt(r.v, cat.u), o ? fmt(o.v, CAT[ids[1]].u) : '—']; }));
      } else if (g.tipo === 'linha') {
        corpo = H.linhaSVG([{ pts: series[0].map(r => [dt(r.p), r.v]), cls: 'pa-l1' }], fx, aria);
        tab = H.tabelaNums(['Período', g.titulo || ids[0]], series[0].map(r => [labelP(r.p), fmt(r.v, cat.u)]));
      } else {
        corpo = H.barrasSVG(series[0].map(r => ({ lab: labelP(r.p), v: r.v, parcial: !!g.destacar && r.p !== g.destacar })), fx, aria, true);
        tab = H.tabelaNums(['Período', g.titulo || ids[0]], series[0].map(r => [labelP(r.p), fmt(r.v, cat.u)]));
      }
      const ent = entrega(ult.f);
      return moldura(g.titulo, corpo || vazio('sem dado'), `Fonte: ${esc(fonteBase(ids[0]))}${g.destacar ? ', ' + esc(g.destacar) + ' em destaque' : ''}${ent ? ' (entregue em ' + dBR(ent) + ')' : ''}`, H, tab);
    } catch (e) { return vazio('Gráfico indisponível: ' + H.esc(e.message)); }
  }
  const NOME_CURTO = { vpCota: 'Valor patrimonial por cota', cotacao: 'Cotação' };

  // ───────── folha do destaque (toque) ─────────
  function folha(ctx, H, i) {
    const c = ctx._relCards && ctx._relCards[i]; if (!c || !c.folha) return;
    const F = c.folha, esc = H.esc;
    let html = `<p><b>${esc(F.valor || 'sem dado')}</b></p>`;
    (F.vars || []).forEach(v => { html += v.ok ? `<p><b>${NOMES[v.kind]}:</b> ${esc(v.txt)} — ${esc(v.ext)}.<br><small class="mut">A conta: ${esc(v.conta)} = ${esc(v.txt)}</small></p>` : `<p><b>${NOMES[v.kind]}:</b> sem dado (${esc(v.motivo || '')})</p>`; });
    if (F.fato) html += `<p class="sm mut">Lido no PDF oficial: ${esc(F.fato.doc || '')}, ${pagOk(F.fato) ? 'página ' + esc(F.fato.pagina) : 'página a conferir'}, entregue em ${esc(dBR(F.fato.entregue))}, lido em ${esc(dBR(F.fato.lidoEm))}.${urlOk(F.fato.url) ? ` <a href="${esc(urlOk(F.fato.url))}" target="_blank" rel="noopener noreferrer">abrir o documento</a>` : ''}</p>`;
    else if (F.doc) html += `<p class="sm mut">Conta da base: ${esc(String(F.doc).slice(0, 400))}</p>`;
    html += '<p class="sm mut">Leitura do indicador. A decisão de aporte é do Comitê.</p>';
    const el = H.sheet(F.nome || 'Destaque', html);
    if (H.navPush && el) { const tk = H.sheet.tok, aberta = () => !el.hidden && H.sheet.tok === tk; H.navPush(() => { if (aberta()) { const b = el.querySelector('[data-x]'); if (b) b.click(); } }, aberta); }
  }

  // ───────── API para a página ─────────
  function dadosDe(ctx, H) {
    const a = ctx.a, f = ctx.f || {};
    return { ticker: a.ticker, f, cl: ctx.cl, ev: ctx.ev, an: ctx.an, dataBase: H.dataBase ? H.dataBase() : null, comite: H.KV ? H.KV(a) : null };
  }
  function html(ctx, H) {
    const an = ctx.an; if (!an || !an.release) return null;
    try {
      const D = dadosDe(ctx, H), r = montar(an.release, D, H);
      ctx._relCards = D._cards;
      if (r.erros.length && typeof console !== 'undefined') console.warn('release: ' + r.erros.join(' | '));
      return r.html;
    } catch (e) { if (typeof console !== 'undefined') console.warn('release falhou, usando a conversa:', e); return null; }
  }
  // clique: devolve true quando precisa repintar
  function clique(ctx, H, el) {
    const d = el.dataset.parel;
    if (d === 'modo') { try { const novo = (root.localStorage.getItem('hpp_conv_modo') || 'graficos') === 'texto' ? 'graficos' : 'texto'; root.localStorage.setItem('hpp_conv_modo', novo); } catch (e) { } return true; }
    if (d === 'card') { folha(ctx, H, +el.dataset.i); return false; }
    return false;
  }
  // validação do bloco release (avisos e erros): usada pelo validador da análise e pelos testes
  function validar(release, base) {
    const H = { esc: s => String(s ?? ''), linhaSVG: () => '<svg/>', barrasSVG: () => '<svg/>', tabelaNums: () => '', donutSVG: () => '<svg/>' };
    const D = Object.assign({ f: null, cl: null, ev: null, an: null, comite: {}, dataBase: null }, base || {});
    const r = montar(release, D, H); return { erros: r.erros, avisos: r.avisos };
  }

  const api = { html, clique, validar, montar, resolver, variacao, valorMetrica, serieDe, fmt, fmtFato, CAT, _t: { comparar, anoAntes, proventos, ordena } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ConversaRelease = api;
})(typeof window !== 'undefined' ? window : globalThis);

// ───────────────────────── linha de comando ─────────────────────────
if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
  const fs = require('fs'), path = require('path');
  const [cmd, T, arq] = process.argv.slice(2);
  const J = p => JSON.parse(fs.readFileSync(path.join(__dirname, p), 'utf8').replace(/^\uFEFF/, ''));
  if (cmd !== 'validar' || !T) { console.log('uso: node conversa_release.js validar TICKER [arquivo.json com {release}]'); process.exit(2); }
  const an = J('analises/' + T + '.json'); if (arq) Object.assign(an, JSON.parse(fs.readFileSync(arq, 'utf8').replace(/^\uFEFF/, '')));
  if (!an.release) { console.log(T + ': sem bloco release (a conversa antiga continua).'); process.exit(0); }
  const car = J('carteira_dados.json'), at = car.ativos.find(x => x.ticker === T);
  const r = module.exports.validar(an.release, { ticker: T, f: J('fundamentos/' + T + '.json'), cl: J('cotacoes_longas.json'), ev: J('proventos_eventos.json'), an, dataBase: car.dataBase, comite: at && at.val });
  r.erros.forEach(x => console.log('ERRO  ' + x)); r.avisos.forEach(x => console.log('aviso ' + x));
  console.log(`${T}: ${r.erros.length} erro(s), ${r.avisos.length} aviso(s)`); process.exit(r.erros.length ? 1 : 0);
}
