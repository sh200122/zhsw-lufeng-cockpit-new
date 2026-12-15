import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { CloseOutlined } from '@ant-design/icons';
import { MarketingContainer } from '@vtx/co';
import { Text } from '@vtx/ui';
import {
  WORK_ORDER_ACCEPTANCE_TITLE,
  normalizeWorkOrderAcceptanceRows,
} from './logic';
import { fetchWorkOrderAcceptanceDetail } from '../service/service';
import './index.less';

const prefix = 'se-work-order-acceptance';
const COCKPIT_SCREEN_CANVAS_SELECTOR = '.cockpit-screen-canvas';

function resolvePortalContainer() {
  if (typeof document === 'undefined') {
    return null;
  }

  return (
    document.querySelector(COCKPIT_SCREEN_CANVAS_SELECTOR) || document.body
  );
}

function FieldItem({ item }) {
  if (!item) {
    return <div className={`${prefix}-field-placeholder`} />;
  }

  return (
    <div className={`${prefix}-field`}>
      <Text text={item.label} className={`${prefix}-field-label`} />
      <Text text="：" className={`${prefix}-field-colon`} />
      <Text
        text={item.value}
        className={`${prefix}-field-value`}
        title={typeof item.value === 'string' ? item.value : undefined}
      />
    </div>
  );
}

function WorkOrderAcceptanceContent(props) {
  const {
    data,
    title = WORK_ORDER_ACCEPTANCE_TITLE,
    className = '',
    id,
    detailId,
    inModal = false,
  } = props;
  const isControlled = data !== undefined;
  const resolvedId = detailId ?? id;
  const [remoteRows, setRemoteRows] = useState();
  const rows = useMemo(
    () => normalizeWorkOrderAcceptanceRows(isControlled ? data : remoteRows),
    [data, isControlled, remoteRows],
  );

  useEffect(() => {
    if (isControlled) {
      return undefined;
    }

    let cancelled = false;

    async function loadDetail() {
      try {
        const nextRows = await fetchWorkOrderAcceptanceDetail({ id: resolvedId });

        if (!cancelled) {
          setRemoteRows(nextRows);
        }
      } catch (_error) {
        if (!cancelled) {
          setRemoteRows(undefined);
        }
      }
    }

    setRemoteRows(undefined);

    if (resolvedId !== undefined && resolvedId !== null && resolvedId !== '') {
      loadDetail();
    }

    return () => {
      cancelled = true;
    };
  }, [isControlled, resolvedId]);

  return (
    <MarketingContainer
      title={title}
      width={752}
      height={396}
      className={`${prefix}${className ? ` ${className}` : ''}`}
      bodyClassName={`${prefix}-body`}
      style={inModal ? { background: 'rgba(6, 28, 52, 0.96)' } : undefined}
    >
      <div className={`${prefix}-rows`}>
        {rows.map((row, rowIndex) => (
          <div
            key={row.wide?.key || row.left?.key || row.right?.key || `row-${rowIndex}`}
            className={`${prefix}-row${row.wide ? ` ${prefix}-row-wide` : ''}`}
          >
            {row.wide ? (
              <FieldItem item={row.wide} />
            ) : (
              <>
                <FieldItem item={row.left} />
                <FieldItem item={row.right} />
              </>
            )}
          </div>
        ))}
      </div>
    </MarketingContainer>
  );
}

export default function WorkOrderAcceptance(props = {}) {
  const {
    visible,
    onClose,
    className = '',
    modalClassName = '',
    ...contentProps
  } = props;
  const isModal = visible !== undefined;

  if (isModal && !visible) {
    return null;
  }

  const content = (
    <WorkOrderAcceptanceContent
      {...contentProps}
      className={className}
      inModal
    />
  );

  if (!isModal) {
    return content;
  }

  const modalNode = (
    <div className={classNames(`${prefix}-modal`, modalClassName)}>
      <div
        className={`${prefix}-modal-mask`}
        onClick={onClose}
        aria-hidden
      />
      <div className={`${prefix}-modal-panel`}>
        <CloseOutlined
          className={`${prefix}-modal-close`}
          onClick={onClose}
          role="button"
          aria-label="关闭"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onClose?.();
            }
          }}
        />
        {content}
      </div>
    </div>
  );

  const portalContainer = resolvePortalContainer();

  if (portalContainer) {
    return createPortal(modalNode, portalContainer);
  }

  return modalNode;
}
