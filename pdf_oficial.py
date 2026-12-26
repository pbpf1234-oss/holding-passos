# -*- coding: utf-8 -*-
"""Leitor de PDF oficial para os especialistas (pedido do dono, 26/12/2026).

Uso:  python -I pdf_oficial.py <TICKER> <url-https-ou-caminho-local> [rotulo] [--forcar]

Documento ja baixado (mesma origem) nao e baixado de novo: ler cada documento UMA vez e guardar o extraido.
Leia as partes com a ferramenta Read SEM o parametro pages (assim ela ve texto e imagem da pagina).

- Baixa o PDF oficial (Fundos.NET da B3, site de RI da empresa/gestora) para
  %LOCALAPPDATA%/HoldingPP/pdfs/<TICKER>/ -- FORA do repositorio (que e publico).
- Corta em partes de ate 10 paginas (<rotulo>_pNN-MM.pdf): a ferramenta Read le
  cada parte inteira (texto + imagem da pagina), inclusive tabelas e graficos.
- Extrai as fotos embutidas (JPEG > 15 KB) para <rotulo>_fotos/pNN_k.jpg e grava
  <rotulo>_indice.json (paginas, partes, fotos por pagina, origem, data).
- Nao contorna bloqueio de robo: se o site pedir verificacao (ex.: RAD da CVM com
  desafio), sai com erro e o especialista usa o PDF do site de RI oficial.
Nada aqui vai para o git. Fotos so entram no app com autorizacao do dono.
"""
import sys, os, re, json, datetime, urllib.request
import pypdf

def pasta_base():
    raiz = os.environ.get('LOCALAPPDATA') or os.path.expanduser('~')
    return os.path.join(raiz, 'HoldingPP', 'pdfs')

def main():
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(2)
    t = re.sub(r'[^A-Z0-9]', '', sys.argv[1].upper())
    fonte = sys.argv[2]
    rot = re.sub(r'[^A-Za-z0-9_.-]', '_', sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3] != '--forcar' else datetime.date.today().isoformat()
    dest = os.path.join(pasta_base(), t); os.makedirs(dest, exist_ok=True)
    arq = os.path.join(dest, rot + '.pdf')
    # ler uma vez so (regra do dono, 26/12/2026): mesmo documento ja baixado = reaproveita, nao baixa de novo
    if '--forcar' not in sys.argv:
        for nome in sorted(os.listdir(dest)):
            if not nome.endswith('_indice.json'): continue
            try: velho = json.load(open(os.path.join(dest, nome), encoding='utf-8'))
            except Exception: continue
            if velho.get('origem') == fonte and all(os.path.exists(p) for p in velho.get('partes', [])):
                print(f"JA BAIXADO em {velho.get('baixadoEm')} ({velho.get('rotulo')}): {velho.get('paginas')} paginas. Antes de reler, veja se ja foi lido (analises/{t}.json -> pdfsLidos; conhecimento/). Reaproveite o que foi extraido.")
                for p in velho.get('partes', []): print('  parte', p)
                sys.exit(0)
    if re.match(r'^https://', fonte):
        req = urllib.request.Request(fonte, headers={'User-Agent': 'HoldingPP-leitor-pdf/1.0'})
        with urllib.request.urlopen(req, timeout=120) as r:
            dados = r.read(); tipo = r.headers.get('Content-Type', '')
        if not dados.startswith(b'%PDF'):
            print(f'ERRO: a fonte nao devolveu PDF (Content-Type {tipo!r}). Se for pagina de verificacao, NAO contorne: use o PDF do site de RI oficial.')
            sys.exit(3)
        open(arq, 'wb').write(dados)
    elif re.match(r'^[a-z]+://', fonte):
        print('ERRO: so https.'); sys.exit(2)
    else:
        dados = open(fonte, 'rb').read()
        if not dados.startswith(b'%PDF'): print('ERRO: arquivo nao e PDF.'); sys.exit(3)
        open(arq, 'wb').write(dados)
    r = pypdf.PdfReader(arq); n = len(r.pages)
    partes = []
    for ini in range(0, n, 10):
        fim = min(ini + 10, n); w = pypdf.PdfWriter()
        for k in range(ini, fim): w.add_page(r.pages[k])
        p = os.path.join(dest, f'{rot}_p{ini+1:02d}-{fim:02d}.pdf'); w.write(p); partes.append(p)
    fdir = os.path.join(dest, rot + '_fotos'); os.makedirs(fdir, exist_ok=True)
    fotos = []
    for i, pg in enumerate(r.pages):
        try:
            xo = pg['/Resources'].get('/XObject')
            xo = xo.get_object() if xo else {}
        except Exception:
            continue
        k = 0
        for nome, v in xo.items():
            o = v.get_object()
            if o.get('/Subtype') != '/Image': continue
            f = o.get('/Filter')
            if f not in ('/DCTDecode', ['/DCTDecode']): continue
            raw = o._data
            if len(raw) < 15000: continue
            k += 1; fn = os.path.join(fdir, f'p{i+1:02d}_{k}.jpg'); open(fn, 'wb').write(raw)
            fotos.append({'pagina': i + 1, 'arquivo': fn, 'largura': int(o.get('/Width', 0)), 'altura': int(o.get('/Height', 0)), 'bytes': len(raw)})
    ind = {'ticker': t, 'rotulo': rot, 'origem': fonte, 'baixadoEm': datetime.datetime.now().isoformat(timespec='seconds'),
           'pdf': arq, 'paginas': n, 'partes': partes, 'fotos': fotos,
           'aviso': 'Arquivos locais (fora do git). Leia cada parte com a ferramenta Read. Fotos so vao para o app com autorizacao do dono.'}
    json.dump(ind, open(os.path.join(dest, rot + '_indice.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'OK {t} {rot}: {n} paginas, {len(partes)} partes, {len(fotos)} fotos')
    for p in partes: print('  parte', p)
    print('  indice', os.path.join(dest, rot + '_indice.json'))

if __name__ == '__main__':
    main()
