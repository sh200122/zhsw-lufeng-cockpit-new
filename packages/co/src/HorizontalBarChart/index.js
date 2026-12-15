import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import {
  DEFAULT_COLORS,
  DEFAULT_DATA,
  DEFAULT_LEGEND,
  DEFAULT_X_AXIS,
  buildLegendItems,
  buildSeriesData,
  formatSegmentLabel,
  normalizeData,
} from './logic';
import './index.less';

const prefix = 'co-horizontal-bar-chart';

function buildTooltipMarker(color) {
  return `<span style="display:inline-block;margin-right:5px;width:8px;height:8px;background-color:${color};"></span>`;
}

export default function HorizontalBarChart(props) {
  const {
    data = DEFAULT_DATA,
    legend = DEFAULT_LEGEND,
    colors = DEFAULT_COLORS,
    unit = 'km',
    axisUnit = '(单位)',
    maxValue = 100,
    minValue = 0,
    xAxisData = DEFAULT_X_AXIS,
    showLegend = true,
    showAxisUnit = true,
    showSegmentLabel = true,
    segmentLabelMinValue = 0,
    barWidth = 11,
    chartHeight = 308,
    gridLeft = 44,
    gridRight = 12,
    gridTop = 0,
    gridBottom = 24,
    className,
    style,
    ...otherProps
  } = props;

  const normalizedData = useMemo(
    () => normalizeData(data, legend),
    [data, legend],
  );
  const legendItems = useMemo(
    () => buildLegendItems(legend, colors),
    [legend, colors],
  );
  const yAxisLabels = useMemo(
    () => normalizedData.map((item) => item.label),
    [normalizedData],
  );
  const xAxisInterval = useMemo(() => {
    if (xAxisData.length < 2) {
      return maxValue / 4;
    }

    return xAxisData[1] - xAxisData[0];
  }, [maxValue, xAxisData]);

  const option = useMemo(() => {
    const series = legendItems.map((item, seriesIndex) => ({
      name: item.name,
      type: 'bar',
      stack: 'total',
      barWidth,
      data: buildSeriesData(normalizedData, seriesIndex),
      itemStyle: {
        color: item.color,
        borderRadius: 0,
      },
      emphasis: {
        disabled: true,
      },
      label: {
        show: showSegmentLabel,
        position: 'inside',
        color: '#fff',
        fontSize: 10,
        fontFamily: 'PingFang SC, Microsoft YaHei, sans-serif',
        formatter: (params) => (
          params.value >= segmentLabelMinValue
            ? formatSegmentLabel(params.value, unit)
            : ''
        ),
      },
    }));

    return {
      animation: false,
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(22, 162, 248, 0.08)',
          },
        },
        formatter(params) {
          const index = params?.[0]?.dataIndex ?? 0;
          const row = normalizedData[index];
          if (!row) {
            return '';
          }

          const lines = [row.label];
          params.forEach((item) => {
            if (item.value > 0) {
              lines.push(
                `${buildTooltipMarker(item.color)}${item.seriesName}：${formatSegmentLabel(item.value, unit)}`,
              );
            }
          });

          return lines.join('<br/>');
        },
        ...CHART_TOOLTIP_STYLE,
        confine: true,
      },
      grid: {
        top: gridTop,
        left: gridLeft,
        right: gridRight,
        bottom: gridBottom,
        containLabel: false,
      },
      xAxis: {
        type: 'value',
        min: minValue,
        max: maxValue,
        interval: xAxisInterval,
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 12,
          fontFamily: 'Roboto, D-DIN Exp, sans-serif',
          lineHeight: 20,
          formatter: (value) => {
            const matched = xAxisData.find((item) => item === value);
            return matched != null ? matched : value;
          },
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#484849',
          },
        },
        axisTick: {
          show: true,
          length: 4,
          lineStyle: {
            color: '#484849',
          },
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#484849',
            type: 'dashed',
          },
        },
      },
      yAxis: {
        type: 'category',
        data: yAxisLabels,
        inverse: true,
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: 12,
          fontFamily: 'PingFang SC, Microsoft YaHei, sans-serif',
          lineHeight: 20,
          width: gridLeft - 8,
          align: 'right',
          margin: 4,
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: true,
          length: 4,
          alignWithLabel: true,
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.5)',
          },
        },
        splitLine: {
          show: false,
        },
      },
      series,
    };
  }, [
    barWidth,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    legendItems,
    maxValue,
    minValue,
    normalizedData,
    segmentLabelMinValue,
    showSegmentLabel,
    unit,
    xAxisData,
    xAxisInterval,
    yAxisLabels,
  ]);

  const showHeader = showLegend || (showAxisUnit && axisUnit);

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      {showHeader ? (
        <div className={`${prefix}-header`}>
          {showLegend && legendItems.length ? (
            <div className={`${prefix}-legend-wrap`}>
              <div className={`${prefix}-legend`}>
                {legendItems.map((item) => (
                  <div key={item.name} className={`${prefix}-legend-item`}>
                    <span
                      className={`${prefix}-legend-icon`}
                      style={{ backgroundColor: item.color }}
                    />
                    <span className={`${prefix}-legend-text`}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className={`${prefix}-legend-wrap`} />
          )}
          {showAxisUnit && axisUnit ? (
            <div className={`${prefix}-axis-unit`}>{axisUnit}</div>
          ) : null}
        </div>
      ) : null}
      <ReactECharts
        className={`${prefix}-chart`}
        option={option}
        notMerge
        lazyUpdate
        style={{ width: '100%', height: chartHeight }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}
