import React, { useState, useEffect } from 'react';
import ReactEcharts from 'echarts-for-react';
import styles from './charts.less'
const Style = { width: '100%', height: '100%' };


export default (props) => {
  const {
    // 数据列表
    list = [],
    // 图表名称
    name,
    // 展示引导线
    showLabelLine = false,
    // 玫瑰视图
    roseType = false,
    // 位置
    center,
    // 大小
    radius = ['48%', '65%'],
    radiusOut = ['65%', '74%'],
    // 图例设置
    legendType = 'plain',
    legendOrient = 'vertical',
    colorList = ['#DCA4EF', '#EF7663', '#9F96F1', '#20BB70', '#62C4F9', '#F9C665', '#2655E6', '#49E6A2', '#8A7FEE', '#F2953A', '#7C4EC8', '#F1C615', '#22DCED', '#1A9EE1', '#9AAAB9', '#2BDA4E', '#EB4144'],
    sumTxt,
    startAngle = 90,
    legendShow = true,
    legendFormatter = undefined,
    middleNum = undefined,
    unit = '',
    sumTxtStyle = {},
    legendConfig = {}
  } = props;

  const [total, setTotal] = useState(
    list.length && list.reduce((total, item) => total + item.value, 0),
  );

  useEffect(() => {
    if (list.length) {
      setTotal(list.reduce((total, item) => total + item.value, 0));
    } else {
      setTotal(0)
    }
  }, [list]);

  const option = {
    tooltip: {
      trigger: 'item',
      confine: true,
    },
    grid: {},
    legend: {
      ...(legendOrient === 'vertical'
        ? {
          right: 10,
          top: 'center',
        }
        : { top: 'bottom', left: 'center' }),
      orient: legendOrient,
      type: legendType,
      icon: 'circle',
      show: legendShow,
      textStyle: {
        color: '#595959',
        rich: {
          param: {
            width: 100,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: '#000000',
            fontFamily: 'PingFang SC'
          },
          objValue: {
            width: 60,
            fontFamily: 'DIN'
          },
          proportion: {
            fontFamily: 'DIN'
          }
        }
      },
      formatter: legendFormatter ? legendFormatter : (param) => {
        let obj = list.filter((item) => item.name == param)[0];
        let pre = total ? ((obj?.value / total) * 100).toFixed(2) : 0
        return [
          `{param|${param.length > 8 ? param.substring(0, 8) + '...' : param}}`,
          `{objValue|${_.isNil(obj?.value) ? '-' : obj?.value}${unit || ''}}`,
          `{proportion|${_.isNil(pre) ? '-' : pre}%}`,
        ].join(' ')
        // return `<div>123</div>`
      },
      pageTextStyle: {
        // color: '#fff',
      },
      right: '15%',
      ...legendConfig,
    },
    series: [
      {
        name: name,
        type: 'pie',
        center: center ? center : legendOrient === 'vertical' ? ['30%', '50%'] : ['50%', '45%'],
        radius: radius,
        avoidLabelOverlap: false,
        roseType: roseType,
        startAngle: startAngle,
        label: {
          show: showLabelLine,
          position: 'outside',
          // color: '#fff',
        },
        labelLine: {
          show: showLabelLine,
          smooth: true,
          length: 15,
          length2: 5,
          lineStyle: {
            // color: '#fff',
          },
        },
        emphasis: {
          scale: true,
          scaleSize: 5,
        },
        itemStyle: {
          borderRadius: 0,
          borderColor: '#29393D',
          borderWidth: 0,
        },
        color: colorList,
        data: list,
        tooltip: {
          formatter: (params) => {
            return `${params?.seriesName}<br/>${params?.name}:${params?.value}${unit}(${params?.percent * 2}%)`
          },
        },
      },
      {
        type: 'pie',
        center: center ? center : legendOrient === 'vertical' ? ['30%', '50%'] : ['50%', '45%'],
        radius: radiusOut,
        avoidLabelOverlap: false,
        roseType: roseType,
        startAngle: startAngle,
        label: {
          show: false,
        },
        labelLine: {
          show: false,
        },
        emphasis: {
          scale: false,
        },
        itemStyle: {
          opacity: 0.3
        },
        color: colorList,
        data: list,
        tooltip: {
          show: false
        },
      },
    ],
  };

  return (
    <div className={styles.chart} style={Style}>
      <div className={`${styles.sumTxt} ${sumTxt}`} style={sumTxtStyle}>
        <div className={styles.sumTxtTxt}>{name}</div>
        <div><span className={styles.sumTxtNum}>{middleNum || total}</span>{middleNum ? '' : unit}</div>
      </div>
      <ReactEcharts option={option} style={Style} notMerge={true} lazyUpdate={true} />
    </div>
  );
};
