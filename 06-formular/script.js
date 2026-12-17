// Übung 06: Formulare auslesen, validieren, preventDefault
// Das HTML darf nicht verändert werden. Ergänze die nummerierten Blöcke gemäss Arbeitsblatt.
// Das Formular trägt novalidate, der Browser prüft also nichts. Alles läuft über dein Skript.
// Prüfen: in der Konsole check() aufrufen.

const form = document.getElementById("anfrage");
const fehlerListe = document.getElementById("fehler");
const zusammenfassung = document.getElementById("zusammenfassung");

// 1. submit-Listener auf dem Formular, der das Senden mit preventDefault verhindert


// 2. Im Listener alle Werte lesen: name (getrimmt), email, alter als Zahl, katze, wohnen (Radio-Gruppe), agb (checked).
//    Zugriff über form.elements.<name>


// 3. Regel: name kürzer als 2 Zeichen → Fehler «Name: mindestens 2 Zeichen»


// 4. Regel: email passt nicht auf /^[^\s@]+@[^\s@]+\.[^\s@]+$/ → Fehler «E-Mail: ungültige Adresse»


// 5. Regel: alter keine Zahl oder unter 18 → Fehler «Alter: mindestens 18 Jahre»


// 6. Regel: keine Wohnsituation gewählt → Fehler «Wohnsituation: bitte wählen»


// 7. Regel: agb nicht angehakt → Fehler «Bedingungen: bitte akzeptieren»


// 8. Alle Fehler als li in #fehler ausgeben (Liste vorher leeren). Die Felder name, email und alter
//    bekommen bei einem eigenen Fehler die Klasse «ungueltig», sonst wird sie entfernt


// 9. Ohne Fehler: #zusammenfassung zeigt «NAME (ALTER) möchte KATZE adoptieren, Wohnsituation: WOHNEN.»,
//    #fehler bleibt leer, das Formular wird zurückgesetzt (reset)


// 10. Bei jeder Eingabe in #nachricht zeigt #anzahl-zeichen «N / 200», N ist die aktuelle Länge

