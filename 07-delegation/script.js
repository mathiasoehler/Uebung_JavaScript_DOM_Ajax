// Übung 07: Event-Delegation und Bubbling
// Das HTML darf nicht verändert werden. Ergänze die nummerierten Blöcke gemäss Arbeitsblatt.
// Prüfen: in der Konsole check() aufrufen.

const liste = document.getElementById("katzenliste");
const anzahl = document.getElementById("anzahl");
const protokoll = document.getElementById("protokoll");

// 1. Genau ein click-Listener auf #katzenliste, kein Listener pro li.
//    Im Listener mit event.target.closest("li") das betroffene li finden, ohne li nichts tun


// 2. Klick ins li (nicht auf einen Button) schaltet am li die Klasse «ausgewaehlt» um


// 3. Klick auf den Button mit data-aktion="favorit" schaltet am li die Klasse «favorit» um,
//    die Auswahl aus Block 2 bleibt unverändert


// 4. Klick auf den Button mit data-aktion="entfernen" entfernt das li


// 5. Klick auf #neu hängt ein neues li an: data-name und Text «Katze N» (N = bisherige Anzahl + 1),
//    mit denselben zwei Buttons wie die vorhandenen li. Es muss ohne weiteren Listener funktionieren


// 6. Eine Funktion aktualisiereAnzahl() schreibt die Zahl der li in #anzahl. Nach Entfernen und Hinzufügen aufrufen


// 7. Je ein click-Listener auf #aussen und #innen: beide hängen ein li mit der eigenen id an #protokoll.
//    Ein Klick auf Innen erzeugt so «innen», dann «aussen» (Bubbling)


// 8. Klick auf #stopp protokolliert «stopp» und stoppt das Bubbling (stopPropagation), Aussen und Innen bleiben still


// 9. Ein click-Listener auf #menu: Klick auf einen Link verhindert das Laden der Seite (preventDefault)
//    und schreibt data-seite des Links nach #seite


// 10. Ein Klick direkt auf die Liste (Zwischenraum, event.target ist das ul) darf nichts verändern und keinen Fehler werfen

