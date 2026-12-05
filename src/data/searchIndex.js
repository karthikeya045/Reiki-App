import { chakras, handbook, healingPositions, techniques, tokens, treatments } from './content';
import { symbolLevels } from './symbols';

export function buildSearchIndex() {
  const items = [];

  symbolLevels.forEach((level) => {
    level.symbols.forEach((symbol) => {
      items.push({
        id: `symbol-${symbol.id}`,
        title: symbol.name,
        detail: level.title,
        haystack: `${symbol.name} ${symbol.summary} ${level.title}`,
        screen: 'SymbolLevel',
        params: { levelId: level.id, symbolId: symbol.id },
      });
    });
  });

  handbook.forEach((item) => {
    items.push({
      id: `handbook-${item.id}`,
      title: item.title,
      detail: 'Study notes',
      haystack: `${item.title} ${item.description}`,
      screen: 'ContentList',
      params: { kind: 'handbook', focusId: item.id },
    });
  });

  techniques.forEach((item) => {
    items.push({
      id: `technique-${item.id}`,
      title: item.title,
      detail: 'Technique',
      haystack: `${item.title} ${item.description}`,
      screen: 'ContentList',
      params: { kind: 'techniques', focusId: item.id },
    });
  });

  treatments.forEach((item) => {
    items.push({
      id: `treatment-${item.id}`,
      title: item.title,
      detail: 'Treatment',
      haystack: `${item.title} ${item.description}`,
      screen: 'ContentList',
      params: { kind: 'treatments', focusId: item.id },
    });
  });

  healingPositions.forEach((item) => {
    items.push({
      id: `position-${item.id}`,
      title: item.area,
      detail: `Position · ${item.side}`,
      haystack: `${item.area} ${item.note} ${item.side}`,
      screen: 'HealingPositions',
      params: { focusId: item.id },
    });
  });

  chakras.forEach((item) => {
    items.push({
      id: `chakra-${item.id}`,
      title: item.name,
      detail: 'Chakra',
      haystack: `${item.name} ${item.place} ${item.note} ${item.symbol} ${item.frequency}`,
      screen: 'Chakras',
      params: { focusId: item.id },
    });
  });

  tokens.forEach((item) => {
    items.push({
      id: `token-${item.id}`,
      title: item.title,
      detail: 'Session focus',
      haystack: `${item.title} ${item.description}`,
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
