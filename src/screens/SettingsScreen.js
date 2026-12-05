import React from 'react';
import { Pressable, Switch, Text, View } from 'react-native';
import { radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { useI18n } from '../i18n';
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
    theme,
    setTheme,
    language,
    setLanguage,
  } = usePreferences();
  const { t } = useI18n();
  const colors = useColors();
  const styles = useStyles(makeStyles);

  return (
    <Screen withHomeInset>
      <TabTitle kicker={t('kicker.app')} title={t('title.settings')} />
      <PageScroll contentContainerStyle={styles.list}>
        <SectionLabel>{t('settings.appearance')}</SectionLabel>
        <View style={styles.card}>
          <Text style={styles.rowTitle}>{t('settings.theme')}</Text>
          <ChoiceRow
            value={theme}
            onChange={setTheme}
            options={[
              { id: 'light', label: t('settings.light') },
              { id: 'dark', label: t('settings.dark') },
            ]}
          />
          <Text style={styles.rowTitle}>{t('settings.language')}</Text>
          <Text style={styles.rowDetail}>{t('settings.languageDetail')}</Text>
          <ChoiceRow
            value={language}
            onChange={setLanguage}
            options={[
              { id: 'en', label: 'English' },
              { id: 'te', label: 'తెలుగు' },
            ]}
          />
        </View>

        <SectionLabel>{t('settings.practice')}</SectionLabel>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.rowTitle}>{t('settings.bell')}</Text>
              <Text style={styles.rowDetail}>{t('settings.bellDetail')}</Text>
            </View>
            <Switch
              accessibilityLabel={t('settings.bell')}
              value={bellEnabled}
              onValueChange={setBellEnabled}
              trackColor={{ false: colors.line, true: colors.primary }}
              thumbColor={colors.onPrimary}
            />
          </View>
          <Stepper
            label={t('settings.minutes')}
            value={defaultMinutes}
            onDecrease={() => setDefaultMinutes(defaultMinutes - 1)}
            onIncrease={() => setDefaultMinutes(defaultMinutes + 1)}
          />
          <Stepper
            label={t('settings.positions')}
            value={defaultPositions}
            onDecrease={() => setDefaultPositions(defaultPositions - 1)}
            onIncrease={() => setDefaultPositions(defaultPositions + 1)}
          />
        </View>

        <SectionLabel>{t('settings.reading')}</SectionLabel>
        <View style={styles.card}>
          <Stepper
            label={t('settings.textSize')}
            value={fontSize}
            onDecrease={() => setFontSize(fontSize - 1)}
            onIncrease={() => setFontSize(fontSize + 1)}
          />
          <Text style={[styles.preview, { fontSize }]}>{t('settings.preview')}</Text>
        </View>

        <SectionLabel>{t('settings.account')}</SectionLabel>
        <View style={styles.card}>
          <Text style={styles.rowDetail}>{t('settings.signedIn')}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.rowDetail}>{t('settings.session')}</Text>
          <Pressable accessibilityRole="button" onPress={signOut} style={styles.signOut}>
            <Text style={styles.signOutText}>{t('settings.signOut')}</Text>
          </Pressable>
        </View>

        <SectionLabel>{t('settings.about')}</SectionLabel>
        <View style={styles.card}>
          <Text style={styles.rowTitle}>{t('settings.aboutTitle')}</Text>
          <Text style={styles.rowDetail}>{t('settings.version')}</Text>
          <Text style={styles.rowDetail}>{t('settings.aboutBody')}</Text>
        </View>
      </PageScroll>
    </Screen>
  );
}

function ChoiceRow({ value, onChange, options }) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.choiceRow}>
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.id)}
            style={[styles.choice, selected && styles.choiceOn]}
          >
            <Text style={[styles.choiceText, selected && styles.choiceTextOn]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Stepper({ label, value, onDecrease, onIncrease }) {
  const { t } = useI18n();
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.stepper}>
      <Text style={styles.rowTitle}>{label}</Text>
      <View style={styles.stepperControls}>
        <Pressable accessibilityLabel={`${t('decrease')} ${label}`} onPress={onDecrease} style={styles.stepButton}>
          <Text style={styles.stepLabel}>−</Text>
        </Pressable>
        <Text style={styles.stepValue}>{value}</Text>
        <Pressable accessibilityLabel={`${t('increase')} ${label}`} onPress={onIncrease} style={styles.stepButton}>
          <Text style={styles.stepLabel}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const makeStyles = (colors) => ({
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
  choiceRow: { flexDirection: 'row', gap: space.sm },
  choice: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingVertical: 12,
    backgroundColor: colors.background,
  },
  choiceOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  choiceText: { color: colors.text, fontWeight: '700' },
  choiceTextOn: { color: colors.primary },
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
