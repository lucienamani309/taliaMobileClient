import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userService } from '../services/user';
import { mockGetProfile } from '../utils/mockUserEngine';
import { authStore } from '../store/authStore';
import { userStore } from '../store/userStore';

export function useUserProfileQuery() {
  const isAuthed = authStore((s) => s.status === 'authenticated');
  const setProfile = userStore((s) => s.setProfile);

  const q = useQuery({
    queryKey: ['user', 'profile'] as const,
    queryFn: async () => {
      try {
        return await userService.getProfile();
      } catch {
        return await mockGetProfile();
      }
    },
    enabled: isAuthed,
    staleTime: 1000 * 30,
  });

  useEffect(() => {
    if (q.data) setProfile(q.data);
  }, [q.data, setProfile]);

  return q;
}

