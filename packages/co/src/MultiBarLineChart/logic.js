export const DEFAULT_BAR_COLORS = ['#7996ff', '#1cc6ff'];
export const DEFAULT_LINE_COLORS = ['#ffb737', '#1fc678'];
export const DEFAULT_LEGEND = [
  'last year water',
  'monthly water',
  'recovery rate',
  'reading rate',
];

export const DEFAULT_DATA = [];

export function hexToRgba(color, alpha = 1) {
  const sourceColor = String(color).trim();
  const rgbMatch = sourceColor.match(
    /^rgba?\(\s*(25[0-5]|2[0-4]\d|1?\d?\d)\s*,\s*(25[0-5]|2[0-4]\d|1?\d?\d)\s*,\s*(25[0-5]|2[0-4]\d|1?\d?\d)(?:\s*,\s*(0|1|0?\.\d+))?\s*\)$/i,
  );

  if (rgbMatch) {
    const [, r, g, b] = rgbMatch;
    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
      return `rgb(${Number(r)}, ${Number(g)}, ${Number(b)})`;
    }

    return `rgba(${Number(r)}, ${Number(g)}, ${Number(b)}, ${alpha})`;
  }

  const hslMatch = sourceColor.match(
    /^hsla?\(\s*(360|3[0-5]\d|[12]?\d?\d)(?:deg)?\s*,\s*(100|\d?\d)%\s*,\s*(100|\d?\d)%(?:\s*,\s*(0|1|0?\.\d+))?\s*\)$/i,
  );

  if (hslMatch) {
    const [, hue, saturation, lightness] = hslMatch;
    const h = Number(hue) / 360;
    const s = Number(saturation) / 100;
    const l = Number(lightness) / 100;
    const hueToRgb = (p, q, rawT) => {
      let t = rawT;
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const r = Math.round(hueToRgb(p, q, h + 1 / 3) * 255);
    const g = Math.round(hueToRgb(p, q, h) * 255);
    const b = Math.round(hueToRgb(p, q, h - 1 / 3) * 255);

    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
      return `rgb(${r}, ${g}, ${b})`;
    }

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  const hexColor = sourceColor.replace(/^#/, '');
  let normalized = hexColor;
  let sourceAlpha = 1;

  if (hexColor.length === 3) {
    normalized = hexColor.replace(/(.)/g, '$1$1');
  } else if (hexColor.length === 8) {
    normalized = hexColor.slice(0, 6);
    sourceAlpha = parseInt(hexColor.slice(6, 8), 16) / 255;
  }

  if (!/^[0-9a-f]{6}$/i.test(normalized)) {
    return null;
  }

  const r = parseInt(normalized.substr(0, 2), 16);
  const g = parseInt(normalized.substr(2, 2), 16);
  const b = parseInt(normalized.substr(4, 2), 16);

  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return null;
  }

  if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
    if (sourceAlpha < 1) {
      return `rgba(${r}, ${g}, ${b}, ${sourceAlpha})`;
    }

    return `rgb(${r}, ${g}, ${b})`;
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha * sourceAlpha})`;
}

export function resolveYAxisIndex(config = {}) {
  const item = config || {};
  const rawYAxisIndex = item.yAxisIndex;
  let yAxisIndex = null;
  if (Number.isInteger(rawYAxisIndex)) {
    yAxisIndex = rawYAxisIndex;
  } else if (
    typeof rawYAxisIndex === 'string' &&
    /^[01]$/.test(rawYAxisIndex.trim())
  ) {
    yAxisIndex = Number(rawYAxisIndex.trim());
  }
  const normalizedUseRightYAxis =
    typeof item.useRightYAxis === 'string'
      ? item.useRightYAxis.trim().toLowerCase()
      : item.useRightYAxis;
  const useRightYAxis =
    normalizedUseRightYAxis === true ||
    normalizedUseRightYAxis === 1 ||
    normalizedUseRightYAxis === 'true' ||
    normalizedUseRightYAxis === '1';

  return yAxisIndex === 1 || useRightYAxis ? 1 : 0;
}

export function pickColor(colors = [], fallbackColors = [], index = 0) {
  const sourceColors = Array.isArray(colors) ? colors : [];
  const fallback = Array.isArray(fallbackColors) ? fallbackColors : [];
  const palette = sourceColors.length ? sourceColors : fallback;
  if (palette.length === 0) {
    return '#7996ff';
  }

  return palette[index % palette.length];
}

function getInferredSeriesFields(rows, arrayField, fieldPattern, defaultPrefix) {
  const fields = new Map();

  rows.forEach((item) => {
    const valuesArray = Array.isArray(item?.[arrayField]) ? item[arrayField] : [];
    valuesArray.forEach((_, arrayIndex) => {
      const index = arrayIndex + 1;
      if (!fields.has(index)) {
        fields.set(index, {
          key: `${defaultPrefix}${index}`,
          hasExplicitKey: false,
          suffix: index,
        });
      }
    });

    Object.keys(item || {}).forEach((key) => {
      const match = key.match(fieldPattern);
      if (!match) {
        return;
      }

      const suffix = Number(match[1]);
      if (!Number.isInteger(suffix) || suffix <= 0) {
        return;
      }

      const currentField = fields.get(suffix);
      if (!currentField || !currentField.hasExplicitKey) {
        fields.set(suffix, {
          key,
          hasExplicitKey: true,
          suffix,
        });
      }
    });
  });

  return Array.from(fields.values()).sort((a, b) => a.suffix - b.suffix);
}

function isKeyedLineDataItem(item) {
  const dataIndex = Number(item?.dataIndex);
  const index = Number(item?.index);

  return (
    item &&
    typeof item === 'object' &&
    !Array.isArray(item) &&
    (
      Number.isInteger(dataIndex) ||
      Number.isInteger(index) ||
      item.name !== undefined
    )
  );
}

function resolveDataIndex(item) {
  const dataIndex = Number(item?.dataIndex);
  if (Number.isInteger(dataIndex)) {
    return dataIndex;
  }

  const index = Number(item?.index);
  if (Number.isInteger(index)) {
    return index;
  }

  return null;
}

export function resolveBarSeriesConfig({
  bars,
  legend = DEFAULT_LEGEND,
  colors = DEFAULT_BAR_COLORS,
  data = [],
} = {}) {
  const rows = Array.isArray(data) ? data : [];

  if (Array.isArray(bars)) {
    if (bars.length === 0) {
      return [];
    }

    return bars.map((item, index) => ({
      name: item?.name ?? legend[index] ?? `bar${index + 1}`,
      key: item?.key ?? `bar${index + 1}`,
      hasExplicitKey: item?.key !== undefined && item?.key !== null,
      color: item?.color ?? pickColor(colors, DEFAULT_BAR_COLORS, index),
      yAxisIndex: resolveYAxisIndex(item),
      unit: item?.unit,
      barWidth: item?.barWidth,
      opacity: item?.opacity ?? 0.8,
    }));
  }

  const inferredFields = getInferredSeriesFields(
    rows,
    'values',
    /^(?:bar|value)(\d+)$/,
    'bar',
  );
  if (inferredFields.length === 0) {
    return [];
  }

  return inferredFields.map((field, index) => ({
    name: legend[index] ?? `bar${index + 1}`,
    key: field.key,
    hasExplicitKey: field.hasExplicitKey,
    valueIndex: field.suffix - 1,
    color: pickColor(colors, DEFAULT_BAR_COLORS, index),
    yAxisIndex: 0,
    unit: undefined,
    opacity: 0.8,
  }));
}

export function resolveLineSeriesConfig({
  lines,
  bars,
  legend = DEFAULT_LEGEND,
  colors = DEFAULT_LINE_COLORS,
  data = [],
  barCount,
} = {}) {
  const rows = Array.isArray(data) ? data : [];
  let resolvedBarCount;
  if (Number.isInteger(barCount)) {
    resolvedBarCount = barCount;
  } else if (Array.isArray(bars)) {
    resolvedBarCount = bars.length;
  } else {
    resolvedBarCount = rows.reduce(
      (max, item) => Math.max(max, item?.values?.length ?? 0),
      0,
    );
  }

  if (Array.isArray(lines)) {
    if (lines.length === 0) {
      return [];
    }

    return lines.map((item, index) => {
      const hasExplicitYAxis =
        item?.yAxisIndex !== undefined || item?.useRightYAxis !== undefined;

      return {
        name: item?.name ?? legend[resolvedBarCount + index] ?? `line${index + 1}`,
        key: item?.key ?? `line${index + 1}`,
        hasExplicitKey: item?.key !== undefined && item?.key !== null,
        color: item?.color ?? pickColor(colors, DEFAULT_LINE_COLORS, index),
        yAxisIndex: hasExplicitYAxis ? resolveYAxisIndex(item) : 1,
        unit: item?.unit,
        data: item?.data,
        smooth: item?.smooth ?? true,
        lineWidth: item?.lineWidth ?? 2,
        symbol: item?.symbol ?? 'none',
      };
    });
  }

  const inferredFields = getInferredSeriesFields(
    rows,
    'lineValues',
    /^(?:line|rate)(\d+)$/,
    'line',
  );
  if (inferredFields.length === 0) {
    return [];
  }

  return inferredFields.map((field, index) => ({
    name: legend[resolvedBarCount + index] ?? `line${index + 1}`,
    key: field.key,
    hasExplicitKey: field.hasExplicitKey,
    valueIndex: field.suffix - 1,
    color: pickColor(colors, DEFAULT_LINE_COLORS, index),
    yAxisIndex: 1,
    unit: undefined,
    data: undefined,
    smooth: true,
    lineWidth: 2,
    symbol: 'none',
  }));
}

export function normalizeData(data = [], barConfig = [], lineConfig = []) {
  const rows = Array.isArray(data) ? data : [];

  return rows.map((item, index) => {
    const barValues = barConfig.map((seriesItem, seriesIndex) => {
      const key = seriesItem.key ?? `bar${seriesIndex + 1}`;
      const valueIndex = seriesItem.valueIndex ?? seriesIndex;
      const fallbackSuffix = valueIndex + 1;
      const rawValue =
        item?.[key] ??
        item?.values?.[valueIndex] ??
        item?.[`bar${fallbackSuffix}`] ??
        item?.[`value${fallbackSuffix}`];
      return normalizeSeriesValue(rawValue);
    });
    const lineValues = lineConfig.map((seriesItem, seriesIndex) => {
      const key = seriesItem.key ?? `line${seriesIndex + 1}`;
      const valueIndex = seriesItem.valueIndex ?? seriesIndex;
      const fallbackSuffix = valueIndex + 1;
      const rawValue =
        item?.[key] ??
        item?.lineValues?.[valueIndex] ??
        item?.[`line${fallbackSuffix}`] ??
        item?.[`rate${fallbackSuffix}`];
      return normalizeSeriesValue(rawValue);
    });

    return {
      name: item?.name ?? item?.label ?? String(index + 1),
      barValues,
      lineValues,
    };
  });
}

export function resolveLineData(seriesItem = {}, normalizedData = [], seriesIndex = 0) {
  if (!Array.isArray(seriesItem.data)) {
    return normalizedData.map((item) => item.lineValues?.[seriesIndex]);
  }

  const hasKeyedData = seriesItem.data.some(
    (item) => isKeyedLineDataItem(item),
  );

  if (hasKeyedData) {
    const nameCounts = normalizedData.reduce((counts, item) => {
      const itemName = String(item.name);
      counts.set(itemName, (counts.get(itemName) || 0) + 1);
      return counts;
    }, new Map());
    const uniqueNameIndexMap = normalizedData.reduce((result, item, itemIndex) => {
      const itemName = String(item.name);
      if (nameCounts.get(itemName) === 1) {
        result.set(itemName, itemIndex);
      }
      return result;
    }, new Map());

    const result = normalizedData.map(() => null);
    const reservedIndexes = new Set();
    const keyedPlacements = [];
    const addKeyedPlacement = (targetIndex, value) => {
      if (reservedIndexes.has(targetIndex)) {
        return;
      }

      keyedPlacements.push({ index: targetIndex, value });
      reservedIndexes.add(targetIndex);
    };

    seriesItem.data.forEach((sourceItem, sourceIndex) => {
      const sourceItemHasKey = isKeyedLineDataItem(sourceItem);

      if (!sourceItemHasKey) {
        return;
      }

      const value = normalizeSeriesValue(sourceItem.value ?? sourceItem.data);
      const explicitIndex = resolveDataIndex(sourceItem);

      if (
        explicitIndex !== null &&
        explicitIndex >= 0 &&
        explicitIndex < normalizedData.length
      ) {
        addKeyedPlacement(explicitIndex, value);
        return;
      }

      const sourceName = String(sourceItem.name);
      if (normalizedData[sourceIndex]?.name === sourceName) {
        addKeyedPlacement(sourceIndex, value);
        return;
      }

      const matchedIndex = uniqueNameIndexMap.get(sourceName);
      if (matchedIndex !== undefined) {
        addKeyedPlacement(matchedIndex, value);
        return;
      }

      return;
    });

    const availableIndexes = [];
    for (let dataIndex = 0; dataIndex < normalizedData.length; dataIndex += 1) {
      if (!reservedIndexes.has(dataIndex)) {
        availableIndexes.push(dataIndex);
      }
    }

    let nextAvailableIndex = 0;
    seriesItem.data.forEach((sourceItem) => {
      if (isKeyedLineDataItem(sourceItem)) {
        return;
      }

      const targetIndex = availableIndexes[nextAvailableIndex];
      if (targetIndex === undefined) {
        return;
      }

      result[targetIndex] = normalizeSeriesValue(sourceItem);
      reservedIndexes.add(targetIndex);
      nextAvailableIndex += 1;
    });

    keyedPlacements.forEach((item) => {
      result[item.index] = item.value;
    });

    return result;
  }

  return normalizedData.map((item, dataIndex) =>
    dataIndex < seriesItem.data.length
      ? normalizeSeriesValue(seriesItem.data[dataIndex])
      : null,
  );
}

export function normalizeSeriesValue(value) {
  const rawValue =
    value && typeof value === 'object' && !Array.isArray(value)
      ? value.value ?? value.data ?? null
      : value;

  if (rawValue === null || rawValue === undefined) {
    return null;
  }

  if (typeof rawValue === 'string') {
    const trimmed = rawValue.trim();
    if (trimmed === '') {
      return null;
    }

    const normalized = Number(trimmed.replace(/%$/u, ''));
    return Number.isFinite(normalized) ? normalized : null;
  }

  if (typeof rawValue !== 'number') {
    return null;
  }

  return Number.isFinite(rawValue) ? rawValue : null;
}

export function buildBarGradient(color, echarts) {
  if (!echarts?.graphic?.LinearGradient) {
    return color;
  }

  const startColor = hexToRgba(color, 0.95);
  const midColor = hexToRgba(color, 0.45);
  const endColor = hexToRgba(color, 0);

  if (!startColor || !midColor || !endColor) {
    return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color },
      { offset: 0.08, color },
      { offset: 0.56, color },
      { offset: 1, color },
    ]);
  }

  return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: startColor },
    { offset: 0.08, color },
    { offset: 0.56, color: midColor },
    { offset: 1, color: endColor },
  ]);
}

export function hasRightYAxis({
  barConfig = [],
  lineConfig = [],
} = {}) {
  return (
    barConfig.some((item) => item.yAxisIndex === 1) ||
    lineConfig.some((item) => item.yAxisIndex === 1)
  );
}
