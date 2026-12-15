import dayjs from 'dayjs';

export const EXPLOSION_REASON_TITLE = '分区爆管原因';
export const EXPLOSION_REASON_SUB_TITLE =
  '基于密网爆管关闭路由规律，我们定性压力算任安全研判，重新改进运营管网员清，确保定实发爆管，大幅优化抓建共苦管排查。';
export const EXPLOSION_REASON_SUMMARY_LABEL = '爆管预警次数';
export const EXPLOSION_REASON_SUMMARY_UNIT = '次';
export const EXPLOSION_REASON_SUMMARY_ICON = 'ysgw';
export const EXPLOSION_REASON_EMPTY_TEXT = '暂无爆管预警数据';
export const EXPLOSION_REASON_CARD_WIDTH = 428;
export const EXPLOSION_REASON_CARD_GAP = 16;
export const EXPLOSION_REASON_SUMMARY_WIDTH = 228;
export const EXPLOSION_REASON_SUMMARY_HEIGHT = 48;
export const EXPLOSION_REASON_SUMMARY_BG_WIDTH = 207;
export const EXPLOSION_REASON_SUMMARY_BG_HEIGHT = 36;
export const EXPLOSION_REASON_SUMMARY_BG_OFFSET_LEFT = 21;
export const EXPLOSION_REASON_SUMMARY_BG_OFFSET_TOP = 5;
export const EXPLOSION_REASON_SUMMARY_ICON_WIDTH = 42;
export const EXPLOSION_REASON_SUMMARY_ICON_HEIGHT = 48;
export const EXPLOSION_REASON_SUMMARY_UNIT_FONT_SIZE = 12;
export const EXPLOSION_REASON_SCROLLBAR_TRACK_WIDTH = 580;
export const EXPLOSION_REASON_SCROLLBAR_MIN_THUMB_WIDTH = 48;
export const EXPLOSION_REASON_SCROLLBAR_TOP_MARGIN = 24;
export const EXPLOSION_REASON_SCROLLBAR_COLOR = '#125a92';

export const EXPLOSION_REASON_DEFAULT_ITEMS = [
  {
    id: 'alarm-1',
    level: 1,
    title: '管线(7946161649646161)',
    alarmCode: '7879466161',
    alarmTime: '2026-01-02 15:30',
    location: '德清县富国路2号',
  },
  {
    id: 'alarm-2',
    level: 2,
    title: '管线(7946161649646161)',
    alarmCode: '7879466161',
    alarmTime: '2026-01-02 15:30',
    location: '德清县富国路2号',
  },
  {
    id: 'alarm-3',
    level: 3,
    title: '管线(7946161649646161)',
    alarmCode: '7879466161',
    alarmTime: '2026-01-02 15:30',
    location: '德清县富国路2号',
  },
  {
    id: 'alarm-4',
    level: 1,
    title: '管线(7946161649646161)',
    alarmCode: '7879466161',
    alarmTime: '2026-01-02 15:30',
    location: '德清县富国路2号',
  },
];

const VALID_TIME_TYPES = ['year', 'month', 'day'];

function isPresent(value) {
  return value != null && value !== '';
}

function toText(value, fallback = '-') {
  return isPresent(value) ? String(value) : fallback;
}

function normalizeTimeType(timeType) {
  return VALID_TIME_TYPES.includes(timeType) ? timeType : 'month';
}

function getAlarmLineText(item = {}) {
  const alarmLines = Array.isArray(item?.alarmLines) ? item.alarmLines : [];
  return alarmLines
    .map((row) => row?.alarmLineCode)
    .filter(Boolean)
    .join('、');
}

function getWarningAddress(item = {}) {
  return [item?.pressurePointName, item?.pressurePointCode]
    .filter(Boolean)
    .join('');
}

function buildTitle(item = {}, fallback = {}) {
  const alarmLineText = getAlarmLineText(item);

  if (alarmLineText) {
    return `管线(${alarmLineText})`;
  }

  return toText(
    item.title
    || item.pipelineTitle
    || item.pipelineName
    || item.lineCode
    || item.alarmLineCode
    || fallback.title,
    toText(fallback.title),
  );
}

function toLevel(value, fallback = 1) {
  const text = String(value ?? '').trim();

  if (['3', 'level3', '三级'].includes(text)) {
    return 3;
  }

  if (['2', 'level2', '二级'].includes(text)) {
    return 2;
  }

  if (['1', 'level1', '一级'].includes(text)) {
    return 1;
  }

  return fallback;
}

export function getExplosionReasonScrollbarMetrics({
  clientWidth = 0,
  scrollLeft = 0,
  scrollWidth = 0,
  trackWidth = EXPLOSION_REASON_SCROLLBAR_TRACK_WIDTH,
  minThumbWidth = EXPLOSION_REASON_SCROLLBAR_MIN_THUMB_WIDTH,
} = {}) {
  const maxScrollLeft = Math.max(scrollWidth - clientWidth, 0);
  const visible = maxScrollLeft > 0;

  if (!visible) {
    return {
      visible: false,
      thumbWidth: 0,
      thumbOffset: 0,
    };
  }

  const thumbWidth = Math.max(
    Math.round((trackWidth * clientWidth) / scrollWidth),
    minThumbWidth,
  );
  const maxThumbOffset = trackWidth - thumbWidth;
  const thumbOffset = maxScrollLeft > 0
    ? Math.round((scrollLeft / maxScrollLeft) * maxThumbOffset)
    : 0;

  return {
    visible: true,
    thumbWidth,
    thumbOffset,
  };
}

