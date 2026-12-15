import dayjs from 'dayjs';

export const WATER_SALES_TREND_SIZE = {
  width: 984,
  height: 329,
};

export const WATER_SALES_TREND_MAX_MONTHS = 12;

export const WATER_SALES_TREND_SERIES = [
  { name: '去年同期售水量', key: 'lastYearWaterYield', color: '#4d74ff', unit: '万吨', type: 'bar', barWidth: 20 },
  { name: '月售水量', key: 'monthWaterYield', color: '#16c7ff', unit: '万吨', type: 'bar', barWidth: 20 },
  { name: '回收率', key: 'recoveryRate', color: '#f0c35a', unit: '%', type: 'line', smooth: true, lineWidth: 2 },
  { name: '抄见率', key: 'meterReadingRate', color: '#47f0a0', unit: '%', type: 'line', smooth: true, lineWidth: 2 },
];

export const WATER_SALES_TREND_LEGEND = WATER_SALES_TREND_SERIES.map((item) => item.name);

export const WATER_SALES_TREND_CHART_UNIT_CONFIG = {
  yAxisName: '(万吨)',
  yAxisNameRight: '(%)',
  unit: '万吨',
  rightUnit: '%',
};

export const WATER_SALES_TREND_MODEL = {
  title: '售水量趋势',
  dateRangeText: '',
  chartData: [],
};

let unsupportedValueId = 0;
const unsupportedObjectIds = new WeakMap();
const unsupportedSymbolIds = new Map();

function getUnsupportedObjectId(value) {
  if (!unsupportedObjectIds.has(value)) {
    unsupportedValueId += 1;
    unsupportedObjectIds.set(value, unsupportedValueId);
  }

  return unsupportedObjectIds.get(value);
}

function getUnsupportedSymbolId(value) {
  if (!unsupportedSymbolIds.has(value)) {
    unsupportedValueId += 1;
    unsupportedSymbolIds.set(value, unsupportedValueId);
  }

  return unsupportedSymbolIds.get(value);
}

function getUnsupportedObjectName(value) {
  try {
    return value?.constructor?.name || 'Object';
  } catch (error) {
    return 'Object';
  }
}

function getUnsupportedKeyFingerprint(key) {
  if (typeof key === 'symbol') {
    const globalKey = typeof Symbol.keyFor === 'function' ? Symbol.keyFor(key) : undefined;
    return ['symbolKey', globalKey !== undefined ? globalKey : ['local', key.description || null, getUnsupportedSymbolId(key)]];
  }

  return ['key', String(key)];
}

function toNumber(value, fallback = null) {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return fallback;
  }

  const rawValue = typeof value === 'string' ? value.trim() : value;
  if (rawValue === '' || rawValue === null || rawValue === undefined) {
    return fallback;
  }

  const next = Number(rawValue);
  return Number.isFinite(next) ? next : fallback;
}

function isValidTrendMonth(month) {
  if (typeof month !== 'string' || !/^\d{4}-(?:0[1-9]|1[0-2])$/.test(month)) {
    return false;
  }

  return dayjs(`${month}-01`).isValid();
}

function mergeNumber(current, next, mergeMode) {
  const normalizedNext = toNumber(next);
  if (normalizedNext === null) {
    return current;
  }

  if (mergeMode === 'replace') {
    return { sum: normalizedNext, count: 1 };
  }

  if (!current) {
    return { sum: normalizedNext, count: 1 };
  }

  return {
    sum: current.sum + normalizedNext,
    count: current.count + 1,
  };
}

function getMergedNumber(value, mergeMode) {
  if (!value || value.count === 0) {
    return null;
  }

  return mergeMode === 'average' ? value.sum / value.count : value.sum;
}

function toTenThousandTon(value) {
  const normalizedValue = toNumber(value);
  return normalizedValue === null ? null : Number((normalizedValue / 10000).toFixed(6));
}

