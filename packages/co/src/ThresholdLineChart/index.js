import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import './index.less';

const prefix = 'co-threshold-line-chart';

const DEFAULT_LINE_COLOR = '#438EF7';
const DEFAULT_THRESHOLD_COLOR = '#FF6B6B';

function hexToRgba(color, alpha = 1) {
  const hexColor = String(color).replace(/^\s*#|\s*$/g, '');
  const normalized =
    hexColor.length === 3
      ? hexColor.replace(/(.)/g, '$1$1')
      : hexColor;
  const r = parseInt(normalized.substr(0, 2), 16);
  const g = parseInt(normalized.substr(2, 2), 16);
  const b = parseInt(normalized.substr(4, 2), 16);

  if (alpha < 0 || alpha > 1) {
    return `rgb(${r}, ${g}, ${b})`;
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;background-color:${markerColor};"></span>`;
}

export default function ThresholdLineChart(props) {
  const {
    data = [],
    yAxisName = '',
    unit = '',
    color = DEFAULT_LINE_COLOR,
    threshold,
    thresholdValue,
    thresholdColor = DEFAULT_THRESHOLD_COLOR,
    splitNumber = 4,
    gridLeft = 4,
    gridRight = 16,
    gridTop = 6,
    gridBottom = 2,
    yAxisMax,
    yAxisMin = 0,
    showArea = true,
    smooth = true,
    lineWidth = 2,
    axisLabelInterval = 'auto',
    xAxisBoundaryGap = false,
    legend,
    showLegend = true,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedThreshold =
    threshold?.value ?? thresholdValue;

  const legendItems = useMemo(() => {
    if (!showLegend) {
      return [];
    }

    if (legend?.length) {
      return legend.map((name, index) => ({
        name,
        color: index === 0 ? color : threshold?.color ?? thresholdColor,
        dashed: index > 0,
      }));
    }

    const items = [{ name: '供水量', color, dashed: false }];

    if (resolvedThreshold != null) {
      items.push({
        name: threshold?.name || '阈值',
        color: threshold?.color ?? thresholdColor,
        dashed: true,
      });
    }

    return items;
  }, [
    color,
    legend,
    resolvedThreshold,
    showLegend,
    threshold,
    thresholdColor,
  ]);

  const lineSeriesName = legend?.[0] || legendItems[0]?.name || yAxisName || '数值';
  const thresholdDisplayName = legend?.[1] || threshold?.name || '阈值';

  const option = useMemo(() => {
    const xAxisData = data.map((item) => item.name);
    const seriesData = data.map((item) => item.value);
    const thresholdLineColor = threshold?.color ?? thresholdColor;

    const chartOption = {
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          const item = params[0];
          if (!item) {
            return '';
          }

          let res = `${item.name}<br>${buildTooltipMarker(color)}${lineSeriesName}：${item.value}${unit}`;

          if (resolvedThreshold != null) {
            res += `<br>${buildTooltipMarker(thresholdLineColor)}${thresholdDisplayName}：${resolvedThreshold}${unit}`;
          }

          return res;
        },
        ...CHART_TOOLTIP_STYLE,
        axisPointer: {
          lineStyle: {
            color: 'rgba(255,255,255,0.3)',
          },
        },
        confine: true,
      },
      grid: {
        top: gridTop,
        left: gridLeft,
        right: gridRight,
        bottom: gridBottom,
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        boundaryGap: xAxisBoundaryGap,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          lineHeight: 12,
          fontFamily: 'Barlow, D-DIN Exp, sans-serif',
          letterSpacing: '0.375px',
          interval: axisLabelInterval,
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: {
        type: 'value',
        min: yAxisMin,
        splitNumber,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          lineHeight: 12,
          fontFamily: 'Barlow, D-DIN Exp, sans-serif',
          letterSpacing: '0.375px',
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: 'rgba(255,255,255,0.25)',
          },
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
      series: [
        {
          name: lineSeriesName,
          type: 'line',
          data: seriesData,
          smooth,
          symbol: 'none',
          showSymbol: false,
          lineStyle: {
            color,
            width: lineWidth,
          },
          itemStyle: {
            color,
          },
          areaStyle: showArea
            ? {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: hexToRgba(color, 0.45) },
                  { offset: 0.35, color: hexToRgba(color, 0.12) },
                  { offset: 1, color: 'transparent' },
                ]),
              }
            : undefined,
          ...(resolvedThreshold != null
            ? {
                markLine: {
                  symbol: 'none',
                  silent: true,
                  z: 10,
                  label: { show: false },
                  lineStyle: {
                    color: thresholdLineColor,
                    width: 1,
                    type: 'dashed',
                  },
                  data: [
                    {
                      name: threshold?.name,
                      yAxis: Number(resolvedThreshold) || 0,
                    },
                  ],
                },
              }
            : {}),
        },
      ],
    };

    if (yAxisMax !== undefined) {
      chartOption.yAxis.max = yAxisMax;
    }

    return chartOption;
  }, [
    color,
    data,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    lineWidth,
    resolvedThreshold,
    showArea,
    smooth,
    splitNumber,
    threshold,
    thresholdColor,
    axisLabelInterval,
    legend,
    unit,
    xAxisBoundaryGap,
    yAxisMax,
    yAxisMin,
    lineSeriesName,
    thresholdDisplayName,
  ]);

  const showHeader = yAxisName || legendItems.length > 0;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      {showHeader ? (
        <div className={`${prefix}-header`}>
          {yAxisName ? (
            <span className={`${prefix}-y-axis-name`}>{yAxisName}</span>
          ) : (
            <span className={`${prefix}-y-axis-name ${prefix}-y-axis-name-empty`} />
          )}
          {legendItems.length > 0 && (
            <div className={`${prefix}-legend`}>
              {legendItems.map((item) => (
                <div key={item.name} className={`${prefix}-legend-item`}>
                  <span
                    className={classNames(`${prefix}-legend-icon`, {
                      [`${prefix}-legend-icon-dashed`]: item.dashed,
                    })}
                    style={{ color: item.color }}
                  />
                  <span className={`${prefix}-legend-text`}>{item.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}
      <ReactECharts
        className={`${prefix}-chart`}
        option={option}
        notMerge
        lazyUpdate
        style={{ width: '100%', flex: 1, minHeight: 0 }}
      />
    </div>
  );
}
