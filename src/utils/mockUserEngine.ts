import type { UserProfile } from '../types/user';
import { authStore } from '../store/authStore';

function wait(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

export async function mockGetProfile(): Promise<UserProfile> {
  await wait(250);
  const authUser = authStore.getState().user;
  return {
    id: authUser?.id ?? 'usr_mock_1',
    phone: authUser?.phone ?? '+237000000000',
    name: authUser?.name ?? 'Rider',
    tokenBalance: 12,
  };
}

