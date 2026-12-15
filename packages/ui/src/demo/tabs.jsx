import { useState } from 'react';
import { Tabs } from '@vtx/ui';

export default function () {
  const [period, setPeriod] = useState('day');
  const [range, setRange] = useState('week');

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
      <Tabs
        items={[
          { key: 'day', label: '当日' },
          { key: 'month', label: '当月' },
        ]}
        value={period}
        onChange={setPeriod}
      />
      <Tabs
        items={[
          { key: 'today', label: '今日' },
          { key: 'week', label: '近7日' },
          { key: 'custom', label: '自定义' },
        ]}
        value={range}
        onChange={setRange}
      />
    </div>
  );
}
