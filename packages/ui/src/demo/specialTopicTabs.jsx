import { useState } from 'react';
import { SpecialTopicTabs } from '@vtx/ui';

export default function () {
  const [activeKey, setActiveKey] = useState('pressure');

  return (
    <div style={{ background: '#06162d', padding: 24 }}>
      <SpecialTopicTabs
        items={[
          { key: 'pressure', label: '压力专题' },
          { key: 'volume', label: '水量专题' },
        ]}
        value={activeKey}
        onChange={setActiveKey}
      />
    </div>
  );
}
