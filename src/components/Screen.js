import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { radius, space, type } from '../theme';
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

export function SectionLabel({ children }) {
  const styles = useScreenStyles();
  return <Text style={styles.section}>{children}</Text>;
}

export function NavRow({ icon, title, detail, onPress }) {
  const styles = useScreenStyles();
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={18} color={colors.primary} />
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
    paddingHorizontal: space.md,
    paddingBottom: space.sm,
  },
  kicker: {
    color: colors.accent,
    fontSize: type.label,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  display: {
    marginTop: 2,
    color: colors.text,
    fontSize: type.display,
    fontWeight: '700',
  },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: space.md,
  },
  back: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    color: colors.text,
    fontSize: type.title,
    fontWeight: '700',
  },
  section: {
    marginTop: space.md,
    marginBottom: space.sm,
    marginHorizontal: space.md,
    color: colors.muted,
    fontSize: type.label,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  row: {
    marginHorizontal: space.md,
    marginBottom: space.sm,
    padding: space.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  pressed: { backgroundColor: colors.primarySoft },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowCopy: { flex: 1 },
  rowTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  rowDetail: { color: colors.muted, marginTop: 2, lineHeight: 18 },
});
