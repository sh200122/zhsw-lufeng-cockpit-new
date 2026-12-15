import React from 'react';
import { GeneralModel } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
      }}
    >
      <GeneralModel
        title="出水压力趋势"
        icon="containerIcon"
        closable
        onClose={() => {}}
        style={{ width: 923, minHeight: 259 }}
      >
        <div
          style={{
            height: 151,
            border: '1px dashed rgba(87, 173, 246, 0.35)',
            borderRadius: 4,
            color: 'rgba(255, 255, 255, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
          }}
        >
          内容区域（如图表、筛选等）
        </div>
      </GeneralModel>
    </div>
  );
}
