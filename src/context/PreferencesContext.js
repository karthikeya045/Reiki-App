import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'reiki.preferences.v1';
const MIN_SIZE = 15;
const MAX_SIZE = 22;

const defaults = {
  fontSize: 16,
  bellEnabled: true,
  defaultMinutes: 3,
  defaultPositions: 8,
  theme: 'light',
  language: 'en',
};

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(defaults);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const saved = JSON.parse(raw);
        setPreferences({ ...defaults, ...saved });
      })
      .catch(() => {})
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(preferences)).catch(() => {});
  }, [preferences, ready]);

  const value = useMemo(() => ({
    ...preferences,
    ready,
    setFontSize(fontSize) {
      setPreferences((current) => ({
        ...current,
        fontSize: clamp(fontSize, MIN_SIZE, MAX_SIZE),
      }));
    },
    setBellEnabled(bellEnabled) {
      setPreferences((current) => ({ ...current, bellEnabled }));
    },
    setDefaultMinutes(defaultMinutes) {
      setPreferences((current) => ({
        ...current,
        defaultMinutes: clamp(defaultMinutes, 1, 15),
      }));
    },
    setDefaultPositions(defaultPositions) {
      setPreferences((current) => ({
        ...current,
        defaultPositions: clamp(defaultPositions, 1, 24),
      }));
    },
    setTheme(theme) {
      setPreferences((current) => ({
        ...current,
        theme: theme === 'dark' ? 'dark' : 'light',
      }));
    },
    setLanguage(language) {
      setPreferences((current) => ({
        ...current,
        language: language === 'te' ? 'te' : 'en',
      }));
    },
  }), [preferences, ready]);

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return context;
}
