import { useState } from 'react';
import { BottomNavButton } from '@vtx/ui';

export default function () {
  const [activeKey, setActiveKey] = useState('data');

  const items = [
    { key: 'data', label: '数据总览' },
    { key: 'dispatch', label: '供水调度' },
    { key: 'overview', label: '资源总览' },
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
        <BottomNavButton
          key={item.key}
          active={activeKey === item.key}
          onClick={() => setActiveKey(item.key)}
        >
          {item.label}
        </BottomNavButton>
      ))}
    </div>
  );
}
