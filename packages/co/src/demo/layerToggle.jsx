import React, { useState } from 'react';
import { LayerToggle } from '@vtx/co';

const ITEMS = [
  { key: 'plant', label: '供水厂', iconType: 'plant' },
  { key: 'pump', label: '供水泵站', iconType: 'pump' },
  { key: 'pipe', label: '供水管网', iconType: 'pipe' },
  { key: 'pressure', label: '压力监测点', iconType: 'pressure' },
];

export default function () {
  const [value, setValue] = useState(['plant', 'pump', 'pressure']);

  return (
    <div style={{ background: '#06162d', padding: 24 }}>
      <LayerToggle items={ITEMS} value={value} onChange={setValue} />
    </div>
  );
}
