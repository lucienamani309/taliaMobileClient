import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { TextField } from '../components/TextField';
import { PrimaryButton } from '../components/PrimaryButton';
import { SegmentedControl } from '../components/SegmentedControl';
import { normalizePhone, validatePassword, validatePhone } from '../utils/validation';
import { useRegisterMutation } from '../hooks/useAuthMutations';
import type { UserRole } from '../types/auth';

export function RegisterScreen() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [role, setRole] = useState<UserRole>('client');

  const register = useRegisterMutation();

  const phoneError = useMemo(() => validatePhone(phone), [phone]);
  const passwordError = useMemo(() => validatePassword(password), [password]);
  const confirmError = useMemo(() => {
    if (!password2) return null;
    return password2 !== password ? 'Passwords do not match' : null;
  }, [password2, password]);

  const canSubmit = !phoneError && !passwordError && !confirmError && !register.isPending;

  async function onSubmit() {
    const pErr = validatePhone(phone);
    const pwErr = validatePassword(password);
    const cErr = password2 !== password ? 'Passwords do not match' : null;
    if (pErr || pwErr || cErr) return;

    try {
      await register.mutateAsync({ phone: normalizePhone(phone), password, role });
    } catch {
      Alert.alert('Registration failed', 'Please try again in a moment.');
    }
  }

  return (
    <Screen padded scroll>
      <Text style={styles.h1}>Create your account</Text>
      <Text style={styles.p}>Register with your phone number.</Text>

      <View style={styles.form}>
        <TextField
          label="Phone number"
          value={phone}
          onChangeText={setPhone}
          placeholder="+237..."
          keyboardType="phone-pad"
          error={phone ? phoneError : null}
        />
        <TextField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="At least 6 characters"
          secureTextEntry
          error={password ? passwordError : null}
        />
        <TextField
          label="Confirm password"
          value={password2}
          onChangeText={setPassword2}
          placeholder="Repeat password"
          secureTextEntry
          error={confirmError}
        />
        <PrimaryButton
          title={register.isPending ? 'Creating…' : 'Create account'}
          onPress={onSubmit}
          disabled={!canSubmit}
        />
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

