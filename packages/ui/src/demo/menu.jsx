import { useState } from 'react';
import { Menu } from '@vtx/ui';

export default function () {
  const [value, setValue] = useState('plant');

  const items = [
    { key: 'screen', label: '智慧管控综合大屏' },
    { key: 'dispatch', label: '综合调度系统' },
    { key: 'plant', label: '青羊山水厂生产管理系统' },
    { key: 'quality', label: '水质检验管理系统' },
    { key: 'device', label: '设备全生命周期管理系统' },
  ];

  return (
    <div
      style={{
        padding: 24,
        background: '#071428',
      }}
    >
      <Menu items={items} value={value} onChange={setValue} defaultOpen />
    </div>
  );
}
