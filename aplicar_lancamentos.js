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
function lerCaixa(texto) {
  const i = texto.search(/[{[]/); if (i < 0) return null;
  let j; try { j = JSON.parse(texto.slice(i).trim()); } catch (e) { return null; }
  const c = j && !Array.isArray(j) ? j.caixa : null; if (!c) return null;
  if (!(Number(c.valor) >= 0) || !/^\d{4}-\d{2}-\d{2}$/.test(String(c.em))) throw new Error('caixa invalido: ' + JSON.stringify(c));
  return { valor: rnd(Number(c.valor), 2), em: c.em };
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

function aplicarNoTexto(texto, ops) {
  const P = JSON.parse(texto);
  const ja = new Set((P.lancamentosAplicados || []).map(String));
  const novos = ops.filter(o => !ja.has(String(o.id)));
  const resumo = [], ids = [];
  const porTicker = {};
  for (const o of novos) (porTicker[o.ticker] = porTicker[o.ticker] || []).push(o);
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
  return { texto, resumo, aplicados: ids.length, ignorados: ops.length - novos.length };
}

function main(argv) {
  const arq = argv[2]; const alvo = path.resolve(argv[3] || path.join(__dirname, 'premissas.json'));
  if (!arq) { console.error('Uso: node aplicar_lancamentos.js <arquivo-com-bloco-colado> [premissas.json]'); return 2; }
  let ops, orig;
  try {
    const bloco = fs.readFileSync(arq, 'utf8').replace(/^﻿/, '');
    ops = lerOps(bloco); const cx = lerCaixa(bloco);
    orig = fs.readFileSync(alvo, 'utf8').replace(/^﻿/, '');
    const r = aplicarNoTexto(orig, ops);
    if (cx) { const k = aplicarCaixa(r.texto, cx); r.texto = k.texto; console.log(`Caixa BTG: ${k.antes} -> ${cx.valor} (informado em ${cx.em})`); }
    if (!r.aplicados && !cx) { console.log(`Nada a aplicar (${r.ignorados} lancamento(s) ja constavam em lancamentosAplicados).`); return 0; }
    const tmp = alvo + '.tmp'; fs.writeFileSync(tmp, r.texto, 'utf8'); fs.renameSync(tmp, alvo);   // utf8 sem BOM
    for (const x of r.resumo) console.log(`${x.ticker}: qtd ${x.qtdAntes} -> ${x.qtdDepois} | PM ${x.pmAntes ?? '-'} -> ${x.pmDepois ?? '-'} (${x.ops} lancamento(s))`);
    console.log(`Aplicados: ${r.aplicados} | ja constavam: ${r.ignorados}. Proximo passo: valuation.ps1, validar_dados.ps1, commit.`);
    return 0;
  } catch (e) { console.error('ERRO (nada foi gravado): ' + e.message); return 1; }
}
if (require.main === module) process.exit(main(process.argv));
module.exports = { aplica, lerOps, lerCaixa, aplicarCaixa, aplicarNoTexto, rnd };
