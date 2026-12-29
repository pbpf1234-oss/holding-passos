'use strict';
/* simulacao_oportunidade.js - antes x depois do motor de aporte por oportunidade (Prumo, 29/12/2026).
 * ANTES = motor_aporte.js do commit HEAD (git show HEAD:motor_aporte.js); DEPOIS = motor_aporte.js da pasta + oportunidade.json.
 * Uso: node simulacao_oportunidade.js  -> grava pareceres/motor_oportunidade/simulacao.md
 */
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const R = __dirname, lerJ = f => JSON.parse(fs.readFileSync(path.join(R, f), 'utf8'));
const tmp = path.join(os.tmpdir(), 'motor_antes_' + process.pid + '.js');
fs.writeFileSync(tmp, cp.execSync('git show HEAD:motor_aporte.js', { cwd: R, maxBuffer: 1 << 26 }));
const antes = require(tmp).planoAporte, depois = require('./motor_aporte.js').planoAporte;
const D = lerJ('carteira_dados.json'), O = lerJ('oportunidade.json');
const f2 = v => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), brl = v => 'R$ ' + f2(v);
const clone = x => JSON.parse(JSON.stringify(x));
const inp = (ativos, A, extra) => Object.assign({ ativos: clone(ativos), classes: D.classes, fx: D.fx, settings: D.settings, aporte: A }, extra || {});
let md = '';
const w = s => { md += s + '\n'; };

w('# Simulação antes × depois — motor de aporte por oportunidade (Prumo, Fase 5, 29/12/2026)');
w('');
w(`Base: \`carteira_dados.json\` (versão ${D.versao || D.geradoEm || '—'}, dataBase ${D.dataBase || '—'}), dólar ${f2(D.fx)}. Dado de oportunidade: \`oportunidade.json\` (${O.versao}), com \`oportunidade_ajustes.json\` (lucro recorrente oficial de EGIE3, PSSA3 e BBDC3, só de 9 meses: não dispara jacaré; e cobertura RECORRENTE oficial dos FIIs).`);
w('**Antes** = `motor_aporte.js` do commit atual (HEAD): meta da classe + peso por qualidade, sem oportunidade. **Depois** = motor novo da Fase 5. Mesma base, mesmo aporte, caixa liberado igual. Gerado por `node simulacao_oportunidade.js`.');
w('');
w('## Regra aplicada (resumo, já com as correções do 06 e do Esquadro, Fases 3 a 5)');
w('1. **Piso:** classe que ficaria abaixo do mínimo da banda recebe primeiro o que falta.');
w('2. **Meta:** o resto completa as metas.');
w('3. **Oportunidade:** classe com ativo em oportunidade pode passar da meta até o **máximo da banda**; o peso do ativo é multiplicado por `1 + 3 × força`.');
w('   - **Desconto de ação:** preço ≤ 95% do preço-teto do Comitê (força = desconto ÷ 30%, máx. 1).');
w('   - **Desconto de FII (mais duro):** P/VP ≤ 0,90 **e** cobertura **recorrente oficial** do rendimento ≥ 90% (bloco `fiis` de `oportunidade_ajustes.json`, com fonte e página; o campo `cobertura` do `carteira_dados.json` mede o resultado total e **não conta**; estimativa própria ou piso de guidance também não) (força × (cobertura − 80) ÷ 20, máx. 1). P/VP < 0,75 limita a força a 0,50 (pode ser risco, não desconto); `consenso.risco` = alto limita a 0,30. Sem cobertura recorrente oficial gravada ou abaixo de 90% = sem oportunidade.');
w('   - **Boca de jacaré (só ações), mais dura:** lucro **recorrente** +10% ou mais, **na janela de 12 meses contra 12 meses (4 trimestres × 4; ajuste de 9M26 × 9M25 não dispara, só veta se o recorrente parcial não mostra alta)**, e cotação 12 meses −10% ou menos (ajustada por proventos também negativa). Com EBIT: o EBIT precisa subir pelo menos metade do que sobe o lucro (nunca negativo). Sem EBIT (banco/seguradora): só com lucro recorrente oficial gravado. Com diluição: lucro **por ação**. O lucro do último trimestre não pode ser negativo. Força = (lucro − cotação) ÷ 60%, vezes o fator oficial de penalidade (ex.: crédito do banco piorando).');
w('   - **Combinação:** força final = **maior** entre desconto e jacaré **+ 25% da menor** (máx. 1). Hoje nenhum ativo tem as duas ao mesmo tempo (BBDC3 tinha 0,42 na Fase 3 = 0,35 + 25% × 0,27; sem a janela de 12 meses o jacaré saiu e ficou só o desconto, 0,35).');
w('   - **Gradual:** o ativo em oportunidade sobe no máximo **2/3 do espaço até o teto** por aporte (o terço final fica para o aporte seguinte), nunca abaixo do que compraria sem oportunidade. Motivo do 2/3: duas ou três rodadas para chegar ao teto, sem concentrar uma ação de 5 papéis em 100% do teto de uma vez, e sem tirar o que o motor antigo já compraria.');
w('4. **Rótulo honesto:** a compra só leva "oportunidade" se subiu contra o mesmo plano sem oportunidade; se ficou igual ou caiu, leva "completar a meta".');
w('5. **Não mudam:** Quarentena = R$ 0,00, Papel com P/VP > 1,00, pesos fixos 20/12/68 (cota inteira), SPHQ/VOO sem aporte, teto por ativo/setor, Papel ≤ 40%, última gota, modo estrito, base pós-aporte.');
w('');

