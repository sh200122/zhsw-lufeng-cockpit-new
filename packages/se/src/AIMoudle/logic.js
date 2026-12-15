import dayjs from 'dayjs';
import {
  DEFAULT_DETAIL_CHART_COLORS,
  DEFAULT_DETAIL_CHART_LEGEND,
  LEVEL_THEMES,
} from './constants';
import { fetchMonitorECharts } from '../service/service';

const PLACEHOLDER = '-';
const LINE_TYPE_SUPPLY = 2;

const ALARM_LEVEL_MAP = {
  1: 'I',
  2: 'II',
  3: 'III',
};

const ALARM_STATUS_LABELS = {
  1: '大概率爆管',
  2: '疑似爆管',
  3: '可能爆管',
};

export const SELECT_TYPE = {
  POINT: 1,
  PIPELINE: 2,
};

/** 与 BlowoutValveClosingAnalysis 地图点选图层 key 对齐 */
export const DETONATION_LAYER_KEY = {
  PIPELINE: 'GSGW',
  POINT: 'GSGD',
};

function toDisplayText(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  return String(value);
}

function formatDiameter(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  const text = String(value);
  return /mm$/i.test(text) ? text : `${text}mm`;
}

function getAlarmLineText(row = {}) {
  const alarmLines = Array.isArray(row?.alarmLines) ? row.alarmLines : [];

  return (
    alarmLines
      .map((line) => line?.alarmLineCode)
      .filter(Boolean)
      .join('、') || PLACEHOLDER
  );
}

function resolveLevelFromAlarmLevel(level) {
  const value = Number(level);

  if (!Number.isFinite(value)) {
    return 'III';
  }

  return ALARM_LEVEL_MAP[value] || 'III';
}

function isBurstAlarmRow(row = {}) {
  return (
    row?.alarmLines != null
    || row?.pressurePointFacilityId != null
    || row?.startTime != null
  );
}

function resolveLevelByPressureDrop(pressureDrop) {
  const value = Number(pressureDrop);

  if (!Number.isFinite(value)) {
    return 'III';
  }

  if (value >= 0.3) {
    return 'I';
  }

  if (value >= 0.2) {
    return 'II';
  }

  if (value >= 0.1) {
    return 'III';
  }

  return 'IV';
}

function normalizeRows(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.rows)) {
    return data.rows;
  }

  return [];
}

export function buildDetonationPointParams({
  pointCode,
  code,
  selectType = SELECT_TYPE.POINT,
  lineType = LINE_TYPE_SUPPLY,
} = {}) {
  const params = { lineType };

  if (selectType === SELECT_TYPE.PIPELINE && code) {
    params.selectType = SELECT_TYPE.PIPELINE;
    params.code = code;
    return params;
  }

  params.selectType = SELECT_TYPE.POINT;
  params.pointCode = pointCode || code;
  return params;
}

export function normalizePredictionListItems(rows = []) {
  return normalizeRows(rows).map((row, index) => {
    const pointCode = toDisplayText(row?.pointCode || row?.code);
    const line = row?.lines?.[0] || {};

    return {
      id: pointCode !== PLACEHOLDER ? pointCode : `prediction-${index}`,
      level: resolveLevelByPressureDrop(row?.pressureDrop),
      title: pointCode,
      statusLabel: '大概率爆管',
      occurTime: toDisplayText(row?.time),
      target: toDisplayText(line?.lineCode || row?.lineCode),
      active: false,
      raw: row,
    };
  });
}

export function normalizeBurstAlarmListItems(rows = []) {
  return normalizeRows(rows).map((row, index) => {
    const title = toDisplayText(
      row?.pressurePointName
      || row?.pressurePointCode
      || row?.upFlowPointName
      || row?.downFlowPointName,
    );
    const id = row?.id != null ? String(row.id) : `burst-alarm-${index}`;

    return {
      id,
      level: resolveLevelFromAlarmLevel(row?.level),
      title,
      statusLabel: ALARM_STATUS_LABELS[row?.level] || '大概率爆管',
      occurTime: toDisplayText(row?.startTime),
      target: getAlarmLineText(row),
      active: false,
      raw: row,
    };
  });
}

function firstValid(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '');
}

function resolveBurstAlarmMonitorMeta(row = {}) {
  const isPressure = row?.alarmType === 3;

  return {
    isPressure,
    label: isPressure ? '实测压力' : '瞬时流量',
    unit: isPressure ? 'MPa' : 'm³/h',
    monitorItemCode: isPressure ? 'w_pressure' : 'w_flow_now',
    deviceId: isPressure
      ? row?.pressureDeviceId
      : row?.upFlowDeviceId || row?.downFlowDeviceId || row?.pressureDeviceId,
  };
}

