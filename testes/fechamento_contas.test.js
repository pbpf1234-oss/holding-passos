'use strict';
// FECHAMENTO DAS CONTAS (Matematico Prumo, 26/12/2026): ativos -> classe -> carteira tem que fechar nas telas Patrimonio, Rentabilidade e Proventos.
// Reprova (e o robo nao publica) se alguma soma nao fechar. Tolerancia = so o arredondamento de centavos (0,005 por parcela somada), nunca mais.
// verificarFechamento() e a regra unica; o ultimo teste prova que ela REPROVA quando se estraga um numero.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const R = require('../rentabilidade.js');
const PC = require('../proventos_carteira.js');

const lerJson = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/^\uFEFF/, ''));
const r2 = x => Math.round((x + Math.sign(x) * 1e-9) * 100) / 100;
const CLASSES = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'];
const soma = (arr, f) => arr.reduce((s, x) => s + f(x), 0);

function verificarFechamento({ C, H, E }) {
  const erros = [];
  const fecha = (nome, a, b, n = 1) => { if (!(Math.abs(a - b) <= 0.005 * n + 1e-9)) erros.push(`${nome}: ${a.toFixed(4)} != ${b.toFixed(4)} (tolerancia ${(0.005 * n).toFixed(3)})`); };

  // 1) PATRIMONIO: ativos -> classe -> total (carteira_dados.json, mesmo preco-base e mesmo dolar)
  const fx = Number(C.fx) || 0, rs = C.resumo, valorAtivo = a => (Number(a.qtd) || 0) * (Number(a.preco) || 0) * (a.moeda === 'USD' ? fx : 1);
  const porClasse = {}; for (const a of C.ativos) porClasse[a.classe] = (porClasse[a.classe] || 0) + valorAtivo(a);
  for (const c of rs.classes) fecha(`patrimonio: classe ${c.id} (soma dos ativos x resumo)`, porClasse[c.id] || 0, c.valor, soma(C.ativos.filter(a => a.classe === c.id), () => 1));
  fecha('patrimonio: total (soma de todos os ativos x resumo.total)', soma(C.ativos, valorAtivo), rs.total, C.ativos.length);
  fecha('patrimonio: classes somadas x total', soma(rs.classes, c => c.valor), rs.total, rs.classes.length);
  if (C.ativos.some(a => a.moeda === 'USD' && a.qtd > 0) && !(fx > 0)) erros.push('patrimonio: ha ativo em US$ e o dolar (fx) nao esta na base');

  // 2) PROVENTOS: livro -> ativo -> classe -> total, e bruto - IR = liquido por linha
  const hoje = C.dataBase;
  const livro = PC.montar({ eventos: E.eventos, movimentos: C.movimentos, creditos: C.proventosB3 || [], ativos: C.ativos, hoje });
  const tudo = { hoje, classe: 'todos', periodo: 'tudo', ativos: C.ativos, movimentos: C.movimentos };
  const X = PC.resumir(livro, tudo);
  const renda = livro.linhas.filter(l => l.qtdConfirmada && !l.amortizacao && l.liquido != null);
  fecha('proventos: recebido total (soma das linhas x resumo)', soma(renda.filter(l => l.status === 'recebido'), l => l.liquido), X.recebidoTotal, renda.length);
  fecha('proventos: a receber (soma das linhas x resumo)', soma(renda.filter(l => l.status === 'a_receber'), l => l.liquido), X.aReceber, renda.length);
  fecha('proventos: por ativo (recebido) x total', soma(X.porAtivo, x => x.recebido), X.recebidoPeriodo, X.porAtivo.length);
  fecha('proventos: por ativo (a receber) x total', soma(X.porAtivo, x => x.aReceber), X.aReceber, X.porAtivo.length);
  fecha('proventos: anunciado (soma das linhas x resumo)', soma(renda.filter(l => l.status === 'anunciado'), l => l.liquido), X.anunciado, renda.length);
  fecha('proventos: por ativo (anunciado) x total', soma(X.porAtivo, x => x.anunciado), X.anunciado, X.porAtivo.length);
  if (renda.some(l => l.status === 'a_receber' && l.dataCom >= hoje)) erros.push('proventos: linha com data-com futura em "a receber" (deveria ser "anunciado")');
  const cls = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'].map(cl => ({ cl, X: PC.resumir(livro, { ...tudo, classe: cl }) }));
  fecha('proventos: classes somadas (recebido) x total', soma(cls, c => c.X.recebidoPeriodo), X.recebidoPeriodo, cls.length);
  fecha('proventos: classes somadas (a receber) x total', soma(cls, c => c.X.aReceber), X.aReceber, cls.length);
  for (const l of renda) if (l.bruto != null && l.ir != null) fecha(`proventos: ${l.papel} ${l.dataCom || l.pagamento} bruto - IR = liquido`, l.bruto - l.ir, l.liquido, 1);
  fecha('proventos: bruto - IR = liquido (resumo)', X.brutoPeriodo - X.irPeriodo, X.liquidoComBruto, renda.length);

  // 2b) MAPA DE DIVIDENDOS: o que o mapa mostra fecha com o livro (recebido, anunciado e a receber do periodo; nada some nem aparece em dobro)
  for (const janela of ['ano', 'prox']) {
    const mp = PC.mapa(livro, { hoje, janela, ativos: C.ativos, movimentos: C.movimentos, historico: null }), jm = new Set(mp.janela.meses);
    const noMes = l => l.pagamento && jm.has(l.pagamento.slice(0, 7)) && l.qtdConfirmada && !l.amortizacao && l.liquido != null && !l.extraordinario;
    const tm = campo => soma(mp.janela.meses, m => soma(['acoes', 'fiis', 'outros'], g => mp.meses[m][g][campo]));
    fecha(`mapa (${janela}): recebido x livro`, tm('rec'), soma(livro.linhas.filter(l => noMes(l) && l.status === 'recebido'), l => l.liquido), 40);
    fecha(`mapa (${janela}): anunciado/a receber x livro`, tm('anun'), soma(livro.linhas.filter(l => noMes(l) && l.status !== 'recebido'), l => l.liquido), 40);
    fecha(`mapa (${janela}): vem ai x anunciado do resumo`, soma(mp.vemAi, v => v.subtotal), X.anunciado, 20);
    if (tm('est') !== 0) erros.push(`mapa (${janela}): estimativa sem historico (deveria ser 0)`);
  }

  // 3) RENTABILIDADE: ativos -> classe -> carteira (valor, investido, proventos, ganho), mensal e a conta refeita do zero
  const prov = livro.linhas.filter(l => l.status === 'recebido' && l.qtdConfirmada !== false && l.pagamento).map(l => ({ data: l.pagamento, papel: l.papel, valor: l.liquido }));
  const res = R.calcular({ historico: H, movimentos: C.movimentos, ativos: C.ativos, proventos: prov });
  if (!res.dias.length) { erros.push('rentabilidade: sem serie (historico vazio)'); return erros; }
  const u = a => a[a.length - 1], pa = res.porAtivo, n = pa.length;
  fecha('rentabilidade: valor (ativos x carteira)', soma(pa, x => x.valor), u(res.valor), n);
  fecha('rentabilidade: investido (ativos x carteira)', soma(pa, x => x.investido), u(res.investido), n);
  fecha('rentabilidade: proventos (ativos x carteira)', soma(pa, x => x.proventos), u(res.proventosAcum), n);
  fecha('rentabilidade: ganho (ativos x carteira)', soma(pa, x => x.ganho), u(res.ganho), n * 3);
  const pcs = Object.entries(res.porClasse);
  for (const k of ['valor', 'investido', 'proventosAcum', 'ganho']) fecha(`rentabilidade: ${k} (classes x carteira)`, soma(pcs, ([, c]) => u(c[k])), u(res[k]), pcs.length * 2);
  for (const [cl, c] of pcs) {
    const ats = pa.filter(x => x.classe === cl);
    fecha(`rentabilidade: classe ${cl} valor (ativos x classe)`, soma(ats, x => x.valor), u(c.valor), ats.length);
    fecha(`rentabilidade: classe ${cl} investido (ativos x classe)`, soma(ats, x => x.investido), u(c.investido), ats.length);
    fecha(`rentabilidade: classe ${cl} ganho (ativos x classe)`, soma(ats, x => x.ganho), u(c.ganho), ats.length * 3);
  }
  fecha('rentabilidade: aportes do mes somados x investido final', soma(res.mensal, m => m.aporteMes), u(res.investido), res.mensal.length);
  fecha('rentabilidade: mes final (valor) x carteira', u(res.mensal).valorFim, u(res.valor), 1);
  fecha('rentabilidade: mes final (ganho) x carteira', u(res.mensal).ganhoFim, u(res.ganho), 1);
  // valor refeito sem usar rentabilidade.js: qtd x ultimo fechamento do historico (x dolar do dia para ativo em US$)
  const ffill = a => { let v = null; for (let i = a.length - 1; i >= 0; i--) if (a[i] > 0) { v = a[i]; break; } return v; };
  let valor0 = 0;
  for (const x of pa) {
    const a = C.ativos.find(k => k.ticker === x.papel), s = H.precos[x.papel] || H.precos[{ BTC: 'BTCBRL' }[x.papel]];
    if (!a || !s || !(x.qtd > 0)) continue;
    valor0 += x.qtd * ffill(s) * (a.moeda === 'USD' ? ffill(H.precos.USDBRL) : 1);
  }
  fecha('rentabilidade: valor final refeito do historico (qtd x fechamento) x carteira', valor0, u(res.valor), n);
  // custo: investido de cada papel = qtd x PM da base (R$) ou soma dos lancamentos x cambio (US$); LVBI11 -> HGLG11 e custo transferido (some no par)
  const grupo = p => (p === 'LVBI11' ? 'HGLG11' : p);
  const custoBase = {};
  for (const a of C.ativos) {
    if (!(a.qtd > 0) || !res.incluidos.includes(a.ticker)) continue;
    custoBase[grupo(a.ticker)] = (custoBase[grupo(a.ticker)] || 0) + PC.custoBRL(a, C.movimentos);
  }
  const invGrupo = {}; for (const x of pa) invGrupo[grupo(x.papel)] = (invGrupo[grupo(x.papel)] || 0) + x.investido;
  // compra depois do ultimo pregao ("a confirmar", fora da serie) ja esta no PM da base: soma ao investido do papel para fechar com qtd x PM
  for (const x of res.pendentes || []) if (x.tipo !== 'incorporacao' && x.custo != null) invGrupo[grupo(x.papel)] = (invGrupo[grupo(x.papel)] || 0) + x.custo;
  for (const [p, c] of Object.entries(custoBase)) if (c != null && Number.isFinite(c)) fecha(`rentabilidade: investido de ${p} x custo da base (qtd x PM)`, invGrupo[p] || 0, c, 2);
  // PM da base x lancamentos: onde TODA compra tem preco (extrato da B3), qtd x PM tem de bater com a soma preco x qtd + taxas (folga de 1%: corretagem/emolumentos
  // entram no PM da corretora e nao nos lancamentos). PM errado na base e pego aqui, porque a escala da rentabilidade usa o proprio PM.
  const gMov = {};
  for (const m of C.movimentos) { const g = grupo(m.papel), a = C.ativos.find(k => k.ticker === m.papel); if (!a || a.moeda === 'USD') continue; (gMov[g] = gMov[g] || []).push(m); }
  for (const [g, ms] of Object.entries(gMov)) {
    const compras = ms.filter(m => m.tipo === 'compra' || !m.tipo); if (!compras.length || !compras.every(m => m.preco > 0)) continue;
    const atuais = C.ativos.filter(k => grupo(k.ticker) === g && k.qtd > 0 && k.pm > 0); if (!atuais.length) continue;
    const doPm = soma(atuais, k => k.qtd * k.pm), dosMov = soma(compras, m => m.preco * m.qtd + (+m.taxas || 0));
    if (Math.abs(doPm - dosMov) > Math.max(0.5, 0.01 * dosMov)) erros.push(`pm: ${g} qtd x PM da base R$ ${doPm.toFixed(2)} != lancamentos com preco R$ ${dosMov.toFixed(2)}`);
  }
  // todo ativo com posicao precisa estar na conta ou aparecer como "fora" com motivo (nada some em silencio)
  for (const a of C.ativos) if (a.classe !== 'caixa' && a.qtd > 0 && !res.incluidos.includes(a.ticker) && !res.fora.some(f => f.papel === a.ticker)) erros.push(`rentabilidade: ${a.ticker} tem posicao e nao esta nem em "incluidos" nem em "fora"`);
  // cada classe do resumo tem de existir na rentabilidade quando ha papel incluido dela
  for (const cl of CLASSES) if (res.incluidos.some(p => (C.ativos.find(a => a.ticker === p) || {}).classe === cl) && !res.porClasse[cl]) erros.push(`rentabilidade: classe ${cl} sem serie`);
  return erros;
}

