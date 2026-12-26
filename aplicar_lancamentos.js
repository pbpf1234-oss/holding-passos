'use strict';
// Aplica ao premissas.json os lancamentos (compras/vendas) colados do app ("Copiar lancamentos para o Comitê").
// Uso: node aplicar_lancamentos.js <arquivo-com-o-bloco-colado> [premissas.json]
// Idempotente: ids ja listados em `lancamentosAplicados` sao ignorados. Edicao cirurgica do texto (preserva formatacao e
// acentos), UTF-8 sem BOM, gravacao via arquivo temporario + rename. Se qualquer ticker nao for achado, aborta sem gravar.
const fs = require('node:fs');
const path = require('node:path');

const rnd = (x, d) => Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-9) / 10 ** d;   // mesmo arredondamento do app (away-from-zero)
// Mesma matematica do app (lancAplica em app.js). base = {qtd, pm|null}
function aplica(base, op) {
  const q = op.qtd, qb = base.qtd || 0, tx = op.taxas || 0;
  if (!(q > 0) || !(op.preco > 0)) throw new Error('quantidade/preco invalidos em ' + op.id);
  if (op.tipo === 'venda') {
    if (q > qb + 1e-9) throw new Error(`venda de ${q} ${op.ticker} acima da quantidade em carteira (${qb})`);
    return { qtd: rnd(Math.max(0, qb - q), 8), pm: base.pm ?? null };
  }
  const nq = qb + q;
  const pm = (qb > 0 && !(base.pm > 0)) ? null : rnd(((qb > 0 ? qb * base.pm : 0) + q * op.preco + tx) / nq, 4);
  return { qtd: rnd(nq, 8), pm };
}