function toRangeDay(value, applyBoundary) {
  if (value === null || value === undefined || value === '') {
    return dayjs('');
  }

  if (typeof value === 'string') {
    const text = value.trim();
    const normalizedText = /^\d{4}-(?:0[1-9]|1[0-2])$/.test(text)
      ? `${text}-01`
      : text;

    const datePrefixMatch = /^(\d{4}-\d{2}-\d{2})(?:$|[T\s])/.exec(normalizedText);
    if (datePrefixMatch) {
      const next = dayjs(datePrefixMatch[1]);
      if (next.format('YYYY-MM-DD') !== datePrefixMatch[1]) {
        return dayjs('');
      }

      return applyBoundary(next);
    }

    return dayjs('');
  }

  const next = dayjs(value);
  return next.isValid() ? applyBoundary(next) : next;
}

function formatMonthName(month) {
  const day = dayjs(`${month}-01`);
  return day.isValid() ? `${day.format('M')}月` : month;
}

export function getDefaultWaterSalesTrendRange(now = dayjs()) {
  const end = dayjs(now).subtract(1, 'month').startOf('month');
  return [end.subtract(WATER_SALES_TREND_MAX_MONTHS - 1, 'month'), end];
}

export function normalizeWaterSalesTrendRange(rangeValue, now = dayjs()) {
  const [start, end] = Array.isArray(rangeValue) && rangeValue.length === 2
    ? rangeValue
    : getDefaultWaterSalesTrendRange(now);
  const startDay = toRangeDay(start, (day) => day.startOf('month'));
  const endDay = toRangeDay(end, (day) => day.startOf('month'));
  const defaultRange = getDefaultWaterSalesTrendRange(now);
  const normalizedStart = startDay.isValid()
    ? startDay
    : defaultRange[0].startOf('month');
  const normalizedEnd = endDay.isValid()
    ? endDay
    : defaultRange[1].startOf('month');

  const [orderedStart, orderedEnd] = normalizedStart.isAfter(normalizedEnd)
    ? [normalizedEnd.startOf('month'), normalizedStart.endOf('month')]
    : [normalizedStart, normalizedEnd];
  const latestMonth = dayjs(now).subtract(1, 'month').startOf('month');
  const cappedEnd = orderedEnd.isAfter(latestMonth) ? latestMonth : orderedEnd.startOf('month');
  const boundedStart = orderedStart.isAfter(cappedEnd) ? cappedEnd : orderedStart.startOf('month');
  const minAllowedStart = cappedEnd.subtract(WATER_SALES_TREND_MAX_MONTHS - 1, 'month');
  const safeStart = boundedStart.isBefore(minAllowedStart) ? minAllowedStart : boundedStart;

  return [safeStart.startOf('month'), cappedEnd.startOf('month')];
}

export function buildWaterSalesTrendRequestParams(rangeValue, extraParams = {}, now = dayjs()) {
  const [safeStart, safeEndMonth] = normalizeWaterSalesTrendRange(rangeValue, now);
  const safeEnd = safeEndMonth.endOf('month');
  const trendMonths = safeEnd.startOf('month').diff(safeStart.startOf('month'), 'month') + 1;

  return {
    ...extraParams,
    startTime: safeStart.format('YYYY-MM-DD HH:mm:ss'),
    endTime: safeEnd.format('YYYY-MM-DD HH:mm:ss'),
    trendMonths,
  };
}

