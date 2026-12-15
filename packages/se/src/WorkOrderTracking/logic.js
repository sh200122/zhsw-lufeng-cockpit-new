export const WORK_ORDER_TRACKING_TITLE = '工单追踪';
export const DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE = 8;
export const DEFAULT_WORK_ORDER_TRACKING_SCROLL_STEP = 1;
export const DEFAULT_WORK_ORDER_TRACKING_SCROLL_INTERVAL = 60;

export const DEFAULT_WORK_ORDER_TRACKING_ITEMS = Array.from({
  length: DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
}).map((_, index) => ({
  key: `work-order-${index + 1}`,
  time: '2026-06-01  10:01:01',
  category: '用户求助/庭院管道漏水',
  phone: '152****2566',
  remark: '易家村靠近侏罗纪大街边有主管漏水',
}));

function normalizeText(value, fallback = '') {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  return String(value);
}

function pickValue(...values) {
  return values.find((value) => value !== null && value !== undefined && value !== '');
}

function normalizeTotal(value, fallback = 0) {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  const number = Number(value);

  return Number.isInteger(number) && number >= 0 ? number : fallback;
}

export function normalizeWorkOrderTrackingItems(items = DEFAULT_WORK_ORDER_TRACKING_ITEMS) {
  if (!Array.isArray(items)) {
    return [];
  }

  const usedKeys = new Set();

  return items.map((item, index) => {
    const safeItem = item && typeof item === 'object' ? item : {};
    const fallback = DEFAULT_WORK_ORDER_TRACKING_ITEMS[index % DEFAULT_WORK_ORDER_TRACKING_ITEMS.length];
    const baseKey = normalizeText(
      pickValue(safeItem.key, safeItem.id, safeItem.workId, safeItem.processNo, safeItem.sourceId),
      `work-order-${index + 1}`,
    );
    let key = baseKey;
    let duplicateIndex = 1;

    while (usedKeys.has(key)) {
      key = `${baseKey}-${duplicateIndex}`;
      duplicateIndex += 1;
    }

    usedKeys.add(key);

    const time = normalizeText(
      pickValue(
        safeItem.time,
        safeItem.datetime,
        safeItem.title,
        safeItem.processStartTime,
        safeItem.callHappenedTime,
        safeItem.callHappendTime,
      ),
      fallback.time,
    );
    const category = normalizeText(
      pickValue(safeItem.category, safeItem.type, safeItem.callReflectType),
      fallback.category,
    );
    const phone = normalizeText(
      pickValue(
        safeItem.phone,
        safeItem.callPhone,
        safeItem.mobile,
        safeItem.callIncomingMobile,
        safeItem.callContactsMobile,
      ),
      fallback.phone,
    );
    const remark = normalizeText(
      pickValue(
        safeItem.remark,
        safeItem.description,
        safeItem.content,
        safeItem.callMemo,
        safeItem.callDetail,
        safeItem.callReflectContent,
      ),
      fallback.remark,
    );

    return {
      ...safeItem,
      key,
      time,
      items: Array.isArray(safeItem.items)
        ? safeItem.items
        : [
            { label: '类别', value: category },
            { label: '来电电话', value: phone },
            { label: '备注', value: remark },
          ],
    };
  });
}

export function resolveWorkOrderTrackingDetailId(item = {}) {
  const safeItem = item && typeof item === 'object' ? item : {};
  const resolved = pickValue(
    safeItem.id,
    safeItem.workId,
    safeItem.processNo,
    safeItem.sourceId,
    safeItem.detailId,
  );

  if (resolved === undefined || resolved === null || resolved === '') {
    return undefined;
  }

  return String(resolved);
}

export function getWorkOrderTrackingTotalPages(
  total,
  pageSize = DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
) {
  const safeTotal = normalizeTotal(total, 0);
  const safeSize = normalizeTotal(pageSize, DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE)
    || DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE;

  return Math.max(1, Math.ceil(safeTotal / safeSize));
}

export function normalizeWorkOrderTrackingPage(data, options = {}) {
  const fallbackPage = normalizeTotal(options.page, 0);
  const fallbackSize = normalizeTotal(options.size, DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE);
  const rows = Array.isArray(data?.rows) ? data.rows : [];
  const total = normalizeTotal(data?.total, rows.length);

  return {
    page: fallbackPage,
    size: fallbackSize || DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
    total,
    rows: normalizeWorkOrderTrackingItems(rows),
  };
}
