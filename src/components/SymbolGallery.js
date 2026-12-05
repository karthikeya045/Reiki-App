import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { radius, space, type } from '../theme';
import { useStyles } from '../theme/useColors';
import { useI18n } from '../i18n';
import { PageScroll } from './Screen';

export function SymbolGallery({ level, initialSymbolId }) {
  const initialIndex = level.symbols.findIndex((item) => item.id === initialSymbolId);
  const [selected, setSelected] = useState(initialIndex >= 0 ? initialIndex : 0);

  useEffect(() => {
    if (initialIndex >= 0) setSelected(initialIndex);
  }, [initialIndex]);
  const [imageFailed, setImageFailed] = useState(false);
  const symbol = level.symbols[selected];
  const { t } = useI18n();
  const styles = useStyles(makeStyles);

  const choose = (index) => {
    setImageFailed(false);
    setSelected(index);
  };

  return (
    <PageScroll contentContainerStyle={styles.copy}>
      <Text style={styles.summary}>{level.summary}</Text>
      <View style={styles.frame}>
        <Image
          source={symbol.image}
          style={styles.mainImage}
          resizeMode="contain"
          accessibilityLabel={symbol.name}
          onError={() => setImageFailed(true)}
        />
      </View>
      {imageFailed ? <Text style={styles.error}>{t('image.missing')}</Text> : null}
      <Text style={styles.count}>{selected + 1} of {level.symbols.length}</Text>
      <Text style={styles.name}>{symbol.name}</Text>
      <Text style={styles.body}>{symbol.summary}</Text>
      {symbol.points.map((point) => (
        <Text key={point} style={styles.point}>{point}</Text>
      ))}
      <ScrollView
        horizontal
        nestedScrollEnabled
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
              <Image source={item.image} style={styles.thumb} resizeMode="contain" />
              <Text style={styles.thumbLabel} numberOfLines={1}>{item.name}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </PageScroll>
  );
}

const makeStyles = (colors) => ({
  summary: {
    color: colors.muted,
    lineHeight: 20,
    marginBottom: space.md,
  },
  frame: {
    alignSelf: 'stretch',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.md,
  },
  mainImage: { width: '100%', height: 520 },
  error: { color: colors.danger, marginTop: space.sm },
  count: { color: colors.accent, marginTop: space.md, fontSize: type.label, fontWeight: '700' },
  copy: { padding: space.md, paddingBottom: space.xl },
  name: { marginTop: space.xs, fontSize: 24, fontWeight: '700', color: colors.text },
  body: { marginTop: space.sm, color: colors.text, lineHeight: 22 },
  point: { marginTop: space.sm, color: colors.muted, lineHeight: 22 },
  thumbs: { paddingTop: space.lg, gap: space.sm },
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
