export const USER_PROFILE_BASIC_INFOR_TITLE = '基本信息';
export const USER_PROFILE_BASIC_INFOR_USER_IDS = ['00019845'];

const PLACEHOLDER = '-';

export const DEFAULT_USER_PROFILE_BASIC_INFOR_DATA = {
  accountNo: PLACEHOLDER,
  address: PLACEHOLDER,
  waterUsageStatus: PLACEHOLDER,
  lastMeterReadingDate: PLACEHOLDER,
  customerName: PLACEHOLDER,
  customerType: PLACEHOLDER,
  lastReadingValue: PLACEHOLDER,
  meterSerialNo: PLACEHOLDER,
  meterCaliber: PLACEHOLDER,
};

export const USER_PROFILE_BASIC_INFOR_COLUMNS = [
  [
    { key: 'accountNo', label: '户号' },
    { key: 'address', label: '用户地址', ellipsis: true },
    { key: 'customerType', label: '用户类别' },
    { key: 'lastReadingValue', label: '止码' },
    { key: 'meterSerialNo', label: '表身码' },
  ],
  [
    { key: 'customerName', label: '户名' },
    { key: 'waterUsageStatus', label: '水表状态' },
    { key: 'lastMeterReadingDate', label: '上次抄表日' },
    { key: 'meterCaliber', label: '水表口径' },
  ],
];

function normalizeValue(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  return value;
}

function normalizeRows(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.rows)) {
    return data.rows;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  return [];
}

function resolveFirstRow(data) {
  const rows = normalizeRows(data);

  if (rows.length > 0) {
    return rows[0];
  }

  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data;
  }

  return null;
}

function hasWaterUserIdentity(user) {
  return (
    user.phone != null ||
    user.mobile != null ||
    user.contactPhone != null ||
    user.code != null ||
    user.userCode != null ||
    user.id != null ||
    user.userId != null ||
    user.name != null
  );
}

export function resolveWaterUserRecord(data) {
  const row = resolveFirstRow(data);

  if (!row || typeof row !== 'object') {
    return null;
  }

  if (hasWaterUserIdentity(row)) {
    return row;
  }

  const nestedValues = Object.values(row).filter(
    (item) => item && typeof item === 'object' && !Array.isArray(item),
  );

  if (nestedValues.length === 1 && hasWaterUserIdentity(nestedValues[0])) {
    return nestedValues[0];
  }

  return row;
}

export function resolveWaterUserPhone(user) {
  if (!user || typeof user !== 'object') {
    return undefined;
  }

  const candidates = [
    user.phone,
    user.mobile,
    user.contactPhone,
    user.linkPhone,
    user.telephone,
    user.tel,
    user.userPhone,
    user.contactMobile,
    user.phoneNumber,
  ];

  const phone = candidates.find(
    (value) => value != null && String(value).trim() !== '',
  );

  return phone != null ? String(phone).trim() : undefined;
}

function toSortableTimestamp(value) {
  if (!value) {
    return Number.NEGATIVE_INFINITY;
  }

  const normalized = String(value).replace(/\./g, '-');
  const timestamp = Date.parse(normalized);

  if (Number.isFinite(timestamp)) {
    return timestamp;
  }

  return Number.NEGATIVE_INFINITY;
}

function resolveWaterUsageRecordSortValue(row = {}) {
  return Math.max(
    toSortableTimestamp(row?.month),
    toSortableTimestamp(row?.meterReadingMonth),
    toSortableTimestamp(row?.periodMonth),
    toSortableTimestamp(row?.statMonth),
    toSortableTimestamp(row?.lastMeterReadingRate),
    toSortableTimestamp(row?.lastMeterReadingDate),
    toSortableTimestamp(row?.updateTime),
    toSortableTimestamp(row?.createTime),
  );
}

export function resolveLatestWaterUsageRecord(data) {
  const rows = normalizeRows(data);

  if (rows.length === 0) {
    return null;
  }

  return [...rows].sort(
    (prev, next) => resolveWaterUsageRecordSortValue(next) - resolveWaterUsageRecordSortValue(prev),
  )[0];
}

export function buildUserProfileBasicInforData({ user, meter, waterUsageRecord } = {}) {
  return {
    accountNo: normalizeValue(user?.code),
    address: normalizeValue(user?.address),
    waterUsageStatus: normalizeValue(meter?.meterStatusStr),
    lastMeterReadingDate: normalizeValue(
      waterUsageRecord?.lastMeterReadingRate ?? waterUsageRecord?.lastMeterReadingDate,
    ),
    customerName: normalizeValue(user?.name),
    customerType: normalizeValue(user?.userTypeStr),
    lastReadingValue: normalizeValue(waterUsageRecord?.lastPeriodArrival),
    meterSerialNo: normalizeValue(meter?.code),
    meterCaliber: normalizeValue(meter?.model),
  };
}

export function buildUserProfileBasicInforColumns(data = {}) {
  const source = {
    ...DEFAULT_USER_PROFILE_BASIC_INFOR_DATA,
    ...(data || {}),
  };

  return USER_PROFILE_BASIC_INFOR_COLUMNS.map((column) =>
    column.map((item) => ({
      ...item,
      value: source[item.key] ?? PLACEHOLDER,
    })),
  );
}

export function resolveUserProfileBasicInforSource(data = {}) {
  return {
    user: resolveWaterUserRecord(data?.user),
    meter: resolveFirstRow(data?.meter),
    waterUsageRecord: resolveLatestWaterUsageRecord(data?.waterUsageRecord),
  };
}
