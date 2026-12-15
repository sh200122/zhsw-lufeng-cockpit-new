const PLACEHOLDER = '--';

export const ALARM_STATUS_ITEMS = [
  { key: 'pending', label: '待处理' },
  { key: 'dispatched', label: '已派单' },
  { key: 'resolved', label: '已解除' },
];

const ALARM_FACILITY_SUB_TYPES = [
  'water_supply_point',
  'water_supply_plant',
  'gs_pump_station',
];

export function buildAlarmRecordQueryParams(params = {}) {
  const {
    page = 0,
    size = 10,
    status = 'pending',
  } = params;

  const query = { page, size };
  const body = {
    facilitySubTypes: ALARM_FACILITY_SUB_TYPES,
    alarmTypes: ['FACTOR'],
  };

  if (status === 'resolved') {
    body.alarmStatuses = ['OVER'];
    return { query, body };
  }

  if (status === 'dispatched') {
    body.alarmStatuses = ['OCCURRING'];
    body.alarmHandleStatuses = ['DISPATCHED'];
    return { query, body };
  }

  body.alarmStatuses = ['OCCURRING'];
  body.alarmHandleStatuses = ['UNCONFIRMED'];
  return { query, body };
}

export function resolveAlarmTheme(row = {}) {
  const alarmHandleStatus = String(row?.alarmHandleStatus ?? '').toUpperCase();
  const alarmStatus = String(row?.alarmStatus ?? '').toUpperCase();

  if (alarmHandleStatus === 'UNCONFIRMED' && alarmStatus === 'OCCURRING') {
    return 'red';
  }

  if (alarmHandleStatus === 'DISPATCHED' && alarmStatus === 'OCCURRING') {
    return 'yellow';
  }

  if (alarmStatus === 'OVER') {
    return 'blue';
  }

  return 'blue';
}

function resolveAlarmTypeLabel(row = {}) {
  const monitorTypeName = row?.monitorTypeName;
  if (monitorTypeName) {
    return `${String(monitorTypeName).replace('（水）', '')}报警`;
  }

  return (
    row?.alarmTypeName ??
    row?.typeLabel ??
    row?.alarmTypeLabel ??
    row?.alarmType ??
    row?.type ??
    PLACEHOLDER
  );
}

function resolveMonitorPoint(row = {}) {
  return (
    row?.facilityName ??
    row?.monitorPointName ??
    row?.monitorName ??
    row?.pointName ??
    row?.deviceName ??
    row?.monitorPoint ??
    PLACEHOLDER
  );
}

function resolveMessage(row = {}) {
  const timeText =
    row?.alarmStartTime ??
    row?.alarmTime ??
    row?.happenTime ??
    row?.createTime ??
    row?.gmtCreate ??
    row?.time ??
    '';
  const facilityName = row?.facilityName ?? '';
  const alarmName =
    row?.alarmName ??
    row?.alarmContent ??
    row?.message ??
    row?.content ??
    row?.alarmDesc ??
    row?.description ??
    '';

  const text = [
    timeText,
    facilityName && alarmName ? `${facilityName}发生${alarmName}` : facilityName || alarmName,
  ]
    .filter(Boolean)
    .join(' ')
    .trim();
  return text || PLACEHOLDER;
}

function firstDefined(...values) {
  for (const value of values) {
    if (value !== undefined && value !== null && value !== '') {
      return value;
    }
  }

  return undefined;
}

function buildCaseObjectList(row = {}) {
  const deviceDetail = row?.deviceDetail || {};
  const objectId = firstDefined(
    deviceDetail.id,
    deviceDetail.deviceId,
    row.deviceId,
    row.facilityId,
  );
  const objectName = firstDefined(
    deviceDetail.name,
    deviceDetail.deviceName,
    row.deviceName,
    row.facilityName,
  );

  if (objectId && objectName) {
    return `${objectId};${objectName}`;
  }

  return objectId ? String(objectId) : undefined;
}

export function generateCaseReportId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '');
  }

  return `${Date.now()}${Math.random().toString(16).slice(2)}`.slice(0, 32);
}

export function buildDispatchOrderQuery(row = {}) {
  const deviceDetail = row?.deviceDetail || {};
  const installLocation = deviceDetail.installLocation || row.installLocation || {};

  const params = {
    processDefinitionKey: 'water_case_process',
    eventAndComponentManageId: firstDefined(
      row.monitorItemName,
      row.alarmName,
      row.alarmContent,
      row.alarmDesc,
    ),
    caseObjectList: buildCaseObjectList(row),
    coordtype: firstDefined(
      installLocation.coordinateType,
      installLocation.coordtype,
      row.coordinateType,
      row.coordtype,
    ),
    lngLats: firstDefined(installLocation.lngLats, row.lngLats),
    divisionId: firstDefined(
      row.divisionId,
      deviceDetail.divisionId,
      installLocation.divisionId,
      row.facilityDivisionId,
    ),
    divisionName: firstDefined(
      row.divisionName,
      deviceDetail.divisionName,
      installLocation.divisionName,
      row.facilityDivisionName,
    ),
    reportTime: firstDefined(
      row.alarmStartTime,
      row.alarmTime,
      row.happenTime,
      row.createTime,
    ),
    caseSource: 'jcyj',
    caseSourceStr: '监测预警',
  };

  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== ''),
  );
}

export function normalizeAlarmRows(rows = [], status = 'pending') {
  return (Array.isArray(rows) ? rows : []).map((row, index) => ({
    key: row?.id ?? row?.alarmId ?? `${status}-${index}`,
    raw: row,
    typeLabel: resolveAlarmTypeLabel(row),
    monitorPoint: resolveMonitorPoint(row),
    message: resolveMessage(row),
    theme: resolveAlarmTheme(row),
    actions:
      status === 'pending'
        ? [
            { key: 'dispatch', label: '派单' },
            { key: 'resolve', label: '解除', confirm: '确认解除报警吗？' },
          ]
        : status === 'dispatched'
          ? [{ key: 'resolve', label: '解除', confirm: '确认解除报警吗？' }]
          : [],
  }));
}
