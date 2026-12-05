import { chakras, handbook, healingPositions, techniques, tokens, treatments } from './content';
import { symbolLevels } from './symbols';
import { localizeLevelData, localizeRecord } from '../i18n';
import { ui } from '../i18n/ui';

function label(language, key) {
  return ui[language]?.[key] ?? ui.en[key];
}

export function buildSearchIndex(language = 'en') {
  const items = [];

  symbolLevels.forEach((level) => {
    const localized = localizeLevelData(level, language);
    localized.symbols.forEach((symbol) => {
      items.push({
        id: `symbol-${symbol.id}`,
        title: symbol.name,
        detail: localized.title,
        haystack: `${symbol.name} ${symbol.summary} ${localized.title}`,
        screen: 'SymbolLevel',
        params: { levelId: level.id, symbolId: symbol.id },
      });
    });
  });

  handbook.forEach((item) => {
    const copy = localizeRecord('handbook', item, language);
    items.push({
      id: `handbook-${item.id}`,
      title: copy.title,
      detail: label(language, 'detail.notes'),
      haystack: `${copy.title} ${copy.description}`,
      screen: 'ContentList',
      params: { kind: 'handbook', focusId: item.id },
    });
  });

  techniques.forEach((item) => {
    const copy = localizeRecord('techniques', item, language);
    items.push({
      id: `technique-${item.id}`,
      title: copy.title,
      detail: label(language, 'detail.technique'),
      haystack: `${copy.title} ${copy.description}`,
      screen: 'ContentList',
      params: { kind: 'techniques', focusId: item.id },
    });
  });

  treatments.forEach((item) => {
    const copy = localizeRecord('treatments', item, language);
    items.push({
      id: `treatment-${item.id}`,
      title: copy.title,
      detail: label(language, 'detail.treatment'),
      haystack: `${copy.title} ${copy.description}`,
      screen: 'ContentList',
      params: { kind: 'treatments', focusId: item.id },
    });
  });

  healingPositions.forEach((item) => {
    const copy = localizeRecord('positions', item, language);
    const side = label(language, item.side === 'Back' ? 'backSide' : 'front');
    items.push({
      id: `position-${item.id}`,
      title: copy.area,
      detail: `${label(language, 'detail.position')} · ${side}`,
      haystack: `${copy.area} ${copy.note} ${side}`,
      screen: 'HealingPositions',
      params: { focusId: item.id },
    });
  });

  chakras.forEach((item) => {
    const copy = localizeRecord('chakras', item, language);
    items.push({
      id: `chakra-${item.id}`,
      title: copy.name,
      detail: label(language, 'detail.chakra'),
      haystack: `${copy.name} ${copy.place} ${copy.note} ${item.symbol} ${item.frequency}`,
      screen: 'Chakras',
      params: { focusId: item.id },
    });
  });

  tokens.forEach((item) => {
    const copy = localizeRecord('tokens', item, language);
    items.push({
      id: `token-${item.id}`,
      title: copy.title,
      detail: label(language, 'detail.focus'),
      haystack: `${copy.title} ${copy.description}`,
      screen: 'Tokens',
      params: { focusId: item.id },
    });
  });

  return items;
}

export function filterSearchIndex(items, query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return items.filter((item) => item.haystack.toLowerCase().includes(needle));
}
