'use strict';
// Testes do leitor de Aviso aos Acionistas (proventos_pdf.js) com os PDFs REAIS baixados do CVM RAD em 09/12/2026.
// Os resultados esperados foram conferidos a olho no texto de cada aviso.
// Rodar: node --test testes/
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { textoPdf, lerAviso } = require('../proventos_pdf.js');

const DIR = path.join(__dirname, '..', 'saida', 'proventos_auditoria', 'amostras');
const pdf = nome => path.join(DIR, 'pdf', nome + '.pdf');
const P = (tipo, data, extra) => Object.assign({ tipo, data }, extra || {});

// [arquivo, protocolo CVM, o que o aviso diz, esperado]
const CASOS = [
  ['WEGE_aviso_1568334', 'WEG 15/09/2026: "previsto para ocorrer em 10 de marco de 2027"; IR 17,5%',
    { pagamento: { tipo: 'confirmado', data: '2027-03-10', porParcela: [P('confirmado', '2027-03-10', { termo: 'previsto' })], termo: 'previsto' }, valorEstimado: false, aliquotaJcp: 0.175, mencionaLei15270: false, assunto: 'novo_provento', documento: 'aviso' },
    ['0,107212121', '18 de setembro de 2026', 'previsto para ocorrer em 10 de março de 2027', '17,5%']],
  ['CMIG_aviso_1569176', 'CEMIG 17/09/2026: 2 parcelas, "primeira ate 30.06.2027 e segunda ate 30.12.2027"; sem aliquota',
    { pagamento: { tipo: 'ate', data: null, porParcela: [P('ate', '2027-06-30'), P('ate', '2027-12-30')] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'novo_provento', documento: 'aviso' },
    ['0,06991340114', '22.09.2026', 'primeira até 30.06.2027', 'segunda até 30.12.2027']],
  ['FLRY_aviso_1594997', 'Fleury 30/11/2026: "ocorrera ate 31 de marco de 2027"; IR 17,5%',
    { pagamento: { tipo: 'ate', data: '2027-03-31', porParcela: [P('ate', '2027-03-31')] }, valorEstimado: false, aliquotaJcp: 0.175, mencionaLei15270: false, assunto: 'novo_provento', documento: 'aviso' },
    ['0,32050693833', '03 de dezembro de 2026', 'ocorrerá até 31 de março de 2027', '17,5%']],
  ['PSSA_aviso_1569636', 'Porto 18/09/2026: "ate o dia 30 de abril de 2027, em data a ser definida"; valor estimado; IR 17,5%',
    { pagamento: { tipo: 'indefinido', data: '2027-04-30', porParcela: [P('indefinido', '2027-04-30')] }, valorEstimado: true, aliquotaJcp: 0.175, mencionaLei15270: false, assunto: 'novo_provento', documento: 'aviso' },
    ['0,52065720703', '23 de setembro de 2026', 'até o dia 30 de abril de 2027', 'em data a ser definida']],
  ['PSSA_aviso_1591960', 'Porto 19/11/2026: "realizara, no dia 27 de novembro de 2026, o pagamento" (continuidade do aviso de 31/03); Lei 15.270',
    { pagamento: { tipo: 'confirmado', data: '2026-11-27', porParcela: [P('confirmado', '2026-11-27')] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: true, assunto: 'data_pagamento', documento: 'aviso' },
    ['0,88610135766', 'no dia 27 de', 'Lei nº 15.270/2025']],
  ['WEGE_relprov_1568369', 'Relatorio Proventos WEG (formulario CVM): nao distingue "ate"',
    { pagamento: { tipo: null, data: null, porParcela: [] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'outro', documento: 'relatorio_proventos' },
    ['005410IPE150920260110837725-79', '15/09/2026 18/09/2026', '10/03/2027']],
  ['FLRY_relprov_1595372', 'Relatorio Proventos Fleury',
    { pagamento: { tipo: null, data: null, porParcela: [] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'outro', documento: 'relatorio_proventos' },
    ['021881IPE301120260149726130-42', '30/11/2026 03/12/2026', '31/03/2027']],
  ['PSSA_relprov_1592379', 'Relatorio Proventos Porto',
    { pagamento: { tipo: null, data: null, porParcela: [] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'outro', documento: 'relatorio_proventos' },
    ['016659IPE191120260143000857-78', '31/03/2026 31/03/2026', '27/11/2026']],
  // tres avisos reais a mais, para os assuntos que nao sao provento novo
  ['CMIG_aviso_1533120', 'CEMIG 10/06/2026: "efetuara, no dia 30/06/2026, o pagamento da primeira parcela"; JSCP com 15%; Lei 15.270',
    { pagamento: { tipo: 'confirmado', data: '2026-06-30', porParcela: [P('confirmado', '2026-06-30')] }, valorEstimado: false, aliquotaJcp: 0.15, mencionaLei15270: true, assunto: 'pagamento_parcela', documento: 'aviso' },
    ['no dia 30/06/2026', 'retenção de 15% de Imposto de Renda']],
  ['PSSA_aviso_1497997', 'Porto 30/03/2026 (v2): ajuste do valor unitario do JCP; sem data de pagamento',
    { pagamento: { tipo: null, data: null, porParcela: [] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'ajuste_valor', documento: 'aviso' },
    ['passa a ser de R$', '0,54231784082']],
  ['PSSA_aviso_1502556', 'Porto 08/04/2026: data de pagamento dos JCP de 2025 = 10 de abril de 2026',
    { pagamento: { tipo: 'confirmado', data: '2026-04-10', porParcela: [P('confirmado', '2026-04-10')] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'data_pagamento', documento: 'aviso' },
    ['no dia 10 de abril de 2026']],
];

const umaLinha = s => s.replace(/\s+/g, ' ');

for (const [arq, descricao, esperado, trechos] of CASOS) {
  test(`PDF real ${arq}: ${descricao}`, t => {
    if (!fs.existsSync(pdf(arq))) return t.skip('amostra ausente: ' + pdf(arq));
    const texto = textoPdf(fs.readFileSync(pdf(arq)));
    assert.ok(texto.length > 300, 'texto extraido curto demais: ' + texto.length);
    assert.ok(!/[\u00AA\u00C6\u00D8\u0152\u0131]\w/.test(texto) || arq === 'CMIG_aviso_1533120', 'acentos trocados na extracao');
    const linha = umaLinha(texto);
    for (const tr of trechos) assert.ok(linha.includes(tr), `trecho nao encontrado no texto extraido: "${tr}"`);
    assert.deepEqual(lerAviso(texto), esperado);
  });
}

test('acentos trocados: texto da Porto 18/09/2026 como outro extrator devolveu ("serÆ realizado atØ o dia")', t => {
  const f = path.join(DIR, 'cvm_rad_texto_PSSA_aviso_1569636.txt');
  if (!fs.existsSync(f)) return t.skip('amostra ausente: ' + f);
  const texto = fs.readFileSync(f, 'utf8');
  assert.ok(/at\u00D8 o dia 30 de abril/.test(texto), 'a amostra deveria estar com os acentos trocados');
  const r = lerAviso(texto);
  assert.deepEqual(r.pagamento, { tipo: 'indefinido', data: '2027-04-30', porParcela: [{ tipo: 'indefinido', data: '2027-04-30' }] });
  assert.equal(r.valorEstimado, true);
  assert.equal(r.aliquotaJcp, 0.175);
  assert.equal(r.assunto, 'novo_provento');
});

test('regras em frases curtas (sem depender dos PDFs)', () => {
  const pg = s => lerAviso(s).pagamento;
  assert.deepEqual(pg('A Companhia aprovou dividendos. O pagamento ocorrerá até 30/06/2027.'), { tipo: 'ate', data: '2027-06-30', porParcela: [{ tipo: 'ate', data: '2027-06-30' }] });
  assert.deepEqual(pg('Foi aprovado JCP. Os juros serão pagos em 15 de maio de 2027.'), { tipo: 'confirmado', data: '2027-05-15', porParcela: [{ tipo: 'confirmado', data: '2027-05-15' }] });
  assert.deepEqual(pg('Foi aprovado JCP. O pagamento será realizado oportunamente.'), { tipo: 'indefinido', data: null, porParcela: [{ tipo: 'indefinido', data: null }] });
  // "ate" que nao e pagamento (prazo para comprovar isencao) nao pode virar data de pagamento
  assert.deepEqual(pg('Foi aprovado JCP aos titulares de ações em 18 de setembro de 2026. A documentação deverá ser enviada até o dia 25 de setembro de 2026.'), { tipo: null, data: null, porParcela: [] });
  // data-com nunca e data de pagamento
  assert.deepEqual(pg('Farão jus ao pagamento os acionistas no fechamento do pregão de 03 de dezembro de 2026.'), { tipo: null, data: null, porParcela: [] });
});

test('nunca lanca: entradas ruins devolvem vazio / padrao', () => {
  assert.equal(textoPdf(Buffer.from('isto nao e um pdf')), '');
  assert.equal(textoPdf(Buffer.alloc(0)), '');
  assert.equal(textoPdf(null), '');
  assert.equal(textoPdf(Buffer.from('%PDF-1.7\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\nlixo << << [ ( (')), '');
  const vazio = { pagamento: { tipo: null, data: null, porParcela: [] }, valorEstimado: false, aliquotaJcp: null, mencionaLei15270: false, assunto: 'outro', documento: 'aviso' };
  assert.deepEqual(lerAviso(''), vazio);
  assert.deepEqual(lerAviso(null), vazio);
  assert.deepEqual(lerAviso(undefined), vazio);
  if (fs.existsSync(pdf('WEGE_aviso_1568334'))) { // PDF cortado ao meio nao pode derrubar o robo
    const b = fs.readFileSync(pdf('WEGE_aviso_1568334'));
    assert.equal(typeof textoPdf(b.subarray(0, Math.floor(b.length / 3))), 'string');
    assert.equal(typeof textoPdf(b.subarray(Math.floor(b.length / 2))), 'string');
  }
});
