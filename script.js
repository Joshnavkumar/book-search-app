const searchform = document.querySelector("#search_form");
const input = document.querySelector("#book-search");
const resultsList = document.querySelector("#results_list");
const resultsinfo = document.querySelector(".results_info");
let controller = null;
searchform.addEventListener("submit", async (evnt) => {
    evnt.preventDefault();
    console.log("Form submitted");
    const query = input.value.trim();
    console.log(query);
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10&fields=title,author_name,cover_i,first_publish_year,subject,key`;
    resultsinfo.innerHTML = "";
    resultsList.innerHTML = '<div class="loader"></div>';

    try {
        if (controller) {
            controller.abort();
        }
        controller = new AbortController();
        const response = await fetch(url, { signal: controller.signal });
        console.log(response);
        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const data = await response.json();
        const search_heading = document.createElement("h2");
        resultsinfo.appendChild(search_heading);
        search_heading.textContent = "Search Results";

        const search_term = document.createElement("p");
        resultsinfo.appendChild(search_term);
        search_term.textContent = `Showing results for "${query}"`;
        resultsList.innerHTML = "";
        if (data.docs.length === 0) {
            const message = document.createElement("p");
            message.classList.add("empty_msg");
            message.textContent = "No books found. Try another search.";

            resultsList.appendChild(message);
            return;
        }
        data.docs.forEach((book) => {
            const card = document.createElement("article");
            card.classList.add("book_card");

            const imageContainer = document.createElement("div");
            imageContainer.classList.add("book_image");
            if (book.cover_i) {
                const cover = document.createElement("img");
                cover.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
                cover.alt = book.title ? `cover of ${book.title}` : "Book cover";
                imageContainer.appendChild(cover);
            }
            else {
                imageContainer.style.backgroundColor = "#8B5E67";
                imageContainer.innerHTML = '<i class="fa-solid fa-book-open"></i>';
            }
            card.appendChild(imageContainer);

            const title = document.createElement("h3");
            title.classList.add("book_title");
            title.textContent = book.title || "Title unavailable";
            card.appendChild(title);

            const author = document.createElement("p");
            author.classList.add("book_author");
            author.textContent = book.author_name ? "Author: " + book.author_name.join(", ") : "Author unavailable";
            card.appendChild(author);


            const genre = document.createElement("p");
            genre.classList.add("book_genre");
            genre.textContent = book.subject ? book.subject.slice(0, 3).join(", ") : "Genre unavailable";
            card.appendChild(genre);

            const detailsLink = document.createElement("a");
            detailsLink.href = `details.html?key=${encodeURIComponent(book.key)}`;
            console.log(detailsLink.href);
            detailsLink.classList.add("book_link");
            detailsLink.textContent = "View Details";
            card.appendChild(detailsLink);

            resultsList.appendChild(card);

        })



    }
    catch (error) {
        if (error.name === "AbortError") {
            return;
        }
        console.log(error);
        resultsList.innerHTML = "";

        const errormsg = document.createElement("p");
        errormsg.classList.add("empty_msg");
        errormsg.textContent = "Something went wrong.Please try again";
        resultsList.appendChild(errormsg);
    }

})