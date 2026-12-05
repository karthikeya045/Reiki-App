import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { font, palettes } from './src/theme';
import { AuthProvider } from './src/context/AuthContext';
import { FriendsProvider } from './src/context/FriendsContext';
import { PreferencesProvider, usePreferences } from './src/context/PreferencesContext';
import { AppNavigator } from './src/navigation/AppNavigator';

function ThemedStatusBar() {
  const { theme } = usePreferences();
  const colors = palettes[theme] || palettes.light;

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    document.body.style.margin = '0';
    document.body.style.background = colors.background;
    document.body.style.color = colors.text;
    document.body.style.fontFamily = font.text || 'sans-serif';
  }, [colors]);

  return <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <PreferencesProvider>
          <FriendsProvider>
            <ThemedStatusBar />
            <AppNavigator />
          </FriendsProvider>
        </PreferencesProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
