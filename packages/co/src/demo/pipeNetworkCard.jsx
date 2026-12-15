import React from 'react';
import { PipeNetworkCard } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        width: 448,
      }}
    >
      <PipeNetworkCard
        time="2026-05-01 18:05:01"
        theme="incomplete"
        category="12345"
        description="-"
      />

      <PipeNetworkCard
        time="2026-05-01 18:05:01"
        theme="completed"
        items={[
          { label: '工单类别', value: '12345' },
          { label: '问题描述', value: '-' },
        ]}
      />

      <PipeNetworkCard
        level={1}
        pipelineName="7946161649646161)"
        alarmCode="7879466161"
        alarmTime="2026-01-02 15:30"
        location="德清县富国路2号"
      />

      <PipeNetworkCard
        level={2}
        pipelineName="7946161649646161)"
        alarmCode="7879466161"
        alarmTime="2026-01-02 15:30"
        location="德清县富国路2号"
      />

      <PipeNetworkCard
        level={3}
        pipelineName="7946161649646161)"
        alarmCode="7879466161"
        alarmTime="2026-01-02 15:30"
        location="德清县富国路2号"
      />
    </div>
  );
}
