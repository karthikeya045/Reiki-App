import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { handbook, techniques, treatments } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

const libraries = {
  handbook: { title: 'Study notes', items: handbook },
  techniques: { title: 'Techniques', items: techniques },
  treatments: { title: 'Treatments', items: treatments },
};

export function ContentListScreen({ navigation, route }) {
  const kind = libraries[route.params?.kind] ? route.params.kind : 'techniques';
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
      <PageScroll contentContainerStyle={styles.list}>
        {visible.map((item, index) => (
          <View key={item.id} style={[styles.card, item.id === focusId && styles.focused]}>
            <Text style={styles.index}>{String(index + 1).padStart(2, '0')}</Text>
            <View style={styles.copy}>
              <Text style={[styles.cardTitle, { fontSize: fontSize + 2 }]}>{item.title}</Text>
              <Text style={[styles.cardBody, { fontSize, lineHeight: fontSize + 8 }]}>{item.description}</Text>
            </View>
          </View>
        ))}
        {visible.length === 0 ? <Text style={styles.empty}>No matches.</Text> : null}
      </PageScroll>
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
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
    gap: space.sm,
  },
  index: {
    width: 28,
    color: colors.primary,
    fontWeight: '700',
    marginTop: 2,
  },
  copy: { flex: 1 },
  cardTitle: { color: colors.text, fontWeight: '700', marginBottom: space.xs },
  cardBody: { color: colors.muted },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space.lg },
});
