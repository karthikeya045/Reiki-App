import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { chakras } from '../data/content';
import { Screen, ScreenHeader } from '../components/Screen';

export function ChakraScreen({ navigation, route }) {
  const focusId = route.params?.focusId;

  return (
    <Screen>
      <ScreenHeader title="Chakras" onBack={() => navigation.goBack()} />
      <Text style={styles.intro}>
        Seven centres used as a study map during a session. Colours and themes vary by school.
      </Text>
      <ScrollView contentContainerStyle={styles.list}>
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
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { color: colors.muted, paddingHorizontal: space.md, lineHeight: 20 },
  list: { padding: space.md },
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
