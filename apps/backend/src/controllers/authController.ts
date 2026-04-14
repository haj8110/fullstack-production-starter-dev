import type { RequestHandler } from 'express';
import { env } from '../config/env.js';
import { getRefreshCookieOptions } from '../config/cookies.js';
import { authService } from '../services/authService.js';

export const register: RequestHandler = async (req, res) => {
  const user = await authService.register(req.body);
  return res.status(201).json({
    user: { id: user.id, email: user.email, role: user.role, createdAt: user.createdAt },
  });
};

export const login: RequestHandler = async (req, res) => {
  const result = await authService.login(req.body);
  res.cookie(env.REFRESH_COOKIE_NAME, result.refreshToken, {
    ...getRefreshCookieOptions(),
    expires: result.refreshExpiresAt,
  });
  return res.json({
    accessToken: result.accessToken,
    user: { id: result.user.id, email: result.user.email, role: result.user.role },
  });
};

export const refresh: RequestHandler = async (req, res) => {
  const token = req.cookies?.[env.REFRESH_COOKIE_NAME] as string | undefined;
  const result = await authService.refresh({ refreshToken: token ?? '' });
  res.cookie(env.REFRESH_COOKIE_NAME, result.refreshToken, {
    ...getRefreshCookieOptions(),
    expires: result.refreshExpiresAt,
  });
  return res.json({
    accessToken: result.accessToken,
    user: { id: result.user.id, email: result.user.email, role: result.user.role },
  });
};

export const logout: RequestHandler = async (req, res) => {
  const token = req.cookies?.[env.REFRESH_COOKIE_NAME] as string | undefined;
  await authService.logout({ refreshToken: token });
  res.clearCookie(env.REFRESH_COOKIE_NAME, getRefreshCookieOptions());
  return res.status(204).send();
};

