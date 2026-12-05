import React from 'react';
import { Text, View } from 'react-native';
import { radius, space } from '../theme';
import { useStyles } from '../theme/useColors';
import { chakras } from '../data/content';
import { useI18n } from '../i18n';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';
import { ChakraGlyph } from '../components/ChakraGlyph';

export function ChakraScreen({ navigation, route }) {
  const focusId = route.params?.focusId;
  const { t, localize } = useI18n();
  const styles = useStyles(makeStyles);

  return (
    <Screen>
      <ScreenHeader title={t('chakras.title')} onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.list}>
        <Text style={styles.intro}>{t('chakras.intro')}</Text>
        {chakras.map((item) => {
          const copy = localize('chakras', item);
          return (
          <View key={item.id} style={[styles.card, item.id === focusId && styles.highlighted]}>
            <ChakraGlyph id={item.id} />
            <View style={styles.copy}>
              <Text style={styles.name}>{copy.name}</Text>
              <Text style={styles.meta}>{item.symbol} · {item.frequency}</Text>
              <Text style={styles.place}>{copy.place}</Text>
              <Text style={styles.note}>{copy.note}</Text>
            </View>
          </View>
          );
        })}
      </PageScroll>
    </Screen>
  );
}

const makeStyles = (colors) => ({
  intro: { color: colors.muted, marginBottom: space.sm, lineHeight: 20 },
  list: { padding: space.md, paddingBottom: space.xl },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  highlighted: { borderColor: colors.primary },
  copy: { flex: 1, marginLeft: space.md },
  name: { color: colors.text, fontWeight: '700', fontSize: 18 },
  meta: { color: colors.primary, marginTop: 2, fontWeight: '700' },
  place: { color: colors.accent, marginTop: 2 },
  note: { color: colors.muted, marginTop: space.xs, lineHeight: 20 },
});
