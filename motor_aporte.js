'use strict';
/* motor_aporte.js - Motor de Aporte POS-APORTE em CASCATA (fonte unica de verdade; usado pelo app.js e pela simulacao do dia 25).
 *
 * Entrada : { ativos, classes, fx, settings, aporte }   (ativos = formato de carteira_dados.json / S.ativos do app)
 * FILOSOFIA (ordem do dono, 03/12/2026): COMITE HUMANIZADO - sem guilhotinas de planilha.
 *  - BLOQUEIO TOTAL (Nivel 0, aporte R$ 0,00) so para "o bicho pegou": status Quarentena / Perda de Fundamento (quebra, fraude, prejuizo cronico,
 *    governanca terminal), sem preco, ou Papel de FII com P/VP > 1,00 (nao pagar agio em papel).
 *  - Todo o resto e ELEGIVEL e recebe peso proporcional a (qualidade x risco): o consenso do Comite grava em val.consenso.tetoExposicaoPct o teto de
 *    exposicao calibrado do ativo (ex.: 2% ou 4% em vez de 10%); o peso na distribuicao e reduzido na mesma proporcao (teto/10).
 *  - Base = Patrimonio POS-APORTE Tn = Atual + Aporte (caixa liberado). Metas de classe (35/25/22/15/3), teto 10%/ativo, 15%/setor, Papel <= 40% dos FIIs.
 *  - Internacional (dono, 21/12/2026): so os ETFs da B3 com val.pesoFixo (nota AUVP) recebem aporte, em divisao FIXA e cotas inteiras;
 *    val.semAporte (ETFs no exterior) conta no peso da classe, mas nao compra. O excedente do teto de 10% nao vai para os outros ETFs.
 *  - Rotulos: Nivel 1 (Abaixo do Teto) = preco <= preco-teto (acoes) / P/VP <= 1 ou teto Gordon (FIIs); Nivel 2 (Qualidade Plausivel) = acima do teto,
 *    mas com qualidade; modo estrito = so Nivel 1 e sobra em caixa.
 */
