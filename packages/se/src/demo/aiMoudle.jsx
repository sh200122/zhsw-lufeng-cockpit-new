import React from 'react';
import { AIMoudlePanel } from '@vtx/se';

export default function AIMoudleDemo() {
  return (
    <div
      style={{
        position: 'relative',
        background: '#07111b',
        padding: 24,
        minHeight: 680,
      }}
    >
      <AIMoudlePanel onClose={() => {}} />
    </div>
  );
}
