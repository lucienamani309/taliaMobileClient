import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { DriverStackParamList } from './types';
import { DriverDashboardScreen } from '../screens/driver/DriverDashboardScreen';
import { Text } from 'react-native';
import { DriverRidesScreen } from '../screens/driver/DriverRidesScreen';
import { DriverHistoryScreen } from '../screens/driver/DriverHistoryScreen';
import { DriverTokensScreen } from '../screens/driver/DriverTokensScreen';
import { DriverProfileScreen } from '../screens/driver/DriverProfileScreen';

const Stack = createNativeStackNavigator<DriverStackParamList>();

export function DriverNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Dashboard"
        component={DriverDashboardScreen}
        options={({ navigation }) => ({
          title: 'TALIA TRANS (Driver)',
          headerRight: () => (
            <Text style={{ fontWeight: '900' }}>
              <Text onPress={() => navigation.navigate('Profile')}>Profile</Text>
            </Text>
          ),
        })}
      />
      <Stack.Screen name="Rides" component={DriverRidesScreen} options={{ title: 'Active Rides' }} />
      <Stack.Screen name="History" component={DriverHistoryScreen} options={{ title: 'Ride History' }} />
      <Stack.Screen name="Tokens" component={DriverTokensScreen} options={{ title: 'Tokens Management' }} />
      <Stack.Screen name="Profile" component={DriverProfileScreen} options={{ title: 'My Profile' }} />
    </Stack.Navigator>
  );
}
