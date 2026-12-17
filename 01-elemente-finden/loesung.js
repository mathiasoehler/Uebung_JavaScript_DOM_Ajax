// Übung 01: Elemente finden, Musterlösung

// 1. Hauptüberschrift
const h1 = document.querySelector("h1");
document.querySelector("#aus-titel").textContent = h1.textContent;

// 2. Alle Katzenkarten: querySelectorAll liefert eine NodeList mit length
const karten = document.querySelectorAll("article.katze");
document.querySelector("#aus-anzahl-katzen").textContent = karten.length;

// 3. Links in der Navigation
const navLinks = document.querySelectorAll("nav a");
document.querySelector("#aus-anzahl-links").textContent = navLinks.length;

// 4. Erster Absatz direkt in main: querySelector liefert den ersten Treffer
const ersterAbsatz = document.querySelector("main > p");
document.querySelector("#aus-erster-absatz").textContent = ersterAbsatz.textContent;

// 5. Letzte Karte: über den Index der NodeList oder über :last-of-type
const letzteKarte = karten[karten.length - 1];
document.querySelector("#aus-letzte-katze").textContent = letzteKarte.querySelector("h3").textContent;

// 6. Attributselektor funktioniert in querySelectorAll wie in CSS
const reserviert = document.querySelectorAll('.katze[data-status="reserviert"]');
document.querySelector("#aus-anzahl-reserviert").textContent = reserviert.length;

// 7. closest sucht nach oben, querySelector nach unten
const button = document.getElementById("spende-button");
const sektion = button.closest("section");
document.querySelector("#aus-sektion-button").textContent = sektion.querySelector("h2").textContent;

// 8. Nur Zeilen im tbody, der Kopf zählt nicht
const zeilen = document.querySelectorAll("tbody tr");
document.querySelector("#aus-anzahl-zeilen").textContent = zeilen.length;

// 9. matches prüft nur das Element selbst gegen einen Selektor
const hinweis = document.getElementById("hinweis");
document.querySelector("#aus-hinweis-wichtig").textContent = hinweis.matches(".wichtig") ? "ja" : "nein";

// 10. children enthält nur Elementknoten, Index ab 0
const menu = document.querySelector("nav ul");
document.querySelector("#aus-zweiter-menupunkt").textContent = menu.children[1].textContent;
