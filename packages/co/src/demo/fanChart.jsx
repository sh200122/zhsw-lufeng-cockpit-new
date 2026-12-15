import React from 'react';
import { FanChart } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        gap: 48,
        alignItems: 'flex-start',
      }}
    >
      <FanChart
        theme="cyan"
        value={75.6}
        label="上月水费回收率"
        tip="上月水费回收率说明"
        compares={[
          { label: '环比', value: 0.2, trend: 'up' },
          { label: '同比', value: 0.2, trend: 'up' },
        ]}
      />
      <FanChart
        theme="green"
        value={95.6}
        label="本年水费回收率"
        tip="本年水费回收率说明"
        compares={[{ label: '同比', value: 0.2, trend: 'up' }]}
      />
    </div>
  );
}
