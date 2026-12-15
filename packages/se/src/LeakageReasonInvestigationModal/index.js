import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { MarketingModel } from '@vtx/co';
import { DatePicker, TreeSelect } from '@vtx/ui';
import ExplosionReason from '../ExplosionReason';
import NighttimeLeakage from '../NighttimeLeakage';
import PartitionHealthReasons from '../PartitionHealthReasons';
import ProblemDiagnosis from '../ProblemDiagnosis';
import RecommendedMeasures from '../RecommendedMeasures';
import {
  fetchPartitionSettingList,
  fetchPartitionSetting,
} from '../service/service';
import {
  buildLeakageReasonInvestigationRequestContext,
  buildPartitionOverviewLevelTreeData,
  LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH,
  LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID,
  LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_LEVEL,
  LEAKAGE_REASON_INVESTIGATION_MODAL_SIZE,
  LEAKAGE_REASON_INVESTIGATION_MODAL_TITLE,
  resolveLeakageReasonInvestigationMonthValue,
  resolveLeakageReasonInvestigationPartitionId,
  resolvePortalContainer,
} from './logic';
import './index.less';

const prefix = 'se-leakage-reason-investigation-modal';

export {
  LEAKAGE_REASON_INVESTIGATION_MODAL_TITLE,
  LEAKAGE_REASON_INVESTIGATION_MODAL_SIZE,
  LEAKAGE_REASON_INVESTIGATION_BODY_HEIGHT,
  LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH,
  LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID,
  LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_LEVEL,
  LEAKAGE_REASON_INVESTIGATION_DEFAULT_TIME_TYPE,
  buildLeakageReasonInvestigationRequestContext,
  buildPartitionOverviewLevelSelectItems,
  normalizePartitionOverviewLevelSelectOptions,
  resolveLeakageReasonInvestigationMonthValue,
} from './logic';

