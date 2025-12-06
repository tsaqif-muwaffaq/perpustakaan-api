import { type Request, type Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import bookService from '../services/bookService.js';
import { type BookFilterOptions, type CreateBookDto, type UpdateBookDto } from '../types/index.js';

export const bookController = {
  // Get all books
  getAllBooks: asyncHandler(async (req: Request, res: Response) => {
    const filters: BookFilterOptions = {};
    
    // Set filters only if they exist
    if (req.query.search) filters.search = req.query.search as string;
    if (req.query.min_year) filters.min_year = parseInt(req.query.min_year as string);
    if (req.query.max_year) filters.max_year = parseInt(req.query.max_year as string);
    if (req.query.genre) filters.genre = req.query.genre as string;
    if (req.query.min_price) filters.min_price = parseFloat(req.query.min_price as string);
    if (req.query.max_price) filters.max_price = parseFloat(req.query.max_price as string);
    if (req.query.sort_by) filters.sort_by = req.query.sort_by as string;
    if (req.query.sort_order) filters.sort_order = req.query.sort_order as 'asc' | 'desc';
    if (req.query.page) filters.page = parseInt(req.query.page as string);
    if (req.query.limit) filters.limit = parseInt(req.query.limit as string);

    const result = bookService.getAllBooks(filters);
    res.status(result.statusCode || 200).json(result);
  }),

  // Get book by ID
  getBookById: asyncHandler(async (req: Request, res: Response) => {
    const result = bookService.getBookById(req.params.id!);
    res.status(result.statusCode || 200).json(result);
  }),

  // Create book
  createBook: asyncHandler(async (req: Request, res: Response) => {
    const bookData: CreateBookDto = req.body;
    const result = bookService.createBook(bookData);
    res.status(result.statusCode || 201).json(result);
  }),

  // Update book
  updateBook: asyncHandler(async (req: Request, res: Response) => {
    const bookData: UpdateBookDto = req.body;
    const result = bookService.updateBook(req.params.id!, bookData);
    res.status(result.statusCode || 200).json(result);
  }),

  // Delete book
  deleteBook: asyncHandler(async (req: Request, res: Response) => {
    const result = bookService.deleteBook(req.params.id!);
    res.status(result.statusCode || 200).json(result);
  })
};

export default bookController;