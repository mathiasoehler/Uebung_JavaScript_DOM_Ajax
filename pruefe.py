"""Prüft alle Musterlösungen headless mit Chrome.

Voraussetzung: der Server läuft, zum Beispiel über die launch.json-Konfiguration webg-js
oder von Hand:  py -m http.server 8759 --directory "<dieser Ordner>"

Aufruf:  py pruefe.py            alle Übungen
         py pruefe.py 08         nur Übung 08
         py pruefe.py --start    Arbeitsdateien (script.js) statt Lösungen prüfen, zeigt den Startstand

Für jede Seite wird loesung.html?check=1 geladen. check.js läuft automatisch und schreibt das
Ergebnis in <pre id="check-ergebnis">, das hier aus dem DOM gelesen wird.
"""
import html
import re
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
BASIS = "http://localhost:8759/"
ORDNER = Path(__file__).parent

start = "--start" in sys.argv
filter_nr = [a for a in sys.argv[1:] if a.isdigit()]
seite = "index.html" if start else "loesung.html"

uebungen = sorted(p.name for p in ORDNER.iterdir() if p.is_dir() and re.match(r"^\d\d-", p.name))
if filter_nr:
    uebungen = [u for u in uebungen if u[:2] in filter_nr]

gesamt_ok = True
for uebung in uebungen:
    url = f"{BASIS}{uebung}/{seite}?check=1"
    befehl = [
        CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars",
        "--virtual-time-budget=20000", "--dump-dom", url,
    ]
    ergebnis = subprocess.run(befehl, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=90)
    treffer = re.search(r'<pre id="check-ergebnis">(.*?)</pre>', ergebnis.stdout, re.S)
    print(f"=== {uebung} ({seite})")
    if not treffer:
        gesamt_ok = False
        print("   kein Ergebnis gefunden: Server auf Port 8759 nicht erreichbar oder Prüfung nicht beendet")
        continue
    text = html.unescape(treffer.group(1))
    for zeile in text.splitlines():
        print("   " + zeile)
    voll = re.search(r"Ergebnis .*: (\d+) von (\d+) Punkten", text)
    if not voll or voll.group(1) != voll.group(2) or "Keine Konsolenfehler" not in text:
        gesamt_ok = False
    print()

print("Alle Lösungen vollständig und fehlerfrei." if gesamt_ok else "Mindestens eine Prüfung ist nicht vollständig.")
sys.exit(0 if gesamt_ok else 1)
