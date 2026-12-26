// Junta perfis/<CHAVE>.json (breve relato escrito pelos especialistas) em perfis.json, lido pelo app.
// Uso: node perfis_montar.js   — valida cada arquivo; o que estiver malformado fica fora e aparece no log.
'use strict';
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'perfis');
const txt = (x, n) => typeof x === 'string' ? x.trim().slice(0, n) : '';
function montar() {
  const perfis = {}, falhas = [];
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.json') && !f.startsWith('_')).sort()) {
    try {
      const p = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8').replace(/^﻿/, ''));
      const chave = txt(p.chave, 80) || f.replace(/\.json$/, '');
      if (!txt(p.oQueFaz, 900)) throw new Error('sem oQueFaz');
      const fontes = (Array.isArray(p.fontes) ? p.fontes : []).map(String).filter(u => /^https?:\/\//.test(u)).slice(0, 6);
      if (!fontes.length) throw new Error('sem fonte com link');
      perfis[chave] = { nome: txt(p.nome, 120), oQueFaz: txt(p.oQueFaz, 900), comoGanha: txt(p.comoGanha, 600), setor: txt(p.setor, 80), pais: txt(p.pais, 60),
        curiosidade: txt(p.curiosidade, 300), fontes, data: /^\d{4}-\d{2}-\d{2}$/.test(String(p.data)) ? p.data : null };
    } catch (e) { falhas.push(f + ': ' + e.message); }
  }
  return { perfis, falhas };
}
if (require.main === module) {
  const r = montar();
  fs.writeFileSync(path.join(__dirname, 'perfis.json'), JSON.stringify({ versao: new Date().toISOString().slice(0, 19), perfis: r.perfis }), 'utf8');
  console.log(`perfis.json: ${Object.keys(r.perfis).length} perfis` + (r.falhas.length ? `; fora: ${r.falhas.join(' | ')}` : ''));
}
module.exports = { montar };
