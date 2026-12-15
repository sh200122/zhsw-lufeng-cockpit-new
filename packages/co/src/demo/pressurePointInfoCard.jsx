import React from 'react';
import { PressurePointInfoCard } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
      }}
    >
      <PressurePointInfoCard
        time="2026-06-01  10:01:01"
        items={[
          { label: '类别', value: '用户求助/庭院管道漏水' },
          { label: '来电电话', value: '152****2566' },
          { label: '备注', value: '易家村靠近侏罗纪大街边有主管漏水' },
        ]}
      />
    </div>
  );
}
