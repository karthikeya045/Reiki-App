import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { palettes } from './index';
import { usePreferences } from '../context/PreferencesContext';

export function useColors() {
  const { theme } = usePreferences();
  return palettes[theme] || palettes.light;
}

export function useStyles(factory) {
  const colors = useColors();
  return useMemo(() => StyleSheet.create(factory(colors)), [colors, factory]);
}
