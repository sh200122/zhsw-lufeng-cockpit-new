import React from 'react';
import { PointInfoCard } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
      }}
    >
      <PointInfoCard
        title="压力点名称"
        icon="yld"
        items={[
          { label: '异常类型', value: '限值报警', valueTheme: 'blue', dividerTheme: 'blue' },
          { label: '异常值', value: '83.4%', valueTheme: 'red', dividerTheme: 'red' },
          { label: '阈值上限', value: '83.4', unit: 'MPA', valueTheme: 'green', dividerTheme: 'green' },
          { label: '阈值下限', value: '83.4', unit: 'MPA', valueTheme: 'cyan', dividerTheme: 'blue' },
        ]}
      />
    </div>
  );
}
