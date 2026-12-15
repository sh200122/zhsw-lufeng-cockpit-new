export const THEME_CONFIG = {
  supply: {
    label: '供水管线长度',
    pedestalColor: '#249af8',
    usePedestalTint: false,
  },
  severe: {
    label: '重度老化管线',
    pedestalColor: '#ff6969',
    usePedestalTint: true,
  },
  moderate: {
    label: '中度老化管线长',
    pedestalColor: '#e7a24c',
    usePedestalTint: true,
  },
  lightAging: {
    label: '轻度老化管线长度',
    pedestalColor: '#5289ff',
    usePedestalTint: true,
  },
  subHealth: {
    label: '亚健康管线长度',
    pedestalColor: '#22deff',
    usePedestalTint: true,
  },
  healthy: {
    label: '健康管线长度',
    pedestalColor: '#2be980',
    usePedestalTint: true,
  },
};

const THEME_ALIAS = {
  blue: 'supply',
  red: 'severe',
  orange: 'moderate',
  gold: 'moderate',
  light: 'lightAging',
  cyan: 'subHealth',
  green: 'healthy',
  供水: 'supply',
  重度老化: 'severe',
  中度老化: 'moderate',
  轻度老化: 'lightAging',
  亚健康: 'subHealth',
  健康: 'healthy',
};

export function resolveTheme(theme = 'supply') {
  const alias = THEME_ALIAS[theme] || theme;
  return THEME_CONFIG[alias] ? alias : 'supply';
}

export function formatValue(value) {
  if (value === undefined || value === null || value === '') {
    return '';
  }

  return String(value);
}
