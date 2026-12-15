import React, { useState, useMemo, useCallback } from 'react';
import EChartsReact from 'echarts-for-react';
import config from '@/config';

const PieChart = ({ data = {}, height = '100%', width = '100%', EventItem = {}, darkCockpit }) => {
  const [selectedLegends, setSelectedLegends] = useState({});

  let { legendselectchanged } = EventItem;

  const option = useMemo(() => {
    // 设置series
    let series = [];
    let {
      seriesData = [],
      legendConfig = {},
      titleConfig = {},
      gridConfig = {},
      tooltipConfig = {},
      textColor = '',
    } = data;
    titleConfig.textStyle = titleConfig.textStyle || {};
    titleConfig.subtextStyle = titleConfig.subtextStyle || {};

    if (seriesData && seriesData.length) {
      seriesData.map(item => {
        let { chartType = 'pie', ...val } = item;
        let seriesItem = {
          radius: ['45%', '65%'],
          center: ['30%', '50%'],
          type: chartType,
          itemStyle: {},
          animation: true,
          minAngle: 5, //最小的扇区角度（0 ~ 360），用于防止某个值过小导致扇区太小影响交互
          avoidLabelOverlap: true,
          ...val,
        };

        series.push(seriesItem);
      });
    }
    let obj = {
      title: {
        ...titleConfig,
        textStyle: {
          width: '30%',
          fontSize: 30,
          color: '#FFF',
          lineHeight: 18,
          fontWeight: 'lighter',
          ...titleConfig.textStyle,
        },
        subtextStyle: {
          width: '30%',
          fontSize: 18,
          color: '#FFF',
          textAlign: 'center',
          fontWeight: 'lighter',
          ...titleConfig.subtextStyle,
        },
      },
      tooltip: {
        show: true,
        trigger: 'item',
        formatter: '{b}: {c}({d}%)',
        textStyle: {
          fontSize: 14,
        },
        confine: true,
        ...(darkCockpit
          ? {
              backgroundColor: config.cockpitStyle.bgColor, //tooltip背景色
              borderColor: config.cockpitStyle.bgColor, //tooltip边框颜色
              textStyle: {
                fontSize: 14,
                color: config.cockpitStyle.textColor,
              },
            }
          : {}),
        ...tooltipConfig,
      },
      grid: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        ...gridConfig,
      },
      legend: {
        show: true,
        icon: 'circle',
        orient: 'vertical',
        right: 10,
        top: 'center',
        textStyle: {
          color: textColor || '#FEFEFE',
          fontSize: 18,
          fontFamily: 'PingFangSC',
          fontWeight: 'lighter',
        },
        selected: selectedLegends,
        ...legendConfig,
      },
      series,
    };
    return obj;
  }, [data, selectedLegends]);

  const OnLegendChange = useCallback(parmes => {
    let { selected } = parmes;
    setSelectedLegends(selected);
    if (legendselectchanged) {
      legendselectchanged(parmes);
    }
  }, []);
  return (
    <EChartsReact
      option={option}
      notMerge
      lazyUpdate
      style={{ height, width }}
      onEvents={{
        legendselectchanged: OnLegendChange,
      }}
    />
  );
};

export default PieChart;
