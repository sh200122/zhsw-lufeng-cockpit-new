import dayjs from 'dayjs';

const PLACEHOLDER = '-';
const NORMAL_BAR_COLOR = '#249AF8';
const ARREARS_BAR_COLOR = '#FFB737';
const STATUS_COLORS = {
  normal: '#2DED94',
  warning: '#FFB737',
  danger: '#FF6B6B',
};

export function getDefaultUserPerformanceBehaviorRange(now = dayjs()) {
  const currentMonth = dayjs.isDayjs(now) ? now.startOf('month') : dayjs(now).startOf('month');

  return [currentMonth.subtract(11, 'month'), currentMonth];
}

export function getDefaultUserPerformanceBehaviorRangeValue(now = dayjs()) {
  return getDefaultUserPerformanceBehaviorRange(now).map((item) => item.format('YYYY-MM-01'));
}

export function normalizeUserPerformanceBehaviorRangeValue(rangeValue) {
  if (!Array.isArray(rangeValue) || rangeValue.length !== 2) {
    return getDefaultUserPerformanceBehaviorRangeValue();
  }

  const [rawStart, rawEnd] = rangeValue;
  const start = dayjs.isDayjs(rawStart) ? rawStart.startOf('month') : dayjs(rawStart).startOf('month');
  const end = dayjs.isDayjs(rawEnd) ? rawEnd.startOf('month') : dayjs(rawEnd).startOf('month');

  if (!start.isValid() || !end.isValid()) {
    return getDefaultUserPerformanceBehaviorRangeValue();
  }

  if (start.isAfter(end, 'month')) {
    return [end.format('YYYY-MM-01'), start.format('YYYY-MM-01')];
  }

  return [start.format('YYYY-MM-01'), end.format('YYYY-MM-01')];
}

export function buildUserPerformanceBehaviorRequestParams(rangeValue, userId) {
  const [startMonth, endMonth] = normalizeUserPerformanceBehaviorRangeValue(rangeValue);
  const startTime = dayjs(startMonth).startOf('month');
  const endTime = dayjs(endMonth).endOf('month');

  return {
    userIds: userId ? [String(userId)] : [],
    startTime: startTime.format('YYYY-MM-DD HH:mm:ss'),
    endTime: endTime.format('YYYY-MM-DD HH:mm:ss'),
  };
}

export function buildUserPerformanceBehaviorSummaryRequestParams(userId, now = dayjs()) {
  const previousMonth = (dayjs.isDayjs(now) ? now : dayjs(now)).subtract(1, 'month');

  return {
    userIds: userId ? [String(userId)] : [],
    startTime: previousMonth.startOf('month').format('YYYY-MM-DD HH:mm:ss'),
    endTime: previousMonth.endOf('month').format('YYYY-MM-DD HH:mm:ss'),
  };
}

function toSafeNumber(value, fallback = 0) {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
}

function formatMoney(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return PLACEHOLDER;
  }

  return `${amount.toFixed(2)}元`;
}

function formatPeriods(value) {
  const count = Number(value);
  if (!Number.isFinite(count)) {
    return PLACEHOLDER;
  }

  return `${count}期`;
}

function formatDateTime(value) {
  if (!value) {
    return PLACEHOLDER;
  }

  const parsed = dayjs(value);
  if (!parsed.isValid()) {
    return PLACEHOLDER;
  }

  return parsed.format('YYYY-MM-DD HH:mm:ss');
}

