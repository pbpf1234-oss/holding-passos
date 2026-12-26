#!/bin/bash
# Grava (commit + push) o estado dos proventos e CONFERE que chegou ao remoto.
# Chamado pelo robo (PROVENTOS_SALVAR_CMD) com PROVENTOS_FASE=reserva (ANTES de qualquer POST ao ntfy: se falhar, o robo nao envia nada)
# e PROVENTOS_FASE=desfecho (depois dos envios); e pelo passo final do workflow (PROVENTOS_FASE=final).
set -euo pipefail
fase="${PROVENTOS_FASE:-estado}"
git config user.name "proventos-bot"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
for f in proventos_eventos.json proventos_envios.json proventos_conferencia_estado.json; do
  if [ -f "$f" ]; then git add -- "$f"; fi
done
rc=0; git diff --cached --quiet || rc=$?
if [ "$rc" -eq 1 ]; then
  git commit -q -m "Proventos (${fase}): $(date -u +%Y-%m-%dT%H:%MZ)"
elif [ "$rc" -ne 0 ]; then
  echo "salvar(${fase}): git diff falhou (codigo $rc)"; exit "$rc"
fi
branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" = "HEAD" ]; then echo "salvar(${fase}): checkout sem branch"; exit 1; fi
ok=0
for i in 1 2 3 4 5 6; do
  # commits locais a frente do remoto contam mesmo sem diff no indice (push de rodada anterior que falhou)
  git fetch -q origin "$branch" || true
  ahead="$(git rev-list --count "origin/${branch}..HEAD" 2>/dev/null || echo 1)"
  if [ "$ahead" = "0" ]; then ok=1; break; fi
  if git pull --rebase -q origin "$branch" && git push -q origin "HEAD:${branch}"; then
    git fetch -q origin "$branch" || true
    if git merge-base --is-ancestor HEAD "origin/${branch}"; then ok=1; break; fi
  fi
  git rebase --abort 2>/dev/null || true
  sleep $(( i * 4 + RANDOM % 6 ))
done
if [ "$ok" != 1 ]; then echo "salvar(${fase}): commit NAO chegou ao remoto apos 6 tentativas"; exit 1; fi
echo "salvar(${fase}): ok"
