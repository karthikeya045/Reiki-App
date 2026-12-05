import { Fragment } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { colors, space } from '../theme';
import { prayerSections } from '../data/content';
import { usePreferences } from '../context/PreferencesContext';
import { FontScaleControls } from '../components/FontScaleControls';
import { Screen, ScreenHeader } from '../components/Screen';

export function PrayerScreen({ navigation }) {
  const { fontSize } = usePreferences();

  return (
    <Screen>
      <ScreenHeader title="Precepts" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {prayerSections.map((section) => (
          <Fragment key={section.id}>
            <Text style={[styles.heading, { fontSize: fontSize + 4 }]}>{section.title}</Text>
            {section.lines.map((line) => (
              <Text key={line} style={[styles.line, { fontSize, lineHeight: fontSize + 10 }]}>
                {line}
              </Text>
            ))}
          </Fragment>
        ))}
      </ScrollView>
      <FontScaleControls />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: space.md, paddingBottom: 96 },
  heading: { color: colors.primary, fontWeight: '700', marginTop: space.md, marginBottom: space.sm, textAlign: 'center' },
  line: { color: colors.text, marginBottom: space.sm },
});
