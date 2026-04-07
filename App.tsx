import 'react-native-gesture-handler';
import { useEffect, useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { authStore } from './src/store/authStore';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  const status = authStore((s) => s.status);
  const bootstrap = authStore((s) => s.bootstrap);

  const queryClient = useMemo(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            gcTime: 1000 * 60 * 10,
            staleTime: 1000 * 10,
          },
          mutations: { retry: 0 },
        },
      }),
    []
  );

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <View style={styles.container}>
            {status === 'idle' || status === 'bootstrapping' ? (
              <View style={styles.center}>
                <ActivityIndicator />
              </View>
            ) : status === 'authenticated' ? (
              <RootNavigator />
            ) : (
              <AuthNavigator />
            )}
            <StatusBar style="auto" />
          </View>
        </NavigationContainer>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