export function normalizeWaterSalesTrendModel(data) {
  if (!data || typeof data !== 'object') {
    return {
      title: WATER_SALES_TREND_MODEL.title,
      dateRangeText: '',
      chartData: [],
    };
  }

  const trend = Array.isArray(data.trend) ? data.trend : [];
  const mergedTrend = Array.from(
    trend
      .filter((item) => item && typeof item === 'object' && isValidTrendMonth(item.month))
      .reduce((result, item) => {
        const current = result.get(item.month) || { month: item.month };
        result.set(item.month, {
          month: item.month,
          lastYearWaterYield: mergeNumber(current.lastYearWaterYield, item.lastYearWaterYield, 'sum'),
          monthWaterYield: mergeNumber(current.monthWaterYield, item.monthWaterYield, 'sum'),
          recoveryRate: mergeNumber(current.recoveryRate, item.recoveryRate, 'average'),
          meterReadingRate: mergeNumber(current.meterReadingRate, item.meterReadingRate, 'average'),
        });
        return result;
      }, new Map())
      .values(),
  );

  return {
    title: WATER_SALES_TREND_MODEL.title,
    dateRangeText: data.dateRangeText || '',
    chartData: mergedTrend
      .sort((a, b) => dayjs(`${a.month}-01`).valueOf() - dayjs(`${b.month}-01`).valueOf())
      .map((item) => ({
        name: formatMonthName(item.month),
        lastYearWaterYield: toTenThousandTon(getMergedNumber(item.lastYearWaterYield, 'sum')),
        monthWaterYield: toTenThousandTon(getMergedNumber(item.monthWaterYield, 'sum')),
        recoveryRate: getMergedNumber(item.recoveryRate, 'average'),
        meterReadingRate: getMergedNumber(item.meterReadingRate, 'average'),
      })),
  };
}

export function selectWaterSalesTrendSourceModel({
  allowStale = false,
  model,
  modelProvided,
  remoteModel,
  requestKey,
} = {}) {
  if (modelProvided) {
    return model;
  }

  if (!allowStale && remoteModel?.requestKey !== requestKey) {
    return null;
  }

  return remoteModel?.data ?? null;
}

export function hasWaterSalesTrendData(model) {
  const chartData = Array.isArray(model?.chartData) ? model.chartData : [];
  return chartData.some((item) =>
    toNumber(item.lastYearWaterYield) !== null ||
    toNumber(item.monthWaterYield) !== null ||
    toNumber(item.recoveryRate) !== null ||
    toNumber(item.meterReadingRate) !== null,
  );
}

export function selectActiveWaterSalesTrendRemoteModel({
  modelProvided,
  remoteModel,
  requestKey,
} = {}) {
  if (modelProvided || remoteModel?.requestKey !== requestKey) {
    return null;
  }

  return remoteModel;
}

export function getWaterSalesTrendDisplayState({
  activeRemoteModel,
  failedRequestKey,
  loading,
  modelProvided,
  requestKey,
  viewModel,
} = {}) {
  const hasData = hasWaterSalesTrendData(viewModel);
  const failed = !modelProvided && requestKey !== undefined && failedRequestKey === requestKey;
  const showLoading = !modelProvided && !hasData && loading;

  return {
    failed,
    showLoading,
    isEmpty: !hasData && (failed || !showLoading),
  };
}

