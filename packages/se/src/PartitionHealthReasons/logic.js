import dayjs from 'dayjs';

export const PARTITION_HEALTH_REASONS_TITLE = '分区管网健康原因';
export const PARTITION_HEALTH_REASONS_SUB_TITLE =
  '整合管材、管龄、覆土多参数量化管网老化风险，提前甄别隐患管段，实现漏损前置预防性管控。';

export const PARTITION_HEALTH_REASONS_SECTION_TITLES = {
  healthAnalysis: '管网健康分析',
  healthLength: '各健康管线长度及占比',
  ageAnalysis: '管龄分析',
};

export const PARTITION_HEALTH_REASONS_CARD_DEFAULTS = [
  { key: 'supply', label: '供水管线长度', value: '92.65', unit: 'km', theme: 'supply' },
  { key: 'severe', label: '重度老化管线', value: '92.65', unit: 'km', theme: 'severe' },
  { key: 'moderate', label: '中度老化管线长', value: '92.65', unit: 'km', theme: 'moderate' },
  { key: 'light', label: '轻度老化管线长度', value: '92.65', unit: 'km', theme: 'lightAging' },
  { key: 'sub-health', label: '亚健康管线长度', value: '92.65', unit: 'km', theme: 'subHealth' },
  { key: 'healthy', label: '健康管线长度', value: '92.65', unit: 'km', theme: 'healthy' },
];

export const PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS = {
  legend: ['图例1', '图例2', '图例3'],
  colors: ['#249AF8', '#1FC678', '#FFB737'],
  unit: 'km',
  axisUnit: '(单位)',
  maxValue: 100,
  xAxisData: [0, 25, 50, 75, 100],
  rows: [
    { key: 'row-1', label: '标签名', values: [89, 7, 4] },
    { key: 'row-2', label: '标签名', values: [15, 10, 5] },
    { key: 'row-3', label: '标签名', values: [15, 7, 8] },
    { key: 'row-4', label: '标签名', values: [20, 3, 3] },
    { key: 'row-5', label: '标签名', values: [20, 3, 3] },
    { key: 'row-6', label: '标签名', values: [20, 3, 3] },
    { key: 'row-7', label: '标签名', values: [20, 3, 3] },
    { key: 'row-8', label: '标签名', values: [15, 2.5, 2.5] },
  ],
};

export const PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS = {
  chartSize: 195,
  legendWidth: 284,
  total: 426.4,
  totalLabel: '',
  data: [
    { key: 'lt10', name: '管龄小于10年', value: 113, color: '#249AF8' },
    { key: '20to30', name: '管龄20年-30年', value: 113, color: '#1FE36F' },
    { key: '10to20', name: '管龄10年-20年', value: 113, color: '#F1A130' },
    { key: 'gt30', name: '管龄大于30年', value: 113, color: '#F5DD39' },
  ],
};

export const PARTITION_HEALTH_REASONS_ANALYSIS_DEFAULTS = {
  label: '分析',
  paragraphs: [
    {
      key: 'severe',
      segments: [
        { text: '重度老化管线', tone: 'base' },
        { text: '295.584km', tone: 'severe', strong: true },
        { text: ',占比', tone: 'base' },
        { text: '25.10%', tone: 'severe', strong: true },
        { text: '，铸铁管、混凝土管、镀锌管共', tone: 'base' },
        { text: '141.49km', tone: 'severe', strong: true },
        { text: ',占重度老化管线的', tone: 'base' },
        { text: '47.87%', tone: 'severe', strong: true },
        { text: '，需要立即进行改造和更换。', tone: 'base' },
      ],
    },
    {
      key: 'moderate',
      segments: [
        { text: '中度老化管线', tone: 'base' },
        { text: '466.231km', tone: 'moderate', strong: true },
        { text: ',占比', tone: 'base' },
        { text: '39.59%', tone: 'moderate', strong: true },
        { text: '，铸铁管、混凝土管、镀锌管共', tone: 'base' },
        { text: '340.34km', tone: 'moderate', strong: true },
        { text: ',占中度老化管线的', tone: 'base' },
        { text: '73.00%', tone: 'moderate', strong: true },
        { text: '，存在重大安全隐患，需要及时纳入更新改造计划。', tone: 'base' },
      ],
    },
    {
      key: 'light',
      segments: [
        { text: '轻度老化管线', tone: 'base' },
        { text: '90.279km', tone: 'lightAging', strong: true },
        { text: ',占比', tone: 'base' },
        { text: '7.67%', tone: 'lightAging', strong: true },
        { text: '，老化迹象明显，需要进行维护。', tone: 'base' },
      ],
    },
    {
      key: 'sub-health',
      segments: [
        { text: '亚健康管线', tone: 'base' },
        { text: '41.053km', tone: 'subHealth', strong: true },
        { text: ',占比', tone: 'base' },
        { text: '3.49%', tone: 'subHealth', strong: true },
        { text: '，管网存在一定问题，需要重点关注。', tone: 'base' },
      ],
    },
  ],
};