(function (root) {
  const R2 = v => Math.round(v * 100) / 100;
  const NF_MIN2 = 7.5;
  const ORDEM = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'];
  const LOTE = { acoes: true, fiis: true };
  const FRAC = { etfs: 6, tesouro: 4, cripto: 8 };
  const PCT_GRUPO = { Tijolo: 70, Papel: 30 };

  function planoAporte(inp) {
    const fx = inp.fx || 1, st = inp.settings || {}, A = +inp.aporte || 0;
        const qOf = a => { const n = a.nota != null ? +a.nota : 5, nb = V(a).buffett && V(a).buffett.nota != null ? +V(a).buffett.nota : n; return a.classe === 'acoes' ? (nb + n) / 2 : n; };   // sem nota = neutro 5 (nunca bloqueia)
    const capAPct = st.capAtivo > 0 ? st.capAtivo : 10, capSPct = st.capSetor > 0 ? st.capSetor : 15, minNota = st.minNota != null ? st.minNota : 7;
    const px = a => (a.precoVivo > 0 ? a.precoVivo : a.preco) || 0;
    const pB = a => px(a) * (a.moeda === 'USD' ? fx : 1);
    const vAt = a => (a.qtd || 0) * pB(a);
    const V = a => (a.val && typeof a.val === 'object') ? a.val : {};
    const nfOf = a => { const v = V(a).notaFinal; return v != null ? +v : null; };
    const tipo = a => a.tipoF || (a.setor === 'Papel' ? 'Papel' : 'Tijolo');
    const ativos = inp.ativos.filter(a => !(a.radar && !(px(a) > 0)) || true);
    const T = ativos.reduce((s, a) => s + vAt(a), 0);
    const caixa = ativos.filter(a => a.classe === 'caixa').reduce((s, a) => s + vAt(a), 0);
    const Tn = T + A, investivel = A + caixa;
    const capA = capAPct / 100 * Tn, capS = capSPct / 100 * Tn;

    const clsVal = {}; for (const a of ativos) clsVal[a.classe] = (clsVal[a.classe] || 0) + vAt(a);
    const setAtual = {}; for (const a of ativos) if (a.setor && a.setor !== '—' && vAt(a) > 0) setAtual[a.setor] = (setAtual[a.setor] || 0) + vAt(a);
    const ctx = { bv: {}, secAdd: {}, capA, capS };
    // o teto de 10% vale para todo ativo/titulo, exceto quem o dono liberou (val.semTetoAtivo: MUND11, ETF global, decisao 21/12/2026)
    const semTetoAtivo = a => !!V(a).semTetoAtivo;
    const setorDe = a => (a.setor && a.setor !== '—' && (a.classe === 'acoes' || a.classe === 'fiis')) ? a.setor : null;
    // consenso do Comite: teto de exposicao calibrado (% do patrimonio pos-aporte) e fator de risco proporcional (teto / teto padrao)
    const tetoPct = a => { if (semTetoAtivo(a)) return 100; const c = V(a).pesoFixo > 0 ? null : V(a).consenso; return (c && c.tetoExposicaoPct != null && +c.tetoExposicaoPct >= 0) ? Math.min(+c.tetoExposicaoPct, capAPct) : capAPct; };
    const capAx = a => tetoPct(a) / 100 * Tn;
    const fixo = a => V(a).pesoFixo > 0;
    const emCotas = a => LOTE[a.classe] || (a.classe === 'etfs' && a.moeda !== 'USD');   // B3 so vende cota inteira
    const fRisco = a => Math.min(1, Math.max(0.05, tetoPct(a) / capAPct));
    const headA = (a, T0) => capAx(a) - vAt(a) - (ctx.bv[a.id] || 0) - ((T0 && T0[a.id]) || 0);
    // grupo Papel/FI-Infra: no maximo 40% da classe FIIs pos-aporte (banda Tijolo x Papel 70/30, ate 60/40)
    const metaFii = ((inp.classes || []).find(c => c.id === 'fiis') || { meta: 22 }).meta;
    const capPapel = 0.40 * metaFii / 100 * Tn; setAtual['G:Papel'] = ativos.filter(a => a.classe === 'fiis' && tipo(a) === 'Papel').reduce((s, a) => s + vAt(a), 0);
    const keysDe = a => { const k = []; const s = setorDe(a); if (s) k.push(s); if (a.classe === 'fiis' && tipo(a) === 'Papel') k.push('G:Papel'); return k; };
    const headS = (s, T0, acc) => (s === 'G:Papel' ? capPapel : capS) - (setAtual[s] || 0) - (ctx.secAdd[s] || 0) - (acc[s] || 0);

    // ---------- classificacao: Nivel 0 x elegivel ----------
    function classificar(a) {
      const r = [], v = V(a), c = a.classe;
      if (c === 'caixa') return { ok: false, reasons: ['caixa: liberado para investir'] };
      if (v.semAporte) return { ok: false, n1ok: false, reasons: [v.semAporte], semAporte: true };
      // NIVEL 0 = so "o bicho pegou" (status gravado pelo Comite) + impossibilidade pratica (sem preco) + trava de agio do Papel
      if (a.status && !/^Sa/i.test(a.status)) r.push(/^Quar/i.test(a.status) ? 'em quarentena (risco real de quebra/fraude/prejuizo cronico/governanca terminal)' : 'perda de fundamento');
      if (!(px(a) > 0)) r.push('sem preco atual');
      if ((a.badge && /^TRAVADO/i.test(a.badge)) || v.trava) r.push('TRAVA P/VP > 1,00 (Papel nao paga agio)');
      else if (c === 'fiis' && tipo(a) === 'Papel' && v.pvp != null && +v.pvp > 1.0) r.push('TRAVA P/VP > 1,00 (Papel nao paga agio)');
      return { ok: r.length === 0, n1ok: r.length === 0, reasons: r };
    }
    // Nivel 1 (Abaixo do Teto) x Nivel 2 (Qualidade Plausivel)
    const abaixoTeto = a => a.classe === 'acoes' ? (a.teto > 0 && px(a) <= a.teto + 1e-9) : a.classe === 'fiis' ? ((V(a).pvp != null && +V(a).pvp <= 1.0) || (a.teto > 0 && px(a) <= a.teto + 1e-9)) : true;
    const nivelDe = a => abaixoTeto(a) ? 1 : 2;

    // ---------- water-fill continuo (pesos, teto por ativo e por setor) ----------
    function waterfill(items, budget) {
      const Tm = {}, acc = {}; let rem = budget, act = items.filter(i => i.w > 0 && headA(i.a, Tm) > 0.005 && keysDe(i.a).every(k => headS(k, Tm, acc) > 0.005));
      for (let g = 0; g < 300 && rem > 0.005 && act.length; g++) {
        const sw = act.reduce((s, i) => s + i.w, 0), al = act.map(i => ({ i, x: rem * i.w / sw })), sat = new Set();
        for (const o of al) { const h = headA(o.i.a, Tm); if (o.x >= h - 1e-9) { o.x = Math.max(0, h); sat.add(o.i); } }
        const bySec = {}; for (const o of al) for (const s of keysDe(o.i.a)) (bySec[s] = bySec[s] || []).push(o);
        for (const s in bySec) { const hs = headS(s, Tm, acc), sum = bySec[s].reduce((q, o) => q + o.x, 0); if (sum > hs + 1e-9) { const f = Math.max(0, hs) / sum; bySec[s].forEach(o => { o.x *= f; sat.add(o.i); }); } }
        let spent = 0; for (const o of al) { Tm[o.i.a.id] = (Tm[o.i.a.id] || 0) + o.x; spent += o.x; for (const s of keysDe(o.i.a)) acc[s] = (acc[s] || 0) + o.x; }
        rem -= spent; act = act.filter(i => !sat.has(i));
        if (spent <= 0.005) break;
      }
      return Tm;
    }

    const compras = {};  // id -> {a, un, valor, n1, n2}
    function reg(a, un, valor, nivel) {
      const c = compras[a.id] || (compras[a.id] = { a, un: 0, valor: 0, n1: 0, n2: 0, classe: null });
      c.un += un; c.valor += valor; if (nivel === 1) c.n1 += valor; else c.n2 += valor;
      ctx.bv[a.id] = (ctx.bv[a.id] || 0) + valor; for (const s of keysDe(a)) ctx.secAdd[s] = (ctx.secAdd[s] || 0) + valor;
    }
    // divisao fixa: cada ETF recebe a sua fatia do TOTAL ja colocado na classe neste plano; cota inteira, no maximo meia cota acima da fatia
    function alocarFixo(items, budget, nivel) {
      if (budget <= 0.005 || !items.length) return budget;
      const sw = items.reduce((s, i) => s + i.w, 0), ja = i => ctx.bv[i.a.id] || 0;
      const total = budget + items.reduce((s, i) => s + ja(i), 0), alvo = i => i.w / sw * total - ja(i);
      const buy = {}; let rem = budget;
      for (const min of [1, 0.5]) for (let g = 0; g < 2000; g++) {   // 1o as cotas inteiras da fatia; depois arredonda
        let best = null;
        for (const i of items) {
          const p = pB(i.a); if (!(p > 0) || p > rem + 1e-9) continue;
          const b = (buy[i.a.id] || 0) * p, def = alvo(i) - b;
          if (def < min * p - 1e-9 || vAt(i.a) + ja(i) + b + p > capAx(i.a) + 1e-9) continue;
          if (!best || def > best.def) best = { i, def, p };
        }
        if (!best) break; buy[best.i.a.id] = (buy[best.i.a.id] || 0) + 1; rem -= best.p;
      }
      for (const i of items) { const un = buy[i.a.id] || 0; if (un > 0) reg(i.a, un, un * pB(i.a), nivel); }
      return rem;
    }
    // aloca 'budget' entre 'items' (w>0); devolve a sobra nao colocada
    function alocar(items, budget, nivel, cid) {
      if (budget <= 0.005 || !items.length) return budget;
      const Tm = waterfill(items, budget); let spent = 0;
      if (LOTE[cid]) {
        const buy = {}, left = { v: Object.values(Tm).reduce((s, x) => s + x, 0) };
        for (const i of items) { const t = Tm[i.a.id] || 0, p = pB(i.a); if (!(p > 0) || t <= 0) continue; const un = Math.floor(t / p + 1e-9); if (un > 0) { buy[i.a.id] = un; left.v -= un * p; } }
        const ok = (i, extra) => { const a = i.a, p = pB(a); const b = (buy[a.id] || 0) * p; if (vAt(a) + (ctx.bv[a.id] || 0) + b + p > capAx(a) + 1e-9) return false; for (const s of keysDe(a)) { let sb = 0; for (const k of items) if (keysDe(k.a).includes(s)) sb += (buy[k.a.id] || 0) * pB(k.a); if ((setAtual[s] || 0) + (ctx.secAdd[s] || 0) + sb + p > (s === 'G:Papel' ? capPapel : capS) + 1e-9) return false; } return true; };
        for (let g = 0; g < 500; g++) {
          let best = null;
          for (const i of items) { const p = pB(i.a); if (!(p > 0) || p > left.v + 1e-9 || i.w <= 0 || !ok(i)) continue; const def = (Tm[i.a.id] || 0) - (buy[i.a.id] || 0) * p; if (!best || def > best.def) best = { i, def, p }; }
          if (!best) break; buy[best.i.a.id] = (buy[best.i.a.id] || 0) + 1; left.v -= best.p;
        }
        for (const i of items) { const un = buy[i.a.id] || 0; if (un > 0) { const v = un * pB(i.a); reg(i.a, un, v, nivel); spent += v; } }
      } else {
        const dec = FRAC[cid] || 4;
        for (const i of items) { const t = Tm[i.a.id] || 0, p = pB(i.a); if (t < 0.01 || !(p > 0)) continue; const un = +(t / p).toFixed(dec), v = R2(un * p); reg(i.a, un, v, nivel); spent += v; }
      }
      return budget - spent;
    }

    function pesosNivel(elig, nivel) {
      // pesos por Nota Final (FIIs: normalizados por grupo Tijolo 70 / Papel 30); nivel 2 penaliza a distancia acima do teto
      const out = [];
      if (elig.length && elig[0].classe === 'fiis') {
        const bw = a => Math.pow(qOf(a), 3) * fRisco(a);
        const sg = {}; for (const a of elig) sg[tipo(a)] = (sg[tipo(a)] || 0) + bw(a);
        for (const a of elig) out.push({ a, w: (bw(a) / sg[tipo(a)]) * (PCT_GRUPO[tipo(a)] || 30) });
      } else if (elig.length && elig[0].classe === 'acoes') for (const a of elig) out.push({ a, w: Math.pow(qOf(a), 3) * fRisco(a) });
      else if (elig.length && elig[0].classe === 'etfs' && elig.some(fixo)) for (const a of elig) out.push({ a, w: +V(a).pesoFixo || 0 });
      else if (elig.length && elig[0].classe === 'etfs') for (const a of elig) out.push({ a, w: (V(a).pesoAnticiclico != null && +V(a).pesoAnticiclico > 0 ? +V(a).pesoAnticiclico : (+a.score > 0 ? +a.score : 1)) * fRisco(a) });
      else for (const a of elig) out.push({ a, w: (V(a).pesoRF != null ? +V(a).pesoRF : 1) * fRisco(a) });
      return out;
    }

    function rodarClasse(cid, verba) {
      let rem = verba;
      const todos = ativos.filter(a => a.classe === cid), cl = todos.map(a => ({ a, ...classificar(a) }));
      const elig = cl.filter(x => x.ok).map(x => x.a);
      // COMITE HUMANIZADO: o peso vem da qualidade x risco (consenso); o preco so decide o rotulo Nivel 1/2 no modo normal.
      // Modo estrito: alem da qualidade, so abaixo do preco-teto (acoes) / P/VP <= 1,00 ou teto Gordon (FIIs) e sem Nivel 2.
      if (cid === 'etfs' && elig.some(fixo)) return alocarFixo(pesosNivel(elig.filter(fixo), 1), rem, 1);
      const abaixo = abaixoTeto;
      const base = (cid === 'acoes' || cid === 'fiis') ? elig.filter(a => !inp.estrito || abaixo(a)) : elig;
      rem = alocar(pesosNivel(base, 1), rem, 1, cid);
      if (inp.estrito) return rem;
      if (rem > 0.005) rem = alocar(pesosNivel(elig, 2), rem, 2, cid);
      return rem;
    }
    // ---------- verba por classe ----------
    const classes = inp.classes, byId = Object.fromEntries(classes.map(c => [c.id, c]));
    const need = {}; let sumNeed = 0;
    for (const c of classes) { if (c.id === 'caixa') continue; need[c.id] = Math.max(0, c.meta / 100 * Tn - (clsVal[c.id] || 0)); sumNeed += need[c.id]; }
    const escala = sumNeed > investivel ? investivel / sumNeed : 1;
    const verba = {}; for (const id in need) verba[id] = need[id] * escala;
    let sobra = investivel - Object.values(verba).reduce((s, x) => s + x, 0);
    const sobraCl = {};
    // banda Tijolo x Papel na composicao REAL pos-aporte: Papel <= 40% do bloco FIIs (= 2/3 do Tijolo); o excedente de Papel volta ao caixa
    function aparaPapel() {
      for (let g = 0; g < 400; g++) {
        const cf = Object.values(compras).filter(c => c.a.classe === 'fiis'), pap = cf.filter(c => tipo(c.a) === 'Papel');
        const papV = setAtual['G:Papel'] + pap.reduce((s, c) => s + c.valor, 0), totV = (clsVal.fiis || 0) + cf.reduce((s, c) => s + c.valor, 0), tijV = totV - papV;
        if (papV <= 2 / 3 * tijV + 1e-6) return;
        const c = pap.filter(x => x.un > 0).sort((p, q) => q.valor - p.valor)[0]; if (!c) return;
        const p = pB(c.a); c.un -= 1; c.valor -= p; if (c.n2 >= c.n1) c.n2 -= p; else c.n1 -= p; ctx.bv[c.a.id] -= p; for (const s of keysDe(c.a)) ctx.secAdd[s] -= p; sobraCl.fiis += p;
      }
    }
    for (const id of ORDEM) { if (verba[id] == null) continue; sobraCl[id] = rodarClasse(id, verba[id]); if (id === 'fiis') aparaPapel(); }
    let left = sobra + Object.values(sobraCl).reduce((s, x) => s + x, 0);
    // ---------- cascata entre classes (so ate a META: cravar as metas, nunca estourar classe; o que nao couber fica em caixa) ----------
    for (let pass = 0; pass < 6 && left > 0.5 && !inp.estrito; pass++) {
      const cand = ORDEM.filter(id => byId[id]).map(id => ({ id, h: byId[id].meta / 100 * Tn - ((clsVal[id] || 0) + compras_classe(id)) })).filter(x => x.h > 0.5).sort((p, q) => q.h - p.h);
      let moved = false;
      for (const k of cand) { if (left <= 0.5) break; const b = Math.min(left, k.h), r = rodarClasse(k.id, b); if (b - r > 0.005) { left -= (b - r); moved = true; } }
      if (!moved) break;
    }
    function compras_classe(id) { return Object.values(compras).filter(c => c.a.classe === id).reduce((s, c) => s + c.valor, 0); }

    // ---------- ULTIMA GOTA (regra do dono, 25/12/2026): a sobra vira mais cotas DENTRO dos limites ----------
    // limites que nunca se furam: teto por ativo (calibrado; MUND11 livre), teto por setor, Papel <= 40% dos FIIs, banda MAXIMA da classe,
    // Nivel 0, semAporte (SPHQ/VOO) e, no modo estrito, so Nivel 1 em acoes/FIIs. Ordem: classe mais abaixo da meta, depois qualidade.
    const ultima = { cotas: 0, valor: 0 };
    {
      const maxCl = id => (byId[id] ? byId[id].max : 100) / 100 * Tn;
      const cabe = (a, v) => {
        if (vAt(a) + (ctx.bv[a.id] || 0) + v > capAx(a) + 1e-9) return false;
        for (const s of keysDe(a)) if ((setAtual[s] || 0) + (ctx.secAdd[s] || 0) + v > (s === 'G:Papel' ? capPapel : capS) + 1e-9) return false;
        return (clsVal[a.classe] || 0) + compras_classe(a.classe) + v <= maxCl(a.classe) + 1e-9;
      };
      const temFixo = ativos.some(x => x.classe === 'etfs' && fixo(x));
      const eleg = ativos.filter(a => {
        if (!byId[a.classe] || a.classe === 'caixa' || !(pB(a) > 0) || !classificar(a).ok) return false;
        if (inp.estrito && (a.classe === 'acoes' || a.classe === 'fiis') && !abaixoTeto(a)) return false;
        return !(a.classe === 'etfs' && temFixo && !fixo(a));
      });
      const desvio = id => ((clsVal[id] || 0) + compras_classe(id)) / Tn * 100 - byId[id].meta;   // negativo = abaixo da meta
      const prio = a => fixo(a) ? -((ctx.bv[a.id] || 0) / (+V(a).pesoFixo || 1)) : qOf(a) * fRisco(a);
      let resto = investivel - Object.values(compras).reduce((s, c) => s + c.valor, 0);
      for (let g = 0; g < 2000 && resto > 0.005; g++) {
        let best = null;
        for (const a of eleg) {
          if (!emCotas(a)) continue;
          const p = pB(a); if (p > resto + 1e-9 || !cabe(a, p)) continue;
          if (fixo(a)) { // divisao fixa do dono (GPUS11/GOLD11/MUND11): cota extra so se a fatia continuar a no maximo meia cota
            const fx = eleg.filter(fixo), sw = fx.reduce((q, k) => q + (+V(k).pesoFixo || 0), 0), tot = fx.reduce((q, k) => q + (ctx.bv[k.id] || 0), 0) + p;
            if ((ctx.bv[a.id] || 0) + p - (+V(a).pesoFixo || 0) / sw * tot > p / 2 + 1e-9) continue;
          }
          const k = [desvio(a.classe), -prio(a)];
          if (!best || k[0] < best.k[0] - 1e-9 || (Math.abs(k[0] - best.k[0]) <= 1e-9 && k[1] < best.k[1])) best = { a, p, k };
        }
        if (!best) break;
        reg(best.a, 1, best.p, nivelDe(best.a)); resto -= best.p; ultima.cotas++; ultima.valor += best.p;
      }
      // troco: completa uma ordem fracionavel (Tesouro/Bitcoin) que JA esta no plano, sem furar limite
      if (resto > 0.01) {
        const fr = eleg.filter(a => !emCotas(a) && compras[a.id]).sort((p, q) => desvio(p.classe) - desvio(q.classe));
        for (const a of fr) {
          if (resto <= 0.01) break;
          let v = R2(resto); while (v > 0.01 && !cabe(a, v)) v = R2(v / 2);
          if (v <= 0.01) continue;
          const un = +(v / pB(a)).toFixed(FRAC[a.classe] || 4); reg(a, un, v, nivelDe(a)); resto -= v; ultima.valor += v;
        }
      }
    }

    // ---------- saida ----------
    const lista = Object.values(compras).map(c => ({ ...c, classe: (byId[c.a.classe] || {}).nome || c.a.classe, frac: !emCotas(c.a), nivel: nivelDe(c.a) })).filter(c => c.valor > 0.004);
    const gasto = lista.reduce((s, c) => s + c.valor, 0);
    const sobraFinal = investivel - gasto;
    const apl = {}; for (const c of lista) apl[c.a.classe] = (apl[c.a.classe] || 0) + c.valor;
    const cl = classes.map(c => {
      const val = clsVal[c.id] || 0, ap = c.id === 'caixa' ? -caixa : (apl[c.id] || 0), pos = val + ap;
      const pct = T ? val / T * 100 : 0, st2 = pct < c.min ? 'abaixo' : pct > c.max ? 'acima' : 'dentro';
      return { c, val, pct, st: st2, apl: ap, posPct: Tn ? pos / Tn * 100 : 0, sobra: sobraCl[c.id] || 0, need: need[c.id] || 0 };
    });
    const rank = {}, notas = [];
    for (const id of ['acoes', 'fiis', 'etfs']) {
      rank[id] = ativos.filter(a => a.classe === id).map(a => {
        const r = classificar(a), c = compras[a.id];
        const dyn = []; if (r.ok && c && (vAt(a) + (ctx.bv[a.id] || 0)) >= capAx(a) - px(a) * (a.moeda === 'USD' ? fx : 1) - 1e-9) dyn.push('atingiu o teto calibrado de exposicao (' + R2(tetoPct(a)) + '% do patrimonio' + (tetoPct(a) < capAPct ? ', calibrado pelo Comite' : '') + ')');
        return { a, ok: r.ok, semAporte: !!r.semAporte, reasons: r.reasons.concat(dyn), score: (a.classe === 'acoes' || a.classe === 'fiis') ? qOf(a) : V(a).pesoFixo > 0 ? +V(a).pesoFixo : (V(a).pesoAnticiclico != null ? +V(a).pesoAnticiclico : (+a.score || 0)), nivel: !r.ok ? 0 : nivelDe(a), tetoPct: R2(tetoPct(a)), racional: (V(a).consenso && V(a).consenso.racional) || null };
      }).sort((p, q) => (q.ok - p.ok) || (q.score - p.score));
    }
    // ---------- auditoria ----------
    const pos = {}; for (const a of ativos) pos[a.id] = vAt(a) + ((compras[a.id] || {}).valor || 0);
    let maxA = { id: null, pct: 0 }; const violA = [];
    for (const a of ativos) { if (semTetoAtivo(a) || a.classe === 'caixa') continue; const p = pos[a.id] / Tn * 100; if (p > maxA.pct) maxA = { id: a.ticker || a.id, pct: p }; if (pos[a.id] > capA + 0.01) violA.push(a.ticker + ' ' + p.toFixed(2) + '%'); }
    const sPos = {}; for (const a of ativos) { const s = setorDe(a); if (s) sPos[s] = (sPos[s] || 0) + pos[a.id]; }
    const violS = Object.keys(sPos).filter(s => sPos[s] > capS + 0.01).map(s => s + ' ' + (sPos[s] / Tn * 100).toFixed(2) + '%');
    const maxS = Object.keys(sPos).sort((p, q) => sPos[q] - sPos[p])[0];
    const nivel0Comprado = lista.filter(c => !classificar(c.a).ok).map(c => c.a.ticker);
    const fiisN = ativos.filter(a => a.classe === 'fiis' && a.ticker !== 'IFRI11'), etfsN = ativos.filter(a => a.classe === 'etfs');
    const auditoria = {
      patrimonioAtual: R2(T), aporte: R2(A), caixaLiberado: R2(caixa), patrimonioPosAporte: R2(Tn), verbaInvestivel: R2(investivel),
      tetoAtivo: R2(capA), tetoSetor: R2(capS), distribuido: R2(gasto), sobraNaoAlocada: R2(sobraFinal),
      maiorAtivo: maxA.id ? { ticker: maxA.id, pct: R2(maxA.pct) } : null, maiorSetor: maxS ? { setor: maxS, pct: R2(sPos[maxS] / Tn * 100) } : null,
      violacoesAtivo: violA, violacoesSetor: violS, nivel0Comprado,
      fiisComNotaETeto: fiisN.filter(a => a.nota != null && a.teto > 0).length + '/' + fiisN.length,
      etfsComNotaEPreco: etfsN.filter(a => !V(a).semAporte && (V(a).pesoFixo > 0 || a.score != null || V(a).pesoAnticiclico != null) && px(a) > 0).length + '/' + etfsN.filter(a => !V(a).semAporte).length,
      classesPosAporte: cl.map(x => ({ id: x.c.id, meta: x.c.meta, posPct: R2(x.posPct) }))
    };
    if (ultima.valor > 0.01) notas.push('Ultima gota: R$ ' + R2(ultima.valor).toFixed(2) + ' da sobra entraram no plano' + (ultima.cotas ? ' (' + ultima.cotas + ' cota(s) a mais)' : '') + ', dentro do teto por ativo/setor e da banda da classe.');
    if (sobraFinal > 1) notas.push('Sobra nao alocada: R$ ' + R2(sobraFinal).toFixed(2) + ' (nenhuma cota elegivel cabe nesse valor sem furar teto por ativo, teto por setor ou banda da classe).');
    auditoria.ultimaGota = { cotas: ultima.cotas, valor: R2(ultima.valor) };
    const sem = ['acoes', 'fiis', 'etfs'].filter(id => rank[id] && !rank[id].some(x => x.ok)); sem.forEach(id => notas.push((byId[id] || {}).nome + ': nenhum ativo elegivel.'));
    auditoria.modo = inp.estrito ? 'estrito' : 'cascata';
    return { A, T, Tn, caixa, investivel, cl, compras: lista, rank, notas, sobra: sobraFinal, gasto, auditoria };
  }
  const api = { planoAporte };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MotorAporte = api;
})(typeof window !== 'undefined' ? window : globalThis);
