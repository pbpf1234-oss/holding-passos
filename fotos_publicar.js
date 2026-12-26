'use strict';
// Fotos dos imóveis no app (sim do dono em 26/12/2026: fotos dos imóveis tiradas dos relatórios oficiais dos fundos,
// na página pública, com o crédito do fundo). Lê analises/<FII>.json -> imoveis[].foto / fotosExtras (escolhidas pelo
// especialista: relatorio, pagina, arquivo, legenda), copia de %LOCALAPPDATA%/HoldingPP/pdfs/<T>/<relatorio>_fotos/
// para fotos/<T>/ e grava imoveis[].ficha.fotos (até 3 por imóvel; fotos do site oficial já gravadas ficam depois).
// Foto pequena demais (largura < 320 px) fica fora: costuma ser ícone ou logo, não o imóvel.
// Uso: node fotos_publicar.js [TICKER ...]
const fs = require('fs'), path = require('path');
const BASE = path.join(process.env.LOCALAPPDATA || '', 'HoldingPP', 'pdfs');

function tamanhoJpeg(buf) {
  if (buf[0] !== 0xFF || buf[1] !== 0xD8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  return null;
}

function main(lista) {
  const arqs = fs.readdirSync('analises').filter(x => /^[A-Z]{4}11\.json$/.test(x)).filter(x => !lista.length || lista.includes(x.slice(0, 6)));
  const res = {};
  for (const f of arqs) {
    const T = f.slice(0, 6), cam = path.join('analises', f), bruto = fs.readFileSync(cam, 'utf8'), j = JSON.parse(bruto);
    const ind = (/\n( +)"/.exec(bruto) || [, ' '])[1].length;
    let n = 0, sem = 0, peq = 0;
    for (const im of (j.imoveis || [])) {
      const refs = [im.foto, ...(Array.isArray(im.fotosExtras) ? im.fotosExtras : [])].filter(x => x && x.arquivo && x.relatorio);
      const novas = [];
      for (const x of refs) {
        if (novas.length >= 3) break;
        const orig = path.join(BASE, T, x.relatorio + '_fotos', x.arquivo);
        if (!fs.existsSync(orig)) continue;
        const buf = fs.readFileSync(orig), d = tamanhoJpeg(buf);
        if (!d || d.w < 320) { peq++; continue; }
        const nome = (x.relatorio + '_' + x.arquivo).replace(/[^\w.-]/g, '_'), dest = path.join('fotos', T, nome);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        if (!fs.existsSync(dest)) fs.writeFileSync(dest, buf);
        novas.push({ src: 'fotos/' + T + '/' + nome, legenda: x.legenda || im.nome || '', credito: 'Foto: relatório oficial do ' + T + (x.pagina ? ', p. ' + x.pagina : '') });
      }
      if (!novas.length) { sem++; continue; }
      im.ficha = im.ficha || {};
      const site = (Array.isArray(im.ficha.fotos) ? im.ficha.fotos : []).filter(x => x && x.url && !x.src);
      im.ficha.fotos = novas.concat(site);
      n++;
    }
    if (n) fs.writeFileSync(cam, JSON.stringify(j, null, ind) + "\n");
    res[T] = { comFotoDoRelatorio: n, semFoto: sem, pequenasDescartadas: peq, imoveis: (j.imoveis || []).length };
  }
  console.log(JSON.stringify(res, null, 1));
}
if (require.main === module) main(process.argv.slice(2));
module.exports = { tamanhoJpeg };
