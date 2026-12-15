export const THEME_CONFIG = {
  blue: {
    label: '漏损率',
    iconKey: 'blue',
    valueGradient: 'linear-gradient(180deg, #ffffff 0%, #009dff 100%)',
  },
  green: {
    label: '产销差率',
    iconKey: 'green',
    valueGradient: 'linear-gradient(180deg, #ffffff 0%, #12ff7c 100%)',
  },
};

const THEME_ALIAS = {
  leakage: 'blue',
  漏损: 'blue',
  漏损率: 'blue',
  diff: 'green',
  产销差: 'green',
  产销差率: 'green',
};

export function resolveTheme(theme = 'blue') {
  const alias = THEME_ALIAS[theme] || theme;
  return THEME_CONFIG[alias] ? alias : 'blue';
}

export function formatValue(value) {
  if (value === undefined || value === null || value === '') {
    return '';
  }

  return String(value);
}
