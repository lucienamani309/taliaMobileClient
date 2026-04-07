import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { ClientStackParamList } from './types';
import { HomeScreen } from '../screens/client/HomeScreen';
import { TokensScreen } from '../screens/client/TokensScreen';
import { Pressable, Text } from 'react-native';
import { HistoryScreen } from '../screens/client/HistoryScreen';
import { ReceiptScreen } from '../screens/client/ReceiptScreen';

const Stack = createNativeStackNavigator<ClientStackParamList>();

export function ClientNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'TALIA TRANS (Client)',
          headerRight: () => (
            <Text style={{ fontWeight: '900' }}>
              <Text onPress={() => navigation.navigate('History')}>History</Text>
              <Text>  </Text>
              <Text onPress={() => navigation.navigate('Tokens')}>Tokens</Text>
            </Text>
          ),
        })}
      />
      <Stack.Screen name="Tokens" component={TokensScreen} options={{ title: 'Tokens' }} />
      <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'History' }} />
      <Stack.Screen name="Receipt" component={ReceiptScreen} options={{ title: 'Receipt' }} />
    </Stack.Navigator>
  );
}
