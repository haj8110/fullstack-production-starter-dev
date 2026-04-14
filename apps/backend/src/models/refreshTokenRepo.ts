import { prisma } from './prisma.js';

export const refreshTokenRepo = {
  async create(input: { userId: string; tokenHash: string; expiresAt: Date }) {
    return prisma.refreshToken.create({ data: input });
  },

  async findActiveByHash(tokenHash: string) {
    const token = await prisma.refreshToken.findFirst({
      where: {
        tokenHash,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      include: { user: true },
    });
    return token;
  },

  async revoke(id: string) {
    return prisma.refreshToken.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  },

  async rotate(oldId: string, newId: string) {
    return prisma.refreshToken.update({
      where: { id: oldId },
      data: { revokedAt: new Date(), replacedById: newId },
    });
  },

  async revokeAllForUser(userId: string) {
    return prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },
};

