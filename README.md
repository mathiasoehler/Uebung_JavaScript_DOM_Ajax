# Übung JavaScript DOM und Ajax

Zehn JavaScript-Übungen im Format des Moodle-Prüfungsszenarios: HTML ist fix, das Skript wird ergänzt, bis alle Erwartungen erfüllt sind. Themen sind DOM-Zugriff, Events, Formulare, Event-Delegation und Ajax mit fetch, dazu eine Prüfungssimulation nach dem Muster der Books-Aufgabe.

Einstieg: `aufgaben.html` im Browser öffnen. Dort stehen pro Übung Lernziele, Vorgaben, die prüfbaren Erwartungen, eine Denkfrage mit Antwort und die Links zur Übung und zur Lösung.

| Nr | Thema | Zeit |
|---|---|---|
| 01 | Elemente finden mit querySelector und querySelectorAll | 15 min |
| 02 | Text und Attribute ändern | 15 min |
| 03 | Klassen schalten mit classList | 15 min |
| 04 | Events mit addEventListener und event.target | 20 min |
| 05 | Elemente erzeugen, einfügen, entfernen aus einem Array | 20 min |
| 06 | Formulare auslesen, validieren, preventDefault | 20 min |
| 07 | Event-Delegation und Bubbling | 20 min |
| 08 | fetch mit JSON und then | 15 min |
| 09 | async/await mit try/catch und Ladezustand | 20 min |
| 10 | Prüfungssimulation Books mit Korrekturschlüssel | 20 min |

## Aufbau

Pro Ordner `NN-thema/`:

- `index.html`: nicht verändern. Bindet `../basis.css`, `../check.js` und `script.js` ein.
- `script.js`: Arbeitsdatei mit nummerierten Blöcken, hier wird geschrieben. In Übung 10 ist sie leer wie in der Prüfung.
- `loesung.js` und `loesung.html`: Musterlösung, erst nach Ablauf der Zeit öffnen.
- `katzen.json`, `vermittlungen.json`, `data.json`: lokale Daten für die fetch-Übungen 08 bis 10.

Im Wurzelordner:

- `aufgaben.html`: Arbeitsblatt. Die Haken bei den Titeln werden im Browser gespeichert.
- `basis.css`: gemeinsames Stylesheet. Die Skripte schalten nur Klassen, die hier definiert sind.
- `check.js`: prüft die Erwartungen gegen das DOM und zählt Treffer.
- `pruefe.py`: prüft alle Musterlösungen headless mit Chrome.
- `FRAGEN.md`: Fragen beim Lösen mit Kurzantwort, pro Übung ein Abschnitt, wie beim CSS-Satz.

## Server

Die Übungen 08 bis 10 laden JSON per fetch. Über `file://` blockiert Chrome das, darum laufen alle Seiten über einen lokalen Server. Im Claude-Browser über die launch.json-Konfiguration `webg-js` (Port 8759), von Hand in PowerShell:

```
py -m http.server 8759 --directory "C:\Users\mathi\Claude\Spielwiese\FFHS\WEBG\Uebung JavaScript DOM Ajax"
```

Danach `http://localhost:8759/aufgaben.html` öffnen. Die Übungen 01 bis 07 laufen auch per Doppelklick auf die Datei.

## Prüfen mit check.js

`check.js` ist in jeder `index.html` und `loesung.html` eingebunden. In der Konsole des Browsers (F12) `check()` aufrufen. Die Ausgabe listet jede Erwartung mit Haken oder Kreuz, dann «Ergebnis: N von M Punkten» und die Zahl der Konsolenfehler seit dem Laden der Seite.

Die Prüfung klickt, tippt und sendet selbst, danach ist die Seite verändert. Zum Weiterüben die Seite neu laden. Welche Übung geprüft wird, ergibt sich aus dem Ordnernamen.

In einer Seite ohne Einbindung geht es über die Konsole:

```
var s = document.createElement("script"); s.src = "../check.js"; s.onload = check; document.head.append(s);
```

Mit `?check=1` in der URL läuft die Prüfung nach dem Laden von selbst und schreibt das Ergebnis zusätzlich ans Seitenende.

## Alle Lösungen prüfen

Bei laufendem Server:

```
py pruefe.py
```

`py pruefe.py 08` prüft nur eine Übung, `py pruefe.py --start` prüft die Arbeitsdateien statt der Lösungen und zeigt so den Startstand. Jede Lösung muss volle Punktzahl ohne Konsolenfehler erreichen. Stand 15.12.2026: alle zehn bestanden.

## Regeln beim Lösen

- Nur Modulwissen: DOM-API, Events, fetch, Promises, async/await. Keine Bibliotheken.
- Benutzertext und Serverdaten per `textContent` oder `append` einfügen, `innerHTML` nur für eigenes festes Markup.
- Klassen schalten statt Inline-Styles setzen.
- Erst wenn die Zeit um ist oder alle Erwartungen grün sind, die Lösung öffnen und Zeile für Zeile vergleichen.
