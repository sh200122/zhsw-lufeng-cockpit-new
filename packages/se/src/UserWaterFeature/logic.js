import dayjs from 'dayjs';

const PLACEHOLDER = '-';
const NORMAL_BAR_COLOR = '#249AF8';
const HIGHLIGHT_BAR_COLOR = '#FFB737';
const MAX_BAR_COLOR = '#FD6865';
const MIN_BAR_COLOR = '#1FC678';
const COMPARE_BAR_COLOR = '#1FC678';
const STATUS_COLORS = {
  normal: '#2DED94',
  warning: '#FFB737',
  danger: '#FF6B6B',
};

export const USER_WATER_FEATURE_DEFAULT_MODE = 'allDay';

export const USER_WATER_FEATURE_MODE_ITEMS = [
  { key: 'allDay', label: '全日' },
  { key: 'night', label: '夜间' },
];

const MODE_FEATURE_TYPE_MAP = {
  allDay: 1,
  night: 2,
};

const MODE_DEFAULT_DAYS = {
  allDay: 90,
  night: 30,
};

function resolveMode(mode) {
  return mode === 'night' ? 'night' : USER_WATER_FEATURE_DEFAULT_MODE;
}

function toSafeNumber(value, fallback = 0) {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
}

function normalizeThresholdPercent(value) {
  const next = Number(value);
  if (!Number.isFinite(next) || next <= 0) {
    return null;
  }

  return next <= 1 ? next * 100 : next;
}

function computeYAxisMax(values = []) {
  const maxValue = values.reduce(
    (acc, item) => Math.max(acc, toSafeNumber(item, 0)),
    0,
  );

  if (maxValue <= 0) {
    return 1;
  }

  if (maxValue <= 1) {
    return Number((maxValue * 1.4).toFixed(2));
  }

  if (maxValue <= 10) {
    return Number((Math.ceil(maxValue * 12) / 10).toFixed(1));
  }

  if (maxValue <= 100) {
    return Math.ceil(maxValue * 1.2);
  }

  return Math.ceil((maxValue * 1.1) / 10) * 10;
}

function formatWaterValue(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return PLACEHOLDER;
  }

  return `${amount}吨`;
}

function resolveStatusColor(statusText = '') {
  const normalizedText = String(statusText).trim();

  if (!normalizedText || normalizedText === PLACEHOLDER) {
    return STATUS_COLORS.normal;
  }

  if (/欠费|停用|销户|异常/.test(normalizedText)) {
    return STATUS_COLORS.danger;
  }

  if (/预警|关注/.test(normalizedText)) {
    return STATUS_COLORS.warning;
  }

  return STATUS_COLORS.normal;
}

function buildStatus(statusText = PLACEHOLDER) {
  return {
    label: '用户状态',
    text: statusText || PLACEHOLDER,
    color: resolveStatusColor(statusText),
  };
}

function createDayAxis(rangeValue, mode = USER_WATER_FEATURE_DEFAULT_MODE) {
  const [startDateText, endDateText] = normalizeUserWaterFeatureRangeValue(
    rangeValue,
    mode,
  );
  const start = dayjs(startDateText).startOf('day');
  const end = dayjs(endDateText).startOf('day');
  const totalDays = Math.max(end.diff(start, 'day') + 1, 1);

  return Array.from({ length: totalDays }, (_, index) =>
    start.add(index, 'day').format('YYYY-MM-DD'),
  );
}

function formatAxisLabel(dateText) {
  const parsed = dayjs(dateText);
  if (!parsed.isValid()) {
    return dateText || '';
  }

  return parsed.format('MM-DD');
}

