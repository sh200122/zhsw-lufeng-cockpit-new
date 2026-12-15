import React from 'react';
import { TongHuanInfo } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        width: 360,
      }}
    >
      <TongHuanInfo
        items={[
          {
            type: 'huanbi',
            label: '环比',
            value: 0.2,
            trend: 'up',
          },
        ]}
      />
      <TongHuanInfo
        items={[
          {
            type: 'huanbi',
            label: '环比',
            value: -0.2,
            trend: 'down',
          },
        ]}
      />

      <TongHuanInfo
        items={[
          {
            type: 'tongbi',
            label: '同比',
            value: 0.8,
            trend: 'up',
          },
        ]}
      />

      <TongHuanInfo
        items={[
          {
            type: 'tongbi',
            label: '同比',
            value: -0.8,
            trend: 'down',
          },
        ]}
      />

      <TongHuanInfo
        items={[
          { type: 'huanbi', label: '环比', value: 0.2, trend: 'up' },
          { type: 'tongbi', label: '同比', value: 0.8, trend: 'down' },
        ]}
      />
    </div>
  );
}
