import { create } from 'zustand';
import type { AuthUser } from '../types/auth';
import { secureStorage } from '../utils/secureStorage';
import { tripStore } from './tripStore';
import { userStore } from './userStore';

type AuthStatus = 'idle' | 'bootstrapping' | 'authenticated' | 'unauthenticated';

type AuthState = {
  status: AuthStatus;
  token: string | null;
  user: AuthUser | null;
  bootstrap: () => Promise<void>;
  setSession: (token: string, user: AuthUser) => Promise<void>;
  logout: () => Promise<void>;
};

export const authStore = create<AuthState>((set) => ({
  status: 'idle',
  token: null,
  user: null,

  bootstrap: async () => {
    set({ status: 'bootstrapping' });
    try {
      const [token, userJson] = await Promise.all([
        secureStorage.getItem('auth_token'),
        secureStorage.getItem('auth_user'),
      ]);

      if (!token || !userJson) {
        set({ status: 'unauthenticated', token: null, user: null });
        return;
      }

      const user = JSON.parse(userJson) as AuthUser;
      set({ status: 'authenticated', token, user });
    } catch {
      set({ status: 'unauthenticated', token: null, user: null });
    }
  },

  setSession: async (token, user) => {
    await Promise.all([
      secureStorage.setItem('auth_token', token),
      secureStorage.setItem('auth_user', JSON.stringify(user)),
    ]);
    set({ status: 'authenticated', token, user });
  },

  logout: async () => {
    await Promise.all([
      secureStorage.deleteItem('auth_token'),
      secureStorage.deleteItem('auth_user'),
    ]);
    tripStore.getState().clearTrip();
    userStore.getState().clear();
    set({ status: 'unauthenticated', token: null, user: null });
  },
}));

