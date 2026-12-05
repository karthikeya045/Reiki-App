import { Fragment } from 'react';
import { StyleSheet, Text } from 'react-native';
import { librarySections } from '../data/content';
import { colors, space } from '../theme';
import { NavRow, PageScroll, Screen, SectionLabel, TabTitle } from '../components/Screen';

export function HomeScreen({ navigation }) {
  return (
    <Screen withHomeInset>
      <TabTitle kicker="Library" title="Study" />
      <PageScroll contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.lead}>
          Notes from the Usui class manual: the five precepts, a timed hand sequence, and the Level 1 stroke order.
        </Text>
        {librarySections.map((section) => (
          <Fragment key={section.title}>
            <SectionLabel>{section.title}</SectionLabel>
            {section.items.map((item) => (
              <NavRow
                key={item.title}
                icon={item.icon}
                title={item.title}
                detail={item.detail}
                onPress={() => navigation.navigate(item.screen, item.params)}
              />
            ))}
          </Fragment>
        ))}
      </PageScroll>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    marginHorizontal: space.md,
    marginBottom: space.sm,
    color: colors.muted,
    lineHeight: 22,
  },
});
