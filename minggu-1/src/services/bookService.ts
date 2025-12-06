import { bookModel } from '../models/Book.js';
import { successResponse, errorResponse } from '../utils/responses.js';
import { type BookFilterOptions, type CreateBookDto, type UpdateBookDto } from '../types/index.js';

export class BookService {
  // Get all books with filters
  getAllBooks(filters: BookFilterOptions) {
    const books = bookModel.searchBooks(filters);
    
    const meta = {
      total: books.length,
      filters,
      hasMore: filters.limit ? books.length >= filters.limit : false
    };
    
    return successResponse(
      'Daftar buku berhasil diambil',
      books,
      meta
    );
  }

  // Get book by ID
  getBookById(id: string) {
    const bookId = parseInt(id);
    if (isNaN(bookId)) {
      return errorResponse('ID buku tidak valid', 400);
    }

    const book = bookModel.getBookById(bookId);
    if (!book) {
      return errorResponse('Buku tidak ditemukan', 404);
    }

    return successResponse('Buku berhasil diambil', book);
  }

  // Create new book
  createBook(bookData: CreateBookDto) {
    // Check if ISBN already exists
    const existingBook = bookModel.getAllBooks().find(book => book.isbn === bookData.isbn);
    if (existingBook) {
      return errorResponse('ISBN sudah terdaftar', 400);
    }

    const newBook = bookModel.createBook(bookData);
    return successResponse('Buku berhasil ditambahkan', newBook, undefined, 201);
  }

  // Update book
  updateBook(id: string, bookData: UpdateBookDto) {
    const bookId = parseInt(id);
    if (isNaN(bookId)) {
      return errorResponse('ID buku tidak valid', 400);
    }

    const updatedBook = bookModel.updateBook(bookId, bookData);
    if (!updatedBook) {
      return errorResponse('Buku tidak ditemukan', 404);
    }

    return successResponse('Buku berhasil diperbarui', updatedBook);
  }

  // Delete book
  deleteBook(id: string) {
    const bookId = parseInt(id);
    if (isNaN(bookId)) {
      return errorResponse('ID buku tidak valid', 400);
    }

    const deletedBook = bookModel.deleteBook(bookId);
    if (!deletedBook) {
      return errorResponse('Buku tidak ditemukan', 404);
    }

    return successResponse('Buku berhasil dihapus', deletedBook);
  }
}

export default new BookService();