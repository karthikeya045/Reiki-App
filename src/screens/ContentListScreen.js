import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { techniques, treatments } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { FontScaleControls } from '../components/FontScaleControls';
import { Screen, ScreenHeader } from '../components/Screen';

const libraries = {
  techniques: { title: 'Techniques', items: techniques },
  treatments: { title: 'Treatments', items: treatments },
};

export function ContentListScreen({ navigation, route }) {
  const kind = route.params?.kind === 'treatments' ? 'treatments' : 'techniques';
  const library = libraries[kind];
  const focusId = route.params?.focusId;
  const [query, setQuery] = useState('');
  const { fontSize } = usePreferences();

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matched = library.items.filter((item) => {
      if (!needle) return true;
      return `${item.title} ${item.description}`.toLowerCase().includes(needle);
    });
    if (!focusId) return matched;
    return [...matched].sort((a, b) => Number(b.id === focusId) - Number(a.id === focusId));
  }, [library.items, query, focusId]);

  return (
    <Screen>
      <ScreenHeader title={library.title} onBack={() => navigation.goBack()} />
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={`Search ${library.title.toLowerCase()}`}
        placeholderTextColor={colors.muted}
        style={styles.search}
        accessibilityLabel={`Search ${library.title}`}
      />
      <ScrollView contentContainerStyle={styles.list}>
        {visible.map((item) => (
          <View key={item.id} style={[styles.card, item.id === focusId && styles.focused]}>
            <Text style={[styles.cardTitle, { fontSize: fontSize + 2 }]}>{item.title}</Text>
            <Text style={[styles.cardBody, { fontSize, lineHeight: fontSize + 8 }]}>{item.description}</Text>
          </View>
        ))}
        {visible.length === 0 ? <Text style={styles.empty}>No matches.</Text> : null}
      </ScrollView>
      <FontScaleControls />
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: {
    marginHorizontal: space.md,
    marginBottom: space.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    color: colors.text,
  },
  list: { padding: space.md, paddingBottom: 96 },
  focused: { borderColor: colors.primary },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  cardTitle: { color: colors.text, fontWeight: '700', marginBottom: space.xs },
  cardBody: { color: colors.muted },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space.lg },
});
