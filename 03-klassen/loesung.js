// Übung 03: Klassen schalten mit classList, Musterlösung

// 1. add fügt eine Klasse hinzu, vorhandene bleiben erhalten
document.body.classList.add("geladen");

// 2. NodeList mit for..of durchlaufen, pro Element classList bearbeiten
const karten = document.querySelectorAll(".karte");
for (const karte of karten) {
    karte.classList.add("sichtbar");
    karte.classList.remove("neu");
}

// 3. toggle entfernt eine vorhandene Klasse und fügt eine fehlende hinzu
document.getElementById("karte-luna").classList.toggle("reserviert");

// 4. gleiche Methode, hier wird die Klasse hinzugefügt
document.getElementById("karte-mira").classList.toggle("favorit");

// 5. replace tauscht eine Klasse gegen eine andere
const felix = document.getElementById("karte-felix");
felix.classList.replace("alt", "senior");

// 6. contains liefert true oder false
document.getElementById("felix-info").textContent =
    felix.classList.contains("kastriert") ? "kastriert" : "nicht kastriert";

// 7. Text vergleichen, dann Klasse setzen
for (const li of document.querySelectorAll(".merkmale li")) {
    if (li.textContent.trim() === "Freigänger") {
        li.classList.add("aussen");
    }
}

// 8. className ersetzt den ganzen Klassenstring
document.getElementById("hinweis").className = "box warnung";

// 9. style setzt einen Inline-Style, camelCase und mit Einheit
document.getElementById("spenden-balken").style.width = "60%";

// 10. toggle mit zweitem Argument: true setzt, false entfernt
document.getElementById("banner").classList.toggle("versteckt", karten.length < 3);
