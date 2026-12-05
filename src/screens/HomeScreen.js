import { Fragment } from 'react';
import { Text } from 'react-native';
import { space } from '../theme';
import { useStyles } from '../theme/useColors';
import { useI18n } from '../i18n';
import { NavRow, PageScroll, Screen, SectionLabel, TabTitle } from '../components/Screen';

export function HomeScreen({ navigation }) {
  const { t } = useI18n();
  const styles = useStyles(makeStyles);
  const sections = [
    {
      title: t('section.manual'),
      items: [
        { title: t('lib.notes'), detail: t('lib.notesDetail'), icon: 'book-outline', screen: 'ContentList', params: { kind: 'handbook' } },
        { title: t('lib.precepts'), detail: t('lib.preceptsDetail'), icon: 'reader-outline', screen: 'Prayer' },
      ],
    },
    {
      title: t('section.symbols'),
      items: [
        { title: t('lib.level1'), detail: t('lib.level1Detail'), icon: 'leaf-outline', screen: 'SymbolLevel', params: { levelId: 'reiki-1' } },
        { title: t('lib.level2'), detail: t('lib.level2Detail'), icon: 'bookmark-outline', screen: 'SymbolLevel', params: { levelId: 'reiki-2' } },
        { title: t('lib.karuna1'), detail: t('lib.karuna1Detail'), icon: 'heart-outline', screen: 'SymbolLevel', params: { levelId: 'karuna-1' } },
        { title: t('lib.karuna2'), detail: t('lib.karuna2Detail'), icon: 'albums-outline', screen: 'SymbolLevel', params: { levelId: 'karuna-2' } },
      ],
    },
    {
      title: t('section.practice'),
      items: [
        { title: t('lib.timer'), detail: t('lib.timerDetail'), icon: 'timer-outline', screen: 'Timer' },
        { title: t('lib.positions'), detail: t('lib.positionsDetail'), icon: 'body-outline', screen: 'HealingPositions' },
        { title: t('lib.techniques'), detail: t('lib.techniquesDetail'), icon: 'list-outline', screen: 'ContentList', params: { kind: 'techniques' } },
        { title: t('lib.treatments'), detail: t('lib.treatmentsDetail'), icon: 'people-outline', screen: 'ContentList', params: { kind: 'treatments' } },
      ],
    },
    {
      title: t('section.reference'),
      items: [
        { title: t('lib.chakras'), detail: t('lib.chakrasDetail'), icon: 'ellipse-outline', screen: 'Chakras' },
        { title: t('lib.focus'), detail: t('lib.focusDetail'), icon: 'image-outline', screen: 'Tokens' },
      ],
    },
  ];

  return (
    <Screen withHomeInset>
      <TabTitle kicker={t('kicker.library')} title={t('title.study')} />
      <PageScroll contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.lead}>{t('home.lead')}</Text>
        {sections.map((section) => (
          <Fragment key={section.title}>
            <SectionLabel>{section.title}</SectionLabel>
            {section.items.map((item) => (
              <NavRow
                key={item.screen + item.title}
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

const makeStyles = (colors) => ({
  lead: {
    marginHorizontal: space.md,
    marginBottom: space.sm,
    color: colors.muted,
    lineHeight: 22,
  },
});
