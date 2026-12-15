import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Container, MoreLineChart, MoreSquareInfo, MyEmpty } from '@vtx/co';
import { DateRangePicker, Text } from '@vtx/ui';
import UserWaterReliefReportModal from '../UserWaterReliefReportModal';
import {
  buildUserWaterUsageTrendsData,
  getDefaultUserWaterUsageTrendsRange,
  USER_WATER_USAGE_TRENDS_TITLE,
} from './logic';
import { fetchUserWaterUsageTrendsData } from '../service/service';
import './index.less';

const prefix = 'se-user-water-usage-trends';

export default function UserWaterUsageTrends(props = {}) {
  const {
    title = USER_WATER_USAGE_TRENDS_TITLE,
    data,
    dateRange,
    onDateRangeChange,
    className = '',
  } = props;

  const [rangeValue, setRangeValue] = useState(() =>
    Array.isArray(dateRange)
      ? dateRange.map((item) => dayjs(item))
      : getDefaultUserWaterUsageTrendsRange(),
  );
  const [rows, setRows] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [reliefModalVisible, setReliefModalVisible] = useState(false);

  useEffect(() => {
    if (!Array.isArray(dateRange)) {
      return;
    }

    const nextRange = dateRange.map((item) => dayjs(item));
    if (nextRange[0]?.isValid() && nextRange[1]?.isValid()) {
      setRangeValue(nextRange);
    }
  }, [dateRange]);

  useEffect(() => {
    if (data?.rows) {
      setRows(Array.isArray(data.rows) ? data.rows : []);
      setLoaded(true);
      return undefined;
    }

    let cancelled = false;

    async function loadData() {
      setLoaded(false);
      const nextRows = await fetchUserWaterUsageTrendsData(rangeValue);

      if (cancelled) {
        return;
      }

      setRows(nextRows);
      setLoaded(true);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [data, rangeValue]);

  const mergedData = useMemo(
    () =>
      buildUserWaterUsageTrendsData({
        title,
        range: rangeValue,
        rows: data?.rows ?? rows,
      }),
    [data, rangeValue, rows, title],
  );

  const reliefDateRange = useMemo(() => {
    if (!Array.isArray(rangeValue) || !rangeValue[0] || !rangeValue[1]) {
      return undefined;
    }

    const start = dayjs(rangeValue[0]);
    const end = dayjs(rangeValue[1]);

    if (!start.isValid() || !end.isValid()) {
      return undefined;
    }

    return [
      start.startOf('month').format('YYYY-MM-DD'),
      end.endOf('month').format('YYYY-MM-DD'),
    ];
  }, [rangeValue]);

  const extra = (
    <DateRangePicker
      picker="month"
       variant="plain"
      format="YYYY-MM"
      value={rangeValue}
      width={180}
      onChange={(dates, dayjsValues, dateStrings) => {
        if (Array.isArray(dayjsValues) && dayjsValues[0] && dayjsValues[1]) {
          setRangeValue(dayjsValues);
        }
        onDateRangeChange?.(dates, dayjsValues, dateStrings);
      }}
      style={{
        marginTop: '-2px',
      }}
    />
  );

  return (
    <Container
      title={mergedData.title}
      className={`${prefix}${className ? ` ${className}` : ''}`}
      bodyClassName={`${prefix}-body`}
      extra={extra}
    >
      {loaded && !mergedData.hasData ? (
        <div className={`${prefix}-empty-wrap`}>
          <MyEmpty
            type="charts"
            text="暂无曲线数据"
            className={`${prefix}-empty`}
          />
        </div>
      ) : (
        <div className={`${prefix}-chart-card`}>
          <MoreLineChart
            data={mergedData.chartData}
            legend={mergedData.legends.map((item) => item.label)}
            color={mergedData.legends.map((item) => item.color)}
            yAxisName="(吨)"
            unit="吨"
            yAxisMin={mergedData.yAxisMin}
            yAxisMax={mergedData.yAxisMax}
            splitNumber={4}
            showLegend
            legendPageSize={3}
            showArea={false}
            smooth
            lineWidth={2}
            symbolSize={0}
            gridTop={6}
            gridLeft={0}
            gridRight={18}
            gridBottom={0}
            xAxisLabelFormatter={(value, index) =>
              mergedData.xAxisLabels[index] || ''
            }
            className={`${prefix}-line-chart`}
          />
        </div>
      )}

      <div
        className={`${prefix}-reduction`}
        role="button"
        tabIndex={0}
        onClick={() => setReliefModalVisible(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setReliefModalVisible(true);
          }
        }}
      >
        <div className={`${prefix}-reduction-title`}>
          <Text
            text={mergedData.reduction.label}
            className={`${prefix}-reduction-label`}
          />
        </div>
        <MoreSquareInfo
          value={mergedData.reduction.value}
          unit={mergedData.reduction.unit}
          digitCount={mergedData.reduction.digitCount}
          className={`${prefix}-reduction-value`}
        />
      </div>

      <UserWaterReliefReportModal
        visible={reliefModalVisible}
        dateRange={reliefDateRange}
        onClose={() => setReliefModalVisible(false)}
      />
    </Container>
  );
}
