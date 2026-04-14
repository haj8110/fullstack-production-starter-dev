export type UserRole = 'user' | 'admin';

export type UserDTO = {
  id: string;
  email: string;
  role: UserRole;
};

export type ApiError = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

