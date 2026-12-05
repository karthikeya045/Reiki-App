import React from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { PageScroll, Screen, SectionLabel, TabTitle } from '../components/Screen';

export function SettingsScreen() {
  const { user, signOut } = useAuth();
  const {
    fontSize,
    setFontSize,
    bellEnabled,
    setBellEnabled,
    defaultMinutes,
    setDefaultMinutes,
    defaultPositions,
    setDefaultPositions,
  } = usePreferences();

  return (
    <Screen withHomeInset>
      <TabTitle kicker="App" title="Settings" />
      <PageScroll contentContainerStyle={styles.list}>
        <SectionLabel>Practice</SectionLabel>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.rowTitle}>Bell between positions</Text>
              <Text style={styles.rowDetail}>Play the bell when a position ends.</Text>
            </View>
            <Switch
              accessibilityLabel="Bell between positions"
              value={bellEnabled}
              onValueChange={setBellEnabled}
              trackColor={{ false: colors.line, true: colors.primary }}
              thumbColor={colors.onPrimary}
            />
          </View>
          <Stepper
            label="Minutes on each position"
            value={defaultMinutes}
            onDecrease={() => setDefaultMinutes(defaultMinutes - 1)}
            onIncrease={() => setDefaultMinutes(defaultMinutes + 1)}
          />
          <Stepper
            label="Number of positions"
            value={defaultPositions}
            onDecrease={() => setDefaultPositions(defaultPositions - 1)}
            onIncrease={() => setDefaultPositions(defaultPositions + 1)}
          />
        </View>

        <SectionLabel>Reading</SectionLabel>
        <View style={styles.card}>
          <Stepper
            label="Text size"
            value={fontSize}
            onDecrease={() => setFontSize(fontSize - 1)}
            onIncrease={() => setFontSize(fontSize + 1)}
          />
          <Text style={[styles.preview, { fontSize }]}>
            The precepts and study notes use this size.
          </Text>
        </View>

        <SectionLabel>Account</SectionLabel>
        <View style={styles.card}>
          <Text style={styles.rowDetail}>Signed in as</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.rowDetail}>
            This sign-in lasts for the current app session. Practice settings stay on this device.
          </Text>
          <Pressable accessibilityRole="button" onPress={signOut} style={styles.signOut}>
            <Text style={styles.signOutText}>Sign out</Text>
          </Pressable>
        </View>

        <SectionLabel>About</SectionLabel>
        <View style={styles.card}>
          <Text style={styles.rowTitle}>Reiki study</Text>
          <Text style={styles.rowDetail}>Version 1.0.0</Text>
          <Text style={styles.rowDetail}>
            A study notebook. It does not perform attunements and it is not medical advice.
          </Text>
        </View>
      </PageScroll>
    </Screen>
  );
}

function Stepper({ label, value, onDecrease, onIncrease }) {
  return (
    <View style={styles.stepper}>
      <Text style={styles.rowTitle}>{label}</Text>
      <View style={styles.stepperControls}>
        <Pressable accessibilityLabel={`Decrease ${label}`} onPress={onDecrease} style={styles.stepButton}>
          <Text style={styles.stepLabel}>−</Text>
        </Pressable>
        <Text style={styles.stepValue}>{value}</Text>
        <Pressable accessibilityLabel={`Increase ${label}`} onPress={onIncrease} style={styles.stepButton}>
          <Text style={styles.stepLabel}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { paddingBottom: space.xl },
  card: {
    marginHorizontal: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.md,
    gap: space.md,
  },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  switchCopy: { flex: 1 },
  rowTitle: { color: colors.text, fontWeight: '700', fontSize: 16 },
  rowDetail: { color: colors.muted, marginTop: 4, lineHeight: 20 },
  stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md },
  stepperControls: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  stepButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLabel: { color: colors.primary, fontSize: 20, fontWeight: '700' },
  stepValue: { minWidth: 28, textAlign: 'center', color: colors.text, fontWeight: '700', fontSize: 16 },
  preview: { color: colors.text, lineHeight: 24 },
  email: { color: colors.text, fontSize: 18, fontWeight: '700' },
  signOut: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.sm,
    paddingVertical: 10,
    paddingHorizontal: space.md,
  },
  signOutText: { color: colors.danger, fontWeight: '700' },
});
