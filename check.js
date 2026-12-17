/* check.js: prüft die Erwartungen des Arbeitsblatts gegen das DOM und zählt Treffer.

   Verwendung
   - index.html und loesung.html jeder Übung binden diese Datei bereits ein. In der Konsole check() aufrufen.
   - In einer Seite ohne Einbindung in der Konsole einfügen:
       var s = document.createElement("script"); s.src = "../check.js"; s.onload = check; document.head.append(s);
   - Mit ?check in der URL läuft die Prüfung nach dem Laden automatisch und schreibt das Ergebnis
     zusätzlich in ein <pre id="check-ergebnis"> am Seitenende. So prüft pruefe.py alle Lösungen headless.

   Die Prüfung löst Klicks, Eingaben und Formularabsendungen selbst aus. Danach ist die Seite verändert,
   zum erneuten Üben die Seite neu laden. Welche Übung geprüft wird, ergibt sich aus dem Ordnernamen. */
(function () {
    "use strict";

    // Konsolenfehler zählen, ab dem Moment, in dem check.js geladen ist (vor script.js)
    const konsolenFehler = [];
    window.addEventListener("error", function (e) { konsolenFehler.push(e.message); });
    window.addEventListener("unhandledrejection", function (e) {
        konsolenFehler.push(String(e.reason && e.reason.message ? e.reason.message : e.reason));
    });

    // Hilfsfunktionen
    const $ = function (s, wurzel) { return (wurzel || document).querySelector(s); };
    const $$ = function (s, wurzel) { return Array.from((wurzel || document).querySelectorAll(s)); };
    const text = function (el) { return el ? el.textContent.trim() : null; };
    const texte = function (s, wurzel) { return $$(s, wurzel).map(text); };
    const gleich = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };
    const warte = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    async function bis(bedingung, timeout) {
        const start = Date.now();
        while (Date.now() - start < (timeout || 3000)) {
            try { if (bedingung()) { return true; } } catch (e) { /* weiter warten */ }
            await warte(40);
        }
        return false;
    }
    const klick = function (el) {
        if (!el) { return false; }
        return el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
    };
    const ereignis = function (el, typ, init) {
        if (!el) { return; }
        el.dispatchEvent(new Event(typ, Object.assign({ bubbles: true, cancelable: true }, init || {})));
    };
    const tippe = function (el, wert) {
        if (!el) { return; }
        el.value = wert;
        ereignis(el, "input");
    };

    function sammler() {
        const liste = [];
        return {
            liste: liste,
            erwarte: function (beschreibung, ok, punkte) {
                liste.push({ beschreibung: beschreibung, ok: Boolean(ok), punkte: punkte || 1 });
            },
        };
    }

    const PRUEFUNGEN = {

        "01-elemente-finden": async function (t) {
            const ersterAbsatz = text($("main > p"));
            t.erwarte("1. #aus-titel zeigt den Text der h1", text($("#aus-titel")) === text($("h1")));
            t.erwarte("2. #aus-anzahl-katzen ist 4", text($("#aus-anzahl-katzen")) === "4");
            t.erwarte("3. #aus-anzahl-links ist 4", text($("#aus-anzahl-links")) === "4");
            t.erwarte("4. #aus-erster-absatz zeigt den ersten Absatz in main", text($("#aus-erster-absatz")) === ersterAbsatz);
            t.erwarte("5. #aus-letzte-katze ist Oskar", text($("#aus-letzte-katze")) === "Oskar");
            t.erwarte("6. #aus-anzahl-reserviert ist 2", text($("#aus-anzahl-reserviert")) === "2");
            t.erwarte("7. #aus-sektion-button ist Spenden", text($("#aus-sektion-button")) === "Spenden");
            t.erwarte("8. #aus-anzahl-zeilen ist 4", text($("#aus-anzahl-zeilen")) === "4");
            t.erwarte("9. #aus-hinweis-wichtig ist ja", text($("#aus-hinweis-wichtig")) === "ja");
            t.erwarte("10. #aus-zweiter-menupunkt ist Katzen", text($("#aus-zweiter-menupunkt")) === "Katzen");
        },

        "02-text-attribute": async function (t) {
            const name = $("#name");
            const jahre = new Date().getFullYear() - Number(name.getAttribute("data-geburtsjahr"));
            const foto = $("#foto");
            const link = $("#tierschutz-link");
            const status = $("#status");
            const suche = $("#suche");
            t.erwarte("1. #name hat den Text Mira", text(name) === "Mira");
            t.erwarte("2. #beschreibung enthält ein strong mit Text ruhige",
                text($("#beschreibung strong")) === "ruhige" && text($("#beschreibung")).startsWith("Mira ist eine"));
            t.erwarte("3. #alter zeigt «" + jahre + " Jahre» aus data-geburtsjahr gerechnet", text($("#alter")) === jahre + " Jahre");
            t.erwarte("4. #foto: src mira.svg, alt gesetzt, width entfernt",
                (foto.getAttribute("src") || "").endsWith("mira.svg") && foto.alt === "Mira, eine graue Katze" && !foto.hasAttribute("width"));
            t.erwarte("5. #tierschutz-link: href, target _blank und Text Tierschutz Schweiz",
                link.getAttribute("href") === "https://www.tierschutz.com" && link.getAttribute("target") === "_blank" && text(link) === "Tierschutz Schweiz");
            t.erwarte("6. #status: data-status reserviert und Text Reserviert",
                status.getAttribute("data-status") === "reserviert" && text(status) === "Reserviert");
            t.erwarte("7. #hinweis ist hidden", $("#hinweis").hidden === true);
            t.erwarte("8. #spenden ist disabled und umbenannt",
                $("#spenden").disabled === true && text($("#spenden")) === "Spenden zurzeit nicht möglich");
            t.erwarte("9. document.title ist «Mira | Katzenauffangstation Moosberg»", document.title === "Mira | Katzenauffangstation Moosberg");
            t.erwarte("10. #suche: value-Property Mira, Attribut value unverändert Suchbegriff",
                suche.value === "Mira" && suche.getAttribute("value") === "Suchbegriff");
        },

        "03-klassen": async function (t) {
            const karten = $$(".karte");
            const aussen = $$(".merkmale li.aussen");
            t.erwarte("1. body hat die Klasse geladen", document.body.classList.contains("geladen"));
            t.erwarte("2. alle Karten haben sichtbar und keine mehr neu",
                karten.length === 3 && karten.every(function (k) { return k.classList.contains("sichtbar") && !k.classList.contains("neu"); }));
            t.erwarte("3. #karte-luna hat reserviert nicht mehr", !$("#karte-luna").classList.contains("reserviert"));
            t.erwarte("4. #karte-mira hat favorit", $("#karte-mira").classList.contains("favorit"));
            t.erwarte("5. #karte-felix hat senior statt alt",
                $("#karte-felix").classList.contains("senior") && !$("#karte-felix").classList.contains("alt"));
            t.erwarte("6. #felix-info zeigt kastriert", text($("#felix-info")) === "kastriert");
            t.erwarte("7. genau die zwei Freigänger-Punkte haben aussen",
                aussen.length === 2 && aussen.every(function (li) { return text(li) === "Freigänger"; }));
            t.erwarte("8. #hinweis hat className «box warnung»", $("#hinweis").className.trim() === "box warnung");
            t.erwarte("9. #spenden-balken hat Inline-Breite 60%", $("#spenden-balken").style.width === "60%");
            t.erwarte("10. #banner ist nicht mehr versteckt (3 Karten)", !$("#banner").classList.contains("versteckt"));
        },

        "04-events": async function (t) {
            const zaehler = $("#zaehler");
            const plus = $("#zaehler-plus");
            const minus = $("#zaehler-minus");
            const eingabe = $("#eingabe");
            klick(plus); klick(plus);
            const plusGeht = text(zaehler) === "2";
            t.erwarte("1. zwei Klicks auf +1 ergeben 2", plusGeht);
            klick(minus); klick(minus); klick(minus);
            t.erwarte("2. drei Klicks auf −1 ergeben 0, nicht −1", plusGeht && text(zaehler) === "0");
            tippe(eingabe, "Mira");
            t.erwarte("3. Eingabe «Mira» erscheint in #vorschau", text($("#vorschau")) === "Mira");
            eingabe.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
            t.erwarte("4. Enter gibt #vorschau die Klasse bestaetigt", $("#vorschau").classList.contains("bestaetigt"));
            const karten = $$(".karte");
            klick(karten[1].querySelector("h3"));
            t.erwarte("5. Klick in die zweite Karte wählt nur diese aus",
                karten[1].classList.contains("ausgewaehlt") && !karten[0].classList.contains("ausgewaehlt") && !karten[2].classList.contains("ausgewaehlt"));
            klick($("#farbe"));
            const dunkel = document.body.classList.contains("dunkel");
            klick($("#farbe"));
            t.erwarte("6. #farbe schaltet dunkel am body ein und wieder aus", dunkel && !document.body.classList.contains("dunkel"));
            klick($("#einmal")); klick($("#einmal")); klick($("#einmal"));
            t.erwarte("7. #einmal zählt nach drei Klicks nur 1", text($("#einmal-zaehler")) === "1");
            klick($("#stopp"));
            klick(plus);
            t.erwarte("8. nach Stopp zählt +1 nicht mehr (bleibt 0)", plusGeht && text(zaehler) === "0");
            const logButton = $("#log-button");
            klick(logButton);
            logButton.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
            t.erwarte("9. #protokoll enthält click und mouseenter", gleich(texte("#protokoll li"), ["click", "mouseenter"]));
            $("#doppel").dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
            t.erwarte("10. Doppelklick setzt den Text von #doppel", text($("#doppel")) === "Doppelklick erkannt");
        },

        "05-elemente-erzeugen": async function (t) {
            const liste = $("#katzenliste");
            const lis = $$("#katzenliste > li");
            const erwartet = ["Luna, 2 Jahre", "Mira, 3 Jahre", "Felix, 7 Jahre", "Nala, 4 Jahre"];
            const namen = lis.map(function (li) { return li.firstChild ? li.firstChild.textContent.trim() : ""; });
            t.erwarte("1. vier li mit Text «Name, N Jahre» (Simba entfernt, Luna vorne)", gleich(namen, erwartet));
            t.erwarte("2. jedes li hat Klasse katze und data-status",
                lis.length > 0 && lis.every(function (li) { return li.classList.contains("katze") && ["frei", "reserviert"].includes(li.dataset.status); }));
            const felix = lis.find(function (li) { return li.textContent.includes("Felix"); });
            t.erwarte("3. nur Felix trägt span.badge mit Text reserviert",
                felix && text(felix.querySelector("span.badge")) === "reserviert" && $$("#katzenliste span.badge").length === 1);
            t.erwarte("4. kein li mit data-status vermittelt", lis.length > 0 && $$('#katzenliste li[data-status="vermittelt"]').length === 0 && !liste.textContent.includes("Simba"));
            t.erwarte("5. #anzahl zeigt «4 Katzen»", text($("#anzahl")) === "4 Katzen");
            const vorher = liste.previousElementSibling;
            t.erwarte("6. direkt vor der Liste steht eine h2 «Aktuelle Katzen»", vorher && vorher.tagName === "H2" && text(vorher) === "Aktuelle Katzen");
            const nachher = liste.nextElementSibling;
            t.erwarte("7. direkt nach der Liste steht p.hinweis «Stand: heute aktualisiert»",
                nachher && nachher.matches("p.hinweis") && text(nachher) === "Stand: heute aktualisiert");
            const meldung = $("#meldungen").lastElementChild;
            t.erwarte("8. #meldungen endet mit p.ok «Liste geladen»", meldung && meldung.matches("p.ok") && text(meldung) === "Liste geladen");
            t.erwarte("9. #merkmale hat die vier Merkmale als li",
                gleich(texte("#merkmale > li"), ["geimpft", "gechipt", "kastriert", "tierärztlich untersucht"]));
            t.erwarte("10. Luna steht an erster Stelle und ist nur einmal da",
                namen[0] === "Luna, 2 Jahre" && liste.textContent.split("Luna").length === 2);
        },

        "06-formular": async function (t) {
            const form = $("#anfrage");
            const felder = form.elements;
            let verhindert = null;
            document.addEventListener("submit", function (e) { verhindert = e.defaultPrevented; e.preventDefault(); });

            form.requestSubmit();
            t.erwarte("1. submit wird mit preventDefault abgefangen", verhindert === true);
            const erwartet = ["Name: mindestens 2 Zeichen", "E-Mail: ungültige Adresse", "Alter: mindestens 18 Jahre", "Wohnsituation: bitte wählen", "Bedingungen: bitte akzeptieren"];
            const fehler = texte("#fehler li");
            t.erwarte("2. leeres Formular liefert fünf Fehler in #fehler", fehler.length === 5);
            t.erwarte("3. Fehlertext Name stimmt", fehler.includes(erwartet[0]));
            t.erwarte("4. Fehlertext E-Mail stimmt", fehler.includes(erwartet[1]));
            t.erwarte("5. Fehlertext Alter stimmt", fehler.includes(erwartet[2]));
            t.erwarte("6. Fehlertexte Wohnsituation und Bedingungen stimmen", fehler.includes(erwartet[3]) && fehler.includes(erwartet[4]));
            t.erwarte("7. name, email und alter tragen die Klasse ungueltig",
                ["name", "email", "alter"].every(function (n) { return felder[n].classList.contains("ungueltig"); }));

            tippe(felder.name, "Anna Muster");
            tippe(felder.email, "anna@example.ch");
            tippe(felder.alter, "34");
            felder.katze.value = "Felix";
            form.querySelector('input[name="wohnen"][value="Haus mit Garten"]').checked = true;
            felder.agb.checked = true;
            form.requestSubmit();
            t.erwarte("8. gültige Eingaben ergeben die Zusammenfassung",
                text($("#zusammenfassung")) === "Anna Muster (34) möchte Felix adoptieren, Wohnsituation: Haus mit Garten.");
            t.erwarte("9. Fehlerliste leer, Markierungen weg, Formular zurückgesetzt",
                $$("#fehler li").length === 0 && !felder.name.classList.contains("ungueltig") && felder.name.value === "" && felder.agb.checked === false);
            tippe(felder.nachricht, "Hallo Moosberg");
            t.erwarte("10. #anzahl-zeichen zeigt «14 / 200»", text($("#anzahl-zeichen")) === "14 / 200");
        },

        "07-delegation": async function (t) {
            const liste = $("#katzenliste");
            const fehlerVorher = konsolenFehler.length;
            const mira = liste.querySelector('li[data-name="Mira"]');
            klick(mira);
            t.erwarte("2. Klick ins li wählt Mira aus", mira.classList.contains("ausgewaehlt"));
            klick(mira.querySelector('[data-aktion="favorit"]'));
            t.erwarte("3. Favorit-Button setzt favorit, Auswahl bleibt", mira.classList.contains("favorit") && mira.classList.contains("ausgewaehlt"));
            klick(mira.querySelector('[data-aktion="entfernen"]'));
            t.erwarte("4. Entfernen-Button entfernt das li", !document.body.contains(mira) && liste.children.length === 2);
            const anzahlNachEntfernen = text($("#anzahl"));
            klick($("#neu"));
            const neu = liste.lastElementChild;
            t.erwarte("5. #neu hängt «Katze 3» mit zwei Buttons an",
                liste.children.length === 3 && neu && neu.dataset.name === "Katze 3" && neu.textContent.includes("Katze 3") &&
                neu.querySelector('[data-aktion="favorit"]') && neu.querySelector('[data-aktion="entfernen"]'));
            t.erwarte("6. #anzahl zeigt nach Entfernen 2 und nach Hinzufügen 3", anzahlNachEntfernen === "2" && text($("#anzahl")) === "3");
            klick(neu);
            t.erwarte("1. das neue li reagiert ohne eigenen Listener (Delegation)", neu && neu.classList.contains("ausgewaehlt"));
            klick($("#innen"));
            t.erwarte("7. Klick auf Innen protokolliert innen, dann aussen", gleich(texte("#protokoll li"), ["innen", "aussen"]));
            klick($("#stopp"));
            t.erwarte("8. Stopp protokolliert nur stopp", gleich(texte("#protokoll li"), ["innen", "aussen", "stopp"]));
            let menuVerhindert = null;
            document.addEventListener("click", function (e) {
                if (e.target.closest("#menu a")) { menuVerhindert = e.defaultPrevented; e.preventDefault(); }
            });
            klick($('#menu a[data-seite="Katzen"]'));
            t.erwarte("9. Menülink wird abgefangen und #seite zeigt Katzen", menuVerhindert === true && text($("#seite")) === "Katzen");
            const ausgewaehltVorher = $$("#katzenliste li.ausgewaehlt").length;
            klick(liste);
            t.erwarte("10. Klick auf das ul selbst ändert nichts und wirft keinen Fehler",
                ausgewaehltVorher > 0 && $$("#katzenliste li.ausgewaehlt").length === ausgewaehltVorher && konsolenFehler.length === fehlerVorher && liste.children.length === 3);
        },

        "08-fetch-then": async function (t) {
            const liste = $("#katzenliste");
            klick($("#laden"));
            const geladen = await bis(function () { return liste.children.length > 0 && text($("#status")).startsWith("Geladen"); });
            t.erwarte("1. Klick auf #laden füllt die Liste aus katzen.json", geladen);
            t.erwarte("6. sechs li mit «Name, N Jahre»",
                gleich(texte("#katzenliste li"), ["Mira, 3 Jahre", "Felix, 7 Jahre", "Luna, 2 Jahre", "Simba, 5 Jahre", "Nala, 4 Jahre", "Oskar, 9 Jahre"]));
            t.erwarte("7. #anzahl zeigt «6 Katzen»", text($("#anzahl")) === "6 Katzen");
            t.erwarte("8. #reserviert zeigt Felix und Oskar", gleich(texte("#reserviert li"), ["Felix", "Oskar"]));
            t.erwarte("9. #aelteste zeigt «Oskar mit 9 Jahren»", text($("#aelteste")) === "Oskar mit 9 Jahren");
            t.erwarte("10. #status zeigt «Geladen: 6 Katzen»", text($("#status")) === "Geladen: 6 Katzen");
            klick($("#laden"));
            await warte(400);
            t.erwarte("5. zweiter Klick erzeugt keine Duplikate", liste.children.length === 6 && $$("#reserviert li").length === 2);
            klick($("#laden-kaputt"));
            const fehler = await bis(function () { return text($("#status")).startsWith("Fehler"); });
            t.erwarte("2./4. fehlende Datei führt über response.ok in den catch", fehler);
            t.erwarte("4. #status zeigt «Fehler beim Laden: HTTP 404»", text($("#status")) === "Fehler beim Laden: HTTP 404");
            t.erwarte("3. Daten kamen als JSON an (Liste blieb nach dem Fehler bestehen)", liste.children.length === 6);
        },

        "09-async-await": async function (t) {
            const liste = $("#katzenliste");
            const status = $("#status");
            const spinner = $("#spinner");
            const button = $("#laden");
            klick(button);
            t.erwarte("2a. direkt nach dem Klick steht «Lade…» in #status", /^Lade(…|\.\.\.)$/.test(text(status)));
            t.erwarte("2b. Spinner ist sichtbar und #laden deaktiviert", spinner.hidden === false && button.disabled === true);
            const geladen = await bis(function () { return liste.children.length === 6; });
            t.erwarte("4. sechs Katzennamen in der Liste", geladen && gleich(texte("#katzenliste li"), ["Mira", "Felix", "Luna", "Simba", "Nala", "Oskar"]));
            t.erwarte("5a. #status zeigt «Geladen: 6 Katzen»", text(status) === "Geladen: 6 Katzen");
            t.erwarte("5b. #zuletzt beginnt mit «Zuletzt geladen:»", text($("#zuletzt")).startsWith("Zuletzt geladen:"));
            t.erwarte("7a. nach Erfolg: Spinner weg, Button aktiv", geladen && spinner.hidden === true && button.disabled === false);
            klick($("#laden-kaputt"));
            const fehlerGemeldet = await bis(function () { return text(status).startsWith("Fehler"); });
            t.erwarte("3./6. fehlende Datei ergibt «Fehler: HTTP 404»", text(status) === "Fehler: HTTP 404");
            t.erwarte("7b. nach Fehler: Spinner weg, Button aktiv", fehlerGemeldet && spinner.hidden === true && button.disabled === false);
            const echtesFetch = window.fetch;
            window.fetch = function () { return Promise.reject(new TypeError("Failed to fetch")); };
            klick(button);
            await bis(function () { return text(status).startsWith("Verbindungsfehler"); });
            window.fetch = echtesFetch;
            t.erwarte("6. Netzfehler (TypeError) ergibt die Verbindungsfehler-Meldung", text(status) === "Verbindungsfehler, bitte später erneut versuchen");
            klick($("#laden-alles"));
            await bis(function () { return text($("#statistik")) !== ""; });
            t.erwarte("8. #statistik zeigt «6 Katzen, 3 Vermittlungen» (Promise.all)", text($("#statistik")) === "6 Katzen, 3 Vermittlungen");
        },

        "10-pruefungssimulation": async function (t) {
            const loaned = $("#booksLoaned");
            const authors = $("#authors");
            const error = $("#error");
            klick($("#btnLoad"));
            const geladen = await bis(function () { return loaned.children.length > 0 && authors.children.length > 0; });
            t.erwarte("Klick auf Load startet das Laden und füllt die Listen", geladen, 1);
            t.erwarte("Ausgeliehene Titel: Katzen verstehen, Catwatching", gleich(texte("#booksLoaned li"), ["Katzen verstehen", "Catwatching"]), 2);
            t.erwarte("Autorenliste in Dateireihenfolge",
                gleich(texte("#authors li"), ["Vicky Halls", "Gerd Ludwig", "Jürgen Zentek", "Desmond Morris", "Anna Keller"]), 2);
            t.erwarte("Ältestes Jahr 1986", text($("#oldestYear")) === "1986", 1);
            klick($("#btnLoad"));
            await warte(400);
            t.erwarte("Erneuter Klick erzeugt keine Duplikate", loaned.children.length === 2 && authors.children.length === 5, 1);
            const echtesFetch = window.fetch;
            window.fetch = function () { return Promise.resolve(new Response("Serverfehler", { status: 500 })); };
            klick($("#btnLoad"));
            await bis(function () { return text(error) !== ""; });
            t.erwarte("HTTP 500 führt zur Meldung «Es ist ein Verbindungsfehler aufgetreten»", text(error) === "Es ist ein Verbindungsfehler aufgetreten", 1);
            error.textContent = "";
            window.fetch = function () { return Promise.reject(new TypeError("Failed to fetch")); };
            klick($("#btnLoad"));
            await bis(function () { return text(error) !== ""; });
            t.erwarte("Netzfehler führt zur selben Meldung", text(error) === "Es ist ein Verbindungsfehler aufgetreten", 1);
            window.fetch = echtesFetch;
            klick($("#btnLoad"));
            await bis(function () { return text(error) === ""; });
            t.erwarte("Erfolgreiches Laden löscht die Fehlermeldung wieder", text(error) === "" && loaned.children.length === 2, 1);
        },
    };

    function uebungsName() {
        const teile = location.pathname.split("/").filter(Boolean);
        return teile.length >= 2 ? decodeURIComponent(teile[teile.length - 2]) : "";
    }

    window.check = async function check() {
        const name = uebungsName();
        const pruefung = PRUEFUNGEN[name];
        if (!pruefung) {
            console.warn("check.js: keine Prüfung für den Ordner «" + name + "» hinterlegt.");
            return null;
        }
        const t = sammler();
        try {
            await pruefung(t);
        } catch (e) {
            t.erwarte("Prüfung lief ohne Ausnahme durch (" + e.message + ")", false);
        }
        const total = t.liste.reduce(function (s, e) { return s + e.punkte; }, 0);
        const erreicht = t.liste.filter(function (e) { return e.ok; }).reduce(function (s, e) { return s + e.punkte; }, 0);
        const zeilen = t.liste.map(function (e) {
            return (e.ok ? "✔ " : "✘ ") + e.beschreibung + (e.punkte > 1 ? " (" + e.punkte + " Punkte)" : "");
        });
        zeilen.push("");
        zeilen.push("Ergebnis " + name + ": " + erreicht + " von " + total + " Punkten");
        zeilen.push(konsolenFehler.length
            ? "Konsolenfehler: " + konsolenFehler.length + " (" + konsolenFehler.join(" | ") + ")"
            : "Keine Konsolenfehler");

        console.group("check.js " + name);
        zeilen.forEach(function (z) { console.log(z); });
        console.groupEnd();

        if (new URLSearchParams(location.search).has("check")) {
            let pre = document.getElementById("check-ergebnis");
            if (!pre) {
                pre = document.createElement("pre");
                pre.id = "check-ergebnis";
                document.body.append(pre);
            }
            pre.textContent = zeilen.join("\n");
        }
        return { uebung: name, erreicht: erreicht, total: total, konsolenFehler: konsolenFehler.slice(), liste: t.liste };
    };

    if (new URLSearchParams(location.search).has("check")) {
        window.addEventListener("load", function () { setTimeout(window.check, 100); });
    }
})();
