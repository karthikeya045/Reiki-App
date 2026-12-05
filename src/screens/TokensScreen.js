import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { tokens } from '../data/content';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

export function TokensScreen({ navigation, route }) {
  const focusId = route.params?.focusId;

  return (
    <Screen>
      <ScreenHeader title="Session focus" onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.list}>
        <Text style={styles.intro}>
          A focus gives a distant session somewhere for your attention to rest. Ask before you use another person's name, photo, or object.
        </Text>
        {tokens.map((item) => (
          <View key={item.id} style={[styles.card, item.id === focusId && styles.highlighted]}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.description}</Text>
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
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  highlighted: { borderColor: colors.primary },
  title: { color: colors.text, fontWeight: '700', fontSize: 18 },
  body: { color: colors.muted, marginTop: space.xs, lineHeight: 22 },
});
