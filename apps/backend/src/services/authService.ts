import { AppError } from '../utils/errors.js';
import { refreshTokenRepo } from '../models/refreshTokenRepo.js';
import { userRepo } from '../models/userRepo.js';
import { passwordService } from './passwordService.js';
import { tokenService } from './tokenService.js';

export const authService = {
  async register(input: { email: string; password: string }) {
    const existing = await userRepo.findByEmail(input.email);
    if (existing) {
      throw new AppError({
        statusCode: 409,
        code: 'EMAIL_ALREADY_IN_USE',
        message: 'Email is already in use.',
      });
    }

    const passwordHash = await passwordService.hashPassword(input.password);
    const user = await userRepo.create({ email: input.email, passwordHash });
    return user;
  },

  async login(input: { email: string; password: string }) {
    const user = await userRepo.findByEmail(input.email);
    if (!user) {
      throw new AppError({ statusCode: 401, code: 'INVALID_CREDENTIALS', message: 'Invalid credentials.' });
    }

    const ok = await passwordService.verifyPassword(input.password, user.passwordHash);
    if (!ok) {
      throw new AppError({ statusCode: 401, code: 'INVALID_CREDENTIALS', message: 'Invalid credentials.' });
    }

    const accessToken = tokenService.signAccessToken({ userId: user.id, role: user.role });
    const refresh = tokenService.signRefreshToken({ userId: user.id });
    const tokenHash = tokenService.hashRefreshToken(refresh.token);
    const expiresAt = tokenService.refreshExpiryFromNow();
    await refreshTokenRepo.create({ userId: user.id, tokenHash, expiresAt });

    return { user, accessToken, refreshToken: refresh.token, refreshExpiresAt: expiresAt };
  },

  async refresh(input: { refreshToken: string }) {
    const tokenHash = tokenService.hashRefreshToken(input.refreshToken);
    const active = await refreshTokenRepo.findActiveByHash(tokenHash);
    if (!active) {
      throw new AppError({ statusCode: 401, code: 'INVALID_REFRESH_TOKEN', message: 'Invalid refresh token.' });
    }

    const accessToken = tokenService.signAccessToken({ userId: active.user.id, role: active.user.role });

    // Rotate refresh token: revoke old, store new
    const next = tokenService.signRefreshToken({ userId: active.user.id });
    const nextHash = tokenService.hashRefreshToken(next.token);
    const nextExpiresAt = tokenService.refreshExpiryFromNow();
    const created = await refreshTokenRepo.create({
      userId: active.user.id,
      tokenHash: nextHash,
      expiresAt: nextExpiresAt,
    });
    await refreshTokenRepo.rotate(active.id, created.id);

    return {
      user: active.user,
      accessToken,
      refreshToken: next.token,
      refreshExpiresAt: nextExpiresAt,
    };
  },

  async logout(input: { refreshToken?: string }) {
    if (!input.refreshToken) return;
    const tokenHash = tokenService.hashRefreshToken(input.refreshToken);
    const active = await refreshTokenRepo.findActiveByHash(tokenHash);
    if (!active) return;
    await refreshTokenRepo.revoke(active.id);
  },
};

