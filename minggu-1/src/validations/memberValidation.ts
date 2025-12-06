import { body, param, query, validationResult } from 'express-validator';
import { type Request, type Response, type NextFunction } from 'express';
import { validationErrorResponse } from '../utils/responses.js';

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

export const memberValidation = {
  // GET all members validation
  validateGetMembers: validate([
    query('search').optional().trim(),
    query('active_only').optional().isBoolean().withMessage('active_only harus boolean'),
    query('sort_by').optional().isIn(['name', 'email', 'membershipDate', '']),
    query('sort_order').optional().isIn(['asc', 'desc', '']),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 100 })
  ]),

  // GET member by ID validation
  validateGetMember: validate([
    param('id').isInt({ min: 1 }).withMessage('ID member harus bilangan bulat positif')
  ]),

  // CREATE member validation
  validateCreateMember: validate([
    body('name')
      .notEmpty().withMessage('Nama wajib diisi')
      .trim()
      .isLength({ min: 3, max: 100 }).withMessage('Nama harus 3-100 karakter'),
    
    body('email')
      .notEmpty().withMessage('Email wajib diisi')
      .isEmail().withMessage('Email tidak valid')
      .normalizeEmail(),
    
    body('phone')
      .notEmpty().withMessage('Nomor telepon wajib diisi')
      .trim()
      .matches(/^[0-9+\-\s]+$/).withMessage('Format nomor telepon tidak valid')
      .isLength({ min: 10, max: 15 }).withMessage('Nomor telepon harus 10-15 digit'),
    
    body('address')
      .notEmpty().withMessage('Alamat wajib diisi')
      .trim()
      .isLength({ min: 5, max: 200 }).withMessage('Alamat harus 5-200 karakter'),
    
    body('membershipDate')
      .optional()
      .isDate().withMessage('Format tanggal keanggotaan tidak valid')
  ]),

  // UPDATE member validation
  validateUpdateMember: validate([
    param('id').isInt({ min: 1 }).withMessage('ID member harus bilangan bulat positif'),
    
    body('name')
      .optional()
      .notEmpty().withMessage('Nama tidak boleh kosong')
      .trim()
      .isLength({ min: 3, max: 100 }).withMessage('Nama harus 3-100 karakter'),
    
    body('email')
      .optional()
      .notEmpty().withMessage('Email tidak boleh kosong')
      .isEmail().withMessage('Email tidak valid')
      .normalizeEmail(),
    
    body('phone')
      .optional()
      .notEmpty().withMessage('Nomor telepon tidak boleh kosong')
      .trim()
      .matches(/^[0-9+\-\s]+$/).withMessage('Format nomor telepon tidak valid')
      .isLength({ min: 10, max: 15 }).withMessage('Nomor telepon harus 10-15 digit'),
    
    body('address')
      .optional()
      .notEmpty().withMessage('Alamat tidak boleh kosong')
      .trim()
      .isLength({ min: 5, max: 200 }).withMessage('Alamat harus 5-200 karakter'),
    
    body('membershipDate')
      .optional()
      .isDate().withMessage('Format tanggal keanggotaan tidak valid'),
    
    body('active')
      .optional()
      .isBoolean().withMessage('Status aktif harus boolean'),
    
    body('borrowedBooks')
      .optional()
      .isArray().withMessage('Buku yang dipinjam harus array')
  ]),

  // DELETE member validation
  validateDeleteMember: validate([
    param('id').isInt({ min: 1 }).withMessage('ID member harus bilangan bulat positif')
  ])
};