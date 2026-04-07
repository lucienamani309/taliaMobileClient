import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import type { AuthStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  return (
    <Screen padded>
      <View style={styles.hero}>
        <Text style={styles.title}>TALIA TRANS</Text>
        <Text style={styles.subtitle}>Ride fast. Ride safe.</Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton title="Login" onPress={() => navigation.navigate('Login')} />
        <View style={styles.spacer} />
        <PrimaryButton title="Create account" onPress={() => navigation.navigate('Register')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 34, fontWeight: '800', color: '#0B65D8' },
  subtitle: { marginTop: 8, fontSize: 16, color: '#444' },
  actions: { paddingBottom: 12 },
  spacer: { height: 12 },
});

