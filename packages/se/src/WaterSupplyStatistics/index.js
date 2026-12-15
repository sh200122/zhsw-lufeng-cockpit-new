import React, { useEffect, useMemo, useState } from 'react';
import { Factor, ThresholdLineChart } from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import {
  fetchWaterSupplyStatisticsBase,
  fetchWaterSupplyTrendSeries,
} from '../service/service';
import {
  PLACEHOLDER,
  resolveDesignCapacityValue,
  resolveTrendChartBoundaryGap,
} from './logic';
import plantImage from '../SupplyWater/assets/plant.png';
import plantGlow from '../SupplyWater/assets/plantGlow.png';
import plantBase from '../SupplyWater/assets/plantBase.svg';
import panelBg from '../WaterSupplyBusinessLayout/assets/panelBg.svg';
import decorBottom from '../WaterSupplyBusinessLayout/assets/decorBottom.svg';
import cornerTopLeft from '../WaterSupplyBusinessLayout/assets/cornerTopLeft.svg';
import cornerTopRight from '../WaterSupplyBusinessLayout/assets/cornerTopRight.svg';
import cornerBottomRight from '../WaterSupplyBusinessLayout/assets/cornerBottomRight.svg';
import cornerBottomLeft from '../WaterSupplyBusinessLayout/assets/cornerBottomLeft.svg';
import sideLineLeft from '../WaterSupplyBusinessLayout/assets/sideLineLeft.svg';
import sideLineRight from '../WaterSupplyBusinessLayout/assets/sideLineRight.svg';
import './index.less';

const prefix = 'se-water-supply-statistics';

const PERIOD_OPTIONS = [
  { key: 'day', label: '当日' },
  { key: 'month', label: '当月' },
];

function MetricItem({ label, value, unit, className, linePosition = 'left' }) {
  return (
    <div
      className={`${prefix}-metric-item ${className || ''} ${
        linePosition === 'right' ? `${prefix}-metric-item-line-right` : ''
      }`}
    >
      {linePosition !== 'right' && <span className={`${prefix}-metric-line`} />}
      <Factor
        label={label}
        value={value}
        unit={unit}
        theme="cyan"
        className={`${prefix}-metric-factor`}
      />
      {linePosition === 'right' && <span className={`${prefix}-metric-line`} />}
    </div>
  );
}

function getDynamicYAxisMax(data, thresholdValue) {
  const maxValue = data.reduce((acc, item) => {
    const value = Number(item?.value);
    return Number.isFinite(value) ? Math.max(acc, value) : acc;
  }, 0);
  const base = Math.max(maxValue, thresholdValue, 10);
  return Math.ceil(base / 10) * 10;
}

function getAxisLabelInterval(dataLength) {
  if (dataLength <= 7) {
    return 0;
  }

  return Math.ceil(dataLength / 7) - 1;
}

