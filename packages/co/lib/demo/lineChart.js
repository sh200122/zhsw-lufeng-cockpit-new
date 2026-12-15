import { LineChart } from '@vtx/co';
import { jsx as _jsx } from "react/jsx-runtime";
export default function () {
  return /*#__PURE__*/_jsx("div", {
    style: {
      width: '400px',
      height: '200px',
      background: 'rgba(26, 33, 42, 0.7)'
    },
    children: /*#__PURE__*/_jsx(LineChart, {
      data: [[{
        name: '2025-09-18',
        value: 220
      }, {
        name: '2025-09-19',
        value: 182
      }, {
        name: '2025-09-20',
        value: 191
      }, {
        name: '2025-09-21',
        value: 234
      }], [{
        name: '2025-09-18',
        value: 120
      }, {
        name: '2025-09-19',
        value: 132
      }, {
        name: '2025-09-20',
        value: 101
      }, {
        name: '2025-09-21',
        value: 134
      }]],
      legend: ['在线人数', '总人数'],
      yAxisName: "(\u4EBA)",
      unit: "\u4EBA",
      color: ['#099FFA', '#FFA500']
    })
  });
}