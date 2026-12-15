export const LEAKAGE_CONTROL_WORK_SIZE = {
  width: 402,
  height: 410,
};

export const LEAKAGE_CONTROL_WORK_LIST_TOP = 225;
export const LEAKAGE_CONTROL_WORK_LIST_HEIGHT =
  LEAKAGE_CONTROL_WORK_SIZE.height - LEAKAGE_CONTROL_WORK_LIST_TOP;
export const DEFAULT_LEAKAGE_CONTROL_WORK_SCROLL_STEP = 1;
export const DEFAULT_LEAKAGE_CONTROL_WORK_SCROLL_INTERVAL = 60;
export const DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE = 20;
export const LEAKAGE_CONTROL_WORK_PROCESS_DEFINITION_KEY = 'qwx_case_process';
export const LEAKAGE_CONTROL_WORK_HISTORY_CASE_PATH = '/zhxt/#/historyCaseModal';
export const LEAKAGE_CONTROL_WORK_HISTORY_MODAL_TITLE = '工单详情';
export const LEAKAGE_CONTROL_WORK_HISTORY_MODAL_SIZE = {
  width: 1180,
  height: 580,
};

const COCKPIT_SCREEN_CANVAS_SELECTOR = '.cockpit-screen-canvas';

const DEFAULT_METRICS = [
  {
    key: 'metric-1',
    label: '累计使用物资',
    value: 9521,
    unit: '种',
    theme: 'blue',
    icon: 'ljsywz',
    iconSrc: undefined,
  },
  {
    key: 'metric-2',
    label: '累计使用物资金额',
    value: 19265,
    unit: '元',
    theme: 'cyan',
    icon: 'ljsywzje',
    iconSrc: undefined,
  },
];

const DEFAULT_WORK_ORDERS = [
  {
    key: 'work-order-1',
    time: '2026-05-01 18:05:01',
    theme: 'incomplete',
    category: '12345',
    description: '-',
    statusLabel: '未完成',
  },
  {
    key: 'work-order-2',
    time: '2026-05-01 18:05:01',
    theme: 'completed',
    category: '12345',
    description: '-',
    statusLabel: '已完成',
  },
];

const PLACEHOLDER = '-';

export const DEFAULT_LEAKAGE_CONTROL_WORK_MODEL = {
  title: '漏损控制工作',
  sectionTitles: {
    metrics: '管网维修',
    workOrders: '管网维修工单',
  },
  metrics: DEFAULT_METRICS,
  workOrders: DEFAULT_WORK_ORDERS,
};

const WORK_ORDER_THEME_ALIAS = {
  red: 'incomplete',
  unfinished: 'incomplete',
  incomplete: 'incomplete',
  green: 'completed',
  done: 'completed',
  completed: 'completed',
};

function normalizeMetricItem(item, index) {
  const fallback = DEFAULT_METRICS[index] || DEFAULT_METRICS[DEFAULT_METRICS.length - 1];
  const source = item && typeof item === 'object' ? item : {};

  return {
    key: source.key ?? `metric-${index + 1}`,
    label: source.label ?? fallback.label,
    value: source.value ?? fallback.value,
    unit: source.unit ?? fallback.unit,
    theme: source.theme ?? fallback.theme,
    icon: source.icon ?? fallback.icon,
    iconSrc: source.iconSrc ?? fallback.iconSrc,
  };
}

function toFiniteNumber(value, fallback = 0) {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function roundNumber(value, precision = 2) {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
}

function normalizeAmountMetric(value) {
  const amount = toFiniteNumber(value);
  if (Math.abs(amount) >= 10000) {
    return {
      value: roundNumber(amount / 10000),
      unit: '万元',
    };
  }
  return {
    value: roundNumber(amount),
    unit: '元',
  };
}

function padDatePart(value) {
  return String(value).padStart(2, '0');
}

function formatDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return [
    date.getFullYear(),
    padDatePart(date.getMonth() + 1),
    padDatePart(date.getDate()),
  ].join('-');
}

function addDays(value, days) {
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  date.setDate(date.getDate() + days);
  return date;
}

function addYears(value, years) {
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  date.setFullYear(date.getFullYear() + years);
  return date;
}

function normalizeWorkOrderTheme(theme, fallbackTheme) {
  return WORK_ORDER_THEME_ALIAS[theme] || fallbackTheme || 'incomplete';
}

