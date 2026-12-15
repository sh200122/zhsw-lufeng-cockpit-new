import React from 'react';
import { Subtitle } from '@vtx/co';

function DateRangeExtra() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 280,
        height: 32,
        padding: '0 12px',
        borderRadius: 8,
        background: '#0b588e',
        color: '#fff',
        fontSize: 14,
        lineHeight: '14px',
        boxSizing: 'border-box',
      }}
    >
      <span>2026-06-01</span>
      <span style={{ opacity: 0.85 }}>→</span>
      <span>2026-06-12</span>
      <span style={{ opacity: 0.85 }}>📅</span>
    </div>
  );
}

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        width: 720,
      }}
    >
      <Subtitle title="漏损率分析" />
      <Subtitle title="夜间最小流量异常明细" extra={<DateRangeExtra />} />
    </div>
  );
}
