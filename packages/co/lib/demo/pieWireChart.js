import { PieWireChart } from '@vtx/co';
import { jsx as _jsx } from "react/jsx-runtime";
export default function () {
  return /*#__PURE__*/_jsx("div", {
    style: {
      width: '440px',
      height: '400px',
      background: 'rgba(26, 33, 42, 0.7)'
    },
    children: /*#__PURE__*/_jsx(PieWireChart, {
      data: [{
        name: '异常离线',
        value: 12
      }, {
        name: '脱岗',
        value: 16
      }, {
        name: '违规滞留',
        value: 7
      }, {
        name: '早退迟到',
        value: 5
      }, {
        name: '未打卡',
        value: 2
      }],
      unit: "\u4EBA",
      showSum: true
    })
  });
}