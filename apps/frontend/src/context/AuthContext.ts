import type { UserDTO } from '@packages/shared';
import { createContext } from 'react';

export type AuthContextValue = {
  user: UserDTO | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (input: { email: string; password: string }) => Promise<void>;
  register: (input: { email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

