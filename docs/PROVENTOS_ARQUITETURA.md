# Proventos v2: arquitetura (09/12/2026)

## Princípios do dono
- Informar **quando a empresa anunciou**. A hora em que o robô achou o anúncio aparece só como complemento.
- Não apresentar informação antiga como novidade.
- Prazo máximo não vira data confirmada, e previsão não vira certeza.
- Nunca mostrar o **valor total a receber**: mostrar só o valor por ação ou cota, o DY e o Yield on Cost.
- Nada inventado. Fuso de Brasília. Fonte oficial com link.

## Peças
| Arquivo | Onde roda | Papel |
|---|---|---|
| `proventos_regras.js` | robô e app | Regras centrais: DY, YoC, IR, classificação temporal, texto do pagamento, chave do evento, diferenças e texto do aviso. |
| `proventos_cadastro.json` | robô | Para cada ticker: ISIN exato, código CVM (ações) e CNPJ (FIIs). |
| `proventos_fontes.js` | robô | Coleta: B3 suplemento, CVM RAD (hora oficial), Fundos.NET (FIIs, hora oficial e XML) e Yahoo (reserva). |
| `proventos_pdf.js` | robô | Texto do Aviso em PDF: "até", "a ser definida", "estimado", alíquota de IR e parcelas. |
| `proventos.js` | GitHub Actions (`proventos.yml`) | Orquestra, reconcilia, classifica, avisa no ntfy uma vez por revisão e grava `proventos_eventos.json`. |
| `proventos_eventos.json` | repositório / Pages | Base canônica de eventos e saúde do robô. **O app lê este arquivo.** Não contém posição, quantidade nem preço médio. |
| `app.js` | celular | Central de notificações, calendário e painel "Monitoramento de mercado". Calcula DY e YoC com `ProvRegras`, usando o preço médio local e o `cotacoes.json`. |

## `proventos_eventos.json` (contrato)
```json
{
  "versao": 2,
  "geradoEm": "2026-12-09T20:00:00.000Z",
  "config": { "NOVO_ATE_DIAS": 3, "ATRASO_ATE_DIAS": 30 },
  "saude": {
    "status": "atualizado | parcial | atrasado | falha | inativo",
    "rotulo": "Atualizado nas fontes monitoradas",
    "ultimaExecucao": "ISO", "ultimaExecucaoOk": "ISO", "proximaExecucaoPrevista": "ISO",
    "ativosMonitorados": 26,
    "fontes": { "b3": { "ok": true, "ultimaConsultaOk": "ISO", "ultimoErro": null, "chamadas": 15 },
                "cvm_rad": {}, "fundosnet": {}, "yahoo": {} },
    "dias": { "2026-12-09": { "novos": 1, "atrasados": 0, "atualizacoes": 0, "historicos": 0, "avisosEnviados": 1, "falhas": 0 } },
    "tempoMedioDeteccaoMin": 42,
    "avisosIncertos": 0,
    "falhas": ["fundosnet KNRI11: HTTP 403"]
  },
  "eventos": [{
    "chave": "id:BRCMIGACNPR3|JCP|2026-09-17|2026-09-22|1",
    "ticker": "CMIG4", "classeAtivo": "acoes", "isin": "BRCMIGACNPR3",
    "tipo": "JCP", "valor": 0.03495670057, "valorBase": "bruto",
    "aprovadoEm": "2026-09-17", "dataCom": "2026-09-22", "dataEx": "2026-09-23",
    "anuncio": { "em": "2026-09-17T18:14:51-03:00", "horaConfirmada": true, "fonte": "CVM RAD", "protocolo": "1569176",
                 "link": "https://www.rad.cvm.gov.br/ENET/frmExibirArquivoIPEExterno.aspx?NumeroProtocoloEntrega=1569176" },
    "pagamento": { "tipo": "ate", "data": "2027-06-30" },
    "situacao": "aprovado", "parcela": 1, "parcelas": 2,
    "fonte": "B3 + CVM RAD", "link": "...",
    "detectadoEm": "ISO", "atualizadoEm": "ISO", "classe": "historico",
    "historico": [{ "em": "ISO", "mudancas": [{ "campo": "pagamento", "tipo": "confirmacao_pagamento", "de": {}, "para": {} }] }],
    "avisos": [{ "em": "ISO", "tipo": "anuncio | atualizacao", "titulo": "...", "status": "enviado | incerto | falhou" }]
  }],
  "sincronizacoes": [{ "em": "ISO", "historicos": 27, "novos": 2, "resumo": "Sincronização concluída..." }]
}
```
- `pagamento.tipo` pode ser:
  - `confirmado`: data firme lida no aviso ou no XML do FII.
  - `ate`: prazo máximo.
  - `previsao`: mês previsto.
  - `indefinido`: data ainda não divulgada.
  - `informado`: data que a B3 registra mas que não foi conferida no aviso. A B3 grava prazo máximo como se fosse data firme, então esse caso **nunca** mostra "faltam N dias".
- `classe` é como o robô classificou o evento quando o detectou pela primeira vez: `novo`, `atrasado`, `historico` ou `sem_data_oficial`.

## Idempotência
- A chave não depende do valor nem do pagamento.
  - Com ISIN: `id:ISIN|tipo|aprovação|data-com|parcela`.
  - FII: `id:ISIN|RENDIMENTO|data-base|1`.
- O aviso é enviado uma vez por **revisão** (hash do valor, do pagamento e da situação).
- O estado é gravado logo após cada envio.
- Timeout no ntfy marca o aviso como `incerto` e **não reenvia** (é melhor faltar um aviso do que repetir); o painel mostra os avisos incertos.
- Erro HTTP explícito tenta de novo na próxima rodada.
- Na primeira cobertura de um ticker (ativo novo ou estado perdido), tudo entra como **histórico silencioso**. Só avisa se o anúncio oficial tem até 3 dias **e** a data-ex ainda não passou (o robô antigo, pelo Yahoo, só via o provento a partir da data-ex). Ao final sai um resumo único da sincronização.
