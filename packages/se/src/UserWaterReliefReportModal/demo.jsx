import React, { useState } from 'react';
import { UserWaterReliefReportModal } from '@vtx/se';

export default function Demo() {
  const [visible, setVisible] = useState(true);

  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
      }}
    >
      <button type="button" onClick={() => setVisible(true)}>
        打开减免水量报表
      </button>
      <UserWaterReliefReportModal
        visible={visible}
        dateRange={['2026-04-01', '2026-05-31']}
        onClose={() => setVisible(false)}
      />
    </div>
  );
}