function buildAllDayChartData(axis, detail = {}) {
  const dataMap = new Map(
    (Array.isArray(detail?.dataList) ? detail.dataList : [])
      .filter((item) => item?.time)
      .map((item) => [dayjs(item.time).format('YYYY-MM-DD'), item]),
  );

  const hasData = dataMap.size > 0;
  const avgValue = hasData ? toSafeNumber(detail?.dayAvgWater) : 0;
  const maxValue = hasData ? toSafeNumber(detail?.maxDayWater) : 0;
  const minValue = hasData ? toSafeNumber(detail?.minDayWater) : 0;
  const values = [];
  const data = axis.map((dateText) => {
    const current = dataMap.get(dateText);
    const value = toSafeNumber(current?.value);
    const highlight = Boolean(current?.highlight);
    const isMax = hasData && Math.abs(value - maxValue) < 0.0001;
    const isMin = hasData && Math.abs(value - minValue) < 0.0001;
    values.push(value);

    const valueItem = {
      value,
      itemStyle: {
        color: isMax
          ? MAX_BAR_COLOR
          : isMin
            ? MIN_BAR_COLOR
            : highlight
              ? HIGHLIGHT_BAR_COLOR
              : NORMAL_BAR_COLOR,
      },
    };

    return {
      name: formatAxisLabel(dateText),
      value: valueItem,
      values: [valueItem],
    };
  });

  return {
    type: 'allDayBarChart',
    legendItems: [
      { key: 'waterUsage', label: '日用水量', color: NORMAL_BAR_COLOR, type: 'bar' },
      { key: 'maxDayWater', label: '最大日用水量', color: MAX_BAR_COLOR, type: 'bar' },
      { key: 'dayAvgWater', label: '日均用水量', color: HIGHLIGHT_BAR_COLOR, type: 'line' },
      { key: 'minDayWater', label: '最小日用水量', color: MIN_BAR_COLOR, type: 'bar' },
    ],
    lines: hasData
      ? [
          {
            name: '日均用水量',
            data: axis.map(() => avgValue),
            color: HIGHLIGHT_BAR_COLOR,
            smooth: false,
            lineWidth: 2,
          },
        ]
      : [],
    data,
    yAxisName: '(吨)',
    unit: '吨',
    yAxisMax: computeYAxisMax([...values, avgValue]),
    yAxisMin: 0,
  };
}

function buildNightChartData(axis, detail = {}) {
  const dataMap = new Map(
    (Array.isArray(detail?.dataList) ? detail.dataList : [])
      .filter((item) => item?.time)
      .map((item) => [dayjs(item.time).format('YYYY-MM-DD'), item]),
  );

  const thresholdPercent = normalizeThresholdPercent(
    detail?.nightCumulativeFlowRateThreshold,
  );
  const values = [];
  const data = axis.map((dateText) => {
    const current = dataMap.get(dateText);
    const nightMinValue = toSafeNumber(current?.nightMinValue);
    const dayAvgHour = toSafeNumber(current?.dayAvgHour);
    const ratioPercent =
      dayAvgHour > 0 ? (nightMinValue / dayAvgHour) * 100 : null;
    const highlight =
      thresholdPercent !== null && ratioPercent !== null
        ? ratioPercent > thresholdPercent
        : Boolean(current?.overThreshold ?? current?.highlight);

    values.push(nightMinValue, dayAvgHour);

    return {
      name: formatAxisLabel(dateText),
      values: [
        {
          value: nightMinValue,
          itemStyle: {
            color: highlight ? HIGHLIGHT_BAR_COLOR : NORMAL_BAR_COLOR,
          },
        },
        {
          value: dayAvgHour,
          itemStyle: {
            color: COMPARE_BAR_COLOR,
          },
        },
      ],
    };
  });

  return {
    legend: ['夜间最小流量', '日均小时流量'],
    colors: [NORMAL_BAR_COLOR, COMPARE_BAR_COLOR],
    series: [
      { key: 'nightMinValue', name: '夜间最小流量', color: NORMAL_BAR_COLOR },
      { key: 'dayAvgHour', name: '日均小时流量', color: COMPARE_BAR_COLOR },
    ],
    data,
    yAxisName: '(吨)',
    unit: '吨',
    yAxisMax: computeYAxisMax(values),
    yAxisMin: 0,
  };
}

