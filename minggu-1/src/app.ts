import express, { type Application, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { requestIdMiddleware } from './middleware/requestIdMiddleware.js';
import { timingMiddleware } from './middleware/timingMiddleware.js';
import { errorHandler } from './middleware/errorHandler.js';
import bookRoutes from './routes/bookRoutes.js';
import memberRoutes from './routes/memberRoutes.js';

const app: Application = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('combined'));
app.use(express.json());
app.use(requestIdMiddleware);
app.use(timingMiddleware);

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);

// Root route
app.get('/', (req: Request, res: Response) => {
  const requestId = (req as any).requestId || 'N/A';
  
  res.json({
    success: true,
    message: '📚 Perpustakaan API - Final Minggu 1',
    data: {
      version: '1.0.0',
      description: 'API untuk manajemen perpustakaan dengan TypeScript ES Modules',
      requestId: requestId,
      timestamp: new Date().toISOString(),
      endpoints: {
        books: {
          getAll: 'GET /api/books',
          getById: 'GET /api/books/:id',
          create: 'POST /api/books',
          update: 'PUT /api/books/:id',
          delete: 'DELETE /api/books/:id'
        },
        members: {
          getAll: 'GET /api/members',
          getById: 'GET /api/members/:id',
          create: 'POST /api/members',
          update: 'PUT /api/members/:id',
          delete: 'DELETE /api/members/:id'
        }
      },
      features: [
        'Full CRUD untuk Buku dan Member',
        'Search & Filter dengan parameter lengkap',
        'Sorting (asc/desc) untuk semua resource',
        'Validasi input dengan express-validator',
        'Response helper yang konsisten',
        'Custom middleware (X-Request-ID + Timing)',
        'Global error handler',
        'TypeScript dengan ES Modules'
      ]
    }
  });
});

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'API is healthy',
    data: {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    }
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route tidak ditemukan',
    data: {
      requestedUrl: req.originalUrl,
      method: req.method,
      timestamp: new Date().toISOString()
    }
  });
});


// Global error handler
app.use(errorHandler);

export default app;