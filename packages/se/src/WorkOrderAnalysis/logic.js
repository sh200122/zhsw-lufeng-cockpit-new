export const WORK_ORDER_ANALYSIS_TITLE = '工单分析';
export const WORK_ORDER_ANALYSIS_SOURCE_TITLE = '工单来源';
export const WORK_ORDER_ANALYSIS_HIGH_FREQUENCY_TITLE = '高发工单分析';
export const WORK_ORDER_ANALYSIS_TOTAL_LABEL = '总数(户)';
export const WORK_ORDER_ANALYSIS_DEFAULT_PICKER = 'month';
export const WORK_ORDER_ANALYSIS_PICKER_OPTIONS = [
  { key: 'year', label: '年' },
  { key: 'month', label: '月' },
  { key: 'day', label: '日' },
];
export const WORK_ORDER_ANALYSIS_SOURCE_PICKER_OPTIONS = [
  { key: 'year', label: '年' },
  { key: 'month', label: '月' },
];
const WORK_ORDER_ANALYSIS_PROGRESS_THEMES = ['red', 'orange', 'yellow'];
const WORK_ORDER_ANALYSIS_PICKER_SET = new Set(
  WORK_ORDER_ANALYSIS_PICKER_OPTIONS.map((item) => item.key),
);
const WORK_ORDER_ANALYSIS_DATE_PATTERNS = {
  year: /^(\d{4})$/,
  month: /^(\d{4})-(\d{2})$/,
  day: /^(\d{4})-(\d{2})-(\d{2})$/,
};
export const WORK_ORDER_ANALYSIS_DISPLAY_TOTAL = 20029;
export const WORK_ORDER_ANALYSIS_SOURCE_COLORS = ['#099ffa', '#0de66e', '#e5922a', '#1fc0ff'];

export const DEFAULT_WORK_ORDER_SOURCE_ITEMS = [
  { key: 'tv', name: '电台', value: 113, color: WORK_ORDER_ANALYSIS_SOURCE_COLORS[0], percentText: '26.5%' },
  { key: 'petition', name: '信访', value: 113, color: WORK_ORDER_ANALYSIS_SOURCE_COLORS[1], percentText: '26.5%' },
  { key: 'street', name: '街道社区', value: 113, color: WORK_ORDER_ANALYSIS_SOURCE_COLORS[2], percentText: '26.5%' },
  { key: 'user', name: '用户', value: 113, color: WORK_ORDER_ANALYSIS_SOURCE_COLORS[3], percentText: '26.5%' },
  { key: 'placeholder', name: '12345', value: 113, color: '#fd6865', percentText: '26.5%' },
];

export const DEFAULT_WORK_ORDER_PROGRESS_ITEMS = [
  { key: 'repair', rank: 1, label: '报修', value: 100, theme: 'red' },
  { key: 'water-quality', rank: 2, label: '水质问题', value: 80, theme: 'orange' },
  { key: 'user-help', rank: 3, label: '用户求助', value: 60, theme: 'yellow' },
  { key: 'pipe-network', rank: 4, label: '管网问题', value: 45, theme: 'blue' },
  { key: 'service-consultation', rank: 5, label: '服务咨询', value: 30, theme: 'blue' },
  { key: 'billing', rank: 6, label: '收费问题', value: 30, theme: 'blue' },
  { key: 'meter', rank: 7, label: '水表问题', value: 30, theme: 'blue' },
  { key: 'complaint', rank: 8, label: '投诉建议', value: 30, theme: 'blue' },
  { key: 'business', rank: 9, label: '业务办理', value: 15, theme: 'blue' },
  { key: 'other', rank: 10, label: '其他', value: 15, theme: 'blue' },
];

function toFiniteNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function padTimeValue(value) {
  return String(value).padStart(2, '0');
}

function formatDateTimeValue(date) {
  return `${date.getFullYear()}-${padTimeValue(date.getMonth() + 1)}-${padTimeValue(date.getDate())} ${padTimeValue(date.getHours())}:${padTimeValue(date.getMinutes())}:${padTimeValue(date.getSeconds())}`;
}

function getPercentText(value, total) {
  const resolvedValue = toFiniteNumber(value);
  const resolvedTotal = toFiniteNumber(total);

  if (resolvedTotal <= 0) {
    return '0.0%';
  }

  return `${((resolvedValue / resolvedTotal) * 100).toFixed(1)}%`;
}

function sanitizeText(value) {
  if (typeof value !== 'string') {
    return '';
  }

  return value.trim();
}

function buildWorkOrderProgressLabel(item = {}) {
  const reflectType = sanitizeText(item.callReflectType);
  return reflectType || '--';
}