export function buildExplosionReasonRequestBody(params = {}) {
  const {
    partitionInfo,
    timeType,
    timeValue,
    startTimeBegin,
    startTimeEnd,
    location,
    locationSrid = 0,
    ...rest
  } = params;

  const resolvedLocation = location || (() => {
    const lngLats = partitionInfo?.areaScope?.lngLats;

    if (!lngLats) {
      return '';
    }

    return `POLYGON((${String(lngLats)
      .replaceAll(',', ' ')
      .replaceAll(';', ',')}))`;
  })();

  let resolvedStartTimeBegin = startTimeBegin;
  let resolvedStartTimeEnd = startTimeEnd;

  if (!resolvedStartTimeBegin || !resolvedStartTimeEnd) {
    const normalizedTimeType = normalizeTimeType(timeType);
    const current = dayjs(timeValue);

    if (!current.isValid()) {
      return null;
    }

    resolvedStartTimeBegin =
      resolvedStartTimeBegin
      || current.startOf(normalizedTimeType).format('YYYY-MM-DD HH:mm:ss');
    resolvedStartTimeEnd =
      resolvedStartTimeEnd
      || (
        normalizedTimeType === 'year' && current.isSame(dayjs(), 'year')
          ? dayjs().format('YYYY-MM-DD HH:mm:ss')
          : current.endOf(normalizedTimeType).format('YYYY-MM-DD HH:mm:ss')
      );
  }

  if (!resolvedLocation || !resolvedStartTimeBegin || !resolvedStartTimeEnd) {
    return null;
  }

  return {
    startTimeBegin: resolvedStartTimeBegin,
    startTimeEnd: resolvedStartTimeEnd,
    location: resolvedLocation,
    locationSrid,
    ...rest,
  };
}

export function normalizeExplosionReasonItems(items, options = {}) {
  const { preserveEmpty = false } = options;

  if (Array.isArray(items) && items.length === 0 && preserveEmpty) {
    return [];
  }

  const source = Array.isArray(items) && items.length
    ? items
    : EXPLOSION_REASON_DEFAULT_ITEMS;

  return source.map((item, index) => {
    const fallback = EXPLOSION_REASON_DEFAULT_ITEMS[index % EXPLOSION_REASON_DEFAULT_ITEMS.length];
    const resolvedTitle = buildTitle(item, fallback);
    const resolvedLocation = item?.facilityAddress
      || item?.pointRecord?.facilityAddress
      || getWarningAddress(item)
      || item?.location
      || item?.alarmLocation
      || item?.address
      || item?.alarmAddress
      || item?.pointAddress;

    return {
      id: item?.id != null ? String(item.id) : fallback.id || `alarm-${index + 1}`,
      level: toLevel(item?.level, fallback.level),
      title: resolvedTitle,
      pipelineName:
        item?.pipelineName
        || item?.lineCode
        || item?.alarmLineCode
        || getAlarmLineText(item)
        || fallback.pipelineName,
      alarmCode: toText(
        item?.id
        || item?.alarmCode
        || item?.number
        || item?.code
        || item?.alarmId
        || fallback.alarmCode,
        toText(fallback.alarmCode),
      ),
      alarmTime: toText(
        item?.startTime
        || item?.alarmTime
        || item?.triggerTime
        || item?.time
        || item?.occurTime
        || fallback.alarmTime,
        toText(fallback.alarmTime),
      ),
      location: toText(resolvedLocation),
      raw: item,
    };
  });
}

export function buildExplosionReasonSummary(summary = {}, items = []) {
  const fallbackValue = Array.isArray(items)
    ? items.length
    : normalizeExplosionReasonItems(items).length;
  const resolvedValue = isPresent(summary.value)
    ? summary.value
    : (fallbackValue > 0 ? fallbackValue : '-');

  return {
    label: toText(summary.label, EXPLOSION_REASON_SUMMARY_LABEL),
    value: resolvedValue,
    unit: toText(summary.unit, EXPLOSION_REASON_SUMMARY_UNIT),
    icon: toText(summary.icon, EXPLOSION_REASON_SUMMARY_ICON),
  };
}

export function buildExplosionReasonViewModel(model = {}) {
  const normalizedItems = Array.isArray(model.items)
    ? normalizeExplosionReasonItems(model.items, { preserveEmpty: true })
    : normalizeExplosionReasonItems();

  return {
    title: toText(model.title, EXPLOSION_REASON_TITLE),
    subTitle: toText(model.subTitle, EXPLOSION_REASON_SUB_TITLE),
    emptyText: toText(model.emptyText, EXPLOSION_REASON_EMPTY_TEXT),
    summary: buildExplosionReasonSummary(model.summary, normalizedItems),
    items: normalizedItems,
    total: normalizedItems.length,
  };
}
