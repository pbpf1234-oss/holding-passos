# Ataque dos EUA a Cuba: efeito em ABEV3 (Lupulo, acoes-consumo, 28/12/2026)

Pedido do dono (28/12/2026), ordem comum `ordem_guerra_cuba.md`. Base de fatos: ficha do Arauto e quadro do Rigel (`pareceres/especialistas/noticias_guerra_cuba_2026-12-28.md` e `precos_guerra_cuba_2026-12-28.md`). Não busquei notícia. Fontes que usei: release oficial do 3T26 da Ambev (PDF do site de RI, 29/10/2026, lido por `pdf_oficial.py`), 20-F de 2025 (SEC) e ITR do 1T26 (6-K na SEC). Contas marcadas "conta minha" são aritmética sobre números oficiais; não são números da Ambev.

**Cobertura:** ABEV3 (o dono tem 5 ações, cerca de 1,3% do patrimônio; base do motor 25/12/2026: preço R$ 14,99, preço máximo R$ 7,62, veredito MANTER/AGUARDAR, teto de exposição 5%).

## Resposta curta
A Ambev **tem um pé em Cuba**: o 20-F de 2025 diz, com estas palavras, que a empresa opera "uma joint venture em Cuba, na qual o governo de Cuba é nosso sócio indireto" (é a cervejaria Bucanero). Isso **não estava** no nosso cadastro (`analises/ABEV3.json` e `perfis/ABEV3.json` citam só República Dominicana e Panamá). O tamanho, porém, é pequeno e **já foi tirado do resultado consolidado em janeiro de 2026**. No cenário base (ataque isolado) o efeito em ABEV3 é **quase nulo**. Só pesa num cenário de escalada com sanções novas, e mesmo assim o pior caso no balanço é de cerca de **0,3% do valor da empresa** (conta minha).

## 1. Efeito
**Quase não muda** (cenário base). Na escalada: **atrapalha um pouco**, por dois caminhos: perda do investimento em Cuba (pequena) e, mais relevante, petróleo/dólar/juros no Brasil (custo e consumo).

## 2. Caminhos, com o número oficial

### 2.1 Cuba: exposição direta (fato novo para a casa)
| Fato | Número | Fonte |
|---|---|---|
| Existe operação em Cuba | "We operate a joint venture in Cuba, in which the Government of Cuba is our indirect joint venture partner"; o fator de risco lembra que Cuba "is still targeted by broad and comprehensive economic and trade sanctions of the United States" | 20-F 2025, Item 3 (fatores de risco), SEC |
| Nome | Cervecería Bucanero S.A. (aparece nas marcações XBRL do 20-F, que também têm um item "dólares gastos no Panamá e em Cuba"). O texto do risco de câmbio cita "o volume de cerveja vendido pela Bucanero" afetado pela unificação da moeda cubana de 2021 e falta de moeda forte | 20-F 2025, risco de câmbio |
| **Desconsolidada desde jan/2026** | "Effective January 2026, the Company ceased to consolidate its subsidiary in Cuba and started to account for as an associate using the equity method" (passou a ser coligada, por equivalência patrimonial). O motivo não é explicado além de "critérios de consolidação" | ITR 1T26, nota 5.1 (6-K, SEC) |
| Dinheiro preso em Cuba saiu do caixa | Em 31/12/2025 o caixa restrito incluía **R$ 2.017,1 mi** da operação de Cuba; essa quantia saiu do caixa consolidado no 1T26 (linha "venda/aquisição de subsidiárias, líquido de caixa" de −R$ 2.017,1 mi) | ITR 1T26, nota 5.1 |
| Quanto Cuba pesava (teto) | Na CAC do 3T26, o "escopo" (desconsolidação de subsidiárias) tirou 363,4 mil hl de volume, R$ 295,8 mi de receita e R$ 104,9 mi de EBITDA da base de comparação. Isso é no máximo **0,9% do volume, 1,4% da receita e 1,4% do EBITDA** consolidados do 3T26 (conta minha; o escopo pode incluir outra subsidiária vendida em 2025, então Cuba sozinha é igual ou menor) | Release 3T26, p. 8 e 4 |
| Valor no balanço hoje | "Investimentos" subiu de R$ 485,8 mi (31/12/2025) para **R$ 1.166,9 mi** (30/09/2026). A alta de R$ 681,1 mi coincide com a passagem de Cuba a coligada, mas **o documento não atribui o valor a Cuba** | Release 3T26, p. 25 (balanço) |
| Resultado de coligadas | +R$ 22,8 mi no 3T26 e +R$ 33,4 mi nos 9M26 (contra −R$ 5,4 mi e −R$ 8,1 mi em 2025). Não há abertura por empresa | Release 3T26, DRE p. 26 |

