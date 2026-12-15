import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import { Container, PressurePointInfoCard } from '@vtx/co';
import {
  DEFAULT_WORK_ORDER_TRACKING_ITEMS,
  DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
  DEFAULT_WORK_ORDER_TRACKING_SCROLL_INTERVAL,
  DEFAULT_WORK_ORDER_TRACKING_SCROLL_STEP,
  normalizeWorkOrderTrackingItems,
  resolveWorkOrderTrackingDetailId,
} from '../WorkOrderTracking/logic';
import { fetchWorkOrderTrackingPage } from '../service/service';
import WorkOrderAcceptance from '../WorkOrderAcceptance';
import { CUSTOMER_SERVICE_WORK_ORDER_TITLE } from './logic';
import './index.less';

const prefix = 'se-pressure-point-overview-list';
const LOAD_MORE_THRESHOLD = 32;

export default function PressurePointOverviewList(props = {}) {
  const {
    title = CUSTOMER_SERVICE_WORK_ORDER_TITLE,
    data,
    items,
    className,
    style,
    cardClassName,
    cardProps,
    pageSize = DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
    queryParams,
    autoPlay = true,
    scrollStep = DEFAULT_WORK_ORDER_TRACKING_SCROLL_STEP,
    scrollInterval = DEFAULT_WORK_ORDER_TRACKING_SCROLL_INTERVAL,
    onCardClick,
    ...otherProps
  } = props;
  const listRef = useRef(null);
  const loadingRef = useRef(false);
  const mountedRef = useRef(false);
  const isPausedRef = useRef(false);
  const pageRef = useRef(0);
  const hasMoreRef = useRef(true);
  const acceptanceVisibleRef = useRef(false);
  const sourceItems = data ?? items;
  const isControlled = sourceItems !== undefined;
  const [rows, setRows] = useState(normalizeWorkOrderTrackingItems(DEFAULT_WORK_ORDER_TRACKING_ITEMS));
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [acceptanceModal, setAcceptanceModal] = useState({
    visible: false,
    detailId: undefined,
  });

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    acceptanceVisibleRef.current = acceptanceModal.visible;
  }, [acceptanceModal.visible]);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  const normalizedSourceItems = useMemo(
    () => normalizeWorkOrderTrackingItems(sourceItems),
    [sourceItems],
  );

  const updateHasMore = useCallback((loadedCount, nextTotal, lastBatchSize) => {
    const safeTotal = Number.isFinite(Number(nextTotal)) ? Number(nextTotal) : loadedCount;
    const nextHasMore = loadedCount < safeTotal && lastBatchSize >= pageSize;

    setHasMore(nextHasMore);
    hasMoreRef.current = nextHasMore;
  }, [pageSize]);

  const loadFirstPage = useCallback(async () => {
    if (isControlled) {
      return;
    }

    if (loadingRef.current) {
      return;
    }

    loadingRef.current = true;

    try {
      const firstPage = await fetchWorkOrderTrackingPage({
        page: 0,
        size: pageSize,
        ...queryParams,
      });
      const nextRows = normalizeWorkOrderTrackingItems(firstPage.rows);

      if (!mountedRef.current) {
        return;
      }

      setRows(nextRows);
      setPage(0);
      pageRef.current = 0;
      updateHasMore(nextRows.length, firstPage.total, nextRows.length);

      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }
    } catch (_error) {
      if (mountedRef.current) {
        setRows((current) => current);
      }
    } finally {
      loadingRef.current = false;
    }
  }, [isControlled, pageSize, queryParams, updateHasMore]);

  const appendNextPage = useCallback(async () => {
    if (isControlled || loadingRef.current || !hasMoreRef.current) {
      return;
    }

    loadingRef.current = true;
    const nextPage = pageRef.current + 1;

    try {
      const nextData = await fetchWorkOrderTrackingPage({
        page: nextPage,
        size: pageSize,
        ...queryParams,
      });
      const nextRows = normalizeWorkOrderTrackingItems(nextData.rows);

      if (!mountedRef.current) {
        return;
      }

      let mergedLength = 0;

      setRows((current) => {
        const merged = [...current, ...nextRows];
        mergedLength = merged.length;
        return merged;
      });
      setPage(nextPage);
      pageRef.current = nextPage;
      updateHasMore(mergedLength, nextData.total, nextRows.length);
    } catch (_error) {
      if (mountedRef.current) {
        setRows((current) => current);
      }
    } finally {
      loadingRef.current = false;
    }
  }, [isControlled, pageSize, queryParams, updateHasMore]);

  useEffect(() => {
    if (isControlled) {
      setVisibleCount(pageSize);

      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }

      return undefined;
    }

    loadFirstPage();

    return undefined;
  }, [isControlled, loadFirstPage, pageSize, sourceItems]);

  const cards = useMemo(() => {
    if (isControlled) {
      return normalizedSourceItems.slice(0, visibleCount);
    }

    return rows;
  }, [isControlled, normalizedSourceItems, rows, visibleCount]);

  const controlledHasMore = isControlled && visibleCount < normalizedSourceItems.length;

  const appendControlledPage = useCallback(() => {
    if (!controlledHasMore) {
      return;
    }

    setVisibleCount((current) => Math.min(current + pageSize, normalizedSourceItems.length));
  }, [controlledHasMore, normalizedSourceItems.length, pageSize]);

  const handleCloseAcceptance = useCallback(() => {
    setAcceptanceModal({
      visible: false,
      detailId: undefined,
    });
    isPausedRef.current = false;
  }, []);

  const handleCardClick = useCallback((card) => {
    const detailId = resolveWorkOrderTrackingDetailId(card);

    if (!detailId) {
      return;
    }

    isPausedRef.current = true;
    setAcceptanceModal({
      visible: true,
      detailId,
    });
    onCardClick?.(card, detailId);
  }, [onCardClick]);

  useEffect(() => {
    if (!autoPlay) {
      return undefined;
    }

    const listEl = listRef.current;

    if (!listEl) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (isPausedRef.current || loadingRef.current) {
        return;
      }

      const { scrollHeight, clientHeight, scrollTop } = listEl;
      const nearBottom = scrollTop + clientHeight >= scrollHeight - LOAD_MORE_THRESHOLD;

      if (nearBottom) {
        if (isControlled) {
          if (controlledHasMore) {
            appendControlledPage();
            return;
          }

          listEl.scrollTop = 0;
          return;
        }

        if (hasMoreRef.current) {
          appendNextPage();
          return;
        }

        listEl.scrollTop = 0;
        return;
      }

      listEl.scrollTop += scrollStep;
    }, scrollInterval);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    appendControlledPage,
    appendNextPage,
    autoPlay,
    cards.length,
    controlledHasMore,
    isControlled,
    scrollInterval,
    scrollStep,
  ]);

  return (
    <>
      <Container
        title={title}
        className={[prefix, className].filter(Boolean).join(' ')}
        bodyClassName={`${prefix}-body`}
        style={style}
        {...otherProps}
      >
        <div
          className={`${prefix}-list`}
          ref={listRef}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            if (!acceptanceVisibleRef.current) {
              isPausedRef.current = false;
            }
          }}
        >
          {cards.map((card) => (
            <PressurePointInfoCard
              key={card.key}
              {...cardProps}
              time={card.time}
              iconSrc={card.iconSrc}
              items={card.items}
              className={classNames(`${prefix}-card`, cardClassName, card.className)}
              onClick={() => handleCardClick(card)}
            />
          ))}
        </div>
      </Container>
      <WorkOrderAcceptance
        visible={acceptanceModal.visible}
        detailId={acceptanceModal.detailId}
        onClose={handleCloseAcceptance}
      />
    </>
  );
}
