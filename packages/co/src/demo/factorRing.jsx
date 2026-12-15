import React from 'react';
import { FactorRing } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 32,
      }}
    >
      <FactorRing
        theme="blue"
        label="压力达标"
        icon='yldb'
        value={135}
        unit="个"
      />
      <FactorRing
        theme="orange"
        label="压力波动"
        icon='ylbd'
        value={135}
        unit="个"
      />
      <FactorRing
        theme="red"
        label="压力报警"
        icon='ylbj'
        value={3}
        unit="个"
      />
      <FactorRing
        theme="gray"
        label="设备离线"
        icon='sblx'
        value={80}
        unit="个"
      />
    </div>
  );
}
