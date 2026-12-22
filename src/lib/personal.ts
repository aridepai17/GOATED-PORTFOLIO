type Book = {
    name: string;
    category: string;
    imageUrl?: `/books/${string}`;
};

type Movie = {
    title: string;
    year?: number;
};

// List films and shows in the order you want them displayed.
export const movies: Movie[] = [];

// Add your books in display order. Cover files belong in public/books/.
export const books: Book[] = [];
