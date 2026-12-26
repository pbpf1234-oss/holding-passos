# -*- coding: utf-8 -*-
"""Leitor de PDF oficial para os especialistas (pedido do dono, 26/12/2026).

Uso:  python -I pdf_oficial.py <TICKER> <url-https-ou-caminho-local> [rotulo] [--forcar]

Documento ja baixado (mesma origem) nao e baixado de novo: ler cada documento UMA vez e guardar o extraido.
Leia as partes com a ferramenta Read SEM o parametro pages (assim ela ve texto e imagem da pagina).

- Baixa o PDF oficial (Fundos.NET da B3, site de RI da empresa/gestora) para
  %LOCALAPPDATA%/HoldingPP/pdfs/<TICKER>/ -- FORA do repositorio (que e publico).
- Corta em partes de ate 10 paginas (<rotulo>_pNN-MM.pdf): a ferramenta Read le
  cada parte inteira (texto + imagem da pagina), inclusive tabelas e graficos.
- Extrai as fotos embutidas (JPEG ou imagem RGB de ao menos 150x100 px; icones e logos ficam fora) para <rotulo>_fotos/pNN_<objeto>.jpg (campo indiceAntigo = o k do nome antigo pNN_k) e grava
  <rotulo>_indice.json (paginas, partes, fotos por pagina, origem, data).
- Nao contorna bloqueio de robo: se o site pedir verificacao (ex.: RAD da CVM com
  desafio), sai com erro e o especialista usa o PDF do site de RI oficial.
Nada aqui vai para o git. Fotos so entram no app com autorizacao do dono.
"""
import sys, os, re, json, datetime, urllib.request, urllib.error
import pypdf, zlib, struct

