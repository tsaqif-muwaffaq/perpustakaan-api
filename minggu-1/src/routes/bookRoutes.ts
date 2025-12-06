import { Router } from 'express';
import { bookController } from '../controllers/bookController.js';
import { bookValidation } from '../validations/bookValidation.js';

const router = Router();

// GET /api/books - Get all books with filters
router.get('/', bookValidation.validateGetBooks, bookController.getAllBooks);

// GET /api/books/:id - Get book by ID
router.get('/:id', bookValidation.validateGetBook, bookController.getBookById);

// POST /api/books - Create new book
router.post('/', bookValidation.validateCreateBook, bookController.createBook);

// PUT /api/books/:id - Update book
router.put('/:id', bookValidation.validateUpdateBook, bookController.updateBook);

// DELETE /api/books/:id - Delete book
router.delete('/:id', bookValidation.validateDeleteBook, bookController.deleteBook);

export default router;