export const PARTITION_HEALTH_REASONS_PLACEHOLDER = '-';

const PARTITION_HEALTH_REASONS_MODEL_MONTH_QUERY = {
  status: 1,
};

const HEALTH_LEVEL_CARD_CONFIGS = [
  { key: 'supply', label: '供水管线长度', unit: 'km', theme: 'supply' },
  { key: 'severe', label: '重度老化管线', unit: 'km', theme: 'severe', healthLevelName: '重度老化' },
  { key: 'moderate', label: '中度老化管线长', unit: 'km', theme: 'moderate', healthLevelName: '中度老化' },
  { key: 'light', label: '轻度老化管线长度', unit: 'km', theme: 'lightAging', healthLevelName: '轻度老化' },
  { key: 'sub-health', label: '亚健康管线长度', unit: 'km', theme: 'subHealth', healthLevelName: '亚健康' },
  { key: 'healthy', label: '健康管线长度', unit: 'km', theme: 'healthy', healthLevelName: '健康' },
];

const HEALTH_LEVEL_COLORS = {
  重度老化: '#FF4D4D',
  中度老化: '#E5922A',
  轻度老化: '#6092FF',
  亚健康: '#00D9FF',
  健康: '#26D66B',
};

const HEALTH_LEVEL_ANALYSIS_THEME = {
  重度老化: 'severe',
  中度老化: 'moderate',
  轻度老化: 'lightAging',
  亚健康: 'subHealth',
  健康: 'healthy',
};

const HEALTH_LEVEL_ANALYSIS_SUFFIX = {
  重度老化: '，需要立即进行改造和更换。',
  中度老化: '，存在重大安全隐患，需要及时纳入更新改造计划。',
  轻度老化: '，老化迹象明显，需要进行维护。',
  亚健康: '，管网存在一定问题，需要重点关注。',
  健康: '，管网运行状态良好。',
};

const PIPE_AGE_ORDER = [
  {
    key: 'lt10',
    name: '管龄小于10年',
    color: '#249AF8',
    aliases: ['管龄小于10年', '10年以下', '10年内', '<10年'],
  },
  {
    key: '20to30',
    name: '管龄20年-30年',
    color: '#1FE36F',
    aliases: ['管龄20年-30年', '20年-30年', '20-30年', '20~30年'],
  },
  {
    key: '10to20',
    name: '管龄10年-20年',
    color: '#F1A130',
    aliases: ['管龄10年-20年', '10年-20年', '10-20年', '10~20年'],
  },
  {
    key: 'gt30',
    name: '管龄大于30年',
    color: '#F5DD39',
    aliases: ['管龄大于30年', '30年以上', '>30年'],
  },
];

function roundNumber(value, precision = 3) {
  const scale = 10 ** precision;
  return Math.round(value * scale) / scale;
}

function toDisplayText(value, fallback = '') {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  return String(value);
}

function toNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function formatNumberDisplay(value, precision = 3) {
  const numeric = toNumber(value, 0);
  return roundNumber(numeric, precision)
    .toFixed(precision)
    .replace(/\.?0+$/, '');
}

function toKilometerNumber(value, precision = 3) {
  return roundNumber(toNumber(value, 0) / 1000, precision);
}

function toKilometerDisplay(value, precision = 3) {
  return formatNumberDisplay(toKilometerNumber(value, precision), precision);
}

function normalizeHealthLevelName(value) {
  return toDisplayText(value).replace(/\s+/g, '');
}

function getHealthLevelLength(list = [], healthLevelName) {
  const match = list.find(
    (item) => normalizeHealthLevelName(item?.healthLevelName) === normalizeHealthLevelName(healthLevelName),
  );
  return toNumber(match?.lineLength, 0);
}

function getTotalHealthLength(list = []) {
  return list.reduce((sum, item) => sum + toNumber(item?.lineLength, 0), 0);
}

function getHealthBarDisplayList(list = []) {
  return [...list]
    .sort((current, next) => toNumber(next?.lineLength, 0) - toNumber(current?.lineLength, 0))
    .reverse();
}

function getHealthLevelLegends(list = []) {
  const legends = [];
  list.forEach((item) => {
    (Array.isArray(item?.healthLevelList) ? item.healthLevelList : []).forEach((healthItem) => {
      const name = toDisplayText(healthItem?.name);
      if (name && !legends.includes(name)) {
        legends.push(name);
      }
    });
  });
  return legends;
}

function buildAxisMeta(maxValue) {
  if (!(maxValue > 0)) {
    return {
      maxValue: PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.maxValue,
      xAxisData: [...PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.xAxisData],
    };
  }

  const roughStep = maxValue / 4;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const normalizedStep = roughStep / magnitude;
  let stepBase = 1;

  if (normalizedStep <= 1) {
    stepBase = 1;
  } else if (normalizedStep <= 2) {
    stepBase = 2;
  } else if (normalizedStep <= 5) {
    stepBase = 5;
  } else {
    stepBase = 10;
  }

  const step = stepBase * magnitude;
  const axisMax = roundNumber(step * 4, step < 1 ? 3 : 0);

  return {
    maxValue: axisMax,
    xAxisData: [0, 1, 2, 3, 4].map((index) =>
      roundNumber(step * index, step < 1 ? 3 : 0),
    ),
  };
}

function resolvePipeAgeMeta(name) {
  const normalizedName = normalizeHealthLevelName(name);

  return (
    PIPE_AGE_ORDER.find((item) =>
      item.aliases.some((alias) => normalizeHealthLevelName(alias) === normalizedName),
    ) || null
  );
}

function getPipeAgeValue(list = [], key) {
  const match = list.find((item) => resolvePipeAgeMeta(item?.lineAgeName || item?.name || item?.ageName)?.key === key);
  return toNumber(match?.lineLength, 0);
}

function buildPipeAgeMaterialSummary(list = [], healthLevelName, levelLength) {
  const topList = [...list]
    .sort((current, next) => toNumber(next?.lineLength, 0) - toNumber(current?.lineLength, 0))
    .slice(0, 3);
  const names = topList
    .map((item) => item?.lineTextureName)
    .filter(Boolean)
    .join('、');
  const total = topList.reduce((sum, item) => {
    const match = (Array.isArray(item?.healthLevelList) ? item.healthLevelList : []).find(
      (healthItem) => normalizeHealthLevelName(healthItem?.name) === normalizeHealthLevelName(healthLevelName),
    );
    return sum + toNumber(match?.lineLength, 0);
  }, 0);

  return {
    names,
    length: total,
    percent:
      levelLength > 0 ? `${((total / levelLength) * 100).toFixed(2)}%` : '0%',
  };
}

