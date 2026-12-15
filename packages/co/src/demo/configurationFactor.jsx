import React from 'react';
import { ConfigurationFactor } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        gap: 24,
      }}
    >
      <ConfigurationFactor label="进水总氮TN" value="87547" unit="mg/L" />
    </div>
  );
}