function buildSummary(detail = {}) {
  return {
    status: buildStatus(detail?.waterUsageStatus || PLACEHOLDER),
    items: [
      {
        key: 'dayAvgWater',
        label: '日均用水量',
        value: formatWaterValue(detail?.dayAvgWater),
      },
      {
        key: 'maxDayWater',
        label: '最大日用水量',
        value: formatWaterValue(detail?.maxDayWater),
      },
      {
        key: 'minDayWater',
        label: '最小日用水量',
        value: formatWaterValue(detail?.minDayWater),
      },
    ],
  };
}

function buildModeModel(mode, rangeValue, detail = {}) {
  const axis = createDayAxis(rangeValue, mode);
  const summary = buildSummary(detail);
  const chart =
    mode === 'night'
      ? buildNightChartData(axis, detail)
      : buildAllDayChartData(axis, detail);

  return {
    summary,
    chart,
  };
}

function buildPreviewDetail(mode, rangeValue) {
  const axis = createDayAxis(rangeValue, mode);

  if (mode === 'night') {
    return {
      waterUsageStatus: '正常',
      dayAvgWater: '0.5',
      maxDayWater: '0.7',
      minDayWater: '0.2',
      dataList: axis.map((dateText, index) => ({
        time: dateText,
        nightMinValue: (0.01 + (index % 5) * 0.01).toFixed(2),
        dayAvgHour: (0.03 + (index % 4) * 0.01).toFixed(2),
        overThreshold: index % 6 === 0,
      })),
    };
  }

  return {
    waterUsageStatus: '正常',
    dayAvgWater: '1.5',
    maxDayWater: '2.3',
    minDayWater: '0.8',
    dataList: axis.map((dateText, index) => ({
      time: dateText,
      value: (0.8 + (index % 7) * 0.2).toFixed(1),
      highlight: index % 8 === 0 || index % 13 === 0,
    })),
  };
}

function cloneModeItems(items = USER_WATER_FEATURE_MODE_ITEMS) {
  return items.map((item) => ({ ...item }));
}

function cloneChartDataItems(data = []) {
  return Array.isArray(data)
    ? data.map((item) => ({
        ...item,
        value:
          item?.value && typeof item.value === 'object'
            ? {
                ...item.value,
                itemStyle: item.value.itemStyle
                  ? { ...item.value.itemStyle }
                  : item.value.itemStyle,
                label: item.value.label
                  ? { ...item.value.label }
                  : item.value.label,
              }
            : item.value,
        values: Array.isArray(item.values)
          ? item.values.map((value) =>
              value && typeof value === 'object'
                ? {
                    ...value,
                    itemStyle: value.itemStyle
                      ? { ...value.itemStyle }
                      : value.itemStyle,
                    label: value.label ? { ...value.label } : value.label,
                  }
                : value,
            )
          : [],
      }))
    : [];
}

function cloneModeData(modeData = {}) {
  return {
    summary: {
      status: { ...(modeData.summary?.status ?? buildStatus()) },
      items: Array.isArray(modeData.summary?.items)
        ? modeData.summary.items.map((item) => ({ ...item }))
        : [],
    },
    chart: {
      ...modeData.chart,
      legend: Array.isArray(modeData.chart?.legend)
        ? [...modeData.chart.legend]
        : [],
      colors: Array.isArray(modeData.chart?.colors)
        ? [...modeData.chart.colors]
        : [],
      series: Array.isArray(modeData.chart?.series)
        ? modeData.chart.series.map((item) => ({ ...item }))
        : [],
      legendItems: Array.isArray(modeData.chart?.legendItems)
        ? modeData.chart.legendItems.map((item) => ({ ...item }))
        : [],
      lines: Array.isArray(modeData.chart?.lines)
        ? modeData.chart.lines.map((item) => ({
            ...item,
            data: Array.isArray(item.data) ? [...item.data] : [],
          }))
        : [],
      data: cloneChartDataItems(modeData.chart?.data),
    },
  };
}

