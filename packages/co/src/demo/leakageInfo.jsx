import React from 'react';
import { LeakageInfo } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        gap: 48,
        alignItems: 'flex-end',
      }}
    >
      <LeakageInfo theme="blue" value={20} />
      <LeakageInfo theme="green" value={20} />
    </div>
  );
}
