import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { TextField } from '../components/TextField';
import { PrimaryButton } from '../components/PrimaryButton';
import { SegmentedControl } from '../components/SegmentedControl';
import { normalizePhone, validatePassword, validatePhone } from '../utils/validation';
import { useLoginMutation } from '../hooks/useAuthMutations';
import type { UserRole } from '../types/auth';

export function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('client');

  const login = useLoginMutation();

  const phoneError = useMemo(() => validatePhone(phone), [phone]);
  const passwordError = useMemo(() => validatePassword(password), [password]);
  const canSubmit = !phoneError && !passwordError && !login.isPending;

  async function onSubmit() {
    const pErr = validatePhone(phone);
    const pwErr = validatePassword(password);
    if (pErr || pwErr) return;

    try {
      await login.mutateAsync({ phone: normalizePhone(phone), password, role });
    } catch (e) {
      Alert.alert('Login failed', 'Please check your credentials and try again.');
    }
  }

  return (
    <Screen padded scroll>
      <Text style={styles.h1}>Welcome back</Text>
      <Text style={styles.p}>Login with your phone number and password.</Text>

      <View style={styles.form}>
        <TextField
          label="Phone number"
          value={phone}
          onChangeText={setPhone}
          placeholder="+237..."
          keyboardType="phone-pad"
          error={phone ? phoneError : null}
        />
        <View style={styles.rolePicker}>
          <Text style={styles.roleLabel}>I am a:</Text>
          <SegmentedControl
            options={[
              { label: 'Client', value: 'client' },
              { label: 'Driver', value: 'driver' },
            ]}
            value={role}
            onChange={(val) => setRole(val as UserRole)}
          />
        </View>
        <TextField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••"
          secureTextEntry
          error={password ? passwordError : null}
        />
        <PrimaryButton title={login.isPending ? 'Logging in…' : 'Login'} onPress={onSubmit} disabled={!canSubmit} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: '800' },
  p: { marginTop: 6, color: '#444' },
  form: { marginTop: 18 },
  rolePicker: { marginVertical: 12 },
  roleLabel: { marginBottom: 8, fontSize: 14, fontWeight: '600', color: '#444' },
});

