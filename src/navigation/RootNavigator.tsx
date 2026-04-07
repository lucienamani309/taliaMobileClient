import { authStore } from '../store/authStore';
import { ClientNavigator } from './ClientNavigator';
import { DriverNavigator } from './DriverNavigator';

export function RootNavigator() {
  const user = authStore((s) => s.user);

  // Default to client if no role is found or it's 'client'
  if (user?.role === 'driver') {
    return <DriverNavigator />;
  }

  return <ClientNavigator />;
}
