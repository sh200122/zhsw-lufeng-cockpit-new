import React from 'react';
import { MarketingModel } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
      }}
    >
      <MarketingModel
        title="用户画像"
        closable
        onClose={() => {}}
        style={{ width: 1432, minHeight: 620 }}
      >
        <div
          style={{
            height: 540,
            border: '1px dashed rgba(87, 173, 246, 0.35)',
            borderRadius: 4,
            color: 'rgba(255, 255, 255, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
          }}
        >
          内容区域
        </div>
      </MarketingModel>
    </div>
  );
}
