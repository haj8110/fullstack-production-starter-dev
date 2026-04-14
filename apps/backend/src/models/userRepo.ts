import { prisma } from './prisma.js';

export type CreateUserInput = {
  email: string;
  passwordHash: string;
  role?: 'user' | 'admin';
};

export const userRepo = {
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  async create(input: CreateUserInput) {
    return prisma.user.create({
      data: {
        email: input.email,
        passwordHash: input.passwordHash,
        role: input.role ?? 'user',
      },
    });
  },
};

