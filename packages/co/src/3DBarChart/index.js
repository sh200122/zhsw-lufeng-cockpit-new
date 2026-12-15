import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import { render3DBarSegment } from './bar3dRender';
import './index.less';

const prefix = 'co-3d-bar-chart';

const DEFAULT_LEGEND = ['应收水费', '实收水费', '回收率'];
const DEFAULT_SINGLE_LEGEND = ['实收水费'];

const DEFAULT_COLORS = {
  receivable: '#1fc678',
  actual: '#249af8',
  rate: '#ffb737',
};

const DEFAULT_DATA = [
  { name: '2025-06', receivable: 40, actual: 28, rate: 75 },
  { name: '2025-08', receivable: 55, actual: 32, rate: 78 },
  { name: '2025-10', receivable: 48, actual: 36, rate: 72 },
  { name: '2025-12', receivable: 62, actual: 30, rate: 80 },
  { name: '2026-02', receivable: 35, actual: 22, rate: 68 },
  { name: '2026-04', receivable: 58, actual: 34, rate: 76 },
  { name: '2026-06', receivable: 66, actual: 38, rate: 82 },
];

function getBarValue(item) {
  return item?.actual ?? item?.value ?? 0;
}

function buildBarTooltipMarker(color) {
  return `<span style="display:inline-block;margin-right:5px;width:8px;height:8px;background-color:${color};"></span>`;
}

function buildLineTooltipMarker(color) {
  return `<span style="display:inline-block;margin-right:5px;width:8px;height:2px;background-color:${color};vertical-align:middle;"></span>`;
}

