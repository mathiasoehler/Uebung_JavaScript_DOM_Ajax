// Übung 04: Events mit addEventListener und event.target, Musterlösung

const zaehler = document.getElementById("zaehler");
const plus = document.getElementById("zaehler-plus");

// 1. Benannte Funktion, damit sie später wieder entfernt werden kann
function erhoehen() {
    zaehler.textContent = Number(zaehler.textContent) + 1;
}
plus.addEventListener("click", erhoehen);

// 2. Math.max verhindert negative Werte
document.getElementById("zaehler-minus").addEventListener("click", function () {
    zaehler.textContent = Math.max(0, Number(zaehler.textContent) - 1);
});

// 3. input feuert bei jeder Änderung, event.target ist das Eingabefeld
const eingabe = document.getElementById("eingabe");
const vorschau = document.getElementById("vorschau");
eingabe.addEventListener("input", function (event) {
    vorschau.textContent = event.target.value;
});

// 4. keydown mit event.key, nicht mit keyCode
eingabe.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        vorschau.classList.add("bestaetigt");
    }
});

// 5. Ein Listener pro Karte. this und event.currentTarget sind die Karte,
//    event.target kann auch die h3 oder der Absatz darin sein.
for (const karte of document.querySelectorAll(".karte")) {
    karte.addEventListener("click", function (event) {
        event.currentTarget.classList.toggle("ausgewaehlt");
    });
}

// 6. Klasse am body umschalten
document.getElementById("farbe").addEventListener("click", function () {
    document.body.classList.toggle("dunkel");
});

// 7. once: true entfernt den Listener nach dem ersten Aufruf von selbst
const einmalZaehler = document.getElementById("einmal-zaehler");
document.getElementById("einmal").addEventListener("click", function () {
    einmalZaehler.textContent = Number(einmalZaehler.textContent) + 1;
}, { once: true });

// 8. removeEventListener braucht dieselbe Funktionsreferenz wie addEventListener
document.getElementById("stopp").addEventListener("click", function () {
    plus.removeEventListener("click", erhoehen);
});

// 9. Eine Funktion für mehrere Eventtypen, event.type unterscheidet sie
const protokoll = document.getElementById("protokoll");
function protokolliere(event) {
    const li = document.createElement("li");
    li.textContent = event.type;
    protokoll.append(li);
}
const logButton = document.getElementById("log-button");
logButton.addEventListener("click", protokolliere);
logButton.addEventListener("mouseenter", protokolliere);

// 10. dblclick ist ein eigener Eventtyp
const doppel = document.getElementById("doppel");
doppel.addEventListener("dblclick", function () {
    doppel.textContent = "Doppelklick erkannt";
});