export function buildBurstAlarmChartQuery(row = {}, options = {}) {
  const monitorMeta = resolveBurstAlarmMonitorMeta(row);
  const hours = Number(options.hours) || 47;

  return {
    collectFrequency: 'realtime',
    startTime: options.startTime
      || dayjs().subtract(hours, 'hours').format('YYYY-MM-DD HH:mm:00'),
    endTime: options.endTime || dayjs().format('YYYY-MM-DD HH:mm:00'),
    deviceId: options.deviceId || monitorMeta.deviceId,
    monitorItemCode: options.monitorItemCode || monitorMeta.monitorItemCode,
  };
}

function formatChartAxisLabel(value) {
  if (!value) {
    return '';
  }

  const date = dayjs(value);
  return date.isValid() ? date.format('MM-DD HH:mm') : String(value);
}

function parseChartValue(item) {
  const raw = firstValid(item?.yformat, item?.y);

  if (raw === undefined || raw === null || raw === '') {
    return null;
  }

  const numberValue = Number(raw);
  return Number.isNaN(numberValue) ? null : numberValue;
}

function buildEmptyChartSeries(length = 0) {
  return Array.from({ length }, () => ({ name: '', value: '-' }));
}

function buildAlarmHighlightSeries(xLabels = [], values = [], alarmStartTime) {
  if (!alarmStartTime) {
    return buildEmptyChartSeries(xLabels.length);
  }

  const alarmTime = new Date(alarmStartTime).getTime();

  return xLabels.map((name, index) => {
    const pointTime = new Date(name).getTime();
    let value = '-';

    if (Number.isFinite(pointTime) && Number.isFinite(alarmTime)) {
      if (pointTime === alarmTime || pointTime > alarmTime) {
        const nextValue = values[index];
        value = nextValue === null || nextValue === undefined ? '-' : nextValue;
      }
    }

    return {
      name: formatChartAxisLabel(name),
      value,
    };
  });
}

function buildChartSeriesBundle(mainSeries = [], alarmSeries = [], alarmLevel) {
  const chartData = [mainSeries];
  const chartLegend = [DEFAULT_DETAIL_CHART_LEGEND[0]];
  const chartColors = [DEFAULT_DETAIL_CHART_COLORS[0]];

  if (alarmLevel === 2) {
    chartData.push(alarmSeries);
    chartLegend.push(DEFAULT_DETAIL_CHART_LEGEND[1]);
    chartColors.push(DEFAULT_DETAIL_CHART_COLORS[1]);
  }

  if (alarmLevel === 1) {
    chartData.push(alarmSeries);
    chartLegend.push(DEFAULT_DETAIL_CHART_LEGEND[2]);
    chartColors.push(DEFAULT_DETAIL_CHART_COLORS[2]);
  }

  return { chartData, chartLegend, chartColors };
}

export function buildBurstAlarmChartViewData(row = {}, seriesList = []) {
  const monitorMeta = resolveBurstAlarmMonitorMeta(row);
  const values = seriesList?.[0]?.values || [];
  const unit = seriesList?.[0]?.unit || monitorMeta.unit;
  const xLabels = values.map((item) => item?.x);
  const measuredValues = values.map((item) => parseChartValue(item));
  const mainSeries = values.map((item, index) => ({
    name: formatChartAxisLabel(item?.x),
    value: measuredValues[index],
  }));
  const alarmSeries = buildAlarmHighlightSeries(xLabels, measuredValues, row?.startTime);
  const alarmLevel = Number(row?.level);
  const { chartData, chartLegend, chartColors } = buildChartSeriesBundle(
    mainSeries,
    alarmSeries,
    alarmLevel,
  );

  return {
    chartData: mainSeries.length ? chartData : [],
    chartLegend,
    chartColors,
    chartTitle: `该点${monitorMeta.isPressure ? '压力' : '流量'}近48h趋势`,
    yAxisName: unit || monitorMeta.unit,
    chartUnit: unit,
  };
}

export async function fetchBurstAlarmChartData(row = {}, options = {}) {
  const query = buildBurstAlarmChartQuery(row, options);

  if (!query.deviceId) {
    return buildBurstAlarmChartViewData(row, []);
  }

  const seriesList = await fetchMonitorECharts(query);
  return buildBurstAlarmChartViewData(row, seriesList);
}

function buildChartSeries(baseValue, std2Value, std3Value) {
  const points = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const base = Number(baseValue);
  const std2 = Number(std2Value);
  const std3 = Number(std3Value);
  const flowBase = Number.isFinite(base) ? base * 1000 : 420;

  return [
    points.map((name, index) => ({
      name,
      value: flowBase + Math.sin(index) * 40,
    })),
    points.map((name) => ({
      name,
      value: Number.isFinite(std2) ? std2 * 1000 : 520,
    })),
    points.map((name) => ({
      name,
      value: Number.isFinite(std3) ? std3 * 1000 : 680,
    })),
  ];
}

