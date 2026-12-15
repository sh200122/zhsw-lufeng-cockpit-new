export const DOT_TYPE_MAP = {
  huanbi: 'red',
  tongbi: 'green',
  red: 'red',
  green: 'green',
};

export const DEFAULT_LABEL_MAP = {
  huanbi: '环比',
  tongbi: '同比',
};

export function toNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

export function formatCompareValue(value, precision = 1) {
  return Math.abs(toNumber(value)).toFixed(precision);
}

export function resolveDotType(item = {}) {
  const { dotType, type, value, trend } = item;

  if (dotType === 'red' || dotType === 'green') {
    return dotType;
  }

  const resolvedType = dotType || type;

  if (resolvedType === 'huanbi' || resolvedType === 'tongbi') {
    return resolveCompareDotType(value, trend);
  }

  return DOT_TYPE_MAP[resolvedType] || 'green';
}

function resolveCompareDotType(value, trend) {
  const numeric = Number(value);

  if (Number.isFinite(numeric) && numeric < 0) {
    return 'green';
  }

  if (Number.isFinite(numeric) && numeric > 0) {
    return trend === 'down' ? 'green' : 'red';
  }

  return trend === 'down' ? 'green' : 'red';
}

export function resolveItemLabel(item = {}) {
  if (item.label != null && item.label !== '') {
    return item.label;
  }

  return DEFAULT_LABEL_MAP[item.type] || '';
}

export function hasCompareValue(item = {}) {
  return item.value != null && item.value !== '';
}

export function shouldShowCompareTrend(value) {
  return toNumber(value) !== 0;
}

export function resolveDividerSrc(item = {}, options = {}) {
  const { lineRedSrc, lineGreenSrc } = options;

  if (item.dividerSrc) {
    return item.dividerSrc;
  }

  const dotType = resolveDotType(item);
  return dotType === 'red' ? lineRedSrc : lineGreenSrc;
}

export function normalizeItems(props = {}) {
  const { items, label, value, trend, unit, precision, dotType, type } = props;

  if (Array.isArray(items) && items.length) {
    return items;
  }

  if (label != null && label !== '') {
    return [
      {
        label,
        value,
        trend,
        unit,
        precision,
        dotType: dotType || type,
        type,
      },
    ];
  }

  return [];
}
