import React, { useMemo, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { usePreferences } from '../context/PreferencesContext';
import { useI18n } from '../i18n';
import { buildSearchIndex, filterSearchIndex } from '../data/searchIndex';
import { NavRow, Screen, TabTitle } from '../components/Screen';

export function ExploreScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { language } = usePreferences();
  const { t } = useI18n();
  const colors = useColors();
  const styles = useStyles(makeStyles);
  const index = useMemo(() => buildSearchIndex(language), [language]);
  const results = useMemo(() => filterSearchIndex(index, query), [index, query]);

  return (
    <Screen withHomeInset>
      <TabTitle kicker={t('kicker.library')} title={t('title.explore')} />
      <View style={styles.searchWrap}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('search.placeholder')}
          placeholderTextColor={colors.muted}
          style={styles.input}
          accessibilityLabel={t('search.label')}
          autoCorrect={false}
        />
      </View>
      <FlatList
        style={{ flex: 1 }}
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {query.trim() ? t('search.none') : t('search.empty')}
          </Text>
        }
        renderItem={({ item }) => (
          <NavRow
            icon="search-outline"
            title={item.title}
            detail={item.detail}
            onPress={() => navigation.navigate(item.screen, item.params)}
          />
        )}
      />
    </Screen>
  );
}

const makeStyles = (colors) => ({
  searchWrap: { paddingHorizontal: space.md, marginBottom: space.sm },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.md,
    paddingVertical: 14,
    color: colors.text,
    fontSize: 16,
  },
  list: { paddingBottom: space.lg },
  empty: { color: colors.muted, textAlign: 'center', marginTop: space.lg, marginHorizontal: space.lg },
});
