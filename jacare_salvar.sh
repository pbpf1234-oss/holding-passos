#!/bin/bash
# Grava (commit + push) o jacare.json e CONFERE que chegou ao remoto. Chamado por jacare_aviso.js (JACARE_SALVAR_CMD) ANTES de avisar
# (se falhar, nao avisa) e pelo passo final do workflow. Mesmo desenho do resultados_salvar.sh.
set -euo pipefail
git config user.name "jacare-bot"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
for f in jacare.json push_inscricoes.json; do if [ -e "$f" ]; then git add -- "$f"; fi; done
rc=0; git diff --cached --quiet || rc=$?
if [ "$rc" -eq 1 ]; then git commit -q -m "Jacare: $(date -u +%Y-%m-%dT%H:%MZ)"; elif [ "$rc" -ne 0 ]; then exit "$rc"; fi
branch="$(git rev-parse --abbrev-ref HEAD)"
for i in 1 2 3 4 5 6; do
  git fetch -q origin "$branch" || true
  ahead="$(git rev-list --count "origin/${branch}..HEAD" 2>/dev/null || echo 1)"
  if [ "$ahead" = "0" ]; then exit 0; fi
  if git pull --rebase -q origin "$branch" && git push -q origin "HEAD:${branch}"; then
    git fetch -q origin "$branch" || true
    if git merge-base --is-ancestor HEAD "origin/${branch}"; then exit 0; fi
  fi
  git rebase --abort 2>/dev/null || true
  sleep $((i * 5))
done
echo "jacare_salvar: nao chegou ao remoto"; exit 1
