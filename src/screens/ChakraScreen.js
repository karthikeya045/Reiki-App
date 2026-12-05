import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { chakras } from '../data/content';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';
import { ChakraGlyph } from '../components/ChakraGlyph';

export function ChakraScreen({ navigation, route }) {
  const focusId = route.params?.focusId;

  return (
    <Screen>
      <ScreenHeader title="Chakras" onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.list}>
        <Text style={styles.intro}>
          Seven centres from the class manual. Each card shows the traditional mark, the seed syllable, and a study pitch from the C = 256 Hz scale. Schools use other pitches. These are not medical frequencies.
        </Text>
        {chakras.map((item) => (
          <View key={item.id} style={[styles.card, item.id === focusId && styles.highlighted]}>
            <ChakraGlyph id={item.id} />
            <View style={styles.copy}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>{item.symbol} · {item.frequency}</Text>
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
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  highlighted: { borderColor: colors.primary },
  copy: { flex: 1, marginLeft: space.md },
  name: { color: colors.text, fontWeight: '700', fontSize: 18 },
  meta: { color: colors.primary, marginTop: 2, fontWeight: '700' },
  place: { color: colors.accent, marginTop: 2 },
  note: { color: colors.muted, marginTop: space.xs, lineHeight: 20 },
});
