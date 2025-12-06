import { type Request, type Response, type NextFunction } from 'express';

export const timingMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const startTime = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const requestId = (req as any).requestId || 'N/A';
    
    console.log(`[${req.method}] ${req.originalUrl} - ${duration}ms - Request ID: ${requestId}`);
  });
  
  next();
};