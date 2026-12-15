import React, { useState } from 'react';
import { WorkOrderAnalysis } from '@vtx/se';

export default function Demo() {
  const [dateValue, setDateValue] = useState(() => new Date('2026-05-01T00:00:00'));

  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
      }}
    >
      <WorkOrderAnalysis
        requestEnabled={false}
        dateValue={dateValue}
        onDateChange={(date) => {
          setDateValue(date || new Date('2026-05-01T00:00:00'));
        }}
      />
    </div>
  );
}
