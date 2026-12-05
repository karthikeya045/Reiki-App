import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { font, panel, space, type } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { useI18n } from '../i18n';

export function Screen({ children, style, withHomeInset = false }) {
  const styles = useScreenStyles();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top, paddingBottom: withHomeInset ? 0 : insets.bottom },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function TabTitle({ kicker, title }) {
  const styles = useScreenStyles();
  return (
    <View style={styles.tabTitle}>
      <Text style={styles.kicker}>{kicker}</Text>
      <Text style={styles.display}>{title}</Text>
    </View>
  );
}

export function ScreenHeader({ title, onBack }) {
  const styles = useScreenStyles();
  const colors = useColors();
  const { t } = useI18n();
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('back')}
        onPress={onBack}
        style={styles.back}
      >
        <Ionicons name="chevron-back" size={22} color={colors.primary} />
      </Pressable>
      <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
    </View>
  );
}

export function PageScroll({ children, contentContainerStyle, horizontal = false }) {
  const styles = useScreenStyles();
  return (
    <ScrollView
      style={styles.fill}
      horizontal={horizontal}
      nestedScrollEnabled
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={!horizontal}
      showsHorizontalScrollIndicator={horizontal}
      contentContainerStyle={contentContainerStyle}
    >
      {children}
    </ScrollView>
  );
}

export function SectionLabel({ children, color, inset = false }) {
  const styles = useScreenStyles();
  return (
    <View style={[styles.sectionRow, inset && styles.sectionInset]}>
      <View style={[styles.sectionMark, color ? { backgroundColor: color } : null]} />
      <Text style={[styles.section, color ? { color } : null]}>{children}</Text>
    </View>
  );
}

export function NavRow({ icon, title, detail, onPress, tone }) {
  const styles = useScreenStyles();
  const colors = useColors();
  const ink = tone?.ink || colors.primary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        tone && styles.rowInBand,
        pressed && { backgroundColor: tone?.soft || colors.primarySoft },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: tone?.soft || colors.primarySoft }]}>
        <Ionicons name={icon} size={18} color={ink} />
      </View>
      <View style={styles.rowCopy}>
        <Text style={styles.rowTitle}>{title}</Text>
        {detail ? <Text style={styles.rowDetail}>{detail}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}

function useScreenStyles() {
  return useStyles(makeStyles);
}

const makeStyles = (colors) => ({
  screen: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: colors.background,
  },
  fill: {
    flex: 1,
    minHeight: 0,
  },
  tabTitle: {
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    paddingBottom: space.md,
  },
  kicker: {
    color: colors.accent,
    fontSize: type.label,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    fontFamily: font.text,
  },
  display: {
    marginTop: 4,
    color: colors.text,
    fontSize: type.display,
    fontWeight: '700',
    letterSpacing: -0.4,
    fontFamily: font.display,
  },
  header: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: space.md,
  },
  back: {
    width: 44,
    height: 44,
    marginLeft: space.xs,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    marginLeft: space.sm,
    color: colors.text,
    fontSize: type.title,
    fontWeight: '700',
    fontFamily: font.display,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    marginTop: space.lg,
    marginBottom: space.sm,
    marginHorizontal: space.lg,
  },
  sectionInset: {
    marginTop: 0,
    marginBottom: space.xs,
    marginHorizontal: 0,
  },
  sectionMark: {
    width: 16,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.accent,
  },
  section: {
    color: colors.muted,
    fontSize: type.label,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    fontFamily: font.text,
  },
  row: {
    ...panel(colors),
    marginHorizontal: space.md,
    marginBottom: space.sm,
    paddingVertical: space.sm,
    paddingHorizontal: space.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  rowInBand: {
    marginHorizontal: 0,
    marginBottom: 0,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowCopy: { flex: 1 },
  rowTitle: { color: colors.text, fontSize: 16, fontWeight: '700', fontFamily: font.text },
  rowDetail: { color: colors.muted, marginTop: 2, lineHeight: 18, fontFamily: font.text },
});
