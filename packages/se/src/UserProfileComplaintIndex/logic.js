export const COMPLAINT_INDEX_TITLE = '投诉指数';

export const COMPLAINT_INDEX_DATE_RANGE = '2025-06  ~  2026-05';

export const COMPLAINT_INDEX_DATE_RANGE_VALUE = ['2025-06', '2026-05'];

export const DEFAULT_COMPLAINT_INDEX_FACTORS = [
  {
    key: 'waterFeature',
    label: '用水特征',
    theme: 'blue',
    level: 3,
    maxLevel: 3,
    badgeKey: 'waterBadge',
    iconKey: 'waterIcon',
  },
  {
    key: 'complaintBehavior',
    label: '客诉行为',
    theme: 'cyan',
    level: 3,
    maxLevel: 3,
    badgeKey: 'complaintIcon',
    iconKey: '',
  },
  {
    key: 'contractBehavior',
    label: '履约行为',
    theme: 'green',
    level: 2,
    maxLevel: 3,
    badgeKey: 'contractBadge',
    iconKey: 'contractIcon',
  },
];

export const COMPLAINT_INDEX_LEVEL = 3;

export const COMPLAINT_INDEX_MAX_LEVEL = 3;

export const COMPLAINT_INDEX_DEFAULT_PHONE = '13508859805';

export const DEFAULT_COMPLAINT_INDEX_KEYWORDS = [
  { key: 'date', text: '2024-06-06', level: 'vertical' },
  { key: 'stopWater', text: '停水', level: 'small', tone: 'orange' },
  { key: 'waterFeeDispute', text: '水费争议', level: 'large' },
  { key: 'visitDissatisfied', text: '回访不满意', level: 'medium' },
  { key: 'arrears', text: '欠费', level: 'medium' },
  { key: 'serviceAttitude', text: '服务态度', level: 'small' },
  { key: 'pressure', text: '水压太小', level: 'small' },
  { key: 'groupLabel', text: '群体标签', level: 'tinyVertical' },
  { key: 'enterpriseUser', text: '企事业单位用户', level: 'small' },
  { key: 'frequentComplaints', text: '频繁投诉', level: 'verticalRight' },
];

const WORD_CLOUD_SLOT_ORDER_BY_COUNT = {
  1: ['waterFeeDispute'],
  2: ['waterFeeDispute', 'frequentComplaints'],
  3: ['date', 'waterFeeDispute', 'frequentComplaints'],
  4: ['date', 'visitDissatisfied', 'waterFeeDispute', 'frequentComplaints'],
  5: ['date', 'stopWater', 'waterFeeDispute', 'frequentComplaints', 'serviceAttitude'],
  6: ['date', 'stopWater', 'waterFeeDispute', 'visitDissatisfied', 'frequentComplaints', 'serviceAttitude'],
  7: ['date', 'stopWater', 'waterFeeDispute', 'visitDissatisfied', 'frequentComplaints', 'arrears', 'serviceAttitude'],
  8: ['date', 'stopWater', 'waterFeeDispute', 'visitDissatisfied', 'frequentComplaints', 'arrears', 'serviceAttitude', 'pressure'],
  9: ['date', 'stopWater', 'waterFeeDispute', 'visitDissatisfied', 'frequentComplaints', 'arrears', 'serviceAttitude', 'pressure', 'enterpriseUser'],
  10: ['date', 'stopWater', 'waterFeeDispute', 'visitDissatisfied', 'frequentComplaints', 'arrears', 'serviceAttitude', 'pressure', 'enterpriseUser', 'groupLabel'],
};

function toFiniteNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizeText(value, fallback) {
  return value == null || value === '' ? fallback : String(value);
}

function hasMeaningfulArray(value) {
  return Array.isArray(value) && value.length > 0;
}

function hasPositiveNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0;
}

function hasComplaintBehaviorData(data = {}) {
  return (
    hasPositiveNumber(data?.starLevel) ||
    hasPositiveNumber(data?.complaintCount) ||
    hasMeaningfulArray(data?.wordCloud)
  );
}