function resumoOp(p) {
  const au = p.auditoria.oportunidade;
  return au.ativos.map(a => `| ${a.ticker} | ${f2(a.forca)} | ${a.texto} |`).join('\n');
}
w('## Oportunidades encontradas hoje (dado oficial já gravado)');
{
  const p = depois(inp(D.ativos, 50000, { oportunidade: O })), au = p.auditoria.oportunidade;
  w('| Ativo | Força | Por quê |\n|---|---|---|');
  for (const a of au.ativos.slice().sort((x, y) => y.forca - x.forca)) w(`| ${a.ticker} | ${f2(a.forca)} | ${a.texto} |`);
  w('');
  w('**Não entram (descartadas pela regra nova):**');
  for (const d of au.descartadas) w(`- ${d.ticker}: ${d.motivo}`);
  const j = O.ativos, nota = t => j[t] ? `lucro ${j[t].lucro.recorrenteOficial ? 'recorrente' : 'CVM'} ${j[t].lucro.variacao != null ? (j[t].lucro.variacao * 100).toFixed(1).replace('.', ',') + '%' : 'n/d'}${j[t].lucro.janela ? ' (' + j[t].lucro.janela + ')' : ''}, último trimestre ${j[t].lucro.ultimoTrimestre ? (j[t].lucro.ultimoTrimestre.variacao * 100).toFixed(1).replace('.', ',') + '%' : 'n/d'}` : t;
  w('- EGIE3 (falso sinal da Fase 2): CVM ' + (j.EGIE3.lucro.variacao * 100).toFixed(1).replace('.', ',') + '% (ganho único do UBP); recorrente oficial 9M +3,8% (por ação −2,7%) só veta; EBIT sobe só 2,3%; sem sinal.');
  w('- PSSA3: recorrente oficial 9M +0,6% e último trimestre −14,3% só veta; sem sinal.');
  w('- BBDC3: recorrente 9M26 × 9M25 = +15,6%, mas o 4T25 e o 4T24 recorrentes não estão nos relatórios lidos: **sem 12 meses completos, sem boca de jacaré**; fica só o desconto sobre o preço-teto (força 0,35).');
  w('- Falsos sinais barrados desde a Fase 2: BBAS3 (lucro −14,1%), SAPR4 (−76,0%), KLBN4 (−96,0%), VALE3 (−92,8%); CMIG4 (lucro +37,2% mas cotação só −2,9%).');
}
w('');
w('> **De onde sai o dinheiro da oportunidade (uma frase para o dono):** do que sobra de espaço nas classes que ficam abaixo da meta, mas dentro da banda (Renda Fixa, Bitcoin e Internacional): elas recebem um pouco menos que a meta cheia e o que foi poupado vai para FIIs/ações com oportunidade, sem passar do máximo da banda.');
w('');