export default function WaterSupplyStatistics() {
  const [period, setPeriod] = useState('day');
  const [totalSupplyValue, setTotalSupplyValue] = useState(PLACEHOLDER);
  const [designCapacityBaseValue, setDesignCapacityBaseValue] = useState(PLACEHOLDER);
  const [trendData, setTrendData] = useState([]);
  const [trendUnit, setTrendUnit] = useState('吨');

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      const capacity = await fetchWaterSupplyStatisticsBase(period);

      if (cancelled) {
        return;
      }

      setTotalSupplyValue(capacity.totalWaterSupply);
      setDesignCapacityBaseValue(capacity.totalWaterSupplyDeal);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [period]);

  useEffect(() => {
    let cancelled = false;

    async function loadTrend() {
      const trend = await fetchWaterSupplyTrendSeries(period);

      if (cancelled) {
        return;
      }

      setTrendData(trend.data);
      setTrendUnit(trend.unit || '吨');
    }

    loadTrend();

    return () => {
      cancelled = true;
    };
  }, [period]);
  const metricUnit = period === 'month' ? '万吨/月' : '万吨/天';
  const chartTitle = period === 'month' ? '近12月供水量趋势' : '近30天供水量趋势';
  const designCapacityValue = useMemo(
    () => resolveDesignCapacityValue(designCapacityBaseValue, period),
    [designCapacityBaseValue, period],
  );
  const designCapacityThreshold = useMemo(() => {
    const num = Number(designCapacityValue);
    return Number.isFinite(num) ? num : undefined;
  }, [designCapacityValue]);
  const yAxisMax = useMemo(
    () => getDynamicYAxisMax(trendData, designCapacityThreshold ?? 10),
    [trendData, designCapacityThreshold],
  );
  const axisLabelInterval = useMemo(
    () => getAxisLabelInterval(trendData.length),
    [trendData.length],
  );
  const xAxisBoundaryGap = useMemo(() => resolveTrendChartBoundaryGap(), []);

  return (
    <div className={prefix}>
      <div className={`${prefix}-frame`}>
        <Image
          src={panelBg}
          wrapperClassName={`${prefix}-panel-bg`}
          width={458}
          height={333}
          alt=""
        />
        <Image
          src={decorBottom}
          wrapperClassName={`${prefix}-decor-bottom`}
          width={449}
          height={4}
          alt=""
        />
        <Image
          src={cornerTopLeft}
          wrapperClassName={`${prefix}-corner-top-left`}
          width={32}
          height={26}
          alt=""
        />
        <Image
          src={cornerTopRight}
          wrapperClassName={`${prefix}-corner-top-right`}
          width={32}
          height={26}
          alt=""
        />
        <Image
          src={cornerBottomRight}
          wrapperClassName={`${prefix}-corner-bottom-right`}
          width={23}
          height={28}
          alt=""
        />
        <Image
          src={cornerBottomLeft}
          wrapperClassName={`${prefix}-corner-bottom-left`}
          width={22}
          height={28}
          alt=""
        />
        <Image
          src={sideLineLeft}
          wrapperClassName={`${prefix}-side-line-left`}
          width={4}
          height={78}
          alt=""
        />
        <Image
          src={sideLineRight}
          wrapperClassName={`${prefix}-side-line-right`}
          width={4}
          height={78}
          alt=""
        />
        <div className={`${prefix}-top-dots`}>
          <span />
          <span />
          <span />
          <span className={`${prefix}-dot-orange`} />
          <span className={`${prefix}-dot-orange`} />
          <span />
        </div>
        <div className={`${prefix}-bottom-line`} />
      </div>

      <div className={`${prefix}-period`}>
        {PERIOD_OPTIONS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`${prefix}-period-item ${
              period === item.key ? `${prefix}-period-item-active` : ''
            }`}
            onClick={() => setPeriod(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={`${prefix}-summary`}>
        <div className={`${prefix}-visual`}>
          <Image
            src={plantGlow}
            wrapperClassName={`${prefix}-plant-glow`}
            width={130}
            height={79}
            alt=""
          />
          <div className={`${prefix}-plant-wrap`}>
            <Image
              src={plantBase}
              wrapperClassName={`${prefix}-plant-base`}
              width={75}
              height={40}
              alt=""
            />
            <Image
              src={plantImage}
              wrapperClassName={`${prefix}-plant`}
              width={97}
              height={68}
              alt=""
            />
          </div>
        </div>

        <MetricItem
          label="累计供水量"
          value={totalSupplyValue}
          unit={metricUnit}
          className={`${prefix}-metric-item-left`}
          linePosition="right"
        />
        <MetricItem
          label="设计能力"
          value={designCapacityValue}
          unit={metricUnit}
          className={`${prefix}-metric-item-right`}
        />
      </div>

      <div className={`${prefix}-chart-head`}>
        <div className={`${prefix}-chart-head-line`} />
        <Text text={chartTitle} className={`${prefix}-chart-head-title`} />
      </div>

      <div className={`${prefix}-chart-section`}>
        <div className={`${prefix}-legend-row`}>
          <div className={`${prefix}-legend-item ${prefix}-legend-item-supply`}>
            <span className={`${prefix}-legend-line ${prefix}-legend-line-blue`} />
            <Text text="供水量" className={`${prefix}-legend-text`} />
          </div>
          <div className={`${prefix}-legend-item ${prefix}-legend-item-threshold`}>
            <span className={`${prefix}-legend-line ${prefix}-legend-line-red`} />
            <Text text="设计能力" className={`${prefix}-legend-text`} />
          </div>
        </div>

        <div className={`${prefix}-unit-row`}>
          <Text text={trendUnit} className={`${prefix}-unit-label`} />
          <div className={`${prefix}-unit-spacer`} />
        </div>

        <div className={`${prefix}-chart-wrap`}>
          <ThresholdLineChart
            data={trendData}
            yAxisName=""
            unit={trendUnit}
            color="#16E4FF"
            legend={['供水量', '设计能力']}
            thresholdValue={designCapacityThreshold}
            thresholdColor="#FF4A4A"
            splitNumber={4}
            yAxisMax={yAxisMax}
            yAxisMin={0}
            lineWidth={1.5}
            axisLabelInterval={axisLabelInterval}
            xAxisBoundaryGap={xAxisBoundaryGap}
            showLegend={false}
            gridTop={6}
            gridLeft={0}
            gridRight={16}
            gridBottom={12}
          />
        </div>
      </div>
    </div>
  );
}
