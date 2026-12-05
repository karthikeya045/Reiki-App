import { usePreferences } from '../context/PreferencesContext';
import { ui } from './ui';
import { teCopy } from './teCopy';

export function useI18n() {
  const { language } = usePreferences();
  const t = (key) => ui[language]?.[key] ?? ui.en[key] ?? key;

  function localize(kind, record) {
    if (!record || language !== 'te') return record;
    const patch = teCopy[kind]?.[record.id];
    return patch ? { ...record, ...patch } : record;
  }

  function localizeLevel(level) {
    if (!level || language !== 'te') return level;
    const levelPatch = teCopy.levels[level.id] || {};
    return {
      ...level,
      ...levelPatch,
      symbols: level.symbols.map((symbol) => {
        const patch = teCopy.symbols[symbol.id];
        return patch ? { ...symbol, ...patch } : symbol;
      }),
    };
  }

  return { language, t, localize, localizeLevel };
}

export function localizeRecord(kind, record, language) {
  if (!record || language !== 'te') return record;
  const patch = teCopy[kind]?.[record.id];
  return patch ? { ...record, ...patch } : record;
}

export function localizeLevelData(level, language) {
  if (!level || language !== 'te') return level;
  const levelPatch = teCopy.levels[level.id] || {};
  return {
    ...level,
    ...levelPatch,
    symbols: level.symbols.map((symbol) => {
      const patch = teCopy.symbols[symbol.id];
      return patch ? { ...symbol, ...patch } : symbol;
    }),
  };
}
