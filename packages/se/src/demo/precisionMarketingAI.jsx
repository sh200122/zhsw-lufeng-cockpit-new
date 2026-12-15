import React from 'react';
import { PrecisionMarketingAIPanel } from '@vtx/se';

export default function PrecisionMarketingAIDemo() {
  return (
    <div
      style={{
        position: 'relative',
        background: '#07111b',
        padding: 24,
        minHeight: 680,
      }}
    >
      <PrecisionMarketingAIPanel onClose={() => {}} />
    </div>
  );
}