function cenario(titulo, ativos, A, extra) {
  const base = inp(ativos, A), a = antes(inp(ativos, A)), d = depois(inp(ativos, A, Object.assign({ oportunidade: O }, extra || {})));
  w('---'); w('');
  w('## ' + titulo); w('');
  w(`Patrimônio pós-aporte ${brl(d.auditoria.patrimonioPosAporte)} · verba investível ${brl(d.auditoria.verbaInvestivel)} (aporte + caixa/trânsito liberado) · distribuído antes ${brl(a.gasto)} / depois ${brl(d.gasto)} · sobra antes ${brl(Math.abs(a.sobra) < 0.005 ? 0 : a.sobra)} / depois ${brl(Math.abs(d.sobra) < 0.005 ? 0 : d.sobra)}.`); w('');
  w('### Por classe (pós-aporte)'); w('');
  w('| Classe | Meta | Banda | Hoje | Antes | Depois | Aporte antes | Aporte depois |\n|---|---|---|---|---|---|---|---|');
  for (const x of d.cl) { if (x.c.id === 'caixa') continue; const y = a.cl.find(z => z.c.id === x.c.id); w(`| ${x.c.nome} | ${x.c.meta}% | ${x.c.min}–${x.c.max}% | ${f2(x.pct)}% | ${f2(y.posPct)}% | **${f2(x.posPct)}%** | ${brl(y.apl)} | ${brl(x.apl)} |`); }
  w(''); w('### Por ativo'); w('');
  w('| Ativo | Classe | Nível | Antes | Depois | Δ | Motivo (depois) |\n|---|---|---|---|---|---|---|');
  const ids = new Set([...a.compras, ...d.compras].map(c => c.a.id)), val = (p, id) => (p.compras.find(c => c.a.id === id) || { valor: 0 }).valor;
  const nivel = Object.fromEntries(d.auditoria.niveis.map(n => [n.ticker, n.nivel]));
  const linhas = [...ids].map(id => { const c = d.compras.find(x => x.a.id === id) || a.compras.find(x => x.a.id === id); return { c, antes: val(a, id), depois: val(d, id), motivo: (d.compras.find(x => x.a.id === id) || {}).motivo || 'sem compra no plano novo (cota inteira não coube ou meta já atendida)' }; }).sort((x, y) => Math.abs(y.depois - y.antes) - Math.abs(x.depois - x.antes) || y.depois - x.depois);
  for (const l of linhas) { const dl = l.depois - l.antes; w(`| ${l.c.a.ticker} | ${l.c.classe} | ${nivel[l.c.a.ticker] ?? '—'} | ${brl(l.antes)} | ${brl(l.depois)} | ${dl >= 0 ? '+' : '−'}${f2(Math.abs(dl))} | ${l.motivo} |`); }
  const au = d.auditoria;
  w(''); w('### Auditoria (depois)'); w('');
  w(`- Maior ativo: ${au.maiorAtivo.ticker} ${f2(au.maiorAtivo.pct)}% · maior setor: ${au.maiorSetor.setor} ${f2(au.maiorSetor.pct)}%`);
  { const comprados = new Set(d.compras.map(c => c.a.ticker)), setC = new Set(d.compras.map(c => c.a.setor));
    const vA = au.violacoesAtivo.filter(v => comprados.has(v.split(' ')[0])), vA0 = au.violacoesAtivo.filter(v => !comprados.has(v.split(' ')[0])), vS = au.violacoesSetor.filter(v => setC.has(v.replace(/ [\d.]+%$/, ''))), vS0 = au.violacoesSetor.filter(v => !vS.includes(v));
    w(`- Violações de teto por compra do motor: ativo ${vA.length ? vA.join(', ') : 'nenhuma'}; setor ${vS.length ? vS.join(', ') : 'nenhuma'}` + (vA0.length || vS0.length ? ` (excesso que já existia antes do aporte e não recebeu compra: ${[...vA0, ...vS0].join(', ')})` : '')); }
  w(`- Classes acima do máximo da banda: ${au.bandas.filter(b => b.estourouMax).map(b => b.id).join(', ') || 'nenhuma'}; acima da meta: ${au.bandas.filter(b => b.acimaDaMeta).map(b => b.id + ' ' + f2(b.posPct) + '%').join(', ') || 'nenhuma'}`);
  w(`- Papel dentro dos FIIs: ${brl(au.papel.valorPosAporte)} de ${brl(au.papel.fiisPosAporte)} = **${f2(au.papel.pctDosFiis)}%** (limite ${au.papel.limitePct}%) ${au.papel.ok ? '✅' : '❌'}`);
  w(`- Compras em Nível 0: ${au.nivel0Comprado.length ? au.nivel0Comprado.join(', ') : 'nenhuma'}; ativos em Nível 0 no plano: ${au.niveis.filter(n => n.nivel === 0).map(n => n.ticker).join(', ') || 'nenhum'}; Nível 1: ${au.niveis.filter(n => n.nivel === 1).length}; Nível 2: ${au.niveis.filter(n => n.nivel === 2).length}; sem aporte (decisão do dono): ${au.niveis.filter(n => n.nivel === 'sem aporte').map(n => n.ticker).join(', ')}`);
  if (au.etfsDivisao) { w(`- ETFs (divisão fixa 20/12/68, ${au.etfsDivisao.regra}):`); for (const i of au.etfsDivisao.itens) w(`  - ${i.ticker}: ${brl(i.comprado)} = ${f2(i.pctReal)}% (alvo ${f2(i.pctAlvo)}%), diferença ${i.diferenca >= 0 ? '+' : '−'}${f2(Math.abs(i.diferenca))}, cota ${brl(i.cota)} ${i.dentroDeUmaCota ? '✅' : '❌'}`); }
  const opc = d.compras.filter(c => c.oportunidadeAumentou), semMud = d.compras.filter(c => c.oportunidade && !c.oportunidadeAumentou);
  w(`- Compras que **subiram** por oportunidade: ${opc.length ? opc.map(c => c.a.ticker + ' +' + f2(c.deltaOportunidade)).join(', ') : 'nenhuma'}; com oportunidade mas sem aumento (rótulo "completar a meta"): ${semMud.map(c => c.a.ticker).join(', ') || 'nenhuma'}`);
  if (au.origemOportunidade) w('- ' + au.origemOportunidade);
  w(`- Sobra: ${brl(au.sobraNaoAlocada)}`);
  return d;
}

