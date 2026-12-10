const favouritelist = document.querySelector(".favourite_list");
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
if (favourites.length === 0) {
    favouritelist.innerHTML = `
        <p class="empty_message">
            You haven't added any favourite books yet!
        </p>
    `;
}

favourites.forEach((book) => {
    console.log(book);
    const card = document.createElement("article");
    card.classList.add("favourite_card");
    const bookinfo = document.createElement("div");
    bookinfo.classList.add("book_info");
    const imagecontainer = document.createElement("div");
    imagecontainer.classList.add("book_img");
    if (book.cover) {
        const img = document.createElement("img");
        img.src = `https://covers.openlibrary.org/b/id/${book.cover}-M.jpg`;
        img.alt = `cover of ${book.title}`;
        imagecontainer.appendChild(img);
    }
    else {
        imagecontainer.style.backgroundColor = "#8B5E67";
        imagecontainer.innerHTML = '<i class="fa-solid fa-book-open"></i>';
    }
    bookinfo.appendChild(imagecontainer);

    const bookdetails = document.createElement("div");
    bookdetails.classList.add("book_details");

    const title = document.createElement("h3");
    title.classList.add("book_title");
    title.textContent = book.title || "Title unavailable";
    bookdetails.appendChild(title);

    const author = document.createElement("p");
    author.classList.add("book_author");
    author.textContent = book.author || "Author unavailable";
    bookdetails.appendChild(author);

    const genre = document.createElement("p");
    genre.classList.add("book_genre");
    genre.textContent = book.genre || "Genre unavailable";
    bookdetails.appendChild(genre);

    const year = document.createElement("p");
    year.classList.add("book_year");
    year.textContent = book.year || "Year unavailable";
    bookdetails.appendChild(year);

    bookinfo.appendChild(bookdetails);
    card.appendChild(bookinfo);

    const actionbuttons = document.createElement("div");
    actionbuttons.classList.add("action_buttons");

    const detailsLink = document.createElement("a");
    detailsLink.href = `details.html?key=${encodeURIComponent(book.key)}`;
    detailsLink.textContent = "View Details";
    detailsLink.classList.add("view_details");
    actionbuttons.appendChild(detailsLink);

    const removebtn = document.createElement("button");
    removebtn.textContent = "Remove from Favourites";
    removebtn.classList.add("remove_favourite");
    actionbuttons.appendChild(removebtn);

    card.appendChild(actionbuttons);
    favouritelist.appendChild(card);

    removebtn.addEventListener("click", () => {
        favourites = favourites.filter((fav) => fav.key !== book.key);
        localStorage.setItem("favourites", JSON.stringify(favourites));
        card.remove();
        alert("Book removed from favourites!");
        if (favourites.length === 0) {
            favouritelist.innerHTML = `
        <p class="empty_message">
            You haven't added any favourite books yet!
        </p>
    `;
        }
    });
});