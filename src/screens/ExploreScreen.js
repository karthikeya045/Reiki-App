import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { buildSearchIndex, filterSearchIndex } from '../data/searchIndex';
import { NavRow, Screen, TabTitle } from '../components/Screen';

export function ExploreScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const index = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(() => filterSearchIndex(index, query), [index, query]);

  return (
    <Screen withHomeInset>
      <TabTitle kicker="Library" title="Explore" />
      <View style={styles.searchWrap}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Symbols, positions, techniques"
          placeholderTextColor={colors.muted}
          style={styles.input}
          accessibilityLabel="Search the study library"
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
            {query.trim() ? 'Nothing matches that search.' : 'Search the study library.'}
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

const styles = StyleSheet.create({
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
