'use strict';
// Roda na Action push_inscricao.yml: recebe do app o pedido cifrado (inscrever / cancelar / teste) e grava a lista de
// aparelhos em push_inscricoes.json (cifrada com LANC_KEY). Na inscricao e no teste, manda na hora um aviso de confirmacao.
// Repositorio PUBLICO = log publico: so categorias e contagens. Nunca endpoint, chave ou aparelho.
// Uso: PUSH_MSG=HPP1... LANC_KEY=... VAPID_PRIVATE=... node push_inscricao.js
const path = require('node:path');
const Canal = require('./lanc_canal.js');
const WP = require('./webpush.js');

const ARQ = path.join(__dirname, 'push_inscricoes.json');
const SUJEITO = 'https://pbpf1234-oss.github.io/holding-passos/';
const MAX_APARELHOS = 5;
const reAparelho = /^[A-Za-z0-9_-]{8,32}$/;

function pedidoValido(p, agora = Date.now()) {
  if (!p || p.tipo !== 'push' || !['inscrever', 'cancelar', 'teste'].includes(p.acao) || !reAparelho.test(String(p.aparelho || ''))) return false;
  const em = Date.parse(p.em); if (!(Math.abs(agora - em) < 48 * 3600e3)) return false;   // pedido velho reaproveitado: recusa
  return p.acao === 'cancelar' || WP.inscricaoValida(p.sub);
}

// lista nova a partir do pedido (funcao pura, testada)
function aplicarPedido(lista, p) {
  const resto = lista.filter(x => x.aparelho !== p.aparelho && x.sub.endpoint !== (p.sub && p.sub.endpoint));
  if (p.acao === 'cancelar') return resto;
  return [{ aparelho: p.aparelho, sub: { endpoint: p.sub.endpoint, keys: { p256dh: p.sub.keys.p256dh, auth: p.sub.keys.auth } }, em: p.em }, ...resto].slice(0, MAX_APARELHOS);
}

async function main(env = process.env, opt = {}) {
  const { PUSH_MSG: msg, LANC_KEY: chave, VAPID_PRIVATE: priv } = env;
  const log = opt.log || console.log, arq = opt.arquivo || ARQ;
  if (!chave) { log('::error::LANC_KEY ausente nos secrets.'); return 1; }
  const p = await Canal.decifrarObj(String(msg || '').trim(), chave);
  if (!pedidoValido(p, opt.agora)) { log('::error::Pedido recusado (cifra, formato, aparelho ou data).'); return 1; }
  const antes = await WP.lerInscricoes(arq, chave);
  let lista = p.acao === 'teste' ? antes : aplicarPedido(antes, p);
  if (p.acao !== 'cancelar') {
    if (!priv || !Canal.VAPID_PUB) { log('::warning::Chave VAPID ainda nao configurada: inscricao gravada, aviso de teste nao enviado.'); }
    else {
      const alvo = p.acao === 'teste' ? (lista.find(x => x.aparelho === p.aparelho) || { sub: p.sub }) : lista[0];
      try {
        const r = await WP.enviar(alvo.sub, { title: 'Holding Paulo Passos', body: p.acao === 'teste' ? 'Teste: os avisos do app estão chegando neste celular.' : 'Avisos do app ligados neste celular. Relatórios e análises vão chegar aqui.', tag: 'hpp-push-teste' },
          { pub: Canal.VAPID_PUB, priv, sujeito: SUJEITO, fetchFn: opt.fetch });
        log('Aviso de confirmacao: ' + r);
        if (r === 'expirada') lista = lista.filter(x => x !== alvo);
      } catch (e) { log('::warning::Aviso de confirmacao falhou (' + String(e.message).replace(/https?:\S+/g, '[url]') + ').'); }
    }
  }
  const mudou = JSON.stringify(lista) !== JSON.stringify(antes);
  if (mudou) await WP.gravarInscricoes(arq, chave, lista);
  log(`Pedido: ${p.acao} | aparelhos: ${antes.length} -> ${lista.length}${mudou ? '' : ' (sem mudanca)'}`);
  return 0;
}

if (require.main === module) main().then(c => { process.exitCode = c; }, () => { console.error('Falha inesperada no pedido de aviso do app.'); process.exitCode = 1; });
module.exports = { pedidoValido, aplicarPedido, main };