cenario('Aporte de R$ 50.000,00', D.ativos, 50000);
cenario('Aporte de R$ 5.000,00', D.ativos, 5000);
// cenario hipotetico em que o piso age: Renda Fixa cai pela metade (ex.: marcacao a mercado), ficando abaixo do minimo da banda
const hip = clone(D.ativos); for (const a of hip) if (a.classe === 'tesouro') a.qtd = (a.qtd || 0) * 0.4;
w('');
w('> **Cenário hipotético para mostrar o piso agindo:** a base real não tem classe abaixo do mínimo da banda, então aqui a posição da Renda Fixa foi multiplicada por 0,4 (como se o Tesouro tivesse caído). Só para a simulação; nada é gravado.');
cenario('Aporte de R$ 300,00 com a Renda Fixa abaixo do piso (hipotético)', hip, 300);

w('');
w('---'); w('');
w('## O que mudou desde a Fase 2 (resposta ao 06 e ao Esquadro)');
w('| Ponto | Antes (Fase 2) | Agora |');
w('|---|---|---|');
w('| EGIE3 | boca de jacaré +29,7% (ganho único do UBP de R$ 1.268 mi); força 0,77; ia a 4,47% do teto de 4,5% | lucro ajustado oficial +3,8% (9M26 × 9M25) e por ação −2,7%; sem sinal; EBIT precisa acompanhar o lucro |');
w('| PSSA3 | jacaré +14,9% (reversão de imposto de R$ 185 mi); força 0,52; ia a 3,99% de 4% | recorrente oficial +0,6% e último trimestre −14,3%; sem sinal |');
w('| BBDC3 | jacaré +22,7% (contábil) e força 0,74; ia a 100% do teto | Fase 3: recorrente 9M +15,6% com força 0,42; **Fase 5: janela de 9 meses não vale, sem jacaré; só o desconto sobre o preço-teto (0,35)**, sobe no máximo 2/3 do espaço |');
w('| FIIs só pelo P/VP | JSRE11 1,00, RBVA11 0,90, HSLG11 0,90, HGRE11 0,87 | Fase 5: só cobertura **recorrente oficial** ≥ 90%: HGCR11 96% entra; HSLG11 (114%) fica fora pelo risco alto no consenso (06, fase final); HGRE11 89%, HGLG11 88%, PMLL11 86%, HGBS11 84%, RBVA11 75% ficam fora; JSRE11 (relatório não separa o recorrente) e XPML11 (piso de guidance, não número divulgado) sem dado = sem oportunidade |');
w('| Rótulo | 19 FIIs "oportunidade" mesmo sem mudar a compra | só onde a compra subiu |');
w('| Passo | BBDC3, PSSA3, EGIE3 a 100% do teto de uma vez | 2/3 do espaço até o teto por aporte |');
w('| Orçamento dos ETFs | — | **O orçamento da classe Internacional vem antes da meia cota:** a soma dos três ETFs nunca passa da verba da classe, mesmo quando uma cota isolada caberia na tolerância de meia cota (aporte de R$ 5.000: a 2ª cota do GOLD11 deixaria GOLD11 R$ 9,00 acima do alvo, dentro da meia cota de R$ 21,18, mas levaria os três a R$ 1.358,21 contra R$ 1.337,03 da classe). A divisão 20/12/68 é alvo; a cota inteira e o orçamento fecham o resto. |');
w('| ETFs | desvio de até R$ 6,20 sem explicação | auditoria mostra fatia real × alvo; cota inteira, diferença sempre abaixo de uma cota do maior ETF do grupo |');
w('| Auditoria | sem nível por ativo e sem subtotal do Papel | `auditoria.niveis`, `auditoria.papel`, `auditoria.etfsDivisao`, `auditoria.oportunidade.descartadas` |');
fs.writeFileSync(path.join(R, 'pareceres', 'motor_oportunidade', 'simulacao.md'), md, 'utf8');
try { fs.unlinkSync(tmp); } catch (e) { /* ok */ }
console.log('simulacao.md gravada (' + md.length + ' bytes)');
