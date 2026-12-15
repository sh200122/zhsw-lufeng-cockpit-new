export const THEME_CONFIG = {
  blue: {
    bgGradient:
      'linear-gradient(0deg, rgba(59, 178, 251, 0.2) 0%, rgba(59, 178, 251, 0) 100%)',
    valueGradient: 'linear-gradient(180deg, #ffffff 0%, #099ffa 100%)',
  },
  green: {
    bgGradient:
      'linear-gradient(0deg, rgba(61, 235, 138, 0.2) 0%, rgba(61, 235, 138, 0) 100%)',
    valueGradient: 'linear-gradient(180deg, #ffffff 0%, #0de66e 100%)',
  },
  gold: {
    bgGradient:
      'linear-gradient(0deg, rgba(247, 193, 80, 0.2) 0%, rgba(247, 193, 80, 0) 100%)',
    valueGradient: 'linear-gradient(180deg, #ffffff 0%, #f6b428 100%)',
  },
};

export function normalizeItems({ items, label, value, unit, theme = 'blue' }) {
  if (Array.isArray(items) && items.length) {
    return items.map((item, index) => ({
      ...item,
      key: item.key ?? item.id ?? index,
      theme: item.theme || theme,
    }));
  }

  if (label != null || value != null) {
    return [
      {
        key: 'single',
        label,
        value,
        unit,
        theme,
      },
    ];
  }

  return [];
}

export function formatValue(value) {
  if (value === undefined || value === null || value === '') {
    return '';
  }

  return String(value);
}
