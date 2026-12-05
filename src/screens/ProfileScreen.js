import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { Screen } from '../components/Screen';

export function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { fontSize, increaseFont, decreaseFont } = usePreferences();

  return (
    <Screen style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Signed in as</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.note}>
          This sign-in lives in memory for the current session. Closing the app clears a newly registered account.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Reading size</Text>
        <Text style={[styles.sample, { fontSize }]}>The precepts and study notes use this size.</Text>
        <View style={styles.row}>
          <Pressable accessibilityLabel="Smaller text" onPress={decreaseFont} style={styles.sizeButton}>
            <Text style={styles.sizeLabel}>A−</Text>
          </Pressable>
          <Pressable accessibilityLabel="Larger text" onPress={increaseFont} style={styles.sizeButton}>
            <Text style={styles.sizeLabel}>A+</Text>
          </Pressable>
        </View>
      </View>

      <Pressable accessibilityRole="button" onPress={signOut} style={styles.signOut}>
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: space.md },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: space.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  label: { color: colors.muted, fontWeight: '700' },
  email: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: space.xs },
  note: { color: colors.muted, marginTop: space.sm, lineHeight: 20 },
  sample: { color: colors.text, marginTop: space.sm, lineHeight: 24 },
  row: { flexDirection: 'row', gap: space.sm, marginTop: space.md },
  sizeButton: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    paddingVertical: space.sm,
    paddingHorizontal: space.md,
  },
  sizeLabel: { color: colors.primary, fontWeight: '700' },
  signOut: {
    marginTop: space.sm,
    backgroundColor: colors.danger,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  signOutText: { color: colors.onPrimary, fontWeight: '700' },
});
