import { body, param, query, validationResult } from 'express-validator';
import { type Request, type Response, type NextFunction } from 'express';
import { validationErrorResponse } from '../utils/responses.js';

// Validation middleware wrapper
const validate = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const extractedErrors = errors.array().map(err => ({
      field: (err as any).path,
      message: err.msg
    }));

    return res.status(400).json(
      validationErrorResponse(extractedErrors)
    );
  };
};

export const bookValidation = {
  // GET all books validation
  validateGetBooks: validate([
    query('search').optional().trim(),
    query('min_year').optional().isInt({ min: 1900, max: new Date().getFullYear() }),
    query('max_year').optional().isInt({ min: 1900, max: new Date().getFullYear() }),
    query('genre').optional().trim(),
    query('min_price').optional().isFloat({ min: 0 }),
    query('max_price').optional().isFloat({ min: 0 }),
    query('sort_by').optional().isIn(['title', 'author', 'year', 'price', '']),
    query('sort_order').optional().isIn(['asc', 'desc', '']),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 100 })
  ]),

  // GET book by ID validation
  validateGetBook: validate([
    param('id').isInt({ min: 1 }).withMessage('ID buku harus bilangan bulat positif')
  ]),

  // CREATE book validation
  validateCreateBook: validate([
    body('title')
      .notEmpty().withMessage('Judul buku wajib diisi')
      .trim()
      .isLength({ min: 3, max: 200 }).withMessage('Judul buku harus 3-200 karakter'),
    
    body('author')
      .notEmpty().withMessage('Penulis wajib diisi')
      .trim()
      .isLength({ min: 3, max: 100 }).withMessage('Penulis harus 3-100 karakter'),
    
    body('year')
      .isInt({ min: 1900, max: new Date().getFullYear() })
      .withMessage(`Tahun terbit harus antara 1900-${new Date().getFullYear()}`),
    
    body('genre')
      .notEmpty().withMessage('Genre wajib diisi')
      .trim()
      .isLength({ min: 3, max: 50 }).withMessage('Genre harus 3-50 karakter'),
    
    body('isbn')
      .notEmpty().withMessage('ISBN wajib diisi')
      .trim()
      .matches(/^(?:\d[- ]?){13}$|^(?:\d[- ]?){10}$/).withMessage('Format ISBN tidak valid'),
    
    body('stock')
      .isInt({ min: 0 }).withMessage('Stok harus bilangan bulat positif'),
    
    body('price')
      .isFloat({ min: 0 }).withMessage('Harga harus bilangan positif')
  ]),

  // UPDATE book validation
  validateUpdateBook: validate([
    param('id').isInt({ min: 1 }).withMessage('ID buku harus bilangan bulat positif'),
    
    body('title')
      .optional()
      .notEmpty().withMessage('Judul buku tidak boleh kosong')
      .trim()
      .isLength({ min: 3, max: 200 }).withMessage('Judul buku harus 3-200 karakter'),
    
    body('author')
      .optional()
      .notEmpty().withMessage('Penulis tidak boleh kosong')
      .trim()
      .isLength({ min: 3, max: 100 }).withMessage('Penulis harus 3-100 karakter'),
    
    body('year')
      .optional()
      .isInt({ min: 1900, max: new Date().getFullYear() })
      .withMessage(`Tahun terbit harus antara 1900-${new Date().getFullYear()}`),
    
    body('genre')
      .optional()
      .notEmpty().withMessage('Genre tidak boleh kosong')
      .trim()
      .isLength({ min: 3, max: 50 }).withMessage('Genre harus 3-50 karakter'),
    
    body('isbn')
      .optional()
      .notEmpty().withMessage('ISBN tidak boleh kosong')
      .trim()
      .matches(/^(?:\d[- ]?){13}$|^(?:\d[- ]?){10}$/).withMessage('Format ISBN tidak valid'),
    
    body('stock')
      .optional()
      .isInt({ min: 0 }).withMessage('Stok harus bilangan bulat positif'),
    
    body('price')
      .optional()
      .isFloat({ min: 0 }).withMessage('Harga harus bilangan positif')
  ]),

  // DELETE book validation
  validateDeleteBook: validate([
    param('id').isInt({ min: 1 }).withMessage('ID buku harus bilangan bulat positif')
  ])
};