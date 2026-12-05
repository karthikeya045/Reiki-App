import React, { useMemo } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { cardShadow, font } from '../theme';
import { useColors } from '../theme/useColors';
import { useI18n } from '../i18n';
import { useAuth } from '../context/AuthContext';
import { LoginScreen } from '../screens/LoginScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { FriendsScreen } from '../screens/FriendsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { SymbolLevelScreen } from '../screens/SymbolLevelScreen';
import { TimerScreen } from '../screens/TimerScreen';
import { ContentListScreen } from '../screens/ContentListScreen';
import { PrayerScreen } from '../screens/PrayerScreen';
import { HealingPositionsScreen } from '../screens/HealingPositionsScreen';
import { ChakraScreen } from '../screens/ChakraScreen';
import { TokensScreen } from '../screens/TokensScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const detailScreens = [
  { name: 'SymbolLevel', component: SymbolLevelScreen },
  { name: 'ContentList', component: ContentListScreen },
  { name: 'Prayer', component: PrayerScreen },
  { name: 'HealingPositions', component: HealingPositionsScreen },
  { name: 'Chakras', component: ChakraScreen },
  { name: 'Tokens', component: TokensScreen },
];

function MainTabs() {
  const colors = useColors();
  const { t } = useI18n();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarLabel: t(`tab.${route.name}`),
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          letterSpacing: 0.2,
          fontFamily: font.text,
        },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 0,
          height: 68,
          paddingTop: 6,
          paddingBottom: 8,
          ...cardShadow(colors),
        },
        tabBarIcon: ({ color, focused }) => {
          const icons = {
            Home: focused ? 'home' : 'home-outline',
            Friends: focused ? 'people' : 'people-outline',
            Timer: focused ? 'timer' : 'timer-outline',
            Settings: focused ? 'settings' : 'settings-outline',
          };
          return <Ionicons name={icons[route.name]} color={color} size={focused ? 24 : 22} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Timer" component={TimerScreen} />
      <Tab.Screen name="Friends" component={FriendsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { user } = useAuth();
  const colors = useColors();
  const navigationTheme = useMemo(() => ({
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.background,
      card: colors.surface,
      primary: colors.primary,
      text: colors.text,
      border: colors.line,
    },
  }), [colors]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { flex: 1, overflow: 'hidden' },
        }}
      >
        {user ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            {detailScreens.map((screen) => (
              <Stack.Screen key={screen.name} name={screen.name} component={screen.component} />
            ))}
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
