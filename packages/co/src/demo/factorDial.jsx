import React from 'react';
import { FactorDial } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 48,
      }}
    >
      <FactorDial
        label={
          <>
            本月
            <span style={{ fontFamily: 'D-DIN Exp, Barlow, sans-serif' }}>0</span>
            吨用水
          </>
        }
        value={50}
        unit="户"
        dialValue={0}
        percent={0}
        tip="本月0吨用水户数"
      />
      <FactorDial
        label="本月0吨用水"
        value={50}
        unit="户"
        dialValue={68}
        percent={68}
        tip="表盘进度示例"
      />
    </div>
  );
}
