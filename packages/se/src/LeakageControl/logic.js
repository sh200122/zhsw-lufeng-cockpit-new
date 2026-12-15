import dayjs from 'dayjs';
import leakageControlDonutCore from './assets/356.png';
import leakageControlDonutGlow from './assets/b31f333b18df789459b7c9d382cab8c2fc91ab17.png';
import leakageControlDonutRing from './assets/ec648b148c8d50524f63d324cd1da995d4fe2c2f.png';
import leakageControlDonutOutline from './assets/椭圆 649.svg';
import hbUpBg from './assets/hbUpBg.png';
import hbDownBg from './assets/hbDownBg.png';
import tbUpBg from './assets/tbUpBg.png';
import tbDownBg from './assets/tbDownBg.png';

export const LEAKAGE_CONTROL_WIDTH = 400;
export const LEAKAGE_CONTROL_HEIGHT = 192;
export const LEAKAGE_CONTROL_DEFAULT_MONTH = '2025-01-01';
export const LEAKAGE_CONTROL_DEFAULT_YEAR = LEAKAGE_CONTROL_DEFAULT_MONTH;
export const LEAKAGE_CONTROL_COMPARE_HEIGHT = 56;
export const LEAKAGE_CONTROL_COMPARE_INNER_WIDTH = 196;
export const LEAKAGE_CONTROL_SUMMARY_DATE_FORMAT = 'YYYY-MM-DD HH:mm:ss';

export const LEAKAGE_CONTROL_COMPARE_CARDS = {
  huanbi: {
    width: 251.82,
    top: 19,
    left: 140.76,
    innerLeft: 35.82,
  },
  tongbi: {
    width: 260.58,
    top: 92,
    left: 132,
    innerLeft: 44.58,
  },
};

export const DEFAULT_LEAKAGE_CONTROL_MODEL = {
  sectionLabel: '输配端',
  title: '漏损控制成效',
  yearValue: LEAKAGE_CONTROL_DEFAULT_MONTH,
  monthValue: LEAKAGE_CONTROL_DEFAULT_MONTH,
  metric: {
    value: 50.7,
    unit: '%',
    label: '平均漏损率',
  },
  compares: [
    {
      key: 'huanbi',
      label: '环比',
      value: 0.8,
      unit: '%',
      trend: 'up',
      type: 'huanbi',
    },
    {
      key: 'tongbi',
      label: '同比',
      value: 0.8,
      unit: '%',
      trend: 'down',
      type: 'tongbi',
    },
  ],
};

function parseFiniteNumber(value) {
  if (value === null || value === undefined) {
    return undefined;
  }

  if (typeof value === 'string' && value.trim() === '') {
    return undefined;
  }

  const num = Number(value);
  return Number.isFinite(num) ? num : undefined;
}

function toFiniteNumber(value, fallback = 0) {
  return parseFiniteNumber(value) ?? fallback;
}

function roundNumber(value, precision = 2) {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
}

function resolveCompareTrend(value) {
  const numeric = parseFiniteNumber(value);

  if (numeric === undefined || numeric === 0) {
    return 'down';
  }

  return numeric < 0 ? 'down' : 'up';
}

function resolveCompareDotType(value) {
  const numeric = parseFiniteNumber(value);

  if (numeric === undefined || numeric === 0) {
    return 'green';
  }

  return numeric < 0 ? 'green' : 'red';
}

function resolveCompareShowTrend(item = {}) {
  const numeric = parseFiniteNumber(item.value);
  const isHuanbi = item.type === 'huanbi' || item.key === 'huanbi';

  if (isHuanbi) {
    return numeric !== undefined && numeric > 0;
  }

  return numeric !== undefined && numeric !== 0;
}

function normalizeLeakageControlCompare(item = {}, fallback) {
  const merged = {
    ...fallback,
    ...item,
    label: item.label ?? fallback.label,
    unit: item.unit ?? fallback.unit,
    type: item.type ?? fallback.type,
  };

  return {
    ...merged,
    trend: resolveCompareTrend(merged.value),
    dotType: resolveCompareDotType(merged.value),
    showTrend: resolveCompareShowTrend(merged),
  };
}

export function buildLeakageControlSummaryQuery(options = {}) {
  if (options.startTime && options.endTime) {
    return {
      startTime: options.startTime,
      endTime: options.endTime,
    };
  }

  let targetMonth;
  const monthSource = options.monthValue ?? options.month;

  if (monthSource) {
    targetMonth = dayjs(monthSource);
  } else if (dayjs(options.now).isValid()) {
    targetMonth = dayjs(options.now).subtract(1, 'month');
  } else {
    targetMonth = dayjs().subtract(1, 'month');
  }

  const month = targetMonth.isValid() ? targetMonth : dayjs().subtract(1, 'month');

  return {
    startTime: month.startOf('month').format(LEAKAGE_CONTROL_SUMMARY_DATE_FORMAT),
    endTime: month.endOf('month').format(LEAKAGE_CONTROL_SUMMARY_DATE_FORMAT),
  };
}

