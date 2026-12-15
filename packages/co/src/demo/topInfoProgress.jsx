import React from 'react';
import { TopInfoProgress } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        width: 448,
      }}
    >
      <TopInfoProgress
        theme="gold"
        rank={1}
        label="青羊山水厂"
        value={1}
        unit="次"
        progress={92.25}
      />
      <TopInfoProgress
        theme="blue"
        rank={2}
        label="青羊山水厂"
        value={1}
        unit="次"
        progress={79.5}
      />
    </div>
  );
}
