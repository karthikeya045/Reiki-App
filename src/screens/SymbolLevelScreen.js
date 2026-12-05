import React from 'react';
import { Screen, ScreenHeader } from '../components/Screen';
import { SymbolGallery } from '../components/SymbolGallery';
import { findSymbolLevel } from '../data/symbols';
import { useI18n } from '../i18n';

export function SymbolLevelScreen({ navigation, route }) {
  const { localizeLevel } = useI18n();
  const level = localizeLevel(findSymbolLevel(route.params?.levelId));

  return (
    <Screen>
      <ScreenHeader title={level.title} onBack={() => navigation.goBack()} />
      <SymbolGallery level={level} initialSymbolId={route.params?.symbolId} />
    </Screen>
  );
}
