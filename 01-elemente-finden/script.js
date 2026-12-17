// Übung 01: Elemente finden
// Das HTML darf nicht verändert werden. Ergänze die nummerierten Blöcke gemäss Arbeitsblatt.
// Jeder Block schreibt sein Ergebnis per textContent in das passende <dd> im Bereich «Ausgabe des Skripts».
// Prüfen: in der Konsole check() aufrufen.

// 1. Hauptüberschrift h1 finden, ihren Text nach #aus-titel schreiben
const h1 = document.querySelector("h1").textContent;
document.querySelector("#aus-titel").textContent = h1;

// 2. Alle Katzenkarten (article.katze) zählen, Anzahl nach #aus-anzahl-katzen
const anzahlKarten = document.querySelectorAll("article.katze");
document.querySelector("#aus-anzahl-katzen").textContent = anzahlKarten.length;

// 3. Alle Links in der Navigation zählen, Anzahl nach #aus-anzahl-links
const anzahlLinks = document.querySelectorAll("nav a");
document.querySelector("#aus-anzahl-links").textContent = anzahlLinks.length;

// 4. Ersten Absatz direkt in main finden, Text nach #aus-erster-absatz
const absatz = document.querySelector("main > p").textContent;
document.querySelector("#aus-erster-absatz").textContent = absatz;

// 5. Letzte Katzenkarte finden, Text ihrer h3 nach #aus-letzte-katze
const letzteKarte = document.querySelectorAll("article.katze");
document.querySelector("#aus-letzte-katze").textContent = letzteKarte[letzteKarte.length-1].querySelector("h3").textContent;

// 6. Karten mit data-status="reserviert" zählen (Attributselektor), Anzahl nach #aus-anzahl-reserviert
const reserviert = document.querySelectorAll(".karte[data-status=reserviert]");
document.querySelector("#aus-anzahl-reserviert").textContent= reserviert.length;

// 7. Vom Button #spende-button aus die umgebende section finden (closest), Text ihrer h2 nach #aus-sektion-button
const button = document.getElementById("spende-button").closest("section").querySelector("h2").textContent;
document.querySelector("#aus-sektion-button").textContent = button;

// 8. Datenzeilen der Tabelle zählen (tbody tr), Anzahl nach #aus-anzahl-zeilen
const tabelleAnzahl = document.querySelectorAll("tbody tr").length;
document.querySelector("#aus-anzahl-zeilen").textContent = tabelleAnzahl;

// 9. Prüfen, ob #hinweis der Klasse wichtig entspricht (matches), «ja» oder «nein» nach #aus-hinweis-wichtig
const hinweis = document.getElementById("hinweis").matches(".wichtig")? "ja":"nein";
document.querySelector("#aus-hinweis-wichtig").textContent = hinweis;

// 10. Zweites Kindelement der Navigationsliste (children), Text nach #aus-zweiter-menupunkt
const navKindZwei = document.querySelector("nav ul").children[1].textContent;
document.querySelector("#aus-zweiter-menupunkt").textContent = navKindZwei;