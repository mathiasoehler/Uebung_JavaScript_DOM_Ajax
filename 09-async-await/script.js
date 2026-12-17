// Übung 09: async/await mit try/catch und Ladezustand
// Das HTML darf nicht verändert werden. Ergänze die nummerierten Blöcke gemäss Arbeitsblatt.
// Daten: katzen.json und vermittlungen.json im selben Ordner. Seite über http://localhost:8759/ öffnen.
// Prüfen: in der Konsole check() aufrufen.

const status = document.getElementById("status");
const spinner = document.getElementById("spinner");
const liste = document.getElementById("katzenliste");
const ladenButton = document.getElementById("laden");

// 1. async function ladeKatzen(url) mit try, catch und finally. Klick auf #laden ruft ladeKatzen("katzen.json"),
//    Klick auf #laden-kaputt ruft ladeKatzen("gibt-es-nicht.json")


// 2. Zu Beginn der Funktion, vor dem ersten await: #status «Lade…», #spinner einblenden (hidden false), #laden deaktivieren


// 3. Im try: await fetch(url), bei !response.ok ein Error «HTTP » + status werfen


// 4. await response.json(), dann #katzenliste leeren und pro Katze ein li mit dem Namen anhängen


// 5. Bei Erfolg: #status «Geladen: N Katzen», #zuletzt «Zuletzt geladen: » + aktuelle Uhrzeit (toLocaleTimeString)


// 6. Im catch: ist der Fehler ein TypeError (Netz weg, kein Server), dann #status «Verbindungsfehler, bitte später erneut versuchen»,
//    sonst «Fehler: » + error.message


// 7. Im finally: #spinner ausblenden und #laden wieder aktivieren, egal ob Erfolg oder Fehler


// 8. async function ladeStatistik(): katzen.json und vermittlungen.json parallel laden (Promise.all mit zwei fetch),
//    beide Antworten als JSON lesen, #statistik «N Katzen, M Vermittlungen». Klick auf #laden-alles ruft sie auf

