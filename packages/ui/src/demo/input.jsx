import { useState } from 'react';
import { Input } from '@vtx/ui';

export default function () {
  const [value, setValue] = useState('');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: 16,
        background: '#06162d',
      }}
    >
      <Input
        label="压力点名称："
        placeholder="请输入压力点名称"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <Input placeholder="请输入压力点名称" />
    </div>
  );
}
