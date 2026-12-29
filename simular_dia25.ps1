# simular_dia25.ps1 - Simula o fechamento do dia 25 com o MESMO motor do app (motor_aporte.js) rodando em Edge headless.
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File simular_dia25.ps1 [-Aporte 50000]
# Saida: saida/simulacao_dia25.json (auditoria + compras) e saida/simulacao_dia25.md. ASCII puro; os textos vem do JS (UTF-8).
param([double]$Aporte = 50000, [switch]$Estrito, [switch]$SemOportunidade)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = New-Object Text.UTF8Encoding $false
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Edge nao encontrado (necessario para rodar o motor JS)' }
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('hpp_sim_' + [guid]::NewGuid().ToString('N')); New-Item -ItemType Directory $tmp | Out-Null
Copy-Item (Join-Path $root 'motor_aporte.js') $tmp
$dados = [IO.File]::ReadAllText((Join-Path $root 'carteira_dados.json'), $utf8)
if ($dados -match '</script') { throw 'carteira_dados.json contem </script' }
# dado de oportunidade (lucro 12m x cotacao 12m): node oportunidade_dados.js grava oportunidade.json; sem o arquivo = sem boca de jacare
$opFile = Join-Path $root 'oportunidade.json'
$opJson = if (Test-Path $opFile) { [IO.File]::ReadAllText($opFile, $utf8) } else { '{"ativos":{}}' }
if ($opJson -match '</script') { throw 'oportunidade.json contem </script' }
$js = @'
const D = JSON.parse(document.getElementById('d').textContent);
const A = __APORTE__;
const OP = JSON.parse(document.getElementById('o').textContent);
const P = MotorAporte.planoAporte({ ativos: D.ativos, classes: D.classes, fx: D.fx, settings: D.settings, aporte: A, estrito: __ESTRITO__, oportunidade: OP, semOportunidade: __SEMOP__ });
const f2 = v => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const brl = v => 'R$ ' + f2(v);
const comp = P.compras.slice().sort((a, b) => b.valor - a.valor).map(c => ({ ticker: c.a.ticker, classe: c.classe, setor: c.a.setor, nivel: c.nivel, frac: c.frac, un: c.frac ? +c.un.toFixed(6) : c.un, valor: +c.valor.toFixed(2), n1: +c.n1.toFixed(2), n2: +c.n2.toFixed(2), motivo: c.motivo, preco: c.a.preco, teto: c.a.teto, notaFinal: c.a.val && c.a.val.notaFinal, pctPos: +((((c.a.qtd || 0) * (c.a.preco || 0) * (c.a.moeda === 'USD' ? D.fx : 1)) + c.valor) / P.Tn * 100).toFixed(2) }));
const bloq = [], semAp = [];
for (const id of ['acoes', 'fiis', 'etfs']) for (const r of (P.rank[id] || [])) if (r.semAporte) semAp.push({ ticker: r.a.ticker, motivos: r.reasons }); else if (!r.ok) bloq.push({ ticker: r.a.ticker, classe: id, motivos: r.reasons });
const au = P.auditoria;
let md = '# Simulação do dia 25 — ' + (au.modo === 'estrito' ? 'MODO ESTRITO (política: sem Nível 2, sobra em caixa)' : 'motor pós-aporte em CASCATA (Níveis 0/1/2)') + '\n\n';
md += `- Patrimônio atual: **${brl(au.patrimonioAtual)}** | Aporte: **${brl(au.aporte)}** | Caixa/trânsito liberado (já incluso no patrimônio): **${brl(au.caixaLiberado)}** | **Pós-aporte: ${brl(au.patrimonioPosAporte)}**\n`;
md += `- Teto por ativo (10%): **${brl(au.tetoAtivo)}** | Teto por setor (15%): **${brl(au.tetoSetor)}** | Verba investível: ${brl(au.verbaInvestivel)} | Distribuído: **${brl(au.distribuido)}** | **Sobra não alocada: ${brl(au.sobraNaoAlocada)}**\n\n`;
md += '## Classes no pós-aporte\n\n| Classe | Hoje | Aporte | Pós-aporte | Meta | Banda |\n|---|---|---|---|---|---|\n';
for (const x of P.cl) md += `| ${x.c.nome} | ${f2(x.pct)}% | ${brl(x.apl)} | **${f2(x.posPct)}%** | ${x.c.meta}% | ${x.c.min}–${x.c.max}% |\n`;
md += '\n## Compras (Nível 1 = abaixo do teto; Nível 2 = cascata)\n\n| Ativo | Classe | Nível | Qtd | Valor | % pós | Preço | Teto | Nota Final | Motivo |\n|---|---|---|---|---|---|---|---|---|---|\n';
for (const c of comp) md += `| ${c.ticker} | ${c.classe} | ${c.nivel} | ${c.frac ? String(c.un) : c.un} | ${brl(c.valor)} | ${f2(c.pctPos)}% | ${f2(c.preco)} | ${c.teto == null ? '—' : f2(c.teto)} | ${c.notaFinal == null ? '—' : f2(c.notaFinal)} | ${c.motivo || ''} |\n`;
md += '\n## Nível 0 (bloqueio total)\n\n| Ativo | Motivos |\n|---|---|\n';
for (const b of bloq) md += `| ${b.ticker} | ${b.motivos.join('; ')} |\n`;
md += '\n## Sem novos aportes (decisão do dono, não é bloqueio por fundamento)\n\n| Ativo | Motivo |\n|---|---|\n';
for (const b of semAp) md += `| ${b.ticker} | ${b.motivos.join('; ')} |\n`;
md += '\n## Auditoria automática\n\n';
md += `- (a) Sobra não alocada: ${brl(au.sobraNaoAlocada)} ${au.sobraNaoAlocada <= 5 ? '✅' : '❌'}\n`;
md += `- (b) Maior ativo pós-aporte: ${au.maiorAtivo ? au.maiorAtivo.ticker + ' ' + f2(au.maiorAtivo.pct) + '%' : '—'} (teto 10%); violações por ativo: ${au.violacoesAtivo.length ? au.violacoesAtivo.join(', ') : 'nenhuma'} ${au.violacoesAtivo.length ? '❌' : '✅'}\n`;
md += `- (b) Maior setor pós-aporte: ${au.maiorSetor ? au.maiorSetor.setor + ' ' + f2(au.maiorSetor.pct) + '%' : '—'} (teto 15%); violações por setor: ${au.violacoesSetor.length ? au.violacoesSetor.join(', ') : 'nenhuma'} ${au.violacoesSetor.length ? '❌' : '✅'}\n`;
md += `- (c) FIIs com nota e preço-teto: ${au.fiisComNotaETeto}; ETFs com nota e preço: ${au.etfsComNotaEPreco}\n`;
if (au.papel) { md += `- Papel dentro dos FIIs: R$ ${f2(au.papel.valorPosAporte)} de R$ ${f2(au.papel.fiisPosAporte)} = ${f2(au.papel.pctDosFiis)}% (limite ${au.papel.limitePct}%) ${au.papel.ok ? '✅' : '❌'}\n`; }
if (au.etfsDivisao) { md += '- ETFs (divisão fixa, cota inteira): ' + au.etfsDivisao.itens.map(i => `${i.ticker} ${brl(i.comprado)} (${f2(i.pctReal)}% x alvo ${f2(i.pctAlvo)}%)`).join(' · ') + '\n'; }
if (au.oportunidade) { md += '- Oportunidade: ' + (au.oportunidade.ativos.length ? au.oportunidade.ativos.map(x => `${x.ticker} ${f2(x.forca)}`).join(', ') : 'nenhuma') + (au.oportunidade.descartadas && au.oportunidade.descartadas.length ? ' | descartadas: ' + au.oportunidade.descartadas.map(x => x.ticker).join(', ') : '') + '\n'; }
if (au.origemOportunidade) { md += '- ' + au.origemOportunidade + '\n'; }
md += `- Níveis (0/1/2/sem aporte): ` + au.niveis.map(n => n.ticker + ' ' + n.nivel).join(', ') + '\n';
md += `- Compras em ativo de Nível 0: ${au.nivel0Comprado.length ? au.nivel0Comprado.join(', ') + ' ❌' : 'nenhuma ✅'}\n`;
const out = { auditoria: au, bandas: au.bandas, classes: P.cl.map(x => ({ id: x.c.id, nome: x.c.nome, meta: x.c.meta, hoje: +x.pct.toFixed(2), aporte: +x.apl.toFixed(2), pos: +x.posPct.toFixed(2) })), compras: comp, nivel0: bloq, semAporte: semAp, notas: P.notas, md };
const pre = document.createElement('pre'); pre.id = 'res'; pre.textContent = JSON.stringify(out); document.body.appendChild(pre);
'@
$js = $js.Replace('__APORTE__', $Aporte.ToString([Globalization.CultureInfo]::InvariantCulture)).Replace('__ESTRITO__', $(if ($Estrito) { 'true' } else { 'false' })).Replace('__SEMOP__', $(if ($SemOportunidade) { 'true' } else { 'false' }))
$suf = $(if ($Estrito) { '_estrito' } else { '' })
$html = "<!DOCTYPE html><html><head><meta charset=`"utf-8`"></head><body><script type=`"application/json`" id=`"d`">$dados</script><script type=`"application/json`" id=`"o`">$opJson</script><script src=`"motor_aporte.js`"></script><script>try{`r`n$js`r`n}catch(e){var p=document.createElement('pre');p.id='res';p.textContent=JSON.stringify({erro:String(e)+' '+e.stack});document.body.appendChild(p)}</script></body></html>"
[IO.File]::WriteAllText((Join-Path $tmp 'index.html'), $html, $utf8)
$outF = Join-Path $tmp 'dom.html'
$url = 'file:///' + ($tmp -replace '\\', '/') + '/index.html'
Start-Process -FilePath $edge -ArgumentList '--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=8000', '--dump-dom', $url -RedirectStandardOutput $outF -Wait -WindowStyle Hidden
$dom = [IO.File]::ReadAllText($outF, $utf8)
$m = [regex]::Match($dom, '(?s)<pre id="res">(.*?)</pre>')
if (-not $m.Success) { throw 'motor nao retornou resultado (veja o Edge)' }
$json = [Net.WebUtility]::HtmlDecode($m.Groups[1].Value)
$o = $json | ConvertFrom-Json
if ($o.erro) { throw ('erro no motor JS: ' + $o.erro) }
if (-not (Test-Path (Join-Path $root 'saida'))) { New-Item -ItemType Directory (Join-Path $root 'saida') | Out-Null }
[IO.File]::WriteAllText((Join-Path $root ('saida\simulacao_dia25' + $suf + '.json')), $json, $utf8)
[IO.File]::WriteAllText((Join-Path $root ('saida\simulacao_dia25' + $suf + '.md')), [string]$o.md, $utf8)
Remove-Item $tmp -Recurse -Force
$au = $o.auditoria
"Pos-aporte {0:N2} | distribuido {1:N2} | sobra {2:N2} | maior ativo {3} {4}% | maior setor {5} {6}% | viol.ativo {7} | viol.setor {8} | FIIs {9} | ETFs {10} | nivel0 comprado {11}" -f $au.patrimonioPosAporte, $au.distribuido, $au.sobraNaoAlocada, $au.maiorAtivo.ticker, $au.maiorAtivo.pct, $au.maiorSetor.setor, $au.maiorSetor.pct, @($au.violacoesAtivo).Count, @($au.violacoesSetor).Count, $au.fiisComNotaETeto, $au.etfsComNotaEPreco, @($au.nivel0Comprado).Count
