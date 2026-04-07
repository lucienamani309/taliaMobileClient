import { create } from 'zustand';
import type { UserProfile } from '../types/user';

type UserState = {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  clear: () => void;
};

export const userStore = create<UserState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  clear: () => set({ profile: null }),
}));

