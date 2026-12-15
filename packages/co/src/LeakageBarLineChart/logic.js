export const DEFAULT_BAR_COLORS = ['#FFB737', '#009DFF'];
export const DEFAULT_LINE_COLOR = '#12FF7C';
export const DEFAULT_LEGEND = ['漏损量A', '漏损量B', '趋势线'];

export const DEFAULT_DATA = [
  { name: '0-2', bar1: 160, bar2: 120, line: 145 },
  { name: '2-4', bar1: 170, bar2: 120, line: 155 },
  { name: '4-6', bar1: 150, bar2: 120, line: 140 },
  { name: '6-8', bar1: 150, bar2: 120, line: 135 },
  { name: '8-10', bar1: 175, bar2: 120, line: 150 },
  { name: '10-12', bar1: 110, bar2: 150, line: 125 },
  { name: '12-14', bar1: 130, bar2: 130, line: 140 },
  { name: '14-16', bar1: 125, bar2: 125, line: 138 },
];

export function hexToRgba(color, alpha = 1) {
  const hexColor = String(color).replace(/^\s*#|\s*$/g, '');
  const normalized =
    hexColor.length === 3 ? hexColor.replace(/(.)/g, '$1$1') : hexColor;
  const r = parseInt(normalized.substr(0, 2), 16);
  const g = parseInt(normalized.substr(2, 2), 16);
  const b = parseInt(normalized.substr(4, 2), 16);

  if (alpha < 0 || alpha > 1) {
    return `rgb(${r}, ${g}, ${b})`;
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function normalizeData(data = []) {
  return data.map((item, index) => ({
    name: item.name ?? item.label ?? String(index),
    bar1: item.bar1 ?? item.values?.[0],
    bar2: item.bar2 ?? item.values?.[1],
    line: item.line ?? item.lineValue,
  }));
}

export function buildBarGradient(color, echarts) {
  return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: hexToRgba(color, 0.95) },
    { offset: 0.08, color },
    { offset: 0.55, color: hexToRgba(color, 0.45) },
    { offset: 1, color: hexToRgba(color, 0) },
  ]);
}
