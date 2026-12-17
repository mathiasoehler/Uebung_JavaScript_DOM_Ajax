// Übung 06: Formulare auslesen, validieren, preventDefault, Musterlösung

const form = document.getElementById("anfrage");
const fehlerListe = document.getElementById("fehler");
const zusammenfassung = document.getElementById("zusammenfassung");

// 1. submit feuert bei Klick auf den Button und bei Enter im Feld. preventDefault stoppt das Senden.
form.addEventListener("submit", function (event) {
    event.preventDefault();

    // 2. form.elements erreicht jedes Feld über sein name-Attribut.
    //    Die Radio-Gruppe liefert als RadioNodeList direkt den gewählten Wert oder "".
    const felder = form.elements;
    const name = felder.name.value.trim();
    const email = felder.email.value.trim();
    const alter = Number(felder.alter.value);
    const katze = felder.katze.value;
    const wohnen = felder.wohnen.value;
    const agb = felder.agb.checked;

    const fehler = [];

    // 3. bis 7. Regeln prüfen, Meldungen sammeln
    if (name.length < 2) {
        fehler.push("Name: mindestens 2 Zeichen");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fehler.push("E-Mail: ungültige Adresse");
    }
    if (felder.alter.value === "" || Number.isNaN(alter) || alter < 18) {
        fehler.push("Alter: mindestens 18 Jahre");
    }
    if (wohnen === "") {
        fehler.push("Wohnsituation: bitte wählen");
    }
    if (!agb) {
        fehler.push("Bedingungen: bitte akzeptieren");
    }

    // 8. Liste leeren und neu füllen, Felder markieren
    fehlerListe.replaceChildren();
    for (const meldung of fehler) {
        const li = document.createElement("li");
        li.textContent = meldung;
        fehlerListe.append(li);
    }
    felder.name.classList.toggle("ungueltig", name.length < 2);
    felder.email.classList.toggle("ungueltig", fehler.includes("E-Mail: ungültige Adresse"));
    felder.alter.classList.toggle("ungueltig", fehler.includes("Alter: mindestens 18 Jahre"));

    // 9. Erfolgsfall
    if (fehler.length === 0) {
        zusammenfassung.textContent = `${name} (${alter}) möchte ${katze} adoptieren, Wohnsituation: ${wohnen}.`;
        form.reset();
    } else {
        zusammenfassung.textContent = "";
    }
});

// 10. input feuert bei jeder Änderung, value.length ist die Zeichenzahl
const nachricht = document.getElementById("nachricht");
const anzahlZeichen = document.getElementById("anzahl-zeichen");
nachricht.addEventListener("input", function () {
    anzahlZeichen.textContent = `${nachricht.value.length} / 200`;
});
