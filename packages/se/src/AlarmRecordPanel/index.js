import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { message } from 'antd';
import { AlarmRecordItem, AlarmStatusTabs, Container, MyEmpty } from '@vtx/co';
import { fetchAlarmRecordPage, releaseAlarmRecord } from '../service/service';
import { ALARM_STATUS_ITEMS, normalizeAlarmRows } from './logic';
import './index.less';

const prefix = 'se-alarm-record-panel';
const PAGE_SIZE = 10;
const VISIBLE_COUNT = 7;
const SCROLL_STEP = 1;
const SCROLL_INTERVAL = 60;

export default function AlarmRecord(props) {
  const { distribute, className, ...otherProps } = props;
  const [status, setStatus] = useState('pending');
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);
  const firstLoopRef = useRef(null);
  const pageRef = useRef(0);
  const hasMoreRef = useRef(true);
  const loadingRef = useRef(false);
  const isPausedRef = useRef(false);
  const itemsCountRef = useRef(0);
  const statusRef = useRef(status);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  const loadFirstPage = useCallback(async (nextStatus = statusRef.current) => {
    setLoading(true);
    loadingRef.current = true;

    try {
      const result = await fetchAlarmRecordPage({
        page: 0,
        size: PAGE_SIZE,
        status: nextStatus,
      });

      const nextRows = Array.isArray(result?.rows) ? result.rows : [];
      const total =
        Number.isFinite(Number(result?.total)) ? Number(result.total) : nextRows.length;

      setRows(nextRows);
      setPage(0);
      pageRef.current = 0;
      const nextHasMore = nextRows.length < total && nextRows.length >= PAGE_SIZE;
      setHasMore(nextHasMore);
      hasMoreRef.current = nextHasMore;

      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, []);

  useEffect(() => {
    loadFirstPage(status);
  }, [status, loadFirstPage]);

  const items = useMemo(() => normalizeAlarmRows(rows, status), [rows, status]);
  const shouldScroll = items.length > VISIBLE_COUNT;
  const shouldLoop = !hasMore && shouldScroll;

  useEffect(() => {
    itemsCountRef.current = items.length;
  }, [items.length]);

  const handleRelease = useCallback(
    async (row) => {
      const id = row?.id ?? row?.alarmId;
      if (!id) {
        return;
      }

      await releaseAlarmRecord({ ids: id });
      message.success('解除成功');
      loadFirstPage();
    },
    [loadFirstPage],
  );

  const handleDispatch = useCallback(
    async (row) => {
      if (!distribute) {
        return;
      }

      const hide = message.loading('正在派单...', 0);
      try {
        await distribute(row);
      } finally {
        hide();
      }
    },
    [distribute],
  );

  const handleAction = useCallback(
    (item, action) => {
      if (action.key === 'dispatch') {
        handleDispatch(item.raw);
        return;
      }

      if (action.key === 'resolve') {
        handleRelease(item.raw);
      }
    },
    [handleDispatch, handleRelease],
  );

  useEffect(() => {
    const listEl = listRef.current;

    if (!listEl) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (isPausedRef.current) {
        return;
      }

      const { scrollHeight, clientHeight, scrollTop } = listEl;
      const firstLoopHeight = firstLoopRef.current?.offsetHeight ?? scrollHeight;

      if (itemsCountRef.current <= VISIBLE_COUNT) {
        return;
      }

      const effectiveScrollHeight = shouldLoop ? firstLoopHeight : scrollHeight;
      const nearBottom = scrollTop + clientHeight >= effectiveScrollHeight - 32;
      if (nearBottom && hasMoreRef.current && !loadingRef.current) {
        setLoading(true);
        loadingRef.current = true;
        const nextPage = pageRef.current + 1;

        fetchAlarmRecordPage({
          page: nextPage,
          size: PAGE_SIZE,
          status: statusRef.current,
        })
          .then((result) => {
            const nextRows = Array.isArray(result?.rows) ? result.rows : [];
            const total = Number.isFinite(Number(result?.total))
              ? Number(result.total)
              : nextRows.length;
            let mergedLength = 0;

            setRows((prev) => {
              const merged = [...prev, ...nextRows];
              mergedLength = merged.length;
              return merged;
            });
            setPage(nextPage);
            pageRef.current = nextPage;
            const nextHasMore = mergedLength < total && nextRows.length >= PAGE_SIZE;
            setHasMore(nextHasMore);
            hasMoreRef.current = nextHasMore;
          })
          .finally(() => {
            setLoading(false);
            loadingRef.current = false;
          });
        return;
      }

      if (shouldLoop && firstLoopHeight > 0) {
        const nextScrollTop = scrollTop + SCROLL_STEP;
        listEl.scrollTop =
          nextScrollTop >= firstLoopHeight
            ? nextScrollTop - firstLoopHeight
            : nextScrollTop;
        return;
      }

      if (scrollTop + clientHeight >= scrollHeight - 1) {
        listEl.scrollTop = 0;
        return;
      }

      listEl.scrollTop += SCROLL_STEP;
    }, SCROLL_INTERVAL);

    return () => {
      window.clearInterval(timer);
    };
  }, [shouldLoop, shouldScroll, status]);

  const renderItem = (item, duplicate = false) => (
    <AlarmRecordItem
      key={duplicate ? `${item.key}-duplicate` : item.key}
      typeLabel={item.typeLabel}
      monitorPoint={item.monitorPoint}
      message={item.message}
      theme={item.theme}
      actions={item.actions}
      onAction={(action) => handleAction(item, action)}
      className={`${prefix}-item`}
    />
  );

  return (
    <Container
      title="报警记录"
      className={[prefix, className].filter(Boolean).join(' ')}
      bodyClassName={`${prefix}-body`}
      {...otherProps}
    >
      <AlarmStatusTabs
        items={ALARM_STATUS_ITEMS}
        value={status}
        onChange={setStatus}
        className={`${prefix}-tabs`}
      />

      <div
        className={`${prefix}-list${shouldScroll ? ` ${prefix}-list-scrollable` : ''}`}
        ref={listRef}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
      >
        <div className={`${prefix}-list-loop`} ref={firstLoopRef}>
          {items.map((item) => renderItem(item))}
        </div>
        {shouldLoop ? (
          <div className={`${prefix}-list-loop`} aria-hidden>
            {items.map((item) => renderItem(item, true))}
          </div>
        ) : null}
        {!loading && items.length === 0 ? (
          <MyEmpty text="暂无报警记录" className={`${prefix}-empty`} />
        ) : null}
      </div>
    </Container>
  );
}
