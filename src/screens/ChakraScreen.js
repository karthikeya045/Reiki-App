import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { chakras } from '../data/content';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

export function ChakraScreen({ navigation, route }) {
  const focusId = route.params?.focusId;

  return (
    <Screen>
      <ScreenHeader title="Chakras" onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.list}>
        <Text style={styles.intro}>
          Seven centres from the class manual, used as resting places for the hands. Colours vary by school. They are a study map, not a medical chart.
        </Text>
        {chakras.map((item) => (
          <View key={item.id} style={[styles.card, item.id === focusId && styles.highlighted]}>
            <View style={[styles.swatch, { backgroundColor: item.color }]} />
            <View style={styles.copy}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.place}>{item.place}</Text>
              <Text style={styles.note}>{item.note}</Text>
            </View>
          </View>
        ))}
      </PageScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { color: colors.muted, marginBottom: space.sm, lineHeight: 20 },
  list: { padding: space.md, paddingBottom: space.xl },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  highlighted: { borderColor: colors.primary },
  swatch: { width: 16, borderRadius: 8, marginRight: space.md },
  copy: { flex: 1 },
  name: { color: colors.text, fontWeight: '700', fontSize: 18 },
  place: { color: colors.accent, marginTop: 2 },
  note: { color: colors.muted, marginTop: space.xs, lineHeight: 20 },
});
