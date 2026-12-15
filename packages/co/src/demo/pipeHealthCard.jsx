import React from 'react';
import { PipeHealthCard } from '@vtx/co';

const themes = [
  'supply',
  'severe',
  'moderate',
  'lightAging',
  'subHealth',
  'healthy',
];

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        width: 780,
      }}
    >
      {themes.map((theme) => (
        <PipeHealthCard key={theme} theme={theme} value={92.65} unit="km" />
      ))}
    </div>
  );
}
