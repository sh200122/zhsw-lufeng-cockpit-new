export const WORK_ORDER_ACCEPTANCE_TITLE = '工单受理';

export const DEFAULT_WORK_ORDER_ACCEPTANCE_ROWS = [
  {
    left: { key: 'callPhone', label: '来电电话', value: '-' },
    right: { key: 'reflector', label: '反应人', value: '-' },
  },
  {
    left: { key: 'occurTime', label: '发生时间', value: '-' },
    right: { key: 'reflectArea', label: '反应区域', value: '-' },
  },
  {
    left: { key: 'source', label: '反映来源', value: '-' },
    right: { key: 'userNo', label: '用户编号', value: '-' },
  },
  { wide: { key: 'address', label: '发生地址', value: '-' } },
  {
    left: { key: 'contact', label: '联系人', value: '-' },
    right: { key: 'category', label: '类别内容', value: '-' },
  },
  {
    left: { key: 'urgency', label: '紧急程度', value: '-' },
    right: { key: 'contactPhone', label: '联系电话', value: '-' },
  },
  {
    left: { key: 'transferred', label: '是否转单', value: '-' },
    right: { key: 'handleTime', label: '处理时间', value: '-' },
  },
  {
    left: { key: 'appointmentTime', label: '预约时间', value: '-' },
    right: { key: 'acceptanceUnit', label: '受理单位', value: '-' },
  },
  { wide: { key: 'acceptanceRemark', label: '受理备注', value: '-' } },
];

function isPresent(value) {
  if (value === null || value === undefined) {
    return false;
  }

  return typeof value === 'string' ? value.trim() !== '' : true;
}

function pickValue(...values) {
  return values.find(isPresent);
}

function normalizeText(value, fallback = '-') {
  return isPresent(value) ? String(value).trim() : fallback;
}

function normalizeTransferFlag(value) {
  const normalized = normalizeText(value);
  const comparable = normalized.trim().toLowerCase();

  if (comparable === '1' || comparable === 'true' || comparable === '是') {
    return '是';
  }

  if (comparable === '0' || comparable === 'false' || comparable === '否') {
    return '否';
  }

  return normalized;
}

function normalizeCategoryContent(source) {
  const category = pickValue(source.callReflectType, source.category);
  const content = pickValue(source.callReflectContent, source.categoryContent);

  if (isPresent(category) && isPresent(content)) {
    return `${normalizeText(category)}/${normalizeText(content)}`;
  }

  return normalizeText(pickValue(category, content));
}

function isFieldItem(item) {
  return item && typeof item === 'object' && item.key && item.label;
}

function isRowItem(item) {
  return (
    item &&
    typeof item === 'object' &&
    (isFieldItem(item.left) || isFieldItem(item.right) || isFieldItem(item.wide))
  );
}

function columnsToRows(columns) {
  const [leftColumn = [], rightColumn = []] = columns;
  const rowCount = Math.min(
    Math.max(leftColumn.length, rightColumn.length),
    DEFAULT_WORK_ORDER_ACCEPTANCE_ROWS.length,
  );

  if (rowCount === 0) {
    return DEFAULT_WORK_ORDER_ACCEPTANCE_ROWS;
  }

  return Array.from({ length: rowCount }).map((_, index) => {
    const left = leftColumn[index];
    const right = rightColumn[index];

    if (left?.wide === true && !isFieldItem(right)) {
      return { wide: left };
    }

    return {
      ...(isFieldItem(left) ? { left } : null),
      ...(isFieldItem(right) ? { right } : null),
    };
  });
}

export function normalizeWorkOrderAcceptanceRows(data) {
  if (Array.isArray(data) && data.length > 0 && data.every(isRowItem)) {
    return data.slice(0, DEFAULT_WORK_ORDER_ACCEPTANCE_ROWS.length);
  }

  if (
    Array.isArray(data) &&
    data.length > 0 &&
    data.every((column) => Array.isArray(column) && column.every((item) => !item || isFieldItem(item)))
  ) {
    return columnsToRows(data);
  }

  return DEFAULT_WORK_ORDER_ACCEPTANCE_ROWS;
}

export function normalizeWorkOrderAcceptanceDetail(data) {
  const source = data && typeof data === 'object' ? data : {};

  return [
    {
      left: {
        key: 'callPhone',
        label: '来电电话',
        value: normalizeText(pickValue(source.callIncomingMobile, source.callPhone, source.mobile)),
      },
      right: {
        key: 'reflector',
        label: '反应人',
        value: normalizeText(pickValue(source.callIncomingCaller, source.reflector)),
      },
    },
    {
      left: {
        key: 'occurTime',
        label: '发生时间',
        value: normalizeText(pickValue(source.callHappenedTime, source.callHappendTime, source.occurTime)),
      },
      right: {
        key: 'reflectArea',
        label: '反应区域',
        value: normalizeText(pickValue(source.callReflectArea, source.reflectArea)),
      },
    },
    {
      left: {
        key: 'source',
        label: '反映来源',
        value: normalizeText(pickValue(source.callReflectSource, source.source)),
      },
      right: {
        key: 'userNo',
        label: '用户编号',
        value: normalizeText(pickValue(source.customerCode, source.userCode, source.userNo)),
      },
    },
    {
      wide: {
        key: 'address',
        label: '发生地址',
        value: normalizeText(pickValue(source.callAddress, source.address)),
      },
    },
    {
      left: {
        key: 'contact',
        label: '联系人',
        value: normalizeText(pickValue(source.callContacts, source.contact)),
      },
      right: {
        key: 'category',
        label: '类别内容',
        value: normalizeCategoryContent(source),
      },
    },
    {
      left: {
        key: 'urgency',
        label: '紧急程度',
        value: normalizeText(pickValue(source.callLevel, source.urgency)),
      },
      right: {
        key: 'contactPhone',
        label: '联系电话',
        value: normalizeText(pickValue(source.callContactsMobile, source.contactPhone)),
      },
    },
    {
      left: {
        key: 'transferred',
        label: '是否转单',
        value: normalizeTransferFlag(pickValue(source.callTransferFlag, source.transferred)),
      },
      right: {
        key: 'handleTime',
        label: '处理时间',
        value: normalizeText(pickValue(source.processEndTime, source.processLimitTime, source.processStartTime)),
      },
    },
    {
      left: {
        key: 'appointmentTime',
        label: '预约时间',
        value: normalizeText(pickValue(source.callAppointment, source.appointmentTime)),
      },
      right: {
        key: 'acceptanceUnit',
        label: '受理单位',
        value: normalizeText(pickValue(source.callAcceptDeptName, source.acceptanceUnit)),
      },
    },
    {
      wide: {
        key: 'acceptanceRemark',
        label: '受理备注',
        value: normalizeText(pickValue(source.callMemo, source.callDetail, source.callReflectContent)),
      },
    },
  ];
}
