import dayjs from 'dayjs';
import { resolvePartitionHealthReasonsMonth } from '../PartitionHealthReasons/logic';
import { resolvePortalContainer as resolveUserModalPortalContainer } from '../UserWaterBehaviorModal/logic';

export const LEAKAGE_REASON_INVESTIGATION_MODAL_TITLE = '漏损原因排查';

export const LEAKAGE_REASON_INVESTIGATION_SECTION_PHYSICAL = '物理漏损原因排查';
export const LEAKAGE_REASON_INVESTIGATION_SECTION_APPARENT = '表观原因排查';

export const LEAKAGE_REASON_INVESTIGATION_MODAL_SIZE = {
  width: 1432,
  height: 680,
};

export const LEAKAGE_REASON_INVESTIGATION_BODY_HEIGHT = 595;

export const LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH = 1400;

export const LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID = '';
export const LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_LEVEL = 3;
export const LEAKAGE_REASON_INVESTIGATION_DEFAULT_TIME_TYPE = 'month';

function isPresent(value) {
  return value != null && value !== '';
}

export function resolveLeakageReasonInvestigationPartitionId(partitionId, partitionInfo) {
  if (isPresent(partitionId)) {
    return partitionId;
  }

  const partitionInfoId = partitionInfo?.id ?? partitionInfo?.partitionId;
  return isPresent(partitionInfoId)
    ? partitionInfoId
    : LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID;
}

export function resolveLeakageReasonInvestigationMonthValue(props = {}) {
  const { month, timeValue } = props;

  if (typeof month === 'string' && /^\d{4}-\d{2}$/.test(month)) {
    const parsed = dayjs(month, 'YYYY-MM');

    if (parsed.isValid()) {
      return parsed.startOf('month');
    }
  }

  if (month) {
    const parsed = dayjs(month);

    if (parsed.isValid()) {
      return parsed.startOf('month');
    }
  }

  if (timeValue) {
    const parsed = dayjs(timeValue);

    if (parsed.isValid()) {
      return parsed.startOf('month');
    }
  }

  return dayjs().startOf('month');
}

export function normalizePartitionOverviewLevelSelectOptions(source) {
  if (Array.isArray(source)) {
    return normalizePartitionOverviewLevelSelectOptionList(source);
  }

  if (source && typeof source === 'object') {
    const nestedLists = Object.values(source).filter(Array.isArray);

    if (nestedLists.length) {
      return nestedLists.flatMap((list, listIndex) =>
        normalizePartitionOverviewLevelSelectOptionList(list, undefined, listIndex),
      );
    }

    if (Array.isArray(source.rows)) {
      return normalizePartitionOverviewLevelSelectOptionList(source.rows);
    }

    if (Array.isArray(source.list)) {
      return normalizePartitionOverviewLevelSelectOptionList(source.list);
    }
  }

  return [];
}

function normalizePartitionOverviewLevelSelectOptionList(list, fallbackParentId, prefix = '') {
  return list.flatMap((item, index) => {
    const normalized = normalizePartitionOverviewLevelSelectOption(
      item,
      prefix !== '' ? `${prefix}-${index}` : index,
      fallbackParentId,
    );

    if (!normalized) {
      return [];
    }

    const children = Array.isArray(item?.children)
      ? normalizePartitionOverviewLevelSelectOptionList(item.children, normalized.id, `${normalized.id}-children`)
      : [];

    return [normalized, ...children];
  });
}

function normalizePartitionOverviewLevelSelectOption(item, index, fallbackParentId) {
  if (item == null) {
    return null;
  }

  const level = item.level ?? item.partitionLevel;
  const parentId = item.parentId
    ?? item.parent_id
    ?? item.pid
    ?? item.pId
    ?? item.parentPartitionId
    ?? item.parentCode
    ?? item.parentKey
    ?? fallbackParentId;
  const id = item.id
    ?? item.partitionId
    ?? item.code
    ?? item.key
    ?? (level != null ? String(level) : `partition-${index}`);
  const name = item.partitionName
    ?? item.name
    ?? item.label
    ?? item.title
    ?? item.levelName
    ?? '';

  if (!name) {
    return null;
  }

  return {
    ...item,
    level: level != null ? Number(level) : undefined,
    id: String(id),
    parentId: isPresent(parentId) ? String(parentId) : undefined,
    name: String(name),
  };
}

export function resolveLeakageReasonInvestigationPartitionLevel(level, partitionLevel) {
  const resolved = level ?? partitionLevel ?? LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_LEVEL;
  return String(resolved);
}

export function buildPartitionOverviewLevelSelectItems(options = []) {
  return options.map((item) => ({
    key: String(item.id),
    label: item.name,
  }));
}

export function buildPartitionOverviewLevelTreeData(options = []) {
  const nodeMap = new Map();
  const roots = [];

  options.forEach((item) => {
    const id = String(item.id);
    nodeMap.set(id, {
      title: item.name,
      value: id,
      key: id,
      children: [],
    });
  });

  options.forEach((item) => {
    const id = String(item.id);
    const node = nodeMap.get(id);
    const parentId = item.parentId != null ? String(item.parentId) : undefined;

    if (parentId && parentId !== id && nodeMap.has(parentId)) {
      nodeMap.get(parentId).children.push(node);
      return;
    }

    roots.push(node);
  });

  const pruneEmptyChildren = (nodes) =>
    nodes.map((node) => {
      if (!node.children.length) {
        const { children, ...leafNode } = node;
        return leafNode;
      }

      return {
        ...node,
        children: pruneEmptyChildren(node.children),
      };
    });

  return pruneEmptyChildren(roots);
}

export function resolveLeakageReasonInvestigationTimeValue(timeValue, month) {
  if (timeValue) {
    return timeValue;
  }

  if (typeof month === 'string' && /^\d{4}-\d{2}$/.test(month)) {
    return `${month}-01`;
  }

  if (month) {
    const parsed = dayjs(month);

    if (parsed.isValid()) {
      return parsed.startOf('month').format('YYYY-MM-DD');
    }
  }

  return dayjs().startOf('month').format('YYYY-MM-DD');
}

export function buildLeakageReasonInvestigationRequestContext(props = {}) {
  const {
    partitionId,
    partitionInfo,
    partitionAreaId,
    level,
    partitionLevel,
    timeType = LEAKAGE_REASON_INVESTIGATION_DEFAULT_TIME_TYPE,
    timeValue,
    month,
    startDate,
    endDate,
  } = props;
  const resolvedPartitionId = resolveLeakageReasonInvestigationPartitionId(
    partitionId,
    partitionInfo,
  );
  const resolvedTimeValue = resolveLeakageReasonInvestigationTimeValue(timeValue, month);
  const resolvedLevel = resolveLeakageReasonInvestigationPartitionLevel(level, partitionLevel);

  return {
    partitionId: resolvedPartitionId,
    partitionAreaId: partitionAreaId ?? partitionInfo?.id ?? resolvedPartitionId,
    level: resolvedLevel,
    timeType,
    timeValue: resolvedTimeValue,
    month: resolvePartitionHealthReasonsMonth(month || resolvedTimeValue),
    startDate,
    endDate,
  };
}

export function resolvePortalContainer(documentRef) {
  return resolveUserModalPortalContainer(documentRef);
}
