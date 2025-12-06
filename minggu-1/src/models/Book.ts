import { type Book, type CreateBookDto, type UpdateBookDto, type BookFilterOptions } from '../types/index.js';

// In-memory database
let books: Book[] = [
  {
    id: 1,
    title: 'Laskar Pelangi',
    author: 'Andrea Hirata',
    year: 2005,
    genre: 'Novel',
    isbn: '978-979-3062-79-8',
    stock: 10,
    price: 75000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    title: 'Bumi Manusia',
    author: 'Pramoedya Ananta Toer',
    year: 1980,
    genre: 'Novel Sejarah',
    isbn: '978-979-8659-16-4',
    stock: 5,
    price: 90000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 3,
    title: "Harry Potter and the Sorcerer's Stone",
    author: 'J.K. Rowling',
    year: 1997,
    genre: 'Fantasi',
    isbn: '978-0-7475-3269-9',
    stock: 15,
    price: 120000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 4,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    year: 2008,
    genre: 'Pemrograman',
    isbn: '978-0-13-235088-4',
    stock: 8,
    price: 150000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 5,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    year: 1937,
    genre: 'Fantasi',
    isbn: '978-0-618-00221-3',
    stock: 12,
    price: 85000,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

let currentId = 6;

export const bookModel = {
  getAllBooks: (): Book[] => [...books],

  getBookById: (id: number): Book | null => {
    return books.find(book => book.id === id) ?? null;
  },

  createBook: (bookData: CreateBookDto): Book => {
    const newBook: Book = {
      id: currentId++,
      title: bookData.title,
      author: bookData.author,
      year: bookData.year,
      genre: bookData.genre,
      isbn: bookData.isbn,
      stock: bookData.stock,
      price: bookData.price,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    books.push(newBook);
    return newBook;
  },

  updateBook: (id: number, bookData: UpdateBookDto): Book | null => {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return null;

    const existing = books[index];
    if (!existing) return null;

    const updatedBook: Book = {
      id: existing.id,
      title: bookData.title ?? existing.title,
      author: bookData.author ?? existing.author,
      year: bookData.year ?? existing.year,
      genre: bookData.genre ?? existing.genre,
      isbn: bookData.isbn ?? existing.isbn,
      stock: bookData.stock ?? existing.stock,
      price: bookData.price ?? existing.price,
      createdAt: existing.createdAt,
      updatedAt: new Date()
    };

    books[index] = updatedBook;
    return updatedBook;
  },

  deleteBook: (id: number): Book | null => {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return null;

    const deleted: Book | null = books[index] ?? null;
    books = books.filter(book => book.id !== id);
    return deleted;
  },

  searchBooks: (filters: BookFilterOptions): Book[] => {
    let result = [...books];

    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(b =>
        b.title.toLowerCase().includes(s) ||
        b.author.toLowerCase().includes(s) ||
        b.genre.toLowerCase().includes(s)
      );
    }

    if (filters.min_year !== undefined) {
      result = result.filter(b => b.year >= filters.min_year!);
    }

    if (filters.max_year !== undefined) {
      result = result.filter(b => b.year <= filters.max_year!);
    }

    if (filters.genre) {
      const g = filters.genre.toLowerCase();
      result = result.filter(b => b.genre.toLowerCase() === g);
    }

    if (filters.min_price !== undefined) {
      result = result.filter(b => b.price >= filters.min_price!);
    }

    if (filters.max_price !== undefined) {
      result = result.filter(b => b.price <= filters.max_price!);
    }

    if (filters.sort_by) {
      const order = filters.sort_order === 'desc' ? -1 : 1;

      result.sort((a, b) => {
        switch (filters.sort_by) {
          case 'title': return a.title.localeCompare(b.title) * order;
          case 'author': return a.author.localeCompare(b.author) * order;
          case 'year': return (a.year - b.year) * order;
          case 'price': return (a.price - b.price) * order;
          default: return 0;
        }
      });
    }

    if (filters.page !== undefined && filters.limit !== undefined) {
      const start = (filters.page - 1) * filters.limit;
      const end = start + filters.limit;
      result = result.slice(start, end);
    }

    return result;
  }
};
