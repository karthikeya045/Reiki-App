import React, { useMemo, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { handbook, techniques, treatments } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { useI18n } from '../i18n';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

const libraries = {
  handbook: { titleKey: 'lib.notes', searchKey: 'search.notes', kind: 'handbook', items: handbook },
  techniques: { titleKey: 'lib.techniques', searchKey: 'search.techniques', kind: 'techniques', items: techniques },
  treatments: { titleKey: 'lib.treatments', searchKey: 'search.treatments', kind: 'treatments', items: treatments },
};

export function ContentListScreen({ navigation, route }) {
  const kind = libraries[route.params?.kind] ? route.params.kind : 'techniques';
  const library = libraries[kind];
  const focusId = route.params?.focusId;
  const [query, setQuery] = useState('');
  const { fontSize } = usePreferences();
  const { t, localize } = useI18n();
  const colors = useColors();
  const styles = useStyles(makeStyles);
  const title = t(library.titleKey);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matched = library.items.filter((item) => {
      const copy = localize(library.kind, item);
      if (!needle) return true;
      return `${copy.title} ${copy.description}`.toLowerCase().includes(needle);
    });
    if (!focusId) return matched;
    return [...matched].sort((a, b) => Number(b.id === focusId) - Number(a.id === focusId));
  }, [library, query, focusId, localize]);

  return (
    <Screen>
      <ScreenHeader title={title} onBack={() => navigation.goBack()} />
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={t(library.searchKey)}
        placeholderTextColor={colors.muted}
        style={styles.search}
        accessibilityLabel={t(library.searchKey)}
      />
      <PageScroll contentContainerStyle={styles.list}>
        {visible.map((item, index) => {
          const copy = localize(library.kind, item);
          return (
            <View key={item.id} style={[styles.card, item.id === focusId && styles.focused]}>
              <Text style={styles.index}>{String(index + 1).padStart(2, '0')}</Text>
              <View style={styles.copy}>
                <Text style={[styles.cardTitle, { fontSize: fontSize + 2 }]}>{copy.title}</Text>
                <Text style={[styles.cardBody, { fontSize, lineHeight: fontSize + 8 }]}>{copy.description}</Text>
              </View>
            </View>
          );
        })}
        {visible.length === 0 ? <Text style={styles.empty}>{t('empty.matches')}</Text> : null}
      </PageScroll>
    </Screen>
  );
}

const makeStyles = (colors) => ({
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