function buildLeftYAxis({
  yAxisMin,
  yAxisMax,
  yAxisInterval,
  splitNumber,
}) {
  return {
    type: 'value',
    min: yAxisMin,
    max: yAxisMax,
    ...(yAxisInterval === undefined || yAxisInterval === null
      ? {}
      : { interval: yAxisInterval }),
    splitNumber,
    position: 'left',
    axisLabel: {
      color: '#fff',
      fontSize: 12,
      fontFamily: 'Roboto, D-DIN Exp, sans-serif',
      lineHeight: 20,
    },
    splitLine: {
      lineStyle: {
        type: 'dashed',
        color: 'rgba(255, 255, 255, 0.25)',
      },
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  };
}

function buildRateYAxis({
  rateAxisMin,
  rateAxisMax,
  rateSplitNumber,
}) {
  return {
    type: 'value',
    min: rateAxisMin,
    max: rateAxisMax,
    splitNumber: rateSplitNumber,
    position: 'right',
    axisLabel: {
      color: '#fff',
      fontSize: 12,
      fontFamily: 'Roboto, D-DIN Exp, sans-serif',
      lineHeight: 20,
    },
    splitLine: {
      show: false,
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  };
}

export default function ThreeDBarChart(props) {
  const {
    data = DEFAULT_DATA,
    legend = DEFAULT_LEGEND,
    colors = DEFAULT_COLORS,
    variant = 'stacked',
    yAxisName = '(万元)',
    rateAxisName = '(%)',
    unit = '万元',
    rateUnit = '%',
    yAxisMax = 100,
    yAxisMin = 0,
    yAxisInterval,
    rateAxisMax = 100,
    rateAxisMin = 0,
    splitNumber = 4,
    rateSplitNumber = 4,
    barWidthRatio = 0.28,
    singleCategoryBarWidthRatio = 0.16,
    showLegend = true,
    smooth = true,
    gridLeft = 4,
    gridRight = 24,
    gridTop = 6,
    gridBottom = 24,
    className,
    style,
    ...otherProps
  } = props;

  const isSingle = variant === 'single';
  const receivableColor = colors.receivable || DEFAULT_COLORS.receivable;
  const actualColor = colors.actual || DEFAULT_COLORS.actual;
  const rateColor = colors.rate || DEFAULT_COLORS.rate;

  const receivableName = legend[0] || DEFAULT_LEGEND[0];
  const actualName = isSingle
    ? legend[0] || DEFAULT_SINGLE_LEGEND[0]
    : legend[1] || DEFAULT_LEGEND[1];
  const rateName = legend[2] || DEFAULT_LEGEND[2];

  const resolvedBarWidthRatio =
    isSingle && data.length === 1 ? singleCategoryBarWidthRatio : barWidthRatio;

  const option = useMemo(() => {
    const xAxisData = data.map((item) => item.name);

    const series = [];

    if (isSingle) {
      series.push({
        name: actualName,
        type: 'custom',
        renderItem(params, api) {
          return render3DBarSegment(params, api, {
            baseValue: 0,
            topValue: api.value(1),
            color: actualColor,
            barWidthRatio: resolvedBarWidthRatio,
          });
        },
        encode: {
          x: 0,
          y: 1,
        },
        data: data.map((item, index) => [index, getBarValue(item)]),
        yAxisIndex: 0,
        z: 2,
      });
    } else {
      series.push(
        {
          name: receivableName,
          type: 'custom',
          renderItem(params, api) {
            return render3DBarSegment(params, api, {
              baseValue: 0,
              topValue: api.value(1),
              color: receivableColor,
              barWidthRatio: resolvedBarWidthRatio,
            });
          },
          encode: {
            x: 0,
            y: 1,
          },
          data: data.map((item, index) => [index, item.receivable]),
          yAxisIndex: 0,
          z: 2,
        },
        {
          name: actualName,
          type: 'custom',
          renderItem(params, api) {
            const baseValue = api.value(1);
            const topValue = api.value(2);
            return render3DBarSegment(params, api, {
              baseValue,
              topValue,
              color: actualColor,
              barWidthRatio: resolvedBarWidthRatio,
            });
          },
          encode: {
            x: 0,
            y: 2,
          },
          data: data.map((item, index) => [
            index,
            item.receivable,
            item.receivable + item.actual,
          ]),
          yAxisIndex: 0,
          z: 3,
        },
        {
          name: rateName,
          type: 'line',
          yAxisIndex: 1,
          data: data.map((item) => item.rate),
          smooth,
          symbol: 'circle',
          symbolSize: 0,
          showSymbol: false,
          lineStyle: {
            color: rateColor,
            width: 2,
          },
          itemStyle: {
            color: rateColor,
          },
          z: 4,
        },
      );
    }

    return {
      animation: false,
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          const index = params?.[0]?.dataIndex ?? 0;
          const item = data[index];
          if (!item) {
            return '';
          }

          if (isSingle) {
            return [
              item.name,
              `${buildBarTooltipMarker(actualColor)}${actualName}：${getBarValue(item)}${unit}`,
            ].join('<br/>');
          }

          return [
            item.name,
            `${buildBarTooltipMarker(receivableColor)}${receivableName}：${item.receivable}${unit}`,
            `${buildBarTooltipMarker(actualColor)}${actualName}：${item.actual}${unit}`,
            `${buildLineTooltipMarker(rateColor)}${rateName}：${item.rate}${rateUnit}`,
          ].join('<br/>');
        },
        ...CHART_TOOLTIP_STYLE,
        axisPointer: {
          type: 'line',
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.15)',
            type: 'dashed',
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
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          fontFamily: 'Roboto, D-DIN Exp, sans-serif',
          lineHeight: 20,
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: isSingle
        ? [
            buildLeftYAxis({
              yAxisMin,
              yAxisMax,
              yAxisInterval,
              splitNumber,
            }),
          ]
        : [
            buildLeftYAxis({
              yAxisMin,
              yAxisMax,
              yAxisInterval,
              splitNumber,
            }),
            buildRateYAxis({
              rateAxisMin,
              rateAxisMax,
              rateSplitNumber,
            }),
          ],
      series,
    };
  }, [
    actualColor,
    actualName,
    data,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    isSingle,
    rateAxisMax,
    rateAxisMin,
    rateColor,
    rateName,
    rateSplitNumber,
    rateUnit,
    receivableColor,
    receivableName,
    resolvedBarWidthRatio,
    smooth,
    splitNumber,
    unit,
    yAxisInterval,
    yAxisMax,
    yAxisMin,
  ]);

  const legendItems = useMemo(() => {
    if (!showLegend) {
      return [];
    }

    if (isSingle) {
      if (!actualName) {
        return [];
      }

      return [{ name: actualName, color: actualColor, type: 'bar' }];
    }

    return [
      { name: receivableName, color: receivableColor, type: 'bar' },
      { name: actualName, color: actualColor, type: 'bar' },
      { name: rateName, color: rateColor, type: 'line' },
    ].filter((item) => item.name);
  }, [
    actualColor,
    actualName,
    isSingle,
    rateColor,
    rateName,
    receivableColor,
    receivableName,
    showLegend,
  ]);

  const showHeader = yAxisName || (!isSingle && rateAxisName) || legendItems.length > 0;

  return (
    <div
      className={classNames(prefix, className, {
        [`${prefix}--single`]: isSingle,
      })}
      style={style}
      {...otherProps}
    >
      {showHeader ? (
        <div className={`${prefix}-header`}>
          {yAxisName ? (
            <span className={`${prefix}-y-axis-name`}>{yAxisName}</span>
          ) : (
            <span
              className={`${prefix}-y-axis-name ${prefix}-y-axis-name-empty`}
            />
          )}
          <div className={`${prefix}-header-right`}>
            {legendItems.length > 0 && (
              <div className={`${prefix}-legend`}>
                {legendItems.map((item) => (
                  <div key={item.name} className={`${prefix}-legend-item`}>
                    <span
                      className={classNames(`${prefix}-legend-icon`, {
                        [`${prefix}-legend-icon-bar`]: item.type === 'bar',
                        [`${prefix}-legend-icon-line`]: item.type === 'line',
                      })}
                      style={{ color: item.color }}
                    />
                    <span className={`${prefix}-legend-text`}>{item.name}</span>
                  </div>
                ))}
              </div>
            )}
            {!isSingle && rateAxisName ? (
              <span className={`${prefix}-y-axis-name`}>{rateAxisName}</span>
            ) : null}
          </div>
        </div>
      ) : null}
      <ReactECharts
        className={`${prefix}-chart`}
        option={option}
        notMerge
        lazyUpdate
        style={{ width: '100%', flex: 1, minHeight: 0 }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}
