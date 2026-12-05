import React, { createContext, useContext, useMemo, useState } from 'react';

const PreferencesContext = createContext(null);

const MIN_SIZE = 14;
const MAX_SIZE = 24;

export function PreferencesProvider({ children }) {
  const [fontSize, setFontSize] = useState(16);

  const value = useMemo(() => ({
    fontSize,
    increaseFont() {
      setFontSize((size) => Math.min(MAX_SIZE, size + 1));
    },
    decreaseFont() {
      setFontSize((size) => Math.max(MIN_SIZE, size - 1));
    },
  }), [fontSize]);

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return context;
}