function normalizeWorkOrderItem(item, index) {
  const fallback = DEFAULT_WORK_ORDERS[index] || DEFAULT_WORK_ORDERS[DEFAULT_WORK_ORDERS.length - 1];
  const source = item && typeof item === 'object' ? item : {};
  const resolvedTheme = normalizeWorkOrderTheme(source.theme, fallback.theme);

  return {
    key: source.key ?? fallback.key,
    id: source.id ?? source.key ?? fallback.key,
    time: source.time ?? fallback.time,
    theme: resolvedTheme,
    category: source.category ?? fallback.category,
    description: source.description ?? fallback.description,
    statusLabel: source.statusLabel ?? fallback.statusLabel,
  };
}

function normalizeMetrics(metrics) {
  return DEFAULT_METRICS.map((_, index) => normalizeMetricItem(metrics?.[index], index));
}

function normalizeWorkOrders(workOrders) {
  if (Array.isArray(workOrders)) {
    return workOrders.map((item, index) => normalizeWorkOrderItem(item, index));
  }
  return DEFAULT_WORK_ORDERS.map((_, index) => normalizeWorkOrderItem(workOrders?.[index], index));
}

export function normalizeLeakageControlWorkModel(model = {}) {
  const source = model && typeof model === 'object' ? model : {};
  const sectionTitles = source.sectionTitles && typeof source.sectionTitles === 'object'
    ? source.sectionTitles
    : {};

  return {
    title: source.title ?? DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.title,
    sectionTitles: {
      metrics: sectionTitles.metrics ?? DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.sectionTitles.metrics,
      workOrders: sectionTitles.workOrders ?? DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.sectionTitles.workOrders,
    },
    metrics: normalizeMetrics(source.metrics),
    workOrders: normalizeWorkOrders(source.workOrders),
  };
}

export function normalizeLeakageControlWorkOrderPage(data, options = {}) {
  const page = Number.isFinite(Number(options.page)) ? Number(options.page) : 0;
  const size = Number.isFinite(Number(options.size)) && Number(options.size) > 0
    ? Number(options.size)
    : DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE;
  const rows = Array.isArray(data?.rows) ? data.rows : [];
  const total = Number.isFinite(Number(data?.total)) ? Number(data.total) : rows.length;

  return {
    page,
    size,
    total,
    rows,
  };
}

export function resolveLeakageControlWorkPortalContainer(documentRef) {
  if (!documentRef) {
    return null;
  }

  return documentRef.querySelector(COCKPIT_SCREEN_CANVAS_SELECTOR) || documentRef.body;
}

export function resolveLeakageControlWorkHistoryCaseBaseUrl(options = {}) {
  if (options.baseUrl) {
    return options.baseUrl;
  }

  if (typeof window === 'undefined') {
    return '';
  }

  if (process.env.NODE_ENV === 'development') {
    return 'http://183.129.170.219:8099';
  }

  return window.location.origin;
}

export function resolveLeakageControlWorkOrderDetailId(item = {}) {
  const detailId = item.id ?? item.key;

  if (detailId === undefined || detailId === null || detailId === '') {
    return undefined;
  }

  const normalizedId = String(detailId);

  if (normalizedId.startsWith('work-order-')) {
    return undefined;
  }

  return normalizedId;
}

export function buildLeakageControlWorkHistoryCaseUrl(options = {}) {
  const {
    id,
    processDefinitionKey = LEAKAGE_CONTROL_WORK_PROCESS_DEFINITION_KEY,
    baseUrl = resolveLeakageControlWorkHistoryCaseBaseUrl(options),
  } = options;

  if (!id) {
    return '';
  }

  const params = new URLSearchParams({
    processDefinitionKey,
    id: String(id),
    theme: options.theme ?? 'dark',
  });

  return `${baseUrl}${LEAKAGE_CONTROL_WORK_HISTORY_CASE_PATH}?${params.toString()}`;
}

export function buildLeakageControlWorkCardProps(item = {}) {
  const normalized = normalizeWorkOrderItem(item, 0);
  const hasCategory = Object.prototype.hasOwnProperty.call(item, 'category');
  const hasDescription = Object.prototype.hasOwnProperty.call(item, 'description');

  return {
    time: normalized.time ?? DEFAULT_WORK_ORDERS[0].time,
    theme: normalizeWorkOrderTheme(normalized.theme, DEFAULT_WORK_ORDERS[0].theme),
    category: hasCategory ? (item.category ?? '-') : (normalized.category ?? '-'),
    description: hasDescription ? (item.description ?? '-') : (normalized.description ?? '-'),
  };
}

