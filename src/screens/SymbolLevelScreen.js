import React from 'react';
import { Screen, ScreenHeader } from '../components/Screen';
import { SymbolGallery } from '../components/SymbolGallery';
import { findSymbolLevel } from '../data/symbols';

export function SymbolLevelScreen({ navigation, route }) {
  const level = findSymbolLevel(route.params?.levelId);

  return (
    <Screen>
      <ScreenHeader title={level.title} onBack={() => navigation.goBack()} />
      <SymbolGallery level={level} initialSymbolId={route.params?.symbolId} />
    </Screen>
  );
}
