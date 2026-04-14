import type { RequestHandler } from 'express';
import { userRepo } from '../models/userRepo.js';
import { AppError } from '../utils/errors.js';

export const me: RequestHandler = async (req, res) => {
  if (!req.auth) {
    throw new AppError({ statusCode: 401, code: 'UNAUTHORIZED', message: 'Unauthorized.' });
  }
  const user = await userRepo.findById(req.auth.userId);
  if (!user) {
    throw new AppError({ statusCode: 404, code: 'USER_NOT_FOUND', message: 'User not found.' });
  }
  return res.json({ user: { id: user.id, email: user.email, role: user.role } });
};

export const adminOnly: RequestHandler = async (_req, res) => {
  return res.json({ ok: true, message: 'You are an admin.' });
};

