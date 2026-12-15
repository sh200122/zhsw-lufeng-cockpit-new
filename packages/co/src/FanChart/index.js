import React, { useMemo } from 'react';
import classNames from 'classnames';
import { Tooltip } from 'antd';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { Image, Text } from '@vtx/ui';
import gaugeMask from './assets/gaugeMask.svg';
import gaugeMaskTexture from './assets/gaugeMaskTexture.png';
import helpTip from './assets/helpTip.svg';
import trendUp from './assets/trendUp.svg';
import { resolveTheme, THEME_CONFIG } from './logic';
import './index.less';

const prefix = 'co-fan-chart';

const DEFAULT_COMPARES = [
  { label: '环比', value: 0.2, trend: 'up' },
  { label: '同比', value: 0.2, trend: 'up' },
];

function toNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function clampPercent(value) {
  return Math.min(100, Math.max(0, toNumber(value)));
}

function formatValue(value, precision, unit) {
  const text = toNumber(value).toFixed(precision);
  return unit ? `${text}${unit}` : text;
}

export default function FanChart(props) {
  const {
    value = 75.6,
    unit = '%',
    precision = 1,
    label = '上月水费回收率',
    tip,
    showTip = true,
    tipDom,
    helpTipSrc,
    compares = DEFAULT_COMPARES,
    compareUnit = '%',
    comparePrecision = 1,
    theme = 'cyan',
    chartWidth = 128,
    chartHeight = 64,
    halfCircleSrc,
    gaugeMaskSrc,
    gaugeMaskTextureSrc,
    trendUpSrc,
    className,
    style,
    ...otherProps
  } = props;

  const percent = clampPercent(value);
  const displayValue = formatValue(percent, precision, unit);
  const maskImage = gaugeMaskSrc || gaugeMask;
  const resolvedTheme = resolveTheme(theme);
  const themeConfig = THEME_CONFIG[resolvedTheme];

  const chartOption = useMemo(
    () => ({
      animation: false,
      tooltip: { show: false },
      series: [
        {
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 100,
          center: ['50%', '100%'],
          radius: '180%',
          splitNumber: 0,
          axisLine: {
            lineStyle: {
              width: 10,
              color: [
                [
                  percent / 100,
                  new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                    { offset: 0, color: themeConfig.gaugeGradientStart },
                    { offset: 1, color: themeConfig.gaugeGradientEnd },
                  ]),
                ],
                [1, themeConfig.gaugeTrack],
              ],
            },
          },
          pointer: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          detail: { show: false },
          data: [{ value: percent }],
        },
      ],
    }),
    [percent, themeConfig],
  );

  const renderHelpTip = () => {
    if (!showTip) {
      return null;
    }

    const iconNode = (
      <Image
        src={helpTipSrc || helpTip}
        wrapperClassName={`${prefix}-help-tip`}
        width={16}
        height={16}
        alt=""
      />
    );

    if (tipDom) {
      return tipDom;
    }

    if (tip != null && tip !== '') {
      return (
        <Tooltip title={tip}>
          <span className={`${prefix}-help-tip-wrap`}>{iconNode}</span>
        </Tooltip>
      );
    }

    return iconNode;
  };

  return (
    <div
      className={classNames(prefix, `${prefix}-${resolvedTheme}`, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-panel`}>
        <div
          className={`${prefix}-gauge`}
          style={{ width: chartWidth, height: chartHeight }}
        >
          <Image
            src={halfCircleSrc || themeConfig.halfCircle}
            alt=""
            wrapperClassName={`${prefix}-half-circle`}
            width={chartWidth}
            height={chartHeight}
          />
          <div
            className={`${prefix}-gauge-texture`}
            style={{
              WebkitMaskImage: `url(${maskImage})`,
              maskImage: `url(${maskImage})`,
              backgroundImage: `url(${gaugeMaskTextureSrc || gaugeMaskTexture})`,
              filter: themeConfig.gaugeTextureFilter,
            }}
          />
          <ReactECharts
            className={`${prefix}-echarts`}
            option={chartOption}
            style={{ width: chartWidth, height: chartHeight }}
            opts={{ renderer: 'canvas' }}
          />
          <Text text={displayValue} className={`${prefix}-value`} />
        </div>

        <div className={`${prefix}-label-bar`}>
          {label != null && label !== '' && (
            <Text text={label} className={`${prefix}-label`} />
          )}
          {renderHelpTip()}
        </div>
      </div>

      {compares != null && compares.length > 0 && (
        <div className={`${prefix}-compares`}>
          {compares.map((item, index) => {
            const trend = item.trend || 'up';
            const compareValue = formatValue(
              item.value,
              item.precision ?? comparePrecision,
              item.unit ?? compareUnit,
            );

            return (
              <div
                key={item.key || item.label || index}
                className={`${prefix}-compare-item`}
              >
                <Text
                  text={`${item.label}:`}
                  className={`${prefix}-compare-label`}
                />
                <div className={`${prefix}-compare-value-row`}>
                  <Image
                    src={item.trendIconSrc || trendUpSrc || trendUp}
                    alt=""
                    wrapperClassName={classNames(`${prefix}-compare-trend`, {
                      [`${prefix}-compare-trend-down`]: trend === 'down',
                    })}
                    width={14}
                    height={14}
                  />
                  <Text text={compareValue} className={`${prefix}-compare-value`} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
