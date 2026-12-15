import React from 'react';
import Chart from 'echarts-for-react/lib/core';
import echarts from 'echarts/lib/echarts';
import 'echarts/lib/chart/gauge';
import 'echarts/lib/component/title';
import 'echarts/lib/component/legend';
import 'echarts/lib/component/tooltip';

const TotalContrast = ({
  value = 0,
  min = 0,
  max = 0,
  height = '100%',
  width = '100%',
  cockpitDark,
}) => {
  const splitNumber = 27; // 刻度
  const center = ['50%', '60%'];
  const startAngle = 225;
  const endAngle = -45;
  const totalAngle = startAngle - endAngle;

  let minProgress = 0,
    maxProgress = 100;
  if (min && max) {
    minProgress = Number(Number(min) / Number(max)).toFixed(2) * 100;
  }

  const calcAngle = () => {
    if (value) {
      let angle = String(Math.floor(startAngle - totalAngle * (value / 100))).split('');

      let endVal = angle[angle.length - 1];

      if (endVal !== '5') {
        // 对最后一位数取5
        angle[angle.length - 1] = 5;

        // 对最后第二位数向下减1
        if (Number(endVal) < 5) {
          angle[angle.length - 2] = angle[angle.length - 2] - 1;
        }
      }

      return Number(angle.join(''));
    }

    return startAngle;
  };

  const getMinMax = (val, label, progress) => {
    let padding = [
      0, // 上
      progress <= 33 ? 50 : 0, // 右
      progress > 33 && progress < 66 ? 24 : 0, // 下
      progress >= 66 ? 50 : 0, // 左
    ];

    let start = (progress / 100) * 1.5;
    let end = 2 - start;
    return {
      // 平均
      type: 'pie',
      center,
      radius: ['75%', '88%'],
      startAngle,
      endAngle,
      data: [
        {
          name: '',
          value: start,
          label: {
            show: true,
          },
          labelLine: {
            show: false,
          },
          itemStyle: {
            color: 'rgba(0,0,0,0)',
          },
        },
        {
          //画中间的图标
          name: '',
          value: 0,
          label: {
            position: 'inside',
            backgroundColor: '#FFF',
            borderRadius: 10,
            padding: 2,
            borderWidth: 2,
            borderColor: '#fff',
          },
        },
        {
          //画中间的图标
          name: label,
          value: 0,
          label: {
            position: 'inside',
            formatter: label,
            fontSize: 12,
            padding,
            color: cockpitDark ? '#FFF' : '#61666B',
          },
        },
        {
          name: '',
          value: end,
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
          itemStyle: {
            color: 'rgba(255,255,255,0)',
          },
        },
      ],
    };
  };

  let P = {
    平均: min,
    最大: max,
  };
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: params => {
        let { name } = params;
        if (P[name]) {
          return `<span>${name}: ${P[name]} 万m3</span>`;
        }
      },
    },
    series: [
      // 底色圈
      {
        type: 'pie',
        center,
        radius: ['80%', '95%'],
        hoverAnimation: false,
        startAngle,
        endAngle,
        label: {
          show: true,
        },
        labelLine: {
          show: false,
        },
        data: [
          { value: 75, itemStyle: { color: cockpitDark ? '#12D0FF' : '#0080FE' } },
          { value: 25, itemStyle: { opacity: 0, color: cockpitDark ? '#12D0FF' : '#0080FE' } },
        ],
      },
      getMinMax(min, '平均', minProgress),
      getMinMax(max, '最大', maxProgress),
      {
        name: '刻度', //仪表的名字
        type: 'gauge', //统计图类型为仪表
        center,
        radius: '70%', //统计图的半径大小
        min: 0, //最小刻度
        max: 10, //最大刻度
        splitNumber, //刻度数量
        startAngle, //开始刻度的角度
        endAngle, //结束刻度的角度
        axisLine: {
          //设置默认刻度盘上的刻度不显示，重新定义刻度盘
          show: false,
          lineStyle: {
            width: 1,
            color: [[1, 'rgba(255,255,255,0)']],
          },
        },
        axisTick: {
          show: true,
          splitNumber: 1, //刻度的段落数
          lineStyle: {
            color: '#CD6E37',
            width: 2, //刻度的宽度
          },
          length: 6, //刻度的长度
        }, //刻度样式
        pointer: {
          //表盘上的指针
          show: true,
          width: 2,
        },
        itemStyle: {
          color: '#CD6E37',
        },
        data: [{ name: '', value: value ? value * 0.1 : 0 }],
        splitLine: {
          show: false,
        }, //分隔线样式
      },
      {
        type: 'gauge', //刻度轴表盘
        center,
        radius: '70%', //刻度盘的大小
        splitNumber: Math.floor(splitNumber - splitNumber * (value / 100)), //刻度数量
        startAngle: calcAngle(), //开始刻度的角度
        endAngle, //结束刻度的角度
        z: 10,
        pointer: {
          //表盘上的指针
          show: false,
        },
        axisLine: {
          //设置默认刻度盘上的刻度不显示，重新定义刻度盘
          show: false,
          lineStyle: {
            width: 1,
            color: [[1, 'rgba(255,255,255,0)']],
          },
        }, //仪表盘轴线
        splitLine: {
          //表盘上的轴线
          show: false,
        },
        axisLabel: {
          //表盘上的刻度数值文字
          show: false,
        },
        axisTick: {
          //表盘上的刻度线
          show: true,
          splitNumber: 1, //刻度的段落数
          lineStyle: {
            color: '#CCC',
            width: 2, //刻度的宽度
          },
          length: 6, //刻度的长度
        },
        title: {
          //标题
          show: false,
        },
        //仪表盘详情，用于显示数据。
        detail: {
          show: true,
          offsetCenter: [0, '10%'],
          formatter: function(value) {
            return `${value}%`;
          },
          textStyle: {
            fontSize: 22,
            color: cockpitDark ? '#12D0FF' : '#0080FE',
            backgroundColor: cockpitDark ? '#000' : '#FFF',
            padding: 0,
          },
        },
        data: [{ name: '', value }],
      },
    ],
  };
  return <Chart echarts={echarts} option={option} notMerge lazyUpdate style={{ height, width }} />;
};

export default TotalContrast;
