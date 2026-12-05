import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { useAuth } from '../context/AuthContext';
import { Screen } from '../components/Screen';

export function LoginScreen() {
  const { signIn, register, demoEmail, demoPassword } = useAuth();
  const [mode, setMode] = useState('sign-in');
  const [email, setEmail] = useState(demoEmail);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = () => {
    const result = mode === 'sign-in'
      ? signIn(email, password)
      : register(email, password);
    setMessage(result.ok ? '' : result.message);
  };

  return (
    <Screen style={styles.screen}>
      <Text style={styles.title}>Reiki study</Text>
      <Text style={styles.lead}>
        A private practice notebook for symbols, positions, and timed sessions.
        Accounts stay on this device for the current app session.
      </Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        placeholder="Email"
        placeholderTextColor={colors.muted}
        style={styles.input}
        accessibilityLabel="Email"
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="Password"
        placeholderTextColor={colors.muted}
        style={styles.input}
        accessibilityLabel="Password"
      />
      {message ? <Text style={styles.error}>{message}</Text> : null}

      <Pressable accessibilityRole="button" onPress={submit} style={styles.primary}>
        <Text style={styles.primaryText}>{mode === 'sign-in' ? 'Sign in' : 'Create account'}</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setMode(mode === 'sign-in' ? 'register' : 'sign-in');
          setMessage('');
        }}
        style={styles.secondary}
      >
        <Text style={styles.secondaryText}>
          {mode === 'sign-in' ? 'Need an account? Register' : 'Already registered? Sign in'}
        </Text>
      </Pressable>

      <Text style={styles.hint}>
        Practice sign-in: {demoEmail} / {demoPassword}. Password reset and Google sign-in are not part of this build.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: space.lg },
  title: { marginTop: space.xl, fontSize: 36, fontWeight: '700', color: colors.text },
  lead: { marginTop: space.sm, color: colors.muted, lineHeight: 22 },
  input: {
    marginTop: space.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
  },
  error: { color: colors.danger, marginTop: space.sm },
  primary: {
    marginTop: space.lg,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryText: { color: colors.onPrimary, fontWeight: '700', fontSize: 16 },
  secondary: { marginTop: space.md, alignItems: 'center' },
  secondaryText: { color: colors.accent, fontWeight: '600' },
  hint: { marginTop: space.lg, color: colors.muted, lineHeight: 20 },
});
