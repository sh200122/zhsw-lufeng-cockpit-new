import { useState } from 'react';
import { AlarmStatusTabs } from '@vtx/ui';

const TABS = [
  { key: 'pending', label: '待处理' },
  { key: 'dispatched', label: '已派单' },
  { key: 'resolved', label: '已解除' },
];

export default function () {
  const [status, setStatus] = useState('pending');

  return (
    <div style={{ background: '#06162d', padding: 24 }}>
      <AlarmStatusTabs items={TABS} value={status} onChange={setStatus} />
    </div>
  );
}
