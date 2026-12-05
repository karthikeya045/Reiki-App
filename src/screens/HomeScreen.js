import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { homeModules } from '../data/content';
import { Screen } from '../components/Screen';

export function HomeScreen({ navigation }) {
  return (
    <Screen>
      <View style={styles.heading}>
        <Text style={styles.kicker}>Study</Text>
        <Text style={styles.title}>Choose a section</Text>
      </View>
      <ScrollView contentContainerStyle={styles.grid}>
        {homeModules.map((item) => (
          <Pressable
            key={item.title}
            accessibilityRole="button"
            accessibilityLabel={item.title}
            onPress={() => navigation.navigate(item.screen, item.params)}
            style={[styles.tile, { backgroundColor: item.color }]}
          >
            <Text style={styles.tileText}>{item.title}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { paddingHorizontal: space.md, paddingBottom: space.sm },
  kicker: { color: colors.primary, fontWeight: '700', letterSpacing: 0.4 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: space.sm,
    paddingBottom: space.xl,
  },
  tile: {
    width: '47%',
    height: 104,
    margin: '1.5%',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.sm,
  },
  tileText: { color: colors.onPrimary, fontWeight: '700', fontSize: 16, textAlign: 'center' },
});