**Leitura (opinião):** o pior caso realista de Cuba é a Ambev dar baixa no investimento. Se toda a alta de R$ 681,1 mi for Cuba, são **R$ 0,044 por ação, cerca de 0,3% do preço de R$ 14,99** (conta minha, 15.417,7 mi de ações). Somado ao lucro de coligadas (R$ 33,4 mi em 9 meses), é irrelevante para o valor. O dinheiro preso em Cuba (R$ 2,0 bi) **já não está** no caixa líquido de R$ 19,2 bi de 30/09/2026, então o caixa que sustenta proventos e recompra não depende de Cuba. Bom achado lateral: o caixa líquido de 31/12/2025 (R$ 16,9 bi) ainda tinha esse dinheiro preso; o caixa "usável" cresceu mais do que parecia.

### 2.2 Resto da América Central e Caribe (CAC): República Dominicana e Panamá
- CAC = **11,1% da receita e 15,1% do EBITDA** da Ambev nos 9M26; margem EBITDA de 47,3% no 3T26 (a maior do grupo). Release 3T26, p. 8 e 24.
- O release só cita **República Dominicana** (consumo favorável, marcas Presidente e The One) e **Panamá** (cerveja +10% baixos, família Balboa). Não abre receita por país.
- **Fato:** o Arauto não registra bloqueio naval, rota fechada nem sanção nova; o aviso da FAA vale só para o espaço aéreo de Cuba. Nada atinge Dominicana ou Panamá hoje.
- **Escalada (cenário, não fato):** frete/seguro marítimo no Caribe mais caro, turismo menor na Dominicana (consumo em hotel e praia) e combustível mais caro. Tamanho: não medido em nenhum documento oficial.

### 2.3 Custos em dólar e hedge
- 20-F 2025: "a significant portion of our cost of sales" é em dólar ou atrelada ao dólar (latas de alumínio, PET, açúcar, lúpulo, malte). Percentual exato: não informado.
- **Câmbio:** o release do 3T26 (p. 3) diz que a Ambev já fez "o hedge de nossa exposição ao BRL/USD para todo o ano de 2027". Custo dessa trava: perdas com derivativos de R$ 207,9 mi no 3T26, carrego de cerca de 9,3% sobre US$ 1,9 bi (p. 12).
- **Commodities:** no ITR 1T26 (31/03/2026), os derivativos de commodities somavam R$ 5.063,3 mi de nocional, sendo **R$ 1.342,5 mi para 2027**; o documento não separa alumínio. (No 20-F, em 31/12/2025, o alumínio de 2027 era zero; então a Ambev começou a travar commodities de 2027 durante 2026, mas quanto é alumínio segue não confirmado.)
- **Hoje:** dólar offshore 5,6483 (+0,05%), Brent fev/27 90,77 (−0,03%), diesel NY +1,4% (Rigel, 06h41–06h43). Alumínio: sem dado no quadro. **Efeito no custo de 2027: praticamente zero**, porque o câmbio está travado e o petróleo não se mexeu.

