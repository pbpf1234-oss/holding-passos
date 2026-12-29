'use strict';
// Triagem de BOCA DE JACARE (Prumo, 29/12/2026; pedido do dono: aviso no celular). Sem IA.
// Regra: UMA fonte so, MotorAporte.avaliarJacare (a mesma do motor de aporte). Aqui so o estado, as datas, a folga nos tetos e a lista "avisar".
// Entradas: oportunidade.json, cotacoes.json, carteira_dados.json (ativos + ideias dos olheiros), jacare.json anterior. Saida: jacare.json.
// Estados: aberta-aguardando-especialista -> aberta-conferida (quando o especialista grava `conferencia`) -> fechada.
// `avisar` = so o que mudou (abriu JA conferida, ou fechou depois de ter avisado a abertura); cada evento sai uma vez (marcado em avisos.*).
// Sem dado = sem aviso (nada estimado). O envio do aviso (Web Push/ntfy) e do CEO; este modulo nao envia nada.
const fs = require('fs'), path = require('path');
const { avaliarJacare } = require('./motor_aporte.js');
const R2 = v => Math.round(v * 100) / 100;
const VEREDITOS = ['oportunidade', 'armadilha'];

const valorBRL = (a, fx) => (+a.qtd || 0) * ((a.precoVivo > 0 ? a.precoVivo : a.preco) || 0) * (a.moeda === 'USD' ? fx : 1);
const consenso = a => (a.val && typeof a.val === 'object' && a.val.consenso) || null;
// porta de qualidade (a mesma ideia do motor): Quarentena/Perda de Fundamento, risco alto e teto de exposicao 0% ficam fora
function barradoPorQualidade(a) {
  const st = String(a.status || '') + ' ' + String((a.val && a.val.semAporte) || '');
  if (/quarentena|perda de fundamento/i.test(st)) return 'em Quarentena/Perda de Fundamento';
  const c = consenso(a);
  if (c && String(c.risco || '').toLowerCase() === 'alto') return 'risco alto no consenso do Comite';
  if (c && c.tetoExposicaoPct != null && +c.tetoExposicaoPct <= 0) return 'teto de exposicao 0% no consenso do Comite';
  return null;
}
function conferenciaValida(c) {
  return !!(c && VEREDITOS.includes(String(c.veredito || '').toLowerCase()) && String(c.porque || '').trim().length >= 20 && Array.isArray(c.fontes) && c.fontes.length > 0);
}

