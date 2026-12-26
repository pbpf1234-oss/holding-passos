'use strict';
// Grava em proventos_eventos.json os AVISOS OFICIAIS de proventos_avisos_oficiais.json que a B3 ainda nao publicou (idempotente: mesma chave = nao duplica).
// Evento nasce como historico (sem aviso no ntfy), situacao aprovado, origem 'aviso_oficial' (o robo nao o marca como "nao localizado" enquanto a B3 nao o traz;
// quando a B3 publicar o mesmo ato a chave e a mesma e o robo atualiza o registro no lugar). Uso: node proventos_cadastrar.js [pasta]
const fs = require('fs'), path = require('path');
const R = require('./proventos_regras.js');

function lerJson(f) { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, '')); }
function montarEvento(a, cad, agoraISO) {
  const c = (cad[a.ticker] || {});
  if (!c.isin) throw new Error(`${a.ticker}: sem ISIN em proventos_cadastro.json`);
  const ev = { ticker: a.ticker, classeAtivo: 'acoes', isin: c.isin, tipoFonte: a.tipoFonte, valor: a.valor, valorBase: 'bruto', aprovadoEm: a.aprovadoEm, dataCom: a.dataCom,
    pagamento: a.pagamento, situacao: 'aprovado', parcela: 1, parcelas: 1, relativoA: a.relativoA || null, obsFonte: a.obs || null };
  ev.idFonte = `${c.isin}|${a.tipoFonte}|${a.aprovadoEm}|${a.dataCom}`;                // mesma identidade que a B3 usa: a B3 vai casar com este registro
  ev.fonte = `Aviso oficial da empresa (RI), cadastrado em ${agoraISO.slice(0, 10)} (B3 ainda nao listava)`;
  ev.origem = 'aviso_oficial'; ev.fonteRI = a.fonteRI; ev.trechoOficial = a.trecho;
  ev.link = `https://www.rad.cvm.gov.br/ENET/frmExibirArquivoIPEExterno.aspx?NumeroProtocoloEntrega=${a.protocolo}`; ev.linkRI = a.linkOficial;
  ev.anuncio = { em: `${a.entregueEm}T12:00:00-03:00`, horaConfirmada: false, fonte: `CVM RAD (${a.categoria})`, protocolo: String(a.protocolo), link: ev.link };
  if (typeof a.aliquotaAviso === 'number') ev.aliquotaAviso = a.aliquotaAviso;
  ev.tipo = R.normalizarTipo(a.tipoFonte || a.tipo) || 'OUTRO'; ev.dataEx = a.dataEx; ev.chave = R.chaveEvento(ev);
  ev.detectadoEm = agoraISO; ev.atualizadoEm = agoraISO; ev.rev = 1; ev.historico = []; ev.avisos = []; ev.classe = 'historico'; ev.revisao = `${ev.chave}#r1`;
  return ev;
}
function cadastrar(dir, agora = new Date()) {
  const spec = lerJson(path.join(dir, 'proventos_avisos_oficiais.json')), cad = lerJson(path.join(dir, 'proventos_cadastro.json')).ativos || {};
  const arq = path.join(dir, 'proventos_eventos.json'), est = lerJson(arq), novos = [];
  for (const a of spec.avisos || []) {
    const ev = montarEvento(a, cad, agora.toISOString());
    if (est.eventos.some(e => e.chave === ev.chave && e.situacao !== 'nao_localizado')) continue;
    est.eventos = est.eventos.filter(e => e.chave !== ev.chave); est.eventos.push(ev); novos.push(ev);
  }
  if (novos.length) { fs.writeFileSync(arq + '.tmp', JSON.stringify(est, null, 1) + '\n', 'utf8'); fs.renameSync(arq + '.tmp', arq); }
  return novos;
}
module.exports = { cadastrar, montarEvento };
if (require.main === module) { const n = cadastrar(process.argv[2] || __dirname); console.log(n.length ? `cadastrados: ${n.map(e => `${e.ticker} ${e.dataCom} ${e.valor}`).join('; ')}` : 'nada a cadastrar (ja estao la)'); }
