// Übung 05: Elemente erzeugen, einfügen, entfernen aus einem Array
// Das HTML darf nicht verändert werden. Ergänze die nummerierten Blöcke gemäss Arbeitsblatt.
// Prüfen: in der Konsole check() aufrufen.

// Diese Daten sind vorgegeben und bleiben stehen.
const katzen = [
    { name: "Mira", alter: 3, status: "frei" },
    { name: "Felix", alter: 7, status: "reserviert" },
    { name: "Simba", alter: 5, status: "vermittelt" },
    { name: "Nala", alter: 4, status: "frei" },
    { name: "Luna", alter: 2, status: "frei" },
];
const merkmale = ["geimpft", "gechipt", "kastriert", "tierärztlich untersucht"];

const liste = document.getElementById("katzenliste");

// 1. Für jede Katze ein li erzeugen (createElement), Text «Name, N Jahre», an #katzenliste anhängen (append)


// 2. Jedes li bekommt die Klasse «katze» und das Attribut data-status mit dem Status der Katze


// 3. Bei Status «reserviert» zusätzlich ein span.badge mit Text «reserviert» ins li hängen


// 4. Alle li mit data-status «vermittelt» wieder entfernen (remove)


// 5. #anzahl: Text «N Katzen», N ist die Zahl der li, die jetzt in der Liste stehen (children.length)


// 6. Eine h2 mit Text «Aktuelle Katzen» erzeugen und direkt vor die Liste setzen (before)


// 7. Einen p.hinweis mit Text «Stand: heute aktualisiert» direkt nach der Liste einfügen (after)


// 8. In #meldungen am Ende per insertAdjacentHTML einfügen: <p class="ok">Liste geladen</p>


// 9. Aus dem Array merkmale li-Elemente bauen, in einem DocumentFragment sammeln und mit einem append an #merkmale hängen


// 10. Das letzte li der Katzenliste an den Anfang verschieben (prepend mit lastElementChild), ohne Kopie