### 2.4 Consumo no Brasil
- Cerveja Brasil = 48,1% da receita (9M26). O canal seria indireto: petróleo e dólar mais altos → inflação → Selic (13,75%, BCB) alta por mais tempo → renda apertada → volume menor. O release do 3T26 já cita "pressões persistentes sobre renda disponível".
- No cenário base, nada disso acontece (dólar e petróleo parados). Na escalada com petróleo a US$ 110, o efeito existiria em 2027 pelo consumo (não pelo custo, que está travado no câmbio) e em 2028 também pelo custo.

## 3. Quanto pesa
| Canal | Cenário base (ataque isolado) | Escalada (sanção nova, bloqueio naval, Rússia, petróleo a US$ 110) |
|---|---|---|
| Cuba (JV com o governo) | **Pequeno/nulo**: já fora do consolidado; no máximo 1,4% do EBITDA antes da saída | **Pequeno**: baixa do investimento ≈ 0,3% do valor (conta minha); risco de reputação/sanção para uma empresa com ADR na NYSE e controlada pela AB InBev (ver "vigiar") |
| Dominicana e Panamá | **Nulo** | **Pequeno a médio**: frete, turismo, combustível numa região que dá 15% do EBITDA |
| Custo em dólar | **Nulo** (câmbio 2027 travado) | **Pequeno em 2027**, médio em 2028 |
| Consumo no Brasil | **Nulo** | **Médio**: juros e inflação mais altos pesam no volume de cerveja de massa |
| No conjunto | **Quase não muda** | **Pequeno a médio**; ABEV3 tem caixa líquido de R$ 19,2 bi e nenhuma dívida relevante (dívida bruta R$ 2,7 bi), por isso aguenta melhor que a média da bolsa |

## 4. Recomendação, teto e plano
**Não muda.** AGUARDAR ABEV3; teto de exposição 5% mantido; consenso mantido. Motivo: o preço (R$ 14,99) está muito acima do preço máximo da casa (R$ 7,62; ou R$ 10,00 na minha proposta de FCF de 26/12), e o ataque não muda nenhuma premissa de valuation.

**Proposta de cadastro (não é número):** acrescentar em `analises/ABEV3.json` (riscos e "CAC") e em `perfis/ABEV3.json` que a Ambev tem uma joint venture em Cuba com o governo cubano como sócio, desconsolidada desde janeiro de 2026 (fontes acima). Hoje o cadastro diz só "República Dominicana e Panamá", o que está incompleto. Quem grava é a mesa 02 (ou o CEO); eu não editei.

## 5. Oportunidade e risco
- **Oportunidade:** se a bolsa vender ABEV3 por manchete ("Ambev tem negócio com o governo cubano"), a queda seria exagerada: o peso de Cuba é de ~0,3% do valor no balanço. Mas mesmo uma queda de 10% (≈ R$ 13,50) segue longe do preço máximo; não vira compra. Opinião: ações com caixa líquido e consumo básico costumam cair menos em dia de medo; isso pode ser lido como proteção da carteira, não como oportunidade de aporte.
- **Risco concreto:** os EUA ampliarem sanções para empresas estrangeiras sócias do Estado cubano (o Departamento de Estado puniu 11 empresas cubanas em 19/12, segundo a ficha do Arauto). A Ambev tem ADR na NYSE; uma sanção que atinja o sócio cubano da Bucanero obrigaria a vender ou baixar a participação. Custo financeiro pequeno; custo de imagem incerto.
- **Risco indireto maior que Cuba:** petróleo e dólar pela guerra do Irã/Ormuz, que já vinham antes deste ataque.

## 6. O que vigiar (gatilhos objetivos)
1. **Sanção nova dos EUA** (OFAC/Departamento de Estado) que cite a Bucanero, a Coralsa ou empresas estrangeiras com joint venture com o Estado cubano → reavaliar o risco de baixa e de imagem; checar se a Ambev publica fato relevante (comunicados/ABEV3.json).
2. **Bloqueio naval ou rota fechada no Caribe** (Estreito da Flórida, Passagem dos Ventos) → efeito em frete para Dominicana e Panamá.
3. **Dólar acima de R$ 6,00 por várias semanas ou Brent acima de US$ 100** → não mexe no custo de 2027 (travado), mas pesa em inflação, Selic e consumo; e no custo de 2028.
4. **Resultado do 4T26 em 18/02/2027:** resultado de coligadas (onde Cuba aparece agora), qualquer baixa (impairment) de investimento, guidance de custo de 2027 e quanto do alumínio de 2027 está travado.
5. **DFP/20-F de 2026:** valor contábil da participação em Cuba (ainda não aberto) e texto do fator de risco.

