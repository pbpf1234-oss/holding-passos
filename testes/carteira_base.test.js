// Campos de topo da base gerada pelo valuation.ps1 (rodada 10 do Lince: um comentario na linha da versao apagou dataBase e aviso)
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const J = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'carteira_dados.json'), 'utf8').replace(/^﻿/, ''));
test('carteira_dados.json: versao com fuso, dataBase e aviso presentes', () => {
  assert.match(String(J.versao), /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
  assert.match(String(J.dataBase), /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(typeof J.aviso === 'string' && J.aviso.length > 0);
  assert.ok(Array.isArray(J.ativos) && J.ativos.length > 0);
});
test('valuation.ps1: nenhuma linha de codigo com comentario no meio do hashtable da base', () => {
  const v = fs.readFileSync(path.join(__dirname, '..', 'valuation.ps1'), 'utf8');
  const l = v.split(/\r?\n/).find(x => /versao = \(Get-Date\)/.test(x));
  assert.ok(l && /dataBase = \$P\.data; aviso = \$P\.aviso/.test(l) && !/#/.test(l));
});
