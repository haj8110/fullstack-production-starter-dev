import type { CookieOptions } from 'express';
import { env } from './env.js';

export function getRefreshCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: env.REFRESH_COOKIE_SECURE,
    sameSite: env.REFRESH_COOKIE_SAME_SITE,
    path: '/auth/refresh',
  };
}