function parseMonthValue(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return new Date(value.getFullYear(), value.getMonth(), 1);
  }

  if (value && typeof value === 'object' && typeof value.toDate === 'function') {
    const date = value.toDate();
    if (date instanceof Date && !Number.isNaN(date.getTime())) {
      return new Date(date.getFullYear(), date.getMonth(), 1);
    }
  }

  if (typeof value === 'string' || typeof value === 'number') {
    const matched = String(value).match(/^(\d{4})-(\d{2})/);
    if (matched) {
      return new Date(Number(matched[1]), Number(matched[2]) - 1, 1);
    }

    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return new Date(parsed.getFullYear(), parsed.getMonth(), 1);
    }
  }

  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export function resolveLeakageControlWorkMonthValue(value) {
  return parseMonthValue(value);
}

export function buildLeakageControlWorkMonthTimeRange(monthValue) {
  const month = parseMonthValue(monthValue);
  const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
  const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const statisticsStart = new Date(monthStart);
  statisticsStart.setDate(statisticsStart.getDate() - 1);

  return {
    startTime: `${formatDate(statisticsStart)} 00:00:00`,
    endTime: `${formatDate(monthEnd)} 23:59:59`,
    reportDateStart: formatDate(monthStart),
    reportDateEnd: formatDate(monthEnd),
  };
}

export function buildLeakageControlWorkStatisticsQuery(options = {}) {
  if (options.startTime && options.endTime) {
    return {
      startTime: options.startTime,
      endTime: options.endTime,
    };
  }

  if (options.monthValue) {
    const { startTime, endTime } = buildLeakageControlWorkMonthTimeRange(options.monthValue);
    return { startTime, endTime };
  }

  const now = options.now ? new Date(options.now) : new Date();
  return {
    startTime: options.startTime || formatDate(addYears(now, -1)),
    endTime: options.endTime || formatDate(now),
  };
}

export function buildLeakageControlWorkOrderPageQuery(options = {}) {
  if (options.reportDateStart && options.reportDateEnd) {
    return {
      reportDateStart: options.reportDateStart,
      reportDateEnd: options.reportDateEnd,
      processDefinitionKey: options.processDefinitionKey || 'qwx_case_process',
      page: options.page ?? 0,
      size: options.size ?? DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE,
    };
  }

  if (options.monthValue) {
    const { reportDateStart, reportDateEnd } = buildLeakageControlWorkMonthTimeRange(options.monthValue);
    return {
      reportDateStart,
      reportDateEnd,
      processDefinitionKey: options.processDefinitionKey || 'qwx_case_process',
      page: options.page ?? 0,
      size: options.size ?? DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE,
    };
  }

  const now = options.now ? new Date(options.now) : new Date();
  return {
    reportDateStart: options.reportDateStart || formatDate(addDays(now, -6)),
    reportDateEnd: options.reportDateEnd || formatDate(now),
    processDefinitionKey: options.processDefinitionKey || 'qwx_case_process',
    page: options.page ?? 0,
    size: options.size ?? DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE,
  };
}

export function normalizeLeakageControlWorkMetrics(statistics = {}) {
  const amountMetric = normalizeAmountMetric(statistics?.totalMaterialAmount);
  return [
    normalizeMetricItem({
      key: 'metric-1',
      label: '累计使用物资',
      value: toFiniteNumber(statistics?.totalMaterialCount),
      unit: '种',
      theme: 'blue',
      icon: 'ljsywz',
    }, 0),
    normalizeMetricItem({
      key: 'metric-2',
      label: '累计使用物资金额',
      value: amountMetric.value,
      unit: amountMetric.unit,
      theme: 'cyan',
      icon: 'ljsywzje',
    }, 1),
  ];
}

export function normalizeLeakageControlWorkOrderRows(rows = []) {
  if (!Array.isArray(rows)) {
    return [];
  }
  return rows.map((row, index) => {
    const completed = Number(row?.status) === 9;
    return normalizeWorkOrderItem({
      key: row?.id || row?.taskNo || `work-order-${index + 1}`,
      id: row?.id || row?.taskNo,
      time: row?.reportTimeStr || row?.reportTime || row?.caseTime || row?.createTime || PLACEHOLDER,
      theme: completed ? 'completed' : 'incomplete',
      category: row?.eventAndComponentManageName || row?.subClassName || row?.largeClassName || PLACEHOLDER,
      description: row?.caseDesc || PLACEHOLDER,
      statusLabel: row?.statusStr || (completed ? '已完成' : '未完成'),
    }, index);
  });
}

export function buildLeakageControlWorkModelFromApi(payload = {}) {
  return normalizeLeakageControlWorkModel({
    metrics: normalizeLeakageControlWorkMetrics(payload.statistics),
    workOrders: normalizeLeakageControlWorkOrderRows(payload.workOrderRows),
  });
}