// triar({ oportunidade, cotacoes, carteira, anterior, hoje }) -> objeto jacare.json
function triar(inp) {
  const hoje = inp.hoje || new Date().toISOString().slice(0, 10);
  const OPD = (inp.oportunidade && inp.oportunidade.ativos) || {}, COT = (inp.cotacoes && inp.cotacoes.cotacoes) || {};
  const cart = inp.carteira || {}, ativos = cart.ativos || [], ideias = cart.ideias || [];
  const ant = (inp.anterior && inp.anterior.ativos) || {};
  const fx = +cart.fx || 1, st = cart.settings || {}, capAPct = st.capAtivo > 0 ? st.capAtivo : 10, capSPct = st.capSetor > 0 ? st.capSetor : 15;
  const T = ativos.reduce((s, a) => s + valorBRL(a, fx), 0);
  const setorVal = {}; for (const a of ativos) if ((a.classe === 'acoes' || a.classe === 'fiis') && a.setor && a.setor !== '—') setorVal[a.setor] = (setorVal[a.setor] || 0) + valorBRL(a, fx);

  // candidatos: acoes da carteira/radar + ideias dos olheiros que o dono nao tem (marcadas como ideia)
  const cand = []; const tem = new Set(ativos.map(a => a.ticker));
  for (const a of ativos) if (a.classe === 'acoes') cand.push({ ticker: a.ticker, origem: valorBRL(a, fx) > 0 ? 'carteira' : 'radar', a });
  for (const i of ideias) if (i && i.ticker && (i.classe || 'acoes') === 'acoes' && !tem.has(i.ticker) && !cand.some(c => c.ticker === i.ticker)) cand.push({ ticker: i.ticker, origem: 'ideia', ideia: i });

  const out = { versao: new Date().toISOString(), dataBase: hoje, regra: 'MotorAporte.avaliarJacare (motor_aporte.js): mesma regra do motor de aporte', ativos: {}, avisar: [], semDado: [] };
  const vistos = new Set();
  for (const c of cand) {
    const t = c.ticker, a = c.a, ideia = c.ideia; vistos.add(t);
    const preco = COT[t] && +COT[t].p > 0 ? +COT[t].p : (a ? (a.precoVivo > 0 ? a.precoVivo : a.preco) : (ideia && +ideia.preco > 0 ? +ideia.preco : null));
    const aval = avaliarJacare(OPD[t], preco);
    const barrado = a ? barradoPorQualidade(a) : null;
    const prev = ant[t] || null, prevAberta = !!(prev && /^aberta/.test(prev.estado));
    if (aval.semDado) { out.semDado.push(t); if (!prevAberta) continue; }   // sem dado hoje: nada novo; quem estava aberto fecha so com dado que feche (nao inventa)
    const aberta = !!aval.aberta && !barrado;
    if (aval.semDado && prevAberta) { out.ativos[t] = Object.assign({}, prev, { semDadoHoje: true }); continue; }

    // folga nos tetos (informativo): ativo = teto de exposicao do consenso (ou 10%) do patrimonio; setor = 15% menos o que o setor ja tem
    const cons = a ? consenso(a) : null, tetoPct = cons && cons.tetoExposicaoPct != null && +cons.tetoExposicaoPct >= 0 ? Math.min(+cons.tetoExposicaoPct, capAPct) : capAPct;
    const setor = a ? a.setor : (ideia && ideia.setor) || null, vAtivo = a ? valorBRL(a, fx) : 0;
    const folga = T > 0 ? {
      ativoTetoPct: tetoPct, ativoFolgaBRL: R2(Math.max(0, tetoPct / 100 * T - vAtivo)), ativoNoTeto: tetoPct / 100 * T - vAtivo <= 0,
      setor, setorTetoPct: capSPct, setorFolgaBRL: setor ? R2(Math.max(0, capSPct / 100 * T - (setorVal[setor] || 0))) : null, setorNoTeto: setor ? capSPct / 100 * T - (setorVal[setor] || 0) <= 0 : null,
      base: 'patrimonio atual R$ ' + R2(T).toFixed(2), aviso: c.origem === 'ideia' ? 'ideia do olheiro: nao entra no motor nem no plano' : null } : null;
    const dados = { ticker: t, origem: c.origem, ideia: c.origem === 'ideia', lucro12m: aval.lucro12m != null ? Math.round(aval.lucro12m * 10000) / 10000 : null, cotacao12m: aval.cotacao12m != null ? Math.round(aval.cotacao12m * 10000) / 10000 : null,
      janela: aval.janela || null, recorrenteOficial: !!aval.recorrenteOficial, fonte: aval.fonte || null, preco, texto: aberta ? aval.texto : null, descarte: aval.descarte || null, barradoPorQualidade: barrado || null, folga };
    if (c.origem === 'ideia') dados.olheiro = ideia.olheiro || null;

    if (aberta) {
      if (prevAberta) {   // continua aberta: mantem datas, avisos e conferencia; so promove a conferida quando o especialista gravou
        const conf = prev.conferencia || null, ok = conferenciaValida(conf);
        const e = Object.assign({}, dados, { estado: ok ? 'aberta-conferida' : 'aberta-aguardando-especialista', abertaEm: prev.abertaEm, conferencia: conf, avisos: Object.assign({}, prev.avisos), ciclo: prev.ciclo || 1 });
        if (ok && !e.avisos.abertura) { e.avisos.abertura = hoje; out.avisar.push(evento('abriu', e)); }
        out.ativos[t] = e;
      } else {            // abriu agora (ou reabriu): ciclo novo, sem conferencia, sem avisos
        out.ativos[t] = Object.assign({}, dados, { estado: 'aberta-aguardando-especialista', abertaEm: hoje, conferencia: null, avisos: {}, ciclo: (prev && prev.ciclo ? prev.ciclo : 0) + 1 });
      }
    } else if (prevAberta) {   // fechou
      const e = Object.assign({}, dados, { estado: 'fechada', abertaEm: prev.abertaEm, fechadaEm: hoje, conferencia: prev.conferencia || null, avisos: Object.assign({}, prev.avisos), ciclo: prev.ciclo || 1,
        motivoFechamento: barrado ? 'saiu pela porta de qualidade: ' + barrado : (aval.descarte || 'lucro ou cotacao deixaram de cumprir a regra') });
      if (e.avisos.abertura && !e.avisos.fechamento) { e.avisos.fechamento = hoje; out.avisar.push(evento('fechou', e)); }   // so avisa o fim do que o dono foi avisado
      out.ativos[t] = e;
    } else if (prev && prev.estado === 'fechada') {   // continua fechada: guarda o historico
      out.ativos[t] = Object.assign({}, prev, { ticker: t, origem: c.origem, ideia: c.origem === 'ideia' });
    }
    // nunca aberta e fechada = nao entra
  }
  // ativos que sairam da lista de candidatos mas estavam abertos: fecha (ex.: ideia que o olheiro tirou, ativo vendido)
  for (const t of Object.keys(ant)) if (!vistos.has(t) && /^aberta/.test(ant[t].estado)) {
    const p = ant[t], e = Object.assign({}, p, { estado: 'fechada', fechadaEm: hoje, motivoFechamento: 'saiu da lista acompanhada', avisos: Object.assign({}, p.avisos) });
    if (e.avisos.abertura && !e.avisos.fechamento) { e.avisos.fechamento = hoje; out.avisar.push(evento('fechou', e)); }
    out.ativos[t] = e;
  } else if (!vistos.has(t) && ant[t].estado === 'fechada') out.ativos[t] = ant[t];
  return out;
}
function evento(tipo, e) {
  return { id: e.ticker + '|' + tipo + '|' + (tipo === 'abriu' ? e.abertaEm : e.fechadaEm), tipo, ticker: e.ticker, ideia: !!e.ideia, olheiro: e.olheiro || null,
    lucro12m: e.lucro12m, cotacao12m: e.cotacao12m, janela: e.janela, texto: e.texto, folga: e.folga, conferencia: e.conferencia || null, motivoFechamento: e.motivoFechamento || null,
    aviso: e.ideia ? 'voce nao tem; e ideia do olheiro, nao entra no motor. E so aviso.' : 'E so aviso: nenhuma ordem, metas e tetos nao mudam.' };
}

function ler(f, padrao) { try { return JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/^\uFEFF/, '')); } catch (e) { return padrao; } }
function main() {
  const r = triar({ oportunidade: ler('oportunidade.json', {}), cotacoes: ler('cotacoes.json', {}), carteira: ler('carteira_dados.json', {}), anterior: ler('jacare.json', null) });
  fs.writeFileSync(path.join(__dirname, 'jacare.json'), JSON.stringify(r, null, 1) + '\n', 'utf8');
  const abertas = Object.values(r.ativos).filter(x => /^aberta/.test(x.estado));
  console.log('jacare.json: ' + abertas.length + ' aberta(s), ' + r.avisar.length + ' aviso(s) novo(s), ' + r.semDado.length + ' sem dado');
}
if (require.main === module) main();
module.exports = { triar, conferenciaValida, barradoPorQualidade };
