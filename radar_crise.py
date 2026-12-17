#!/usr/bin/env python3
"""Radar de Crise intradiario da Holding Paulo Passos (GitHub Actions, 10h-17h BRT, seg-sex).

Busca no Google News (RSS, gratuito) noticias das ultimas horas sobre cada acao/FII da carteira e
dispara alerta URGENTE no ntfy apenas para eventos graves (calote, default, recuperacao judicial,
fraude, escandalo, CRI inadimplente, fato relevante critico). Nao repete alertas ja enviados
(estado em radar_estado.json, commitado de volta pelo workflow). Somente biblioteca padrao.
"""
import hashlib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

RAIZ = os.path.dirname(os.path.abspath(__file__))
DADOS = os.path.join(RAIZ, "carteira_dados.json")
ESTADO = os.path.join(RAIZ, "radar_estado.json")
NTFY = os.environ.get("NTFY_URL", "https://ntfy.sh/")
TOPICO = os.environ.get("NTFY_TOPIC", "holding-paulo-passos-9842")
APP = "https://pbpf1234-oss.github.io/holding-passos/"
JANELA_H = int(os.environ.get("RADAR_JANELA_H", "6"))  # so noticias publicadas nas ultimas N horas
MAX_ALERTAS = 6
DRY = os.environ.get("RADAR_DRY") == "1"

# Termos de evento GRAVE (titulo ou resumo precisa conter pelo menos um)
GRAVE = re.compile(
    # \b(?: ... )\b: so palavra inteira ("rombo" nao pode casar dentro de "trombone")
    r"\b(?:recupera[cç][aã]o (judicial|extrajudicial)|pedido de fal[eê]ncia|fal[eê]ncia|\bcalote\b|\bdefault\b|"
    r"inadimpl[eê]ncia (do|de) cri|cri[s]? inadimplente|inadimplente|vencimento antecipado|"
    r"\bfraude\b|esc[aâ]ndalo|rombo|inconsist[eê]ncias? cont[aá]beis|maquiagem cont[aá]bil|"
    r"opera[cç][aã]o da (pf|pol[ií]cia federal)|busca e apreens[aã]o|pris[aã]o de (executivo|diretor|ceo)|"
    r"rebaixa(mento|da|do)? .*rating|downgrade|suspens[aã]o (de|dos) (dividendos|rendimentos|pagamentos)|"
    r"corta? (os |de )?(dividendos|rendimentos)|cancelamento de registro|interven[cç][aã]o|liquida[cç][aã]o extrajudicial|"
    r"renuncia do (ceo|presidente)|ren[uú]ncia (do|de) (ceo|presidente|cfo)|investiga[cç][aã]o (da cvm|pela cvm)|"
    r"fato relevante.*(preju[ií]zo|baixa cont[aá]bil|impairment|rompimento|acidente))\b",
    re.IGNORECASE,
)

# Apelidos para nomes ambiguos (o ticker sempre e buscado tambem)
APELIDOS = {
    "VALE3": ["mineradora Vale", "Vale S.A."],
    "PETR4": ["Petrobras"],
    "BBAS3": ["Banco do Brasil"],
    "BBDC3": ["Bradesco"],
    "ITSA4": ["Itaúsa"],
    "ABEV3": ["Ambev"],
    "WEGE3": ["WEG"],
    "KLBN4": ["Klabin"],
    "CMIG4": ["Cemig"],
    "EGIE3": ["Engie Brasil"],
    "FLRY3": ["Fleury"],
    "PSSA3": ["Porto Seguro"],
    "BBSE3": ["BB Seguridade"],
    "SAPR4": ["Sanepar"],
    "ALUP4": ["Alupar"],
}


def carregar(caminho, padrao):
    try:
        with open(caminho, encoding="utf-8-sig") as f:
            return json.load(f)
    except (OSError, ValueError):
        return padrao


def http_get(url, tentativas=3):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (radar-carteira)"})
    for i in range(tentativas):
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            if i == tentativas - 1:
                print(f"  falha GET: {e}", file=sys.stderr)
                return None
            time.sleep(2 * (i + 1))


