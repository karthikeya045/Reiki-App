import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space, type } from '../theme';

export function SymbolGallery({ level, initialSymbolId }) {
  const initialIndex = level.symbols.findIndex((item) => item.id === initialSymbolId);
  const [selected, setSelected] = useState(initialIndex >= 0 ? initialIndex : 0);

  useEffect(() => {
    if (initialIndex >= 0) setSelected(initialIndex);
  }, [initialIndex]);
  const [imageFailed, setImageFailed] = useState(false);
  const symbol = level.symbols[selected];

  const choose = (index) => {
    setImageFailed(false);
    setSelected(index);
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.summary}>{level.summary}</Text>
      <Image
        source={symbol.image}
        style={styles.mainImage}
        resizeMode="contain"
        accessibilityLabel={symbol.name}
        onError={() => setImageFailed(true)}
      />
      {imageFailed ? <Text style={styles.error}>This image could not be shown.</Text> : null}
      <Text style={styles.count}>{selected + 1} of {level.symbols.length}</Text>

      <ScrollView contentContainerStyle={styles.copy}>
        <Text style={styles.name}>{symbol.name}</Text>
        <Text style={styles.body}>{symbol.summary}</Text>
        {symbol.points.map((point) => (
          <Text key={point} style={styles.point}>• {point}</Text>
        ))}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.thumbs}
      >
        {level.symbols.map((item, index) => {
          const active = index === selected;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={item.name}
              accessibilityState={{ selected: active }}
              onPress={() => choose(index)}
              style={[styles.thumbButton, active && styles.thumbActive]}
            >
              <Image source={item.image} style={styles.thumb} resizeMode="cover" />
              <Text style={styles.thumbLabel} numberOfLines={1}>{item.name}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  summary: {
    color: colors.muted,
    textAlign: 'center',
    marginHorizontal: space.lg,
    marginBottom: space.sm,
  },
  mainImage: {
    width: 220,
    height: 220,
    alignSelf: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  error: { color: colors.danger, textAlign: 'center', marginTop: space.xs },
  count: { textAlign: 'center', color: colors.muted, marginTop: space.xs, fontSize: type.label },
  copy: { padding: space.md, paddingBottom: 120 },
  name: { fontSize: 20, fontWeight: '700', color: colors.text, textAlign: 'center' },
  body: { marginTop: space.sm, color: colors.text, lineHeight: 22, textAlign: 'center' },
  point: { marginTop: space.sm, color: colors.muted, lineHeight: 22 },
  thumbs: { paddingHorizontal: space.md, paddingBottom: space.md, gap: space.sm },
  thumbButton: {
    width: 76,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    padding: 4,
  },
  thumbActive: { borderColor: colors.primary },
  thumb: { width: '100%', height: 56, borderRadius: 8 },
  thumbLabel: { fontSize: 10, textAlign: 'center', color: colors.text, marginTop: 4 },
});
