'use strict';
// EXTERIOR POR DENTRO DOS ETFs: soma a composicao de cada ETF (exterior_composicao.json, gerado pelo exterior.js) pesada pelo
// quanto o dono tem em cada um. Calculo puro, sem rede. UMD: module.exports no Node, self.Exterior no navegador.
//   agregar(comp, posicoes, { top = 30 })
//     comp     = conteudo de exterior_composicao.json
//     posicoes = [{ ticker: 'MUND11', valor: 624.18 }, ...] em R$ (ETF em dolar: qtd x preco x cambio)
//   Retorna { total, etfs: [{ ticker, valor, pct, semComposicao }], grupos: { EUA, Desenvolvidos, Emergentes, Ouro, Outros } }
//     grupo = { valor, pct (% do bloco internacional), paises: [{ cc, nome, valor, pct, pctGrupo }],
//               empresas: [{ k, tk, nome, pais, valor, pct, pctGrupo, logo }] (as `top` maiores) }
//   O valor do grupo e do pais vem de "paises" (completo); a lista de empresas e so a parte publicada (ver "cobertura").
//   ETF sem composicao no arquivo entra em Outros (semComposicao: true).
(function (raiz, fab) {
  const m = fab();
  if (typeof module === 'object' && module.exports) module.exports = m; else raiz.Exterior = m;
})(typeof self !== 'undefined' ? self : this, function () {
  const GRUPOS = ['EUA', 'Desenvolvidos', 'Emergentes', 'Ouro', 'Outros'];
  const r2 = x => Math.round((x + Math.sign(x) * 1e-9) * 100) / 100;

  function grupoDe(comp, cc) {
    const p = comp && comp.paises && comp.paises[cc];
    if (p && p.grupo) return p.grupo;
    if (cc === 'OURO') return 'Ouro';
    return 'Outros';
  }

  function agregar(comp, posicoes, opc) {
    const top = (opc && opc.top) || 30;
    const etfsComp = (comp && comp.etfs) || {};
    const pos = (posicoes || []).filter(p => p && p.ticker && p.valor > 0);
    const total = pos.reduce((s, p) => s + p.valor, 0);
    const g = {}; for (const n of GRUPOS) g[n] = { valor: 0, paises: {}, empresas: {} };
    const etfs = [];
    for (const p of pos) {
      const e = etfsComp[p.ticker];
      etfs.push({ ticker: p.ticker, valor: r2(p.valor), pct: total ? r2(p.valor / total * 100) : 0, semComposicao: !e });
      if (!e) { g.Outros.valor += p.valor; g.Outros.paises.OUTROS = (g.Outros.paises.OUTROS || 0) + p.valor; continue; }
      for (const [cc, w] of Object.entries(e.paises || {})) {
        const v = p.valor * w / 100, gr = grupoDe(comp, cc);
        g[gr].valor += v; g[gr].paises[cc] = (g[gr].paises[cc] || 0) + v;
      }
      for (const x of (e.empresas || [])) {
        const gr = grupoDe(comp, x.pais), v = p.valor * x.peso / 100;
        const o = g[gr].empresas[x.k] || (g[gr].empresas[x.k] = { k: x.k, tk: x.tk, nome: x.nome, pais: x.pais, valor: 0, _maior: 0 });
        o.valor += v;
        if (v > o._maior) { o._maior = v; o.tk = x.tk; o.nome = x.nome; o.pais = x.pais; }
      }
    }
    const grupos = {};
    for (const n of GRUPOS) {
      const G = g[n];
      const paises = Object.entries(G.paises).map(([cc, v]) => ({
        cc, nome: (comp.paises && comp.paises[cc] && comp.paises[cc].nome) || cc, valor: r2(v),
        pct: total ? r2(v / total * 100) : 0, pctGrupo: G.valor ? r2(v / G.valor * 100) : 0,
      })).filter(x => x.valor > 0).sort((a, b) => b.valor - a.valor);
      const empresas = Object.values(G.empresas).sort((a, b) => b.valor - a.valor).slice(0, top).map(o => ({
        k: o.k, tk: o.tk, nome: o.nome, pais: o.pais, valor: r2(o.valor), pct: total ? r2(o.valor / total * 100) : 0,
        pctGrupo: G.valor ? r2(o.valor / G.valor * 100) : 0, logo: (comp.logos && comp.logos[o.k]) || null,
      }));
      grupos[n] = { valor: r2(G.valor), pct: total ? r2(G.valor / total * 100) : 0, paises, empresas };
    }
    return { total: r2(total), etfs, grupos };
  }

  return { agregar, GRUPOS };
});
