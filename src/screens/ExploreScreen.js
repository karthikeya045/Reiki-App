import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { buildSearchIndex, filterSearchIndex } from '../data/searchIndex';
import { Screen } from '../components/Screen';

export function ExploreScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const index = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(() => filterSearchIndex(index, query), [index, query]);

  return (
    <Screen>
      <View style={styles.heading}>
        <Text style={styles.title}>Explore</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search symbols, positions, techniques"
          placeholderTextColor={colors.muted}
          style={styles.input}
          accessibilityLabel="Search the study library"
        />
      </View>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {query.trim() ? 'Nothing matches that search.' : 'Type to search the study library.'}
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('HomeTab', { screen: item.screen, params: item.params })}
            style={styles.row}
          >
            <Text style={styles.rowTitle}>{item.title}</Text>
            <Text style={styles.rowDetail}>{item.detail}</Text>
          </Pressable>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { paddingHorizontal: space.md },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: space.sm },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    color: colors.text,
    marginBottom: space.sm,
  },
  list: { padding: space.md, paddingBottom: space.xl },
  row: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  rowTitle: { color: colors.text, fontWeight: '700', fontSize: 16 },
  rowDetail: { color: colors.muted, marginTop: 4 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: space.lg },
});