function hasMarketingUserStatisticsData(data = {}) {
  return (
    hasPositiveNumber(data?.waterFeatureStar) ||
    hasPositiveNumber(data?.performanceBehaviorStar) ||
    hasMeaningfulArray(data?.months) ||
    hasMeaningfulArray(data?.marketingUserWordCloud)
  );
}

function getTextVisualLength(text) {
  return Array.from(normalizeText(text, '')).reduce((sum, char) => {
    return sum + (char.charCodeAt(0) > 255 ? 1 : 0.5);
  }, 0);
}

function resolveKeywordLevel(slot = {}, text) {
  const level = normalizeText(slot.level, 'small');
  const visualLength = getTextVisualLength(text);

  if (level === 'large' && visualLength > 4) {
    return 'medium';
  }

  if (level === 'medium' && visualLength > 5) {
    return 'small';
  }

  return level;
}

function clampStarLevel(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  return Math.min(3, Math.max(0, Math.round(numeric)));
}

function scoreByThresholds(value, worstThreshold, middleThreshold) {
  if (!Number.isFinite(value)) {
    return 0;
  }
  if (value >= worstThreshold) {
    return 1;
  }
  if (value >= middleThreshold) {
    return 2;
  }
  return 3;
}

function normalizeNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizeGrowthPercent(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  return Math.abs(numeric) <= 1 ? numeric * 100 : numeric;
}

function getValidWorstStar(stars) {
  const validStars = stars
    .map(clampStarLevel)
    .filter((item) => item > 0);

  return validStars.length > 0 ? Math.min(...validStars) : 0;
}

export function normalizeComplaintIndexFactors(factors = DEFAULT_COMPLAINT_INDEX_FACTORS) {
  const source = Array.isArray(factors) && factors.length > 0
    ? factors
    : DEFAULT_COMPLAINT_INDEX_FACTORS;

  return source.map((item, index) => {
    const fallback = DEFAULT_COMPLAINT_INDEX_FACTORS[index] || {};
    const maxLevel = Math.max(1, Math.round(toFiniteNumber(item?.maxLevel, fallback.maxLevel || 3)));
    const level = Math.min(maxLevel, Math.max(0, Math.round(toFiniteNumber(item?.level, fallback.level || 0))));
    const label = normalizeText(item?.label, fallback.label || '--');

    return {
      key: normalizeText(item?.key, fallback.key || `complaint-factor-${index}`),
      label,
      theme: normalizeText(item?.theme, fallback.theme || 'blue'),
      level,
      maxLevel,
      badgeKey: item?.badgeKey ?? fallback.badgeKey,
      iconKey: item?.iconKey ?? fallback.iconKey,
      badgeSrc: item?.badgeSrc,
      iconSrc: item?.iconSrc,
      starSrc: item?.starSrc,
    };
  });
}

export function scoreComplaintBehaviorByCount(complaintCount) {
  if (complaintCount === null || complaintCount === undefined || complaintCount === '') {
    return 0;
  }
  return scoreByThresholds(normalizeNumber(complaintCount, 0), 5, 3);
}

export function scorePerformanceBehaviorByMonths(months = []) {
  const rows = Array.isArray(months) ? months : [];
  if (rows.length === 0) {
    return 0;
  }
  const arrearsAmount = rows.reduce(
    (sum, item) => sum + normalizeNumber(item?.arrearsAmount, 0),
    0,
  );
  const arrearsPeriods = rows.reduce((sum, item) => {
    const amount = normalizeNumber(item?.arrearsAmount, 0);
    const hasArrears = item?.arrearsFlag === true || (item?.arrearsFlag == null && amount > 0);
    return sum + (hasArrears ? 1 : 0);
  }, 0);

  return getValidWorstStar([
    scoreByThresholds(arrearsAmount, 100, 80),
    scoreByThresholds(arrearsPeriods, 3, 1),
  ]);
}

