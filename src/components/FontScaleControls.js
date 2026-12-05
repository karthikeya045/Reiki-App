import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { usePreferences } from '../context/PreferencesContext';
import { colors, radius, space } from '../theme';

export function FontScaleControls() {
  const { increaseFont, decreaseFont } = usePreferences();

  return (
    <View style={styles.bar}>
      <Pressable accessibilityLabel="Smaller text" onPress={decreaseFont} style={styles.button}>
        <Text style={styles.label}>A−</Text>
      </Pressable>
      <Pressable accessibilityLabel="Larger text" onPress={increaseFont} style={styles.button}>
        <Text style={styles.label}>A+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    right: space.md,
    bottom: space.lg,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
  },
  button: {
    paddingVertical: space.sm,
    paddingHorizontal: space.md,
  },
  label: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 16,
  },
});
