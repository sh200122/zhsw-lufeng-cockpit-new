import { useState } from 'react';
import { Select } from '@vtx/ui';

const OPTIONS = [
  { key: 'outlet', label: '出水压力' },
  { key: 'inlet', label: '进水压力' },
  { key: 'pipe', label: '管网压力' },
];

export default function () {
  const [value, setValue] = useState('outlet');

  return (
    <div
      style={{
        padding: 16,
        background: '#06162d',
      }}
    >
      <Select
        label="压力点名称："
        items={OPTIONS}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
