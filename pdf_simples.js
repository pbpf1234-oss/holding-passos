// pdf_simples.js — gerador de PDF proprio, sem biblioteca de terceiros (pedido do dono, 29/12/2026: "tem que baixar o PDF").
// Letras padrao do PDF (Helvetica / Helvetica-Bold, codificacao WinAnsi: acentos do portugues), texto selecionavel,
// retangulos e linhas coloridas. Coordenadas em pontos, A4 (595 x 842), y contado de CIMA para baixo.
// Larguras das letras = metricas da Helvetica (iguais as da Arial), medidas em 29/12/2026.
(function (raiz, fab) { const m = fab(); if (typeof module === 'object' && module.exports) module.exports = m; else raiz.PdfSimples = m; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const WN = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,333,556,556,556,556,260,556,333,737,370,556,584,0,737,552,400,549,333,333,333,576,537,333,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,549,611,556,556,556,556,500,556,500], WB = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,333,556,556,556,556,280,556,333,737,370,556,584,0,737,552,400,549,333,333,333,576,556,333,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,549,611,611,611,611,611,556,611,556];
  const EXTRA = { '\u2014': [0x97, 1000, 1000], '\u2013': [0x96, 556, 556], '\u2022': [0x95, 350, 350], '\u2026': [0x85, 1000, 1000], '\u201c': [0x93, 333, 500], '\u201d': [0x94, 333, 500], '\u2018': [0x91, 222, 278], '\u2019': [0x92, 222, 278], '\u20ac': [0x80, 556, 556] };
  const TROCA = { '\u2265': '>=', '\u2264': '<=', '\u2192': '->', '\u2190': '<-', '\u2713': 'v', '\u2714': 'v', '\u00a0': ' ', '\u2009': ' ', '\u202f': ' ' };
  const LARG = 595.28, ALT = 841.89;
  function limpa(s) { return String(s == null ? '' : s).normalize('NFC').replace(/[\t\r\n]+/g, ' ').replace(/[\u2265\u2264\u2192\u2190\u2713\u2714\u00a0\u2009\u202f]/g, c => TROCA[c]).replace(/[^\u0020-\u007e\u00a0-\u00ff\u2014\u2013\u2022\u2026\u201c\u201d\u2018\u2019\u20ac]/g, '?'); }
  function codigo(ch) { const c = ch.charCodeAt(0); return (c >= 32 && c < 127) || (c >= 160 && c < 256) ? c : EXTRA[ch] ? EXTRA[ch][0] : 63; }
  function w1(ch, neg) { const c = ch.charCodeAt(0); if ((c >= 32 && c < 127) || (c >= 160 && c < 256)) return (neg ? WB : WN)[c - 32] || 556; return EXTRA[ch] ? EXTRA[ch][neg ? 2 : 1] : 556; }
  function largura(s, tam, neg) { let t = 0; for (const ch of limpa(s)) t += w1(ch, neg); return t / 1000 * tam; }
  function quebra(s, tam, neg, max) {
    const pal = limpa(s).split(' ').filter(x => x !== ''), L = []; let at = '';
    for (let p of pal) {
      while (largura(p, tam, neg) > max) { let k = 1; while (k < p.length && largura(p.slice(0, k + 1), tam, neg) <= max) k++; if (at) { L.push(at); at = ''; } L.push(p.slice(0, k)); p = p.slice(k); }
      const tent = at ? at + ' ' + p : p; if (largura(tent, tam, neg) <= max) at = tent; else { if (at) L.push(at); at = p; }
    }
    if (at || !L.length) L.push(at); return L;
  }
  const rgb = h => { const x = String(h || '#000').replace('#', ''); const v = x.length === 3 ? x.split('').map(c => c + c).join('') : x; return [0, 2, 4].map(i => (parseInt(v.slice(i, i + 2), 16) / 255).toFixed(3)).join(' '); };
  const n = v => (Math.round(v * 100) / 100).toString();
  function esc(s) { let o = ''; for (const ch of limpa(s)) { const c = codigo(ch); if (c === 40 || c === 41 || c === 92) o += '\\' + ch; else if (c > 126) o += '\\' + c.toString(8).padStart(3, '0'); else o += String.fromCharCode(c); } return o; }
  class Doc {
    constructor(titulo) { this.titulo = titulo || 'Documento'; this.pags = []; this.nova(); }
    get largura() { return LARG; } get altura() { return ALT; }
    nova() { this.c = []; this.pags.push(this.c); return this.pags.length - 1; }
    pagina(i) { this.c = this.pags[i]; }
    ret(x, y, w, h, o = {}) { const Y = ALT - y - h; if (o.fundo) this.c.push(`${rgb(o.fundo)} rg ${n(x)} ${n(Y)} ${n(w)} ${n(h)} re f`); if (o.borda) this.c.push(`${n(o.esp || 0.8)} w ${rgb(o.borda)} RG ${n(x)} ${n(Y)} ${n(w)} ${n(h)} re S`); }
    lin(x1, y1, x2, y2, cor, esp) { this.c.push(`${n(esp || 0.8)} w ${rgb(cor || '#999')} RG ${n(x1)} ${n(ALT - y1)} m ${n(x2)} ${n(ALT - y2)} l S`); }
    txt(x, y, s, o = {}) { const t = o.tam || 10; let X = x; if (o.dir) X = x - largura(s, t, o.neg); this.c.push(`BT /${o.neg ? 'F2' : 'F1'} ${n(t)} Tf ${rgb(o.cor || '#1b1f24')} rg ${n(X)} ${n(ALT - y)} Td (${esc(s)}) Tj ET`); }
    gerar() {
      const obj = []; const add = s => { obj.push(s); return obj.length; };
      add('<< /Type /Catalog /Pages 2 0 R >>'); add(''); add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'); add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
      add(`<< /Title (${esc(this.titulo)}) /Producer (Holding Paulo Passos - pdf_simples.js) >>`);
      const kids = [];
      for (const c of this.pags) { const corpo = c.join('\n'); const cs = add(`<< /Length ${corpo.length} >>\nstream\n${corpo}\nendstream`); kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${LARG} ${ALT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${cs} 0 R >>`)); }
      obj[1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
      let out = '%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n'; const off = [];
      obj.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
      const xr = out.length; out += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n` + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
      out += `trailer\n<< /Size ${obj.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xr}\n%%EOF\n`;
      const b = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) b[i] = out.charCodeAt(i) & 255; return b;
    }
  }
  return { Doc, largura, quebra, limpa, LARG, ALT };
});