const dados = () => ({ C: lerJson('carteira_dados.json'), H: lerJson('historico.json'), E: lerJson('proventos_eventos.json') });

test('[FC-01] patrimonio, rentabilidade e proventos fecham: ativos -> classe -> carteira (base real do repositorio)', () => {
  const erros = verificarFechamento(dados());
  assert.deepStrictEqual(erros, [], 'Contas nao fecham:\n - ' + erros.join('\n - '));
});

test('[FC-02] o verificador REPROVA quando um numero e estragado (patrimonio, proventos e rentabilidade)', () => {
  const d = dados(); d.C.resumo.classes[0].valor += 1;
  assert.ok(verificarFechamento(d).some(e => e.startsWith('patrimonio: classe')), 'valor de classe errado nao foi pego');
  const d2 = dados(); d2.C.resumo.total += 0.5;
  assert.ok(verificarFechamento(d2).some(e => e.startsWith('patrimonio: total')), 'total errado nao foi pego');
  const d3 = dados(); const a = d3.C.ativos.find(x => x.ticker === 'KNRI11'); a.pm += 10;   // PM errado: investido da rentabilidade nao fecha com a base
  assert.ok(verificarFechamento(d3).some(e => e.startsWith('pm: KNRI11')), 'PM errado nao foi pego');
  const d4 = dados(); d4.H.precos.KNRI11 = d4.H.precos.KNRI11.map(v => v * 1); d4.C.movimentos = d4.C.movimentos.filter(m => m.papel !== 'ABEV3'); // sem historico de compras: tem de ir para "fora", nunca sumir
  assert.ok(!verificarFechamento(d4).some(e => e.includes('nao esta nem em')), 'papel sem historico deveria aparecer em "fora"');
});

test('[FC-03] tolerancia: so o arredondamento passa; diferenca maior reprova', () => {
  const t = dados().C.resumo.total, n = dados().C.ativos.length;
  const d = dados(); d.C.resumo.total = t + 0.004;                        // meio centavo de folga por parcela: passa
  assert.deepStrictEqual(verificarFechamento(d).filter(e => e.startsWith('patrimonio: total')), []);
  const d2 = dados(); d2.C.resumo.total = t + 0.005 * n + 0.01;           // acima da folga de arredondamento de todas as parcelas
  assert.ok(verificarFechamento(d2).some(e => e.startsWith('patrimonio: total')));
});

module.exports = { verificarFechamento };
