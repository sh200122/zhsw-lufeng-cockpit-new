import React, { useEffect, useMemo, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { ConfigProvider, DatePicker as AntDatePicker } from 'antd';
import { Container, MyEmpty, PointInfoCard, TopInfoProgress, TopTitle } from '@vtx/co';
import { Input, Tabs } from '@vtx/ui';
import {
  fetchPressureAnomalyList,
  fetchPressureAnomalyRankData,
} from '../service/service';
import {
  normalizePressureAnomalyCards,
  normalizePressureAnomalyRankItems,
  PERIOD_ITEMS,
} from './logic';
import './index.less';

const prefix = 'se-pressure-anomaly-analysis';
const SCROLL_STEP = 1;
const SCROLL_INTERVAL = 60;
const DEFAULT_CUSTOM_RANGE = [dayjs().startOf('day'), dayjs().endOf('day')];

export default function HighFrequencyAnomalyLocation() {
  const [period, setPeriod] = useState('today');
  const [keyword, setKeyword] = useState('');
  const [customRange, setCustomRange] = useState(DEFAULT_CUSTOM_RANGE);
  const [rankRows, setRankRows] = useState([]);
  const [cardRows, setCardRows] = useState([]);
  const [loopCards, setLoopCards] = useState([]);
  const listRef = useRef(null);
  const firstLoopRef = useRef(null);
  const isPausedRef = useRef(false);

  const isCustomPeriod = period === 'custom';
  const rangeParams = useMemo(() => {
    if (!isCustomPeriod || !Array.isArray(customRange) || customRange.length !== 2) {
      return undefined;
    }

    const [start, end] = customRange;
    if (!start || !end || !dayjs(start).isValid() || !dayjs(end).isValid()) {
      return undefined;
    }

    return {
      startDate: dayjs(start).startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      endDate: dayjs(end).endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    };
  }, [customRange, isCustomPeriod]);

  useEffect(() => {
    let canceled = false;

    fetchPressureAnomalyRankData({
      period,
      range: rangeParams,
    }).then((rows) => {
      if (!canceled) {
        setRankRows(Array.isArray(rows) ? rows : []);
      }
    });

    return () => {
      canceled = true;
    };
  }, [period, rangeParams]);

  useEffect(() => {
    let canceled = false;

    fetchPressureAnomalyList({
      period,
      range: rangeParams,
      facilityName: keyword,
    }).then((rows) => {
      if (!canceled) {
        setCardRows(Array.isArray(rows) ? rows : []);
        if (listRef.current) {
          listRef.current.scrollTop = 0;
        }
      }
    });

    return () => {
      canceled = true;
    };
  }, [keyword, period, rangeParams]);

  const rankItems = useMemo(() => normalizePressureAnomalyRankItems(rankRows), [rankRows]);
  const cards = useMemo(() => normalizePressureAnomalyCards(cardRows), [cardRows]);
  const shouldLoop = loopCards.length > 0;

  useEffect(() => {
    setLoopCards(cards);
    if (listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [cards]);

  useEffect(() => {
    const listEl = listRef.current;

    if (!listEl || !shouldLoop) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (isPausedRef.current) {
        return;
      }

      const firstLoopEl = firstLoopRef.current?.firstElementChild;
      const visibleHeight = listEl.clientHeight;
      const firstCardHeight = firstLoopEl?.offsetHeight ?? 0;
      const firstCardGap = loopCards.length > 1 ? 12 : 0;
      const firstCardStep = firstCardHeight + firstCardGap;
      const totalHeight = firstLoopRef.current?.offsetHeight ?? 0;

      if (totalHeight <= visibleHeight || firstCardStep <= 0) {
        return;
      }

      listEl.scrollTop += SCROLL_STEP;

      if (listEl.scrollTop >= firstCardStep) {
        listEl.scrollTop -= firstCardStep;
        setLoopCards((currentCards) => {
          if (!Array.isArray(currentCards) || currentCards.length <= 1) {
            return currentCards;
          }
          return [...currentCards.slice(1), currentCards[0]];
        });
      }
    }, SCROLL_INTERVAL);

    return () => {
      window.clearInterval(timer);
    };
  }, [shouldLoop, loopCards.length]);

  return (
    <div className={prefix}>
      <Container
        title="异常分析"
        className={`${prefix}-container`}
        bodyClassName={`${prefix}-body`}
      >
        <div className={`${prefix}-filter-row`}>
          <Tabs
            items={PERIOD_ITEMS}
            value={period}
            onChange={setPeriod}
            className={`${prefix}-tabs`}
          />

          {isCustomPeriod ? (
            <ConfigProvider
              theme={{
                token: {
                  colorText: '#ffffff',
                },
              }}
            >
              <AntDatePicker.RangePicker
                value={customRange}
                allowClear={false}
                disabledDate={(current) =>
                  Boolean(current && current.startOf('day').isAfter(dayjs().endOf('day')))
                }
                format="YYYY-MM-DD"
                className={`${prefix}-range-picker`}
                popupClassName={`${prefix}-range-popup`}
                onChange={(nextValue) => {
                  if (Array.isArray(nextValue) && nextValue[0] && nextValue[1]) {
                    setCustomRange(nextValue);
                  }
                }}
              />
            </ConfigProvider>
          ) : null}
        </div>

        <TopTitle
          title="异常高发点位 TOP 10"
          className={`${prefix}-top-title`}
        />

        {rankItems.length > 0 ? (
          <div className={`${prefix}-progress-list`}>
            {rankItems.map((item) => (
              <TopInfoProgress
                key={item.rank}
                rank={item.rank}
                label={item.label}
                value={item.value}
                unit={item.unit}
                progress={item.progress}
                theme={item.theme}
                className={`${prefix}-progress-item`}
              />
            ))}
          </div>
        ) : (
          <MyEmpty text="暂无异常高发点位数据" className={`${prefix}-empty ${prefix}-rank-empty`} />
        )}

        <Input
          label="压力点名称："
          placeholder="请输入压力点名称"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          className={`${prefix}-search`}
          width={312}
        />

        {cards.length > 0 ? (
          <div
            className={`${prefix}-card-list${shouldLoop ? ` ${prefix}-card-list-loopable` : ''}`}
            ref={listRef}
            onMouseEnter={() => {
              isPausedRef.current = true;
            }}
            onMouseLeave={() => {
              isPausedRef.current = false;
            }}
          >
            <div className={`${prefix}-card-list-inner`} ref={firstLoopRef}>
              {loopCards.map((card, index) => (
                <PointInfoCard
                  key={`${card.key}-${index}`}
                  title={card.title}
                  icon={card.icon}
                  items={card.items}
                  className={`${prefix}-point-card`}
                />
              ))}
            </div>
          </div>
        ) : (
          <MyEmpty text="暂无压力点异常数据" className={`${prefix}-empty ${prefix}-card-empty`} />
        )}
      </Container>
    </div>
  );
}
