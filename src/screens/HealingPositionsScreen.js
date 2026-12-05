import React from 'react';
import { Text, View } from 'react-native';
import { radius, space } from '../theme';
import { useStyles } from '../theme/useColors';
import { healingPositions } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { useI18n } from '../i18n';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';
import { PositionDiagram } from '../components/PositionDiagram';

export function HealingPositionsScreen({ navigation, route }) {
  const { fontSize } = usePreferences();
  const { t, localize } = useI18n();
  const styles = useStyles(makeStyles);
  const focusId = route.params?.focusId;
  const activeNumber = Number(String(focusId || '').replace('p', '')) || 0;

  return (
    <Screen>
      <ScreenHeader title={t('positions.title')} onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.list}>
        <Text style={styles.intro}>{t('positions.intro')}</Text>
        {['Front', 'Back'].map((side) => (
          <View key={side}>
            <Text style={styles.group}>{t(side === 'Front' ? 'front' : 'backSide')}</Text>
            <PositionDiagram side={side} activeNumber={activeNumber} />
            <Text style={styles.caption}>{t('positions.caption')}</Text>
            {healingPositions.map((item, index) => {
              if (item.side !== side) return null;
              const copy = localize('positions', item);
              const highlighted = item.id === focusId;
              return (
                <View key={item.id} style={[styles.row, highlighted && styles.highlighted]}>
                  <Text style={styles.index}>{index + 1}</Text>
                  <View style={styles.copy}>
                    <Text style={[styles.area, { fontSize }]}>{copy.area}</Text>
                    <Text style={[styles.note, { fontSize: Math.max(14, fontSize - 1) }]}>{copy.note}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        ))}
      </PageScroll>
    </Screen>
  );
}

const makeStyles = (colors) => ({
  intro: { color: colors.muted, marginBottom: space.sm, lineHeight: 20 },
  group: {
    marginTop: space.md,
    marginBottom: space.sm,
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  caption: { color: colors.muted, marginBottom: space.sm, fontSize: 13 },
  list: { padding: space.md, paddingBottom: space.xl },
  row: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  highlighted: { borderColor: colors.primary },
  index: { width: 28, color: colors.primary, fontWeight: '700', fontSize: 16 },
  copy: { flex: 1 },
  area: { color: colors.text, fontWeight: '700' },
  side: { color: colors.accent, marginTop: 2, fontWeight: '600' },
  note: { color: colors.muted, marginTop: 4, lineHeight: 20 },
});
