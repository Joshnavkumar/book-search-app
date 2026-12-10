# BookFinder

BookFinder is a book discovery web application that allows users to search for books by title, author, or genre using the Open Library API. Users can view book details and save their favourite books for later.

## Live Demo

[Visit BookFinder](https://joshnavkumar.github.io/book-search-app/)

## Features

- Search books by title, author, or genre.
- Display book covers, titles, and author information.
- View individual book details.
- Add and remove books from favourites.
- Save favourite books using browser localStorage.
- Handle missing book titles, authors, descriptions, and covers.
- Responsive layout for different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Open Library Search API
- Browser localStorage

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Joshnavkumar/book-search-app.git
   ```
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

## API

BookFinder uses the [Open Library Search API](https://openlibrary.org/dev/docs/api/search) to retrieve book information.

Book data is provided by [Open Library](https://openlibrary.org/).

## Known Limitations

- Requires an internet connection to retrieve book data.
- Book information and cover availability depend on the Open Library API.
- Favourites are stored in the browser's localStorage and are not synced across devices.
