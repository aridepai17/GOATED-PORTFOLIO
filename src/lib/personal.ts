type Book = {
    name: string;
    category: string;
    imageUrl?: `/books/${string}`;
};

export type Movie = {
    title: string;
    category?: string;
    imageUrl?: `/movies/${string}`;
};

// List films and shows in the order you want them displayed. Cover files belong in public/movies/.
export const movies: Movie[] = [
    {
        title: "Black Swan",
        category: "Thriller",
        imageUrl: "/movies/blackswan.jpg",
    },
    {
        title: "Drive",
        category: "Action",
        imageUrl: "/movies/drive.jpg",
    },
    {
        title: "Game Night",
        category: "Comedy",
        imageUrl: "/movies/gamenight.jpg",
    },
    {
        title: "Memento",
        category: "Mystery",
        imageUrl: "/movies/memento.jpg",
    },
    {
        title: "No Country for Old Men",
        category: "Crime",
        imageUrl: "/movies/nocountryforoldmen.jpg",
    },
    {
        title: "Taxi Driver",
        category: "Drama",
        imageUrl: "/movies/taxidriver.jpg",
    },
    {
        title: "Ted",
        category: "Comedy",
        imageUrl: "/movies/ted.jpg",
    },
    {
        title: "War Dogs",
        category: "Action",
        imageUrl: "/movies/wardogs.jpg",
    },
    {
        title: "American Psycho",
        category: "Thriller",
        imageUrl: "/movies/americanpsycho.jpg",
    },
    {
        title: "Death at a Funeral",
        category: "Comedy",
        imageUrl: "/movies/deathatafuneral.jpg",
    },
    {
        title: "Ford v Ferrari",
        category: "Action",
        imageUrl: "/movies/fordvsferrari.jpg",
    },
    {
        title: "Inglourious Basterds",
        category: "Action",
        imageUrl: "/movies/ingloriousbasterds.jpg",
    },
    {
        title: "Interstellar",
        category: "Sci-Fi",
        imageUrl: "/movies/interstellar.jpeg",
    },
    {
        title: "Nightcrawler",
        category: "Thriller",
        imageUrl: "/movies/nightcrawler.jpg",
    },
    {
        title: "Prisoners",
        category: "Thriller",
        imageUrl: "/movies/prisoners.jpg",
    },
    {
        title: "Superbad",
        category: "Comedy",
        imageUrl: "/movies/superbad.jpg",
    },
    {
        title: "The Covenant",
        category: "Action",
        imageUrl: "/movies/thecovenant.jpg",
    },
    {
        title: "The Hangover",
        category: "Comedy",
        imageUrl: "/movies/thehangover.jpg",
    },
    {
        title: "The Wolf of Wall Street",
        category: "Biography",
        imageUrl: "/movies/wows.jpg",
    },
];

// Add your books in display order. Cover files belong in public/books/.
export const books: Book[] = [
    {
        name: "The 5 AM Club",
        category: "Productivity",
        imageUrl: "/books/5amclub.jpg",
    },
    {
        name: "Deep Work",
        category: "Productivity",
        imageUrl: "/books/deepwork.png",
    },
    {
        name: "Hyperfocus",
        category: "Productivity",
        imageUrl: "/books/hyperfocus.png",
    },
];