export function resolveBurstAlarmFacilityId(row = {}) {
  const isPressure = row?.alarmType === 3;

  if (isPressure) {
    return row?.pressurePointFacilityId;
  }

  return (
    row?.upFlowPointFacilityId
    || row?.downFlowPointFacilityId
    || row?.pressurePointFacilityId
  );
}

export function buildDetailViewData(item = {}, options = {}) {
  const { facility } = options;
  const row = item?.raw || item;

  if (isBurstAlarmRow(row)) {
    return buildBurstAlarmDetailViewData(row, facility);
  }

  const line = row?.lines?.[0] || {};
  const level = resolveLevelByPressureDrop(row?.pressureDrop);
  const levelLabel = LEVEL_THEMES[level]?.label || 'III级';

  return {
    card: {
      level,
      title: toDisplayText(row?.pointCode || row?.code),
      statusLabel: '大概率爆管',
      occurTime: toDisplayText(row?.time),
      target: toDisplayText(line?.lineCode || row?.lineCode),
      active: true,
    },
    infoRows: [
      {
        key: 'alarmFlow',
        label: '当前报警流量值',
        value: `${toDisplayText(row?.w_pressure)}MPa`,
        highlight: true,
      },
      {
        key: 'flowSplit',
        type: 'split',
        left: {
          label: '模拟流量',
          value: `${toDisplayText(row?.avgPressure)}MPa`,
        },
        right: {
          label: '标准差',
          value: `${toDisplayText(row?.pressureDrop)}MPa`,
          tip: '压降标准差',
        },
      },
      {
        key: 'alarmLevel',
        label: '报警等级',
        value: `${levelLabel}（大概率爆管）`,
      },
      {
        key: 'triggerTime',
        label: '触发时间',
        value: toDisplayText(row?.time),
      },
      {
        key: 'duration',
        label: '持续时间',
        value: toDisplayText(row?.duration || row?.time),
      },
      {
        key: 'address',
        label: '地址',
        value: toDisplayText(row?.roadName || line?.roadName),
      },
    ],
    chartData: [],
    chartLegend: DEFAULT_DETAIL_CHART_LEGEND,
    chartColors: DEFAULT_DETAIL_CHART_COLORS,
    yAxisName: '压力(MPa)',
    chartUnit: 'MPa',
    summaryParts: buildSummaryParts(row),
    raw: row,
  };
}

function buildBurstAlarmDetailViewData(row = {}, facility = {}) {
  const level = resolveLevelFromAlarmLevel(row?.level);
  const levelLabel = LEVEL_THEMES[level]?.label || 'III级';
  const statusLabel = ALARM_STATUS_LABELS[row?.level] || '大概率爆管';
  const title = toDisplayText(
    facility?.name || row?.pressurePointName || row?.pressurePointCode,
  );
  const target = getAlarmLineText(row);
  const monitorMeta = resolveBurstAlarmMonitorMeta(row);
  const alarmValue = toDisplayText(
    row?.pressureAlarmValue
    ?? row?.upFlowAlarmValue
    ?? row?.downFlowAlarmValue
    ?? row?.currentAlarmValue
    ?? row?.alarmValue,
  );
  const standardDeviation = toDisplayText(
    row?.pressureStandardDeviation
    ?? row?.upFlowStandardDeviation
    ?? row?.downFlowStandardDeviation
    ?? row?.standardDeviation,
  );
  const simulateValue = toDisplayText(
    row?.simulateFlow ?? row?.simulatedFlow ?? row?.mockFlow,
  );

  return {
    card: {
      level,
      title,
      statusLabel,
      occurTime: toDisplayText(row?.startTime),
      target,
      active: true,
    },
    infoRows: [
      {
        key: 'alarmFlow',
        label: `当前报警${monitorMeta.isPressure ? '压力' : '流量'}值`,
        value: `${alarmValue}${monitorMeta.unit}`,
        highlight: true,
      },
      {
        key: 'flowSplit',
        type: 'split',
        left: {
          label: '模拟流量',
          value: `${simulateValue}${monitorMeta.unit}`,
        },
        right: {
          label: '标准差',
          value: `${standardDeviation}${monitorMeta.unit}`,
        },
      },
      {
        key: 'alarmLevel',
        label: '报警等级',
        value: `${row?.levelStr || levelLabel}（${statusLabel}）`,
      },
      {
        key: 'triggerTime',
        label: '触发时间',
        value: toDisplayText(row?.startTime),
      },
      {
        key: 'duration',
        label: '持续时间',
        value: toDisplayText(row?.duration || row?.endTime),
      },
      {
        key: 'address',
        label: '地址',
        value: toDisplayText(
          facility?.address
          || [row?.pressurePointName, row?.pressurePointCode].filter(Boolean).join(''),
        ),
      },
    ],
    chartData: [],
    chartLegend: DEFAULT_DETAIL_CHART_LEGEND,
    chartColors: DEFAULT_DETAIL_CHART_COLORS,
    chartTitle: `该点${monitorMeta.isPressure ? '压力' : '流量'}近48h趋势`,
    yAxisName: monitorMeta.unit,
    chartUnit: monitorMeta.unit,
    summaryParts: buildBurstAlarmSummaryParts(row, facility),
    raw: row,
  };
}

