import React from 'react';
import { AlarmRecordItem } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        width: 430,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <AlarmRecordItem
        typeLabel="水质报警"
        monitorPoint="所属监测点"
        message="2026-06-10 16:52:52 xxxxx发生xxxx报警"
        theme="red"
        actions={[
          { key: 'dispatch', label: '派单' },
          { key: 'resolve', label: '解除' },
        ]}
      />
      <AlarmRecordItem
        typeLabel="水质报警"
        monitorPoint="所属监测点"
        message="2026-06-10 16:52:52 xxxxx发生xxxx报警"
        theme="orange"
        actions={[
          { key: 'dispatch', label: '派单' },
          { key: 'resolve', label: '解除' },
        ]}
      />
      <AlarmRecordItem
        typeLabel="流量报警"
        monitorPoint="所属监测点"
        message="2026-06-10 16:52:52 xxxxx发生xxxx报警"
        theme="blue"
        actions={[
          { key: 'dispatch', label: '派单' },
          { key: 'resolve', label: '解除' },
        ]}
      />
    </div>
  );
}