def png(w, h, canais, px):
    # PNG sem biblioteca extra (so zlib): linhas com filtro 0
    lin = w * canais
    dados = b''.join(b'\x00' + px[y * lin:(y + 1) * lin] for y in range(h))
    bloco = lambda tipo, d: struct.pack('>I', len(d)) + tipo + d + struct.pack('>I', zlib.crc32(tipo + d) & 0xffffffff)
    return b'\x89PNG\r\n\x1a\n' + bloco(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2 if canais == 3 else 0, 0, 0, 0)) + bloco(b'IDAT', zlib.compress(dados, 9)) + bloco(b'IEND', b'')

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
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                dados = r.read(); tipo = r.headers.get('Content-Type', '')
        except urllib.error.URLError as e:
            # Alguns RIs (ri.bb.com.br, ri.itausa.com.br) mandam a cadeia de certificado incompleta: o Python nao completa,
            # o curl do Windows completa pelo repositorio do sistema. A verificacao continua LIGADA nos dois (nunca -k).
            if 'CERTIFICATE_VERIFY_FAILED' not in str(e): raise
            import subprocess, tempfile
            tmp = tempfile.NamedTemporaryFile(delete=False, suffix='.pdf'); tmp.close()
            p = subprocess.run(['curl', '-sS', '-L', '--fail', '--max-time', '120', '-A', 'HoldingPP-leitor-pdf/1.0', '-o', tmp.name, '-w', '%{content_type}', fonte], capture_output=True, text=True)
            if p.returncode != 0: print('ERRO: certificado nao confere nem pelo curl:', p.stderr.strip()); sys.exit(4)
            dados = open(tmp.name, 'rb').read(); tipo = p.stdout.strip(); os.remove(tmp.name)
            print('aviso: baixado pelo curl (cadeia de certificado do site incompleta para o Python; verificacao ligada).')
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
    # PDF com proteção (ex.: AES do Fundos.NET): sem senha de abertura o pypdf só decifra com o pacote
    # cryptography (não instalamos). O pdftotext (xpdf, já no computador) lê o texto: vira <rotulo>.txt.
    try:
        r = pypdf.PdfReader(arq); ok = (not r.is_encrypted) or bool(r.decrypt('')); len(r.pages)
    except Exception:
        ok = False
    if True:
        if not ok:
            import shutil, subprocess
            pt = shutil.which('pdftotext')
            txt = os.path.join(dest, rot + '.txt')
            if pt and subprocess.run([pt, '-layout', '-enc', 'UTF-8', arq, txt], capture_output=True).returncode == 0 and os.path.getsize(txt) > 0:
                ind = {'ticker': t, 'rotulo': rot, 'origem': fonte, 'baixadoEm': datetime.datetime.now().isoformat(timespec='seconds'), 'pdf': arq, 'protegido': True, 'texto': txt, 'partes': [], 'fotos': [], 'aviso': 'PDF protegido: so o texto foi extraido (pdftotext); graficos, tabelas desenhadas e fotos nao. Leia o .txt inteiro com Read.'}
                json.dump(ind, open(os.path.join(dest, rot + '_indice.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
                print(f'OK {t} {rot}: PDF protegido, texto extraido pelo pdftotext em {txt} (sem fotos nem graficos).')
                sys.exit(0)
            print('ERRO: PDF protegido e o pdftotext nao leu. Peca ao dono uma copia sem protecao.'); sys.exit(5)
    n = len(r.pages)
    partes = []; falhas = []; semLinks = 0
    def gravar(ini, fim, semLinks=False):
        w = pypdf.PdfWriter()
        for k in range(ini, fim):
            pg = r.pages[k]
            if semLinks and '/Annots' in pg: del pg['/Annots']   # anotacao de link malformada (ex.: /A = numero, ITR da Porto) derruba o add_page; link nao faz falta para leitura
            w.add_page(pg)
        p = os.path.join(dest, f'{rot}_p{ini+1:02d}-{fim:02d}.pdf'); w.write(p); return p
    for ini in range(0, n, 10):
        fim = min(ini + 10, n)
        try: partes.append(gravar(ini, fim))
        except Exception:
            try: partes.append(gravar(ini, fim, True)); semLinks += 1; continue   # mesmo corte de 10 paginas, so sem os links defeituosos
            except Exception: pass
            for k in range(ini, fim):                                              # ultimo recurso: pagina a pagina
                try: partes.append(gravar(k, k + 1, True)); semLinks += 1
                except Exception as e2: falhas.append({'pagina': k + 1, 'erro': str(e2)[:200]})
    fdir = os.path.join(dest, rot + '_fotos'); os.makedirs(fdir, exist_ok=True)
    fotos = []
    for i, pg in enumerate(r.pages):
        try:
            xo = pg['/Resources'].get('/XObject')
            xo = xo.get_object() if xo else {}
        except Exception:
            continue
        k = 0; kAnt = 0
        for nome, v in xo.items():
            o = v.get_object()
            if o.get('/Subtype') != '/Image': continue
            f = o.get('/Filter'); w = int(o.get('/Width', 0)); h = int(o.get('/Height', 0))
            if w < 150 or h < 100: continue            # icone, logo, faixa decorativa
            if f in ('/DCTDecode', ['/DCTDecode']):
                raw = o._data
                ant = None
                if len(raw) >= 15000: kAnt += 1; ant = kAnt      # numeracao usada ate 26/12/2026 (pNN_k)
                if len(raw) < 3000: continue
                k += 1; fn = os.path.join(fdir, f'p{i+1:02d}_{str(nome).lstrip("/")}.jpg'); open(fn, 'wb').write(raw)
            elif f in ('/FlateDecode', ['/FlateDecode']) and o.get('/BitsPerComponent') == 8 and o.get('/ColorSpace') in ('/DeviceRGB', '/DeviceGray'):
                try: px = o.get_data()
                except Exception: continue
                canais = 3 if o.get('/ColorSpace') == '/DeviceRGB' else 1
                if len(px) != w * h * canais: continue
                raw = png(w, h, canais, px)
                ant = None
                k += 1; fn = os.path.join(fdir, f'p{i+1:02d}_{str(nome).lstrip("/")}.png'); open(fn, 'wb').write(raw)
            else:
                continue
            fotos.append({'pagina': i + 1, 'arquivo': fn, 'nome': os.path.basename(fn), 'indiceAntigo': ant, 'largura': w, 'altura': h, 'bytes': len(raw)})
    ind = {'ticker': t, 'rotulo': rot, 'origem': fonte, 'baixadoEm': datetime.datetime.now().isoformat(timespec='seconds'),
           'pdf': arq, 'paginas': n, 'partes': partes, 'paginasQueNaoCortaram': falhas, 'partesSemLinks': semLinks, 'fotos': fotos,
           'aviso': 'Arquivos locais (fora do git). Leia cada parte com a ferramenta Read. Fotos so vao para o app com autorizacao do dono.'}
    json.dump(ind, open(os.path.join(dest, rot + '_indice.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'OK {t} {rot}: {n} paginas, {len(partes)} partes, {len(fotos)} fotos' + (f' ({semLinks} parte(s) cortada(s) sem os links do PDF, que eram defeituosos)' if semLinks else '') + (f', {len(falhas)} paginas nao cortaram (ver indice; leia o PDF inteiro pelo caminho em pdf)' if falhas else ''))
    for p in partes: print('  parte', p)
    print('  indice', os.path.join(dest, rot + '_indice.json'))

if __name__ == '__main__':
    main()
