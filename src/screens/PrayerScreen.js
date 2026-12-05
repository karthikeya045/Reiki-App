import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { prayerSections } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { PageScroll, Screen, ScreenHeader } from '../components/Screen';

export function PrayerScreen({ navigation }) {
  const { fontSize } = usePreferences();

  return (
    <Screen>
      <ScreenHeader title="Precepts" onBack={() => navigation.goBack()} />
      <PageScroll contentContainerStyle={styles.content}>
        <Text style={styles.intro}>
          The five daily lines, in the Telugu wording kept from class, with the English beside them.
        </Text>
        {prayerSections.map((section) => (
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

const styles = StyleSheet.create({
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
