import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { font, panel, radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { handbook, techniques, treatments } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { localizeRecord, useI18n } from '../i18n';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

const libraries = {
  handbook: { titleKey: 'lib.notes', searchKey: 'search.notes', kind: 'handbook', items: handbook },
  techniques: { titleKey: 'lib.techniques', searchKey: 'search.techniques', kind: 'techniques', items: techniques },
  treatments: { titleKey: 'lib.treatments', searchKey: 'search.treatments', kind: 'treatments', items: treatments },
};

export function ContentListScreen({ navigation, route }) {
  const kind = libraries[route.params?.kind] ? route.params.kind : 'techniques';
  const library = libraries[kind];
  const focusId = route.params?.focusId;
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(kind === 'techniques' ? focusId || null : null);
  const [showOtherLanguage, setShowOtherLanguage] = useState(false);
  const { height } = useWindowDimensions();
  const { fontSize } = usePreferences();
  const { language, t, localize } = useI18n();
  const colors = useColors();
  const styles = useStyles(makeStyles);
  const title = t(library.titleKey);
  const compact = kind === 'techniques';
  const selected = compact ? library.items.find((item) => item.id === selectedId) : null;
  const popupLanguage = showOtherLanguage ? (language === 'te' ? 'en' : 'te') : language;
  const selectedCopy = selected ? localizeRecord(library.kind, selected, popupLanguage) : null;
  const otherLanguageLabel = language === 'te' ? 'English' : 'Telugu';

  useEffect(() => {
    setShowOtherLanguage(false);
  }, [selectedId]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matched = library.items.filter((item) => {
      const copy = localize(library.kind, item);
      if (!needle) return true;
      return `${copy.title} ${copy.description}`.toLowerCase().includes(needle);
    });
    if (!focusId) return matched;
    return [...matched].sort((a, b) => Number(b.id === focusId) - Number(a.id === focusId));
  }, [library, query, focusId, localize]);

  return (
    <Screen>
      <ScreenHeader title={title} onBack={() => navigation.goBack()} />
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={t(library.searchKey)}
        placeholderTextColor={colors.muted}
        style={styles.search}
        accessibilityLabel={t(library.searchKey)}
      />
      <PageScroll contentContainerStyle={styles.list}>
        {visible.map((item, index) => {
          const copy = localize(library.kind, item);
          const cardStyle = [styles.card, compact && styles.cardCompact, item.id === focusId && styles.focused];
          const body = (
            <>
              <Text style={styles.index}>{String(index + 1).padStart(2, '0')}</Text>
              <View style={styles.copy}>
                <Text style={[styles.cardTitle, { fontSize: fontSize + 2 }, compact && styles.cardTitleCompact]}>{copy.title}</Text>
                {compact ? null : (
                  <Text style={[styles.cardBody, { fontSize, lineHeight: fontSize + 8 }]}>{copy.description}</Text>
                )}
              </View>
            </>
          );
          if (!compact) {
            return (
              <View key={item.id} style={cardStyle}>
                {body}
              </View>
            );
          }
          return (
            <Pressable
              key={item.id}
              style={cardStyle}
              onPress={() => setSelectedId(item.id)}
              accessibilityRole="button"
              accessibilityLabel={copy.title}
            >
              {body}
            </Pressable>
          );
        })}
        {visible.length === 0 ? <Text style={styles.empty}>{t('empty.matches')}</Text> : null}
      </PageScroll>
      <Modal visible={Boolean(selectedCopy)} transparent animationType="fade" onRequestClose={() => setSelectedId(null)}>
        <View style={styles.backdrop}>
          <Pressable style={styles.backdropHit} onPress={() => setSelectedId(null)} accessibilityLabel={t('close')} />
          {selectedCopy ? (
            <View style={[styles.sheet, { maxHeight: Math.round(height * 0.82) }]}>
              <Text style={[styles.sheetTitle, { fontSize: fontSize + 4 }]}>{selectedCopy.title}</Text>
              <ScrollView style={{ maxHeight: Math.max(160, Math.round(height * 0.82) - 148) }} contentContainerStyle={styles.sheetBody}>
                <Text style={[styles.cardBody, { fontSize, lineHeight: fontSize + 8 }]}>{selectedCopy.description}</Text>
              </ScrollView>
              <View style={styles.sheetFooter}>
                <Pressable
                  style={styles.langToggle}
                  onPress={() => setShowOtherLanguage((value) => !value)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: showOtherLanguage }}
                  accessibilityLabel={otherLanguageLabel}
                >
                  <View style={[styles.langBox, showOtherLanguage && styles.langBoxOn]}>
                    {showOtherLanguage ? <Text style={styles.langMark}>✓</Text> : null}
                  </View>
                  <Text style={styles.langLabel}>{otherLanguageLabel}</Text>
                </Pressable>
                <Pressable style={styles.close} onPress={() => setSelectedId(null)} accessibilityRole="button" accessibilityLabel={t('close')}>
                  <Text style={styles.closeLabel}>{t('close')}</Text>
                </Pressable>
              </View>
            </View>
          ) : null}
        </View>
      </Modal>
    </Screen>
  );
}

const makeStyles = (colors) => ({
  search: {
    marginHorizontal: space.md,
    marginBottom: space.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    paddingHorizontal: space.md,
    paddingVertical: 14,
    color: colors.text,
    fontFamily: font.text,
    fontSize: 16,
  },
  list: { padding: space.md, paddingBottom: 96 },
  focused: { borderColor: colors.primary },
  card: {
    ...panel(colors),
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: space.md,
    marginBottom: space.sm,
    gap: space.sm,
  },
  cardCompact: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: space.md,
    marginBottom: 8,
  },
  index: {
    width: 28,
    color: colors.primary,
    fontWeight: '700',
    marginTop: 2,
  },
  copy: { flex: 1 },
  cardTitle: { color: colors.text, fontWeight: '700', marginBottom: space.xs },
  cardTitleCompact: { marginBottom: 0 },
  cardBody: { color: colors.muted },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space.lg },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(28, 23, 18, 0.46)',
    justifyContent: 'center',
    padding: space.md,
  },
  backdropHit: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  sheet: {
    ...panel(colors),
    alignSelf: 'center',
    width: '100%',
    maxWidth: 560,
    padding: space.md,
    zIndex: 1,
  },
  sheetTitle: { color: colors.text, fontWeight: '700', marginBottom: space.sm },
  sheetBody: { paddingBottom: space.sm },
  sheetFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: space.sm,
    gap: space.sm,
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
    paddingRight: space.sm,
  },
  langBox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBoxOn: { backgroundColor: colors.primary },
  langMark: { color: colors.onPrimary, fontSize: 13, fontWeight: '700', lineHeight: 16 },
  langLabel: { color: colors.text, fontFamily: font.text, fontWeight: '700' },
  close: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: 10,
  },
  closeLabel: { color: colors.onPrimary, fontWeight: '700', fontFamily: font.text },
});