function getWorkOrderProgressTheme(rank) {
  return WORK_ORDER_ANALYSIS_PROGRESS_THEMES[rank - 1] || 'blue';
}

function getValidDate(value) {
  const resolvedDate = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(resolvedDate.getTime())) {
    return new Date();
  }

  return resolvedDate;
}

function createDateFromParts(year, month = 1, day = 1, hours = 0, minutes = 0, seconds = 0) {
  return new Date(year, month - 1, day, hours, minutes, seconds);
}

function getPreviousMonthDate(baseDate = new Date()) {
  const resolvedDate = getValidDate(baseDate);
  return new Date(resolvedDate.getFullYear(), resolvedDate.getMonth() - 1, 1);
}

function parseWorkOrderAnalysisDate(value, picker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER) {
  const normalizedPicker = normalizeWorkOrderAnalysisPicker(picker);

  if (value instanceof Date) {
    return getValidDate(value);
  }

  if (typeof value !== 'string') {
    return null;
  }

  const matcher = WORK_ORDER_ANALYSIS_DATE_PATTERNS[normalizedPicker];
  const matched = matcher?.exec(value);

  if (!matched) {
    return null;
  }

  const year = Number(matched[1]);

  if (normalizedPicker === 'year') {
    const date = createDateFromParts(year);
    return date.getFullYear() === year ? date : null;
  }

  const month = Number(matched[2]);

  if (normalizedPicker === 'month') {
    const date = createDateFromParts(year, month);
    return date.getFullYear() === year && date.getMonth() === month - 1 ? date : null;
  }

  const day = Number(matched[3]);
  const date = createDateFromParts(year, month, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
      ? date
      : null
  );
}

function getDefaultWorkOrderAnalysisDate(picker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER) {
  if (normalizeWorkOrderAnalysisPicker(picker) === 'month') {
    return WORK_ORDER_ANALYSIS_DEFAULT_MONTH;
  }

  return formatWorkOrderAnalysisDate(new Date(), picker);
}

export function normalizeWorkOrderAnalysisPicker(value = WORK_ORDER_ANALYSIS_DEFAULT_PICKER) {
  return WORK_ORDER_ANALYSIS_PICKER_SET.has(value)
    ? value
    : WORK_ORDER_ANALYSIS_DEFAULT_PICKER;
}

export function formatWorkOrderAnalysisDate(
  date = new Date(),
  picker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
) {
  const resolvedDate = getValidDate(date);
  const normalizedPicker = normalizeWorkOrderAnalysisPicker(picker);

  if (normalizedPicker === 'year') {
    return String(resolvedDate.getFullYear());
  }

  if (normalizedPicker === 'day') {
    return `${resolvedDate.getFullYear()}-${padTimeValue(resolvedDate.getMonth() + 1)}-${padTimeValue(resolvedDate.getDate())}`;
  }

  return `${resolvedDate.getFullYear()}-${padTimeValue(resolvedDate.getMonth() + 1)}`;
}

export function formatWorkOrderAnalysisMonth(date = new Date()) {
  return formatWorkOrderAnalysisDate(date, 'month');
}

export const WORK_ORDER_ANALYSIS_DEFAULT_MONTH = formatWorkOrderAnalysisMonth(
  getPreviousMonthDate(),
);

export function normalizeWorkOrderAnalysisDate(
  value = getDefaultWorkOrderAnalysisDate(WORK_ORDER_ANALYSIS_DEFAULT_PICKER),
  picker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
) {
  const normalizedPicker = normalizeWorkOrderAnalysisPicker(picker);
  const parsedDate = parseWorkOrderAnalysisDate(value, normalizedPicker);

  return parsedDate
    ? formatWorkOrderAnalysisDate(parsedDate, normalizedPicker)
    : getDefaultWorkOrderAnalysisDate(normalizedPicker);
}

export function normalizeWorkOrderMonth(value = WORK_ORDER_ANALYSIS_DEFAULT_MONTH) {
  return normalizeWorkOrderAnalysisDate(value, 'month');
}

export function normalizeWorkOrderDisplayTotal(value = WORK_ORDER_ANALYSIS_DISPLAY_TOTAL) {
  return toFiniteNumber(value, WORK_ORDER_ANALYSIS_DISPLAY_TOTAL);
}

