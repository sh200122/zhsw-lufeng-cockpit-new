import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { ExplosionReason } from '@vtx/se';
import http from '../utils/request';

const MONTH_TIME_VALUE = dayjs().startOf('month').format('YYYY-MM-DD');

export default function ExplosionReasonDemo() {
  const [partitionInfo, setPartitionInfo] = useState(null);

  useEffect(() => {
    const partitionId = '';

    if (!partitionId) {
      setPartitionInfo(null);
      return undefined;
    }

    let cancelled = false;

    http
      .get('/cloud/ecgs/api/dma/partition/setting/get', {
        body: {
          id: partitionId,
        },
      })
      .then((res) => {
        if (!cancelled) {
          setPartitionInfo(res?.data || {});
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPartitionInfo({});
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      style={{
        width: 1600,
        minHeight: 340,
        padding: 16,
        background: '#07213b',
        boxSizing: 'border-box',
      }}
    >
      <ExplosionReason
        partitionInfo={partitionInfo || undefined}
        timeType="month"
        timeValue={MONTH_TIME_VALUE}
      />
    </div>
  );
}
