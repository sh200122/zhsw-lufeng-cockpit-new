import React from 'react';
import Chart from 'echarts-for-react';
import * as echarts from 'echarts';
import config from '@/config';
// import Util from '@/utils/Util';

// 判断校验方法
const judgeWay = ({ argument, defaultData }) => {
  let resultData = argument || defaultData;
  return resultData;
};

function LinesChart(props) {
  let {
    title,
    titleConfig = {
      left: 'center',
      bottom: 10,
    },
    subtext,
    loading = false,
    height = 200,
    data = [],
    xAxis = [],
    textColor = '#000',
    yAxisName,
    yAxisName2,
    tooltipConfig = {},
    legendConfig = {},
    otherLegend = [],
    gridConfig = {},
    onEvents = {},
    selected,
    dataZoomShow,
    yAxisConfig = {},
    xAxisConfig = {},
    chartConfig = {},
    boundaryGap = false,
    gridLeft,
    gridRight,
    darkCockpit = false,
    lineColor = '#86909C',
    otherConfig = {}, // 其他的参数配置
    notyAxisName2 = false,
    onChartLegendClick,
    unit,
  } = props;

  textColor = judgeWay({ argument: textColor, defaultData: config.cockpitColor });
  const axisColor = judgeWay({
    argument: config.cockpitStyle.textColor,
    defaultData: '#fff',
  });
  let series = [];
  for (let i = 0; i < data.length; i++) {
    let { name, chartType = 'line', seriesData, color, areaColor, colorConfig, ...val } = data[i];
    if (color) {
      // Util.isArray(color) &&
      if (color.length) {
        if (chartType === 'line') {
          val.itemStyle = {
            normal: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 0,
                    color: color[0], // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: color[1], // 100% 处的颜色
                  },
                ],
                ...colorConfig,
                global: false, // 缺省为 false
              },
            },
            ...val.itemStyle,
          };
        } else if (chartType === 'bar') {
          val.itemStyle = {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: color[0] },
              { offset: 1, color: color[1] },
            ]),
            ...val.itemStyle,
          };
        }
      } else {
        val.itemStyle = {
          color,
          ...val.itemStyle,
        };
      }
    }

    // 渐变
    if (areaColor && areaColor.length) {
      val.areaStyle = {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: areaColor[0] } /*0% 处的颜色*/,
            { offset: 1, color: areaColor[1] } /* 100% 处的颜色*/,
          ],
          globalCoord: false, // 缺省为 false
        },
      };
    }
    series.push({
      symbolSize: 6,
      barMaxWidth: 20,
      name,
      type: chartType,
      smooth: true,
      data: seriesData,
      connectNulls: true,
      ...val,
    });
  }

  let yAxis = [];
  const yAxisColor = darkCockpit ? config.cockpitStyle.textColor : textColor;
  [yAxisName, yAxisName2].map((name, index) => {
    if (name || index !== 0 || notyAxisName2) {
      yAxis.push({
        type: 'value',
        name,
        // scale: true,
        color: yAxisColor,
        nameTextStyle: {
          color: yAxisColor,
          fontSize: 12,
        },
        axisLabel: {
          color: yAxisColor,
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: yAxisColor,
            width: 1, //这里是为了突出显示加上的
            opacity: 0.3,
            type: 'dashed',
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          lineStyle: {
            // 使用深浅的间隔色
            color: textColor,
            opacity: 0.14,
            type: 'dashed',
          },
        },
        ...(darkCockpit
          ? {
            splitNumber: 3,
            axisLine: {
              show: false,
              lineStyle: {
                color: axisColor,
                width: 2, //这里是为了突出显示加上的
                opacity: 0.3,
                type: 'dashed',
              },
            },
            axisLabel: {
              color: axisColor,
            },
            splitLine: {
              show: true,
              lineStyle: {
                // 使用深浅的间隔色
                color: judgeWay({
                  argument: config.cockpitStyle.splitLineColor,
                  defaultData: '#fff',
                }),
                opacity: 0.3,
                type: 'dashed',
              },
            },
          }
          : {}),
        ...(Array.isArray(yAxisConfig) ? yAxisConfig[index] : yAxisConfig),
      });
    }
  });

  const option = {
    color: ['#79b8ff', '#EDD256', '#54C77A', '#fc8a33', '#f8ac6e', '#ff497d', '#a5f84f', '#9b6ef8'],
    title: {
      show: true,
      text: title,
      left: 'center',
      subtext: subtext,
      bottom: 10,
      textStyle: {
        // color: textColor,
        fontSize: 14,
      },
      subtextStyle: {
        fontSize: 16,
        lineHeight: 16,
      },
      ...titleConfig,
    },
    tooltip: {
      trigger: 'axis',
      axisLine: {
        lineStyle: {
          color: '#FEFEFE',
        },
      },
      ...(unit
        ? {
          ...{
            formatter: params => {
              let str = params[0]?.name || '';
              for (let i = 0; i < params.length; i++) {
                str += `<br/>${params[i].marker} ${params[i].seriesName}   ${params[i].value
                  }${unit || ''}`;
              }
              return str;
            },
          },
        }
        : {}),
      confine: true,
      ...(darkCockpit
        ? {
          backgroundColor: config.cockpitStyle.bgColor, //tooltip背景色
          borderColor: config.cockpitStyle.bgColor, //tooltip边框颜色
          textStyle: {
            fontWeight: 'bold',
            fontSize: 14,
            color: config.cockpitStyle.textColor,
          },
        }
        : {}),
      ...tooltipConfig,
    },
    legend: [
      {
        type: 'scroll',
        textStyle: {
          color: textColor,
        },
        selected,
        pageIconColor: textColor, //翻页下一页的三角按钮颜色
        pageIconInactiveColor: '#aaa', //翻页（即翻页到头时）
        pageTextStyle: {
          color: textColor,
        },
        ...(darkCockpit
          ? {
            textStyle: {
              fontSize: 12,
              color: '#fff',
            },
          }
          : {}),
        ...legendConfig,
      },
      ...otherLegend,
    ],
    grid: {
      top: !title ? (yAxisConfig ? 40 : 70) : 50,
      left: gridLeft || 20,
      right: gridRight || 20,
      bottom: dataZoomShow ? 40 : 50,
      containLabel: true,
      tooltip: {
        backgroundColor: '#000',
      },
      ...gridConfig,
    },
    dataZoom: dataZoomShow
      ? [
        {
          type: 'slider',
          filterMode: 'none',
          height: 10,
          textStyle: {
            opacity: 0,
          },
          startValue: '0%', // 开始的值
          endValue: '100%', //  结束的值
          bottom: 10,
        },
        {
          type: 'inside',
          filterMode: 'none',
          height: 10,
          textStyle: {
            opacity: 0,
          },
        },
      ]
      : [],
    xAxis: [
      {
        type: 'category',
        boundaryGap: boundaryGap, // 从0开始
        data: data[0] ? data[0].xAxisData : [],
        axisLabel: {
          color: textColor,
        },
        axisLine: {
          lineStyle: {
            color: lineColor,
            width: 1, //这里是为了突出显示加上的
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          lineStyle: {
            // 使用深浅的间隔色
            color: '#525D70',
            opacity: 0.2,
          },
        },
        ...(darkCockpit
          ? {
            axisLine: {
              show: false,
              lineStyle: {
                color: axisColor,
                width: 2, //这里是为了突出显示加上的
                opacity: 0.3,
                type: 'dashed',
              },
            },
            axisLabel: {
              color: axisColor,
            },
            splitLine: {
              show: false,
              lineStyle: {
                // 使用深浅的间隔色
                color: axisColor,
                opacity: 0.3,
                type: 'dashed',
              },
            },
          }
          : {}),
        ...xAxisConfig,
      },
      ...xAxis,
    ],
    yAxis,
    series, // 中有一个图例时，有因子标准就显示背景色
    ...otherConfig,
  };

  return (
    <Chart
      style={{ height }}
      echarts={echarts}
      option={option}
      notMerge
      lazyUpdate
      showLoading={loading}
      loadingOption={{ text: '加载中...' }}
      onEvents={onEvents}
      // onChartReady={chart => {
      //   chart.on('click', function(params) {
      //     onChartLegendClick && onChartLegendClick(params);
      //   });
      // }}
      {...chartConfig}
    />
  );
}

export default LinesChart;