export function scoreWaterFeatureByMonths(months = []) {
  const rows = Array.isArray(months) ? months : [];
  if (rows.length === 0) {
    return 0;
  }
  const maxGrowthPercent = rows.reduce((max, item) => {
    const growth = normalizeGrowthPercent(item?.dailyAvgWaterGrowthRate);
    return Math.max(max, growth);
  }, 0);
  const nightMinFlowOverThresholdCount = rows.reduce(
    (sum, item) => sum + normalizeNumber(item?.nightMinFlowOverThresholdCount, 0),
    0,
  );

  return getValidWorstStar([
    scoreByThresholds(maxGrowthPercent, 50, 30),
    scoreByThresholds(nightMinFlowOverThresholdCount, 5, 3),
  ]);
}

export function resolveComplaintBehaviorStar(data = {}) {
  const apiStar = clampStarLevel(data?.starLevel);
  return apiStar > 0 ? apiStar : scoreComplaintBehaviorByCount(data?.complaintCount);
}

export function resolvePerformanceBehaviorStar(data = {}) {
  const apiStar = clampStarLevel(data?.performanceBehaviorStar);
  if (apiStar === 0 && data?.performanceBehaviorStar != null) {
    return 3;
  }
  return apiStar > 0 ? apiStar : scorePerformanceBehaviorByMonths(data?.months);
}

export function resolveWaterFeatureStar(data = {}) {
  const apiStar = clampStarLevel(data?.waterFeatureStar);
  if (apiStar === 0 && data?.waterFeatureStar != null) {
    return 3;
  }
  return apiStar > 0 ? apiStar : scoreWaterFeatureByMonths(data?.months);
}

export function resolveComplaintIndexLevel(stars = []) {
  return getValidWorstStar(stars);
}

export function buildComplaintIndexRequestParams(options = {}) {
  const {
    waterUserCode,
    dateRange = COMPLAINT_INDEX_DATE_RANGE_VALUE,
    extraParams = {},
  } = options;
  const phone = Object.prototype.hasOwnProperty.call(options, 'phone')
    ? options.phone
    : COMPLAINT_INDEX_DEFAULT_PHONE;
  const [startMonth, endMonth] = normalizeComplaintIndexDateRangeValue(dateRange);
  const params = {
    phone,
    startMonth,
    endMonth,
    ...extraParams,
  };

  if (waterUserCode != null && waterUserCode !== '') {
    params.waterUserCode = waterUserCode;
  }

  return params;
}

export function mapWordCloudToKeywordSlots(words = [], slots = DEFAULT_COMPLAINT_INDEX_KEYWORDS) {
  const sourceWords = Array.isArray(words)
    ? words.map((item) => normalizeText(item, '')).filter(Boolean)
    : [];

  if (sourceWords.length === 0) {
    return normalizeComplaintIndexKeywords(slots);
  }

  const sourceSlots = Array.isArray(slots) && slots.length > 0
    ? slots
    : DEFAULT_COMPLAINT_INDEX_KEYWORDS;
  const slotMap = sourceSlots.reduce((acc, slot) => {
    acc[slot.key] = slot;
    return acc;
  }, {});
  const preferredSlotKeys = WORD_CLOUD_SLOT_ORDER_BY_COUNT[sourceWords.length] || sourceSlots.map((slot) => slot.key);
  const resolvedSlots = preferredSlotKeys
    .map((key) => slotMap[key])
    .filter(Boolean);
  const fallbackSlots = resolvedSlots.length > 0 ? resolvedSlots : sourceSlots;

  return sourceWords.slice(0, fallbackSlots.length).map((text, index) => {
    const slot = fallbackSlots[index % fallbackSlots.length] || {};
    return {
      ...slot,
      key: slot.key ? `${slot.key}-${index}` : `complaint-keyword-${index}`,
      classKey: slot.key,
      level: resolveKeywordLevel(slot, text),
      text,
    };
  });
}

