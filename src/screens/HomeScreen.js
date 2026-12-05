import { Fragment } from 'react';
import { ScrollView } from 'react-native';
import { librarySections } from '../data/content';
import { NavRow, Screen, SectionLabel, TabTitle } from '../components/Screen';

export function HomeScreen({ navigation }) {
  return (
    <Screen withHomeInset>
      <TabTitle kicker="Library" title="Study" />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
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
      </ScrollView>
    </Screen>
  );
}
