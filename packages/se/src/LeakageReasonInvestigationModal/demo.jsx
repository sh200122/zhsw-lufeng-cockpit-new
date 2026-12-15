import React, { useState } from 'react';
import dayjs from 'dayjs';
import { LeakageReasonInvestigationModal } from '@vtx/se';

export default function Demo() {
  const [visible, setVisible] = useState(false);
  const monthValue = dayjs().startOf('month');

  return (
    <div
      className="cockpit-screen-canvas"
      style={{
        position: 'relative',
        minHeight: 820,
        background: '#06162d',
        padding: 24,
      }}
    >
      <button type="button" onClick={() => setVisible(true)}>
        打开漏损原因排查弹窗
      </button>
      <LeakageReasonInvestigationModal
        visible={visible}
        onClose={() => setVisible(false)}
        timeType="month"
        timeValue={monthValue.format('YYYY-MM-DD')}
        month={monthValue.format('YYYY-MM')}
      />
    </div>
  );
}
