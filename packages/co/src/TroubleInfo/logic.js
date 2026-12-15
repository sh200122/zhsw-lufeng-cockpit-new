export const THEME_CONFIG = {
  primary: {
    label: '主要问题',
  },
  secondary: {
    label: '次要问题',
  },
};

const THEME_ALIAS = {
  main: 'primary',
  major: 'primary',
  主要: 'primary',
  主要问题: 'primary',
  minor: 'secondary',
  次要: 'secondary',
  次要问题: 'secondary',
};

export function resolveTheme(theme = 'primary') {
  const alias = THEME_ALIAS[theme] || theme;
  return THEME_CONFIG[alias] ? alias : 'primary';
}
