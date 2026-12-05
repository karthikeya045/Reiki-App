import React from 'react';
import { Text, View } from 'react-native';
import { radius, space } from '../theme';
import { useStyles } from '../theme/useColors';
import { tokens } from '../data/content';
import { useI18n } from '../i18n';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

export function TokensScreen({ navigation, route }) {
  const focusId = route.params?.focusId;
  const { t, localize } = useI18n();
  const styles = useStyles(makeStyles);

  return (
    <Screen>
      <ScreenHeader title={t('focus.title')} onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.list}>
        <Text style={styles.intro}>{t('focus.intro')}</Text>
        {tokens.map((item) => {
          const copy = localize('tokens', item);
          return (
          <View key={item.id} style={[styles.card, item.id === focusId && styles.highlighted]}>
            <Text style={styles.title}>{copy.title}</Text>
            <Text style={styles.body}>{copy.description}</Text>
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
