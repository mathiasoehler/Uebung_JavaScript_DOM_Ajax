// Übung 08: fetch mit JSON und then, Musterlösung

const status = document.getElementById("status");
const liste = document.getElementById("katzenliste");
const anzahl = document.getElementById("anzahl");
const reserviert = document.getElementById("reserviert");
const aelteste = document.getElementById("aelteste");

// 1. Zwei Buttons, dieselbe Funktion mit verschiedener URL
document.getElementById("laden").addEventListener("click", function () {
    ladeKatzen("katzen.json");
});
document.getElementById("laden-kaputt").addEventListener("click", function () {
    ladeKatzen("gibt-es-nicht.json");
});

// 2. bis 4. fetch in zwei Stufen: zuerst die Antwort mit Status, dann der Body als JSON
function ladeKatzen(url) {
    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("HTTP " + response.status);   // 404 ist für fetch kein Fehler, darum selbst werfen
            }
            return response.json();                           // zweites Promise, wird in der Kette aufgelöst
        })
        .then(function (daten) {
            zeigeKatzen(daten.katzen);
        })
        .catch(function (error) {
            status.textContent = "Fehler beim Laden: " + error.message;
        });
}

// 5. bis 10. Darstellung getrennt vom Laden
function zeigeKatzen(katzen) {
    liste.replaceChildren();          // 5. leeren
    reserviert.replaceChildren();

    for (const katze of katzen) {     // 6.
        const li = document.createElement("li");
        li.textContent = `${katze.name}, ${katze.alter} Jahre`;
        liste.append(li);
    }

    anzahl.textContent = `${katzen.length} Katzen`;   // 7.

    katzen                            // 8. filter liefert ein neues Array
        .filter(function (katze) { return katze.status === "reserviert"; })
        .forEach(function (katze) {
            const li = document.createElement("li");
            li.textContent = katze.name;
            reserviert.append(li);
        });

    let aeltesteKatze = katzen[0];   // 9. Maximum suchen
    for (const katze of katzen) {
        if (katze.alter > aeltesteKatze.alter) {
            aeltesteKatze = katze;
        }
    }
    aelteste.textContent = `${aeltesteKatze.name} mit ${aeltesteKatze.alter} Jahren`;

    status.textContent = `Geladen: ${katzen.length} Katzen`;   // 10.
}
