import React from 'react';
import { PartitionHealthReasons } from '@vtx/se';

export default function PartitionHealthReasonsDemo() {
  return (
    <div
      style={{
        width: 1600,
        minHeight: 930,
        padding: 16,
        boxSizing: 'border-box',
        background: '#07213b',
      }}
    >
      <PartitionHealthReasons partitionId="11" month="2026-06" />
    </div>
  );
}