## 7. O que não consegui confirmar (e onde procurei)
- **Percentual da Ambev na Bucanero** e **valor contábil** depois da desconsolidação: o ITR 1T26 não abre; o salto de "Investimentos" (R$ 485,8 mi → R$ 1.166,9 mi) não é atribuído a Cuba no documento.
- **Receita e EBITDA só de Cuba**: o release agrupa a CAC; o "escopo" do 3T26 é um teto, não o número de Cuba.
- **Qual subsidiária da CAC foi vendida no 3T25** (ganho de R$ 884,5 mi, "terceira tranche", nota 1.3.4 das demonstrações): o release só remete à nota; não li o ITR do 3T25.
- **Motivo da desconsolidação de Cuba** (perda de controle, moeda, sanções): a nota só fala em "critérios de consolidação".
- **Fator de risco de Cuba completo** (Helms-Burton, processos nos EUA): só li trechos do 20-F; a leitura automática da SEC trouxe parte do documento. O download direto pela SEC foi recusado (403) e não contornei.
- **Percentual do custo em dólar** e **parcela de alumínio no hedge de commodities de 2027**: não informados nos documentos lidos.
- **Preço do alumínio hoje**: não está no quadro do Rigel; não busquei (ordem: só o Arauto busca).
- Onde procurei: release 3T26 (PDF inteiro, texto extraído), 20-F 2025 e ITR 1T26 (SEC, leitura automática), `analises/ABEV3.json`, `perfis/ABEV3.json`, `comunicados/ABEV3.json` (nenhum comunicado novo da Ambev depois de 14/12/2026), minha memória.

```json
{
  "data": "2026-12-28",
  "especialista": "acoes-consumo",
  "evento": "ataque dos EUA a Cuba",
  "ativos": [
    {
      "ticker": "ABEV3",
      "efeitoBase": "quase nao muda",
      "efeitoEscalada": "atrapalha pouco a medio (consumo no Brasil via juros e inflacao; frete/turismo na CAC; baixa do investimento em Cuba)",
      "pesoBase": "pequeno",
      "pesoEscalada": "pequeno a medio",
      "recomendacao": "AGUARDAR",
      "mudaTeto": false,
      "mudaConsenso": false,
      "achado": "Ambev tem joint venture em Cuba (Cerveceria Bucanero) com o governo cubano como socio indireto (20-F 2025); desconsolidada desde jan/2026, agora coligada por equivalencia (ITR 1T26, nota 5.1); R$ 2.017,1 mi de caixa preso em Cuba sairam do caixa consolidado no 1T26.",
      "propostaCadastro": "Incluir a JV de Cuba em analises/ABEV3.json (riscos, CAC) e perfis/ABEV3.json; hoje so cita Republica Dominicana e Panama.",
      "fontes": [
        "20-F 2025 da Ambev, SEC: https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm",
        "ITR 1T26 da Ambev (6-K), SEC: https://www.sec.gov/Archives/edgar/data/1565025/000129281426002771/abevitr1q26_6k.htm",
        "Release de Resultados 3T26 da Ambev, PDF do site de RI, 29/10/2026 (p. 3, 8, 12, 24, 25, 26)"
      ],
      "naoConfirmado": [
        "percentual e valor contabil da participacao na Bucanero",
        "receita e EBITDA so de Cuba",
        "motivo da desconsolidacao",
        "parcela de aluminio no hedge de commodities de 2027",
        "percentual do custo em dolar"
      ]
    }
  ]
}
```

## FIM DO PARECER
