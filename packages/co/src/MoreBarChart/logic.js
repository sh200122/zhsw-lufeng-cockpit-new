export const DEFAULT_COLORS = ['#249af8', '#1fc678', '#ffb737'];
export const DEFAULT_LEGEND = ['系列一', '系列二', '系列三'];

export const DEFAULT_DATA = [
  { name: '1', values: [63, 43, 79] },
  { name: '2', values: [34, 86, 48] },
  { name: '3', values: [34, 86, 48] },
  { name: '4', values: [56, 41, 17] },
  { name: '5', values: [72, 27, 59] },
  { name: '6', values: [92, 56, 37] },
  { name: '7', values: [42, 12, 54] },
  { name: '8', values: [63, 40, 28] },
  { name: '9', values: [63, 40, 28] },
  { name: '10', values: [63, 40, 28] },
  { name: '11', values: [63, 40, 28] },
  { name: '12', values: [63, 40, 28] },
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

export function resolveSeriesConfig({ series, legend, colors, data }) {
  if (series?.length) {
    return series.map((item, index) => ({
      name: item.name ?? legend?.[index] ?? `系列${index + 1}`,
      key: item.key ?? `bar${index + 1}`,
      color: item.color ?? colors?.[index] ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length],
    }));
  }

  const dataSeriesCount = data?.[0]?.values?.length ?? 0;
  const count = Math.max(
    legend?.length ?? 0,
    colors?.length ?? 0,
    dataSeriesCount,
    DEFAULT_LEGEND.length,
  );

  return Array.from({ length: count }, (_, index) => ({
    name: legend?.[index] ?? `系列${index + 1}`,
    key: `bar${index + 1}`,
    color: colors?.[index] ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length],
  }));
}

export function normalizeData(data = [], seriesConfig = []) {
  return data.map((item, index) => {
    const values =
      item.values ??
      seriesConfig.map((seriesItem, seriesIndex) => {
        const key = seriesItem.key ?? `bar${seriesIndex + 1}`;
        return item[key] ?? item[`value${seriesIndex + 1}`];
      });

    return {
      name: item.name ?? item.label ?? String(index + 1),
      values,
    };
  });
}

export function buildBarGradient(color, echarts) {
  return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color },
    { offset: 1, color: hexToRgba(color, 0) },
  ]);
}
