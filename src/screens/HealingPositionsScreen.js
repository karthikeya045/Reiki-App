import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { healingPositions } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';
import { PositionDiagram } from '../components/PositionDiagram';

export function HealingPositionsScreen({ navigation, route }) {
  const { fontSize } = usePreferences();
  const focusId = route.params?.focusId;
  const activeNumber = Number(String(focusId || '').replace('p', '')) || 0;

  return (
    <Screen>
      <ScreenHeader title="24 positions" onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.list}>
        <Text style={styles.intro}>
          Twelve places on the front, then twelve on the back. In class each place is held for about three to five minutes. This is a practice map, not a medical treatment plan.
        </Text>
        {['Front', 'Back'].map((side) => (
          <View key={side}>
            <Text style={styles.group}>{side}</Text>
            <PositionDiagram side={side} activeNumber={activeNumber} />
            <Text style={styles.caption}>Numbers on the sketch match the places below.</Text>
            {healingPositions.map((item, index) => {
              if (item.side !== side) return null;
              const highlighted = item.id === focusId;
              return (
                <View key={item.id} style={[styles.row, highlighted && styles.highlighted]}>
                  <Text style={styles.index}>{index + 1}</Text>
                  <View style={styles.copy}>
                    <Text style={[styles.area, { fontSize }]}>{item.area}</Text>
                    <Text style={[styles.note, { fontSize: Math.max(14, fontSize - 1) }]}>{item.note}</Text>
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

const styles = StyleSheet.create({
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
