import type { RequestHandler } from 'express';
import { AppError } from '../utils/errors.js';
import { tokenService } from '../services/tokenService.js';

declare global {
  namespace Express {
    interface Request {
      auth?: { userId: string; role: string };
    }
  }
}

export const requireAuth: RequestHandler = (req, _res, next) => {
  const header = req.header('authorization');
  if (!header?.startsWith('Bearer ')) {
    return next(new AppError({ statusCode: 401, code: 'UNAUTHORIZED', message: 'Missing access token.' }));
  }

  const token = header.slice('Bearer '.length);
  try {
    const decoded = tokenService.verifyAccessToken(token);
    req.auth = { userId: decoded.userId, role: decoded.role };
    return next();
  } catch {
    return next(new AppError({ statusCode: 401, code: 'UNAUTHORIZED', message: 'Invalid access token.' }));
  }
};

export function requireRole(role: string): RequestHandler {
  return (req, _res, next) => {
    if (!req.auth) {
      return next(new AppError({ statusCode: 401, code: 'UNAUTHORIZED', message: 'Unauthorized.' }));
    }
    if (req.auth.role !== role) {
      return next(new AppError({ statusCode: 403, code: 'FORBIDDEN', message: 'Forbidden.' }));
    }
    return next();
  };
}

