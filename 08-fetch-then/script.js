// Übung 08: fetch mit JSON und then
// Das HTML darf nicht verändert werden. Ergänze die nummerierten Blöcke gemäss Arbeitsblatt.
// Die Daten liegen in katzen.json im selben Ordner. Die Seite muss über den Server laufen (http://localhost:8759/),
// über file:// blockiert der Browser fetch.
// Prüfen: in der Konsole check() aufrufen.

const status = document.getElementById("status");
const liste = document.getElementById("katzenliste");
const anzahl = document.getElementById("anzahl");
const reserviert = document.getElementById("reserviert");
const aelteste = document.getElementById("aelteste");

// 1. Klick auf #laden ruft ladeKatzen("katzen.json") auf, Klick auf #laden-kaputt ruft ladeKatzen("gibt-es-nicht.json") auf


// 2. Funktion ladeKatzen(url): fetch(url), im ersten then prüfen, ob response.ok. Falls nicht: throw new Error("HTTP " + response.status)


// 3. Im ersten then response.json() zurückgeben, im zweiten then zeigeKatzen(daten.katzen) aufrufen


// 4. catch: #status zeigt «Fehler beim Laden: » gefolgt von error.message


// 5. Funktion zeigeKatzen(katzen): zuerst #katzenliste und #reserviert leeren, damit ein zweiter Klick keine Duplikate erzeugt


// 6. Für jede Katze ein li mit Text «Name, N Jahre» in #katzenliste


// 7. #anzahl: «N Katzen»


// 8. Für jede Katze mit status «reserviert» ein li mit dem Namen in #reserviert (filter oder if)


// 9. #aelteste: «NAME mit N Jahren» für die Katze mit dem höchsten Alter


// 10. #status: «Geladen: N Katzen»