// Saldo livre na corretora informado no app (opcional). Grava em CAIXA (investido = saldo = valor).
// cid = id da informacao, ap = aparelho, base/rev = saldo e revisao oficiais que o dono via quando digitou.
function lerCaixa(texto) {
  const i = texto.search(/[{[]/); if (i < 0) return null;
  let j; try { j = JSON.parse(texto.slice(i).trim()); } catch (e) { return null; }
  const c = j && !Array.isArray(j) ? j.caixa : null; if (!c) return null;
  if (!(Number(c.valor) >= 0) || !/^\d{4}-\d{2}-\d{2}$/.test(String(c.em))) throw new Error('caixa invalido: ' + JSON.stringify(c));
  const cx = { valor: rnd(Number(c.valor), 2), em: c.em };
  for (const k of ['cid', 'ap', 'ts', 'base', 'rev']) if (c[k] !== undefined) cx[k] = c[k];
  return cx;
}
const caixaComOrigem = c => !!c && typeof c.cid === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(c.cid) && typeof c.ap === 'string' && typeof c.ts === 'string' && Number.isFinite(c.base) && Number.isInteger(c.rev);

// Grava um campo da raiz do premissas (substitui o valor inteiro ou insere como primeiro campo), sem reformatar o resto.
function gravarRaiz(texto, nome, valor) {
  const json = JSON.stringify(valor), m = new RegExp('"' + nome + '"\\s*:\\s*').exec(texto);
  if (!m) {
    const a = texto.match(/^(\s*\{)(\r?\n)([ \t]*)/); if (!a) throw new Error('formato inesperado de premissas.json');
    return a[1] + a[2] + a[3] + '"' + nome + '":  ' + json + ',' + a[2] + a[3] + texto.slice(a[0].length);
  }
  const ini = m.index + m[0].length; let n = 0, str = false, i = ini;
  for (; i < texto.length; i++) {
    const c = texto[i];
    if (str) { if (c === '\\') i++; else if (c === '"') { str = false; if (!n) { i++; break; } } continue; }
    if (c === '"') str = true;
    else if (c === '[' || c === '{') n++;
    else if (c === ']' || c === '}') { if (n === 0) break; if (--n === 0) { i++; break; } }
    else if (!n && (c === ',' || c === '\n' || c === '\r')) break;
  }
  return texto.slice(0, ini) + json + texto.slice(i);
}

// Desfazer duravel: id ainda nao aplicado entra em lancamentosCancelados (nunca mais aplica);
// id ja aplicado entra em lancamentosConciliar (o Comite precisa conferir; nada e revertido sozinho).
// Migracao da linhagem ANTES dos cancelamentos da rodada: o que ja estava cancelado quando a linhagem passou a existir vira _legado
// (correcao dessas raizes = conciliar). Vale tambem para linhagem antiga sem o campo _legado.
function migrarLinhagem(texto) {
  const P = JSON.parse(texto), L = P.lancamentosLinhagem;
  if (L && typeof L === 'object' && Array.isArray(L._legado)) return texto;
  const canc = (P.lancamentosCancelados || []).map(String);
  return gravarRaiz(texto, 'lancamentosLinhagem', { ...(L && typeof L === 'object' ? L : {}), _legado: canc });
}
function registrarCancelados(texto, ids) {
  texto = migrarLinhagem(texto);
  const P = JSON.parse(texto), ap = new Set((P.lancamentosAplicados || []).map(String));
  const canc = new Set((P.lancamentosCancelados || []).map(String)), conc = new Set((P.lancamentosConciliar || []).map(String));
  let novos = 0, conciliar = 0;
  for (const id of ids) {
    if (ap.has(id)) { if (!conc.has(id)) { conc.add(id); conciliar++; } }
    else if (!canc.has(id)) { canc.add(id); novos++; }
  }
  if (novos) texto = gravarRaiz(texto, 'lancamentosCancelados', [...canc]);
  if (conciliar) texto = gravarRaiz(texto, 'lancamentosConciliar', [...conc]);
  return { texto, novos, conciliar };
}

// Caixa: so grava se a base oficial ainda e a que o dono via (saldo + revisao), ou se ele corrigiu, partindo da mesma
// origem, o valor que o proprio aparelho acabou de gravar (ainda sem ver a resposta) e ninguem mexeu depois. Divergencia vira 'conflito' definitivo. Ordem entre aparelhos NUNCA pelo relogio.
// revAtual = caixaRev do carteira_dados.json (o valuation.ps1 incrementa a cada mudanca, seja quem for o escritor).
function decidirCaixas(texto, caixas, revAtual) {
  const P = JSON.parse(texto), dec = { ...(P.caixaDecididos || {}) };
  const unicos = new Map(); for (const c of caixas) if (caixaComOrigem(c) && !dec[c.cid]) unicos.set(c.cid, c);
  const res = { texto, aplicado: false, conflitos: 0 };
  if (!unicos.size) return res;
  const porAp = new Map(); // do mesmo aparelho so a informacao mais nova vale (o relogio e o dele mesmo)
  for (const c of unicos.values()) {
    const a = porAp.get(c.ap);
    if (!a) porAp.set(c.ap, c);
    else { const [velho, novo] = a.ts < c.ts ? [a, c] : [c, a]; dec[velho.cid] = 'substituido'; porAp.set(c.ap, novo); }
  }
  const f = faixaAtivo(texto, 'Caixa BTG'); if (!f) throw new Error('ativo "Caixa BTG" nao encontrado em premissas.json');
  const atual = lerCampo(texto.slice(f[0], f[1]), 'saldo'), ult = P.caixaApp, igual = (x, y) => Math.abs(x - y) < 0.005;
  let ok = [];
  for (const c of porAp.values()) {
    if (ult && ult.ap === c.ap && c.ts <= ult.ts) { dec[c.cid] = 'substituido'; continue; }
    if ((c.rev === revAtual && igual(c.base, atual)) || (ult && ult.ap === c.ap && c.rev === ult.revBase && igual(c.base, ult.base) && revAtual === ult.rev && igual(ult.valor, atual))) ok.push(c);
    else { dec[c.cid] = 'conflito'; res.conflitos++; }
  }
  if (ok.some(c => !igual(c.valor, ok[0].valor))) { for (const c of ok) { dec[c.cid] = 'conflito'; res.conflitos++; } ok = []; }
  if (ok.length) {
    const c = ok[0], valor = rnd(c.valor, 2);
    texto = aplicarCaixa(texto, { valor, em: c.em }).texto;
    texto = gravarRaiz(texto, 'caixaApp', { ap: c.ap, ts: c.ts, valor, rev: revAtual + (igual(valor, atual) ? 0 : 1), base: c.base, revBase: c.rev });
    for (const x of ok) dec[x.cid] = 'aplicado';
    res.aplicado = true;
  }
  texto = gravarRaiz(texto, 'caixaDecididos', Object.fromEntries(Object.entries(dec).slice(-100)));
  JSON.parse(texto); res.texto = texto;
  return res;
}
function lerRevCaixa(arqPremissas) {
  try { return JSON.parse(fs.readFileSync(path.join(path.dirname(arqPremissas), 'carteira_dados.json'), 'utf8').replace(/^\uFEFF/, '')).caixaRev || 0; }
  catch (e) { return 0; }
}
function aplicarCaixa(texto, cx) {
  const f = faixaAtivo(texto, 'Caixa BTG'); if (!f) throw new Error('ativo "Caixa BTG" nao encontrado em premissas.json');
  let tr = texto.slice(f[0], f[1]); const antes = lerCampo(tr, 'saldo');
  tr = setCampo(setCampo(tr, 'investido', cx.valor), 'saldo', cx.valor);
  texto = texto.slice(0, f[0]) + tr + texto.slice(f[1]); JSON.parse(texto);
  return { texto, antes };
}
function lerOps(texto) {
  const i = texto.search(/[{[]/);
  if (i < 0) throw new Error('nenhum bloco JSON encontrado no arquivo');
  let j; try { j = JSON.parse(texto.slice(i).trim()); } catch (e) { throw new Error('JSON invalido: ' + e.message); }
  const ops = Array.isArray(j) ? j : (j.ops || (j.caixa ? [] : undefined));
  if (!Array.isArray(ops)) throw new Error('bloco sem lista "ops"');
  const vistos = {};
  for (const o of ops) { const k = canonJSON({ ...o, taxas: Number(o && o.taxas) || 0 }); if (o && o.id in vistos && vistos[o.id] !== k) throw new Error('mesmo id com conteudos diferentes no bloco: ' + o.id); if (o) vistos[o.id] = k; }
  for (const o of ops) {
    if (!o.id || !o.ticker || !['compra', 'venda'].includes(o.tipo) || !/^\d{4}-\d{2}-\d{2}$/.test(o.data) || !(o.qtd > 0) || !(o.preco > 0)) throw new Error('lancamento invalido: ' + JSON.stringify(o));
    o.taxas = Number(o.taxas) || 0;
  }
  return ops.sort((a, b) => String(a.data).localeCompare(b.data) || String(a.criadoEm || '').localeCompare(String(b.criadoEm || '')));
}

// Localiza o objeto do ativo no texto: acha "ticker": "X" e devolve a faixa [ini, fim) ate o proximo "ticker" (ou fim do arquivo).
function faixaAtivo(texto, ticker) {
  const re = /"ticker"\s*:\s*"((?:[^"\\]|\\.)*)"/g; const achados = []; let m;
  while ((m = re.exec(texto))) achados.push({ t: JSON.parse('"' + m[1] + '"'), i: m.index });
  const k = achados.findIndex(a => a.t === ticker);
  if (k < 0) return null;
  return [achados[k].i, k + 1 < achados.length ? achados[k + 1].i : texto.length];
}
const reCampo = nome => new RegExp('("' + nome + '"\\s*:\\s*)(-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?|null)');
function lerCampo(trecho, nome) { const m = trecho.match(reCampo(nome)); return m ? (m[2] === 'null' ? null : Number(m[2])) : undefined; }
function setCampo(trecho, nome, v) { return trecho.replace(reCampo(nome), (_, p) => p + (v == null ? 'null' : String(v))); }

// ───── Cadastro automatico: so o que ja esta na politica (radar de ETFs, carteira/radar do premissas, Tesouro Direto oficial) ─────
// Faixa [ini, fim] dos colchetes da lista "nome" e de cada objeto dentro dela (respeita strings).
function lista(texto, nome) {
  const m = new RegExp('"' + nome + '"\\s*:\\s*\\[').exec(texto); if (!m) return null;
  const ini = m.index + m[0].length - 1, itens = []; let nivel = 0, str = false, a = -1;
  for (let i = ini; i < texto.length; i++) {
    const c = texto[i];
    if (str) { if (c === '\\') i++; else if (c === '"') str = false; continue; }
    if (c === '"') str = true;
    else if (c === '[' || c === '{') { if (++nivel === 2 && c === '{') a = i; }
    else if (c === ']' || c === '}') { if (nivel === 2 && c === '}') itens.push([a, i + 1]); if (--nivel === 0) return { ini, fim: i, itens }; }
  }
  return null;
}
function inserir(texto, nome, obj) {
  const L = lista(texto, nome); if (!L) throw new Error(`lista "${nome}" nao encontrada em premissas.json`);
  const nl = texto.includes('\r\n') ? '\r\n' : '\n';
  const novo = JSON.stringify(obj, null, 4).split('\n').join(nl + '        ');
  const corte = L.itens.length ? L.itens[L.itens.length - 1][1] : L.ini + 1;
  return texto.slice(0, corte) + (L.itens.length ? ',' : '') + nl + '        ' + novo + texto.slice(corte);
}
function remover(texto, nome, k) {
  const L = lista(texto, nome), it = L.itens;
  const [a, b] = it.length === 1 ? [L.ini + 1, L.fim] : k + 1 < it.length ? [it[k][0], it[k + 1][0]] : [it[k - 1][1], it[k][1]];
  return texto.slice(0, a) + texto.slice(b);
}
// Devolve o nome oficial do ativo e, se ele so existe no radar de ETFs ou no Tesouro cotado, cria a posicao zerada em "outros".
// Ticker fora dessas listas volta como veio (e e recusado adiante). `tesouro` = bloco tesouro do cotacoes.json.
function cadastrar(texto, ticker, tesouro = {}) {
  const P = JSON.parse(texto), chave = String(ticker).trim().toUpperCase();
  const igual = t => String(t).toUpperCase() === chave;
  const posicao = ['acoes', 'fiis', 'outros'].flatMap(k => P[k] || []).find(a => igual(a.ticker));
  if (posicao) return { texto, ticker: posicao.ticker, novo: false };
  const zerado = { qtd: 0, investido: 0, saldo: 0 };
  const k = (P.radarEtfs || []).findIndex(r => igual(r.ticker));
  if (k >= 0) {
    const { ticker: t, nome, preco, limiteAporte, travaQualidade, ...resto } = P.radarEtfs[k];
    const obj = { ticker: t, classe: 'etfs', moeda: 'USD', ...zerado, preco, ...resto, veredito: 'Posição cadastrada pelo lançamento do app (era radar).' };
    texto = inserir(remover(texto, 'radarEtfs', k), 'outros', obj); JSON.parse(texto);
    return { texto, ticker: t, novo: true };
  }
  const t = Object.keys(tesouro || {}).find(igual);
  if (t && /^Tesouro (IPCA\+|Prefixado|Selic|RendA\+|Educa\+)( com Juros Semestrais)? \d{4}$/.test(t)) {
    const q = tesouro[t];
    texto = inserir(texto, 'outros', {
      ticker: t, classe: 'tesouro', ...zerado, preco: q.pu, info: `Tesouro Direto · vencimento ${String(q.vencimento || '').split('-').reverse().join('/')} · taxa ${String(q.taxa).replace('.', ',')}% em ${String(q.data).split('-').reverse().join('/')}`,
      veredito: 'Posição cadastrada pelo lançamento do app; aguarda parecer do Comitê.', vetoAdvogado: null
    });
    JSON.parse(texto);
    return { texto, ticker: t, novo: true };
  }
  return { texto, ticker, novo: false };
}
function lerTesouro(arqPremissas) {
  try { return JSON.parse(fs.readFileSync(path.join(path.dirname(arqPremissas), 'cotacoes.json'), 'utf8').replace(/^\uFEFF/, '')).tesouro || {}; }
  catch (e) { return {}; }
}

// Correcoes (o.substitui = antecessora direta; o.cadeia = todas as antecessoras, a 1a e a RAIZ = lancamento original).
// Regra unica para o canal automatico e para a copia manual; o estado entre rodadas fica em premissas.json -> lancamentosLinhagem
// { "<raiz>": { "aceita": "<id da correcao aplicada>" | null, "disputa": ["<ids em conciliacao>"] } }:
//  - mesmo id repetido: conteudo igual = um so; conteudo diferente = os dois para conciliar;
//  - correcao sem cadeia (app antigo) = linhagem nao comprovavel -> conciliar;
//  - antecessora ja aplicada ou em conciliacao -> conciliar (nunca soma em cima da aplicada);
//  - raiz que ja tem correcao aceita ou disputa aberta -> conciliar (bloqueia nova irma; o Comite resolve e limpa a linhagem);
//  - duas correcoes vivas da mesma raiz na rodada (nenhuma antecessora da outra) -> as duas para conciliar;
//  - descendente de quem esta em conciliacao -> conciliar;
//  - senao, so entra quando TODAS as antecessoras estao canceladas; antes disso espera.
// JSON canonico (chaves ordenadas em todos os niveis): mesmo conteudo com chaves em outra ordem = igual
const canonJSON = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, c) => (o[c] = x[c], o), {}) : x);
function decidirSubstituicoes(texto, ops) {
  const P0 = JSON.parse(texto), S = k => new Set((P0[k] || []).map(String));
  const apl0 = S('lancamentosAplicados'), canc0 = S('lancamentosCancelados'), conc0 = S('lancamentosConciliar');
  const linh = JSON.parse(JSON.stringify(P0.lancamentosLinhagem || {}));
  if (!Array.isArray(linh._legado)) linh._legado = [...canc0];   // sem migracao previa: conservador (todo cancelado conta como legado)
  const legado = new Set(linh._legado.map(String));
  const assin = linh._assin && typeof linh._assin === 'object' ? linh._assin : (linh._assin = {});   // id aplicado -> conteudo: variante posterior divergente = conciliar
  const conc = new Set(), ver = {};
  const chave = o => { const c = { ...o }; delete c.tickerCanon; if (c.taxas === 0) delete c.taxas; return canonJSON(c); };
  const unicas = [];
  for (const o of ops) { const id = String(o.id); if (!(id in ver)) { ver[id] = chave(o); unicas.push(o); } else if (ver[id] !== chave(o)) conc.add(id); if (apl0.has(id) && assin[id] && assin[id] !== chave(o)) conc.add(id); }
  const cad = o => [...new Set((Array.isArray(o.cadeia) ? o.cadeia : []).map(String).concat(o.substitui ? [String(o.substitui)] : []))];
  const raiz = o => cad(o)[0];
  const vivas = unicas.filter(o => !canc0.has(String(o.id)) && !apl0.has(String(o.id)));   // aplicada ja foi decidida: nao reabre nem disputa
  const ancestrais = new Set(vivas.flatMap(o => cad(o)));
  const porRaiz = {}; for (const o of vivas) if (o.substitui && !ancestrais.has(String(o.id))) (porRaiz[raiz(o)] = porRaiz[raiz(o)] || []).push(String(o.id));
  for (const o of vivas) {
    const id = String(o.id); if (conc0.has(id)) { conc.add(id); continue; }
    if (!o.substitui) continue;
    const r = raiz(o), L = linh[r] || {};
    const cadOk = Array.isArray(o.cadeia) && o.cadeia.length > 0 && String(o.cadeia[o.cadeia.length - 1]) === String(o.substitui);   // cadeia vazia, ausente ou que nao termina na antecessora direta = linhagem nao comprovada
    if (!cadOk || legado.has(r) || cad(o).some(x => apl0.has(x) || conc0.has(x)) || (L.aceita && L.aceita !== id) || (L.disputa && L.disputa.length && !L.disputa.includes(id)) || (!ancestrais.has(id) && porRaiz[r].length > 1)) conc.add(id);
  }
  for (let mudou = true; mudou;) { mudou = false; for (const o of vivas) if (!conc.has(String(o.id)) && cad(o).some(x => conc.has(x))) { conc.add(String(o.id)); mudou = true; } }
  const resto = vivas.filter(o => !conc.has(String(o.id)) && !ancestrais.has(String(o.id)) && !apl0.has(String(o.id)) && (!o.substitui || cad(o).every(x => canc0.has(x))));
  // grava a linhagem: correcao aceita e disputas por raiz
  let mudouL = false;
  for (const o of resto) { assin[String(o.id)] = chave(o); mudouL = true; if (o.substitui) { const r = raiz(o); linh[r] = { aceita: String(o.id), disputa: (linh[r] && linh[r].disputa) || [] }; } }
  for (const o of vivas) if (o.substitui && conc.has(String(o.id))) { const r = raiz(o); linh[r] = linh[r] || { aceita: null, disputa: [] }; if (!linh[r].disputa.includes(String(o.id))) { linh[r].disputa.push(String(o.id)); mudouL = true; } }
  if (mudouL || !P0.lancamentosLinhagem || !Array.isArray((P0.lancamentosLinhagem || {})._legado)) texto = gravarRaiz(texto, 'lancamentosLinhagem', linh);
  const novosConc = [...conc].filter(x => !conc0.has(x));
  if (novosConc.length) texto = gravarRaiz(texto, 'lancamentosConciliar', [...conc0, ...novosConc]);
  const aguardando = vivas.filter(o => !conc.has(String(o.id)) && !resto.includes(o) && !apl0.has(String(o.id))).length;
  return { texto, ops: resto, conciliar: novosConc.length, aguardando };
}
const assinatura = o => [String(o.ticker || o.papel).toUpperCase(), o.tipo, o.data, rnd(+o.qtd, 8), rnd(+o.preco, 4)].join('|');
function aplicarNoTexto(texto, ops, { tesouro } = {}) {
  const P = JSON.parse(texto);
  const ja = new Set((P.lancamentosAplicados || []).map(String));
  const canc = new Set((P.lancamentosCancelados || []).map(String));      // desfeito nunca mais e aplicado
  let novos = ops.filter(o => !ja.has(String(o.id)) && !canc.has(String(o.id)));
  const resumo = [], ids = [], cadastrados = [];
  // Lancado a mao pelo Comite (ex.: envio do app fora do ar): a mesma operacao vinda depois do app so registra o id.
  const man = Array.isArray(P.lancamentosManuais) ? P.lancamentosManuais.map(m => ({ ...m })) : [];
  let absorvidos = 0;
  if (man.length) {
    novos = novos.filter(o => {
      const m = man.find(x => !x.idApp && assinatura(x) === assinatura(o)); if (!m) return true;
      m.idApp = String(o.id); ids.push(String(o.id)); absorvidos++; return false;
    });
    if (absorvidos) texto = gravarRaiz(texto, 'lancamentosManuais', man);
  }
  const porTicker = {};
  for (const o of novos) {
    const c = cadastrar(texto, o.ticker, tesouro); texto = c.texto; if (c.novo) cadastrados.push(c.ticker); o.tickerCanon = c.ticker;
    (porTicker[c.ticker] = porTicker[c.ticker] || []).push(o);
  }
  for (const t of Object.keys(porTicker)) {
    const f = faixaAtivo(texto, t);
    if (!f) throw new Error(`ticker ${t} nao encontrado em premissas.json (acoes/fiis/outros/radar): cadastre o ativo antes de aplicar`);
    let tr = texto.slice(f[0], f[1]);
    const qtd0 = lerCampo(tr, 'qtd');
    if (qtd0 === undefined) throw new Error(`ativo ${t} sem campo "qtd" em premissas.json`);
    const temInv = lerCampo(tr, 'investido') !== undefined;          // "outros": pm = investido/qtd, preco = saldo/qtd
    const inv0 = temInv ? lerCampo(tr, 'investido') : null, saldo0 = temInv ? lerCampo(tr, 'saldo') : null;
    let pm0 = temInv ? (qtd0 > 0 ? inv0 / qtd0 : null) : lerCampo(tr, 'pm');
    if (!temInv && pm0 === undefined) throw new Error(`ativo ${t} sem campo "pm" em premissas.json`);
    let b = { qtd: qtd0, pm: pm0 ?? null };
    const antes = { ...b };
    for (const o of porTicker[t]) { b = aplica(b, o); ids.push(String(o.id)); }
    tr = setCampo(tr, 'qtd', b.qtd);
    if (temInv) {
      tr = setCampo(tr, 'investido', b.qtd > 0 && b.pm != null ? rnd(b.qtd * b.pm, 6) : 0);
      if (saldo0 != null) { const pu = qtd0 > 0 ? saldo0 / qtd0 : porTicker[t][porTicker[t].length - 1].preco; tr = setCampo(tr, 'saldo', rnd(b.qtd * pu, 6)); }
    } else tr = setCampo(tr, 'pm', b.pm);
    texto = texto.slice(0, f[0]) + tr + texto.slice(f[1]);
    resumo.push({ ticker: t, qtdAntes: antes.qtd, qtdDepois: b.qtd, pmAntes: antes.pm == null ? null : rnd(antes.pm, 4), pmDepois: b.pm, ops: porTicker[t].length });
  }
  // historico de posicao (base dos proventos: quantidade na data-com). Chave "papel", nunca "ticker" (faixaAtivo busca o 1o "ticker")
  if (novos.length) {
    const mov = Array.isArray(P.movimentos) ? P.movimentos.slice() : [];
    for (const o of novos) if (o.tipo === 'compra' || o.tipo === 'venda')
      mov.push({ data: o.data, papel: String(o.tickerCanon || (/^tesouro /i.test(String(o.ticker)) ? o.ticker : String(o.ticker).toUpperCase())), qtd: rnd((o.tipo === 'venda' ? -1 : 1) * +o.qtd, 8), tipo: o.tipo, ...(+o.preco > 0 ? { preco: rnd(+o.preco, 8), taxas: rnd(+o.taxas || 0, 2) } : {}), ...(o.moeda === 'USD' ? { moeda: 'USD' } : {}), fonte: 'app (canal de lancamentos)', ref: String(o.id) });
    texto = gravarRaiz(texto, 'movimentos', mov);
  }
  if (ids.length) {
    const todos = [...ja, ...ids];
    const lista = '[' + todos.map(x => JSON.stringify(x)).join(', ') + ']';
    if (/"lancamentosAplicados"\s*:\s*\[[^\]]*\]/.test(texto)) texto = texto.replace(/("lancamentosAplicados"\s*:\s*)\[[^\]]*\]/, (_, p) => p + lista);
    else { // insere como primeiro campo do objeto raiz, na mesma convencao de quebra de linha/indentacao
      const m = texto.match(/^(\s*\{)(\r?\n)([ \t]*)/);
      if (!m) throw new Error('formato inesperado de premissas.json');
      texto = m[1] + m[2] + m[3] + '"lancamentosAplicados":  ' + lista + ',' + m[2] + m[3] + texto.slice(m[0].length);
    }
  }
  JSON.parse(texto);                                                  // sanidade: precisa continuar JSON valido
  return { texto, resumo, cadastrados, aplicados: ids.length - absorvidos, absorvidos, ignorados: ops.length - novos.length - absorvidos };
}

