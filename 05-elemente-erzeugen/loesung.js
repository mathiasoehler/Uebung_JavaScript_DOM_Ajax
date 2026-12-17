// Übung 05: Elemente erzeugen, einfügen, entfernen aus einem Array, Musterlösung

const katzen = [
    { name: "Mira", alter: 3, status: "frei" },
    { name: "Felix", alter: 7, status: "reserviert" },
    { name: "Simba", alter: 5, status: "vermittelt" },
    { name: "Nala", alter: 4, status: "frei" },
    { name: "Luna", alter: 2, status: "frei" },
];
const merkmale = ["geimpft", "gechipt", "kastriert", "tierärztlich untersucht"];

const liste = document.getElementById("katzenliste");

// 1. bis 3. Ein Durchlauf über das Array reicht für Text, Klasse, Attribut und Badge
for (const katze of katzen) {
    const li = document.createElement("li");
    li.textContent = `${katze.name}, ${katze.alter} Jahre`;   // 1. sicher als Text
    li.classList.add("katze");                                  // 2. Klasse
    li.dataset.status = katze.status;                           // 2. data-status
    if (katze.status === "reserviert") {                        // 3. Badge
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "reserviert";
        li.append(badge);
    }
    liste.append(li);
}

// 4. Vermittelte Katzen entfernen. Das Element bleibt in der Variablen, ist aber nicht mehr im DOM.
for (const li of liste.querySelectorAll('li[data-status="vermittelt"]')) {
    li.remove();
}

// 5. children zählt nur Elementknoten
document.getElementById("anzahl").textContent = `${liste.children.length} Katzen`;

// 6. before setzt auf gleicher Ebene vor das Element
const titel = document.createElement("h2");
titel.textContent = "Aktuelle Katzen";
liste.before(titel);

// 7. after setzt auf gleicher Ebene nach dem Element
const hinweis = document.createElement("p");
hinweis.className = "hinweis";
hinweis.textContent = "Stand: heute aktualisiert";
liste.after(hinweis);

// 8. insertAdjacentHTML parst den String als HTML. Nur für eigenes Markup ohne Benutzertext.
document.getElementById("meldungen").insertAdjacentHTML("beforeend", '<p class="ok">Liste geladen</p>');

// 9. Fragment sammelt, ein einziges append in die Seite
const fragment = new DocumentFragment();
for (const merkmal of merkmale) {
    const li = document.createElement("li");
    li.textContent = merkmal;
    fragment.append(li);
}
document.getElementById("merkmale").append(fragment);

// 10. Ein Knoten kann nur an einer Stelle sein: Einfügen verschiebt, kein Klonen nötig
liste.prepend(liste.lastElementChild);
