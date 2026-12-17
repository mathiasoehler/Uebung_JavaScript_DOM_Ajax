// Übung 09: async/await mit try/catch und Ladezustand, Musterlösung

const status = document.getElementById("status");
const spinner = document.getElementById("spinner");
const liste = document.getElementById("katzenliste");
const ladenButton = document.getElementById("laden");

// 1. Listener. Die async-Funktion gibt ein Promise zurück, das hier niemand braucht,
//    weil alle Fehler innerhalb der Funktion gefangen werden.
ladenButton.addEventListener("click", function () {
    ladeKatzen("katzen.json");
});
document.getElementById("laden-kaputt").addEventListener("click", function () {
    ladeKatzen("gibt-es-nicht.json");
});
document.getElementById("laden-alles").addEventListener("click", ladeStatistik);

async function ladeKatzen(url) {
    // 2. Ladezustand, läuft synchron bis zum ersten await
    status.textContent = "Lade…";
    spinner.hidden = false;
    ladenButton.disabled = true;

    try {
        // 3. await pausiert die Funktion, bis die Antwort da ist
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        // 4. zweites await für den Body
        const daten = await response.json();
        liste.replaceChildren();
        for (const katze of daten.katzen) {
            const li = document.createElement("li");
            li.textContent = katze.name;
            liste.append(li);
        }

        // 5. Erfolg melden
        status.textContent = `Geladen: ${daten.katzen.length} Katzen`;
        document.getElementById("zuletzt").textContent =
            "Zuletzt geladen: " + new Date().toLocaleTimeString("de-CH");
    } catch (error) {
        // 6. fetch lehnt nur bei Netzproblemen ab, dann mit TypeError. HTTP-Fehler kommen aus dem eigenen throw.
        if (error instanceof TypeError) {
            status.textContent = "Verbindungsfehler, bitte später erneut versuchen";
        } else {
            status.textContent = "Fehler: " + error.message;
        }
    } finally {
        // 7. läuft immer, sonst dreht der Spinner im Fehlerfall ewig
        spinner.hidden = true;
        ladenButton.disabled = false;
    }
}

// 8. Promise.all startet beide Anfragen gleichzeitig und wartet auf beide
async function ladeStatistik() {
    try {
        const [antwortKatzen, antwortVermittlungen] = await Promise.all([
            fetch("katzen.json"),
            fetch("vermittlungen.json"),
        ]);
        if (!antwortKatzen.ok || !antwortVermittlungen.ok) {
            throw new Error("Eine der Dateien fehlt");
        }
        const katzen = await antwortKatzen.json();
        const vermittlungen = await antwortVermittlungen.json();
        document.getElementById("statistik").textContent =
            `${katzen.katzen.length} Katzen, ${vermittlungen.vermittlungen.length} Vermittlungen`;
    } catch (error) {
        document.getElementById("statistik").textContent = "Statistik nicht verfügbar: " + error.message;
    }
}