function buildAnalysisParagraph(healthLevelName, length, totalLength, materialSummary) {
  const theme = HEALTH_LEVEL_ANALYSIS_THEME[healthLevelName] || 'base';
  const percent = totalLength > 0 ? `${((length / totalLength) * 100).toFixed(2)}%` : '0%';
  const segments = [
    { text: `${healthLevelName}管线`, tone: 'base' },
    { text: `${toKilometerDisplay(length, 3)}km`, tone: theme, strong: true },
    { text: ',占比', tone: 'base' },
    { text: percent, tone: theme, strong: true },
  ];

  if (
    materialSummary &&
    materialSummary.names &&
    materialSummary.length > 0 &&
    (healthLevelName === '重度老化' || healthLevelName === '中度老化')
  ) {
    segments.push(
      { text: `，${materialSummary.names}共`, tone: 'base' },
      { text: `${toKilometerDisplay(materialSummary.length, 3)}km`, tone: theme, strong: true },
      { text: `,占${healthLevelName}管线的`, tone: 'base' },
      { text: materialSummary.percent, tone: theme, strong: true },
    );
  }

  segments.push({
    text: HEALTH_LEVEL_ANALYSIS_SUFFIX[healthLevelName] || '',
    tone: 'base',
  });

  return segments;
}

function isPartitionHealthReasonsMonthString(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}$/.test(value);
}

function isPresent(value) {
  return value != null && value !== '';
}

export function resolvePartitionHealthReasonsRuntimeState({
  partitionId,
  month,
} = {}) {
  const hasPartitionId = isPresent(partitionId);
  const hasMonth = isPresent(month);
  const hasRuntimeParams = hasPartitionId || hasMonth;

  return {
    hasPartitionId,
    hasMonth,
    hasRuntimeParams,
    shouldFetchRemote: hasPartitionId,
    useStaticFallback: !hasRuntimeParams,
  };
}

export function getLatestPartitionHealthReasonsModelMonth(modelMonthSource) {
  const monthList = Array.isArray(modelMonthSource)
    ? typeof modelMonthSource[0] === 'string'
      ? modelMonthSource
      : Array.isArray(modelMonthSource[0]?.month)
        ? modelMonthSource[0].month
        : []
    : Array.isArray(modelMonthSource?.month)
      ? modelMonthSource.month
      : [];

  const validMonths = monthList.filter(isPartitionHealthReasonsMonthString).sort();

  return validMonths[validMonths.length - 1];
}

export function resolvePartitionHealthReasonsMonth(month, modelMonthSource) {
  if (isPartitionHealthReasonsMonthString(month)) {
    return month;
  }

  return getLatestPartitionHealthReasonsModelMonth(modelMonthSource) || dayjs().format('YYYY-MM');
}

export function buildPartitionHealthReasonsModelMonthQuery() {
  return { ...PARTITION_HEALTH_REASONS_MODEL_MONTH_QUERY };
}

export function buildPartitionHealthReasonsHealthLevelRankingQuery({ month, modelId } = {}) {
  return {
    modelId: toDisplayText(modelId, undefined),
    month: resolvePartitionHealthReasonsMonth(month),
  };
}

export function buildPartitionHealthReasonsPartitionQuery({
  partitionId,
  month,
  modelId,
} = {}) {
  return {
    startPointPartitionId: toDisplayText(partitionId, undefined),
    modelId: toDisplayText(modelId, undefined),
    month: resolvePartitionHealthReasonsMonth(month),
  };
}