export function buildComplaintIndexViewModel(payload = {}) {
  const complaintBehavior = payload?.complaintBehavior || {};
  const marketingUserStatistics = payload?.marketingUserStatistics || {};
  const hasComplaintBehavior = payload?.complaintBehavior != null;
  const hasMarketingUserStatistics = payload?.marketingUserStatistics != null;
  const isEmpty = !hasComplaintBehaviorData(complaintBehavior)
    && !hasMarketingUserStatisticsData(marketingUserStatistics);
  const waterFeatureStar = hasMarketingUserStatistics
    ? resolveWaterFeatureStar(marketingUserStatistics)
    : DEFAULT_COMPLAINT_INDEX_FACTORS[0].level;
  const complaintBehaviorStar = hasComplaintBehavior
    ? resolveComplaintBehaviorStar(complaintBehavior)
    : DEFAULT_COMPLAINT_INDEX_FACTORS[1].level;
  const performanceBehaviorStar = hasMarketingUserStatistics
    ? resolvePerformanceBehaviorStar(marketingUserStatistics)
    : DEFAULT_COMPLAINT_INDEX_FACTORS[2].level;
  const complaintIndexLevel = resolveComplaintIndexLevel([
    waterFeatureStar,
    complaintBehaviorStar,
    performanceBehaviorStar,
  ]);
  const wordCloud = [
    ...(Array.isArray(complaintBehavior?.wordCloud) ? complaintBehavior.wordCloud : []),
    ...(Array.isArray(marketingUserStatistics?.marketingUserWordCloud)
      ? marketingUserStatistics.marketingUserWordCloud
      : []),
  ];

  return {
    isEmpty,
    complaintIndexLevel,
    factors: normalizeComplaintIndexFactors([
      { ...DEFAULT_COMPLAINT_INDEX_FACTORS[0], level: waterFeatureStar },
      { ...DEFAULT_COMPLAINT_INDEX_FACTORS[1], level: complaintBehaviorStar },
      { ...DEFAULT_COMPLAINT_INDEX_FACTORS[2], level: performanceBehaviorStar },
    ]),
    keywords: mapWordCloudToKeywordSlots(wordCloud),
  };
}

export function isComplaintIndexViewModelEmpty(viewModel) {
  return Boolean(viewModel?.isEmpty);
}

export function normalizeComplaintIndexRating(level = COMPLAINT_INDEX_LEVEL, maxLevel = COMPLAINT_INDEX_MAX_LEVEL) {
  const normalizedMaxLevel = Math.max(1, Math.round(toFiniteNumber(maxLevel, COMPLAINT_INDEX_MAX_LEVEL)));
  const normalizedLevel = Math.min(
    normalizedMaxLevel,
    Math.max(0, Math.round(toFiniteNumber(level, COMPLAINT_INDEX_LEVEL))),
  );

  return {
    level: normalizedLevel,
    maxLevel: normalizedMaxLevel,
  };
}

export function normalizeComplaintIndexKeywords(keywords = DEFAULT_COMPLAINT_INDEX_KEYWORDS) {
  const source = Array.isArray(keywords) && keywords.length > 0
    ? keywords
    : DEFAULT_COMPLAINT_INDEX_KEYWORDS;

  return source.map((item, index) => {
    const fallback = DEFAULT_COMPLAINT_INDEX_KEYWORDS[index] || {};

    return {
      key: normalizeText(item?.key, fallback.key || `complaint-keyword-${index}`),
      classKey: item?.classKey || fallback.classKey,
      text: normalizeText(item?.text, fallback.text || '--'),
      level: normalizeText(item?.level, fallback.level || 'small'),
      tone: item?.tone || fallback.tone,
    };
  });
}

export function normalizeComplaintIndexDateRange(dateRange = COMPLAINT_INDEX_DATE_RANGE) {
  return normalizeText(dateRange, COMPLAINT_INDEX_DATE_RANGE);
}

export function normalizeComplaintIndexDateRangeValue(dateRange = COMPLAINT_INDEX_DATE_RANGE_VALUE) {
  if (Array.isArray(dateRange) && dateRange.length >= 2) {
    return [
      normalizeText(dateRange[0], COMPLAINT_INDEX_DATE_RANGE_VALUE[0]),
      normalizeText(dateRange[1], COMPLAINT_INDEX_DATE_RANGE_VALUE[1]),
    ];
  }

  const normalizedText = normalizeComplaintIndexDateRange(dateRange);
  const parts = normalizedText
    .split('~')
    .map((item) => item.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    return [parts[0], parts[1]];
  }

  return [...COMPLAINT_INDEX_DATE_RANGE_VALUE];
}