def buscar(termos):
    q = "(" + " OR ".join(f'"{t}"' for t in termos) + ") when:1d"
    url = "https://news.google.com/rss/search?" + urllib.parse.urlencode(
        {"q": q, "hl": "pt-BR", "gl": "BR", "ceid": "BR:pt-419"}
    )
    raw = http_get(url)
    if not raw:
        return []
    try:
        root = ET.fromstring(raw)
    except ET.ParseError:
        return []
    itens = []
    for it in root.iter("item"):
        titulo = (it.findtext("title") or "").strip()
        link = (it.findtext("link") or "").strip()
        desc = re.sub(r"<[^>]+>", " ", it.findtext("description") or "")
        try:
            pub = parsedate_to_datetime(it.findtext("pubDate") or "")
        except (TypeError, ValueError):
            pub = None
        itens.append({"titulo": titulo, "link": link, "desc": desc, "pub": pub})
    return itens


def enviar(titulo, msg, click):
    corpo = json.dumps(
        {"topic": TOPICO, "title": titulo, "message": msg, "priority": 5,
         "tags": ["rotating_light", "warning"], "click": click or APP,
         "actions": [{"action": "view", "label": "Abrir app", "url": APP}]},
        ensure_ascii=False,
    ).encode("utf-8")
    if DRY:
        print("[DRY] " + titulo + " | " + msg)
        return True
    req = urllib.request.Request(NTFY, data=corpo, method="POST",
                                 headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return 200 <= r.status < 300
    except Exception as e:  # noqa: BLE001
        print(f"ntfy falhou: {e}", file=sys.stderr)
        return False


def main():
    dados = carregar(DADOS, {})
    ativos = [a for a in dados.get("ativos", []) if a.get("classe") in ("acoes", "fiis")]
    if not ativos:
        print("Sem ativos em carteira_dados.json")
        return 0
    estado = carregar(ESTADO, {"enviados": {}})
    enviados = estado.setdefault("enviados", {})
    agora = datetime.now(timezone.utc)
    limite = agora - timedelta(hours=JANELA_H)
    # limpa estado com mais de 30 dias
    for k in [k for k, v in enviados.items() if v < (agora - timedelta(days=30)).isoformat()]:
        del enviados[k]

    n = 0
    for a in ativos:
        tk = a["ticker"]
        nomes = APELIDOS.get(tk) or ([a["nome"]] if a.get("nome") else [])
        termos = [tk] + nomes
        for it in buscar(termos):
            if it["pub"] and it["pub"] < limite:
                continue
            texto = it["titulo"] + " " + it["desc"]
            if not any(t.lower() in texto.lower() for t in termos):
                continue
            m = GRAVE.search(texto)
            if not m:
                continue
            chave = hashlib.sha1((tk + "|" + re.sub(r"\W+", "", it["titulo"].lower())[:120]).encode()).hexdigest()[:16]
            if chave in enviados:
                continue
            msg = f"{it['titulo']}\n\nGatilho: \"{m.group(0)}\"\nAtivo: {tk} ({a.get('nome', '')})\n" \
                  f"Regra: avaliar Quarentena; nao vender por impulso (01_POLICY s.5)."
            if enviar(f"URGENTE {tk}: possivel evento grave", msg, it["link"]):
                enviados[chave] = agora.isoformat()
                n += 1
                print(f"ALERTA {tk}: {it['titulo']}")
            if n >= MAX_ALERTAS:
                break
        if n >= MAX_ALERTAS:
            break
        time.sleep(1.0)  # gentileza com o Google News

    estado["ultimaExecucao"] = agora.isoformat()
    if not DRY:
        with open(ESTADO, "w", encoding="utf-8") as f:
            json.dump(estado, f, ensure_ascii=False, indent=1, sort_keys=True)
    print(f"Radar concluido: {n} alerta(s) novo(s), {len(ativos)} ativos varridos.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
