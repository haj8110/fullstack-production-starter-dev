import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;

export const passwordService = {
  async hashPassword(password: string) {
    return bcrypt.hash(password, SALT_ROUNDS);
  },

  async verifyPassword(password: string, passwordHash: string) {
    return bcrypt.compare(password, passwordHash);
  },
};

