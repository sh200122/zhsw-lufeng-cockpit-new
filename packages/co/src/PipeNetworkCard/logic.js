import dotLevel1 from './assets/dotLevel1.svg';
import dotLevel2 from './assets/dotLevel2.svg';
import dotLevel3 from './assets/dotLevel3.svg';

export const THEME_CONFIG = {
  incomplete: {
    statusLabel: '未完成',
    color: '#ff4d4f',
    borderColor: '#ff4d4f',
    bgGradient:
      'linear-gradient(90deg, rgba(255, 77, 79, 0) 0%, rgba(255, 77, 79, 0.3) 100%)',
    borderGradient:
      'linear-gradient(90deg, rgba(255, 77, 79, 0) 0%, #ff4d4f 100%)',
  },
  completed: {
    statusLabel: '已完成',
    color: '#1fc678',
    borderColor: '#1fc678',
    bgGradient:
      'linear-gradient(90deg, rgba(31, 198, 120, 0) 0%, rgba(31, 198, 120, 0.3) 100%)',
    borderGradient:
      'linear-gradient(90deg, rgba(31, 198, 120, 0) 0%, #1fc678 100%)',
  },
};

export const LEVEL_THEME_CONFIG = {
  level1: {
    statusLabel: '一级',
    color: '#ff4d4f',
    borderColor: '#ff4d4f',
    bgGradient:
      'linear-gradient(90deg, rgba(255, 77, 79, 0) 0%, rgba(255, 77, 79, 0.3) 100%)',
    borderGradient:
      'linear-gradient(90deg, rgba(255, 77, 79, 0) 0%, #ff4d4f 100%)',
    dotSrc: dotLevel1,
  },
  level2: {
    statusLabel: '二级',
    color: '#ff9822',
    borderColor: '#ff8025',
    bgGradient:
      'linear-gradient(90deg, rgba(255, 128, 37, 0) 0%, rgba(255, 128, 37, 0.3) 100%)',
    borderGradient:
      'linear-gradient(90deg, rgba(255, 128, 37, 0) 0%, #ff8025 100%)',
    dotSrc: dotLevel2,
  },
  level3: {
    statusLabel: '三级',
    color: '#ffcc00',
    borderColor: '#ffb11f',
    bgGradient:
      'linear-gradient(90deg, rgba(255, 177, 31, 0) 0%, rgba(255, 177, 31, 0.3) 100%)',
    borderGradient:
      'linear-gradient(90deg, rgba(255, 177, 31, 0) 0%, #ffb11f 100%)',
    dotSrc: dotLevel3,
  },
};

const THEME_ALIAS = {
  red: 'incomplete',
  green: 'completed',
  unfinished: 'incomplete',
  done: 'completed',
};

const LEVEL_ALIAS = {
  1: 'level1',
  2: 'level2',
  3: 'level3',
  level1: 'level1',
  level2: 'level2',
  level3: 'level3',
  一级: 'level1',
  二级: 'level2',
  三级: 'level3',
};

export const DEFAULT_ITEMS = [
  { label: '工单类别', value: '12345' },
  { label: '问题描述', value: '-' },
];

export const DEFAULT_LEVEL_ITEMS = [
  { label: '报警编号', value: '7879466161', valueType: 'code' },
  { label: '时间', value: '2026-01-02 15:30', valueType: 'time' },
  { label: '报警位置', value: '德清县富国路2号' },
];

export function resolveTheme(theme = 'incomplete') {
  const alias = THEME_ALIAS[theme] || theme;
  return THEME_CONFIG[alias] ? alias : 'incomplete';
}

export function resolveLevel(level) {
  if (level == null || level === '') {
    return null;
  }

  const alias = LEVEL_ALIAS[level] || level;
  return LEVEL_THEME_CONFIG[alias] ? alias : null;
}

export function isLevelVariant(props) {
  return resolveLevel(props.level) != null || props.variant === 'level';
}

export function resolveBadgeTheme(props) {
  const levelTheme =
    resolveLevel(props.level) || (props.variant === 'level' ? 'level1' : null);
  if (levelTheme) {
    return {
      key: levelTheme,
      config: LEVEL_THEME_CONFIG[levelTheme],
      withDot: true,
    };
  }

  const statusTheme = resolveTheme(props.theme);
  return {
    key: statusTheme,
    config: THEME_CONFIG[statusTheme],
    withDot: false,
  };
}

export function normalizeItems({ items, category, description }) {
  if (Array.isArray(items) && items.length) {
    return items;
  }

  if (category != null || description != null) {
    return [
      { label: '工单类别', value: category ?? '-' },
      { label: '问题描述', value: description ?? '-' },
    ];
  }

  return DEFAULT_ITEMS;
}

export function normalizeLevelItems({
  items,
  alarmCode,
  code,
  alarmTime,
  time,
  datetime,
  location,
  alarmLocation,
}) {
  if (Array.isArray(items) && items.length) {
    return items;
  }

  const resolvedCode = alarmCode ?? code ?? '7879466161';
  const resolvedTime = alarmTime ?? time ?? datetime ?? '2026-01-02 15:30';
  const resolvedLocation = location ?? alarmLocation ?? '德清县富国路2号';

  return [
    { label: '报警编号', value: resolvedCode, valueType: 'code' },
    { label: '时间', value: resolvedTime, valueType: 'time' },
    { label: '报警位置', value: resolvedLocation },
  ];
}

export function resolvePipelineTitle({
  pipelineTitle,
  title,
  pipelinePrefix = '管线(',
  pipelineName,
  name,
}) {
  if (pipelineTitle != null && pipelineTitle !== '') {
    return { prefix: null, name: pipelineTitle };
  }

  const resolvedTitle = title;
  if (resolvedTitle != null && resolvedTitle !== '' && !pipelineName && !name) {
    return { prefix: null, name: resolvedTitle };
  }

  return {
    prefix: pipelinePrefix,
    name: pipelineName ?? name ?? '7946161649646161)',
  };
}

export function resolveCardBgSrc(props, badgeTheme) {
  if (props.cardBgSrc) {
    return props.cardBgSrc;
  }

  return badgeTheme.config.cardBgSrc || null;
}
