import { http } from './http';
import type { UserProfile } from '../types/user';

export const userService = {
  async getProfile(): Promise<UserProfile> {
    const res = await http.get<UserProfile>('/api/user/profile');
    return res.data;
  },
};

