import dayjs from 'dayjs';

export const USER_WATER_RELIEF_REPORT_MODAL_TITLE = '减免水量报表';
export const USER_WATER_RELIEF_REPORT_MODAL_PAGE_SIZE = 10;

function formatDate(value) {
  if (!value) {
    return '';
  }

  const date = dayjs(value);
  return date.isValid() ? date.format('YYYY-MM-DD') : '';
}

function formatNumber(value) {
  if (value === null || value === undefined || value === '') {
    return '--';
  }

  const numeric = Number(value);
  return Number.isFinite(numeric) ? `${numeric}` : '--';
}

export function buildUserWaterReliefReportPageRequest(params = {}) {
  const {
    page = 1,
    pageSize = USER_WATER_RELIEF_REPORT_MODAL_PAGE_SIZE,
    dateRange,
  } = params;

  const [start, end] = Array.isArray(dateRange) ? dateRange : [];

  return {
    query: {
      page: Math.max(0, Number(page) - 1),
      size: pageSize,
    },
    body: {
      receivableDateStart: start
        ? dayjs(start).format('YYYY-MM-DD')
        : undefined,
      receivableDateEnd: end
        ? dayjs(end).format('YYYY-MM-DD')
        : undefined,
    },
  };
}

export function normalizeUserWaterReliefReportRows(rows = []) {
  if (!Array.isArray(rows)) {
    return [];
  }

  return rows.map((item, index) => ({
    key:
      item?.id ||
      `${item?.userCode || 'user'}-${item?.receivableDate || 'date'}-${index}`,
    userCode: item?.userCode || '--',
    userName: item?.userName || '--',
    userAddress: item?.userAddress || '--',
    receivableMonth: item?.receivableMonth || '--',
    receivableDate: formatDate(item?.receivableDate) || '--',
    meterReadingWater: formatNumber(item?.meterReadingWater),
    reliefWater: formatNumber(item?.reliefWater),
    billableWater: formatNumber(item?.billableWater),
  }));
}

export function buildUserWaterReliefReportColumns(page = 1, pageSize = USER_WATER_RELIEF_REPORT_MODAL_PAGE_SIZE) {
  return [
    {
      title: '序号',
      key: 'serialNumber',
      width: 72,
      align: 'center',
      render: (_value, _record, index) => (page - 1) * pageSize + index + 1,
    },
    {
      title: '用户编号',
      dataIndex: 'userCode',
      key: 'userCode',
      width: 160,
      align: 'center',
    },
    {
      title: '用户名称',
      dataIndex: 'userName',
      key: 'userName',
      width: 120,
      align: 'center',
    },
    {
      title: '用户地址',
      dataIndex: 'userAddress',
      key: 'userAddress',
      ellipsis: true,
      width: 230,
      align: 'center',
    },
    {
      title: '应收月份',
      dataIndex: 'receivableMonth',
      key: 'receivableMonth',
      width: 98,
      align: 'center',
    },
    {
      title: '应收日期',
      dataIndex: 'receivableDate',
      key: 'receivableDate',
      width: 112,
      align: 'center',
    },
    {
      title: '抄表水量(吨)',
      dataIndex: 'meterReadingWater',
      key: 'meterReadingWater',
      width: 108,
      align: 'right',
    },
    {
      title: '减免水量(吨)',
      dataIndex: 'reliefWater',
      key: 'reliefWater',
      width: 108,
      align: 'right',
    },
    {
      title: '计费水量(吨)',
      dataIndex: 'billableWater',
      key: 'billableWater',
      width: 108,
      align: 'right',
    },
  ];
}
