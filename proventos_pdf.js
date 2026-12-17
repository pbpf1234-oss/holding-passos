'use strict';
// Leitura do Aviso aos Acionistas em PDF (CVM RAD). Node sem dependencias, CommonJS.
//   textoPdf(buffer) -> string   extrai o texto de um PDF comum; se nao conseguir, devolve '' (nunca lanca).
//   lerAviso(texto)  -> { pagamento: { tipo: 'ate'|'confirmado'|'indefinido'|null, data, porParcela: [{tipo, data}], termo? },
//                        valorEstimado, aliquotaJcp: 0.175|0.15|null, mencionaLei15270,
//                        assunto: 'novo_provento'|'data_pagamento'|'ajuste_valor'|'pagamento_parcela'|'outro',
//                        documento: 'aviso'|'relatorio_proventos' }
//     - 'ate'        = prazo maximo ("ate 31 de marco de 2027", "ate 30.06.2027").
//     - 'indefinido' = "em data a ser definida"/"oportunamente"; data = limite ("ate ...") se o aviso der, senao null.
//     - 'confirmado' = dia certo sem "ate" ("realizara, no dia 27 de novembro de 2026, o pagamento").
//       Caso WEG: "O pagamento de JCP esta previsto para ocorrer em 10 de marco de 2027" -> 'confirmado' com
//       termo: 'previsto'. Motivo: a empresa informa um DIA certo (nao um prazo maximo) e o Relatorio Proventos
//       da CVM do mesmo evento registra "A Vista 10/03/2027"; mas a palavra e da empresa, entao o campo termo
//       permite ao aviso dizer "previsto para 10/03/2027" em vez de afirmar certeza. termo: 'a_partir_de' idem.
//     - Mais de uma parcela: pagamento.data = null e porParcela em ordem de data (usar porParcela[parcela - 1]).
//     - Relatorio Proventos (formulario CVM) nao distingue "ate": devolve pagamento.tipo = null.
// Regras conferidas a olho nos avisos reais de WEG, CEMIG, Fleury e Porto (testes/proventos_pdf.test.js).
const zlib = require('zlib');

// ====================================================================================================
// 1) EXTRATOR DE TEXTO
// ====================================================================================================
const BRANCO = /[\x00\t\n\f\r ]/;
const DELIM = /[\x00\t\n\f\r ()<>\[\]{}\/%]/;

