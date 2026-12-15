import React from 'react';
import { GDProgress } from '@vtx/co';

const items = [
  { label: '报修-水压低', value: 100 },
  { label: '水质问题-水浑浊', value: 80 },
  { label: '水质问题-水中有杂质', value: 60 },
  { label: '管网问题-爆管', value: 45 },
  { label: '管网问题-消防栓漏水', value: 30 },
  { label: '管网问题-井盖问题', value: 30 },
  { label: '服务咨询-水费', value: 30 },
  { label: '服务咨询-用水', value: 30 },
  { label: '服务咨询-水压', value: 15 },
  { label: '服务咨询-其他', value: 15 },
];

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
      }}
    >
      <GDProgress items={items} maxValue={100} />
    </div>
  );
}
