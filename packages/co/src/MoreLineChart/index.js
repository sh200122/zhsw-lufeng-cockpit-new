import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import './index.less';

const prefix = 'co-more-line-chart';

const DEFAULT_COLORS = ['#438EF7', '#53CB74'];
const DEFAULT_LEGEND_PAGE_SIZE = 3;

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

function buildTooltipMarker(seriesColor) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;background-color:${seriesColor};"></span>`;
}

function formatTooltipValue(value) {
  return value === null || value === undefined || value === '' ? '-' : value;
}

export default function MoreLineChart(props) {
  const {
    data = [],
    legend = [],
    yAxisName = '',
    unit = '',
    color = DEFAULT_COLORS,
    splitNumber = 4,
    gridLeft = 4,
    gridRight = 16,
    gridTop = 6,
    gridBottom = 2,
    yAxisMax,
    yAxisMin,
    showLegend = true,
    legendPageSize = DEFAULT_LEGEND_PAGE_SIZE,
    showArea = true,
    smooth = true,
    lineWidth = 2,
    symbolSize = 4,
    xAxisLabelFormatter,
    className,
    style,
    ...otherProps
  } = props;

  const [legendPageIndex, setLegendPageIndex] = useState(0);

  const shouldPaginateLegend =
    showLegend && legend.length > legendPageSize;
  const totalLegendPages = shouldPaginateLegend
    ? Math.ceil(legend.length / legendPageSize)
    : 1;

  useEffect(() => {
    setLegendPageIndex(0);
  }, [legend]);

  useEffect(() => {
    if (legendPageIndex > totalLegendPages - 1) {
      setLegendPageIndex(Math.max(0, totalLegendPages - 1));
    }
  }, [legendPageIndex, totalLegendPages]);

  const visibleLegendStart = legendPageIndex * legendPageSize;
  const visibleLegendIndices = useMemo(() => {
    if (!shouldPaginateLegend) {
      return legend.map((_, index) => index);
    }

    const end = Math.min(visibleLegendStart + legendPageSize, legend.length);
    return Array.from(
      { length: end - visibleLegendStart },
      (_, index) => visibleLegendStart + index,
    );
  }, [
    legend,
    legendPageSize,
    shouldPaginateLegend,
    visibleLegendStart,
  ]);

  const option = useMemo(() => {
    const xAxisData = data[0]?.map((item) => item.name) || [];

    const series = data.map((seriesData, index) => {
      const seriesColor = color[index % color.length];

      return {
        name: legend[index],
        type: 'line',
        data: seriesData.map((item) => item.value),
        smooth,
        symbol: 'circle',
        symbolSize,
        showSymbol: true,
        lineStyle: {
          color: seriesColor,
          width: lineWidth,
        },
        itemStyle: {
          color: '#fff',
          borderColor: seriesColor,
          borderWidth: 1,
        },
        areaStyle: showArea
          ? {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: hexToRgba(seriesColor, 0.45) },
                { offset: 0.35, color: hexToRgba(seriesColor, 0.12) },
                { offset: 1, color: 'transparent' },
              ]),
            }
          : undefined,
      };
    });

    const chartOption = {
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          let res = params[0]?.name || '';
          params.forEach((item) => {
            const seriesColor = color[item.seriesIndex % color.length];
            res += `<br>${buildTooltipMarker(seriesColor)}${item.seriesName}：${formatTooltipValue(item.value)}${unit}`;
          });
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
      legend: {
        show: false,
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        boundaryGap: false,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          fontFamily: 'D-DIN Exp, DIN Alternate, sans-serif',
          formatter: xAxisLabelFormatter,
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
        splitNumber,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          fontFamily: 'D-DIN Exp, DIN Alternate, sans-serif',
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
      series,
    };

    if (yAxisMax !== undefined) {
      chartOption.yAxis.max = yAxisMax;
    }
    if (yAxisMin !== undefined) {
      chartOption.yAxis.min = yAxisMin;
    }

    return chartOption;
  }, [
    color,
    data,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    legend,
    lineWidth,
    showArea,
    smooth,
    splitNumber,
    symbolSize,
    unit,
    xAxisLabelFormatter,
    yAxisMax,
    yAxisMin,
  ]);

  const handlePrevLegendPage = () => {
    setLegendPageIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextLegendPage = () => {
    setLegendPageIndex((prev) => Math.min(totalLegendPages - 1, prev + 1));
  };

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        {yAxisName ? (
          <span className={`${prefix}-y-axis-name`}>{yAxisName}</span>
        ) : (
          <span className={`${prefix}-y-axis-name ${prefix}-y-axis-name-empty`} />
        )}
        {showLegend && legend.length > 0 && (
          <div className={`${prefix}-legend-wrap`}>
            <div className={`${prefix}-legend`}>
              {visibleLegendIndices.map((index) => (
                <div
                  key={`${legend[index]}-${index}`}
                  className={`${prefix}-legend-item`}
                >
                  <span
                    className={`${prefix}-legend-icon`}
                    style={{ color: color[index % color.length] }}
                  />
                  <span className={`${prefix}-legend-text`}>
                    {legend[index]}
                  </span>
                </div>
              ))}
            </div>
            {shouldPaginateLegend && (
              <div className={`${prefix}-legend-switch`}>
                <button
                  type="button"
                  className={classNames(`${prefix}-legend-switch-btn`, {
                    [`${prefix}-legend-switch-btn-disabled`]:
                      legendPageIndex === 0,
                  })}
                  disabled={legendPageIndex === 0}
                  onClick={handlePrevLegendPage}
                  aria-label="上一组图例"
                />
                <button
                  type="button"
                  className={classNames(
                    `${prefix}-legend-switch-btn`,
                    `${prefix}-legend-switch-btn-next`,
                    {
                      [`${prefix}-legend-switch-btn-disabled`]:
                        legendPageIndex >= totalLegendPages - 1,
                    },
                  )}
                  disabled={legendPageIndex >= totalLegendPages - 1}
                  onClick={handleNextLegendPage}
                  aria-label="下一组图例"
                />
              </div>
            )}
          </div>
        )}
      </div>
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
