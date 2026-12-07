# Migracao para o notebook novo

## O que ja esta pronto
- Todo o codigo e dados do projeto estao no GitHub (pbpf1234-oss/holding-passos).
- `Desktop\Migracao_Holding.zip` (19 MB): o que o GitHub NAO tem (papeis dos agentes 07/08/09, estado do Maestri, memoria do Claude, pareceres antigos, configs). **Sem senhas/tokens.**

## NO COMPUTADOR ANTIGO (agora)
1. Se mexer em algo, `git push` antes. Depois rode de novo: `powershell -ExecutionPolicy Bypass -File migracao\exportar_no_pc_antigo.ps1`
2. Copie `Migracao_Holding.zip` para pendrive ou seu Drive pessoal.
3. Deixe o PC antigo ligado ate o novo funcionar (os robos 10h15 e 18h30 rodam la; nao rode nos dois ao mesmo tempo).

## NO COMPUTADOR NOVO
1. Instale o app **Maestri** e entre com sua conta/licenca. Abra e feche uma vez.
2. Descompacte `Migracao_Holding.zip` na Area de Trabalho (fica a pasta `Migracao_Holding`).
3. Baixe o script do GitHub e rode (PowerShell): 
   `irm https://raw.githubusercontent.com/pbpf1234-oss/holding-passos/main/migracao/instalar_no_pc_novo.ps1 -OutFile $env:TEMP\i.ps1; powershell -ExecutionPolicy Bypass -File $env:TEMP\i.ps1`
   Ele instala Git/Node/Codex/Gemini, clona o repo em `Documentos\HOLDING PESSOAL - PAULO PASSOS`, devolve os arquivos ignorados, restaura Maestri/Claude, registra os agendamentos e roda o validador.
4. **Logins (so voce faz):** `claude` (entrar), `codex login`, `gemini` (conta Google), Maestri.
5. Abra o Maestri na pasta do projeto. Confira se os cards 01 a 06 + Rigel, Sentinela e Lince aparecem; se algum card nao subir, recrie com o papel (role) copiado.
6. Teste: `node proventos.js` (deve dizer 0 aviso(s)) e `powershell -File validar_dados.ps1` (ZERO DIVERGENCIAS).
7. So entao desligue os agendamentos do PC antigo: `Disable-ScheduledTask -TaskName 'HoldingPP*'`.

## Cuidados
- Mantenha o MESMO usuario (User) e a mesma pasta; se mudar, a memoria do Claude e o Maestri apontam para o caminho antigo.
- O que roda na nuvem (GitHub Actions: cotacoes, proventos, radar de crise) NAO muda e continua funcionando.
- O PC precisa estar ligado as 10h15 e 18h30 para os robos locais; o app/avisos de proventos nao dependem dele.
- Tarefa antiga `Holding_Relatorio_Matinal` aponta para `rodar_matinal.ps1`, que nao existe: ignore/exclua.
- Varredura 18h30 NAO estava agendada neste PC; o instalador novo agenda.
