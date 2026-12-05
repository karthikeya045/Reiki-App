import { Platform } from 'react-native';

const light = {
  background: '#f4efe6',
  surface: '#fffdf8',
  text: '#1c1712',
  muted: '#6e655c',
  line: '#e7dccf',
  primary: '#1a679f',
  primarySoft: '#e5f2fb',
  accent: '#9a6432',
  danger: '#9c3b32',
  onPrimary: '#fffdf8',
  shadow: 'rgba(48, 32, 16, 0.14)',
  timerGround: '#efe6f8',
  timerInk: '#8a5424',
  timerSoft: '#ddcff0',
  timerTrack: '#eadcc8',
  sections: {
    manual: { band: '#f6ead8', ink: '#8a5a28', soft: '#f3e0c4' },
    symbols: { band: '#e5f3ee', ink: '#24685c', soft: '#d3ebe3' },
    practice: { band: '#e7eef6', ink: '#2d5f86', soft: '#d5e3f2' },
    reference: { band: '#f0eaf6', ink: '#5b4a78', soft: '#e3d8f0' },
  },
};

const dark = {
  background: '#10141a',
  surface: '#1a222c',
  text: '#f6f2ea',
  muted: '#b7aea3',
  line: '#2c3a48',
  primary: '#8ec4ea',
  primarySoft: '#173044',
  accent: '#e4b888',
  danger: '#f0a09a',
  onPrimary: '#10202c',
  shadow: 'rgba(0, 0, 0, 0.5)',
  timerGround: '#1c1628',
  timerInk: '#e4b888',
  timerSoft: '#2c2340',
  timerTrack: '#3a3024',
  sections: {
    manual: { band: '#2c241b', ink: '#e4b888', soft: '#3a3126' },
    symbols: { band: '#152822', ink: '#8fd0be', soft: '#1d3830' },
    practice: { band: '#172430', ink: '#9ec4e4', soft: '#203244' },
    reference: { band: '#241c2e', ink: '#d2c0ea', soft: '#322842' },
  },
};

export const palettes = { light, dark };
export const colors = light;

export const space = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 12,
  md: 18,
  lg: 26,
};

export const type = {
  display: 34,
  title: 22,
  body: 16,
  label: 12,
};

export const font = Platform.select({
  web: {
    display: '"Palatino Linotype", Palatino, Georgia, serif',
    text: '"Segoe UI", "Helvetica Neue", sans-serif',
  },
  default: {},
});

export function cardShadow(colors) {
  return {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 3,
  };
}

export function panel(colors) {
  return {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    ...cardShadow(colors),
  };
}
