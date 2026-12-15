import React from 'react';
import { ThreeDBarChart } from '@vtx/co';

const SINGLE_CATEGORY_DATA = [{ name: '2026-07', actual: 66 }];

const TREND_DATA = [
  { name: '2025-06', actual: 40 },
  { name: '2025-08', actual: 55 },
  { name: '2025-10', actual: 48 },
  { name: '2025-12', actual: 62 },
  { name: '2026-02', actual: 35 },
  { name: '2026-04', actual: 58 },
  { name: '2026-06', actual: 66 },
];

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <ThreeDBarChart
        variant="single"
        data={SINGLE_CATEGORY_DATA}
        legend={['工单数量']}
        yAxisName="(件)"
        unit="件"
        yAxisMin={0}
        yAxisMax={100}
        splitNumber={4}
        style={{ width: 420, height: 220 }}
      />

      <ThreeDBarChart
        variant="single"
        data={TREND_DATA}
        legend={['工单数量']}
        yAxisName="(件)"
        unit="件"
        yAxisMin={0}
        yAxisMax={100}
        splitNumber={4}
        barWidthRatio={0.28}
        gridLeft={4}
        gridRight={0}
        gridTop={0}
        gridBottom={24}
        style={{ width: 420, height: 220 }}
      />
    </div>
  );
}
