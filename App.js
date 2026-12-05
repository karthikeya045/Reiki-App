import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { PreferencesProvider, usePreferences } from './src/context/PreferencesContext';
import { AppNavigator } from './src/navigation/AppNavigator';

function ThemedStatusBar() {
  const { theme } = usePreferences();
  return <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <PreferencesProvider>
          <ThemedStatusBar />
          <AppNavigator />
        </PreferencesProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
