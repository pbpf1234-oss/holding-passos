# Perfis das empresas e fundos ("breve relato" no card, pedido do dono 26/12/2026)

Um arquivo por ativo: `perfis/<CHAVE>.json`, onde CHAVE = ticker da carteira (ex.: `KLBN4`, `HGLG11`, `MUND11`)
ou a chave `k` da empresa no exterior (ex.: `APPLE`, `TAIWAN_SEMICONDUCTOR_MANUFACTURING`), como em `perfis/_alvo_exterior.json`.

Formato (UTF-8 sem BOM, português do Brasil, linguagem simples, sem jargão):
```json
{
  "chave": "APPLE",
  "nome": "Apple",
  "oQueFaz": "2 a 3 frases: o que a empresa (ou o fundo) faz, produtos/imóveis/ativos principais.",
  "comoGanha": "1 a 2 frases: de onde vem a receita (ou o rendimento do fundo).",
  "setor": "Tecnologia",
  "pais": "Estados Unidos",
  "curiosidade": "opcional: 1 frase que ajuda a lembrar (fundação, tamanho, liderança de mercado), só se confirmada na fonte",
  "fontes": ["https://..."],
  "data": "2026-12-26"
}
```
Regras: só fato conferido em fonte (site/RI da empresa ou gestora, relatório oficial, CVM/Fundos.NET, SEC, ou enciclopédia com referência);
número só com fonte; o que não confirmar, deixe fora (não estime). Nada de recomendação de compra/venda no perfil.
`node perfis_montar.js` junta tudo em `perfis.json` (lido pelo app).
