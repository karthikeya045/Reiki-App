import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { font, panel, radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n';
import { Screen, PageScroll } from '../components/Screen';

export function LoginScreen() {
  const { signIn, register, demoEmail, demoPassword } = useAuth();
  const { t } = useI18n();
  const colors = useColors();
  const styles = useStyles(makeStyles);
  const [mode, setMode] = useState('sign-in');
  const [email, setEmail] = useState(demoEmail);
  const [password, setPassword] = useState(demoPassword);
  const [message, setMessage] = useState('');

  const submit = () => {
    const result = mode === 'sign-in' ? signIn(email, password) : register(email, password);
    setMessage(result.ok ? '' : t(result.message));
  };

  return (
    <Screen>
      <PageScroll contentContainerStyle={styles.scroll}>
      <View style={styles.mark}>
        <Text style={styles.markText}>R</Text>
      </View>
      <Text style={styles.kicker}>{t('login.kicker')}</Text>
      <Text style={styles.title}>{t('login.title')}</Text>
      <Text style={styles.lead}>{t('login.lead')}</Text>

      <View style={styles.card}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder={t('login.email')}
          placeholderTextColor={colors.muted}
          style={styles.input}
          accessibilityLabel={t('login.email')}
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder={t('login.password')}
          placeholderTextColor={colors.muted}
          style={styles.input}
          accessibilityLabel={t('login.password')}
        />
        {message ? <Text style={styles.error}>{message}</Text> : null}
        <Pressable accessibilityRole="button" onPress={submit} style={styles.primary}>
          <Text style={styles.primaryText}>{mode === 'sign-in' ? t('login.signIn') : t('login.create')}</Text>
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
          {mode === 'sign-in' ? t('login.switchCreate') : t('login.switchExisting')}
        </Text>
      </Pressable>
      <Text style={styles.hint}>{t('login.hint')}: {demoEmail} / {demoPassword}</Text>
      </PageScroll>
    </Screen>
  );
}

const makeStyles = (colors) => ({
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: space.lg,
    paddingBottom: space.xl,
  },
  mark: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.md,
  },
  markText: { color: colors.onPrimary, fontSize: 30, fontWeight: '700', fontFamily: font.display },
  kicker: {
    color: colors.accent,
    fontWeight: '700',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    fontFamily: font.text,
  },
  title: { marginTop: space.xs, fontSize: 40, fontWeight: '700', color: colors.text, fontFamily: font.display },
  lead: { marginTop: space.sm, color: colors.muted, lineHeight: 23, fontFamily: font.text },
  card: {
    ...panel(colors),
    marginTop: space.lg,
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
