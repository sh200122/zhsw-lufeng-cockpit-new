export const DEFAULT_LEGEND = ['图例', '图例', '图例'];

export const DEFAULT_COLORS = ['#249af8', '#1fc678', '#ffb737'];

export const DEFAULT_X_AXIS = [0, 25, 50, 75, 100];

export const DEFAULT_DATA = [
  { label: '标签名', values: [52, 33, 18] },
  { label: '标签名', values: [38, 42, 25] },
  { label: '标签名', values: [35, 28, 22] },
  { label: '标签名', values: [48, 12, 10] },
  { label: '标签名', values: [36, 28, 18] },
  { label: '标签名', values: [36, 28, 18] },
  { label: '标签名', values: [36, 28, 18] },
  { label: '标签名', values: [24, 12, 8] },
];

const SERIES_KEYS = ['value0', 'value1', 'value2'];

export function normalizeData(data = DEFAULT_DATA, legend = DEFAULT_LEGEND) {
  return data.map((item, index) => {
    const values = Array.isArray(item.values)
      ? item.values
      : legend.map((_, seriesIndex) => {
          const key = SERIES_KEYS[seriesIndex];
          return Number(item[key] ?? item[`value${seriesIndex}`] ?? 0);
        });

    return {
      ...item,
      key: item.key ?? item.id ?? index,
      label: item.label ?? item.name ?? '',
      values: values.map((value) => {
        const numeric = Number(value);
        return Number.isFinite(numeric) ? numeric : 0;
      }),
    };
  });
}

export function buildSeriesData(data, seriesIndex) {
  return data.map((item) => item.values[seriesIndex] ?? 0);
}

export function formatSegmentLabel(value, unit) {
  if (value === null || value === undefined || value === '' || Number(value) <= 0) {
    return '';
  }

  return unit ? `${value}${unit}` : String(value);
}

export function buildLegendItems(legend = DEFAULT_LEGEND, colors = DEFAULT_COLORS) {
  return legend.map((name, index) => ({
    name,
    color: colors[index] || DEFAULT_COLORS[index] || DEFAULT_COLORS[0],
  }));
}
