import { Text, View } from 'react-native';
import { radius, space } from '../theme';
import { useStyles } from '../theme/useColors';
import { prayerSections } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { useI18n } from '../i18n';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

export function PrayerScreen({ navigation }) {
  const { fontSize, language } = usePreferences();
  const { t } = useI18n();
  const styles = useStyles(makeStyles);
  const sections = prayerSections.filter((section) => section.id.endsWith(language === 'te' ? '-te' : '-en'));

  return (
    <Screen>
      <ScreenHeader title={t('precepts.title')} onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.content}>
        <Text style={styles.intro}>{t('precepts.intro')}</Text>
        {sections.map((section) => (
          <View key={section.id} style={styles.card}>
            <Text style={[styles.heading, { fontSize: fontSize + 2 }]}>{section.title}</Text>
            {section.lines.map((line) => (
              <Text key={line} style={[styles.line, { fontSize, lineHeight: fontSize + 10 }]}>
                {line}
              </Text>
            ))}
          </View>
        ))}
      </PageScroll>
    </Screen>
  );
}

const makeStyles = (colors) => ({
  content: { padding: space.md, paddingBottom: 96 },
  intro: { color: colors.muted, lineHeight: 22, marginBottom: space.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.md,
    marginBottom: space.sm,
  },
  heading: { color: colors.primary, fontWeight: '700', marginBottom: space.sm, textAlign: 'center' },
  line: { color: colors.text, marginBottom: space.sm },
});
