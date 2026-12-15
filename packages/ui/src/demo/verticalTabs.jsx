import { useState } from 'react';
import { VerticalTabs } from '@vtx/ui';

export default function () {
  const [activeKey, setActiveKey] = useState('monitor');

  return (
    <div style={{ background: '#06162d', padding: 24 }}>
      <VerticalTabs
        items={[
          { key: 'monitor', label: '实时监控' },
          { key: 'video', label: '视频监控' },
        ]}
        value={activeKey}
        onChange={setActiveKey}
      />
    </div>
  );
}
