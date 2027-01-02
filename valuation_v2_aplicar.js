'use strict';
// valuation_v2_aplicar.js - grava val.v2 em carteira_dados.json para as 15 acoes (e, se existir, para os FIIs via fiis_v2_aplicar.js do card 04).
// Chamado no fim do valuation.ps1. NAO altera nenhum campo antigo (o validar_dados.ps1 confere os antigos). Idempotente: rodar de novo regrava so val.v2.
// Uso: node valuation_v2_aplicar.js [caminho/carteira_dados.json]
const fs = require('fs'), path = require('path');
const V2 = require('./valuation_v2.js');           // calcula as 15 acoes a partir de premissas.json + carteira_dados.json + fundamentos/
const M = require('./valuation_v2_motor.js');
const EM_REVISAO = new Set(['BBAS3', 'KLBN4', 'SAPR4']);   // 33_motor_v2 / 40_plano_publicacao: dado ou lucro sem auditoria; motor pesa x0,5 e nao da premio de preco
const VERSAO = 'v2-2027-01-02';
const R2 = x => x == null || !isFinite(x) ? null : Math.round(x * 100) / 100;
const R4 = x => x == null || !isFinite(x) ? null : Math.round(x * 10000) / 10000;
const brl = x => 'R$ ' + (+x).toFixed(2).replace('.', ',');
const pc = (x, d = 1) => (x * 100).toFixed(d).replace('.', ',') + '%';

function resumo(o) {
  const lado = o.preco <= o.tetoV2 ? 'abaixo do teto' : o.preco <= o.vBase ? 'entre o teto e o justo' : 'acima do justo';
  const base = 'Pelo fluxo de caixa, com retorno exigido de ' + pc(o.ke_v2) + ' e ROE sustentável de ' + pc(o.roeS) + (o.roeT !== o.roeS ? ' (termina em ' + pc(o.roeT) + ')' : '') + ', a ação vale ' + brl(o.vBase) + ' (faixa de ' + brl(o.vPess) + ' a ' + brl(o.vOtim) + '); com margem de ' + pc(o.margemV2, 0) + ', o teto é ' + brl(o.tetoV2) + '. Cotação ' + brl(o.preco) + ': ' + lado + '.';
  return EM_REVISAO.has(o.t) ? base + ' Ativo EM REVISÃO (dado ou lucro ainda não auditado): número mostrado como estudo, confiança ' + o.conf + '/100.' : base + ' Confiança do dado ' + o.conf + '/100.';
}

function v2Acao(o) {
  const m = o.memoria;
  return {
    versao: VERSAO, tipo: 'acao', metodo: 'livro (PL, ROE sustentável, Ke = NTN-B real × IPCA longo + prêmio + ajustes)',
    teto: R2(o.tetoV2), tetoDcf: R2(m.tetoDcf), bazin: R2(o.bazinV2), justo: R2(o.vBase),
    faixa: { pessimista: R2(o.vPess), base: R2(o.vBase), otimista: R2(o.vOtim) },
    margem: R4(o.margemV2), margemAnterior: R4(o.margemAtual), confianca: o.conf, motivosConfianca: o.motivosConf,
    veredito: o.verV2, vereditoAnterior: o.verAtual, notaV2: o.notaV2, motivosVeredito: o.motivos,
    tetoAnterior: R2(o.tetoAtual), dcfAnterior: R2(o.dcfAtual), perfil: o.perfil, emRevisao: EM_REVISAO.has(o.t),
    precoSobreTeto: R2(o.precoSobreTetoV2), retornoImplicito: R4(o.irr), ke: R4(o.ke_v2), keAnterior: R4(o.ke_atual),
    roeSustentavel: R4(o.roeS), roeTerminal: R4(o.roeT), g: R4(o.g), gInicial: R4(o.gi), gSustentavel: R4(o.gSustentavel), gAcimaDoSustentavel: !!o.gSustAlerta,
    pesoValorTerminal: R4(o.pesoVt), auditoria: o.auditoria, projecaoIndividual: !!o.projecaoIndividual, semNormalizar: R2(o.semNormalizar),
    basesNominais: 'Ke e g são NOMINAIS (g inclui inflação; NTN-B 7,2% é real e foi convertida: (1+7,2%) x (1+IPCA longo 4,0%) - 1 = 11,49%)',
    macro: { ntnbReal: V2.MACRO.ntnbReal, ipcaLongo: V2.MACRO.ipcaLongo, rfNominal: R4(V2.MACRO.rfNominal), premio: o.adj.premio, ajusteSetor: o.adj.setor, ajusteAlavancagem: o.adj.alav },
    resumo: resumo(o),
    memoria: { plInicial: R2(o.vpa), ke: R4(o.ke_v2), valorTerminal: R2(m.vt), vpValorTerminal: R2(m.pvTerminal != null ? m.pvTerminal : m.pvVt), vpFluxos: R2(m.pvFluxos), justo: R2(m.justo), margem: R4(m.margem), tetoDcf: R2(m.tetoDcf),
      terminal: { lucro: R4(m.terminal.lucro), reinvestimento: R4(m.terminal.reinvestimento), fluxo: R4(m.terminal.fcfe), g: R4(m.terminal.g), roe: R4(m.terminal.roe) },
      anos: m.linhas.map(l => ({ ano: l.ano, lucro: R4(l.lucro), g: R4(l.g), roe: R4(l.roe), reinvestimento: R4(l.reinvestimento), fluxo: R4(l.fcfe), taxa: R4(l.taxa), fator: R4(l.fatorDesconto), vp: R4(l.vp), manual: !!l.manual })) }
  };
}

function aplicar(dados, premissas) {
  const achados = [];
  for (const o of V2.out) {
    const a = dados.ativos.find(x => x.ticker === o.t);
    if (!a) { achados.push(o.t + ': nao esta em carteira_dados.json'); continue; }
    if (!a.val) a.val = {};
    a.val.v2 = v2Acao(o);
  }
  // FIIs: funcao do card 04 (sem IO). Opcional: se o arquivo nao existir, os FIIs ficam sem val.v2.
  let fiis = 0;
  const pf = path.join(__dirname, 'fiis_v2_aplicar.js');
  if (fs.existsSync(pf)) {
    const F = require(pf);
    const res = F.aplicar(dados, premissas) || {};
    for (const t of Object.keys(res)) { const a = dados.ativos.find(x => x.ticker === t); if (a) { if (!a.val) a.val = {}; a.val.v2 = { versao: VERSAO, tipo: 'fii', ...res[t] }; fiis++; } else achados.push(t + ': FII nao esta em carteira_dados.json'); }
  }
  return { acoes: V2.out.length, fiis, achados };
}

if (require.main === module) {
  const alvo = process.argv[2] || path.join(__dirname, 'carteira_dados.json');
  const dados = JSON.parse(fs.readFileSync(alvo, 'utf8').replace(/^\uFEFF/, ''));
  const premissas = JSON.parse(fs.readFileSync(path.join(__dirname, 'premissas.json'), 'utf8').replace(/^\uFEFF/, ''));
  const r = aplicar(dados, premissas);
  fs.writeFileSync(alvo, JSON.stringify(dados, null, 2), 'utf8');   // UTF-8 sem BOM
  console.log('val.v2 gravado: ' + r.acoes + ' acoes, ' + r.fiis + ' FIIs' + (r.achados.length ? ' | AVISOS: ' + r.achados.join('; ') : ''));
}
module.exports = { aplicar, v2Acao, resumo, EM_REVISAO, VERSAO };