// Mini-parser de objetos PDF. Nome -> '/Nome'; string -> {s}; referencia -> {ref}; dicionario -> objeto; vetor -> array.
function pulaBranco(s, i) {
  for (;;) {
    while (i < s.length && BRANCO.test(s[i])) i++;
    if (s[i] === '%') { while (i < s.length && s[i] !== '\n' && s[i] !== '\r') i++; continue; }
    return i;
  }
}
function leStringLiteral(s, i) { // s[i] === '('
  let out = '', nivel = 1; i++;
  while (i < s.length) {
    const c = s[i];
    if (c === '\\') {
      const d = s[i + 1];
      if (d === 'n') out += '\n'; else if (d === 'r') out += '\r'; else if (d === 't') out += '\t'; else if (d === 'b') out += '\b'; else if (d === 'f') out += '\f';
      else if (d >= '0' && d <= '7') { let o = d, k = i + 2; while (k < i + 4 && s[k] >= '0' && s[k] <= '7') o += s[k++]; out += String.fromCharCode(parseInt(o, 8) & 255); i = k; continue; }
      else if (d === '\r') { if (s[i + 2] === '\n') i++; } else if (d === '\n') { /* continuacao de linha */ }
      else out += d;
      i += 2; continue;
    }
    if (c === '(') nivel++;
    if (c === ')') { nivel--; if (nivel === 0) return [{ s: out }, i + 1]; }
    out += c; i++;
  }
  return [{ s: out }, i];
}
function leHex(s, i) { // s[i] === '<'
  const f = s.indexOf('>', i); let h = s.slice(i + 1, f < 0 ? s.length : f).replace(/[^0-9a-fA-F]/g, '');
  if (h.length % 2) h += '0';
  let out = ''; for (let k = 0; k < h.length; k += 2) out += String.fromCharCode(parseInt(h.substr(k, 2), 16));
  return [{ s: out }, f < 0 ? s.length : f + 1];
}
function leValor(s, i, prof = 0) {
  i = pulaBranco(s, i);
  if (i >= s.length || prof > 40) return [null, s.length];
  const c = s[i];
  if (c === '<' && s[i + 1] === '<') {
    const d = {}; i += 2;
    for (;;) {
      i = pulaBranco(s, i);
      if (i >= s.length) break;
      if (s[i] === '>' && s[i + 1] === '>') { i += 2; break; }
      if (s[i] !== '/') { i++; continue; }
      let k; [k, i] = leValor(s, i, prof + 1);
      let v; [v, i] = leValor(s, i, prof + 1);
      d[String(k).slice(1)] = v;
    }
    return [d, i];
  }
  if (c === '<') return leHex(s, i);
  if (c === '(') return leStringLiteral(s, i);
  if (c === '[') {
    const a = []; i++;
    for (;;) {
      i = pulaBranco(s, i);
      if (i >= s.length) break;
      if (s[i] === ']') { i++; break; }
      const antes = i; let v; [v, i] = leValor(s, i, prof + 1);
      if (i === antes) i++; else a.push(v);
    }
    return [a, i];
  }
  if (c === '/') { let j = i + 1; while (j < s.length && !DELIM.test(s[j])) j++; return [s.slice(i, j).replace(/#([0-9a-fA-F]{2})/g, (m, h) => String.fromCharCode(parseInt(h, 16))), j]; }
  const ref = /^(\d+)[\x00\t\n\f\r ]+(\d+)[\x00\t\n\f\r ]+R(?![A-Za-z])/.exec(s.substr(i, 40));
  if (ref) return [{ ref: Number(ref[1]) }, i + ref[0].length];
  let j = i; while (j < s.length && !DELIM.test(s[j])) j++;
  if (j === i) return [null, i + 1];
  const tok = s.slice(i, j);
  if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(tok)) return [Number(tok), j];
  if (tok === 'true') return [true, j]; if (tok === 'false') return [false, j]; if (tok === 'null') return [null, j];
  return [{ op: tok }, j];
}

function descomprime(obj) {
  if (!obj || !obj.bruto) return null;
  if (obj.dec !== undefined) return obj.dec;
  let dados = obj.bruto;
  const d = obj.v || {};
  const filtros = [].concat(d.Filter || []);
  try {
    for (const f of filtros) {
      if (f === '/FlateDecode' || f === '/Fl') {
        try { dados = zlib.inflateSync(dados); } catch (e) { dados = zlib.inflateSync(dados, { finishFlush: zlib.constants.Z_SYNC_FLUSH }); }
      } else if (f === '/ASCIIHexDecode' || f === '/AHx') { dados = Buffer.from(leHex('<' + dados.toString('latin1'), 0)[0].s, 'latin1'); }
      else { dados = null; break; } // imagem (DCT/JPX/CCITT) ou filtro nao suportado: nao e texto
    }
  } catch (e) { dados = null; }
  obj.dec = dados;
  return dados;
}

function carregaObjetos(buf) {
  const s = buf.toString('latin1'), objs = new Map();
  const re = /(\d+)[\x00\t\n\f\r ]+(\d+)[\x00\t\n\f\r ]+obj(?![A-Za-z])/g;
  let m;
  while ((m = re.exec(s))) {
    let v, i; [v, i] = leValor(s, m.index + m[0].length);
    const o = { v };
    const j = pulaBranco(s, i);
    if (s.startsWith('stream', j) && v && typeof v === 'object') {
      let ini = j + 6; if (s[ini] === '\r') ini++; if (s[ini] === '\n') ini++;
      let fim = -1;
      if (typeof v.Length === 'number' && /^[\r\n]*endstream/.test(s.substr(ini + v.Length, 14))) fim = ini + v.Length;
      if (fim < 0) { fim = s.indexOf('endstream', ini); if (fim < 0) fim = s.length; }
      o.bruto = buf.subarray(ini, fim);
      re.lastIndex = fim;
    } else re.lastIndex = Math.max(i, m.index + m[0].length);
    objs.set(Number(m[1]), o);
  }
  // objetos guardados dentro de streams de objetos (PDF 1.5+)
  for (const o of [...objs.values()]) {
    if (!o.v || o.v.Type !== '/ObjStm') continue;
    const d = descomprime(o); if (!d) continue;
    const t = d.toString('latin1'), n = Number(o.v.N) || 0, primeiro = Number(o.v.First) || 0;
    const cab = t.slice(0, primeiro).trim().split(/\s+/).map(Number);
    for (let k = 0; k < n; k++) {
      const num = cab[2 * k], off = cab[2 * k + 1];
      if (!Number.isFinite(num) || !Number.isFinite(off)) continue;
      const [v] = leValor(t, primeiro + off);
      if (!objs.has(num) || !objs.get(num).bruto) objs.set(num, { v });
    }
  }
  return objs;
}

// ---- fontes -----------------------------------------------------------------------------------------
const CP1252 = { 0x80: 0x20AC, 0x82: 0x201A, 0x83: 0x0192, 0x84: 0x201E, 0x85: 0x2026, 0x86: 0x2020, 0x87: 0x2021, 0x88: 0x02C6, 0x89: 0x2030, 0x8A: 0x0160, 0x8B: 0x2039, 0x8C: 0x0152, 0x8E: 0x017D,
  0x91: 0x2018, 0x92: 0x2019, 0x93: 0x201C, 0x94: 0x201D, 0x95: 0x2022, 0x96: 0x2013, 0x97: 0x2014, 0x98: 0x02DC, 0x99: 0x2122, 0x9A: 0x0161, 0x9B: 0x203A, 0x9C: 0x0153, 0x9E: 0x017E, 0x9F: 0x0178 };
const winAnsi = c => String.fromCharCode(CP1252[c] || c);
const GLIFOS = { space: ' ', nbspace: ' ', period: '.', comma: ',', hyphen: '-', minus: '-', colon: ':', semicolon: ';', slash: '/', backslash: '\\', parenleft: '(', parenright: ')', bracketleft: '[', bracketright: ']',
  percent: '%', dollar: '$', quotedbl: '"', quotesingle: "'", quoteleft: '\u2018', quoteright: '\u2019', quotedblleft: '\u201C', quotedblright: '\u201D', endash: '\u2013', emdash: '\u2014', bullet: '\u2022',
  ordmasculine: '\u00BA', ordfeminine: '\u00AA', degree: '\u00B0', section: '\u00A7', ampersand: '&', at: '@', plus: '+', equal: '=', asterisk: '*', underscore: '_', exclam: '!', question: '?', numbersign: '#',
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', less: '<', greater: '>', bar: '|', fi: 'fi', fl: 'fl', ellipsis: '\u2026' };
const COMBINA = { acute: '\u0301', grave: '\u0300', circumflex: '\u0302', tilde: '\u0303', dieresis: '\u0308', cedilla: '\u0327' };
function glifo(nome) {
  if (nome.length === 1) return nome;
  if (GLIFOS[nome] !== undefined) return GLIFOS[nome];
  const m = /^([A-Za-z])(acute|grave|circumflex|tilde|dieresis|cedilla)$/.exec(nome);
  if (m) return (m[1] + COMBINA[m[2]]).normalize('NFC');
  const u = /^uni([0-9A-Fa-f]{4})$/.exec(nome);
  return u ? String.fromCharCode(parseInt(u[1], 16)) : null;
}
const hexUtf16 = h => { let o = ''; for (let k = 0; k + 3 < h.length; k += 4) o += String.fromCharCode(parseInt(h.substr(k, 4), 16)); return o; };
function leCMap(t) {
  const mapa = new Map(); let bytes = 0;
  const cs = /begincodespacerange\s*<([0-9a-fA-F]+)>/.exec(t); if (cs) bytes = cs[1].length / 2;
  let b;
  const reChar = /beginbfchar([\s\S]*?)endbfchar/g;
  while ((b = reChar.exec(t))) {
    const rp = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]*)>/g; let p;
    while ((p = rp.exec(b[1]))) { mapa.set(parseInt(p[1], 16), hexUtf16(p[2])); if (!bytes) bytes = p[1].length / 2; }
  }
  const reFaixa = /beginbfrange([\s\S]*?)endbfrange/g;
  while ((b = reFaixa.exec(t))) {
    const rp = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*(?:<([0-9a-fA-F]*)>|\[([^\]]*)\])/g; let p;
    while ((p = rp.exec(b[1]))) {
      const a = parseInt(p[1], 16), z = Math.min(parseInt(p[2], 16), a + 65535);
      if (!bytes) bytes = p[1].length / 2;
      if (p[3] !== undefined) {
        const base = hexUtf16(p[3]); if (!base) continue;
        const pre = base.slice(0, -1), ult = base.charCodeAt(base.length - 1);
        for (let c = a; c <= z; c++) mapa.set(c, pre + String.fromCharCode(ult + (c - a)));
      } else {
        const itens = p[4].match(/<[0-9a-fA-F]*>/g) || [];
        for (let c = a; c <= z && c - a < itens.length; c++) mapa.set(c, hexUtf16(itens[c - a].slice(1, -1)));
      }
    }
  }
  return { mapa, bytes: bytes || 1 };
}

