import React from 'react';
import { PieChart } from '@vtx/co';

const data = [
  { name: '居民用户', value: 5007 },
  { name: '生产企业用户111', value: 5007 },
  { name: '机关单位用户', value: 5007 },
  { name: '商业用户', value: 5008 },
  { name: '工业用户', value: 3200 },
  { name: '其他用户', value: 1800 },
];

export default function () {
  return (
    <div style={{ background: '#06162d', padding: 24 }}>
      <PieChart data={data} legendScrollCount={4} />
    </div>
  );
}