function resolveStatusColor(detail = {}) {
  const statusText =
    typeof detail === 'string'
      ? detail
      : detail?.accountStatusStr ?? detail?.accountStatus ?? '';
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

function createMonthAxis(rangeValue) {
  const [startMonth, endMonth] = normalizeUserPerformanceBehaviorRangeValue(rangeValue);
  const start = dayjs(startMonth).startOf('month');
  const end = dayjs(endMonth).startOf('month');
  const totalMonths = Math.max(end.diff(start, 'month') + 1, 1);

  return Array.from({ length: totalMonths }, (_, index) => start.add(index, 'month').format('YYYY-MM'));
}

function formatMonthAxisLabel(month) {
  if (!month) {
    return '';
  }

  return String(month);
}

function normalizeStatisticsRows(rows) {
  return Array.isArray(rows) ? rows : [];
}

function buildStatisticsMonthMap(rows) {
  return normalizeStatisticsRows(rows).reduce((acc, item) => {
    const monthValue = item?.time ? dayjs(item.time) : null;
    if (!monthValue?.isValid?.()) {
      return acc;
    }

    acc.set(monthValue.format('YYYY-MM'), item);
    return acc;
  }, new Map());
}

function isArrearsMonth(item = {}) {
  return toSafeNumber(item?.shouldReceiveFee) - toSafeNumber(item?.realReceiveFee) > 0.0001;
}

function resolveWaterUsageRecordTimeValue(record = {}) {
  return Math.max(
    dayjs(record?.pushTime).valueOf() || Number.NEGATIVE_INFINITY,
    dayjs(record?.feeDate).valueOf() || Number.NEGATIVE_INFINITY,
    dayjs(record?.feeMonth).valueOf() || Number.NEGATIVE_INFINITY,
  );
}

function resolvePaymentRecordTimeValue(record = {}) {
  return Math.max(
    dayjs(record?.pushTime).valueOf() || Number.NEGATIVE_INFINITY,
    dayjs(record?.incomeAndExpenditureTime).valueOf() || Number.NEGATIVE_INFINITY,
  );
}

function resolveLatestUserStatus(waterUsageRecords = []) {
  if (!Array.isArray(waterUsageRecords) || waterUsageRecords.length === 0) {
    return PLACEHOLDER;
  }

  const sorted = [...waterUsageRecords].sort(
    (prev, next) => resolveWaterUsageRecordTimeValue(next) - resolveWaterUsageRecordTimeValue(prev),
  );
  const latest = sorted.find((item) => String(item?.userStatus ?? '').trim());

  return latest?.userStatus ? String(latest.userStatus).trim() : PLACEHOLDER;
}

function resolveLatestAccountBalance(paymentRecords = []) {
  if (!Array.isArray(paymentRecords) || paymentRecords.length === 0) {
    return null;
  }

  const sorted = [...paymentRecords].sort(
    (prev, next) => resolvePaymentRecordTimeValue(next) - resolvePaymentRecordTimeValue(prev),
  );

  const latest = sorted.find((item) => Number.isFinite(Number(item?.accountBalance)));
  return latest ? Number(latest.accountBalance) : null;
}

function resolveLatestUpdateTime(waterUsageRecords = [], paymentRecords = []) {
  const candidateTimes = [];

  normalizeStatisticsRows(waterUsageRecords).forEach((item) => {
    if (item?.pushTime) {
      candidateTimes.push(item.pushTime);
    }
    if (item?.feeDate) {
      candidateTimes.push(item.feeDate);
    }
    if (item?.feeMonth) {
      candidateTimes.push(item.feeMonth);
    }
  });

  normalizeStatisticsRows(paymentRecords).forEach((item) => {
    if (item?.pushTime) {
      candidateTimes.push(item.pushTime);
    }
    if (item?.incomeAndExpenditureTime) {
      candidateTimes.push(item.incomeAndExpenditureTime);
    }
  });

  const latest = candidateTimes.reduce((acc, item) => {
    const current = dayjs(item);
    if (!current.isValid()) {
      return acc;
    }

    if (!acc) {
      return current;
    }

    return current.isAfter(acc) ? current : acc;
  }, null);

  return latest ? latest.format('YYYY-MM-DD HH:mm:ss') : PLACEHOLDER;
}

function computeYAxisMax(values) {
  const maxValue = values.reduce((acc, item) => Math.max(acc, toSafeNumber(item, 0)), 0);

  if (maxValue <= 0) {
    return 1;
  }

  if (maxValue <= 10) {
    return Math.max(1, Math.ceil(maxValue * 12) / 10);
  }

  if (maxValue <= 100) {
    return Math.ceil(maxValue * 1.2);
  }

  return Math.ceil((maxValue * 1.1) / 10) * 10;
}

function cloneChartData(data) {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.map((item) => ({
    ...item,
    values: Array.isArray(item.values)
      ? item.values.map((value) => {
        if (value && typeof value === 'object') {
          return {
            ...value,
            itemStyle: value.itemStyle ? { ...value.itemStyle } : value.itemStyle,
          };
        }
        return value;
      })
      : [],
  }));
}

function mergeSummaryItems(baseItems, overrideItems) {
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

function buildPreviewChartData(rangeValue) {
  const months = createMonthAxis(rangeValue);
  const previewValues = [182, 236, 198, 255, 207, 286, 231, 268, 219, 304, 242, 278];

  return months.map((month, index) => ({
    name: formatMonthAxisLabel(month),
    values: [
      {
        value: previewValues[index] ?? previewValues[previewValues.length - 1],
        itemStyle: {
          color: index === 3 || index === 9 ? ARREARS_BAR_COLOR : NORMAL_BAR_COLOR,
        },
      },
    ],
  }));
}

export function buildUserPerformanceBehaviorPreviewModel(rangeValue = getDefaultUserPerformanceBehaviorRangeValue()) {
  const normalizedRangeValue = normalizeUserPerformanceBehaviorRangeValue(rangeValue);
  const chartData = buildPreviewChartData(normalizedRangeValue);

  return {
    title: '履约行为',
    rangeValue: normalizedRangeValue,
    summary: {
      status: {
        label: '用户状态',
        text: '正常',
        color: STATUS_COLORS.normal,
      },
      items: [
        { key: 'arrearsAmount', label: '欠费金额', value: '286.40元' },
        { key: 'arrearsPeriods', label: '欠费期数', value: '2期' },
        { key: 'accountBalance', label: '账户余额', value: '88.60元' },
        { key: 'latestUpdateTime', label: '最近更新时间', value: '2026-07-05 10:00:00' },
      ],
    },
    chart: {
      data: chartData,
      series: [{ key: 'waterFee', name: '水费', color: NORMAL_BAR_COLOR }],
      yAxisName: '(元)',
      unit: '元',
      yAxisMax: computeYAxisMax(chartData.map((item) => item?.values?.[0]?.value ?? item?.values?.[0])),
      yAxisMin: 0,
    },
  };
}

export function buildUserPerformanceBehaviorRemoteModel({
  rangeValue,
  statisticsList,
  waterUsageRecords,
  summaryPaymentRecords,
} = {}) {
  const normalizedRangeValue = normalizeUserPerformanceBehaviorRangeValue(rangeValue);
  const months = createMonthAxis(normalizedRangeValue);
  const statisticsMap = buildStatisticsMonthMap(statisticsList);
  const chartData = months.map((month) => {
    const current = statisticsMap.get(month);
    const monthFee = toSafeNumber(current?.shouldReceiveFee);
    const arrears = isArrearsMonth(current);

    return {
      name: formatMonthAxisLabel(month),
      values: [
        {
          value: monthFee,
          itemStyle: {
            color: arrears ? ARREARS_BAR_COLOR : NORMAL_BAR_COLOR,
          },
        },
      ],
    };
  });

  const userStatus = resolveLatestUserStatus(waterUsageRecords);
  const accountBalance = resolveLatestAccountBalance(summaryPaymentRecords);
  const latestUpdateTime = resolveLatestUpdateTime(waterUsageRecords, summaryPaymentRecords);

  return {
    title: '履约行为',
    rangeValue: normalizedRangeValue,
    summary: {
      status: {
        label: '用户状态',
        text: userStatus,
        color: resolveStatusColor(userStatus),
      },
      items: [
        { key: 'arrearsAmount', label: '欠费金额', value: PLACEHOLDER },
        { key: 'arrearsPeriods', label: '欠费期数', value: PLACEHOLDER },
        { key: 'accountBalance', label: '账户余额', value: formatMoney(accountBalance) },
        { key: 'latestUpdateTime', label: '最近更新时间', value: formatDateTime(latestUpdateTime) },
      ],
    },
    chart: {
      data: chartData,
      series: [{ key: 'waterFee', name: '水费', color: NORMAL_BAR_COLOR }],
      yAxisName: '(元)',
      unit: '元',
      yAxisMax: computeYAxisMax(
        chartData.map((item) => item?.values?.[0]?.value ?? item?.values?.[0]),
      ),
      yAxisMin: 0,
    },
  };
}

export function buildUserPerformanceBehaviorEmptyModel(rangeValue) {
  const normalizedRangeValue = normalizeUserPerformanceBehaviorRangeValue(rangeValue);
  const chartData = createMonthAxis(normalizedRangeValue).map((month) => ({
    name: formatMonthAxisLabel(month),
    values: [0],
  }));

  return {
    title: '履约行为',
    rangeValue: normalizedRangeValue,
    summary: {
      status: {
        label: '用户状态',
        text: PLACEHOLDER,
        color: STATUS_COLORS.normal,
      },
      items: [
        { key: 'arrearsAmount', label: '欠费金额', value: PLACEHOLDER },
        { key: 'arrearsPeriods', label: '欠费期数', value: PLACEHOLDER },
        { key: 'accountBalance', label: '账户余额', value: PLACEHOLDER },
        { key: 'latestUpdateTime', label: '最近更新时间', value: PLACEHOLDER },
      ],
    },
    chart: {
      data: chartData,
      series: [{ key: 'waterFee', name: '水费', color: NORMAL_BAR_COLOR }],
      yAxisName: '(元)',
      unit: '元',
      yAxisMax: 1,
      yAxisMin: 0,
    },
  };
}

export function getUserPerformanceBehaviorModel(model) {
  const previewModel = buildUserPerformanceBehaviorPreviewModel();

  if (!model || typeof model !== 'object') {
    return previewModel;
  }

  return {
    title: model.title || previewModel.title,
    rangeValue: normalizeUserPerformanceBehaviorRangeValue(
      model.rangeValue || previewModel.rangeValue,
    ),
    summary: {
      status: {
        ...previewModel.summary.status,
        ...(model.summary?.status ?? {}),
      },
      items: mergeSummaryItems(previewModel.summary.items, model.summary?.items),
    },
    chart: {
      ...previewModel.chart,
      ...(model.chart ?? {}),
      data: Array.isArray(model.chart?.data)
        ? cloneChartData(model.chart.data)
        : cloneChartData(previewModel.chart.data),
      series: Array.isArray(model.chart?.series)
        ? model.chart.series.map((item) => ({ ...item }))
        : previewModel.chart.series.map((item) => ({ ...item })),
    },
  };
}