export function buildPartitionHealthReasonsModelFromKanbanData({
  healthLevelList = [],
  materialHealthList = [],
  lineAgeList = [],
} = {}) {
  const totalLength = getTotalHealthLength(healthLevelList);
  const hasHealthLevelSource = Array.isArray(healthLevelList) && healthLevelList.length > 0;
  const cards = HEALTH_LEVEL_CARD_CONFIGS.map((item) => {
    const value = item.healthLevelName
      ? getHealthLevelLength(healthLevelList, item.healthLevelName)
      : totalLength;

    return {
      key: item.key,
      label: item.label,
      value: hasHealthLevelSource
        ? formatNumberDisplay(toKilometerNumber(value, 2), 2)
        : PARTITION_HEALTH_REASONS_PLACEHOLDER,
      unit: item.unit,
      theme: item.theme,
    };
  });

  const barDisplayList = getHealthBarDisplayList(materialHealthList);
  const barLegends = getHealthLevelLegends(barDisplayList);
  const barRows = barDisplayList.map((item, index) => ({
    key: item?.id || item?.lineTextureId || `row-${index + 1}`,
    label: toDisplayText(item?.lineTextureName, PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.rows[index]?.label || '标签名'),
    values: barLegends.map((legendName) => {
      const match = (Array.isArray(item?.healthLevelList) ? item.healthLevelList : []).find(
        (healthItem) => normalizeHealthLevelName(healthItem?.name) === normalizeHealthLevelName(legendName),
      );

      return toKilometerNumber(match?.lineLength, 3);
    }),
  }));
  const barMaxValue = barRows.reduce(
    (max, item) => Math.max(max, item.values.reduce((sum, value) => sum + toNumber(value, 0), 0)),
    0,
  );
  const axisMeta = barRows.length
    ? buildAxisMeta(barMaxValue)
    : {
      maxValue: 0,
      xAxisData: [0],
    };

  const pieData = PIPE_AGE_ORDER.map((item) => ({
    key: item.key,
    name: item.name,
    value: toKilometerNumber(getPipeAgeValue(lineAgeList, item.key), 2),
    color: item.color,
  }));
  const pieTotal = pieData.reduce((sum, item) => sum + toNumber(item.value, 0), 0);

  const severeMaterialSummary = buildPipeAgeMaterialSummary(
    materialHealthList,
    '重度老化',
    getHealthLevelLength(healthLevelList, '重度老化'),
  );
  const moderateMaterialSummary = buildPipeAgeMaterialSummary(
    materialHealthList,
    '中度老化',
    getHealthLevelLength(healthLevelList, '中度老化'),
  );

  return {
    cards,
    barChart: {
      legend: barLegends,
      colors: barLegends.map(
        (item, index) =>
          HEALTH_LEVEL_COLORS[item] ||
          PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.colors[
            index % PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.colors.length
          ],
      ),
      unit: 'km',
      axisUnit: '(km)',
      maxValue: axisMeta.maxValue,
      xAxisData: axisMeta.xAxisData,
      rows: barRows,
    },
    pieChart: {
      chartSize: PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.chartSize,
      legendWidth: PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.legendWidth,
      total: roundNumber(pieTotal, 2),
      totalLabel: '',
      data: pieData,
    },
    analysis: {
      label: '分析',
      paragraphs: [
        {
          key: 'severe',
          segments: buildAnalysisParagraph(
            '重度老化',
            getHealthLevelLength(healthLevelList, '重度老化'),
            totalLength,
            severeMaterialSummary,
          ),
        },
        {
          key: 'moderate',
          segments: buildAnalysisParagraph(
            '中度老化',
            getHealthLevelLength(healthLevelList, '中度老化'),
            totalLength,
            moderateMaterialSummary,
          ),
        },
        {
          key: 'light',
          segments: buildAnalysisParagraph(
            '轻度老化',
            getHealthLevelLength(healthLevelList, '轻度老化'),
            totalLength,
          ),
        },
        {
          key: 'sub-health',
          segments: buildAnalysisParagraph(
            '亚健康',
            getHealthLevelLength(healthLevelList, '亚健康'),
            totalLength,
          ),
        },
      ],
    },
  };
}

function normalizeCard(item = {}, fallback = {}, index = 0) {
  return {
    key: item.key || fallback.key || `card-${index + 1}`,
    label: toDisplayText(item.label, fallback.label),
    value: toDisplayText(
      item.value,
      fallback.value ?? PARTITION_HEALTH_REASONS_PLACEHOLDER,
    ),
    unit: toDisplayText(item.unit, fallback.unit),
    theme: toDisplayText(item.theme, fallback.theme || 'supply'),
  };
}

