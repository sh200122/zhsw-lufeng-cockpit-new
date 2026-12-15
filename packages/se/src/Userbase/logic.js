export const USERBASE_TITLE = '用户规模';

export const USERBASE_TOTAL = 20029;

export const DEFAULT_USERBASE_DATA = [
  { key: 'resident', name: '居民用户', value: 5007 },
  { key: 'enterprise', name: '生产企业用户', value: 5007 },
  { key: 'institution', name: '机关单位用户', value: 5007 },
  { key: 'business', name: '商业用户', value: 5008 },
];

export const DEFAULT_USERBASE_STATE = {
  total: USERBASE_TOTAL,
  data: DEFAULT_USERBASE_DATA,
};

export const EMPTY_USERBASE_STATE = {
  total: 0,
  data: [],
};

function toFiniteNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

export function normalizeUserbaseData(data = DEFAULT_USERBASE_DATA) {
  const source = Array.isArray(data) ? data : DEFAULT_USERBASE_DATA;

  return source.map((item, index) => {
    const fallback = DEFAULT_USERBASE_DATA[index] || {};
    const name = item?.name || fallback.name || '--';
    const key = item?.key || fallback.key || name || `userbase-${index}`;

    return {
      key,
      name,
      value: toFiniteNumber(item?.value, toFiniteNumber(fallback.value)),
    };
  });
}

export function normalizeUserbaseTotal(total = USERBASE_TOTAL) {
  return toFiniteNumber(total, USERBASE_TOTAL);
}

export function buildUserbaseData(source) {
  if (!source || typeof source !== 'object') {
    return EMPTY_USERBASE_STATE;
  }

  const total = normalizeUserbaseTotal(source?.totalCount);
  const items = Array.isArray(source?.items) ? source.items : [];

  if (items.length === 0) {
    return {
      total,
      data: [],
    };
  }

  return {
    total,
    data: items.map((item, index) => ({
      key: item?.userType || item?.userTypeName || `userbase-${index}`,
      name: item?.userTypeName || '--',
      value: toFiniteNumber(item?.count),
    })),
  };
}
