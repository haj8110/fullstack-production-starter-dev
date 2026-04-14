import crypto from 'node:crypto';
import { sign, verify, type JwtPayload, type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env.js';

export type AccessTokenClaims = {
  sub: string;
  role: string;
};

export const tokenService = {
  signAccessToken(input: { userId: string; role: string }) {
    const options: SignOptions = {
      subject: input.userId,
      expiresIn: env.JWT_ACCESS_TTL as SignOptions['expiresIn'],
    };
    return sign({ role: input.role }, env.JWT_ACCESS_SECRET, options);
  },

  verifyAccessToken(token: string) {
    const decoded = verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
    return {
      userId: decoded.sub as string,
      role: decoded.role as string,
    };
  },

  signRefreshToken(input: { userId: string }) {
    // Refresh tokens are opaque to the client (random) for safer rotation + storage.
    const token = crypto.randomBytes(48).toString('base64url');
    return { token, userId: input.userId };
  },

  hashRefreshToken(token: string) {
    return crypto.createHash('sha256').update(token).digest('hex');
  },

  refreshExpiryFromNow() {
    // Prisma uses JS Date; TTL parsing is kept simple here to avoid extra deps.
    // Supports suffix: d, h, m. Default days.
    const raw = env.JWT_REFRESH_TTL.trim();
    const match = raw.match(/^(\d+)([dhm])$/i);
    const amount = match ? Number(match[1]!) : Number(raw) || 30;
    const unit = match ? match[2]!.toLowerCase() : 'd';
    const ms =
      unit === 'm'
        ? amount * 60_000
        : unit === 'h'
          ? amount * 3_600_000
          : amount * 86_400_000;
    return new Date(Date.now() + ms);
  },
};

