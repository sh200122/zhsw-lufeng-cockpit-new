import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { CloseOutlined } from '@ant-design/icons';
import { Table } from '@vtx/ui';
import {
  buildUserWaterReliefReportColumns,
  normalizeUserWaterReliefReportRows,
  USER_WATER_RELIEF_REPORT_MODAL_PAGE_SIZE,
  USER_WATER_RELIEF_REPORT_MODAL_TITLE,
} from './logic';
import { fetchUserWaterReliefReportPage } from '../service/service';
import './index.less';

const prefix = 'se-user-water-relief-report-modal';
const COCKPIT_SCREEN_CANVAS_SELECTOR = '.cockpit-screen-canvas';

function resolvePortalContainer() {
  if (typeof document === 'undefined') {
    return null;
  }

  return (
    document.querySelector(COCKPIT_SCREEN_CANVAS_SELECTOR) || document.body
  );
}

export default function UserWaterReliefReportModal(props = {}) {
  const {
    visible = true,
    dateRange,
    title = USER_WATER_RELIEF_REPORT_MODAL_TITLE,
    width = 1200,
    pageSize = USER_WATER_RELIEF_REPORT_MODAL_PAGE_SIZE,
    onClose,
    className = '',
  } = props;

  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!visible) {
      return;
    }

    setPage(1);
  }, [visible, dateRange]);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    let cancelled = false;

    async function loadData() {
      setLoading(true);
      let result = {
        rows: [],
        total: 0,
      };

      try {
        result = await fetchUserWaterReliefReportPage({
          page,
          pageSize,
          dateRange,
        });
      } catch (_error) {
        result = {
          rows: [],
          total: 0,
        };
      }

      if (cancelled) {
        return;
      }

      setRows(result.rows);
      setTotal(result.total);
      setLoading(false);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [visible, page, pageSize, dateRange]);

  const columns = useMemo(
    () => buildUserWaterReliefReportColumns(page, pageSize),
    [page, pageSize],
  );

  const dataSource = useMemo(
    () => normalizeUserWaterReliefReportRows(rows),
    [rows],
  );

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
      <div
        className={`${prefix}-panel`}
        style={{ width }}
      >
        <div className={`${prefix}-header`}>
          <div className={`${prefix}-title`}>{title}</div>
          <CloseOutlined
            className={`${prefix}-close`}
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
        </div>
        <div className={`${prefix}-body`}>
          <Table
            className={`${prefix}-table`}
            loading={loading}
            columns={columns}
            dataSource={dataSource}
            pagination={{
              current: page,
              pageSize,
              total,
              showTotal: (value) => `共 ${value} 条`,
              onChange: (nextPage) => setPage(nextPage),
            }}
            scroll={{ y: 460 }}
          />
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    const portalContainer = resolvePortalContainer();
    if (portalContainer) {
      return createPortal(modalNode, portalContainer);
    }
  }

  return modalNode;
}