export default function LeakageReasonInvestigationModal(props = {}) {
  const {
    visible = false,
    onClose,
    className = '',
    partitionId,
    partitionInfo: partitionInfoProp,
    partitionAreaId,
    level,
    partitionLevel,
    timeType,
    timeValue,
    month,
    startDate,
    endDate,
    explosionReasonModel,
    nighttimeLeakageModel,
    partitionHealthReasonsModel,
  } = props;
  const [partitionInfo, setPartitionInfo] = useState(null);
  const [partitionOptions, setPartitionOptions] = useState([]);
  const [filterPartitionId, setFilterPartitionId] = useState(
    () => String(resolveLeakageReasonInvestigationPartitionId(partitionId, partitionInfoProp)),
  );
  const [filterMonthValue, setFilterMonthValue] = useState(() =>
    resolveLeakageReasonInvestigationMonthValue({ month, timeValue }),
  );

  useEffect(() => {
    if (!visible) {
      return;
    }

    setFilterPartitionId(
      String(resolveLeakageReasonInvestigationPartitionId(partitionId, partitionInfoProp)),
    );
    setFilterMonthValue(resolveLeakageReasonInvestigationMonthValue({ month, timeValue }));
  }, [visible, month, partitionId, partitionInfoProp, timeValue]);

  useEffect(() => {
    if (!visible) {
      setPartitionOptions([]);
      return undefined;
    }

    let cancelled = false;

    fetchPartitionSettingList()
      .then((options) => {
        if (!cancelled) {
          setPartitionOptions(options);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPartitionOptions([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [visible]);

  useEffect(() => {
    if (!visible || !partitionOptions.length) {
      return;
    }

    const hasCurrent = partitionOptions.some((item) => String(item.id) === String(filterPartitionId));

    if (hasCurrent) {
      return;
    }

    const preferredPartitionId = resolveLeakageReasonInvestigationPartitionId(
      partitionId,
      partitionInfoProp,
    );
    const matched = partitionOptions.find(
      (item) => String(item.id) === String(preferredPartitionId),
    );

    setFilterPartitionId(String(matched?.id ?? partitionOptions[0]?.id ?? ''));
  }, [filterPartitionId, partitionId, partitionInfoProp, partitionOptions, visible]);

  const selectedPartitionOption = useMemo(
    () =>
      partitionOptions.find((item) => String(item.id) === String(filterPartitionId))
      || null,
    [filterPartitionId, partitionOptions],
  );
  const propPartitionId = partitionInfoProp?.id ?? partitionInfoProp?.partitionId;
  const usePropPartitionInfo = (
    partitionInfoProp
    && propPartitionId != null
    && String(propPartitionId) === String(filterPartitionId)
  );
  const effectivePartitionAreaId = usePropPartitionInfo
    ? partitionAreaId
    : undefined;

  const requestContext = useMemo(
    () => buildLeakageReasonInvestigationRequestContext({
      partitionId: filterPartitionId,
      partitionInfo: usePropPartitionInfo ? partitionInfoProp : partitionInfo,
      partitionAreaId: effectivePartitionAreaId,
      level: selectedPartitionOption?.level ?? level,
      partitionLevel: selectedPartitionOption?.partitionLevel ?? partitionLevel,
      timeType,
      timeValue: filterMonthValue.format('YYYY-MM-DD'),
      month: filterMonthValue.format('YYYY-MM'),
      startDate,
      endDate,
    }),
    [
      endDate,
      effectivePartitionAreaId,
      filterMonthValue,
      partitionInfo,
      partitionInfoProp,
      filterPartitionId,
      level,
      partitionLevel,
      selectedPartitionOption,
      startDate,
      timeType,
      usePropPartitionInfo,
    ],
  );

  useEffect(() => {
    if (!visible) {
      setPartitionInfo(null);
      return undefined;
    }
    if (
      usePropPartitionInfo
    ) {
      setPartitionInfo(partitionInfoProp);
      return undefined;
    }

    if (!requestContext.partitionId) {
      setPartitionInfo(null);
      return undefined;
    }

    let cancelled = false;

    fetchPartitionSetting({ id: requestContext.partitionId })
      .then((data) => {
        if (!cancelled) {
          setPartitionInfo(data || null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPartitionInfo(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [partitionInfoProp, requestContext.partitionId, usePropPartitionInfo, visible]);

  const resolvedPartitionInfo = (() => {
    if (usePropPartitionInfo) {
      return partitionInfoProp;
    }

    return partitionInfo;
  })();
  const resolvedPartitionId = requestContext.partitionId || undefined;
  const resolvedPartitionAreaId = requestContext.partitionAreaId || undefined;
  const partitionSelectItems = useMemo(
    () => buildPartitionOverviewLevelTreeData(partitionOptions),
    [partitionOptions],
  );
  const moduleQueryKey = `${requestContext.level}-${requestContext.partitionId}-${requestContext.timeValue}`;

  if (!visible) {
    return null;
  }

  const modalNode = (
    <div className={classNames(`${prefix}-overlay`, className)}>
      <div
        className={`${prefix}-mask`}
        onClick={onClose}
        aria-hidden
      />
      <div className={`${prefix}-panel`}>
        <MarketingModel
          title={LEAKAGE_REASON_INVESTIGATION_MODAL_TITLE}
          extra={(
            <div className={`${prefix}-extra`}>
              <div className={`${prefix}-partition-tree-field`}>
                <span className={`${prefix}-partition-tree-label`}>分区：</span>
                <TreeSelect
                  className={`${prefix}-partition-tree-select`}
                  treeData={partitionSelectItems}
                  value={requestContext.partitionId || undefined}
                  width={220}
                  height={28}
                  fontSize={14}
                  paddingLeft={12}
                  paddingRight={28}
                  arrowRight={8}
                  placeholder="请选择分区"
                  getPopupContainer={(triggerNode) => triggerNode?.parentElement || document.body}
                  onChange={(nextPartitionId) => {
                    setFilterPartitionId(String(nextPartitionId ?? ''));
                  }}
                />
              </div>
              <DatePicker
                picker="month"
                className={`${prefix}-month-picker`}
                value={filterMonthValue}
                width={201}
                onChange={(_date, nextMonth) => {
                  if (nextMonth) {
                    setFilterMonthValue(nextMonth.startOf('month'));
                  }
                }}
              />
            </div>
          )}
          closable
          onClose={onClose}
          className={`${prefix}-model`}
          style={{
            width: LEAKAGE_REASON_INVESTIGATION_MODAL_SIZE.width,
            height: LEAKAGE_REASON_INVESTIGATION_MODAL_SIZE.height,
          }}
          bodyClassName={`${prefix}-body`}
        >
          <div className={`${prefix}-scroll`}>
            <NighttimeLeakage
              key={`nighttime-leakage-${moduleQueryKey}`}
              className={`${prefix}-block`}
              width={LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH}
              model={nighttimeLeakageModel}
              partitionName={selectedPartitionOption?.name}
              partitionId={resolvedPartitionId}
              partitionInfo={resolvedPartitionInfo || undefined}
              partitionAreaId={resolvedPartitionAreaId}
              level={requestContext.level}
              timeType={requestContext.timeType}
              timeValue={requestContext.timeValue}
              startDate={requestContext.startDate}
              endDate={requestContext.endDate}
            />
            <ExplosionReason
              key={`explosion-reason-${moduleQueryKey}`}
              className={`${prefix}-block`}
              width={LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH}
              model={explosionReasonModel}
              partitionId={resolvedPartitionId}
              partitionInfo={resolvedPartitionInfo || undefined}
              level={requestContext.level}
              timeType={requestContext.timeType}
              timeValue={requestContext.timeValue}
            />
            <PartitionHealthReasons
              key={`partition-health-reasons-${moduleQueryKey}`}
              className={`${prefix}-block`}
              width={LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH}
              model={partitionHealthReasonsModel}
              partitionId={resolvedPartitionId}
              level={requestContext.level}
              month={requestContext.month}
            />
            <ProblemDiagnosis
              className={`${prefix}-block`}
              width={LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH}
              partitionId={resolvedPartitionId}
              level={requestContext.level}
              month={requestContext.month}
              timeType={requestContext.timeType}
              timeValue={requestContext.timeValue}
            />
            <RecommendedMeasures
              className={`${prefix}-block`}
              width={LEAKAGE_REASON_INVESTIGATION_CONTENT_WIDTH}
              partitionId={resolvedPartitionId}
              level={requestContext.level}
              month={requestContext.month}
              timeType={requestContext.timeType}
              timeValue={requestContext.timeValue}
            />
          </div>
        </MarketingModel>
      </div>
    </div>
  );

  const portalContainer =
    typeof document !== 'undefined' ? resolvePortalContainer(document) : null;

  if (portalContainer) {
    return createPortal(modalNode, portalContainer);
  }

  return modalNode;
}