export function normalizeWorkOrderSourceItems(items = DEFAULT_WORK_ORDER_SOURCE_ITEMS) {
  const source = Array.isArray(items) ? items : DEFAULT_WORK_ORDER_SOURCE_ITEMS;

  return source.map((item, index) => {
    const fallback = DEFAULT_WORK_ORDER_SOURCE_ITEMS[index] || {};
    const name = item?.name || fallback.name || '--';
    const key = item?.key || name || `source-${index}`;
    const shouldUseFallbackPercent = !item?.percentText && !item?.name && !!fallback.percentText;

    return {
      key,
      name,
      value: toFiniteNumber(item?.value, toFiniteNumber(fallback.value)),
      percentText: item?.percentText || (shouldUseFallbackPercent ? fallback.percentText : ''),
      color:
        item?.color ||
        fallback.color ||
        WORK_ORDER_ANALYSIS_SOURCE_COLORS[index % WORK_ORDER_ANALYSIS_SOURCE_COLORS.length],
    };
  });
}

export function normalizeWorkOrderProgressItems(items = DEFAULT_WORK_ORDER_PROGRESS_ITEMS) {
  const source = Array.isArray(items) ? items : DEFAULT_WORK_ORDER_PROGRESS_ITEMS;

  return source.map((item, index) => {
    const fallback = DEFAULT_WORK_ORDER_PROGRESS_ITEMS[index] || {};
    const rank = toFiniteNumber(item?.rank, toFiniteNumber(fallback.rank, index + 1));

    return {
      key:
        item?.key ||
        item?.id ||
        (item?.label ? `progress-${rank}` : undefined) ||
        fallback.key ||
        `progress-${index}`,
      rank,
      label: item?.label || fallback.label || '--',
      value: toFiniteNumber(item?.value, toFiniteNumber(fallback.value)),
      theme: item?.theme || fallback.theme,
    };
  });
}

export function getWorkOrderProgressMaxValue(items = DEFAULT_WORK_ORDER_PROGRESS_ITEMS) {
  const normalizedItems = normalizeWorkOrderProgressItems(items);

  return normalizedItems.reduce(
    (maxValue, item) => Math.max(maxValue, toFiniteNumber(item.value)),
    0,
  );
}

export function buildWorkOrderAnalysisQuery(
  dateOrParams = WORK_ORDER_ANALYSIS_DEFAULT_MONTH,
  pickerArg = WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
) {
  const isObjectInput =
    dateOrParams &&
    typeof dateOrParams === 'object' &&
    !(dateOrParams instanceof Date);
  const picker = normalizeWorkOrderAnalysisPicker(
    isObjectInput ? dateOrParams.picker : pickerArg,
  );
  const normalizedDate = normalizeWorkOrderAnalysisDate(
    isObjectInput ? dateOrParams.date : dateOrParams,
    picker,
  );
  const parsedDate = parseWorkOrderAnalysisDate(normalizedDate, picker) || new Date();
  let startDate;
  let endDate;

  if (picker === 'year') {
    const year = parsedDate.getFullYear();
    startDate = createDateFromParts(year, 1, 1, 0, 0, 0);
    endDate = createDateFromParts(year, 12, 31, 23, 59, 59);
  } else if (picker === 'day') {
    startDate = createDateFromParts(
      parsedDate.getFullYear(),
      parsedDate.getMonth() + 1,
      parsedDate.getDate(),
      0,
      0,
      0,
    );
    endDate = createDateFromParts(
      parsedDate.getFullYear(),
      parsedDate.getMonth() + 1,
      parsedDate.getDate(),
      23,
      59,
      59,
    );
  } else {
    const year = parsedDate.getFullYear();
    const month = parsedDate.getMonth() + 1;
    startDate = createDateFromParts(year, month, 1, 0, 0, 0);
    endDate = createDateFromParts(year, month + 1, 0, 23, 59, 59);
  }

  return {
    startProcessStartTime: formatDateTimeValue(startDate),
    endProcessStartTime: formatDateTimeValue(endDate),
  };
}

export function buildWorkOrderAnalysisSourceItems(records = []) {
  const sourceRecords = Array.isArray(records) ? records : [];
  const groupedCounts = sourceRecords.reduce((acc, item) => {
    const sourceName = sanitizeText(item?.callReflectSource) || '--';
    acc.set(sourceName, (acc.get(sourceName) || 0) + 1);
    return acc;
  }, new Map());
  const total = sourceRecords.length;

  return Array.from(groupedCounts.entries())
    .sort((left, right) => {
      if (right[1] !== left[1]) {
        return right[1] - left[1];
      }

      return String(left[0]).localeCompare(String(right[0]), 'zh-CN');
    })
    .map(([name, value], index) => ({
      key: `source-${index}-${name}`,
      name,
      value,
      color: WORK_ORDER_ANALYSIS_SOURCE_COLORS[index % WORK_ORDER_ANALYSIS_SOURCE_COLORS.length],
      percentText: getPercentText(value, total),
    }));
}