function main(argv) {
  const arq = argv[2]; const alvo = path.resolve(argv[3] || path.join(__dirname, 'premissas.json'));
  if (!arq) { console.error('Uso: node aplicar_lancamentos.js <arquivo-com-bloco-colado> [premissas.json]'); return 2; }
  let ops, orig;
  try {
    const bloco = fs.readFileSync(arq, 'utf8').replace(/^﻿/, '');
    ops = lerOps(bloco); const cx = lerCaixa(bloco);
    orig = fs.readFileSync(alvo, 'utf8').replace(/^﻿/, '');
    const j = JSON.parse(bloco.slice(bloco.search(/[{[]/)).trim());
    const can = registrarCancelados(orig, Array.isArray(j.cancelados) ? j.cancelados.map(String) : []);
    if (can.conciliar) console.log(`ATENCAO: ${can.conciliar} cancelamento(s) de lancamento ja aplicado: conciliar.`);
    const ds = decidirSubstituicoes(can.texto, ops);
    if (ds.conciliar) console.log(`ATENCAO: ${ds.conciliar} correcao(oes) de lancamento ja aplicado (ou bifurcada): foi para lancamentosConciliar.`);
    if (ds.aguardando) console.log(`${ds.aguardando} correcao(oes) aguardando o cancelamento das antecessoras.`);
    const r = aplicarNoTexto(ds.texto, ds.ops, { tesouro: lerTesouro(alvo) });
    for (const t of r.cadastrados) console.log('Cadastrado: ' + t);
    if (cx) {
      if (!caixaComOrigem(cx)) throw new Error('caixa sem a revisao de origem: atualize o app e copie de novo');
      const k = decidirCaixas(r.texto, [cx], lerRevCaixa(alvo)); r.texto = k.texto;
      console.log(k.conflitos ? 'ATENCAO: caixa NAO aplicado (a base oficial mudou depois que o dono digitou).' : k.aplicado ? 'Caixa BTG atualizado.' : 'Caixa ja decidido antes.');
    }
    if (r.texto === orig) { console.log(`Nada a aplicar (${r.ignorados} lancamento(s) ja constavam em lancamentosAplicados).`); return 0; }
    const tmp = alvo + '.tmp'; fs.writeFileSync(tmp, r.texto, 'utf8'); fs.renameSync(tmp, alvo);   // utf8 sem BOM
    for (const x of r.resumo) console.log(`${x.ticker}: qtd ${x.qtdAntes} -> ${x.qtdDepois} | PM ${x.pmAntes ?? '-'} -> ${x.pmDepois ?? '-'} (${x.ops} lancamento(s))`);
    console.log(`Aplicados: ${r.aplicados} | ja constavam: ${r.ignorados}. Proximo passo: valuation.ps1, validar_dados.ps1, commit.`);
    return 0;
  } catch (e) { console.error('ERRO (nada foi gravado): ' + e.message); return 1; }
}
if (require.main === module) process.exit(main(process.argv));
module.exports = { migrarLinhagem, canonJSON, decidirSubstituicoes, assinatura, aplica, lerOps, lerCaixa, aplicarCaixa, aplicarNoTexto, cadastrar, lerTesouro, lerRevCaixa, registrarCancelados, decidirCaixas, gravarRaiz, caixaComOrigem, rnd };