export function createWaterSalesTrendRequestKey(params = {}) {
  const ancestors = new WeakSet();
  const tagValue = (type, value = null) => ['WaterSalesTrendValue', type, value];
  const compareText = (left, right) => (left < right ? -1 : (left > right ? 1 : 0));

  const getSymbolId = (value) => {
    const globalKey = typeof Symbol.keyFor === 'function' ? Symbol.keyFor(value) : undefined;
    if (globalKey !== undefined) {
      return { kind: 'global', key: globalKey };
    }

    return { kind: 'local', description: value.description || null, unsupported: true };
  };

  const normalizeOwnProperties = (value, ownKeys) => {
    const sortedKeys = ownKeys
      .sort((left, right) => compareText(`${typeof left}:${String(left)}`, `${typeof right}:${String(right)}`));
    const hasSymbolKeys = sortedKeys.some((itemKey) => typeof itemKey === 'symbol');

    if (hasSymbolKeys) {
      const normalizedProperties = sortedKeys.reduce((result, itemKey) => {
        if (typeof itemKey === 'symbol') {
          const symbolId = getSymbolId(itemKey);
          if (symbolId.kind === 'local') {
            throw new TypeError('createWaterSalesTrendRequestKey does not support local Symbol keys');
          }

          result.__symbolKeys.push([symbolId, normalize(value[itemKey])]);
          return result;
        }

        result.__stringKeys.push([itemKey, normalize(value[itemKey])]);
        return result;
      }, { __stringKeys: [], __symbolKeys: [] });

      return tagValue('ObjectWithSymbols', normalizedProperties);
    }

    return sortedKeys.reduce((result, itemKey) => {
        result[itemKey] = normalize(value[itemKey]);
        return result;
      }, Object.create(null));
  };

  const normalize = (value) => {
    if (value === undefined) {
      return tagValue('Undefined');
    }

    if (typeof value === 'function') {
      throw new TypeError('createWaterSalesTrendRequestKey does not support function values');
    }

    if (typeof value === 'symbol') {
      const symbolId = getSymbolId(value);
      if (symbolId.kind === 'local') {
        throw new TypeError('createWaterSalesTrendRequestKey does not support local Symbol values');
      }

      return tagValue('Symbol', symbolId);
    }

    if (typeof value === 'bigint') {
      return tagValue('BigInt', value.toString());
    }

    if (typeof value === 'number') {
      if (Object.is(value, -0)) {
        return tagValue('Number', '-0');
      }

      return Number.isFinite(value) ? value : tagValue('Number', String(value));
    }

    if (value === null || typeof value !== 'object') {
      return value;
    }

    if (value instanceof Date) {
      return Number.isFinite(value.getTime())
        ? tagValue('Date', value.toISOString())
        : tagValue('Date');
    }

    if (value instanceof RegExp) {
      return tagValue('RegExp', value.toString());
    }

    if (value instanceof Error) {
      return tagValue('Error', {
        name: value.name || 'Error',
        message: value.message || '',
      });
    }

    if (ancestors.has(value)) {
      throw new TypeError('createWaterSalesTrendRequestKey does not support circular references');
    }
    ancestors.add(value);

    try {
      if (typeof value.toJSON === 'function') {
        return normalize(value.toJSON());
      }

      if (Array.isArray(value)) {
        return tagValue(
          'Array',
          Array.from({ length: value.length }, (_, index) => (
            Object.prototype.hasOwnProperty.call(value, index)
              ? normalize(value[index])
              : tagValue('ArrayHole')
          )),
        );
      }

      if (value instanceof Map) {
        return tagValue(
          'Map',
          Array.from(value.entries())
            .map(([entryKey, entryValue]) => [
              normalize(entryKey),
              normalize(entryValue),
            ])
            .sort((left, right) => compareText(JSON.stringify(left[0]), JSON.stringify(right[0]))),
        );
      }

      if (value instanceof Set) {
        return tagValue(
          'Set',
          Array.from(value.values())
            .map((item) => normalize(item))
            .sort((left, right) => compareText(JSON.stringify(left), JSON.stringify(right))),
        );
      }

      if (typeof URLSearchParams !== 'undefined' && value instanceof URLSearchParams) {
        return tagValue(
          'URLSearchParams',
          Array.from(value.entries())
            .sort(([leftKey, leftValue], [rightKey, rightValue]) => {
              const keyCompare = compareText(leftKey, rightKey);
              return keyCompare !== 0 ? keyCompare : compareText(leftValue, rightValue);
            }),
        );
      }

      const prototype = Object.getPrototypeOf(value);
      if (prototype !== Object.prototype && prototype !== null) {
        const ownKeys = Reflect.ownKeys(value);
        if (ownKeys.length > 0) {
          return tagValue(value.constructor?.name || 'Object', normalizeOwnProperties(value, ownKeys));
        }

        throw new TypeError(
          `createWaterSalesTrendRequestKey does not support opaque ${value.constructor?.name || 'custom'} objects`,
        );
      }

      return normalizeOwnProperties(value, Reflect.ownKeys(value));
    } finally {
      ancestors.delete(value);
    }
  };

  return JSON.stringify(normalize(params));
}

