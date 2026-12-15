import React from 'react';
import { FactorCircularSpace } from '@vtx/co';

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
      <FactorCircularSpace
        theme="green"
        label="上月水量骤增"
        value={70}
        unit="户"
        tip="上月用水量较上上月显著增加的户数"
      />
      <FactorCircularSpace
        theme="orange"
        label="上月水量骤减"
        value={20}
        unit="户"
        tip="上月用水量较上上月显著减少的户数"
      />
    </div>
  );
}
