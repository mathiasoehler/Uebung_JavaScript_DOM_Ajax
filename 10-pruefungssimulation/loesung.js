// Übung 10: Prüfungssimulation Books, Musterlösung

const btnLoad = document.getElementById("btnLoad");
const listLoaned = document.getElementById("booksLoaned");
const listAuthors = document.getElementById("authors");
const pOldestYear = document.getElementById("oldestYear");
const pError = document.getElementById("error");

btnLoad.addEventListener("click", loadBooks);

function loadBooks() {
    fetch("data.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            return response.json();
        })
        .then(function (data) {
            pError.textContent = "";
            renderBooks(data.library.books);
        })
        .catch(function () {
            pError.textContent = "Es ist ein Verbindungsfehler aufgetreten";
        });
}

function renderBooks(books) {
    // Listen leeren, damit ein erneuter Klick keine Duplikate erzeugt
    listLoaned.replaceChildren();
    listAuthors.replaceChildren();

    // Ausgeliehene Bücher
    for (const book of books) {
        if (book.isLoaned) {
            const li = document.createElement("li");
            li.textContent = book.title;
            listLoaned.append(li);
        }
    }

    // Autorinnen und Autoren
    for (const book of books) {
        const li = document.createElement("li");
        li.textContent = book.author;
        listAuthors.append(li);
    }

    // Ältestes Erscheinungsjahr
    const years = books.map(function (book) { return book.year; });
    pOldestYear.textContent = Math.min(...years);
}
