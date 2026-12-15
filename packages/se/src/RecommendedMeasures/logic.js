export const RECOMMENDED_MEASURES_TITLE = '建议措施';

export const RECOMMENDED_MEASURES_SIZE = {
  width: 1568,
  height: 256,
};

export const DEFAULT_RECOMMENDED_MEASURES = [
  {
    text:
      '立即组织听漏检测队伍，立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍',
    block: true,
  },
  {
    text: '对该区域DN100以上阀门进行排查',
  },
  {
    text: '安排重点大用户用水量核查',
  },
  {
    text: '制定管网更新改造计划',
  },
];

function normalizeMeasureItem(item, index) {
  if (item == null || item === '') {
    return null;
  }

  if (typeof item === 'string') {
    return {
      text: item,
      block: index === 0,
    };
  }

  return {
    text: item.text ?? item.label ?? '',
    block: item.block ?? index === 0,
  };
}

export function normalizeRecommendedMeasures(measures = DEFAULT_RECOMMENDED_MEASURES) {
  if (!Array.isArray(measures)) {
    return DEFAULT_RECOMMENDED_MEASURES.map((item, index) =>
      normalizeMeasureItem(item, index),
    ).filter(Boolean);
  }

  return measures
    .map((item, index) => normalizeMeasureItem(item, index))
    .filter((item) => item && item.text);
}

export function resolveRecommendedMeasuresViewModel(props = {}) {
  const source = props.data || props;

  return {
    title: source.title ?? RECOMMENDED_MEASURES_TITLE,
    width: source.width ?? RECOMMENDED_MEASURES_SIZE.width,
    height: source.height ?? RECOMMENDED_MEASURES_SIZE.height,
    measures: normalizeRecommendedMeasures(source.measures),
  };
}
