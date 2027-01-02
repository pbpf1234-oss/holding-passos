'use strict';
// valuation_v2_motor.js - motor de LIVRO (clean surplus) do valuation v2. PROTOTIPO EM PARALELO, sem IO, sem gravar nada.
// Um so motor para acoes e bancos/seguradoras: o PL por acao evolui por B_t = B_(t-1) x (1+g_t); lucro NI_t = ROE_t x B_t;
// reinvestimento = B_t - B_(t-1); fluxo disponivel FCFE_t = NI_t - reinvestimento; lucro residual RI_t = NI_t - Ke x B_(t-1).
// Identidade contabil (testada): B0 + soma VP(RI) + VP(VT_RI) = soma VP(FCFE) + VP(VT_FCFE). Taxas SEMPRE nominais (Ke nominal, g nominal).

// Toda constante do metodo fica AQUI, com nome (nenhuma taxa escondida no codigo). Mudar um valor muda o resultado (teste).
const PARAMETROS = {
  horizonte: 10,            // anos explicitos
  anoFimPlato: 5,           // ROE e g ficam no nivel inicial ate este ano e convergem linearmente ate o horizonte
  roePiso: 0.06,            // piso do ROE sustentavel (abaixo disso o ativo destroi valor e a conta vira artefato)
  roeTetoNaoFinanceira: 0.30,
  gMax: 0.04,               // limite rigido do motor atual
  folgaGxRoe: 0.005,        // g terminal precisa ficar 0,5 p.p. abaixo do ROE terminal
  pessLucro: 0.85,          // pessimista: ROE x 0,85 (equivale a lucro -15%)
  pessKeMais: 0.01, pessGMenos: 0.01, pessGiFator: 0.5,
  otimLucro: 1.10, otimKeMenos: 0.005, otimGMais: 0.005, otimGiFator: 1.25, otimTetoCiclica: 1.30,
  margemMax: 0.35,
  dispAddon5: 0.8, dispAddon10: 1.5   // dispersao (otim-pess)/base que acrescenta 5 ou 10 p.p. de margem
};

function defaults(p) { return { ...PARAMETROS, ...(p || {}) }; }

// Caminho de g e ROE por ano: automatico (plato + convergencia) e, se houver projecao individual do Comitê, ela manda por campo.
// override = { anos: [ { g?, roe?, reinvestimento? (R$/acao), fcfe? (R$/acao) } ... ] } (1 item por ano; campo ausente = automatico)
function caminho(o, par) {
  const N = par.horizonte, out = [];
  for (let t = 1; t <= N; t++) {
    const w = t <= par.anoFimPlato ? 0 : (t - par.anoFimPlato) / (N - par.anoFimPlato);
    const ov = (o.override && o.override.anos && o.override.anos[t - 1]) || {};
    out.push({ t, g: ov.g != null ? ov.g : o.gi + (o.g - o.gi) * w, roe: ov.roe != null ? ov.roe : o.roeY + (o.roeT - o.roeY) * w, ovReinv: ov.reinvestimento, ovFcfe: ov.fcfe, manual: Object.keys(ov).length > 0 });
  }
  return out;
}

// o = { vpa, roeY, roeT, ke, gi, g, override?, parametros? }  ->  { valor, linhas, vt, pvVt, pvFluxos, pesoVt, riValor, auditoria }
function livro(o) {
  const par = defaults(o.parametros), N = par.horizonte, ke = o.ke, gT = o.g;
  const cam = caminho(o, par), linhas = []; let B = o.vpa, pvF = 0, pvRI = 0;
  for (const c of cam) {
    const B0 = B, B1 = B0 * (1 + c.g), ni = c.roe * B1;
    const reinv = c.ovReinv != null ? c.ovReinv : B1 - B0;
    const fcfe = c.ovFcfe != null ? c.ovFcfe : ni - reinv;
    const fd = 1 / Math.pow(1 + ke, c.t), ri = ni - ke * B0;
    pvF += fcfe * fd; pvRI += ri * fd; B = B1;
    linhas.push({ ano: c.t, lucro: ni, g: c.g, roe: c.roe, plInicio: B0, plFim: B1, reinvestimento: reinv, fcfe, taxa: ke, fatorDesconto: fd, vp: fcfe * fd, lucroResidual: ri, manual: c.manual });
  }
  const niT = o.roeT * B * (1 + gT), reinvT = gT * B, fcfeT = niT - reinvT, riT = niT - ke * B;
  const vt = fcfeT / (ke - gT), fdN = 1 / Math.pow(1 + ke, N), pvVt = vt * fdN;
  const valor = pvF + pvVt;
  const riValor = o.vpa + pvRI + (riT / (ke - gT)) * fdN;   // mesmo valor pelo caminho do lucro residual (identidade)
  return { valor, linhas, vt, pvVt, pvFluxos: pvF, pesoVt: valor > 0 ? pvVt / valor : null, riValor, terminal: { lucro: niT, reinvestimento: reinvT, fcfe: fcfeT, g: gT, roe: o.roeT, taxaReinvestimento: gT / o.roeT }, auditoria: auditar(o, par, valor, pvVt) };
}

// Auditoria matematica da perpetuidade (item 3 do complemento do dono): devolve lista de avisos; vazia = sem achado.
function auditar(o, par, valor, pvVt) {
  const a = [], ke = o.ke, gT = o.g;
  if (!(ke > gT + 0.02)) a.push('Ke menos g terminal menor que 2 p.p.: valor terminal explode');
  if (gT > par.gMax + 1e-9) a.push('g terminal acima do limite do motor');
  if (o.ipcaLongo != null && gT > o.ipcaLongo + 1e-9) a.push('g nominal acima da inflacao longa: crescimento real positivo para sempre');
  if (o.ipcaLongo != null && gT < o.ipcaLongo - 0.015) a.push('g nominal bem abaixo da inflacao longa: receita real cai para sempre');
  if (!(o.roeT > gT + par.folgaGxRoe - 1e-9)) a.push('ROE terminal nao cobre g terminal (reinvestimento acima de 100%)');
  if (o.roeT < ke - 1e-9 && gT > 0) a.push('ROE terminal abaixo do Ke: crescer destroi valor (g menor aumenta o valor)');
  if (valor > 0 && pvVt / valor > 0.85) a.push('valor terminal responde por mais de 85% do valor');
  return a;
}

// g sustentavel (referencia para validar projecoes, NAO regra): g = ROE x (1 - payout)
function gSustentavel(roe, payout) { return payout == null ? null : roe * (1 - payout); }

module.exports = { PARAMETROS, livro, caminho, auditar, gSustentavel, defaults };
