// Übung 02: Text und Attribute ändern, Musterlösung

// 1. textContent für reinen Text
const katzenName = document.getElementById("name");
katzenName.textContent = "Mira";

// 2. innerHTML nur für eigenes, festes Markup, nie für Benutzereingaben
const beschreibung = document.getElementById("beschreibung");
beschreibung.innerHTML = "Mira ist eine <strong>ruhige</strong> Wohnungskatze.";

// 3. dataset liest data-geburtsjahr als String, darum Number
const geburtsjahr = Number(katzenName.dataset.geburtsjahr);
const jahre = new Date().getFullYear() - geburtsjahr;
document.getElementById("alter").textContent = jahre + " Jahre";

// 4. Standardattribute sind als Properties erreichbar
const foto = document.getElementById("foto");
foto.src = "mira.svg";
foto.alt = "Mira, eine graue Katze";
foto.removeAttribute("width");

// 5. setAttribute setzt das Attribut im HTML, der Wert wird String
const link = document.getElementById("tierschutz-link");
link.setAttribute("href", "https://www.tierschutz.com");
link.setAttribute("target", "_blank");
link.textContent = "Tierschutz Schweiz";

// 6. dataset.status entspricht dem Attribut data-status
const status = document.getElementById("status");
status.dataset.status = "reserviert";
status.textContent = "Reserviert";

// 7. hidden ist eine Boolean-Property und wirkt wie display: none
document.getElementById("hinweis").hidden = true;

// 8. disabled ist ebenfalls Boolean
const spenden = document.getElementById("spenden");
spenden.disabled = true;
spenden.textContent = "Spenden zurzeit nicht möglich";

// 9. document.title schreibt das title-Element im head
document.title = "Mira | Katzenauffangstation Moosberg";

// 10. value ist die Property mit dem aktuellen Wert. Das Attribut value bleibt der Startwert
//     und ist weiter über getAttribute("value") lesbar.
document.getElementById("suche").value = "Mira";