export function buildWorkOrderAnalysisProgressItems(records = []) {
  const sourceRecords = Array.isArray(records) ? records : [];
  const groupedCounts = sourceRecords.reduce((acc, item) => {
    const label = buildWorkOrderProgressLabel(item);
    acc.set(label, (acc.get(label) || 0) + 1);
    return acc;
  }, new Map());

  return Array.from(groupedCounts.entries())
    .sort((left, right) => {
      if (right[1] !== left[1]) {
        return right[1] - left[1];
      }

      return String(left[0]).localeCompare(String(right[0]), 'zh-CN');
    })
    .slice(0, 10)
    .map(([label, value], index) => {
      const rank = index + 1;

      return {
        key: `progress-${rank}-${label}`,
        rank,
        label,
        value,
        theme: getWorkOrderProgressTheme(rank),
      };
    });
}

export function buildWorkOrderAnalysisViewModel(records = []) {
  const sourceRecords = Array.isArray(records) ? records : [];

  return {
    displayTotal: sourceRecords.length,
    sourceItems: buildWorkOrderAnalysisSourceItems(sourceRecords),
    progressItems: buildWorkOrderAnalysisProgressItems(sourceRecords),
  };
}

function getWorkOrderAnalysisArrayPayload(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.items)) {
    return payload.items;
  }

  if (Array.isArray(payload?.list)) {
    return payload.list;
  }

  if (Array.isArray(payload?.rows)) {
    return payload.rows;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  return [];
}

function pickFirstFiniteNumber(...values) {
  for (let index = 0; index < values.length; index += 1) {
    const numeric = Number(values[index]);

    if (Number.isFinite(numeric)) {
      return numeric;
    }
  }

  return NaN;
}

function pickFirstText(...values) {
  for (let index = 0; index < values.length; index += 1) {
    const text = sanitizeText(values[index]);

    if (text) {
      return text;
    }
  }

  return '';
}

function getPercentTextFromAggregate(item = {}, total = 0) {
  const directPercentText = sanitizeText(item.percentText);

  if (directPercentText) {
    return directPercentText;
  }

  const percent = pickFirstFiniteNumber(item.percent, item.percentage, item.ratio);

  if (Number.isFinite(percent)) {
    const resolvedPercent = percent <= 1 ? percent * 100 : percent;
    return `${resolvedPercent.toFixed(1)}%`;
  }

  return getPercentText(
    pickFirstFiniteNumber(item.value, item.count, item.totalNum, item.num, 0),
    total,
  );
}

export function buildWorkOrderAnalysisSourceViewModel(payload = []) {
  const items = getWorkOrderAnalysisArrayPayload(payload);
  const total = pickFirstFiniteNumber(
    payload?.displayTotal,
    payload?.total,
    payload?.totalNum,
    payload?.count,
  );
  const resolvedTotal = Number.isFinite(total)
    ? total
    : items.reduce(
      (sum, item) => sum + pickFirstFiniteNumber(item?.value, item?.count, item?.totalNum, item?.num, 0),
      0,
    );

  return {
    displayTotal: resolvedTotal,
    sourceItems: items
      .map((item, index) => {
        const name = pickFirstText(
          item?.name,
          item?.sourceName,
          item?.source,
          item?.callReflectSource,
        ) || '--';
        const value = pickFirstFiniteNumber(item?.value, item?.count, item?.totalNum, item?.num, 0);

        return {
          key: item?.key || `source-${index}-${name}`,
          name,
          value,
          color:
            item?.color ||
            WORK_ORDER_ANALYSIS_SOURCE_COLORS[index % WORK_ORDER_ANALYSIS_SOURCE_COLORS.length],
          percentText: getPercentTextFromAggregate(item, resolvedTotal),
        };
      })
      .filter((item) => item.value > 0),
  };
}

export function buildWorkOrderAnalysisProgressViewModel(payload = []) {
  const items = getWorkOrderAnalysisArrayPayload(payload);

  return {
    progressItems: items
      .map((item, index) => {
        const rank = toFiniteNumber(item?.rank, index + 1);
        const label = pickFirstText(
          item?.label,
          item?.name,
          item?.typeName,
          item?.type,
          item?.callReflectType,
        ) || '--';

        return {
          key: item?.key || `progress-${rank}-${label}`,
          rank,
          label,
          value: pickFirstFiniteNumber(item?.value, item?.count, item?.totalNum, item?.num, 0),
          theme: item?.theme || getWorkOrderProgressTheme(rank),
        };
      })
      .filter((item) => item.value > 0)
      .sort((left, right) => {
        if (right.value !== left.value) {
          return right.value - left.value;
        }

        return String(left.label).localeCompare(String(right.label), 'zh-CN');
      })
      .slice(0, 10)
      .map((item, index) => ({
        ...item,
        rank: index + 1,
        theme: getWorkOrderProgressTheme(index + 1),
      })),
  };
}
