import { v4 as uuidv4 } from 'uuid';
import { type Request, type Response, type NextFunction } from 'express';

export const requestIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const requestId = req.headers['x-request-id'] as string || uuidv4();
  
  // Add requestId to request object
  (req as any).requestId = requestId;
  
  // Add requestId to response headers
  res.setHeader('X-Request-ID', requestId);
  
  next();
};