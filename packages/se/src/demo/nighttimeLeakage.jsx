import React from 'react';
import dayjs from 'dayjs';
import { NighttimeLeakage } from '@vtx/se';

const PARTITION_ID = '11';
const MONTH_TIME_VALUE = dayjs().startOf('month').format('YYYY-MM-DD');

export default function NighttimeLeakageDemo() {
  return (
    <div
      style={{
        width: 1600,
        minHeight: 460,
        padding: 16,
        background: '#07213b',
        boxSizing: 'border-box',
      }}
    >
      <NighttimeLeakage
        requestDisabled
        partitionAreaId={PARTITION_ID}
        timeType="month"
        timeValue={MONTH_TIME_VALUE}
      />
    </div>
  );
}
