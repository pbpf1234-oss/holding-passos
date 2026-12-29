// pdf_simples.js: PDF valido (xref confere), acentos em WinAnsi, quebra de linha dentro da largura, paginas.
const test = require('node:test'), assert = require('node:assert');
const P = require('../pdf_simples.js');
test('PDF-01: estrutura valida e offsets do xref batem', () => {
  const d = new P.Doc('Teste'); d.txt(40, 60, 'Ação — (R$ 1.234,56) \\ ok', { tam: 12, neg: true }); d.ret(36, 36, 100, 20, { fundo: '#2f5bd3', borda: '#000' }); d.nova(); d.lin(36, 80, 200, 80, '#999');
  const b = d.gerar(), s = Buffer.from(b).toString('latin1');
  assert.ok(s.startsWith('%PDF-1.4') && s.trimEnd().endsWith('%%EOF'));
  const xr = +/startxref\n(\d+)/.exec(s)[1]; assert.ok(s.slice(xr).startsWith('xref'));
  const offs = [...s.slice(xr).matchAll(/^(\d{10}) 00000 n $/gm)].map(m => +m[1]);
  offs.forEach((o, i) => assert.ok(s.slice(o).startsWith(`${i + 1} 0 obj`), 'obj ' + (i + 1)));
  assert.match(s, /\/Count 2/);
  assert.match(s, /\(A\\347\\343o \\227 \\\(R\$ 1\.234,56\\\) \\\\ ok\) Tj/);
});
test('PDF-02: quebra respeita a largura e nao perde palavras', () => {
  const t = 'Custo de aquisicao em 31/12/2026: R$ 963,69 (quantidade x preco medio, nunca valor de mercado). PalavraMuitoMuitoMuitoMuitoLongaQueNaoCabe';
  const L = P.quebra(t, 8.5, false, 120); L.forEach(l => assert.ok(P.largura(l, 8.5, false) <= 120.001, l));
  assert.strictEqual(L.join(' ').replace(/\s+/g, ''), t.replace(/\s+/g, ''));
  assert.ok(Math.abs(P.largura('0', 10, false) - 5.56) < 1e-9); assert.strictEqual(P.limpa('a ≥ b → c'), 'a >= b -> c');
});
