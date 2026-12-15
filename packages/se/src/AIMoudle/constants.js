export const LEVEL_THEMES = {
  I: {
    label: 'I级',
    borderColor: '#ff4d4d',
    glowColor: 'rgba(255, 77, 77, 0.2)',
    insetShadow: '#ff4d4d',
  },
  II: {
    label: 'II级',
    borderColor: '#ff7045',
    glowColor: 'rgba(255, 112, 69, 0.2)',
    insetShadow: '#ff7045',
  },
  III: {
    label: 'III级',
    borderColor: '#ffb54d',
    glowColor: 'rgba(255, 181, 77, 0.2)',
    insetShadow: '#ffb54d',
  },
  IV: {
    label: 'Ⅳ级',
    borderColor: '#23b7e0',
    glowColor: 'rgba(35, 183, 224, 0.2)',
    insetShadow: '#23b7e0',
  },
};

export const DEFAULT_LIST_ITEMS = [
  {
    id: '1',
    level: 'I',
    title: '世纪大街SJDJF0',
    statusLabel: '大概率爆管',
    occurTime: '2026-06-01 16:33:00',
    target: 'F0',
    active: true,
  },
  {
    id: '2',
    level: 'III',
    title: '世纪大街SJDJF0',
    statusLabel: '大概率爆管',
    occurTime: '2025-12-05 16:33:00',
    target: 'F0',
  },
  {
    id: '3',
    level: 'III',
    title: '世纪大街SJDJF0',
    statusLabel: '大概率爆管',
    occurTime: '2025-12-05 16:33:00',
    target: 'F0',
  },
];

export const DEFAULT_DETAIL_CHART_LEGEND = ['瞬时流量', '两倍标准差', '三倍标准差'];

export const DEFAULT_DETAIL_CHART_COLORS = ['#165dff', '#14c9c9', '#f7ba1e'];

export const DEFAULT_ANALYZE_VALVES = [
  {
    id: '1',
    index: 1,
    name: 'JSD657',
    diameter: '100mm',
    road: '无名道路',
    selected: true,
  },
  {
    id: '2',
    index: 2,
    name: 'JSD657',
    diameter: '100mm',
    road: '无名道路',
    selected: true,
  },
  {
    id: '3',
    index: 3,
    name: 'JSD657',
    diameter: '100mm',
    road: '无名道路',
    selected: false,
  },
];
