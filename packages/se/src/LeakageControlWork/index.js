import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { Container, FactorLeakage, GeneralModel, PipeNetworkCard } from '@vtx/co';
import { Text } from '@vtx/ui';
import { fetchLeakageControlWorkModel } from '../service/service';
import {
  buildLeakageControlWorkCardProps,
  buildLeakageControlWorkHistoryCaseUrl,
  DEFAULT_LEAKAGE_CONTROL_WORK_SCROLL_INTERVAL,
  DEFAULT_LEAKAGE_CONTROL_WORK_SCROLL_STEP,
  LEAKAGE_CONTROL_WORK_HISTORY_MODAL_SIZE,
  LEAKAGE_CONTROL_WORK_HISTORY_MODAL_TITLE,
  LEAKAGE_CONTROL_WORK_SIZE,
  normalizeLeakageControlWorkModel,
  resolveLeakageControlWorkOrderDetailId,
  resolveLeakageControlWorkPortalContainer,
} from './logic';
import './index.less';

const prefix = 'se-leakage-control-work';
const LOAD_MORE_THRESHOLD = 8;

function LeakageControlWorkHistoryModal(props) {
  const { visible, detailId, onClose } = props;

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    const handleMessage = (event) => {
      if (event?.data?.includes?.('close')) {
        onClose?.();
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [onClose, visible]);

  if (!visible || !detailId) {
    return null;
  }

  const iframeSrc = buildLeakageControlWorkHistoryCaseUrl({ id: detailId });
  const modalNode = (
    <div className={`${prefix}-history-modal-overlay`}>
      <div
        className={`${prefix}-history-modal-mask`}
        onClick={onClose}
        aria-hidden
      />
      <div className={`${prefix}-history-modal-panel`}>
        <GeneralModel
          title={LEAKAGE_CONTROL_WORK_HISTORY_MODAL_TITLE}
          closable
          onClose={onClose}
          className={`${prefix}-history-modal`}
          style={{
            width: LEAKAGE_CONTROL_WORK_HISTORY_MODAL_SIZE.width,
            height: LEAKAGE_CONTROL_WORK_HISTORY_MODAL_SIZE.height,
            minHeight: LEAKAGE_CONTROL_WORK_HISTORY_MODAL_SIZE.height,
          }}
          bodyClassName={`${prefix}-history-modal-body`}
        >
          <iframe
            className={`${prefix}-history-modal-iframe`}
            src={iframeSrc}
            title={LEAKAGE_CONTROL_WORK_HISTORY_MODAL_TITLE}
            frameBorder="0"
          />
        </GeneralModel>
      </div>
    </div>
  );

  const portalContainer =
    typeof document !== 'undefined' ? resolveLeakageControlWorkPortalContainer(document) : null;

  if (portalContainer) {
    return createPortal(modalNode, portalContainer);
  }

  return modalNode;
}

function SectionDivider({ title, className }) {
  return (
    <div className={classNames(`${prefix}-divider`, className)}>
      <div className={`${prefix}-divider-line`} />
      <Text text={title} className={`${prefix}-divider-text`} />
    </div>
  );
}

export default function LeakageControlWork(props = {}) {
  const {
    model,
    autoFetch = true,
    autoPlay = true,
    requestParams,
    scrollStep = DEFAULT_LEAKAGE_CONTROL_WORK_SCROLL_STEP,
    scrollInterval = DEFAULT_LEAKAGE_CONTROL_WORK_SCROLL_INTERVAL,
    onCardClick,
    className,
    style,
    ...otherProps
  } = props;
  const [remoteModel, setRemoteModel] = useState(null);
  const [historyModal, setHistoryModal] = useState({
    visible: false,
    detailId: undefined,
  });
  const listRef = useRef(null);
  const isPausedRef = useRef(false);
  const shouldFetch = autoFetch && model === undefined;
  const resolvedRequestParams = useMemo(
    () => (requestParams && typeof requestParams === 'object' ? requestParams : {}),
    [requestParams],
  );

  useEffect(() => {
    if (!shouldFetch) {
      return undefined;
    }

    let cancelled = false;
    fetchLeakageControlWorkModel(resolvedRequestParams).then((data) => {
      if (!cancelled) {
        setRemoteModel(data);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [resolvedRequestParams, shouldFetch]);

  const resolvedModel = useMemo(
    () => normalizeLeakageControlWorkModel(model ?? remoteModel),
    [model, remoteModel],
  );
  const workOrders = resolvedModel.workOrders;

  const handleCloseHistoryModal = useCallback(() => {
    setHistoryModal({
      visible: false,
      detailId: undefined,
    });
    isPausedRef.current = false;
  }, []);

  const handleCardClick = useCallback((item) => {
    const detailId = resolveLeakageControlWorkOrderDetailId(item);

    if (!detailId) {
      return;
    }

    isPausedRef.current = true;
    setHistoryModal({
      visible: true,
      detailId,
    });
    onCardClick?.(item, detailId);
  }, [onCardClick]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [workOrders]);

  useEffect(() => {
    if (!autoPlay || !workOrders.length) {
      return undefined;
    }

    const listEl = listRef.current;

    if (!listEl) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (isPausedRef.current) {
        return;
      }

      const { scrollHeight, clientHeight, scrollTop } = listEl;

      if (scrollHeight <= clientHeight) {
        return;
      }

      const nearBottom = scrollTop + clientHeight >= scrollHeight - LOAD_MORE_THRESHOLD;

      if (nearBottom) {
        listEl.scrollTop = 0;
        return;
      }

      listEl.scrollTop += scrollStep;
    }, scrollInterval);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    autoPlay,
    workOrders.length,
    scrollInterval,
    scrollStep,
  ]);

  return (
    <div
      className={classNames(prefix, className)}
      style={{
        width: LEAKAGE_CONTROL_WORK_SIZE.width,
        height: LEAKAGE_CONTROL_WORK_SIZE.height,
        ...style,
      }}
      {...otherProps}
    >
      <Container
        title={resolvedModel.title}
        className={`${prefix}-title`}
      />

      <SectionDivider
        title={resolvedModel.sectionTitles.metrics}
        className={`${prefix}-divider-metrics`}
      />

      <div className={`${prefix}-metrics-row`}>
        {resolvedModel.metrics.map((metric) => (
          <div key={metric.key} className={`${prefix}-metric-item`}>
            <FactorLeakage
              label={metric.label}
              value={metric.value}
              unit={metric.unit}
              theme={metric.theme}
              size="large"
              icon={metric.icon}
              iconSrc={metric.iconSrc}
            />
          </div>
        ))}
      </div>

      <SectionDivider
        title={resolvedModel.sectionTitles.workOrders}
        className={`${prefix}-divider-work-orders`}
      />

      <div
        className={`${prefix}-cards-viewport`}
        ref={listRef}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
      >
        <div className={`${prefix}-cards-column`}>
          {workOrders.length ? workOrders.map((item) => {
            const cardProps = buildLeakageControlWorkCardProps(item);

            return (
              <PipeNetworkCard
                key={item.key}
                {...cardProps}
                statusLabel={item.statusLabel}
                className={`${prefix}-card ${prefix}-card-clickable`}
                onClick={() => handleCardClick(item)}
              />
            );
          }) : (
            <Text text="暂无工单" className={`${prefix}-empty`} />
          )}
        </div>
      </div>

      <LeakageControlWorkHistoryModal
        visible={historyModal.visible}
        detailId={historyModal.detailId}
        onClose={handleCloseHistoryModal}
      />
    </div>
  );
}
