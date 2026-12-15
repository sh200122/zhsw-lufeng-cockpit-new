import { useState } from 'react';
import { TopNavButton } from '@vtx/ui';

export default function () {
  const [activeKey, setActiveKey] = useState('overview');

  const items = [
    { key: 'overview', label: '总览' },
    { key: 'production', label: '生产' },
    { key: 'distribution', label: '输配' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        padding: 16,
        background: '#071428',
      }}
    >
      {items.map((item) => (
        <TopNavButton
          key={item.key}
          active={activeKey === item.key}
          onClick={() => setActiveKey(item.key)}
        >
          {item.label}
        </TopNavButton>
      ))}
    </div>
  );
}
