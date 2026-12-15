import React from 'react';
import ReactEchartsCore from 'echarts-for-react/lib/core';
import dayjs from 'dayjs';
import * as echarts from 'echarts';
import 'echarts/lib/component/dataZoom';
import { Empty } from 'antd';

function renderItem(params, api) {
  let categoryIndex = api.value(0);
  let start = api.coord([api.value(1), categoryIndex]);
  let end = api.coord([api.value(2), categoryIndex]);
  let height = 0;
  let rectShape = echarts.graphic.clipRectByRect(
    {
      x: start[0],
      y: start[1] - height / 2,
      width: end[0] - start[0],
      height: height,
    },
    {
      x: params.coordSys.x,
      y: params.coordSys.y,
      width: params.coordSys.width,
      height: params.coordSys.height,
    },
  );

  return (
    rectShape && {
      type: 'rect', //返回的形状 rect：矩形 line:线 group：
      transition: ['shape'], //过度动画
      shape: rectShape,
      style: api.style(),
    }
  );
}

const CustomChart = props => {
  const getOption = () => {
    return {
      tooltip: {
        formatter: function(params) {
          return `${params.name}
            <br/> 状态：
            ${params.marker}
            <br/> 开始时间：
            ${dayjs(params.value[1]).format('yyyy-MM-DD HH:mm:ss')}
            <br/> 结束时间：
            ${dayjs(params.value[2]).format('yyyy-MM-DD HH:mm:ss')}`;
        },
      },
      dataZoom: [
        {
          type: 'slider',
          filterMode: 'weakFilter',
          showDataShadow: false,
          labelFormatter: '',

          fillerColor: 'rgba(97, 212, 225, 0.35)',
          borderColor: 'none',
          handleIcon:
            'M10.7,11.9H9.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7V23h6.6V24.4z M13.3,19.6H6.7v-1.4h6.6V19.6z',
          handleSize: 16,
          height: 10,
          handleStyle: {
            color: '#fff',
            shadowBlur: 3,
            shadowColor: 'rgba(0, 0, 0, 0.4)',
            shadowOffsetX: 2,
            shadowOffsetY: 5,
          },
        },
        {
          type: 'inside',
          filterMode: 'weakFilter',
        },
      ],
      grid: {
        height: 360,
      },
      xAxis: {
        scale: true,
        axisLabel: {
          formatter: function(val) {
            return `${dayjs(val).format('yyyy-MM-DD')}\n${dayjs(val).format('HH:mm:ss')}`;
          },
        },
      },
      yAxis: {
        name: props.data.Ylabel,
        data: props.data.categories,
      },
      series: [
        {
          type: 'custom',
          renderItem,
          encode: {
            x: [1, 2],
            y: 0,
          },
          data: props.data.data,
        },
      ],
    };
  };
  return Object.keys(props.data).length > 0 ? (
    <ReactEchartsCore
      style={{ background: '#fff', height: '500px' }}
      echarts={echarts}
      option={getOption()}
    />
  ) : (
    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
  );
};
export default CustomChart;