export function buildLeakageControlModelFromSummary(summary = {}) {
  const averageLeakRateValue = parseFiniteNumber(summary?.averageLeakRate);
  const monthOnMonthValueValue = parseFiniteNumber(summary?.monthOnMonthValue);
  const yearOnYearValueValue = parseFiniteNumber(summary?.yearOnYearValue);

  if (
    averageLeakRateValue === undefined
    || monthOnMonthValueValue === undefined
    || yearOnYearValueValue === undefined
  ) {
    return normalizeLeakageControlModel();
  }

  const averageLeakRate = roundNumber(averageLeakRateValue);
  const monthOnMonthValue = roundNumber(monthOnMonthValueValue);
  const yearOnYearValue = roundNumber(yearOnYearValueValue);
  const monthOnMonthTrend = resolveCompareTrend(monthOnMonthValueValue);
  const yearOnYearTrend = resolveCompareTrend(yearOnYearValueValue);

  return normalizeLeakageControlModel({
    monthValue: summary?.statMonth || DEFAULT_LEAKAGE_CONTROL_MODEL.monthValue,
    yearValue: summary?.statMonth || DEFAULT_LEAKAGE_CONTROL_MODEL.yearValue,
    metric: {
      value: averageLeakRate,
    },
    compares: [
      {
        key: 'huanbi',
        label: '环比',
        value: monthOnMonthValue,
        trend: monthOnMonthTrend,
        type: 'huanbi',
      },
      {
        key: 'tongbi',
        label: '同比',
        value: yearOnYearValue,
        trend: yearOnYearTrend,
        type: 'tongbi',
      },
    ],
  });
}

function svgToDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    svg.replace(/\n+/g, '').replace(/\s{2,}/g, ' ').trim(),
  )}`;
}

export const LEAKAGE_CONTROL_TITLE_ICON = svgToDataUri(`
  <svg width="44" height="36" viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="leakageControlTitleIconFill" x1="5" y1="29" x2="25" y2="9" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#21D4FF"/>
        <stop offset="0.52" stop-color="#68B7FF"/>
        <stop offset="1" stop-color="#FFFFFF"/>
      </linearGradient>
      <filter id="leakageControlTitleGlow" x="-4" y="-2" width="42" height="39" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="2" result="blur"/>
      </filter>
    </defs>
    <g filter="url(#leakageControlTitleGlow)" opacity="0.45">
      <path d="M5.5 25.5C10.7 17.4 16.4 13.2 26.7 12.2C21.4 16.1 18.4 21.3 17.1 29.2C13.6 26.5 10.3 25.3 5.5 25.5Z" fill="#0DA0FF"/>
    </g>
    <path d="M4 25.5C10.1 16.2 17.2 11 29.5 9.8C22.2 14.7 17.8 21.5 16.4 31.2C12.9 27.9 9.6 26.1 4 25.5Z" fill="url(#leakageControlTitleIconFill)"/>
    <circle cx="40" cy="4" r="3" fill="#D1FFF2"/>
    <circle cx="32.5" cy="8.5" r="1.5" fill="#9CF4EB"/>
  </svg>
`);

export const LEAKAGE_CONTROL_HEADER_ICON = LEAKAGE_CONTROL_TITLE_ICON;

export const LEAKAGE_CONTROL_DONUT_IMAGES = {
  glow: leakageControlDonutGlow,
  outline: leakageControlDonutOutline,
  ring: leakageControlDonutRing,
  core: leakageControlDonutCore,
};

export const LEAKAGE_CONTROL_COMPARE_BG_IMAGES = {
  huanbi: {
    up: hbUpBg,
    down: hbDownBg,
  },
  tongbi: {
    up: tbUpBg,
    down: tbDownBg,
  },
};

export function resolveLeakageControlCompareBg(variant, item = {}) {
  const backgrounds = LEAKAGE_CONTROL_COMPARE_BG_IMAGES[variant];

  if (!backgrounds) {
    return null;
  }

  const numeric = parseFiniteNumber(item.value);

  if (numeric === undefined || numeric === 0) {
    return backgrounds.down;
  }

  return numeric < 0 ? backgrounds.down : backgrounds.up;
}

export function normalizeLeakageControlMonthValue(value) {
  if (!value) {
    return dayjs(LEAKAGE_CONTROL_DEFAULT_MONTH).startOf('month');
  }

  if (dayjs.isDayjs(value)) {
    return value.startOf('month');
  }

  const parsed = dayjs(value);
  return parsed.isValid()
    ? parsed.startOf('month')
    : dayjs(LEAKAGE_CONTROL_DEFAULT_MONTH).startOf('month');
}

export function normalizeLeakageControlYearValue(value) {
  return normalizeLeakageControlMonthValue(value);
}

function normalizeMetric(metric = {}) {
  return {
    ...DEFAULT_LEAKAGE_CONTROL_MODEL.metric,
    ...metric,
  };
}

function normalizeCompare(item = {}, fallback) {
  return normalizeLeakageControlCompare(item, fallback);
}

export function normalizeLeakageControlModel(model = {}) {
  const source = model && typeof model === 'object' ? model : {};
  const compares = Array.isArray(source.compares) ? source.compares : [];

  return {
    ...DEFAULT_LEAKAGE_CONTROL_MODEL,
    ...source,
    metric: normalizeMetric(source.metric),
    monthValue: source.monthValue ?? source.yearValue ?? DEFAULT_LEAKAGE_CONTROL_MODEL.monthValue,
    yearValue: source.yearValue ?? source.monthValue ?? DEFAULT_LEAKAGE_CONTROL_MODEL.yearValue,
    compares: [
      normalizeLeakageControlCompare(compares[0], DEFAULT_LEAKAGE_CONTROL_MODEL.compares[0]),
      normalizeLeakageControlCompare(compares[1], DEFAULT_LEAKAGE_CONTROL_MODEL.compares[1]),
    ],
  };
}
