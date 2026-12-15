/**
 * 漏斗图
 */
import EChartsReact from 'echarts-for-react';
import React from 'react';
export default function(props) {
  const {
    height = 200,
    monitorData = [],
    legendConfig = {},
    textColor = '#000',
    title = '',
    subtext = '',
    titleConfig = {},
    gridConfig = {},
    seriesConfig = {},
  } = props;
  const option = {
    color: ['#73c0de', '#ee6666', '#5470c6', '#91cc75', '#fac858'],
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
    grid: {
      top: 50,
      left: 20,
      right: 20,
      containLabel: true,
      ...gridConfig,
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b} : {c}',
    },
    legend: {
      top: 20,
      textStyle: {
        color: textColor,
      },
      ...legendConfig,
    },
    series: [
      {
        name: 'Funnel',
        type: 'funnel',
        left: '10%',
        top: 60,
        bottom: 60,
        width: '80%',
        min: 0,
        max: 100,
        minSize: '0%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
          show: true,
          position: 'inside',
          formatter: '{b} : {c}次',
          fontSize: 15,
        },
        labelLine: {
          length: 10,
          lineStyle: {
            width: 1,
            type: 'solid',
          },
        },
        itemStyle: {
          borderColor: '#fff',
          borderWidth: 1,
        },
        emphasis: {
          label: {
            fontSize: 20,
          },
        },
        data: monitorData,
        ...seriesConfig,
      },
    ],
  };

  return <EChartsReact style={{ height }} option={option} notMerge lazyUpdate />;
}
