const params = new URLSearchParams(window.location.search);
const bookey = params.get("key");
console.log(bookey);
const URL = `https://openlibrary.org${bookey}.json`;
console.log(URL);
const booktitle = document.querySelector(".book_title");
const bookauthor = document.querySelector(".book_author");
const bookgenre = document.querySelector(".book_genre");
const bookyear = document.querySelector(".book_year");
const bookdescription = document.querySelector(".book_description p");
const bookimg = document.querySelector(".book_img");
const favouritebtn = document.querySelector(".add_favourite");

const tableauthor = document.querySelector(".table_author");
const tablegenre = document.querySelector(".table_genre");
const tableyear = document.querySelector(".table_year");
const tablepages = document.querySelector(".table_pages");
const tablelanguage = document.querySelector(".table_language");
async function bookDetails() {
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data);
    booktitle.textContent = data.title || "Unavailable";
    const authorKey = data.authors[0].author.key;
    console.log(authorKey)
    const authorUrl = `https://openlibrary.org${authorKey}.json`;
    console.log(authorUrl);
    const authorResponse = await fetch(authorUrl);
    const authordata = await authorResponse.json();
    console.log(authordata);
    const book = {
        key: bookey,
        title: data.title,
        author: authordata.name,
        cover: data.covers ? data.covers[0] : null,
    };
    let favourites = [];
    try {
        const storedFavourites = localStorage.getItem("favourites");
        favourites = storedFavourites ? JSON.parse(storedFavourites) : [];
        if (!Array.isArray(favourites)) {
            favourites = [];
        }
    } catch (error) {
        console.error("Error parsing favourites from localStorage:", error);
        favourites = [];
    }
    console.log(favourites);
    const alreadyExists = favourites.some((fav) => fav.key === bookey);
    if (alreadyExists) {
        favouritebtn.textContent = "Remove from Favourites";
        favouritebtn.style.backgroundColor = "rgb(245, 0, 0)";
    }
    else {
        favouritebtn.textContent = " ❤️ Add to Favourites";
        favouritebtn.style.backgroundColor = "#2563EB";
    }
    favouritebtn.addEventListener("click", () => {
        let favourites = [];
        try {
            const storedFavourites = localStorage.getItem("favourites");
            favourites = storedFavourites ? JSON.parse(storedFavourites) : [];
            if (!Array.isArray(favourites)) {
                favourites = [];
            }
        } catch (error) {
            console.error("Error parsing favourites from localStorage:", error);
            favourites = [];
        }
        console.log(favourites);
        const alreadyExists = favourites.some((fav) => fav.key === bookey);
        if (alreadyExists) {
            favourites = favourites.filter((fav) => fav.key !== bookey);
            favouritebtn.textContent = "❤️ Add to Favourites";
            favouritebtn.style.backgroundColor = "#2563EB";
            alert("Book removed from favourites!");
        }
        else {
            favourites.push(book);
            alert("Book added to favourites!");
            favouritebtn.textContent = "Remove from Favourites";
            favouritebtn.style.backgroundColor = "rgb(245, 0, 0)";
        }
        localStorage.setItem("favourites", JSON.stringify(favourites));
    });
    bookauthor.textContent = authordata.name || "Author Unavailable";
    bookgenre.textContent = data.subjects ? data.subjects.slice(0, 3).join(", ") : "Genre Unavailable";
    bookyear.textContent = data.first_publish_date
        ? ` First Publication: ${data.first_publish_date}`
        : "Publication year unavailable";
    if (data.description) {
        bookdescription.textContent =
            typeof data.description === "string"
                ? data.description
                : data.description.value;
    } else {
        bookdescription.textContent = "Description unavailable";
    }
    if (data.covers && data.covers.length > 0) {
        const img = document.createElement("img");
        img.src = `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`;
        img.alt = `cover of ${data.title}`;
        bookimg.innerHTML = "";
        bookimg.appendChild(img);
    }
    else {
        bookimg.textContent = "Cover unavailable";
    }
    tableauthor.textContent = authordata.name || "Unavailable";

    tablegenre.textContent = data.subjects
        ? data.subjects.slice(0, 3).join(", ")
        : "Unavailable";

    tableyear.textContent = data.first_publish_date || "Unavailable";
    const editionsURL = `https://openlibrary.org${bookey}/editions.json`;

    const editionsResponse = await fetch(editionsURL);
    const editionsData = await editionsResponse.json();
    console.log(editionsData);
    const matchingEdition = editionsData.entries.find(edition =>
        edition.number_of_pages && edition.languages
    );

    if (matchingEdition) {
        tablepages.textContent =
            matchingEdition.number_of_pages || "Unavailable";

        const languagekey = matchingEdition.languages[0].key;
        const languageUrl = `https://openlibrary.org${languagekey}.json`;

        const languageresponse = await fetch(languageUrl);
        const languagedata = await languageresponse.json();
        console.log(languagedata);
        tablelanguage.textContent = languagedata.name || "Unavailable";
    } else {
        tablepages.textContent = "Unavailable";
        tablelanguage.textContent = "Unavailable";
    }
}

bookDetails();


