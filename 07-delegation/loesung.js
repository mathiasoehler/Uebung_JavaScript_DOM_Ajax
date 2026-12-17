// Übung 07: Event-Delegation und Bubbling, Musterlösung

const liste = document.getElementById("katzenliste");
const anzahl = document.getElementById("anzahl");
const protokoll = document.getElementById("protokoll");

// 6. Hilfsfunktion, zählt nur Elementkinder
function aktualisiereAnzahl() {
    anzahl.textContent = liste.children.length;
}

// 1. bis 4. und 10. Ein Listener für alle li, auch für später hinzugefügte.
liste.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (!li) {
        return;                                   // 10. Klick auf das ul selbst
    }
    const aktion = event.target.dataset.aktion;   // undefined, wenn kein Button getroffen wurde
    if (aktion === "favorit") {
        li.classList.toggle("favorit");           // 3.
    } else if (aktion === "entfernen") {
        li.remove();                              // 4.
        aktualisiereAnzahl();
    } else {
        li.classList.toggle("ausgewaehlt");       // 2.
    }
});

// 5. Neues li mit Buttons. Kein neuer Listener nötig, der Klick bubbelt zum ul.
document.getElementById("neu").addEventListener("click", function () {
    const nummer = liste.children.length + 1;
    const li = document.createElement("li");
    li.dataset.name = `Katze ${nummer}`;
    li.textContent = `Katze ${nummer} `;

    const favorit = document.createElement("button");
    favorit.dataset.aktion = "favorit";
    favorit.title = "Favorit";
    favorit.textContent = "★";

    const entfernen = document.createElement("button");
    entfernen.dataset.aktion = "entfernen";
    entfernen.className = "sekundaer";
    entfernen.textContent = "Entfernen";

    li.append(favorit, " ", entfernen);
    liste.append(li);
    aktualisiereAnzahl();
});

// 7. Bubbling: der Klick läuft vom Ziel nach oben, zuerst innen, dann aussen
function protokolliere(event) {
    const li = document.createElement("li");
    li.textContent = event.currentTarget.id;
    protokoll.append(li);
}
document.getElementById("aussen").addEventListener("click", protokolliere);
document.getElementById("innen").addEventListener("click", protokolliere);

// 8. stopPropagation beendet das Bubbling, die Listener darüber laufen nicht mehr
document.getElementById("stopp").addEventListener("click", function (event) {
    event.stopPropagation();
    protokolliere(event);
});

// 9. Delegation auf der Navigation. closest findet den Link, auch wenn ein Kind getroffen wurde.
document.getElementById("menu").addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (!link) {
        return;
    }
    event.preventDefault();
    document.getElementById("seite").textContent = link.dataset.seite;
});
