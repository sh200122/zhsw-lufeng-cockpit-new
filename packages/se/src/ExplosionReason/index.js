import React, { useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import { MarketingContainer, MyEmpty, PipeNetworkCard } from '@vtx/co';
import { Icon, Image, Text } from '@vtx/ui';
import {
  fetchFacilityById,
  fetchPipiBurstAlarmList,
  fetchPipiBurstAlarmListByBody,
} from '../service/service';
import summaryBg from './assets/summaryBg.svg';
import summaryWarning from './assets/summaryWarning.png';
import cardBgTransparent from './assets/cardBgTransparent.svg';
import {
  buildExplosionReasonRequestBody,
  buildExplosionReasonViewModel,
  EXPLOSION_REASON_EMPTY_TEXT,
  EXPLOSION_REASON_CARD_GAP,
  EXPLOSION_REASON_CARD_WIDTH,
  EXPLOSION_REASON_SCROLLBAR_COLOR,
  EXPLOSION_REASON_SCROLLBAR_TOP_MARGIN,
  EXPLOSION_REASON_SUMMARY_BG_HEIGHT,
  EXPLOSION_REASON_SUMMARY_BG_OFFSET_LEFT,
  EXPLOSION_REASON_SUMMARY_BG_OFFSET_TOP,
  EXPLOSION_REASON_SUMMARY_BG_WIDTH,
  EXPLOSION_REASON_SUMMARY_HEIGHT,
  EXPLOSION_REASON_SUMMARY_ICON_HEIGHT,
  EXPLOSION_REASON_SUMMARY_ICON_WIDTH,
  EXPLOSION_REASON_SUMMARY_WIDTH,
  getExplosionReasonScrollbarMetrics,
} from './logic';
import './index.less';

const prefix = 'se-explosion-reason';
const EMPTY_REQUEST_PARAMS = {};

function resolveBurstAlarmFacilityId(item = {}) {
  if (item?.alarmType === 3) {
    return item?.pressurePointFacilityId;
  }

  return (
    item?.upFlowPointFacilityId
    || item?.downFlowPointFacilityId
    || item?.pressurePointFacilityId
    || ''
  );
}

async function enrichBurstRowsWithFacilityAddress(rows = []) {
  const facilityList = await Promise.all(
    rows.map(async (item) => {
      const facilityId = resolveBurstAlarmFacilityId(item);
      if (!facilityId) {
        return null;
      }

      try {
        return await fetchFacilityById(facilityId);
      } catch (error) {
        return null;
      }
    }),
  );

  return rows.map((item, index) => {
    const facility = facilityList[index];
    const facilityAddress = facility?.address;

    if (!facilityAddress) {
      return item;
    }

    return {
      ...item,
      facilityAddress,
    };
  });
}

function buildPipeCardItems(item = {}) {
  return [
    { key: 'alarmCode', label: '编号', value: item.alarmCode, valueType: 'code' },
    { key: 'alarmTime', label: '时间', value: item.alarmTime, valueType: 'time' },
    { key: 'location', label: '报警位置', value: item.location },
  ];
}

function SummaryBlock({ summary }) {
  return (
    <div
      className={`${prefix}-summary`}
      style={{
        width: EXPLOSION_REASON_SUMMARY_WIDTH,
        height: EXPLOSION_REASON_SUMMARY_HEIGHT,
      }}
    >
      <Image
        src={summaryBg}
        alt=""
        width={EXPLOSION_REASON_SUMMARY_BG_WIDTH}
        height={EXPLOSION_REASON_SUMMARY_BG_HEIGHT}
        wrapperClassName={`${prefix}-summary-bg`}
      />
      <Icon
        icon={summary.icon}
        src={summary.iconSrc || summaryWarning}
        width={EXPLOSION_REASON_SUMMARY_ICON_WIDTH}
        height={EXPLOSION_REASON_SUMMARY_ICON_HEIGHT}
        className={`${prefix}-summary-icon`}
      />
      <div className={`${prefix}-summary-content`}>
        <Text text={summary.label} className={`${prefix}-summary-label`} />
        <div className={`${prefix}-summary-value-wrap`}>
          <Text text={summary.value} className={`${prefix}-summary-value`} />
          <Text text={summary.unit} className={`${prefix}-summary-unit`} />
        </div>
      </div>
    </div>
  );
}

function CardsRow({ items, loading }) {
  const viewportRef = useRef(null);
  const [scrollbarState, setScrollbarState] = useState({
    visible: false,
    thumbWidth: 0,
    thumbOffset: 0,
  });
  const stageWidth = items.length > 0
    ? items.length * EXPLOSION_REASON_CARD_WIDTH + (items.length - 1) * EXPLOSION_REASON_CARD_GAP
    : 0;

  const syncScrollbar = () => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    setScrollbarState(getExplosionReasonScrollbarMetrics({
      clientWidth: viewport.clientWidth,
      scrollLeft: viewport.scrollLeft,
      scrollWidth: viewport.scrollWidth,
    }));
  };

  useEffect(() => {
    syncScrollbar();

    window.addEventListener('resize', syncScrollbar);

    return () => {
      window.removeEventListener('resize', syncScrollbar);
    };
  }, [stageWidth]);

  if (loading) {
    return (
      <div className={`${prefix}-empty`}>
        <MyEmpty type="data" text="加载中..." className={`${prefix}-empty-state`} />
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className={`${prefix}-empty`}>
        <MyEmpty
          type="data"
          text={EXPLOSION_REASON_EMPTY_TEXT}
          className={`${prefix}-empty-state`}
        />
      </div>
    );
  }

  return (
    <>
      <div
        ref={viewportRef}
        className={`${prefix}-cards-viewport`}
        onScroll={syncScrollbar}
      >
        <div
          className={`${prefix}-cards-stage`}
          style={{
            width: stageWidth,
          }}
        >
          {items.map((item) => (
            <PipeNetworkCard
              key={item.id}
              level={item.level}
              title={item.title}
              pipelineName={item.pipelineName}
              items={buildPipeCardItems(item)}
              cardBgSrc={cardBgTransparent}
              className={`${prefix}-pipe-card`}
              style={{ width: EXPLOSION_REASON_CARD_WIDTH }}
            />
          ))}
        </div>
      </div>
      {scrollbarState.visible ? (
        <div
          className={`${prefix}-scrollbar`}
          style={{ marginTop: EXPLOSION_REASON_SCROLLBAR_TOP_MARGIN }}
        >
          <div
            className={`${prefix}-scrollbar-thumb`}
            style={{
              background: EXPLOSION_REASON_SCROLLBAR_COLOR,
              width: scrollbarState.thumbWidth,
              transform: `translateX(${scrollbarState.thumbOffset}px)`,
            }}
          />
        </div>
      ) : null}
    </>
  );
}

