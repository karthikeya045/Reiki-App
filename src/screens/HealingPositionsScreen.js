import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { healingPositions } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { Screen, ScreenHeader } from '../components/Screen';

export function HealingPositionsScreen({ navigation, route }) {
  const { fontSize } = usePreferences();
  const focusId = route.params?.focusId;

  return (
    <Screen>
      <ScreenHeader title="24 positions" onBack={() => navigation.goBack()} />
      <Text style={styles.intro}>
        A study sequence of twelve front positions and twelve back positions. Hold each for a few minutes. This is a practice map, not a medical treatment plan.
      </Text>
      <ScrollView contentContainerStyle={styles.list}>
        {healingPositions.map((item, index) => {
          const highlighted = item.id === focusId;
          return (
            <View key={item.id} style={[styles.row, highlighted && styles.highlighted]}>
              <Text style={styles.index}>{index + 1}</Text>
              <View style={styles.copy}>
                <Text style={[styles.area, { fontSize }]}>{item.area}</Text>
                <Text style={styles.side}>{item.side}</Text>
                <Text style={[styles.note, { fontSize: Math.max(14, fontSize - 1) }]}>{item.note}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { color: colors.muted, paddingHorizontal: space.md, marginBottom: space.sm, lineHeight: 20 },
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
