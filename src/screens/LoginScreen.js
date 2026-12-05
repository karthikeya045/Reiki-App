import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { useAuth } from '../context/AuthContext';
import { Screen, PageScroll } from '../components/Screen';

export function LoginScreen() {
  const { signIn, register, demoEmail, demoPassword } = useAuth();
  const [mode, setMode] = useState('sign-in');
  const [email, setEmail] = useState(demoEmail);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = () => {
    const result = mode === 'sign-in' ? signIn(email, password) : register(email, password);
    setMessage(result.ok ? '' : result.message);
  };

  return (
    <Screen>
      <PageScroll contentContainerStyle={styles.scroll}>
      <Text style={styles.kicker}>Reiki</Text>
      <Text style={styles.title}>Study notebook</Text>
      <Text style={styles.lead}>
        Symbols, positions, and timed sessions. A new account lasts until this app session ends.
      </Text>

      <View style={styles.card}>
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
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setMode(mode === 'sign-in' ? 'register' : 'sign-in');
          setMessage('');
        }}
      >
        <Text style={styles.switchText}>
          {mode === 'sign-in' ? 'Create an account' : 'Use an existing account'}
        </Text>
      </Pressable>
      <Text style={styles.hint}>Practice sign-in: {demoEmail} / {demoPassword}</Text>
      </PageScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: space.lg,
    paddingBottom: space.xl,
  },
  kicker: {
    color: colors.accent,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: { marginTop: space.xs, fontSize: 36, fontWeight: '700', color: colors.text },
  lead: { marginTop: space.sm, color: colors.muted, lineHeight: 22 },
  card: {
    marginTop: space.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.md,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
    marginBottom: space.sm,
    backgroundColor: colors.background,
  },
  error: { color: colors.danger, marginBottom: space.sm },
  primary: {
    marginTop: space.xs,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryText: { color: colors.onPrimary, fontWeight: '700', fontSize: 16 },
  switchText: { marginTop: space.md, color: colors.primary, fontWeight: '700', textAlign: 'center' },
  hint: { marginTop: space.sm, color: colors.muted, textAlign: 'center', lineHeight: 20 },
});