function buildSummaryParts(row = {}) {
  const pointCode = toDisplayText(row?.pointCode || row?.code);
  const lineCode = toDisplayText(row?.lines?.[0]?.lineCode || row?.lineCode);

  return [
    { type: 'text', text: '小结：系统根据模型推测结合物联监测，' },
    { type: 'link', text: `管点${pointCode}` },
    { type: 'text', text: '流量发生' },
    { type: 'danger', text: '骤升' },
    { type: 'text', text: '（≥三倍标准差），且下游的' },
    { type: 'link', text: `流量计${lineCode}` },
    { type: 'text', text: '发生' },
    { type: 'danger', text: '骤降' },
    {
      type: 'text',
      text: '（≥两倍标准差），同时在该区域有多个压力点出现骤降，故判断大概率发生爆管，以此可能引发下游用水异常。请尽快前往现场巡查、关闭上下游临近阀门。',
    },
  ];
}

function buildBurstAlarmSummaryParts(row = {}, facility = {}) {
  const pointName = toDisplayText(
    facility?.name || row?.pressurePointName || row?.pressurePointCode,
  );
  const lineCode = getAlarmLineText(row);
  const statusLabel = ALARM_STATUS_LABELS[row?.level] || '大概率爆管';

  return [
    { type: 'text', text: '小结：系统根据模型推测结合物联监测，' },
    { type: 'link', text: `监测点${pointName}` },
    { type: 'text', text: '及相关管线' },
    { type: 'link', text: lineCode },
    { type: 'text', text: '出现异常波动，判断为' },
    { type: 'danger', text: statusLabel },
    {
      type: 'text',
      text: '，可能引发下游用水异常。请尽快前往现场巡查、关闭上下游临近阀门。',
    },
  ];
}

export function normalizeAnalyzeValves(rows = [], { selectedCode } = {}) {
  return normalizeRows(rows).map((row, index) => {
    const code = toDisplayText(row?.code);

    return {
      id: code !== PLACEHOLDER ? code : `valve-${index}`,
      index: index + 1,
      name: code,
      diameter: formatDiameter(row?.ds),
      road: toDisplayText(row?.roadName),
      time: toDisplayText(row?.time),
      selected: selectedCode ? code === selectedCode : false,
      raw: row,
    };
  });
}

export function resolveDetonationPointCode(item = {}) {
  const row = item?.raw || item;

  return (
    row?.pressurePointCode
    || row?.upFlowPointCode
    || row?.downFlowPointCode
    || row?.pointCode
    || row?.code
    || item?.id
  );
}

/**
 * 地图点选 getData(properties, key) 的参数解析
 */
export function resolveDetonationAnalysisFromSelection(properties = {}, layerKey) {
  if (layerKey === DETONATION_LAYER_KEY.PIPELINE) {
    return buildDetonationPointParams({
      code: properties?.code,
      selectType: SELECT_TYPE.PIPELINE,
    });
  }

  if (layerKey === DETONATION_LAYER_KEY.POINT) {
    return buildDetonationPointParams({
      pointCode: properties?.code,
      selectType: SELECT_TYPE.POINT,
    });
  }

  return null;
}

/**
 * 爆管报警详情进入关阀分析时的参数解析（优先管点 GSGD 逻辑）
 */
export function resolveDetonationAnalysisFromAlarm(item = {}) {
  const row = item?.raw || item;
  const pointCode = resolveDetonationPointCode(item);

  if (pointCode) {
    return buildDetonationPointParams({
      pointCode,
      selectType: SELECT_TYPE.POINT,
    });
  }

  const alarmLines = Array.isArray(row?.alarmLines) ? row.alarmLines : [];
  const lineCode = alarmLines.map((line) => line?.alarmLineCode).find(Boolean);

  if (lineCode) {
    return buildDetonationPointParams({
      code: lineCode,
      selectType: SELECT_TYPE.PIPELINE,
    });
  }

  return null;
}

export function resolveDetonationLocateCode(params = {}) {
  if (!params) {
    return '';
  }

  if (Number(params.selectType) === SELECT_TYPE.PIPELINE) {
    return params.code;
  }

  return params.pointCode || params.code;
}