function normalizeBarRow(item = {}, fallback = {}, index = 0) {
  const valuesSource = Array.isArray(item.values) && item.values.length
    ? item.values
    : Array.isArray(fallback.values)
      ? fallback.values
      : [0, 0, 0];

  const values = valuesSource.map((value) => toNumber(value, 0));

  return {
    key: item.key || fallback.key || `row-${index + 1}`,
    label: toDisplayText(item.label, fallback.label || '标签名'),
    values,
  };
}

function normalizePieItem(item = {}, fallback = {}, index = 0) {
  return {
    key: item.key || fallback.key || `pie-${index + 1}`,
    name: toDisplayText(item.name, fallback.name),
    value: toNumber(item.value, toNumber(fallback.value, 0)),
    color: toDisplayText(item.color, fallback.color),
  };
}

function normalizeSegment(item = {}, fallback = {}) {
  return {
    text: toDisplayText(item.text, fallback.text),
    tone: toDisplayText(item.tone, fallback.tone || 'base'),
    strong: item.strong ?? fallback.strong ?? false,
  };
}

function normalizeParagraph(item = {}, fallback = {}, index = 0) {
  const sourceSegments = Array.isArray(item.segments) && item.segments.length
    ? item.segments
    : Array.isArray(fallback.segments)
      ? fallback.segments
      : [];

  return {
    key: item.key || fallback.key || `paragraph-${index + 1}`,
    segments: sourceSegments.map((segment, segmentIndex) =>
      normalizeSegment(segment, fallback.segments?.[segmentIndex] || {}),
    ),
  };
}

export const PARTITION_HEALTH_REASONS_LOADING_TEXT = '加载中...';
export const PARTITION_HEALTH_REASONS_EMPTY_TEXT = {
  cards: '暂无管网健康分析数据',
  barChart: '暂无健康管线长度及占比数据',
  pieChart: '暂无管龄分析数据',
  analysis: '暂无分析数据',
};

function hasPositiveNumericValue(value) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) && numberValue > 0;
}

export function hasPartitionHealthReasonsCardsData(cards = []) {
  return Array.isArray(cards)
    && cards.some((item) => hasPositiveNumericValue(item?.value));
}

export function hasPartitionHealthReasonsBarChartData(barChart = {}) {
  if (!Array.isArray(barChart.rows) || !barChart.rows.length) {
    return false;
  }

  return barChart.rows.some((row) =>
    (Array.isArray(row.values) ? row.values : []).some((value) => hasPositiveNumericValue(value)),
  );
}

export function hasPartitionHealthReasonsPieChartData(pieChart = {}) {
  if (!Array.isArray(pieChart.data) || !pieChart.data.length) {
    return false;
  }

  return pieChart.data.some((item) => hasPositiveNumericValue(item.value));
}

export function hasPartitionHealthReasonsAnalysisData(cards = []) {
  return hasPartitionHealthReasonsCardsData(
    cards.filter((item) => item.key !== 'supply'),
  );
}