function mergeSummaryItems(baseItems = [], overrideItems = []) {
  if (!Array.isArray(overrideItems) || overrideItems.length === 0) {
    return baseItems.map((item) => ({ ...item }));
  }

  const overrideMap = new Map(
    overrideItems
      .filter(Boolean)
      .map((item, index) => [item.key ?? `__index_${index}`, item]),
  );

  return baseItems.map((item, index) => {
    const override =
      overrideMap.get(item.key ?? `__index_${index}`) ?? overrideItems[index];

    return override ? { ...item, ...override } : { ...item };
  });
}

function mergeMode(baseMode, overrideMode) {
  if (!overrideMode || typeof overrideMode !== 'object') {
    return cloneModeData(baseMode);
  }

  return {
    summary: {
      status: {
        ...baseMode.summary.status,
        ...(overrideMode.summary?.status ?? {}),
      },
      items: mergeSummaryItems(baseMode.summary.items, overrideMode.summary?.items),
    },
    chart: {
      ...baseMode.chart,
      ...(overrideMode.chart ?? {}),
      legend: Array.isArray(overrideMode.chart?.legend)
        ? [...overrideMode.chart.legend]
        : Array.isArray(baseMode.chart?.legend)
          ? [...baseMode.chart.legend]
          : [],
      colors: Array.isArray(overrideMode.chart?.colors)
        ? [...overrideMode.chart.colors]
        : Array.isArray(baseMode.chart?.colors)
          ? [...baseMode.chart.colors]
          : [],
      series: Array.isArray(overrideMode.chart?.series)
        ? overrideMode.chart.series.map((item) => ({ ...item }))
        : Array.isArray(baseMode.chart?.series)
          ? baseMode.chart.series.map((item) => ({ ...item }))
          : [],
      legendItems: Array.isArray(overrideMode.chart?.legendItems)
        ? overrideMode.chart.legendItems.map((item) => ({ ...item }))
        : Array.isArray(baseMode.chart?.legendItems)
          ? baseMode.chart.legendItems.map((item) => ({ ...item }))
          : [],
      lines: Array.isArray(overrideMode.chart?.lines)
        ? overrideMode.chart.lines.map((item) => ({
            ...item,
            data: Array.isArray(item.data) ? [...item.data] : [],
          }))
        : Array.isArray(baseMode.chart?.lines)
          ? baseMode.chart.lines.map((item) => ({
              ...item,
              data: Array.isArray(item.data) ? [...item.data] : [],
            }))
          : [],
      data: Array.isArray(overrideMode.chart?.data)
        ? cloneChartDataItems(overrideMode.chart.data)
        : cloneChartDataItems(baseMode.chart?.data),
    },
  };
}

export function getDefaultUserWaterFeatureRange(
  mode = USER_WATER_FEATURE_DEFAULT_MODE,
  now = dayjs(),
) {
  const resolvedMode = resolveMode(mode);
  const current = dayjs.isDayjs(now) ? now : dayjs(now);
  const end = current.subtract(1, 'day').startOf('day');
  const start = end.subtract(MODE_DEFAULT_DAYS[resolvedMode] - 1, 'day');

  return [start, end];
}

export function getDefaultUserWaterFeatureRangeValue(
  mode = USER_WATER_FEATURE_DEFAULT_MODE,
  now = dayjs(),
) {
  return getDefaultUserWaterFeatureRange(mode, now).map((item) =>
    item.format('YYYY-MM-DD'),
  );
}

export function normalizeUserWaterFeatureRangeValue(
  rangeValue,
  mode = USER_WATER_FEATURE_DEFAULT_MODE,
) {
  if (!Array.isArray(rangeValue) || rangeValue.length !== 2) {
    return getDefaultUserWaterFeatureRangeValue(mode);
  }

  const [rawStart, rawEnd] = rangeValue;
  const start = dayjs.isDayjs(rawStart)
    ? rawStart.startOf('day')
    : dayjs(rawStart).startOf('day');
  const end = dayjs.isDayjs(rawEnd)
    ? rawEnd.startOf('day')
    : dayjs(rawEnd).startOf('day');

  if (!start.isValid() || !end.isValid()) {
    return getDefaultUserWaterFeatureRangeValue(mode);
  }

  if (start.isAfter(end, 'day')) {
    return [end.format('YYYY-MM-DD'), start.format('YYYY-MM-DD')];
  }

  return [start.format('YYYY-MM-DD'), end.format('YYYY-MM-DD')];
}