function createUnsupportedParamsFingerprint(value) {
  const seen = new WeakSet();
  const normalize = (input) => {
    if (typeof input === 'symbol') {
      return ['symbol', Symbol.keyFor(input) || ['local', input.description || null, getUnsupportedSymbolId(input)]];
    }

    if (typeof input === 'function') {
      return ['function', input.name || null, input.length, String(input), getUnsupportedObjectId(input)];
    }

    if (typeof input === 'number') {
      if (Object.is(input, -0)) {
        return ['number', '-0'];
      }

      return Number.isFinite(input) ? ['number', input] : ['number', String(input)];
    }

    if (input === null || typeof input !== 'object') {
      return [typeof input, String(input)];
    }

    if (seen.has(input)) {
      return ['Circular', getUnsupportedObjectName(input), getUnsupportedObjectId(input)];
    }

    seen.add(input);
    try {
      if (Array.isArray(input)) {
        return [
          'Array',
          Array.from({ length: input.length }, (_, index) => (
            Object.prototype.hasOwnProperty.call(input, index)
              ? normalize(input[index])
              : ['ArrayHole']
          )),
        ];
      }

      let ownKeys;
      try {
        ownKeys = Reflect.ownKeys(input);
      } catch (ownKeysError) {
        const ownKeysErrorName = ownKeysError instanceof Error ? ownKeysError.name : 'Error';
        const ownKeysErrorMessage = ownKeysError instanceof Error ? ownKeysError.message : String(ownKeysError);
        return [
          'UnreadableObject',
          ownKeysErrorName,
          ownKeysErrorMessage,
          getUnsupportedObjectId(input),
        ];
      }

      ownKeys = ownKeys.sort((left, right) => {
        const leftText = JSON.stringify(getUnsupportedKeyFingerprint(left));
        const rightText = JSON.stringify(getUnsupportedKeyFingerprint(right));
        return leftText < rightText ? -1 : leftText > rightText ? 1 : 0;
      });
      let hasUnreadableProperty = false;
      const entries = ownKeys.map((key) => {
        try {
          return [getUnsupportedKeyFingerprint(key), normalize(input[key])];
        } catch (propertyError) {
          hasUnreadableProperty = true;
          const propertyErrorName = propertyError instanceof Error ? propertyError.name : 'Error';
          const propertyErrorMessage = propertyError instanceof Error ? propertyError.message : String(propertyError);
          return [getUnsupportedKeyFingerprint(key), ['UnreadableProperty', propertyErrorName, propertyErrorMessage]];
        }
      });
      let prototype;
      try {
        prototype = Object.getPrototypeOf(input);
      } catch (prototypeError) {
        prototype = null;
        hasUnreadableProperty = true;
      }
      const shouldIncludeId = (prototype !== Object.prototype && prototype !== null && ownKeys.length === 0)
        || hasUnreadableProperty;
      return [getUnsupportedObjectName(input), entries, shouldIncludeId ? getUnsupportedObjectId(input) : null];
    } finally {
      seen.delete(input);
    }
  };

  return normalize(value);
}

export function createSafeWaterSalesTrendRequestKey(params = {}) {
  try {
    return {
      requestKey: createWaterSalesTrendRequestKey(params),
      requestKeyError: null,
    };
  } catch (error) {
    const errorName = error instanceof Error ? error.name : 'Error';
    const errorMessage = error instanceof Error ? error.message : String(error);

    return {
      requestKey: JSON.stringify([
        'WaterSalesTrendValue',
        'UnsupportedParams',
        errorName,
        errorMessage,
        createUnsupportedParamsFingerprint(params),
      ]),
      requestKeyError: error,
    };
  }
}