function extrai(buf) {
  if (!Buffer.isBuffer(buf)) buf = Buffer.from(buf || []);
  if (buf.length < 8 || buf.subarray(0, 1024).indexOf('%PDF-') < 0) return '';
  const objs = carregaObjetos(buf);
  const R = v => { let n = 0; while (v && typeof v === 'object' && v.ref !== undefined && n++ < 20) { const o = objs.get(v.ref); v = o ? o.v : null; } return v; };
  const O = v => (v && typeof v === 'object' && v.ref !== undefined ? objs.get(v.ref) : null);

  const cacheFonte = new Map();
  function decodificador(refFonte) {
    const chave = refFonte && refFonte.ref !== undefined ? refFonte.ref : refFonte;
    if (cacheFonte.has(chave)) return cacheFonte.get(chave);
    const f = R(refFonte) || {};
    let cm = null;
    const tu = O(f.ToUnicode); const dtu = tu && descomprime(tu);
    if (dtu) cm = leCMap(dtu.toString('latin1'));
    const enc = R(f.Encoding);
    const doisBytes = f.Subtype === '/Type0' || enc === '/Identity-H' || enc === '/Identity-V';
    const tabela = new Array(256);
    for (let c = 0; c < 256; c++) tabela[c] = winAnsi(c);
    if (enc && typeof enc === 'object' && Array.isArray(enc.Differences)) {
      let c = 0;
      for (const it of enc.Differences) { if (typeof it === 'number') c = it; else if (typeof it === 'string') { const g = glifo(it.slice(1)); if (g !== null && c < 256) tabela[c] = g; c++; } }
    }
    const passo = cm ? (doisBytes ? 2 : cm.bytes) : (doisBytes ? 2 : 1);
    const dec = bruto => {
      let out = '';
      if (passo === 2) {
        for (let k = 0; k + 1 < bruto.length; k += 2) {
          const c = (bruto.charCodeAt(k) << 8) | bruto.charCodeAt(k + 1);
          const u = cm ? cm.mapa.get(c) : undefined;
          out += u !== undefined ? u : (cm ? '' : String.fromCharCode(c));
        }
      } else {
        for (let k = 0; k < bruto.length; k++) { const c = bruto.charCodeAt(k); const u = cm ? cm.mapa.get(c) : undefined; out += u !== undefined ? u : tabela[c]; }
      }
      return out;
    };
    // larguras dos glifos (milesimos do tamanho da fonte), para saber se ha um vao de espaco entre dois trechos
    let larguras = null, padrao = 500;
    try {
      if (passo === 2) {
        const df = R((R(f.DescendantFonts) || [])[0]) || {}, W = R(df.W);
        if (typeof df.DW === 'number') padrao = df.DW; else padrao = 1000;
        larguras = new Map();
        if (Array.isArray(W)) {
          for (let k = 0; k < W.length;) {
            const a = W[k], b = R(W[k + 1]);
            if (Array.isArray(b)) { b.forEach((w, q) => larguras.set(a + q, Number(w) || 0)); k += 2; }
            else { const w = Number(W[k + 2]) || 0; for (let c = a; c <= b && c - a < 70000; c++) larguras.set(c, w); k += 3; }
          }
        }
      } else {
        const W = R(f.Widths), pri = Number(f.FirstChar) || 0;
        if (Array.isArray(W)) { larguras = new Map(); W.forEach((w, q) => larguras.set(pri + q, Number(R(w)) || 0)); }
      }
    } catch (e) { larguras = null; }
    dec.larg = bruto => {
      let w = 0;
      if (passo === 2) for (let k = 0; k + 1 < bruto.length; k += 2) { const l = larguras && larguras.get((bruto.charCodeAt(k) << 8) | bruto.charCodeAt(k + 1)); w += l !== undefined && l !== null ? l : padrao; }
      else for (let k = 0; k < bruto.length; k++) { const l = larguras && larguras.get(bruto.charCodeAt(k)); w += l !== undefined && l !== null ? l : padrao; }
      return w;
    };
    cacheFonte.set(chave, dec);
    return dec;
  }

  const partes = [];
  const emite = t => { if (t) partes.push(t); };
  const fimTexto = () => (partes.length ? partes[partes.length - 1].slice(-1) : '\n');
  const quebra = () => { if (fimTexto() !== '\n') partes.push('\n'); };
  const espaco = () => { const c = fimTexto(); if (c !== ' ' && c !== '\n') partes.push(' '); };

  function interpreta(conteudo, recursos, prof) {
    const s = conteudo, fontes = R(recursos && recursos.Font) || {}, xobjs = R(recursos && recursos.XObject) || {};
    let pilha = [], i = 0, dec = b => b.replace(/[^\x20-\xff]/g, ''), tam = 12, TL = 0;
    let lm = [1, 0, 0, 1, 0, 0], reposicionou = true, ultX = null, ultY = null, ultFim = null;
    const move = (tx, ty) => { lm = [lm[0], lm[1], lm[2], lm[3], tx * lm[0] + ty * lm[2] + lm[4], tx * lm[1] + ty * lm[3] + lm[5]]; reposicionou = true; };
    const larg = b => (dec.larg ? dec.larg(b) : b.length * 500);
    const mostra = (txt, w) => { // w = largura em milesimos do tamanho da fonte
      if (!txt) return;
      const escala = Math.sqrt(Math.abs(lm[0] * lm[3] - lm[1] * lm[2])) || 1, t = Math.abs(tam * escala) || 12;
      if (reposicionou) {
        const x = lm[4], y = lm[5];
        if (ultY !== null) {
          if (Math.abs(y - ultY) > t * 0.45) quebra();
          else if (x < ultX - t * 0.5) quebra();                 // voltou para a esquerda na mesma altura: outra coluna/linha
          else if (ultFim !== null && x - ultFim > t * 0.2) espaco(); // vao de pelo menos um espaco estreito
        }
        ultX = x; ultY = y; ultFim = x; reposicionou = false;
      }
      emite(txt);
      ultFim += (w / 1000) * Math.abs(tam * (lm[0] || 1)); // avanca pela largura real dos glifos
    };
    while (i < s.length) {
      i = pulaBranco(s, i);
      if (i >= s.length) break;
      const c = s[i];
      if (c === '(' || c === '<' || c === '[' || c === '/' || /[0-9+\-.]/.test(c)) { let v; const antes = i; [v, i] = leValor(s, i); if (i === antes) i++; if (!(v && v.op)) { pilha.push(v); continue; } pilha = []; continue; }
      let j = i; while (j < s.length && !DELIM.test(s[j])) j++;
      if (j === i) { i++; continue; }
      const op = s.slice(i, j); i = j;
      const a = pilha; pilha = [];
      switch (op) {
        case 'BT': lm = [1, 0, 0, 1, 0, 0]; reposicionou = true; break;
        case 'Tf': { const nome = typeof a[0] === 'string' ? a[0].slice(1) : null; if (nome && fontes[nome] !== undefined) dec = decodificador(fontes[nome]); if (typeof a[1] === 'number') tam = a[1]; break; }
        case 'TL': if (typeof a[0] === 'number') TL = a[0]; break;
        case 'Td': move(Number(a[0]) || 0, Number(a[1]) || 0); break;
        case 'TD': TL = -(Number(a[1]) || 0); move(Number(a[0]) || 0, Number(a[1]) || 0); break;
        case 'Tm': if (a.length >= 6) { lm = a.slice(0, 6).map(Number); reposicionou = true; } break;
        case 'T*': move(0, -TL); break;
        case 'Tj': if (a[0] && a[0].s !== undefined) mostra(dec(a[0].s), larg(a[0].s)); break;
        case "'": move(0, -TL); if (a[0] && a[0].s !== undefined) mostra(dec(a[0].s), larg(a[0].s)); break;
        case '"': move(0, -TL); if (a[2] && a[2].s !== undefined) mostra(dec(a[2].s), larg(a[2].s)); break;
        case 'TJ': if (Array.isArray(a[0])) { let t = '', w = 0; for (const it of a[0]) { if (it && it.s !== undefined) { t += dec(it.s); w += larg(it.s); } else if (typeof it === 'number') { w -= it; if (it < -200 && t.slice(-1) !== ' ') t += ' '; } } mostra(t.replace(/ {2,}/g, ' '), w); } break;
        case 'Do': {
          const nome = typeof a[0] === 'string' ? a[0].slice(1) : null, xo = nome ? O(xobjs[nome]) : null;
          if (xo && xo.v && xo.v.Subtype === '/Form' && prof < 6) { const d = descomprime(xo); if (d) { quebra(); interpreta(d.toString('latin1'), R(xo.v.Resources) || recursos, prof + 1); quebra(); reposicionou = true; ultY = null; } }
          break;
        }
        case 'BI': { const f = s.slice(i).search(/[\x00\t\n\f\r ]EI(?=[\x00\t\n\f\r ]|$)/); i = f < 0 ? s.length : i + f + 3; break; }
        default: break;
      }
    }
  }

  // arvore de paginas (com heranca de /Resources); se faltar, todas as /Page na ordem do arquivo
  const paginas = [], vistos = new Set();
  const anda = (ref, herdado, prof) => {
    const n = R(ref); if (!n || typeof n !== 'object' || prof > 60) return;
    const id = ref && ref.ref; if (id !== undefined) { if (vistos.has(id)) return; vistos.add(id); }
    const rec = n.Resources !== undefined ? n.Resources : herdado;
    if (n.Type === '/Pages' || Array.isArray(R(n.Kids))) { for (const k of R(n.Kids) || []) anda(k, rec, prof + 1); }
    else if (n.Contents !== undefined) paginas.push({ n, rec });
  };
  for (const o of objs.values()) if (o.v && o.v.Type === '/Catalog' && o.v.Pages) { anda(o.v.Pages, undefined, 0); if (paginas.length) break; }
  if (!paginas.length) for (const o of objs.values()) if (o.v && o.v.Type === '/Page' && o.v.Contents !== undefined) paginas.push({ n: o.v, rec: o.v.Resources });

  for (const p of paginas) {
    const cont = R(p.n.Contents) && Array.isArray(R(p.n.Contents)) ? R(p.n.Contents) : [p.n.Contents];
    let txt = '';
    for (const c of cont) { const o = O(c); const d = o && descomprime(o); if (d) txt += d.toString('latin1') + '\n'; }
    try { interpreta(txt, R(p.rec) || {}, 0); } catch (e) { /* pagina ilegivel: segue para a proxima */ }
    quebra();
  }
  return partes.join('').replace(/\u00A0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

function textoPdf(buffer) {
  try { return extrai(buffer) || ''; } catch (e) { return ''; }
}

// ====================================================================================================
// 2) LEITURA DO AVISO
// ====================================================================================================
// Alguns PDFs (ex.: Porto 18/09/2026) saem com os acentos trocados ("ser\u00C6 realizado at\u00D8", "a\u00E7\u00AAo", "milh\u0131es").
const LIXO = { '\u00AA': 'a', '\u00C6': 'a', '\u00D8': 'e', '\u0152': 'e', '\u0131': 'o', '\u0153': 'u', '\u0141': 'c', '\u0142': 'c' };
function normaliza(texto) {
  return String(texto || '')
    .replace(/[\u00AA\u00C6\u00D8\u0152\u0131\u0153\u0141\u0142]/g, c => LIXO[c])
    .normalize('NFD').replace(/[\u0300-\u036F]/g, '')
    .toLowerCase()
    .replace(/[\u2010-\u2015]/g, '-').replace(/[\u2018\u2019\u201C\u201D"']/g, '')
    .replace(/[\u2022\uF0B7\u00B7\uF0A7]/g, ' \u2022 ')
    .replace(/\s+/g, ' ').trim();
}
const MESES = { janeiro: 1, fevereiro: 2, marco: 3, abril: 4, maio: 5, junho: 6, julho: 7, agosto: 8, setembro: 9, outubro: 10, novembro: 11, dezembro: 12 };
// "30 de abril de 2027", "1o de marco de 2027", "30.06.2027", "30/06/2027" (marco tolera o c trocado: "mar.o")
const RE_DATA = /\b(\d{1,2})(?:o|\u00BA)?\s+de\s+(janeiro|fevereiro|mar.o|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+de\s+(\d{4})\b|\b(\d{1,2})[./](\d{1,2})[./](\d{4})\b/g;
function isoData(m) {
  let d, mes, a;
  if (m[1] !== undefined) { d = +m[1]; mes = /^mar.o$/.test(m[2]) ? 3 : MESES[m[2]]; a = +m[3]; } else { d = +m[4]; mes = +m[5]; a = +m[6]; }
  if (!(d >= 1 && d <= 31 && mes >= 1 && mes <= 12 && a >= 2000 && a <= 2100)) return null;
  return `${a}-${String(mes).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
const RE_PAGA = /\bpagamento\b|\bpag[oa]s?\b|\bpagar\b|\bpagara\b|\bpagarao\b/;
// o que vem imediatamente antes de uma data e mostra que ela NAO e a data de pagamento
const RE_NAO_PAGAMENTO = /declarad|ratificad|assembleia|comprovar|comprobat|enviad|document|titular|registros|inscritos|posicao acionaria|fechamento|pregao|negociad|divulgad|aprovad|deliberad|reuniao|realizada|encerra|com-direitos|com direitos|ex-direitos|ex direitos|ex-juros|ex-dividendo|data-base|data base|data com|data ex|farao jus|terao direito|detentores/;
const RE_INDEFINIDO = /a ser definid|a serem definid|sera definid|serao definid|a definir|oportunamente|sera informad|serao informad|sera divulgad|sera comunicad|data a ser|datas a serem|ainda nao definid|sem data definid/;

function lerAviso(texto) {
  const res = { pagamento: { tipo: null, data: null, porParcela: [] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'outro', documento: 'aviso' };
  let n;
  try { n = normaliza(texto); } catch (e) { return res; }
  if (!n) return res;
  // O PDF traz a versao em ingles logo depois; so a parte em portugues conta.
  const corte = n.search(/notice to (the )?shareholders|publicly[- ]held company|a publicly listed company/);
  if (corte > 200) n = n.slice(0, corte);

  // --- Relatorio Proventos (formulario CVM): nao diz "ate"; a data e so "informada", nunca confirmada.
  const ehRelatorio = /protocolo provento/.test(n) && /ultimo dia de negociacao com direitos/.test(n);

  // --- pagamento ---------------------------------------------------------------------------------
  if (!ehRelatorio) {
    const frases = n.split(/(?<=[a-z0-9)%])\.\s+(?=[a-z0-9(\u2022])/);
    const achados = []; let indef = false;
    for (const f of frases) {
      if (!RE_PAGA.test(f)) continue;
      if (RE_INDEFINIDO.test(f)) indef = true;
      RE_DATA.lastIndex = 0; let m, fimAnterior = 0;
      while ((m = RE_DATA.exec(f))) {
        const antes = f.slice(fimAnterior, m.index).slice(-70); fimAnterior = m.index + m[0].length;
        const data = isoData(m); if (!data) continue;
        const colado = antes.slice(-30);
        let tipo = null, termo = null;
        if (/\bate(\s+o)?(\s+(proximo\s+)?dia)?\s*$/.test(colado)) tipo = 'ate';
        else if (/\ba partir (de|do dia)\s*$/.test(colado)) { tipo = 'confirmado'; termo = 'a_partir_de'; }
        else if (/(\bem|\bno dia|\bdia|\bpara|\bpara o dia)\s*$/.test(colado)) { tipo = 'confirmado'; if (/previst|estimad|expectativa/.test(antes)) termo = 'previsto'; }
        if (!tipo) continue;
        // so a oracao colada na data decide (depois da ultima virgula): "..., aprovados, no dia 10 de abril" e pagamento
        if (RE_NAO_PAGAMENTO.test(antes.split(/[,;:(]/).pop())) continue;
        if (!achados.some(x => x.data === data && x.tipo === tipo)) achados.push(termo ? { tipo, data, termo } : { tipo, data });
      }
    }
    const p = res.pagamento;
    if (indef) {
      // "ate 30/04/2027, em data a ser definida": a data ainda nao existe; guardamos so o limite.
      const lim = achados.find(x => x.tipo === 'ate');
      p.tipo = 'indefinido'; p.data = lim ? lim.data : null;
      p.porParcela = [{ tipo: 'indefinido', data: p.data }];
    } else if (achados.length === 1) {
      p.tipo = achados[0].tipo; p.data = achados[0].data; if (achados[0].termo) p.termo = achados[0].termo;
      p.porParcela = [achados[0]];
    } else if (achados.length > 1) {
      achados.sort((a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : 0));
      p.porParcela = achados;
      p.tipo = achados.every(x => x.tipo === achados[0].tipo) ? achados[0].tipo : 'ate'; // tipos misturados: fica o mais prudente
      p.data = null; // mais de uma parcela: usar porParcela[parcela - 1]
    }
  }

  // --- valor estimado ----------------------------------------------------------------------------
  res.valorEstimado = /valor (bruto )?(por acao|unitario) (e|sao|sera) estimad|valor por acao e estimado|podera sofrer (variacao|alteracao|ajuste)|valor (por acao )?podera ser ajustad|sujeito a (ajuste|alteracao) em (razao|funcao|decorrencia)/.test(n);

  // --- aliquota de IR do JCP -----------------------------------------------------------------------
  {
    const re = /(\d{1,2}(?:,\d{1,2})?)\s*%/g; let m;
    while ((m = re.exec(n))) {
      const v = Number(m[1].replace(',', '.'));
      if (v !== 17.5 && v !== 15) continue;
      const viz = n.slice(Math.max(0, m.index - 140), m.index + 140);
      if (/imposto de renda|irrf|\bir\b|retencao|retido na fonte/.test(viz)) { res.aliquotaJcp = v === 17.5 ? 0.175 : 0.15; if (v === 17.5) break; }
    }
  }
  res.mencionaLei15270 = /15\.?270/.test(n);

  // --- assunto -----------------------------------------------------------------------------------
  const temProvento = /juros sobre (o )?capital proprio|\bjcp\b|dividendo|provento|rendimento/.test(n);
  if (ehRelatorio) { res.assunto = 'outro'; res.documento = 'relatorio_proventos'; }
  else if (/ajuste d[oe] valor|valor (unitario |por acao )?(foi )?ajustado|retificacao d[oe] valor|novo valor (unitario|por acao)|passa a ser de r\$|houve alteracao no numero de acoes/.test(n)) res.assunto = 'ajuste_valor';
  else if (/pagamento da (1a|2a|3a|4a|primeira|segunda|terceira|quarta|ultima) parcela|pagamento da \d+\s*(a|\u00AA)?\s*parcela/.test(n)) res.assunto = 'pagamento_parcela';
  else if (/em continuidade ao (aviso|comunicado|fato)|em complemento ao (aviso|comunicado|fato)|conforme (aviso|comunicado) (aos acionistas )?divulgado|definiu a data de pagamento|data de pagamento d[oa]s? (jcp|juros|dividendos|proventos)\b(?! \d)/.test(n) && temProvento) res.assunto = 'data_pagamento';
  else if (temProvento && /aprovou|aprovad[ao]|deliberou|deliberad[ao]|declaracao de|declarou/.test(n)) res.assunto = 'novo_provento';
  return res;
}

module.exports = { textoPdf, lerAviso, normaliza };