export function buildUserWaterFeatureRequestParams({
  mode = USER_WATER_FEATURE_DEFAULT_MODE,
  rangeValue,
  userId,
  tenantId,
} = {}) {
  const resolvedMode = resolveMode(mode);
  const [startDateText, endDateText] = normalizeUserWaterFeatureRangeValue(
    rangeValue,
    resolvedMode,
  );

  return {
    tenantId,
    userId: userId ? String(userId) : undefined,
    featureType: MODE_FEATURE_TYPE_MAP[resolvedMode],
    startDate: dayjs(startDateText).startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endDate: dayjs(endDateText).endOf('day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

export function buildUserWaterFeaturePreviewModel(
  rangeValue = getDefaultUserWaterFeatureRangeValue(),
) {
  const normalizedRangeValue = normalizeUserWaterFeatureRangeValue(
    rangeValue,
    USER_WATER_FEATURE_DEFAULT_MODE,
  );

  return {
    title: '用水特征',
    rangeValue: normalizedRangeValue,
    defaultActiveMode: USER_WATER_FEATURE_DEFAULT_MODE,
    modeItems: cloneModeItems(),
    modes: {
      allDay: buildModeModel(
        'allDay',
        normalizedRangeValue,
        buildPreviewDetail('allDay', normalizedRangeValue),
      ),
      night: buildModeModel(
        'night',
        getDefaultUserWaterFeatureRangeValue('night'),
        buildPreviewDetail('night', getDefaultUserWaterFeatureRangeValue('night')),
      ),
    },
  };
}

export function buildUserWaterFeatureRemoteModel({
  mode = USER_WATER_FEATURE_DEFAULT_MODE,
  rangeValue,
  detail,
} = {}) {
  const resolvedMode = resolveMode(mode);
  const normalizedRangeValue = normalizeUserWaterFeatureRangeValue(
    rangeValue,
    resolvedMode,
  );

  return {
    title: '用水特征',
    rangeValue: normalizedRangeValue,
    defaultActiveMode: resolvedMode,
    modeItems: cloneModeItems(),
    modes: {
      allDay: buildModeModel(
        'allDay',
        resolvedMode === 'allDay'
          ? normalizedRangeValue
          : getDefaultUserWaterFeatureRangeValue('allDay'),
        resolvedMode === 'allDay' ? detail : undefined,
      ),
      night: buildModeModel(
        'night',
        resolvedMode === 'night'
          ? normalizedRangeValue
          : getDefaultUserWaterFeatureRangeValue('night'),
        resolvedMode === 'night' ? detail : undefined,
      ),
    },
  };
}

export function buildUserWaterFeatureEmptyModel({
  mode = USER_WATER_FEATURE_DEFAULT_MODE,
  rangeValue,
} = {}) {
  return buildUserWaterFeatureRemoteModel({
    mode,
    rangeValue,
    detail: {
      waterUsageStatus: PLACEHOLDER,
      dayAvgWater: PLACEHOLDER,
      maxDayWater: PLACEHOLDER,
      minDayWater: PLACEHOLDER,
      dataList: [],
    },
  });
}

export function getUserWaterFeatureModel(model) {
  const previewModel = buildUserWaterFeaturePreviewModel();

  if (!model || typeof model !== 'object') {
    return previewModel;
  }

  const defaultActiveMode = resolveMode(
    model.defaultActiveMode || previewModel.defaultActiveMode,
  );

  return {
    title: model.title || previewModel.title,
    rangeValue: normalizeUserWaterFeatureRangeValue(
      model.rangeValue || previewModel.rangeValue,
      defaultActiveMode,
    ),
    defaultActiveMode,
    modeItems: cloneModeItems(model.modeItems || previewModel.modeItems),
    modes: {
      allDay: mergeMode(previewModel.modes.allDay, model.modes?.allDay),
      night: mergeMode(previewModel.modes.night, model.modes?.night),
    },
  };
}
