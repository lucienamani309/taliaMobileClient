import * as SecureStore from 'expo-secure-store';

type SecureStorageKey = 'auth_token' | 'auth_user';

const OPTIONS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

export const secureStorage = {
  async getItem(key: SecureStorageKey): Promise<string | null> {
    return SecureStore.getItemAsync(key, OPTIONS);
  },
  async setItem(key: SecureStorageKey, value: string): Promise<void> {
    await SecureStore.setItemAsync(key, value, OPTIONS);
  },
  async deleteItem(key: SecureStorageKey): Promise<void> {
    await SecureStore.deleteItemAsync(key, OPTIONS);
  },
};