export function normalizePartitionHealthReasonsModel(model = {}, options = {}) {
  const { useStaticFallback = true } = options;
  const cardFallbacks = useStaticFallback
    ? PARTITION_HEALTH_REASONS_CARD_DEFAULTS
    : PARTITION_HEALTH_REASONS_CARD_DEFAULTS.map((item) => ({
      ...item,
      value: PARTITION_HEALTH_REASONS_PLACEHOLDER,
    }));
  const cardsSource = Array.isArray(model.cards) && model.cards.length
    ? model.cards
    : (useStaticFallback ? PARTITION_HEALTH_REASONS_CARD_DEFAULTS : []);
  const barChartSource = model.barChart || {};
  const pieChartSource = model.pieChart || {};
  const analysisSource = model.analysis || {};
  const analysisParagraphsSource =
    Array.isArray(analysisSource.paragraphs) && analysisSource.paragraphs.length
      ? analysisSource.paragraphs
      : (useStaticFallback ? PARTITION_HEALTH_REASONS_ANALYSIS_DEFAULTS.paragraphs : []);

  return {
    title: toDisplayText(model.title, PARTITION_HEALTH_REASONS_TITLE),
    subTitle: toDisplayText(model.subTitle, PARTITION_HEALTH_REASONS_SUB_TITLE),
    sectionTitles: {
      healthAnalysis: toDisplayText(
        model.sectionTitles?.healthAnalysis,
        PARTITION_HEALTH_REASONS_SECTION_TITLES.healthAnalysis,
      ),
      healthLength: toDisplayText(
        model.sectionTitles?.healthLength,
        PARTITION_HEALTH_REASONS_SECTION_TITLES.healthLength,
      ),
      ageAnalysis: toDisplayText(
        model.sectionTitles?.ageAnalysis,
        PARTITION_HEALTH_REASONS_SECTION_TITLES.ageAnalysis,
      ),
    },
    cards: cardsSource.map((item, index) =>
      normalizeCard(item, cardFallbacks[index] || {}, index),
    ),
    barChart: {
      legend:
        Array.isArray(barChartSource.legend) && barChartSource.legend.length
          ? barChartSource.legend.map((item, index) =>
              toDisplayText(item, PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.legend[index] || '图例'),
            )
          : (useStaticFallback
            ? [...PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.legend]
            : []),
      colors:
        Array.isArray(barChartSource.colors) && barChartSource.colors.length
          ? barChartSource.colors.map((item, index) =>
              toDisplayText(
                item,
                PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.colors[index] ||
                  PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.colors[0],
              ),
            )
          : (useStaticFallback
            ? [...PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.colors]
            : []),
      unit: toDisplayText(barChartSource.unit, PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.unit),
      axisUnit: toDisplayText(
        barChartSource.axisUnit,
        PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.axisUnit,
      ),
      maxValue: toNumber(
        barChartSource.maxValue,
        useStaticFallback ? PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.maxValue : 0,
      ),
      xAxisData:
        Array.isArray(barChartSource.xAxisData) && barChartSource.xAxisData.length
          ? barChartSource.xAxisData.map((item, index) =>
              toNumber(
                item,
                PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.xAxisData[index] || 0,
              ),
            )
          : (useStaticFallback
            ? [...PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.xAxisData]
            : [0]),
      rows:
        Array.isArray(barChartSource.rows) && barChartSource.rows.length
          ? barChartSource.rows.map((item, index) =>
              normalizeBarRow(
                item,
                PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.rows[index] || {},
                index,
              ),
            )
          : (useStaticFallback
            ? PARTITION_HEALTH_REASONS_BAR_CHART_DEFAULTS.rows.map((item, index) =>
                normalizeBarRow(item, item, index),
              )
            : []),
    },
    pieChart: {
      chartSize: toNumber(
        pieChartSource.chartSize,
        PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.chartSize,
      ),
      legendWidth: toNumber(
        pieChartSource.legendWidth,
        PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.legendWidth,
      ),
      total: toNumber(
        pieChartSource.total,
        useStaticFallback ? PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.total : 0,
      ),
      totalLabel: toDisplayText(
        pieChartSource.totalLabel,
        PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.totalLabel,
      ),
      data:
        Array.isArray(pieChartSource.data) && pieChartSource.data.length
          ? pieChartSource.data.map((item, index) =>
              normalizePieItem(
                item,
                PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.data[index] || {},
                index,
              ),
            )
          : (useStaticFallback
            ? PARTITION_HEALTH_REASONS_PIE_CHART_DEFAULTS.data.map((item, index) =>
                normalizePieItem(item, item, index),
              )
            : []),
    },
    analysis: {
      label: toDisplayText(
        analysisSource.label,
        PARTITION_HEALTH_REASONS_ANALYSIS_DEFAULTS.label,
      ),
      paragraphs: analysisParagraphsSource.map((item, index) =>
        normalizeParagraph(
          item,
          PARTITION_HEALTH_REASONS_ANALYSIS_DEFAULTS.paragraphs[index] || {},
          index,
        ),
      ),
    },
  };
}