export default function ExplosionReason(props = {}) {
  const hasBodyParamsProp = Object.prototype.hasOwnProperty.call(props, 'bodyParams');
  const hasListParamsProp = Object.prototype.hasOwnProperty.call(props, 'listParams');
  const {
    title,
    subTitle,
    summary,
    items,
    model,
    width = 1568,
    listParams = EMPTY_REQUEST_PARAMS,
    bodyParams,
    partitionId,
    partitionInfo,
    timeType,
    timeValue,
    startTimeBegin,
    startTimeEnd,
    requestDisabled = false,
    className,
    style,
    ...otherProps
  } = props;
  const [remoteItems, setRemoteItems] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (model || items || requestDisabled) {
      setLoading(false);
      setRemoteItems(null);
      return undefined;
    }

    const requestBody = hasBodyParamsProp
      ? bodyParams
      : buildExplosionReasonRequestBody({
        partitionId,
        partitionInfo,
        timeType,
        timeValue,
        startTimeBegin,
        startTimeEnd,
      });
    const shouldUseBodyRequest = hasBodyParamsProp || Boolean(requestBody);
    const shouldUseLegacyRequest = !shouldUseBodyRequest && hasListParamsProp;

    if (!shouldUseBodyRequest && !shouldUseLegacyRequest) {
      setRemoteItems(null);
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    setLoading(true);

    const request = shouldUseBodyRequest
      ? fetchPipiBurstAlarmListByBody(requestBody || EMPTY_REQUEST_PARAMS)
      : fetchPipiBurstAlarmList(listParams);

    request
      .then(async (rows) => {
        const nextRows = Array.isArray(rows) ? rows : [];
        const hasFacilityIds = nextRows.some((item) => resolveBurstAlarmFacilityId(item));

        if (!hasFacilityIds) {
          return nextRows;
        }

        try {
          return await enrichBurstRowsWithFacilityAddress(nextRows);
        } catch (error) {
          return nextRows;
        }
      })
      .then((rows) => {
        if (!cancelled) {
          setRemoteItems(Array.isArray(rows) ? rows : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRemoteItems([]);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    bodyParams,
    hasBodyParamsProp,
    hasListParamsProp,
    items,
    listParams,
    model,
    partitionId,
    partitionInfo,
    requestDisabled,
    startTimeBegin,
    startTimeEnd,
    timeType,
    timeValue,
  ]);

  const viewModel = useMemo(
    () =>
      buildExplosionReasonViewModel({
        ...model,
        title: title ?? model?.title,
        subTitle: subTitle ?? model?.subTitle,
        emptyText: model?.emptyText || (loading ? '加载中...' : undefined),
        summary: summary ?? model?.summary,
        items: items ?? model?.items ?? (remoteItems ?? []),
      }),
    [items, loading, model, remoteItems, subTitle, summary, title],
  );

  return (
    <div
      className={classNames(prefix, className)}
      style={{
        width,
        '--module-width': `${width}px`,
        ...style,
      }}
      {...otherProps}
    >
      <MarketingContainer
        width={width}
        height={297}
        showHeader={false}
        className={`${prefix}-container`}
        bodyClassName={`${prefix}-body`}
      >
        <div className={`${prefix}-titles`}>
          <Text text={viewModel.title} className={`${prefix}-title`} />
          <Text text={viewModel.subTitle} className={`${prefix}-sub-title`} />
        </div>

        <div className={`${prefix}-summary-wrap`}>
          <SummaryBlock summary={viewModel.summary} />
        </div>

        <CardsRow
          items={viewModel.items}
          loading={loading && !model && !items}
        />
      </MarketingContainer>
    </div>
  );
}
